import { r as d, p as on, u as he, a as Xe, j as s, B as et, c as Ct, l as rn, n as ta, o as na, f as ze, q as aa, t as sa, v as oa, T as W, d as ra, w as ia, x as ca, L as la, b as da, i as de, k as N, m as Q, U as cn, A as z, G as ua, P as pa, s as fa, y as ha } from "./chunk-mantine-root.js";
import { t as h, formatNumber as Bt, formatCount as ma } from "./i18n.js";
function ga(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== d.Fragment : !1;
}
function ya(e) {
  const t = d.createContext(null);
  return [t, () => {
    const a = d.use(t);
    if (a === null) throw new Error(e);
    return a;
  }];
}
const ba = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function At(e) {
  return ba[e];
}
function _t(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Je(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function xa(...e) {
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
function go(...e) {
  return d.useCallback(xa(...e), e);
}
function va(e = !1, t = {}) {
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
const ja = { zIndex: At("modal") }, dn = Ct((e, { gradient: t, color: n, backgroundOpacity: a, blur: o, radius: i, zIndex: r }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || a !== void 0) && na(n || "#000", a ?? 0.6) || void 0,
  "--overlay-filter": o ? `blur(${ta(o)})` : void 0,
  "--overlay-radius": i === void 0 ? void 0 : rn(i),
  "--overlay-z-index": r?.toString()
} })), Re = on((e) => {
  const t = he("Overlay", ja, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, fixed: u, center: f, children: p, radius: x, zIndex: b, gradient: v, blur: w, color: E, backgroundOpacity: I, mod: P, attributes: $, ..._ } = t, R = Xe({
    name: "Overlay",
    props: t,
    classes: ln,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: $,
    vars: l,
    varsResolver: dn
  });
  return /* @__PURE__ */ s.jsx(et, {
    ...R("root"),
    mod: [{
      center: f,
      fixed: u
    }, P],
    ..._,
    children: p
  });
});
Re.classes = ln;
Re.varsResolver = dn;
Re.displayName = "@mantine/core/Overlay";
function ut(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let Ne = null;
function wa({ target: e, reuseTargetNode: t, ...n }) {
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
const Ea = { reuseTargetNode: !0 }, un = ze((e) => {
  const { children: t, target: n, reuseTargetNode: a, ref: o, ...i } = he("Portal", Ea, e), [r, l] = d.useState(!1), u = d.useRef(null);
  return aa(() => (l(!0), u.current = wa({
    target: n,
    reuseTargetNode: a,
    ...i
  }), Je(o, u.current), !n && !a && u.current && document.body.appendChild(u.current), () => {
    !n && !a && u.current && document.body.removeChild(u.current);
  }), [n]), !r || !u.current ? null : sa.createPortal(/* @__PURE__ */ s.jsx(s.Fragment, { children: t }), u.current);
});
un.displayName = "@mantine/core/Portal";
const pn = ze(({ withinPortal: e = !0, children: t, ...n }) => oa() === "test" || !e ? /* @__PURE__ */ s.jsx(s.Fragment, { children: t }) : /* @__PURE__ */ s.jsx(un, {
  ...n,
  children: t
}));
pn.displayName = "@mantine/core/OptionalPortal";
var fn = { root: "m_849cf0da" };
const Sa = { underline: "hover" }, Ye = on((e) => {
  const { underline: t, className: n, unstyled: a, mod: o, ...i } = he("Anchor", Sa, e);
  return /* @__PURE__ */ s.jsx(W, {
    component: "a",
    className: ra({ [fn.root]: !a }, n),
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
  zIndex: At("overlay")
}, mn = Ct((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), tt = ze((e) => {
  const t = he("LoadingOverlay", Ht, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, transitionProps: u, loaderProps: f, overlayProps: p, visible: x, zIndex: b, attributes: v, onEnter: w, onEntered: E, onExit: I, onExited: P, ...$ } = t, _ = ia(), R = Xe({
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
  }), C = {
    ...Ht.overlayProps,
    ...p
  };
  return /* @__PURE__ */ s.jsx(ca, {
    transition: "fade",
    ...u,
    mounted: !!x,
    onEnter: w,
    onEntered: E,
    onExit: I,
    onExited: P,
    children: (D) => /* @__PURE__ */ s.jsxs(et, {
      ...R("root", { style: D }),
      ...$,
      children: [
        /* @__PURE__ */ s.jsx(la, {
          unstyled: r,
          ...f,
          ...R("loader", {
            className: f?.className,
            style: f?.style
          })
        }),
        /* @__PURE__ */ s.jsx(Re, {
          ...C,
          ...R("overlay", {
            className: C?.className,
            style: C?.style
          }),
          darkHidden: !0,
          unstyled: r,
          color: p?.color || _.white
        }),
        /* @__PURE__ */ s.jsx(Re, {
          ...C,
          ...R("overlay", {
            className: C?.className,
            style: C?.style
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
const [Na, Da] = ya("Dropzone component was not found in tree");
function It(e) {
  const t = (n) => {
    const { children: a, ...o } = he(`Dropzone${_t(e)}`, {}, n), i = Da(), r = ga(a) ? a : /* @__PURE__ */ s.jsx("span", { children: a });
    return i[e] ? d.cloneElement(r, o) : null;
  };
  return t.displayName = `@mantine/dropzone/${_t(e)}`, t;
}
const ka = It("accept"), Pa = It("reject"), Ca = It("idle");
var Fe = {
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
var Aa = class extends Error {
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
function Ia(e, t = gn) {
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
const Ra = [".DS_Store", "Thumbs.db"];
async function Fa(e, { mimeTypes: t = gn } = {}) {
  return (await Ta(e)).map((n) => n instanceof File ? Ia(n, t) : n);
}
async function Ta(e) {
  return Te(e) && yn(e.dataTransfer) ? La(e.dataTransfer, e.type) : Oa(e) ? Ua(e.clipboardData) : Ma(e) ? $a(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? za(e) : [];
}
function yn(e) {
  return Te(e);
}
function Oa(e) {
  return Te(e) && yn(e.clipboardData);
}
function Ma(e) {
  return Te(e) && Te(e.target);
}
function Te(e) {
  return typeof e == "object" && e !== null;
}
function $a(e) {
  return Ze(e.target.files).map((t) => fe(t));
}
async function za(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => fe(t));
}
async function La(e, t) {
  const n = Ze(e.items).filter((a) => a.kind === "file");
  return t !== "drop" ? n : bn(xn(await Promise.all(n.map(Ba))));
}
function Ua(e) {
  const t = Ze(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return bn((t.length > 0 ? t : Ze(e.files)).map((n) => fe(n)));
}
function bn(e) {
  return e.filter((t) => Ra.indexOf(t.name) === -1);
}
function Ze(e) {
  return e === null ? [] : Array.from(e);
}
async function Ba(e) {
  if (typeof e.webkitGetAsEntry != "function") return Wt(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await vn(e);
    return n?.kind === "directory" ? jn(n, `/${n.name}`) : wn(t);
  }
  return Wt(e, t);
}
function xn(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...xn(n)) : t.push(n);
  return t;
}
async function Wt(e, t) {
  const n = e.getAsFile(), a = await vn(e);
  if (a != null) {
    const o = n ?? await a.getFile();
    return o.handle = a, fe(o);
  }
  if (!n) throw new Aa(e);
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
async function _a(e) {
  return e.isDirectory ? wn(e) : Ha(e);
}
function wn(e) {
  const t = e.createReader();
  return new Promise((n, a) => {
    const o = [];
    function i() {
      t.readEntries(async (r) => {
        if (r.length) {
          const l = Promise.all(r.map(_a));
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
async function Ha(e) {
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
const Ga = typeof pt == "function" ? pt : pt.default, Wa = "file-invalid-type", qa = "file-too-large", Ka = "file-too-small", Va = "too-many-files";
function Ja(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Wa,
    message: `File type must be ${n}`
  };
}
const qt = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function En(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < qt.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${qt[n]}`;
}
function Kt(e) {
  return {
    code: qa,
    message: `File is larger than ${En(e)}`
  };
}
function Vt(e) {
  return {
    code: Ka,
    message: `File is smaller than ${En(e)}`
  };
}
const Sn = {
  code: Va,
  message: "Too many files"
};
function Ya(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function Nn(e, t) {
  const n = e.type === "application/x-moz-file" || Ga(e, t ?? "") || Ya(e);
  return [n, n ? null : Ja(t)];
}
function Dn(e, t, n) {
  if (B(e.size))
    if (B(t) && B(n)) {
      if (e.size > n) return [!1, Kt(n)];
      if (e.size < t) return [!1, Vt(t)];
    } else {
      if (B(t) && e.size < t) return [!1, Vt(t)];
      if (B(n) && e.size > n) return [!1, Kt(n)];
    }
  return [!0, null];
}
function B(e) {
  return e != null;
}
function Za(e) {
  return e != null && typeof e.then == "function";
}
function Qa({ files: e, accept: t, minSize: n, maxSize: a, multiple: o, maxFiles: i = 0, validator: r, getErrorMessage: l }) {
  const u = [], f = [], p = (b, v) => l && typeof File < "u" && v instanceof File ? {
    ...b,
    message: l(b, v)
  } : b;
  e.forEach((b) => {
    const [v, w] = Nn(b, t), [E, I] = Dn(b, n, a);
    v && E ? u.push(b) : f.push({
      file: b,
      errors: [w, I].filter((P) => P != null).map((P) => p(P, b))
    });
  });
  const x = o ? i >= 1 ? i : Number.POSITIVE_INFINITY : 1;
  return u.length > x && u.slice(x).forEach((b) => {
    f.push({
      file: b,
      errors: [p(Sn, b)]
    });
  }), f.length > 0 ? {
    verdict: "reject",
    rejections: f
  } : {
    verdict: r ? "unknown" : "accept",
    rejections: f
  };
}
function Ie(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function De(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Xa) : !!e.target && !!e.target.files;
}
function Xa(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Jt(e) {
  e.preventDefault();
}
function es(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function ts(e) {
  return e.indexOf("Edge/") !== -1;
}
function ns(e = window.navigator.userAgent) {
  return es(e) || ts(e);
}
function G(...e) {
  return (t, ...n) => e.some((a) => (!Ie(t) && a && a(t, ...n), Ie(t)));
}
function as() {
  return "showOpenFilePicker" in window;
}
function Oe(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function kn(e) {
  if (B(e))
    return Array.isArray(e) ? e.filter((t) => B(t) && B(t.accept)) : [{ accept: e }];
}
function ss(e) {
  const t = [], n = Object.keys(e);
  for (const a of Object.values(e)) for (const o of Oe(a)) t.includes(o) || t.push(o);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function os(e) {
  const t = kn(e);
  if (!B(t)) return;
  const n = {};
  for (const a of t) for (const [o, i] of Object.entries(a.accept)) {
    const r = n[o] ?? (n[o] = []);
    for (const l of Oe(i)) r.includes(l) || r.push(l);
  }
  return n;
}
function rs(e) {
  const t = kn(e);
  if (!B(t)) return;
  const n = t.map((a) => {
    const o = Object.entries(a.accept).filter(([i, r]) => {
      let l = !0;
      return Pn(i) || (console.warn(`Skipped "${i}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), l = !1), (!(Array.isArray(r) || typeof r == "string") || !Oe(r).every(ht)) && (console.warn(`Skipped "${i}" because an invalid file extension was provided.`), l = !1), l;
    }).reduce((i, [r, l]) => (i[r] = Oe(l), i), {});
    return {
      description: B(a.description) && a.description !== "" ? a.description : ss(o),
      accept: o
    };
  }).filter((a) => Object.keys(a.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Yt(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (B(e)) return Object.entries(e).reduce((n, [a, o]) => {
    const i = Oe(o);
    return t && ds(a) && i.some(ht) ? n.push(...i) : n.push(a, ...i), n;
  }, []).filter((n) => Pn(n) || ht(n)).join(",");
}
function is(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function cs(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function ls(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Pn(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function ds(e) {
  return e.endsWith("/*");
}
function ht(e) {
  return /^.*\.[\w]+$/.test(e);
}
const us = d.forwardRef(({ children: e, ...t }, n) => {
  const { open: a, ...o } = Cn(t);
  return d.useImperativeHandle(n, () => ({ open: a }), [a]), /* @__PURE__ */ s.jsx(s.Fragment, { children: e?.({
    ...o,
    open: a
  }) });
});
us.displayName = "Dropzone";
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
  const { accept: t, disabled: n = !1, getFilesFromEvent: a = Fa, maxSize: o = Number.POSITIVE_INFINITY, minSize: i = 0, multiple: r = !0, maxFiles: l = 0, onDragEnter: u, onDragLeave: f, onDragOver: p, onDrop: x, onDropAccepted: b, onDropRejected: v, onFileDialogCancel: w, onFileDialogOpen: E, useFsAccessApi: I = !1, autoFocus: P = !1, preventDropOnDocument: $ = !0, noClick: _ = !1, noKeyboard: R = !1, noDrag: C = !1, noDragEventsBubbling: D = !1, noPaste: me = !1, onError: X, validator: K, getErrorMessage: V } = e, T = d.useMemo(() => os(t), [t]), ge = d.useMemo(() => Yt(T), [T]), Pe = d.useMemo(() => Yt(T, { omitWildcardMimeTypesWithExtensions: !0 }), [T]), Le = d.useMemo(() => rs(t), [t]), Ce = d.useMemo(() => typeof E == "function" ? E : Zt, [E]), ye = d.useMemo(() => typeof w == "function" ? w : Zt, [w]), k = d.useRef(null), O = d.useRef(null), [ot, j] = d.useReducer(ps, mt), { isFocused: rt, isFileDialogActive: be } = ot, xe = d.useRef(be);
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
  }, []), ue = d.useRef(typeof window < "u" && window.isSecureContext && I && as()), Be = () => {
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
    k.current && c.target && k.current.contains(c.target) && c.defaultPrevented || (c.preventDefault(), ie.current = []);
  };
  d.useEffect(() => ($ && (document.addEventListener("dragover", Jt, !1), document.addEventListener("drop", _e, !1)), () => {
    $ && (document.removeEventListener("dragover", Jt), document.removeEventListener("drop", _e));
  }), [k, $]), d.useEffect(() => {
    const c = (J) => {
      J.target && (ee.current = [...ee.current, J.target]), De(J) && j({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, m = (J) => {
      ee.current = ee.current.filter((ce) => ce !== J.target && ce !== null), !(ee.current.length > 0) && j({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, g = () => {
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
    return document.addEventListener("dragenter", c, !1), document.addEventListener("dragleave", m, !1), document.addEventListener("dragend", g, !1), document.addEventListener("drop", H, !1), () => {
      document.removeEventListener("dragenter", c), document.removeEventListener("dragleave", m), document.removeEventListener("dragend", g), document.removeEventListener("drop", H);
    };
  }, [k]), d.useEffect(() => (!n && P && k.current && k.current.focus(), () => {
  }), [
    k,
    P,
    n
  ]);
  const M = d.useCallback((c) => {
    X ? X(c) : console.error(c);
  }, [X]), He = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Ae(c), !xe.current && (ie.current = [...ie.current, c.target], De(c) && Promise.resolve(a(c)).then((m) => {
      if (Ie(c) && !D) return;
      const g = m.length > 0 ? Qa({
        files: m,
        accept: ge,
        minSize: i,
        maxSize: o,
        multiple: r,
        maxFiles: l,
        validator: K,
        getErrorMessage: V
      }) : null;
      j({
        isDragAccept: g?.verdict === "accept",
        isDragReject: g?.verdict === "reject",
        isDragUnknown: g?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: g?.rejections ?? [],
        type: "setDraggedFiles"
      }), u && u(c);
    }).catch((m) => M(m)));
  }, [
    a,
    u,
    M,
    D,
    ge,
    i,
    o,
    r,
    l,
    K,
    V
  ]), ve = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Ae(c), xe.current) return !1;
    const m = De(c);
    if (m && c.dataTransfer) try {
      c.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return m && p && p(c), !1;
  }, [p, D]), je = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Ae(c);
    const m = ie.current.filter((H) => k.current?.contains(H)), g = m.indexOf(c.target);
    g !== -1 && m.splice(g, 1), ie.current = m, !(m.length > 0) && (j({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), De(c) && f && f(c));
  }, [
    k,
    f,
    D
  ]), te = d.useCallback(async (c, m, g) => {
    const H = (S, F) => V ? {
      ...S,
      message: V(S, F)
    } : S, J = (S) => {
      const F = [], Y = [];
      S.forEach(({ file: Z, accepted: Zn, acceptError: Qn, sizeMatch: Xn, sizeError: ea, customErrors: ct }) => {
        if (Zn && Xn && !ct) F.push(Z);
        else {
          let lt = [Qn, ea];
          ct && (lt = lt.concat(ct)), Y.push({
            file: Z,
            errors: lt.filter((dt) => dt != null).map((dt) => H(dt, Z))
          });
        }
      });
      const Se = r ? l >= 1 ? l : Number.POSITIVE_INFINITY : 1;
      F.length > Se && F.splice(Se).forEach((Z) => {
        Y.push({
          file: Z,
          errors: [H(Sn, Z)]
        });
      }), j({
        acceptedFiles: F,
        fileRejections: Y,
        type: "setFiles"
      }), x && x(F, Y, m), Y.length > 0 && v && v(Y, m), F.length > 0 && b && b(F, m);
    }, ce = c.map((S) => {
      const [F, Y] = Nn(S, Pe), [Se, Z] = Dn(S, i, o);
      return {
        file: S,
        accepted: F,
        acceptError: Y,
        sizeMatch: Se,
        sizeError: Z,
        customErrors: K ? K(S) : null
      };
    });
    if (!ce.some(({ customErrors: S }) => Za(S))) {
      J(ce);
      return;
    }
    let qe;
    try {
      qe = await Promise.all(ce.map(async ({ customErrors: S, ...F }) => ({
        ...F,
        customErrors: await S
      })));
    } catch (S) {
      g.aborted || (U(g), M(S));
      return;
    }
    g.aborted || J(qe);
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
    K,
    V,
    M,
    U
  ]), we = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Ae(c), ie.current = [], !(xe.current && c.dataTransfer) && (j({ type: "reset" }), De(c))) {
      const m = re();
      Promise.resolve(a(c)).then((g) => {
        if (!m.aborted) {
          if (Ie(c) && !D) {
            U(m);
            return;
          }
          return te(g, c, m);
        }
      }).catch((g) => {
        m.aborted || (U(m), M(g));
      });
    }
  }, [
    a,
    te,
    M,
    D,
    re,
    U
  ]), Ge = d.useCallback((c) => {
    if (!De(c)) return;
    c.preventDefault(), c.persist?.(), Ae(c);
    const m = re();
    Promise.resolve(a(c)).then((g) => {
      if (!m.aborted) {
        if (Ie(c) && !D) {
          U(m);
          return;
        }
        return te(g, c, m);
      }
    }).catch((g) => {
      m.aborted || (U(m), M(g));
    });
  }, [
    a,
    te,
    M,
    D,
    re,
    U
  ]), Ee = d.useCallback(() => {
    if (ue.current) {
      j({ type: "openDialog" }), Ce();
      const c = {
        multiple: r,
        types: Le
      };
      let m;
      window.showOpenFilePicker(c).then((g) => (m = re(), a(g))).then((g) => {
        if (j({ type: "closeDialog" }), !m.aborted)
          return te(g, null, m);
      }).catch((g) => {
        m && U(m), is(g) ? (ye(g), j({ type: "closeDialog" })) : cs(g) || ls(g) ? (ue.current = !1, O.current ? (O.current.value = "", O.current.click()) : M(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : M(g);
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
  ]), $t = d.useCallback((c) => {
    k.current?.isEqualNode(c.target) && (c.key === " " || c.key === "Enter" || c.keyCode === 32 || c.keyCode === 13) && (c.preventDefault(), Ee());
  }, [k, Ee]), zt = d.useCallback(() => {
    j({ type: "focus" });
  }, []), Lt = d.useCallback(() => {
    j({ type: "blur" });
  }, []), Ut = d.useCallback(() => {
    _ || (ns() ? setTimeout(Ee, 0) : Ee());
  }, [_, Ee]), pe = (c) => n ? null : c, it = (c) => R ? null : pe(c), We = (c) => C ? null : pe(c), Kn = (c) => me ? null : pe(c), Ae = (c) => {
    D && c.stopPropagation();
  }, Vn = d.useMemo(() => ({ refKey: c = "ref", role: m, onKeyDown: g, onFocus: H, onBlur: J, onClick: ce, onDragEnter: qe, onDragOver: S, onDragLeave: F, onDrop: Y, onPaste: Se, ...Z } = {}) => ({
    onKeyDown: it(G(g, $t)),
    onFocus: it(G(H, zt)),
    onBlur: it(G(J, Lt)),
    onClick: pe(G(ce, Ut)),
    onDragEnter: We(G(qe, He)),
    onDragOver: We(G(S, ve)),
    onDragLeave: We(G(F, je)),
    onDrop: We(G(Y, we)),
    onPaste: Kn(G(Se, Ge)),
    role: typeof m == "string" && m !== "" ? m : "presentation",
    [c]: k,
    ...!n && !R ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Z
  }), [
    k,
    $t,
    zt,
    Lt,
    Ut,
    He,
    ve,
    je,
    we,
    Ge,
    R,
    C,
    me,
    n
  ]), Jn = d.useCallback((c) => {
    c.stopPropagation();
  }, []), Yn = d.useMemo(() => ({ refKey: c = "ref", onChange: m, onClick: g, ...H } = {}) => ({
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
    onChange: pe(G(m, we)),
    onClick: pe(G(g, Jn)),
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
    getRootProps: Vn,
    getInputProps: Yn,
    rootRef: k,
    inputRef: O,
    open: pe(Ee)
  };
}
function ps(e, t) {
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
function fs(e) {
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
function hs(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? fs(n) : n);
}
const ms = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, An = Ct((e, { radius: t, variant: n, acceptColor: a, rejectColor: o }) => {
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
}), se = ze((e) => {
  const t = he("Dropzone", ms, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, radius: u, disabled: f, loading: p, multiple: x, maxSize: b, accept: v, children: w, onDropAny: E, onDrop: I, onReject: P, openRef: $, name: _, maxFiles: R, autoFocus: C, activateOnClick: D, activateOnDrag: me, dragEventsBubbling: X, activateOnKeyboard: K, onDragEnter: V, onDragLeave: T, onDragOver: ge, onFileDialogCancel: Pe, onFileDialogOpen: Le, preventDropOnDocument: Ce, useFsAccessApi: ye, getFilesFromEvent: k, validator: O, rejectColor: ot, acceptColor: j, enablePointerEvents: rt, loaderProps: be, inputProps: xe, mod: Ue, attributes: re, ...U } = t, ue = Xe({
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
    varsResolver: An
  }), { getRootProps: Be, getInputProps: ie, isDragAccept: ee, isDragReject: _e, isDragActive: M, open: He } = Cn({
    onDrop: E,
    onDropAccepted: I,
    onDropRejected: P,
    disabled: f || p,
    accept: Array.isArray(v) ? v.reduce((we, Ge) => ({
      ...we,
      [Ge]: []
    }), {}) : v,
    multiple: x,
    maxSize: b,
    maxFiles: R,
    autoFocus: C,
    noClick: !D,
    noDrag: !me,
    noDragEventsBubbling: !X,
    noKeyboard: !K,
    onDragEnter: V,
    onDragLeave: T,
    onDragOver: ge,
    onFileDialogCancel: Pe,
    onFileDialogOpen: Le,
    preventDropOnDocument: Ce,
    useFsAccessApi: ye,
    validator: O,
    ...k ? { getFilesFromEvent: hs(k) } : null
  });
  Je($, He);
  const ve = M && ee, je = M && _e, te = !ve && !je;
  return /* @__PURE__ */ s.jsx(Na, {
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
        disabled: f,
        loading: p,
        "activate-on-click": D
      }, Ue],
      children: [
        /* @__PURE__ */ s.jsx(tt, {
          visible: p,
          overlayProps: { radius: u },
          unstyled: r,
          loaderProps: be
        }),
        /* @__PURE__ */ s.jsx("input", {
          ...ie(xe),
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
se.classes = Fe;
se.varsResolver = An;
se.displayName = "@mantine/dropzone/Dropzone";
se.Accept = ka;
se.Idle = Ca;
se.Reject = Pa;
const gs = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: At("max"),
  withinPortal: !0
}, Rt = ze((e) => {
  const t = he("DropzoneFullScreen", gs, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, active: u, onDrop: f, onReject: p, zIndex: x, withinPortal: b, portalProps: v, attributes: w, mod: E, ...I } = t, P = Xe({
    name: "DropzoneFullScreen",
    classes: Fe,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: w,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: $, resolvedStyles: _ } = da({
    classNames: n,
    styles: i,
    props: t
  }), [R, C] = d.useState(0), [D, { open: me, close: X }] = va(!1), K = (T) => {
    T.dataTransfer?.types.includes("Files") && (C((ge) => ge + 1), me());
  }, V = () => {
    C((T) => T - 1);
  };
  return d.useEffect(() => {
    R === 0 && X();
  }, [R]), d.useEffect(() => {
    if (u)
      return document.addEventListener("dragenter", K, !1), document.addEventListener("dragleave", V, !1), () => {
        document.removeEventListener("dragenter", K, !1), document.removeEventListener("dragleave", V, !1);
      };
  }, [u]), /* @__PURE__ */ s.jsx(pn, {
    ...v,
    withinPortal: b,
    children: /* @__PURE__ */ s.jsx(et, {
      ...P("fullScreen", { style: {
        opacity: D ? 1 : 0,
        pointerEvents: D ? "all" : "none",
        zIndex: x
      } }),
      children: /* @__PURE__ */ s.jsx(se, {
        activateOnClick: !1,
        ...I,
        classNames: $,
        styles: _,
        unstyled: r,
        className: Fe.dropzone,
        onDrop: (T) => {
          f?.(T), X(), C(0);
        },
        onReject: (T) => {
          p?.(T), X(), C(0);
        }
      })
    })
  });
});
Rt.classes = Fe;
Rt.displayName = "@mantine/dropzone/DropzoneFullScreen";
se.FullScreen = Rt;
const ys = se;
function nt() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function In(e) {
  return e.layers ?? [];
}
function bs(e) {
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
async function y(e, t) {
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
async function yo(e = "", t = 200, n = {}) {
  const a = new URLSearchParams({ limit: String(t) });
  e && a.set("query", e), n.sort && a.set("sort", n.sort), n.templatesOnly && a.set("templatesOnly", "true");
  const o = await y(
    `/api/projects?${a.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: o.projects, unreadable: o.unreadable ?? [] };
}
async function bo(e) {
  return y(`/api/projects/${encodeURIComponent(e)}`);
}
function xs(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function xo(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${xs(e.id)}?view=gallery`;
}
async function vo(e, t, n, a, o) {
  return y("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: a, name: o })
  });
}
async function jo(e, t) {
  return y(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function wo(e, t) {
  return y(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Eo(e) {
  return y(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function So(e) {
  return y(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function No(e, t) {
  return (await y(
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
async function Do() {
  return at("/api/open-tabs", void 0, { projects: [], active: null });
}
async function ko(e) {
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
async function Co(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return y(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Ao(e, t, n, a = !1) {
  return y(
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
  return y(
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
const Ro = ["bar", "column", "line", "area", "pie", "donut", "scatter"], vs = ["chart", "table", "qr"], js = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Fo(e, t, n) {
  return y(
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
async function To(e, t, n, a) {
  return y(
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
function Oo(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of vs) {
    const a = t[js[n]];
    if (a && typeof a == "object" && !Array.isArray(a)) {
      const o = a.spec;
      if (o && typeof o == "object" && !Array.isArray(o))
        return { kind: n, spec: o };
    }
  }
  return null;
}
async function Mo(e, t) {
  return y(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...t })
  });
}
async function $o(e) {
  return y(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function zo(e, t, n, a = {}) {
  const o = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print"])
    a[i] !== void 0 && (o[i] = a[i]);
  return y(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(o)
  });
}
async function Lo() {
  const e = await at("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Uo(e) {
  return y(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Bo() {
  await y("/api/shutdown", { method: "POST" });
}
async function _o() {
  return y("/api/version");
}
async function Ho() {
  return y("/api/agent-access");
}
async function Go() {
  return y("/api/agent-sessions");
}
async function Wo() {
  return y("/api/activity", { cache: "no-store" });
}
async function qo() {
  return y("/api/update-status");
}
async function Ko(e) {
  return y("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function Vo(e, t) {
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
const Jo = ["fill", "contain", "cover"], Yo = 8;
function Zo(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function Qo(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const Xo = [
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
], er = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function tr(e) {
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
function nr(e) {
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
async function ar(e) {
  return (await y(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function sr(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function or(e, t) {
  return (await y(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function rr(e) {
  return y(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function ir(e, t, n = 1, a) {
  return y(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: a })
    }
  );
}
function cr(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function lr() {
  return (await y("/api/fonts")).families;
}
function dr(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function ur() {
  return (await y(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function pr() {
  const e = await y("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function fr(e) {
  return y(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function hr(e) {
  return y(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function mr() {
  return y("/api/fonts/catalogue");
}
async function gr(e) {
  return y("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function yr(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function br(e, t) {
  return URL.createObjectURL(await Rn(e, t));
}
function xr(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function Rn(e, t) {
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
async function vr(e, t, n) {
  const a = new URLSearchParams({ id: t, width: String(n) });
  return y(
    `/api/projects/${encodeURIComponent(e)}/text-layout?${a.toString()}`
  );
}
function Fn(e, t = null, n = 0, a = []) {
  for (const o of e)
    a.push({ layer: o, parent: t, depth: n }), o.type === "group" && Fn(o.children ?? [], o.id, n + 1, a);
  return a;
}
function jr(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function wr(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Qt = 56, Er = 60, ws = 2, Es = 350, Tn = 250, Xt = 240, ne = /* @__PURE__ */ new Map(), le = /* @__PURE__ */ new Map(), q = /* @__PURE__ */ new Map(), L = [], yt = /* @__PURE__ */ new Set(), st = /* @__PURE__ */ new Set();
let bt = 0, ft = null, Ft = 0, xt = 0, On = () => !0, Tt = () => !1;
function Sr(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function Nr(e) {
  On = e;
}
function Dr(e) {
  Tt = e;
}
function kr(e, t, n) {
  const a = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${a}
${JSON.stringify(e)}`;
}
function Pr(e, t, n) {
  const { width: a, height: o } = t.canvas, i = { only: [e.id], encode: "fast" }, r = e.transform;
  if (n && r && !r.rotation && r.width >= 0 && r.height >= 0 && r.width + r.height > 0) {
    const u = Math.max(r.width, r.height), f = Math.max(r.width, u / 6, 1), p = Math.max(r.height, u / 6, 1), x = Math.max(0, n.x + r.x - (f - r.width) / 2), b = Math.max(0, n.y + r.y - (p - r.height) / 2), v = Math.min(a, x + f), w = Math.min(o, b + p);
    if (v - x >= 1 && w - b >= 1) {
      const E = ($) => Math.round($ * 100) / 100, I = { x: E(x), y: E(b), w: E(v - x), h: E(w - b) }, P = Math.min(4, Qt / Math.max(I.w, I.h));
      return gt(t.project, t.version, Number(P.toFixed(4)), { ...i, region: I });
    }
  }
  const l = Math.min(1, Qt / Math.max(a, o, 1));
  return gt(t.project, t.version, Number(l.toFixed(4)), i);
}
function en(e) {
  return ne.get(e)?.image ?? null;
}
function Cr() {
  Ft = Date.now() + Es, xt += 1;
}
function Ar(e = null) {
  for (const [t, n] of ne) n.project !== e && ne.delete(t);
  for (const [t, n] of le) n !== e && le.delete(t);
  for (const [t, n] of q) n.project !== e && q.delete(t);
  for (let t = L.length - 1; t >= 0; t -= 1)
    L[t].project !== e && L.splice(t, 1);
}
async function Ir(e) {
  st.add(e);
  for (const [t, n] of ne) n.project === e && ne.delete(t);
  for (const [t, n] of le) n === e && le.delete(t);
  for (let t = L.length - 1; t >= 0; t -= 1)
    L[t].project === e && L.splice(t, 1);
  for (const [t, n] of q)
    if (n.project === e) {
      q.delete(t);
      for (const a of n.listeners) a(null);
    }
  await Promise.all([...yt].filter((t) => t.project === e).map((t) => t.done));
}
function Rr(e) {
  st.delete(e);
}
function Ss(e, t, n, a) {
  if (st.has(e) || le.has(t))
    return a(null), () => {
    };
  let o = q.get(t);
  o || (o = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, q.set(t, o), L.push(o)), o.url = n, o.listeners.add(a);
  const i = o;
  return Me(), () => {
    if (i.listeners.delete(a), i.listeners.size > 0 || q.get(t) !== i) return;
    q.delete(t);
    const r = L.indexOf(i);
    r >= 0 && L.splice(r, 1);
  };
}
function Me(e = 0) {
  ft === null && (ft = setTimeout(() => {
    ft = null, Ns();
  }, Math.max(e, Ft - Date.now(), 0)));
}
function Ns() {
  if (L.length !== 0) {
    if (Date.now() < Ft) {
      Me();
      return;
    }
    if (!On() || Tt()) {
      Me(Tn);
      return;
    }
    for (; bt < ws && L.length > 0; ) {
      const e = L.shift();
      Ds(e);
    }
  }
}
function tn(e) {
  L.push(e), Me(Tn);
}
function Ke(e, t) {
  q.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function Ds(e) {
  const t = st.has(e.project) ? null : e.url();
  if (t === null) {
    q.get(e.key) === e && Ke(e, null);
    return;
  }
  bt += 1;
  const n = xt;
  let a = null, o = !1;
  const i = (async () => {
    try {
      a = await ks(await Rn(t));
    } catch (l) {
      const u = l instanceof ae ? l.status : null;
      o = u !== null && u >= 400 && u < 500;
    }
  })(), r = { project: e.project, done: i };
  if (yt.add(r), await i, yt.delete(r), bt -= 1, Me(), q.get(e.key) === e)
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
      Ke(e, a);
    } else o ? (le.set(e.key, e.project), le.size > Xt && le.clear(), Ke(e, null)) : e.retried ? Ke(e, null) : (e.retried = !0, tn(e));
}
function ks(e) {
  return new Promise((t, n) => {
    const a = new FileReader();
    a.onload = () => t(String(a.result)), a.onerror = () => n(a.error ?? new Error("the thumbnail was not read")), a.readAsDataURL(e);
  });
}
let Ve = { project: null, document: null };
const vt = /* @__PURE__ */ new Set();
let Mn = null;
function Fr(e, t) {
  if (!(Ve.project === e && Ve.document === t)) {
    Ve = { project: e, document: t };
    for (const n of vt) n();
  }
}
function Tr(e) {
  Mn = e;
}
function Ps(e) {
  return vt.add(e), () => vt.delete(e);
}
const Cs = 192;
function As(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Bt(Math.round(e.width))} × ${Bt(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Is(e, t, n) {
  const a = t.canvas;
  for (const o of In(t)) {
    const i = o;
    if (i.type !== "image" && i.type !== "svg" || i.asset !== n.id || i.visible === !1) continue;
    const r = o.transform;
    if (r.rotation) continue;
    const l = Math.max(0, Math.floor(r.x)), u = Math.max(0, Math.floor(r.y)), f = Math.min(Math.floor(a.width), Math.ceil(r.x + r.width)) - l, p = Math.min(Math.floor(a.height), Math.ceil(r.y + r.height)) - u;
    if (f < 1 || p < 1) continue;
    const x = Math.min(1, Cs / Math.max(f, p)), b = gt(e, bs(t), Number(x.toFixed(4)), {
      only: [o.id],
      region: { x: l, y: u, w: f, h: p },
      encode: "fast"
    }), v = [e, "asset", n.hash, `${a.width}x${a.height}`, JSON.stringify(o)].join(`
`);
    return { url: b, key: v };
  }
  return null;
}
function Rs({ project: e, url: t, cacheKey: n, visible: a }) {
  const [o, i] = d.useState(() => en(n) ?? ""), r = d.useRef({ project: e, url: t });
  return r.current = { project: e, url: t }, d.useEffect(() => {
    const l = en(n);
    if (i(l ?? ""), !(l || !a || !r.current.url))
      return Ss(
        e,
        n,
        () => r.current.project === e ? r.current.url : null,
        (u) => i(u ?? "")
      );
  }, [n, e, a]), t && o ? /* @__PURE__ */ s.jsx("img", { className: "asset-thumb-image", src: o, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Fs() {
  const e = d.useSyncExternalStore(Ps, () => Ve);
  de();
  const t = d.useRef(null), [n, a] = d.useState(!1);
  d.useEffect(() => {
    const l = t.current;
    if (!l || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((f) => {
      a(f.some((p) => p.isIntersecting));
    });
    return u.observe(l), () => u.disconnect();
  }, []);
  const { project: o, document: i } = e, r = (i?.assets ?? []).filter((l) => l.mediaType.startsWith("image/"));
  return /* @__PURE__ */ s.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ s.jsx(W, { component: "h3", className: "add-group-title", children: h("assets.projectTitle") }),
    r.length === 0 || !o || !i ? /* @__PURE__ */ s.jsx("p", { className: "hint asset-empty", children: h("assets.empty") }) : /* @__PURE__ */ s.jsx("div", { className: "asset-grid", children: r.map((l) => {
      const u = Is(o, i, l), f = u?.url ?? null, p = u?.key ?? [o, "asset", l.hash].join(`
`), x = As(l);
      return /* @__PURE__ */ s.jsxs(
        N,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": l.id,
          title: x,
          "aria-label": h("assets.insert", { name: x }),
          onClick: () => Mn?.(l),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ s.jsx("i", { className: `ph ${l.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ s.jsx(Rs, { project: o, url: f, cacheKey: p, visible: n })
            ] }),
            /* @__PURE__ */ s.jsx("span", { className: "asset-thumb-name", children: x })
          ]
        },
        l.id
      );
    }) })
  ] });
}
let $n = null;
function Or(e) {
  $n = e;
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
}, Ts = {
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
function Os() {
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
    /* @__PURE__ */ s.jsx(z, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: A("ph-house") })
  ] });
}
function Ms() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ s.jsx(z, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: A("ph-plus") }),
      /* @__PURE__ */ s.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ s.jsxs(N, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: jt, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          A("ph-plus"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("span", { className: "topbar-spacer" }),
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
      /* @__PURE__ */ s.jsx(z, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: A("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ s.jsx(z, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: A("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ s.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ s.jsx(z, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: A("ph-gear-six") }),
      /* @__PURE__ */ s.jsxs(N, { id: "export", className: "button button-primary export-button", type: "button", styles: an, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        A("ph-export"),
        /* @__PURE__ */ s.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        A("ph-caret-down")
      ] })
    ] })
  ] });
}
const $s = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function zs() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    $s.map((e) => /* @__PURE__ */ s.jsxs(N, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: nn, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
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
function Ls({ kind: e }) {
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
const Us = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], Bs = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function _s() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ s.jsx(W, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ s.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ s.jsx(z, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: A("ph-x") })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ s.jsx("div", { className: "add-group text-preset-list", children: Bs.map((e) => /* @__PURE__ */ s.jsxs(N, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ s.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsx(W, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ s.jsx("div", { className: "shape-row", children: Us.map((e) => /* @__PURE__ */ s.jsxs(N, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ s.jsx(Ls, { kind: e.kind }) }),
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ s.jsx(Fs, {})
    ] }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsxs(
          ys,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Ts,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && $n?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = h("uploads.failed", { name: e[0].file.name }));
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
function Hs() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), a = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(a instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  Q("chrome-brand", e, /* @__PURE__ */ s.jsx(Os, {})), Q("chrome-header", t, /* @__PURE__ */ s.jsx(Ms, {})), Q("chrome-tools", n, /* @__PURE__ */ s.jsx(zs, {})), Q("chrome-add", a, /* @__PURE__ */ s.jsx(_s, {}));
}
let Ot = { agents: [], polling: !1, project: [], workspace: [] };
const wt = /* @__PURE__ */ new Set();
let zn;
function Mr(e) {
  zn = e;
}
function Gs() {
  return zn;
}
function Ws(e) {
  Ot = e;
  for (const t of wt) t();
}
function $r(e) {
  Ws({ ...Ot, agents: e });
}
function qs(e) {
  return wt.add(e), () => {
    wt.delete(e);
  };
}
function Ln(e) {
  const t = () => Ot[e];
  return d.useSyncExternalStore(qs, t, t);
}
function zr() {
  document.getElementById("home-activity-toggle")?.click();
}
let sn;
function Ks(e, t) {
  const n = Fn(In(e)), a = n.find(({ layer: f }) => f.id === t);
  if (!a) return null;
  const o = a.layer.transform;
  let i = o.x + o.width / 2, r = o.y + o.height / 2, l = o.rotation ?? 0, u = a.parent;
  for (; u; ) {
    const f = n.find(({ layer: E }) => E.id === u);
    if (!f) return null;
    const p = f.layer.transform, x = p.rotation ?? 0, b = x * Math.PI / 180, v = (i - p.width / 2) * (p.flipHorizontal ? -1 : 1), w = (r - p.height / 2) * (p.flipVertical ? -1 : 1);
    i = p.x + p.width / 2 + v * Math.cos(b) - w * Math.sin(b), r = p.y + p.height / 2 + v * Math.sin(b) + w * Math.cos(b), l = x + (!!p.flipHorizontal != !!p.flipVertical ? -l : l), u = f.parent;
  }
  return { x: i - o.width / 2, y: r - o.height / 2, width: o.width, height: o.height, angle: l };
}
function Lr(e, t, n) {
  const a = document.getElementById("overlay");
  if (!a) return;
  window.clearTimeout(sn);
  const o = () => a.querySelectorAll(".agent-edit, .agent-edit-box").forEach((u) => u.remove());
  if (o(), !e.length) return;
  const i = new Set(e);
  let r = !1;
  function l(u) {
    const f = document.createElement("span");
    if (f.className = "agent-edit", f.setAttribute("aria-hidden", "true"), !r) {
      const p = document.createElement("bdi");
      p.className = "agent-edit-label", p.textContent = t || h("activity.agent"), f.append(p), r = !0;
    }
    u.append(f);
  }
  for (const u of a.querySelectorAll(".layer-hitbox"))
    i.delete(u.dataset.id ?? "") && l(u);
  for (const u of i) {
    const f = Ks(n, u);
    if (!f) continue;
    const p = document.createElement("div");
    p.className = "agent-edit-box", p.dataset.id = u, p.style.left = `${f.x * 100 / n.canvas.width}%`, p.style.top = `${f.y * 100 / n.canvas.height}%`, p.style.width = `${f.width * 100 / n.canvas.width}%`, p.style.height = `${f.height * 100 / n.canvas.height}%`, p.style.transform = `rotate(${f.angle}deg)`, a.append(p), l(p);
  }
  r && (sn = window.setTimeout(o, 3e3));
}
let $e = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: h("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, Et = "ph-check-circle", St = "save.allChangesSaved";
const Nt = /* @__PURE__ */ new Set();
function oe(e) {
  $e = { ...$e, ...e };
  for (const t of Nt) t();
}
function Vs(e) {
  return Nt.add(e), () => {
    Nt.delete(e);
  };
}
function Mt() {
  return d.useSyncExternalStore(Vs, () => $e);
}
function Js() {
  de();
  const [e, t] = d.useState({ icon: Et, key: St });
  return d.useEffect(() => (Dt = t, t({ icon: Et, key: St }), () => {
    Dt = null;
  }), []), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: `ph ${e.icon}`, title: h(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "save-text", children: h(e.key) })
  ] });
}
let Dt = null;
function Ys({ onConsent: e, onDismiss: t }) {
  de();
  const n = Mt(), a = n.banner, o = Ln("polling");
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ s.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": h("updates.consentLabel"),
          children: [
            /* @__PURE__ */ s.jsx(W, { className: "notice-text", children: h("updates.consentQuestion") }),
            /* @__PURE__ */ s.jsxs(ua, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ s.jsx(
                N,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: h("updates.checkButton")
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
                  children: h("updates.dontCheckButton")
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
          "aria-label": h("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ s.jsx(W, { id: "update-banner-text", className: "notice-text", "data-version": a?.version ?? "", children: a?.text ?? "" }),
            a?.notesUrl ? /* @__PURE__ */ s.jsx(Ye, { id: "update-banner-link", href: a.notesUrl, target: "_blank", rel: "noopener noreferrer", children: h("updates.releaseNotes") }) : /* @__PURE__ */ s.jsx(Ye, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: h("updates.releaseNotes") }),
            /* @__PURE__ */ s.jsx(
              z,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: h("updates.dismiss"),
                "aria-label": h("updates.dismissShort"),
                onClick: () => a && t(a.version),
                children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "status-line", hidden: !n.message && !o, children: [
      o && /* @__PURE__ */ s.jsxs("span", { id: "activity-polling", role: "status", title: h("activity.fallback"), children: [
        /* @__PURE__ */ s.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }),
        h("activity.polling")
      ] }),
      /* @__PURE__ */ s.jsx("div", { id: "status", "data-kind": n.kind, "aria-live": "polite", title: n.message, children: n.message })
    ] })
  ] });
}
function Zs() {
  de();
  const e = Mt().agents, t = Ln("agents"), n = t.find((i) => i.tool) ?? t[0], a = e ? ma("agents.connected", e) : "", o = [h("activity.tab"), a, ...t.map(({ name: i, tool: r }) => r ? `${i} · ${r}` : i)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ s.jsx(
    cn,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: o,
      "aria-label": o,
      onClick: () => Gs().open(),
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
function Qs() {
  de();
  const e = Mt().dimensions;
  return /* @__PURE__ */ s.jsx("span", { id: "document-dimensions", children: e ?? h("projects.noneOpen") });
}
function Ur(e, t, n) {
  Q(
    "status-chrome",
    e,
    /* @__PURE__ */ s.jsx(Ys, { onConsent: t, onDismiss: n })
  );
}
function Br(e) {
  Q("agent-indicator", e, /* @__PURE__ */ s.jsx(Zs, {}));
}
function _r(e, t = "info") {
  oe({ message: e, kind: t });
}
function Hr(e) {
  oe({ kind: e });
}
function Gr() {
  return $e.kind;
}
function Wr(e) {
  oe({ dimensions: e });
}
function qr(e) {
  oe({ defaultPack: e });
}
function Kr(e) {
  oe({ fontCount: e });
}
function Vr(e) {
  oe({ update: e });
}
function Jr(e) {
  $e.agents !== e && oe({ agents: e });
}
function Yr(e) {
  oe({ consentVisible: e });
}
function Zr(e) {
  oe({ banner: e });
}
function Qr(e, t) {
  Et = e, St = t, Dt?.({ icon: e, key: t });
}
function Xs(e) {
  Q("save-indicator", e, /* @__PURE__ */ s.jsx(Js, {}));
}
const Un = [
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
], eo = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function to(e, t) {
  const n = e.split("+"), a = n[n.length - 1] ?? "", o = new Set(n.slice(0, -1).filter((r) => eo.has(r))), i = a.length === 1 && !/[\p{L}\p{N}\s]/u.test(a);
  return t.key.toLowerCase() === a.toLowerCase() && (t.ctrlKey || t.metaKey) === o.has("Mod") && t.altKey === o.has("Alt") && (t.shiftKey === o.has("Shift") || i && !o.has("Shift"));
}
function Xr(e, t) {
  const n = Un.find((a) => a.id === e);
  return n ? n.bindings.filter((a) => to(a.keys, t)).map((a) => a.scope) : [];
}
function no() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function ao(e) {
  return (Un.find((a) => a.id === e)?.bindings[0]?.keys ?? "").replace("Mod", no() ? "⌘" : "Ctrl");
}
const ke = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function so() {
  return de(), /* @__PURE__ */ s.jsx(s.Fragment, { children: /* @__PURE__ */ s.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": h("canvas.label"), children: [
    /* @__PURE__ */ s.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ s.jsx("div", { id: "overlay" })
  ] }) });
}
let Bn = !1;
const kt = /* @__PURE__ */ new Set();
function ei(e) {
  Bn = e;
  for (const t of kt) t();
}
function oo(e) {
  return kt.add(e), () => {
    kt.delete(e);
  };
}
function ro() {
  de();
  const e = d.useSyncExternalStore(oo, () => Bn), t = `${h(e ? "panels.showAll" : "panels.hideAll")} (${ao("panels.toggle")})`;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": h("canvas.zoomLabel"), children: [
      /* @__PURE__ */ s.jsxs(
        N,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: h("editor.canvasSizeBackground"),
          "aria-label": h("editor.canvasSizeBackground"),
          children: [
            ke("ph-frame-corners"),
            /* @__PURE__ */ s.jsx(Qs, {})
          ]
        }
      ),
      /* @__PURE__ */ s.jsx(z, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: h("canvas.zoomOut"), "aria-label": h("canvas.zoomOut"), children: ke("ph-minus") }),
      /* @__PURE__ */ s.jsx(N, { id: "zoom-value", type: "button", title: h("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: h("canvas.zoomFit") }),
      /* @__PURE__ */ s.jsx(z, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: h("canvas.zoomIn"), "aria-label": h("canvas.zoomIn"), children: ke("ph-plus") }),
      /* @__PURE__ */ s.jsx(N, { id: "zoom-100", type: "button", title: h("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ s.jsx(z, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: h("canvas.zoomFitButton"), "aria-label": h("canvas.zoomFitButton"), children: ke("ph-corners-out") }),
      /* @__PURE__ */ s.jsx(
        z,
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
      /* @__PURE__ */ s.jsx("span", { children: h("canvas.panHint") })
    ] })
  ] });
}
function io(e) {
  Q("canvas-surface", e, /* @__PURE__ */ s.jsx(so, {}));
}
function co(e) {
  Q("canvas-controls", e, /* @__PURE__ */ s.jsx(ro, {}));
}
const lo = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], uo = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let Qe = !1, Pt = null;
function ti(e) {
  Qe = e, Pt?.(e);
}
function ni() {
  return Qe;
}
function po() {
  de();
  const [e, t] = d.useState(Qe);
  return d.useEffect(() => (Pt = t, t(Qe), () => {
    Pt = null;
  }), []), /* @__PURE__ */ s.jsxs(pa, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ s.jsx(W, { component: "strong", children: h("position.title") }),
      /* @__PURE__ */ s.jsx(z, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: h("position.close"), "aria-label": h("position.close"), children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(W, { component: "h3", children: h("position.alignCanvas") }),
      /* @__PURE__ */ s.jsx("div", { className: "anchor-grid", children: lo.map(([n, a, o]) => /* @__PURE__ */ s.jsx(
        z,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: h(o),
          "aria-label": h(o),
          children: /* @__PURE__ */ s.jsx("i", { className: `ph ${a}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(W, { component: "h3", children: h("position.alignSelection") }),
      /* @__PURE__ */ s.jsx("div", { className: "popover-actions", children: uo.map(([n, a]) => /* @__PURE__ */ s.jsx(N, { type: "button", variant: "default", "data-layout": n, children: h(a) }, n)) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(W, { component: "h3", children: h("position.distribute") }),
      /* @__PURE__ */ s.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ s.jsxs(N, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          h("position.horizontal")
        ] }),
        /* @__PURE__ */ s.jsxs(N, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          h("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(W, { component: "h3", children: h("position.size") }),
      /* @__PURE__ */ s.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function fo(e) {
  Q("position-popover", e, /* @__PURE__ */ s.jsx(po, {}));
}
const _n = document.getElementById("mantine-root");
if (!(_n instanceof HTMLElement)) throw new Error("Missing Mantine root");
const Hn = document.getElementById("canvas-surface-root");
if (!(Hn instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Gn = document.getElementById("canvas-controls-root");
if (!(Gn instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const Wn = document.getElementById("position-popover-root");
if (!(Wn instanceof HTMLElement)) throw new Error("Missing position popover mount");
fa(_n);
ha(() => {
  Hs(), io(Hn), co(Gn), fo(Wn);
});
const qn = document.getElementById("save-state");
if (!(qn instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Xs(qn);
import("./chunk-app.js");
export {
  Qr as $,
  ae as A,
  Gs as B,
  Ro as C,
  Ln as D,
  Fn as E,
  In as F,
  jr as G,
  wr as H,
  Sr as I,
  kr as J,
  en as K,
  Ss as L,
  Zo as M,
  Pr as N,
  pn as O,
  xo as P,
  yo as Q,
  Mt as R,
  Do as S,
  _o as T,
  Hr as U,
  Gr as V,
  Ur as W,
  Br as X,
  ni as Y,
  Xr as Z,
  Mr as _,
  Re as a,
  Eo as a$,
  Kr as a0,
  Ko as a1,
  vo as a2,
  _r as a3,
  ei as a4,
  ao as a5,
  So as a6,
  Lr as a7,
  Vr as a8,
  Yr as a9,
  Cr as aA,
  Ar as aB,
  Er as aC,
  Jo as aD,
  To as aE,
  Yo as aF,
  Xo as aG,
  Ao as aH,
  Io as aI,
  ti as aJ,
  Uo as aK,
  Mo as aL,
  $o as aM,
  Or as aN,
  Tr as aO,
  Fo as aP,
  wo as aQ,
  Ks as aR,
  zr as aS,
  Wo as aT,
  Go as aU,
  Jr as aV,
  Bo as aW,
  lr as aX,
  jo as aY,
  $r as aZ,
  As as a_,
  Zr as aa,
  qo as ab,
  Oo as ac,
  Qo as ad,
  Fr as ae,
  Wr as af,
  Ws as ag,
  xs as ah,
  Rr as ai,
  tr as aj,
  er as ak,
  nr as al,
  sr as am,
  ar as an,
  Co as ao,
  gt as ap,
  xr as aq,
  No as ar,
  bo as as,
  ko as at,
  Lo as au,
  vr as av,
  Ir as aw,
  Po as ax,
  Nr as ay,
  Dr as az,
  Je as b,
  ya as c,
  Ho as d,
  cr as e,
  zo as f,
  At as g,
  Rn as h,
  ga as i,
  dr as j,
  pr as k,
  mr as l,
  xa as m,
  ur as n,
  gr as o,
  qr as p,
  fr as q,
  hr as r,
  yr as s,
  rr as t,
  go as u,
  bs as v,
  Vo as w,
  ir as x,
  or as y,
  br as z
};
