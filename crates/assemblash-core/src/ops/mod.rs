//! The operation layer.
//!
//! Every mutation of a document goes through here (PRD §7.2). The CLI, the
//! HTTP API, and the MCP server are transports: they parse a request into an
//! [`Operation`] and apply it. Nothing edits a `Document` in place behind this
//! module's back, because everything that comes later — undo, audit,
//! dry-run, permission checks — has to sit at one choke point or it will not
//! hold.
//!
//! Operations are serializable on purpose. The same value that an agent sends
//! over MCP is the value that will be appended to the history journal in
//! v0.3.
//!
//! # Applying is transactional
//!
//! [`apply`] works on a copy and only writes it back once the result
//! validates. A rejected operation leaves the document exactly as it was —
//! never half-applied. The cost is a clone of the document per operation,
//! which is a few hundred kilobytes of JSON-shaped data; correctness is worth
//! more than that here, and undo in v0.3 needs the same guarantee anyway.

mod edits;
mod error;
mod layout_ops;
mod requests;
mod tree;

use schemars::JsonSchema;
use serde::{Deserialize, Serialize};

pub use error::OpError;
pub use layout_ops::{AlignEdge, Axis, SnapTarget};
pub use requests::{
    CanvasAnchor, CreateLayer, LayerPosition, NewLayerKind, UpdateCanvas, UpdateLayer,
};

use crate::document::{CanvasGuides, Document, GuideEntry, LayerKind};
use crate::ids::{IdSource, LayerId};
use crate::validate::validate;

/// One mutation of a document.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, JsonSchema)]
#[serde(tag = "op", rename_all = "camelCase")]
#[non_exhaustive]
// `Update` carries one optional property per field the document has, so it is
// the largest variant by a wide margin and grows with every rung. Boxing it
// would change this crate's published Rust API for no runtime gain: an
// operation is built once and moved once, and the transports deserialise the
// union generically.
#[allow(clippy::large_enum_variant)]
pub enum Operation {
    /// Changes the canvas without scaling layers.
    UpdateCanvas(UpdateCanvas),
    /// Adds a layer.
    Create(CreateLayer),
    /// Changes properties of an existing layer.
    Update(UpdateLayer),
    /// Removes a layer and everything inside it.
    Delete {
        /// Layer to remove.
        id: LayerId,
    },
    /// Copies a layer, and everything inside it, directly above the original.
    Duplicate {
        /// Layer to copy.
        id: LayerId,
    },
    /// Moves a layer by a distance, leaving its size and rotation alone.
    Move {
        /// Layer to move.
        id: LayerId,
        /// Distance along x.
        dx: f64,
        /// Distance along y.
        dy: f64,
    },
    /// Sets a layer's box size.
    Resize {
        /// Layer to resize.
        id: LayerId,
        /// New width.
        width: f64,
        /// New height.
        height: f64,
    },
    /// Sets a layer's rotation: the angle to rotate *to*, not by.
    Rotate {
        /// Layer to rotate.
        id: LayerId,
        /// Degrees clockwise about the layer's centre.
        degrees: f64,
    },
    /// Moves a layer elsewhere in the tree: another parent, another z-order,
    /// or both.
    Reorder {
        /// Layer to move.
        id: LayerId,
        /// Where it should end up.
        to: LayerPosition,
    },
    /// Wraps sibling layers in a new group, without moving the picture.
    Group {
        /// Layers to wrap. They must currently share a parent.
        ids: Vec<LayerId>,
        /// Optional name for the new group.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        name: Option<String>,
    },
    /// Replaces a group with its children, in place.
    Ungroup {
        /// The group to dissolve.
        id: LayerId,
    },
    /// Shows or hides a layer.
    SetVisible {
        /// Layer to change.
        id: LayerId,
        /// Whether it renders.
        visible: bool,
    },
    /// Locks or unlocks a layer.
    SetLocked {
        /// Layer to change.
        id: LayerId,
        /// Whether editing operations refuse to touch it.
        locked: bool,
    },
    /// Renames a layer, or clears its name.
    Rename {
        /// Layer to rename.
        id: LayerId,
        /// The new name, or `None` to clear it.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        name: Option<String>,
    },

    /// Lines the given layers up on an edge or a centre line.
    ///
    /// Takes explicit ids rather than acting on a selection: what an agent
    /// asked for should be legible in the journal afterwards.
    Align {
        /// Layers to line up.
        ids: Vec<LayerId>,
        /// Which edge or centre line.
        edge: AlignEdge,
    },

    /// Moves the given layers, as one group, onto the centre of the canvas.
    CenterOnCanvas {
        /// Layers to move.
        ids: Vec<LayerId>,
        /// Which axis to centre on.
        axis: Axis,
    },

    /// Spreads the given layers out with equal gaps.
    Distribute {
        /// Layers to spread out.
        ids: Vec<LayerId>,
        /// Which axis to spread along.
        axis: Axis,
    },

    /// Moves one layer so it sits against an edge of another layer or of the
    /// canvas.
    SnapTo {
        /// Layer to move.
        id: LayerId,
        /// What to snap it against.
        target: SnapTarget,
    },

    /// Adds a named style bundle to the document, or replaces one by name.
    DefinePreset {
        /// The preset to store.
        preset: crate::presets::Preset,
    },

    /// Removes a named style bundle.
    ///
    /// Layers that were styled by it keep their properties: applying a preset
    /// sets properties, it does not create a link, so deleting one cannot
    /// change a picture.
    DeletePreset {
        /// The preset to remove.
        name: String,
    },

    /// Declares a named opening in the document, making it a template.
    ///
    /// Refused at definition time — not merely reported by validation — for a
    /// name already taken, a layer that is not there, a kind that does not
    /// match the layer, or **a layer that is protected or read-only**.
    ///
    /// That last refusal is why this is an operation rather than a hand edit.
    /// Filling a slot is already refused on protected chrome, because a fill
    /// is an `Update`. Defining one is not a fill, and without this check a
    /// template could advertise an opening that always fails: the author would
    /// think they had offered something, and every variant would refuse.
    DefineSlot {
        /// The slot to declare.
        slot: crate::templates::Slot,
    },

    /// Changes an existing slot, by name.
    ///
    /// The same checks a definition faces, because the result has to be a slot
    /// that could have been defined.
    UpdateSlot {
        /// Which slot to change.
        name: String,
        /// The slot's new content. Its `name` may differ, which renames it.
        slot: crate::templates::Slot,
    },

    /// Removes a named opening. The layer it pointed at is untouched.
    RemoveSlot {
        /// Which slot to remove.
        name: String,
    },

    /// Applies a named style bundle to a layer.
    ///
    /// Compiles to the [`Update`](Operation::Update) the preset describes
    /// before anything is changed, which is what makes applying a preset and
    /// setting the same properties by hand the same picture — and what makes
    /// a protected layer refuse here without a preset-specific check.
    ApplyPreset {
        /// Layer to restyle.
        id: LayerId,
        /// Name of the preset to apply.
        preset: String,
        /// Apply to a locked layer.
        #[serde(default, skip_serializing_if = "std::ops::Not::not")]
        allow_locked: bool,
    },

    /// Records structured metadata on a layer, or removes it.
    ///
    /// The value goes into the layer payload's `extra` map, under a reserved
    /// key that starts with `assemblash.`. A typed field never contains a
    /// dot, so a reserved key cannot collide with a field that a later
    /// release adds. Every build since 1.0.0 keeps the map as it is, so an
    /// older build preserves the metadata it cannot read.
    ///
    /// A generated layer — a chart, a table, a QR code — records the spec
    /// it was made from here, so it can be made again from the same data.
    SetLayerMeta {
        /// Layer to change.
        id: LayerId,
        /// The reserved key, for example `assemblash.chart`.
        key: String,
        /// The value to record. An absent value, or JSON `null`, removes the
        /// key.
        #[serde(default, skip_serializing_if = "Option::is_none")]
        value: Option<serde_json::Value>,
        /// Change a locked layer.
        ///
        /// camelCase like every layer field, unlike the older
        /// `applyPreset`, whose spelling cannot change in 1.x.
        #[serde(
            default,
            rename = "allowLocked",
            skip_serializing_if = "std::ops::Not::not"
        )]
        allow_locked: bool,
    },
}

impl Operation {
    /// The layers this operation names: its target layers, a parent it
    /// creates or moves into, a layer it snaps to, and the layer of a slot.
    ///
    /// A multi-page project finds the page of an operation from these
    /// ([`crate::pages`]). The match is exhaustive, so a new variant has to
    /// say what it names.
    pub fn layer_refs(&self) -> Vec<&LayerId> {
        fn position(position: &LayerPosition) -> Option<&LayerId> {
            match position {
                LayerPosition::Root { .. } => None,
                LayerPosition::In { parent, .. } => Some(parent),
            }
        }
        match self {
            Self::UpdateCanvas(_)
            | Self::DefinePreset { .. }
            | Self::DeletePreset { .. }
            | Self::RemoveSlot { .. } => Vec::new(),
            Self::Create(create) => position(&create.position).into_iter().collect(),
            Self::Update(update) => vec![&update.id],
            Self::Delete { id }
            | Self::Duplicate { id }
            | Self::Move { id, .. }
            | Self::Resize { id, .. }
            | Self::Rotate { id, .. }
            | Self::Ungroup { id }
            | Self::SetVisible { id, .. }
            | Self::SetLocked { id, .. }
            | Self::Rename { id, .. }
            | Self::ApplyPreset { id, .. }
            | Self::SetLayerMeta { id, .. } => vec![id],
            Self::Reorder { id, to } => std::iter::once(id).chain(position(to)).collect(),
            Self::Group { ids, .. }
            | Self::Align { ids, .. }
            | Self::CenterOnCanvas { ids, .. }
            | Self::Distribute { ids, .. } => ids.iter().collect(),
            Self::SnapTo { id, target } => match target {
                SnapTarget::Layer { id: other, .. } => vec![id, other],
                SnapTarget::Canvas { .. } => vec![id],
            },
            Self::DefineSlot { slot } | Self::UpdateSlot { slot, .. } => vec![&slot.layer],
        }
    }

