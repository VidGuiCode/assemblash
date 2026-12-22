//! What a client of HTTP or MCP sees in place of a path on this machine.
//!
//! An error of the core names the full path of a file. That is right on the
//! command line, where the person has the files. A client of the server has no
//! use for the path, and it can show the name of the person and how the
//! machine is set up.
//!
//! So each transport sends every refusal through [`ClientPaths`], in one
//! place: the router for HTTP, and the tool call for MCP. The errors
//! themselves stay as they are.

use std::path::{Path, PathBuf};

use assemblash_core::pages::PAGES_DIR;
use assemblash_core::workspace::Workspace;
use serde_json::{json, Value};

/// The folders that a client does not see.
#[derive(Debug, Clone, Default)]
pub struct ClientPaths {
    /// Each folder of projects or of one project, as an error can write it,
    /// with the name of the project for one project.
    folders: Vec<(String, Option<String>)>,
    /// The workspace folder, for the other files in it.
    roots: Vec<String>,
}

/// The file that a refusal is about.
#[derive(Debug, Clone, PartialEq, Eq)]
struct Named {
    project: String,
    /// In the project folder, `/`-separated. Empty for the folder itself.
    path: String,
}

impl ClientPaths {
    /// For a server of a workspace.
    pub fn of_workspace(workspace: &Workspace) -> Self {
        Self {
            folders: written(&workspace.projects_dir())
                .map(|folder| (folder, None))
                .collect(),
            roots: written(workspace.root()).collect(),
        }
    }

    /// For a server of one project folder.
    pub fn of_project(directory: &Path, name: &str) -> Self {
        Self {
            folders: written(directory)
                .map(|folder| (folder, Some(name.to_owned())))
                .collect(),
            // Its fonts come from the workspace of this machine.
            roots: Workspace::default_dir()
                .iter()
                .flat_map(|root| written(root))
                .collect(),
        }
    }

    /// The text of a message without a path of this machine.
    pub fn text(&self, text: &str) -> String {
        self.shorten(text).0
    }

    /// A refusal without a path of this machine. When the message named a
    /// file of a project, `details` gets `project`, `path` in the project
    /// folder, and `pageId` for a file of a page. A field that is there stays.
    pub fn refusal(&self, message: &str, details: &Value) -> (String, Value) {
        let (mut message, named) = self.shorten(message);
        let mut details = self.value(details);
        // The path alone does not say which project it is in.
        if let Some(named) = named.as_ref().filter(|named| !named.path.is_empty()) {
            message.push_str(&format!(" (project {})", named.project));
        }
        if let (Some(named), Some(fields)) = (named, details.as_object_mut()) {
            let page = named
                .path
                .strip_prefix(PAGES_DIR)
                .and_then(|rest| rest.strip_prefix('/'))
                .and_then(|rest| rest.split_once('/'))
                .map(|(page, _)| page.to_owned());
            for (key, value) in [
                ("project", Some(named.project)),
                ("pageId", page),
                ("path", Some(named.path).filter(|path| !path.is_empty())),
            ] {
                if let Some(value) = value {
                    fields.entry(key).or_insert_with(|| json!(value));
                }
            }
        }
        (message, details)
    }

    fn value(&self, value: &Value) -> Value {
        match value {
            Value::String(text) => Value::String(self.text(text)),
            Value::Array(items) => items.iter().map(|item| self.value(item)).collect(),
            Value::Object(fields) => fields
                .iter()
                .map(|(key, value)| (key.clone(), self.value(value)))
                .collect(),
            other => other.clone(),
        }
    }

    fn shorten(&self, text: &str) -> (String, Option<Named>) {
        let mut text = text.to_owned();
        let mut named = None;
        for (folder, one) in &self.folders {
            let mut from = 0;
            while let Some(found) = text[from..].find(folder.as_str()) {
                let at = from + found;
                let rest = &text[at + folder.len()..];
                // `/w/projects-old` is another folder than `/w/projects`.
                let whole = match one {
                    Some(_) => {
                        !rest.starts_with(|c: char| c.is_alphanumeric() || "-_.".contains(c))
                    }
                    None => rest.starts_with(is_separator),
                };
                if !whole {
                    from = at + folder.len();
                    continue;
                }
                let rest = rest.trim_start_matches(is_separator);
                let (project, path) = match one {
                    Some(project) => (project.clone(), rest),
                    None => {
                        let (project, rest) = rest.split_at(project_name_length(rest));
                        (project.to_owned(), rest.trim_start_matches(is_separator))
                    }
                };
                let (path, after) = path.split_at(path_length(path));
                let path = path.replace("\\\\", "/").replace('\\', "/");
                let shown = if path.is_empty() { &project } else { &path };
                let changed = format!("{}{shown}{after}", &text[..at]);
                from = at + shown.len();
                named.get_or_insert(Named { project, path });
                text = changed;
            }
        }
        for root in &self.roots {
            for separator in ["/", "\\\\", "\\"] {
                text = text.replace(&format!("{root}{separator}"), "");
            }
            text = text.replace(root.as_str(), "the workspace");
        }
        (text, named)
    }
}

