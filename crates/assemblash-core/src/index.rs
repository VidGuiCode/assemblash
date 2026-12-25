//! `index.db` — a cache of what is in the workspace, and never a source of
//! truth.
//!
//! # The rule
//!
//! **Delete it and nothing is lost.** It rebuilds by scanning `projects/`.
//! Corruption or a schema this build does not recognise is not an error a
//! person should ever see: it is a reason to throw the file away and build it
//! again. Absent entirely, every caller falls back to a directory scan and the
//! product behaves exactly as it did before this file existed.
//!
//! That rule is what makes an index safe to add at all. No operation writes
//! here instead of to a document, no render consults it, and nothing in it is
//! the only copy of anything. It exists so a project browser holding two
//! hundred projects does not have to open and parse two hundred documents to
//! draw a list.
//!
//! # What it does not do
//!
//! It does not *make* thumbnails. Rendering needs the renderer, and the
//! renderer depends on this crate rather than the other way round, so the
//! server renders and hands the bytes in. They are stored against the document
//! version they were made from, which is what makes a stale thumbnail
//! impossible rather than merely unlikely.

use std::path::{Path, PathBuf};

use rusqlite::{Connection, OptionalExtension as _};

use crate::workspace::{ProjectId, Workspace};

/// File name of the cache inside the workspace.
pub const INDEX_FILE: &str = "index.db";

/// Schema this build writes and reads.
///
/// A file carrying anything else is discarded and rebuilt. There is
/// deliberately no migration: a migration is what you write for data you
/// cannot recreate, and every row here can be recreated by reading the
/// projects directory.
const SCHEMA_VERSION: i64 = 2;

const SCHEMA: &str = "
CREATE TABLE projects (
    id            TEXT PRIMARY KEY,
    name          TEXT,
    document_id   TEXT NOT NULL,
    version       INTEGER NOT NULL,
    layers        INTEGER NOT NULL,
    width         REAL NOT NULL,
    height        REAL NOT NULL,
    modified      INTEGER,
    source_size   INTEGER NOT NULL,
    source_stamp  INTEGER NOT NULL,
    is_template   INTEGER NOT NULL,
    search_id     TEXT NOT NULL,
    sort_name     TEXT NOT NULL,
    thumbnail     BLOB,
    thumb_version INTEGER
);
CREATE INDEX projects_modified ON projects (modified DESC);
";

/// One project, as the cache remembers it.
#[derive(Debug, Clone, PartialEq)]
pub struct IndexedProject {
    /// Project id, which is its directory name.
    pub id: ProjectId,
    /// Human-facing document name, if it has one.
    pub name: Option<String>,
    /// Document id.
    pub document_id: String,
    /// Document version when it was indexed.
    pub version: u64,
    /// How many layers it has, counting nested ones.
    pub layers: usize,
    /// Canvas width.
    pub width: f64,
    /// Canvas height.
    pub height: f64,
    /// Modification time of `document.json`, in milliseconds since the epoch.
    pub modified: i64,
}

/// Order of the projects in a workspace listing. The project id breaks ties.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ProjectOrder {
    /// Most recently saved first.
    Modified,
    /// Lowercase display name, or the project id if the name is empty.
    Name,
}

/// Additional fields for the project browser. Keep the public IndexedProject
/// structure usable by clients that construct it themselves.
#[derive(Debug, Clone, PartialEq)]
pub struct ListedProject {
    /// Metadata from the document and its file.
    pub project: IndexedProject,
    /// Preserve the difference between the Unix epoch and an unknown time.
    pub modified_ms: Option<i64>,
    /// The document has at least one template slot.
    pub is_template: bool,
}

/// The workspace cache.
pub struct Index {
    connection: Connection,
    path: PathBuf,
}

impl std::fmt::Debug for Index {
    fn fmt(&self, formatter: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        formatter
            .debug_struct("Index")
            .field("path", &self.path)
            .finish()
    }
}

