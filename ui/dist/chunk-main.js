import { r as c, p as Ye, l as Te, u as V, a as pe, j as n, B as te, c as Be, n as jt, o as Ut, q as Hn, f as Ce, t as Gn, v as Un, w as Vn, T as L, d as Kn, P as Vt, x as ee, y as Kt, z as Wn, L as qn, C as Wt, I as qt, D as qe, E as Yn, b as Zn, m as U, A as M, k as x, i as oe, G as Yt, U as Qn, S as Jn, s as Xn } from "./chunk-mantine-root.js";
import { t as p, formatCount as Zt } from "./i18n.js";
function es(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== c.Fragment : !1;
}
function Qt(e) {
  const t = c.createContext(null);
  return [t, () => {
    const a = c.use(t);
    if (a === null) throw new Error(e);
    return a;
  }];
}
const ts = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function wt(e) {
  return ts[e];
}
function ns(e, t) {
  return e in t ? Ye(t[e]) : Ye(e);
}
function ss(e, t) {
  const s = e.map((a) => ({
    value: a,
    px: ns(a, t)
  }));
  return s.sort((a, r) => a.px - r.px), s;
}
function De(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function It(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Ze(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function as(...e) {
  const t = /* @__PURE__ */ new Map();
  return (s) => {
    if (e.forEach((a) => {
      const r = Ze(a, s);
      r && t.set(a, r);
    }), t.size > 0) return () => {
      e.forEach((a) => {
        const r = t.get(a);
        r && typeof r == "function" ? r() : Ze(a, null);
      }), t.clear();
    };
  };
}
function _a(...e) {
  return c.useCallback(as(...e), e);
}
function rs(e = !1, t = {}) {
  const [s, a] = c.useState(e), r = c.useCallback(() => {
    a((i) => i || (t.onOpen?.(), !0));
  }, [t.onOpen]), l = c.useCallback(() => {
    a((i) => i && (t.onClose?.(), !1));
  }, [t.onClose]);
  return [s, {
    open: r,
    close: l,
    toggle: c.useCallback(() => {
      s ? l() : r();
    }, [
      l,
      r,
      s
    ]),
    set: a
  }];
}
var Jt = { root: "m_9814e45f" };
const os = { zIndex: wt("modal") }, Xt = Be((e, { gradient: t, color: s, backgroundOpacity: a, blur: r, radius: l, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (s !== void 0 || a !== void 0) && Hn(s || "#000", a ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${Ut(r)})` : void 0,
  "--overlay-radius": l === void 0 ? void 0 : jt(l),
  "--overlay-z-index": i?.toString()
} })), Ie = Te((e) => {
  const t = V("Overlay", os, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, fixed: h, center: y, children: b, radius: w, zIndex: u, gradient: f, blur: C, color: F, backgroundOpacity: v, mod: j, attributes: D, ...k } = t, R = pe({
    name: "Overlay",
    props: t,
    classes: Jt,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: D,
    vars: d,
    varsResolver: Xt
  });
  return /* @__PURE__ */ n.jsx(te, {
    ...R("root"),
    mod: [{
      center: y,
      fixed: h
    }, j],
    ...k,
    children: b
  });
});
Ie.classes = Jt;
Ie.varsResolver = Xt;
Ie.displayName = "@mantine/core/Overlay";
function dt(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let Ne = null;
function is({ target: e, reuseTargetNode: t, ...s }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || dt(s) : e;
  if (t) {
    if (Ne) {
      if (document.body.contains(Ne)) return Ne;
      Ne = null;
    }
    const a = document.querySelector("[data-mantine-shared-portal-node]");
    if (a)
      return Ne = a, a;
    const r = dt(s);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), Ne = r, r;
  }
  return dt(s);
}
const ls = { reuseTargetNode: !0 }, en = Ce((e) => {
  const { children: t, target: s, reuseTargetNode: a, ref: r, ...l } = V("Portal", ls, e), [i, d] = c.useState(!1), h = c.useRef(null);
  return Gn(() => (d(!0), h.current = is({
    target: s,
    reuseTargetNode: a,
    ...l
  }), Ze(r, h.current), !s && !a && h.current && document.body.appendChild(h.current), () => {
    !s && !a && h.current && document.body.removeChild(h.current);
  }), [s]), !i || !h.current ? null : Un.createPortal(/* @__PURE__ */ n.jsx(n.Fragment, { children: t }), h.current);
});
en.displayName = "@mantine/core/Portal";
const tn = Ce(({ withinPortal: e = !0, children: t, ...s }) => Vn() === "test" || !e ? /* @__PURE__ */ n.jsx(n.Fragment, { children: t }) : /* @__PURE__ */ n.jsx(en, {
  ...s,
  children: t
}));
tn.displayName = "@mantine/core/OptionalPortal";
var nn = { root: "m_849cf0da" };
const cs = { underline: "hover" }, Qe = Te((e) => {
  const { underline: t, className: s, unstyled: a, mod: r, ...l } = V("Anchor", cs, e);
  return /* @__PURE__ */ n.jsx(L, {
    component: "a",
    className: Kn({ [nn.root]: !a }, s),
    ...l,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: a
  });
});
Qe.classes = nn;
Qe.displayName = "@mantine/core/Anchor";
const [ds, us] = Qt("Card component was not found in tree");
var Nt = {
  root: "m_e615b15f",
  section: "m_599a2148"
};
const tt = Te((e) => {
  const { classNames: t, className: s, style: a, styles: r, vars: l, withBorder: i, inheritPadding: d, mod: h, ...y } = V("CardSection", null, e), b = us();
  return /* @__PURE__ */ n.jsx(te, {
    mod: [{
      "with-border": i,
      "inherit-padding": d
    }, h],
    ...b.getStyles("section", {
      className: s,
      style: a,
      styles: r,
      classNames: t
    }),
    ...y
  });
});
tt.classes = Nt;
tt.displayName = "@mantine/core/CardSection";
const sn = Be((e, { padding: t }) => ({ root: { "--card-padding": ee(t) } })), ps = { orientation: "vertical" }, Le = Te((e) => {
  const t = V("Card", ps, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, children: h, padding: y, attributes: b, orientation: w, ...u } = t, f = pe({
    name: "Card",
    props: t,
    classes: Nt,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: b,
    vars: d,
    varsResolver: sn
  }), C = c.Children.toArray(h), F = C.map((v, j) => typeof v == "object" && v && "type" in v && (v.type === tt || v.type?.displayName === "@mantine/core/CardSection") ? c.cloneElement(v, {
    "data-orientation": w,
    "data-first-section": j === 0 || void 0,
    "data-last-section": j === C.length - 1 || void 0
  }) : v);
  return /* @__PURE__ */ n.jsx(ds, {
    value: { getStyles: f },
    children: /* @__PURE__ */ n.jsx(Vt, {
      unstyled: i,
      "data-orientation": w,
      ...f("root"),
      ...u,
      children: F
    })
  });
});
Le.classes = Nt;
Le.varsResolver = sn;
Le.displayName = "@mantine/core/Card";
Le.Section = tt;
var an = { root: "m_9e117634" };
const rn = Be((e, { radius: t, fit: s }) => ({ root: {
  "--image-radius": t === void 0 ? void 0 : jt(t),
  "--image-object-fit": s
} })), nt = Te((e) => {
  const t = V("Image", null, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, onError: h, src: y, radius: b, fit: w, fallbackSrc: u, mod: f, attributes: C, ...F } = t, [v, j] = c.useState(!y);
  c.useEffect(() => j(!y), [y]);
  const D = pe({
    name: "Image",
    classes: an,
    props: t,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: C,
    vars: d,
    varsResolver: rn
  });
  return v && u ? /* @__PURE__ */ n.jsx(te, {
    component: "img",
    src: u,
    ...D("root"),
    onError: h,
    mod: ["fallback", f],
    ...F
  }) : /* @__PURE__ */ n.jsx(te, {
    component: "img",
    ...D("root"),
    src: y,
    onError: (k) => {
      h?.(k), j(!0);
    },
    mod: f,
    ...F
  });
});
nt.classes = an;
nt.varsResolver = rn;
nt.displayName = "@mantine/core/Image";
var on = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Rt = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: wt("overlay")
}, ln = Be((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), st = Ce((e) => {
  const t = V("LoadingOverlay", Rt, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, transitionProps: h, loaderProps: y, overlayProps: b, visible: w, zIndex: u, attributes: f, onEnter: C, onEntered: F, onExit: v, onExited: j, ...D } = t, k = Kt(), R = pe({
    name: "LoadingOverlay",
    classes: on,
    props: t,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: f,
    vars: d,
    varsResolver: ln
  }), I = {
    ...Rt.overlayProps,
    ...b
  };
  return /* @__PURE__ */ n.jsx(Wn, {
    transition: "fade",
    ...h,
    mounted: !!w,
    onEnter: C,
    onEntered: F,
    onExit: v,
    onExited: j,
    children: (P) => /* @__PURE__ */ n.jsxs(te, {
      ...R("root", { style: P }),
      ...D,
      children: [
        /* @__PURE__ */ n.jsx(qn, {
          unstyled: i,
          ...y,
          ...R("loader", {
            className: y?.className,
            style: y?.style
          })
        }),
        /* @__PURE__ */ n.jsx(Ie, {
          ...I,
          ...R("overlay", {
            className: I?.className,
            style: I?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: b?.color || k.white
        }),
        /* @__PURE__ */ n.jsx(Ie, {
          ...I,
          ...R("overlay", {
            className: I?.className,
            style: I?.style
          }),
          lightHidden: !0,
          unstyled: i,
          color: b?.color || k.colors.dark[5]
        })
      ]
    })
  });
});
st.classes = on;
st.varsResolver = ln;
st.displayName = "@mantine/core/LoadingOverlay";
function cn(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ut(e) : e;
}
function fs({ spacing: e, verticalSpacing: t, cols: s, minColWidth: a, autoRows: r, selector: l }) {
  const i = Kt(), d = t === void 0 ? e : t, h = a !== void 0, y = Wt({
    "--sg-spacing-x": ee(De(e)),
    "--sg-spacing-y": ee(De(d)),
    "--sg-auto-rows": r,
    ...h ? { "--sg-min-col-width": cn(a) } : { "--sg-cols": De(s)?.toString() }
  }), b = qe(i.breakpoints).reduce((u, f) => (u[f] || (u[f] = {}), typeof e == "object" && e[f] !== void 0 && (u[f]["--sg-spacing-x"] = ee(e[f])), typeof d == "object" && d[f] !== void 0 && (u[f]["--sg-spacing-y"] = ee(d[f])), !h && typeof s == "object" && s[f] !== void 0 && (u[f]["--sg-cols"] = s[f]), u), {}), w = ss(qe(b), i.breakpoints).filter((u) => qe(b[u.value]).length > 0).map((u) => ({
    query: `(min-width: ${i.breakpoints[u.value]})`,
    styles: b[u.value]
  }));
  return /* @__PURE__ */ n.jsx(qt, {
    styles: y,
    media: w,
    selector: l
  });
}
function ut(e) {
  return typeof e == "object" && e !== null ? qe(e) : [];
}
function ms(e) {
  return e.sort((t, s) => Ye(t) - Ye(s));
}
function hs({ spacing: e, verticalSpacing: t, cols: s, minColWidth: a }) {
  return ms(Array.from(/* @__PURE__ */ new Set([
    ...ut(e),
    ...ut(t),
    ...a !== void 0 ? [] : ut(s)
  ])));
}
function gs({ spacing: e, verticalSpacing: t, cols: s, minColWidth: a, autoRows: r, selector: l }) {
  const i = t === void 0 ? e : t, d = a !== void 0, h = Wt({
    "--sg-spacing-x": ee(De(e)),
    "--sg-spacing-y": ee(De(i)),
    "--sg-auto-rows": r,
    ...d ? { "--sg-min-col-width": cn(a) } : { "--sg-cols": De(s)?.toString() }
  }), y = hs({
    spacing: e,
    verticalSpacing: t,
    cols: s,
    minColWidth: a
  }), b = y.reduce((u, f) => (u[f] || (u[f] = {}), typeof e == "object" && e[f] !== void 0 && (u[f]["--sg-spacing-x"] = ee(e[f])), typeof i == "object" && i[f] !== void 0 && (u[f]["--sg-spacing-y"] = ee(i[f])), !d && typeof s == "object" && s[f] !== void 0 && (u[f]["--sg-cols"] = s[f]), u), {}), w = y.map((u) => ({
    query: `simple-grid (min-width: ${u})`,
    styles: b[u]
  }));
  return /* @__PURE__ */ n.jsx(qt, {
    styles: h,
    container: w,
    selector: l
  });
}
var dn = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const ys = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Et = Ce((e) => {
  const t = V("SimpleGrid", ys, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, cols: h, verticalSpacing: y, spacing: b, type: w, minColWidth: u, autoFlow: f, autoRows: C, attributes: F, ...v } = t, j = pe({
    name: "SimpleGrid",
    classes: dn,
    props: t,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: F,
    vars: d
  }), D = Yn(), k = u !== void 0 ? f || "auto-fill" : void 0;
  return w === "container" ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [/* @__PURE__ */ n.jsx(gs, {
    ...t,
    selector: `.${D}`
  }), /* @__PURE__ */ n.jsx("div", {
    ...j("container"),
    children: /* @__PURE__ */ n.jsx(te, {
      ...j("root", { className: D }),
      ...v,
      "data-auto-cols": k
    })
  })] }) : /* @__PURE__ */ n.jsxs(n.Fragment, { children: [/* @__PURE__ */ n.jsx(fs, {
    ...t,
    selector: `.${D}`
  }), /* @__PURE__ */ n.jsx(te, {
    ...j("root", { className: D }),
    ...v,
    "data-auto-cols": k
  })] });
});
Et.classes = dn;
Et.displayName = "@mantine/core/SimpleGrid";
const [bs, xs] = Qt("Dropzone component was not found in tree");
function Dt(e) {
  const t = (s) => {
    const { children: a, ...r } = V(`Dropzone${It(e)}`, {}, s), l = xs(), i = es(a) ? a : /* @__PURE__ */ n.jsx("span", { children: a });
    return l[e] ? c.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${It(e)}`, t;
}
const vs = Dt("accept"), js = Dt("reject"), ws = Dt("idle");
var Re = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const un = /* @__PURE__ */ new Map([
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
var Ns = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function ue(e, t, s) {
  const a = e, { webkitRelativePath: r } = e, l = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof a.path != "string" && zt(a, "path", l), s !== void 0 && Object.defineProperty(a, "handle", {
    value: s,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), zt(a, "relativePath", l), a;
}
function Es(e, t = un) {
  const { name: s } = e;
  if (s && s.lastIndexOf(".") !== -1 && !e.type) {
    const a = s.split(".").pop().toLowerCase(), r = t.get(a);
    r && Object.defineProperty(e, "type", {
      value: r,
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  return e;
}
function zt(e, t, s) {
  Object.defineProperty(e, t, {
    value: s,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Ds = [".DS_Store", "Thumbs.db"];
async function Cs(e, { mimeTypes: t = un } = {}) {
  return (await Fs(e)).map((s) => s instanceof File ? Es(s, t) : s);
}
async function Fs(e) {
  return ze(e) && pn(e.dataTransfer) ? Is(e.dataTransfer, e.type) : Ss(e) ? Rs(e.clipboardData) : Ps(e) ? As(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? ks(e) : [];
}
function pn(e) {
  return ze(e);
}
function Ss(e) {
  return ze(e) && pn(e.clipboardData);
}
function Ps(e) {
  return ze(e) && ze(e.target);
}
function ze(e) {
  return typeof e == "object" && e !== null;
}
function As(e) {
  return Je(e.target.files).map((t) => ue(t));
}
async function ks(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => ue(t));
}
async function Is(e, t) {
  const s = Je(e.items).filter((a) => a.kind === "file");
  return t !== "drop" ? s : fn(mn(await Promise.all(s.map(zs))));
}
function Rs(e) {
  const t = Je(e.items).filter((s) => s.kind === "file").map((s) => s.getAsFile()).filter((s) => s !== null);
  return fn((t.length > 0 ? t : Je(e.files)).map((s) => ue(s)));
}
function fn(e) {
  return e.filter((t) => Ds.indexOf(t.name) === -1);
}
function Je(e) {
  return e === null ? [] : Array.from(e);
}
async function zs(e) {
  if (typeof e.webkitGetAsEntry != "function") return Ot(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const s = await hn(e);
    return s?.kind === "directory" ? gn(s, `/${s.name}`) : yn(t);
  }
  return Ot(e, t);
}
function mn(e) {
  const t = [];
  for (const s of e) Array.isArray(s) ? t.push(...mn(s)) : t.push(s);
  return t;
}
async function Ot(e, t) {
  const s = e.getAsFile(), a = await hn(e);
  if (a != null) {
    const r = s ?? await a.getFile();
    return r.handle = a, ue(r);
  }
  if (!s) throw new Ns(e);
  return ue(s, t?.fullPath ?? void 0);
}
async function hn(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function gn(e, t) {
  const s = [];
  for await (const a of e.values()) {
    const r = `${t}/${a.name}`;
    if (a.kind === "directory") s.push(...await gn(a, r));
    else {
      const l = await a.getFile();
      s.push(ue(l, r, a));
    }
  }
  return s;
}
async function Os(e) {
  return e.isDirectory ? yn(e) : Ts(e);
}
function yn(e) {
  const t = e.createReader();
  return new Promise((s, a) => {
    const r = [];
    function l() {
      t.readEntries(async (i) => {
        if (i.length) {
          const d = Promise.all(i.map(Os));
          r.push(d), l();
        } else
          try {
            s(await Promise.all(r));
          } catch (d) {
            a(d);
          }
      }, (i) => {
        a(i);
      });
    }
    l();
  });
}
async function Ts(e) {
  return new Promise((t, s) => {
    e.file((a) => {
      t(ue(a, e.fullPath));
    }, (a) => {
      s(a);
    });
  });
}
function pt(e, t) {
  if (e && t) {
    const s = Array.isArray(t) ? t : t.split(",");
    if (s.length === 0) return !0;
    const a = e.name || "", r = (e.type || "").toLowerCase(), l = r.replace(/\/.*$/, "");
    return s.some((i) => {
      const d = i.trim().toLowerCase();
      return d.charAt(0) === "." ? a.toLowerCase().endsWith(d) : d.endsWith("/*") ? l === d.replace(/\/.*$/, "") : r === d;
    });
  }
  return !0;
}
const Bs = typeof pt == "function" ? pt : pt.default, Ls = "file-invalid-type", Ms = "file-too-large", _s = "file-too-small", $s = "too-many-files";
function Hs(e = "") {
  const t = e.split(","), s = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Ls,
    message: `File type must be ${s}`
  };
}
const Tt = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function bn(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, s = 0;
  for (; t >= 1024 && s < Tt.length - 1; )
    t /= 1024, s++;
  return `${Number(t.toFixed(2))} ${Tt[s]}`;
}
function Bt(e) {
  return {
    code: Ms,
    message: `File is larger than ${bn(e)}`
  };
}
function Lt(e) {
  return {
    code: _s,
    message: `File is smaller than ${bn(e)}`
  };
}
const xn = {
  code: $s,
  message: "Too many files"
};
function Gs(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function vn(e, t) {
  const s = e.type === "application/x-moz-file" || Bs(e, t ?? "") || Gs(e);
  return [s, s ? null : Hs(t)];
}
function jn(e, t, s) {
  if ($(e.size))
    if ($(t) && $(s)) {
      if (e.size > s) return [!1, Bt(s)];
      if (e.size < t) return [!1, Lt(t)];
    } else {
      if ($(t) && e.size < t) return [!1, Lt(t)];
      if ($(s) && e.size > s) return [!1, Bt(s)];
    }
  return [!0, null];
}
function $(e) {
  return e != null;
}
function Us(e) {
  return e != null && typeof e.then == "function";
}
function Vs({ files: e, accept: t, minSize: s, maxSize: a, multiple: r, maxFiles: l = 0, validator: i, getErrorMessage: d }) {
  const h = [], y = [], b = (u, f) => d && typeof File < "u" && f instanceof File ? {
    ...u,
    message: d(u, f)
  } : u;
  e.forEach((u) => {
    const [f, C] = vn(u, t), [F, v] = jn(u, s, a);
    f && F ? h.push(u) : y.push({
      file: u,
      errors: [C, v].filter((j) => j != null).map((j) => b(j, u))
    });
  });
  const w = r ? l >= 1 ? l : Number.POSITIVE_INFINITY : 1;
  return h.length > w && h.slice(w).forEach((u) => {
    y.push({
      file: u,
      errors: [b(xn, u)]
    });
  }), y.length > 0 ? {
    verdict: "reject",
    rejections: y
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: y
  };
}
function ke(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function Ee(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (s) => s === "Files" || s === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Ks) : !!e.target && !!e.target.files;
}
function Ks(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Mt(e) {
  e.preventDefault();
}
function Ws(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function qs(e) {
  return e.indexOf("Edge/") !== -1;
}
function Ys(e = window.navigator.userAgent) {
  return Ws(e) || qs(e);
}
function G(...e) {
  return (t, ...s) => e.some((a) => (!ke(t) && a && a(t, ...s), ke(t)));
}
function Zs() {
  return "showOpenFilePicker" in window;
}
function Oe(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function wn(e) {
  if ($(e))
    return Array.isArray(e) ? e.filter((t) => $(t) && $(t.accept)) : [{ accept: e }];
}
function Qs(e) {
  const t = [], s = Object.keys(e);
  for (const a of Object.values(e)) for (const r of Oe(a)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : s.length > 0 ? s.join(", ") : "Files";
}
function Js(e) {
  const t = wn(e);
  if (!$(t)) return;
  const s = {};
  for (const a of t) for (const [r, l] of Object.entries(a.accept)) {
    const i = s[r] ?? (s[r] = []);
    for (const d of Oe(l)) i.includes(d) || i.push(d);
  }
  return s;
}
function Xs(e) {
  const t = wn(e);
  if (!$(t)) return;
  const s = t.map((a) => {
    const r = Object.entries(a.accept).filter(([l, i]) => {
      let d = !0;
      return Nn(l) || (console.warn(`Skipped "${l}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), d = !1), (!(Array.isArray(i) || typeof i == "string") || !Oe(i).every(ft)) && (console.warn(`Skipped "${l}" because an invalid file extension was provided.`), d = !1), d;
    }).reduce((l, [i, d]) => (l[i] = Oe(d), l), {});
    return {
      description: $(a.description) && a.description !== "" ? a.description : Qs(r),
      accept: r
    };
  }).filter((a) => Object.keys(a.accept).length > 0);
  return s.length > 0 ? s : void 0;
}
function _t(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if ($(e)) return Object.entries(e).reduce((s, [a, r]) => {
    const l = Oe(r);
    return t && sa(a) && l.some(ft) ? s.push(...l) : s.push(a, ...l), s;
  }, []).filter((s) => Nn(s) || ft(s)).join(",");
}
function ea(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function ta(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function na(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Nn(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function sa(e) {
  return e.endsWith("/*");
}
function ft(e) {
  return /^.*\.[\w]+$/.test(e);
}
const aa = c.forwardRef(({ children: e, ...t }, s) => {
  const { open: a, ...r } = En(t);
  return c.useImperativeHandle(s, () => ({ open: a }), [a]), /* @__PURE__ */ n.jsx(n.Fragment, { children: e?.({
    ...r,
    open: a
  }) });
});
aa.displayName = "Dropzone";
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
function En(e = {}) {
  const { accept: t, disabled: s = !1, getFilesFromEvent: a = Cs, maxSize: r = Number.POSITIVE_INFINITY, minSize: l = 0, multiple: i = !0, maxFiles: d = 0, onDragEnter: h, onDragLeave: y, onDragOver: b, onDrop: w, onDropAccepted: u, onDropRejected: f, onFileDialogCancel: C, onFileDialogOpen: F, useFsAccessApi: v = !1, autoFocus: j = !1, preventDropOnDocument: D = !0, noClick: k = !1, noKeyboard: R = !1, noDrag: I = !1, noDragEventsBubbling: P = !1, noPaste: fe = !1, onError: Q, validator: K, getErrorMessage: W } = e, O = c.useMemo(() => Js(t), [t]), me = c.useMemo(() => _t(O), [O]), Se = c.useMemo(() => _t(O, { omitWildcardMimeTypesWithExtensions: !0 }), [O]), Me = c.useMemo(() => Xs(t), [t]), Pe = c.useMemo(() => typeof F == "function" ? F : $t, [F]), he = c.useMemo(() => typeof C == "function" ? C : $t, [C]), A = c.useRef(null), T = c.useRef(null), [at, N] = c.useReducer(ra, mt), { isFocused: rt, isFileDialogActive: ge } = at, ye = c.useRef(ge);
  ye.current = ge;
  const _e = c.useRef(null), se = c.useCallback(() => {
    _e.current?.abort();
    const o = new AbortController();
    return _e.current = o, N({
      type: "setProcessing",
      isProcessing: !0
    }), o.signal;
  }, []), _ = c.useCallback((o) => {
    o.aborted || N({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), ie = c.useRef(typeof window < "u" && window.isSecureContext && v && Zs()), $e = () => {
    !ie.current && ge && setTimeout(() => {
      if (T.current) {
        const { files: o } = T.current;
        o?.length || (N({ type: "closeDialog" }), he());
      }
    }, 300);
  };
  c.useEffect(() => (window.addEventListener("focus", $e, !1), () => {
    window.removeEventListener("focus", $e, !1);
  }), [
    T,
    ge,
    he,
    ie
  ]);
  const ae = c.useRef([]), J = c.useRef([]), He = (o) => {
    A.current && o.target && A.current.contains(o.target) && o.defaultPrevented || (o.preventDefault(), ae.current = []);
  };
  c.useEffect(() => (D && (document.addEventListener("dragover", Mt, !1), document.addEventListener("drop", He, !1)), () => {
    D && (document.removeEventListener("dragover", Mt), document.removeEventListener("drop", He));
  }), [A, D]), c.useEffect(() => {
    const o = (q) => {
      q.target && (J.current = [...J.current, q.target]), Ee(q) && N({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, m = (q) => {
      J.current = J.current.filter((re) => re !== q.target && re !== null), !(J.current.length > 0) && N({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, g = () => {
      J.current = [], N({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, H = () => {
      J.current = [], N({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", o, !1), document.addEventListener("dragleave", m, !1), document.addEventListener("dragend", g, !1), document.addEventListener("drop", H, !1), () => {
      document.removeEventListener("dragenter", o), document.removeEventListener("dragleave", m), document.removeEventListener("dragend", g), document.removeEventListener("drop", H);
    };
  }, [A]), c.useEffect(() => (!s && j && A.current && A.current.focus(), () => {
  }), [
    A,
    j,
    s
  ]);
  const B = c.useCallback((o) => {
    Q ? Q(o) : console.error(o);
  }, [Q]), Ge = c.useCallback((o) => {
    o.preventDefault(), o.persist?.(), Ae(o), !ye.current && (ae.current = [...ae.current, o.target], Ee(o) && Promise.resolve(a(o)).then((m) => {
      if (ke(o) && !P) return;
      const g = m.length > 0 ? Vs({
        files: m,
        accept: me,
        minSize: l,
        maxSize: r,
        multiple: i,
        maxFiles: d,
        validator: K,
        getErrorMessage: W
      }) : null;
      N({
        isDragAccept: g?.verdict === "accept",
        isDragReject: g?.verdict === "reject",
        isDragUnknown: g?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: g?.rejections ?? [],
        type: "setDraggedFiles"
      }), h && h(o);
    }).catch((m) => B(m)));
  }, [
    a,
    h,
    B,
    P,
    me,
    l,
    r,
    i,
    d,
    K,
    W
  ]), be = c.useCallback((o) => {
    if (o.preventDefault(), o.persist?.(), Ae(o), ye.current) return !1;
    const m = Ee(o);
    if (m && o.dataTransfer) try {
      o.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return m && b && b(o), !1;
  }, [b, P]), xe = c.useCallback((o) => {
    o.preventDefault(), o.persist?.(), Ae(o);
    const m = ae.current.filter((H) => A.current?.contains(H)), g = m.indexOf(o.target);
    g !== -1 && m.splice(g, 1), ae.current = m, !(m.length > 0) && (N({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), Ee(o) && y && y(o));
  }, [
    A,
    y,
    P
  ]), X = c.useCallback(async (o, m, g) => {
    const H = (S, z) => W ? {
      ...S,
      message: W(S, z)
    } : S, q = (S) => {
      const z = [], Y = [];
      S.forEach(({ file: Z, accepted: Ln, acceptError: Mn, sizeMatch: _n, sizeError: $n, customErrors: it }) => {
        if (Ln && _n && !it) z.push(Z);
        else {
          let lt = [Mn, $n];
          it && (lt = lt.concat(it)), Y.push({
            file: Z,
            errors: lt.filter((ct) => ct != null).map((ct) => H(ct, Z))
          });
        }
      });
      const we = i ? d >= 1 ? d : Number.POSITIVE_INFINITY : 1;
      z.length > we && z.splice(we).forEach((Z) => {
        Y.push({
          file: Z,
          errors: [H(xn, Z)]
        });
      }), N({
        acceptedFiles: z,
        fileRejections: Y,
        type: "setFiles"
      }), w && w(z, Y, m), Y.length > 0 && f && f(Y, m), z.length > 0 && u && u(z, m);
    }, re = o.map((S) => {
      const [z, Y] = vn(S, Se), [we, Z] = jn(S, l, r);
      return {
        file: S,
        accepted: z,
        acceptError: Y,
        sizeMatch: we,
        sizeError: Z,
        customErrors: K ? K(S) : null
      };
    });
    if (!re.some(({ customErrors: S }) => Us(S))) {
      q(re);
      return;
    }
    let Ke;
    try {
      Ke = await Promise.all(re.map(async ({ customErrors: S, ...z }) => ({
        ...z,
        customErrors: await S
      })));
    } catch (S) {
      g.aborted || (_(g), B(S));
      return;
    }
    g.aborted || q(Ke);
  }, [
    N,
    i,
    Se,
    l,
    r,
    d,
    w,
    u,
    f,
    K,
    W,
    B,
    _
  ]), ve = c.useCallback((o) => {
    if (o.preventDefault(), o.persist?.(), Ae(o), ae.current = [], !(ye.current && o.dataTransfer) && (N({ type: "reset" }), Ee(o))) {
      const m = se();
      Promise.resolve(a(o)).then((g) => {
        if (!m.aborted) {
          if (ke(o) && !P) {
            _(m);
            return;
          }
          return X(g, o, m);
        }
      }).catch((g) => {
        m.aborted || (_(m), B(g));
      });
    }
  }, [
    a,
    X,
    B,
    P,
    se,
    _
  ]), Ue = c.useCallback((o) => {
    if (!Ee(o)) return;
    o.preventDefault(), o.persist?.(), Ae(o);
    const m = se();
    Promise.resolve(a(o)).then((g) => {
      if (!m.aborted) {
        if (ke(o) && !P) {
          _(m);
          return;
        }
        return X(g, o, m);
      }
    }).catch((g) => {
      m.aborted || (_(m), B(g));
    });
  }, [
    a,
    X,
    B,
    P,
    se,
    _
  ]), je = c.useCallback(() => {
    if (ie.current) {
      N({ type: "openDialog" }), Pe();
      const o = {
        multiple: i,
        types: Me
      };
      let m;
      window.showOpenFilePicker(o).then((g) => (m = se(), a(g))).then((g) => {
        if (N({ type: "closeDialog" }), !m.aborted)
          return X(g, null, m);
      }).catch((g) => {
        m && _(m), ea(g) ? (he(g), N({ type: "closeDialog" })) : ta(g) || na(g) ? (ie.current = !1, T.current ? (T.current.value = "", T.current.click()) : B(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : B(g);
      });
      return;
    }
    T.current && (N({ type: "openDialog" }), Pe(), T.current.value = "", T.current.click());
  }, [
    N,
    Pe,
    he,
    v,
    X,
    B,
    Me,
    i,
    se,
    _
  ]), St = c.useCallback((o) => {
    A.current?.isEqualNode(o.target) && (o.key === " " || o.key === "Enter" || o.keyCode === 32 || o.keyCode === 13) && (o.preventDefault(), je());
  }, [A, je]), Pt = c.useCallback(() => {
    N({ type: "focus" });
  }, []), At = c.useCallback(() => {
    N({ type: "blur" });
  }, []), kt = c.useCallback(() => {
    k || (Ys() ? setTimeout(je, 0) : je());
  }, [k, je]), le = (o) => s ? null : o, ot = (o) => R ? null : le(o), Ve = (o) => I ? null : le(o), zn = (o) => fe ? null : le(o), Ae = (o) => {
    P && o.stopPropagation();
  }, On = c.useMemo(() => ({ refKey: o = "ref", role: m, onKeyDown: g, onFocus: H, onBlur: q, onClick: re, onDragEnter: Ke, onDragOver: S, onDragLeave: z, onDrop: Y, onPaste: we, ...Z } = {}) => ({
    onKeyDown: ot(G(g, St)),
    onFocus: ot(G(H, Pt)),
    onBlur: ot(G(q, At)),
    onClick: le(G(re, kt)),
    onDragEnter: Ve(G(Ke, Ge)),
    onDragOver: Ve(G(S, be)),
    onDragLeave: Ve(G(z, xe)),
    onDrop: Ve(G(Y, ve)),
    onPaste: zn(G(we, Ue)),
    role: typeof m == "string" && m !== "" ? m : "presentation",
    [o]: A,
    ...!s && !R ? { tabIndex: 0 } : {},
    ...s ? { "aria-disabled": !0 } : {},
    ...Z
  }), [
    A,
    St,
    Pt,
    At,
    kt,
    Ge,
    be,
    xe,
    ve,
    Ue,
    R,
    I,
    fe,
    s
  ]), Tn = c.useCallback((o) => {
    o.stopPropagation();
  }, []), Bn = c.useMemo(() => ({ refKey: o = "ref", onChange: m, onClick: g, ...H } = {}) => ({
    accept: Se,
    multiple: i,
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
    onChange: le(G(m, ve)),
    onClick: le(G(g, Tn)),
    tabIndex: -1,
    [o]: T,
    ...H
  }), [
    T,
    t,
    i,
    ve,
    s
  ]);
  return {
    ...at,
    isFocused: rt && !s,
    getRootProps: On,
    getInputProps: Bn,
    rootRef: A,
    inputRef: T,
    open: le(je)
  };
}
function ra(e, t) {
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
function $t() {
}
function oa(e) {
  const t = e, { webkitRelativePath: s } = e, a = typeof s == "string" && s.length > 0 ? s : `./${e.name}`;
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
function ia(e) {
  return async (t) => (await e(t)).map((s) => s instanceof File ? oa(s) : s);
}
const la = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Dn = Be((e, { radius: t, variant: s, acceptColor: a, rejectColor: r }) => {
  const l = e.variantColorResolver({
    color: a || e.primaryColor,
    theme: e,
    variant: s
  }), i = e.variantColorResolver({
    color: r || "red",
    theme: e,
    variant: s
  });
  return { root: {
    "--dropzone-radius": jt(t),
    "--dropzone-accept-color": l.color,
    "--dropzone-accept-bg": l.background,
    "--dropzone-reject-color": i.color,
    "--dropzone-reject-bg": i.background
  } };
}), ne = Ce((e) => {
  const t = V("Dropzone", la, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, radius: h, disabled: y, loading: b, multiple: w, maxSize: u, accept: f, children: C, onDropAny: F, onDrop: v, onReject: j, openRef: D, name: k, maxFiles: R, autoFocus: I, activateOnClick: P, activateOnDrag: fe, dragEventsBubbling: Q, activateOnKeyboard: K, onDragEnter: W, onDragLeave: O, onDragOver: me, onFileDialogCancel: Se, onFileDialogOpen: Me, preventDropOnDocument: Pe, useFsAccessApi: he, getFilesFromEvent: A, validator: T, rejectColor: at, acceptColor: N, enablePointerEvents: rt, loaderProps: ge, inputProps: ye, mod: _e, attributes: se, ..._ } = t, ie = pe({
    name: "Dropzone",
    classes: Re,
    props: t,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: se,
    vars: d,
    varsResolver: Dn
  }), { getRootProps: $e, getInputProps: ae, isDragAccept: J, isDragReject: He, isDragActive: B, open: Ge } = En({
    onDrop: F,
    onDropAccepted: v,
    onDropRejected: j,
    disabled: y || b,
    accept: Array.isArray(f) ? f.reduce((ve, Ue) => ({
      ...ve,
      [Ue]: []
    }), {}) : f,
    multiple: w,
    maxSize: u,
    maxFiles: R,
    autoFocus: I,
    noClick: !P,
    noDrag: !fe,
    noDragEventsBubbling: !Q,
    noKeyboard: !K,
    onDragEnter: W,
    onDragLeave: O,
    onDragOver: me,
    onFileDialogCancel: Se,
    onFileDialogOpen: Me,
    preventDropOnDocument: Pe,
    useFsAccessApi: he,
    validator: T,
    ...A ? { getFilesFromEvent: ia(A) } : null
  });
  Ze(D, Ge);
  const be = B && J, xe = B && He, X = !be && !xe;
  return /* @__PURE__ */ n.jsx(bs, {
    value: {
      accept: be,
      reject: xe,
      idle: X
    },
    children: /* @__PURE__ */ n.jsxs(te, {
      ...$e(),
      ...ie("root", { focusable: !0 }),
      ..._,
      mod: [{
        accept: be,
        reject: xe,
        idle: X,
        disabled: y,
        loading: b,
        "activate-on-click": P
      }, _e],
      children: [
        /* @__PURE__ */ n.jsx(st, {
          visible: b,
          overlayProps: { radius: h },
          unstyled: i,
          loaderProps: ge
        }),
        /* @__PURE__ */ n.jsx("input", {
          ...ae(ye),
          name: k
        }),
        /* @__PURE__ */ n.jsx("div", {
          ...ie("inner"),
          "data-enable-pointer-events": rt || void 0,
          children: C
        })
      ]
    })
  });
});
ne.classes = Re;
ne.varsResolver = Dn;
ne.displayName = "@mantine/dropzone/Dropzone";
ne.Accept = vs;
ne.Idle = ws;
ne.Reject = js;
const ca = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: wt("max"),
  withinPortal: !0
}, Ct = Ce((e) => {
  const t = V("DropzoneFullScreen", ca, e), { classNames: s, className: a, style: r, styles: l, unstyled: i, vars: d, active: h, onDrop: y, onReject: b, zIndex: w, withinPortal: u, portalProps: f, attributes: C, mod: F, ...v } = t, j = pe({
    name: "DropzoneFullScreen",
    classes: Re,
    props: t,
    className: a,
    style: r,
    classNames: s,
    styles: l,
    unstyled: i,
    attributes: C,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: D, resolvedStyles: k } = Zn({
    classNames: s,
    styles: l,
    props: t
  }), [R, I] = c.useState(0), [P, { open: fe, close: Q }] = rs(!1), K = (O) => {
    O.dataTransfer?.types.includes("Files") && (I((me) => me + 1), fe());
  }, W = () => {
    I((O) => O - 1);
  };
  return c.useEffect(() => {
    R === 0 && Q();
  }, [R]), c.useEffect(() => {
    if (h)
      return document.addEventListener("dragenter", K, !1), document.addEventListener("dragleave", W, !1), () => {
        document.removeEventListener("dragenter", K, !1), document.removeEventListener("dragleave", W, !1);
      };
  }, [h]), /* @__PURE__ */ n.jsx(tn, {
    ...f,
    withinPortal: u,
    children: /* @__PURE__ */ n.jsx(te, {
      ...j("fullScreen", { style: {
        opacity: P ? 1 : 0,
        pointerEvents: P ? "all" : "none",
        zIndex: w
      } }),
      children: /* @__PURE__ */ n.jsx(ne, {
        activateOnClick: !1,
        ...v,
        classNames: D,
        styles: k,
        unstyled: i,
        className: Re.dropzone,
        onDrop: (O) => {
          y?.(O), Q(), I(0);
        },
        onReject: (O) => {
          b?.(O), Q(), I(0);
        }
      })
    })
  });
});
Ct.classes = Re;
Ct.displayName = "@mantine/dropzone/DropzoneFullScreen";
ne.FullScreen = Ct;
const da = ne;
let Cn = null;
function $a(e) {
  Cn = e;
}
const E = (e) => /* @__PURE__ */ n.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), Ht = {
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
}, Gt = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, ce = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, We = {
  root: { width: "100%", minHeight: "3rem" },
  inner: { width: "100%" },
  label: {
    display: "grid",
    width: "100%",
    gridTemplateColumns: "2rem minmax(0, 1fr)",
    alignItems: "center",
    gap: "0.75rem",
    textAlign: "left"
  }
}, ua = {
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
function pa() {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("span", { className: "brand", children: [
      /* @__PURE__ */ n.jsxs("svg", { className: "brand-mark", viewBox: "0 0 64 64", fill: "none", "aria-hidden": "true", focusable: "false", children: [
        /* @__PURE__ */ n.jsx("path", { d: "M32 6 57 19 32 32 7 19 32 6Z", fill: "#ef3325", opacity: ".28" }),
        /* @__PURE__ */ n.jsx("path", { d: "M32 19 57 32 32 45 7 32l25-13Z", fill: "#ef3325", opacity: ".58" }),
        /* @__PURE__ */ n.jsx("path", { d: "M32 32 57 45 32 58 7 45l25-13Z", fill: "#ef3325" }),
        /* @__PURE__ */ n.jsx("path", { d: "m32 17 10 5.2-10 5.2-10-5.2L32 17Z", fill: "white", opacity: ".94" })
      ] }),
      /* @__PURE__ */ n.jsx("span", { className: "brand-name", children: "Assemblash" })
    ] }),
    /* @__PURE__ */ n.jsx(M, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: E("ph-house") })
  ] });
}
function fa() {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ n.jsx(M, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: E("ph-plus") }),
      /* @__PURE__ */ n.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ n.jsxs(x, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: ce, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          E("ph-plus"),
          /* @__PURE__ */ n.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ n.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ n.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ n.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ n.jsxs(x, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: Gt, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        E("ph-clock-counter-clockwise"),
        /* @__PURE__ */ n.jsxs("span", { children: [
          /* @__PURE__ */ n.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ n.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ n.jsx(M, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: E("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ n.jsx(M, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: E("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ n.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ n.jsx(M, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: E("ph-gear-six") }),
      /* @__PURE__ */ n.jsxs(x, { id: "export", className: "button button-primary export-button", type: "button", styles: Gt, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        E("ph-export"),
        /* @__PURE__ */ n.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        E("ph-caret-down")
      ] })
    ] })
  ] });
}
const ma = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" }
];
function ha() {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    ma.map((e) => /* @__PURE__ */ n.jsxs(x, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: Ht, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      E(e.icon),
      /* @__PURE__ */ n.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ n.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ n.jsxs(x, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: Ht, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      E("ph-sidebar-simple"),
      /* @__PURE__ */ n.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function ga() {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ n.jsx(L, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ n.jsx(M, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: E("ph-x") })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "add-section", id: "add-text-section", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "section-title", children: [
        /* @__PURE__ */ n.jsx("h3", { children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
        E("ph-caret-up")
      ] }),
      /* @__PURE__ */ n.jsx(x, { className: "text-preset plain", type: "button", variant: "default", styles: ce, "data-text-preset": "plain", children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "text.plain", children: "Plain text" }) }),
      /* @__PURE__ */ n.jsx(x, { className: "text-preset heading", type: "button", variant: "default", styles: ce, "data-text-preset": "heading", children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "text.heading", children: "Heading" }) }),
      /* @__PURE__ */ n.jsx(x, { className: "text-preset subheading", type: "button", variant: "default", styles: ce, "data-text-preset": "subheading", children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "text.subheading", children: "Subheading" }) }),
      /* @__PURE__ */ n.jsx(x, { className: "text-preset body", type: "button", variant: "default", styles: ce, "data-text-preset": "body", children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "text.body", children: "Body text" }) })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "add-section", id: "add-shape-section", hidden: !0, children: [
      /* @__PURE__ */ n.jsx("div", { className: "section-title", children: /* @__PURE__ */ n.jsx("h3", { children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "toolbar.elementsButton", children: "Elements" }) }) }),
      /* @__PURE__ */ n.jsxs("div", { className: "shape-row", children: [
        /* @__PURE__ */ n.jsx(L, { className: "element-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ n.jsxs(x, { className: "shape-preset", type: "button", variant: "default", radius: 12, styles: We, "data-shape": "rect", children: [
          /* @__PURE__ */ n.jsx("span", { className: "shape-preset-icon", children: E("ph-square") }),
          /* @__PURE__ */ n.jsx("span", { "data-i18n": "shapes.rectangle", children: "Rectangle" })
        ] }),
        /* @__PURE__ */ n.jsxs(x, { className: "shape-preset", type: "button", variant: "default", radius: 12, styles: We, "data-shape": "ellipse", children: [
          /* @__PURE__ */ n.jsx("span", { className: "shape-preset-icon", children: E("ph-circle") }),
          /* @__PURE__ */ n.jsx("span", { "data-i18n": "shapes.ellipse", children: "Ellipse" })
        ] }),
        /* @__PURE__ */ n.jsx(L, { className: "element-group-title", "data-i18n": "elements.lines", children: "Lines" }),
        /* @__PURE__ */ n.jsxs(x, { className: "shape-preset", type: "button", variant: "default", radius: 12, styles: We, "data-shape": "line", children: [
          /* @__PURE__ */ n.jsx("span", { className: "shape-preset-icon", children: E("ph-line-segment") }),
          /* @__PURE__ */ n.jsx("span", { "data-i18n": "shapes.line", children: "Line" })
        ] }),
        /* @__PURE__ */ n.jsx(L, { className: "element-group-title", "data-i18n": "elements.paths", children: "Paths" }),
        /* @__PURE__ */ n.jsxs(x, { className: "shape-preset", type: "button", variant: "default", radius: 12, styles: We, "data-shape": "path", children: [
          /* @__PURE__ */ n.jsx("span", { className: "shape-preset-icon", children: E("ph-bezier-curve") }),
          /* @__PURE__ */ n.jsx("span", { "data-i18n": "shapes.path", children: "Path" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "add-section", id: "add-upload-section", hidden: !0, children: [
      /* @__PURE__ */ n.jsx("div", { className: "section-title", children: /* @__PURE__ */ n.jsx("h3", { children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "toolbar.uploadsButton", children: "Uploads" }) }) }),
      /* @__PURE__ */ n.jsxs(
        da,
        {
          id: "upload-dropzone",
          className: "upload-dropzone",
          styles: ua,
          multiple: !1,
          dragEventsBubbling: !1,
          accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
          inputProps: { id: "image-file" },
          onDrop: (e) => {
            e[0] && Cn?.(e[0]);
          },
          onReject: (e) => {
            const t = document.getElementById("upload-feedback");
            t && e[0] && (t.textContent = p("uploads.failed", { name: e[0].file.name }));
          },
          children: [
            E("ph-cloud-arrow-up"),
            /* @__PURE__ */ n.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
            /* @__PURE__ */ n.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
          ]
        }
      ),
      /* @__PURE__ */ n.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" }),
      /* @__PURE__ */ n.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
      /* @__PURE__ */ n.jsxs(x, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: ce, children: [
        E("ph-chart-bar"),
        /* @__PURE__ */ n.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "add-section", id: "add-template-section", hidden: !0, children: [
      /* @__PURE__ */ n.jsx("div", { className: "section-title", children: /* @__PURE__ */ n.jsx("h3", { children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "toolbar.templatesButton", children: "Templates" }) }) }),
      /* @__PURE__ */ n.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ n.jsxs(x, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: ce, children: [
        E("ph-layout"),
        /* @__PURE__ */ n.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { className: "add-section", id: "add-fonts-section", hidden: !0, children: [
      /* @__PURE__ */ n.jsx("div", { className: "section-title", children: /* @__PURE__ */ n.jsx("h3", { children: /* @__PURE__ */ n.jsx("span", { "data-i18n": "toolbar.fontsButton", children: "Fonts" }) }) }),
      /* @__PURE__ */ n.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ n.jsx("div", { id: "fonts-mantine-mount" })
    ] })
  ] });
}
function ya() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), s = document.getElementById("chrome-toolrail-root"), a = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(s instanceof HTMLElement) || !(a instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  U("chrome-brand", e, /* @__PURE__ */ n.jsx(pa, {})), U("chrome-header", t, /* @__PURE__ */ n.jsx(fa, {})), U("chrome-tools", s, /* @__PURE__ */ n.jsx(ha, {})), U("chrome-add", a, /* @__PURE__ */ n.jsx(ga, {}));
}
let Xe = {
  message: p("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, ht = "ph-check-circle", gt = "save.allChangesSaved";
const yt = /* @__PURE__ */ new Set();
function Fe(e) {
  Xe = { ...Xe, ...e };
  for (const t of yt) t();
}
function ba(e) {
  return yt.add(e), () => {
    yt.delete(e);
  };
}
function Ft() {
  return c.useSyncExternalStore(ba, () => Xe);
}
function xa() {
  oe();
  const [e, t] = c.useState({ icon: ht, key: gt });
  return c.useEffect(() => (bt = t, t({ icon: ht, key: gt }), () => {
    bt = null;
  }), []), /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("i", { className: `ph ${e.icon}`, title: p(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ n.jsx("span", { className: "save-text", children: p(e.key) })
  ] });
}
let bt = null;
function va({ onConsent: e, onDismiss: t }) {
  oe();
  const s = Ft(), a = s.banner;
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ n.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !s.consentVisible,
          "aria-label": p("updates.consentLabel"),
          children: [
            /* @__PURE__ */ n.jsx(L, { className: "notice-text", children: p("updates.consentQuestion") }),
            /* @__PURE__ */ n.jsxs(Yt, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ n.jsx(
                x,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: p("updates.checkButton")
                }
              ),
              /* @__PURE__ */ n.jsx(
                x,
                {
                  id: "consent-off",
                  className: "button button-quiet",
                  type: "button",
                  variant: "subtle",
                  onClick: () => e("off"),
                  children: p("updates.dontCheckButton")
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ n.jsxs(
        "section",
        {
          id: "update-banner",
          className: "notice-bar update float-surface",
          hidden: !a,
          "aria-label": p("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ n.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ n.jsx(L, { id: "update-banner-text", className: "notice-text", "data-version": a?.version ?? "", children: a?.text ?? "" }),
            a?.notesUrl ? /* @__PURE__ */ n.jsx(Qe, { id: "update-banner-link", href: a.notesUrl, target: "_blank", rel: "noopener noreferrer", children: p("updates.releaseNotes") }) : /* @__PURE__ */ n.jsx(Qe, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: p("updates.releaseNotes") }),
            /* @__PURE__ */ n.jsx(
              M,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: p("updates.dismiss"),
                "aria-label": p("updates.dismissShort"),
                onClick: () => a && t(a.version),
                children: /* @__PURE__ */ n.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ n.jsx(
      L,
      {
        id: "status",
        className: "status-line",
        component: "div",
        "data-kind": s.kind,
        "aria-live": "polite",
        title: s.message,
        children: s.message
      }
    )
  ] });
}
function ja() {
  oe();
  const e = Ft().agents, t = e ? Zt("agents.connected", e) : "";
  return /* @__PURE__ */ n.jsx("span", { id: "agents-connected", className: "agents-connected", hidden: !e, title: t, children: e ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
    /* @__PURE__ */ n.jsx("span", { className: "agents-count", "aria-hidden": "true", children: e }),
    /* @__PURE__ */ n.jsx("span", { className: "sr-only", children: t })
  ] }) : null });
}
function wa() {
  oe();
  const e = Ft().dimensions;
  return /* @__PURE__ */ n.jsx("span", { id: "document-dimensions", children: e ?? p("projects.noneOpen") });
}
function Ha(e, t, s) {
  U(
    "status-chrome",
    e,
    /* @__PURE__ */ n.jsx(va, { onConsent: t, onDismiss: s })
  );
}
function Ga(e) {
  U("agent-indicator", e, /* @__PURE__ */ n.jsx(ja, {}));
}
function Ua(e, t = "info") {
  Fe({ message: e, kind: t });
}
function Va(e) {
  Fe({ kind: e });
}
function Ka() {
  return Xe.kind;
}
function Wa(e) {
  Fe({ dimensions: e });
}
function qa(e) {
  Fe({ agents: e });
}
function Ya(e) {
  Fe({ consentVisible: e });
}
function Za(e) {
  Fe({ banner: e });
}
function Qa(e, t) {
  ht = e, gt = t, bt?.({ icon: e, key: t });
}
function Na(e) {
  U("save-indicator", e, /* @__PURE__ */ n.jsx(xa, {}));
}
const Fn = [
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
], Ea = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Da(e, t) {
  const s = e.split("+"), a = s[s.length - 1] ?? "", r = new Set(s.slice(0, -1).filter((l) => Ea.has(l)));
  return t.key.toLowerCase() === a.toLowerCase() && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && t.shiftKey === r.has("Shift");
}
function Ja(e, t) {
  const s = Fn.find((a) => a.id === e);
  return s ? s.bindings.filter((a) => Da(a.keys, t)).map((a) => a.scope) : [];
}
function Ca() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function Fa(e) {
  return (Fn.find((a) => a.id === e)?.bindings[0]?.keys ?? "").replace("Mod", Ca() ? "⌘" : "Ctrl");
}
const de = (e) => /* @__PURE__ */ n.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Sa() {
  return oe(), /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { id: "canvas-empty", className: "canvas-empty", children: [
      /* @__PURE__ */ n.jsx("div", { className: "empty-mark", children: de("ph-sparkle") }),
      /* @__PURE__ */ n.jsx("p", { className: "eyebrow", children: p("editor.structuredEyebrow") }),
      /* @__PURE__ */ n.jsxs("h1", { children: [
        p("editor.emptyTitleFirst"),
        /* @__PURE__ */ n.jsx("br", {}),
        p("editor.emptyTitleSecond")
      ] }),
      /* @__PURE__ */ n.jsx("p", { children: p("editor.emptyDescription") }),
      /* @__PURE__ */ n.jsxs(x, { id: "empty-create", className: "button button-primary", type: "button", variant: "filled", children: [
        de("ph-plus"),
        " ",
        p("editor.createProject")
      ] }),
      /* @__PURE__ */ n.jsx("div", { id: "recents-mount" })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": p("canvas.label"), children: [
      /* @__PURE__ */ n.jsx("img", { id: "canvas-image", alt: "" }),
      /* @__PURE__ */ n.jsx("div", { id: "overlay" })
    ] })
  ] });
}
let Sn = !1;
const xt = /* @__PURE__ */ new Set();
function Xa(e) {
  Sn = e;
  for (const t of xt) t();
}
function Pa(e) {
  return xt.add(e), () => {
    xt.delete(e);
  };
}
function Aa() {
  oe();
  const e = c.useSyncExternalStore(Pa, () => Sn), t = `${p(e ? "panels.showAll" : "panels.hideAll")} (${Fa("panels.toggle")})`;
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": p("canvas.zoomLabel"), children: [
      /* @__PURE__ */ n.jsxs(
        x,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: p("editor.canvasSizeBackground"),
          "aria-label": p("editor.canvasSizeBackground"),
          children: [
            de("ph-frame-corners"),
            /* @__PURE__ */ n.jsx(wa, {})
          ]
        }
      ),
      /* @__PURE__ */ n.jsx(M, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: p("canvas.zoomOut"), "aria-label": p("canvas.zoomOut"), children: de("ph-minus") }),
      /* @__PURE__ */ n.jsx(x, { id: "zoom-value", type: "button", title: p("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: p("canvas.zoomFit") }),
      /* @__PURE__ */ n.jsx(M, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: p("canvas.zoomIn"), "aria-label": p("canvas.zoomIn"), children: de("ph-plus") }),
      /* @__PURE__ */ n.jsx(x, { id: "zoom-100", type: "button", title: p("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ n.jsx(M, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: p("canvas.zoomFitButton"), "aria-label": p("canvas.zoomFitButton"), children: de("ph-corners-out") }),
      /* @__PURE__ */ n.jsx(
        M,
        {
          id: "panels-toggle",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          "aria-pressed": e,
          title: t,
          "aria-label": t,
          children: de(e ? "ph-eye-slash" : "ph-eye")
        }
      )
    ] }),
    /* @__PURE__ */ n.jsx("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: p("canvas.panHint") })
  ] });
}
function ka(e) {
  U("canvas-surface", e, /* @__PURE__ */ n.jsx(Sa, {}));
}
function Ia(e) {
  U("canvas-controls", e, /* @__PURE__ */ n.jsx(Aa, {}));
}
function Ra({
  projects: e,
  onOpen: t,
  onRename: s,
  onDelete: a
}) {
  return oe(), /* @__PURE__ */ n.jsx(
    Et,
    {
      id: "recents",
      className: "recents",
      type: "container",
      cols: { base: 1, "30rem": 2 },
      spacing: "sm",
      "aria-label": p("projects.recentLabel"),
      hidden: e.length < 2,
      children: e.map(({ project: r, thumbnail: l }) => {
        const i = r.name ?? r.id;
        return /* @__PURE__ */ n.jsxs(Le, { component: "article", className: "recent-card", withBorder: !0, radius: "md", padding: "xs", children: [
          /* @__PURE__ */ n.jsx(
            Qn,
            {
              className: "recent",
              type: "button",
              title: `${i} — ${Zt("projects.layerCount", r.layers)}`,
              onClick: () => t(r.id),
              children: /* @__PURE__ */ n.jsxs(Jn, { gap: "xs", children: [
                l && /* @__PURE__ */ n.jsx(
                  nt,
                  {
                    className: "recent-thumbnail",
                    src: l,
                    alt: "",
                    h: 64,
                    fit: "contain",
                    styles: { root: { backgroundColor: "var(--color-canvas)" } }
                  }
                ),
                /* @__PURE__ */ n.jsx(L, { size: "sm", fw: 600, lineClamp: 1, children: i })
              ] })
            }
          ),
          /* @__PURE__ */ n.jsxs(Yt, { className: "recent-controls", gap: "xs", grow: !0, wrap: "nowrap", children: [
            /* @__PURE__ */ n.jsx(
              x,
              {
                className: "small recent-rename",
                type: "button",
                size: "xs",
                variant: "subtle",
                title: p("projects.renameNamed", { name: i }),
                onClick: () => s(r.id, r.name ?? null),
                children: p("projects.rename")
              }
            ),
            /* @__PURE__ */ n.jsx(
              x,
              {
                className: "small recent-delete",
                type: "button",
                size: "xs",
                variant: "subtle",
                title: p("projects.deleteNamed", { name: i }),
                onClick: () => a(r.id, r.name ?? null),
                children: p("common.delete")
              }
            )
          ] })
        ] }, r.id);
      })
    }
  );
}
function er(e, t, s, a, r) {
  U(
    "recent-projects",
    e,
    /* @__PURE__ */ n.jsx(Ra, { projects: t, onOpen: s, onRename: a, onDelete: r })
  );
}
const za = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], Oa = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let et = !1, vt = null;
function tr(e) {
  et = e, vt?.(e);
}
function nr() {
  return et;
}
function Ta() {
  oe();
  const [e, t] = c.useState(et);
  return c.useEffect(() => (vt = t, t(et), () => {
    vt = null;
  }), []), /* @__PURE__ */ n.jsxs(Vt, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ n.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ n.jsx(L, { component: "strong", children: p("position.title") }),
      /* @__PURE__ */ n.jsx(M, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: p("position.close"), "aria-label": p("position.close"), children: /* @__PURE__ */ n.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { children: [
      /* @__PURE__ */ n.jsx(L, { component: "h3", children: p("position.alignCanvas") }),
      /* @__PURE__ */ n.jsx("div", { className: "anchor-grid", children: za.map(([s, a, r]) => /* @__PURE__ */ n.jsx(
        M,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": s,
          title: p(r),
          "aria-label": p(r),
          children: /* @__PURE__ */ n.jsx("i", { className: `ph ${a}`, "aria-hidden": "true" })
        },
        s
      )) })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { children: [
      /* @__PURE__ */ n.jsx(L, { component: "h3", children: p("position.alignSelection") }),
      /* @__PURE__ */ n.jsx("div", { className: "popover-actions", children: Oa.map(([s, a]) => /* @__PURE__ */ n.jsx(x, { type: "button", variant: "default", "data-layout": s, children: p(a) }, s)) })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { children: [
      /* @__PURE__ */ n.jsx(L, { component: "h3", children: p("position.distribute") }),
      /* @__PURE__ */ n.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ n.jsxs(x, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ n.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          p("position.horizontal")
        ] }),
        /* @__PURE__ */ n.jsxs(x, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ n.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          p("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("section", { children: [
      /* @__PURE__ */ n.jsx(L, { component: "h3", children: p("position.size") }),
      /* @__PURE__ */ n.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function Ba(e) {
  U("position-popover", e, /* @__PURE__ */ n.jsx(Ta, {}));
}
const Pn = document.getElementById("mantine-root");
if (!(Pn instanceof HTMLElement)) throw new Error("Missing Mantine root");
const An = document.getElementById("canvas-surface-root");
if (!(An instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const kn = document.getElementById("canvas-controls-root");
if (!(kn instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
Xn(Pn);
ya();
ka(An);
Ia(kn);
const In = document.getElementById("save-state");
if (!(In instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Na(In);
const Rn = document.getElementById("position-popover-root");
if (!(Rn instanceof HTMLElement)) throw new Error("Missing position popover mount");
Ba(Rn);
import("./chunk-app.js");
export {
  tn as O,
  Et as S,
  Ie as a,
  Ze as b,
  Qt as c,
  Ka as d,
  Ha as e,
  Ga as f,
  wt as g,
  Ja as h,
  es as i,
  Qa as j,
  Ya as k,
  Ua as l,
  as as m,
  tr as n,
  Xa as o,
  nr as p,
  Fa as q,
  Za as r,
  Va as s,
  qa as t,
  _a as u,
  er as v,
  Wa as w,
  $a as x
};