/// The ways an error writes this folder: as it was given, its real path, and
/// each of them as a debug string, which doubles a `\`.
fn written(folder: &Path) -> impl Iterator<Item = String> {
    let real = std::fs::canonicalize(folder).ok();
    let mut found: Vec<String> = Vec::new();
    for path in [Some(PathBuf::from(folder)), real].into_iter().flatten() {
        let text = path.display().to_string();
        // Windows writes a real path as `\\?\C:\…`.
        let plain = text.strip_prefix(r"\\?\").map(str::to_owned);
        for text in [Some(text), plain].into_iter().flatten() {
            let debug = text.replace('\\', "\\\\");
            for text in [text, debug] {
                // A workspace at `/` or in the folder of the process has no
                // text that a message can be searched for.
                if text.len() > 1 && !found.contains(&text) {
                    found.push(text);
                }
            }
        }
    }
    // The longest first: one can be the start of another.
    found.sort_by_key(|text| std::cmp::Reverse(text.len()));
    found.into_iter()
}

fn is_separator(character: char) -> bool {
    matches!(character, '/' | '\\')
}

/// Where the name of a project ends: at a character that no name has. A name
/// can have a space, so the folder of a project at the end of a path is cut at
/// the words that the messages put after it.
fn project_name_length(text: &str) -> usize {
    let end = text
        .find(|c: char| is_separator(c) || c.is_control() || "\"':*?<>|;,".contains(c))
        .unwrap_or(text.len());
    let followed_by_path = text[end..].starts_with(is_separator);
    if followed_by_path {
        return end;
    }
    [" is ", " does ", " has ", " holds ", " cannot ", " line "]
        .iter()
        .filter_map(|word| text[..end].find(word))
        .min()
        .unwrap_or(end)
}

/// Where a path in a project ends. Its folders and files have no space.
fn path_length(text: &str) -> usize {
    text.find(|c: char| c.is_whitespace() || "\"';,:".contains(c))
        .unwrap_or(text.len())
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used)]

    use super::*;

    fn paths(projects: &str, root: &str) -> ClientPaths {
        ClientPaths {
            folders: written(Path::new(projects)).map(|f| (f, None)).collect(),
            roots: written(Path::new(root)).collect(),
        }
    }

    #[test]
    fn a_path_becomes_the_project_the_page_and_the_path_in_it() {
        let paths = paths("/w/projects", "/w");
        for (message, short, details) in [
            (
                "/w/projects/my deck/pages/doc_A/document.json is not a readable document: line 1",
                "pages/doc_A/document.json is not a readable document: line 1 (project my deck)",
                json!({ "project": "my deck", "path": "pages/doc_A/document.json", "pageId": "doc_A" }),
            ),
            (
                "reading /w/projects/a/pages.json: denied",
                "reading pages.json: denied (project a)",
                json!({ "project": "a", "path": "pages.json" }),
            ),
            (
                "/w/projects/my deck is not an Assemblash project",
                "my deck is not an Assemblash project",
                json!({ "project": "my deck" }),
            ),
            (
                "copying /w/projects/a/history/x.json: from /w/projects/b/pages.json",
                "copying history/x.json: from pages.json (project a)",
                json!({ "project": "a", "path": "history/x.json" }),
            ),
            (
                r#"file "/w/projects/a/assets/x.png" changed"#,
                r#"file "assets/x.png" changed (project a)"#,
                json!({ "project": "a", "path": "assets/x.png" }),
            ),
            (
                "reading /w/projects-old/a/pages.json: denied",
                "reading projects-old/a/pages.json: denied",
                json!({}),
            ),
            (
                "no project named \"x\" in /w",
                "no project named \"x\" in the workspace",
                json!({}),
            ),
            (
                "no font in /w/fonts/a.ttf",
                "no font in fonts/a.ttf",
                json!({}),
            ),
            (
                "page doc_A is not in this project",
                "page doc_A is not in this project",
                json!({}),
            ),
        ] {
            assert_eq!(
                paths.refusal(message, &json!({})),
                (short.to_owned(), details),
                "{message}"
            );
        }
        // What is there stays, and a path in it goes too.
        let given = json!({ "project": "own", "files": ["/w/projects/a/x.png"], "n": 3 });
        let (_, details) = paths.refusal("reading /w/projects/a/pages.json: no", &given);
        assert_eq!(details["project"], "own");
        assert_eq!(details["n"], 3);
        assert!(!details.to_string().contains("/w/"), "{details}");
    }

    #[test]
    fn a_windows_path_is_shortened_in_each_form() {
        let paths = paths(r"C:\Users\me\w\projects", r"C:\Users\me\w");
        for message in [
            r"C:\Users\me\w\projects\deck\pages\doc_A\document.json is damaged",
            r#""C:\\Users\\me\\w\\projects\\deck\\pages\\doc_A\\document.json" is damaged"#,
        ] {
            let (text, details) = paths.refusal(message, &json!({}));
            assert!(!text.contains("Users"), "{text}");
            assert_eq!(details["path"], "pages/doc_A/document.json", "{text}");
            assert_eq!(details["pageId"], "doc_A");
            assert_eq!(details["project"], "deck");
        }
        assert_eq!(
            paths.text(r"no font in C:\Users\me\w\fonts\a.ttf"),
            r"no font in fonts\a.ttf"
        );
    }

    #[test]
    fn a_server_of_one_project_names_that_project() {
        let paths = ClientPaths::of_project(Path::new("/home/me/deck"), "deck");
        let (text, details) = paths.refusal("reading /home/me/deck/pages.json: no", &json!({}));
        assert_eq!(text, "reading pages.json: no (project deck)");
        assert_eq!(details, json!({ "project": "deck", "path": "pages.json" }));
    }
}
