# Live workspace events

Assemblash 1.16.4 adds a public stream of server-sent events (SSE).
Use the stream to follow changes from Studio, HTTP clients, connected MCP agents and forwarded CLI commands.
The server sends summaries. Read the document or journal when you need the full data.

## Connect a client

1. Use the same server and credentials as for the [HTTP API](automation.md#self-hosting-and-tokens).
2. Open `GET /api/events`. The response has type `text/event-stream`.
3. Read the `id` and JSON `data` of each message.
4. Save the ID after you process the message.
5. On a reconnect, send that ID in the `Last-Event-ID` header.

On a server with a token, use an `Authorization: Bearer` header or the browser session cookie.
A request without valid credentials returns `401`. Do not put a token in the URL.
In a browser, sign in to Studio first. Use `EventSource` on the same origin.
The browser sends the cookie and manages `Last-Event-ID` for you.

```js
const stream = new EventSource("/api/events");
stream.onmessage = ({ data }) => {
  const event = JSON.parse(data);
  switch (event.type) {
    case "snapshot":
      console.log(event.agents, event.activity);
      break;
    case "project":
      console.log(event.activity.project, event.activity.transaction);
      break;
    case "agents":
      console.log(event.agents);
      break;
    case "assets":
      console.log("Read the document again", event.project);
      break;
    case "workspace":
      console.log("Read the workspace again");
      break;
  }
};
// Call stream.close() when you finish.
```

IDs are opaque strings. Do not parse them or use them as document versions.
The stream uses the default `message` event. Ignore keep-alive comments.
Disable response buffering on a reverse proxy.

## Process the messages

| `type` | Data | Client action |
| --- | --- | --- |
| `snapshot` | `agents` and `activity` arrays | Replace both lists. Read the open documents again. |
| `project` | One `activity` object | Check the project and document IDs. Read the changed document. |
| `agents` | An `agents` array | Replace the list of connected MCP agents. |
| `assets` | `project`, `documentId` and `version` | Read the document again. An asset import can keep the same version. |
| `workspace` | No other required fields | Refresh the project list, activity, fonts and open documents. |

A connection without a cursor starts with a snapshot.
The server keeps up to 256 messages and 1,048,576 bytes of JSON for replay.
A valid cursor resumes after the last processed message.
A restart, an invalid cursor or a replay gap gives a new snapshot.
A slow client can receive this snapshot on its current connection.

When a project is closed, the CLI can write directly to disk.
After a successful write, it sends `POST /api/workspace-changed` with `{}` to the verified local editor.
This request requires the usual credentials. It returns `204` and sends a `workspace` event.
The request does not open a project or add a journal entry.
The CLI skips this notification with `--no-forward`. A missing editor does not prevent local writes.

`GET /api/activity` returns the current snapshot as JSON.
The snapshot contains up to 50 recent edits since server start, oldest first.
It lists up to 64 connected agents. Each agent has a display `name`.
The optional `tool` gives the most recent tool call that is still active.

Studio switches to a check every 1.5 seconds after three stream failures.
The status area shows the change. Studio tries to reconnect and stops these checks when the stream recovers.

## Read an edit

An example `project` message follows.

```json
{
  "type": "project",
  "activity": {
    "project": "card",
    "documentId": "doc_01M8HD41NJWXHHV8XD1T99BAQA",
    "version": 4,
    "sequence": 6,
    "transaction": "txn_01M8HD41NJJ2A3QZEM91GQC3H0",
    "actor": { "kind": "agent", "detail": "Canvas helper" },
    "source": "mcp",
    "operation": "batch",
    "created": [],
    "changed": ["layer_01M8HD41NJWXHHV8XD1T99BAQR"],
    "removed": [],
    "recordedAt": 1797292800000,
    "committedAt": 1797292800003
  }
}
```

- `project` identifies the project directory. Verify `documentId` because another project can use the same directory name.
- `version` is the document version after the change. Undo can decrease it.
- `sequence` counts all journal entries, including undo and redo.
  `GET /api/projects/{id}/history?tail=50` returns the total `sequence` before the limit applies.
- `transaction` identifies the journal entry. Use it to recognise a repeated message.
- `actor.kind` is `human`, `agent`, `script` or `adapter`. The optional `actor.detail` gives a display label.
- `source` is `http`, `cli` or `mcp`. The CLI sends `X-Assemblash-Client: cli` when it forwards a write.
  The journal records the actor. The source label is available in live activity only.
- `operation` gives the operation name, `batch`, `undo` or `redo`.
- `created`, `changed` and `removed` each list up to 24 layer IDs.
  Undo and redo give empty lists. Read the journal for the original operations.
- `recordedAt` is the optional journal time. `committedAt` gives the time just after the commit.
  Both use Unix milliseconds. A zero `committedAt` means the clock was unavailable.

The server limits display labels to 96 UTF-8 bytes. Treat these labels and the source as untrusted display data.
Do not use them for access control. Do not put secrets in names or IDs.
The server omits layer IDs longer than 128 bytes.
It sends `workspace` if a project, document or transaction ID exceeds that limit.
The stream does not include operation arguments or layer contents.

## Undo the newest agent edit

Read the latest entry for the project. Check that the actor is an agent.
Only an applied operation or batch can use this control.
Send both values from that entry to `POST /api/projects/{id}/undo`.

```json
{
  "actor": { "kind": "human" },
  "expectedVersion": 4,
  "agentTransaction": "txn_01M8HD41NJJ2A3QZEM91GQC3H0"
}
```

The server checks the version, newest transaction and actor under the project lock.
If the check fails, the server returns `409 agentStepChanged`. It does not undo a change.
Read the journal again. Do not repeat the request without the two checks.
A request with only one check returns `400`. Redo does not accept these checks.
Ordinary undo still accepts a request without either field.

From 1.17.7, you can undo or redo one named step of any actor.
See [Undo or redo one step](automation.md#undo-or-redo-one-step).

## Compatibility

Use `GET /api/schema/event` to read the JSON Schema.
The repository includes the [JSON Schema](../schema/event.schema.json) and [TypeScript declarations](../schema/event.d.ts).
Both come from the Rust event types.

Ignore unknown event types and fields. A new release can add them.
Removal or renaming of a public event type or field requires a major version change.
