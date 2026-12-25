#!/usr/bin/env python3
"""Do the complete workflow of a print project over the CLI, HTTP and MCP.

The six targets of the continuous integration cannot see each other. Thus each
one compares its result with one file: scripts/page_workflow_expected.json.
Use `--write-expected` to write this file again. Then read the difference.
"""
from __future__ import annotations

import argparse
from difflib import SequenceMatcher
import json
import os
from pathlib import Path
import re
import struct
import subprocess
import sys
import tempfile
import zlib

from release_smoke import Mcp, Server, SmokeFailure, json_request, request, run
from styled_runs_smoke import durable, ensure, mcp_refusal

FONT = Path(__file__).resolve().parents[1] / "crates/assemblash-renderer/tests/fonts/NotoSans-Subset.ttf"
EXPECTED = Path(__file__).resolve().with_name("page_workflow_expected.json")
MM = 96 / 25.4
# These numbers are not rounded, as in Studio. The layer boxes have six decimals.
WIDTH, HEIGHT, MARGIN = 210 * MM, 297 * MM, 3 * MM
PRINT = {"format": "pdf", "print": True, "pageSize": "a4", "scale": 1}
NOTHING = object()
SHADOW = [{"type": "dropShadow", "dx": 4, "dy": 4, "blur": 2, "color": "#00000080"}]


def small_png(width: int, height: int) -> bytes:
    def chunk(kind: bytes, body: bytes) -> bytes:
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))
    rows = b"".join(b"\0" + b"".join(bytes((x * 6, y * 8, 160)) for x in range(width)) for y in range(height))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(rows)) + chunk(b"IEND", b""))


def pdf_objects(data: bytes) -> dict[int, tuple[bytes, bytes]]:
    """Give the dictionary and the unpacked stream of each object. This reads only a PDF of this program."""
    objects, position = {}, 0
    # A stream can have the word "endobj" in its data. Thus use its length.
    while found := re.compile(rb"(\d+) 0 obj\s*(.*?)(endobj|stream\r?\n)", re.DOTALL).search(data, position):
        head, body, position = found[2], b"", found.end()
        if found[3] != b"endobj":
            position += int(re.search(rb"/Length (\d+)", head)[1])
            body = data[found.end():position]
            body = zlib.decompress(body) if b"/FlateDecode" in head else body
        objects[int(found[1])] = head, body
    return objects


def font_map(objects: dict, font: int) -> dict[int, str]:
    """Read the ToUnicode map: the text of each glyph number."""
    cmap = objects[int(re.search(rb"/ToUnicode (\d+)", objects[font][0])[1])][1]
    ensure(b"beginbfrange" not in cmap, "The ToUnicode map has ranges. This script reads only beginbfchar")
    return {int(glyph, 16): bytes.fromhex(text.decode()).decode("utf-16-be")
            for glyph, text in re.findall(rb"<([0-9A-F]{4})> <([0-9A-F]+)>\n", cmap.split(b"beginbfchar", 1)[-1])}


def string_bytes(raw: bytes) -> bytes:
    """Remove the escapes of a PDF string."""
    named = {b"n": b"\n", b"r": b"\r", b"t": b"\t", b"b": b"\b", b"f": b"\f"}
    return re.sub(rb"\\([0-7]{1,3}|.)", lambda found: bytes([int(found[1], 8)]) if found[1].isdigit()
                  else named.get(found[1], found[1]), raw, flags=re.DOTALL)


def page_text(objects: dict, content: bytes, fonts: dict[bytes, int]) -> list[str]:
    """Read the text of a page. Each BT ... ET block is one line."""
    maps = {name: font_map(objects, number) for name, number in fonts.items()}
    # A string can have the letters BT or ET. Thus read tokens, not blocks.
    token = re.compile(rb"\((?:\\.|[^\\()])*\)|/(\w+) [\d.]+ Tf|\bBT\b", re.DOTALL)
    lines, current = [], {}
    for found in token.finditer(content):
        if found[0] == b"BT":
            lines.append("")
        elif found[1]:
            current = maps[found[1]]
        else:
            glyphs = string_bytes(found[0][1:-1])
            lines[-1] += "".join(current[glyph] for (glyph,) in struct.iter_unpack(">H", glyphs))
    return lines