impl Index {
    /// Opens the workspace's cache, rebuilding it if it is unusable.
    ///
    /// Returns `None` only when a usable file cannot be created at all — a
    /// read-only workspace, say. Every caller must work without one, so there
    /// is nothing to report and no error to propagate.
    pub fn open(root: &Path) -> Option<Self> {
        let path = root.join(INDEX_FILE);
        match Self::open_existing(&path) {
            Some(index) => Some(index),
            None => {
                // Unreadable, corrupt, or written by a schema this build does
                // not know. All three have the same answer.
                let _ = std::fs::remove_file(&path);
                Self::create(&path)
            }
        }
    }

    fn open_existing(path: &Path) -> Option<Self> {
        if !path.is_file() {
            return None;
        }
        let connection = Connection::open(path).ok()?;
        let version: i64 = connection
            .query_row("PRAGMA user_version", [], |row| row.get(0))
            .ok()?;
        if version != SCHEMA_VERSION {
            return None;
        }
        // Proves the tables are really there and readable, which a header
        // check alone does not: a truncated file can still report its
        // user_version.
        connection
            .query_row("SELECT count(*) FROM projects", [], |row| {
                row.get::<_, i64>(0)
            })
            .ok()?;
        Some(Self {
            connection,
            path: path.to_path_buf(),
        })
    }

    fn create(path: &Path) -> Option<Self> {
        let connection = Connection::open(path).ok()?;
        connection.execute_batch(SCHEMA).ok()?;
        connection
            .pragma_update(None, "user_version", SCHEMA_VERSION)
            .ok()?;
        Some(Self {
            connection,
            path: path.to_path_buf(),
        })
    }

    /// Where the file is.
    pub fn path(&self) -> &Path {
        &self.path
    }

    /// Brings the cache up to date with the projects directory.
    ///
    /// A project whose `document.json` has the same modification time and size
    /// as when it was indexed is skipped without being read, which is what
    /// keeps a second pass over two hundred projects cheap. Anything that no
    /// longer reads as a project is dropped from the cache rather than
    /// failing the refresh — the project's own endpoint still reports exactly
    /// what is wrong with it.
    pub fn refresh(&self, workspace: &Workspace) -> usize {
        self.refresh_reporting(workspace, &mut |_, _| {})
    }

    /// [`Index::refresh`], and `report` is told about each project that does
    /// not load, with its error. Such a project is left out of the cache.
    pub fn refresh_reporting(
        &self,
        workspace: &Workspace,
        report: &mut dyn FnMut(&ProjectId, &crate::storage::StorageError),
    ) -> usize {
        self.try_refresh_reporting(workspace, report)
            .unwrap_or_default()
    }

    /// Update the cache in one transaction. If a read or a write fails, or
    /// another folder took the path of the workspace, the cache stays as it
    /// was. Then return None so a listing can use the workspace directly.
    pub fn try_refresh_reporting(
        &self,
        workspace: &Workspace,
        report: &mut dyn FnMut(&ProjectId, &crate::storage::StorageError),
    ) -> Option<usize> {
        let ids = workspace.projects().ok()?;
        let tx = self.connection.unchecked_transaction().ok()?;
        let mut indexed = 0;

        for id in &ids {
            let directory = workspace.project_dir(id);
            let source = directory.join(crate::storage::DOCUMENT_FILE);
            let metadata = std::fs::metadata(&source).ok()?;
            // Keep the full file timestamp for invalidation. An undo and
            // another edit can reuse both the version and the file size.
            let elapsed = metadata
                .modified()
                .ok()
                .and_then(|time| time.duration_since(std::time::UNIX_EPOCH).ok());
            let stamp = elapsed
                .and_then(|time| i64::try_from(time.as_nanos()).ok())
                .unwrap_or(0);
            let modified = elapsed.and_then(|time| i64::try_from(time.as_millis()).ok());
            let size = metadata.len() as i64;

            let known: Option<(i64, i64)> = tx
                .prepare_cached("SELECT source_stamp, source_size FROM projects WHERE id = ?1")
                .ok()?
                .query_row([id.as_str()], |row| Ok((row.get(0)?, row.get(1)?)))
                .optional()
                .ok()?;
            if stamp != 0 && known == Some((stamp, size)) {
                continue;
            }

            match crate::storage::load(&directory) {
                Ok(document) => {
                    let mut layers = 0usize;
                    document.walk_layers(&mut |_| layers += 1);
                    // SQLite lower() only handles ASCII. Fold names and ids
                    // here so the directory scan and index agree on accents.
                    let sort_name = document
                        .name
                        .as_deref()
                        .filter(|n| !n.is_empty())
                        .unwrap_or_else(|| id.as_str())
                        .to_lowercase();
                    tx.execute(
                        "INSERT INTO projects
                           (id, name, document_id, version, layers, width, height,
                            modified, source_size, source_stamp, is_template, search_id, sort_name)
                         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)
                         ON CONFLICT(id) DO UPDATE SET
                           name = excluded.name,
                           document_id = excluded.document_id,
                           version = excluded.version,
                           layers = excluded.layers,
                           width = excluded.width,
                           height = excluded.height,
                           modified = excluded.modified,
                           source_size = excluded.source_size,
                           source_stamp = excluded.source_stamp,
                           is_template = excluded.is_template,
                           sort_name = excluded.sort_name,
                           -- The document changed, so any thumbnail of it is
                           -- of something that no longer exists.
                           thumbnail = NULL,
                           thumb_version = NULL",
                        rusqlite::params![
                            id.as_str(),
                            document.name,
                            document.id.to_string(),
                            document.version as i64,
                            layers as i64,
                            document.canvas.width,
                            document.canvas.height,
                            modified,
                            size,
                            stamp,
                            !document.slots.is_empty(),
                            id.as_str().to_lowercase(),
                            sort_name,
                        ],
                    )
                    .ok()?;
                    indexed += 1;
                }
                Err(error) => {
                    report(id, &error);
                    tx.execute("DELETE FROM projects WHERE id = ?1", [id.as_str()])
                        .ok()?;
                }
            }
        }