    /// Whether the operation sets the guides of the canvas.
    ///
    /// Releases before 1.17.5 ignore `guides` in a replay, so the history
    /// keeps a snapshot of the result of each such operation.
    pub(crate) fn sets_guides(&self) -> bool {
        matches!(self, Self::UpdateCanvas(request) if request.guides.is_some())
    }

    /// Returns the JSON `op` value without serializing the operation payload.
    pub fn name(&self) -> &'static str {
        match self {
            Self::Create(_) => "create",
            Self::Update(_) => "update",
            Self::UpdateCanvas(_) => "updateCanvas",
            Self::Delete { .. } => "delete",
            Self::Duplicate { .. } => "duplicate",
            Self::Move { .. } => "move",
            Self::Resize { .. } => "resize",
            Self::Rotate { .. } => "rotate",
            Self::Reorder { .. } => "reorder",
            Self::Group { .. } => "group",
            Self::Ungroup { .. } => "ungroup",
            Self::SetVisible { .. } => "setVisible",
            Self::SetLocked { .. } => "setLocked",
            Self::Rename { .. } => "rename",
            Self::Align { .. } => "align",
            Self::CenterOnCanvas { .. } => "centerOnCanvas",
            Self::Distribute { .. } => "distribute",
            Self::SnapTo { .. } => "snapTo",
            Self::DefineSlot { .. } => "defineSlot",
            Self::UpdateSlot { .. } => "updateSlot",
            Self::RemoveSlot { .. } => "removeSlot",
            Self::DefinePreset { .. } => "definePreset",
            Self::DeletePreset { .. } => "deletePreset",
            Self::ApplyPreset { .. } => "applyPreset",
            Self::SetLayerMeta { .. } => "setLayerMeta",
        }
    }
}

/// The prefix every key that [`Operation::SetLayerMeta`] writes starts with.
pub const LAYER_META_PREFIX: &str = "assemblash.";

/// The largest value [`Operation::SetLayerMeta`] records, serialised, in
/// bytes. A spec is a few kilobytes; this stops a document from growing
/// without bound through one field.
pub const LAYER_META_MAX_BYTES: usize = 64 * 1024;

/// What an operation did, beyond changing the document.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize, JsonSchema)]
#[serde(rename_all = "camelCase")]
#[non_exhaustive]
pub struct OpOutcome {
    /// Layers the operation created, in creation order.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub created: Vec<LayerId>,
    /// Layers the operation removed, in removal order.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub removed: Vec<LayerId>,
    /// Layers the operation changed.
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub changed: Vec<LayerId>,
}

impl OpOutcome {
    /// An operation that changed the document without touching any layer —
    /// defining or deleting a preset, for instance.
    fn nothing() -> Self {
        Self::default()
    }

    fn created(id: LayerId) -> Self {
        Self {
            created: vec![id],
            removed: Vec::new(),
            changed: Vec::new(),
        }
    }

    fn changed(id: LayerId) -> Self {
        Self {
            created: Vec::new(),
            removed: Vec::new(),
            changed: vec![id],
        }
    }

    fn removed(ids: Vec<LayerId>) -> Self {
        Self {
            created: Vec::new(),
            removed: ids,
            changed: Vec::new(),
        }
    }
}

/// Applies an operation, or leaves the document untouched and says why not.
///
/// An `updateCanvas` also gets the bleed and margins checks of
/// [`crate::validate::check_canvas_update`]. A history replay does not make
/// them: it calls [`apply_with_semantics`] and repeats operations that were
/// accepted when they were applied, some by a release that had no such
/// checks.
pub fn apply(
    document: &mut Document,
    operation: &Operation,
    ids: &mut dyn IdSource,
) -> Result<OpOutcome, OpError> {
    if let Operation::UpdateCanvas(request) = operation {
        let mut candidate = document.clone();
        let outcome = apply_with_semantics(
            &mut candidate,
            operation,
            ids,
            OperationSemantics::StyledRunsV1,
        )?;
        crate::validate::check_canvas_update(request, &candidate.canvas)?;
        crate::validate::check_guides_update(request, &document.canvas, &candidate.canvas)?;
        *document = candidate;
        return Ok(outcome);
    }
    apply_with_semantics(document, operation, ids, OperationSemantics::StyledRunsV1)
}

/// Historical entries keep the behavior that their writer used.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(crate) enum OperationSemantics {
    Legacy,
    StyledRunsV1,
}

pub(crate) fn apply_with_semantics(
    document: &mut Document,
    operation: &Operation,
    ids: &mut dyn IdSource,
    semantics: OperationSemantics,
) -> Result<OpOutcome, OpError> {
    let mut candidate = document.clone();
    let outcome = match operation {
        Operation::UpdateCanvas(request) => update_canvas(&mut candidate, request),
        Operation::Create(request) => create(&mut candidate, request, ids),
        Operation::Update(request) => update(&mut candidate, request, semantics),
        Operation::Delete { id } => delete(&mut candidate, id),
        Operation::Duplicate { id } => edits::duplicate(&mut candidate, id, ids),
        Operation::Move { id, dx, dy } => edits::transform(&mut candidate, id, |t| {
            t.x += dx;
            t.y += dy;
        }),
        Operation::Resize { id, width, height } => edits::transform(&mut candidate, id, |t| {
            t.width = *width;
            t.height = *height;
        }),
        Operation::Rotate { id, degrees } => edits::transform(&mut candidate, id, |t| {
            t.rotation = *degrees;
        }),
        Operation::Reorder { id, to } => edits::reorder(&mut candidate, id, to),
        Operation::Group { ids: members, name } => {
            edits::group(&mut candidate, members, name.clone(), ids)
        }
        Operation::Ungroup { id } => edits::ungroup(&mut candidate, id),
        // Named for the caller's sake — an agent asking to "hide" a layer
        // should not have to know it is an update with one field set. The
        // journal reads better for it too.
        Operation::SetVisible { id, visible } => update(
            &mut candidate,
            &UpdateLayer {
                visible: Some(*visible),
                ..UpdateLayer::new(id.clone())
            },
            semantics,
        ),
        Operation::SetLocked { id, locked } => update(
            &mut candidate,
            &UpdateLayer {
                locked: Some(*locked),
                // Unlocking a locked layer is the point of this operation, so
                // it carries the override.
                allow_locked: true,
                ..UpdateLayer::new(id.clone())
            },
            semantics,
        ),
        Operation::DefineSlot { slot } => define_slot(&mut candidate, slot, None),
        Operation::UpdateSlot { name, slot } => define_slot(&mut candidate, slot, Some(name)),
        Operation::RemoveSlot { name } => remove_slot(&mut candidate, name),
        Operation::DefinePreset { preset } => define_preset(&mut candidate, preset),
        Operation::DeletePreset { name } => delete_preset(&mut candidate, name),
        Operation::ApplyPreset {
            id,
            preset,
            allow_locked,
        } => {
            // Resolved here, against the document as it is now, and applied as
            // an ordinary update. The journal therefore records what actually
            // changed rather than a name whose meaning could move later — a
            // replay of "apply heading" would stop being deterministic the
            // first time somebody redefined `heading`.
            let found =
                crate::presets::find(&candidate, preset).ok_or_else(|| OpError::NoSuchPreset {
                    name: preset.clone(),
                    available: crate::presets::names(&candidate).join(", "),
                })?;
            let request = found.properties.update_for(id.clone(), *allow_locked);
            update(&mut candidate, &request, semantics)
        }
        Operation::Align { ids: members, edge } => {
            layout_ops::align(&mut candidate, members, *edge)
        }
        Operation::CenterOnCanvas { ids: members, axis } => {
            layout_ops::center_on_canvas(&mut candidate, members, *axis)
        }
        Operation::Distribute { ids: members, axis } => {
            layout_ops::distribute(&mut candidate, members, *axis)
        }
        Operation::SnapTo { id, target } => layout_ops::snap_to(&mut candidate, id, target),
        Operation::Rename { id, name } => update(
            &mut candidate,
            &UpdateLayer {
                name: Some(name.clone()),
                ..UpdateLayer::new(id.clone())
            },
            semantics,
        ),
        Operation::SetLayerMeta {
            id,
            key,
            value,
            allow_locked,
        } => set_layer_meta(&mut candidate, id, key, value.as_ref(), *allow_locked),
    }?;

    // The operation itself checks its own preconditions; this catches
    // everything else — an id collision, a dangling reference, a value that
    // is individually plausible but invalid in context.
    validate(&candidate)?;

    *document = candidate;
    Ok(outcome)
}

/// Reports what an operation would do, without doing it (PRD §10.4).
pub fn dry_run(
    document: &Document,
    operation: &Operation,
    ids: &mut dyn IdSource,
) -> Result<OpOutcome, OpError> {
    let mut copy = document.clone();
    apply(&mut copy, operation, ids)
}

/// Refuses an operation carrying a property the operation does not have.
///
/// Called by a transport on the raw JSON, *before* it is deserialised into an
/// [`Operation`]. Two reasons it lives here rather than in an extractor.
/// Serde cannot do it: `CreateLayer` flattens the tagged `NewLayerKind`, and
/// `deny_unknown_fields` beside a flattened field is not supported. And a
/// refusal raised after parsing is a refused *operation* — the request was
/// well formed, the engine declined it — which is what every other typed
/// refusal in this module is, and what a transport maps onto its own
/// "refused" status rather than its "malformed" one.
///
/// Every variant is checked. Serde's internally tagged enum parser otherwise
/// ignores unknown top-level fields on its struct variants, producing a false
/// success. Nested metadata remains governed by its own typed `extra` maps.
///
/// The known keys are read out of the generated schema rather than listed
/// here, so a field added to an operation request in a later release is
/// accepted without anybody remembering a second list.
/// `check_properties_accepts_every_operation_the_schema_describes` is what
/// keeps that promise honest.
pub fn check_properties(value: &serde_json::Value) -> Result<(), OpError> {
    let Some(object) = value.as_object() else {
        return Ok(());
    };
    let Some(raw_op) = object.get("op").and_then(serde_json::Value::as_str) else {
        return Ok(());
    };
    let Some(op) = known_operation_name(raw_op) else {
        return Ok(());
    };
    let known = match op {
        "create" => create_keys(object.get("type").and_then(serde_json::Value::as_str)),
        "update" => update_keys().clone(),
        "updateCanvas" => request_keys::<UpdateCanvas>(),
        _ => operation_keys(op),
    };
    for key in object.keys() {
        if !known.contains(key.as_str()) {
            return Err(OpError::UnknownProperty {
                op,
                property: key.clone(),
            });
        }
    }
    Ok(())
}