def read_pdf(data: bytes, with_text: bool) -> dict:
    objects = pdf_objects(data)
    tree = next(head for head, _ in objects.values() if re.search(rb"/Type\s*/Pages\b", head))
    pages = []
    for number in re.findall(rb"(\d+) 0 R", re.search(rb"/Kids\s*\[(.*?)\]", tree)[1]):
        head = objects[int(number)][0]
        shared = re.search(rb"/Resources (\d+) 0 R", head)
        resources = objects[int(shared[1])][0] if shared else head
        page, named = {}, {}
        for kind in [b"XObject", b"Font"]:
            group = re.search(rb"/" + kind + rb"\s*<<(.*?)>>", resources)
            named[kind] = {name: int(target) for name, target in re.findall(rb"/(\w+) (\d+) 0 R", group[1] if group else b"")}
        # A box that is absent is a difference from the file.
        for kind, values in re.findall(rb"/(MediaBox|TrimBox|BleedBox)\s*\[(.*?)\]", head):
            page[kind.decode()] = [round(float(value), 3) for value in values.split()]
        pictures = [objects[target][0] for target in named[b"XObject"].values()]
        ensure(all(re.search(rb"/Subtype\s*/Image", item) for item in pictures), "A page has an object that is no picture")
        page["pictures"] = [[int(re.search(rb"/" + side + rb" (\d+)", item)[1]) for side in [b"Width", b"Height"]]
                            for item in pictures]
        if with_text:
            content = objects[int(re.search(rb"/Contents (\d+)", head)[1])][1]
            page["text"] = page_text(objects, content, named[b"Font"])
        pages.append(page)
    return {"pageCount": int(re.search(rb"/Count (\d+)", tree)[1]), "pages": pages}


def differences(expected: object, found: object, path: str = "") -> list[str]:
    """Name each key path that is different."""
    show = lambda value: "nothing" if value is NOTHING else json.dumps(value)
    lines = []
    if isinstance(expected, dict) and isinstance(found, dict):
        for key in [*expected, *(key for key in found if key not in expected)]:
            lines += differences(expected.get(key, NOTHING), found.get(key, NOTHING), f"{path}.{key}" if path else key)
        return lines
    if isinstance(expected, list) and isinstance(found, list):
        # One more entry in a list must not name all entries after it.
        blocks = [("replace", 0, len(expected), 0, len(found))]
        if len(expected) != len(found):
            blocks = SequenceMatcher(None, [*map(show, expected)], [*map(show, found)], False).get_opcodes()
        for kind, left, left_end, right, right_end in blocks:
            if kind == "equal":
                continue
            while left < left_end and right < right_end:
                lines += differences(expected[left], found[right], f"{path}[{left}]")
                left, right = left + 1, right + 1
            for index in range(left, left_end):
                lines += differences(expected[index], NOTHING, f"{path}[{index}]")
            for index in range(right, right_end):
                lines += differences(NOTHING, found[index], f"{path}[{index}]")
        return lines
    return [] if expected == found else [f"{path}: expected {show(expected)}, found {show(found)}"]


