import { r as d, p as on, u as he, a as Xe, j as s, B as et, c as Ct, l as rn, n as na, o as aa, f as ze, q as sa, t as oa, v as ra, T as K, d as ia, w as ca, x as la, L as da, b as ua, i as se, k as N, m as Q, U as cn, A as $, G as pa, P as fa, s as ha, y as ma } from "./chunk-mantine-root.js";
import { t as f, formatNumber as Bt, formatCount as ga } from "./i18n.js";
function ya(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== d.Fragment : !1;
}
function ba(e) {
  const t = d.createContext(null);
  return [t, () => {
    const a = d.use(t);
    if (a === null) throw new Error(e);
    return a;
  }];
}
const xa = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function Pt(e) {
  return xa[e];
}
function _t(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Je(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function va(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((a) => {
      const o = Je(a, n);
      o && t.set(a, o);
    }), t.size > 0) return () => {
      e.forEach((a) => {
        const o = t.get(a);
        o && typeof o == "function" ? o() : Je(a, null);
      }), t.clear();
    };
  };
}
function bo(...e) {
  return d.useCallback(va(...e), e);
}
function ja(e = !1, t = {}) {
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
var ln = { root: "m_9814e45f" };
const wa = { zIndex: Pt("modal") }, dn = Ct((e, { gradient: t, color: n, backgroundOpacity: a, blur: o, radius: i, zIndex: r }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || a !== void 0) && aa(n || "#000", a ?? 0.6) || void 0,
  "--overlay-filter": o ? `blur(${na(o)})` : void 0,
  "--overlay-radius": i === void 0 ? void 0 : rn(i),
  "--overlay-z-index": r?.toString()
} })), Fe = on((e) => {
  const t = he("Overlay", wa, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, fixed: u, center: h, children: p, radius: x, zIndex: b, gradient: v, blur: w, color: E, backgroundOpacity: R, mod: C, attributes: z, ..._ } = t, F = Xe({
    name: "Overlay",
    props: t,
    classes: ln,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: z,
    vars: l,
    varsResolver: dn
  });
  return /* @__PURE__ */ s.jsx(et, {
    ...F("root"),
    mod: [{
      center: h,
      fixed: u
    }, C],
    ..._,
    children: p
  });
});
Fe.classes = ln;
Fe.varsResolver = dn;
Fe.displayName = "@mantine/core/Overlay";
function ut(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let Ne = null;
function Ea({ target: e, reuseTargetNode: t, ...n }) {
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
const Sa = { reuseTargetNode: !0 }, un = ze((e) => {
  const { children: t, target: n, reuseTargetNode: a, ref: o, ...i } = he("Portal", Sa, e), [r, l] = d.useState(!1), u = d.useRef(null);
  return sa(() => (l(!0), u.current = Ea({
    target: n,
    reuseTargetNode: a,
    ...i
  }), Je(o, u.current), !n && !a && u.current && document.body.appendChild(u.current), () => {
    !n && !a && u.current && document.body.removeChild(u.current);
  }), [n]), !r || !u.current ? null : oa.createPortal(/* @__PURE__ */ s.jsx(s.Fragment, { children: t }), u.current);
});
un.displayName = "@mantine/core/Portal";
const pn = ze(({ withinPortal: e = !0, children: t, ...n }) => ra() === "test" || !e ? /* @__PURE__ */ s.jsx(s.Fragment, { children: t }) : /* @__PURE__ */ s.jsx(un, {
  ...n,
  children: t
}));
pn.displayName = "@mantine/core/OptionalPortal";
var fn = { root: "m_849cf0da" };
const Na = { underline: "hover" }, Ye = on((e) => {
  const { underline: t, className: n, unstyled: a, mod: o, ...i } = he("Anchor", Na, e);
  return /* @__PURE__ */ s.jsx(K, {
    component: "a",
    className: ia({ [fn.root]: !a }, n),
    ...i,
    mod: [{ underline: t }, o],
    __staticSelector: "Anchor",
    unstyled: a
  });
});
Ye.classes = fn;
Ye.displayName = "@mantine/core/Anchor";
var hn = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Ht = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: Pt("overlay")
}, mn = Ct((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), tt = ze((e) => {
  const t = he("LoadingOverlay", Ht, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, transitionProps: u, loaderProps: h, overlayProps: p, visible: x, zIndex: b, attributes: v, onEnter: w, onEntered: E, onExit: R, onExited: C, ...z } = t, _ = ca(), F = Xe({
    name: "LoadingOverlay",
    classes: hn,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: v,
    vars: l,
    varsResolver: mn
  }), P = {
    ...Ht.overlayProps,
    ...p
  };
  return /* @__PURE__ */ s.jsx(la, {
    transition: "fade",
    ...u,
    mounted: !!x,
    onEnter: w,
    onEntered: E,
    onExit: R,
    onExited: C,
    children: (k) => /* @__PURE__ */ s.jsxs(et, {
      ...F("root", { style: k }),
      ...z,
      children: [
        /* @__PURE__ */ s.jsx(da, {
          unstyled: r,
          ...h,
          ...F("loader", {
            className: h?.className,
            style: h?.style
          })
        }),
        /* @__PURE__ */ s.jsx(Fe, {
          ...P,
          ...F("overlay", {
            className: P?.className,
            style: P?.style
          }),
          darkHidden: !0,
          unstyled: r,
          color: p?.color || _.white
        }),
        /* @__PURE__ */ s.jsx(Fe, {
          ...P,
          ...F("overlay", {
            className: P?.className,
            style: P?.style
          }),
          lightHidden: !0,
          unstyled: r,
          color: p?.color || _.colors.dark[5]
        })
      ]
    })
  });
});
tt.classes = hn;
tt.varsResolver = mn;
tt.displayName = "@mantine/core/LoadingOverlay";
const [ka, Da] = ba("Dropzone component was not found in tree");
function Rt(e) {
  const t = (n) => {
    const { children: a, ...o } = he(`Dropzone${_t(e)}`, {}, n), i = Da(), r = ya(a) ? a : /* @__PURE__ */ s.jsx("span", { children: a });
    return i[e] ? d.cloneElement(r, o) : null;
  };
  return t.displayName = `@mantine/dropzone/${_t(e)}`, t;
}
const Aa = Rt("accept"), Ca = Rt("reject"), Pa = Rt("idle");
var Ie = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const gn = /* @__PURE__ */ new Map([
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
var Ra = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function fe(e, t, n) {
  const a = e, { webkitRelativePath: o } = e, i = typeof t == "string" ? t : typeof o == "string" && o.length > 0 ? o : `./${e.name}`;
  return typeof a.path != "string" && Gt(a, "path", i), n !== void 0 && Object.defineProperty(a, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Gt(a, "relativePath", i), a;
}
function Fa(e, t = gn) {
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
function Gt(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Ia = [".DS_Store", "Thumbs.db"];
async function Ta(e, { mimeTypes: t = gn } = {}) {
  return (await Oa(e)).map((n) => n instanceof File ? Fa(n, t) : n);
}
async function Oa(e) {
  return Te(e) && yn(e.dataTransfer) ? Ua(e.dataTransfer, e.type) : Ma(e) ? Ba(e.clipboardData) : $a(e) ? za(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? La(e) : [];
}
function yn(e) {
  return Te(e);
}
function Ma(e) {
  return Te(e) && yn(e.clipboardData);
}
function $a(e) {
  return Te(e) && Te(e.target);
}
function Te(e) {
  return typeof e == "object" && e !== null;
}
function za(e) {
  return Ze(e.target.files).map((t) => fe(t));
}
async function La(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => fe(t));
}
async function Ua(e, t) {
  const n = Ze(e.items).filter((a) => a.kind === "file");
  return t !== "drop" ? n : bn(xn(await Promise.all(n.map(_a))));
}
function Ba(e) {
  const t = Ze(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return bn((t.length > 0 ? t : Ze(e.files)).map((n) => fe(n)));
}
function bn(e) {
  return e.filter((t) => Ia.indexOf(t.name) === -1);
}
function Ze(e) {
  return e === null ? [] : Array.from(e);
}
async function _a(e) {
  if (typeof e.webkitGetAsEntry != "function") return Kt(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await vn(e);
    return n?.kind === "directory" ? jn(n, `/${n.name}`) : wn(t);
  }
  return Kt(e, t);
}
function xn(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...xn(n)) : t.push(n);
  return t;
}
async function Kt(e, t) {
  const n = e.getAsFile(), a = await vn(e);
  if (a != null) {
    const o = n ?? await a.getFile();
    return o.handle = a, fe(o);
  }
  if (!n) throw new Ra(e);
  return fe(n, t?.fullPath ?? void 0);
}
async function vn(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function jn(e, t) {
  const n = [];
  for await (const a of e.values()) {
    const o = `${t}/${a.name}`;
    if (a.kind === "directory") n.push(...await jn(a, o));
    else {
      const i = await a.getFile();
      n.push(fe(i, o, a));
    }
  }
  return n;
}
async function Ha(e) {
  return e.isDirectory ? wn(e) : Ga(e);
}
function wn(e) {
  const t = e.createReader();
  return new Promise((n, a) => {
    const o = [];
    function i() {
      t.readEntries(async (r) => {
        if (r.length) {
          const l = Promise.all(r.map(Ha));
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
async function Ga(e) {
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
const Ka = typeof pt == "function" ? pt : pt.default, Va = "file-invalid-type", Wa = "file-too-large", qa = "file-too-small", Ja = "too-many-files";
function Ya(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Va,
    message: `File type must be ${n}`
  };
}
const Vt = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function En(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < Vt.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${Vt[n]}`;
}
function Wt(e) {
  return {
    code: Wa,
    message: `File is larger than ${En(e)}`
  };
}
function qt(e) {
  return {
    code: qa,
    message: `File is smaller than ${En(e)}`
  };
}
const Sn = {
  code: Ja,
  message: "Too many files"
};
function Za(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function Nn(e, t) {
  const n = e.type === "application/x-moz-file" || Ka(e, t ?? "") || Za(e);
  return [n, n ? null : Ya(t)];
}
function kn(e, t, n) {
  if (B(e.size))
    if (B(t) && B(n)) {
      if (e.size > n) return [!1, Wt(n)];
      if (e.size < t) return [!1, qt(t)];
    } else {
      if (B(t) && e.size < t) return [!1, qt(t)];
      if (B(n) && e.size > n) return [!1, Wt(n)];
    }
  return [!0, null];
}
function B(e) {
  return e != null;
}
function Qa(e) {
  return e != null && typeof e.then == "function";
}
function Xa({ files: e, accept: t, minSize: n, maxSize: a, multiple: o, maxFiles: i = 0, validator: r, getErrorMessage: l }) {
  const u = [], h = [], p = (b, v) => l && typeof File < "u" && v instanceof File ? {
    ...b,
    message: l(b, v)
  } : b;
  e.forEach((b) => {
    const [v, w] = Nn(b, t), [E, R] = kn(b, n, a);
    v && E ? u.push(b) : h.push({
      file: b,
      errors: [w, R].filter((C) => C != null).map((C) => p(C, b))
    });
  });
  const x = o ? i >= 1 ? i : Number.POSITIVE_INFINITY : 1;
  return u.length > x && u.slice(x).forEach((b) => {
    h.push({
      file: b,
      errors: [p(Sn, b)]
    });
  }), h.length > 0 ? {
    verdict: "reject",
    rejections: h
  } : {
    verdict: r ? "unknown" : "accept",
    rejections: h
  };
}
function Re(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function ke(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], es) : !!e.target && !!e.target.files;
}
function es(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Jt(e) {
  e.preventDefault();
}
function ts(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function ns(e) {
  return e.indexOf("Edge/") !== -1;
}
function as(e = window.navigator.userAgent) {
  return ts(e) || ns(e);
}
function G(...e) {
  return (t, ...n) => e.some((a) => (!Re(t) && a && a(t, ...n), Re(t)));
}
function ss() {
  return "showOpenFilePicker" in window;
}
function Oe(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function Dn(e) {
  if (B(e))
    return Array.isArray(e) ? e.filter((t) => B(t) && B(t.accept)) : [{ accept: e }];
}
function os(e) {
  const t = [], n = Object.keys(e);
  for (const a of Object.values(e)) for (const o of Oe(a)) t.includes(o) || t.push(o);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function rs(e) {
  const t = Dn(e);
  if (!B(t)) return;
  const n = {};
  for (const a of t) for (const [o, i] of Object.entries(a.accept)) {
    const r = n[o] ?? (n[o] = []);
    for (const l of Oe(i)) r.includes(l) || r.push(l);
  }
  return n;
}
function is(e) {
  const t = Dn(e);
  if (!B(t)) return;
  const n = t.map((a) => {
    const o = Object.entries(a.accept).filter(([i, r]) => {
      let l = !0;
      return An(i) || (console.warn(`Skipped "${i}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), l = !1), (!(Array.isArray(r) || typeof r == "string") || !Oe(r).every(ht)) && (console.warn(`Skipped "${i}" because an invalid file extension was provided.`), l = !1), l;
    }).reduce((i, [r, l]) => (i[r] = Oe(l), i), {});
    return {
      description: B(a.description) && a.description !== "" ? a.description : os(o),
      accept: o
    };
  }).filter((a) => Object.keys(a.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Yt(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (B(e)) return Object.entries(e).reduce((n, [a, o]) => {
    const i = Oe(o);
    return t && us(a) && i.some(ht) ? n.push(...i) : n.push(a, ...i), n;
  }, []).filter((n) => An(n) || ht(n)).join(",");
}
function cs(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function ls(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function ds(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function An(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function us(e) {
  return e.endsWith("/*");
}
function ht(e) {
  return /^.*\.[\w]+$/.test(e);
}
const ps = d.forwardRef(({ children: e, ...t }, n) => {
  const { open: a, ...o } = Cn(t);
  return d.useImperativeHandle(n, () => ({ open: a }), [a]), /* @__PURE__ */ s.jsx(s.Fragment, { children: e?.({
    ...o,
    open: a
  }) });
});
ps.displayName = "Dropzone";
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
function Cn(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: a = Ta, maxSize: o = Number.POSITIVE_INFINITY, minSize: i = 0, multiple: r = !0, maxFiles: l = 0, onDragEnter: u, onDragLeave: h, onDragOver: p, onDrop: x, onDropAccepted: b, onDropRejected: v, onFileDialogCancel: w, onFileDialogOpen: E, useFsAccessApi: R = !1, autoFocus: C = !1, preventDropOnDocument: z = !0, noClick: _ = !1, noKeyboard: F = !1, noDrag: P = !1, noDragEventsBubbling: k = !1, noPaste: me = !1, onError: X, validator: W, getErrorMessage: q } = e, T = d.useMemo(() => rs(t), [t]), ge = d.useMemo(() => Yt(T), [T]), Ae = d.useMemo(() => Yt(T, { omitWildcardMimeTypesWithExtensions: !0 }), [T]), Le = d.useMemo(() => is(t), [t]), Ce = d.useMemo(() => typeof E == "function" ? E : Zt, [E]), ye = d.useMemo(() => typeof w == "function" ? w : Zt, [w]), D = d.useRef(null), O = d.useRef(null), [ot, j] = d.useReducer(fs, mt), { isFocused: rt, isFileDialogActive: be } = ot, xe = d.useRef(be);
  xe.current = be;
  const Ue = d.useRef(null), ie = d.useCallback(() => {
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
  }, []), ue = d.useRef(typeof window < "u" && window.isSecureContext && R && ss()), Be = () => {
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
  const ce = d.useRef([]), ee = d.useRef([]), _e = (c) => {
    D.current && c.target && D.current.contains(c.target) && c.defaultPrevented || (c.preventDefault(), ce.current = []);
  };
  d.useEffect(() => (z && (document.addEventListener("dragover", Jt, !1), document.addEventListener("drop", _e, !1)), () => {
    z && (document.removeEventListener("dragover", Jt), document.removeEventListener("drop", _e));
  }), [D, z]), d.useEffect(() => {
    const c = (J) => {
      J.target && (ee.current = [...ee.current, J.target]), ke(J) && j({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, m = (J) => {
      ee.current = ee.current.filter((le) => le !== J.target && le !== null), !(ee.current.length > 0) && j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, y = () => {
      ee.current = [], j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, H = () => {
      ee.current = [], j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", c, !1), document.addEventListener("dragleave", m, !1), document.addEventListener("dragend", y, !1), document.addEventListener("drop", H, !1), () => {
      document.removeEventListener("dragenter", c), document.removeEventListener("dragleave", m), document.removeEventListener("dragend", y), document.removeEventListener("drop", H);
    };
  }, [D]), d.useEffect(() => (!n && C && D.current && D.current.focus(), () => {
  }), [
    D,
    C,
    n
  ]);
  const M = d.useCallback((c) => {
    X ? X(c) : console.error(c);
  }, [X]), He = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Pe(c), !xe.current && (ce.current = [...ce.current, c.target], ke(c) && Promise.resolve(a(c)).then((m) => {
      if (Re(c) && !k) return;
      const y = m.length > 0 ? Xa({
        files: m,
        accept: ge,
        minSize: i,
        maxSize: o,
        multiple: r,
        maxFiles: l,
        validator: W,
        getErrorMessage: q
      }) : null;
      j({
        isDragAccept: y?.verdict === "accept",
        isDragReject: y?.verdict === "reject",
        isDragUnknown: y?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: y?.rejections ?? [],
        type: "setDraggedFiles"
      }), u && u(c);
    }).catch((m) => M(m)));
  }, [
    a,
    u,
    M,
    k,
    ge,
    i,
    o,
    r,
    l,
    W,
    q
  ]), ve = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Pe(c), xe.current) return !1;
    const m = ke(c);
    if (m && c.dataTransfer) try {
      c.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return m && p && p(c), !1;
  }, [p, k]), je = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Pe(c);
    const m = ce.current.filter((H) => D.current?.contains(H)), y = m.indexOf(c.target);
    y !== -1 && m.splice(y, 1), ce.current = m, !(m.length > 0) && (j({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), ke(c) && h && h(c));
  }, [
    D,
    h,
    k
  ]), te = d.useCallback(async (c, m, y) => {
    const H = (S, I) => q ? {
      ...S,
      message: q(S, I)
    } : S, J = (S) => {
      const I = [], Y = [];
      S.forEach(({ file: Z, accepted: Qn, acceptError: Xn, sizeMatch: ea, sizeError: ta, customErrors: ct }) => {
        if (Qn && ea && !ct) I.push(Z);
        else {
          let lt = [Xn, ta];
          ct && (lt = lt.concat(ct)), Y.push({
            file: Z,
            errors: lt.filter((dt) => dt != null).map((dt) => H(dt, Z))
          });
        }
      });
      const Se = r ? l >= 1 ? l : Number.POSITIVE_INFINITY : 1;
      I.length > Se && I.splice(Se).forEach((Z) => {
        Y.push({
          file: Z,
          errors: [H(Sn, Z)]
        });
      }), j({
        acceptedFiles: I,
        fileRejections: Y,
        type: "setFiles"
      }), x && x(I, Y, m), Y.length > 0 && v && v(Y, m), I.length > 0 && b && b(I, m);
    }, le = c.map((S) => {
      const [I, Y] = Nn(S, Ae), [Se, Z] = kn(S, i, o);
      return {
        file: S,
        accepted: I,
        acceptError: Y,
        sizeMatch: Se,
        sizeError: Z,
        customErrors: W ? W(S) : null
      };
    });
    if (!le.some(({ customErrors: S }) => Qa(S))) {
      J(le);
      return;
    }
    let Ve;
    try {
      Ve = await Promise.all(le.map(async ({ customErrors: S, ...I }) => ({
        ...I,
        customErrors: await S
      })));
    } catch (S) {
      y.aborted || (U(y), M(S));
      return;
    }
    y.aborted || J(Ve);
  }, [
    j,
    r,
    Ae,
    i,
    o,
    l,
    x,
    b,
    v,
    W,
    q,
    M,
    U
  ]), we = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Pe(c), ce.current = [], !(xe.current && c.dataTransfer) && (j({ type: "reset" }), ke(c))) {
      const m = ie();
      Promise.resolve(a(c)).then((y) => {
        if (!m.aborted) {
          if (Re(c) && !k) {
            U(m);
            return;
          }
          return te(y, c, m);
        }
      }).catch((y) => {
        m.aborted || (U(m), M(y));
      });
    }
  }, [
    a,
    te,
    M,
    k,
    ie,
    U
  ]), Ge = d.useCallback((c) => {
    if (!ke(c)) return;
    c.preventDefault(), c.persist?.(), Pe(c);
    const m = ie();
    Promise.resolve(a(c)).then((y) => {
      if (!m.aborted) {
        if (Re(c) && !k) {
          U(m);
          return;
        }
        return te(y, c, m);
      }
    }).catch((y) => {
      m.aborted || (U(m), M(y));
    });
  }, [
    a,
    te,
    M,
    k,
    ie,
    U
  ]), Ee = d.useCallback(() => {
    if (ue.current) {
      j({ type: "openDialog" }), Ce();
      const c = {
        multiple: r,
        types: Le
      };
      let m;
      window.showOpenFilePicker(c).then((y) => (m = ie(), a(y))).then((y) => {
        if (j({ type: "closeDialog" }), !m.aborted)
          return te(y, null, m);
      }).catch((y) => {
        m && U(m), cs(y) ? (ye(y), j({ type: "closeDialog" })) : ls(y) || ds(y) ? (ue.current = !1, O.current ? (O.current.value = "", O.current.click()) : M(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : M(y);
      });
      return;
    }
    O.current && (j({ type: "openDialog" }), Ce(), O.current.value = "", O.current.click());
  }, [
    j,
    Ce,
    ye,
    R,
    te,
    M,
    Le,
    r,
    ie,
    U
  ]), $t = d.useCallback((c) => {
    D.current?.isEqualNode(c.target) && (c.key === " " || c.key === "Enter" || c.keyCode === 32 || c.keyCode === 13) && (c.preventDefault(), Ee());
  }, [D, Ee]), zt = d.useCallback(() => {
    j({ type: "focus" });
  }, []), Lt = d.useCallback(() => {
    j({ type: "blur" });
  }, []), Ut = d.useCallback(() => {
    _ || (as() ? setTimeout(Ee, 0) : Ee());
  }, [_, Ee]), pe = (c) => n ? null : c, it = (c) => F ? null : pe(c), Ke = (c) => P ? null : pe(c), qn = (c) => me ? null : pe(c), Pe = (c) => {
    k && c.stopPropagation();
  }, Jn = d.useMemo(() => ({ refKey: c = "ref", role: m, onKeyDown: y, onFocus: H, onBlur: J, onClick: le, onDragEnter: Ve, onDragOver: S, onDragLeave: I, onDrop: Y, onPaste: Se, ...Z } = {}) => ({
    onKeyDown: it(G(y, $t)),
    onFocus: it(G(H, zt)),
    onBlur: it(G(J, Lt)),
    onClick: pe(G(le, Ut)),
    onDragEnter: Ke(G(Ve, He)),
    onDragOver: Ke(G(S, ve)),
    onDragLeave: Ke(G(I, je)),
    onDrop: Ke(G(Y, we)),
    onPaste: qn(G(Se, Ge)),
    role: typeof m == "string" && m !== "" ? m : "presentation",
    [c]: D,
    ...!n && !F ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Z
  }), [
    D,
    $t,
    zt,
    Lt,
    Ut,
    He,
    ve,
    je,
    we,
    Ge,
    F,
    P,
    me,
    n
  ]), Yn = d.useCallback((c) => {
    c.stopPropagation();
  }, []), Zn = d.useMemo(() => ({ refKey: c = "ref", onChange: m, onClick: y, ...H } = {}) => ({
    accept: Ae,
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
    onChange: pe(G(m, we)),
    onClick: pe(G(y, Yn)),
    tabIndex: -1,
    [c]: O,
    ...H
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
    getRootProps: Jn,
    getInputProps: Zn,
    rootRef: D,
    inputRef: O,
    open: pe(Ee)
  };
}
function fs(e, t) {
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
function Zt() {
}
function hs(e) {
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
function ms(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? hs(n) : n);
}
const gs = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Pn = Ct((e, { radius: t, variant: n, acceptColor: a, rejectColor: o }) => {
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
    "--dropzone-radius": rn(t),
    "--dropzone-accept-color": i.color,
    "--dropzone-accept-bg": i.background,
    "--dropzone-reject-color": r.color,
    "--dropzone-reject-bg": r.background
  } };
}), oe = ze((e) => {
  const t = he("Dropzone", gs, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, radius: u, disabled: h, loading: p, multiple: x, maxSize: b, accept: v, children: w, onDropAny: E, onDrop: R, onReject: C, openRef: z, name: _, maxFiles: F, autoFocus: P, activateOnClick: k, activateOnDrag: me, dragEventsBubbling: X, activateOnKeyboard: W, onDragEnter: q, onDragLeave: T, onDragOver: ge, onFileDialogCancel: Ae, onFileDialogOpen: Le, preventDropOnDocument: Ce, useFsAccessApi: ye, getFilesFromEvent: D, validator: O, rejectColor: ot, acceptColor: j, enablePointerEvents: rt, loaderProps: be, inputProps: xe, mod: Ue, attributes: ie, ...U } = t, ue = Xe({
    name: "Dropzone",
    classes: Ie,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: ie,
    vars: l,
    varsResolver: Pn
  }), { getRootProps: Be, getInputProps: ce, isDragAccept: ee, isDragReject: _e, isDragActive: M, open: He } = Cn({
    onDrop: E,
    onDropAccepted: R,
    onDropRejected: C,
    disabled: h || p,
    accept: Array.isArray(v) ? v.reduce((we, Ge) => ({
      ...we,
      [Ge]: []
    }), {}) : v,
    multiple: x,
    maxSize: b,
    maxFiles: F,
    autoFocus: P,
    noClick: !k,
    noDrag: !me,
    noDragEventsBubbling: !X,
    noKeyboard: !W,
    onDragEnter: q,
    onDragLeave: T,
    onDragOver: ge,
    onFileDialogCancel: Ae,
    onFileDialogOpen: Le,
    preventDropOnDocument: Ce,
    useFsAccessApi: ye,
    validator: O,
    ...D ? { getFilesFromEvent: ms(D) } : null
  });
  Je(z, He);
  const ve = M && ee, je = M && _e, te = !ve && !je;
  return /* @__PURE__ */ s.jsx(ka, {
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
        disabled: h,
        loading: p,
        "activate-on-click": k
      }, Ue],
      children: [
        /* @__PURE__ */ s.jsx(tt, {
          visible: p,
          overlayProps: { radius: u },
          unstyled: r,
          loaderProps: be
        }),
        /* @__PURE__ */ s.jsx("input", {
          ...ce(xe),
          name: _
        }),
        /* @__PURE__ */ s.jsx("div", {
          ...ue("inner"),
          "data-enable-pointer-events": rt || void 0,
          children: w
        })
      ]
    })
  });
});
oe.classes = Ie;
oe.varsResolver = Pn;
oe.displayName = "@mantine/dropzone/Dropzone";
oe.Accept = Aa;
oe.Idle = Pa;
oe.Reject = Ca;
const ys = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: Pt("max"),
  withinPortal: !0
}, Ft = ze((e) => {
  const t = he("DropzoneFullScreen", ys, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, active: u, onDrop: h, onReject: p, zIndex: x, withinPortal: b, portalProps: v, attributes: w, mod: E, ...R } = t, C = Xe({
    name: "DropzoneFullScreen",
    classes: Ie,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: w,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: z, resolvedStyles: _ } = ua({
    classNames: n,
    styles: i,
    props: t
  }), [F, P] = d.useState(0), [k, { open: me, close: X }] = ja(!1), W = (T) => {
    T.dataTransfer?.types.includes("Files") && (P((ge) => ge + 1), me());
  }, q = () => {
    P((T) => T - 1);
  };
  return d.useEffect(() => {
    F === 0 && X();
  }, [F]), d.useEffect(() => {
    if (u)
      return document.addEventListener("dragenter", W, !1), document.addEventListener("dragleave", q, !1), () => {
        document.removeEventListener("dragenter", W, !1), document.removeEventListener("dragleave", q, !1);
      };
  }, [u]), /* @__PURE__ */ s.jsx(pn, {
    ...v,
    withinPortal: b,
    children: /* @__PURE__ */ s.jsx(et, {
      ...C("fullScreen", { style: {
        opacity: k ? 1 : 0,
        pointerEvents: k ? "all" : "none",
        zIndex: x
      } }),
      children: /* @__PURE__ */ s.jsx(oe, {
        activateOnClick: !1,
        ...R,
        classNames: z,
        styles: _,
        unstyled: r,
        className: Ie.dropzone,
        onDrop: (T) => {
          h?.(T), X(), P(0);
        },
        onReject: (T) => {
          p?.(T), X(), P(0);
        }
      })
    })
  });
});
Ft.classes = Ie;
Ft.displayName = "@mantine/dropzone/DropzoneFullScreen";
oe.FullScreen = Ft;
const bs = oe;
function nt() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function Rn(e) {
  return e.layers ?? [];
}
function xs(e) {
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
async function g(e, t) {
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
async function xo(e = "", t = 200, n = {}) {
  const a = new URLSearchParams({ limit: String(t) });
  e && a.set("query", e), n.sort && a.set("sort", n.sort), n.templatesOnly && a.set("templatesOnly", "true");
  const o = await g(
    `/api/projects?${a.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: o.projects, unreadable: o.unreadable ?? [] };
}
async function vo(e) {
  return g(`/api/projects/${encodeURIComponent(e)}`);
}
function vs(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function jo(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${vs(e.id)}?view=gallery`;
}
async function wo(e, t, n, a, o) {
  return g("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: a, name: o })
  });
}
async function Eo(e, t) {
  return g(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function So(e, t) {
  return g(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function No(e) {
  return g(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function ko(e) {
  return g(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function Do(e, t) {
  return (await g(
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
async function Ao() {
  return at("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Co(e) {
  await at("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Po(e) {
  return (await at(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Ro(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return g(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Fo(e, t, n, a = !1) {
  return g(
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
async function Io(e, t, n, a) {
  return g(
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
const To = ["bar", "column", "line", "area", "pie", "donut", "scatter"], js = ["chart", "table", "qr"], ws = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Oo(e, t, n) {
  return g(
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
async function Mo(e, t, n, a) {
  return g(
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
function $o(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of js) {
    const a = t[ws[n]];
    if (a && typeof a == "object" && !Array.isArray(a)) {
      const o = a.spec;
      if (o && typeof o == "object" && !Array.isArray(o))
        return { kind: n, spec: o };
    }
  }
  return null;
}
async function zo(e, t) {
  return g(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...t })
  });
}
async function Lo(e) {
  return g(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Uo(e, t, n, a = {}) {
  const o = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print", "pdfMode", "pageSize"])
    a[i] !== void 0 && (o[i] = a[i]);
  return g(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(o)
  });
}
async function Bo() {
  const e = await at("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function _o(e) {
  return g(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Ho() {
  await g("/api/shutdown", { method: "POST" });
}
async function Go() {
  return g("/api/version");
}
async function Ko() {
  return g("/api/agent-access");
}
async function Vo() {
  return g("/api/agent-sessions");
}
async function Wo() {
  return g("/api/activity", { cache: "no-store" });
}
function qo(e, t, n, a) {
  return g(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: a,
    redirect: "error"
  });
}
async function Jo() {
  return g("/api/update-status");
}
async function Yo(e) {
  return g("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function Zo(e, t) {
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
const Qo = ["fill", "contain", "cover"], Xo = 8;
function er(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function tr(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const nr = [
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
], ar = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function sr(e) {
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
function or(e) {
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
async function rr(e) {
  return (await g(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function ir(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function cr(e, t) {
  return (await g(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function lr(e) {
  return g(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function dr(e, t, n = 1, a) {
  return g(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: a })
    }
  );
}
function ur(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function pr() {
  return (await g("/api/fonts")).families;
}
function fr(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function hr() {
  return (await g(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function mr() {
  const e = await g("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function gr(e) {
  return g(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function yr(e) {
  return g(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function br() {
  return g("/api/fonts/catalogue");
}
async function xr(e) {
  return g("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function vr(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function jr(e, t) {
  return URL.createObjectURL(await Fn(e, t));
}
function wr(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function Fn(e, t) {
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
async function Er(e, t, n) {
  const a = new URLSearchParams({ id: t, width: String(n) });
  return g(
    `/api/projects/${encodeURIComponent(e)}/text-layout?${a.toString()}`
  );
}
function In(e, t = null, n = 0, a = []) {
  for (const o of e)
    a.push({ layer: o, parent: t, depth: n }), o.type === "group" && In(o.children ?? [], o.id, n + 1, a);
  return a;
}
function Sr(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function Nr(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Qt = 56, kr = 60, Es = 2, Ss = 350, Tn = 250, Xt = 240, ne = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Map(), V = /* @__PURE__ */ new Map(), L = [], yt = /* @__PURE__ */ new Set(), st = /* @__PURE__ */ new Set();
let bt = 0, ft = null, It = 0, xt = 0, On = () => !0, Tt = () => !1;
function Dr(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function Ar(e) {
  On = e;
}
function Cr(e) {
  Tt = e;
}
function Pr(e, t, n) {
  const a = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${a}
${JSON.stringify(e)}`;
}
function Rr(e, t, n) {
  const { width: a, height: o } = t.canvas, i = { only: [e.id], encode: "fast" }, r = e.transform;
  if (n && r && !r.rotation && r.width >= 0 && r.height >= 0 && r.width + r.height > 0) {
    const u = Math.max(r.width, r.height), h = Math.max(r.width, u / 6, 1), p = Math.max(r.height, u / 6, 1), x = Math.max(0, n.x + r.x - (h - r.width) / 2), b = Math.max(0, n.y + r.y - (p - r.height) / 2), v = Math.min(a, x + h), w = Math.min(o, b + p);
    if (v - x >= 1 && w - b >= 1) {
      const E = (z) => Math.round(z * 100) / 100, R = { x: E(x), y: E(b), w: E(v - x), h: E(w - b) }, C = Math.min(4, Qt / Math.max(R.w, R.h));
      return gt(t.project, t.version, Number(C.toFixed(4)), { ...i, region: R });
    }
  }
  const l = Math.min(1, Qt / Math.max(a, o, 1));
  return gt(t.project, t.version, Number(l.toFixed(4)), i);
}
function en(e) {
  return ne.get(e)?.image ?? null;
}
function Fr() {
  It = Date.now() + Ss, xt += 1;
}
function Ir(e = null) {
  for (const [t, n] of ne) n.project !== e && ne.delete(t);
  for (const [t, n] of de) n !== e && de.delete(t);
  for (const [t, n] of V) n.project !== e && V.delete(t);
  for (let t = L.length - 1; t >= 0; t -= 1)
    L[t].project !== e && L.splice(t, 1);
}
async function Tr(e) {
  st.add(e);
  for (const [t, n] of ne) n.project === e && ne.delete(t);
  for (const [t, n] of de) n === e && de.delete(t);
  for (let t = L.length - 1; t >= 0; t -= 1)
    L[t].project === e && L.splice(t, 1);
  for (const [t, n] of V)
    if (n.project === e) {
      V.delete(t);
      for (const a of n.listeners) a(null);
    }
  await Promise.all([...yt].filter((t) => t.project === e).map((t) => t.done));
}
function Or(e) {
  st.delete(e);
}
function Ns(e, t, n, a) {
  if (st.has(e) || de.has(t))
    return a(null), () => {
    };
  let o = V.get(t);
  o || (o = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, V.set(t, o), L.push(o)), o.url = n, o.listeners.add(a);
  const i = o;
  return Me(), () => {
    if (i.listeners.delete(a), i.listeners.size > 0 || V.get(t) !== i) return;
    V.delete(t);
    const r = L.indexOf(i);
    r >= 0 && L.splice(r, 1);
  };
}
function Me(e = 0) {
  ft === null && (ft = setTimeout(() => {
    ft = null, ks();
  }, Math.max(e, It - Date.now(), 0)));
}
function ks() {
  if (L.length !== 0) {
    if (Date.now() < It) {
      Me();
      return;
    }
    if (!On() || Tt()) {
      Me(Tn);
      return;
    }
    for (; bt < Es && L.length > 0; ) {
      const e = L.shift();
      Ds(e);
    }
  }
}
function tn(e) {
  L.push(e), Me(Tn);
}
function We(e, t) {
  V.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function Ds(e) {
  const t = st.has(e.project) ? null : e.url();
  if (t === null) {
    V.get(e.key) === e && We(e, null);
    return;
  }
  bt += 1;
  const n = xt;
  let a = null, o = !1;
  const i = (async () => {
    try {
      a = await As(await Fn(t));
    } catch (l) {
      const u = l instanceof ae ? l.status : null;
      o = u !== null && u >= 400 && u < 500;
    }
  })(), r = { project: e.project, done: i };
  if (yt.add(r), await i, yt.delete(r), bt -= 1, Me(), V.get(e.key) === e)
    if (a !== null) {
      if (xt !== n || Tt()) {
        tn(e);
        return;
      }
      ne.set(e.key, { project: e.project, image: a });
      for (const l of ne.keys()) {
        if (ne.size <= Xt) break;
        ne.delete(l);
      }
      We(e, a);
    } else o ? (de.set(e.key, e.project), de.size > Xt && de.clear(), We(e, null)) : e.retried ? We(e, null) : (e.retried = !0, tn(e));
}
function As(e) {
  return new Promise((t, n) => {
    const a = new FileReader();
    a.onload = () => t(String(a.result)), a.onerror = () => n(a.error ?? new Error("the thumbnail was not read")), a.readAsDataURL(e);
  });
}
let qe = { project: null, document: null };
const vt = /* @__PURE__ */ new Set();
let Mn = null;
function Mr(e, t) {
  if (!(qe.project === e && qe.document === t)) {
    qe = { project: e, document: t };
    for (const n of vt) n();
  }
}
function $r(e) {
  Mn = e;
}
function Cs(e) {
  return vt.add(e), () => vt.delete(e);
}
const Ps = 192;
function Rs(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Bt(Math.round(e.width))} × ${Bt(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Fs(e, t, n) {
  const a = t.canvas;
  for (const o of Rn(t)) {
    const i = o;
    if (i.type !== "image" && i.type !== "svg" || i.asset !== n.id || i.visible === !1) continue;
    const r = o.transform;
    if (r.rotation) continue;
    const l = Math.max(0, Math.floor(r.x)), u = Math.max(0, Math.floor(r.y)), h = Math.min(Math.floor(a.width), Math.ceil(r.x + r.width)) - l, p = Math.min(Math.floor(a.height), Math.ceil(r.y + r.height)) - u;
    if (h < 1 || p < 1) continue;
    const x = Math.min(1, Ps / Math.max(h, p)), b = gt(e, xs(t), Number(x.toFixed(4)), {
      only: [o.id],
      region: { x: l, y: u, w: h, h: p },
      encode: "fast"
    }), v = [e, "asset", n.hash, `${a.width}x${a.height}`, JSON.stringify(o)].join(`
`);
    return { url: b, key: v };
  }
  return null;
}
function Is({ project: e, url: t, cacheKey: n, visible: a }) {
  const [o, i] = d.useState(() => en(n) ?? ""), r = d.useRef({ project: e, url: t });
  return r.current = { project: e, url: t }, d.useEffect(() => {
    const l = en(n);
    if (i(l ?? ""), !(l || !a || !r.current.url))
      return Ns(
        e,
        n,
        () => r.current.project === e ? r.current.url : null,
        (u) => i(u ?? "")
      );
  }, [n, e, a]), t && o ? /* @__PURE__ */ s.jsx("img", { className: "asset-thumb-image", src: o, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Ts() {
  const e = d.useSyncExternalStore(Cs, () => qe);
  se();
  const t = d.useRef(null), [n, a] = d.useState(!1);
  d.useEffect(() => {
    const l = t.current;
    if (!l || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((h) => {
      a(h.some((p) => p.isIntersecting));
    });
    return u.observe(l), () => u.disconnect();
  }, []);
  const { project: o, document: i } = e, r = (i?.assets ?? []).filter((l) => l.mediaType.startsWith("image/"));
  return /* @__PURE__ */ s.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ s.jsx(K, { component: "h3", className: "add-group-title", children: f("assets.projectTitle") }),
    r.length === 0 || !o || !i ? /* @__PURE__ */ s.jsx("p", { className: "hint asset-empty", children: f("assets.empty") }) : /* @__PURE__ */ s.jsx("div", { className: "asset-grid", children: r.map((l) => {
      const u = Fs(o, i, l), h = u?.url ?? null, p = u?.key ?? [o, "asset", l.hash].join(`
`), x = Rs(l);
      return /* @__PURE__ */ s.jsxs(
        N,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": l.id,
          title: x,
          "aria-label": f("assets.insert", { name: x }),
          onClick: () => Mn?.(l),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ s.jsx("i", { className: `ph ${l.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ s.jsx(Is, { project: o, url: h, cacheKey: p, visible: n })
            ] }),
            /* @__PURE__ */ s.jsx("span", { className: "asset-thumb-name", children: x })
          ]
        },
        l.id
      );
    }) })
  ] });
}
const $n = [
  { id: "commands", label: "commands.title", bindings: [{ keys: "Mod+K", scope: "global" }] },
  { id: "shortcuts", label: "shortcuts.title", bindings: [{ keys: "?", scope: "editor" }] },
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
    label: "shortcuts.escape",
    bindings: [{ keys: "Escape", scope: "editor" }]
  },
  { id: "undo", label: "history.undo", bindings: [{ keys: "Mod+Z", scope: "editor" }] },
  { id: "redo", label: "history.redo", bindings: [{ keys: "Mod+Shift+Z", scope: "editor" }] },
  { id: "cut", label: "context.cut", bindings: [{ keys: "Mod+X", scope: "editor" }] },
  { id: "copy", label: "context.copy", bindings: [{ keys: "Mod+C", scope: "editor" }] },
  { id: "paste", label: "context.paste", bindings: [{ keys: "Mod+V", scope: "editor" }] },
  { id: "duplicate", label: "context.duplicate", bindings: [{ keys: "Mod+D", scope: "editor" }] },
  { id: "group", label: "context.group", bindings: [{ keys: "Mod+G", scope: "editor" }] },
  { id: "ungroup", label: "context.ungroup", bindings: [{ keys: "Mod+Shift+G", scope: "editor" }] },
  { id: "delete", label: "context.delete", bindings: [{ keys: "Delete", scope: "editor" }, { keys: "Backspace", scope: "editor" }] },
  { id: "context", label: "shortcuts.context", bindings: [{ keys: "Shift+F10", scope: "editor" }] },
  { id: "edit", label: "context.editText", bindings: [{ keys: "Enter", scope: "editor" }, { keys: "F2", scope: "editor" }] },
  { id: "pan", label: "shortcuts.pan", bindings: [{ keys: "Space", scope: "canvas" }] },
  { id: "nudge", label: "shortcuts.nudge", bindings: ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].map((e) => ({ keys: e, scope: "editor" })) },
  { id: "nudgeLarge", label: "shortcuts.nudgeLarge", bindings: ["Left", "Right", "Up", "Down"].map((e) => ({ keys: `Shift+Arrow${e}`, scope: "editor" })) },
  { id: "apply", label: "shortcuts.apply", bindings: [{ keys: "Mod+Enter", scope: "text" }] },
  { id: "rename", label: "context.rename", bindings: [{ keys: "F2", scope: "tree" }] },
  { id: "select", label: "shortcuts.select", bindings: [{ keys: "Space", scope: "tree" }, { keys: "Enter", scope: "tree" }] },
  { id: "select.add", label: "shortcuts.add", bindings: ["Mod+Enter", "Shift+Enter", "Mod+Space", "Shift+Space"].map((e) => ({ keys: e, scope: "tree" })) },
  { id: "tabs.focus", label: "shortcuts.tabsFocus", bindings: ["ArrowLeft", "ArrowRight", "Home", "End"].map((e) => ({ keys: e, scope: "tabs" })) },
  { id: "tabs.move", label: "shortcuts.tabsMove", bindings: [{ keys: "Alt+Shift+ArrowLeft", scope: "tabs" }, { keys: "Alt+Shift+ArrowRight", scope: "tabs" }] },
  { id: "tabs.close", label: "shortcuts.tabsClose", bindings: [{ keys: "Delete", scope: "tabs" }] }
], Os = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Ms(e, t) {
  const n = e.split("+"), a = n[n.length - 1] ?? "", o = new Set(n.slice(0, -1).filter((r) => Os.has(r))), i = a.length === 1 && !/[\p{L}\p{N}\s]/u.test(a);
  return t.key.toLowerCase() === (a === "Space" ? " " : a.toLowerCase()) && (t.ctrlKey || t.metaKey) === o.has("Mod") && t.altKey === o.has("Alt") && (t.shiftKey === o.has("Shift") || i && !o.has("Shift"));
}
function zr(e, t) {
  const n = $n.find((a) => a.id === e);
  return n ? n.bindings.filter((a) => Ms(a.keys, t)).map((a) => a.scope) : [];
}
function $s() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function zn(e) {
  const t = $n.find((n) => n.id === e);
  return zs(t?.bindings[0]?.keys ?? "");
}
function zs(e) {
  return e.replace("Mod", $s() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let Ln = null;
function Lr(e) {
  Ln = e;
}
const A = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), nn = {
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
}, an = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, jt = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, Ls = {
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
function Us() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs(
      cn,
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
    /* @__PURE__ */ s.jsx($, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: A("ph-house") })
  ] });
}
function Bs() {
  return se(), /* @__PURE__ */ s.jsx(
    $,
    {
      id: "command-palette",
      type: "button",
      size: 36,
      variant: "subtle",
      color: "gray",
      className: "icon-button",
      "aria-label": f("commands.title"),
      title: `${f("commands.title")} (${zn("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: A("ph-magnifying-glass")
    }
  );
}
function _s() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ s.jsx($, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: A("ph-plus") }),
      /* @__PURE__ */ s.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ s.jsxs(N, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: jt, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          A("ph-plus"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ s.jsx(Bs, {}),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ s.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ s.jsxs(N, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: an, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        A("ph-clock-counter-clockwise"),
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ s.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsx($, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: A("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ s.jsx($, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: A("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ s.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ s.jsx($, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: A("ph-gear-six") }),
      /* @__PURE__ */ s.jsxs(N, { id: "export", className: "button button-primary export-button", type: "button", styles: an, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        A("ph-export"),
        /* @__PURE__ */ s.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        A("ph-caret-down")
      ] })
    ] })
  ] });
}
const Hs = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function Gs() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Hs.map((e) => /* @__PURE__ */ s.jsxs(N, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: nn, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      A(e.icon),
      /* @__PURE__ */ s.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ s.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ s.jsxs(N, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: nn, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      A("ph-sidebar-simple"),
      /* @__PURE__ */ s.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function Ks({ kind: e }) {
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
const Vs = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], Ws = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function qs() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ s.jsx(K, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ s.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ s.jsx($, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: A("ph-x") })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ s.jsx("div", { className: "add-group text-preset-list", children: Ws.map((e) => /* @__PURE__ */ s.jsxs(N, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ s.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsx(K, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ s.jsx("div", { className: "shape-row", children: Vs.map((e) => /* @__PURE__ */ s.jsxs(N, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ s.jsx(Ks, { kind: e.kind }) }),
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ s.jsx(Ts, {})
    ] }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsxs(
          bs,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Ls,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && Ln?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = f("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              A("ph-cloud-arrow-up"),
              /* @__PURE__ */ s.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
              /* @__PURE__ */ s.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
        /* @__PURE__ */ s.jsxs(N, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: jt, children: [
          A("ph-chart-bar"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ s.jsx("span", { className: "add-group-mark", children: A("ph-layout") }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ s.jsxs(N, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: jt, children: [
        A("ph-arrow-square-out"),
        /* @__PURE__ */ s.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ s.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function Js() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), a = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(a instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  Q("chrome-brand", e, /* @__PURE__ */ s.jsx(Us, {})), Q("chrome-header", t, /* @__PURE__ */ s.jsx(_s, {})), Q("chrome-tools", n, /* @__PURE__ */ s.jsx(Gs, {})), Q("chrome-add", a, /* @__PURE__ */ s.jsx(qs, {}));
}
let Ot = { agents: [], polling: !1, project: [], workspace: [] };
const wt = /* @__PURE__ */ new Set();
let Un;
function Ur(e) {
  Un = e;
}
function Ys() {
  return Un;
}
function Zs(e) {
  Ot = e;
  for (const t of wt) t();
}
function Br(e) {
  Zs({ ...Ot, agents: e });
}
function Qs(e) {
  return wt.add(e), () => {
    wt.delete(e);
  };
}
function Bn(e) {
  const t = () => Ot[e];
  return d.useSyncExternalStore(Qs, t, t);
}
function _r() {
  document.getElementById("home-activity-toggle")?.click();
}
let sn;
function Xs(e, t) {
  const n = In(Rn(e)), a = n.find(({ layer: h }) => h.id === t);
  if (!a) return null;
  const o = a.layer.transform;
  let i = o.x + o.width / 2, r = o.y + o.height / 2, l = o.rotation ?? 0, u = a.parent;
  for (; u; ) {
    const h = n.find(({ layer: E }) => E.id === u);
    if (!h) return null;
    const p = h.layer.transform, x = p.rotation ?? 0, b = x * Math.PI / 180, v = (i - p.width / 2) * (p.flipHorizontal ? -1 : 1), w = (r - p.height / 2) * (p.flipVertical ? -1 : 1);
    i = p.x + p.width / 2 + v * Math.cos(b) - w * Math.sin(b), r = p.y + p.height / 2 + v * Math.sin(b) + w * Math.cos(b), l = x + (!!p.flipHorizontal != !!p.flipVertical ? -l : l), u = h.parent;
  }
  return { x: i - o.width / 2, y: r - o.height / 2, width: o.width, height: o.height, angle: l };
}
function Hr(e, t, n) {
  const a = document.getElementById("overlay");
  if (!a) return;
  window.clearTimeout(sn);
  const o = () => a.querySelectorAll(".agent-edit, .agent-edit-box").forEach((u) => u.remove());
  if (o(), !e.length) return;
  const i = new Set(e);
  let r = !1;
  function l(u) {
    const h = document.createElement("span");
    if (h.className = "agent-edit", h.setAttribute("aria-hidden", "true"), !r) {
      const p = document.createElement("bdi");
      p.className = "agent-edit-label", p.textContent = t || f("activity.agent"), h.append(p), r = !0;
    }
    u.append(h);
  }
  for (const u of a.querySelectorAll(".layer-hitbox"))
    i.delete(u.dataset.id ?? "") && l(u);
  for (const u of i) {
    const h = Xs(n, u);
    if (!h) continue;
    const p = document.createElement("div");
    p.className = "agent-edit-box", p.dataset.id = u, p.style.left = `${h.x * 100 / n.canvas.width}%`, p.style.top = `${h.y * 100 / n.canvas.height}%`, p.style.width = `${h.width * 100 / n.canvas.width}%`, p.style.height = `${h.height * 100 / n.canvas.height}%`, p.style.transform = `rotate(${h.angle}deg)`, a.append(p), l(p);
  }
  r && (sn = window.setTimeout(o, 3e3));
}
let $e = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: f("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, Et = "ph-check-circle", St = "save.allChangesSaved";
const Nt = /* @__PURE__ */ new Set();
function re(e) {
  $e = { ...$e, ...e };
  for (const t of Nt) t();
}
function eo(e) {
  return Nt.add(e), () => {
    Nt.delete(e);
  };
}
function Mt() {
  return d.useSyncExternalStore(eo, () => $e);
}
function to() {
  se();
  const [e, t] = d.useState({ icon: Et, key: St });
  return d.useEffect(() => (kt = t, t({ icon: Et, key: St }), () => {
    kt = null;
  }), []), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: `ph ${e.icon}`, title: f(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "save-text", children: f(e.key) })
  ] });
}
let kt = null;
function no({ onConsent: e, onDismiss: t }) {
  se();
  const n = Mt(), a = n.banner, o = Bn("polling");
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ s.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": f("updates.consentLabel"),
          children: [
            /* @__PURE__ */ s.jsx(K, { className: "notice-text", children: f("updates.consentQuestion") }),
            /* @__PURE__ */ s.jsxs(pa, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ s.jsx(
                N,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: f("updates.checkButton")
                }
              ),
              /* @__PURE__ */ s.jsx(
                N,
                {
                  id: "consent-off",
                  className: "button button-quiet",
                  type: "button",
                  variant: "subtle",
                  onClick: () => e("off"),
                  children: f("updates.dontCheckButton")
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
          "aria-label": f("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ s.jsx(K, { id: "update-banner-text", className: "notice-text", "data-version": a?.version ?? "", children: a?.text ?? "" }),
            a?.notesUrl ? /* @__PURE__ */ s.jsx(Ye, { id: "update-banner-link", href: a.notesUrl, target: "_blank", rel: "noopener noreferrer", children: f("updates.releaseNotes") }) : /* @__PURE__ */ s.jsx(Ye, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: f("updates.releaseNotes") }),
            /* @__PURE__ */ s.jsx(
              $,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: f("updates.dismiss"),
                "aria-label": f("updates.dismissShort"),
                onClick: () => a && t(a.version),
                children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "status-line", hidden: !n.message && !o, children: [
      o && /* @__PURE__ */ s.jsxs("span", { id: "activity-polling", role: "status", title: f("activity.fallback"), children: [
        /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }),
        f("activity.polling")
      ] }),
      /* @__PURE__ */ s.jsx("div", { id: "status", "data-kind": n.kind, "aria-live": "polite", title: n.message, children: n.message })
    ] })
  ] });
}
function ao() {
  se();
  const e = Mt().agents, t = Bn("agents"), n = t.find((i) => i.tool) ?? t[0], a = e ? ga("agents.connected", e) : "", o = [f("activity.tab"), a, ...t.map(({ name: i, tool: r }) => r ? `${i} · ${r}` : i)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ s.jsx(
    cn,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: o,
      "aria-label": o,
      onClick: () => Ys().open(),
      children: e ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("i", { className: `ph ${n?.tool ? "ph-pulse" : "ph-robot"}`, "aria-hidden": "true" }),
        /* @__PURE__ */ s.jsx("span", { className: "agents-count", "aria-hidden": "true", children: e }),
        n && /* @__PURE__ */ s.jsx("bdi", { className: "agent-name", children: n.name }),
        n?.tool && /* @__PURE__ */ s.jsx("bdi", { className: "agent-tool", children: n.tool }),
        /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: a })
      ] }) : null
    }
  );
}
function so() {
  se();
  const e = Mt().dimensions;
  return /* @__PURE__ */ s.jsx("span", { id: "document-dimensions", children: e ?? f("projects.noneOpen") });
}
function Gr(e, t, n) {
  Q(
    "status-chrome",
    e,
    /* @__PURE__ */ s.jsx(no, { onConsent: t, onDismiss: n })
  );
}
function Kr(e) {
  Q("agent-indicator", e, /* @__PURE__ */ s.jsx(ao, {}));
}
function Vr(e, t = "info") {
  re({ message: e, kind: t });
}
function Wr(e) {
  re({ kind: e });
}
function qr() {
  return $e.kind;
}
function Jr(e) {
  re({ dimensions: e });
}
function Yr(e) {
  re({ defaultPack: e });
}
function Zr(e) {
  re({ fontCount: e });
}
function Qr(e) {
  re({ update: e });
}
function Xr(e) {
  $e.agents !== e && re({ agents: e });
}
function ei(e) {
  re({ consentVisible: e });
}
function ti(e) {
  re({ banner: e });
}
function ni(e, t) {
  Et = e, St = t, kt?.({ icon: e, key: t });
}
function oo(e) {
  Q("save-indicator", e, /* @__PURE__ */ s.jsx(to, {}));
}
const De = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ro() {
  return se(), /* @__PURE__ */ s.jsx(s.Fragment, { children: /* @__PURE__ */ s.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": f("canvas.label"), children: [
    /* @__PURE__ */ s.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ s.jsx("div", { id: "overlay" })
  ] }) });
}
let _n = !1;
const Dt = /* @__PURE__ */ new Set();
function ai(e) {
  _n = e;
  for (const t of Dt) t();
}
function io(e) {
  return Dt.add(e), () => {
    Dt.delete(e);
  };
}
function co() {
  se();
  const e = d.useSyncExternalStore(io, () => _n), t = `${f(e ? "panels.showAll" : "panels.hideAll")} (${zn("panels.toggle")})`;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": f("canvas.zoomLabel"), children: [
      /* @__PURE__ */ s.jsxs(
        N,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: f("editor.canvasSizeBackground"),
          "aria-label": f("editor.canvasSizeBackground"),
          children: [
            De("ph-frame-corners"),
            /* @__PURE__ */ s.jsx(so, {})
          ]
        }
      ),
      /* @__PURE__ */ s.jsx($, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: f("canvas.zoomOut"), "aria-label": f("canvas.zoomOut"), children: De("ph-minus") }),
      /* @__PURE__ */ s.jsx(N, { id: "zoom-value", type: "button", title: f("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: f("canvas.zoomFit") }),
      /* @__PURE__ */ s.jsx($, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: f("canvas.zoomIn"), "aria-label": f("canvas.zoomIn"), children: De("ph-plus") }),
      /* @__PURE__ */ s.jsx(N, { id: "zoom-100", type: "button", title: f("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ s.jsx($, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: f("canvas.zoomFitButton"), "aria-label": f("canvas.zoomFitButton"), children: De("ph-corners-out") }),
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
          children: De(e ? "ph-eye-slash" : "ph-eye")
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      De("ph-hand-grabbing"),
      /* @__PURE__ */ s.jsx("span", { children: f("canvas.panHint") })
    ] })
  ] });
}
function lo(e) {
  Q("canvas-surface", e, /* @__PURE__ */ s.jsx(ro, {}));
}
function uo(e) {
  Q("canvas-controls", e, /* @__PURE__ */ s.jsx(co, {}));
}
const po = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], fo = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let Qe = !1, At = null;
function si(e) {
  Qe = e, At?.(e);
}
function oi() {
  return Qe;
}
function ho() {
  se();
  const [e, t] = d.useState(Qe);
  return d.useEffect(() => (At = t, t(Qe), () => {
    At = null;
  }), []), /* @__PURE__ */ s.jsxs(fa, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ s.jsx(K, { component: "strong", children: f("position.title") }),
      /* @__PURE__ */ s.jsx($, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: f("position.close"), "aria-label": f("position.close"), children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(K, { component: "h3", children: f("position.alignCanvas") }),
      /* @__PURE__ */ s.jsx("div", { className: "anchor-grid", children: po.map(([n, a, o]) => /* @__PURE__ */ s.jsx(
        $,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: f(o),
          "aria-label": f(o),
          children: /* @__PURE__ */ s.jsx("i", { className: `ph ${a}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(K, { component: "h3", children: f("position.alignSelection") }),
      /* @__PURE__ */ s.jsx("div", { className: "popover-actions", children: fo.map(([n, a]) => /* @__PURE__ */ s.jsx(N, { type: "button", variant: "default", "data-layout": n, children: f(a) }, n)) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(K, { component: "h3", children: f("position.distribute") }),
      /* @__PURE__ */ s.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ s.jsxs(N, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          f("position.horizontal")
        ] }),
        /* @__PURE__ */ s.jsxs(N, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          f("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(K, { component: "h3", children: f("position.size") }),
      /* @__PURE__ */ s.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function mo(e) {
  Q("position-popover", e, /* @__PURE__ */ s.jsx(ho, {}));
}
const Hn = document.getElementById("mantine-root");
if (!(Hn instanceof HTMLElement)) throw new Error("Missing Mantine root");
const Gn = document.getElementById("canvas-surface-root");
if (!(Gn instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Kn = document.getElementById("canvas-controls-root");
if (!(Kn instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const Vn = document.getElementById("position-popover-root");
if (!(Vn instanceof HTMLElement)) throw new Error("Missing position popover mount");
ha(Hn);
ma(() => {
  Js(), lo(Gn), uo(Kn), mo(Vn);
});
const Wn = document.getElementById("save-state");
if (!(Wn instanceof HTMLElement)) throw new Error("Missing save indicator mount");
oo(Wn);
import("./chunk-app.js");
export {
  Wr as $,
  ae as A,
  cr as B,
  To as C,
  jr as D,
  vs as E,
  zs as F,
  Ys as G,
  Bn as H,
  In as I,
  Rn as J,
  Sr as K,
  Nr as L,
  Dr as M,
  Pr as N,
  pn as O,
  en as P,
  Ns as Q,
  er as R,
  $n as S,
  Rr as T,
  nr as U,
  ar as V,
  jo as W,
  xo as X,
  Mt as Y,
  Ao as Z,
  Go as _,
  Fe as a,
  Eo as a$,
  qr as a0,
  Gr as a1,
  Kr as a2,
  oi as a3,
  zr as a4,
  Ur as a5,
  ni as a6,
  Zr as a7,
  Yo as a8,
  wo as a9,
  or as aA,
  Tr as aB,
  Po as aC,
  Ar as aD,
  Cr as aE,
  Fr as aF,
  Ir as aG,
  kr as aH,
  Qo as aI,
  Mo as aJ,
  Xo as aK,
  Fo as aL,
  Io as aM,
  si as aN,
  _o as aO,
  zo as aP,
  Lo as aQ,
  Lr as aR,
  $r as aS,
  Oo as aT,
  Xs as aU,
  _r as aV,
  Wo as aW,
  Vo as aX,
  Xr as aY,
  Ho as aZ,
  pr as a_,
  Vr as aa,
  ai as ab,
  zn as ac,
  ko as ad,
  Hr as ae,
  Qr as af,
  ei as ag,
  ti as ah,
  $o as ai,
  tr as aj,
  So as ak,
  Mr as al,
  Jr as am,
  Zs as an,
  Or as ao,
  sr as ap,
  ir as aq,
  rr as ar,
  Ro as as,
  gt as at,
  wr as au,
  Do as av,
  vo as aw,
  Co as ax,
  Bo as ay,
  Er as az,
  Je as b,
  Br as b0,
  Rs as b1,
  No as b2,
  ba as c,
  Ko as d,
  ur as e,
  Uo as f,
  Pt as g,
  Fn as h,
  ya as i,
  fr as j,
  mr as k,
  br as l,
  va as m,
  hr as n,
  xr as o,
  Yr as p,
  gr as q,
  yr as r,
  vr as s,
  qo as t,
  bo as u,
  xs as v,
  Jo as w,
  lr as x,
  Zo as y,
  dr as z
};