const OPERATION_NAMES: &[&str] = &[
    "updateCanvas",
    "create",
    "update",
    "delete",
    "duplicate",
    "move",
    "resize",
    "rotate",
    "reorder",
    "group",
    "ungroup",
    "setVisible",
    "setLocked",
    "rename",
    "align",
    "centerOnCanvas",
    "distribute",
    "snapTo",
    "definePreset",
    "deletePreset",
    "defineSlot",
    "updateSlot",
    "removeSlot",
    "applyPreset",
    "setLayerMeta",
];

fn known_operation_name(name: &str) -> Option<&'static str> {
    OPERATION_NAMES.iter().copied().find(|known| *known == name)
}

fn request_keys<T: JsonSchema>() -> std::collections::BTreeSet<String> {
    let mut keys = property_names(&schema_value(schemars::schema_for!(T)));
    keys.insert("op".to_owned());
    keys
}

fn operation_keys(op: &str) -> std::collections::BTreeSet<String> {
    let schema = schema_value(schemars::schema_for!(Operation));
    let mut keys = schema
        .get("oneOf")
        .or_else(|| schema.get("anyOf"))
        .and_then(serde_json::Value::as_array)
        .and_then(|branches| {
            branches.iter().find(|branch| {
                branch
                    .get("properties")
                    .and_then(|properties| properties.get("op"))
                    .and_then(|tag| tag.get("const"))
                    .and_then(serde_json::Value::as_str)
                    == Some(op)
            })
        })
        .map(property_names)
        .unwrap_or_default();
    keys.insert("op".to_owned());
    keys
}
/// Spellings `NewLayerKind::Text` accepts as aliases, which the schema
/// therefore does not name (`requests.rs:63-75`).
///
/// Existing aliases keep journals from before 0.6.0 compatible.
/// New text properties accept the same naming convention during creation.
const TEXT_ALIASES: &[&str] = &[
    "font_family",
    "font_size",
    "line_height",
    "paragraph_spacing",
];

/// Top-level keys an `update` may carry.
fn update_keys() -> &'static std::collections::BTreeSet<String> {
    static KEYS: std::sync::OnceLock<std::collections::BTreeSet<String>> =
        std::sync::OnceLock::new();
    KEYS.get_or_init(|| {
        let schema = schema_value(schemars::schema_for!(UpdateLayer));
        let mut keys = property_names(&schema);
        keys.insert("op".to_owned());
        keys
    })
}

/// Top-level keys a `create` of the given layer `type` may carry.
///
/// The flattened `NewLayerKind` is tagged, so the payload's own `type` picks
/// one branch of the union: a `fontSize` on an image create is refused as
/// precisely as a `letterSpacing` is. A `type` that names no branch — missing,
/// or misspelled — falls back to the union of all four, because the parser is
/// about to refuse it as an unknown variant and saying so twice, differently,
/// would be worse than saying it once.
fn create_keys(kind: Option<&str>) -> std::collections::BTreeSet<String> {
    static SCHEMA: std::sync::OnceLock<serde_json::Value> = std::sync::OnceLock::new();
    let schema = SCHEMA.get_or_init(|| schema_value(schemars::schema_for!(CreateLayer)));

    let mut keys = property_names(schema);
    keys.insert("op".to_owned());

    let branches = schema
        .get("oneOf")
        .and_then(serde_json::Value::as_array)
        .map_or(&[][..], Vec::as_slice);
    let selected = branches
        .iter()
        .filter(|branch| kind.is_some_and(|kind| branch_tag(branch) == Some(kind)))
        .collect::<Vec<_>>();
    let selected = if selected.is_empty() {
        branches.iter().collect()
    } else {
        selected
    };
    for branch in selected {
        keys.extend(property_names(branch));
        if branch_tag(branch) == Some("text") {
            keys.extend(TEXT_ALIASES.iter().map(|alias| (*alias).to_owned()));
        }
    }
    keys
}

/// The `type` a `NewLayerKind` branch of the schema is for.
fn branch_tag(branch: &serde_json::Value) -> Option<&str> {
    branch
        .get("properties")?
        .get("type")?
        .get("const")?
        .as_str()
}

/// The names in a schema object's `properties`.
fn property_names(schema: &serde_json::Value) -> std::collections::BTreeSet<String> {
    schema
        .get("properties")
        .and_then(serde_json::Value::as_object)
        .map(|properties| properties.keys().cloned().collect())
        .unwrap_or_default()
}

fn schema_value(schema: schemars::Schema) -> serde_json::Value {
    serde_json::to_value(schema).unwrap_or_default()
}

/// Refuses a mutation the document's own flags forbid (PRD §10.2).
///
/// One function, called by every operation, because a protection that each
/// operation has to remember to check is a protection that a new operation
/// will forget. `protected` and `readOnly` have no override; `locked` has one,
/// because unlocking is itself an update.
pub(super) fn ensure_mutable(
    document: &Document,
    id: &LayerId,
    allow_locked: bool,
) -> Result<(), OpError> {
    let layer = tree::find(document, id).ok_or_else(|| OpError::NoSuchLayer { id: id.clone() })?;
    if layer.protected {
        return Err(OpError::LayerProtected { id: id.clone() });
    }
    if layer.read_only {
        return Err(OpError::LayerReadOnly { id: id.clone() });
    }
    if layer.locked && !allow_locked {
        return Err(OpError::LayerLocked { id: id.clone() });
    }
    Ok(())
}

/// The same check, applied to a layer and everything inside it.
///
/// Deleting a group must not quietly take a protected child with it.
pub(super) fn ensure_subtree_mutable(document: &Document, id: &LayerId) -> Result<(), OpError> {
    ensure_mutable(document, id, false)?;
    let layer = tree::find(document, id).ok_or_else(|| OpError::NoSuchLayer { id: id.clone() })?;
    if let LayerKind::Group(group) = &layer.kind {
        let mut ids = Vec::new();
        tree::collect_ids(&group.children, &mut ids);
        for child in ids {
            ensure_mutable(document, &child, true)?;
        }
    }
    Ok(())
}

fn update_canvas(document: &mut Document, request: &UpdateCanvas) -> Result<OpOutcome, OpError> {
    if request.background_image.is_some() && request.clear_background_image {
        return Err(OpError::ConflictingCanvasBackgroundImage);
    }
    if let Some(background) = &request.background_image {
        if !document
            .assets
            .iter()
            .any(|asset| asset.id == background.asset)
        {
            return Err(OpError::NoSuchCanvasBackgroundAsset {
                asset: background.asset.clone(),
            });
        }
    }

    let old_width = document.canvas.width;
    let old_height = document.canvas.height;
    let new_width = request.width.unwrap_or(old_width);
    let new_height = request.height.unwrap_or(old_height);
    let (x_factor, y_factor) = match request.anchor.unwrap_or_default() {
        CanvasAnchor::TopLeft => (0.0, 0.0),
        CanvasAnchor::Top => (0.5, 0.0),
        CanvasAnchor::TopRight => (1.0, 0.0),
        CanvasAnchor::Left => (0.0, 0.5),
        CanvasAnchor::Center => (0.5, 0.5),
        CanvasAnchor::Right => (1.0, 0.5),
        CanvasAnchor::BottomLeft => (0.0, 1.0),
        CanvasAnchor::Bottom => (0.5, 1.0),
        CanvasAnchor::BottomRight => (1.0, 1.0),
    };
    let dx = if x_factor == 0.0 {
        0.0
    } else {
        (new_width - old_width) * x_factor
    };
    let dy = if y_factor == 0.0 {
        0.0
    } else {
        (new_height - old_height) * y_factor
    };
    let moves_layers = dx != 0.0 || dy != 0.0;
    if moves_layers {
        for layer in &document.layers {
            ensure_mutable(document, &layer.id, false)?;
            if let LayerKind::Group(group) = &layer.kind {
                let mut descendants = Vec::new();
                tree::collect_ids(&group.children, &mut descendants);
                for descendant in descendants {
                    ensure_mutable(document, &descendant, false)?;
                }
            }
        }
    }

    document.canvas.width = new_width;
    document.canvas.height = new_height;
    if let Some(background) = &request.background {
        if let Some(paint) = background {
            requests::check_paint(None, paint)?;
        }
        document.canvas.background = background.clone();
    }
    if let Some(background) = &request.background_image {
        document.canvas.background_image = Some(background.clone());
    } else if request.clear_background_image {
        document.canvas.background_image = None;
    }
    // Checked after the change, by `apply`: a negative side, or margins that
    // leave no safe area, refuse the operation.
    if let Some(bleed) = &request.bleed {
        document.canvas.bleed = bleed.clone();
    }
    if let Some(margins) = &request.margins {
        document.canvas.margins = margins.clone();
    }
    // Also checked by `apply`. A replay takes the guides as they were
    // accepted. A resize never moves them: releases before 1.17.5 do not
    // either, and one history must give one document in each release.
    if let Some(guides) = &request.guides {
        let mut guides = guides.clone();
        for entry in &mut guides {
            if let GuideEntry::Guide(guide) = entry {
                // One form of zero: this makes `-0.0` a plain zero.
                guide.position += 0.0;
            }
        }
        document.canvas.guides = (!guides.is_empty()).then_some(CanvasGuides::List(guides));
    }
    let mut changed = Vec::new();
    if moves_layers {
        for layer in &mut document.layers {
            layer.transform.x += dx;
            layer.transform.y += dy;
            changed.push(layer.id.clone());
        }
    }
    Ok(OpOutcome {
        created: Vec::new(),
        removed: Vec::new(),
        changed,
    })
}
fn create(
    document: &mut Document,
    request: &CreateLayer,
    ids: &mut dyn IdSource,
) -> Result<OpOutcome, OpError> {
    let layer = request.build(ids, document)?;
    let id = layer.id.clone();
    tree::insert(document, &request.position, layer)?;
    Ok(OpOutcome::created(id))
}

