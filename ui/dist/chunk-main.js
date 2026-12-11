import { r as d, p as nt, l as Be, u as J, a as ye, j as a, B as oe, c as He, n as $t, o as hn, q as gs, f as Ie, t as ys, v as bs, w as xs, T as L, d as js, P as gn, x as se, y as yn, z as vs, L as ws, C as bn, I as xn, D as et, E as Ns, b as Ss, i as ie, k as D, m as V, A as U, G as jn, U as Es, S as Ds, s as Cs } from "./chunk-mantine-root.js";
import { t as f, formatNumber as Zt, formatCount as vn } from "./i18n.js";
function Ps(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== d.Fragment : !1;
}
function wn(e) {
  const t = d.createContext(null);
  return [t, () => {
    const s = d.use(t);
    if (s === null) throw new Error(e);
    return s;
  }];
}
const Rs = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function Lt(e) {
  return Rs[e];
}
function ks(e, t) {
  return e in t ? nt(t[e]) : nt(e);
}
function Is(e, t) {
  const n = e.map((s) => ({
    value: s,
    px: ks(s, t)
  }));
  return n.sort((s, o) => s.px - o.px), n;
}
function ke(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Qt(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
function st(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function As(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((s) => {
      const o = st(s, n);
      o && t.set(s, o);
    }), t.size > 0) return () => {
      e.forEach((s) => {
        const o = t.get(s);
        o && typeof o == "function" ? o() : st(s, null);
      }), t.clear();
    };
  };
}
function Oo(...e) {
  return d.useCallback(As(...e), e);
}
function Fs(e = !1, t = {}) {
  const [n, s] = d.useState(e), o = d.useCallback(() => {
    s((r) => r || (t.onOpen?.(), !0));
  }, [t.onOpen]), i = d.useCallback(() => {
    s((r) => r && (t.onClose?.(), !1));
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
    set: s
  }];
}
var Nn = { root: "m_9814e45f" };
const Ts = { zIndex: Lt("modal") }, Sn = He((e, { gradient: t, color: n, backgroundOpacity: s, blur: o, radius: i, zIndex: r }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || s !== void 0) && gs(n || "#000", s ?? 0.6) || void 0,
  "--overlay-filter": o ? `blur(${hn(o)})` : void 0,
  "--overlay-radius": i === void 0 ? void 0 : $t(i),
  "--overlay-z-index": r?.toString()
} })), ze = Be((e) => {
  const t = J("Overlay", Ts, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, fixed: p, center: h, children: y, radius: j, zIndex: u, gradient: m, blur: S, color: N, backgroundOpacity: v, mod: w, attributes: E, ...I } = t, T = ye({
    name: "Overlay",
    props: t,
    classes: Nn,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: E,
    vars: l,
    varsResolver: Sn
  });
  return /* @__PURE__ */ a.jsx(oe, {
    ...T("root"),
    mod: [{
      center: h,
      fixed: p
    }, w],
    ...I,
    children: y
  });
});
ze.classes = Nn;
ze.varsResolver = Sn;
ze.displayName = "@mantine/core/Overlay";
function jt(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let Pe = null;
function Os({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || jt(n) : e;
  if (t) {
    if (Pe) {
      if (document.body.contains(Pe)) return Pe;
      Pe = null;
    }
    const s = document.querySelector("[data-mantine-shared-portal-node]");
    if (s)
      return Pe = s, s;
    const o = jt(n);
    return o.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(o), Pe = o, o;
  }
  return jt(n);
}
const Ms = { reuseTargetNode: !0 }, En = Ie((e) => {
  const { children: t, target: n, reuseTargetNode: s, ref: o, ...i } = J("Portal", Ms, e), [r, l] = d.useState(!1), p = d.useRef(null);
  return ys(() => (l(!0), p.current = Os({
    target: n,
    reuseTargetNode: s,
    ...i
  }), st(o, p.current), !n && !s && p.current && document.body.appendChild(p.current), () => {
    !n && !s && p.current && document.body.removeChild(p.current);
  }), [n]), !r || !p.current ? null : bs.createPortal(/* @__PURE__ */ a.jsx(a.Fragment, { children: t }), p.current);
});
En.displayName = "@mantine/core/Portal";
const Dn = Ie(({ withinPortal: e = !0, children: t, ...n }) => xs() === "test" || !e ? /* @__PURE__ */ a.jsx(a.Fragment, { children: t }) : /* @__PURE__ */ a.jsx(En, {
  ...n,
  children: t
}));
Dn.displayName = "@mantine/core/OptionalPortal";
var Cn = { root: "m_849cf0da" };
const zs = { underline: "hover" }, at = Be((e) => {
  const { underline: t, className: n, unstyled: s, mod: o, ...i } = J("Anchor", zs, e);
  return /* @__PURE__ */ a.jsx(L, {
    component: "a",
    className: js({ [Cn.root]: !s }, n),
    ...i,
    mod: [{ underline: t }, o],
    __staticSelector: "Anchor",
    unstyled: s
  });
});
at.classes = Cn;
at.displayName = "@mantine/core/Anchor";
const [$s, Ls] = wn("Card component was not found in tree");
var Ut = {
  root: "m_e615b15f",
  section: "m_599a2148"
};
const ct = Be((e) => {
  const { classNames: t, className: n, style: s, styles: o, vars: i, withBorder: r, inheritPadding: l, mod: p, ...h } = J("CardSection", null, e), y = Ls();
  return /* @__PURE__ */ a.jsx(oe, {
    mod: [{
      "with-border": r,
      "inherit-padding": l
    }, p],
    ...y.getStyles("section", {
      className: n,
      style: s,
      styles: o,
      classNames: t
    }),
    ...h
  });
});
ct.classes = Ut;
ct.displayName = "@mantine/core/CardSection";
const Pn = He((e, { padding: t }) => ({ root: { "--card-padding": se(t) } })), Us = { orientation: "vertical" }, Ge = Be((e) => {
  const t = J("Card", Us, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, children: p, padding: h, attributes: y, orientation: j, ...u } = t, m = ye({
    name: "Card",
    props: t,
    classes: Ut,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: y,
    vars: l,
    varsResolver: Pn
  }), S = d.Children.toArray(p), N = S.map((v, w) => typeof v == "object" && v && "type" in v && (v.type === ct || v.type?.displayName === "@mantine/core/CardSection") ? d.cloneElement(v, {
    "data-orientation": j,
    "data-first-section": w === 0 || void 0,
    "data-last-section": w === S.length - 1 || void 0
  }) : v);
  return /* @__PURE__ */ a.jsx($s, {
    value: { getStyles: m },
    children: /* @__PURE__ */ a.jsx(gn, {
      unstyled: r,
      "data-orientation": j,
      ...m("root"),
      ...u,
      children: N
    })
  });
});
Ge.classes = Ut;
Ge.varsResolver = Pn;
Ge.displayName = "@mantine/core/Card";
Ge.Section = ct;
var Rn = { root: "m_9e117634" };
const kn = He((e, { radius: t, fit: n }) => ({ root: {
  "--image-radius": t === void 0 ? void 0 : $t(t),
  "--image-object-fit": n
} })), lt = Be((e) => {
  const t = J("Image", null, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, onError: p, src: h, radius: y, fit: j, fallbackSrc: u, mod: m, attributes: S, ...N } = t, [v, w] = d.useState(!h);
  d.useEffect(() => w(!h), [h]);
  const E = ye({
    name: "Image",
    classes: Rn,
    props: t,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: S,
    vars: l,
    varsResolver: kn
  });
  return v && u ? /* @__PURE__ */ a.jsx(oe, {
    component: "img",
    src: u,
    ...E("root"),
    onError: p,
    mod: ["fallback", m],
    ...N
  }) : /* @__PURE__ */ a.jsx(oe, {
    component: "img",
    ...E("root"),
    src: h,
    onError: (I) => {
      p?.(I), w(!0);
    },
    mod: m,
    ...N
  });
});
lt.classes = Rn;
lt.varsResolver = kn;
lt.displayName = "@mantine/core/Image";
var In = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Xt = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: Lt("overlay")
}, An = He((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), dt = Ie((e) => {
  const t = J("LoadingOverlay", Xt, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, transitionProps: p, loaderProps: h, overlayProps: y, visible: j, zIndex: u, attributes: m, onEnter: S, onEntered: N, onExit: v, onExited: w, ...E } = t, I = yn(), T = ye({
    name: "LoadingOverlay",
    classes: In,
    props: t,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: m,
    vars: l,
    varsResolver: An
  }), A = {
    ...Xt.overlayProps,
    ...y
  };
  return /* @__PURE__ */ a.jsx(vs, {
    transition: "fade",
    ...p,
    mounted: !!j,
    onEnter: S,
    onEntered: N,
    onExit: v,
    onExited: w,
    children: (R) => /* @__PURE__ */ a.jsxs(oe, {
      ...T("root", { style: R }),
      ...E,
      children: [
        /* @__PURE__ */ a.jsx(ws, {
          unstyled: r,
          ...h,
          ...T("loader", {
            className: h?.className,
            style: h?.style
          })
        }),
        /* @__PURE__ */ a.jsx(ze, {
          ...A,
          ...T("overlay", {
            className: A?.className,
            style: A?.style
          }),
          darkHidden: !0,
          unstyled: r,
          color: y?.color || I.white
        }),
        /* @__PURE__ */ a.jsx(ze, {
          ...A,
          ...T("overlay", {
            className: A?.className,
            style: A?.style
          }),
          lightHidden: !0,
          unstyled: r,
          color: y?.color || I.colors.dark[5]
        })
      ]
    })
  });
});
dt.classes = In;
dt.varsResolver = An;
dt.displayName = "@mantine/core/LoadingOverlay";
function Fn(e) {
  if (e !== void 0)
    return typeof e == "number" ? hn(e) : e;
}
function _s({ spacing: e, verticalSpacing: t, cols: n, minColWidth: s, autoRows: o, selector: i }) {
  const r = yn(), l = t === void 0 ? e : t, p = s !== void 0, h = bn({
    "--sg-spacing-x": se(ke(e)),
    "--sg-spacing-y": se(ke(l)),
    "--sg-auto-rows": o,
    ...p ? { "--sg-min-col-width": Fn(s) } : { "--sg-cols": ke(n)?.toString() }
  }), y = et(r.breakpoints).reduce((u, m) => (u[m] || (u[m] = {}), typeof e == "object" && e[m] !== void 0 && (u[m]["--sg-spacing-x"] = se(e[m])), typeof l == "object" && l[m] !== void 0 && (u[m]["--sg-spacing-y"] = se(l[m])), !p && typeof n == "object" && n[m] !== void 0 && (u[m]["--sg-cols"] = n[m]), u), {}), j = Is(et(y), r.breakpoints).filter((u) => et(y[u.value]).length > 0).map((u) => ({
    query: `(min-width: ${r.breakpoints[u.value]})`,
    styles: y[u.value]
  }));
  return /* @__PURE__ */ a.jsx(xn, {
    styles: h,
    media: j,
    selector: i
  });
}
function vt(e) {
  return typeof e == "object" && e !== null ? et(e) : [];
}
function Bs(e) {
  return e.sort((t, n) => nt(t) - nt(n));
}
function Hs({ spacing: e, verticalSpacing: t, cols: n, minColWidth: s }) {
  return Bs(Array.from(/* @__PURE__ */ new Set([
    ...vt(e),
    ...vt(t),
    ...s !== void 0 ? [] : vt(n)
  ])));
}
function Gs({ spacing: e, verticalSpacing: t, cols: n, minColWidth: s, autoRows: o, selector: i }) {
  const r = t === void 0 ? e : t, l = s !== void 0, p = bn({
    "--sg-spacing-x": se(ke(e)),
    "--sg-spacing-y": se(ke(r)),
    "--sg-auto-rows": o,
    ...l ? { "--sg-min-col-width": Fn(s) } : { "--sg-cols": ke(n)?.toString() }
  }), h = Hs({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: s
  }), y = h.reduce((u, m) => (u[m] || (u[m] = {}), typeof e == "object" && e[m] !== void 0 && (u[m]["--sg-spacing-x"] = se(e[m])), typeof r == "object" && r[m] !== void 0 && (u[m]["--sg-spacing-y"] = se(r[m])), !l && typeof n == "object" && n[m] !== void 0 && (u[m]["--sg-cols"] = n[m]), u), {}), j = h.map((u) => ({
    query: `simple-grid (min-width: ${u})`,
    styles: y[u]
  }));
  return /* @__PURE__ */ a.jsx(xn, {
    styles: p,
    container: j,
    selector: i
  });
}
var Tn = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const qs = {
  cols: 1,
  spacing: "md",
  type: "media"
}, _t = Ie((e) => {
  const t = J("SimpleGrid", qs, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, cols: p, verticalSpacing: h, spacing: y, type: j, minColWidth: u, autoFlow: m, autoRows: S, attributes: N, ...v } = t, w = ye({
    name: "SimpleGrid",
    classes: Tn,
    props: t,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: N,
    vars: l
  }), E = Ns(), I = u !== void 0 ? m || "auto-fill" : void 0;
  return j === "container" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(Gs, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ a.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ a.jsx(oe, {
      ...w("root", { className: E }),
      ...v,
      "data-auto-cols": I
    })
  })] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [/* @__PURE__ */ a.jsx(_s, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ a.jsx(oe, {
    ...w("root", { className: E }),
    ...v,
    "data-auto-cols": I
  })] });
});
_t.classes = Tn;
_t.displayName = "@mantine/core/SimpleGrid";
const [Vs, Ks] = wn("Dropzone component was not found in tree");
function Bt(e) {
  const t = (n) => {
    const { children: s, ...o } = J(`Dropzone${Qt(e)}`, {}, n), i = Ks(), r = Ps(s) ? s : /* @__PURE__ */ a.jsx("span", { children: s });
    return i[e] ? d.cloneElement(r, o) : null;
  };
  return t.displayName = `@mantine/dropzone/${Qt(e)}`, t;
}
const Js = Bt("accept"), Ws = Bt("reject"), Ys = Bt("idle");
var $e = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const On = /* @__PURE__ */ new Map([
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
var Zs = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function ge(e, t, n) {
  const s = e, { webkitRelativePath: o } = e, i = typeof t == "string" ? t : typeof o == "string" && o.length > 0 ? o : `./${e.name}`;
  return typeof s.path != "string" && en(s, "path", i), n !== void 0 && Object.defineProperty(s, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), en(s, "relativePath", i), s;
}
function Qs(e, t = On) {
  const { name: n } = e;
  if (n && n.lastIndexOf(".") !== -1 && !e.type) {
    const s = n.split(".").pop().toLowerCase(), o = t.get(s);
    o && Object.defineProperty(e, "type", {
      value: o,
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  return e;
}
function en(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const Xs = [".DS_Store", "Thumbs.db"];
async function ea(e, { mimeTypes: t = On } = {}) {
  return (await ta(e)).map((n) => n instanceof File ? Qs(n, t) : n);
}
async function ta(e) {
  return Le(e) && Mn(e.dataTransfer) ? ra(e.dataTransfer, e.type) : na(e) ? ia(e.clipboardData) : sa(e) ? aa(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? oa(e) : [];
}
function Mn(e) {
  return Le(e);
}
function na(e) {
  return Le(e) && Mn(e.clipboardData);
}
function sa(e) {
  return Le(e) && Le(e.target);
}
function Le(e) {
  return typeof e == "object" && e !== null;
}
function aa(e) {
  return ot(e.target.files).map((t) => ge(t));
}
async function oa(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => ge(t));
}
async function ra(e, t) {
  const n = ot(e.items).filter((s) => s.kind === "file");
  return t !== "drop" ? n : zn($n(await Promise.all(n.map(ca))));
}
function ia(e) {
  const t = ot(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return zn((t.length > 0 ? t : ot(e.files)).map((n) => ge(n)));
}
function zn(e) {
  return e.filter((t) => Xs.indexOf(t.name) === -1);
}
function ot(e) {
  return e === null ? [] : Array.from(e);
}
async function ca(e) {
  if (typeof e.webkitGetAsEntry != "function") return tn(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await Ln(e);
    return n?.kind === "directory" ? Un(n, `/${n.name}`) : _n(t);
  }
  return tn(e, t);
}
function $n(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...$n(n)) : t.push(n);
  return t;
}
async function tn(e, t) {
  const n = e.getAsFile(), s = await Ln(e);
  if (s != null) {
    const o = n ?? await s.getFile();
    return o.handle = s, ge(o);
  }
  if (!n) throw new Zs(e);
  return ge(n, t?.fullPath ?? void 0);
}
async function Ln(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function Un(e, t) {
  const n = [];
  for await (const s of e.values()) {
    const o = `${t}/${s.name}`;
    if (s.kind === "directory") n.push(...await Un(s, o));
    else {
      const i = await s.getFile();
      n.push(ge(i, o, s));
    }
  }
  return n;
}
async function la(e) {
  return e.isDirectory ? _n(e) : da(e);
}
function _n(e) {
  const t = e.createReader();
  return new Promise((n, s) => {
    const o = [];
    function i() {
      t.readEntries(async (r) => {
        if (r.length) {
          const l = Promise.all(r.map(la));
          o.push(l), i();
        } else
          try {
            n(await Promise.all(o));
          } catch (l) {
            s(l);
          }
      }, (r) => {
        s(r);
      });
    }
    i();
  });
}
async function da(e) {
  return new Promise((t, n) => {
    e.file((s) => {
      t(ge(s, e.fullPath));
    }, (s) => {
      n(s);
    });
  });
}
function wt(e, t) {
  if (e && t) {
    const n = Array.isArray(t) ? t : t.split(",");
    if (n.length === 0) return !0;
    const s = e.name || "", o = (e.type || "").toLowerCase(), i = o.replace(/\/.*$/, "");
    return n.some((r) => {
      const l = r.trim().toLowerCase();
      return l.charAt(0) === "." ? s.toLowerCase().endsWith(l) : l.endsWith("/*") ? i === l.replace(/\/.*$/, "") : o === l;
    });
  }
  return !0;
}
const ua = typeof wt == "function" ? wt : wt.default, pa = "file-invalid-type", fa = "file-too-large", ma = "file-too-small", ha = "too-many-files";
function ga(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: pa,
    message: `File type must be ${n}`
  };
}
const nn = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function Bn(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < nn.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${nn[n]}`;
}
function sn(e) {
  return {
    code: fa,
    message: `File is larger than ${Bn(e)}`
  };
}
function an(e) {
  return {
    code: ma,
    message: `File is smaller than ${Bn(e)}`
  };
}
const Hn = {
  code: ha,
  message: "Too many files"
};
function ya(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function Gn(e, t) {
  const n = e.type === "application/x-moz-file" || ua(e, t ?? "") || ya(e);
  return [n, n ? null : ga(t)];
}
function qn(e, t, n) {
  if (H(e.size))
    if (H(t) && H(n)) {
      if (e.size > n) return [!1, sn(n)];
      if (e.size < t) return [!1, an(t)];
    } else {
      if (H(t) && e.size < t) return [!1, an(t)];
      if (H(n) && e.size > n) return [!1, sn(n)];
    }
  return [!0, null];
}
function H(e) {
  return e != null;
}
function ba(e) {
  return e != null && typeof e.then == "function";
}
function xa({ files: e, accept: t, minSize: n, maxSize: s, multiple: o, maxFiles: i = 0, validator: r, getErrorMessage: l }) {
  const p = [], h = [], y = (u, m) => l && typeof File < "u" && m instanceof File ? {
    ...u,
    message: l(u, m)
  } : u;
  e.forEach((u) => {
    const [m, S] = Gn(u, t), [N, v] = qn(u, n, s);
    m && N ? p.push(u) : h.push({
      file: u,
      errors: [S, v].filter((w) => w != null).map((w) => y(w, u))
    });
  });
  const j = o ? i >= 1 ? i : Number.POSITIVE_INFINITY : 1;
  return p.length > j && p.slice(j).forEach((u) => {
    h.push({
      file: u,
      errors: [y(Hn, u)]
    });
  }), h.length > 0 ? {
    verdict: "reject",
    rejections: h
  } : {
    verdict: r ? "unknown" : "accept",
    rejections: h
  };
}
function Me(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function Re(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], ja) : !!e.target && !!e.target.files;
}
function ja(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function on(e) {
  e.preventDefault();
}
function va(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function wa(e) {
  return e.indexOf("Edge/") !== -1;
}
function Na(e = window.navigator.userAgent) {
  return va(e) || wa(e);
}
function q(...e) {
  return (t, ...n) => e.some((s) => (!Me(t) && s && s(t, ...n), Me(t)));
}
function Sa() {
  return "showOpenFilePicker" in window;
}
function Ue(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function Vn(e) {
  if (H(e))
    return Array.isArray(e) ? e.filter((t) => H(t) && H(t.accept)) : [{ accept: e }];
}
function Ea(e) {
  const t = [], n = Object.keys(e);
  for (const s of Object.values(e)) for (const o of Ue(s)) t.includes(o) || t.push(o);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function Da(e) {
  const t = Vn(e);
  if (!H(t)) return;
  const n = {};
  for (const s of t) for (const [o, i] of Object.entries(s.accept)) {
    const r = n[o] ?? (n[o] = []);
    for (const l of Ue(i)) r.includes(l) || r.push(l);
  }
  return n;
}
function Ca(e) {
  const t = Vn(e);
  if (!H(t)) return;
  const n = t.map((s) => {
    const o = Object.entries(s.accept).filter(([i, r]) => {
      let l = !0;
      return Kn(i) || (console.warn(`Skipped "${i}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), l = !1), (!(Array.isArray(r) || typeof r == "string") || !Ue(r).every(St)) && (console.warn(`Skipped "${i}" because an invalid file extension was provided.`), l = !1), l;
    }).reduce((i, [r, l]) => (i[r] = Ue(l), i), {});
    return {
      description: H(s.description) && s.description !== "" ? s.description : Ea(o),
      accept: o
    };
  }).filter((s) => Object.keys(s.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function rn(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (H(e)) return Object.entries(e).reduce((n, [s, o]) => {
    const i = Ue(o);
    return t && Ia(s) && i.some(St) ? n.push(...i) : n.push(s, ...i), n;
  }, []).filter((n) => Kn(n) || St(n)).join(",");
}
function Pa(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function Ra(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function ka(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Kn(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function Ia(e) {
  return e.endsWith("/*");
}
function St(e) {
  return /^.*\.[\w]+$/.test(e);
}
const Aa = d.forwardRef(({ children: e, ...t }, n) => {
  const { open: s, ...o } = Jn(t);
  return d.useImperativeHandle(n, () => ({ open: s }), [s]), /* @__PURE__ */ a.jsx(a.Fragment, { children: e?.({
    ...o,
    open: s
  }) });
});
Aa.displayName = "Dropzone";
const Et = {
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
function Jn(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: s = ea, maxSize: o = Number.POSITIVE_INFINITY, minSize: i = 0, multiple: r = !0, maxFiles: l = 0, onDragEnter: p, onDragLeave: h, onDragOver: y, onDrop: j, onDropAccepted: u, onDropRejected: m, onFileDialogCancel: S, onFileDialogOpen: N, useFsAccessApi: v = !1, autoFocus: w = !1, preventDropOnDocument: E = !0, noClick: I = !1, noKeyboard: T = !1, noDrag: A = !1, noDragEventsBubbling: R = !1, noPaste: be = !1, onError: ee, validator: W, getErrorMessage: Y } = e, M = d.useMemo(() => Da(t), [t]), xe = d.useMemo(() => rn(M), [M]), Fe = d.useMemo(() => rn(M, { omitWildcardMimeTypesWithExtensions: !0 }), [M]), qe = d.useMemo(() => Ca(t), [t]), Te = d.useMemo(() => typeof N == "function" ? N : cn, [N]), je = d.useMemo(() => typeof S == "function" ? S : cn, [S]), k = d.useRef(null), z = d.useRef(null), [mt, C] = d.useReducer(Fa, Et), { isFocused: ht, isFileDialogActive: ve } = mt, we = d.useRef(ve);
  we.current = ve;
  const Ve = d.useRef(null), le = d.useCallback(() => {
    Ve.current?.abort();
    const c = new AbortController();
    return Ve.current = c, C({
      type: "setProcessing",
      isProcessing: !0
    }), c.signal;
  }, []), B = d.useCallback((c) => {
    c.aborted || C({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), me = d.useRef(typeof window < "u" && window.isSecureContext && v && Sa()), Ke = () => {
    !me.current && ve && setTimeout(() => {
      if (z.current) {
        const { files: c } = z.current;
        c?.length || (C({ type: "closeDialog" }), je());
      }
    }, 300);
  };
  d.useEffect(() => (window.addEventListener("focus", Ke, !1), () => {
    window.removeEventListener("focus", Ke, !1);
  }), [
    z,
    ve,
    je,
    me
  ]);
  const de = d.useRef([]), te = d.useRef([]), Je = (c) => {
    k.current && c.target && k.current.contains(c.target) && c.defaultPrevented || (c.preventDefault(), de.current = []);
  };
  d.useEffect(() => (E && (document.addEventListener("dragover", on, !1), document.addEventListener("drop", Je, !1)), () => {
    E && (document.removeEventListener("dragover", on), document.removeEventListener("drop", Je));
  }), [k, E]), d.useEffect(() => {
    const c = (Z) => {
      Z.target && (te.current = [...te.current, Z.target]), Re(Z) && C({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, g = (Z) => {
      te.current = te.current.filter((ue) => ue !== Z.target && ue !== null), !(te.current.length > 0) && C({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, b = () => {
      te.current = [], C({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, G = () => {
      te.current = [], C({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", c, !1), document.addEventListener("dragleave", g, !1), document.addEventListener("dragend", b, !1), document.addEventListener("drop", G, !1), () => {
      document.removeEventListener("dragenter", c), document.removeEventListener("dragleave", g), document.removeEventListener("dragend", b), document.removeEventListener("drop", G);
    };
  }, [k]), d.useEffect(() => (!n && w && k.current && k.current.focus(), () => {
  }), [
    k,
    w,
    n
  ]);
  const $ = d.useCallback((c) => {
    ee ? ee(c) : console.error(c);
  }, [ee]), We = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Oe(c), !we.current && (de.current = [...de.current, c.target], Re(c) && Promise.resolve(s(c)).then((g) => {
      if (Me(c) && !R) return;
      const b = g.length > 0 ? xa({
        files: g,
        accept: xe,
        minSize: i,
        maxSize: o,
        multiple: r,
        maxFiles: l,
        validator: W,
        getErrorMessage: Y
      }) : null;
      C({
        isDragAccept: b?.verdict === "accept",
        isDragReject: b?.verdict === "reject",
        isDragUnknown: b?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: b?.rejections ?? [],
        type: "setDraggedFiles"
      }), p && p(c);
    }).catch((g) => $(g)));
  }, [
    s,
    p,
    $,
    R,
    xe,
    i,
    o,
    r,
    l,
    W,
    Y
  ]), Ne = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Oe(c), we.current) return !1;
    const g = Re(c);
    if (g && c.dataTransfer) try {
      c.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return g && y && y(c), !1;
  }, [y, R]), Se = d.useCallback((c) => {
    c.preventDefault(), c.persist?.(), Oe(c);
    const g = de.current.filter((G) => k.current?.contains(G)), b = g.indexOf(c.target);
    b !== -1 && g.splice(b, 1), de.current = g, !(g.length > 0) && (C({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), Re(c) && h && h(c));
  }, [
    k,
    h,
    R
  ]), ne = d.useCallback(async (c, g, b) => {
    const G = (P, O) => Y ? {
      ...P,
      message: Y(P, O)
    } : P, Z = (P) => {
      const O = [], Q = [];
      P.forEach(({ file: X, accepted: ps, acceptError: fs, sizeMatch: ms, sizeError: hs, customErrors: yt }) => {
        if (ps && ms && !yt) O.push(X);
        else {
          let bt = [fs, hs];
          yt && (bt = bt.concat(yt)), Q.push({
            file: X,
            errors: bt.filter((xt) => xt != null).map((xt) => G(xt, X))
          });
        }
      });
      const Ce = r ? l >= 1 ? l : Number.POSITIVE_INFINITY : 1;
      O.length > Ce && O.splice(Ce).forEach((X) => {
        Q.push({
          file: X,
          errors: [G(Hn, X)]
        });
      }), C({
        acceptedFiles: O,
        fileRejections: Q,
        type: "setFiles"
      }), j && j(O, Q, g), Q.length > 0 && m && m(Q, g), O.length > 0 && u && u(O, g);
    }, ue = c.map((P) => {
      const [O, Q] = Gn(P, Fe), [Ce, X] = qn(P, i, o);
      return {
        file: P,
        accepted: O,
        acceptError: Q,
        sizeMatch: Ce,
        sizeError: X,
        customErrors: W ? W(P) : null
      };
    });
    if (!ue.some(({ customErrors: P }) => ba(P))) {
      Z(ue);
      return;
    }
    let Qe;
    try {
      Qe = await Promise.all(ue.map(async ({ customErrors: P, ...O }) => ({
        ...O,
        customErrors: await P
      })));
    } catch (P) {
      b.aborted || (B(b), $(P));
      return;
    }
    b.aborted || Z(Qe);
  }, [
    C,
    r,
    Fe,
    i,
    o,
    l,
    j,
    u,
    m,
    W,
    Y,
    $,
    B
  ]), Ee = d.useCallback((c) => {
    if (c.preventDefault(), c.persist?.(), Oe(c), de.current = [], !(we.current && c.dataTransfer) && (C({ type: "reset" }), Re(c))) {
      const g = le();
      Promise.resolve(s(c)).then((b) => {
        if (!g.aborted) {
          if (Me(c) && !R) {
            B(g);
            return;
          }
          return ne(b, c, g);
        }
      }).catch((b) => {
        g.aborted || (B(g), $(b));
      });
    }
  }, [
    s,
    ne,
    $,
    R,
    le,
    B
  ]), Ye = d.useCallback((c) => {
    if (!Re(c)) return;
    c.preventDefault(), c.persist?.(), Oe(c);
    const g = le();
    Promise.resolve(s(c)).then((b) => {
      if (!g.aborted) {
        if (Me(c) && !R) {
          B(g);
          return;
        }
        return ne(b, c, g);
      }
    }).catch((b) => {
      g.aborted || (B(g), $(b));
    });
  }, [
    s,
    ne,
    $,
    R,
    le,
    B
  ]), De = d.useCallback(() => {
    if (me.current) {
      C({ type: "openDialog" }), Te();
      const c = {
        multiple: r,
        types: qe
      };
      let g;
      window.showOpenFilePicker(c).then((b) => (g = le(), s(b))).then((b) => {
        if (C({ type: "closeDialog" }), !g.aborted)
          return ne(b, null, g);
      }).catch((b) => {
        g && B(g), Pa(b) ? (je(b), C({ type: "closeDialog" })) : Ra(b) || ka(b) ? (me.current = !1, z.current ? (z.current.value = "", z.current.click()) : $(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : $(b);
      });
      return;
    }
    z.current && (C({ type: "openDialog" }), Te(), z.current.value = "", z.current.click());
  }, [
    C,
    Te,
    je,
    v,
    ne,
    $,
    qe,
    r,
    le,
    B
  ]), Kt = d.useCallback((c) => {
    k.current?.isEqualNode(c.target) && (c.key === " " || c.key === "Enter" || c.keyCode === 32 || c.keyCode === 13) && (c.preventDefault(), De());
  }, [k, De]), Jt = d.useCallback(() => {
    C({ type: "focus" });
  }, []), Wt = d.useCallback(() => {
    C({ type: "blur" });
  }, []), Yt = d.useCallback(() => {
    I || (Na() ? setTimeout(De, 0) : De());
  }, [I, De]), he = (c) => n ? null : c, gt = (c) => T ? null : he(c), Ze = (c) => A ? null : he(c), cs = (c) => be ? null : he(c), Oe = (c) => {
    R && c.stopPropagation();
  }, ls = d.useMemo(() => ({ refKey: c = "ref", role: g, onKeyDown: b, onFocus: G, onBlur: Z, onClick: ue, onDragEnter: Qe, onDragOver: P, onDragLeave: O, onDrop: Q, onPaste: Ce, ...X } = {}) => ({
    onKeyDown: gt(q(b, Kt)),
    onFocus: gt(q(G, Jt)),
    onBlur: gt(q(Z, Wt)),
    onClick: he(q(ue, Yt)),
    onDragEnter: Ze(q(Qe, We)),
    onDragOver: Ze(q(P, Ne)),
    onDragLeave: Ze(q(O, Se)),
    onDrop: Ze(q(Q, Ee)),
    onPaste: cs(q(Ce, Ye)),
    role: typeof g == "string" && g !== "" ? g : "presentation",
    [c]: k,
    ...!n && !T ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...X
  }), [
    k,
    Kt,
    Jt,
    Wt,
    Yt,
    We,
    Ne,
    Se,
    Ee,
    Ye,
    T,
    A,
    be,
    n
  ]), ds = d.useCallback((c) => {
    c.stopPropagation();
  }, []), us = d.useMemo(() => ({ refKey: c = "ref", onChange: g, onClick: b, ...G } = {}) => ({
    accept: Fe,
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
    onChange: he(q(g, Ee)),
    onClick: he(q(b, ds)),
    tabIndex: -1,
    [c]: z,
    ...G
  }), [
    z,
    t,
    r,
    Ee,
    n
  ]);
  return {
    ...mt,
    isFocused: ht && !n,
    getRootProps: ls,
    getInputProps: us,
    rootRef: k,
    inputRef: z,
    open: he(De)
  };
}
function Fa(e, t) {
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
        ...Et,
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
      return { ...Et };
    default:
      return e;
  }
}
function cn() {
}
function Ta(e) {
  const t = e, { webkitRelativePath: n } = e, s = typeof n == "string" && n.length > 0 ? n : `./${e.name}`;
  return typeof t.path != "string" && Object.defineProperty(e, "path", {
    value: s,
    writable: !1,
    configurable: !0
  }), typeof t.relativePath != "string" && Object.defineProperty(e, "relativePath", {
    value: s,
    writable: !1,
    configurable: !0
  }), e;
}
function Oa(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? Ta(n) : n);
}
const Ma = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Wn = He((e, { radius: t, variant: n, acceptColor: s, rejectColor: o }) => {
  const i = e.variantColorResolver({
    color: s || e.primaryColor,
    theme: e,
    variant: n
  }), r = e.variantColorResolver({
    color: o || "red",
    theme: e,
    variant: n
  });
  return { root: {
    "--dropzone-radius": $t(t),
    "--dropzone-accept-color": i.color,
    "--dropzone-accept-bg": i.background,
    "--dropzone-reject-color": r.color,
    "--dropzone-reject-bg": r.background
  } };
}), ce = Ie((e) => {
  const t = J("Dropzone", Ma, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, radius: p, disabled: h, loading: y, multiple: j, maxSize: u, accept: m, children: S, onDropAny: N, onDrop: v, onReject: w, openRef: E, name: I, maxFiles: T, autoFocus: A, activateOnClick: R, activateOnDrag: be, dragEventsBubbling: ee, activateOnKeyboard: W, onDragEnter: Y, onDragLeave: M, onDragOver: xe, onFileDialogCancel: Fe, onFileDialogOpen: qe, preventDropOnDocument: Te, useFsAccessApi: je, getFilesFromEvent: k, validator: z, rejectColor: mt, acceptColor: C, enablePointerEvents: ht, loaderProps: ve, inputProps: we, mod: Ve, attributes: le, ...B } = t, me = ye({
    name: "Dropzone",
    classes: $e,
    props: t,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: le,
    vars: l,
    varsResolver: Wn
  }), { getRootProps: Ke, getInputProps: de, isDragAccept: te, isDragReject: Je, isDragActive: $, open: We } = Jn({
    onDrop: N,
    onDropAccepted: v,
    onDropRejected: w,
    disabled: h || y,
    accept: Array.isArray(m) ? m.reduce((Ee, Ye) => ({
      ...Ee,
      [Ye]: []
    }), {}) : m,
    multiple: j,
    maxSize: u,
    maxFiles: T,
    autoFocus: A,
    noClick: !R,
    noDrag: !be,
    noDragEventsBubbling: !ee,
    noKeyboard: !W,
    onDragEnter: Y,
    onDragLeave: M,
    onDragOver: xe,
    onFileDialogCancel: Fe,
    onFileDialogOpen: qe,
    preventDropOnDocument: Te,
    useFsAccessApi: je,
    validator: z,
    ...k ? { getFilesFromEvent: Oa(k) } : null
  });
  st(E, We);
  const Ne = $ && te, Se = $ && Je, ne = !Ne && !Se;
  return /* @__PURE__ */ a.jsx(Vs, {
    value: {
      accept: Ne,
      reject: Se,
      idle: ne
    },
    children: /* @__PURE__ */ a.jsxs(oe, {
      ...Ke(),
      ...me("root", { focusable: !0 }),
      ...B,
      mod: [{
        accept: Ne,
        reject: Se,
        idle: ne,
        disabled: h,
        loading: y,
        "activate-on-click": R
      }, Ve],
      children: [
        /* @__PURE__ */ a.jsx(dt, {
          visible: y,
          overlayProps: { radius: p },
          unstyled: r,
          loaderProps: ve
        }),
        /* @__PURE__ */ a.jsx("input", {
          ...de(we),
          name: I
        }),
        /* @__PURE__ */ a.jsx("div", {
          ...me("inner"),
          "data-enable-pointer-events": ht || void 0,
          children: S
        })
      ]
    })
  });
});
ce.classes = $e;
ce.varsResolver = Wn;
ce.displayName = "@mantine/dropzone/Dropzone";
ce.Accept = Js;
ce.Idle = Ys;
ce.Reject = Ws;
const za = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: Lt("max"),
  withinPortal: !0
}, Ht = Ie((e) => {
  const t = J("DropzoneFullScreen", za, e), { classNames: n, className: s, style: o, styles: i, unstyled: r, vars: l, active: p, onDrop: h, onReject: y, zIndex: j, withinPortal: u, portalProps: m, attributes: S, mod: N, ...v } = t, w = ye({
    name: "DropzoneFullScreen",
    classes: $e,
    props: t,
    className: s,
    style: o,
    classNames: n,
    styles: i,
    unstyled: r,
    attributes: S,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: E, resolvedStyles: I } = Ss({
    classNames: n,
    styles: i,
    props: t
  }), [T, A] = d.useState(0), [R, { open: be, close: ee }] = Fs(!1), W = (M) => {
    M.dataTransfer?.types.includes("Files") && (A((xe) => xe + 1), be());
  }, Y = () => {
    A((M) => M - 1);
  };
  return d.useEffect(() => {
    T === 0 && ee();
  }, [T]), d.useEffect(() => {
    if (p)
      return document.addEventListener("dragenter", W, !1), document.addEventListener("dragleave", Y, !1), () => {
        document.removeEventListener("dragenter", W, !1), document.removeEventListener("dragleave", Y, !1);
      };
  }, [p]), /* @__PURE__ */ a.jsx(Dn, {
    ...m,
    withinPortal: u,
    children: /* @__PURE__ */ a.jsx(oe, {
      ...w("fullScreen", { style: {
        opacity: R ? 1 : 0,
        pointerEvents: R ? "all" : "none",
        zIndex: j
      } }),
      children: /* @__PURE__ */ a.jsx(ce, {
        activateOnClick: !1,
        ...v,
        classNames: E,
        styles: I,
        unstyled: r,
        className: $e.dropzone,
        onDrop: (M) => {
          h?.(M), ee(), A(0);
        },
        onReject: (M) => {
          y?.(M), ee(), A(0);
        }
      })
    })
  });
});
Ht.classes = $e;
Ht.displayName = "@mantine/dropzone/DropzoneFullScreen";
ce.FullScreen = Ht;
const $a = ce;
function ut() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function La(e) {
  return e.layers ?? [];
}
function Ua(e) {
  return e.version ?? 0;
}
class re extends Error {
  code;
  details;
  /** The HTTP status of the answer, when the caller recorded it. */
  status;
  constructor(t, n, s, o = null) {
    super(n), this.name = "ApiError", this.code = t, this.details = s, this.status = o;
  }
}
async function x(e, t) {
  const n = await fetch(e, t);
  if (n.status === 401)
    throw ut(), new re("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let s = `http${n.status}`, o = n.statusText, i = null;
    try {
      const r = await n.json();
      r?.error && (s = r.error.code ?? s, o = r.error.message ?? o, i = r.error.details ?? null);
    } catch {
    }
    throw new re(s, o, i);
  }
  if (n.status !== 204)
    return await n.json();
}
async function Mo(e = "", t = 200) {
  const n = new URLSearchParams({ limit: String(t) });
  e && n.set("query", e);
  const s = await x(
    `/api/projects?${n.toString()}`
  );
  return { projects: s.projects, unreadable: s.unreadable ?? [] };
}
async function zo(e = 8) {
  return (await x(
    `/api/projects/recent?limit=${e}`
  )).projects;
}
async function $o(e) {
  return x(`/api/projects/${encodeURIComponent(e)}`);
}
function Lo(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
async function Uo(e, t, n, s, o) {
  return x("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: s, name: o })
  });
}
async function _o(e, t) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function Bo(e, t) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Ho(e) {
  return x(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
async function Go(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/document`);
}
async function qo(e, t) {
  return (await x(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function pt(e, t, n) {
  const s = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (s.status === 404 || s.status === 405) return n;
  if (s.status === 401)
    throw ut(), new re("unauthorized", "this server needs an access token", null);
  if (!s.ok) {
    let o = `http${s.status}`, i = s.statusText, r = null;
    try {
      const l = await s.json();
      o = l?.error?.code ?? o, i = l?.error?.message ?? i, r = l?.error?.details ?? null;
    } catch {
    }
    throw new re(o, i, r);
  }
  return await s.json();
}
async function Vo() {
  return pt("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Ko(e) {
  await pt("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Jo(e) {
  return (await pt(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Wo(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return x(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Yo(e, t, n, s = !1) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        operation: t,
        expectedVersion: n,
        dryRun: s,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
async function Zo(e, t, n, s) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        expectedVersion: s,
        label: t,
        commands: n,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
const Qo = ["bar", "column", "line", "area", "pie", "donut", "scatter"], _a = ["chart", "table", "qr"], Ba = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Xo(e, t, n) {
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
async function er(e, t, n, s) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/generated-layers/${encodeURIComponent(t)}`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...n,
        expectedVersion: s,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
function tr(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of _a) {
    const s = t[Ba[n]];
    if (s && typeof s == "object" && !Array.isArray(s)) {
      const o = s.spec;
      if (o && typeof o == "object" && !Array.isArray(o))
        return { kind: n, spec: o };
    }
  }
  return null;
}
async function nr(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function sr(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function ar(e, t, n, s = {}) {
  const o = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print"])
    s[i] !== void 0 && (o[i] = s[i]);
  return x(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(o)
  });
}
async function or() {
  const e = await pt("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function rr(e) {
  return x(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function ir() {
  await x("/api/shutdown", { method: "POST" });
}
async function cr() {
  return x("/api/version");
}
async function lr() {
  return x("/api/agent-access");
}
async function dr() {
  return x("/api/agent-sessions");
}
async function ur() {
  return x("/api/update-status");
}
async function pr(e) {
  return x("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function fr(e, t) {
  const n = await fetch(
    `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`,
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw ut(), new re("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let s = `http${n.status}`, o = n.statusText;
    try {
      const i = await n.json();
      s = i?.error?.code ?? s, o = i?.error?.message ?? o;
    } catch {
    }
    throw new re(s, o, null);
  }
  return await n.json();
}
const mr = ["fill", "contain", "cover"], hr = 8;
function gr(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function yr(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const br = [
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
], xr = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function jr(e) {
  const t = (n) => {
    const s = e[n];
    return typeof s == "number" ? [{ name: n, value: s, kind: "number" }] : [];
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
function vr(e) {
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
async function wr(e) {
  return (await x(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function Nr(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function Sr(e, t) {
  return (await x(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function Er(e) {
  return x(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function Dr(e, t, n = 1, s) {
  return x(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: s })
    }
  );
}
function Cr(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function Pr() {
  return (await x("/api/fonts")).families;
}
function Rr(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function kr() {
  return (await x(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function Ir() {
  const e = await x("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function Ar(e) {
  return x(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Fr(e) {
  return x(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function Tr() {
  return x("/api/fonts/catalogue");
}
async function Or(e) {
  return x("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Mr(e, t) {
  return `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`;
}
async function zr(e, t) {
  return URL.createObjectURL(await Yn(e, t));
}
function $r(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function Yn(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw ut(), new re("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let s = `http${n.status}`, o = n.statusText, i = null;
    try {
      const r = await n.json();
      r?.error && (s = r.error.code ?? s, o = r.error.message ?? o, i = r.error.details ?? null);
    } catch {
    }
    throw new re(s, o, i, n.status);
  }
  return await n.blob();
}
function Dt(e, t, n = 1, s) {
  const o = new URLSearchParams({ scale: String(n), v: String(t) });
  return s?.only?.length && o.set("only", s.only.join(",")), s?.exclude?.length && o.set("exclude", s.exclude.join(",")), s?.region && (o.set("x", String(s.region.x)), o.set("y", String(s.region.y)), o.set("w", String(s.region.w)), o.set("h", String(s.region.h))), s?.encode && o.set("encode", s.encode), `/api/projects/${encodeURIComponent(e)}/preview.png?${o.toString()}`;
}
async function Lr(e, t, n) {
  const s = new URLSearchParams({ id: t, width: String(n) });
  return x(
    `/api/projects/${encodeURIComponent(e)}/text-layout?${s.toString()}`
  );
}
function Ha(e, t = null, n = 0, s = []) {
  for (const o of e)
    s.push({ layer: o, parent: t, depth: n }), o.type === "group" && Ha(o.children ?? [], o.id, n + 1, s);
  return s;
}
function Ur(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function _r(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const ln = 56, Br = 60, Ga = 2, qa = 350, Zn = 250, dn = 240, ae = /* @__PURE__ */ new Map(), fe = /* @__PURE__ */ new Map(), K = /* @__PURE__ */ new Map(), _ = [], Ct = /* @__PURE__ */ new Set(), ft = /* @__PURE__ */ new Set();
let Pt = 0, Nt = null, Gt = 0, Rt = 0, Qn = () => !0, qt = () => !1;
function Hr(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function Gr(e) {
  Qn = e;
}
function qr(e) {
  qt = e;
}
function Vr(e, t, n) {
  const s = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${s}
${JSON.stringify(e)}`;
}
function Kr(e, t, n) {
  const { width: s, height: o } = t.canvas, i = { only: [e.id], encode: "fast" }, r = e.transform;
  if (n && r && !r.rotation && r.width >= 0 && r.height >= 0 && r.width + r.height > 0) {
    const p = Math.max(r.width, r.height), h = Math.max(r.width, p / 6, 1), y = Math.max(r.height, p / 6, 1), j = Math.max(0, n.x + r.x - (h - r.width) / 2), u = Math.max(0, n.y + r.y - (y - r.height) / 2), m = Math.min(s, j + h), S = Math.min(o, u + y);
    if (m - j >= 1 && S - u >= 1) {
      const N = (E) => Math.round(E * 100) / 100, v = { x: N(j), y: N(u), w: N(m - j), h: N(S - u) }, w = Math.min(4, ln / Math.max(v.w, v.h));
      return Dt(t.project, t.version, Number(w.toFixed(4)), { ...i, region: v });
    }
  }
  const l = Math.min(1, ln / Math.max(s, o, 1));
  return Dt(t.project, t.version, Number(l.toFixed(4)), i);
}
function un(e) {
  return ae.get(e)?.image ?? null;
}
function Jr() {
  Gt = Date.now() + qa, Rt += 1;
}
function Wr(e = null) {
  for (const [t, n] of ae) n.project !== e && ae.delete(t);
  for (const [t, n] of fe) n !== e && fe.delete(t);
  for (const [t, n] of K) n.project !== e && K.delete(t);
  for (let t = _.length - 1; t >= 0; t -= 1)
    _[t].project !== e && _.splice(t, 1);
}
async function Yr(e) {
  ft.add(e);
  for (const [t, n] of ae) n.project === e && ae.delete(t);
  for (const [t, n] of fe) n === e && fe.delete(t);
  for (let t = _.length - 1; t >= 0; t -= 1)
    _[t].project === e && _.splice(t, 1);
  for (const [t, n] of K)
    if (n.project === e) {
      K.delete(t);
      for (const s of n.listeners) s(null);
    }
  await Promise.all([...Ct].filter((t) => t.project === e).map((t) => t.done));
}
function Zr(e) {
  ft.delete(e);
}
function Va(e, t, n, s) {
  if (ft.has(e) || fe.has(t))
    return s(null), () => {
    };
  let o = K.get(t);
  o || (o = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, K.set(t, o), _.push(o)), o.url = n, o.listeners.add(s);
  const i = o;
  return _e(), () => {
    if (i.listeners.delete(s), i.listeners.size > 0 || K.get(t) !== i) return;
    K.delete(t);
    const r = _.indexOf(i);
    r >= 0 && _.splice(r, 1);
  };
}
function _e(e = 0) {
  Nt === null && (Nt = setTimeout(() => {
    Nt = null, Ka();
  }, Math.max(e, Gt - Date.now(), 0)));
}
function Ka() {
  if (_.length !== 0) {
    if (Date.now() < Gt) {
      _e();
      return;
    }
    if (!Qn() || qt()) {
      _e(Zn);
      return;
    }
    for (; Pt < Ga && _.length > 0; ) {
      const e = _.shift();
      Ja(e);
    }
  }
}
function pn(e) {
  _.push(e), _e(Zn);
}
function Xe(e, t) {
  K.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function Ja(e) {
  const t = ft.has(e.project) ? null : e.url();
  if (t === null) {
    K.get(e.key) === e && Xe(e, null);
    return;
  }
  Pt += 1;
  const n = Rt;
  let s = null, o = !1;
  const i = (async () => {
    try {
      s = await Wa(await Yn(t));
    } catch (l) {
      const p = l instanceof re ? l.status : null;
      o = p !== null && p >= 400 && p < 500;
    }
  })(), r = { project: e.project, done: i };
  if (Ct.add(r), await i, Ct.delete(r), Pt -= 1, _e(), K.get(e.key) === e)
    if (s !== null) {
      if (Rt !== n || qt()) {
        pn(e);
        return;
      }
      ae.set(e.key, { project: e.project, image: s });
      for (const l of ae.keys()) {
        if (ae.size <= dn) break;
        ae.delete(l);
      }
      Xe(e, s);
    } else o ? (fe.set(e.key, e.project), fe.size > dn && fe.clear(), Xe(e, null)) : e.retried ? Xe(e, null) : (e.retried = !0, pn(e));
}
function Wa(e) {
  return new Promise((t, n) => {
    const s = new FileReader();
    s.onload = () => t(String(s.result)), s.onerror = () => n(s.error ?? new Error("the thumbnail was not read")), s.readAsDataURL(e);
  });
}
let tt = { project: null, document: null };
const kt = /* @__PURE__ */ new Set();
let Xn = null;
function Qr(e, t) {
  if (!(tt.project === e && tt.document === t)) {
    tt = { project: e, document: t };
    for (const n of kt) n();
  }
}
function Xr(e) {
  Xn = e;
}
function Ya(e) {
  return kt.add(e), () => kt.delete(e);
}
const Za = 192;
function Qa(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Zt(Math.round(e.width))} × ${Zt(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Xa(e, t, n) {
  const s = t.canvas;
  for (const o of La(t)) {
    const i = o;
    if (i.type !== "image" && i.type !== "svg" || i.asset !== n.id || i.visible === !1) continue;
    const r = o.transform;
    if (r.rotation) continue;
    const l = Math.max(0, Math.floor(r.x)), p = Math.max(0, Math.floor(r.y)), h = Math.min(Math.floor(s.width), Math.ceil(r.x + r.width)) - l, y = Math.min(Math.floor(s.height), Math.ceil(r.y + r.height)) - p;
    if (h < 1 || y < 1) continue;
    const j = Math.min(1, Za / Math.max(h, y)), u = Dt(e, Ua(t), Number(j.toFixed(4)), {
      only: [o.id],
      region: { x: l, y: p, w: h, h: y },
      encode: "fast"
    }), m = [e, "asset", n.hash, `${s.width}x${s.height}`, JSON.stringify(o)].join(`
`);
    return { url: u, key: m };
  }
  return null;
}
function eo({ project: e, url: t, cacheKey: n, visible: s }) {
  const [o, i] = d.useState(() => un(n) ?? ""), r = d.useRef({ project: e, url: t });
  return r.current = { project: e, url: t }, d.useEffect(() => {
    const l = un(n);
    if (i(l ?? ""), !(l || !s || !r.current.url))
      return Va(
        e,
        n,
        () => r.current.project === e ? r.current.url : null,
        (p) => i(p ?? "")
      );
  }, [n, e, s]), t && o ? /* @__PURE__ */ a.jsx("img", { className: "asset-thumb-image", src: o, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function to() {
  const e = d.useSyncExternalStore(Ya, () => tt);
  ie();
  const t = d.useRef(null), [n, s] = d.useState(!1);
  d.useEffect(() => {
    const l = t.current;
    if (!l || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((h) => {
      s(h.some((y) => y.isIntersecting));
    });
    return p.observe(l), () => p.disconnect();
  }, []);
  const { project: o, document: i } = e, r = (i?.assets ?? []).filter((l) => l.mediaType.startsWith("image/"));
  return /* @__PURE__ */ a.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ a.jsx(L, { component: "h3", className: "add-group-title", children: f("assets.projectTitle") }),
    r.length === 0 || !o || !i ? /* @__PURE__ */ a.jsx("p", { className: "hint asset-empty", children: f("assets.empty") }) : /* @__PURE__ */ a.jsx("div", { className: "asset-grid", children: r.map((l) => {
      const p = Xa(o, i, l), h = p?.url ?? null, y = p?.key ?? [o, "asset", l.hash].join(`
`), j = Qa(l);
      return /* @__PURE__ */ a.jsxs(
        D,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": l.id,
          title: j,
          "aria-label": f("assets.insert", { name: j }),
          onClick: () => Xn?.(l),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ a.jsx("i", { className: `ph ${l.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ a.jsx(eo, { project: o, url: h, cacheKey: y, visible: n })
            ] }),
            /* @__PURE__ */ a.jsx("span", { className: "asset-thumb-name", children: j })
          ]
        },
        l.id
      );
    }) })
  ] });
}
let es = null;
function ei(e) {
  es = e;
}
const F = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), fn = {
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
}, mn = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, It = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, no = {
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
function so() {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("span", { className: "brand", children: [
      /* @__PURE__ */ a.jsxs("svg", { className: "brand-mark", viewBox: "0 0 64 64", fill: "none", "aria-hidden": "true", focusable: "false", children: [
        /* @__PURE__ */ a.jsx("path", { d: "M32 6 57 19 32 32 7 19 32 6Z", fill: "#ef3325", opacity: ".28" }),
        /* @__PURE__ */ a.jsx("path", { d: "M32 19 57 32 32 45 7 32l25-13Z", fill: "#ef3325", opacity: ".58" }),
        /* @__PURE__ */ a.jsx("path", { d: "M32 32 57 45 32 58 7 45l25-13Z", fill: "#ef3325" }),
        /* @__PURE__ */ a.jsx("path", { d: "m32 17 10 5.2-10 5.2-10-5.2L32 17Z", fill: "white", opacity: ".94" })
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "brand-name", children: "Assemblash" })
    ] }),
    /* @__PURE__ */ a.jsx(U, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: F("ph-house") })
  ] });
}
function ao() {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ a.jsx(U, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: F("ph-plus") }),
      /* @__PURE__ */ a.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ a.jsxs(D, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: It, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          F("ph-plus"),
          /* @__PURE__ */ a.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ a.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ a.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ a.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ a.jsxs(D, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: mn, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        F("ph-clock-counter-clockwise"),
        /* @__PURE__ */ a.jsxs("span", { children: [
          /* @__PURE__ */ a.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ a.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ a.jsx(U, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: F("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ a.jsx(U, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: F("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ a.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ a.jsx(U, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: F("ph-gear-six") }),
      /* @__PURE__ */ a.jsxs(D, { id: "export", className: "button button-primary export-button", type: "button", styles: mn, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        F("ph-export"),
        /* @__PURE__ */ a.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        F("ph-caret-down")
      ] })
    ] })
  ] });
}
const oo = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function ro() {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    oo.map((e) => /* @__PURE__ */ a.jsxs(D, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: fn, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      F(e.icon),
      /* @__PURE__ */ a.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ a.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ a.jsxs(D, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: fn, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      F("ph-sidebar-simple"),
      /* @__PURE__ */ a.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function io({ kind: e }) {
  return /* @__PURE__ */ a.jsxs("svg", { className: "shape-glyph", viewBox: "0 0 48 36", fill: "none", "aria-hidden": "true", focusable: "false", children: [
    e === "rect" && /* @__PURE__ */ a.jsx("rect", { className: "shape-glyph-fill", x: "7", y: "5", width: "34", height: "26", rx: "1.5" }),
    e === "ellipse" && /* @__PURE__ */ a.jsx("ellipse", { className: "shape-glyph-fill", cx: "24", cy: "18", rx: "17", ry: "13" }),
    e === "line" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("path", { d: "M9 28 39 8" }),
      /* @__PURE__ */ a.jsx("circle", { className: "shape-glyph-node", cx: "9", cy: "28", r: "2.5" }),
      /* @__PURE__ */ a.jsx("circle", { className: "shape-glyph-node", cx: "39", cy: "8", r: "2.5" })
    ] }),
    e === "path" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("path", { className: "shape-glyph-fill", d: "M8 28C10 8 22 6 25 17s11 9 15-8" }),
      /* @__PURE__ */ a.jsx("rect", { className: "shape-glyph-node", x: "5.5", y: "25.5", width: "5", height: "5", rx: "1" }),
      /* @__PURE__ */ a.jsx("rect", { className: "shape-glyph-node", x: "37.5", y: "6.5", width: "5", height: "5", rx: "1" })
    ] })
  ] });
}
const co = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], lo = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function uo() {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ a.jsx(L, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ a.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ a.jsx(U, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: F("ph-x") })
    ] }),
    /* @__PURE__ */ a.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ a.jsx("div", { className: "add-group text-preset-list", children: lo.map((e) => /* @__PURE__ */ a.jsxs(D, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ a.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ a.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ a.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ a.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ a.jsx(L, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ a.jsx("div", { className: "shape-row", children: co.map((e) => /* @__PURE__ */ a.jsxs(D, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ a.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ a.jsx(io, { kind: e.kind }) }),
          /* @__PURE__ */ a.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ a.jsx(to, {})
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ a.jsxs(
          $a,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: no,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && es?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = f("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              F("ph-cloud-arrow-up"),
              /* @__PURE__ */ a.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
              /* @__PURE__ */ a.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
            ]
          }
        ),
        /* @__PURE__ */ a.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ a.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
        /* @__PURE__ */ a.jsxs(D, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: It, children: [
          F("ph-chart-bar"),
          /* @__PURE__ */ a.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ a.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ a.jsx("span", { className: "add-group-mark", children: F("ph-layout") }),
      /* @__PURE__ */ a.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ a.jsxs(D, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: It, children: [
        F("ph-arrow-square-out"),
        /* @__PURE__ */ a.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ a.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ a.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ a.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ a.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function po() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), s = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(s instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  V("chrome-brand", e, /* @__PURE__ */ a.jsx(so, {})), V("chrome-header", t, /* @__PURE__ */ a.jsx(ao, {})), V("chrome-tools", n, /* @__PURE__ */ a.jsx(ro, {})), V("chrome-add", s, /* @__PURE__ */ a.jsx(uo, {}));
}
let rt = {
  message: f("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, At = "ph-check-circle", Ft = "save.allChangesSaved";
const Tt = /* @__PURE__ */ new Set();
function Ae(e) {
  rt = { ...rt, ...e };
  for (const t of Tt) t();
}
function fo(e) {
  return Tt.add(e), () => {
    Tt.delete(e);
  };
}
function Vt() {
  return d.useSyncExternalStore(fo, () => rt);
}
function mo() {
  ie();
  const [e, t] = d.useState({ icon: At, key: Ft });
  return d.useEffect(() => (Ot = t, t({ icon: At, key: Ft }), () => {
    Ot = null;
  }), []), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("i", { className: `ph ${e.icon}`, title: f(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "save-text", children: f(e.key) })
  ] });
}
let Ot = null;
function ho({ onConsent: e, onDismiss: t }) {
  ie();
  const n = Vt(), s = n.banner;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ a.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": f("updates.consentLabel"),
          children: [
            /* @__PURE__ */ a.jsx(L, { className: "notice-text", children: f("updates.consentQuestion") }),
            /* @__PURE__ */ a.jsxs(jn, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ a.jsx(
                D,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: f("updates.checkButton")
                }
              ),
              /* @__PURE__ */ a.jsx(
                D,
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
      /* @__PURE__ */ a.jsxs(
        "section",
        {
          id: "update-banner",
          className: "notice-bar update float-surface",
          hidden: !s,
          "aria-label": f("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ a.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ a.jsx(L, { id: "update-banner-text", className: "notice-text", "data-version": s?.version ?? "", children: s?.text ?? "" }),
            s?.notesUrl ? /* @__PURE__ */ a.jsx(at, { id: "update-banner-link", href: s.notesUrl, target: "_blank", rel: "noopener noreferrer", children: f("updates.releaseNotes") }) : /* @__PURE__ */ a.jsx(at, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: f("updates.releaseNotes") }),
            /* @__PURE__ */ a.jsx(
              U,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: f("updates.dismiss"),
                "aria-label": f("updates.dismissShort"),
                onClick: () => s && t(s.version),
                children: /* @__PURE__ */ a.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx(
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
function go() {
  ie();
  const e = Vt().agents, t = e ? vn("agents.connected", e) : "";
  return /* @__PURE__ */ a.jsx("span", { id: "agents-connected", className: "agents-connected", hidden: !e, title: t, children: e ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "agents-count", "aria-hidden": "true", children: e }),
    /* @__PURE__ */ a.jsx("span", { className: "sr-only", children: t })
  ] }) : null });
}
function yo() {
  ie();
  const e = Vt().dimensions;
  return /* @__PURE__ */ a.jsx("span", { id: "document-dimensions", children: e ?? f("projects.noneOpen") });
}
function ti(e, t, n) {
  V(
    "status-chrome",
    e,
    /* @__PURE__ */ a.jsx(ho, { onConsent: t, onDismiss: n })
  );
}
function ni(e) {
  V("agent-indicator", e, /* @__PURE__ */ a.jsx(go, {}));
}
function si(e, t = "info") {
  Ae({ message: e, kind: t });
}
function ai(e) {
  Ae({ kind: e });
}
function oi() {
  return rt.kind;
}
function ri(e) {
  Ae({ dimensions: e });
}
function ii(e) {
  Ae({ agents: e });
}
function ci(e) {
  Ae({ consentVisible: e });
}
function li(e) {
  Ae({ banner: e });
}
function di(e, t) {
  At = e, Ft = t, Ot?.({ icon: e, key: t });
}
function bo(e) {
  V("save-indicator", e, /* @__PURE__ */ a.jsx(mo, {}));
}
const ts = [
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
], xo = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function jo(e, t) {
  const n = e.split("+"), s = n[n.length - 1] ?? "", o = new Set(n.slice(0, -1).filter((r) => xo.has(r))), i = s.length === 1 && !/[\p{L}\p{N}\s]/u.test(s);
  return t.key.toLowerCase() === s.toLowerCase() && (t.ctrlKey || t.metaKey) === o.has("Mod") && t.altKey === o.has("Alt") && (t.shiftKey === o.has("Shift") || i && !o.has("Shift"));
}
function ui(e, t) {
  const n = ts.find((s) => s.id === e);
  return n ? n.bindings.filter((s) => jo(s.keys, t)).map((s) => s.scope) : [];
}
function vo() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function wo(e) {
  return (ts.find((s) => s.id === e)?.bindings[0]?.keys ?? "").replace("Mod", vo() ? "⌘" : "Ctrl");
}
const pe = (e) => /* @__PURE__ */ a.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function No() {
  return ie(), /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("div", { id: "canvas-empty", className: "canvas-empty", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "canvas-empty-card", children: [
        /* @__PURE__ */ a.jsx("div", { className: "empty-mark", children: pe("ph-sparkle") }),
        /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: f("editor.structuredEyebrow") }),
        /* @__PURE__ */ a.jsxs("h1", { children: [
          f("editor.emptyTitleFirst"),
          /* @__PURE__ */ a.jsx("br", {}),
          f("editor.emptyTitleSecond")
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: f("editor.emptyDescription") }),
        /* @__PURE__ */ a.jsxs(D, { id: "empty-create", className: "button button-primary", type: "button", variant: "filled", children: [
          pe("ph-plus"),
          " ",
          f("editor.createProject")
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("div", { id: "recents-mount" })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": f("canvas.label"), children: [
      /* @__PURE__ */ a.jsx("img", { id: "canvas-image", alt: "" }),
      /* @__PURE__ */ a.jsx("div", { id: "overlay" })
    ] })
  ] });
}
let ns = !1;
const Mt = /* @__PURE__ */ new Set();
function pi(e) {
  ns = e;
  for (const t of Mt) t();
}
function So(e) {
  return Mt.add(e), () => {
    Mt.delete(e);
  };
}
function Eo() {
  ie();
  const e = d.useSyncExternalStore(So, () => ns), t = `${f(e ? "panels.showAll" : "panels.hideAll")} (${wo("panels.toggle")})`;
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": f("canvas.zoomLabel"), children: [
      /* @__PURE__ */ a.jsxs(
        D,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: f("editor.canvasSizeBackground"),
          "aria-label": f("editor.canvasSizeBackground"),
          children: [
            pe("ph-frame-corners"),
            /* @__PURE__ */ a.jsx(yo, {})
          ]
        }
      ),
      /* @__PURE__ */ a.jsx(U, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: f("canvas.zoomOut"), "aria-label": f("canvas.zoomOut"), children: pe("ph-minus") }),
      /* @__PURE__ */ a.jsx(D, { id: "zoom-value", type: "button", title: f("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: f("canvas.zoomFit") }),
      /* @__PURE__ */ a.jsx(U, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: f("canvas.zoomIn"), "aria-label": f("canvas.zoomIn"), children: pe("ph-plus") }),
      /* @__PURE__ */ a.jsx(D, { id: "zoom-100", type: "button", title: f("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ a.jsx(U, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: f("canvas.zoomFitButton"), "aria-label": f("canvas.zoomFitButton"), children: pe("ph-corners-out") }),
      /* @__PURE__ */ a.jsx(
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
          children: pe(e ? "ph-eye-slash" : "ph-eye")
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      pe("ph-hand-grabbing"),
      /* @__PURE__ */ a.jsx("span", { children: f("canvas.panHint") })
    ] })
  ] });
}
function Do(e) {
  V("canvas-surface", e, /* @__PURE__ */ a.jsx(No, {}));
}
function Co(e) {
  V("canvas-controls", e, /* @__PURE__ */ a.jsx(Eo, {}));
}
function Po({
  projects: e,
  onOpen: t,
  onRename: n,
  onDelete: s
}) {
  return ie(), /* @__PURE__ */ a.jsxs(
    _t,
    {
      id: "recents",
      className: "recents",
      type: "container",
      cols: { base: 1, "30rem": 2 },
      spacing: "sm",
      "aria-label": f("projects.recentLabel"),
      hidden: e.length < 2,
      children: [
        /* @__PURE__ */ a.jsx("h2", { className: "recents-title", children: f("projects.recentLabel") }),
        e.map(({ project: o, thumbnail: i }) => {
          const r = o.name ?? o.id;
          return /* @__PURE__ */ a.jsxs(Ge, { component: "article", className: "recent-card", withBorder: !0, radius: "md", padding: "xs", children: [
            /* @__PURE__ */ a.jsx(
              Es,
              {
                className: "recent",
                type: "button",
                title: `${r} — ${vn("projects.layerCount", o.layers)}`,
                onClick: () => t(o.id),
                children: /* @__PURE__ */ a.jsxs(Ds, { gap: "xs", children: [
                  i && /* @__PURE__ */ a.jsx(
                    lt,
                    {
                      className: "recent-thumbnail",
                      src: i,
                      alt: "",
                      h: 64,
                      fit: "contain",
                      styles: { root: { backgroundColor: "var(--color-canvas)" } }
                    }
                  ),
                  /* @__PURE__ */ a.jsx(L, { size: "sm", fw: 600, lineClamp: 1, children: r })
                ] })
              }
            ),
            /* @__PURE__ */ a.jsxs(jn, { className: "recent-controls", gap: "xs", grow: !0, wrap: "nowrap", children: [
              /* @__PURE__ */ a.jsx(
                D,
                {
                  className: "small recent-rename",
                  type: "button",
                  size: "xs",
                  variant: "subtle",
                  title: f("projects.renameNamed", { name: r }),
                  onClick: () => n(o.id, o.name ?? null),
                  children: f("projects.rename")
                }
              ),
              /* @__PURE__ */ a.jsx(
                D,
                {
                  className: "small recent-delete",
                  type: "button",
                  size: "xs",
                  variant: "subtle",
                  title: f("projects.deleteNamed", { name: r }),
                  onClick: () => s(o.id, o.name ?? null),
                  children: f("common.delete")
                }
              )
            ] })
          ] }, o.id);
        })
      ]
    }
  );
}
function fi(e, t, n, s, o) {
  V(
    "recent-projects",
    e,
    /* @__PURE__ */ a.jsx(Po, { projects: t, onOpen: n, onRename: s, onDelete: o })
  );
}
const Ro = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], ko = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let it = !1, zt = null;
function mi(e) {
  it = e, zt?.(e);
}
function hi() {
  return it;
}
function Io() {
  ie();
  const [e, t] = d.useState(it);
  return d.useEffect(() => (zt = t, t(it), () => {
    zt = null;
  }), []), /* @__PURE__ */ a.jsxs(gn, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ a.jsx(L, { component: "strong", children: f("position.title") }),
      /* @__PURE__ */ a.jsx(U, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: f("position.close"), "aria-label": f("position.close"), children: /* @__PURE__ */ a.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ a.jsxs("section", { children: [
      /* @__PURE__ */ a.jsx(L, { component: "h3", children: f("position.alignCanvas") }),
      /* @__PURE__ */ a.jsx("div", { className: "anchor-grid", children: Ro.map(([n, s, o]) => /* @__PURE__ */ a.jsx(
        U,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: f(o),
          "aria-label": f(o),
          children: /* @__PURE__ */ a.jsx("i", { className: `ph ${s}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ a.jsxs("section", { children: [
      /* @__PURE__ */ a.jsx(L, { component: "h3", children: f("position.alignSelection") }),
      /* @__PURE__ */ a.jsx("div", { className: "popover-actions", children: ko.map(([n, s]) => /* @__PURE__ */ a.jsx(D, { type: "button", variant: "default", "data-layout": n, children: f(s) }, n)) })
    ] }),
    /* @__PURE__ */ a.jsxs("section", { children: [
      /* @__PURE__ */ a.jsx(L, { component: "h3", children: f("position.distribute") }),
      /* @__PURE__ */ a.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ a.jsxs(D, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          f("position.horizontal")
        ] }),
        /* @__PURE__ */ a.jsxs(D, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ a.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          f("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("section", { children: [
      /* @__PURE__ */ a.jsx(L, { component: "h3", children: f("position.size") }),
      /* @__PURE__ */ a.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function Ao(e) {
  V("position-popover", e, /* @__PURE__ */ a.jsx(Io, {}));
}
const ss = document.getElementById("mantine-root");
if (!(ss instanceof HTMLElement)) throw new Error("Missing Mantine root");
const as = document.getElementById("canvas-surface-root");
if (!(as instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const os = document.getElementById("canvas-controls-root");
if (!(os instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
Cs(ss);
po();
Do(as);
Co(os);
const rs = document.getElementById("save-state");
if (!(rs instanceof HTMLElement)) throw new Error("Missing save indicator mount");
bo(rs);
const is = document.getElementById("position-popover-root");
if (!(is instanceof HTMLElement)) throw new Error("Missing position popover mount");
Ao(is);
import("./chunk-app.js");
export {
  wo as $,
  re as A,
  La as B,
  Qo as C,
  Ur as D,
  _r as E,
  Hr as F,
  Vr as G,
  un as H,
  Va as I,
  Kr as J,
  gr as K,
  ai as L,
  oi as M,
  ti as N,
  Dn as O,
  ni as P,
  Xr as Q,
  hi as R,
  _t as S,
  ui as T,
  di as U,
  pr as V,
  ci as W,
  Uo as X,
  si as Y,
  mi as Z,
  pi as _,
  ze as a,
  Mo as a0,
  ur as a1,
  li as a2,
  or as a3,
  dr as a4,
  ii as a5,
  zo as a6,
  Lo as a7,
  fi as a8,
  Go as a9,
  Qa as aA,
  ir as aB,
  cr as aC,
  xr as aD,
  vr as aE,
  Nr as aF,
  Lr as aG,
  Pr as aH,
  _o as aI,
  Bo as aJ,
  Ho as aK,
  Vo as aL,
  mr as aM,
  er as aN,
  hr as aO,
  br as aP,
  Xo as aQ,
  qo as aa,
  $o as ab,
  Zr as ac,
  Qr as ad,
  ri as ae,
  Ko as af,
  Dt as ag,
  $r as ah,
  Jr as ai,
  Yr as aj,
  Jo as ak,
  wr as al,
  Wo as am,
  Gr as an,
  qr as ao,
  Wr as ap,
  Br as aq,
  tr as ar,
  yr as as,
  jr as at,
  Yo as au,
  Zo as av,
  rr as aw,
  nr as ax,
  sr as ay,
  ei as az,
  st as b,
  wn as c,
  lr as d,
  Cr as e,
  ar as f,
  Lt as g,
  Yn as h,
  Ps as i,
  Rr as j,
  Ir as k,
  Tr as l,
  As as m,
  kr as n,
  Or as o,
  Ar as p,
  Er as q,
  Fr as r,
  Mr as s,
  fr as t,
  Oo as u,
  Ua as v,
  Dr as w,
  Sr as x,
  zr as y,
  Ha as z
};