        // Anything the cache holds that is no longer on disk.
        let live: std::collections::BTreeSet<&str> = ids.iter().map(ProjectId::as_str).collect();
        let cached = tx
            .prepare("SELECT id FROM projects")
            .ok()?
            .query_map([], |row| row.get::<_, String>(0))
            .ok()?
            .collect::<Result<Vec<_>, _>>()
            .ok()?;
        for id in cached {
            if !live.contains(id.as_str()) {
                tx.execute("DELETE FROM projects WHERE id = ?1", [id])
                    .ok()?;
            }
        }
        // The documents were read through the path. When it leads to another
        // folder now, some of them belong to that folder: nothing is kept.
        workspace.folder().check().ok()?;
        tx.commit().ok()?;
        Some(indexed)
    }

    /// Every project, most recently modified first.
    pub fn recents(&self, limit: usize) -> Vec<IndexedProject> {
        self.search("", limit)
    }

    /// Projects whose id or name contains the query, most recent first.
    pub fn search(&self, query: &str, limit: usize) -> Vec<IndexedProject> {
        self.list(query, ProjectOrder::Modified, false, limit)
            .unwrap_or_default()
            .into_iter()
            .map(|row| row.project)
            .collect()
    }

    /// Apply both filters and the order before the limit. A failed query
    /// returns None so the caller can still scan the workspace.
    pub fn list(
        &self,
        query: &str,
        order: ProjectOrder,
        templates_only: bool,
        limit: usize,
    ) -> Option<Vec<ListedProject>> {
        let order = match order {
            ProjectOrder::Modified => "modified DESC",
            ProjectOrder::Name => "sort_name ASC",
        };
        let sql = format!(
            "SELECT id, name, document_id, version, layers, width, height, modified, is_template
               FROM projects
              WHERE (?1 = '' OR instr(search_id, ?1) > 0 OR instr(sort_name, ?1) > 0)
                AND (NOT ?2 OR is_template)
              ORDER BY {order}, id ASC LIMIT ?3"
        );
        let mut statement = self.connection.prepare(&sql).ok()?;
        let mut rows = statement
            .query(rusqlite::params![
                query.to_lowercase(),
                templates_only,
                i64::try_from(limit).unwrap_or(i64::MAX)
            ])
            .ok()?;
        let mut projects = Vec::new();
        while let Some(row) = rows.next().ok()? {
            let modified_ms: Option<i64> = row.get(7).ok()?;
            projects.push(ListedProject {
                modified_ms,
                project: IndexedProject {
                    id: ProjectId::new(row.get::<_, String>(0).ok()?).ok()?,
                    name: row.get(1).ok()?,
                    document_id: row.get(2).ok()?,
                    version: row.get::<_, i64>(3).ok()? as u64,
                    layers: row.get::<_, i64>(4).ok()? as usize,
                    width: row.get(5).ok()?,
                    height: row.get(6).ok()?,
                    modified: modified_ms.unwrap_or_default(),
                },
                is_template: row.get(8).ok()?,
            });
        }
        Some(projects)
    }

    /// The cached thumbnail for a project, if it is of the version asked for.
    ///
    /// Version-matched rather than merely present: a thumbnail of a document
    /// that has since changed is worse than no thumbnail, because it looks
    /// current.
    pub fn thumbnail(&self, id: &ProjectId, version: u64) -> Option<Vec<u8>> {
        self.connection
            .query_row(
                "SELECT thumbnail FROM projects WHERE id = ?1 AND thumb_version = ?2",
                rusqlite::params![id.as_str(), version as i64],
                |row| row.get::<_, Option<Vec<u8>>>(0),
            )
            .optional()
            .ok()
            .flatten()
            .flatten()
    }

    /// Stores a thumbnail against the version it was rendered from.
    pub fn set_thumbnail(&self, id: &ProjectId, version: u64, png: &[u8]) {
        let _ = self.connection.execute(
            "UPDATE projects SET thumbnail = ?2, thumb_version = ?3 WHERE id = ?1",
            rusqlite::params![id.as_str(), png, version as i64],
        );
    }

    /// How many projects the cache holds.
    pub fn len(&self) -> usize {
        self.connection
            .query_row("SELECT count(*) FROM projects", [], |row| {
                row.get::<_, i64>(0)
            })
            .map(|count| count as usize)
            .unwrap_or(0)
    }

    /// Whether the cache holds nothing.
    pub fn is_empty(&self) -> bool {
        self.len() == 0
    }
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used)]

    use super::*;
    use crate::ids::SequentialIdSource;
    use crate::Document;

    fn workspace_with(projects: &[(&str, Option<&str>)]) -> (tempfile::TempDir, Workspace) {
        let scratch = tempfile::tempdir().unwrap();
        let workspace = Workspace::open_or_create(scratch.path().join("data")).unwrap();
        for (id, name) in projects {
            let id = ProjectId::new((*id).to_owned()).unwrap();
            let directory = workspace.create_project_dir(&id).unwrap();
            let mut document = Document::new(&mut SequentialIdSource::new(), 100.0, 50.0);
            document.name = name.map(ToOwned::to_owned);
            drop(crate::Session::create(&directory, document, None).unwrap());
        }
        (scratch, workspace)
    }

    /// The path of the workspace is a link, and it leads to another workspace
    /// while the cache reads the documents. The cache keeps nothing of that
    /// one, also when a file has the same size and the same time, so that no
    /// later refresh would read it again.
    #[cfg(unix)]
    #[test]
    fn a_refresh_keeps_nothing_of_another_folder() {
        let (ours, _) = workspace_with(&[("alpha", None), ("beta", Some("Ours")), ("gamma", None)]);
        let (theirs, _) =
            workspace_with(&[("alpha", None), ("beta", Some("Them")), ("gamma", None)]);
        let time =
            std::time::SystemTime::UNIX_EPOCH + std::time::Duration::from_secs(1_700_000_000);
        for scratch in [&ours, &theirs] {
            let document = scratch.path().join("data/projects/beta/document.json");
            let file = std::fs::File::options().write(true).open(document).unwrap();
            file.set_modified(time).unwrap();
        }
        let alpha = ours.path().join("data/projects/alpha/document.json");
        std::fs::write(alpha, "{ not json").unwrap();

        let link = ours.path().join("link");
        let leads_to = |scratch: &tempfile::TempDir| {
            let _ = std::fs::remove_file(&link);
            std::os::unix::fs::symlink(scratch.path().join("data"), &link).unwrap();
        };
        leads_to(&ours);
        let workspace = Workspace::open_or_create(&link).unwrap();
        if workspace.folder().id().is_none() {
            return;
        }
        let index = Index::open(workspace.root()).unwrap();
        // The report about the first project comes before the second one is read.
        let done = index.try_refresh_reporting(&workspace, &mut |_, _| leads_to(&theirs));
        assert_eq!(done, None);
        assert!(index.recents(10).is_empty(), "{:?}", index.recents(10));

        leads_to(&ours);
        index.refresh(&workspace);
        let names: Vec<_> = index.recents(10).into_iter().map(|one| one.name).collect();
        assert!(names.contains(&Some("Ours".to_owned())), "{names:?}");
        assert!(!names.contains(&Some("Them".to_owned())), "{names:?}");
    }

    #[test]
    fn a_project_that_does_not_load_is_reported_and_left_out() {
        let (_scratch, workspace) = workspace_with(&[("alpha", None), ("beta", None)]);
        let beta = workspace.project_dir(&ProjectId::new("beta".to_owned()).unwrap());
        std::fs::write(beta.join("document.json"), "{ not json").unwrap();
        let index = Index::open(workspace.root()).unwrap();

        let mut reported = Vec::new();
        let indexed = index.refresh_reporting(&workspace, &mut |id, error| {
            reported.push((id.as_str().to_owned(), error.to_string()));
        });
        assert_eq!(indexed, 1);
        assert_eq!(index.len(), 1);
        assert_eq!(reported.len(), 1, "{reported:?}");
        assert_eq!(reported[0].0, "beta");
        assert!(
            reported[0].1.contains("not a readable document"),
            "{reported:?}"
        );
    }

    #[test]
    fn a_refresh_finds_every_project_and_a_second_one_reads_nothing() {
        let (_scratch, workspace) = workspace_with(&[
            ("alpha", Some("Alpha poster")),
            ("beta", Some("Beta flyer")),
            ("gamma", None),
        ]);
        let index = Index::open(workspace.root()).unwrap();

        assert_eq!(index.refresh(&workspace), 3);
        assert_eq!(index.len(), 3);
        // Nothing changed, so nothing is re-read: this is what keeps two
        // hundred projects cheap on the second pass.
        assert_eq!(index.refresh(&workspace), 0);
    }

    #[test]
    fn deleting_the_file_gives_identical_answers_after_a_rebuild() {
        // The rule the whole design rests on: index.db is a cache, and losing
        // it costs time, never information.
        let (_scratch, workspace) = workspace_with(&[("alpha", Some("Alpha")), ("beta", None)]);
        let index = Index::open(workspace.root()).unwrap();
        index.refresh(&workspace);
        let before = index.recents(50);
        let path = index.path().to_path_buf();
        drop(index);

        std::fs::remove_file(&path).unwrap();
        assert!(!path.exists());

        let rebuilt = Index::open(workspace.root()).unwrap();
        rebuilt.refresh(&workspace);
        assert_eq!(rebuilt.recents(50), before);
    }

    #[test]
    fn a_corrupt_file_is_rebuilt_rather_than_reported() {
        let (_scratch, workspace) = workspace_with(&[("alpha", None)]);
        let path = workspace.root().join(INDEX_FILE);
        std::fs::write(&path, b"this is not a database, it is a shopping list").unwrap();

        let index = Index::open(workspace.root()).expect("a corrupt cache is replaced");
        index.refresh(&workspace);
        assert_eq!(index.len(), 1);
    }

    #[test]
    fn a_schema_from_another_build_is_rebuilt_rather_than_migrated() {
        let (_scratch, workspace) = workspace_with(&[("alpha", None)]);
        let path = workspace.root().join(INDEX_FILE);
        {
            let connection = Connection::open(&path).unwrap();
            connection
                .execute_batch("CREATE TABLE whatever (x TEXT)")
                .unwrap();
            connection
                .pragma_update(None, "user_version", 99_i64)
                .unwrap();
        }

        let index = Index::open(workspace.root()).expect("an unknown schema is replaced");
        index.refresh(&workspace);
        assert_eq!(index.len(), 1);
    }

    #[test]
    fn searching_matches_the_id_or_the_name_anywhere_in_it() {
        let (_scratch, workspace) = workspace_with(&[
            ("summer-sale", Some("Summer Sale")),
            ("winter-sale", Some("Winter Sale")),
            ("logo", Some("Brand mark")),
        ]);
        let index = Index::open(workspace.root()).unwrap();
        index.refresh(&workspace);

        let found: Vec<String> = index
            .search("sale", 50)
            .into_iter()
            .map(|project| project.id.as_str().to_owned())
            .collect();
        assert_eq!(found.len(), 2, "{found:?}");
        assert!(found.contains(&"summer-sale".to_owned()));

        // By name rather than id.
        assert_eq!(index.search("brand", 50).len(), 1);
        // Case-insensitively.
        assert_eq!(index.search("SUMMER", 50).len(), 1);
        // And a wildcard is a character to search for, not a pattern.
        assert!(index.search("%", 50).is_empty());
        assert!(index.search("_", 50).is_empty());
    }

    #[test]
    fn listing_rebuilds_an_old_index_and_sorts_before_limiting() {
        let (_scratch, workspace) = workspace_with(&[
            ("a", Some("Zebra")),
            ("b", Some("Été")),
            ("c", Some("alpha")),
        ]);
        let index = Index::open(workspace.root()).unwrap();
        index.refresh(&workspace);
        index
            .connection
            .pragma_update(None, "user_version", 1_i64)
            .unwrap();
        drop(index);
        let index = Index::open(workspace.root()).unwrap();
        assert_eq!(index.refresh(&workspace), 3);
        let rows = index.list("", ProjectOrder::Name, false, 1).unwrap();
        assert_eq!(rows.len(), 1);
        assert_eq!(rows[0].project.id.as_str(), "c");
        assert!(!rows[0].is_template);
        assert_eq!(index.search("été", 1)[0].id.as_str(), "b");
        assert!(index
            .list("", ProjectOrder::Name, true, 1)
            .unwrap()
            .is_empty());
    }

    #[test]
    fn failed_refresh_cannot_publish_half_a_list() {
        let (_scratch, workspace) = workspace_with(&[("a", None), ("b", None)]);
        let index = Index::open(workspace.root()).unwrap();
        index
            .connection
            .execute_batch(
                "CREATE TRIGGER refuse_b BEFORE INSERT ON projects WHEN new.id = 'b'
             BEGIN SELECT RAISE(FAIL, 'refuse b'); END;",
            )
            .unwrap();
        assert_eq!(
            index.try_refresh_reporting(&workspace, &mut |_, _| {}),
            None
        );
        assert!(index.is_empty());
        index
            .connection
            .execute_batch("DROP TRIGGER refuse_b")
            .unwrap();
        assert_eq!(index.refresh(&workspace), 2);

        // A missing timestamp sorts after a real timestamp at the epoch.
        index
            .connection
            .execute_batch(
                "UPDATE projects SET modified = NULL WHERE id = 'a';
             UPDATE projects SET modified = 0 WHERE id = 'b';",
            )
            .unwrap();
        let rows = index.list("", ProjectOrder::Modified, false, 2).unwrap();
        assert_eq!(rows[0].modified_ms, Some(0));
        assert_eq!(rows[1].modified_ms, None);
    }

    #[test]
    fn a_project_that_disappears_leaves_the_cache() {
        let (_scratch, workspace) = workspace_with(&[("alpha", None), ("beta", None)]);
        let index = Index::open(workspace.root()).unwrap();
        index.refresh(&workspace);
        assert_eq!(index.len(), 2);

        std::fs::remove_dir_all(workspace.project_dir(&ProjectId::new("beta").unwrap())).unwrap();
        index.refresh(&workspace);
        assert_eq!(index.len(), 1);
        assert_eq!(index.search("beta", 10).len(), 0);
    }

    #[test]
    fn a_thumbnail_is_only_returned_for_the_version_it_was_made_from() {
        let (_scratch, workspace) = workspace_with(&[("alpha", None)]);
        let index = Index::open(workspace.root()).unwrap();
        index.refresh(&workspace);
        let id = ProjectId::new("alpha").unwrap();

        index.set_thumbnail(&id, 0, b"png bytes");
        assert_eq!(index.thumbnail(&id, 0).as_deref(), Some(&b"png bytes"[..]));
        // A thumbnail of a document that has moved on looks current and is
        // not, which is worse than having none.
        assert_eq!(index.thumbnail(&id, 1), None);
    }
}
