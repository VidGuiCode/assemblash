import { r as d, p as Ze, l as Me, u as V, a as fe, j as s, B as ne, c as Le, n as Ct, o as Zt, q as Zn, f as Pe, t as Qn, v as Xn, w as es, T as L, d as ts, P as Qt, x as te, y as Xt, z as ns, L as ss, C as en, I as tn, D as Je, E as as, b as os, i as se, k as N, m as q, A as U, G as nn, U as rs, S as is, s as cs } from "./chunk-mantine-root.js";
import { t as u, formatNumber as Mt, formatCount as sn } from "./i18n.js";
function ls(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== d.Fragment : !1;
}
function an(e) {
  const t = d.createContext(null);
  return [t, () => {
    const a = d.use(t);
    if (a === null) throw new Error(e);
    return a;
  }];
}
const ds = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function Pt(e) {
  return ds[e];
}
function us(e, t) {
  return e in t ? Ze(t[e]) : Ze(e);
}
function ps(e, t) {
  const n = e.map((a) => ({
    value: a,
    px: us(a, t)
  }));
  return n.sort((a, o) => a.px - o.px), n;
}
function Ce(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Lt(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function Qe(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function fs(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((a) => {
      const o = Qe(a, n);
      o && t.set(a, o);
    }), t.size > 0) return () => {
      e.forEach((a) => {
        const o = t.get(a);
        o && typeof o == "function" ? o() : Qe(a, null);
      }), t.clear();
    };
  };
}
function po(...e) {
  return d.useCallback(fs(...e), e);
}
function ms(e = !1, t = {}) {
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
var on = { root: "m_9814e45f" };
const hs = { zIndex: Pt("modal") }, rn = Le((e, { gradient: t, color: n, backgroundOpacity: a, blur: o, radius: i, zIndex: r }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || a !== void 0) && Zn(n || "#000", a ?? 0.6) || void 0,
  "--overlay-filter": o ? `blur(${Zt(o)})` : void 0,
  "--overlay-radius": i === void 0 ? void 0 : Ct(i),
  "--overlay-z-index": r?.toString()
} })), Oe = Me((e) => {
  const t = V("Overlay", hs, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, fixed: f, center: h, children: y, radius: j, zIndex: p, gradient: m, blur: D, color: C, backgroundOpacity: v, mod: w, attributes: E, ...k } = t, O = fe({
    name: "Overlay",
    props: t,
    classes: on,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: E,
    vars: l,
    varsResolver: rn
  });
  return /* @__PURE__ */ s.jsx(ne, {
    ...O("root"),
    mod: [{
      center: h,
      fixed: f
    }, w],
    ...k,
    children: y
  });
});
Oe.classes = on;
Oe.varsResolver = rn;
Oe.displayName = "@mantine/core/Overlay";
function mt(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let Se = null;
function gs({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || mt(n) : e;
  if (t) {
    if (Se) {
      if (document.body.contains(Se)) return Se;
      Se = null;
    }
    const a = document.querySelector("[data-mantine-shared-portal-node]");
    if (a)
      return Se = a, a;
    const o = mt(n);
    return o.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(o), Se = o, o;
  }
  return mt(n);
}
const ys = { reuseTargetNode: !0 }, cn = Pe((e) => {
  const { children: t, target: n, reuseTargetNode: a, ref: o, ...i } = V("Portal", ys, e), [r, l] = d.useState(!1), f = d.useRef(null);
  return Qn(() => (l(!0), f.current = gs({
    target: n,
    reuseTargetNode: a,
    ...i
  }), Qe(o, f.current), !n && !a && f.current && document.body.appendChild(f.current), () => {
    !n && !a && f.current && document.body.removeChild(f.current);
  }), [n]), !r || !f.current ? null : Xn.createPortal(/* @__PURE__ */ s.jsx(s.Fragment, { children: t }), f.current);
});
cn.displayName = "@mantine/core/Portal";
const ln = Pe(({ withinPortal: e = !0, children: t, ...n }) => es() === "test" || !e ? /* @__PURE__ */ s.jsx(s.Fragment, { children: t }) : /* @__PURE__ */ s.jsx(cn, {
  ...n,
  children: t
}));
ln.displayName = "@mantine/core/OptionalPortal";
var dn = { root: "m_849cf0da" };
const bs = { underline: "hover" }, Xe = Me((e) => {
  const { underline: t, className: n, unstyled: a, mod: o, ...i } = V("Anchor", bs, e);
  return /* @__PURE__ */ s.jsx(L, {
    component: "a",
    className: ts({ [dn.root]: !a }, n),
    ...i,
    mod: [{ underline: t }, o],
    __staticSelector: "Anchor",
    unstyled: a
  });
});
Xe.classes = dn;
Xe.displayName = "@mantine/core/Anchor";
const [xs, js] = an("Card component was not found in tree");
var Rt = {
  root: "m_e615b15f",
  section: "m_599a2148"
};
const st = Me((e) => {
  const { classNames: t, className: n, style: a, styles: o, vars: i, withBorder: r, inheritPadding: l, mod: f, ...h } = V("CardSection", null, e), y = js();
  return /* @__PURE__ */ s.jsx(ne, {
    mod: [{
      "with-border": r,
      "inherit-padding": l
    }, f],
    ...y.getStyles("section", {
      className: n,
      style: a,
      styles: o,
      classNames: t
    }),
    ...h
  });
});
st.classes = Rt;
st.displayName = "@mantine/core/CardSection";
const un = Le((e, { padding: t }) => ({ root: { "--card-padding": te(t) } })), vs = { orientation: "vertical" }, Ue = Me((e) => {
  const t = V("Card", vs, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, children: f, padding: h, attributes: y, orientation: j, ...p } = t, m = fe({
    name: "Card",
    props: t,
    classes: Rt,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: y,
    vars: l,
    varsResolver: un
  }), D = d.Children.toArray(f), C = D.map((v, w) => typeof v == "object" && v && "type" in v && (v.type === st || v.type?.displayName === "@mantine/core/CardSection") ? d.cloneElement(v, {
    "data-orientation": j,
    "data-first-section": w === 0 || void 0,
    "data-last-section": w === D.length - 1 || void 0
  }) : v);
  return /* @__PURE__ */ s.jsx(xs, {
    value: { getStyles: m },
    children: /* @__PURE__ */ s.jsx(Qt, {
      unstyled: r,
      "data-orientation": j,
      ...m("root"),
      ...p,
      children: C
    })
  });
});
Ue.classes = Rt;
Ue.varsResolver = un;
Ue.displayName = "@mantine/core/Card";
Ue.Section = st;
var pn = { root: "m_9e117634" };
const fn = Le((e, { radius: t, fit: n }) => ({ root: {
  "--image-radius": t === void 0 ? void 0 : Ct(t),
  "--image-object-fit": n
} })), at = Me((e) => {
  const t = V("Image", null, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, onError: f, src: h, radius: y, fit: j, fallbackSrc: p, mod: m, attributes: D, ...C } = t, [v, w] = d.useState(!h);
  d.useEffect(() => w(!h), [h]);
  const E = fe({
    name: "Image",
    classes: pn,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: D,
    vars: l,
    varsResolver: fn
  });
  return v && p ? /* @__PURE__ */ s.jsx(ne, {
    component: "img",
    src: p,
    ...E("root"),
    onError: f,
    mod: ["fallback", m],
    ...C
  }) : /* @__PURE__ */ s.jsx(ne, {
    component: "img",
    ...E("root"),
    src: h,
    onError: (k) => {
      f?.(k), w(!0);
    },
    mod: m,
    ...C
  });
});
at.classes = pn;
at.varsResolver = fn;
at.displayName = "@mantine/core/Image";
var mn = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Ut = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: Pt("overlay")
}, hn = Le((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), ot = Pe((e) => {
  const t = V("LoadingOverlay", Ut, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, transitionProps: f, loaderProps: h, overlayProps: y, visible: j, zIndex: p, attributes: m, onEnter: D, onEntered: C, onExit: v, onExited: w, ...E } = t, k = Xt(), O = fe({
    name: "LoadingOverlay",
    classes: mn,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: m,
    vars: l,
    varsResolver: hn
  }), A = {
    ...Ut.overlayProps,
    ...y
  };
  return /* @__PURE__ */ s.jsx(ns, {
    transition: "fade",
    ...f,
    mounted: !!j,
    onEnter: D,
    onEntered: C,
    onExit: v,
    onExited: w,
    children: (R) => /* @__PURE__ */ s.jsxs(ne, {
      ...O("root", { style: R }),
      ...E,
      children: [
        /* @__PURE__ */ s.jsx(ss, {
          unstyled: r,
          ...h,
          ...O("loader", {
            className: h?.className,
            style: h?.style
          })
        }),
        /* @__PURE__ */ s.jsx(Oe, {
          ...A,
          ...O("overlay", {
            className: A?.className,
            style: A?.style
          }),
          darkHidden: !0,
          unstyled: r,
          color: y?.color || k.white
        }),
        /* @__PURE__ */ s.jsx(Oe, {
          ...A,
          ...O("overlay", {
            className: A?.className,
            style: A?.style
          }),
          lightHidden: !0,
          unstyled: r,
          color: y?.color || k.colors.dark[5]
        })
      ]
    })
  });
});
ot.classes = mn;
ot.varsResolver = hn;
ot.displayName = "@mantine/core/LoadingOverlay";
function gn(e) {
  if (e !== void 0)
    return typeof e == "number" ? Zt(e) : e;
}
function ws({ spacing: e, verticalSpacing: t, cols: n, minColWidth: a, autoRows: o, selector: i }) {
  const r = Xt(), l = t === void 0 ? e : t, f = a !== void 0, h = en({
    "--sg-spacing-x": te(Ce(e)),
    "--sg-spacing-y": te(Ce(l)),
    "--sg-auto-rows": o,
    ...f ? { "--sg-min-col-width": gn(a) } : { "--sg-cols": Ce(n)?.toString() }
  }), y = Je(r.breakpoints).reduce((p, m) => (p[m] || (p[m] = {}), typeof e == "object" && e[m] !== void 0 && (p[m]["--sg-spacing-x"] = te(e[m])), typeof l == "object" && l[m] !== void 0 && (p[m]["--sg-spacing-y"] = te(l[m])), !f && typeof n == "object" && n[m] !== void 0 && (p[m]["--sg-cols"] = n[m]), p), {}), j = ps(Je(y), r.breakpoints).filter((p) => Je(y[p.value]).length > 0).map((p) => ({
    query: `(min-width: ${r.breakpoints[p.value]})`,
    styles: y[p.value]
  }));
  return /* @__PURE__ */ s.jsx(tn, {
    styles: h,
    media: j,
    selector: i
  });
}
function ht(e) {
  return typeof e == "object" && e !== null ? Je(e) : [];
}
function Ns(e) {
  return e.sort((t, n) => Ze(t) - Ze(n));
}
function Ss({ spacing: e, verticalSpacing: t, cols: n, minColWidth: a }) {
  return Ns(Array.from(/* @__PURE__ */ new Set([
    ...ht(e),
    ...ht(t),
    ...a !== void 0 ? [] : ht(n)
  ])));
}
function Es({ spacing: e, verticalSpacing: t, cols: n, minColWidth: a, autoRows: o, selector: i }) {
  const r = t === void 0 ? e : t, l = a !== void 0, f = en({
    "--sg-spacing-x": te(Ce(e)),
    "--sg-spacing-y": te(Ce(r)),
    "--sg-auto-rows": o,
    ...l ? { "--sg-min-col-width": gn(a) } : { "--sg-cols": Ce(n)?.toString() }
  }), h = Ss({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: a
  }), y = h.reduce((p, m) => (p[m] || (p[m] = {}), typeof e == "object" && e[m] !== void 0 && (p[m]["--sg-spacing-x"] = te(e[m])), typeof r == "object" && r[m] !== void 0 && (p[m]["--sg-spacing-y"] = te(r[m])), !l && typeof n == "object" && n[m] !== void 0 && (p[m]["--sg-cols"] = n[m]), p), {}), j = h.map((p) => ({
    query: `simple-grid (min-width: ${p})`,
    styles: y[p]
  }));
  return /* @__PURE__ */ s.jsx(tn, {
    styles: f,
    container: j,
    selector: i
  });
}
var yn = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Ds = {
  cols: 1,
  spacing: "md",
  type: "media"
}, It = Pe((e) => {
  const t = V("SimpleGrid", Ds, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, cols: f, verticalSpacing: h, spacing: y, type: j, minColWidth: p, autoFlow: m, autoRows: D, attributes: C, ...v } = t, w = fe({
    name: "SimpleGrid",
    classes: yn,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: C,
    vars: l
  }), E = as(), k = p !== void 0 ? m || "auto-fill" : void 0;
  return j === "container" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(Es, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ s.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ s.jsx(ne, {
      ...w("root", { className: E }),
      ...v,
      "data-auto-cols": k
    })
  })] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [/* @__PURE__ */ s.jsx(ws, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ s.jsx(ne, {
    ...w("root", { className: E }),
    ...v,
    "data-auto-cols": k
  })] });
});
It.classes = yn;
It.displayName = "@mantine/core/SimpleGrid";
const [Cs, Ps] = an("Dropzone component was not found in tree");
function kt(e) {
  const t = (n) => {
    const { children: a, ...o } = V(`Dropzone${Lt(e)}`, {}, n), i = Ps(), r = ls(a) ? a : /* @__PURE__ */ s.jsx("span", { children: a });
    return i[e] ? d.cloneElement(r, o) : null;
  };
  return t.displayName = `@mantine/dropzone/${Lt(e)}`, t;
}
const Rs = kt("accept"), Is = kt("reject"), ks = kt("idle");
var Te = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const bn = /* @__PURE__ */ new Map([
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
var As = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function pe(e, t, n) {
  const a = e, { webkitRelativePath: o } = e, i = typeof t == "string" ? t : typeof o == "string" && o.length > 0 ? o : `./${e.name}`;
  return typeof a.path != "string" && Bt(a, "path", i), n !== void 0 && Object.defineProperty(a, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Bt(a, "relativePath", i), a;
}
function Fs(e, t = bn) {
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
function Bt(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Os = [".DS_Store", "Thumbs.db"];
async function Ts(e, { mimeTypes: t = bn } = {}) {
  return (await zs(e)).map((n) => n instanceof File ? Fs(n, t) : n);
}
async function zs(e) {
  return ze(e) && xn(e.dataTransfer) ? Bs(e.dataTransfer, e.type) : $s(e) ? _s(e.clipboardData) : Ms(e) ? Ls(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Us(e) : [];
}
function xn(e) {
  return ze(e);
}
function $s(e) {
  return ze(e) && xn(e.clipboardData);
}
function Ms(e) {
  return ze(e) && ze(e.target);
}
function ze(e) {
  return typeof e == "object" && e !== null;
}
function Ls(e) {
  return et(e.target.files).map((t) => pe(t));
}
async function Us(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => pe(t));
}
async function Bs(e, t) {
  const n = et(e.items).filter((a) => a.kind === "file");
  return t !== "drop" ? n : jn(vn(await Promise.all(n.map(Hs))));
}
function _s(e) {
  const t = et(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return jn((t.length > 0 ? t : et(e.files)).map((n) => pe(n)));
}
function jn(e) {
  return e.filter((t) => Os.indexOf(t.name) === -1);
}
function et(e) {
  return e === null ? [] : Array.from(e);
}
async function Hs(e) {
  if (typeof e.webkitGetAsEntry != "function") return _t(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await wn(e);
    return n?.kind === "directory" ? Nn(n, `/${n.name}`) : Sn(t);
  }
  return _t(e, t);
}
function vn(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...vn(n)) : t.push(n);
  return t;
}
async function _t(e, t) {
  const n = e.getAsFile(), a = await wn(e);
  if (a != null) {
    const o = n ?? await a.getFile();
    return o.handle = a, pe(o);
  }
  if (!n) throw new As(e);
  return pe(n, t?.fullPath ?? void 0);
}
async function wn(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function Nn(e, t) {
  const n = [];
  for await (const a of e.values()) {
    const o = `${t}/${a.name}`;
    if (a.kind === "directory") n.push(...await Nn(a, o));
    else {
      const i = await a.getFile();
      n.push(pe(i, o, a));
    }
  }
  return n;
}
async function Gs(e) {
  return e.isDirectory ? Sn(e) : qs(e);
}
function Sn(e) {
  const t = e.createReader();
  return new Promise((n, a) => {
    const o = [];
    function i() {
      t.readEntries(async (r) => {
        if (r.length) {
          const l = Promise.all(r.map(Gs));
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
async function qs(e) {
  return new Promise((t, n) => {
    e.file((a) => {
      t(pe(a, e.fullPath));
    }, (a) => {
      n(a);
    });
  });
}
function gt(e, t) {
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
const Vs = typeof gt == "function" ? gt : gt.default, Ks = "file-invalid-type", Ws = "file-too-large", Js = "file-too-small", Ys = "too-many-files";
function Zs(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Ks,
    message: `File type must be ${n}`
  };
}
const Ht = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function En(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < Ht.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${Ht[n]}`;
}
function Gt(e) {
  return {
    code: Ws,
    message: `File is larger than ${En(e)}`
  };
}
function qt(e) {
  return {
    code: Js,
    message: `File is smaller than ${En(e)}`
  };
}
const Dn = {
  code: Ys,
  message: "Too many files"
};
function Qs(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function Cn(e, t) {
  const n = e.type === "application/x-moz-file" || Vs(e, t ?? "") || Qs(e);
  return [n, n ? null : Zs(t)];
}
function Pn(e, t, n) {
  if (_(e.size))
    if (_(t) && _(n)) {
      if (e.size > n) return [!1, Gt(n)];
      if (e.size < t) return [!1, qt(t)];
    } else {
      if (_(t) && e.size < t) return [!1, qt(t)];
      if (_(n) && e.size > n) return [!1, Gt(n)];
    }
  return [!0, null];
}
function _(e) {
  return e != null;
}
function Xs(e) {
  return e != null && typeof e.then == "function";
}
function ea({ files: e, accept: t, minSize: n, maxSize: a, multiple: o, maxFiles: i = 0, validator: r, getErrorMessage: l }) {
  const f = [], h = [], y = (p, m) => l && typeof File < "u" && m instanceof File ? {
    ...p,
    message: l(p, m)
  } : p;
  e.forEach((p) => {
    const [m, D] = Cn(p, t), [C, v] = Pn(p, n, a);
    m && C ? f.push(p) : h.push({
      file: p,
      errors: [D, v].filter((w) => w != null).map((w) => y(w, p))
    });
  });
  const j = o ? i >= 1 ? i : Number.POSITIVE_INFINITY : 1;
  return f.length > j && f.slice(j).forEach((p) => {
    h.push({
      file: p,
      errors: [y(Dn, p)]
    });
  }), h.length > 0 ? {
    verdict: "reject",
    rejections: h
  } : {
    verdict: r ? "unknown" : "accept",
    rejections: h
  };
}
function Fe(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function Ee(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], ta) : !!e.target && !!e.target.files;
}
function ta(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Vt(e) {
  e.preventDefault();
}
function na(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function sa(e) {
  return e.indexOf("Edge/") !== -1;
}
function aa(e = window.navigator.userAgent) {
  return na(e) || sa(e);
}
function G(...e) {
  return (t, ...n) => e.some((a) => (!Fe(t) && a && a(t, ...n), Fe(t)));
}
function oa() {
  return "showOpenFilePicker" in window;
}
function $e(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function Rn(e) {
  if (_(e))
    return Array.isArray(e) ? e.filter((t) => _(t) && _(t.accept)) : [{ accept: e }];
}
function ra(e) {
  const t = [], n = Object.keys(e);
  for (const a of Object.values(e)) for (const o of $e(a)) t.includes(o) || t.push(o);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function ia(e) {
  const t = Rn(e);
  if (!_(t)) return;
  const n = {};
  for (const a of t) for (const [o, i] of Object.entries(a.accept)) {
    const r = n[o] ?? (n[o] = []);
    for (const l of $e(i)) r.includes(l) || r.push(l);
  }
  return n;
}
function ca(e) {
  const t = Rn(e);
  if (!_(t)) return;
  const n = t.map((a) => {
    const o = Object.entries(a.accept).filter(([i, r]) => {
      let l = !0;
      return In(i) || (console.warn(`Skipped "${i}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), l = !1), (!(Array.isArray(r) || typeof r == "string") || !$e(r).every(yt)) && (console.warn(`Skipped "${i}" because an invalid file extension was provided.`), l = !1), l;
    }).reduce((i, [r, l]) => (i[r] = $e(l), i), {});
    return {
      description: _(a.description) && a.description !== "" ? a.description : ra(o),
      accept: o
    };
  }).filter((a) => Object.keys(a.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Kt(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (_(e)) return Object.entries(e).reduce((n, [a, o]) => {
    const i = $e(o);
    return t && pa(a) && i.some(yt) ? n.push(...i) : n.push(a, ...i), n;
  }, []).filter((n) => In(n) || yt(n)).join(",");
}
function la(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function da(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function ua(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function In(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function pa(e) {
  return e.endsWith("/*");
}
function yt(e) {
  return /^.*\.[\w]+$/.test(e);
}
const fa = d.forwardRef(({ children: e, ...t }, n) => {
  const { open: a, ...o } = kn(t);
  return d.useImperativeHandle(n, () => ({ open: a }), [a]), /* @__PURE__ */ s.jsx(s.Fragment, { children: e?.({
    ...o,
    open: a
  }) });
});
fa.displayName = "Dropzone";
const bt = {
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
function kn(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: a = Ts, maxSize: o = Number.POSITIVE_INFINITY, minSize: i = 0, multiple: r = !0, maxFiles: l = 0, onDragEnter: f, onDragLeave: h, onDragOver: y, onDrop: j, onDropAccepted: p, onDropRejected: m, onFileDialogCancel: D, onFileDialogOpen: C, useFsAccessApi: v = !1, autoFocus: w = !1, preventDropOnDocument: E = !0, noClick: k = !1, noKeyboard: O = !1, noDrag: A = !1, noDragEventsBubbling: R = !1, noPaste: me = !1, onError: Q, validator: K, getErrorMessage: W } = e, z = d.useMemo(() => ia(t), [t]), he = d.useMemo(() => Kt(z), [z]), Ie = d.useMemo(() => Kt(z, { omitWildcardMimeTypesWithExtensions: !0 }), [z]), Be = d.useMemo(() => ca(t), [t]), ke = d.useMemo(() => typeof C == "function" ? C : Wt, [C]), ge = d.useMemo(() => typeof D == "function" ? D : Wt, [D]), I = d.useRef(null), $ = d.useRef(null), [ct, S] = d.useReducer(ma, bt), { isFocused: lt, isFileDialogActive: ye } = ct, be = d.useRef(ye);
  be.current = ye;
  const _e = d.useRef(null), oe = d.useCallback(() => {
    _e.current?.abort();
    const c = new AbortController();
    return _e.current = c, S({
      type: "setProcessing",
      isProcessing: !0
    }), c.signal;
  }, []), B = d.useCallback((c) => {
    c.aborted || S({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), de = d.useRef(typeof window < "u" && window.isSecureContext && v && oa()), He = () => {
    !de.current && ye && setTimeout(() => {
      if ($.current) {
        const { files: c } = $.current;
        c?.length || (S({ type: "closeDialog" }), ge());
      }
    }, 300);
  };
  d.useEffect(() => (window.addEventListener("focus", He, !1), () => {
    window.removeEventListener("focus", He, !1);
  }), [
    $,
    ye,
    ge,
    de
  ]);
  const re = d.useRef([]), X = d.useRef([]), Ge = (c) => {
    I.current && c.target && I.current.contains(c.target) && c.defaultPrevented || (c.preventDefault(), re.current = []);
  };
  d.useEffect(() => (E && (document.addEventListener("dragover", Vt, !1), document.addEventListener("drop", Ge, !1)), () => {
    E && (document.removeEventListener("dragover", Vt), document.removeEventListener("drop", Ge));
  }), [I, E]), d.useEffect(() => {
    const c = (J) => {
      J.target && (X.current = [...X.current, J.target]), Ee(J) && S({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, g = (J) => {
      X.current = X.current.filter((ie) => ie !== J.target && ie !== null), !(X.current.length > 0) && S({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, b = () => {
      X.current = [], S({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, H = () => {
      X.current = [], S({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", c, !1), document.addEventListener("dragleave", g, !1), document.addEventListener("dragend", b, !1), document.addEventListener("drop", H, !1), () => {
      document.removeEventListener("dragenter", c), document.removeEventListener("dragleave", g), document.removeEventListener("dragend", b), document.removeEventListener("drop", H);
    };
  }, [I]), d.useEffect(() => (!n && w && I.current && I.current.focus(), () => {
  }), [
    I,
    w,
    n
  ]);
  const M = d.useCallback((c) => {
    Q ? Q(c) : console.error(c);
  }, [Q]), qe = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Ae(c), !be.current && (re.current = [...re.current, c.target], Ee(c) && Promise.resolve(a(c)).then((g) => {
      if (Fe(c) && !R) return;
      const b = g.length > 0 ? ea({
        files: g,
        accept: he,
        minSize: i,
        maxSize: o,
        multiple: r,
        maxFiles: l,
        validator: K,
        getErrorMessage: W
      }) : null;
      S({
        isDragAccept: b?.verdict === "accept",
        isDragReject: b?.verdict === "reject",
        isDragUnknown: b?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: b?.rejections ?? [],
        type: "setDraggedFiles"
      }), f && f(c);
    }).catch((g) => M(g)));
  }, [
    a,
    f,
    M,
    R,
    he,
    i,
    o,
    r,
    l,
    K,
    W
  ]), xe = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Ae(c), be.current) return !1;
    const g = Ee(c);
    if (g && c.dataTransfer) try {
      c.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return g && y && y(c), !1;
  }, [y, R]), je = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Ae(c);
    const g = re.current.filter((H) => I.current?.contains(H)), b = g.indexOf(c.target);
    b !== -1 && g.splice(b, 1), re.current = g, !(g.length > 0) && (S({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), Ee(c) && h && h(c));
  }, [
    I,
    h,
    R
  ]), ee = d.useCallback(async (c, g, b) => {
    const H = (P, T) => W ? {
      ...P,
      message: W(P, T)
    } : P, J = (P) => {
      const T = [], Y = [];
      P.forEach(({ file: Z, accepted: Kn, acceptError: Wn, sizeMatch: Jn, sizeError: Yn, customErrors: ut }) => {
        if (Kn && Jn && !ut) T.push(Z);
        else {
          let pt = [Wn, Yn];
          ut && (pt = pt.concat(ut)), Y.push({
            file: Z,
            errors: pt.filter((ft) => ft != null).map((ft) => H(ft, Z))
          });
        }
      });
      const Ne = r ? l >= 1 ? l : Number.POSITIVE_INFINITY : 1;
      T.length > Ne && T.splice(Ne).forEach((Z) => {
        Y.push({
          file: Z,
          errors: [H(Dn, Z)]
        });
      }), S({
        acceptedFiles: T,
        fileRejections: Y,
        type: "setFiles"
      }), j && j(T, Y, g), Y.length > 0 && m && m(Y, g), T.length > 0 && p && p(T, g);
    }, ie = c.map((P) => {
      const [T, Y] = Cn(P, Ie), [Ne, Z] = Pn(P, i, o);
      return {
        file: P,
        accepted: T,
        acceptError: Y,
        sizeMatch: Ne,
        sizeError: Z,
        customErrors: K ? K(P) : null
      };
    });
    if (!ie.some(({ customErrors: P }) => Xs(P))) {
      J(ie);
      return;
    }
    let We;
    try {
      We = await Promise.all(ie.map(async ({ customErrors: P, ...T }) => ({
        ...T,
        customErrors: await P
      })));
    } catch (P) {
      b.aborted || (B(b), M(P));
      return;
    }
    b.aborted || J(We);
  }, [
    S,
    r,
    Ie,
    i,
    o,
    l,
    j,
    p,
    m,
    K,
    W,
    M,
    B
  ]), ve = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Ae(c), re.current = [], !(be.current && c.dataTransfer) && (S({ type: "reset" }), Ee(c))) {
      const g = oe();
      Promise.resolve(a(c)).then((b) => {
        if (!g.aborted) {
          if (Fe(c) && !R) {
            B(g);
            return;
          }
          return ee(b, c, g);
        }
      }).catch((b) => {
        g.aborted || (B(g), M(b));
      });
    }
  }, [
    a,
    ee,
    M,
    R,
    oe,
    B
  ]), Ve = d.useCallback((c) => {
    if (!Ee(c)) return;
    c.preventDefault(), c.persist?.(), Ae(c);
    const g = oe();
    Promise.resolve(a(c)).then((b) => {
      if (!g.aborted) {
        if (Fe(c) && !R) {
          B(g);
          return;
        }
        return ee(b, c, g);
      }
    }).catch((b) => {
      g.aborted || (B(g), M(b));
    });
  }, [
    a,
    ee,
    M,
    R,
    oe,
    B
  ]), we = d.useCallback(() => {
    if (de.current) {
      S({ type: "openDialog" }), ke();
      const c = {
        multiple: r,
        types: Be
      };
      let g;
      window.showOpenFilePicker(c).then((b) => (g = oe(), a(b))).then((b) => {
        if (S({ type: "closeDialog" }), !g.aborted)
          return ee(b, null, g);
      }).catch((b) => {
        g && B(g), la(b) ? (ge(b), S({ type: "closeDialog" })) : da(b) || ua(b) ? (de.current = !1, $.current ? ($.current.value = "", $.current.click()) : M(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : M(b);
      });
      return;
    }
    $.current && (S({ type: "openDialog" }), ke(), $.current.value = "", $.current.click());
  }, [
    S,
    ke,
    ge,
    v,
    ee,
    M,
    Be,
    r,
    oe,
    B
  ]), Ot = d.useCallback((c) => {
    I.current?.isEqualNode(c.target) && (c.key === " " || c.key === "Enter" || c.keyCode === 32 || c.keyCode === 13) && (c.preventDefault(), we());
  }, [I, we]), Tt = d.useCallback(() => {
    S({ type: "focus" });
  }, []), zt = d.useCallback(() => {
    S({ type: "blur" });
  }, []), $t = d.useCallback(() => {
    k || (aa() ? setTimeout(we, 0) : we());
  }, [k, we]), ue = (c) => n ? null : c, dt = (c) => O ? null : ue(c), Ke = (c) => A ? null : ue(c), Hn = (c) => me ? null : ue(c), Ae = (c) => {
    R && c.stopPropagation();
  }, Gn = d.useMemo(() => ({ refKey: c = "ref", role: g, onKeyDown: b, onFocus: H, onBlur: J, onClick: ie, onDragEnter: We, onDragOver: P, onDragLeave: T, onDrop: Y, onPaste: Ne, ...Z } = {}) => ({
    onKeyDown: dt(G(b, Ot)),
    onFocus: dt(G(H, Tt)),
    onBlur: dt(G(J, zt)),
    onClick: ue(G(ie, $t)),
    onDragEnter: Ke(G(We, qe)),
    onDragOver: Ke(G(P, xe)),
    onDragLeave: Ke(G(T, je)),
    onDrop: Ke(G(Y, ve)),
    onPaste: Hn(G(Ne, Ve)),
    role: typeof g == "string" && g !== "" ? g : "presentation",
    [c]: I,
    ...!n && !O ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Z
  }), [
    I,
    Ot,
    Tt,
    zt,
    $t,
    qe,
    xe,
    je,
    ve,
    Ve,
    O,
    A,
    me,
    n
  ]), qn = d.useCallback((c) => {
    c.stopPropagation();
  }, []), Vn = d.useMemo(() => ({ refKey: c = "ref", onChange: g, onClick: b, ...H } = {}) => ({
    accept: Ie,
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
    onChange: ue(G(g, ve)),
    onClick: ue(G(b, qn)),
    tabIndex: -1,
    [c]: $,
    ...H
  }), [
    $,
    t,
    r,
    ve,
    n
  ]);
  return {
    ...ct,
    isFocused: lt && !n,
    getRootProps: Gn,
    getInputProps: Vn,
    rootRef: I,
    inputRef: $,
    open: ue(we)
  };
}
function ma(e, t) {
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
        ...bt,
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
      return { ...bt };
    default:
      return e;
  }
}
function Wt() {
}
function ha(e) {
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
function ga(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? ha(n) : n);
}
const ya = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, An = Le((e, { radius: t, variant: n, acceptColor: a, rejectColor: o }) => {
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
    "--dropzone-radius": Ct(t),
    "--dropzone-accept-color": i.color,
    "--dropzone-accept-bg": i.background,
    "--dropzone-reject-color": r.color,
    "--dropzone-reject-bg": r.background
  } };
}), ae = Pe((e) => {
  const t = V("Dropzone", ya, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, radius: f, disabled: h, loading: y, multiple: j, maxSize: p, accept: m, children: D, onDropAny: C, onDrop: v, onReject: w, openRef: E, name: k, maxFiles: O, autoFocus: A, activateOnClick: R, activateOnDrag: me, dragEventsBubbling: Q, activateOnKeyboard: K, onDragEnter: W, onDragLeave: z, onDragOver: he, onFileDialogCancel: Ie, onFileDialogOpen: Be, preventDropOnDocument: ke, useFsAccessApi: ge, getFilesFromEvent: I, validator: $, rejectColor: ct, acceptColor: S, enablePointerEvents: lt, loaderProps: ye, inputProps: be, mod: _e, attributes: oe, ...B } = t, de = fe({
    name: "Dropzone",
    classes: Te,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: oe,
    vars: l,
    varsResolver: An
  }), { getRootProps: He, getInputProps: re, isDragAccept: X, isDragReject: Ge, isDragActive: M, open: qe } = kn({
    onDrop: C,
    onDropAccepted: v,
    onDropRejected: w,
    disabled: h || y,
    accept: Array.isArray(m) ? m.reduce((ve, Ve) => ({
      ...ve,
      [Ve]: []
    }), {}) : m,
    multiple: j,
    maxSize: p,
    maxFiles: O,
    autoFocus: A,
    noClick: !R,
    noDrag: !me,
    noDragEventsBubbling: !Q,
    noKeyboard: !K,
    onDragEnter: W,
    onDragLeave: z,
    onDragOver: he,
    onFileDialogCancel: Ie,
    onFileDialogOpen: Be,
    preventDropOnDocument: ke,
    useFsAccessApi: ge,
    validator: $,
    ...I ? { getFilesFromEvent: ga(I) } : null
  });
  Qe(E, qe);
  const xe = M && X, je = M && Ge, ee = !xe && !je;
  return /* @__PURE__ */ s.jsx(Cs, {
    value: {
      accept: xe,
      reject: je,
      idle: ee
    },
    children: /* @__PURE__ */ s.jsxs(ne, {
      ...He(),
      ...de("root", { focusable: !0 }),
      ...B,
      mod: [{
        accept: xe,
        reject: je,
        idle: ee,
        disabled: h,
        loading: y,
        "activate-on-click": R
      }, _e],
      children: [
        /* @__PURE__ */ s.jsx(ot, {
          visible: y,
          overlayProps: { radius: f },
          unstyled: r,
          loaderProps: ye
        }),
        /* @__PURE__ */ s.jsx("input", {
          ...re(be),
          name: k
        }),
        /* @__PURE__ */ s.jsx("div", {
          ...de("inner"),
          "data-enable-pointer-events": lt || void 0,
          children: D
        })
      ]
    })
  });
});
ae.classes = Te;
ae.varsResolver = An;
ae.displayName = "@mantine/dropzone/Dropzone";
ae.Accept = Rs;
ae.Idle = ks;
ae.Reject = Is;
const ba = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: Pt("max"),
  withinPortal: !0
}, At = Pe((e) => {
  const t = V("DropzoneFullScreen", ba, e), { classNames: n, className: a, style: o, styles: i, unstyled: r, vars: l, active: f, onDrop: h, onReject: y, zIndex: j, withinPortal: p, portalProps: m, attributes: D, mod: C, ...v } = t, w = fe({
    name: "DropzoneFullScreen",
    classes: Te,
    props: t,
    className: a,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: D,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: E, resolvedStyles: k } = os({
    classNames: n,
    styles: i,
    props: t
  }), [O, A] = d.useState(0), [R, { open: me, close: Q }] = ms(!1), K = (z) => {
    z.dataTransfer?.types.includes("Files") && (A((he) => he + 1), me());
  }, W = () => {
    A((z) => z - 1);
  };
  return d.useEffect(() => {
    O === 0 && Q();
  }, [O]), d.useEffect(() => {
    if (f)
      return document.addEventListener("dragenter", K, !1), document.addEventListener("dragleave", W, !1), () => {
        document.removeEventListener("dragenter", K, !1), document.removeEventListener("dragleave", W, !1);
      };
  }, [f]), /* @__PURE__ */ s.jsx(ln, {
    ...m,
    withinPortal: p,
    children: /* @__PURE__ */ s.jsx(ne, {
      ...w("fullScreen", { style: {
        opacity: R ? 1 : 0,
        pointerEvents: R ? "all" : "none",
        zIndex: j
      } }),
      children: /* @__PURE__ */ s.jsx(ae, {
        activateOnClick: !1,
        ...v,
        classNames: E,
        styles: k,
        unstyled: r,
        className: Te.dropzone,
        onDrop: (z) => {
          h?.(z), Q(), A(0);
        },
        onReject: (z) => {
          y?.(z), Q(), A(0);
        }
      })
    })
  });
});
At.classes = Te;
At.displayName = "@mantine/dropzone/DropzoneFullScreen";
ae.FullScreen = At;
const xa = ae;
function rt() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function ja(e) {
  return e.layers ?? [];
}
function va(e) {
  return e.version ?? 0;
}
class le extends Error {
  code;
  details;
  constructor(t, n, a) {
    super(n), this.name = "ApiError", this.code = t, this.details = a;
  }
}
async function x(e, t) {
  const n = await fetch(e, t);
  if (n.status === 401)
    throw rt(), new le("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let a = `http${n.status}`, o = n.statusText, i = null;
    try {
      const r = await n.json();
      r?.error && (a = r.error.code ?? a, o = r.error.message ?? o, i = r.error.details ?? null);
    } catch {
    }
    throw new le(a, o, i);
  }
  if (n.status !== 204)
    return await n.json();
}
async function fo(e = "", t = 200) {
  const n = new URLSearchParams({ limit: String(t) });
  e && n.set("query", e);
  const a = await x(
    `/api/projects?${n.toString()}`
  );
  return { projects: a.projects, unreadable: a.unreadable ?? [] };
}
async function mo(e = 8) {
  return (await x(
    `/api/projects/recent?limit=${e}`
  )).projects;
}
async function ho(e) {
  return x(`/api/projects/${encodeURIComponent(e)}`);
}
function go(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
async function yo(e, t, n, a, o) {
  return x("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: a, name: o })
  });
}
async function bo(e, t) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function xo(e, t) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function jo(e) {
  return x(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function vo(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function wo(e, t) {
  return (await x(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function it(e, t, n) {
  const a = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (a.status === 404 || a.status === 405) return n;
  if (a.status === 401)
    throw rt(), new le("unauthorized", "this server needs an access token", null);
  if (!a.ok) {
    let o = `http${a.status}`, i = a.statusText, r = null;
    try {
      const l = await a.json();
      o = l?.error?.code ?? o, i = l?.error?.message ?? i, r = l?.error?.details ?? null;
    } catch {
    }
    throw new le(o, i, r);
  }
  return await a.json();
}
async function No() {
  return it("/api/open-tabs", void 0, { projects: [], active: null });
}
async function So(e) {
  await it("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Eo(e) {
  return (await it(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Do(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return x(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Co(e, t, n, a = !1) {
  return x(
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
async function Po(e, t, n, a) {
  return x(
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
const Ro = ["bar", "column", "line", "area", "pie", "donut", "scatter"], wa = ["chart", "table", "qr"], Na = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Io(e, t, n) {
  return x(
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
async function ko(e, t, n, a) {
  return x(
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
function Ao(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of wa) {
    const a = t[Na[n]];
    if (a && typeof a == "object" && !Array.isArray(a)) {
      const o = a.spec;
      if (o && typeof o == "object" && !Array.isArray(o))
        return { kind: n, spec: o };
    }
  }
  return null;
}
async function Fo(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Oo(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function To(e, t, n, a = {}) {
  const o = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print"])
    a[i] !== void 0 && (o[i] = a[i]);
  return x(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(o)
  });
}
async function zo() {
  const e = await it("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function $o(e) {
  return x(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Mo() {
  await x("/api/shutdown", { method: "POST" });
}
async function Lo() {
  return x("/api/version");
}
async function Uo() {
  return x("/api/agent-access");
}
async function Bo() {
  return x("/api/agent-sessions");
}
async function _o() {
  return x("/api/update-status");
}
async function Ho(e) {
  return x("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function Go(e, t) {
  const n = await fetch(
    `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`,
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw rt(), new le("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let a = `http${n.status}`, o = n.statusText;
    try {
      const i = await n.json();
      a = i?.error?.code ?? a, o = i?.error?.message ?? o;
    } catch {
    }
    throw new le(a, o, null);
  }
  return await n.json();
}
const qo = ["fill", "contain", "cover"], Vo = 8;
function Ko(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function Wo(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const Jo = [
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
], Yo = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function Zo(e) {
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
function Qo(e) {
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
async function Xo(e) {
  return (await x(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function er(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function tr(e, t) {
  return (await x(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function nr(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function sr(e, t, n = 1, a) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: a })
    }
  );
}
function ar(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function or() {
  return (await x("/api/fonts")).families;
}
function rr(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function ir() {
  return (await x(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function cr() {
  const e = await x("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function lr(e) {
  return x(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function dr(e) {
  return x(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function ur() {
  return x("/api/fonts/catalogue");
}
async function pr(e) {
  return x("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function fr(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function mr(e, t) {
  return URL.createObjectURL(await Fn(e, t));
}
function hr(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function Fn(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw rt(), new le("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let a = `http${n.status}`, o = n.statusText, i = null;
    try {
      const r = await n.json();
      r?.error && (a = r.error.code ?? a, o = r.error.message ?? o, i = r.error.details ?? null);
    } catch {
    }
    throw new le(a, o, i);
  }
  return await n.blob();
}
function Sa(e, t, n = 1, a) {
  const o = new URLSearchParams({ scale: String(n), v: String(t) });
  return a?.only?.length && o.set("only", a.only.join(",")), a?.exclude?.length && o.set("exclude", a.exclude.join(",")), a?.region && (o.set("x", String(a.region.x)), o.set("y", String(a.region.y)), o.set("w", String(a.region.w)), o.set("h", String(a.region.h))), a?.encode && o.set("encode", a.encode), `/api/projects/${encodeURIComponent(e)}/preview.png?${o.toString()}`;
}
async function gr(e, t, n) {
  const a = new URLSearchParams({ id: t, width: String(n) });
  return x(
    `/api/projects/${encodeURIComponent(e)}/text-layout?${a.toString()}`
  );
}
function Ea(e, t = null, n = 0, a = []) {
  for (const o of e)
    a.push({ layer: o, parent: t, depth: n }), o.type === "group" && Ea(o.children ?? [], o.id, n + 1, a);
  return a;
}
function yr(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function br(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
let Ye = { project: null, document: null };
const xt = /* @__PURE__ */ new Set();
let On = null;
function xr(e, t) {
  if (!(Ye.project === e && Ye.document === t)) {
    Ye = { project: e, document: t };
    for (const n of xt) n();
  }
}
function jr(e) {
  On = e;
}
function Da(e) {
  return xt.add(e), () => xt.delete(e);
}
const Ca = 192;
function Pa(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Mt(Math.round(e.width))} × ${Mt(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Ra(e, t, n) {
  const a = t.canvas;
  for (const o of ja(t)) {
    const i = o;
    if (i.type !== "image" && i.type !== "svg" || i.asset !== n.id || i.visible === !1) continue;
    const r = o.transform;
    if (r.rotation) continue;
    const l = Math.max(0, Math.floor(r.x)), f = Math.max(0, Math.floor(r.y)), h = Math.min(Math.floor(a.width), Math.ceil(r.x + r.width)) - l, y = Math.min(Math.floor(a.height), Math.ceil(r.y + r.height)) - f;
    if (h < 1 || y < 1) continue;
    const j = Math.min(1, Ca / Math.max(h, y));
    return Sa(e, va(t), Number(j.toFixed(4)), {
      only: [o.id],
      region: { x: l, y: f, w: h, h: y },
      encode: "fast"
    });
  }
  return null;
}
const De = /* @__PURE__ */ new Map();
function Ia(e, t) {
  let n = De.get(e);
  if (!n && (n = Fn(t).catch((a) => {
    throw De.delete(e), a;
  }), De.set(e, n), De.size > 96)) {
    const a = De.keys().next().value;
    a && De.delete(a);
  }
  return n;
}
function ka({ url: e, cacheKey: t, visible: n }) {
  const [a, o] = d.useState(""), i = d.useRef(e);
  return i.current = e, d.useEffect(() => {
    if (!n || !i.current) return;
    let r = !0, l = "";
    return Ia(t, i.current).then((f) => {
      r && (l = URL.createObjectURL(f), o(l));
    }).catch(() => {
      r && o("");
    }), () => {
      r = !1, l && URL.revokeObjectURL(l);
    };
  }, [t, n]), e && a ? /* @__PURE__ */ s.jsx("img", { className: "asset-thumb-image", src: a, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Aa() {
  const e = d.useSyncExternalStore(Da, () => Ye);
  se();
  const t = d.useRef(null), [n, a] = d.useState(!1);
  d.useEffect(() => {
    const l = t.current;
    if (!l || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((h) => {
      a(h.some((y) => y.isIntersecting));
    });
    return f.observe(l), () => f.disconnect();
  }, []);
  const { project: o, document: i } = e, r = (i?.assets ?? []).filter((l) => l.mediaType.startsWith("image/"));
  return /* @__PURE__ */ s.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ s.jsx(L, { component: "h3", className: "add-group-title", children: u("assets.projectTitle") }),
    r.length === 0 || !o || !i ? /* @__PURE__ */ s.jsx("p", { className: "hint asset-empty", children: u("assets.empty") }) : /* @__PURE__ */ s.jsx("div", { className: "asset-grid", children: r.map((l) => {
      const f = Ra(o, i, l), h = Pa(l), y = f ? new URL(f, window.location.origin).searchParams : null, j = [o, l.hash, y?.get("only"), y?.get("x"), y?.get("y"), y?.get("w"), y?.get("h")].join("|");
      return /* @__PURE__ */ s.jsxs(
        N,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": l.id,
          title: h,
          "aria-label": u("assets.insert", { name: h }),
          onClick: () => On?.(l),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ s.jsx("i", { className: `ph ${l.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ s.jsx(ka, { url: f, cacheKey: j, visible: n })
            ] }),
            /* @__PURE__ */ s.jsx("span", { className: "asset-thumb-name", children: h })
          ]
        },
        l.id
      );
    }) })
  ] });
}
let Tn = null;
function vr(e) {
  Tn = e;
}
const F = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), Jt = {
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
}, Yt = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, jt = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, Fa = {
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
function Oa() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("span", { className: "brand", children: [
      /* @__PURE__ */ s.jsxs("svg", { className: "brand-mark", viewBox: "0 0 64 64", fill: "none", "aria-hidden": "true", focusable: "false", children: [
        /* @__PURE__ */ s.jsx("path", { d: "M32 6 57 19 32 32 7 19 32 6Z", fill: "#ef3325", opacity: ".28" }),
        /* @__PURE__ */ s.jsx("path", { d: "M32 19 57 32 32 45 7 32l25-13Z", fill: "#ef3325", opacity: ".58" }),
        /* @__PURE__ */ s.jsx("path", { d: "M32 32 57 45 32 58 7 45l25-13Z", fill: "#ef3325" }),
        /* @__PURE__ */ s.jsx("path", { d: "m32 17 10 5.2-10 5.2-10-5.2L32 17Z", fill: "white", opacity: ".94" })
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "brand-name", children: "Assemblash" })
    ] }),
    /* @__PURE__ */ s.jsx(U, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: F("ph-house") })
  ] });
}
function Ta() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ s.jsx(U, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: F("ph-plus") }),
      /* @__PURE__ */ s.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ s.jsxs(N, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: jt, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          F("ph-plus"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ s.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ s.jsxs(N, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: Yt, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        F("ph-clock-counter-clockwise"),
        /* @__PURE__ */ s.jsxs("span", { children: [
          /* @__PURE__ */ s.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ s.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsx(U, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: F("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ s.jsx(U, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: F("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ s.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ s.jsx(U, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: F("ph-gear-six") }),
      /* @__PURE__ */ s.jsxs(N, { id: "export", className: "button button-primary export-button", type: "button", styles: Yt, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        F("ph-export"),
        /* @__PURE__ */ s.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        F("ph-caret-down")
      ] })
    ] })
  ] });
}
const za = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function $a() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    za.map((e) => /* @__PURE__ */ s.jsxs(N, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: Jt, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      F(e.icon),
      /* @__PURE__ */ s.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ s.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ s.jsxs(N, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: Jt, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      F("ph-sidebar-simple"),
      /* @__PURE__ */ s.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function Ma({ kind: e }) {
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
const La = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], Ua = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function Ba() {
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ s.jsx(L, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ s.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ s.jsx(U, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: F("ph-x") })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ s.jsx("div", { className: "add-group text-preset-list", children: Ua.map((e) => /* @__PURE__ */ s.jsxs(N, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ s.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ s.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsx(L, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ s.jsx("div", { className: "shape-row", children: La.map((e) => /* @__PURE__ */ s.jsxs(N, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ s.jsx(Ma, { kind: e.kind }) }),
          /* @__PURE__ */ s.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ s.jsx(Aa, {})
    ] }),
    /* @__PURE__ */ s.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ s.jsxs(
          xa,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Fa,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && Tn?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = u("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              F("ph-cloud-arrow-up"),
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
          F("ph-chart-bar"),
          /* @__PURE__ */ s.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ s.jsx("span", { className: "add-group-mark", children: F("ph-layout") }),
      /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ s.jsxs(N, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: jt, children: [
        F("ph-arrow-square-out"),
        /* @__PURE__ */ s.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ s.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ s.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ s.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ s.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function _a() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), a = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(a instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  q("chrome-brand", e, /* @__PURE__ */ s.jsx(Oa, {})), q("chrome-header", t, /* @__PURE__ */ s.jsx(Ta, {})), q("chrome-tools", n, /* @__PURE__ */ s.jsx($a, {})), q("chrome-add", a, /* @__PURE__ */ s.jsx(Ba, {}));
}
let tt = {
  message: u("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, vt = "ph-check-circle", wt = "save.allChangesSaved";
const Nt = /* @__PURE__ */ new Set();
function Re(e) {
  tt = { ...tt, ...e };
  for (const t of Nt) t();
}
function Ha(e) {
  return Nt.add(e), () => {
    Nt.delete(e);
  };
}
function Ft() {
  return d.useSyncExternalStore(Ha, () => tt);
}
function Ga() {
  se();
  const [e, t] = d.useState({ icon: vt, key: wt });
  return d.useEffect(() => (St = t, t({ icon: vt, key: wt }), () => {
    St = null;
  }), []), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: `ph ${e.icon}`, title: u(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "save-text", children: u(e.key) })
  ] });
}
let St = null;
function qa({ onConsent: e, onDismiss: t }) {
  se();
  const n = Ft(), a = n.banner;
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
            /* @__PURE__ */ s.jsx(L, { className: "notice-text", children: u("updates.consentQuestion") }),
            /* @__PURE__ */ s.jsxs(nn, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ s.jsx(
                N,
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
                N,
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
            /* @__PURE__ */ s.jsx(L, { id: "update-banner-text", className: "notice-text", "data-version": a?.version ?? "", children: a?.text ?? "" }),
            a?.notesUrl ? /* @__PURE__ */ s.jsx(Xe, { id: "update-banner-link", href: a.notesUrl, target: "_blank", rel: "noopener noreferrer", children: u("updates.releaseNotes") }) : /* @__PURE__ */ s.jsx(Xe, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: u("updates.releaseNotes") }),
            /* @__PURE__ */ s.jsx(
              U,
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
      L,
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
function Va() {
  se();
  const e = Ft().agents, t = e ? sn("agents.connected", e) : "";
  return /* @__PURE__ */ s.jsx("span", { id: "agents-connected", className: "agents-connected", hidden: !e, title: t, children: e ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "agents-count", "aria-hidden": "true", children: e }),
    /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: t })
  ] }) : null });
}
function Ka() {
  se();
  const e = Ft().dimensions;
  return /* @__PURE__ */ s.jsx("span", { id: "document-dimensions", children: e ?? u("projects.noneOpen") });
}
function wr(e, t, n) {
  q(
    "status-chrome",
    e,
    /* @__PURE__ */ s.jsx(qa, { onConsent: t, onDismiss: n })
  );
}
function Nr(e) {
  q("agent-indicator", e, /* @__PURE__ */ s.jsx(Va, {}));
}
function Sr(e, t = "info") {
  Re({ message: e, kind: t });
}
function Er(e) {
  Re({ kind: e });
}
function Dr() {
  return tt.kind;
}
function Cr(e) {
  Re({ dimensions: e });
}
function Pr(e) {
  Re({ agents: e });
}
function Rr(e) {
  Re({ consentVisible: e });
}
function Ir(e) {
  Re({ banner: e });
}
function kr(e, t) {
  vt = e, wt = t, St?.({ icon: e, key: t });
}
function Wa(e) {
  q("save-indicator", e, /* @__PURE__ */ s.jsx(Ga, {}));
}
const zn = [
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
], Ja = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Ya(e, t) {
  const n = e.split("+"), a = n[n.length - 1] ?? "", o = new Set(n.slice(0, -1).filter((i) => Ja.has(i)));
  return t.key.toLowerCase() === a.toLowerCase() && (t.ctrlKey || t.metaKey) === o.has("Mod") && t.altKey === o.has("Alt") && t.shiftKey === o.has("Shift");
}
function Ar(e, t) {
  const n = zn.find((a) => a.id === e);
  return n ? n.bindings.filter((a) => Ya(a.keys, t)).map((a) => a.scope) : [];
}
function Za() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function Qa(e) {
  return (zn.find((a) => a.id === e)?.bindings[0]?.keys ?? "").replace("Mod", Za() ? "⌘" : "Ctrl");
}
const ce = (e) => /* @__PURE__ */ s.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Xa() {
  return se(), /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { id: "canvas-empty", className: "canvas-empty", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "canvas-empty-card", children: [
        /* @__PURE__ */ s.jsx("div", { className: "empty-mark", children: ce("ph-sparkle") }),
        /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: u("editor.structuredEyebrow") }),
        /* @__PURE__ */ s.jsxs("h1", { children: [
          u("editor.emptyTitleFirst"),
          /* @__PURE__ */ s.jsx("br", {}),
          u("editor.emptyTitleSecond")
        ] }),
        /* @__PURE__ */ s.jsx("p", { children: u("editor.emptyDescription") }),
        /* @__PURE__ */ s.jsxs(N, { id: "empty-create", className: "button button-primary", type: "button", variant: "filled", children: [
          ce("ph-plus"),
          " ",
          u("editor.createProject")
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("div", { id: "recents-mount" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": u("canvas.label"), children: [
      /* @__PURE__ */ s.jsx("img", { id: "canvas-image", alt: "" }),
      /* @__PURE__ */ s.jsx("div", { id: "overlay" })
    ] })
  ] });
}
let $n = !1;
const Et = /* @__PURE__ */ new Set();
function Fr(e) {
  $n = e;
  for (const t of Et) t();
}
function eo(e) {
  return Et.add(e), () => {
    Et.delete(e);
  };
}
function to() {
  se();
  const e = d.useSyncExternalStore(eo, () => $n), t = `${u(e ? "panels.showAll" : "panels.hideAll")} (${Qa("panels.toggle")})`;
  return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": u("canvas.zoomLabel"), children: [
      /* @__PURE__ */ s.jsxs(
        N,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: u("editor.canvasSizeBackground"),
          "aria-label": u("editor.canvasSizeBackground"),
          children: [
            ce("ph-frame-corners"),
            /* @__PURE__ */ s.jsx(Ka, {})
          ]
        }
      ),
      /* @__PURE__ */ s.jsx(U, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: u("canvas.zoomOut"), "aria-label": u("canvas.zoomOut"), children: ce("ph-minus") }),
      /* @__PURE__ */ s.jsx(N, { id: "zoom-value", type: "button", title: u("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: u("canvas.zoomFit") }),
      /* @__PURE__ */ s.jsx(U, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: u("canvas.zoomIn"), "aria-label": u("canvas.zoomIn"), children: ce("ph-plus") }),
      /* @__PURE__ */ s.jsx(N, { id: "zoom-100", type: "button", title: u("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ s.jsx(U, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: u("canvas.zoomFitButton"), "aria-label": u("canvas.zoomFitButton"), children: ce("ph-corners-out") }),
      /* @__PURE__ */ s.jsx(
        U,
        {
          id: "panels-toggle",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          "aria-pressed": e,
          title: t,
          "aria-label": t,
          children: ce(e ? "ph-eye-slash" : "ph-eye")
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      ce("ph-hand-grabbing"),
      /* @__PURE__ */ s.jsx("span", { children: u("canvas.panHint") })
    ] })
  ] });
}
function no(e) {
  q("canvas-surface", e, /* @__PURE__ */ s.jsx(Xa, {}));
}
function so(e) {
  q("canvas-controls", e, /* @__PURE__ */ s.jsx(to, {}));
}
function ao({
  projects: e,
  onOpen: t,
  onRename: n,
  onDelete: a
}) {
  return se(), /* @__PURE__ */ s.jsxs(
    It,
    {
      id: "recents",
      className: "recents",
      type: "container",
      cols: { base: 1, "30rem": 2 },
      spacing: "sm",
      "aria-label": u("projects.recentLabel"),
      hidden: e.length < 2,
      children: [
        /* @__PURE__ */ s.jsx("h2", { className: "recents-title", children: u("projects.recentLabel") }),
        e.map(({ project: o, thumbnail: i }) => {
          const r = o.name ?? o.id;
          return /* @__PURE__ */ s.jsxs(Ue, { component: "article", className: "recent-card", withBorder: !0, radius: "md", padding: "xs", children: [
            /* @__PURE__ */ s.jsx(
              rs,
              {
                className: "recent",
                type: "button",
                title: `${r} — ${sn("projects.layerCount", o.layers)}`,
                onClick: () => t(o.id),
                children: /* @__PURE__ */ s.jsxs(is, { gap: "xs", children: [
                  i && /* @__PURE__ */ s.jsx(
                    at,
                    {
                      className: "recent-thumbnail",
                      src: i,
                      alt: "",
                      h: 64,
                      fit: "contain",
                      styles: { root: { backgroundColor: "var(--color-canvas)" } }
                    }
                  ),
                  /* @__PURE__ */ s.jsx(L, { size: "sm", fw: 600, lineClamp: 1, children: r })
                ] })
              }
            ),
            /* @__PURE__ */ s.jsxs(nn, { className: "recent-controls", gap: "xs", grow: !0, wrap: "nowrap", children: [
              /* @__PURE__ */ s.jsx(
                N,
                {
                  className: "small recent-rename",
                  type: "button",
                  size: "xs",
                  variant: "subtle",
                  title: u("projects.renameNamed", { name: r }),
                  onClick: () => n(o.id, o.name ?? null),
                  children: u("projects.rename")
                }
              ),
              /* @__PURE__ */ s.jsx(
                N,
                {
                  className: "small recent-delete",
                  type: "button",
                  size: "xs",
                  variant: "subtle",
                  title: u("projects.deleteNamed", { name: r }),
                  onClick: () => a(o.id, o.name ?? null),
                  children: u("common.delete")
                }
              )
            ] })
          ] }, o.id);
        })
      ]
    }
  );
}
function Or(e, t, n, a, o) {
  q(
    "recent-projects",
    e,
    /* @__PURE__ */ s.jsx(ao, { projects: t, onOpen: n, onRename: a, onDelete: o })
  );
}
const oo = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], ro = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let nt = !1, Dt = null;
function Tr(e) {
  nt = e, Dt?.(e);
}
function zr() {
  return nt;
}
function io() {
  se();
  const [e, t] = d.useState(nt);
  return d.useEffect(() => (Dt = t, t(nt), () => {
    Dt = null;
  }), []), /* @__PURE__ */ s.jsxs(Qt, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ s.jsx(L, { component: "strong", children: u("position.title") }),
      /* @__PURE__ */ s.jsx(U, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: u("position.close"), "aria-label": u("position.close"), children: /* @__PURE__ */ s.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(L, { component: "h3", children: u("position.alignCanvas") }),
      /* @__PURE__ */ s.jsx("div", { className: "anchor-grid", children: oo.map(([n, a, o]) => /* @__PURE__ */ s.jsx(
        U,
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
      /* @__PURE__ */ s.jsx(L, { component: "h3", children: u("position.alignSelection") }),
      /* @__PURE__ */ s.jsx("div", { className: "popover-actions", children: ro.map(([n, a]) => /* @__PURE__ */ s.jsx(N, { type: "button", variant: "default", "data-layout": n, children: u(a) }, n)) })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(L, { component: "h3", children: u("position.distribute") }),
      /* @__PURE__ */ s.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ s.jsxs(N, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          u("position.horizontal")
        ] }),
        /* @__PURE__ */ s.jsxs(N, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ s.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          u("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("section", { children: [
      /* @__PURE__ */ s.jsx(L, { component: "h3", children: u("position.size") }),
      /* @__PURE__ */ s.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function co(e) {
  q("position-popover", e, /* @__PURE__ */ s.jsx(io, {}));
}
const Mn = document.getElementById("mantine-root");
if (!(Mn instanceof HTMLElement)) throw new Error("Missing Mantine root");
const Ln = document.getElementById("canvas-surface-root");
if (!(Ln instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Un = document.getElementById("canvas-controls-root");
if (!(Un instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
cs(Mn);
_a();
no(Ln);
so(Un);
const Bn = document.getElementById("save-state");
if (!(Bn instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Wa(Bn);
const _n = document.getElementById("position-popover-root");
if (!(_n instanceof HTMLElement)) throw new Error("Missing position popover mount");
co(_n);
import("./chunk-app.js");
export {
  Ir as $,
  le as A,
  Sa as B,
  Ro as C,
  Ea as D,
  ja as E,
  yr as F,
  br as G,
  Ko as H,
  Er as I,
  Dr as J,
  wr as K,
  Nr as L,
  jr as M,
  zr as N,
  ln as O,
  Ar as P,
  kr as Q,
  Ho as R,
  It as S,
  Rr as T,
  yo as U,
  Sr as V,
  Tr as W,
  Fr as X,
  Qa as Y,
  fo as Z,
  _o as _,
  Oe as a,
  zo as a0,
  Bo as a1,
  Pr as a2,
  mo as a3,
  go as a4,
  Or as a5,
  vo as a6,
  wo as a7,
  ho as a8,
  xr as a9,
  qo as aA,
  ko as aB,
  Vo as aC,
  Jo as aD,
  Io as aE,
  Cr as aa,
  So as ab,
  Eo as ac,
  Xo as ad,
  Do as ae,
  Ao as af,
  Wo as ag,
  Zo as ah,
  Co as ai,
  Po as aj,
  $o as ak,
  Fo as al,
  Oo as am,
  vr as an,
  Pa as ao,
  Mo as ap,
  Lo as aq,
  Yo as ar,
  Qo as as,
  er as at,
  gr as au,
  or as av,
  bo as aw,
  xo as ax,
  jo as ay,
  No as az,
  Qe as b,
  an as c,
  Uo as d,
  ar as e,
  To as f,
  Pt as g,
  Fn as h,
  ls as i,
  rr as j,
  cr as k,
  ur as l,
  fs as m,
  ir as n,
  pr as o,
  lr as p,
  nr as q,
  dr as r,
  fr as s,
  Go as t,
  po as u,
  va as v,
  sr as w,
  tr as x,
  mr as y,
  hr as z
};
