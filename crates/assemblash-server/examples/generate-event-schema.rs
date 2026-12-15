//! Generate the public workspace event schema and TypeScript declarations.

use assemblash_server::events;

fn main() -> std::io::Result<()> {
    let schema = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../schema");
    std::fs::create_dir_all(&schema)?;
    std::fs::write(
        schema.join("event.schema.json"),
        events::event_schema_json(),
    )?;
    std::fs::write(schema.join("event.d.ts"), events::event_types())
}