class Studio:
    """The running editor with a person on HTTP and an agent on MCP."""

    def __init__(self, binary: Path, workspace: Path):
        self.binary, self.workspace, self.project = binary, workspace, workspace / "projects" / "work"
        self.server: Server | None = None
        self.mcp: Mcp | None = None

    def start(self) -> None:
        self.server = Server.start(self.binary, self.workspace)
        # `assemblash mcp` finds the running editor and sends each call to it.
        self.mcp = Mcp.start(self.binary, self.workspace, "workflow-agent")

    def stop(self) -> None:
        """Stop both programs, also when one of them does not stop correctly."""
        clients, problems, self.mcp, self.server = [self.mcp, self.server], [], None, None
        for client in filter(None, clients):
            try:
                client.close()
            except (SmokeFailure, OSError) as error:
                problems.append(str(error))
                client.process.kill()
                client.process.wait(timeout=30)
        ensure(not problems, "; ".join(problems))

    def cli(self, *args: object) -> str:
        return run(self.binary, *args).strip()

    def http(self, method: str, route: str, body: object | None = None, status: int = 200) -> dict:
        code, answer = json_request(self.server.base, method, "/api/projects/work" + route, body)
        ensure(code == status, f"HTTP {route}: expected status {status}, found {code}: {answer!r}")
        return answer

    def pages(self) -> list[dict]:
        return self.http("GET", "/pages")["pages"]

    def document(self, page: str) -> dict:
        return self.http("GET", f"/document?pageId={page}")

    def layer(self, page: str, name: str) -> str:
        return next(item["id"] for item in self.document(page)["layers"] if item["name"] == name)

    def review(self, numbers: str, mode: str = "vector") -> list[dict]:
        """Give one list with the warnings of all pages. Each has its page number."""
        answer = self.http("POST", "/export-review", {**PRINT, "pdfMode": mode, "pageNumbers": numbers})
        ensure("refusal" not in json.dumps(answer), f"The review has a refusal: {answer!r}")
        return [{**warning, "page": page["number"]} for page in answer["pages"] for warning in page["warnings"]]

    def export(self, way: str, numbers: str, mode: str) -> tuple[bytes, list[dict]]:
        name = f"{way}-{mode}"
        body = {**PRINT, "pdfMode": mode, "pageNumbers": numbers, "name": name}
        if way == "cli":
            path = self.workspace / f"{name}.pdf"
            answer = self.cli("export", self.project, path, "--format", "pdf", "--print", "--page-size", "a4", "--pdf-mode", mode,
                              "--scale", "1", "--page-numbers", numbers, "--font-store", self.workspace / "fonts", "--warnings-json")
            return path.read_bytes(), json.loads(answer.splitlines()[-1])
        if way == "http":
            answer = self.http("POST", "/export", body)
            status, data = request(self.server.base, "GET", f"/api/projects/work/exports/{name}.pdf")
            ensure(status == 200, f"HTTP download: {status}")
        else:
            answer = self.mcp.tool("export_document", {"project": "work", **body, "overwrite": True})
            data = (self.project / answer["path"]).read_bytes()
        return data, answer["warnings"]

    def both_modes(self) -> dict[str, bytes]:
        return {mode: self.export("http", "1,3", mode)[0] for mode in ["raster", "vector"]}


def same_warnings(reviewed: list[dict], exported: list[dict]) -> bool:
    """An export has no layer name and no details. Compare the other fields."""
    keys = ["code", "message", "layerId", "pageId"]
    return [[item.get(key) for key in keys] for item in reviewed] == [[item.get(key) for key in keys] for item in exported]


def make_project(studio: Studio) -> None:
    """Make the template and the work project. Only the CLI does this."""
    cli, work, template = studio.cli, studio.project, studio.workspace / "projects" / "template"
    cell = (WIDTH - 2 * MARGIN) / 3
    guides = [MARGIN, round(MARGIN + cell, 3), round(MARGIN + 2 * cell, 3), WIDTH - MARGIN]
    text = ["--font", "Noto Sans", "--size", "24"]
    cli("font", "add", FONT, "--license", "OFL-1.1", "--font-store", studio.workspace / "fonts")
    cli("new", template, "--width", WIDTH, "--height", HEIGHT, "--background", "#ffffff", "--name", "A4 template")
    cli("canvas", "set", template, "--margins", MARGIN, "--bleed", MARGIN, "--guides",
        ",".join([*(f"v:{line}" for line in guides), f"h:{HEIGHT / 2}"]))
    heading = cli("add-text", template, "--text", "Heading", *text, "--x", "60", "--y", "60", "--width", "500",
                  "--height", "40", "--layer-name", "Heading")
    cli("slot", "define", template, "--name", "heading", "--layer", heading)

    cli("new", work, "--from", template, "--name", "Work")
    source, copy = (json.loads(cli("show", project)) for project in [template, work])
    ensure(copy["canvas"] == source["canvas"] and len(copy["canvas"]["guides"]) == 5, "The copy has another canvas or no layout grid")
    ensure(copy["id"] != source["id"] and copy["layers"][0]["id"] != heading, "The copy has the IDs of the template")
    ensure(copy["slots"][0]["layer"] == copy["layers"][0]["id"], "The slot of the copy does not name its own layer")
    for _ in range(3):
        cli("page", "duplicate", work, copy["id"])
    pages = [page["pageId"] for page in json.loads(cli("page", "list", work, "--json"))["pages"]]
    ensure(len(set(pages)) == 4 and pages[0] == copy["id"], "The project does not have four pages")
    headings = ["Page one", "Page two", "Page three", "DRAFT"]
    for page, words in zip(pages, headings):
        document = json.loads(cli("show", work, "--page", page))
        ensure(document["canvas"] == source["canvas"], "A page has another canvas")
        cli("set", work, "--page", page, "--layer", document["layers"][0]["id"], "--text", words)

    def add(page: int, command: str, name: str, x: float, y: float, width: float, height: float, *more: object) -> str:
        return cli(command, work, *more, "--page", pages[page - 1], "--layer-name", name,
                   f"--x={x}", f"--y={y}", "--width", width, "--height", height)

    photo = studio.workspace / "photo.png"
    photo.write_bytes(small_png(40, 30))
    # This box is exactly on the top and the right margin line. It is correct.
    add(1, "add-text", "On the margin line", round(WIDTH - MARGIN - 250, 6), round(MARGIN, 6), 250, 40,
        "--text", "On the line", *text)
    add(1, "add-image", "Shared photo", 60, 200, 200, 150, "--file", photo)
    add(2, "add-rect", "Band", -5, 300, 300, 40, "--fill", "#336699")
    add(2, "add-text", "Caption", 4, 400, 200, 40, "--text", "Too near the edge", *text)
    shadow = add(3, "add-image", "Shared photo", 60, 200, 100, 75, "--file", photo)
    cli("style", work, "--page", pages[2], "--layer", shadow, "--effects", json.dumps(SHADOW))
    add(3, "add-rect", "Rule", 60, round(HEIGHT - 10, 6), 300, 4, "--fill", "#993333")
    # The draft page has a font that is not installed. An export must not read it.
    add(4, "add-text", "Draft note", 1, 300, 200, 40, "--text", "DRAFT note", "--font", "Not Installed", "--size", "24")
    ensure(len(list((work / "assets").iterdir())) == 1, "The shared picture is not one file")