/// Declares a slot, or replaces the one named by `replacing`.
///
/// One function for both operations because the checks are the same, and a
/// second copy of them is a second thing to forget: an update that could
/// produce a slot a definition would have refused is a hole.
fn define_slot(
    document: &mut Document,
    slot: &crate::templates::Slot,
    replacing: Option<&str>,
) -> Result<OpOutcome, OpError> {
    if slot.name.trim().is_empty() {
        return Err(OpError::InvalidSlot {
            name: slot.name.clone(),
            reason: "a slot needs a name",
        });
    }

    // Renaming onto a name another slot already has would make one of them
    // unreachable, and `validate_slots` would then refuse the whole document.
    let taken = document
        .slots
        .iter()
        .any(|existing| existing.name == slot.name && Some(existing.name.as_str()) != replacing);
    if taken {
        return Err(OpError::InvalidSlot {
            name: slot.name.clone(),
            reason: "another slot already has that name",
        });
    }

    if let Some(name) = replacing {
        if !document.slots.iter().any(|existing| existing.name == name) {
            return Err(OpError::NoSuchSlot {
                name: name.to_owned(),
                available: crate::templates::slot_names(document).join(", "),
            });
        }
    }

    let layer = tree::find(document, &slot.layer).ok_or_else(|| OpError::NoSuchLayer {
        id: slot.layer.clone(),
    })?;

    // A slot on chrome would be an opening that always refuses when filled.
    // Better to say so now, while somebody is looking at it, than to hand out
    // a template whose contract is a lie.
    if layer.protected {
        return Err(OpError::LayerProtected {
            id: slot.layer.clone(),
        });
    }
    if layer.read_only {
        return Err(OpError::LayerReadOnly {
            id: slot.layer.clone(),
        });
    }

    let found = crate::templates::layer_kind_name(&layer.kind);
    // Defining a slot and filling one have to agree about what a slot may
    // point at, so both ask `templates` rather than each keeping a list.
    if !crate::templates::slot_accepts(slot.kind, found) {
        return Err(OpError::SlotKindMismatch {
            name: slot.name.clone(),
            wants: crate::templates::slot_wants(slot.kind),
            id: slot.layer.clone(),
            found,
        });
    }

    match replacing {
        Some(name) => {
            if let Some(existing) = document
                .slots
                .iter_mut()
                .find(|existing| existing.name == name)
            {
                *existing = slot.clone();
            }
        }
        None => document.slots.push(slot.clone()),
    }
    Ok(OpOutcome::nothing())
}

fn remove_slot(document: &mut Document, name: &str) -> Result<OpOutcome, OpError> {
    let before = document.slots.len();
    document.slots.retain(|slot| slot.name != name);
    if document.slots.len() == before {
        return Err(OpError::NoSuchSlot {
            name: name.to_owned(),
            available: crate::templates::slot_names(document).join(", "),
        });
    }
    Ok(OpOutcome::nothing())
}

/// Stores a preset, replacing any with the same name.
///
/// Replacing rather than refusing a duplicate: "define this style" is what a
/// caller means whether or not the name is already taken, and the alternative
/// is every caller writing a delete-then-define dance that is not atomic.
/// Nothing that was already applied changes — a preset sets properties, it
/// does not create a link.
fn define_preset(
    document: &mut Document,
    preset: &crate::presets::Preset,
) -> Result<OpOutcome, OpError> {
    if preset.name.trim().is_empty() {
        return Err(OpError::InvalidPreset {
            name: preset.name.clone(),
            reason: "a preset needs a name",
        });
    }
    if preset.properties.is_empty() {
        return Err(OpError::InvalidPreset {
            name: preset.name.clone(),
            reason: "a preset that sets nothing would do nothing",
        });
    }
    check_preset_paints(preset)?;
    if preset
        .properties
        .paragraph_spacing
        .is_some_and(|value| !value.is_finite() || value < 0.0)
    {
        return Err(OpError::InvalidPreset {
            name: preset.name.clone(),
            reason: "paragraphSpacing must be finite and nonnegative",
        });
    }
    // The same checks setting these properties directly would face, so a
    // preset cannot be a way to smuggle in a blend mode or an effect that
    // nothing can draw.
    if let Some(mode) = &preset.properties.blend_mode {
        if !mode.is_rendered() {
            return Err(OpError::UnsupportedBlendMode {
                id: LayerId::new(format!("preset:{}", preset.name)),
                mode: mode.as_str().to_owned(),
                available: crate::document::BlendMode::RENDERED
                    .iter()
                    .map(crate::document::BlendMode::as_str)
                    .collect::<Vec<_>>()
                    .join(", "),
            });
        }
    }
    if let Some(effects) = &preset.properties.effects {
        if let Some(unknown) = effects.iter().find(|effect| !effect.is_rendered()) {
            return Err(OpError::UnsupportedEffect {
                id: LayerId::new(format!("preset:{}", preset.name)),
                effect: unknown.type_name().to_owned(),
            });
        }
    }

    match document
        .presets
        .iter_mut()
        .find(|existing| existing.name == preset.name)
    {
        Some(existing) => *existing = preset.clone(),
        None => document.presets.push(preset.clone()),
    }
    Ok(OpOutcome::nothing())
}

/// Applies the same paint refusals to a preset that its compiled update gets.
///
/// A preset is stored before it is applied, so validating it only when its
/// update runs would let an unusable paint sit in the document indefinitely.
fn check_preset_paints(preset: &crate::presets::Preset) -> Result<(), OpError> {
    let id = LayerId::new(format!("preset:{}", preset.name));
    for paint in [
        preset.properties.color.as_ref(),
        preset
            .properties
            .stroke
            .as_ref()
            .map(|stroke| &stroke.color),
    ]
    .into_iter()
    .flatten()
    {
        requests::check_paint(Some(&id), paint)?;
    }
    if let Some(fill) = &preset.properties.fill {
        requests::check_shape_fill(Some(&id), fill)?;
    }
    if let Some(effects) = &preset.properties.effects {
        for effect in effects {
            if let crate::document::Effect::DropShadow { color, .. } = effect {
                requests::check_shadow_color(Some(&id), color)?;
            }
        }
    }
    Ok(())
}

fn delete_preset(document: &mut Document, name: &str) -> Result<OpOutcome, OpError> {
    let before = document.presets.len();
    document.presets.retain(|preset| preset.name != name);
    if document.presets.len() == before {
        return Err(OpError::NoSuchPreset {
            name: name.to_owned(),
            available: crate::presets::names(document).join(", "),
        });
    }
    Ok(OpOutcome::nothing())
}

fn update(
    document: &mut Document,
    request: &UpdateLayer,
    semantics: OperationSemantics,
) -> Result<OpOutcome, OpError> {
    ensure_mutable(document, &request.id, request.allow_locked)?;

    // A crop is a rectangle in the source's own pixels, so the numbers only
    // mean something when the asset records its pixel size. Checked here
    // rather than in `apply_to`, which sees the layer and not the document.
    // Only an image layer can reach this: every other kind refuses `crop`
    // outright.
    if matches!(request.crop, Some(Some(_))) {
        if let Some(layer) = tree::find(document, &request.id) {
            if let LayerKind::Image(image) = &layer.kind {
                let sized = document
                    .assets
                    .iter()
                    .find(|asset| asset.id == image.asset)
                    .is_some_and(|asset| asset.width.is_some() && asset.height.is_some());
                if !sized {
                    return Err(OpError::MissingAssetDimensions {
                        id: request.id.clone(),
                        asset: image.asset.clone(),
                    });
                }
            }
        }
    }

    let layer = tree::find_mut(document, &request.id).ok_or_else(|| OpError::NoSuchLayer {
        id: request.id.clone(),
    })?;
    request.apply_to(layer, semantics)?;
    Ok(OpOutcome::changed(request.id.clone()))
}

fn set_layer_meta(
    document: &mut Document,
    id: &LayerId,
    key: &str,
    value: Option<&serde_json::Value>,
    allow_locked: bool,
) -> Result<OpOutcome, OpError> {
    if !is_layer_meta_key(key) {
        return Err(OpError::InvalidMetaKey {
            key: key.to_owned(),
        });
    }
    // JSON `null` and an absent value mean the same: remove the key. Keeping
    // a `null` would make two documents that draw and regenerate the same
    // differ in their bytes.
    let value = value.filter(|value| !value.is_null());
    if let Some(value) = value {
        let bytes = serde_json::to_vec(value)
            .map(|bytes| bytes.len())
            .unwrap_or(usize::MAX);
        if bytes > LAYER_META_MAX_BYTES {
            return Err(OpError::MetaValueTooLarge {
                key: key.to_owned(),
                bytes,
                limit: LAYER_META_MAX_BYTES,
            });
        }
    }
    ensure_mutable(document, id, allow_locked)?;
    let layer =
        tree::find_mut(document, id).ok_or_else(|| OpError::NoSuchLayer { id: id.clone() })?;
    let extra = match &mut layer.kind {
        LayerKind::Text(payload) => &mut payload.extra,
        LayerKind::Image(payload) => &mut payload.extra,
        LayerKind::Group(payload) => &mut payload.extra,
        LayerKind::Svg(payload) => &mut payload.extra,
        LayerKind::Shape(payload) => &mut payload.extra,
    };
    match value {
        Some(value) => {
            extra.insert(key.to_owned(), value.clone());
        }
        None => {
            if extra.remove(key).is_none() {
                return Err(OpError::NothingToDo {
                    operation: "setLayerMeta",
                });
            }
        }
    }
    Ok(OpOutcome::changed(id.clone()))
}

