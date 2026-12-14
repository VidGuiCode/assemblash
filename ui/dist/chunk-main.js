import { r as d, p as nn, u as he, a as Xe, j as s, B as et, c as Pt, l as an, n as Jn, o as qn, f as $e, q as Vn, t as Yn, v as Zn, T as B, d as Qn, w as Xn, x as ea, L as ta, b as na, i as de, k as E, m as Q, U as aa, A as $, G as sa, P as oa, s as ra, y as ia } from "./chunk-mantine-root.js";
import { t as u, formatNumber as Lt, formatCount as ca } from "./i18n.js";
function la(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== d.Fragment : !1;
}
function da(e) {
  const t = d.createContext(null);
  return [t, () => {
    const a = d.use(t);
    if (a === null) throw new Error(e);
    return a;
  }];
}
const ua = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function Ct(e) {
  return ua[e];
}
function Ut(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Ve(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function pa(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((a) => {
      const o = Ve(a, n);
      o && t.set(a, o);
    }), t.size > 0) return () => {
      e.forEach((a) => {
        const o = t.get(a);
        o && typeof o == "function" ? o() : Ve(a, null);
      }), t.clear();
    };
  };
}
function ro(...e) {
  return d.useCallback(pa(...e), e);
}
function fa(e = !1, t = {}) {
  const [n, a] = d.useState(e), o = d.useCallback(() => {
    a((r) => r || (t.onOpen?.(), !0));
  }, [t.onOpen]), i = d.useCallback(() => {
    a((r) => r && (t.onClose?.(), !1));
  }, [t.onClose]);
  return [n, {
    open: o,
    close: i,
    toggle: d.useCallback(() => {
      n ? i() : o();
    }, [
      i,
      o,
      n
    ]),
    set: a
  }];
}
var sn = { root: "m_9814e45f" };
const ha = { zIndex: Ct("modal") }, on = Pt((e, { gradient: t, color: n, backgroundOpacity: a, blur: o, radius: i, zIndex: r }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || a !== void 0) && qn(n || "#000", a ?? 0.6) || void 0,
  "--overlay-filter": o ? `blur(${Jn(o)})` : void 0,
  "--overlay-radius": i === void 0 ? void 0 : an(i),
  "--overlay-z-index": r?.toString()
} })), Ae = nn((e) => {
  const t = he("Overlay", ha, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, fixed: p, center: g, children: y, radius: x, zIndex: b, gradient: v, blur: R, color: D, backgroundOpacity: I, mod: k, attributes: z, ...H } = t, A = Xe({
    name: "Overlay",
    props: t,
    classes: sn,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: z,
    vars: l,
    varsResolver: on
  });
  return /* @__PURE__ */ s.jsx(et, {
    ...A("root"),
    mod: [{
      center: g,
      fixed: p
    }, k],
    ...H,
    children: y
  });
});
Ae.classes = sn;
Ae.varsResolver = on;
Ae.displayName = "@mantine/core/Overlay";
function ut(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let Ne = null;
function ma({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || ut(n) : e;
  if (t) {
    if (Ne) {
      if (document.body.contains(Ne)) return Ne;
      Ne = null;
    }
    const a = document.querySelector("[data-mantine-shared-portal-node]");
    if (a)
      return Ne = a, a;
    const o = ut(n);
    return o.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(o), Ne = o, o;
  }
  return ut(n);
}
const ga = { reuseTargetNode: !0 }, rn = $e((e) => {
  const { children: t, target: n, reuseTargetNode: a, ref: o, ...i } = he("Portal", ga, e), [r, l] = d.useState(!1), p = d.useRef(null);
  return Vn(() => (l(!0), p.current = ma({
    target: n,
    reuseTargetNode: a,
    ...i
  }), Ve(o, p.current), !n && !a && p.current && document.body.appendChild(p.current), () => {
    !n && !a && p.current && document.body.removeChild(p.current);
  }), [n]), !r || !p.current ? null : Yn.createPortal(/* @__PURE__ */ s.jsx(s.Fragment, { children: t }), p.current);
});
rn.displayName = "@mantine/core/Portal";
const cn = $e(({ withinPortal: e = !0, children: t, ...n }) => Zn() === "test" || !e ? /* @__PURE__ */ s.jsx(s.Fragment, { children: t }) : /* @__PURE__ */ s.jsx(rn, {
  ...n,
  children: t
}));
cn.displayName = "@mantine/core/OptionalPortal";
var ln = { root: "m_849cf0da" };
const ya = { underline: "hover" }, Ye = nn((e) => {
  const { underline: t, className: n, unstyled: a, mod: o, ...i } = he("Anchor", ya, e);
  return /* @__PURE__ */ s.jsx(B, {
    component: "a",
    className: Qn({ [ln.root]: !a }, n),
    ...i,
    mod: [{ underline: t }, o],
    __staticSelector: "Anchor",
    unstyled: a
  });
});
Ye.classes = ln;
Ye.displayName = "@mantine/core/Anchor";
var dn = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Bt = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: Ct("overlay")
}, un = Pt((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), tt = $e((e) => {
  const t = he("LoadingOverlay", Bt, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, transitionProps: p, loaderProps: g, overlayProps: y, visible: x, zIndex: b, attributes: v, onEnter: R, onEntered: D, onExit: I, onExited: k, ...z } = t, H = Xn(), A = Xe({
    name: "LoadingOverlay",
    classes: dn,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: v,
    vars: l,
    varsResolver: un
  }), P = {
    ...Bt.overlayProps,
    ...y
  };
  return /* @__PURE__ */ s.jsx(ea, {
    transition: "fade",
    ...p,
    mounted: !!x,
    onEnter: R,
    onEntered: D,
    onExit: I,
    onExited: k,
    children: (S) => /* @__PURE__ */ s.jsxs(et, {
      ...A("root", { style: S }),
      ...z,
      children: [
        /* @__PURE__ */ s.jsx(ta, {
          unstyled: r,
          ...g,
          ...A("loader", {
            className: g?.className,
            style: g?.style
          })
        }),
        /* @__PURE__ */ s.jsx(Ae, {
          ...P,
          ...A("overlay", {
            className: P?.className,
            style: P?.style
          }),
          darkHidden: !0,
          unstyled: r,
          color: y?.color || H.white
        }),
        /* @__PURE__ */ s.jsx(Ae, {
          ...P,
          ...A("overlay", {
            className: P?.className,
            style: P?.style
          }),
          lightHidden: !0,
          unstyled: r,
          color: y?.color || H.colors.dark[5]
        })
      ]
    })
  });
});
tt.classes = dn;
tt.varsResolver = un;
tt.displayName = "@mantine/core/LoadingOverlay";
const [ba, xa] = da("Dropzone component was not found in tree");
function Rt(e) {
  const t = (n) => {
    const { children: a, ...o } = he(`Dropzone${Ut(e)}`, {}, n), i = xa(), r = la(a) ? a : /* @__PURE__ */ s.jsx("span", { children: a });
    return i[e] ? d.cloneElement(r, o) : null;
  };
  return t.displayName = `@mantine/dropzone/${Ut(e)}`, t;
}
const va = Rt("accept"), ja = Rt("reject"), wa = Rt("idle");
var Fe = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const pn = /* @__PURE__ */ new Map([
  ["avif", "image/avif"],
  ["bmp", "image/bmp"],
  ["css", "text/css"],
  ["csv", "text/csv"],
  ["doc", "application/msword"],
  ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  ["gif", "image/gif"],
  ["gz", "application/gzip"],
  ["htm", "text/html"],
  ["html", "text/html"],
  ["ico", "image/x-icon"],
  ["jpeg", "image/jpeg"],
  ["jpg", "image/jpeg"],
  ["js", "application/javascript"],
  ["json", "application/json"],
  ["md", "text/markdown"],
  ["mjs", "application/javascript"],
  ["mp3", "audio/mpeg"],
  ["mp4", "video/mp4"],
  ["ogg", "audio/ogg"],
  ["pdf", "application/pdf"],
  ["png", "image/png"],
  ["ppt", "application/powerpoint"],
  ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
  ["svg", "image/svg+xml"],
  ["tif", "image/tiff"],
  ["tiff", "image/tiff"],
  ["txt", "text/plain"],
  ["wasm", "application/wasm"],
  ["wav", "audio/x-wav"],
  ["weba", "audio/webm"],
  ["webm", "video/webm"],
  ["webp", "image/webp"],
  ["xls", "application/vnd.ms-excel"],
  ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  ["xml", "application/xml"],
  ["zip", "application/zip"]
]);
var Ea = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function fe(e, t, n) {
  const a = e, { webkitRelativePath: o } = e, i = typeof t == "string" ? t : typeof o == "string" && o.length > 0 ? o : `./${e.name}`;
  return typeof a.path != "string" && _t(a, "path", i), n !== void 0 && Object.defineProperty(a, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), _t(a, "relativePath", i), a;
}
function Sa(e, t = pn) {
  const { name: n } = e;
  if (n && n.lastIndexOf(".") !== -1 && !e.type) {
    const a = n.split(".").pop().toLowerCase(), o = t.get(a);
    o && Object.defineProperty(e, "type", {
      value: o,
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  return e;
}
function _t(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Na = [".DS_Store", "Thumbs.db"];
async function Da(e, { mimeTypes: t = pn } = {}) {
  return (await ka(e)).map((n) => n instanceof File ? Sa(n, t) : n);
}
async function ka(e) {
  return Te(e) && fn(e.dataTransfer) ? Aa(e.dataTransfer, e.type) : Pa(e) ? Fa(e.clipboardData) : Ca(e) ? Ra(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Ia(e) : [];
}
function fn(e) {
  return Te(e);
}
function Pa(e) {
  return Te(e) && fn(e.clipboardData);
}
function Ca(e) {
  return Te(e) && Te(e.target);
}
function Te(e) {
  return typeof e == "object" && e !== null;
}
function Ra(e) {
  return Ze(e.target.files).map((t) => fe(t));
}
async function Ia(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => fe(t));
}
async function Aa(e, t) {
  const n = Ze(e.items).filter((a) => a.kind === "file");
  return t !== "drop" ? n : hn(mn(await Promise.all(n.map(Ta))));
}
function Fa(e) {
  const t = Ze(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return hn((t.length > 0 ? t : Ze(e.files)).map((n) => fe(n)));
}
function hn(e) {
  return e.filter((t) => Na.indexOf(t.name) === -1);
}
function Ze(e) {
  return e === null ? [] : Array.from(e);
}
async function Ta(e) {
  if (typeof e.webkitGetAsEntry != "function") return Ht(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await gn(e);
    return n?.kind === "directory" ? yn(n, `/${n.name}`) : bn(t);
  }
  return Ht(e, t);
}
function mn(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...mn(n)) : t.push(n);
  return t;
}
async function Ht(e, t) {
  const n = e.getAsFile(), a = await gn(e);
  if (a != null) {
    const o = n ?? await a.getFile();
    return o.handle = a, fe(o);
  }
  if (!n) throw new Ea(e);
  return fe(n, t?.fullPath ?? void 0);
}
async function gn(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function yn(e, t) {
  const n = [];
  for await (const a of e.values()) {
    const o = `${t}/${a.name}`;
    if (a.kind === "directory") n.push(...await yn(a, o));
    else {
      const i = await a.getFile();
      n.push(fe(i, o, a));
    }
  }
  return n;
}
async function Oa(e) {
  return e.isDirectory ? bn(e) : Ma(e);
}
function bn(e) {
  const t = e.createReader();
  return new Promise((n, a) => {
    const o = [];
    function i() {
      t.readEntries(async (r) => {
        if (r.length) {
          const l = Promise.all(r.map(Oa));
          o.push(l), i();
        } else
          try {
            n(await Promise.all(o));
          } catch (l) {
            a(l);
          }
      }, (r) => {
        a(r);
      });
    }
    i();
  });
}
async function Ma(e) {
  return new Promise((t, n) => {
    e.file((a) => {
      t(fe(a, e.fullPath));
    }, (a) => {
      n(a);
    });
  });
}
function pt(e, t) {
  if (e && t) {
    const n = Array.isArray(t) ? t : t.split(",");
    if (n.length === 0) return !0;
    const a = e.name || "", o = (e.type || "").toLowerCase(), i = o.replace(/\/.*$/, "");
    return n.some((r) => {
      const l = r.trim().toLowerCase();
      return l.charAt(0) === "." ? a.toLowerCase().endsWith(l) : l.endsWith("/*") ? i === l.replace(/\/.*$/, "") : o === l;
    });
  }
  return !0;
}
const za = typeof pt == "function" ? pt : pt.default, $a = "file-invalid-type", La = "file-too-large", Ua = "file-too-small", Ba = "too-many-files";
function _a(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: $a,
    message: `File type must be ${n}`
  };
}
const Gt = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function xn(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < Gt.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${Gt[n]}`;
}
function Kt(e) {
  return {
    code: La,
    message: `File is larger than ${xn(e)}`
  };
}
function Wt(e) {
  return {
    code: Ua,
    message: `File is smaller than ${xn(e)}`
  };
}
const vn = {
  code: Ba,
  message: "Too many files"
};
function Ha(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function jn(e, t) {
  const n = e.type === "application/x-moz-file" || za(e, t ?? "") || Ha(e);
  return [n, n ? null : _a(t)];
}
function wn(e, t, n) {
  if (_(e.size))
    if (_(t) && _(n)) {
      if (e.size > n) return [!1, Kt(n)];
      if (e.size < t) return [!1, Wt(t)];
    } else {
      if (_(t) && e.size < t) return [!1, Wt(t)];
      if (_(n) && e.size > n) return [!1, Kt(n)];
    }
  return [!0, null];
}
function _(e) {
  return e != null;
}
function Ga(e) {
  return e != null && typeof e.then == "function";
}
function Ka({ files: e, accept: t, minSize: n, maxSize: a, multiple: o, maxFiles: i = 0, validator: r, getErrorMessage: l }) {
  const p = [], g = [], y = (b, v) => l && typeof File < "u" && v instanceof File ? {
    ...b,
    message: l(b, v)
  } : b;
  e.forEach((b) => {
    const [v, R] = jn(b, t), [D, I] = wn(b, n, a);
    v && D ? p.push(b) : g.push({
      file: b,
      errors: [R, I].filter((k) => k != null).map((k) => y(k, b))
    });
  });
  const x = o ? i >= 1 ? i : Number.POSITIVE_INFINITY : 1;
  return p.length > x && p.slice(x).forEach((b) => {
    g.push({
      file: b,
      errors: [y(vn, b)]
    });
  }), g.length > 0 ? {
    verdict: "reject",
    rejections: g
  } : {
    verdict: r ? "unknown" : "accept",
    rejections: g
  };
}
function Ie(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function De(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Wa) : !!e.target && !!e.target.files;
}
function Wa(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Jt(e) {
  e.preventDefault();
}
function Ja(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function qa(e) {
  return e.indexOf("Edge/") !== -1;
}
function Va(e = window.navigator.userAgent) {
  return Ja(e) || qa(e);
}
function K(...e) {
  return (t, ...n) => e.some((a) => (!Ie(t) && a && a(t, ...n), Ie(t)));
}
function Ya() {
  return "showOpenFilePicker" in window;
}
function Oe(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function En(e) {
  if (_(e))
    return Array.isArray(e) ? e.filter((t) => _(t) && _(t.accept)) : [{ accept: e }];
}
function Za(e) {
  const t = [], n = Object.keys(e);
  for (const a of Object.values(e)) for (const o of Oe(a)) t.includes(o) || t.push(o);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function Qa(e) {
  const t = En(e);
  if (!_(t)) return;
  const n = {};
  for (const a of t) for (const [o, i] of Object.entries(a.accept)) {
    const r = n[o] ?? (n[o] = []);
    for (const l of Oe(i)) r.includes(l) || r.push(l);
  }
  return n;
}
function Xa(e) {
  const t = En(e);
  if (!_(t)) return;
  const n = t.map((a) => {
    const o = Object.entries(a.accept).filter(([i, r]) => {
      let l = !0;
      return Sn(i) || (console.warn(`Skipped "${i}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), l = !1), (!(Array.isArray(r) || typeof r == "string") || !Oe(r).every(ht)) && (console.warn(`Skipped "${i}" because an invalid file extension was provided.`), l = !1), l;
    }).reduce((i, [r, l]) => (i[r] = Oe(l), i), {});
    return {
      description: _(a.description) && a.description !== "" ? a.description : Za(o),
      accept: o
    };
  }).filter((a) => Object.keys(a.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function qt(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (_(e)) return Object.entries(e).reduce((n, [a, o]) => {
    const i = Oe(o);
    return t && as(a) && i.some(ht) ? n.push(...i) : n.push(a, ...i), n;
  }, []).filter((n) => Sn(n) || ht(n)).join(",");
}
function es(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function ts(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function ns(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Sn(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function as(e) {
  return e.endsWith("/*");
}
function ht(e) {
  return /^.*\.[\w]+$/.test(e);
}
const ss = d.forwardRef(({ children: e, ...t }, n) => {
  const { open: a, ...o } = Nn(t);
  return d.useImperativeHandle(n, () => ({ open: a }), [a]), /* @__PURE__ */ s.jsx(s.Fragment, { children: e?.({
    ...o,
    open: a
  }) });
});
ss.displayName = "Dropzone";
const mt = {
  isFocused: !1,
  isFileDialogActive: !1,
  isDragActive: !1,
  isDragAccept: !1,
  isDragReject: !1,
  isDragUnknown: !1,
  isDragGlobal: !1,
  isProcessing: !1,
  acceptedFiles: [],
  fileRejections: [],
  dragFileRejections: []
};
function Nn(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: a = Da, maxSize: o = Number.POSITIVE_INFINITY, minSize: i = 0, multiple: r = !0, maxFiles: l = 0, onDragEnter: p, onDragLeave: g, onDragOver: y, onDrop: x, onDropAccepted: b, onDropRejected: v, onFileDialogCancel: R, onFileDialogOpen: D, useFsAccessApi: I = !1, autoFocus: k = !1, preventDropOnDocument: z = !0, noClick: H = !1, noKeyboard: A = !1, noDrag: P = !1, noDragEventsBubbling: S = !1, noPaste: me = !1, onError: X, validator: J, getErrorMessage: q } = e, T = d.useMemo(() => Qa(t), [t]), ge = d.useMemo(() => qt(T), [T]), Pe = d.useMemo(() => qt(T, { omitWildcardMimeTypesWithExtensions: !0 }), [T]), Le = d.useMemo(() => Xa(t), [t]), Ce = d.useMemo(() => typeof D == "function" ? D : Vt, [D]), ye = d.useMemo(() => typeof R == "function" ? R : Vt, [R]), N = d.useRef(null), O = d.useRef(null), [ot, j] = d.useReducer(os, mt), { isFocused: rt, isFileDialogActive: be } = ot, xe = d.useRef(be);
  xe.current = be;
  const Ue = d.useRef(null), re = d.useCallback(() => {
    Ue.current?.abort();
    const c = new AbortController();
    return Ue.current = c, j({
      type: "setProcessing",
      isProcessing: !0
    }), c.signal;
  }, []), U = d.useCallback((c) => {
    c.aborted || j({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), ue = d.useRef(typeof window < "u" && window.isSecureContext && I && Ya()), Be = () => {
    !ue.current && be && setTimeout(() => {
      if (O.current) {
        const { files: c } = O.current;
        c?.length || (j({ type: "closeDialog" }), ye());
      }
    }, 300);
  };
  d.useEffect(() => (window.addEventListener("focus", Be, !1), () => {
    window.removeEventListener("focus", Be, !1);
  }), [
    O,
    be,
    ye,
    ue
  ]);
  const ie = d.useRef([]), ee = d.useRef([]), _e = (c) => {
    N.current && c.target && N.current.contains(c.target) && c.defaultPrevented || (c.preventDefault(), ie.current = []);
  };
  d.useEffect(() => (z && (document.addEventListener("dragover", Jt, !1), document.addEventListener("drop", _e, !1)), () => {
    z && (document.removeEventListener("dragover", Jt), document.removeEventListener("drop", _e));
  }), [N, z]), d.useEffect(() => {
    const c = (V) => {
      V.target && (ee.current = [...ee.current, V.target]), De(V) && j({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, f = (V) => {
      ee.current = ee.current.filter((ce) => ce !== V.target && ce !== null), !(ee.current.length > 0) && j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, h = () => {
      ee.current = [], j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, G = () => {
      ee.current = [], j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", c, !1), document.addEventListener("dragleave", f, !1), document.addEventListener("dragend", h, !1), document.addEventListener("drop", G, !1), () => {
      document.removeEventListener("dragenter", c), document.removeEventListener("dragleave", f), document.removeEventListener("dragend", h), document.removeEventListener("drop", G);
    };
  }, [N]), d.useEffect(() => (!n && k && N.current && N.current.focus(), () => {
  }), [
    N,
    k,
    n
  ]);
  const M = d.useCallback((c) => {
    X ? X(c) : console.error(c);
  }, [X]), He = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Re(c), !xe.current && (ie.current = [...ie.current, c.target], De(c) && Promise.resolve(a(c)).then((f) => {
      if (Ie(c) && !S) return;
      const h = f.length > 0 ? Ka({
        files: f,
        accept: ge,
        minSize: i,
        maxSize: o,
        multiple: r,
        maxFiles: l,
        validator: J,
        getErrorMessage: q
      }) : null;
      j({
        isDragAccept: h?.verdict === "accept",
        isDragReject: h?.verdict === "reject",
        isDragUnknown: h?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: h?.rejections ?? [],
        type: "setDraggedFiles"
      }), p && p(c);
    }).catch((f) => M(f)));
  }, [
    a,
    p,
    M,
    S,
    ge,
    i,
    o,
    r,
    l,
    J,
    q
  ]), ve = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Re(c), xe.current) return !1;
    const f = De(c);
    if (f && c.dataTransfer) try {
      c.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return f && y && y(c), !1;
  }, [y, S]), je = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Re(c);
    const f = ie.current.filter((G) => N.current?.contains(G)), h = f.indexOf(c.target);
    h !== -1 && f.splice(h, 1), ie.current = f, !(f.length > 0) && (j({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), De(c) && g && g(c));
  }, [
    N,
    g,
    S
  ]), te = d.useCallback(async (c, f, h) => {
    const G = (w, F) => q ? {
      ...w,
      message: q(w, F)
    } : w, V = (w) => {
      const F = [], Y = [];
      w.forEach(({ file: Z, accepted: Hn, acceptError: Gn, sizeMatch: Kn, sizeError: Wn, customErrors: ct }) => {
        if (Hn && Kn && !ct) F.push(Z);
        else {
          let lt = [Gn, Wn];
          ct && (lt = lt.concat(ct)), Y.push({
            file: Z,
            errors: lt.filter((dt) => dt != null).map((dt) => G(dt, Z))
          });
        }
      });
      const Se = r ? l >= 1 ? l : Number.POSITIVE_INFINITY : 1;
      F.length > Se && F.splice(Se).forEach((Z) => {
        Y.push({
          file: Z,
          errors: [G(vn, Z)]
        });
      }), j({
        acceptedFiles: F,
        fileRejections: Y,
        type: "setFiles"
      }), x && x(F, Y, f), Y.length > 0 && v && v(Y, f), F.length > 0 && b && b(F, f);
    }, ce = c.map((w) => {
      const [F, Y] = jn(w, Pe), [Se, Z] = wn(w, i, o);
      return {
        file: w,
        accepted: F,
        acceptError: Y,
        sizeMatch: Se,
        sizeError: Z,
        customErrors: J ? J(w) : null
      };
    });
    if (!ce.some(({ customErrors: w }) => Ga(w))) {
      V(ce);
      return;
    }
    let We;
    try {
      We = await Promise.all(ce.map(async ({ customErrors: w, ...F }) => ({
        ...F,
        customErrors: await w
      })));
    } catch (w) {
      h.aborted || (U(h), M(w));
      return;
    }
    h.aborted || V(We);
  }, [
    j,
    r,
    Pe,
    i,
    o,
    l,
    x,
    b,
    v,
    J,
    q,
    M,
    U
  ]), we = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Re(c), ie.current = [], !(xe.current && c.dataTransfer) && (j({ type: "reset" }), De(c))) {
      const f = re();
      Promise.resolve(a(c)).then((h) => {
        if (!f.aborted) {
          if (Ie(c) && !S) {
            U(f);
            return;
          }
          return te(h, c, f);
        }
      }).catch((h) => {
        f.aborted || (U(f), M(h));
      });
    }
  }, [
    a,
    te,
    M,
    S,
    re,
    U
  ]), Ge = d.useCallback((c) => {
    if (!De(c)) return;
    c.preventDefault(), c.persist?.(), Re(c);
    const f = re();
    Promise.resolve(a(c)).then((h) => {
      if (!f.aborted) {
        if (Ie(c) && !S) {
          U(f);
          return;
        }
        return te(h, c, f);
      }
    }).catch((h) => {
      f.aborted || (U(f), M(h));
    });
  }, [
    a,
    te,
    M,
    S,
    re,
    U
  ]), Ee = d.useCallback(() => {
    if (ue.current) {
      j({ type: "openDialog" }), Ce();
      const c = {
        multiple: r,
        types: Le
      };
      let f;
      window.showOpenFilePicker(c).then((h) => (f = re(), a(h))).then((h) => {
        if (j({ type: "closeDialog" }), !f.aborted)
          return te(h, null, f);
      }).catch((h) => {
        f && U(f), es(h) ? (ye(h), j({ type: "closeDialog" })) : ts(h) || ns(h) ? (ue.current = !1, O.current ? (O.current.value = "", O.current.click()) : M(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : M(h);
      });
      return;
    }
    O.current && (j({ type: "openDialog" }), Ce(), O.current.value = "", O.current.click());
  }, [
    j,
    Ce,
    ye,
    I,
    te,
    M,
    Le,
    r,
    re,
    U
  ]), Ot = d.useCallback((c) => {
    N.current?.isEqualNode(c.target) && (c.key === " " || c.key === "Enter" || c.keyCode === 32 || c.keyCode === 13) && (c.preventDefault(), Ee());
  }, [N, Ee]), Mt = d.useCallback(() => {
    j({ type: "focus" });
  }, []), zt = d.useCallback(() => {
    j({ type: "blur" });
  }, []), $t = d.useCallback(() => {
    H || (Va() ? setTimeout(Ee, 0) : Ee());
  }, [H, Ee]), pe = (c) => n ? null : c, it = (c) => A ? null : pe(c), Ke = (c) => P ? null : pe(c), Ln = (c) => me ? null : pe(c), Re = (c) => {
    S && c.stopPropagation();
  }, Un = d.useMemo(() => ({ refKey: c = "ref", role: f, onKeyDown: h, onFocus: G, onBlur: V, onClick: ce, onDragEnter: We, onDragOver: w, onDragLeave: F, onDrop: Y, onPaste: Se, ...Z } = {}) => ({
    onKeyDown: it(K(h, Ot)),
    onFocus: it(K(G, Mt)),
    onBlur: it(K(V, zt)),
    onClick: pe(K(ce, $t)),
    onDragEnter: Ke(K(We, He)),
    onDragOver: Ke(K(w, ve)),
    onDragLeave: Ke(K(F, je)),
    onDrop: Ke(K(Y, we)),
    onPaste: Ln(K(Se, Ge)),
    role: typeof f == "string" && f !== "" ? f : "presentation",
    [c]: N,
    ...!n && !A ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Z
  }), [
    N,
    Ot,
    Mt,
    zt,
    $t,
    He,
    ve,
    je,
    we,
    Ge,
    A,
    P,
    me,
    n
  ]), Bn = d.useCallback((c) => {
    c.stopPropagation();
  }, []), _n = d.useMemo(() => ({ refKey: c = "ref", onChange: f, onClick: h, ...G } = {}) => ({
    accept: Pe,
    multiple: r,
    type: "file",
    "aria-label": "file upload",
    style: {
      border: 0,
      display: "block",
      height: 0,
      margin: 0,
      opacity: 0,
      overflow: "hidden",
      padding: 0,
      width: 0
    },
    onChange: pe(K(f, we)),
    onClick: pe(K(h, Bn)),
    tabIndex: -1,
    [c]: O,
    ...G
  }), [
    O,
    t,
    r,
    we,
    n
  ]);
  return {
    ...ot,
    isFocused: rt && !n,
    getRootProps: Un,
    getInputProps: _n,
    rootRef: N,
    inputRef: O,
    open: pe(Ee)
  };
}
function os(e, t) {
  switch (t.type) {
    case "focus":
      return {
        ...e,
        isFocused: !0
      };
    case "blur":
      return {
        ...e,
        isFocused: !1
      };
    case "openDialog":
      return {
        ...mt,
        isFileDialogActive: !0
      };
    case "closeDialog":
      return {
        ...e,
        isFileDialogActive: !1
      };
    case "setDraggedFiles":
      return {
        ...e,
        isDragActive: t.isDragActive,
        isDragAccept: t.isDragAccept,
        isDragReject: t.isDragReject,
        isDragUnknown: t.isDragUnknown,
        dragFileRejections: t.dragFileRejections
      };
    case "setProcessing":
      return {
        ...e,
        isProcessing: t.isProcessing
      };
    case "setFiles":
      return {
        ...e,
        acceptedFiles: t.acceptedFiles,
        fileRejections: t.fileRejections,
        dragFileRejections: [],
        isProcessing: !1,
        isDragReject: !1,
        isDragUnknown: !1
      };
    case "setDragGlobal":
      return {
        ...e,
        isDragGlobal: t.isDragGlobal
      };
    case "reset":
      return { ...mt };
    default:
      return e;
  }
}
function Vt() {
}
function rs(e) {
  const t = e, { webkitRelativePath: n } = e, a = typeof n == "string" && n.length > 0 ? n : `./${e.name}`;
  return typeof t.path != "string" && Object.defineProperty(e, "path", {
    value: a,
    writable: !1,
    configurable: !0
  }), typeof t.relativePath != "string" && Object.defineProperty(e, "relativePath", {
    value: a,
    writable: !1,
    configurable: !0
  }), e;
}
function is(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? rs(n) : n);
}
const cs = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Dn = Pt((e, { radius: t, variant: n, acceptColor: a, rejectColor: o }) => {
  const i = e.variantColorResolver({
    color: a || e.primaryColor,
    theme: e,
    variant: n
  }), r = e.variantColorResolver({
    color: o || "red",
    theme: e,
    variant: n
  });
  return { root: {
    "--dropzone-radius": an(t),
    "--dropzone-accept-color": i.color,
    "--dropzone-accept-bg": i.background,
    "--dropzone-reject-color": r.color,
    "--dropzone-reject-bg": r.background
  } };
}), se = $e((e) => {
  const t = he("Dropzone", cs, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, radius: p, disabled: g, loading: y, multiple: x, maxSize: b, accept: v, children: R, onDropAny: D, onDrop: I, onReject: k, openRef: z, name: H, maxFiles: A, autoFocus: P, activateOnClick: S, activateOnDrag: me, dragEventsBubbling: X, activateOnKeyboard: J, onDragEnter: q, onDragLeave: T, onDragOver: ge, onFileDialogCancel: Pe, onFileDialogOpen: Le, preventDropOnDocument: Ce, useFsAccessApi: ye, getFilesFromEvent: N, validator: O, rejectColor: ot, acceptColor: j, enablePointerEvents: rt, loaderProps: be, inputProps: xe, mod: Ue, attributes: re, ...U } = t, ue = Xe({
    name: "Dropzone",
    classes: Fe,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: re,
    vars: l,
    varsResolver: Dn
  }), { getRootProps: Be, getInputProps: ie, isDragAccept: ee, isDragReject: _e, isDragActive: M, open: He } = Nn({
    onDrop: D,
    onDropAccepted: I,
    onDropRejected: k,
    disabled: g || y,
    accept: Array.isArray(v) ? v.reduce((we, Ge) => ({
      ...we,
      [Ge]: []
    }), {}) : v,
    multiple: x,
    maxSize: b,
    maxFiles: A,
    autoFocus: P,
    noClick: !S,
    noDrag: !me,
    noDragEventsBubbling: !X,
    noKeyboard: !J,
    onDragEnter: q,
    onDragLeave: T,
    onDragOver: ge,
    onFileDialogCancel: Pe,
    onFileDialogOpen: Le,
    preventDropOnDocument: Ce,
    useFsAccessApi: ye,
    validator: O,
    ...N ? { getFilesFromEvent: is(N) } : null
  });
  Ve(z, He);
  const ve = M && ee, je = M && _e, te = !ve && !je;
  return /* @__PURE__ */ s.jsx(ba, {
    value: {
      accept: ve,
      reject: je,
      idle: te
    },
    children: /* @__PURE__ */ s.jsxs(et, {
      ...Be(),
      ...ue("root", { focusable: !0 }),
      ...U,
      mod: [{
        accept: ve,
        reject: je,
        idle: te,
        disabled: g,
        loading: y,
        "activate-on-click": S
      }, Ue],
      children: [
        /* @__PURE__ */ s.jsx(tt, {
          visible: y,
          overlayProps: { radius: p },
          unstyled: r,
          loaderProps: be
        }),
        /* @__PURE__ */ s.jsx("input", {
          ...ie(xe),
          name: H
        }),
        /* @__PURE__ */ s.jsx("div", {
          ...ue("inner"),
          "data-enable-pointer-events": rt || void 0,
          children: R
        })
      ]
    })
  });
});
se.classes = Fe;
se.varsResolver = Dn;
se.displayName = "@mantine/dropzone/Dropzone";
se.Accept = va;
se.Idle = wa;
se.Reject = ja;
const ls = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: Ct("max"),
  withinPortal: !0
}, It = $e((e) => {
  const t = he("DropzoneFullScreen", ls, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, active: p, onDrop: g, onReject: y, zIndex: x, withinPortal: b, portalProps: v, attributes: R, mod: D, ...I } = t, k = Xe({
    name: "DropzoneFullScreen",
    classes: Fe,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: R,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: z, resolvedStyles: H } = na({
    classNames: n,
    styles: i,
    props: t
  }), [A, P] = d.useState(0), [S, { open: me, close: X }] = fa(!1), J = (T) => {
    T.dataTransfer?.types.includes("Files") && (P((ge) => ge + 1), me());
  }, q = () => {
    P((T) => T - 1);
  };
  return d.useEffect(() => {
    A === 0 && X();
  }, [A]), d.useEffect(() => {
    if (p)
      return document.addEventListener("dragenter", J, !1), document.addEventListener("dragleave", q, !1), () => {
        document.removeEventListener("dragenter", J, !1), document.removeEventListener("dragleave", q, !1);
      };
  }, [p]), /* @__PURE__ */ s.jsx(cn, {
    ...v,
    withinPortal: b,
    children: /* @__PURE__ */ s.jsx(et, {
      ...k("fullScreen", { style: {
        opacity: S ? 1 : 0,
        pointerEvents: S ? "all" : "none",
        zIndex: x
      } }),
      children: /* @__PURE__ */ s.jsx(se, {
        activateOnClick: !1,
        ...I,
        classNames: z,
        styles: H,
        unstyled: r,
        className: Fe.dropzone,
        onDrop: (T) => {
          g?.(T), X(), P(0);
        },
        onReject: (T) => {
          y?.(T), X(), P(0);
        }
      })
    })
  });
});
It.classes = Fe;
It.displayName = "@mantine/dropzone/DropzoneFullScreen";
se.FullScreen = It;
const ds = se;
function nt() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function us(e) {
  return e.layers ?? [];
}
function ps(e) {
  return e.version ?? 0;
}
class ae extends Error {
  code;
  details;
  /** The HTTP status of the answer, when the caller recorded it. */
  status;
  constructor(t, n, a, o = null) {
    super(n), this.name = "ApiError", this.code = t, this.details = a, this.status = o;
  }
}
async function m(e, t) {
  const n = await fetch(e, t);
  if (n.status === 401)
    throw nt(), new ae("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let a = `http${n.status}`, o = n.statusText, i = null;
    try {
      const r = await n.json();
      r?.error && (a = r.error.code ?? a, o = r.error.message ?? o, i = r.error.details ?? null);
    } catch {
    }
    throw new ae(a, o, i);
  }
  if (n.status !== 204)
    return await n.json();
}
async function io(e = "", t = 200, n = {}) {
  const a = new URLSearchParams({ limit: String(t) });
  e && a.set("query", e), n.sort && a.set("sort", n.sort), n.templatesOnly && a.set("templatesOnly", "true");
  const o = await m(
    `/api/projects?${a.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: o.projects, unreadable: o.unreadable ?? [] };
}
async function co(e) {
  return m(`/api/projects/${encodeURIComponent(e)}`);
}
function fs(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function lo(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${fs(e.id)}?view=gallery`;
}
async function uo(e, t, n, a, o) {
  return m("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: a, name: o })
  });
}
async function po(e, t) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function fo(e, t) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function ho(e) {
  return m(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function mo(e) {
  return m(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function go(e, t) {
  return (await m(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function at(e, t, n) {
  const a = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (a.status === 404 || a.status === 405) return n;
  if (a.status === 401)
    throw nt(), new ae("unauthorized", "this server needs an access token", null);
  if (!a.ok) {
    let o = `http${a.status}`, i = a.statusText, r = null;
    try {
      const l = await a.json();
      o = l?.error?.code ?? o, i = l?.error?.message ?? i, r = l?.error?.details ?? null;
    } catch {
    }
    throw new ae(o, i, r);
  }
  return await a.json();
}
async function yo() {
  return at("/api/open-tabs", void 0, { projects: [], active: null });
}
async function bo(e) {
  await at("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function xo(e) {
  return (await at(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function vo(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return m(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function jo(e, t, n, a = !1) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        operation: t,
        expectedVersion: n,
        dryRun: a,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
async function wo(e, t, n, a) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        expectedVersion: a,
        label: t,
        commands: n,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
const Eo = ["bar", "column", "line", "area", "pie", "donut", "scatter"], hs = ["chart", "table", "qr"], ms = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function So(e, t, n) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/generated-layers`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...t,
        centered: !0,
        expectedVersion: n,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
async function No(e, t, n, a) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/generated-layers/${encodeURIComponent(t)}`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...n,
        expectedVersion: a,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
function Do(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of hs) {
    const a = t[ms[n]];
    if (a && typeof a == "object" && !Array.isArray(a)) {
      const o = a.spec;
      if (o && typeof o == "object" && !Array.isArray(o))
        return { kind: n, spec: o };
    }
  }
  return null;
}
async function ko(e) {
  return m(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Po(e) {
  return m(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Co(e, t, n, a = {}) {
  const o = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print"])
    a[i] !== void 0 && (o[i] = a[i]);
  return m(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(o)
  });
}
async function Ro() {
  const e = await at("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Io(e) {
  return m(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Ao() {
  await m("/api/shutdown", { method: "POST" });
}
async function Fo() {
  return m("/api/version");
}
async function To() {
  return m("/api/agent-access");
}
async function Oo() {
  return m("/api/agent-sessions");
}
async function Mo() {
  return m("/api/update-status");
}
async function zo(e) {
  return m("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function $o(e, t) {
  const n = await fetch(
    `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`,
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw nt(), new ae("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let a = `http${n.status}`, o = n.statusText;
    try {
      const i = await n.json();
      a = i?.error?.code ?? a, o = i?.error?.message ?? o;
    } catch {
    }
    throw new ae(a, o, null);
  }
  return await n.json();
}
const Lo = ["fill", "contain", "cover"], Uo = 8;
function Bo(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function _o(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const Ho = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "darken",
  "lighten",
  "hard-light",
  "soft-light",
  "difference",
  "exclusion",
  "hue",
  "saturation",
  "color",
  "luminosity"
], Go = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function Ko(e) {
  const t = (n) => {
    const a = e[n];
    return typeof a == "number" ? [{ name: n, value: a, kind: "number" }] : [];
  };
  switch (e.type) {
    case "hueRotate":
      return t("degrees");
    case "brightness":
    case "invert":
    case "contrast":
    case "saturation":
    case "grain":
      return t("amount");
    case "blur":
      return t("radius");
    case "dropShadow": {
      const n = e.color;
      return [
        ...t("dx"),
        ...t("dy"),
        ...t("blur"),
        // A colour input cannot hold the alpha this effect's default carries
        // (`#00000080`), and silently dropping it would change the picture
        // on the first edit, so the colour is typed as text.
        ...typeof n == "string" ? [{ name: "color", value: n, kind: "color" }] : []
      ];
    }
    default:
      return [];
  }
}
function Wo(e) {
  switch (e) {
    case "invert":
      return { type: "invert", amount: 0 };
    case "hueRotate":
      return { type: "hueRotate", degrees: 0 };
    case "blur":
      return { type: "blur", radius: 0 };
    case "grain":
      return { type: "grain", amount: 0, seed: 1, scale: 1 };
    case "dropShadow":
      return { type: "dropShadow", dx: 4, dy: 4, blur: 6, color: "#00000080" };
    default:
      return { type: e, amount: 1 };
  }
}
async function Jo(e) {
  return (await m(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function qo(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function Vo(e, t) {
  return (await m(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function Yo(e) {
  return m(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function Zo(e, t, n = 1, a) {
  return m(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: a })
    }
  );
}
function Qo(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function Xo() {
  return (await m("/api/fonts")).families;
}
function er(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function tr() {
  return (await m(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function nr() {
  const e = await m("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function ar(e) {
  return m(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function sr(e) {
  return m(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function or() {
  return m("/api/fonts/catalogue");
}
async function rr(e) {
  return m("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function ir(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function cr(e, t) {
  return URL.createObjectURL(await kn(e, t));
}
function lr(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function kn(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw nt(), new ae("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let a = `http${n.status}`, o = n.statusText, i = null;
    try {
      const r = await n.json();
      r?.error && (a = r.error.code ?? a, o = r.error.message ?? o, i = r.error.details ?? null);
    } catch {
    }
    throw new ae(a, o, i, n.status);
  }
  return await n.blob();
}
function gt(e, t, n = 1, a) {
  const o = new URLSearchParams({ scale: String(n), v: String(t) });
  return a?.only?.length && o.set("only", a.only.join(",")), a?.exclude?.length && o.set("exclude", a.exclude.join(",")), a?.region && (o.set("x", String(a.region.x)), o.set("y", String(a.region.y)), o.set("w", String(a.region.w)), o.set("h", String(a.region.h))), a?.encode && o.set("encode", a.encode), `/api/projects/${encodeURIComponent(e)}/preview.png?${o.toString()}`;
}
async function dr(e, t, n) {
  const a = new URLSearchParams({ id: t, width: String(n) });
  return m(
    `/api/projects/${encodeURIComponent(e)}/text-layout?${a.toString()}`
  );
}
function gs(e, t = null, n = 0, a = []) {
  for (const o of e)
    a.push({ layer: o, parent: t, depth: n }), o.type === "group" && gs(o.children ?? [], o.id, n + 1, a);
  return a;
}
function ur(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function pr(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Yt = 56, fr = 60, ys = 2, bs = 350, Pn = 250, Zt = 240, ne = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map(), W = /* @__PURE__ */ new Map(), L = [], yt = /* @__PURE__ */ new Set(), st = /* @__PURE__ */ new Set();
let bt = 0, ft = null, At = 0, xt = 0, Cn = () => !0, Ft = () => !1;
function hr(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function mr(e) {
  Cn = e;
}
function gr(e) {
  Ft = e;
}
function yr(e, t, n) {
  const a = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${a}
${JSON.stringify(e)}`;
}
function br(e, t, n) {
  const { width: a, height: o } = t.canvas, i = { only: [e.id], encode: "fast" }, r = e.transform;
  if (n && r && !r.rotation && r.width >= 0 && r.height >= 0 && r.width + r.height > 0) {
    const p = Math.max(r.width, r.height), g = Math.max(r.width, p / 6, 1), y = Math.max(r.height, p / 6, 1), x = Math.max(0, n.x + r.x - (g - r.width) / 2), b = Math.max(0, n.y + r.y - (y - r.height) / 2), v = Math.min(a, x + g), R = Math.min(o, b + y);
    if (v - x >= 1 && R - b >= 1) {
      const D = (z) => Math.round(z * 100) / 100, I = { x: D(x), y: D(b), w: D(v - x), h: D(R - b) }, k = Math.min(4, Yt / Math.max(I.w, I.h));
      return gt(t.project, t.version, Number(k.toFixed(4)), { ...i, region: I });
    }
  }
  const l = Math.min(1, Yt / Math.max(a, o, 1));
  return gt(t.project, t.version, Number(l.toFixed(4)), i);
}
function Qt(e) {
  return ne.get(e)?.image ?? null;
}
function xr() {
  At = Date.now() + bs, xt += 1;
}
function vr(e = null) {
  for (const [t, n] of ne) n.project !== e && ne.delete(t);
  for (const [t, n] of le) n !== e && le.delete(t);
  for (const [t, n] of W) n.project !== e && W.delete(t);
  for (let t = L.length - 1; t >= 0; t -= 1)
    L[t].project !== e && L.splice(t, 1);
}
async function jr(e) {
  st.add(e);
  for (const [t, n] of ne) n.project === e && ne.delete(t);
  for (const [t, n] of le) n === e && le.delete(t);
  for (let t = L.length - 1; t >= 0; t -= 1)
    L[t].project === e && L.splice(t, 1);
  for (const [t, n] of W)
    if (n.project === e) {
      W.delete(t);
      for (const a of n.listeners) a(null);
    }
  await Promise.all([...yt].filter((t) => t.project === e).map((t) => t.done));
}
function wr(e) {
  st.delete(e);
}
function xs(e, t, n, a) {
  if (st.has(e) || le.has(t))
    return a(null), () => {
    };
  let o = W.get(t);
  o || (o = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, W.set(t, o), L.push(o)), o.url = n, o.listeners.add(a);
  const i = o;
  return Me(), () => {
    if (i.listeners.delete(a), i.listeners.size > 0 || W.get(t) !== i) return;
    W.delete(t);
    const r = L.indexOf(i);
    r >= 0 && L.splice(r, 1);
  };
}
function Me(e = 0) {
  ft === null && (ft = setTimeout(() => {
    ft = null, vs();
  }, Math.max(e, At - Date.now(), 0)));
}
function vs() {
  if (L.length !== 0) {
    if (Date.now() < At) {
      Me();
      return;
    }
    if (!Cn() || Ft()) {
      Me(Pn);
      return;
    }
    for (; bt < ys && L.length > 0; ) {
      const e = L.shift();
      js(e);
    }
  }
}
function Xt(e) {
  L.push(e), Me(Pn);
}
function Je(e, t) {
  W.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function js(e) {
  const t = st.has(e.project) ? null : e.url();
  if (t === null) {
    W.get(e.key) === e && Je(e, null);
    return;
  }
  bt += 1;
  const n = xt;
  let a = null, o = !1;
  const i = (async () => {
    try {
      a = await ws(await kn(t));
    } catch (l) {
      const p = l instanceof ae ? l.status : null;
      o = p !== null && p >= 400 && p < 500;
    }
  })(), r = { project: e.project, done: i };
  if (yt.add(r), await i, yt.delete(r), bt -= 1, Me(), W.get(e.key) === e)
    if (a !== null) {
      if (xt !== n || Ft()) {
        Xt(e);
        return;
      }
      ne.set(e.key, { project: e.project, image: a });
      for (const l of ne.keys()) {
        if (ne.size <= Zt) break;
        ne.delete(l);
      }
      Je(e, a);
    } else o ? (le.set(e.key, e.project), le.size > Zt && le.clear(), Je(e, null)) : e.retried ? Je(e, null) : (e.retried = !0, Xt(e));
}
function ws(e) {
  return new Promise((t, n) => {
    const a = new FileReader();
    a.onload = () => t(String(a.result)), a.onerror = () => n(a.error ?? new Error("the thumbnail was not read")), a.readAsDataURL(e);
  });
}
let qe = { project: null, document: null };
const vt = /* @__PURE__ */ new Set();
let Rn = null;
function Er(e, t) {
  if (!(qe.project === e && qe.document === t)) {
    qe = { project: e, document: t };
    for (const n of vt) n();
  }
}
function Sr(e) {
  Rn = e;
}
function Es(e) {
  return vt.add(e), () => vt.delete(e);
}
const Ss = 192;
function Ns(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Lt(Math.round(e.width))} × ${Lt(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Ds(e, t, n) {
  const a = t.canvas;
  for (const o of us(t)) {
    const i = o;
    if (i.type !== "image" && i.type !== "svg" || i.asset !== n.id || i.visible === !1) continue;
    const r = o.transform;
    if (r.rotation) continue;
    const l = Math.max(0, Math.floor(r.x)), p = Math.max(0, Math.floor(r.y)), g = Math.min(Math.floor(a.width), Math.ceil(r.x + r.width)) - l, y = Math.min(Math.floor(a.height), Math.ceil(r.y + r.height)) - p;
    if (g < 1 || y < 1) continue;
    const x = Math.min(1, Ss / Math.max(g, y)), b = gt(e, ps(t), Number(x.toFixed(4)), {
      only: [o.id],
      region: { x: l, y: p, w: g, h: y },
      encode: "fast"
    }), v = [e, "asset", n.hash, `${a.width}x${a.height}`, JSON.stringify(o)].join(`
`);
    return { url: b, key: v };
  }
  return null;
}
function ks({ project: e, url: t, cacheKey: n, visible: a }) {
  const [o, i] = d.useState(() => Qt(n) ?? ""), r = d.useRef({ project: e, url: t });
  return r.current = { project: e, url: t }, d.useEffect(() => {
    const l = Qt(n);
    if (i(l ?? ""), !(l || !a || !r.current.url))
      return xs(
        e,
        n,
        () => r.current.project === e ? r.current.url : null,
        (p) => i(p ?? "")
      );
  }, [n, e, a]), t && o ? /* @__PURE__ */ s.jsx("img", { className: "asset-thumb-image", src: o, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Ps() {
  const e = d.useSyncExternalStore(Es, () => qe);
  de();
  const t = d.useRef(null), [n, a] = d.useState(!1);
  d.useEffect(() => {
    const l = t.current;
    if (!l || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((g) => {
      a(g.some((y) => y.isIntersecting));
    });
    return p.observe(l), () => p.disconnect();
  }, []);
  const { project: o, document: i } = e, r = (i?.assets ?? []).filter((l) => l.mediaType.startsWith("image/"));
  return /* @__PURE__ */ s.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ s.jsx(B, { component: "h3", className: "add-group-title", children: u("assets.projectTitle") }),
    r.length === 0 || !o || !i ? /* @__PURE__ */ s.jsx("p", { className: "hint asset-empty", children: u("assets.empty") }) : /* @__PURE__ */ s.jsx("div", { className: "asset-grid", children: r.map((l) => {
      const p = Ds(o, i, l), g = p?.url ?? null, y = p?.key ?? [o, "asset", l.hash].join(`
`), x = Ns(l);
      return /* @__PURE__ */ s.jsxs(
        E,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": l.id,
          title: x,
          "aria-label": u("assets.insert", { name: x }),
          onClick: () => Rn?.(l),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ s.jsx("i", { className: `ph ${l.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ s.jsx(ks, { project: o, url: g, cacheKey: y, visible: n })
            ] }),
            /* @__PURE__ */ s.jsx("span", { className: "asset-thumb-name", children: x })
          ]
        },
        l.id
      );
    }) })
  ] });
}
let In = null;
function Nr(e) {
  In = e;
}
const C = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), en = {
  root: {
    width: "100%",
    height: "auto",
    minHeight: "3.25rem",
    paddingInline: 4,
    paddingBlock: 2,
    overflow: "visible"
  },
  inner: { width: "100%", height: "100%", minHeight: 0, overflow: "visible" },
  label: {
    display: "flex",
    width: "100%",
    maxWidth: "100%",
    height: "auto",
    minHeight: 0,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    overflow: "visible",
    overflowWrap: "anywhere",
    textAlign: "center",
    whiteSpace: "normal",
    lineHeight: 1
  }
}, tn = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, jt = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, Cs = {
  root: { width: "100%", minHeight: "7rem" },
  inner: {
    display: "grid",
    width: "100%",
    justifyItems: "center",
    alignContent: "center",
    gap: "0.5rem",
    whiteSpace: "normal",
    textAlign: "center"
  }
};
function Rs() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs(
      aa,
      {
        type: "button",
        className: "brand",
        id: "home-logo",
        "aria-label": "Home",
        title: "Home",
        "data-i18n-attr": "title:home.button;aria-label:home.button",
        children: [
          /* @__PURE__ */ s.jsxs("svg", { className: "brand-mark", viewBox: "0 0 64 64", fill: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ s.jsx("path", { d: "M32 6 57 19 32 32 7 19 32 6Z", fill: "#ef3325", opacity: ".28" }),
            /* @__PURE__ */ s.jsx("path", { d: "M32 19 57 32 32 45 7 32l25-13Z", fill: "#ef3325", opacity: ".58" }),
            /* @__PURE__ */ s.jsx("path", { d: "M32 32 57 45 32 58 7 45l25-13Z", fill: "#ef3325" }),
            /* @__PURE__ */ s.jsx("path", { d: "m32 17 10 5.2-10 5.2-10-5.2L32 17Z", fill: "white", opacity: ".94" })
          ] }),
          /* @__PURE__ */ s.jsx("span", { className: "brand-name", children: "Assemblash" })
        ]
      }
    ),
    /* @__PURE__ */ s.jsx($, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: C("ph-house") })
  ] });
}
function Is() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ s.jsx($, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: C("ph-plus") }),
      /* @__PURE__ */ s.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ s.jsxs(E, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: jt, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          C("ph-plus"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ s.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ s.jsxs(E, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: tn, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        C("ph-clock-counter-clockwise"),
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ s.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsx($, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: C("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ s.jsx($, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: C("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ s.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ s.jsx($, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: C("ph-gear-six") }),
      /* @__PURE__ */ s.jsxs(E, { id: "export", className: "button button-primary export-button", type: "button", styles: tn, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        C("ph-export"),
        /* @__PURE__ */ s.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        C("ph-caret-down")
      ] })
    ] })
  ] });
}
const As = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function Fs() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    As.map((e) => /* @__PURE__ */ s.jsxs(E, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: en, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      C(e.icon),
      /* @__PURE__ */ s.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ s.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ s.jsxs(E, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: en, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      C("ph-sidebar-simple"),
      /* @__PURE__ */ s.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function Ts({ kind: e }) {
  return /* @__PURE__ */ s.jsxs("svg", { className: "shape-glyph", viewBox: "0 0 48 36", fill: "none", "aria-hidden": "true", focusable: "false", children: [
    e === "rect" && /* @__PURE__ */ s.jsx("rect", { className: "shape-glyph-fill", x: "7", y: "5", width: "34", height: "26", rx: "1.5" }),
    e === "ellipse" && /* @__PURE__ */ s.jsx("ellipse", { className: "shape-glyph-fill", cx: "24", cy: "18", rx: "17", ry: "13" }),
    e === "line" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M9 28 39 8" }),
      /* @__PURE__ */ s.jsx("circle", { className: "shape-glyph-node", cx: "9", cy: "28", r: "2.5" }),
      /* @__PURE__ */ s.jsx("circle", { className: "shape-glyph-node", cx: "39", cy: "8", r: "2.5" })
    ] }),
    e === "path" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("path", { className: "shape-glyph-fill", d: "M8 28C10 8 22 6 25 17s11 9 15-8" }),
      /* @__PURE__ */ s.jsx("rect", { className: "shape-glyph-node", x: "5.5", y: "25.5", width: "5", height: "5", rx: "1" }),
      /* @__PURE__ */ s.jsx("rect", { className: "shape-glyph-node", x: "37.5", y: "6.5", width: "5", height: "5", rx: "1" })
    ] })
  ] });
}
const Os = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], Ms = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function zs() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ s.jsx(B, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ s.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ s.jsx($, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: C("ph-x") })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ s.jsx("div", { className: "add-group text-preset-list", children: Ms.map((e) => /* @__PURE__ */ s.jsxs(E, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ s.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsx(B, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ s.jsx("div", { className: "shape-row", children: Os.map((e) => /* @__PURE__ */ s.jsxs(E, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ s.jsx(Ts, { kind: e.kind }) }),
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ s.jsx(Ps, {})
    ] }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsxs(
          ds,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Cs,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && In?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = u("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              C("ph-cloud-arrow-up"),
              /* @__PURE__ */ s.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
              /* @__PURE__ */ s.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
        /* @__PURE__ */ s.jsxs(E, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: jt, children: [
          C("ph-chart-bar"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ s.jsx("span", { className: "add-group-mark", children: C("ph-layout") }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ s.jsxs(E, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: jt, children: [
        C("ph-arrow-square-out"),
        /* @__PURE__ */ s.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ s.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function $s() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), a = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(a instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  Q("chrome-brand", e, /* @__PURE__ */ s.jsx(Rs, {})), Q("chrome-header", t, /* @__PURE__ */ s.jsx(Is, {})), Q("chrome-tools", n, /* @__PURE__ */ s.jsx(Fs, {})), Q("chrome-add", a, /* @__PURE__ */ s.jsx(zs, {}));
}
let ze = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: u("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, wt = "ph-check-circle", Et = "save.allChangesSaved";
const St = /* @__PURE__ */ new Set();
function oe(e) {
  ze = { ...ze, ...e };
  for (const t of St) t();
}
function Ls(e) {
  return St.add(e), () => {
    St.delete(e);
  };
}
function Tt() {
  return d.useSyncExternalStore(Ls, () => ze);
}
function Us() {
  de();
  const [e, t] = d.useState({ icon: wt, key: Et });
  return d.useEffect(() => (Nt = t, t({ icon: wt, key: Et }), () => {
    Nt = null;
  }), []), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: `ph ${e.icon}`, title: u(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "save-text", children: u(e.key) })
  ] });
}
let Nt = null;
function Bs({ onConsent: e, onDismiss: t }) {
  de();
  const n = Tt(), a = n.banner;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ s.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": u("updates.consentLabel"),
          children: [
            /* @__PURE__ */ s.jsx(B, { className: "notice-text", children: u("updates.consentQuestion") }),
            /* @__PURE__ */ s.jsxs(sa, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ s.jsx(
                E,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: u("updates.checkButton")
                }
              ),
              /* @__PURE__ */ s.jsx(
                E,
                {
                  id: "consent-off",
                  className: "button button-quiet",
                  type: "button",
                  variant: "subtle",
                  onClick: () => e("off"),
                  children: u("updates.dontCheckButton")
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ s.jsxs(
        "section",
        {
          id: "update-banner",
          className: "notice-bar update float-surface",
          hidden: !a,
          "aria-label": u("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ s.jsx(B, { id: "update-banner-text", className: "notice-text", "data-version": a?.version ?? "", children: a?.text ?? "" }),
            a?.notesUrl ? /* @__PURE__ */ s.jsx(Ye, { id: "update-banner-link", href: a.notesUrl, target: "_blank", rel: "noopener noreferrer", children: u("updates.releaseNotes") }) : /* @__PURE__ */ s.jsx(Ye, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: u("updates.releaseNotes") }),
            /* @__PURE__ */ s.jsx(
              $,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: u("updates.dismiss"),
                "aria-label": u("updates.dismissShort"),
                onClick: () => a && t(a.version),
                children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx(
      B,
      {
        id: "status",
        className: "status-line",
        component: "div",
        "data-kind": n.kind,
        "aria-live": "polite",
        title: n.message,
        children: n.message
      }
    )
  ] });
}
function _s() {
  de();
  const e = Tt().agents, t = e ? ca("agents.connected", e) : "";
  return /* @__PURE__ */ s.jsx("span", { id: "agents-connected", className: "agents-connected", hidden: !e, title: t, children: e ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "agents-count", "aria-hidden": "true", children: e }),
    /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: t })
  ] }) : null });
}
function Hs() {
  de();
  const e = Tt().dimensions;
  return /* @__PURE__ */ s.jsx("span", { id: "document-dimensions", children: e ?? u("projects.noneOpen") });
}
function Dr(e, t, n) {
  Q(
    "status-chrome",
    e,
    /* @__PURE__ */ s.jsx(Bs, { onConsent: t, onDismiss: n })
  );
}
function kr(e) {
  Q("agent-indicator", e, /* @__PURE__ */ s.jsx(_s, {}));
}
function Pr(e, t = "info") {
  oe({ message: e, kind: t });
}
function Cr(e) {
  oe({ kind: e });
}
function Rr() {
  return ze.kind;
}
function Ir(e) {
  oe({ dimensions: e });
}
function Ar(e) {
  oe({ defaultPack: e });
}
function Fr(e) {
  oe({ fontCount: e });
}
function Tr(e) {
  oe({ update: e });
}
function Or(e) {
  ze.agents !== e && oe({ agents: e });
}
function Mr(e) {
  oe({ consentVisible: e });
}
function zr(e) {
  oe({ banner: e });
}
function $r(e, t) {
  wt = e, Et = t, Nt?.({ icon: e, key: t });
}
function Gs(e) {
  Q("save-indicator", e, /* @__PURE__ */ s.jsx(Us, {}));
}
const An = [
  {
    id: "panels.toggle",
    label: "shortcuts.panelsToggle",
    bindings: [
      { keys: "Mod+.", scope: "global" },
      { keys: "Tab", scope: "canvas" }
    ]
  },
  {
    id: "drawer.close",
    label: "shortcuts.drawerClose",
    bindings: [{ keys: "Escape", scope: "editor" }]
  }
], Ks = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Ws(e, t) {
  const n = e.split("+"), a = n[n.length - 1] ?? "", o = new Set(n.slice(0, -1).filter((r) => Ks.has(r))), i = a.length === 1 && !/[\p{L}\p{N}\s]/u.test(a);
  return t.key.toLowerCase() === a.toLowerCase() && (t.ctrlKey || t.metaKey) === o.has("Mod") && t.altKey === o.has("Alt") && (t.shiftKey === o.has("Shift") || i && !o.has("Shift"));
}
function Lr(e, t) {
  const n = An.find((a) => a.id === e);
  return n ? n.bindings.filter((a) => Ws(a.keys, t)).map((a) => a.scope) : [];
}
function Js() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function qs(e) {
  return (An.find((a) => a.id === e)?.bindings[0]?.keys ?? "").replace("Mod", Js() ? "⌘" : "Ctrl");
}
const ke = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Vs() {
  return de(), /* @__PURE__ */ s.jsx(s.Fragment, { children: /* @__PURE__ */ s.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": u("canvas.label"), children: [
    /* @__PURE__ */ s.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ s.jsx("div", { id: "overlay" })
  ] }) });
}
let Fn = !1;
const Dt = /* @__PURE__ */ new Set();
function Ur(e) {
  Fn = e;
  for (const t of Dt) t();
}
function Ys(e) {
  return Dt.add(e), () => {
    Dt.delete(e);
  };
}
function Zs() {
  de();
  const e = d.useSyncExternalStore(Ys, () => Fn), t = `${u(e ? "panels.showAll" : "panels.hideAll")} (${qs("panels.toggle")})`;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": u("canvas.zoomLabel"), children: [
      /* @__PURE__ */ s.jsxs(
        E,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: u("editor.canvasSizeBackground"),
          "aria-label": u("editor.canvasSizeBackground"),
          children: [
            ke("ph-frame-corners"),
            /* @__PURE__ */ s.jsx(Hs, {})
          ]
        }
      ),
      /* @__PURE__ */ s.jsx($, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: u("canvas.zoomOut"), "aria-label": u("canvas.zoomOut"), children: ke("ph-minus") }),
      /* @__PURE__ */ s.jsx(E, { id: "zoom-value", type: "button", title: u("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: u("canvas.zoomFit") }),
      /* @__PURE__ */ s.jsx($, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: u("canvas.zoomIn"), "aria-label": u("canvas.zoomIn"), children: ke("ph-plus") }),
      /* @__PURE__ */ s.jsx(E, { id: "zoom-100", type: "button", title: u("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ s.jsx($, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: u("canvas.zoomFitButton"), "aria-label": u("canvas.zoomFitButton"), children: ke("ph-corners-out") }),
      /* @__PURE__ */ s.jsx(
        $,
        {
          id: "panels-toggle",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          "aria-pressed": e,
          title: t,
          "aria-label": t,
          children: ke(e ? "ph-eye-slash" : "ph-eye")
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      ke("ph-hand-grabbing"),
      /* @__PURE__ */ s.jsx("span", { children: u("canvas.panHint") })
    ] })
  ] });
}
function Qs(e) {
  Q("canvas-surface", e, /* @__PURE__ */ s.jsx(Vs, {}));
}
function Xs(e) {
  Q("canvas-controls", e, /* @__PURE__ */ s.jsx(Zs, {}));
}
const eo = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], to = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let Qe = !1, kt = null;
function Br(e) {
  Qe = e, kt?.(e);
}
function _r() {
  return Qe;
}
function no() {
  de();
  const [e, t] = d.useState(Qe);
  return d.useEffect(() => (kt = t, t(Qe), () => {
    kt = null;
  }), []), /* @__PURE__ */ s.jsxs(oa, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ s.jsx(B, { component: "strong", children: u("position.title") }),
      /* @__PURE__ */ s.jsx($, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: u("position.close"), "aria-label": u("position.close"), children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(B, { component: "h3", children: u("position.alignCanvas") }),
      /* @__PURE__ */ s.jsx("div", { className: "anchor-grid", children: eo.map(([n, a, o]) => /* @__PURE__ */ s.jsx(
        $,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: u(o),
          "aria-label": u(o),
          children: /* @__PURE__ */ s.jsx("i", { className: `ph ${a}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(B, { component: "h3", children: u("position.alignSelection") }),
      /* @__PURE__ */ s.jsx("div", { className: "popover-actions", children: to.map(([n, a]) => /* @__PURE__ */ s.jsx(E, { type: "button", variant: "default", "data-layout": n, children: u(a) }, n)) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(B, { component: "h3", children: u("position.distribute") }),
      /* @__PURE__ */ s.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ s.jsxs(E, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          u("position.horizontal")
        ] }),
        /* @__PURE__ */ s.jsxs(E, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          u("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(B, { component: "h3", children: u("position.size") }),
      /* @__PURE__ */ s.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function ao(e) {
  Q("position-popover", e, /* @__PURE__ */ s.jsx(no, {}));
}
const Tn = document.getElementById("mantine-root");
if (!(Tn instanceof HTMLElement)) throw new Error("Missing Mantine root");
const On = document.getElementById("canvas-surface-root");
if (!(On instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Mn = document.getElementById("canvas-controls-root");
if (!(Mn instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const zn = document.getElementById("position-popover-root");
if (!(zn instanceof HTMLElement)) throw new Error("Missing position popover mount");
ra(Tn);
ia(() => {
  $s(), Qs(On), Xs(Mn), ao(zn);
});
const $n = document.getElementById("save-state");
if (!($n instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Gs($n);
import("./chunk-app.js");
export {
  uo as $,
  ae as A,
  gs as B,
  Eo as C,
  us as D,
  ur as E,
  pr as F,
  hr as G,
  yr as H,
  Qt as I,
  xs as J,
  Bo as K,
  br as L,
  lo as M,
  io as N,
  cn as O,
  Tt as P,
  yo as Q,
  Fo as R,
  Cr as S,
  Rr as T,
  Dr as U,
  kr as V,
  _r as W,
  Lr as X,
  $r as Y,
  Fr as Z,
  zo as _,
  Ae as a,
  Pr as a0,
  Ur as a1,
  qs as a2,
  Tr as a3,
  Mr as a4,
  zr as a5,
  Mo as a6,
  Do as a7,
  _o as a8,
  Oo as a9,
  Lo as aA,
  No as aB,
  Uo as aC,
  Ho as aD,
  jo as aE,
  wo as aF,
  Br as aG,
  Io as aH,
  ko as aI,
  Po as aJ,
  Nr as aK,
  Sr as aL,
  So as aM,
  fo as aN,
  Ao as aO,
  Xo as aP,
  po as aQ,
  Ns as aR,
  ho as aS,
  Or as aa,
  mo as ab,
  wr as ac,
  Er as ad,
  Ir as ae,
  Ko as af,
  Go as ag,
  Wo as ah,
  qo as ai,
  fs as aj,
  go as ak,
  co as al,
  bo as am,
  Ro as an,
  dr as ao,
  gt as ap,
  lr as aq,
  jr as ar,
  xo as as,
  Jo as at,
  vo as au,
  mr as av,
  gr as aw,
  xr as ax,
  vr as ay,
  fr as az,
  Ve as b,
  da as c,
  To as d,
  Qo as e,
  Co as f,
  Ct as g,
  kn as h,
  la as i,
  er as j,
  nr as k,
  or as l,
  pa as m,
  tr as n,
  rr as o,
  Ar as p,
  ar as q,
  sr as r,
  ir as s,
  Yo as t,
  ro as u,
  ps as v,
  $o as w,
  Zo as x,
  Vo as y,
  cr as z
};