def workflow(studio: Studio) -> dict:
    """Do all steps. Give the values for the comparison with the file."""
    make_project(studio)
    print("1 template, copy, three pages, one draft page: done")

    studio.start()
    pages = [page["pageId"] for page in studio.pages()]
    first_review = studio.review("1-3")
    ensure(len({item["code"] for item in first_review}) >= 4, f"There are not four kinds of warnings: {first_review!r}")
    ensure(same_warnings(first_review, studio.export("http", "1-3", "vector")[1]), "The review and the export are different")
    draft = studio.http("POST", "/export-review", {**PRINT, "pageNumbers": "4"})["pages"][0]
    ensure(draft.get("refusal", {}).get("code") == "missingFont", f"The draft page is not refused: {draft!r}")
    rule = studio.layer(pages[2], "Rule")
    studio.http("POST", "/operations", {"pageId": pages[2], "actor": {"kind": "human"},
        "operation": {"op": "move", "id": rule, "dx": 0, "dy": -200}})
    corrected = [item for item in first_review if item["layerId"] != rule]
    ensure(len(corrected) == len(first_review) - 1, "The layer to correct does not have one warning")
    ensure(studio.review("1-3") == corrected, "The correction changed another entry or the order")
    print(f"2 review: {len(first_review)} warnings, one corrected, the others stay: done")

    first = {}
    for mode in ["raster", "vector"]:
        results = {way: studio.export(way, "1,3", mode) for way in ["cli", "http", "mcp"]}
        first[mode] = results["cli"][0]
        reviewed = studio.review("1,3", mode)
        for way, (data, warnings) in results.items():
            ensure(data == first[mode], f"The {mode} PDF of {way} has other bytes than the PDF of the CLI")
            ensure(same_warnings(reviewed, warnings), f"The {mode} export of {way} has other warnings than the review")
    print("3 pages 1 and 3, raster and vector, the same bytes from CLI, HTTP and MCP: done")

    studio.stop()
    studio.start()
    ensure(studio.review("1-3") == corrected, "The warnings are different after a new start")
    studio.http("POST", "/undo", {})
    ensure(studio.review("1-3") == first_review, "Undo does not bring the first warnings back")
    undone = studio.both_modes()
    ensure(all(undone[mode] != first[mode] for mode in first), "Undo does not change the export")
    studio.http("POST", "/redo", {})
    ensure(studio.review("1-3") == corrected and studio.both_modes() == first, "Redo does not give the first export again")
    print("4 new start of the editor, undo, redo, the first bytes again: done")

    both_edit(studio, pages)
    print("5 person and agent edit in turn, old versions are refused: done")

    before = studio.both_modes()
    canvases = [studio.document(page)["canvas"] for page in pages]
    for page in [pages[0], pages[2]]:
        studio.mcp.tool("update_canvas", {"project": "work", "pageId": page, "guides": []})
        ensure(not studio.document(page)["canvas"].get("guides"), "The guides are still there")
    ensure(studio.both_modes() == before, "The guides are in the export")
    for _ in range(2):
        studio.mcp.tool("undo", {"project": "work"})
    ensure([studio.document(page)["canvas"] for page in pages] == canvases, "Undo does not bring the guides back")
    print("6 the export has no guides: done")

    result = {
        "warnings": [{"page": item["page"], "code": item["code"], "layer": item.get("layerName"),
                      "details": item.get("details")} for item in first_review],
        "pages1And3": {mode: read_pdf(data, mode == "vector") for mode, data in before.items()},
        "pages1To3": read_pdf(studio.export("http", "1-3", "vector")[0], True),
    }
    ensure("DRAFT" not in json.dumps(result), "The draft page is in an export")
    return result


