// Assemblash workspace events.
// Generated from the Rust types — do not edit. Regenerate with:
//   cargo run -p assemblash-server --example generate-event-schema

/// A connected MCP client. Use names for display only.
export type Agent = {
  name: string;
  /** The most recent tool that is still running. */
  tool?: string | null;
  [key: string]: unknown;
};

/// A journal summary. It omits operation arguments and document contents.
export type Activity = {
  project: string;
  documentId: string;
  /** The document version after the write. Undo can decrease it. */
  version: number;
  /** The number of journal entries after the write, including undo and redo. */
  sequence: number;
  transaction: string;
  actor: Actor;
  source: Source;
  /** The operation name, batch, undo or redo. */
  operation: string;
  created: string[];
  changed: string[];
  removed: string[];
  /** Time after the commit in Unix milliseconds. Zero means the clock was unavailable. */
  committedAt: number;
  /** Milliseconds since the Unix epoch. */
  recordedAt?: number | null;
  [key: string]: unknown;
};

/// Who performed a mutation, and optionally which one.
export type Actor = {
  /** The kind of actor. */
  kind: ActorKind;
  /** Which one, when the caller knows: a client name, a script name. */
  detail?: string | null;
  [key: string]: unknown;
};

/// Who performed a mutation (PRD §10.5).
export type ActorKind = "human" | "agent" | "script" | "adapter";

/// A transport label. It does not grant permissions.
export type Source = "http" | "cli" | "mcp";

/// One server-sent event. Ignore unknown types and fields.
export type ServerEvent = {
  agents: Agent[];
  /** Recent edits since startup, oldest first. */
  activity: Activity[];
  type: "snapshot";
  [key: string]: unknown;
} | {
  activity: Activity;
  type: "project";
  [key: string]: unknown;
} | {
  agents: Agent[];
  type: "agents";
  [key: string]: unknown;
} | {
  project: string;
  documentId: string;
  version: number;
  type: "assets";
  [key: string]: unknown;
} | {
  type: "workspace";
  [key: string]: unknown;
};