/// Whether `key` is one [`Operation::SetLayerMeta`] may write: the reserved
/// prefix, then one or more dot-separated words of ASCII letters and digits.
pub fn is_layer_meta_key(key: &str) -> bool {
    let Some(rest) = key.strip_prefix(LAYER_META_PREFIX) else {
        return false;
    };
    key.len() <= 64
        && rest
            .split('.')
            .all(|word| !word.is_empty() && word.bytes().all(|b| b.is_ascii_alphanumeric()))
}

fn delete(document: &mut Document, id: &LayerId) -> Result<OpOutcome, OpError> {
    ensure_subtree_mutable(document, id)?;
    let layer = tree::find(document, id).ok_or_else(|| OpError::NoSuchLayer { id: id.clone() })?;

    // Everything inside a group goes with it, and the caller is told exactly
    // what disappeared — a group deletion that silently takes twenty layers
    // with it is how people lose work.
    let mut removed = vec![id.clone()];
    if let LayerKind::Group(group) = &layer.kind {
        tree::collect_ids(&group.children, &mut removed);
    }

    // A slot pointing at a layer that is about to go would leave the document
    // invalid, so something has to give. Refused rather than cascading: an
    // agent deleting a layer must not silently break a contract other scripts
    // and agents are filling, and the `removed` outcome has nowhere to say it
    // did. The fix is one `removeSlot`, and this names which.
    let orphaned: Vec<String> = document
        .slots
        .iter()
        .filter(|slot| removed.contains(&slot.layer))
        .map(|slot| slot.name.clone())
        .collect();
    if !orphaned.is_empty() {
        return Err(OpError::LayerIsSlotTarget {
            id: id.clone(),
            slots: orphaned.join(", "),
        });
    }

    tree::remove(document, id).ok_or_else(|| OpError::NoSuchLayer { id: id.clone() })?;
    Ok(OpOutcome::removed(removed))
}

#[cfg(test)]
mod tests {
    #![allow(clippy::unwrap_used, clippy::expect_used, clippy::panic)]

    use super::*;
    use crate::document::{
        BackgroundImage, Clip, Crop, Extras, FontStyle, GroupLayer, ImageFit, TextAlign, Transform,
        VerticalAlign,
    };
    use crate::ids::SequentialIdSource;
    use crate::{Color, Layer};

    fn document() -> Document {
        Document::new(&mut SequentialIdSource::new(), 200.0, 200.0)
    }

    fn new_text() -> NewLayerKind {
        NewLayerKind::Text {
            text: "hello".to_owned(),
            font_family: "Inter".to_owned(),
            font_size: 16.0,
            color: Some(Color::new("#000000")),
            align: TextAlign::Left,
            line_height: 1.2,
            paragraph_spacing: 0.0,
            font_weight: 400,
            font_style: FontStyle::Normal,
            letter_spacing: 0.0,
            stroke: None,
            vertical_align: VerticalAlign::Top,
            runs: Vec::new(),
        }
    }

    fn create_text(position: LayerPosition) -> Operation {
        Operation::Create(CreateLayer {
            position,
            transform: Transform::new(0.0, 0.0, 50.0, 20.0),
            name: None,
            kind: new_text(),
        })
    }

    /// One document with a text layer, a shape layer and an image layer whose
    /// asset records its size — everything the clip, crop and flip fields can
    /// land on.
    fn document_with_every_kind() -> Document {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();

        let asset = crate::Asset {
            id: crate::AssetId::new("asset_00000000000000000000000001"),
            path: "swatch.png".to_owned(),
            hash: crate::storage::hash_bytes(b"not really a png"),
            media_type: "image/png".to_owned(),
            width: Some(64),
            height: Some(64),
            extra: Extras::new(),
        };
        doc.assets.push(asset);
        doc.layers.push(Layer::new(
            crate::LayerId::new("layer_00000000000000000000000009"),
            Transform::new(0.0, 100.0, 60.0, 60.0),
            LayerKind::Image(crate::document::ImageLayer {
                asset: crate::AssetId::new("asset_00000000000000000000000001"),
                fit: crate::document::ImageFit::Fill,
                crop: None,
                extra: Extras::new(),
            }),
        ));
        doc.layers.push(Layer::new(
            crate::LayerId::new("layer_00000000000000000000000010"),
            Transform::new(0.0, 0.0, 40.0, 40.0),
            LayerKind::Shape(crate::document::ShapeLayer {
                shape: crate::document::ShapeKind::Rect {
                    corner_radius: 0.0,
                    extra: Extras::new(),
                },
                fill: Some(Color::new("#3366cc")),
                stroke: None,
                extra: Extras::new(),
            }),
        ));
        doc
    }

    fn update(doc: &mut Document, request: UpdateLayer) -> Result<OpOutcome, OpError> {
        apply(
            doc,
            &Operation::Update(request),
            &mut SequentialIdSource::new(),
        )
    }

    #[test]
    fn a_clip_can_be_set_on_any_kind_and_cleared_again() {
        let mut doc = document_with_every_kind();
        for index in 0..doc.layers.len() {
            let id = doc.layers[index].id.clone();
            let mut request = UpdateLayer::new(id.clone());
            request.clip = Some(Some(Clip::Ellipse {
                extra: Extras::new(),
            }));
            update(&mut doc, request).unwrap();
            assert_eq!(
                doc.find_layer(&id).unwrap().clip,
                Some(Clip::Ellipse {
                    extra: Extras::new(),
                }),
                "the clip applies to layer {index}"
            );

            let mut request = UpdateLayer::new(id.clone());
            request.clip = Some(None);
            update(&mut doc, request).unwrap();
            assert_eq!(doc.find_layer(&id).unwrap().clip, None, "cleared");
        }
    }

    #[test]
    fn a_crop_belongs_to_image_layers_only() {
        let mut doc = document_with_every_kind();
        let crop = Crop {
            x: 0.0,
            y: 0.0,
            width: 32.0,
            height: 32.0,
            extra: Extras::new(),
        };

        let image = doc.layers[1].id.clone();
        let mut request = UpdateLayer::new(image.clone());
        request.crop = Some(Some(crop.clone()));
        update(&mut doc, request).unwrap();
        match &doc.find_layer(&image).unwrap().kind {
            LayerKind::Image(image) => assert_eq!(image.crop, Some(crop.clone())),
            other => panic!("expected an image layer, got {other:?}"),
        }

        // Every other kind refuses the field by name rather than dropping it.
        for index in [0, 2] {
            let id = doc.layers[index].id.clone();
            let mut request = UpdateLayer::new(id);
            request.crop = Some(Some(crop.clone()));
            assert!(
                matches!(
                    update(&mut doc, request),
                    Err(OpError::WrongLayerKind {
                        property: "crop",
                        ..
                    })
                ),
                "a crop on layer {index} must be refused by name"
            );
        }
    }

    #[test]
    fn a_crop_needs_an_asset_that_records_its_size() {
        let mut doc = document_with_every_kind();
        let image = doc.layers[1].id.clone();
        // An asset whose dimensions were never recorded: the crop's numbers
        // would mean nothing, so it is refused rather than stored.
        doc.assets[0].width = None;
        doc.assets[0].height = None;

        let mut request = UpdateLayer::new(image);
        request.crop = Some(Some(Crop {
            x: 0.0,
            y: 0.0,
            width: 32.0,
            height: 32.0,
            extra: Extras::new(),
        }));
        assert!(matches!(
            update(&mut doc, request),
            Err(OpError::MissingAssetDimensions { .. })
        ));
    }

    #[test]
    fn an_unknown_clip_is_preserved_but_never_set_or_edited() {
        let mut doc = document_with_every_kind();
        let id = doc.layers[0].id.clone();

        // A clip written by a newer build is refused when this build is asked
        // to draw it into place...
        let mut request = UpdateLayer::new(id.clone());
        request.clip = Some(Some(Clip::Other(serde_json::json!({"shape": "polygon"}))));
        assert!(matches!(
            update(&mut doc, request),
            Err(OpError::UnsupportedClip { .. })
        ));
        assert_eq!(doc.find_layer(&id).unwrap().clip, None, "nothing stored");

        // ...and a layer that already carries one is not edited into a known
        // shape either: the unknown mask is preserved as written.
        doc.layers[0].clip = Some(Clip::Other(serde_json::json!({"shape": "polygon"})));
        let mut request = UpdateLayer::new(id.clone());
        request.clip = Some(None);
        assert!(matches!(
            update(&mut doc, request),
            Err(OpError::UnsupportedClip { .. })
        ));
        assert!(
            matches!(doc.find_layer(&id).unwrap().clip, Some(Clip::Other(_))),
            "the unknown clip survives"
        );
    }

    #[test]
    fn flips_apply_to_any_kind_and_clear_again() {
        let mut doc = document_with_every_kind();
        let id = doc.layers[0].id.clone();

        let mut request = UpdateLayer::new(id.clone());
        request.flip_horizontal = Some(true);
        request.flip_vertical = Some(true);
        update(&mut doc, request).unwrap();
        let transform = &doc.find_layer(&id).unwrap().transform;
        assert!(transform.flip_horizontal && transform.flip_vertical);

        let mut request = UpdateLayer::new(id.clone());
        request.flip_horizontal = Some(false);
        update(&mut doc, request).unwrap();
        let transform = &doc.find_layer(&id).unwrap().transform;
        assert!(!transform.flip_horizontal, "the horizontal flip cleared");
        assert!(transform.flip_vertical, "the vertical flip stayed");
    }

    #[test]
    fn an_update_carrying_no_new_field_changes_nothing() {
        // The 1.8.0 fields are absent unless asked for: an update written for
        // 1.7 must still leave a clip, a crop and both flips alone.
        let mut doc = document_with_every_kind();
        let id = doc.layers[1].id.clone();
        doc.layers[1].clip = Some(Clip::Rect {
            corner_radius: 4.0,
            extra: Extras::new(),
        });
        doc.layers[1].transform.flip_vertical = true;
        let before = doc.find_layer(&id).unwrap().clone();

        let mut request = UpdateLayer::new(id.clone());
        request.opacity = Some(0.5);
        update(&mut doc, request).unwrap();

        let after = doc.find_layer(&id).unwrap();
        assert_eq!(after.clip, before.clip);
        assert!(after.transform.flip_vertical);
        assert!(!after.transform.flip_horizontal);
    }

