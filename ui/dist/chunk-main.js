import { r as p, p as rs, R as ar, q as ss, t as is, j as l, f as de, u as Z, a as ct, B as We, v as mn, c as Bt, w as Eo, x as it, y as Ji, z as Gn, C as as, D as Ro, i as cs, d as Pt, e as Co, b as ls, E as Zi, T as Pe, k as Qi, F as hn, L as ea, H as So, U as Ut, I as ta, n as Ae, o as ie, m as _e, A as le, G as na, P as oa, s as ra, J as sa } from "./chunk-mantine-root.js";
import { t as I, formatNumber as qn, formatCount as ia } from "./i18n.js";
function jo(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== p.Fragment : !1;
}
function Po(e) {
  const t = p.createContext(null);
  return [t, () => {
    const o = p.use(t);
    if (o === null) throw new Error(e);
    return o;
  }];
}
function on(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function cr(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function lr(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function aa(e, t, n) {
  return on(e, n) === on(t, n);
}
function Mo({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: i }) {
  return (a) => {
    n?.(a);
    const c = Array.from(on(a.currentTarget, e)?.querySelectorAll(t) || []).filter((b) => aa(a.currentTarget, b, e)), u = c.findIndex((b) => a.currentTarget === b), f = lr(u, c, o), m = cr(u, c, o), d = s === "rtl" ? m : f, h = s === "rtl" ? f : m;
    switch (a.key) {
      case "ArrowRight":
        i === "horizontal" && (a.stopPropagation(), a.preventDefault(), c[d].focus(), r && c[d].click());
        break;
      case "ArrowLeft":
        i === "horizontal" && (a.stopPropagation(), a.preventDefault(), c[h].focus(), r && c[h].click());
        break;
      case "ArrowUp":
        i === "vertical" && (a.stopPropagation(), a.preventDefault(), c[m].focus(), r && c[m].click());
        break;
      case "ArrowDown":
        i === "vertical" && (a.stopPropagation(), a.preventDefault(), c[f].focus(), r && c[f].click());
        break;
      case "Home":
        a.stopPropagation(), a.preventDefault(), c[lr(-1, c, !1)]?.focus();
        break;
      case "End":
        a.stopPropagation(), a.preventDefault(), c[cr(c.length, c, !1)]?.focus();
    }
  };
}
const ca = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function gn(e) {
  return ca[e];
}
const la = () => {
};
function ua(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || la : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ne(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function da(e, t, n) {
  return n ? Array.from(on(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function ur(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
const fa = ["mousedown", "touchstart"];
function pa(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), i = t || fa, a = p.useEffectEvent((u) => {
    const { target: f } = u ?? {};
    if (!document.body.contains(f) && f?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !m.includes(d)) && e(u) : s.current && !m.includes(s.current) && e(u);
  }), c = i.join(",");
  return p.useEffect(() => {
    if (!o) return;
    const u = c.split(",");
    return u.forEach((f) => document.addEventListener(f, a, r)), () => {
      u.forEach((f) => document.removeEventListener(f, a, r));
    };
  }, [
    c,
    o,
    r
  ]), s;
}
function ma({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return rs(() => {
    let r = -1;
    const s = (i) => {
      i.key === "Tab" && window.clearTimeout(r);
    };
    if (document.addEventListener("keydown", s), e) n.current = document.activeElement;
    else if (t) {
      const i = document.activeElement;
      r = window.setTimeout(() => {
        const a = document.activeElement;
        (a === null || a === document.body || a === i) && o();
      }, 10);
    }
    return () => {
      window.clearTimeout(r), document.removeEventListener("keydown", s);
    };
  }, [e, t]), o;
}
const ha = /input|select|textarea|button|object/, us = "a, input, select, textarea, button, object, [tabindex]";
function ga(e) {
  return e.style.display === "none";
}
function ba(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (ga(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function ds(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Yn(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(ds(e));
  return (ha.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && ba(e);
}
function fs(e) {
  const t = ds(e);
  return (Number.isNaN(t) || t >= 0) && Yn(e);
}
function ya(e) {
  return Array.from(e.querySelectorAll(us)).filter(fs);
}
function va(e, t) {
  const n = ya(e);
  if (!n.length) {
    t.preventDefault();
    return;
  }
  const o = n[t.shiftKey ? 0 : n.length - 1], r = e.getRootNode();
  let s = o === r.activeElement || e === r.activeElement;
  const i = r.activeElement;
  if (i.tagName === "INPUT" && i.getAttribute("type") === "radio" && (s = n.filter((c) => c.getAttribute("type") === "radio" && c.getAttribute("name") === i.getAttribute("name")).includes(o)), !s) return;
  t.preventDefault();
  const a = n[t.shiftKey ? n.length - 1 : 0];
  a && a.focus();
}
function wa(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const i = Array.from(r.querySelectorAll(us));
      s = i.find(fs) || i.find(Yn) || null, !s && Yn(r) && (s = r);
    }
    s ? s.focus({ preventScroll: !0 }) : console.warn("[@mantine/hooks/use-focus-trap] Failed to find focusable element within provided node", r);
  }, o = p.useCallback((r) => {
    if (e) {
      if (r === null) {
        t.current = null;
        return;
      }
      t.current !== r && (setTimeout(() => {
        r.getRootNode() ? n(r) : console.warn("[@mantine/hooks/use-focus-trap] Ref node is not part of the dom", r);
      }), t.current = r);
    }
  }, [e]);
  return p.useEffect(() => {
    if (!e) return;
    t.current && setTimeout(() => {
      t.current && n(t.current);
    });
    const r = (s) => {
      s.key === "Tab" && t.current && va(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
function rn(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function xa(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((o) => {
      const r = rn(o, n);
      r && t.set(o, r);
    }), t.size > 0) return () => {
      e.forEach((o) => {
        const r = t.get(o);
        r && typeof r == "function" ? r() : rn(o, null);
      }), t.clear();
    };
  };
}
function Ge(...e) {
  return p.useCallback(xa(...e), e);
}
function Ea(e = !1, t = {}) {
  const [n, o] = p.useState(e), r = p.useCallback(() => {
    o((i) => i || (t.onOpen?.(), !0));
  }, [t.onOpen]), s = p.useCallback(() => {
    o((i) => i && (t.onClose?.(), !1));
  }, [t.onClose]);
  return [n, {
    open: r,
    close: s,
    toggle: p.useCallback(() => {
      n ? s() : r();
    }, [
      s,
      r,
      n
    ]),
    set: o
  }];
}
const Ra = ["mouse", "touch"], Ca = 10;
function Sa(e, t = {}) {
  const { threshold: n = 400, events: o = Ra, cancelOnMove: r = !1, onStart: s, onFinish: i, onCancel: a } = t, c = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, b = r === !0 ? Ca : r === !1 ? 0 : r, g = (E) => {
      !fr(E) && !Xn(E) || (s && s(E), m.current = dr(E), u.current = !0, f.current = window.setTimeout(() => {
        e(E), c.current = !0;
      }, n));
    }, y = (E) => {
      !fr(E) && !Xn(E) || (c.current ? i && i(E) : u.current && a && a(E), c.current = !1, u.current = !1, m.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, v = (E) => {
      if (!h || !u.current || c.current) return;
      const x = dr(E);
      if (!x || !m.current) return;
      const j = x.x - m.current.x, S = x.y - m.current.y;
      Math.sqrt(j * j + S * S) > b && y(E);
    }, w = {};
    return o.includes("mouse") && (w.onMouseDown = g, w.onMouseUp = y, w.onMouseLeave = y, h && (w.onMouseMove = v)), o.includes("touch") && (w.onTouchStart = g, w.onTouchEnd = y, w.onTouchCancel = y, h && (w.onTouchMove = v)), w;
  }, [
    e,
    n,
    a,
    i,
    s,
    r,
    d
  ]);
}
function dr(e) {
  if (Xn(e)) {
    const t = e.touches[0] ?? e.changedTouches[0];
    return t ? {
      x: t.clientX,
      y: t.clientY
    } : null;
  }
  return {
    x: e.clientX,
    y: e.clientY
  };
}
function Xn(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function fr(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function ja(e) {
  const t = ar.version;
  return typeof ar.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Ht(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !jo(t[0]) ? null : t[0];
}
const Pa = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ht() {
  return p.use(Pa);
}
function bn() {
  return typeof window < "u";
}
function Mt(e) {
  return ps(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ge(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function qe(e) {
  var t;
  return (t = (ps(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ps(e) {
  return bn() ? e instanceof Node || e instanceof ge(e).Node : !1;
}
function te(e) {
  return bn() ? e instanceof Element || e instanceof ge(e).Element : !1;
}
function Ie(e) {
  return bn() ? e instanceof HTMLElement || e instanceof ge(e).HTMLElement : !1;
}
function sn(e) {
  return !bn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ge(e).ShadowRoot;
}
function yn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = ke(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function Ma(e) {
  return /^(table|td|th)$/.test(Mt(e));
}
function vn(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const Da = /transform|translate|scale|rotate|perspective|filter/, ka = /paint|layout|strict|content/, ut = (e) => !!e && e !== "none";
let Nn;
function Do(e) {
  const t = te(e) ? ke(e) : e;
  return ut(t.transform) || ut(t.translate) || ut(t.scale) || ut(t.rotate) || ut(t.perspective) || !wn() && (ut(t.backdropFilter) || ut(t.filter)) || Da.test(t.willChange || "") || ka.test(t.contain || "");
}
function Ta(e) {
  let t = at(e);
  for (; Ie(t) && !nt(t); ) {
    if (Do(t))
      return t;
    if (vn(t))
      return null;
    t = at(t);
  }
  return null;
}
function wn() {
  return Nn == null && (Nn = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Nn;
}
function nt(e) {
  return /^(html|body|#document)$/.test(Mt(e));
}
function ke(e) {
  return ge(e).getComputedStyle(e);
}
function xn(e) {
  return te(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function at(e) {
  if (Mt(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    sn(e) && e.host || // Fallback.
    qe(e)
  );
  return sn(t) ? t.host : t;
}
function ms(e) {
  const t = at(e);
  return nt(t) ? (e.ownerDocument || e).body : Ie(t) && yn(t) ? t : ms(t);
}
function ot(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = ms(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), i = ge(r);
  if (s) {
    const a = Jn(i);
    return t.concat(i, i.visualViewport || [], yn(r) ? r : [], a && n ? ot(a) : []);
  } else
    return t.concat(r, ot(r, [], n));
}
function Jn(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const Aa = ["top", "right", "bottom", "left"], Te = Math.min, Ce = Math.max, an = Math.round, Yt = Math.floor, Ke = (e) => ({
  x: e,
  y: e
}), Ia = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function hs(e, t, n) {
  return Ce(e, Te(t, n));
}
function Be(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Ue(e) {
  return e.split("-")[0];
}
function Dt(e) {
  return e.split("-")[1];
}
function ko(e) {
  return e === "x" ? "y" : "x";
}
function To(e) {
  return e === "y" ? "height" : "width";
}
function Me(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Ao(e) {
  return ko(Me(e));
}
function Na(e, t, n) {
  n === void 0 && (n = !1);
  const o = Dt(e), r = Ao(e), s = To(r);
  let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = cn(i)), [i, cn(i)];
}
function Oa(e) {
  const t = cn(e);
  return [Zn(e), t, Zn(t)];
}
function Zn(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const pr = ["left", "right"], mr = ["right", "left"], La = ["top", "bottom"], Fa = ["bottom", "top"];
function $a(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? mr : pr : t ? pr : mr;
    case "left":
    case "right":
      return t ? La : Fa;
    default:
      return [];
  }
}
function _a(e, t, n, o) {
  const r = Dt(e);
  let s = $a(Ue(e), n === "start", o);
  return r && (s = s.map((i) => i + "-" + r), t && (s = s.concat(s.map(Zn)))), s;
}
function cn(e) {
  const t = Ue(e);
  return Ia[t] + e.slice(t.length);
}
function za(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Io(e) {
  return typeof e != "number" ? za(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function rt(e) {
  const {
    x: t,
    y: n,
    width: o,
    height: r
  } = e;
  return {
    width: o,
    height: r,
    top: n,
    left: t,
    right: t + o,
    bottom: n + r,
    x: t,
    y: n
  };
}
function Ba() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function Ua() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function Ha() {
  return /apple/i.test(navigator.vendor);
}
function Va() {
  return Ba().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function Ka() {
  return Ua().includes("jsdom/");
}
const hr = "data-floating-ui-focusable", Wa = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function gr(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function Ot(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && sn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function xt(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function On(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function Ga(e) {
  return e.matches("html,body");
}
function dt(e) {
  return e?.ownerDocument || document;
}
function qa(e) {
  return Ie(e) && e.matches(Wa);
}
function Ya(e) {
  if (!e || Ka()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function Xa(e) {
  return e ? e.hasAttribute(hr) ? e : e.querySelector("[" + hr + "]") || e : null;
}
function Qt(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Qt(e, r.id, n)]);
}
function Ja(e) {
  return "nativeEvent" in e;
}
function Qn(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Za = typeof document < "u", Qa = function() {
}, ze = Za ? p.useLayoutEffect : Qa;
const ec = {
  ...ss
};
function Xt(e) {
  const t = p.useRef(e);
  return ze(() => {
    t.current = e;
  }), t;
}
const tc = ec.useInsertionEffect, nc = tc || ((e) => e());
function $e(e) {
  const t = p.useRef(() => {
  });
  return nc(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function br(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Me(t), i = Ao(t), a = To(i), c = Ue(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, d = o[a] / 2 - r[a] / 2;
  let h;
  switch (c) {
    case "top":
      h = {
        x: f,
        y: o.y - r.height
      };
      break;
    case "bottom":
      h = {
        x: f,
        y: o.y + o.height
      };
      break;
    case "right":
      h = {
        x: o.x + o.width,
        y: m
      };
      break;
    case "left":
      h = {
        x: o.x - r.width,
        y: m
      };
      break;
    default:
      h = {
        x: o.x,
        y: o.y
      };
  }
  const b = Dt(t);
  return b && (h[i] += d * (b === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function oc(e, t) {
  var n;
  t === void 0 && (t = {});
  const {
    x: o,
    y: r,
    platform: s,
    rects: i,
    elements: a,
    strategy: c
  } = e, {
    boundary: u = "clippingAncestors",
    rootBoundary: f = "viewport",
    elementContext: m = "floating",
    altBoundary: d = !1,
    padding: h = 0
  } = Be(t, e), b = Io(h), y = a[d ? m === "floating" ? "reference" : "floating" : m], v = rt(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(y))) == null || n ? y : y.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: c
  })), w = m === "floating" ? {
    x: o,
    y: r,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)), x = await (s.isElement == null ? void 0 : s.isElement(E)) && await (s.getScale == null ? void 0 : s.getScale(E)) || {
    x: 1,
    y: 1
  }, j = rt(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: w,
    offsetParent: E,
    strategy: c
  }) : w);
  return {
    top: (v.top - j.top + b.top) / x.y,
    bottom: (j.bottom - v.bottom + b.bottom) / x.y,
    left: (v.left - j.left + b.left) / x.x,
    right: (j.right - v.right + b.right) / x.x
  };
}
const rc = 50, sc = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: oc
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let u = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: m
  } = br(u, o, c), d = o, h = 0;
  const b = {};
  for (let g = 0; g < s.length; g++) {
    const y = s[g];
    if (!y)
      continue;
    const {
      name: v,
      fn: w
    } = y, {
      x: E,
      y: x,
      data: j,
      reset: S
    } = await w({
      x: f,
      y: m,
      initialPlacement: o,
      placement: d,
      strategy: r,
      middlewareData: b,
      rects: u,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    f = E ?? f, m = x ?? m, b[v] = {
      ...b[v],
      ...j
    }, S && h < rc && (h++, typeof S == "object" && (S.placement && (d = S.placement), S.rects && (u = S.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : S.rects), {
      x: f,
      y: m
    } = br(u, d, c)), g = -1);
  }
  return {
    x: f,
    y: m,
    placement: d,
    strategy: r,
    middlewareData: b
  };
}, ic = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: n,
      y: o,
      placement: r,
      rects: s,
      platform: i,
      elements: a,
      middlewareData: c
    } = t, {
      element: u,
      padding: f = 0
    } = Be(e, t) || {};
    if (u == null)
      return {};
    const m = Io(f), d = {
      x: n,
      y: o
    }, h = Ao(r), b = To(h), g = await i.getDimensions(u), y = h === "y", v = y ? "top" : "left", w = y ? "bottom" : "right", E = y ? "clientHeight" : "clientWidth", x = s.reference[b] + s.reference[h] - d[h] - s.floating[b], j = d[h] - s.reference[h], S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
    let D = S ? S[E] : 0;
    (!D || !await (i.isElement == null ? void 0 : i.isElement(S))) && (D = a.floating[E] || s.floating[b]);
    const T = x / 2 - j / 2, $ = D / 2 - g[b] / 2 - 1, N = Te(m[v], $), O = Te(m[w], $), z = D - g[b] - O, L = D / 2 - g[b] / 2 + T, R = hs(N, L, z), _ = !c.arrow && Dt(r) != null && L !== R && s.reference[b] / 2 - (L < N ? N : O) - g[b] / 2 < 0, F = _ ? L < N ? L - N : L - z : 0;
    return {
      [h]: d[h] + F,
      data: {
        [h]: R,
        centerOffset: L - R - F,
        ..._ && {
          alignmentOffset: F
        }
      },
      reset: _
    };
  }
}), ac = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var n, o;
      const {
        placement: r,
        middlewareData: s,
        rects: i,
        initialPlacement: a,
        platform: c,
        elements: u
      } = t, {
        mainAxis: f = !0,
        crossAxis: m = !0,
        fallbackPlacements: d,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: b = "none",
        flipAlignment: g = !0,
        ...y
      } = Be(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const v = Ue(r), w = Me(a), E = Ue(a) === a, x = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), j = d || (E || !g ? [cn(a)] : Oa(a)), S = b !== "none";
      !d && S && j.push(..._a(a, g, b, x));
      const D = [a, ...j], T = await c.detectOverflow(t, y), $ = [];
      let N = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && $.push(T[v]), m) {
        const R = Na(r, i, x);
        $.push(T[R[0]], T[R[1]]);
      }
      if (N = [...N, {
        placement: r,
        overflows: $
      }], !$.every((R) => R <= 0)) {
        var O, z;
        const R = (((O = s.flip) == null ? void 0 : O.index) || 0) + 1, _ = D[R];
        if (_ && (!(m === "alignment" ? w !== Me(_) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        N.every((C) => Me(C.placement) === w ? C.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: N
            },
            reset: {
              placement: _
            }
          };
        let F = (z = N.filter((P) => P.overflows[0] <= 0).sort((P, C) => P.overflows[1] - C.overflows[1])[0]) == null ? void 0 : z.placement;
        if (!F)
          switch (h) {
            case "bestFit": {
              var L;
              const P = (L = N.filter((C) => {
                if (S) {
                  const A = Me(C.placement);
                  return A === w || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  A === "y";
                }
                return !0;
              }).map((C) => [C.placement, C.overflows.filter((A) => A > 0).reduce((A, k) => A + k, 0)]).sort((C, A) => C[1] - A[1])[0]) == null ? void 0 : L[0];
              P && (F = P);
              break;
            }
            case "initialPlacement":
              F = a;
              break;
          }
        if (r !== F)
          return {
            reset: {
              placement: F
            }
          };
      }
      return {};
    }
  };
};
function yr(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function vr(e) {
  return Aa.some((t) => e[t] >= 0);
}
const cc = function(e) {
  return e === void 0 && (e = {}), {
    name: "hide",
    options: e,
    async fn(t) {
      const {
        rects: n,
        platform: o
      } = t, {
        strategy: r = "referenceHidden",
        ...s
      } = Be(e, t);
      switch (r) {
        case "referenceHidden": {
          const i = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), a = yr(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: a,
              referenceHidden: vr(a)
            }
          };
        }
        case "escaped": {
          const i = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), a = yr(i, n.floating);
          return {
            data: {
              escapedOffsets: a,
              escaped: vr(a)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function gs(e) {
  const t = Te(...e.map((s) => s.left)), n = Te(...e.map((s) => s.top)), o = Ce(...e.map((s) => s.right)), r = Ce(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function lc(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => rt(gs(r)));
}
const uc = function(e) {
  return e === void 0 && (e = {}), {
    name: "inline",
    options: e,
    async fn(t) {
      const {
        placement: n,
        elements: o,
        rects: r,
        platform: s,
        strategy: i
      } = t, {
        padding: a = 2,
        x: c,
        y: u
      } = Be(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const m = lc(f), d = rt(gs(f)), h = Io(a);
      function b() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && c != null && u != null)
          return m.find((y) => c > y.left - h.left && c < y.right + h.right && u > y.top - h.top && u < y.bottom + h.bottom) || d;
        if (m.length >= 2) {
          if (Me(n) === "y") {
            const S = m[0], D = m[m.length - 1], T = Ue(n) === "top", $ = S.top, N = D.bottom, O = T ? S.left : D.left, z = T ? S.right : D.right;
            return rt({
              x: O,
              y: $,
              width: z - O,
              height: N - $
            });
          }
          const y = Ue(n) === "left", v = Ce(...m.map((S) => S.right)), w = Te(...m.map((S) => S.left)), E = m.filter((S) => y ? S.left === w : S.right === v), x = E[0].top, j = E[E.length - 1].bottom;
          return rt({
            x: w,
            y: x,
            width: v - w,
            height: j - x
          });
        }
        return d;
      }
      const g = await s.getElementRects({
        reference: {
          getBoundingClientRect: b
        },
        floating: o.floating,
        strategy: i
      });
      return r.reference.x !== g.reference.x || r.reference.y !== g.reference.y || r.reference.width !== g.reference.width || r.reference.height !== g.reference.height ? {
        reset: {
          rects: g
        }
      } : {};
    }
  };
}, bs = /* @__PURE__ */ new Set(["left", "top"]);
async function dc(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = Ue(n), a = Dt(n), c = Me(n) === "y", u = bs.has(i) ? -1 : 1, f = s && c ? -1 : 1, m = Be(t, e);
  let {
    mainAxis: d,
    crossAxis: h,
    alignmentAxis: b
  } = typeof m == "number" ? {
    mainAxis: m,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: m.mainAxis || 0,
    crossAxis: m.crossAxis || 0,
    alignmentAxis: m.alignmentAxis
  };
  return a && typeof b == "number" && (h = a === "end" ? b * -1 : b), c ? {
    x: h * f,
    y: d * u
  } : {
    x: d * u,
    y: h * f
  };
}
const fc = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var n, o;
      const {
        x: r,
        y: s,
        placement: i,
        middlewareData: a
      } = t, c = await dc(t, e);
      return i === ((n = a.offset) == null ? void 0 : n.placement) && (o = a.arrow) != null && o.alignmentOffset ? {} : {
        x: r + c.x,
        y: s + c.y,
        data: {
          ...c,
          placement: i
        }
      };
    }
  };
}, pc = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(t) {
      const {
        x: n,
        y: o,
        placement: r,
        platform: s
      } = t, {
        mainAxis: i = !0,
        crossAxis: a = !1,
        limiter: c = {
          fn: (w) => {
            let {
              x: E,
              y: x
            } = w;
            return {
              x: E,
              y: x
            };
          }
        },
        ...u
      } = Be(e, t), f = {
        x: n,
        y: o
      }, m = await s.detectOverflow(t, u), d = Me(r), h = ko(d);
      let b = f[h], g = f[d];
      const y = (w, E) => hs(E + m[w === "y" ? "top" : "left"], E, E - m[w === "y" ? "bottom" : "right"]);
      i && (b = y(h, b)), a && (g = y(d, g));
      const v = c.fn({
        ...t,
        [h]: b,
        [d]: g
      });
      return {
        ...v,
        data: {
          x: v.x - n,
          y: v.y - o,
          enabled: {
            [h]: i,
            [d]: a
          }
        }
      };
    }
  };
}, mc = function(e) {
  return e === void 0 && (e = {}), {
    options: e,
    fn(t) {
      var n, o;
      const {
        x: r,
        y: s,
        placement: i,
        rects: a,
        middlewareData: c
      } = t, {
        offset: u = 0,
        mainAxis: f = !0,
        crossAxis: m = !0
      } = Be(e, t), d = {
        x: r,
        y: s
      }, h = Me(i), b = ko(h);
      let g = d[b], y = d[h];
      const v = Be(u, t), w = typeof v == "number" ? {
        mainAxis: v,
        crossAxis: 0
      } : {
        mainAxis: (n = v.mainAxis) != null ? n : 0,
        crossAxis: (o = v.crossAxis) != null ? o : 0
      };
      if (f) {
        const j = b === "y" ? "height" : "width", S = a.reference[b] - a.floating[j] + w.mainAxis, D = a.reference[b] + a.reference[j] - w.mainAxis;
        g < S ? g = S : g > D && (g = D);
      }
      if (m) {
        var E, x;
        const j = b === "y" ? "width" : "height", S = bs.has(Ue(i)), D = a.reference[h] - a.floating[j] + (S && ((E = c.offset) == null ? void 0 : E[h]) || 0) + (S ? 0 : w.crossAxis), T = a.reference[h] + a.reference[j] + (S ? 0 : ((x = c.offset) == null ? void 0 : x[h]) || 0) - (S ? w.crossAxis : 0);
        y < D ? y = D : y > T && (y = T);
      }
      return {
        [b]: g,
        [h]: y
      };
    }
  };
}, hc = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(t) {
      const {
        placement: n,
        rects: o,
        platform: r,
        elements: s
      } = t, {
        apply: i = () => {
        },
        ...a
      } = Be(e, t), c = await r.detectOverflow(t, a), u = Ue(n), f = Dt(n), m = Me(n) === "y", {
        width: d,
        height: h
      } = o.floating;
      let b, g;
      u === "top" || u === "bottom" ? (b = u, g = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (g = u, b = f === "end" ? "top" : "bottom");
      const y = h - c.top - c.bottom, v = d - c.left - c.right, w = Te(h - c[b], y), E = Te(d - c[g], v), x = t.middlewareData.shift, j = !x;
      let S = w, D = E;
      x != null && x.enabled.x && (D = v), x != null && x.enabled.y && (S = y), j && !f && (m ? D = d - 2 * Ce(c.left, c.right) : S = h - 2 * Ce(c.top, c.bottom)), await i({
        ...t,
        availableWidth: D,
        availableHeight: S
      });
      const T = await r.getDimensions(s.floating);
      return d !== T.width || h !== T.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ys(e) {
  const t = ke(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = Ie(e), s = r ? e.offsetWidth : n, i = r ? e.offsetHeight : o, a = an(n) !== s || an(o) !== i;
  return a && (n = s, o = i), {
    width: n,
    height: o,
    $: a
  };
}
function No(e) {
  return te(e) ? e : e.contextElement;
}
function Ct(e) {
  const t = No(e);
  if (!Ie(t))
    return Ke(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = ys(t);
  let i = (s ? an(n.width) : n.width) / o, a = (s ? an(n.height) : n.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const gc = /* @__PURE__ */ Ke(0);
function vs(e) {
  const t = ge(e);
  return !wn() || !t.visualViewport ? gc : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function bc(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ge(e);
}
function ft(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = No(e);
  let i = Ke(1);
  t && (o ? te(o) && (i = Ct(o)) : i = Ct(e));
  const a = bc(s, n, o) ? vs(s) : Ke(0);
  let c = (r.left + a.x) / i.x, u = (r.top + a.y) / i.y, f = r.width / i.x, m = r.height / i.y;
  if (s && o) {
    const d = ge(s), h = te(o) ? ge(o) : o;
    let b = d, g = Jn(b);
    for (; g && h !== b; ) {
      const y = Ct(g), v = g.getBoundingClientRect(), w = ke(g), E = v.left + (g.clientLeft + parseFloat(w.paddingLeft)) * y.x, x = v.top + (g.clientTop + parseFloat(w.paddingTop)) * y.y;
      c *= y.x, u *= y.y, f *= y.x, m *= y.y, c += E, u += x, b = ge(g), g = Jn(b);
    }
  }
  return rt({
    width: f,
    height: m,
    x: c,
    y: u
  });
}
function En(e, t) {
  const n = xn(e).scrollLeft;
  return t ? t.left + n : ft(qe(e)).left + n;
}
function ws(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - En(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function yc(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", i = qe(o), a = t ? vn(t.floating) : !1;
  if (o === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Ke(1);
  const f = Ke(0), m = Ie(o);
  if ((m || !s) && ((Mt(o) !== "body" || yn(i)) && (c = xn(o)), m)) {
    const h = ft(o);
    u = Ct(o), f.x = h.x + o.clientLeft, f.y = h.y + o.clientTop;
  }
  const d = i && !m && !s ? ws(i, c) : Ke(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - c.scrollTop * u.y + f.y + d.y
  };
}
function vc(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function wc(e) {
  const t = xn(e), n = e.ownerDocument.body, o = Ce(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Ce(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + En(e);
  const i = -t.scrollTop;
  return ke(n).direction === "rtl" && (s += Ce(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: i
  };
}
const xc = 25;
function Ec(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ge(e), s = qe(e), i = r.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, u = 0, f = 0;
  if (i) {
    const d = !wn() || t === "fixed";
    o ? d || (u = -i.offsetLeft, f = -i.offsetTop) : (a = i.width, c = i.height, d && (u = i.offsetLeft, f = i.offsetTop));
  }
  if (En(s) <= 0) {
    const d = s.ownerDocument, h = d.body, b = getComputedStyle(h), g = d.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, y = Math.abs(s.clientWidth - h.clientWidth - g), v = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? y / 2 : y;
    v <= xc && (a -= v);
  }
  return {
    width: a,
    height: c,
    x: u,
    y: f
  };
}
function Rc(e, t) {
  const n = ft(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = Ct(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: u
  };
}
function wr(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Ec(e, n, t);
  else if (t === "document")
    o = wc(qe(e));
  else if (te(t))
    o = Rc(t, n);
  else {
    const r = vs(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return rt(o);
}
function Cc(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ot(e, [], !1).filter((a) => te(a) && Mt(a) !== "body"), r = null;
  const s = ke(e).position === "fixed";
  let i = s ? at(e) : e;
  for (; te(i) && !nt(i); ) {
    const a = ke(i), c = Do(i), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && a.position === "static") ? o = o.filter((m) => m !== i) : r = a, i = at(i);
  }
  return t.set(e, o), o;
}
function Sc(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const i = [...n === "clippingAncestors" ? vn(t) ? [] : Cc(t, this._c) : [].concat(n), o], a = wr(t, i[0], r);
  let c = a.top, u = a.right, f = a.bottom, m = a.left;
  for (let d = 1; d < i.length; d++) {
    const h = wr(t, i[d], r);
    c = Ce(h.top, c), u = Te(h.right, u), f = Te(h.bottom, f), m = Ce(h.left, m);
  }
  return {
    width: u - m,
    height: f - c,
    x: m,
    y: c
  };
}
function jc(e) {
  const {
    width: t,
    height: n
  } = ys(e);
  return {
    width: t,
    height: n
  };
}
function Pc(e, t, n) {
  const o = Ie(t), r = qe(t), s = n === "fixed", i = ft(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Ke(0);
  if ((o || !s) && ((Mt(t) !== "body" || yn(r)) && (a = xn(t)), o)) {
    const d = ft(t, !0, s, t);
    c.x = d.x + t.clientLeft, c.y = d.y + t.clientTop;
  }
  !o && r && (c.x = En(r));
  const u = r && !o && !s ? ws(r, a) : Ke(0), f = i.left + a.scrollLeft - c.x - u.x, m = i.top + a.scrollTop - c.y - u.y;
  return {
    x: f,
    y: m,
    width: i.width,
    height: i.height
  };
}
function Ln(e) {
  return ke(e).position === "static";
}
function xr(e, t) {
  if (!Ie(e) || ke(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return qe(e) === n && (n = n.ownerDocument.body), n;
}
function xs(e, t) {
  const n = ge(e);
  if (vn(e))
    return n;
  if (!Ie(e)) {
    let r = at(e);
    for (; r && !nt(r); ) {
      if (te(r) && !Ln(r))
        return r;
      r = at(r);
    }
    return n;
  }
  let o = xr(e, t);
  for (; o && Ma(o) && Ln(o); )
    o = xr(o, t);
  return o && nt(o) && Ln(o) && !Do(o) ? n : o || Ta(e) || n;
}
const Mc = async function(e) {
  const t = this.getOffsetParent || xs, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Pc(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Dc(e) {
  return ke(e).direction === "rtl";
}
const kc = {
  convertOffsetParentRelativeRectToViewportRelativeRect: yc,
  getDocumentElement: qe,
  getClippingRect: Sc,
  getOffsetParent: xs,
  getElementRects: Mc,
  getClientRects: vc,
  getDimensions: jc,
  getScale: Ct,
  isElement: te,
  isRTL: Dc
};
function Es(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Tc(e, t, n) {
  let o = null, r;
  const s = qe(e);
  function i() {
    var f;
    clearTimeout(r), (f = o) == null || f.disconnect(), o = null;
  }
  function a(f, m) {
    f === void 0 && (f = !1), m === void 0 && (m = 1), i();
    const d = e.getBoundingClientRect(), {
      left: h,
      top: b,
      width: g,
      height: y
    } = d;
    if (f || t(), !g || !y)
      return;
    const v = Yt(b), w = Yt(s.clientWidth - (h + g)), E = Yt(s.clientHeight - (b + y)), x = Yt(h), S = {
      rootMargin: -v + "px " + -w + "px " + -E + "px " + -x + "px",
      threshold: Ce(0, Te(1, m)) || 1
    };
    let D = !0;
    function T($) {
      const N = $[0].intersectionRatio;
      if (!Es(d, e.getBoundingClientRect()))
        return a();
      if (N !== m) {
        if (!D)
          return a();
        N ? a(!1, N) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      D = !1;
    }
    try {
      o = new IntersectionObserver(T, {
        ...S,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(T, S);
    }
    o.observe(e);
  }
  const c = ge(e), u = () => a(n);
  return c.addEventListener("resize", u), a(!0), () => {
    c.removeEventListener("resize", u), i();
  };
}
function Er(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = No(e), f = r || s ? [...u ? ot(u) : [], ...t ? ot(t) : []] : [];
  f.forEach((v) => {
    r && v.addEventListener("scroll", n), s && v.addEventListener("resize", n);
  });
  const m = u && a ? Tc(u, n, s) : null;
  let d = -1, h = null;
  i && (h = new ResizeObserver((v) => {
    let [w] = v;
    w && w.target === u && h && t && (h.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var E;
      (E = h) == null || E.observe(t);
    })), n();
  }), u && !c && h.observe(u), t && h.observe(t));
  let b, g = c ? ft(e) : null;
  c && y();
  function y() {
    const v = ft(e);
    g && !Es(g, v) && n(), g = v, b = requestAnimationFrame(y);
  }
  return n(), () => {
    var v;
    f.forEach((w) => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), m?.(), (v = h) == null || v.disconnect(), h = null, c && cancelAnimationFrame(b);
  };
}
const Ac = fc, Ic = pc, Nc = ac, Oc = hc, Lc = cc, Rr = ic, Fc = uc, $c = mc, _c = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...kc,
    ...r.platform,
    _c: o
  };
  return sc(e, t, {
    ...r,
    platform: s
  });
};
var zc = typeof document < "u", Bc = function() {
}, en = zc ? p.useLayoutEffect : Bc;
function ln(e, t) {
  if (e === t)
    return !0;
  if (typeof e != typeof t)
    return !1;
  if (typeof e == "function" && e.toString() === t.toString())
    return !0;
  let n, o, r;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (n = e.length, n !== t.length) return !1;
      for (o = n; o-- !== 0; )
        if (!ln(e[o], t[o]))
          return !1;
      return !0;
    }
    if (r = Object.keys(e), n = r.length, n !== Object.keys(t).length)
      return !1;
    for (o = n; o-- !== 0; )
      if (!{}.hasOwnProperty.call(t, r[o]))
        return !1;
    for (o = n; o-- !== 0; ) {
      const s = r[o];
      if (!(s === "_owner" && e.$$typeof) && !ln(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Rs(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Cr(e, t) {
  const n = Rs(e);
  return Math.round(t * n) / n;
}
function Fn(e) {
  const t = p.useRef(e);
  return en(() => {
    t.current = e;
  }), t;
}
function Uc(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: n = "absolute",
    middleware: o = [],
    platform: r,
    elements: {
      reference: s,
      floating: i
    } = {},
    transform: a = !0,
    whileElementsMounted: c,
    open: u
  } = e, [f, m] = p.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, h] = p.useState(o);
  ln(d, o) || h(o);
  const [b, g] = p.useState(null), [y, v] = p.useState(null), w = p.useCallback((C) => {
    C !== S.current && (S.current = C, g(C));
  }, []), E = p.useCallback((C) => {
    C !== D.current && (D.current = C, v(C));
  }, []), x = s || b, j = i || y, S = p.useRef(null), D = p.useRef(null), T = p.useRef(f), $ = c != null, N = Fn(c), O = Fn(r), z = Fn(u), L = p.useCallback(() => {
    if (!S.current || !D.current)
      return;
    const C = {
      placement: t,
      strategy: n,
      middleware: d
    };
    O.current && (C.platform = O.current), _c(S.current, D.current, C).then((A) => {
      const k = {
        ...A,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      R.current && !ln(T.current, k) && (T.current = k, is.flushSync(() => {
        m(k);
      }));
    });
  }, [d, t, n, O, z]);
  en(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, m((C) => ({
      ...C,
      isPositioned: !1
    })));
  }, [u]);
  const R = p.useRef(!1);
  en(() => (R.current = !0, () => {
    R.current = !1;
  }), []), en(() => {
    if (x && (S.current = x), j && (D.current = j), x && j) {
      if (N.current)
        return N.current(x, j, L);
      L();
    }
  }, [x, j, L, N, $]);
  const _ = p.useMemo(() => ({
    reference: S,
    floating: D,
    setReference: w,
    setFloating: E
  }), [w, E]), F = p.useMemo(() => ({
    reference: x,
    floating: j
  }), [x, j]), P = p.useMemo(() => {
    const C = {
      position: n,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return C;
    const A = Cr(F.floating, f.x), k = Cr(F.floating, f.y);
    return a ? {
      ...C,
      transform: "translate(" + A + "px, " + k + "px)",
      ...Rs(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: A,
      top: k
    };
  }, [n, a, F.floating, f.x, f.y]);
  return p.useMemo(() => ({
    ...f,
    update: L,
    refs: _,
    elements: F,
    floatingStyles: P
  }), [f, L, _, F, P]);
}
const Hc = (e) => {
  function t(n) {
    return {}.hasOwnProperty.call(n, "current");
  }
  return {
    name: "arrow",
    options: e,
    fn(n) {
      const {
        element: o,
        padding: r
      } = typeof e == "function" ? e(n) : e;
      return o && t(o) ? o.current != null ? Rr({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? Rr({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Vc = (e, t) => {
  const n = Ac(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Kc = (e, t) => {
  const n = Ic(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Wc = (e, t) => ({
  fn: $c(e).fn,
  options: [e, t]
}), Gc = (e, t) => {
  const n = Nc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, qc = (e, t) => {
  const n = Oc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Yc = (e, t) => {
  const n = Lc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Sr = (e, t) => {
  const n = Fc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Xc = (e, t) => {
  const n = Hc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function Yd(e) {
  const t = p.useRef(void 0), n = p.useCallback((o) => {
    const r = e.map((s) => {
      if (s != null) {
        if (typeof s == "function") {
          const i = s, a = i(o);
          return typeof a == "function" ? a : () => {
            i(null);
          };
        }
        return s.current = o, () => {
          s.current = null;
        };
      }
    });
    return () => {
      r.forEach((s) => s?.());
    };
  }, e);
  return p.useMemo(() => e.every((o) => o == null) ? null : (o) => {
    t.current && (t.current(), t.current = void 0), o != null && (t.current = n(o));
  }, e);
}
const Jc = "data-floating-ui-focusable", jr = "active", Pr = "selected", Zc = {
  ...ss
};
let Mr = !1, Qc = 0;
const Dr = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Qc++
);
function el() {
  const [e, t] = p.useState(() => Mr ? Dr() : void 0);
  return ze(() => {
    e == null && t(Dr());
  }, []), p.useEffect(() => {
    Mr = !0;
  }, []), e;
}
const tl = Zc.useId, Cs = tl || el;
function nl() {
  const e = /* @__PURE__ */ new Map();
  return {
    emit(t, n) {
      var o;
      (o = e.get(t)) == null || o.forEach((r) => r(n));
    },
    on(t, n) {
      e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
    },
    off(t, n) {
      var o;
      (o = e.get(t)) == null || o.delete(n);
    }
  };
}
const ol = /* @__PURE__ */ p.createContext(null), rl = /* @__PURE__ */ p.createContext(null), Oo = () => {
  var e;
  return ((e = p.useContext(ol)) == null ? void 0 : e.id) || null;
}, Lo = () => p.useContext(rl);
function Fo(e) {
  return "data-floating-ui-" + e;
}
function ye(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const kr = /* @__PURE__ */ Fo("safe-polygon");
function tn(e, t, n) {
  if (n && !Qn(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function $n(e) {
  return typeof e == "function" ? e() : e;
}
function sl(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    dataRef: r,
    events: s,
    elements: i
  } = e, {
    enabled: a = !0,
    delay: c = 0,
    handleClose: u = null,
    mouseOnly: f = !1,
    restMs: m = 0,
    move: d = !0
  } = t, h = Lo(), b = Oo(), g = Xt(u), y = Xt(c), v = Xt(n), w = Xt(m), E = p.useRef(), x = p.useRef(-1), j = p.useRef(), S = p.useRef(-1), D = p.useRef(!0), T = p.useRef(!1), $ = p.useRef(() => {
  }), N = p.useRef(!1), O = $e(() => {
    var P;
    const C = (P = r.current.openEvent) == null ? void 0 : P.type;
    return C?.includes("mouse") && C !== "mousedown";
  });
  p.useEffect(() => {
    if (!a) return;
    function P(C) {
      let {
        open: A
      } = C;
      A || (ye(x), ye(S), D.current = !0, N.current = !1);
    }
    return s.on("openchange", P), () => {
      s.off("openchange", P);
    };
  }, [a, s]), p.useEffect(() => {
    if (!a || !g.current || !n) return;
    function P(A) {
      O() && o(!1, A, "hover");
    }
    const C = dt(i.floating).documentElement;
    return C.addEventListener("mouseleave", P), () => {
      C.removeEventListener("mouseleave", P);
    };
  }, [i.floating, n, o, a, g, O]);
  const z = p.useCallback(function(P, C, A) {
    C === void 0 && (C = !0), A === void 0 && (A = "hover");
    const k = tn(y.current, "close", E.current);
    k && !j.current ? (ye(x), x.current = window.setTimeout(() => o(!1, P, A), k)) : C && (ye(x), o(!1, P, A));
  }, [y, o]), L = $e(() => {
    $.current(), j.current = void 0;
  }), R = $e(() => {
    if (T.current) {
      const P = dt(i.floating).body;
      P.style.pointerEvents = "", P.removeAttribute(kr), T.current = !1;
    }
  }), _ = $e(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!a) return;
    function P(B) {
      if (ye(x), D.current = !1, f && !Qn(E.current) || $n(w.current) > 0 && !tn(y.current, "open"))
        return;
      const W = tn(y.current, "open", E.current);
      W ? x.current = window.setTimeout(() => {
        v.current || o(!0, B, "hover");
      }, W) : n || o(!0, B, "hover");
    }
    function C(B) {
      if (_()) {
        R();
        return;
      }
      $.current();
      const W = dt(i.floating);
      if (ye(S), N.current = !1, g.current && r.current.floatingContext) {
        n || ye(x), j.current = g.current({
          ...r.current.floatingContext,
          tree: h,
          x: B.clientX,
          y: B.clientY,
          onClose() {
            R(), L(), _() || z(B, !0, "safe-polygon");
          }
        });
        const K = j.current;
        W.addEventListener("mousemove", K), $.current = () => {
          W.removeEventListener("mousemove", K);
        };
        return;
      }
      (E.current !== "touch" || !Ot(i.floating, B.relatedTarget)) && z(B);
    }
    function A(B) {
      _() || r.current.floatingContext && (g.current == null || g.current({
        ...r.current.floatingContext,
        tree: h,
        x: B.clientX,
        y: B.clientY,
        onClose() {
          R(), L(), _() || z(B);
        }
      })(B));
    }
    function k() {
      ye(x);
    }
    function X(B) {
      _() || z(B, !1);
    }
    if (te(i.domReference)) {
      const B = i.domReference, W = i.floating;
      return n && B.addEventListener("mouseleave", A), d && B.addEventListener("mousemove", P, {
        once: !0
      }), B.addEventListener("mouseenter", P), B.addEventListener("mouseleave", C), W && (W.addEventListener("mouseleave", A), W.addEventListener("mouseenter", k), W.addEventListener("mouseleave", X)), () => {
        n && B.removeEventListener("mouseleave", A), d && B.removeEventListener("mousemove", P), B.removeEventListener("mouseenter", P), B.removeEventListener("mouseleave", C), W && (W.removeEventListener("mouseleave", A), W.removeEventListener("mouseenter", k), W.removeEventListener("mouseleave", X));
      };
    }
  }, [i, a, e, f, d, z, L, R, o, n, v, h, y, g, r, _, w]), ze(() => {
    var P;
    if (a && n && (P = g.current) != null && (P = P.__options) != null && P.blockPointerEvents && O()) {
      T.current = !0;
      const A = i.floating;
      if (te(i.domReference) && A) {
        var C;
        const k = dt(i.floating).body;
        k.setAttribute(kr, "");
        const X = i.domReference, B = h == null || (C = h.nodesRef.current.find((W) => W.id === b)) == null || (C = C.context) == null ? void 0 : C.elements.floating;
        return B && (B.style.pointerEvents = ""), k.style.pointerEvents = "none", X.style.pointerEvents = "auto", A.style.pointerEvents = "auto", () => {
          k.style.pointerEvents = "", X.style.pointerEvents = "", A.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, b, i, h, g, O]), ze(() => {
    n || (E.current = void 0, N.current = !1, L(), R());
  }, [n, L, R]), p.useEffect(() => () => {
    L(), ye(x), ye(S), R();
  }, [a, i.domReference, L, R]);
  const F = p.useMemo(() => {
    function P(C) {
      E.current = C.pointerType;
    }
    return {
      onPointerDown: P,
      onPointerEnter: P,
      onMouseMove(C) {
        const {
          nativeEvent: A
        } = C;
        function k() {
          !D.current && !v.current && o(!0, A, "hover");
        }
        f && !Qn(E.current) || n || $n(w.current) === 0 || N.current && C.movementX ** 2 + C.movementY ** 2 < 2 || (ye(S), E.current === "touch" ? k() : (N.current = !0, S.current = window.setTimeout(k, $n(w.current))));
      }
    };
  }, [f, o, n, v, w]);
  return p.useMemo(() => a ? {
    reference: F
  } : {}, [a, F]);
}
const eo = () => {
}, Ss = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: eo,
  setState: eo,
  isInstantPhase: !1
}), il = () => p.useContext(Ss);
function Xd(e) {
  const {
    children: t,
    delay: n,
    timeoutMs: o = 0
  } = e, [r, s] = p.useReducer((c, u) => ({
    ...c,
    ...u
  }), {
    delay: n,
    timeoutMs: o,
    initialDelay: n,
    currentId: null,
    isInstantPhase: !1
  }), i = p.useRef(null), a = p.useCallback((c) => {
    s({
      currentId: c
    });
  }, []);
  return ze(() => {
    r.currentId ? i.current === null ? i.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), i.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(Ss.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: a
    }), [r, a]),
    children: t
  });
}
function Jd(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: i = !0
  } = t, a = s ?? r, c = il(), {
    currentId: u,
    setCurrentId: f,
    initialDelay: m,
    setState: d,
    timeoutMs: h
  } = c;
  return ze(() => {
    i && u && (d({
      delay: {
        open: 1,
        close: tn(m, "close")
      }
    }), u !== a && o(!1));
  }, [i, a, o, d, u, m]), ze(() => {
    function b() {
      o(!1), d({
        delay: m,
        currentId: null
      });
    }
    if (i && u && !n && u === a) {
      if (h) {
        const g = window.setTimeout(b, h);
        return () => {
          clearTimeout(g);
        };
      }
      b();
    }
  }, [i, n, d, u, a, o, m, h]), ze(() => {
    i && (f === eo || !n || f(a));
  }, [i, n, f, a]), c;
}
function _n(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && sn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function al(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const cl = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, ll = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, Tr = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Zd(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    elements: r,
    dataRef: s
  } = e, {
    enabled: i = !0,
    escapeKey: a = !0,
    outsidePress: c = !0,
    outsidePressEvent: u = "pointerdown",
    referencePress: f = !1,
    referencePressEvent: m = "pointerdown",
    ancestorScroll: d = !1,
    bubbles: h,
    capture: b
  } = t, g = Lo(), y = $e(typeof c == "function" ? c : () => !1), v = typeof c == "function" ? y : c, w = p.useRef(!1), {
    escapeKey: E,
    outsidePress: x
  } = Tr(h), {
    escapeKey: j,
    outsidePress: S
  } = Tr(b), D = p.useRef(!1), T = $e((R) => {
    var _;
    if (!n || !i || !a || R.key !== "Escape" || D.current)
      return;
    const F = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, P = g ? Qt(g.nodesRef.current, F) : [];
    if (!E && (R.stopPropagation(), P.length > 0)) {
      let C = !0;
      if (P.forEach((A) => {
        var k;
        if ((k = A.context) != null && k.open && !A.context.dataRef.current.__escapeKeyBubbles) {
          C = !1;
          return;
        }
      }), !C)
        return;
    }
    o(!1, Ja(R) ? R.nativeEvent : R, "escape-key");
  }), $ = $e((R) => {
    var _;
    const F = () => {
      var P;
      T(R), (P = xt(R)) == null || P.removeEventListener("keydown", F);
    };
    (_ = xt(R)) == null || _.addEventListener("keydown", F);
  }), N = $e((R) => {
    var _;
    const F = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const P = w.current;
    if (w.current = !1, u === "click" && P || F || typeof v == "function" && !v(R))
      return;
    const C = xt(R), A = "[" + Fo("inert") + "]", k = dt(r.floating).querySelectorAll(A);
    let X = te(C) ? C : null;
    for (; X && !nt(X); ) {
      const K = at(X);
      if (nt(K) || !te(K))
        break;
      X = K;
    }
    if (k.length && te(C) && !Ga(C) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !Ot(C, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(k).every((K) => !Ot(X, K)))
      return;
    if (Ie(C) && L) {
      const K = nt(C), q = ke(C), oe = /auto|scroll/, Y = K || oe.test(q.overflowX), G = K || oe.test(q.overflowY), re = Y && C.clientWidth > 0 && C.scrollWidth > C.clientWidth, ae = G && C.clientHeight > 0 && C.scrollHeight > C.clientHeight, Q = q.direction === "rtl", be = ae && (Q ? R.offsetX <= C.offsetWidth - C.clientWidth : R.offsetX > C.clientWidth), me = re && R.offsetY > C.clientHeight;
      if (be || me)
        return;
    }
    const B = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, W = g && Qt(g.nodesRef.current, B).some((K) => {
      var q;
      return On(R, (q = K.context) == null ? void 0 : q.elements.floating);
    });
    if (On(R, r.floating) || On(R, r.domReference) || W)
      return;
    const se = g ? Qt(g.nodesRef.current, B) : [];
    if (se.length > 0) {
      let K = !0;
      if (se.forEach((q) => {
        var oe;
        if ((oe = q.context) != null && oe.open && !q.context.dataRef.current.__outsidePressBubbles) {
          K = !1;
          return;
        }
      }), !K)
        return;
    }
    o(!1, R, "outside-press");
  }), O = $e((R) => {
    var _;
    const F = () => {
      var P;
      N(R), (P = xt(R)) == null || P.removeEventListener(u, F);
    };
    (_ = xt(R)) == null || _.addEventListener(u, F);
  });
  p.useEffect(() => {
    if (!n || !i)
      return;
    s.current.__escapeKeyBubbles = E, s.current.__outsidePressBubbles = x;
    let R = -1;
    function _(k) {
      o(!1, k, "ancestor-scroll");
    }
    function F() {
      window.clearTimeout(R), D.current = !0;
    }
    function P() {
      R = window.setTimeout(
        () => {
          D.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        wn() ? 5 : 0
      );
    }
    const C = dt(r.floating);
    a && (C.addEventListener("keydown", j ? $ : T, j), C.addEventListener("compositionstart", F), C.addEventListener("compositionend", P)), v && C.addEventListener(u, S ? O : N, S);
    let A = [];
    return d && (te(r.domReference) && (A = ot(r.domReference)), te(r.floating) && (A = A.concat(ot(r.floating))), !te(r.reference) && r.reference && r.reference.contextElement && (A = A.concat(ot(r.reference.contextElement)))), A = A.filter((k) => {
      var X;
      return k !== ((X = C.defaultView) == null ? void 0 : X.visualViewport);
    }), A.forEach((k) => {
      k.addEventListener("scroll", _);
    }), () => {
      a && (C.removeEventListener("keydown", j ? $ : T, j), C.removeEventListener("compositionstart", F), C.removeEventListener("compositionend", P)), v && C.removeEventListener(u, S ? O : N, S), A.forEach((k) => {
        k.removeEventListener("scroll", _);
      }), window.clearTimeout(R);
    };
  }, [s, r, a, v, u, n, o, d, i, E, x, T, j, $, N, S, O]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, v, u]);
  const z = p.useMemo(() => ({
    onKeyDown: T,
    ...f && {
      [cl[m]]: (R) => {
        o(!1, R.nativeEvent, "reference-press");
      },
      ...m !== "click" && {
        onClick(R) {
          o(!1, R.nativeEvent, "reference-press");
        }
      }
    }
  }), [T, o, f, m]), L = p.useMemo(() => {
    function R(_) {
      _.button === 0 && (w.current = !0);
    }
    return {
      onKeyDown: T,
      onMouseDown: R,
      onMouseUp: R,
      [ll[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [T, u, s]);
  return p.useMemo(() => i ? {
    reference: z,
    floating: L
  } : {}, [i, z, L]);
}
function ul(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = Cs(), s = p.useRef({}), [i] = p.useState(() => nl()), a = Oo() != null, [c, u] = p.useState(o.reference), f = $e((h, b, g) => {
    s.current.openEvent = h ? b : void 0, i.emit("openchange", {
      open: h,
      event: b,
      reason: g,
      nested: a
    }), n?.(h, b, g);
  }), m = p.useMemo(() => ({
    setPositionReference: u
  }), []), d = p.useMemo(() => ({
    reference: c || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [c, o.reference, o.floating]);
  return p.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: f,
    elements: d,
    events: i,
    floatingId: r,
    refs: m
  }), [t, f, d, i, r, m]);
}
function js(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, i = ul({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), a = r.rootContext || i, c = a.elements, [u, f] = p.useState(null), [m, d] = p.useState(null), b = c?.domReference || u, g = p.useRef(null), y = Lo();
  ze(() => {
    b && (g.current = b);
  }, [b]);
  const v = Uc({
    ...r,
    elements: {
      ...c,
      ...m && {
        reference: m
      }
    }
  }), w = p.useCallback((D) => {
    const T = te(D) ? {
      getBoundingClientRect: () => D.getBoundingClientRect(),
      getClientRects: () => D.getClientRects(),
      contextElement: D
    } : D;
    d(T), v.refs.setReference(T);
  }, [v.refs]), E = p.useCallback((D) => {
    (te(D) || D === null) && (g.current = D, f(D)), (te(v.refs.reference.current) || v.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    D !== null && !te(D)) && v.refs.setReference(D);
  }, [v.refs]), x = p.useMemo(() => ({
    ...v.refs,
    setReference: E,
    setPositionReference: w,
    domReference: g
  }), [v.refs, E, w]), j = p.useMemo(() => ({
    ...v.elements,
    domReference: b
  }), [v.elements, b]), S = p.useMemo(() => ({
    ...v,
    ...a,
    refs: x,
    elements: j,
    nodeId: s
  }), [v, x, j, s, a]);
  return ze(() => {
    a.dataRef.current.floatingContext = S;
    const D = y?.nodesRef.current.find((T) => T.id === s);
    D && (D.context = S);
  }), p.useMemo(() => ({
    ...v,
    context: S,
    refs: x,
    elements: j
  }), [v, x, j, S]);
}
function zn() {
  return Va() && Ha();
}
function Qd(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    events: r,
    dataRef: s,
    elements: i
  } = e, {
    enabled: a = !0,
    visibleOnly: c = !0
  } = t, u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(!0);
  p.useEffect(() => {
    if (!a) return;
    const h = ge(i.domReference);
    function b() {
      !n && Ie(i.domReference) && i.domReference === gr(dt(i.domReference)) && (u.current = !0);
    }
    function g() {
      m.current = !0;
    }
    function y() {
      m.current = !1;
    }
    return h.addEventListener("blur", b), zn() && (h.addEventListener("keydown", g, !0), h.addEventListener("pointerdown", y, !0)), () => {
      h.removeEventListener("blur", b), zn() && (h.removeEventListener("keydown", g, !0), h.removeEventListener("pointerdown", y, !0));
    };
  }, [i.domReference, n, a]), p.useEffect(() => {
    if (!a) return;
    function h(b) {
      let {
        reason: g
      } = b;
      (g === "reference-press" || g === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", h), () => {
      r.off("openchange", h);
    };
  }, [r, a]), p.useEffect(() => () => {
    ye(f);
  }, []);
  const d = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(h) {
      if (u.current) return;
      const b = xt(h.nativeEvent);
      if (c && te(b)) {
        if (zn() && !h.relatedTarget) {
          if (!m.current && !qa(b))
            return;
        } else if (!Ya(b))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const b = h.relatedTarget, g = h.nativeEvent, y = te(b) && b.hasAttribute(Fo("focus-guard")) && b.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var v;
        const w = gr(i.domReference ? i.domReference.ownerDocument : document);
        !b && w === i.domReference || Ot((v = s.current.floatingContext) == null ? void 0 : v.refs.floating.current, w) || Ot(i.domReference, w) || y || o(!1, g, "focus");
      });
    }
  }), [s, i.domReference, o, c]);
  return p.useMemo(() => a ? {
    reference: d
  } : {}, [a, d]);
}
function Bn(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [jr]: i,
      [Pr]: a,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [Jc]: ""
    },
    ...s,
    ...t.map((i) => {
      const a = i ? i[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((i, a) => (a && Object.entries(a).forEach((c) => {
      let [u, f] = c;
      if (!(r && [jr, Pr].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof f == "function") {
            var m;
            (m = o.get(u)) == null || m.push(f), i[u] = function() {
              for (var d, h = arguments.length, b = new Array(h), g = 0; g < h; g++)
                b[g] = arguments[g];
              return (d = o.get(u)) == null ? void 0 : d.map((y) => y(...b)).find((y) => y !== void 0);
            };
          }
        } else
          i[u] = f;
    }), i), {})
  };
}
function dl(e) {
  e === void 0 && (e = []);
  const t = e.map((a) => a?.reference), n = e.map((a) => a?.floating), o = e.map((a) => a?.item), r = p.useCallback(
    (a) => Bn(a, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (a) => Bn(a, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), i = p.useCallback(
    (a) => Bn(a, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: i
  }), [r, s, i]);
}
const fl = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function ef(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: i
  } = e, {
    enabled: a = !0,
    role: c = "dialog"
  } = t, u = Cs(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, m = p.useMemo(() => {
    var w;
    return ((w = Xa(s.floating)) == null ? void 0 : w.id) || i;
  }, [s.floating, i]), d = (o = fl.get(c)) != null ? o : c, b = Oo() != null, g = p.useMemo(() => d === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? m : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": d === "alertdialog" ? "dialog" : d,
    "aria-controls": r ? m : void 0,
    ...d === "listbox" && {
      role: "combobox"
    },
    ...d === "menu" && {
      id: f
    },
    ...d === "menu" && b && {
      role: "menuitem"
    },
    ...c === "select" && {
      "aria-autocomplete": "none"
    },
    ...c === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [d, m, b, r, f, c]), y = p.useMemo(() => {
    const w = {
      id: m,
      ...d && {
        role: d
      }
    };
    return d === "tooltip" || c === "label" ? w : {
      ...w,
      ...d === "menu" && {
        "aria-labelledby": f
      }
    };
  }, [d, m, f, c]), v = p.useCallback((w) => {
    let {
      active: E,
      selected: x
    } = w;
    const j = {
      role: "option",
      ...E && {
        id: m + "-fui-option"
      }
    };
    switch (c) {
      case "select":
      case "combobox":
        return {
          ...j,
          "aria-selected": x
        };
    }
    return {};
  }, [m, c]);
  return p.useMemo(() => a ? {
    reference: g,
    floating: y,
    item: v
  } : {}, [a, g, y, v]);
}
function Ps(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Ps(e, r.id, n)]);
}
function Ar(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let i = 0, a = s - 1; i < s; a = i++) {
    const [c, u] = t[i] || [0, 0], [f, m] = t[a] || [0, 0];
    u >= o != m >= o && n <= (f - c) * (o - u) / (m - u) + c && (r = !r);
  }
  return r;
}
function pl(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function ml(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, i = null, a = null, c = typeof performance < "u" ? performance.now() : 0;
  function u(m, d) {
    const h = performance.now(), b = h - c;
    if (i === null || a === null || b === 0)
      return i = m, a = d, c = h, null;
    const g = m - i, y = d - a, w = Math.sqrt(g * g + y * y) / b;
    return i = m, a = d, c = h, w;
  }
  const f = (m) => {
    let {
      x: d,
      y: h,
      placement: b,
      elements: g,
      onClose: y,
      nodeId: v,
      tree: w
    } = m;
    return function(x) {
      function j() {
        ye(r), y();
      }
      if (ye(r), !g.domReference || !g.floating || b == null || d == null || h == null)
        return;
      const {
        clientX: S,
        clientY: D
      } = x, T = [S, D], $ = al(x), N = x.type === "mouseleave", O = _n(g.floating, $), z = _n(g.domReference, $), L = g.domReference.getBoundingClientRect(), R = g.floating.getBoundingClientRect(), _ = b.split("-")[0], F = d > R.right - R.width / 2, P = h > R.bottom - R.height / 2, C = pl(T, L), A = R.width > L.width, k = R.height > L.height, X = (A ? L : R).left, B = (A ? L : R).right, W = (k ? L : R).top, se = (k ? L : R).bottom;
      if (O && (s = !0, !N))
        return;
      if (z && (s = !1), z && !N) {
        s = !0;
        return;
      }
      if (N && te(x.relatedTarget) && _n(g.floating, x.relatedTarget) || w && Ps(w.nodesRef.current, v).length)
        return;
      if (_ === "top" && h >= L.bottom - 1 || _ === "bottom" && h <= L.top + 1 || _ === "left" && d >= L.right - 1 || _ === "right" && d <= L.left + 1)
        return j();
      let K = [];
      switch (_) {
        case "top":
          K = [[X, L.top + 1], [X, R.bottom - 1], [B, R.bottom - 1], [B, L.top + 1]];
          break;
        case "bottom":
          K = [[X, R.top + 1], [X, L.bottom - 1], [B, L.bottom - 1], [B, R.top + 1]];
          break;
        case "left":
          K = [[R.right - 1, se], [R.right - 1, W], [L.left + 1, W], [L.left + 1, se]];
          break;
        case "right":
          K = [[L.right - 1, se], [L.right - 1, W], [R.left + 1, W], [R.left + 1, se]];
          break;
      }
      function q(oe) {
        let [Y, G] = oe;
        switch (_) {
          case "top": {
            const re = [A ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], ae = [A ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], Q = [[R.left, F || A ? R.bottom - t : R.top], [R.right, F ? A ? R.bottom - t : R.top : R.bottom - t]];
            return [re, ae, ...Q];
          }
          case "bottom": {
            const re = [A ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], ae = [A ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], Q = [[R.left, F || A ? R.top + t : R.bottom], [R.right, F ? A ? R.top + t : R.bottom : R.top + t]];
            return [re, ae, ...Q];
          }
          case "left": {
            const re = [Y + t + 1, k ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y + t + 1, k ? G - t / 2 : P ? G + t * 4 : G - t * 4];
            return [...[[P || k ? R.right - t : R.left, R.top], [P ? k ? R.right - t : R.left : R.right - t, R.bottom]], re, ae];
          }
          case "right": {
            const re = [Y - t, k ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y - t, k ? G - t / 2 : P ? G + t * 4 : G - t * 4], Q = [[P || k ? R.left + t : R.right, R.top], [P ? k ? R.left + t : R.right : R.left + t, R.bottom]];
            return [re, ae, ...Q];
          }
        }
      }
      if (!Ar([S, D], K)) {
        if (s && !C)
          return j();
        if (!N && o) {
          const oe = u(x.clientX, x.clientY);
          if (oe !== null && oe < 0.1)
            return j();
        }
        Ar([S, D], q([d, h])) ? !s && o && (r.current = window.setTimeout(j, 40)) : j();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
var Ms = { root: "m_515a97f8" };
const $o = de((e) => {
  const t = Z("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = ct({
    name: "VisuallyHidden",
    classes: Ms,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c
  });
  return /* @__PURE__ */ l.jsx(We, {
    component: "span",
    ...f("root"),
    ...u
  });
});
$o.classes = Ms;
$o.displayName = "@mantine/core/VisuallyHidden";
function Ir(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Nr(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const hl = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function gl({ position: e, arrowSize: t, dir: n }) {
  const [o, r] = e.split("-");
  if (!r) return;
  const s = {
    width: t,
    height: t,
    position: "absolute"
  };
  if (o === "bottom") {
    const i = r === "start", a = i ? n === "ltr" ? "left" : "right" : n === "ltr" ? "right" : "left";
    return {
      ...s,
      top: -t,
      [a]: 0,
      clipPath: i !== (n === "rtl") ? "polygon(0% 0%, 0% 100%, 100% 100%)" : "polygon(100% 0%, 0% 100%, 100% 100%)"
    };
  }
  if (o === "top") {
    const i = r === "start", a = i ? n === "ltr" ? "left" : "right" : n === "ltr" ? "right" : "left";
    return {
      ...s,
      bottom: -t,
      [a]: 0,
      clipPath: i !== (n === "rtl") ? "polygon(0% 0%, 100% 0%, 0% 100%)" : "polygon(0% 0%, 100% 0%, 100% 100%)"
    };
  }
  if (o === "left") return {
    ...s,
    right: -t,
    [r === "start" ? "top" : "bottom"]: 0,
    clipPath: r === "start" ? "polygon(0% 0%, 100% 0%, 0% 100%)" : "polygon(0% 0%, 0% 100%, 100% 100%)"
  };
  if (o === "right") return {
    ...s,
    left: -t,
    [r === "start" ? "top" : "bottom"]: 0,
    clipPath: r === "start" ? "polygon(0% 0%, 100% 0%, 100% 100%)" : "polygon(100% 0%, 0% 100%, 100% 100%)"
  };
}
function bl({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: i, dir: a }) {
  if (r === "merge") {
    const d = gl({
      position: e,
      arrowSize: t,
      dir: a
    });
    if (d) return d;
  }
  const [c, u = "center"] = e.split("-"), f = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [hl[c]]: o
  }, m = -t / 2;
  return c === "left" ? {
    ...f,
    ...Ir(u, i, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...f,
    ...Ir(u, i, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...f,
    ...Nr(u, s, n, r, a),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...f,
    ...Nr(u, s, n, r, a),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function yl({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Ds({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: i, arrowY: a, style: c, ...u }) {
  const { dir: f } = ht();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...bl({
        position: e,
        arrowSize: t,
        arrowOffset: n,
        arrowRadius: o,
        arrowPosition: r,
        dir: f,
        arrowX: i,
        arrowY: a
      })
    }
  }) : null;
}
Ds.displayName = "@mantine/core/FloatingArrow";
function ks(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function vl({ open: e, close: t, openDelay: n, closeDelay: o }) {
  const r = p.useRef(-1), s = p.useRef(-1), i = () => {
    window.clearTimeout(r.current), window.clearTimeout(s.current);
  }, a = () => {
    i(), n === 0 || n === void 0 ? e() : r.current = window.setTimeout(e, n);
  }, c = () => {
    i(), o === 0 || o === void 0 ? t() : s.current = window.setTimeout(t, o);
  };
  return p.useEffect(() => i, []), {
    openDropdown: a,
    closeDropdown: c
  };
}
var Ts = { root: "m_9814e45f" };
const wl = { zIndex: gn("modal") }, As = Bt((e, { gradient: t, color: n, backgroundOpacity: o, blur: r, radius: s, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || o !== void 0) && Ji(n || "#000", o ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${it(r)})` : void 0,
  "--overlay-radius": s === void 0 ? void 0 : Eo(s),
  "--overlay-z-index": i?.toString()
} })), St = mn((e) => {
  const t = Z("Overlay", wl, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, fixed: c, center: u, children: f, radius: m, zIndex: d, gradient: h, blur: b, color: g, backgroundOpacity: y, mod: v, attributes: w, ...E } = t, x = ct({
    name: "Overlay",
    props: t,
    classes: Ts,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: a,
    varsResolver: As
  });
  return /* @__PURE__ */ l.jsx(We, {
    ...x("root"),
    mod: [{
      center: u,
      fixed: c
    }, v],
    ...E,
    children: f
  });
});
St.classes = Ts;
St.varsResolver = As;
St.displayName = "@mantine/core/Overlay";
function Un(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let vt = null;
function xl({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || Un(n) : e;
  if (t) {
    if (vt) {
      if (document.body.contains(vt)) return vt;
      vt = null;
    }
    const o = document.querySelector("[data-mantine-shared-portal-node]");
    if (o)
      return vt = o, o;
    const r = Un(n);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), vt = r, r;
  }
  return Un(n);
}
const El = { reuseTargetNode: !0 }, Is = de((e) => {
  const { children: t, target: n, reuseTargetNode: o, ref: r, ...s } = Z("Portal", El, e), [i, a] = p.useState(!1), c = p.useRef(null);
  return Gn(() => (a(!0), c.current = xl({
    target: n,
    reuseTargetNode: o,
    ...s
  }), rn(r, c.current), !n && !o && c.current && document.body.appendChild(c.current), () => {
    !n && !o && c.current && document.body.removeChild(c.current);
  }), [n]), !i || !c.current ? null : is.createPortal(/* @__PURE__ */ l.jsx(l.Fragment, { children: t }), c.current);
});
Is.displayName = "@mantine/core/Portal";
const Rn = de(({ withinPortal: e = !0, children: t, ...n }) => as() === "test" || !e ? /* @__PURE__ */ l.jsx(l.Fragment, { children: t }) : /* @__PURE__ */ l.jsx(Is, {
  ...n,
  children: t
}));
Rn.displayName = "@mantine/core/OptionalPortal";
const [Rl, Cn] = Po("Popover component was not found in the tree");
function Ns({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const i = p.useRef(!1), a = p.useRef(!1), c = p.useRef(null), u = p.useRef(t);
  u.current = t;
  const f = (b, g, y) => {
    r({
      getBoundingClientRect: () => ({
        x: b,
        y: g,
        width: 0,
        height: 0,
        top: g,
        left: b,
        right: b,
        bottom: g,
        toJSON: () => {
        }
      }),
      contextElement: y
    }), s();
  }, m = ne(e.onMouseDown, (b) => {
    t || b.button === 2 && b.stopPropagation();
  }), d = ne(e.onContextMenu, (b) => {
    t || b.defaultPrevented || (b.preventDefault(), !a.current && (f(b.clientX, b.clientY, b.currentTarget), i.current && (a.current = !0)));
  }), h = Sa((b) => {
    if (u.current || a.current) return;
    const g = b, y = g.touches[0] ?? g.changedTouches[0];
    y && (f(y.clientX, y.clientY, c.current), a.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (b) => {
      i.current = !0, a.current = !1, c.current = b.currentTarget;
    },
    onFinish: (b) => {
      i.current = !1, a.current = !1, u.current || b.preventDefault();
    },
    onCancel: () => {
      i.current = !1, a.current = !1;
    }
  });
  return {
    onContextMenu: d,
    onMouseDown: m,
    onTouchStart: ne(e.onTouchStart, h.onTouchStart),
    onTouchEnd: ne(e.onTouchEnd, h.onTouchEnd),
    onTouchCancel: ne(e.onTouchCancel, h.onTouchCancel),
    onTouchMove: ne(e.onTouchMove, h.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function Os(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("PopoverContextMenu", null, e), r = Ht(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Cn(), i = Ns({
    childProps: r.props,
    disabled: n || s.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: s.reference,
    open: () => {
      s.opened || s.onToggle();
    }
  });
  return p.cloneElement(r, i);
}
Os.displayName = "@mantine/core/PopoverContextMenu";
function _o({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = wa(t), s = Ge(r, o), i = Ht(e);
  return i ? p.cloneElement(i, { [n]: s }) : e;
}
function Ls(e) {
  return /* @__PURE__ */ l.jsx($o, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
_o.displayName = "@mantine/core/FocusTrap";
Ls.displayName = "@mantine/core/FocusTrapInitialFocus";
_o.InitialFocus = Ls;
var Fs = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const zo = de((e) => {
  const t = Z("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: i, variant: a, classNames: c, styles: u, ref: f, ...m } = t, d = Cn(), { dir: h } = ht(), b = d.arrowPosition === "merge" && d.withArrow ? yl({
    position: d.placement,
    dir: h
  }) : void 0, g = ma({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), y = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, v = Ge(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ l.jsx(Rn, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ l.jsx(Ro, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (w) => /* @__PURE__ */ l.jsx(_o, {
        active: d.trapFocus && d.opened,
        innerRef: v,
        children: /* @__PURE__ */ l.jsxs(We, {
          ...y,
          ...m,
          variant: a,
          onKeyDownCapture: ua(() => {
            d.onClose?.(), d.onDismiss?.();
          }, {
            active: d.closeOnEscape,
            onTrigger: g,
            onKeyDown: i
          }),
          "data-position": d.placement,
          "data-fixed": d.floatingStrategy === "fixed" || void 0,
          ...d.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: c,
            styles: u,
            style: [
              {
                ...w,
                ...b,
                zIndex: d.zIndex,
                top: d.y ?? 0,
                left: d.x ?? 0,
                width: d.width === "target" ? void 0 : it(d.width),
                ...d.referenceHidden ? { display: "none" } : null
              },
              d.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(Ds, {
            ref: d.arrowRef,
            arrowX: d.arrowX,
            arrowY: d.arrowY,
            visible: d.withArrow,
            position: d.placement,
            arrowSize: d.arrowSize,
            arrowRadius: d.arrowRadius,
            arrowOffset: d.arrowOffset,
            arrowPosition: d.arrowPosition,
            ...d.getStyles("arrow", {
              props: t,
              classNames: c,
              styles: u
            })
          })]
        })
      })
    })
  });
});
zo.classes = Fs;
zo.displayName = "@mantine/core/PopoverDropdown";
const Cl = {
  refProp: "ref",
  popupType: "dialog"
}, $s = de((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Z("PopoverTarget", Cl, e), i = Ht(t);
  if (!i) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const a = s, c = Cn(), u = Ge(c.reference, ja(i), r), f = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, m = i.props;
  return p.cloneElement(i, {
    ...a,
    ...f,
    ...c.targetProps,
    className: cs(c.targetProps.className, a.className, m.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (d) => {
      c.onToggle(), m.onClick?.(d);
    } }
  });
});
$s.displayName = "@mantine/core/PopoverTarget";
function Sl(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function jl(e, t, n, o) {
  const r = Sl(e.middlewares), s = [Vc(e.offset), Yc()];
  if (r.flip && !n) {
    const i = typeof r.flip == "boolean" ? {} : r.flip, a = o ? {
      fallbackStrategy: "initialPlacement",
      ...i
    } : i;
    s.push(Gc(a));
  }
  if (r.shift) {
    const i = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(Kc((a) => {
      const c = a.placement.startsWith("top") || a.placement.startsWith("bottom");
      return {
        limiter: Wc(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...i
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Sr() : Sr(r.inline)), s.push(Xc({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(qc({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: i, availableWidth: a, availableHeight: c, ...u }) {
      const f = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: i,
        availableWidth: a,
        availableHeight: c,
        ...u
      }) : Object.assign(f, {
        maxWidth: `${a}px`,
        maxHeight: `${c}px`
      })), e.width === "target" && Object.assign(f, { width: `${i.reference.width}px` });
    }
  })), s;
}
function Pl(e) {
  const [t, n] = Pt({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = p.useRef(t), r = p.useRef(!1), [s, i] = p.useState(null), a = e.preventPositionChangeWhenVisible !== !1, c = p.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && i(null));
  const u = p.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && i(null));
  const f = p.useCallback(() => i(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, h = js({
    open: t,
    strategy: e.strategy,
    placement: a ? s ?? e.position : e.position,
    middleware: jl(e, () => h, a && s !== null, a),
    whileElementsMounted: e.keepMounted ? void 0 : Er
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const g = h.refs.reference.current, y = h.refs.floating.current;
    if (t && g && y) return Er(g, y, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), Gn(() => {
    if (!t) {
      r.current = !1;
      return;
    }
    if (!a || s !== null) return;
    const g = h.refs.floating.current;
    if (!(!g || g.offsetHeight === 0 || g.offsetWidth === 0)) {
      if (!r.current) {
        r.current = !0, h.update();
        return;
      }
      h.isPositioned && i(h.placement);
    }
  }, [
    a,
    t,
    h.isPositioned,
    h.placement,
    s,
    h.update
  ]);
  const b = p.useRef(h.placement);
  return Gn(() => {
    b.current !== h.placement && (b.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), rs(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: h,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: m,
    onToggle: d,
    resetLockedPlacement: f
  };
}
const Ml = {
  position: "bottom",
  offset: 8,
  transitionProps: {
    transition: "fade",
    duration: 150
  },
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  },
  arrowSize: 7,
  arrowOffset: 5,
  arrowRadius: 0,
  arrowPosition: "side",
  closeOnClickOutside: !0,
  withinPortal: !0,
  closeOnEscape: !0,
  trapFocus: !1,
  withRoles: !0,
  returnFocus: !1,
  withOverlay: !1,
  hideDetached: !0,
  preventPositionChangeWhenVisible: !0,
  clickOutsideEvents: ["mousedown", "touchstart"],
  zIndex: gn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, _s = Bt((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Eo(t),
  "--popover-shadow": Zi(n)
} }));
function pe(e) {
  const t = Z("Popover", Ml, e), { children: n, position: o, offset: r, onPositionChange: s, opened: i, transitionProps: a, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: f, middlewares: m, withArrow: d, arrowSize: h, arrowOffset: b, arrowRadius: g, arrowPosition: y, unstyled: v, classNames: w, styles: E, closeOnClickOutside: x, withinPortal: j, portalProps: S, closeOnEscape: D, clickOutsideEvents: T, trapFocus: $, onClose: N, onDismiss: O, onOpen: z, onChange: L, zIndex: R, radius: _, shadow: F, id: P, defaultOpened: C, __staticSelector: A, withRoles: k, disabled: X, returnFocus: B, variant: W, keepMounted: se, keepMountedMode: K, vars: q, floatingStrategy: oe, withOverlay: Y, overlayProps: G, hideDetached: re, attributes: ae, preventPositionChangeWhenVisible: Q, ...be } = t, me = ct({
    name: A,
    props: t,
    classes: Fs,
    classNames: w,
    styles: E,
    unstyled: v,
    attributes: ae,
    rootSelector: "dropdown",
    vars: q,
    varsResolver: _s
  }), { resolvedStyles: Je } = Co({
    classNames: w,
    styles: E,
    props: t
  }), Ee = p.useRef(null), [Ze, gt] = p.useState(null), [Qe, Kt] = p.useState(null), { dir: Wt } = ht(), Gt = as(), Tt = ls(P), ee = Pl({
    middlewares: m,
    width: f,
    position: ks(Wt, o),
    offset: typeof r == "number" ? r + (d ? h / 2 : 0) : r,
    arrowRef: Ee,
    arrowOffset: b,
    onPositionChange: s,
    opened: i,
    defaultOpened: C,
    onChange: L,
    onOpen: z,
    onClose: N,
    onDismiss: O,
    strategy: oe,
    disabled: X,
    preventPositionChangeWhenVisible: Q,
    keepMounted: se
  });
  pa(() => {
    x && (ee.onClose(), O?.());
  }, T, [Ze, Qe]);
  const At = p.useCallback((He) => {
    gt(He), ee.floating.refs.setReference(He);
  }, [ee.floating.refs.setReference]), bt = p.useCallback((He) => {
    Kt(He), ee.floating.refs.setFloating(He);
  }, [ee.floating.refs.setFloating]), kn = p.useCallback(() => {
    a?.onExited?.(), c?.(), ee.resetLockedPlacement();
  }, [
    a?.onExited,
    c,
    ee.resetLockedPlacement
  ]), lt = p.useCallback(() => {
    a?.onEntered?.(), u?.();
  }, [a?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(Rl, {
    value: {
      returnFocus: B,
      disabled: X,
      controlled: ee.controlled,
      reference: At,
      floating: bt,
      x: ee.floating.x,
      y: ee.floating.y,
      arrowX: ee.floating?.middlewareData?.arrow?.x,
      arrowY: ee.floating?.middlewareData?.arrow?.y,
      opened: ee.opened,
      arrowRef: Ee,
      transitionProps: {
        ...a,
        onExited: kn,
        onEntered: lt
      },
      width: f,
      withArrow: d,
      arrowSize: h,
      arrowOffset: b,
      arrowRadius: g,
      arrowPosition: y,
      placement: ee.floating.placement,
      trapFocus: $,
      withinPortal: j,
      portalProps: S,
      zIndex: R,
      radius: _,
      shadow: F,
      closeOnEscape: D,
      onDismiss: O,
      onClose: ee.onClose,
      onToggle: ee.onToggle,
      getTargetId: () => Tt,
      getDropdownId: () => `${Tt}-dropdown`,
      withRoles: k,
      targetProps: be,
      __staticSelector: A,
      classNames: w,
      styles: E,
      unstyled: v,
      variant: W,
      keepMounted: se,
      keepMountedMode: K,
      getStyles: me,
      resolvedStyles: Je,
      floatingStrategy: oe,
      referenceHidden: re && Gt !== "test" ? ee.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Y && /* @__PURE__ */ l.jsx(Ro, {
      transition: "fade",
      mounted: ee.opened,
      duration: a?.duration || 250,
      exitDuration: a?.exitDuration || 250,
      children: (He) => /* @__PURE__ */ l.jsx(Rn, {
        withinPortal: j,
        children: /* @__PURE__ */ l.jsx(St, {
          ...G,
          ...me("overlay", {
            className: G?.className,
            style: [He, G?.style]
          })
        })
      })
    })]
  });
}
pe.Target = $s;
pe.Dropdown = zo;
pe.ContextMenu = Os;
pe.varsResolver = _s;
pe.displayName = "@mantine/core/Popover";
pe.extend = (e) => e;
pe.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(pe, {
    ...e,
    ...n
  });
  return t.extend = pe.extend, t.displayName = `WithProps(${pe.displayName})`, t;
};
function zs({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: it(t),
      height: it(t),
      display: "block"
    },
    ...n,
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
zs.displayName = "@mantine/core/AccordionChevron";
var Bs = { root: "m_849cf0da" };
const Dl = { underline: "hover" }, un = mn((e) => {
  const { underline: t, className: n, unstyled: o, mod: r, ...s } = Z("Anchor", Dl, e);
  return /* @__PURE__ */ l.jsx(Pe, {
    component: "a",
    className: cs({ [Bs.root]: !o }, n),
    ...s,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: o
  });
});
un.classes = Bs;
un.displayName = "@mantine/core/Anchor";
function Us({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: it(e),
    height: it(e),
    ...t
  } : t;
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 10 7",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: o,
    "aria-hidden": !0,
    ...n,
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4 4.586L1.707 2.293A1 1 0 1 0 .293 3.707l3 3a.997.997 0 0 0 1.414 0l5-5A1 1 0 1 0 8.293.293L4 4.586z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
function tf({ indeterminate: e, ...t }) {
  return e ? /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 32 6",
    "aria-hidden": !0,
    ...t,
    children: /* @__PURE__ */ l.jsx("rect", {
      width: "32",
      height: "6",
      fill: "currentColor",
      rx: "3"
    })
  }) : /* @__PURE__ */ l.jsx(Us, { ...t });
}
var Hs = { root: "m_dc6f14e2" };
const Vs = Bt((e, { size: t }) => ({ root: { "--kbd-fz": Qi(t, "kbd-fz") } })), Sn = de((e) => {
  const t = Z("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = ct({
    name: "Kbd",
    classes: Hs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c,
    vars: a,
    varsResolver: Vs
  });
  return /* @__PURE__ */ l.jsx(We, {
    component: "kbd",
    ...f("root"),
    ...u
  });
});
Sn.classes = Hs;
Sn.varsResolver = Vs;
Sn.displayName = "@mantine/core/Kbd";
var Ks = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Or = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: gn("overlay")
}, Ws = Bt((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), jn = de((e) => {
  const t = Z("LoadingOverlay", Or, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, transitionProps: c, loaderProps: u, overlayProps: f, visible: m, zIndex: d, attributes: h, onEnter: b, onEntered: g, onExit: y, onExited: v, ...w } = t, E = hn(), x = ct({
    name: "LoadingOverlay",
    classes: Ks,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: a,
    varsResolver: Ws
  }), j = {
    ...Or.overlayProps,
    ...f
  };
  return /* @__PURE__ */ l.jsx(Ro, {
    transition: "fade",
    ...c,
    mounted: !!m,
    onEnter: b,
    onEntered: g,
    onExit: y,
    onExited: v,
    children: (S) => /* @__PURE__ */ l.jsxs(We, {
      ...x("root", { style: S }),
      ...w,
      children: [
        /* @__PURE__ */ l.jsx(ea, {
          unstyled: i,
          ...u,
          ...x("loader", {
            className: u?.className,
            style: u?.style
          })
        }),
        /* @__PURE__ */ l.jsx(St, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: f?.color || E.white
        }),
        /* @__PURE__ */ l.jsx(St, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          lightHidden: !0,
          unstyled: i,
          color: f?.color || E.colors.dark[5]
        })
      ]
    })
  });
});
jn.classes = Ks;
jn.varsResolver = Ws;
jn.displayName = "@mantine/core/LoadingOverlay";
const [kl, we] = Po("Menu component was not found in the tree"), Gs = p.createContext(null);
function qs(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuCheckboxGroup", null, e), [s, i] = Pt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), a = p.useCallback((c) => {
    i(s.includes(c) ? s.filter((u) => u !== c) : [...s, c]);
  }, [s, i]);
  return /* @__PURE__ */ l.jsx(Gs, {
    value: {
      values: s,
      onChange: a
    },
    children: r
  });
}
qs.displayName = "@mantine/core/MenuCheckboxGroup";
const jt = p.createContext(null);
function Ys({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: i, children: a, disabled: c, dataDisabled: u, className: f, style: m, styles: d, classNames: h, buttonRef: b, others: g }) {
  const y = we(), v = p.use(jt), w = hn(), { dir: E } = ht(), x = p.useRef(null), j = ne(g.onClick, () => {
    u || (o(), s && y.closeDropdownImmediately());
  }), S = ne(g.onMouseMove, () => {
    if (!y.hasSearch) return;
    const O = x.current?.closest("[data-menu-dropdown]");
    O && O.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== x.current && z.closest("[data-menu-dropdown]") === O && z.removeAttribute("data-menu-active");
    });
  }), D = ne(g.onKeyDown, (O) => {
    O.key === "ArrowLeft" && v && (v.close(), v.focusParentItem());
  }), T = r ? w.variantColorResolver({
    color: r,
    theme: w,
    variant: "light"
  }) : void 0, $ = r ? So({
    color: r,
    theme: w
  }) : null, N = y.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(Ut, {
    onMouseDown: (O) => O.preventDefault(),
    ...g,
    unstyled: y.unstyled,
    tabIndex: y.menuItemTabIndex,
    ...y.getStyles("item", {
      className: f,
      style: m,
      styles: d,
      classNames: h
    }),
    ref: Ge(x, b),
    role: e,
    "aria-checked": t,
    disabled: c,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": c || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Mo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: y.loop,
      dir: E,
      orientation: "vertical",
      onKeyDown: D
    }),
    __vars: {
      "--menu-item-color": $?.isThemeColor && $?.shade === void 0 ? `var(--mantine-color-${$.color}-6)` : T?.color,
      "--menu-item-hover": T?.hover
    },
    children: [
      N && /* @__PURE__ */ l.jsx("div", {
        ...y.getStyles("itemIndicator", {
          styles: d,
          classNames: h
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      a && /* @__PURE__ */ l.jsx("div", {
        ...y.getStyles("itemLabel", {
          styles: d,
          classNames: h
        }),
        "data-menu-item-label": !0,
        children: a
      }),
      i && /* @__PURE__ */ l.jsx("div", {
        ...y.getStyles("itemSection", {
          styles: d,
          classNames: h
        }),
        "data-position": "right",
        children: i
      })
    ]
  });
}
var Ne = {
  dropdown: "m_dc9b7c9f",
  label: "m_9bfac126",
  divider: "m_efdf90cb",
  item: "m_99ac2aa1",
  search: "m_ef8769b6",
  itemLabel: "m_5476e0d3",
  itemIndicator: "m_8395186e",
  itemSection: "m_8b75e504",
  chevron: "m_b85b0bed"
};
const Bo = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, defaultChecked: b, onChange: g, checkIcon: y, ref: v, ...w } = Z("MenuCheckboxItem", null, e), E = we(), x = p.use(Gs), j = x && d !== void 0 ? x.values.includes(d) : void 0, [S, D] = Pt({
    value: h ?? j,
    defaultValue: b,
    finalValue: !1,
    onChange: g
  }), T = y ?? E.checkIcon ?? /* @__PURE__ */ l.jsx(Us, { size: 10 });
  return /* @__PURE__ */ l.jsx(Ys, {
    role: "menuitemcheckbox",
    checked: S,
    indicator: T,
    onSelect: () => {
      g ? D(!S) : x && d !== void 0 ? x.onChange(d) : D(!S);
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: f,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: v,
    others: w,
    children: u
  });
});
Bo.classes = Ne;
Bo.displayName = "@mantine/core/MenuCheckboxItem";
function Xs(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("MenuContextMenu", null, e), r = Ht(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = we(), i = Cn(), a = Ns({
    childProps: r.props,
    disabled: n || i.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: i.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, a);
}
Xs.displayName = "@mantine/core/MenuContextMenu";
const Uo = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuDivider", null, e), a = we();
  return /* @__PURE__ */ l.jsx(We, {
    ...a.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Uo.classes = Ne;
Uo.displayName = "@mantine/core/MenuDivider";
const Tl = 500;
function Lr(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function Al(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function Js({ enabled: e, opened: t, getDropdown: n }) {
  const o = p.useRef({
    buffer: "",
    timeoutId: null
  });
  return p.useEffect(() => {
    if (t && e) return;
    const r = o.current;
    r.timeoutId !== null && (window.clearTimeout(r.timeoutId), r.timeoutId = null), r.buffer = "";
  }, [t, e]), p.useEffect(() => () => {
    const { timeoutId: r } = o.current;
    r !== null && window.clearTimeout(r);
  }, []), (r) => {
    if (!e || r.defaultPrevented || r.ctrlKey || r.metaKey || r.altKey || r.key.length !== 1 || r.key === " ") return;
    const s = r.target;
    if (s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA" || s.tagName === "SELECT" || s.isContentEditable)) return;
    const i = n();
    if (!i) return;
    const a = Array.from(i.querySelectorAll("[data-menu-item]:not([data-disabled])")).filter((d) => d.closest("[data-menu-dropdown]") === i);
    if (a.length === 0) return;
    const c = o.current;
    c.buffer = (c.buffer + r.key).toLowerCase(), c.timeoutId !== null && window.clearTimeout(c.timeoutId), c.timeoutId = window.setTimeout(() => {
      c.buffer = "", c.timeoutId = null;
    }, Tl);
    const u = document.activeElement, f = u ? a.indexOf(u) : -1;
    let m = null;
    if (c.buffer.length === 1 || Al(c.buffer)) {
      const d = c.buffer[0], h = f + 1;
      for (let b = 0; b < a.length; b += 1) {
        const g = (h + b) % a.length;
        if (Lr(a[g]).startsWith(d)) {
          m = a[g];
          break;
        }
      }
    } else for (let d = 0; d < a.length; d += 1) if (Lr(a[d]).startsWith(c.buffer)) {
      m = a[d];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const Ho = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onKeyDown: c, children: u, ref: f, ...m } = Z("MenuDropdown", null, e), d = p.useRef(null), h = we(), b = Js({
    enabled: !h.hasSearch,
    opened: h.opened,
    getDropdown: () => d.current
  }), g = ne(c, (w) => {
    b(w), !(w.defaultPrevented || h.hasSearch) && (w.key === "ArrowUp" || w.key === "ArrowDown") && (w.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), y = ne(i, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.openDropdown()), v = ne(a, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.closeDropdown());
  return /* @__PURE__ */ l.jsxs(pe.Dropdown, {
    ...m,
    onMouseEnter: y,
    onMouseLeave: v,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ge(f, d),
    ...h.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: g,
    children: [h.withInitialFocusPlaceholder && !h.hasSearch && /* @__PURE__ */ l.jsx("div", {
      role: "presentation",
      tabIndex: -1,
      "data-autofocus": !0,
      "data-mantine-stop-propagation": !0,
      style: { outline: 0 }
    }), u]
  });
});
Ho.classes = Ne;
Ho.displayName = "@mantine/core/MenuDropdown";
const Vo = mn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, leftSection: c, rightSection: u, children: f, disabled: m, "data-disabled": d, ref: h, ...b } = Z("MenuItem", null, e), g = we(), y = p.use(jt), v = hn(), { dir: w } = ht(), E = p.useRef(null), x = b, j = ne(x.onClick, () => {
    d || (typeof a == "boolean" ? a && g.closeDropdownImmediately() : g.closeOnItemClick && g.closeDropdownImmediately());
  }), S = ne(x.onMouseMove, () => {
    if (!g.hasSearch) return;
    const N = E.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((O) => {
      O !== E.current && O.closest("[data-menu-dropdown]") === N && O.removeAttribute("data-menu-active");
    });
  }), D = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, T = i ? So({
    color: i,
    theme: v
  }) : null, $ = ne(x.onKeyDown, (N) => {
    N.key === "ArrowLeft" && y && (y.close(), y.focusParentItem());
  });
  return /* @__PURE__ */ l.jsxs(Ut, {
    onMouseDown: (N) => N.preventDefault(),
    ...b,
    unstyled: g.unstyled,
    tabIndex: g.menuItemTabIndex,
    ...g.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: Ge(E, h),
    role: "menuitem",
    disabled: m,
    "data-menu-item": !0,
    "data-disabled": m || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Mo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
      orientation: "vertical",
      onKeyDown: $
    }),
    __vars: {
      "--menu-item-color": T?.isThemeColor && T?.shade === void 0 ? `var(--mantine-color-${T.color}-6)` : D?.color,
      "--menu-item-hover": D?.hover
    },
    children: [
      g.alignItemsLabels === "all" && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      c && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: c
      }),
      f && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: f
      }),
      u && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: u
      })
    ]
  });
});
Vo.classes = Ne;
Vo.displayName = "@mantine/core/MenuItem";
const Ko = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuLabel", null, e), a = we();
  return /* @__PURE__ */ l.jsx(We, {
    ...a.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Ko.classes = Ne;
Ko.displayName = "@mantine/core/MenuLabel";
const Zs = p.createContext(null);
function Qs(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuRadioGroup", null, e), [s, i] = Pt({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(Zs, {
    value: {
      value: s,
      onChange: (a) => i(a)
    },
    children: r
  });
}
Qs.displayName = "@mantine/core/MenuRadioGroup";
function Il({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: it(e),
      height: it(e),
      ...t
    },
    "aria-hidden": !0,
    ...n,
    children: /* @__PURE__ */ l.jsx("circle", {
      cx: "2.5",
      cy: "2.5",
      r: "2.5",
      fill: "currentColor"
    })
  });
}
const Wo = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, onChange: b, checkIcon: g, ref: y, ...v } = Z("MenuRadioItem", null, e), w = we(), E = p.use(Zs), x = h ?? (E ? E.value === d : !1), j = g ?? w.checkIcon ?? /* @__PURE__ */ l.jsx(Il, { size: 5 });
  return /* @__PURE__ */ l.jsx(Ys, {
    role: "menuitemradio",
    checked: x,
    indicator: j,
    onSelect: () => {
      x || (b ? b(d) : E && E.onChange(d));
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: f,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: y,
    others: v,
    children: u
  });
});
Wo.classes = Ne;
Wo.displayName = "@mantine/core/MenuRadioItem";
const Nl = "[data-menu-item]:not([data-disabled])", Ol = "[data-menu-active]";
function Hn(e) {
  return e?.closest("[data-menu-dropdown]");
}
function Ll(e) {
  return e ? Array.from(e.querySelectorAll(Nl)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function to(e) {
  e && e.querySelectorAll(Ol).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function Jt(e, t) {
  to(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Vn(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const Fl = { clearSearchOnClose: !0 }, Go = de((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: i, ref: a, ...c } = Z("MenuSearch", Fl, e), u = we(), f = p.useRef(null), m = Ge(a, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    i ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [i, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || to(Hn(f.current));
  }, [u.opened]);
  const h = ne(r, (y) => {
    to(Hn(y.currentTarget));
  }), b = ne(o, (y) => {
    if (y.defaultPrevented) return;
    const v = Hn(y.currentTarget), w = Ll(v);
    if (y.key === "ArrowDown") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Vn(w);
      Jt(w[E >= w.length - 1 ? u.loop ? 0 : E : E + 1] ?? null, v);
    } else if (y.key === "ArrowUp") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Vn(w);
      Jt(w[E <= 0 ? E === -1 || u.loop ? w.length - 1 : 0 : E - 1] ?? null, v);
    } else if (y.key === "Home")
      y.preventDefault(), w.length > 0 && Jt(w[0], v);
    else if (y.key === "End")
      y.preventDefault(), w.length > 0 && Jt(w[w.length - 1], v);
    else if (y.key === "Enter") {
      if (y.nativeEvent.isComposing || y.nativeEvent.keyCode === 229) return;
      const E = w[Vn(w)];
      E && (y.preventDefault(), E.hasAttribute("data-sub-menu-item") ? (E.focus(), E.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : E.click());
    }
  }), g = u.getStyles("search");
  return /* @__PURE__ */ l.jsx(ta, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...c,
    ref: m,
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    onKeyDown: b,
    onChange: h,
    __staticSelector: "Menu"
  });
});
Go.classes = Ne;
Go.displayName = "@mantine/core/MenuSearch";
const qo = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onPointerEnter: c, onPointerLeave: u, onKeyDown: f, children: m, ref: d, ...h } = Z("MenuSubDropdown", null, e), b = p.useRef(null), g = we(), y = p.use(jt), v = Js({
    enabled: !g.hasSearch,
    opened: y?.opened ?? !1,
    getDropdown: () => b.current
  }), w = ne(f, (x) => {
    v(x), !x.ctrlKey && !x.metaKey && !x.altKey && x.key.length === 1 && x.key !== " " && x.stopPropagation();
  }), E = y?.getFloatingProps({
    onMouseEnter: i,
    onMouseLeave: a,
    onPointerEnter: c,
    onPointerLeave: u
  });
  return /* @__PURE__ */ l.jsx(pe.Dropdown, {
    ...h,
    ...E,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ge(d, b, y?.setFloating),
    ...g.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: w,
    children: m
  });
});
qo.classes = Ne;
qo.displayName = "@mantine/core/MenuSubDropdown";
const Yo = mn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, leftSection: a, rightSection: c, children: u, disabled: f, "data-disabled": m, closeMenuOnClick: d, ref: h, ...b } = Z("MenuSubItem", null, e), g = we(), y = p.use(jt), v = hn(), { dir: w } = ht(), E = p.useRef(null), x = b, j = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, S = i ? So({
    color: i,
    theme: v
  }) : null, D = ne(x.onKeyDown, (O) => {
    O.key === "ArrowRight" && (y?.open(), y?.focusFirstItem()), O.key === "ArrowLeft" && y?.parentContext && (y.parentContext.close(), y.parentContext.focusParentItem());
  }), T = ne(x.onClick, () => {
    !m && d && g.closeDropdownImmediately();
  }), $ = ne(x.onMouseMove, () => {
    if (!g.hasSearch) return;
    const O = E.current?.closest("[data-menu-dropdown]");
    O && O.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== E.current && z.closest("[data-menu-dropdown]") === O && z.removeAttribute("data-menu-active");
    });
  }), N = y?.getReferenceProps({
    onMouseEnter: x.onMouseEnter,
    onMouseLeave: x.onMouseLeave,
    onPointerEnter: x.onPointerEnter,
    onPointerLeave: x.onPointerLeave
  });
  return /* @__PURE__ */ l.jsxs(Ut, {
    onMouseDown: (O) => O.preventDefault(),
    ...b,
    ...N,
    unstyled: g.unstyled,
    tabIndex: g.menuItemTabIndex,
    ...g.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: Ge(E, h, y?.setReference),
    role: "menuitem",
    disabled: f,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": f || m || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: T,
    onMouseMove: $,
    onKeyDown: Mo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
      orientation: "vertical",
      onKeyDown: D
    }),
    __vars: {
      "--menu-item-color": S?.isThemeColor && S?.shade === void 0 ? `var(--mantine-color-${S.color}-6)` : j?.color,
      "--menu-item-hover": j?.hover
    },
    children: [
      g.alignItemsLabels === "all" && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemIndicator", {
          styles: r,
          classNames: t
        }),
        "data-placeholder": !0
      }),
      a && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "left",
        children: a
      }),
      u && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: u
      }),
      /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: c || /* @__PURE__ */ l.jsx(zs, {
          ...g.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Yo.classes = Ne;
Yo.displayName = "@mantine/core/MenuSubItem";
function ei({ children: e, refProp: t }) {
  if (!jo(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return we(), /* @__PURE__ */ l.jsx(pe.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
ei.displayName = "@mantine/core/MenuSubTarget";
const $l = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function kt(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: i, onChange: a, ...c } = Z("MenuSub", $l, e), u = ls(), [f, m] = Pt({
    value: i,
    finalValue: !1,
    onChange: a
  }), d = p.use(jt), h = we(), { dir: b } = ht(), g = ks(b, r), y = d?.registerOpenSub ?? h.registerOpenSub, v = p.useRef(null), w = p.useCallback((z) => {
    const L = v.current;
    return L && L !== z && L(), v.current = z, () => {
      v.current === z && (v.current = null);
    };
  }, []), E = p.useRef(m);
  E.current = m;
  const x = p.useCallback(() => E.current(!0), []), j = p.useCallback(() => E.current(!1), []);
  p.useEffect(() => {
    if (f)
      return y(j);
  }, [
    f,
    y,
    j
  ]);
  const { context: S, refs: D } = js({
    placement: g,
    open: f,
    onOpenChange: (z) => {
      z ? x() : j();
    }
  }), { getReferenceProps: T, getFloatingProps: $ } = dl([sl(S, {
    handleClose: s ? ml(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), N = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), O = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ l.jsx(jt, {
    value: {
      opened: f,
      close: j,
      open: x,
      focusFirstItem: N,
      focusParentItem: O,
      parentContext: d,
      setReference: D.setReference,
      setFloating: D.setFloating,
      getReferenceProps: T,
      getFloatingProps: $,
      registerOpenSub: w
    },
    children: /* @__PURE__ */ l.jsx(pe, {
      opened: f,
      onChange: (z) => z ? x() : j(),
      withArrow: !1,
      id: u,
      position: r,
      ...c,
      withinPortal: !1,
      children: t
    })
  });
}
kt.extend = (e) => e;
kt.displayName = "@mantine/core/MenuSub";
kt.Target = ei;
kt.Dropdown = qo;
kt.Item = Yo;
const _l = { refProp: "ref" };
function ti(e) {
  const { children: t, refProp: n, ...o } = Z("MenuTarget", _l, e), r = Ht(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = we(), i = r.props, a = ne(i.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), c = ne(i.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = ne(i.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ l.jsx(pe.Target, {
    refProp: n,
    popupType: "menu",
    ...o,
    children: p.cloneElement(r, {
      onClick: a,
      onMouseEnter: c,
      onMouseLeave: u,
      "data-expanded": s.opened ? !0 : void 0
    })
  });
}
ti.displayName = "@mantine/core/MenuTarget";
const zl = {
  trapFocus: !0,
  closeOnItemClick: !0,
  withInitialFocusPlaceholder: !0,
  clickOutsideEvents: [
    "mousedown",
    "touchstart",
    "keydown"
  ],
  loop: !0,
  trigger: "click",
  openDelay: 0,
  closeDelay: 100,
  menuItemTabIndex: -1,
  alignItemsLabels: "with-indicators"
}, J = de((e) => {
  const t = Z("Menu", zl, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: i, trapFocus: a, onChange: c, closeOnItemClick: u, loop: f, closeOnEscape: m, trigger: d, openDelay: h, closeDelay: b, classNames: g, styles: y, unstyled: v, variant: w, vars: E, menuItemTabIndex: x, keepMounted: j, withInitialFocusPlaceholder: S, attributes: D, onExitTransitionEnd: T, alignItemsLabels: $, checkIcon: N, ...O } = t, z = ct({
    name: "Menu",
    classes: Ne,
    props: t,
    classNames: g,
    styles: y,
    unstyled: v,
    attributes: D
  }), [L, R] = Pt({
    value: s,
    defaultValue: i,
    finalValue: !1,
    onChange: c
  }), [_, F] = p.useState(!1), P = () => {
    R(!1), F(!1), L && r?.();
  }, C = () => {
    R(!0), !L && o?.();
  }, A = () => {
    L ? P() : C();
  }, { openDropdown: k, closeDropdown: X } = vl({
    open: C,
    close: P,
    closeDelay: b,
    openDelay: h
  }), B = p.useRef(null), W = p.useCallback((be) => {
    const me = B.current;
    return me && me !== be && me(), B.current = be, () => {
      B.current === be && (B.current = null);
    };
  }, []), se = p.useRef(0), [K, q] = p.useState(!1), oe = p.useCallback(() => (se.current += 1, se.current === 1 && q(!0), () => {
    se.current -= 1, se.current === 0 && q(!1);
  }), []), Y = p.useRef(null), G = () => {
    Y.current?.(), T?.();
  }, re = (be) => da("[data-menu-item]", "[data-menu-dropdown]", be), { resolvedClassNames: ae, resolvedStyles: Q } = Co({
    classNames: g,
    styles: y,
    props: t
  });
  return /* @__PURE__ */ l.jsx(kl, {
    value: {
      getStyles: z,
      opened: L,
      toggleDropdown: A,
      getItemIndex: re,
      openedViaClick: _,
      setOpenedViaClick: F,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? P : X,
      openDropdown: d === "click" ? C : k,
      closeDropdownImmediately: P,
      loop: f,
      trigger: d,
      unstyled: v,
      menuItemTabIndex: x,
      withInitialFocusPlaceholder: S,
      registerOpenSub: W,
      hasSearch: K,
      registerSearch: oe,
      searchExitClearRef: Y,
      alignItemsLabels: $,
      checkIcon: N
    },
    children: /* @__PURE__ */ l.jsx(pe, {
      returnFocus: !0,
      ...O,
      opened: L,
      onChange: A,
      defaultOpened: i,
      trapFocus: j ? !1 : a,
      closeOnEscape: m,
      __staticSelector: "Menu",
      classNames: ae,
      styles: Q,
      unstyled: v,
      variant: w,
      keepMounted: j,
      onExitTransitionEnd: G,
      children: n
    })
  });
});
J.displayName = "@mantine/core/Menu";
J.classes = Ne;
J.Item = Vo;
J.Label = Ko;
J.Dropdown = Ho;
J.Target = ti;
J.Divider = Uo;
J.Search = Go;
J.Sub = kt;
J.CheckboxItem = Bo;
J.CheckboxGroup = qs;
J.RadioItem = Wo;
J.RadioGroup = Qs;
J.ContextMenu = Xs;
const [Bl, Ul] = Po("Dropzone component was not found in tree");
function Xo(e) {
  const t = (n) => {
    const { children: o, ...r } = Z(`Dropzone${ur(e)}`, {}, n), s = Ul(), i = jo(o) ? o : /* @__PURE__ */ l.jsx("span", { children: o });
    return s[e] ? p.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${ur(e)}`, t;
}
const Hl = Xo("accept"), Vl = Xo("reject"), Kl = Xo("idle");
var Lt = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const ni = /* @__PURE__ */ new Map([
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
var Wl = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function pt(e, t, n) {
  const o = e, { webkitRelativePath: r } = e, s = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof o.path != "string" && Fr(o, "path", s), n !== void 0 && Object.defineProperty(o, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Fr(o, "relativePath", s), o;
}
function Gl(e, t = ni) {
  const { name: n } = e;
  if (n && n.lastIndexOf(".") !== -1 && !e.type) {
    const o = n.split(".").pop().toLowerCase(), r = t.get(o);
    r && Object.defineProperty(e, "type", {
      value: r,
      writable: !1,
      configurable: !1,
      enumerable: !0
    });
  }
  return e;
}
function Fr(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const ql = [".DS_Store", "Thumbs.db"];
async function Yl(e, { mimeTypes: t = ni } = {}) {
  return (await Xl(e)).map((n) => n instanceof File ? Gl(n, t) : n);
}
async function Xl(e) {
  return Ft(e) && oi(e.dataTransfer) ? tu(e.dataTransfer, e.type) : Jl(e) ? nu(e.clipboardData) : Zl(e) ? Ql(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? eu(e) : [];
}
function oi(e) {
  return Ft(e);
}
function Jl(e) {
  return Ft(e) && oi(e.clipboardData);
}
function Zl(e) {
  return Ft(e) && Ft(e.target);
}
function Ft(e) {
  return typeof e == "object" && e !== null;
}
function Ql(e) {
  return dn(e.target.files).map((t) => pt(t));
}
async function eu(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => pt(t));
}
async function tu(e, t) {
  const n = dn(e.items).filter((o) => o.kind === "file");
  return t !== "drop" ? n : ri(si(await Promise.all(n.map(ou))));
}
function nu(e) {
  const t = dn(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return ri((t.length > 0 ? t : dn(e.files)).map((n) => pt(n)));
}
function ri(e) {
  return e.filter((t) => ql.indexOf(t.name) === -1);
}
function dn(e) {
  return e === null ? [] : Array.from(e);
}
async function ou(e) {
  if (typeof e.webkitGetAsEntry != "function") return $r(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await ii(e);
    return n?.kind === "directory" ? ai(n, `/${n.name}`) : ci(t);
  }
  return $r(e, t);
}
function si(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...si(n)) : t.push(n);
  return t;
}
async function $r(e, t) {
  const n = e.getAsFile(), o = await ii(e);
  if (o != null) {
    const r = n ?? await o.getFile();
    return r.handle = o, pt(r);
  }
  if (!n) throw new Wl(e);
  return pt(n, t?.fullPath ?? void 0);
}
async function ii(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function ai(e, t) {
  const n = [];
  for await (const o of e.values()) {
    const r = `${t}/${o.name}`;
    if (o.kind === "directory") n.push(...await ai(o, r));
    else {
      const s = await o.getFile();
      n.push(pt(s, r, o));
    }
  }
  return n;
}
async function ru(e) {
  return e.isDirectory ? ci(e) : su(e);
}
function ci(e) {
  const t = e.createReader();
  return new Promise((n, o) => {
    const r = [];
    function s() {
      t.readEntries(async (i) => {
        if (i.length) {
          const a = Promise.all(i.map(ru));
          r.push(a), s();
        } else
          try {
            n(await Promise.all(r));
          } catch (a) {
            o(a);
          }
      }, (i) => {
        o(i);
      });
    }
    s();
  });
}
async function su(e) {
  return new Promise((t, n) => {
    e.file((o) => {
      t(pt(o, e.fullPath));
    }, (o) => {
      n(o);
    });
  });
}
function Kn(e, t) {
  if (e && t) {
    const n = Array.isArray(t) ? t : t.split(",");
    if (n.length === 0) return !0;
    const o = e.name || "", r = (e.type || "").toLowerCase(), s = r.replace(/\/.*$/, "");
    return n.some((i) => {
      const a = i.trim().toLowerCase();
      return a.charAt(0) === "." ? o.toLowerCase().endsWith(a) : a.endsWith("/*") ? s === a.replace(/\/.*$/, "") : r === a;
    });
  }
  return !0;
}
const iu = typeof Kn == "function" ? Kn : Kn.default, au = "file-invalid-type", cu = "file-too-large", lu = "file-too-small", uu = "too-many-files";
function du(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: au,
    message: `File type must be ${n}`
  };
}
const _r = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function li(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < _r.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${_r[n]}`;
}
function zr(e) {
  return {
    code: cu,
    message: `File is larger than ${li(e)}`
  };
}
function Br(e) {
  return {
    code: lu,
    message: `File is smaller than ${li(e)}`
  };
}
const ui = {
  code: uu,
  message: "Too many files"
};
function fu(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function di(e, t) {
  const n = e.type === "application/x-moz-file" || iu(e, t ?? "") || fu(e);
  return [n, n ? null : du(t)];
}
function fi(e, t, n) {
  if (Re(e.size))
    if (Re(t) && Re(n)) {
      if (e.size > n) return [!1, zr(n)];
      if (e.size < t) return [!1, Br(t)];
    } else {
      if (Re(t) && e.size < t) return [!1, Br(t)];
      if (Re(n) && e.size > n) return [!1, zr(n)];
    }
  return [!0, null];
}
function Re(e) {
  return e != null;
}
function pu(e) {
  return e != null && typeof e.then == "function";
}
function mu({ files: e, accept: t, minSize: n, maxSize: o, multiple: r, maxFiles: s = 0, validator: i, getErrorMessage: a }) {
  const c = [], u = [], f = (d, h) => a && typeof File < "u" && h instanceof File ? {
    ...d,
    message: a(d, h)
  } : d;
  e.forEach((d) => {
    const [h, b] = di(d, t), [g, y] = fi(d, n, o);
    h && g ? c.push(d) : u.push({
      file: d,
      errors: [b, y].filter((v) => v != null).map((v) => f(v, d))
    });
  });
  const m = r ? s >= 1 ? s : Number.POSITIVE_INFINITY : 1;
  return c.length > m && c.slice(m).forEach((d) => {
    u.push({
      file: d,
      errors: [f(ui, d)]
    });
  }), u.length > 0 ? {
    verdict: "reject",
    rejections: u
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: u
  };
}
function Nt(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function wt(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], hu) : !!e.target && !!e.target.files;
}
function hu(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Ur(e) {
  e.preventDefault();
}
function gu(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function bu(e) {
  return e.indexOf("Edge/") !== -1;
}
function yu(e = window.navigator.userAgent) {
  return gu(e) || bu(e);
}
function je(...e) {
  return (t, ...n) => e.some((o) => (!Nt(t) && o && o(t, ...n), Nt(t)));
}
function vu() {
  return "showOpenFilePicker" in window;
}
function $t(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function pi(e) {
  if (Re(e))
    return Array.isArray(e) ? e.filter((t) => Re(t) && Re(t.accept)) : [{ accept: e }];
}
function wu(e) {
  const t = [], n = Object.keys(e);
  for (const o of Object.values(e)) for (const r of $t(o)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function xu(e) {
  const t = pi(e);
  if (!Re(t)) return;
  const n = {};
  for (const o of t) for (const [r, s] of Object.entries(o.accept)) {
    const i = n[r] ?? (n[r] = []);
    for (const a of $t(s)) i.includes(a) || i.push(a);
  }
  return n;
}
function Eu(e) {
  const t = pi(e);
  if (!Re(t)) return;
  const n = t.map((o) => {
    const r = Object.entries(o.accept).filter(([s, i]) => {
      let a = !0;
      return mi(s) || (console.warn(`Skipped "${s}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), a = !1), (!(Array.isArray(i) || typeof i == "string") || !$t(i).every(no)) && (console.warn(`Skipped "${s}" because an invalid file extension was provided.`), a = !1), a;
    }).reduce((s, [i, a]) => (s[i] = $t(a), s), {});
    return {
      description: Re(o.description) && o.description !== "" ? o.description : wu(r),
      accept: r
    };
  }).filter((o) => Object.keys(o.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Hr(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (Re(e)) return Object.entries(e).reduce((n, [o, r]) => {
    const s = $t(r);
    return t && ju(o) && s.some(no) ? n.push(...s) : n.push(o, ...s), n;
  }, []).filter((n) => mi(n) || no(n)).join(",");
}
function Ru(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function Cu(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function Su(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function mi(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function ju(e) {
  return e.endsWith("/*");
}
function no(e) {
  return /^.*\.[\w]+$/.test(e);
}
const Pu = p.forwardRef(({ children: e, ...t }, n) => {
  const { open: o, ...r } = hi(t);
  return p.useImperativeHandle(n, () => ({ open: o }), [o]), /* @__PURE__ */ l.jsx(l.Fragment, { children: e?.({
    ...r,
    open: o
  }) });
});
Pu.displayName = "Dropzone";
const oo = {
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
function hi(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: o = Yl, maxSize: r = Number.POSITIVE_INFINITY, minSize: s = 0, multiple: i = !0, maxFiles: a = 0, onDragEnter: c, onDragLeave: u, onDragOver: f, onDrop: m, onDropAccepted: d, onDropRejected: h, onFileDialogCancel: b, onFileDialogOpen: g, useFsAccessApi: y = !1, autoFocus: v = !1, preventDropOnDocument: w = !0, noClick: E = !1, noKeyboard: x = !1, noDrag: j = !1, noDragEventsBubbling: S = !1, noPaste: D = !1, onError: T, validator: $, getErrorMessage: N } = e, O = p.useMemo(() => xu(t), [t]), z = p.useMemo(() => Hr(O), [O]), L = p.useMemo(() => Hr(O, { omitWildcardMimeTypesWithExtensions: !0 }), [O]), R = p.useMemo(() => Eu(t), [t]), _ = p.useMemo(() => typeof g == "function" ? g : Vr, [g]), F = p.useMemo(() => typeof b == "function" ? b : Vr, [b]), P = p.useRef(null), C = p.useRef(null), [A, k] = p.useReducer(Mu, oo), { isFocused: X, isFileDialogActive: B } = A, W = p.useRef(B);
  W.current = B;
  const se = p.useRef(null), K = p.useCallback(() => {
    se.current?.abort();
    const M = new AbortController();
    return se.current = M, k({
      type: "setProcessing",
      isProcessing: !0
    }), M.signal;
  }, []), q = p.useCallback((M) => {
    M.aborted || k({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), oe = p.useRef(typeof window < "u" && window.isSecureContext && y && vu()), Y = () => {
    !oe.current && B && setTimeout(() => {
      if (C.current) {
        const { files: M } = C.current;
        M?.length || (k({ type: "closeDialog" }), F());
      }
    }, 300);
  };
  p.useEffect(() => (window.addEventListener("focus", Y, !1), () => {
    window.removeEventListener("focus", Y, !1);
  }), [
    C,
    B,
    F,
    oe
  ]);
  const G = p.useRef([]), re = p.useRef([]), ae = (M) => {
    P.current && M.target && P.current.contains(M.target) && M.defaultPrevented || (M.preventDefault(), G.current = []);
  };
  p.useEffect(() => (w && (document.addEventListener("dragover", Ur, !1), document.addEventListener("drop", ae, !1)), () => {
    w && (document.removeEventListener("dragover", Ur), document.removeEventListener("drop", ae));
  }), [P, w]), p.useEffect(() => {
    const M = (Oe) => {
      Oe.target && (re.current = [...re.current, Oe.target]), wt(Oe) && k({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, U = (Oe) => {
      re.current = re.current.filter((et) => et !== Oe.target && et !== null), !(re.current.length > 0) && k({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, V = () => {
      re.current = [], k({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, Se = () => {
      re.current = [], k({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", M, !1), document.addEventListener("dragleave", U, !1), document.addEventListener("dragend", V, !1), document.addEventListener("drop", Se, !1), () => {
      document.removeEventListener("dragenter", M), document.removeEventListener("dragleave", U), document.removeEventListener("dragend", V), document.removeEventListener("drop", Se);
    };
  }, [P]), p.useEffect(() => (!n && v && P.current && P.current.focus(), () => {
  }), [
    P,
    v,
    n
  ]);
  const Q = p.useCallback((M) => {
    T ? T(M) : console.error(M);
  }, [T]), be = p.useCallback((M) => {
    M.preventDefault(), M.persist?.(), lt(M), !W.current && (G.current = [...G.current, M.target], wt(M) && Promise.resolve(o(M)).then((U) => {
      if (Nt(M) && !S) return;
      const V = U.length > 0 ? mu({
        files: U,
        accept: z,
        minSize: s,
        maxSize: r,
        multiple: i,
        maxFiles: a,
        validator: $,
        getErrorMessage: N
      }) : null;
      k({
        isDragAccept: V?.verdict === "accept",
        isDragReject: V?.verdict === "reject",
        isDragUnknown: V?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: V?.rejections ?? [],
        type: "setDraggedFiles"
      }), c && c(M);
    }).catch((U) => Q(U)));
  }, [
    o,
    c,
    Q,
    S,
    z,
    s,
    r,
    i,
    a,
    $,
    N
  ]), me = p.useCallback((M) => {
    if (M.preventDefault(), M.persist?.(), lt(M), W.current) return !1;
    const U = wt(M);
    if (U && M.dataTransfer) try {
      M.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return U && f && f(M), !1;
  }, [f, S]), Je = p.useCallback((M) => {
    M.preventDefault(), M.persist?.(), lt(M);
    const U = G.current.filter((Se) => P.current?.contains(Se)), V = U.indexOf(M.target);
    V !== -1 && U.splice(V, 1), G.current = U, !(U.length > 0) && (k({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), wt(M) && u && u(M));
  }, [
    P,
    u,
    S
  ]), Ee = p.useCallback(async (M, U, V) => {
    const Se = (ce, he) => N ? {
      ...ce,
      message: N(ce, he)
    } : ce, Oe = (ce) => {
      const he = [], Le = [];
      ce.forEach(({ file: Fe, accepted: Gi, acceptError: qi, sizeMatch: Yi, sizeError: Xi, customErrors: Tn }) => {
        if (Gi && Yi && !Tn) he.push(Fe);
        else {
          let An = [qi, Xi];
          Tn && (An = An.concat(Tn)), Le.push({
            file: Fe,
            errors: An.filter((In) => In != null).map((In) => Se(In, Fe))
          });
        }
      });
      const yt = i ? a >= 1 ? a : Number.POSITIVE_INFINITY : 1;
      he.length > yt && he.splice(yt).forEach((Fe) => {
        Le.push({
          file: Fe,
          errors: [Se(ui, Fe)]
        });
      }), k({
        acceptedFiles: he,
        fileRejections: Le,
        type: "setFiles"
      }), m && m(he, Le, U), Le.length > 0 && h && h(Le, U), he.length > 0 && d && d(he, U);
    }, et = M.map((ce) => {
      const [he, Le] = di(ce, L), [yt, Fe] = fi(ce, s, r);
      return {
        file: ce,
        accepted: he,
        acceptError: Le,
        sizeMatch: yt,
        sizeError: Fe,
        customErrors: $ ? $(ce) : null
      };
    });
    if (!et.some(({ customErrors: ce }) => pu(ce))) {
      Oe(et);
      return;
    }
    let qt;
    try {
      qt = await Promise.all(et.map(async ({ customErrors: ce, ...he }) => ({
        ...he,
        customErrors: await ce
      })));
    } catch (ce) {
      V.aborted || (q(V), Q(ce));
      return;
    }
    V.aborted || Oe(qt);
  }, [
    k,
    i,
    L,
    s,
    r,
    a,
    m,
    d,
    h,
    $,
    N,
    Q,
    q
  ]), Ze = p.useCallback((M) => {
    if (M.preventDefault(), M.persist?.(), lt(M), G.current = [], !(W.current && M.dataTransfer) && (k({ type: "reset" }), wt(M))) {
      const U = K();
      Promise.resolve(o(M)).then((V) => {
        if (!U.aborted) {
          if (Nt(M) && !S) {
            q(U);
            return;
          }
          return Ee(V, M, U);
        }
      }).catch((V) => {
        U.aborted || (q(U), Q(V));
      });
    }
  }, [
    o,
    Ee,
    Q,
    S,
    K,
    q
  ]), gt = p.useCallback((M) => {
    if (!wt(M)) return;
    M.preventDefault(), M.persist?.(), lt(M);
    const U = K();
    Promise.resolve(o(M)).then((V) => {
      if (!U.aborted) {
        if (Nt(M) && !S) {
          q(U);
          return;
        }
        return Ee(V, M, U);
      }
    }).catch((V) => {
      U.aborted || (q(U), Q(V));
    });
  }, [
    o,
    Ee,
    Q,
    S,
    K,
    q
  ]), Qe = p.useCallback(() => {
    if (oe.current) {
      k({ type: "openDialog" }), _();
      const M = {
        multiple: i,
        types: R
      };
      let U;
      window.showOpenFilePicker(M).then((V) => (U = K(), o(V))).then((V) => {
        if (k({ type: "closeDialog" }), !U.aborted)
          return Ee(V, null, U);
      }).catch((V) => {
        U && q(U), Ru(V) ? (F(V), k({ type: "closeDialog" })) : Cu(V) || Su(V) ? (oe.current = !1, C.current ? (C.current.value = "", C.current.click()) : Q(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : Q(V);
      });
      return;
    }
    C.current && (k({ type: "openDialog" }), _(), C.current.value = "", C.current.click());
  }, [
    k,
    _,
    F,
    y,
    Ee,
    Q,
    R,
    i,
    K,
    q
  ]), Kt = p.useCallback((M) => {
    P.current?.isEqualNode(M.target) && (M.key === " " || M.key === "Enter" || M.keyCode === 32 || M.keyCode === 13) && (M.preventDefault(), Qe());
  }, [P, Qe]), Wt = p.useCallback(() => {
    k({ type: "focus" });
  }, []), Gt = p.useCallback(() => {
    k({ type: "blur" });
  }, []), Tt = p.useCallback(() => {
    E || (yu() ? setTimeout(Qe, 0) : Qe());
  }, [E, Qe]), ee = (M) => n ? null : M, At = (M) => x ? null : ee(M), bt = (M) => j ? null : ee(M), kn = (M) => D ? null : ee(M), lt = (M) => {
    S && M.stopPropagation();
  }, He = p.useMemo(() => ({ refKey: M = "ref", role: U, onKeyDown: V, onFocus: Se, onBlur: Oe, onClick: et, onDragEnter: qt, onDragOver: ce, onDragLeave: he, onDrop: Le, onPaste: yt, ...Fe } = {}) => ({
    onKeyDown: At(je(V, Kt)),
    onFocus: At(je(Se, Wt)),
    onBlur: At(je(Oe, Gt)),
    onClick: ee(je(et, Tt)),
    onDragEnter: bt(je(qt, be)),
    onDragOver: bt(je(ce, me)),
    onDragLeave: bt(je(he, Je)),
    onDrop: bt(je(Le, Ze)),
    onPaste: kn(je(yt, gt)),
    role: typeof U == "string" && U !== "" ? U : "presentation",
    [M]: P,
    ...!n && !x ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Fe
  }), [
    P,
    Kt,
    Wt,
    Gt,
    Tt,
    be,
    me,
    Je,
    Ze,
    gt,
    x,
    j,
    D,
    n
  ]), Ki = p.useCallback((M) => {
    M.stopPropagation();
  }, []), Wi = p.useMemo(() => ({ refKey: M = "ref", onChange: U, onClick: V, ...Se } = {}) => ({
    accept: L,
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
    onChange: ee(je(U, Ze)),
    onClick: ee(je(V, Ki)),
    tabIndex: -1,
    [M]: C,
    ...Se
  }), [
    C,
    t,
    i,
    Ze,
    n
  ]);
  return {
    ...A,
    isFocused: X && !n,
    getRootProps: He,
    getInputProps: Wi,
    rootRef: P,
    inputRef: C,
    open: ee(Qe)
  };
}
function Mu(e, t) {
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
        ...oo,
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
      return { ...oo };
    default:
      return e;
  }
}
function Vr() {
}
function Du(e) {
  const t = e, { webkitRelativePath: n } = e, o = typeof n == "string" && n.length > 0 ? n : `./${e.name}`;
  return typeof t.path != "string" && Object.defineProperty(e, "path", {
    value: o,
    writable: !1,
    configurable: !0
  }), typeof t.relativePath != "string" && Object.defineProperty(e, "relativePath", {
    value: o,
    writable: !1,
    configurable: !0
  }), e;
}
function ku(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? Du(n) : n);
}
const Tu = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, gi = Bt((e, { radius: t, variant: n, acceptColor: o, rejectColor: r }) => {
  const s = e.variantColorResolver({
    color: o || e.primaryColor,
    theme: e,
    variant: n
  }), i = e.variantColorResolver({
    color: r || "red",
    theme: e,
    variant: n
  });
  return { root: {
    "--dropzone-radius": Eo(t),
    "--dropzone-accept-color": s.color,
    "--dropzone-accept-bg": s.background,
    "--dropzone-reject-color": i.color,
    "--dropzone-reject-bg": i.background
  } };
}), Ye = de((e) => {
  const t = Z("Dropzone", Tu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, radius: c, disabled: u, loading: f, multiple: m, maxSize: d, accept: h, children: b, onDropAny: g, onDrop: y, onReject: v, openRef: w, name: E, maxFiles: x, autoFocus: j, activateOnClick: S, activateOnDrag: D, dragEventsBubbling: T, activateOnKeyboard: $, onDragEnter: N, onDragLeave: O, onDragOver: z, onFileDialogCancel: L, onFileDialogOpen: R, preventDropOnDocument: _, useFsAccessApi: F, getFilesFromEvent: P, validator: C, rejectColor: A, acceptColor: k, enablePointerEvents: X, loaderProps: B, inputProps: W, mod: se, attributes: K, ...q } = t, oe = ct({
    name: "Dropzone",
    classes: Lt,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: K,
    vars: a,
    varsResolver: gi
  }), { getRootProps: Y, getInputProps: G, isDragAccept: re, isDragReject: ae, isDragActive: Q, open: be } = hi({
    onDrop: g,
    onDropAccepted: y,
    onDropRejected: v,
    disabled: u || f,
    accept: Array.isArray(h) ? h.reduce((Ze, gt) => ({
      ...Ze,
      [gt]: []
    }), {}) : h,
    multiple: m,
    maxSize: d,
    maxFiles: x,
    autoFocus: j,
    noClick: !S,
    noDrag: !D,
    noDragEventsBubbling: !T,
    noKeyboard: !$,
    onDragEnter: N,
    onDragLeave: O,
    onDragOver: z,
    onFileDialogCancel: L,
    onFileDialogOpen: R,
    preventDropOnDocument: _,
    useFsAccessApi: F,
    validator: C,
    ...P ? { getFilesFromEvent: ku(P) } : null
  });
  rn(w, be);
  const me = Q && re, Je = Q && ae, Ee = !me && !Je;
  return /* @__PURE__ */ l.jsx(Bl, {
    value: {
      accept: me,
      reject: Je,
      idle: Ee
    },
    children: /* @__PURE__ */ l.jsxs(We, {
      ...Y(),
      ...oe("root", { focusable: !0 }),
      ...q,
      mod: [{
        accept: me,
        reject: Je,
        idle: Ee,
        disabled: u,
        loading: f,
        "activate-on-click": S
      }, se],
      children: [
        /* @__PURE__ */ l.jsx(jn, {
          visible: f,
          overlayProps: { radius: c },
          unstyled: i,
          loaderProps: B
        }),
        /* @__PURE__ */ l.jsx("input", {
          ...G(W),
          name: E
        }),
        /* @__PURE__ */ l.jsx("div", {
          ...oe("inner"),
          "data-enable-pointer-events": X || void 0,
          children: b
        })
      ]
    })
  });
});
Ye.classes = Lt;
Ye.varsResolver = gi;
Ye.displayName = "@mantine/dropzone/Dropzone";
Ye.Accept = Hl;
Ye.Idle = Kl;
Ye.Reject = Vl;
const Au = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: gn("max"),
  withinPortal: !0
}, Jo = de((e) => {
  const t = Z("DropzoneFullScreen", Au, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, active: c, onDrop: u, onReject: f, zIndex: m, withinPortal: d, portalProps: h, attributes: b, mod: g, ...y } = t, v = ct({
    name: "DropzoneFullScreen",
    classes: Lt,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: w, resolvedStyles: E } = Co({
    classNames: n,
    styles: s,
    props: t
  }), [x, j] = p.useState(0), [S, { open: D, close: T }] = Ea(!1), $ = (O) => {
    O.dataTransfer?.types.includes("Files") && (j((z) => z + 1), D());
  }, N = () => {
    j((O) => O - 1);
  };
  return p.useEffect(() => {
    x === 0 && T();
  }, [x]), p.useEffect(() => {
    if (c)
      return document.addEventListener("dragenter", $, !1), document.addEventListener("dragleave", N, !1), () => {
        document.removeEventListener("dragenter", $, !1), document.removeEventListener("dragleave", N, !1);
      };
  }, [c]), /* @__PURE__ */ l.jsx(Rn, {
    ...h,
    withinPortal: d,
    children: /* @__PURE__ */ l.jsx(We, {
      ...v("fullScreen", { style: {
        opacity: S ? 1 : 0,
        pointerEvents: S ? "all" : "none",
        zIndex: m
      } }),
      children: /* @__PURE__ */ l.jsx(Ye, {
        activateOnClick: !1,
        ...y,
        classNames: w,
        styles: E,
        unstyled: i,
        className: Lt.dropzone,
        onDrop: (O) => {
          u?.(O), T(), j(0);
        },
        onReject: (O) => {
          f?.(O), T(), j(0);
        }
      })
    })
  });
});
Jo.classes = Lt;
Jo.displayName = "@mantine/dropzone/DropzoneFullScreen";
Ye.FullScreen = Jo;
const Iu = Ye;
function Pn() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function bi(e) {
  return e.layers ?? [];
}
function Nu(e) {
  return e.version ?? 0;
}
class ve extends Error {
  code;
  details;
  /** The HTTP status of the answer, when the caller recorded it. */
  status;
  constructor(t, n, o, r = null) {
    super(n), this.name = "ApiError", this.code = t, this.details = o, this.status = r;
  }
}
async function H(e, t) {
  const n = await fetch(e, t);
  if (n.status === 401)
    throw Pn(), new ve("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new ve(o, r, s, n.status);
  }
  if (n.status !== 204)
    return await n.json();
}
async function nf(e = "", t = 200, n = {}) {
  const o = new URLSearchParams({ limit: String(t) });
  e && o.set("query", e), n.sort && o.set("sort", n.sort), n.templatesOnly && o.set("templatesOnly", "true");
  const r = await H(
    `/api/projects?${o.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: r.projects, unreadable: r.unreadable ?? [] };
}
async function of(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`);
}
function Ou(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function rf(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${Ou(e.id)}?view=gallery`;
}
async function sf(e, t, n, o, r) {
  return H("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function af(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function cf(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function lf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
const mt = /* @__PURE__ */ new Map();
function uf(e, t) {
  t === null ? mt.delete(e) : mt.set(e, t);
}
function df(e) {
  return mt.get(e) ?? null;
}
function Mn(e, t) {
  return e ? `${t}${t.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(e)}` : t;
}
function yi(e, t) {
  return e ? { ...t, pageId: e } : t;
}
async function ff(e) {
  return Vt(`/api/projects/${encodeURIComponent(e)}/pages`, void 0, null);
}
async function pf(e, t, n) {
  return H(`/api/projects/${encodeURIComponent(e)}/pages`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      ...t,
      ...n ? { expectedPages: n } : {},
      actor: { kind: "human", name: "reference UI" }
    })
  });
}
function vi(e, t) {
  const n = ro.get(e);
  if (t && n && t !== n)
    throw new ve("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
}
const ro = /* @__PURE__ */ new Map();
function mf(e, t) {
  t === null ? ro.delete(e) : ro.set(e, t);
}
async function Kr(e, t) {
  const n = await H(Mn(t, `/api/projects/${encodeURIComponent(e)}/document`));
  if (t !== null && n.id !== t)
    throw new ve(
      "pageDocumentMismatch",
      `the document of page ${t} is the document of page ${n.id}`,
      { pageId: t, foundPageId: n.id },
      422
    );
  return n;
}
async function hf(e, t) {
  try {
    return await Kr(e, t);
  } catch (n) {
    if (t !== null && n instanceof ve && n.code === "noSuchPage") return Kr(e, null);
    throw n;
  }
}
async function gf(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function Vt(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw Pn(), new ve("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, i = null;
    try {
      const a = await o.json();
      r = a?.error?.code ?? r, s = a?.error?.message ?? s, i = a?.error?.details ?? null;
    } catch {
    }
    throw new ve(r, s, i, o.status);
  }
  return await o.json();
}
async function bf() {
  return Vt("/api/open-tabs", void 0, { projects: [], active: null });
}
async function yf(e) {
  await Vt("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function vf(e) {
  return (await Vt(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function wf(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return H(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function xf(e, t, n, o, r = !1) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(yi(t, {
        operation: n,
        expectedVersion: o,
        dryRun: r,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
}
async function Ef(e, t, n, o, r) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(yi(t, {
        expectedVersion: r,
        label: n,
        commands: o,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
}
const Rf = ["bar", "column", "line", "area", "pie", "donut", "scatter"], Lu = ["chart", "table", "qr"], Fu = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Cf(e, t, n, o) {
  return vi(e, t), H(
    `/api/projects/${encodeURIComponent(e)}/generated-layers`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...n,
        centered: !0,
        expectedVersion: o,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
async function Sf(e, t, n, o, r) {
  return vi(e, t), H(
    `/api/projects/${encodeURIComponent(e)}/generated-layers/${encodeURIComponent(n)}`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...o,
        expectedVersion: r,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
function jf(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of Lu) {
    const o = t[Fu[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function Pf(e, t) {
  return H(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...t })
  });
}
async function Mf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Df(e, t, n, o = {}) {
  const r = { name: t, scale: n };
  for (const i of [
    "format",
    "quality",
    "pages",
    "print",
    "pdfMode",
    "pageSize",
    "pageIds",
    "expectedPages",
    "separateFiles"
  ])
    o[i] !== void 0 && (r[i] = o[i]);
  const s = mt.get(e);
  return s && o.format !== "pdf" && o.pages === void 0 && o.pageIds === void 0 && (r.pageId = s), H(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function kf() {
  const e = await Vt("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Tf(e) {
  return H(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Af() {
  await H("/api/shutdown", { method: "POST" });
}
async function If() {
  return H("/api/version");
}
async function Nf() {
  return H("/api/agent-access");
}
async function Of() {
  return H("/api/agent-sessions");
}
async function Lf() {
  return H("/api/activity", { cache: "no-store" });
}
function Ff(e, t, n, o) {
  return H(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: o,
    redirect: "error"
  });
}
async function $f() {
  return H("/api/update-status");
}
async function _f(e) {
  return H("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function zf(e, t, n) {
  const o = await fetch(
    Mn(t, `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(n.name)}`),
    {
      method: "POST",
      headers: { "content-type": n.type || "application/octet-stream" },
      body: n
    }
  );
  if (o.status === 401)
    throw Pn(), new ve("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText;
    try {
      const i = await o.json();
      r = i?.error?.code ?? r, s = i?.error?.message ?? s;
    } catch {
    }
    throw new ve(r, s, null);
  }
  return await o.json();
}
const Bf = ["fill", "contain", "cover"], Uf = 8;
function Hf(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function Vf(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const Kf = [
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
], Wf = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function Gf(e) {
  const t = (n) => {
    const o = e[n];
    return typeof o == "number" ? [{ name: n, value: o, kind: "number" }] : [];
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
function qf(e) {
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
async function Yf(e) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function Xf(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function Jf(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function Zf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function Qf(e, t, n = 1, o) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function ep(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function tp() {
  return (await H("/api/fonts")).families;
}
function np(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function op() {
  return (await H(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function rp() {
  const e = await H("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function sp(e) {
  return H(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function ip(e) {
  return H(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function ap() {
  return H("/api/fonts/catalogue");
}
async function cp(e) {
  return H("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function lp(e, t) {
  return Mn(mt.get(e), `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`);
}
async function up(e, t) {
  return URL.createObjectURL(await wi(e, t));
}
function dp(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
function fp(e) {
  return e instanceof ve ? e.status === null ? !0 : e.status < 500 && ![408, 425, 429].includes(e.status) : !1;
}
async function wi(e, t) {
  return await (await Zo(e, t)).blob();
}
async function pp(e, t) {
  const n = await Zo(e), o = await n.blob();
  if (t.hash !== void 0 && n.headers.get("x-assemblash-hash") !== t.hash || o.size !== t.bytes)
    throw new ve("exportReplaced", "another export replaced this file before the download", null);
  return o;
}
async function mp(e, t) {
  const n = await Zo(e, t);
  return { blob: await n.blob(), revision: n.headers.get("x-assemblash-revision") };
}
async function Zo(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw Pn(), new ve("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new ve(o, r, s, n.status);
  }
  return n;
}
function so(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode);
  const s = o?.pageId === void 0 ? mt.get(e) : o.pageId;
  return s && r.set("pageId", s), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function hp(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return H(
    Mn(mt.get(e), `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`)
  );
}
function xi(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && xi(r.children ?? [], r.id, n + 1, o);
  return o;
}
function gp(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function bp(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Wr = 56, yp = 60, $u = 2, _u = 350, Ei = 250, Gr = 240, Ve = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), De = /* @__PURE__ */ new Map(), xe = [], io = /* @__PURE__ */ new Set(), Dn = /* @__PURE__ */ new Set();
let ao = 0, Wn = null, Qo = 0, co = 0, Ri = () => !0, er = () => !1;
function vp(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function wp(e) {
  Ri = e;
}
function xp(e) {
  er = e;
}
function Ep(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function Rp(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, i = e.transform;
  if (n && i && !i.rotation && i.width >= 0 && i.height >= 0 && i.width + i.height > 0) {
    const c = Math.max(i.width, i.height), u = Math.max(i.width, c / 6, 1), f = Math.max(i.height, c / 6, 1), m = Math.max(0, n.x + i.x - (u - i.width) / 2), d = Math.max(0, n.y + i.y - (f - i.height) / 2), h = Math.min(o, m + u), b = Math.min(r, d + f);
    if (h - m >= 1 && b - d >= 1) {
      const g = (w) => Math.round(w * 100) / 100, y = { x: g(m), y: g(d), w: g(h - m), h: g(b - d) }, v = Math.min(4, Wr / Math.max(y.w, y.h));
      return so(t.project, t.version, Number(v.toFixed(4)), { ...s, region: y });
    }
  }
  const a = Math.min(1, Wr / Math.max(o, r, 1));
  return so(t.project, t.version, Number(a.toFixed(4)), s);
}
function qr(e) {
  return Ve.get(e)?.image ?? null;
}
function Cp() {
  Qo = Date.now() + _u, co += 1;
}
function Sp(e = null) {
  for (const [t, n] of Ve) n.project !== e && Ve.delete(t);
  for (const [t, n] of st) n !== e && st.delete(t);
  for (const [t, n] of De) n.project !== e && De.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project !== e && xe.splice(t, 1);
}
async function jp(e) {
  Dn.add(e);
  for (const [t, n] of Ve) n.project === e && Ve.delete(t);
  for (const [t, n] of st) n === e && st.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project === e && xe.splice(t, 1);
  for (const [t, n] of De)
    if (n.project === e) {
      De.delete(t);
      for (const o of n.listeners) o(null);
    }
  await Promise.all([...io].filter((t) => t.project === e).map((t) => t.done));
}
function Pp(e) {
  Dn.delete(e);
}
function zu(e, t, n, o) {
  if (Dn.has(e) || st.has(t))
    return o(null), () => {
    };
  let r = De.get(t);
  r || (r = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, De.set(t, r), xe.push(r)), r.url = n, r.listeners.add(o);
  const s = r;
  return _t(), () => {
    if (s.listeners.delete(o), s.listeners.size > 0 || De.get(t) !== s) return;
    De.delete(t);
    const i = xe.indexOf(s);
    i >= 0 && xe.splice(i, 1);
  };
}
function _t(e = 0) {
  Wn === null && (Wn = setTimeout(() => {
    Wn = null, Bu();
  }, Math.max(e, Qo - Date.now(), 0)));
}
function Bu() {
  if (xe.length !== 0) {
    if (Date.now() < Qo) {
      _t();
      return;
    }
    if (!Ri() || er()) {
      _t(Ei);
      return;
    }
    for (; ao < $u && xe.length > 0; ) {
      const e = xe.shift();
      Uu(e);
    }
  }
}
function Yr(e) {
  xe.push(e), _t(Ei);
}
function Zt(e, t) {
  De.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function Uu(e) {
  const t = Dn.has(e.project) ? null : e.url();
  if (t === null) {
    De.get(e.key) === e && Zt(e, null);
    return;
  }
  ao += 1;
  const n = co;
  let o = null, r = !1;
  const s = (async () => {
    try {
      o = await Hu(await wi(t));
    } catch (a) {
      const c = a instanceof ve ? a.status : null;
      r = c !== null && c >= 400 && c < 500;
    }
  })(), i = { project: e.project, done: s };
  if (io.add(i), await s, io.delete(i), ao -= 1, _t(), De.get(e.key) === e)
    if (o !== null) {
      if (co !== n || er()) {
        Yr(e);
        return;
      }
      Ve.set(e.key, { project: e.project, image: o });
      for (const a of Ve.keys()) {
        if (Ve.size <= Gr) break;
        Ve.delete(a);
      }
      Zt(e, o);
    } else r ? (st.set(e.key, e.project), st.size > Gr && st.clear(), Zt(e, null)) : e.retried ? Zt(e, null) : (e.retried = !0, Yr(e));
}
function Hu(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
let nn = { project: null, document: null };
const lo = /* @__PURE__ */ new Set();
let Ci = null;
function Mp(e, t) {
  if (!(nn.project === e && nn.document === t)) {
    nn = { project: e, document: t };
    for (const n of lo) n();
  }
}
function Dp(e) {
  Ci = e;
}
function Vu(e) {
  return lo.add(e), () => lo.delete(e);
}
const Ku = 192;
function Wu(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${qn(Math.round(e.width))} × ${qn(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Gu(e, t, n) {
  const o = t.canvas;
  for (const r of bi(t)) {
    const s = r;
    if (s.type !== "image" && s.type !== "svg" || s.asset !== n.id || s.visible === !1) continue;
    const i = r.transform;
    if (i.rotation) continue;
    const a = Math.max(0, Math.floor(i.x)), c = Math.max(0, Math.floor(i.y)), u = Math.min(Math.floor(o.width), Math.ceil(i.x + i.width)) - a, f = Math.min(Math.floor(o.height), Math.ceil(i.y + i.height)) - c;
    if (u < 1 || f < 1) continue;
    const m = Math.min(1, Ku / Math.max(u, f)), d = so(e, Nu(t), Number(m.toFixed(4)), {
      only: [r.id],
      region: { x: a, y: c, w: u, h: f },
      encode: "fast"
    }), h = [e, "asset", n.hash, `${o.width}x${o.height}`, JSON.stringify(r)].join(`
`);
    return { url: d, key: h };
  }
  return null;
}
function qu({ project: e, url: t, cacheKey: n, visible: o }) {
  const [r, s] = p.useState(() => qr(n) ?? ""), i = p.useRef({ project: e, url: t });
  return i.current = { project: e, url: t }, p.useEffect(() => {
    const a = qr(n);
    if (s(a ?? ""), !(a || !o || !i.current.url))
      return zu(
        e,
        n,
        () => i.current.project === e ? i.current.url : null,
        (c) => s(c ?? "")
      );
  }, [n, e, o]), t && r ? /* @__PURE__ */ l.jsx("img", { className: "asset-thumb-image", src: r, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Yu() {
  const e = p.useSyncExternalStore(Vu, () => nn);
  Ae();
  const t = p.useRef(null), [n, o] = p.useState(!1);
  p.useEffect(() => {
    const a = t.current;
    if (!a || typeof IntersectionObserver > "u") return;
    const c = new IntersectionObserver((u) => {
      o(u.some((f) => f.isIntersecting));
    });
    return c.observe(a), () => c.disconnect();
  }, []);
  const { project: r, document: s } = e, i = (s?.assets ?? []).filter((a) => a.mediaType.startsWith("image/"));
  return /* @__PURE__ */ l.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ l.jsx(Pe, { component: "h3", className: "add-group-title", children: I("assets.projectTitle") }),
    i.length === 0 || !r || !s ? /* @__PURE__ */ l.jsx("p", { className: "hint asset-empty", children: I("assets.empty") }) : /* @__PURE__ */ l.jsx("div", { className: "asset-grid", children: i.map((a) => {
      const c = Gu(r, s, a), u = c?.url ?? null, f = c?.key ?? [r, "asset", a.hash].join(`
`), m = Wu(a);
      return /* @__PURE__ */ l.jsxs(
        ie,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": a.id,
          title: m,
          "aria-label": I("assets.insert", { name: m }),
          onClick: () => Ci?.(a),
          children: [
            /* @__PURE__ */ l.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${a.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ l.jsx(qu, { project: r, url: u, cacheKey: f, visible: n })
            ] }),
            /* @__PURE__ */ l.jsx("span", { className: "asset-thumb-name", children: m })
          ]
        },
        a.id
      );
    }) })
  ] });
}
const Si = [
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
  { id: "rulers", label: "view.rulers", bindings: [{ keys: "Shift+R", scope: "editor" }] },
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
], Xu = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Ju(e, t) {
  const n = e.split("+"), o = n[n.length - 1] ?? "", r = new Set(n.slice(0, -1).filter((i) => Xu.has(i))), s = o.length === 1 && !/[\p{L}\p{N}\s]/u.test(o);
  return t.key.toLowerCase() === (o === "Space" ? " " : o.toLowerCase()) && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && (t.shiftKey === r.has("Shift") || s && !r.has("Shift"));
}
function kp(e, t) {
  const n = Si.find((o) => o.id === e);
  return n ? n.bindings.filter((o) => Ju(o.keys, t)).map((o) => o.scope) : [];
}
function Zu() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function tr(e) {
  const t = Si.find((n) => n.id === e);
  return Qu(t?.bindings[0]?.keys ?? "");
}
function Qu(e) {
  return e.replace("Mod", Zu() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let ji = null;
function Tp(e) {
  ji = e;
}
const ue = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), Xr = {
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
}, Jr = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, uo = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, ed = {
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
function td() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Ut,
      {
        type: "button",
        className: "brand",
        id: "home-logo",
        "aria-label": "Home",
        title: "Home",
        "data-i18n-attr": "title:home.button;aria-label:home.button",
        children: [
          /* @__PURE__ */ l.jsxs("svg", { className: "brand-mark", viewBox: "0 0 64 64", fill: "none", "aria-hidden": "true", focusable: "false", children: [
            /* @__PURE__ */ l.jsx("path", { d: "M32 6 57 19 32 32 7 19 32 6Z", fill: "#ef3325", opacity: ".28" }),
            /* @__PURE__ */ l.jsx("path", { d: "M32 19 57 32 32 45 7 32l25-13Z", fill: "#ef3325", opacity: ".58" }),
            /* @__PURE__ */ l.jsx("path", { d: "M32 32 57 45 32 58 7 45l25-13Z", fill: "#ef3325" }),
            /* @__PURE__ */ l.jsx("path", { d: "m32 17 10 5.2-10 5.2-10-5.2L32 17Z", fill: "white", opacity: ".94" })
          ] }),
          /* @__PURE__ */ l.jsx("span", { className: "brand-name", children: "Assemblash" })
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(le, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: ue("ph-house") })
  ] });
}
function nd() {
  return Ae(), /* @__PURE__ */ l.jsx(
    le,
    {
      id: "command-palette",
      type: "button",
      size: 36,
      variant: "subtle",
      color: "gray",
      className: "icon-button",
      "aria-label": I("commands.title"),
      title: `${I("commands.title")} (${tr("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: ue("ph-magnifying-glass")
    }
  );
}
function od() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ l.jsx(le, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: ue("ph-plus") }),
      /* @__PURE__ */ l.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ l.jsxs(ie, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: uo, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          ue("ph-plus"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ l.jsx(nd, {}),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ l.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ l.jsxs(ie, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: Jr, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        ue("ph-clock-counter-clockwise"),
        /* @__PURE__ */ l.jsxs("span", { children: [
          /* @__PURE__ */ l.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ l.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx(le, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: ue("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ l.jsx(le, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: ue("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ l.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ l.jsx(le, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: ue("ph-gear-six") }),
      /* @__PURE__ */ l.jsxs(ie, { id: "export", className: "button button-primary export-button", type: "button", styles: Jr, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        ue("ph-export"),
        /* @__PURE__ */ l.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        ue("ph-caret-down")
      ] })
    ] })
  ] });
}
const rd = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function sd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    rd.map((e) => /* @__PURE__ */ l.jsxs(ie, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: Xr, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      ue(e.icon),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ l.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ l.jsxs(ie, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: Xr, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      ue("ph-sidebar-simple"),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function id({ kind: e }) {
  return /* @__PURE__ */ l.jsxs("svg", { className: "shape-glyph", viewBox: "0 0 48 36", fill: "none", "aria-hidden": "true", focusable: "false", children: [
    e === "rect" && /* @__PURE__ */ l.jsx("rect", { className: "shape-glyph-fill", x: "7", y: "5", width: "34", height: "26", rx: "1.5" }),
    e === "ellipse" && /* @__PURE__ */ l.jsx("ellipse", { className: "shape-glyph-fill", cx: "24", cy: "18", rx: "17", ry: "13" }),
    e === "line" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx("path", { d: "M9 28 39 8" }),
      /* @__PURE__ */ l.jsx("circle", { className: "shape-glyph-node", cx: "9", cy: "28", r: "2.5" }),
      /* @__PURE__ */ l.jsx("circle", { className: "shape-glyph-node", cx: "39", cy: "8", r: "2.5" })
    ] }),
    e === "path" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx("path", { className: "shape-glyph-fill", d: "M8 28C10 8 22 6 25 17s11 9 15-8" }),
      /* @__PURE__ */ l.jsx("rect", { className: "shape-glyph-node", x: "5.5", y: "25.5", width: "5", height: "5", rx: "1" }),
      /* @__PURE__ */ l.jsx("rect", { className: "shape-glyph-node", x: "37.5", y: "6.5", width: "5", height: "5", rx: "1" })
    ] })
  ] });
}
const ad = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], cd = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function ld() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ l.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ l.jsx(le, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: ue("ph-x") })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ l.jsx("div", { className: "add-group text-preset-list", children: cd.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ l.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx(Pe, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ l.jsx("div", { className: "shape-row", children: ad.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ l.jsx(id, { kind: e.kind }) }),
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ l.jsx(Yu, {})
    ] }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsxs(
          Iu,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: ed,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && ji?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = I("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              ue("ph-cloud-arrow-up"),
              /* @__PURE__ */ l.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
            ]
          }
        ),
        /* @__PURE__ */ l.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
        /* @__PURE__ */ l.jsxs(ie, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: uo, children: [
          ue("ph-chart-bar"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("span", { className: "add-group-mark", children: ue("ph-layout") }),
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ l.jsxs(ie, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: uo, children: [
        ue("ph-arrow-square-out"),
        /* @__PURE__ */ l.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ l.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function ud() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), o = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(o instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  _e("chrome-brand", e, /* @__PURE__ */ l.jsx(td, {})), _e("chrome-header", t, /* @__PURE__ */ l.jsx(od, {})), _e("chrome-tools", n, /* @__PURE__ */ l.jsx(sd, {})), _e("chrome-add", o, /* @__PURE__ */ l.jsx(ld, {}));
}
let nr = { agents: [], polling: !1, project: [], workspace: [] };
const fo = /* @__PURE__ */ new Set();
let Pi;
function Ap(e) {
  Pi = e;
}
function dd() {
  return Pi;
}
function fd(e) {
  nr = e;
  for (const t of fo) t();
}
function Ip(e) {
  fd({ ...nr, agents: e });
}
function pd(e) {
  return fo.add(e), () => {
    fo.delete(e);
  };
}
function Mi(e) {
  const t = () => nr[e];
  return p.useSyncExternalStore(pd, t, t);
}
function Np() {
  document.getElementById("home-activity-toggle")?.click();
}
let Zr;
function md(e, t) {
  const n = xi(bi(e)), o = n.find(({ layer: u }) => u.id === t);
  if (!o) return null;
  const r = o.layer.transform;
  let s = r.x + r.width / 2, i = r.y + r.height / 2, a = r.rotation ?? 0, c = o.parent;
  for (; c; ) {
    const u = n.find(({ layer: g }) => g.id === c);
    if (!u) return null;
    const f = u.layer.transform, m = f.rotation ?? 0, d = m * Math.PI / 180, h = (s - f.width / 2) * (f.flipHorizontal ? -1 : 1), b = (i - f.height / 2) * (f.flipVertical ? -1 : 1);
    s = f.x + f.width / 2 + h * Math.cos(d) - b * Math.sin(d), i = f.y + f.height / 2 + h * Math.sin(d) + b * Math.cos(d), a = m + (!!f.flipHorizontal != !!f.flipVertical ? -a : a), c = u.parent;
  }
  return { x: s - r.width / 2, y: i - r.height / 2, width: r.width, height: r.height, angle: a };
}
function Op(e, t, n) {
  const o = document.getElementById("overlay");
  if (!o) return;
  window.clearTimeout(Zr);
  const r = () => o.querySelectorAll(".agent-edit, .agent-edit-box").forEach((c) => c.remove());
  if (r(), !e.length) return;
  const s = new Set(e);
  let i = !1;
  function a(c) {
    const u = document.createElement("span");
    if (u.className = "agent-edit", u.setAttribute("aria-hidden", "true"), !i) {
      const f = document.createElement("bdi");
      f.className = "agent-edit-label", f.textContent = t || I("activity.agent"), u.append(f), i = !0;
    }
    c.append(u);
  }
  for (const c of o.querySelectorAll(".layer-hitbox"))
    s.delete(c.dataset.id ?? "") && a(c);
  for (const c of s) {
    const u = md(n, c);
    if (!u) continue;
    const f = document.createElement("div");
    f.className = "agent-edit-box", f.dataset.id = c, f.style.left = `${u.x * 100 / n.canvas.width}%`, f.style.top = `${u.y * 100 / n.canvas.height}%`, f.style.width = `${u.width * 100 / n.canvas.width}%`, f.style.height = `${u.height * 100 / n.canvas.height}%`, f.style.transform = `rotate(${u.angle}deg)`, o.append(f), a(f);
  }
  i && (Zr = window.setTimeout(r, 3e3));
}
let zt = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: I("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, po = "ph-check-circle", mo = "save.allChangesSaved";
const ho = /* @__PURE__ */ new Set();
function Xe(e) {
  zt = { ...zt, ...e };
  for (const t of ho) t();
}
function hd(e) {
  return ho.add(e), () => {
    ho.delete(e);
  };
}
function or() {
  return p.useSyncExternalStore(hd, () => zt);
}
function gd() {
  Ae();
  const [e, t] = p.useState({ icon: po, key: mo });
  return p.useEffect(() => (go = t, t({ icon: po, key: mo }), () => {
    go = null;
  }), []), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, title: I(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("span", { className: "save-text", children: I(e.key) })
  ] });
}
let go = null;
function bd({ onConsent: e, onDismiss: t }) {
  Ae();
  const n = or(), o = n.banner, r = Mi("polling");
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ l.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": I("updates.consentLabel"),
          children: [
            /* @__PURE__ */ l.jsx(Pe, { className: "notice-text", children: I("updates.consentQuestion") }),
            /* @__PURE__ */ l.jsxs(na, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(
                ie,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: I("updates.checkButton")
                }
              ),
              /* @__PURE__ */ l.jsx(
                ie,
                {
                  id: "consent-off",
                  className: "button button-quiet",
                  type: "button",
                  variant: "subtle",
                  onClick: () => e("off"),
                  children: I("updates.dontCheckButton")
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ l.jsxs(
        "section",
        {
          id: "update-banner",
          className: "notice-bar update float-surface",
          hidden: !o,
          "aria-label": I("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx(Pe, { id: "update-banner-text", className: "notice-text", "data-version": o?.version ?? "", children: o?.text ?? "" }),
            o?.notesUrl ? /* @__PURE__ */ l.jsx(un, { id: "update-banner-link", href: o.notesUrl, target: "_blank", rel: "noopener noreferrer", children: I("updates.releaseNotes") }) : /* @__PURE__ */ l.jsx(un, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: I("updates.releaseNotes") }),
            /* @__PURE__ */ l.jsx(
              le,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: I("updates.dismiss"),
                "aria-label": I("updates.dismissShort"),
                onClick: () => o && t(o.version),
                children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "status-line", hidden: !n.message && !r, children: [
      r && /* @__PURE__ */ l.jsxs("span", { id: "activity-polling", role: "status", title: I("activity.fallback"), children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }),
        I("activity.polling")
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "status", "data-kind": n.kind, "aria-live": "polite", title: n.message, children: n.message })
    ] })
  ] });
}
function yd() {
  Ae();
  const e = or().agents, t = Mi("agents"), n = t.find((s) => s.tool) ?? t[0], o = e ? ia("agents.connected", e) : "", r = [I("activity.tab"), o, ...t.map(({ name: s, tool: i }) => i ? `${s} · ${i}` : s)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ l.jsx(
    Ut,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: r,
      "aria-label": r,
      onClick: () => dd().open(),
      children: e ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("i", { className: `ph ${n?.tool ? "ph-pulse" : "ph-robot"}`, "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx("span", { className: "agents-count", "aria-hidden": "true", children: e }),
        n && /* @__PURE__ */ l.jsx("bdi", { className: "agent-name", children: n.name }),
        n?.tool && /* @__PURE__ */ l.jsx("bdi", { className: "agent-tool", children: n.tool }),
        /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: o })
      ] }) : null
    }
  );
}
function vd() {
  Ae();
  const e = or().dimensions;
  return /* @__PURE__ */ l.jsx("span", { id: "document-dimensions", children: e ?? I("projects.noneOpen") });
}
function Lp(e, t, n) {
  _e(
    "status-chrome",
    e,
    /* @__PURE__ */ l.jsx(bd, { onConsent: t, onDismiss: n })
  );
}
function Fp(e) {
  _e("agent-indicator", e, /* @__PURE__ */ l.jsx(yd, {}));
}
function $p(e, t = "info") {
  Xe({ message: e, kind: t });
}
function _p(e) {
  Xe({ kind: e });
}
function zp() {
  return zt.kind;
}
function Bp(e) {
  Xe({ dimensions: e });
}
function Up(e) {
  Xe({ defaultPack: e });
}
function Hp(e) {
  Xe({ fontCount: e });
}
function Vp(e) {
  Xe({ update: e });
}
function Kp(e) {
  zt.agents !== e && Xe({ agents: e });
}
function Wp(e) {
  Xe({ consentVisible: e });
}
function Gp(e) {
  Xe({ banner: e });
}
function qp(e, t) {
  po = e, mo = t, go?.({ icon: e, key: t });
}
function wd(e) {
  _e("save-indicator", e, /* @__PURE__ */ l.jsx(gd, {}));
}
const bo = /* @__PURE__ */ new Map();
function rr(e) {
  const t = bo.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function sr(e, t) {
  try {
    window.localStorage.setItem(e, t), bo.delete(e);
  } catch {
    bo.set(e, t);
  }
}
const Di = (e) => `assemblash-layout-v1-${e}`, Yp = (e) => rr(Di(e)), Xp = (e, t) => sr(Di(e), t);
function ki(e) {
  return e ? e.pages.length > 1 || e.pages.length === 1 && e.pages[0].pageId !== e.root : !1;
}
function Jp(e, t) {
  if (!e || !ki(e)) return null;
  const n = e.pages.map((o) => o.pageId);
  return t && n.includes(t) ? t : n.includes(e.root) ? e.root : n[0] ?? null;
}
function Zp(e, t) {
  return ki(e) || e.root !== t ? t : null;
}
function Qp(e, t) {
  if (!e) return 0;
  const n = e.pages.findIndex((o) => o.pageId === (t ?? e.root));
  return n < 0 ? 0 : n;
}
function em(e, t) {
  const n = e.pages.map((r) => r.pageId), o = n.indexOf(t);
  return o < 0 ? null : n[o + 1] ?? n[o - 1] ?? null;
}
function tm(e, t, n, o, r) {
  const s = (r === null || r === e) && t.join(`
`) !== n.join(`
`);
  if (!s && r !== null && n.includes(r)) return { page: r, list: s };
  const i = s ? n.find((u) => !t.includes(u)) : void 0;
  if (i !== void 0) return { page: i, list: s };
  if (n.includes(o)) return { page: o, list: s };
  const a = t.indexOf(o);
  return { page: t.slice(a + 1).find((u) => n.includes(u)) ?? t.slice(0, Math.max(0, a)).reverse().find((u) => n.includes(u)) ?? e, list: s };
}
class nm {
  sequence = 0;
  projects = /* @__PURE__ */ new Map();
  /** A read starts. Call the result one time, when it ended: with an answer, whether to use it. */
  start(t) {
    const n = ++this.sequence, o = this.projects.get(t) ?? { running: 0, last: 0 };
    return this.projects.set(t, o), o.running += 1, (r) => (o.running -= 1, this.projects.get(t) !== o ? !1 : r && n > o.last ? (o.last = n, !0) : (o.last === 0 && o.running === 0 && this.projects.delete(t), !1));
  }
  /** The project is closed or gone. */
  release(t) {
    this.projects.delete(t);
  }
  get size() {
    return this.projects.size;
  }
}
const Ti = "assemblash-active-page-v1";
function Ai() {
  try {
    const e = JSON.parse(rr(Ti) ?? "{}");
    if (e && typeof e == "object" && !Array.isArray(e))
      return Object.fromEntries(
        Object.entries(e).filter((t) => typeof t[1] == "string")
      );
  } catch {
  }
  return {};
}
function om(e) {
  return Ai()[e] ?? null;
}
function rm(e, t) {
  const n = Ai();
  t === null ? delete n[e] : n[e] = t, sr(Ti, JSON.stringify(n));
}
let Et = { index: 0, count: 1, busy: !1, open: !1 };
const yo = /* @__PURE__ */ new Set();
let Ii = null;
function xd() {
  return Et;
}
function sm(e) {
  if (!(e.index === Et.index && e.count === Et.count && e.busy === Et.busy && e.open === Et.open)) {
    Et = e;
    for (const t of yo) t();
  }
}
function Ed(e) {
  return yo.add(e), () => {
    yo.delete(e);
  };
}
function im(e) {
  Ii = e;
}
function tt(e) {
  Ii?.[e]();
}
const Qr = 72, Rd = 76;
function am(e, t, n, o, r = 0) {
  const s = (m) => r > 0 ? Math.round(m * r) / r : m, i = Math.max(0, e.findIndex((m) => m.pageId === t)), a = (m) => m === i ? n : { width: e[m].width * o, height: e[m].height * o }, c = e.map((m, d) => ({ pageId: m.pageId, index: d, x: 0, y: 0, ...a(d) }));
  for (let m = i + 1; m < c.length; m += 1) {
    const d = c[m - 1];
    c[m].y = s(d.y + d.height + Qr);
  }
  for (let m = i - 1; m >= 0; m -= 1)
    c[m].y = s(c[m + 1].y - Qr - c[m].height);
  for (const m of c) m.x = s((n.width - m.width) / 2);
  const u = c[c.length - 1], f = (u ? u.y + u.height : n.height) + 20;
  return c.length <= 1 ? { slots: c, extents: { top: 0, bottom: 0, side: 0 }, addY: f } : {
    slots: c,
    addY: f,
    extents: {
      top: Math.max(0, -c[0].y),
      bottom: Math.max(0, u.y + u.height - n.height) + Rd,
      side: Math.max(0, ...c.map((m) => -m.x))
    }
  };
}
const Ni = ["top", "right", "bottom", "left"], Cd = 56, Sd = 5;
function jd(e) {
  const t = 10 ** Math.floor(Math.log10(e) + 1e-9), n = Math.round(e / t);
  return (n < 2 ? 2 : n < 5 ? 5 : 10) * t;
}
function Oi(e) {
  if (!Number.isFinite(e) || e <= 0) return { major: 100, minor: 10 };
  let t = 1;
  for (; t * e < Cd && t < 1e9; ) t = jd(t);
  const n = [10, 5, 2, 1].find((o) => t % o === 0 && t / o * e >= Sd) ?? 1;
  return { major: t, minor: t / n };
}
function Pd(e, t, n) {
  if (![e, t, n].every(Number.isFinite) || n <= 0 || t <= 0) return [];
  const { major: o, minor: r } = Oi(n), s = Math.round(o / r), i = r * n, a = [], c = Math.floor(-e / (o * n)) * s, u = Math.floor((t - e) / i + 1e-9);
  for (let f = c; f <= u; f += 1) {
    const m = f * r;
    a.push({ value: m + 0, at: e + m * n, major: f % s === 0 });
  }
  return a;
}
function es(e, t, n, o, r) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const s = Math.max(0, -e / n), i = Math.min(o, (t - e) / n);
  if (s >= i) return null;
  if (r && r.from <= s && r.to >= i && r.to <= o && (r.to - r.from) * n <= 3 * t) return r;
  const a = t / 2 / n;
  return { from: Math.max(0, Math.floor(s - a)), to: Math.min(o, Math.ceil(i + a)) };
}
function ts({ from: e, to: t }, n, o) {
  const r = [];
  if (!Number.isFinite(o) || o <= 0) return r;
  for (let s = Math.max(1, Math.ceil(e / o)); s * o <= t && s * o < n; s += 1) r.push(s * o);
  return r;
}
function Li(e) {
  const t = Ni.map((n) => e?.[n] ?? 0);
  return t.every((n) => Number.isFinite(n) && n >= 0) && t.some((n) => n > 0);
}
function Fi(e) {
  return { top: e.top ?? 0, right: e.right ?? 0, bottom: e.bottom ?? 0, left: e.left ?? 0 };
}
function Md(e) {
  if (!Li(e.margins)) return null;
  const t = Fi(e.margins);
  return t.left + t.right < e.width && t.top + t.bottom < e.height ? t : null;
}
function Dd(e) {
  return Li(e.bleed) ? Fi(e.bleed) : null;
}
function kd(e) {
  const t = typeof e == "string" ? /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i.exec(e) : null;
  if (!t) return !1;
  const [n, o, r, s] = t.slice(1).map((i) => parseInt(i ?? "ff", 16));
  return s > 127 && 0.299 * n + 0.587 * o + 0.114 * r < 110;
}
function cm(e) {
  const t = (n) => e ? String(e[n] ?? 0) : "";
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
function lm(e) {
  if (Ni.every((n) => e[n].trim() === "")) return null;
  const t = (n) => Number(e[n].trim() || "0");
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
const $i = "assemblash-overlays-v1", ns = { rulers: !1, grid: !1, margins: !0, bleed: !0 };
function Td() {
  try {
    const e = JSON.parse(rr($i) ?? "{}"), t = e && typeof e == "object" ? e : {}, n = (o) => typeof t[o] == "boolean" ? t[o] : ns[o];
    return { rulers: n("rulers"), grid: n("grid"), margins: n("margins"), bleed: n("bleed") };
  } catch {
    return ns;
  }
}
let fn = null;
const vo = /* @__PURE__ */ new Set();
function ir() {
  return fn ??= Td(), fn;
}
function Ad(e) {
  const t = ir();
  fn = { ...t, [e]: !t[e] }, sr($i, JSON.stringify(fn));
  for (const n of vo) n();
}
function Id(e) {
  return vo.add(e), () => {
    vo.delete(e);
  };
}
const It = 20, Nd = 6, Rt = "http://www.w3.org/2000/svg";
class os {
  constructor(t, n) {
    this.vertical = n, this.svg.setAttribute("class", `ruler ruler-${n ? "left" : "top"}`), this.page.setAttribute("class", "ruler-page"), this.lines.setAttribute("class", "ruler-lines"), this.svg.append(this.page, this.lines), t.append(this.svg);
  }
  vertical;
  svg = document.createElementNS(Rt, "svg");
  page = document.createElementNS(Rt, "rect");
  lines = document.createElementNS(Rt, "path");
  numbers = [];
  draw(t, n, o, r) {
    this.svg.style[this.vertical ? "height" : "width"] = `${o}px`;
    const s = Math.min(o, Math.max(0, t)), i = Math.min(o, Math.max(0, t + r * n));
    this.page.setAttribute(this.vertical ? "y" : "x", String(s)), this.page.setAttribute(this.vertical ? "height" : "width", String(i - s)), this.page.setAttribute(this.vertical ? "width" : "height", String(It));
    let a = "", c = 0;
    for (const { value: u, at: f, major: m } of Pd(t, o, n)) {
      const d = Math.round(f * 100) / 100 + 0.5, h = m ? 0 : It - 6;
      if (a += this.vertical ? `M${h} ${d}H${It}` : `M${d} ${h}V${It}`, !m) continue;
      const b = qn(u);
      if (d + 3 < It || d + 3 + b.length * Nd > o) continue;
      const g = this.numbers[c] ?? this.addNumber();
      c += 1, g.textContent !== b && (g.textContent = b), g.dataset.value = String(u), g.setAttribute("transform", this.vertical ? `translate(9 ${d + 3}) rotate(-90)` : `translate(${d + 3} 9)`);
    }
    this.lines.setAttribute("d", a);
    for (const u of this.numbers.splice(c)) u.remove();
  }
  addNumber() {
    const t = document.createElementNS(Rt, "text");
    return this.vertical && t.setAttribute("text-anchor", "end"), this.svg.append(t), this.numbers.push(t), t;
  }
}
class um {
  /** `rulers` lies over the stage viewport. `marks` is a child of the canvas element. */
  constructor(t, n) {
    this.rulers = t, this.marks = n, this.top = new os(t, !1), this.left = new os(t, !0), this.grid.setAttribute("class", "page-grid"), this.grid.setAttribute("preserveAspectRatio", "none"), this.gridPath.setAttribute("vector-effect", "non-scaling-stroke"), this.grid.append(this.gridPath), this.margins.className = "page-line page-margins", this.trim.className = "page-line page-trim", this.bleed.className = "page-line page-bleed", n.append(this.grid, this.bleed, this.trim, this.margins);
  }
  rulers;
  marks;
  top;
  left;
  margins = document.createElement("div");
  trim = document.createElement("div");
  bleed = document.createElement("div");
  grid = document.createElementNS(Rt, "svg");
  gridPath = document.createElementNS(Rt, "path");
  shown = null;
  gridShown = null;
  draw(t, n) {
    const o = ir();
    if (this.rulers.hidden = !o.rulers, o.rulers && (this.top.draw(n.x, n.scale, n.width, t.width), this.left.draw(n.y, n.scale, n.height, t.height)), this.drawGrid(t, n, o.grid), this.shown?.canvas === t && this.shown.switches === o) return;
    this.shown = { canvas: t, switches: o }, this.marks.dataset.paper = kd(t.background) ? "dark" : "light";
    const r = o.margins ? Md(t) : null, s = o.bleed ? Dd(t) : null;
    this.place(this.margins, t, r, 1), this.place(this.trim, t, s && { top: 0, right: 0, bottom: 0, left: 0 }, 1), this.place(this.bleed, t, s, -1);
  }
  /** Draws the grid again when the step changes or the view leaves the part that has lines. */
  drawGrid(t, n, o) {
    const r = this.gridShown?.canvas === t ? this.gridShown : null, s = o ? es(n.x, n.width, n.scale, t.width, r?.x ?? null) : null, i = o ? es(n.y, n.height, n.scale, t.height, r?.y ?? null) : null;
    if (this.grid.toggleAttribute("hidden", !s || !i), !s || !i) return;
    const { major: a } = Oi(n.scale);
    if (r?.x === s && r.y === i && r.major === a) return;
    this.gridShown = { canvas: t, major: a, x: s, y: i };
    const c = s.to - s.from, u = i.to - i.from;
    this.grid.setAttribute("viewBox", `${s.from} ${i.from} ${c} ${u}`), this.grid.style.left = `${s.from / t.width * 100}%`, this.grid.style.top = `${i.from / t.height * 100}%`, this.grid.style.width = `${c / t.width * 100}%`, this.grid.style.height = `${u / t.height * 100}%`, this.grid.dataset.step = String(a), this.gridPath.setAttribute(
      "d",
      ts(s, t.width, a).map((f) => `M${f} ${i.from}V${i.to}`).join("") + ts(i, t.height, a).map((f) => `M${s.from} ${f}H${s.to}`).join("")
    );
  }
  /** Places a box `sides` from the page edges: inwards with `way` 1, outwards with -1. */
  place(t, n, o, r) {
    if (t.hidden = !o, !o) return;
    const s = (i, a) => `${r * i / a * 100}%`;
    t.style.inset = [
      s(o.top, n.height),
      s(o.right, n.width),
      s(o.bottom, n.height),
      s(o.left, n.width)
    ].join(" ");
  }
}
const fe = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Od() {
  return Ae(), /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": I("canvas.label"), children: [
    /* @__PURE__ */ l.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-marks", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("div", { id: "overlay" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-stack" })
  ] }) });
}
let _i = !1;
const wo = /* @__PURE__ */ new Set();
function dm(e) {
  _i = e;
  for (const t of wo) t();
}
function Ld(e) {
  return wo.add(e), () => {
    wo.delete(e);
  };
}
function Fd() {
  Ae();
  const e = p.useSyncExternalStore(Ed, xd), t = e.index >= e.count - 1, n = e.busy || !e.open;
  return /* @__PURE__ */ l.jsxs("div", { className: "page-controls", role: "group", "aria-label": I("pages.label"), children: [
    /* @__PURE__ */ l.jsx(
      le,
      {
        id: "page-previous",
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        disabled: n || e.index === 0,
        onClick: () => tt("previous"),
        title: I("pages.previous"),
        "aria-label": I("pages.previous"),
        children: fe("ph-caret-up")
      }
    ),
    /* @__PURE__ */ l.jsx(
      "span",
      {
        id: "page-indicator",
        className: "page-indicator",
        "aria-live": "polite",
        title: I("pages.shown", { index: e.index + 1, count: e.count }),
        children: I("pages.position", { index: e.index + 1, count: e.count })
      }
    ),
    /* @__PURE__ */ l.jsx(
      le,
      {
        id: "page-next",
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        disabled: n || t,
        onClick: () => tt("next"),
        title: I("pages.next"),
        "aria-label": I("pages.next"),
        children: fe("ph-caret-down")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ie,
      {
        id: "page-add",
        type: "button",
        variant: "subtle",
        color: "gray",
        disabled: n,
        onClick: () => tt("add"),
        title: I("pages.addTitle"),
        leftSection: fe("ph-plus"),
        children: I("pages.add")
      }
    ),
    /* @__PURE__ */ l.jsxs(J, { position: "top-end", shadow: "md", withinPortal: !0, children: [
      /* @__PURE__ */ l.jsx(J.Target, { children: /* @__PURE__ */ l.jsx(
        le,
        {
          id: "page-menu",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          disabled: n,
          title: I("pages.more"),
          "aria-label": I("pages.more"),
          children: fe("ph-dots-three")
        }
      ) }),
      /* @__PURE__ */ l.jsxs(J.Dropdown, { children: [
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: fe("ph-copy"), onClick: () => tt("duplicate"), children: I("pages.duplicate") }),
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: fe("ph-images"), onClick: () => tt("addImages"), children: I("pages.addImages") }),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: fe("ph-arrow-up"),
            disabled: e.index === 0,
            onClick: () => tt("moveUp"),
            children: I("pages.moveUp")
          }
        ),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: fe("ph-arrow-down"),
            disabled: t,
            onClick: () => tt("moveDown"),
            children: I("pages.moveDown")
          }
        ),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: fe("ph-trash"),
            color: "red",
            disabled: e.count <= 1,
            onClick: () => tt("remove"),
            children: I("pages.remove")
          }
        )
      ] })
    ] })
  ] });
}
const $d = [
  { name: "rulers", label: "view.rulers", icon: "ph-ruler" },
  { name: "grid", label: "view.grid", icon: "ph-grid-four" },
  { name: "margins", label: "view.margins", icon: "ph-selection" },
  { name: "bleed", label: "view.bleed", icon: "ph-crop" }
];
function _d() {
  Ae();
  const e = p.useSyncExternalStore(Id, ir);
  return /* @__PURE__ */ l.jsxs(J, { id: "view-menu", position: "top-end", shadow: "md", withinPortal: !0, closeOnItemClick: !1, children: [
    /* @__PURE__ */ l.jsx(J.Target, { children: /* @__PURE__ */ l.jsx(
      le,
      {
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        title: I("view.menu"),
        "aria-label": I("view.menu"),
        children: fe("ph-ruler")
      }
    ) }),
    /* @__PURE__ */ l.jsx(J.Dropdown, { children: $d.map(({ name: t, label: n }) => /* @__PURE__ */ l.jsx(
      J.Item,
      {
        role: "menuitemcheckbox",
        "aria-checked": e[t],
        "data-overlay": t,
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-check", "aria-hidden": "true", style: { opacity: e[t] ? 1 : 0 } }),
        rightSection: t === "rulers" ? /* @__PURE__ */ l.jsx(Sn, { size: "xs", children: tr("rulers") }) : void 0,
        onClick: () => Ad(t),
        children: I(n)
      },
      t
    )) })
  ] });
}
function zd() {
  Ae();
  const e = p.useSyncExternalStore(Ld, () => _i), t = `${I(e ? "panels.showAll" : "panels.hideAll")} (${tr("panels.toggle")})`;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": I("canvas.zoomLabel"), children: [
      /* @__PURE__ */ l.jsxs(
        ie,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: I("editor.canvasSizeBackground"),
          "aria-label": I("editor.canvasSizeBackground"),
          children: [
            fe("ph-frame-corners"),
            /* @__PURE__ */ l.jsx(vd, {})
          ]
        }
      ),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: I("canvas.zoomOut"), "aria-label": I("canvas.zoomOut"), children: fe("ph-minus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-value", type: "button", title: I("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: I("canvas.zoomFit") }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: I("canvas.zoomIn"), "aria-label": I("canvas.zoomIn"), children: fe("ph-plus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-100", type: "button", title: I("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: I("canvas.zoomFitButton"), "aria-label": I("canvas.zoomFitButton"), children: fe("ph-corners-out") }),
      /* @__PURE__ */ l.jsx(_d, {}),
      /* @__PURE__ */ l.jsx(
        le,
        {
          id: "panels-toggle",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          "aria-pressed": e,
          title: t,
          "aria-label": t,
          children: fe(e ? "ph-eye-slash" : "ph-eye")
        }
      ),
      /* @__PURE__ */ l.jsx(Fd, {})
    ] }),
    /* @__PURE__ */ l.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      fe("ph-hand-grabbing"),
      /* @__PURE__ */ l.jsx("span", { children: I("canvas.panHint") })
    ] })
  ] });
}
function Bd(e) {
  _e("canvas-surface", e, /* @__PURE__ */ l.jsx(Od, {}));
}
function Ud(e) {
  _e("canvas-controls", e, /* @__PURE__ */ l.jsx(zd, {}));
}
const Hd = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], Vd = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let pn = !1, xo = null;
function fm(e) {
  pn = e, xo?.(e);
}
function pm() {
  return pn;
}
function Kd() {
  Ae();
  const [e, t] = p.useState(pn);
  return p.useEffect(() => (xo = t, t(pn), () => {
    xo = null;
  }), []), /* @__PURE__ */ l.jsxs(oa, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "strong", children: I("position.title") }),
      /* @__PURE__ */ l.jsx(le, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: I("position.close"), "aria-label": I("position.close"), children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: I("position.alignCanvas") }),
      /* @__PURE__ */ l.jsx("div", { className: "anchor-grid", children: Hd.map(([n, o, r]) => /* @__PURE__ */ l.jsx(
        le,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: I(r),
          "aria-label": I(r),
          children: /* @__PURE__ */ l.jsx("i", { className: `ph ${o}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: I("position.alignSelection") }),
      /* @__PURE__ */ l.jsx("div", { className: "popover-actions", children: Vd.map(([n, o]) => /* @__PURE__ */ l.jsx(ie, { type: "button", variant: "default", "data-layout": n, children: I(o) }, n)) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: I("position.distribute") }),
      /* @__PURE__ */ l.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ l.jsxs(ie, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          I("position.horizontal")
        ] }),
        /* @__PURE__ */ l.jsxs(ie, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          I("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: I("position.size") }),
      /* @__PURE__ */ l.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function Wd(e) {
  _e("position-popover", e, /* @__PURE__ */ l.jsx(Kd, {}));
}
const zi = document.getElementById("mantine-root");
if (!(zi instanceof HTMLElement)) throw new Error("Missing Mantine root");
const Bi = document.getElementById("canvas-surface-root");
if (!(Bi instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Ui = document.getElementById("canvas-controls-root");
if (!(Ui instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const Hi = document.getElementById("position-popover-root");
if (!(Hi instanceof HTMLElement)) throw new Error("Missing position popover mount");
ra(zi);
sa(() => {
  ud(), Bd(Bi), Ud(Ui), Wd(Hi);
});
const Vi = document.getElementById("save-state");
if (!(Vi instanceof HTMLElement)) throw new Error("Missing save indicator mount");
wd(Vi);
import("./chunk-app.js");
export {
  np as $,
  zs as A,
  Vc as B,
  tf as C,
  Gc as D,
  Xc as E,
  _o as F,
  Sr as G,
  Er as H,
  ks as I,
  yl as J,
  Ds as K,
  on as L,
  pa as M,
  Nf as N,
  Rn as O,
  pe as P,
  ve as Q,
  Il as R,
  lp as S,
  Nu as T,
  ep as U,
  ki as V,
  so as W,
  ff as X,
  Df as Y,
  pp as Z,
  wi as _,
  ht as a,
  xf as a$,
  rp as a0,
  ap as a1,
  op as a2,
  cp as a3,
  Up as a4,
  ip as a5,
  sp as a6,
  Rf as a7,
  Ff as a8,
  Ni as a9,
  nf as aA,
  up as aB,
  J as aC,
  or as aD,
  Yp as aE,
  Xp as aF,
  bf as aG,
  If as aH,
  _p as aI,
  zp as aJ,
  Lp as aK,
  Fp as aL,
  sr as aM,
  fp as aN,
  mp as aO,
  um as aP,
  Id as aQ,
  pm as aR,
  kp as aS,
  Ad as aT,
  Ap as aU,
  qp as aV,
  Hp as aW,
  _f as aX,
  ir as aY,
  sf as aZ,
  $p as a_,
  cm as aa,
  lm as ab,
  $f as ac,
  Zf as ad,
  zf as ae,
  Qf as af,
  Jf as ag,
  Ou as ah,
  Si as ai,
  Sn as aj,
  Qu as ak,
  dd as al,
  Mi as am,
  xi as an,
  bi as ao,
  gp as ap,
  bp as aq,
  vp as ar,
  Ep as as,
  qr as at,
  zu as au,
  Hf as av,
  Rp as aw,
  Kf as ax,
  Wf as ay,
  rf as az,
  Yd as b,
  Kp as b$,
  dm as b0,
  tr as b1,
  Ef as b2,
  rr as b3,
  Kr as b4,
  Op as b5,
  Vp as b6,
  Wp as b7,
  Gp as b8,
  nm as b9,
  vf as bA,
  am as bB,
  Dd as bC,
  wp as bD,
  xp as bE,
  hf as bF,
  rm as bG,
  im as bH,
  Cp as bI,
  Sp as bJ,
  yp as bK,
  Bf as bL,
  Uf as bM,
  Xf as bN,
  fm as bO,
  Tf as bP,
  tm as bQ,
  Tp as bR,
  Dp as bS,
  Cf as bT,
  $d as bU,
  cf as bV,
  md as bW,
  Pf as bX,
  Np as bY,
  Lf as bZ,
  Of as b_,
  mf as ba,
  Jp as bb,
  df as bc,
  om as bd,
  uf as be,
  Zp as bf,
  Mp as bg,
  Bp as bh,
  jf as bi,
  Vf as bj,
  fd as bk,
  sm as bl,
  Qp as bm,
  Pp as bn,
  dp as bo,
  Gf as bp,
  Yf as bq,
  wf as br,
  gf as bs,
  of as bt,
  yf as bu,
  pf as bv,
  kf as bw,
  hp as bx,
  qf as by,
  jp as bz,
  Po as c,
  Af as c0,
  tp as c1,
  af as c2,
  Ip as c3,
  em as c4,
  Sf as c5,
  Mf as c6,
  Wu as c7,
  lf as c8,
  ma as d,
  St as e,
  Mo as f,
  gn as g,
  Ht as h,
  jo as i,
  ja as j,
  Us as k,
  rn as l,
  xa as m,
  la as n,
  js as o,
  ot as p,
  Xd as q,
  Jd as r,
  Kc as s,
  dl as t,
  Ge as u,
  sl as v,
  ml as w,
  Qd as x,
  ef as y,
  Zd as z
};