def both_edit(studio: Studio, pages: list[str]) -> None:
    """The person uses HTTP and the agent uses MCP, on the same editor."""
    def person(page: int, name: str, text: str, revision: str, status: int = 200) -> dict:
        return studio.http("POST", "/operations", {"pageId": pages[page - 1], "actor": {"kind": "human"},
            "expectedRevision": revision,
            "operation": {"op": "update", "id": studio.layer(pages[page - 1], name), "text": text}}, status)

    def agent(page: int, name: str, text: str, version: int) -> dict:
        return {"project": "work", "pageId": pages[page - 1], "layerId": studio.layer(pages[page - 1], name),
                "text": text, "expectedVersion": version}

    old = studio.pages()
    edits = [("human", 1, "Heading", "Page one (A4): office by a person"), ("agent", 2, "Caption", "Caption by an agent"),
             ("human", 3, "Heading", "Page three by a person"), ("agent", 1, "On the margin line", "Line by an agent")]
    for kind, page, name, text in edits:
        now = studio.pages()[page - 1]
        if kind == "human":
            person(page, name, text, now["revision"])
        else:
            studio.mcp.tool("update_layer", agent(page, name, text, now["version"]))
        last = studio.http("GET", "/pages")["undoStep"]
        ensure(last["actor"]["kind"] == kind and last["pageId"] == pages[page - 1], f"The history has another actor or page: {last!r}")
    before = durable(studio.project)
    refusal = person(1, "Heading", "Old", old[0]["revision"], 409)
    ensure(refusal["error"]["code"] == "versionConflict", f"HTTP gives another code: {refusal!r}")
    mcp_refusal(studio.mcp, "update_layer", agent(1, "Heading", "Old", old[0]["version"]), "versionConflict")
    ensure(durable(studio.project) == before, "A refused write changed the project")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--binary", required=True, type=Path)
    parser.add_argument("--workspace", type=Path, help="an empty folder; without it, the script uses a temporary folder")
    parser.add_argument("--write-expected", action="store_true", help="write the expected file again and compare nothing")
    args = parser.parse_args()
    sys.stdout.reconfigure(errors="backslashreplace", line_buffering=True)
    for name in ["ASSEMBLASH_FONT_STORE", "ASSEMBLASH_WORKSPACE", "ASSEMBLASH_BIND", "ASSEMBLASH_TOKEN"]:
        os.environ.pop(name, None)
    try:
        binary = args.binary.resolve()
        ensure(binary.is_file(), f"The program does not exist: {binary}")
        with tempfile.TemporaryDirectory(prefix="page-workflow-", ignore_cleanup_errors=True) as temporary:
            workspace = (args.workspace or Path(temporary)).resolve()
            ensure(not workspace.exists() or not any(workspace.iterdir()), f"The folder must be empty: {workspace}")
            (workspace / "projects").mkdir(parents=True)
            studio = Studio(binary, workspace)
            try:
                result = workflow(studio)
            finally:
                studio.stop()
        if args.write_expected:
            EXPECTED.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
            print(f"wrote {EXPECTED.name}")
            return 0
        lines = differences(json.loads(EXPECTED.read_text(encoding="utf-8")), result)
        ensure(not lines, f"{len(lines)} difference(s) from {EXPECTED.name}:\n" + "\n".join(lines))
        print("7 same values as the expected file: done")
        print("ok")
        return 0
    except (SmokeFailure, subprocess.TimeoutExpired, OSError, LookupError, TypeError, ValueError) as error:
        # A second problem, for example at the stop, must not hide the first one.
        while error is not None:
            print(f"failed: {type(error).__name__}: {error}")
            error = error.__context__
        return 1


if __name__ == "__main__":
    sys.exit(main())