    #[test]
    fn create_appends_to_the_root_by_default() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        let outcome = apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();

        assert_eq!(doc.layers.len(), 1);
        assert_eq!(outcome.created, vec![doc.layers[0].id.clone()]);
    }

    #[test]
    fn create_can_insert_at_an_index_to_control_z_order() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();
        let first = doc.layers[0].id.clone();

        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: Some(0) }),
            &mut ids,
        )
        .unwrap();

        assert_eq!(doc.layers.len(), 2);
        assert_eq!(doc.layers[1].id, first, "the original moved up in z-order");
    }

    #[test]
    fn create_inside_a_missing_group_is_refused_and_changes_nothing() {
        let mut doc = document();
        let before = doc.clone();
        let error = apply(
            &mut doc,
            &create_text(LayerPosition::In {
                parent: LayerId::new("layer_nope"),
                index: None,
            }),
            &mut SequentialIdSource::new(),
        )
        .unwrap_err();

        assert!(matches!(error, OpError::NoSuchLayer { .. }), "{error:?}");
        assert_eq!(doc, before);
    }

    #[test]
    fn create_inside_a_layer_that_is_not_a_group_is_refused() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();
        let text = doc.layers[0].id.clone();

        let error = apply(
            &mut doc,
            &create_text(LayerPosition::In {
                parent: text,
                index: None,
            }),
            &mut ids,
        )
        .unwrap_err();
        assert!(matches!(error, OpError::NotAGroup { .. }), "{error:?}");
    }

    #[test]
    fn update_changes_only_what_was_asked_for() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();
        let id = doc.layers[0].id.clone();
        let transform_before = doc.layers[0].transform.clone();

        apply(
            &mut doc,
            &Operation::Update(UpdateLayer {
                id: id.clone(),
                name: Some(Some("Title".to_owned())),
                opacity: Some(0.5),
                ..UpdateLayer::new(id.clone())
            }),
            &mut ids,
        )
        .unwrap();

        assert_eq!(doc.layers[0].name.as_deref(), Some("Title"));
        assert_eq!(doc.layers[0].opacity, 0.5);
        assert_eq!(doc.layers[0].transform, transform_before);
    }

    #[test]
    fn an_invalid_update_leaves_the_document_untouched() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();
        let before = doc.clone();
        let id = doc.layers[0].id.clone();

        let error = apply(
            &mut doc,
            &Operation::Update(UpdateLayer {
                opacity: Some(4.0),
                ..UpdateLayer::new(id)
            }),
            &mut ids,
        )
        .unwrap_err();

        assert!(matches!(error, OpError::Invalid(_)), "{error:?}");
        assert_eq!(doc, before, "a rejected operation must change nothing");
    }

    #[test]
    fn locked_layers_refuse_updates_and_deletes() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();
        apply(
            &mut doc,
            &create_text(LayerPosition::Root { index: None }),
            &mut ids,
        )
        .unwrap();
        let id = doc.layers[0].id.clone();
        doc.layers[0].locked = true;

        let error = apply(
            &mut doc,
            &Operation::Update(UpdateLayer {
                opacity: Some(0.5),
                ..UpdateLayer::new(id.clone())
            }),
            &mut ids,
        )
        .unwrap_err();
        assert!(matches!(error, OpError::LayerLocked { .. }), "{error:?}");

        let error = apply(&mut doc, &Operation::Delete { id: id.clone() }, &mut ids).unwrap_err();
        assert!(matches!(error, OpError::LayerLocked { .. }), "{error:?}");

        // Unlocking is itself an update, so it needs the explicit override.
        apply(
            &mut doc,
            &Operation::Update(UpdateLayer {
                locked: Some(false),
                allow_locked: true,
                ..UpdateLayer::new(id)
            }),
            &mut ids,
        )
        .unwrap();
        assert!(!doc.layers[0].locked);
    }

    #[test]
    fn deleting_a_group_reports_every_layer_it_took_with_it() {
        let mut doc = document();
        let mut ids = SequentialIdSource::new();

        let child = Layer::new(
            LayerId::new("layer_child"),
            Transform::new(0.0, 0.0, 10.0, 10.0),
            LayerKind::Text(crate::document::TextLayer {
                text: "x".to_owned(),
                font_family: "Inter".to_owned(),
                font_size: 10.0,
                color: Some(Color::new("#000000")),
                align: TextAlign::Left,
                line_height: 1.2,
                paragraph_spacing: 0.0,
                font_weight: 400,
                font_style: FontStyle::Normal,
                letter_spacing: 0.0,
                stroke: None,
                vertical_align: VerticalAlign::Top,
                runs: Vec::new(),
                extra: Extras::new(),
            }),
        );
        doc.layers.push(Layer::new(
            LayerId::new("layer_group"),
            Transform::new(0.0, 0.0, 100.0, 100.0),
            LayerKind::Group(GroupLayer {
                children: vec![child],
                extra: Extras::new(),
            }),
        ));

        let outcome = apply(
            &mut doc,
            &Operation::Delete {
                id: LayerId::new("layer_group"),
            },
            &mut ids,
        )
        .unwrap();

        assert!(doc.layers.is_empty());
        assert_eq!(
            outcome.removed,
            vec![LayerId::new("layer_group"), LayerId::new("layer_child")]
        );
    }

    #[test]
    fn dry_run_reports_the_same_outcome_without_touching_the_document() {
        let doc = document();
        let mut ids = SequentialIdSource::new();
        let operation = create_text(LayerPosition::Root { index: None });

        let predicted = dry_run(&doc, &operation, &mut ids).unwrap();
        assert!(doc.layers.is_empty());
        assert_eq!(predicted.created.len(), 1);
    }

    #[test]
    fn canvas_anchors_translate_only_root_layers() {
        let anchors = [
            (CanvasAnchor::TopLeft, 0.0, 0.0),
            (CanvasAnchor::Top, 50.0, 0.0),
            (CanvasAnchor::TopRight, 100.0, 0.0),
            (CanvasAnchor::Left, 0.0, 100.0),
            (CanvasAnchor::Center, 50.0, 100.0),
            (CanvasAnchor::Right, 100.0, 100.0),
            (CanvasAnchor::BottomLeft, 0.0, 200.0),
            (CanvasAnchor::Bottom, 50.0, 200.0),
            (CanvasAnchor::BottomRight, 100.0, 200.0),
        ];
        for (anchor, dx, dy) in anchors {
            let mut doc = document();
            let child = Layer::new(
                LayerId::new("layer_child"),
                Transform::new(7.0, 9.0, 10.0, 10.0),
                LayerKind::Group(GroupLayer {
                    children: Vec::new(),
                    extra: Extras::new(),
                }),
            );
            doc.layers.push(Layer::new(
                LayerId::new("layer_root"),
                Transform::new(10.0, 20.0, 30.0, 40.0),
                LayerKind::Group(GroupLayer {
                    children: vec![child],
                    extra: Extras::new(),
                }),
            ));
            apply(
                &mut doc,
                &Operation::UpdateCanvas(UpdateCanvas {
                    width: Some(300.0),
                    height: Some(400.0),
                    anchor: Some(anchor),
                    ..UpdateCanvas::default()
                }),
                &mut SequentialIdSource::new(),
            )
            .unwrap();
            assert_eq!(
                (doc.layers[0].transform.x, doc.layers[0].transform.y),
                (10.0 + dx, 20.0 + dy)
            );
            let LayerKind::Group(group) = &doc.layers[0].kind else {
                panic!()
            };
            assert_eq!(
                (group.children[0].transform.x, group.children[0].transform.y),
                (7.0, 9.0)
            );
        }
    }

    #[test]
    fn canvas_dry_run_reports_moves_without_mutating() {
        let mut doc = document();
        doc.layers.push(Layer::new(
            LayerId::new("layer_root"),
            Transform::new(1.0, 2.0, 3.0, 4.0),
            LayerKind::Group(GroupLayer {
                children: Vec::new(),
                extra: Extras::new(),
            }),
        ));
        let before = doc.clone();
        let outcome = dry_run(
            &doc,
            &Operation::UpdateCanvas(UpdateCanvas {
                width: Some(300.0),
                anchor: Some(CanvasAnchor::Right),
                ..UpdateCanvas::default()
            }),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert_eq!(outcome.changed, vec![LayerId::new("layer_root")]);
        assert_eq!(doc, before);
    }
    #[test]
    fn canvas_update_preserves_omitted_background_and_clears_null() {
        let omitted: UpdateCanvas = serde_json::from_value(serde_json::json!({})).unwrap();
        let cleared: UpdateCanvas =
            serde_json::from_value(serde_json::json!({ "background": null })).unwrap();
        assert_eq!(omitted.background, None);
        assert_eq!(cleared.background, Some(None));
        assert_eq!(omitted.background_image, None);
        assert!(!omitted.clear_background_image);
        assert_eq!(
            serde_json::to_value(&cleared).unwrap()["background"],
            serde_json::Value::Null
        );
    }

    #[test]
    fn canvas_bleed_and_margins_set_preserve_clear_and_refuse() {
        let omitted: UpdateCanvas = serde_json::from_value(serde_json::json!({})).unwrap();
        assert_eq!(
            (omitted.bleed.clone(), omitted.margins.clone()),
            (None, None)
        );
        let cleared: UpdateCanvas =
            serde_json::from_value(serde_json::json!({ "bleed": null, "margins": null })).unwrap();
        assert_eq!(
            (cleared.bleed.clone(), cleared.margins.clone()),
            (Some(None), Some(None))
        );

        let mut doc = document();
        let set: UpdateCanvas = serde_json::from_value(serde_json::json!({
            "bleed": { "top": 9, "right": 9, "bottom": 9, "left": 9 },
            "margins": { "left": 4 }
        }))
        .unwrap();
        apply(
            &mut doc,
            &Operation::UpdateCanvas(set),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert_eq!(
            doc.canvas.bleed,
            Some(crate::document::Insets::uniform(9.0))
        );
        assert_eq!(doc.canvas.margins.as_ref().unwrap().left, 4.0);

        // Absent keeps both.
        let width = doc.canvas.width;
        apply(
            &mut doc,
            &Operation::UpdateCanvas(UpdateCanvas {
                width: Some(width),
                ..UpdateCanvas::default()
            }),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert!(doc.canvas.bleed.is_some() && doc.canvas.margins.is_some());

        // A negative side is refused, and nothing changes.
        let before = doc.clone();
        let refused = apply(
            &mut doc,
            &Operation::UpdateCanvas(UpdateCanvas {
                bleed: Some(Some(crate::document::Insets::uniform(-1.0))),
                ..UpdateCanvas::default()
            }),
            &mut SequentialIdSource::new(),
        );
        assert!(refused.is_err());
        assert_eq!(doc, before);

        // Margins that leave no safe area are refused.
        let width = doc.canvas.width;
        let refused = apply(
            &mut doc,
            &Operation::UpdateCanvas(UpdateCanvas {
                margins: Some(Some(crate::document::Insets {
                    left: width,
                    ..crate::document::Insets::default()
                })),
                ..UpdateCanvas::default()
            }),
            &mut SequentialIdSource::new(),
        );
        assert!(refused.is_err());
        assert_eq!(doc, before);

        // Null clears.
        apply(
            &mut doc,
            &Operation::UpdateCanvas(cleared),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert_eq!(
            (doc.canvas.bleed.clone(), doc.canvas.margins.clone()),
            (None, None)
        );
    }

    #[test]
    fn canvas_background_image_updates_set_preserve_and_clear_explicitly() {
        let mut doc = document();
        let asset = crate::Asset {
            id: crate::AssetId::new("asset_00000000000000000000000001"),
            path: "background.png".to_owned(),
            hash: format!("sha256:{}", "0".repeat(64)),
            media_type: "image/png".to_owned(),
            width: Some(2),
            height: Some(2),
            extra: Extras::new(),
        };
        let asset_id = asset.id.clone();
        doc.assets.push(asset);
        let background = BackgroundImage {
            asset: asset_id.clone(),
            fit: ImageFit::Cover,
            extra: Extras::new(),
        };
        let set = UpdateCanvas {
            background_image: Some(background.clone()),
            ..UpdateCanvas::default()
        };
        let set_json = serde_json::to_value(&set).unwrap();
        assert_eq!(set_json["backgroundImage"]["asset"], asset_id.as_str());
        assert_eq!(set_json["backgroundImage"]["fit"], "cover");
        assert!(set_json.get("clearBackgroundImage").is_none());

        apply(
            &mut doc,
            &Operation::UpdateCanvas(set),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert_eq!(doc.canvas.background_image, Some(background.clone()));

        apply(
            &mut doc,
            &Operation::UpdateCanvas(UpdateCanvas::default()),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert_eq!(doc.canvas.background_image, Some(background));

        let clear = UpdateCanvas {
            clear_background_image: true,
            ..UpdateCanvas::default()
        };
        assert_eq!(
            serde_json::to_value(&clear).unwrap()["clearBackgroundImage"],
            true
        );
        apply(
            &mut doc,
            &Operation::UpdateCanvas(clear),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        assert_eq!(doc.canvas.background_image, None);
        assert_eq!(
            doc.assets.len(),
            1,
            "clearing a reference keeps the asset record"
        );
    }

    #[test]
    fn canvas_background_image_refusals_are_typed_and_atomic() {
        let background = BackgroundImage {
            asset: crate::AssetId::new("asset_missing"),
            fit: ImageFit::Fill,
            extra: Extras::new(),
        };
        for (request, error) in [
            (
                UpdateCanvas {
                    background_image: Some(background.clone()),
                    clear_background_image: true,
                    ..UpdateCanvas::default()
                },
                "conflict",
            ),
            (
                UpdateCanvas {
                    background_image: Some(background),
                    ..UpdateCanvas::default()
                },
                "missing asset",
            ),
        ] {
            let mut doc = document();
            let before = doc.clone();
            let result = apply(
                &mut doc,
                &Operation::UpdateCanvas(request),
                &mut SequentialIdSource::new(),
            );
            match error {
                "conflict" => assert!(matches!(
                    result,
                    Err(OpError::ConflictingCanvasBackgroundImage)
                )),
                _ => assert!(matches!(
                    result,
                    Err(OpError::NoSuchCanvasBackgroundAsset { .. })
                )),
            }
            assert_eq!(doc, before, "a refused canvas image update is atomic");
        }
    }

    #[test]
    fn image_shape_fills_are_refused_atomically_with_clip_guidance() {
        let mut doc = document();
        let created = apply(
            &mut doc,
            &serde_json::from_value(serde_json::json!({
                "op": "create", "position": { "at": "root" },
                "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
                "type": "shape", "shape": { "kind": "rect" }, "fill": "#ffffff"
            }))
            .unwrap(),
            &mut SequentialIdSource::new(),
        )
        .unwrap();
        let before = doc.clone();
        for fill in [
            serde_json::json!("asset_background"),
            serde_json::json!({ "kind": "image", "asset": "asset_background" }),
        ] {
            for value in [
                serde_json::json!({
                    "op": "create", "position": { "at": "root" },
                    "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
                    "type": "shape", "shape": { "kind": "rect" }, "fill": fill
                }),
                serde_json::json!({ "op": "update", "id": created.created[0], "fill": fill }),
                serde_json::json!({
                    "op": "definePreset",
                    "preset": { "name": "image", "properties": { "fill": fill } }
                }),
            ] {
                let operation = serde_json::from_value(value).unwrap();
                let error =
                    apply(&mut doc, &operation, &mut SequentialIdSource::new()).unwrap_err();
                assert!(
                    matches!(error, OpError::ImageInShapeFill { .. }),
                    "{error:?}"
                );
                assert!(
                    error.to_string().contains("image layer and clip"),
                    "{error}"
                );
                assert_eq!(
                    doc, before,
                    "a refused image fill must not change the document"
                );
            }
        }
    }

    #[test]
    fn preset_definition_rejects_malformed_and_unsupported_paints() {
        let malformed: Color = serde_json::from_value(serde_json::json!({
            "kind": "linear",
            "angle": "not-a-number",
            "stops": []
        }))
        .unwrap();
        let preset = crate::presets::Preset {
            name: "malformed".to_owned(),
            description: None,
            properties: crate::presets::PresetProperties {
                fill: Some(malformed),
                ..Default::default()
            },
            extra: Extras::new(),
        };
        let mut doc = document();
        let before = doc.clone();
        assert!(matches!(
            apply(
                &mut doc,
                &Operation::DefinePreset { preset },
                &mut SequentialIdSource::new()
            ),
            Err(OpError::Invalid(_))
        ));
        assert_eq!(doc, before, "a malformed preset must not be stored");

        let unknown: Color = serde_json::from_value(serde_json::json!({
            "kind": "conic",
            "stops": []
        }))
        .unwrap();
        let preset = crate::presets::Preset {
            name: "unsupported".to_owned(),
            description: None,
            properties: crate::presets::PresetProperties {
                fill: Some(unknown),
                ..Default::default()
            },
            extra: Extras::new(),
        };
        assert!(matches!(
            apply(
                &mut doc,
                &Operation::DefinePreset { preset },
                &mut SequentialIdSource::new()
            ),
            Err(OpError::UnsupportedGradient { kind, .. }) if kind == "conic"
        ));
        assert_eq!(doc, before, "an unsupported preset must not be stored");
    }

    #[test]
    fn preset_definition_refuses_gradient_shadow_colours() {
        let gradient: Color = serde_json::from_value(serde_json::json!({
            "kind": "linear",
            "angle": 0.0,
            "stops": [{ "offset": 0.0, "color": "#ffffff", "alpha": 1.0 }]
        }))
        .unwrap();
        let preset = crate::presets::Preset {
            name: "shadow".to_owned(),
            description: None,
            properties: crate::presets::PresetProperties {
                effects: Some(vec![crate::document::Effect::DropShadow {
                    dx: 0.0,
                    dy: 2.0,
                    blur: 4.0,
                    color: gradient,
                    extra: Extras::new(),
                }]),
                ..Default::default()
            },
            extra: Extras::new(),
        };
        let mut doc = document();
        assert!(matches!(
            apply(
                &mut doc,
                &Operation::DefinePreset { preset },
                &mut SequentialIdSource::new()
            ),
            Err(OpError::GradientInShadowColor { .. })
        ));
        assert!(doc.presets.is_empty());
    }

    #[test]
    fn invalid_or_guarded_canvas_updates_are_atomic() {
        let mut doc = document();
        doc.canvas.background = Some(Color::new("#ffffff"));
        let mut locked_child = Layer::new(
            LayerId::new("layer_locked_child"),
            Transform::new(5.0, 6.0, 7.0, 8.0),
            LayerKind::Group(GroupLayer {
                children: Vec::new(),
                extra: Extras::new(),
            }),
        );
        locked_child.locked = true;
        doc.layers.push(Layer::new(
            LayerId::new("layer_guarded"),
            Transform::new(1.0, 2.0, 3.0, 4.0),
            LayerKind::Group(GroupLayer {
                children: vec![locked_child],
                extra: Extras::new(),
            }),
        ));
        doc.layers[0].protected = true;
        let before = doc.clone();
        let guarded = Operation::UpdateCanvas(UpdateCanvas {
            width: Some(300.0),
            anchor: Some(CanvasAnchor::Right),
            ..UpdateCanvas::default()
        });
        assert!(matches!(
            apply(&mut doc, &guarded, &mut SequentialIdSource::new()),
            Err(OpError::LayerProtected { .. })
        ));
        assert_eq!(doc, before);

        doc.layers[0].protected = false;
        let locked_before = doc.clone();
        assert!(matches!(
            apply(&mut doc, &guarded, &mut SequentialIdSource::new()),
            Err(OpError::LayerLocked { .. })
        ));
        assert_eq!(doc, locked_before);

        for request in [
            UpdateCanvas {
                width: Some(0.0),
                ..UpdateCanvas::default()
            },
            UpdateCanvas {
                height: Some(f64::NAN),
                ..UpdateCanvas::default()
            },
            UpdateCanvas {
                background: Some(Some(Color::new("bad"))),
                ..UpdateCanvas::default()
            },
        ] {
            let mut candidate = locked_before.clone();
            assert!(matches!(
                apply(
                    &mut candidate,
                    &Operation::UpdateCanvas(request),
                    &mut SequentialIdSource::new()
                ),
                Err(OpError::Invalid(_))
            ));
            assert_eq!(candidate, locked_before);
        }
    }

    #[test]
    fn every_operation_variant_refuses_unknown_top_level_properties() {
        for operation in one_of_every_operation() {
            let mut value = serde_json::to_value(operation).unwrap();
            value
                .as_object_mut()
                .unwrap()
                .insert("definitelyUnknown".to_owned(), serde_json::json!(true));
            assert!(
                matches!(check_properties(&value), Err(OpError::UnknownProperty { property, .. }) if property == "definitelyUnknown"),
                "{value}"
            );
        }
    }
    /// Every variant of the union, one instance each.
    ///
    /// Listed rather than derived, because the point is to notice when the
    /// union grows: a new variant does not appear here until somebody adds
    /// it, and adding it is what runs it through `check_properties`.
    fn one_of_every_operation() -> Vec<Operation> {
        let id = LayerId::new("layer_one");
        let other = LayerId::new("layer_two");
        let asset = crate::ids::AssetId::new("asset_one");
        let slot = crate::templates::Slot {
            name: "headline".to_owned(),
            layer: id.clone(),
            kind: crate::templates::SlotKind::Text,
            description: None,
            required: false,
            extra: Extras::new(),
        };
        vec![
            Operation::UpdateCanvas(UpdateCanvas::default()),
            create_text(LayerPosition::Root { index: None }),
            Operation::Create(CreateLayer {
                position: LayerPosition::Root { index: None },
                transform: Transform::new(0.0, 0.0, 10.0, 10.0),
                name: None,
                kind: NewLayerKind::Image {
                    asset: asset.clone(),
                    fit: crate::document::ImageFit::Contain,
                },
            }),
            Operation::Create(CreateLayer {
                position: LayerPosition::Root { index: None },
                transform: Transform::new(0.0, 0.0, 10.0, 10.0),
                name: None,
                kind: NewLayerKind::Group,
            }),
            Operation::Create(CreateLayer {
                position: LayerPosition::Root { index: None },
                transform: Transform::new(0.0, 0.0, 10.0, 10.0),
                name: None,
                kind: NewLayerKind::Svg {
                    asset: asset.clone(),
                    fit: crate::document::ImageFit::Contain,
                },
            }),
            Operation::Update(UpdateLayer {
                name: Some(Some("named".to_owned())),
                transform: Some(Transform::new(1.0, 2.0, 3.0, 4.0)),
                opacity: Some(0.5),
                visible: Some(true),
                locked: Some(false),
                blend_mode: Some(crate::document::BlendMode::Multiply),
                effects: Some(Vec::new()),
                text: Some("changed".to_owned()),
                runs: Some(Vec::new()),
                font_family: Some("Inter".to_owned()),
                font_size: Some(12.0),
                color: Some(Some(Color::new("#ffffff"))),
                align: Some(TextAlign::Center),
                line_height: Some(1.5),
                paragraph_spacing: None,
                fit: Some(crate::document::ImageFit::Cover),
                asset: Some(asset),
                allow_locked: true,
                ..UpdateLayer::new(id.clone())
            }),
            Operation::Delete { id: id.clone() },
            Operation::Duplicate { id: id.clone() },
            Operation::Move {
                id: id.clone(),
                dx: 1.0,
                dy: 2.0,
            },
            Operation::Resize {
                id: id.clone(),
                width: 10.0,
                height: 20.0,
            },
            Operation::Rotate {
                id: id.clone(),
                degrees: 90.0,
            },
            Operation::Reorder {
                id: id.clone(),
                to: LayerPosition::Root { index: Some(0) },
            },
            Operation::Group {
                ids: vec![id.clone(), other.clone()],
                name: Some("pair".to_owned()),
            },
            Operation::Ungroup { id: id.clone() },
            Operation::SetVisible {
                id: id.clone(),
                visible: false,
            },
            Operation::SetLocked {
                id: id.clone(),
                locked: true,
            },
            Operation::Rename {
                id: id.clone(),
                name: None,
            },
            Operation::Align {
                ids: vec![id.clone(), other.clone()],
                edge: AlignEdge::Left,
            },
            Operation::CenterOnCanvas {
                ids: vec![id.clone()],
                axis: Axis::Horizontal,
            },
            Operation::Distribute {
                ids: vec![id.clone(), other],
                axis: Axis::Vertical,
            },
            Operation::SnapTo {
                id: id.clone(),
                target: SnapTarget::Canvas {
                    edge: AlignEdge::Left,
                },
            },
            Operation::DefinePreset {
                preset: crate::presets::Preset {
                    name: "heading".to_owned(),
                    description: None,
                    properties: crate::presets::PresetProperties::default(),
                    extra: Extras::new(),
                },
            },
            Operation::DeletePreset {
                name: "heading".to_owned(),
            },
            Operation::DefineSlot { slot: slot.clone() },
            Operation::UpdateSlot {
                name: "headline".to_owned(),
                slot,
            },
            Operation::RemoveSlot {
                name: "headline".to_owned(),
            },
            Operation::ApplyPreset {
                id: id.clone(),
                preset: "heading".to_owned(),
                allow_locked: false,
            },
            Operation::SetLayerMeta {
                id,
                key: "assemblash.chart".to_owned(),
                value: Some(serde_json::json!({ "spec": { "type": "bar" } })),
                allow_locked: true,
            },
        ]
    }

    #[test]
    fn check_properties_accepts_every_operation_the_schema_describes() {
        for operation in one_of_every_operation() {
            let value = serde_json::to_value(&operation).unwrap();
            assert_eq!(operation.name(), value["op"]);
            assert_eq!(
                check_properties(&value),
                Ok(()),
                "the check refuses an operation this build itself writes: {value}"
            );
        }
    }

    #[test]
    fn an_unknown_property_is_refused_naming_itself() {
        let update = serde_json::json!({
            "op": "update",
            "id": "layer_one",
            "tracking": 4
        });
        assert_eq!(
            check_properties(&update),
            Err(OpError::UnknownProperty {
                op: "update",
                property: "tracking".to_owned(),
            })
        );
        assert_eq!(
            check_properties(&update).unwrap_err().to_string(),
            r#"unknown property "tracking" on an update operation"#
        );

        let create = serde_json::json!({
            "op": "create",
            "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
            "type": "text",
            "text": "hi",
            "fontFamily": "Inter",
            "fontSize": 12,
            "tracking": 9
        });
        assert_eq!(
            check_properties(&create).unwrap_err().to_string(),
            r#"unknown property "tracking" on a create operation"#
        );
    }

    #[test]
    fn a_create_is_checked_against_the_kind_it_names() {
        // `fontSize` is a real property — of a text create. On an image
        // create it is as wrong as a property nothing has.
        let image = serde_json::json!({
            "op": "create",
            "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
            "type": "image",
            "asset": "asset_one",
            "fontSize": 12
        });
        assert_eq!(
            check_properties(&image),
            Err(OpError::UnknownProperty {
                op: "create",
                property: "fontSize".to_owned(),
            })
        );
    }

    #[test]
    fn a_shape_create_knows_its_own_keys_and_refuses_the_rest() {
        // The key sets come from the schema, so `shape`, `fill` and `stroke`
        // became known the moment `NewLayerKind::Shape` existed — and the
        // DEF-1 refusal has to still hold for anything else, or a misspelled
        // property would be silently ignored on the newest layer kind.
        let good = serde_json::json!({
            "op": "create",
            "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
            "type": "shape",
            "shape": { "kind": "rect", "cornerRadius": 4 },
            "fill": "#3366cc",
            "stroke": { "color": "#112233", "width": 2 }
        });
        assert_eq!(check_properties(&good), Ok(()));

        let bad = serde_json::json!({
            "op": "create",
            "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
            "type": "shape",
            "shape": { "kind": "rect" },
            "strokeWidth": 2
        });
        assert_eq!(
            check_properties(&bad),
            Err(OpError::UnknownProperty {
                op: "create",
                property: "strokeWidth".to_owned(),
            })
        );

        // And a shape property on a text create is as wrong as one nothing
        // has.
        let text = serde_json::json!({
            "op": "create",
            "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
            "type": "text",
            "text": "hi",
            "fontFamily": "Inter",
            "fontSize": 12,
            "shape": { "kind": "rect" }
        });
        assert_eq!(
            check_properties(&text),
            Err(OpError::UnknownProperty {
                op: "create",
                property: "shape".to_owned(),
            })
        );
    }

    #[test]
    fn the_spellings_that_predate_0_6_0_are_still_accepted() {
        // Aliases the schema does not name, kept so an old journal replays.
        let create = serde_json::json!({
            "op": "create",
            "transform": { "x": 0, "y": 0, "width": 10, "height": 10 },
            "type": "text",
            "text": "hi",
            "font_family": "Inter",
            "font_size": 12,
            "line_height": 1.4
        });
        assert_eq!(check_properties(&create), Ok(()));
        assert!(serde_json::from_value::<Operation>(create).is_ok());
    }

    #[test]
    fn operations_round_trip_as_json() {
        let operation = create_text(LayerPosition::Root { index: Some(2) });
        let json = serde_json::to_string(&operation).unwrap();
        assert!(json.contains("\"op\":\"create\""), "{json}");
        let parsed: Operation = serde_json::from_str(&json).unwrap();
        assert_eq!(parsed, operation);
    }
}
