import { r as f, p as Vr, R as Xo, q as Kr, t as Wr, j as l, f as fe, u as Z, a as mt, B as at, v as un, c as dn, w as go, x as st, y as Ii, z as Hn, C as Gr, D as yo, i as qr, d as jt, e as bo, b as Yr, E as Ni, T as Pe, F as fn, L as Oi, H as vo, U as _t, I as Li, n as Ue, o as ie, m as $e, A as ue, G as Fi, P as $i, s as _i, J as zi } from "./chunk-mantine-root.js";
import { t as L, formatNumber as Jo, formatCount as Bi } from "./i18n.js";
function xo(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== f.Fragment : !1;
}
function wo(e) {
  const t = f.createContext(null);
  return [t, () => {
    const o = f.use(t);
    if (o === null) throw new Error(e);
    return o;
  }];
}
function en(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function Zo(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Qo(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Ui(e, t, n) {
  return en(e, n) === en(t, n);
}
function Eo({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: i }) {
  return (a) => {
    n?.(a);
    const c = Array.from(en(a.currentTarget, e)?.querySelectorAll(t) || []).filter((y) => Ui(a.currentTarget, y, e)), u = c.findIndex((y) => a.currentTarget === y), p = Qo(u, c, o), m = Zo(u, c, o), d = s === "rtl" ? m : p, h = s === "rtl" ? p : m;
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
        i === "vertical" && (a.stopPropagation(), a.preventDefault(), c[p].focus(), r && c[p].click());
        break;
      case "Home":
        a.stopPropagation(), a.preventDefault(), c[Qo(-1, c, !1)]?.focus();
        break;
      case "End":
        a.stopPropagation(), a.preventDefault(), c[Zo(c.length, c, !1)]?.focus();
    }
  };
}
const Hi = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function pn(e) {
  return Hi[e];
}
const Vi = () => {
};
function Ki(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Vi : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ne(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function Wi(e, t, n) {
  return n ? Array.from(en(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function er(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
const Gi = ["mousedown", "touchstart"];
function qi(e, t, n, o = !0, r = !1) {
  const s = f.useRef(null), i = t || Gi, a = f.useEffectEvent((u) => {
    const { target: p } = u ?? {};
    if (!document.body.contains(p) && p?.tagName !== "HTML") return;
    const m = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !m.includes(d)) && e(u) : s.current && !m.includes(s.current) && e(u);
  }), c = i.join(",");
  return f.useEffect(() => {
    if (!o) return;
    const u = c.split(",");
    return u.forEach((p) => document.addEventListener(p, a, r)), () => {
      u.forEach((p) => document.removeEventListener(p, a, r));
    };
  }, [
    c,
    o,
    r
  ]), s;
}
function Yi({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = f.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Vr(() => {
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
const Xi = /input|select|textarea|button|object/, Xr = "a, input, select, textarea, button, object, [tabindex]";
function Ji(e) {
  return e.style.display === "none";
}
function Zi(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (Ji(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function Jr(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Vn(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(Jr(e));
  return (Xi.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && Zi(e);
}
function Zr(e) {
  const t = Jr(e);
  return (Number.isNaN(t) || t >= 0) && Vn(e);
}
function Qi(e) {
  return Array.from(e.querySelectorAll(Xr)).filter(Zr);
}
function ea(e, t) {
  const n = Qi(e);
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
function ta(e = !0) {
  const t = f.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const i = Array.from(r.querySelectorAll(Xr));
      s = i.find(Zr) || i.find(Vn) || null, !s && Vn(r) && (s = r);
    }
    s ? s.focus({ preventScroll: !0 }) : console.warn("[@mantine/hooks/use-focus-trap] Failed to find focusable element within provided node", r);
  }, o = f.useCallback((r) => {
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
  return f.useEffect(() => {
    if (!e) return;
    t.current && setTimeout(() => {
      t.current && n(t.current);
    });
    const r = (s) => {
      s.key === "Tab" && t.current && ea(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
function tn(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function na(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((o) => {
      const r = tn(o, n);
      r && t.set(o, r);
    }), t.size > 0) return () => {
      e.forEach((o) => {
        const r = t.get(o);
        r && typeof r == "function" ? r() : tn(o, null);
      }), t.clear();
    };
  };
}
function We(...e) {
  return f.useCallback(na(...e), e);
}
function oa(e = !1, t = {}) {
  const [n, o] = f.useState(e), r = f.useCallback(() => {
    o((i) => i || (t.onOpen?.(), !0));
  }, [t.onOpen]), s = f.useCallback(() => {
    o((i) => i && (t.onClose?.(), !1));
  }, [t.onClose]);
  return [n, {
    open: r,
    close: s,
    toggle: f.useCallback(() => {
      n ? s() : r();
    }, [
      s,
      r,
      n
    ]),
    set: o
  }];
}
const ra = ["mouse", "touch"], sa = 10;
function ia(e, t = {}) {
  const { threshold: n = 400, events: o = ra, cancelOnMove: r = !1, onStart: s, onFinish: i, onCancel: a } = t, c = f.useRef(!1), u = f.useRef(!1), p = f.useRef(-1), m = f.useRef(null);
  f.useEffect(() => () => window.clearTimeout(p.current), []);
  const d = o.join(",");
  return f.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, y = r === !0 ? sa : r === !1 ? 0 : r, g = (E) => {
      !nr(E) && !Kn(E) || (s && s(E), m.current = tr(E), u.current = !0, p.current = window.setTimeout(() => {
        e(E), c.current = !0;
      }, n));
    }, b = (E) => {
      !nr(E) && !Kn(E) || (c.current ? i && i(E) : u.current && a && a(E), c.current = !1, u.current = !1, m.current = null, p.current !== -1 && (window.clearTimeout(p.current), p.current = -1));
    }, v = (E) => {
      if (!h || !u.current || c.current) return;
      const w = tr(E);
      if (!w || !m.current) return;
      const j = w.x - m.current.x, S = w.y - m.current.y;
      Math.sqrt(j * j + S * S) > y && b(E);
    }, x = {};
    return o.includes("mouse") && (x.onMouseDown = g, x.onMouseUp = b, x.onMouseLeave = b, h && (x.onMouseMove = v)), o.includes("touch") && (x.onTouchStart = g, x.onTouchEnd = b, x.onTouchCancel = b, h && (x.onTouchMove = v)), x;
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
function tr(e) {
  if (Kn(e)) {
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
function Kn(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function nr(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function aa(e) {
  const t = Xo.version;
  return typeof Xo.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function zt(e) {
  const t = f.Children.toArray(e);
  return t.length !== 1 || !xo(t[0]) ? null : t[0];
}
const ca = f.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ht() {
  return f.use(ca);
}
function mn() {
  return typeof window < "u";
}
function Pt(e) {
  return Qr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ge(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Ge(e) {
  var t;
  return (t = (Qr(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Qr(e) {
  return mn() ? e instanceof Node || e instanceof ge(e).Node : !1;
}
function ee(e) {
  return mn() ? e instanceof Element || e instanceof ge(e).Element : !1;
}
function Ae(e) {
  return mn() ? e instanceof HTMLElement || e instanceof ge(e).HTMLElement : !1;
}
function nn(e) {
  return !mn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ge(e).ShadowRoot;
}
function hn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Te(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function la(e) {
  return /^(table|td|th)$/.test(Pt(e));
}
function gn(e) {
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
const ua = /transform|translate|scale|rotate|perspective|filter/, da = /paint|layout|strict|content/, lt = (e) => !!e && e !== "none";
let Tn;
function Ro(e) {
  const t = ee(e) ? Te(e) : e;
  return lt(t.transform) || lt(t.translate) || lt(t.scale) || lt(t.rotate) || lt(t.perspective) || !yn() && (lt(t.backdropFilter) || lt(t.filter)) || ua.test(t.willChange || "") || da.test(t.contain || "");
}
function fa(e) {
  let t = it(e);
  for (; Ae(t) && !tt(t); ) {
    if (Ro(t))
      return t;
    if (gn(t))
      return null;
    t = it(t);
  }
  return null;
}
function yn() {
  return Tn == null && (Tn = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Tn;
}
function tt(e) {
  return /^(html|body|#document)$/.test(Pt(e));
}
function Te(e) {
  return ge(e).getComputedStyle(e);
}
function bn(e) {
  return ee(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function it(e) {
  if (Pt(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    nn(e) && e.host || // Fallback.
    Ge(e)
  );
  return nn(t) ? t.host : t;
}
function es(e) {
  const t = it(e);
  return tt(t) ? (e.ownerDocument || e).body : Ae(t) && hn(t) ? t : es(t);
}
function nt(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = es(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), i = ge(r);
  if (s) {
    const a = Wn(i);
    return t.concat(i, i.visualViewport || [], hn(r) ? r : [], a && n ? nt(a) : []);
  } else
    return t.concat(r, nt(r, [], n));
}
function Wn(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const pa = ["top", "right", "bottom", "left"], Me = Math.min, Re = Math.max, on = Math.round, Wt = Math.floor, Ke = (e) => ({
  x: e,
  y: e
}), ma = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ts(e, t, n) {
  return Re(e, Me(t, n));
}
function ze(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Be(e) {
  return e.split("-")[0];
}
function Dt(e) {
  return e.split("-")[1];
}
function Co(e) {
  return e === "x" ? "y" : "x";
}
function So(e) {
  return e === "y" ? "height" : "width";
}
function De(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function jo(e) {
  return Co(De(e));
}
function ha(e, t, n) {
  n === void 0 && (n = !1);
  const o = Dt(e), r = jo(e), s = So(r);
  let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = rn(i)), [i, rn(i)];
}
function ga(e) {
  const t = rn(e);
  return [Gn(e), t, Gn(t)];
}
function Gn(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const or = ["left", "right"], rr = ["right", "left"], ya = ["top", "bottom"], ba = ["bottom", "top"];
function va(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? rr : or : t ? or : rr;
    case "left":
    case "right":
      return t ? ya : ba;
    default:
      return [];
  }
}
function xa(e, t, n, o) {
  const r = Dt(e);
  let s = va(Be(e), n === "start", o);
  return r && (s = s.map((i) => i + "-" + r), t && (s = s.concat(s.map(Gn)))), s;
}
function rn(e) {
  const t = Be(e);
  return ma[t] + e.slice(t.length);
}
function wa(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Po(e) {
  return typeof e != "number" ? wa(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ot(e) {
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
function Ea() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function Ra() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function Ca() {
  return /apple/i.test(navigator.vendor);
}
function Sa() {
  return Ea().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function ja() {
  return Ra().includes("jsdom/");
}
const sr = "data-floating-ui-focusable", Pa = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function ir(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function It(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && nn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function wt(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Mn(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function Da(e) {
  return e.matches("html,body");
}
function ut(e) {
  return e?.ownerDocument || document;
}
function ka(e) {
  return Ae(e) && e.matches(Pa);
}
function Ta(e) {
  if (!e || ja()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function Ma(e) {
  return e ? e.hasAttribute(sr) ? e : e.querySelector("[" + sr + "]") || e : null;
}
function Xt(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Xt(e, r.id, n)]);
}
function Aa(e) {
  return "nativeEvent" in e;
}
function qn(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Ia = typeof document < "u", Na = function() {
}, _e = Ia ? f.useLayoutEffect : Na;
const Oa = {
  ...Kr
};
function Gt(e) {
  const t = f.useRef(e);
  return _e(() => {
    t.current = e;
  }), t;
}
const La = Oa.useInsertionEffect, Fa = La || ((e) => e());
function Fe(e) {
  const t = f.useRef(() => {
  });
  return Fa(() => {
    t.current = e;
  }), f.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function ar(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = De(t), i = jo(t), a = So(i), c = Be(t), u = s === "y", p = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, d = o[a] / 2 - r[a] / 2;
  let h;
  switch (c) {
    case "top":
      h = {
        x: p,
        y: o.y - r.height
      };
      break;
    case "bottom":
      h = {
        x: p,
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
  const y = Dt(t);
  return y && (h[i] += d * (y === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function $a(e, t) {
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
    rootBoundary: p = "viewport",
    elementContext: m = "floating",
    altBoundary: d = !1,
    padding: h = 0
  } = ze(t, e), y = Po(h), b = a[d ? m === "floating" ? "reference" : "floating" : m], v = ot(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
    boundary: u,
    rootBoundary: p,
    strategy: c
  })), x = m === "floating" ? {
    x: o,
    y: r,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)), w = await (s.isElement == null ? void 0 : s.isElement(E)) && await (s.getScale == null ? void 0 : s.getScale(E)) || {
    x: 1,
    y: 1
  }, j = ot(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: x,
    offsetParent: E,
    strategy: c
  }) : x);
  return {
    top: (v.top - j.top + y.top) / w.y,
    bottom: (j.bottom - v.bottom + y.bottom) / w.y,
    left: (v.left - j.left + y.left) / w.x,
    right: (j.right - v.right + y.right) / w.x
  };
}
const _a = 50, za = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: $a
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let u = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: p,
    y: m
  } = ar(u, o, c), d = o, h = 0;
  const y = {};
  for (let g = 0; g < s.length; g++) {
    const b = s[g];
    if (!b)
      continue;
    const {
      name: v,
      fn: x
    } = b, {
      x: E,
      y: w,
      data: j,
      reset: S
    } = await x({
      x: p,
      y: m,
      initialPlacement: o,
      placement: d,
      strategy: r,
      middlewareData: y,
      rects: u,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    p = E ?? p, m = w ?? m, y[v] = {
      ...y[v],
      ...j
    }, S && h < _a && (h++, typeof S == "object" && (S.placement && (d = S.placement), S.rects && (u = S.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : S.rects), {
      x: p,
      y: m
    } = ar(u, d, c)), g = -1);
  }
  return {
    x: p,
    y: m,
    placement: d,
    strategy: r,
    middlewareData: y
  };
}, Ba = (e) => ({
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
      padding: p = 0
    } = ze(e, t) || {};
    if (u == null)
      return {};
    const m = Po(p), d = {
      x: n,
      y: o
    }, h = jo(r), y = So(h), g = await i.getDimensions(u), b = h === "y", v = b ? "top" : "left", x = b ? "bottom" : "right", E = b ? "clientHeight" : "clientWidth", w = s.reference[y] + s.reference[h] - d[h] - s.floating[y], j = d[h] - s.reference[h], S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
    let k = S ? S[E] : 0;
    (!k || !await (i.isElement == null ? void 0 : i.isElement(S))) && (k = a.floating[E] || s.floating[y]);
    const M = w / 2 - j / 2, $ = k / 2 - g[y] / 2 - 1, I = Me(m[v], $), N = Me(m[x], $), z = k - g[y] - N, O = k / 2 - g[y] / 2 + M, R = ts(I, O, z), _ = !c.arrow && Dt(r) != null && O !== R && s.reference[y] / 2 - (O < I ? I : N) - g[y] / 2 < 0, F = _ ? O < I ? O - I : O - z : 0;
    return {
      [h]: d[h] + F,
      data: {
        [h]: R,
        centerOffset: O - R - F,
        ..._ && {
          alignmentOffset: F
        }
      },
      reset: _
    };
  }
}), Ua = function(e) {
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
        mainAxis: p = !0,
        crossAxis: m = !0,
        fallbackPlacements: d,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: y = "none",
        flipAlignment: g = !0,
        ...b
      } = ze(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const v = Be(r), x = De(a), E = Be(a) === a, w = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), j = d || (E || !g ? [rn(a)] : ga(a)), S = y !== "none";
      !d && S && j.push(...xa(a, g, y, w));
      const k = [a, ...j], M = await c.detectOverflow(t, b), $ = [];
      let I = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (p && $.push(M[v]), m) {
        const R = ha(r, i, w);
        $.push(M[R[0]], M[R[1]]);
      }
      if (I = [...I, {
        placement: r,
        overflows: $
      }], !$.every((R) => R <= 0)) {
        var N, z;
        const R = (((N = s.flip) == null ? void 0 : N.index) || 0) + 1, _ = k[R];
        if (_ && (!(m === "alignment" ? x !== De(_) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        I.every((C) => De(C.placement) === x ? C.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: I
            },
            reset: {
              placement: _
            }
          };
        let F = (z = I.filter((P) => P.overflows[0] <= 0).sort((P, C) => P.overflows[1] - C.overflows[1])[0]) == null ? void 0 : z.placement;
        if (!F)
          switch (h) {
            case "bestFit": {
              var O;
              const P = (O = I.filter((C) => {
                if (S) {
                  const A = De(C.placement);
                  return A === x || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  A === "y";
                }
                return !0;
              }).map((C) => [C.placement, C.overflows.filter((A) => A > 0).reduce((A, T) => A + T, 0)]).sort((C, A) => C[1] - A[1])[0]) == null ? void 0 : O[0];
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
function cr(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function lr(e) {
  return pa.some((t) => e[t] >= 0);
}
const Ha = function(e) {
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
      } = ze(e, t);
      switch (r) {
        case "referenceHidden": {
          const i = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), a = cr(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: a,
              referenceHidden: lr(a)
            }
          };
        }
        case "escaped": {
          const i = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), a = cr(i, n.floating);
          return {
            data: {
              escapedOffsets: a,
              escaped: lr(a)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function ns(e) {
  const t = Me(...e.map((s) => s.left)), n = Me(...e.map((s) => s.top)), o = Re(...e.map((s) => s.right)), r = Re(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Va(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => ot(ns(r)));
}
const Ka = function(e) {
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
      } = ze(e, t), p = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!p.length)
        return {};
      const m = Va(p), d = ot(ns(p)), h = Po(a);
      function y() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && c != null && u != null)
          return m.find((b) => c > b.left - h.left && c < b.right + h.right && u > b.top - h.top && u < b.bottom + h.bottom) || d;
        if (m.length >= 2) {
          if (De(n) === "y") {
            const S = m[0], k = m[m.length - 1], M = Be(n) === "top", $ = S.top, I = k.bottom, N = M ? S.left : k.left, z = M ? S.right : k.right;
            return ot({
              x: N,
              y: $,
              width: z - N,
              height: I - $
            });
          }
          const b = Be(n) === "left", v = Re(...m.map((S) => S.right)), x = Me(...m.map((S) => S.left)), E = m.filter((S) => b ? S.left === x : S.right === v), w = E[0].top, j = E[E.length - 1].bottom;
          return ot({
            x,
            y: w,
            width: v - x,
            height: j - w
          });
        }
        return d;
      }
      const g = await s.getElementRects({
        reference: {
          getBoundingClientRect: y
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
}, os = /* @__PURE__ */ new Set(["left", "top"]);
async function Wa(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = Be(n), a = Dt(n), c = De(n) === "y", u = os.has(i) ? -1 : 1, p = s && c ? -1 : 1, m = ze(t, e);
  let {
    mainAxis: d,
    crossAxis: h,
    alignmentAxis: y
  } = typeof m == "number" ? {
    mainAxis: m,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: m.mainAxis || 0,
    crossAxis: m.crossAxis || 0,
    alignmentAxis: m.alignmentAxis
  };
  return a && typeof y == "number" && (h = a === "end" ? y * -1 : y), c ? {
    x: h * p,
    y: d * u
  } : {
    x: d * u,
    y: h * p
  };
}
const Ga = function(e) {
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
      } = t, c = await Wa(t, e);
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
}, qa = function(e) {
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
          fn: (x) => {
            let {
              x: E,
              y: w
            } = x;
            return {
              x: E,
              y: w
            };
          }
        },
        ...u
      } = ze(e, t), p = {
        x: n,
        y: o
      }, m = await s.detectOverflow(t, u), d = De(r), h = Co(d);
      let y = p[h], g = p[d];
      const b = (x, E) => ts(E + m[x === "y" ? "top" : "left"], E, E - m[x === "y" ? "bottom" : "right"]);
      i && (y = b(h, y)), a && (g = b(d, g));
      const v = c.fn({
        ...t,
        [h]: y,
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
}, Ya = function(e) {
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
        mainAxis: p = !0,
        crossAxis: m = !0
      } = ze(e, t), d = {
        x: r,
        y: s
      }, h = De(i), y = Co(h);
      let g = d[y], b = d[h];
      const v = ze(u, t), x = typeof v == "number" ? {
        mainAxis: v,
        crossAxis: 0
      } : {
        mainAxis: (n = v.mainAxis) != null ? n : 0,
        crossAxis: (o = v.crossAxis) != null ? o : 0
      };
      if (p) {
        const j = y === "y" ? "height" : "width", S = a.reference[y] - a.floating[j] + x.mainAxis, k = a.reference[y] + a.reference[j] - x.mainAxis;
        g < S ? g = S : g > k && (g = k);
      }
      if (m) {
        var E, w;
        const j = y === "y" ? "width" : "height", S = os.has(Be(i)), k = a.reference[h] - a.floating[j] + (S && ((E = c.offset) == null ? void 0 : E[h]) || 0) + (S ? 0 : x.crossAxis), M = a.reference[h] + a.reference[j] + (S ? 0 : ((w = c.offset) == null ? void 0 : w[h]) || 0) - (S ? x.crossAxis : 0);
        b < k ? b = k : b > M && (b = M);
      }
      return {
        [y]: g,
        [h]: b
      };
    }
  };
}, Xa = function(e) {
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
      } = ze(e, t), c = await r.detectOverflow(t, a), u = Be(n), p = Dt(n), m = De(n) === "y", {
        width: d,
        height: h
      } = o.floating;
      let y, g;
      u === "top" || u === "bottom" ? (y = u, g = p === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (g = u, y = p === "end" ? "top" : "bottom");
      const b = h - c.top - c.bottom, v = d - c.left - c.right, x = Me(h - c[y], b), E = Me(d - c[g], v), w = t.middlewareData.shift, j = !w;
      let S = x, k = E;
      w != null && w.enabled.x && (k = v), w != null && w.enabled.y && (S = b), j && !p && (m ? k = d - 2 * Re(c.left, c.right) : S = h - 2 * Re(c.top, c.bottom)), await i({
        ...t,
        availableWidth: k,
        availableHeight: S
      });
      const M = await r.getDimensions(s.floating);
      return d !== M.width || h !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function rs(e) {
  const t = Te(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = Ae(e), s = r ? e.offsetWidth : n, i = r ? e.offsetHeight : o, a = on(n) !== s || on(o) !== i;
  return a && (n = s, o = i), {
    width: n,
    height: o,
    $: a
  };
}
function Do(e) {
  return ee(e) ? e : e.contextElement;
}
function Rt(e) {
  const t = Do(e);
  if (!Ae(t))
    return Ke(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = rs(t);
  let i = (s ? on(n.width) : n.width) / o, a = (s ? on(n.height) : n.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const Ja = /* @__PURE__ */ Ke(0);
function ss(e) {
  const t = ge(e);
  return !yn() || !t.visualViewport ? Ja : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Za(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ge(e);
}
function dt(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Do(e);
  let i = Ke(1);
  t && (o ? ee(o) && (i = Rt(o)) : i = Rt(e));
  const a = Za(s, n, o) ? ss(s) : Ke(0);
  let c = (r.left + a.x) / i.x, u = (r.top + a.y) / i.y, p = r.width / i.x, m = r.height / i.y;
  if (s && o) {
    const d = ge(s), h = ee(o) ? ge(o) : o;
    let y = d, g = Wn(y);
    for (; g && h !== y; ) {
      const b = Rt(g), v = g.getBoundingClientRect(), x = Te(g), E = v.left + (g.clientLeft + parseFloat(x.paddingLeft)) * b.x, w = v.top + (g.clientTop + parseFloat(x.paddingTop)) * b.y;
      c *= b.x, u *= b.y, p *= b.x, m *= b.y, c += E, u += w, y = ge(g), g = Wn(y);
    }
  }
  return ot({
    width: p,
    height: m,
    x: c,
    y: u
  });
}
function vn(e, t) {
  const n = bn(e).scrollLeft;
  return t ? t.left + n : dt(Ge(e)).left + n;
}
function is(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - vn(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Qa(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", i = Ge(o), a = t ? gn(t.floating) : !1;
  if (o === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Ke(1);
  const p = Ke(0), m = Ae(o);
  if ((m || !s) && ((Pt(o) !== "body" || hn(i)) && (c = bn(o)), m)) {
    const h = dt(o);
    u = Rt(o), p.x = h.x + o.clientLeft, p.y = h.y + o.clientTop;
  }
  const d = i && !m && !s ? is(i, c) : Ke(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + p.x + d.x,
    y: n.y * u.y - c.scrollTop * u.y + p.y + d.y
  };
}
function ec(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function tc(e) {
  const t = bn(e), n = e.ownerDocument.body, o = Re(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Re(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + vn(e);
  const i = -t.scrollTop;
  return Te(n).direction === "rtl" && (s += Re(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: i
  };
}
const nc = 25;
function oc(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ge(e), s = Ge(e), i = r.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, u = 0, p = 0;
  if (i) {
    const d = !yn() || t === "fixed";
    o ? d || (u = -i.offsetLeft, p = -i.offsetTop) : (a = i.width, c = i.height, d && (u = i.offsetLeft, p = i.offsetTop));
  }
  if (vn(s) <= 0) {
    const d = s.ownerDocument, h = d.body, y = getComputedStyle(h), g = d.compatMode === "CSS1Compat" && parseFloat(y.marginLeft) + parseFloat(y.marginRight) || 0, b = Math.abs(s.clientWidth - h.clientWidth - g), v = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    v <= nc && (a -= v);
  }
  return {
    width: a,
    height: c,
    x: u,
    y: p
  };
}
function rc(e, t) {
  const n = dt(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = Rt(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: u
  };
}
function ur(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = oc(e, n, t);
  else if (t === "document")
    o = tc(Ge(e));
  else if (ee(t))
    o = rc(t, n);
  else {
    const r = ss(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return ot(o);
}
function sc(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = nt(e, [], !1).filter((a) => ee(a) && Pt(a) !== "body"), r = null;
  const s = Te(e).position === "fixed";
  let i = s ? it(e) : e;
  for (; ee(i) && !tt(i); ) {
    const a = Te(i), c = Ro(i), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && a.position === "static") ? o = o.filter((m) => m !== i) : r = a, i = it(i);
  }
  return t.set(e, o), o;
}
function ic(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const i = [...n === "clippingAncestors" ? gn(t) ? [] : sc(t, this._c) : [].concat(n), o], a = ur(t, i[0], r);
  let c = a.top, u = a.right, p = a.bottom, m = a.left;
  for (let d = 1; d < i.length; d++) {
    const h = ur(t, i[d], r);
    c = Re(h.top, c), u = Me(h.right, u), p = Me(h.bottom, p), m = Re(h.left, m);
  }
  return {
    width: u - m,
    height: p - c,
    x: m,
    y: c
  };
}
function ac(e) {
  const {
    width: t,
    height: n
  } = rs(e);
  return {
    width: t,
    height: n
  };
}
function cc(e, t, n) {
  const o = Ae(t), r = Ge(t), s = n === "fixed", i = dt(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Ke(0);
  if ((o || !s) && ((Pt(t) !== "body" || hn(r)) && (a = bn(t)), o)) {
    const d = dt(t, !0, s, t);
    c.x = d.x + t.clientLeft, c.y = d.y + t.clientTop;
  }
  !o && r && (c.x = vn(r));
  const u = r && !o && !s ? is(r, a) : Ke(0), p = i.left + a.scrollLeft - c.x - u.x, m = i.top + a.scrollTop - c.y - u.y;
  return {
    x: p,
    y: m,
    width: i.width,
    height: i.height
  };
}
function An(e) {
  return Te(e).position === "static";
}
function dr(e, t) {
  if (!Ae(e) || Te(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Ge(e) === n && (n = n.ownerDocument.body), n;
}
function as(e, t) {
  const n = ge(e);
  if (gn(e))
    return n;
  if (!Ae(e)) {
    let r = it(e);
    for (; r && !tt(r); ) {
      if (ee(r) && !An(r))
        return r;
      r = it(r);
    }
    return n;
  }
  let o = dr(e, t);
  for (; o && la(o) && An(o); )
    o = dr(o, t);
  return o && tt(o) && An(o) && !Ro(o) ? n : o || fa(e) || n;
}
const lc = async function(e) {
  const t = this.getOffsetParent || as, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: cc(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function uc(e) {
  return Te(e).direction === "rtl";
}
const dc = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Qa,
  getDocumentElement: Ge,
  getClippingRect: ic,
  getOffsetParent: as,
  getElementRects: lc,
  getClientRects: ec,
  getDimensions: ac,
  getScale: Rt,
  isElement: ee,
  isRTL: uc
};
function cs(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function fc(e, t, n) {
  let o = null, r;
  const s = Ge(e);
  function i() {
    var p;
    clearTimeout(r), (p = o) == null || p.disconnect(), o = null;
  }
  function a(p, m) {
    p === void 0 && (p = !1), m === void 0 && (m = 1), i();
    const d = e.getBoundingClientRect(), {
      left: h,
      top: y,
      width: g,
      height: b
    } = d;
    if (p || t(), !g || !b)
      return;
    const v = Wt(y), x = Wt(s.clientWidth - (h + g)), E = Wt(s.clientHeight - (y + b)), w = Wt(h), S = {
      rootMargin: -v + "px " + -x + "px " + -E + "px " + -w + "px",
      threshold: Re(0, Me(1, m)) || 1
    };
    let k = !0;
    function M($) {
      const I = $[0].intersectionRatio;
      if (!cs(d, e.getBoundingClientRect()))
        return a();
      if (I !== m) {
        if (!k)
          return a();
        I ? a(!1, I) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      k = !1;
    }
    try {
      o = new IntersectionObserver(M, {
        ...S,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(M, S);
    }
    o.observe(e);
  }
  const c = ge(e), u = () => a(n);
  return c.addEventListener("resize", u), a(!0), () => {
    c.removeEventListener("resize", u), i();
  };
}
function fr(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = Do(e), p = r || s ? [...u ? nt(u) : [], ...t ? nt(t) : []] : [];
  p.forEach((v) => {
    r && v.addEventListener("scroll", n), s && v.addEventListener("resize", n);
  });
  const m = u && a ? fc(u, n, s) : null;
  let d = -1, h = null;
  i && (h = new ResizeObserver((v) => {
    let [x] = v;
    x && x.target === u && h && t && (h.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var E;
      (E = h) == null || E.observe(t);
    })), n();
  }), u && !c && h.observe(u), t && h.observe(t));
  let y, g = c ? dt(e) : null;
  c && b();
  function b() {
    const v = dt(e);
    g && !cs(g, v) && n(), g = v, y = requestAnimationFrame(b);
  }
  return n(), () => {
    var v;
    p.forEach((x) => {
      r && x.removeEventListener("scroll", n), s && x.removeEventListener("resize", n);
    }), m?.(), (v = h) == null || v.disconnect(), h = null, c && cancelAnimationFrame(y);
  };
}
const pc = Ga, mc = qa, hc = Ua, gc = Xa, yc = Ha, pr = Ba, bc = Ka, vc = Ya, xc = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...dc,
    ...r.platform,
    _c: o
  };
  return za(e, t, {
    ...r,
    platform: s
  });
};
var wc = typeof document < "u", Ec = function() {
}, Jt = wc ? f.useLayoutEffect : Ec;
function sn(e, t) {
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
        if (!sn(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !sn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function ls(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function mr(e, t) {
  const n = ls(e);
  return Math.round(t * n) / n;
}
function In(e) {
  const t = f.useRef(e);
  return Jt(() => {
    t.current = e;
  }), t;
}
function Rc(e) {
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
  } = e, [p, m] = f.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, h] = f.useState(o);
  sn(d, o) || h(o);
  const [y, g] = f.useState(null), [b, v] = f.useState(null), x = f.useCallback((C) => {
    C !== S.current && (S.current = C, g(C));
  }, []), E = f.useCallback((C) => {
    C !== k.current && (k.current = C, v(C));
  }, []), w = s || y, j = i || b, S = f.useRef(null), k = f.useRef(null), M = f.useRef(p), $ = c != null, I = In(c), N = In(r), z = In(u), O = f.useCallback(() => {
    if (!S.current || !k.current)
      return;
    const C = {
      placement: t,
      strategy: n,
      middleware: d
    };
    N.current && (C.platform = N.current), xc(S.current, k.current, C).then((A) => {
      const T = {
        ...A,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      R.current && !sn(M.current, T) && (M.current = T, Wr.flushSync(() => {
        m(T);
      }));
    });
  }, [d, t, n, N, z]);
  Jt(() => {
    u === !1 && M.current.isPositioned && (M.current.isPositioned = !1, m((C) => ({
      ...C,
      isPositioned: !1
    })));
  }, [u]);
  const R = f.useRef(!1);
  Jt(() => (R.current = !0, () => {
    R.current = !1;
  }), []), Jt(() => {
    if (w && (S.current = w), j && (k.current = j), w && j) {
      if (I.current)
        return I.current(w, j, O);
      O();
    }
  }, [w, j, O, I, $]);
  const _ = f.useMemo(() => ({
    reference: S,
    floating: k,
    setReference: x,
    setFloating: E
  }), [x, E]), F = f.useMemo(() => ({
    reference: w,
    floating: j
  }), [w, j]), P = f.useMemo(() => {
    const C = {
      position: n,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return C;
    const A = mr(F.floating, p.x), T = mr(F.floating, p.y);
    return a ? {
      ...C,
      transform: "translate(" + A + "px, " + T + "px)",
      ...ls(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: A,
      top: T
    };
  }, [n, a, F.floating, p.x, p.y]);
  return f.useMemo(() => ({
    ...p,
    update: O,
    refs: _,
    elements: F,
    floatingStyles: P
  }), [p, O, _, F, P]);
}
const Cc = (e) => {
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
      return o && t(o) ? o.current != null ? pr({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? pr({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Sc = (e, t) => {
  const n = pc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, jc = (e, t) => {
  const n = mc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Pc = (e, t) => ({
  fn: vc(e).fn,
  options: [e, t]
}), Dc = (e, t) => {
  const n = hc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, kc = (e, t) => {
  const n = gc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Tc = (e, t) => {
  const n = yc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, hr = (e, t) => {
  const n = bc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Mc = (e, t) => {
  const n = Cc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function yd(e) {
  const t = f.useRef(void 0), n = f.useCallback((o) => {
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
  return f.useMemo(() => e.every((o) => o == null) ? null : (o) => {
    t.current && (t.current(), t.current = void 0), o != null && (t.current = n(o));
  }, e);
}
const Ac = "data-floating-ui-focusable", gr = "active", yr = "selected", Ic = {
  ...Kr
};
let br = !1, Nc = 0;
const vr = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Nc++
);
function Oc() {
  const [e, t] = f.useState(() => br ? vr() : void 0);
  return _e(() => {
    e == null && t(vr());
  }, []), f.useEffect(() => {
    br = !0;
  }, []), e;
}
const Lc = Ic.useId, us = Lc || Oc;
function Fc() {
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
const $c = /* @__PURE__ */ f.createContext(null), _c = /* @__PURE__ */ f.createContext(null), ko = () => {
  var e;
  return ((e = f.useContext($c)) == null ? void 0 : e.id) || null;
}, To = () => f.useContext(_c);
function Mo(e) {
  return "data-floating-ui-" + e;
}
function be(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const xr = /* @__PURE__ */ Mo("safe-polygon");
function Zt(e, t, n) {
  if (n && !qn(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Nn(e) {
  return typeof e == "function" ? e() : e;
}
function zc(e, t) {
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
    mouseOnly: p = !1,
    restMs: m = 0,
    move: d = !0
  } = t, h = To(), y = ko(), g = Gt(u), b = Gt(c), v = Gt(n), x = Gt(m), E = f.useRef(), w = f.useRef(-1), j = f.useRef(), S = f.useRef(-1), k = f.useRef(!0), M = f.useRef(!1), $ = f.useRef(() => {
  }), I = f.useRef(!1), N = Fe(() => {
    var P;
    const C = (P = r.current.openEvent) == null ? void 0 : P.type;
    return C?.includes("mouse") && C !== "mousedown";
  });
  f.useEffect(() => {
    if (!a) return;
    function P(C) {
      let {
        open: A
      } = C;
      A || (be(w), be(S), k.current = !0, I.current = !1);
    }
    return s.on("openchange", P), () => {
      s.off("openchange", P);
    };
  }, [a, s]), f.useEffect(() => {
    if (!a || !g.current || !n) return;
    function P(A) {
      N() && o(!1, A, "hover");
    }
    const C = ut(i.floating).documentElement;
    return C.addEventListener("mouseleave", P), () => {
      C.removeEventListener("mouseleave", P);
    };
  }, [i.floating, n, o, a, g, N]);
  const z = f.useCallback(function(P, C, A) {
    C === void 0 && (C = !0), A === void 0 && (A = "hover");
    const T = Zt(b.current, "close", E.current);
    T && !j.current ? (be(w), w.current = window.setTimeout(() => o(!1, P, A), T)) : C && (be(w), o(!1, P, A));
  }, [b, o]), O = Fe(() => {
    $.current(), j.current = void 0;
  }), R = Fe(() => {
    if (M.current) {
      const P = ut(i.floating).body;
      P.style.pointerEvents = "", P.removeAttribute(xr), M.current = !1;
    }
  }), _ = Fe(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  f.useEffect(() => {
    if (!a) return;
    function P(B) {
      if (be(w), k.current = !1, p && !qn(E.current) || Nn(x.current) > 0 && !Zt(b.current, "open"))
        return;
      const W = Zt(b.current, "open", E.current);
      W ? w.current = window.setTimeout(() => {
        v.current || o(!0, B, "hover");
      }, W) : n || o(!0, B, "hover");
    }
    function C(B) {
      if (_()) {
        R();
        return;
      }
      $.current();
      const W = ut(i.floating);
      if (be(S), I.current = !1, g.current && r.current.floatingContext) {
        n || be(w), j.current = g.current({
          ...r.current.floatingContext,
          tree: h,
          x: B.clientX,
          y: B.clientY,
          onClose() {
            R(), O(), _() || z(B, !0, "safe-polygon");
          }
        });
        const K = j.current;
        W.addEventListener("mousemove", K), $.current = () => {
          W.removeEventListener("mousemove", K);
        };
        return;
      }
      (E.current !== "touch" || !It(i.floating, B.relatedTarget)) && z(B);
    }
    function A(B) {
      _() || r.current.floatingContext && (g.current == null || g.current({
        ...r.current.floatingContext,
        tree: h,
        x: B.clientX,
        y: B.clientY,
        onClose() {
          R(), O(), _() || z(B);
        }
      })(B));
    }
    function T() {
      be(w);
    }
    function X(B) {
      _() || z(B, !1);
    }
    if (ee(i.domReference)) {
      const B = i.domReference, W = i.floating;
      return n && B.addEventListener("mouseleave", A), d && B.addEventListener("mousemove", P, {
        once: !0
      }), B.addEventListener("mouseenter", P), B.addEventListener("mouseleave", C), W && (W.addEventListener("mouseleave", A), W.addEventListener("mouseenter", T), W.addEventListener("mouseleave", X)), () => {
        n && B.removeEventListener("mouseleave", A), d && B.removeEventListener("mousemove", P), B.removeEventListener("mouseenter", P), B.removeEventListener("mouseleave", C), W && (W.removeEventListener("mouseleave", A), W.removeEventListener("mouseenter", T), W.removeEventListener("mouseleave", X));
      };
    }
  }, [i, a, e, p, d, z, O, R, o, n, v, h, b, g, r, _, x]), _e(() => {
    var P;
    if (a && n && (P = g.current) != null && (P = P.__options) != null && P.blockPointerEvents && N()) {
      M.current = !0;
      const A = i.floating;
      if (ee(i.domReference) && A) {
        var C;
        const T = ut(i.floating).body;
        T.setAttribute(xr, "");
        const X = i.domReference, B = h == null || (C = h.nodesRef.current.find((W) => W.id === y)) == null || (C = C.context) == null ? void 0 : C.elements.floating;
        return B && (B.style.pointerEvents = ""), T.style.pointerEvents = "none", X.style.pointerEvents = "auto", A.style.pointerEvents = "auto", () => {
          T.style.pointerEvents = "", X.style.pointerEvents = "", A.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, y, i, h, g, N]), _e(() => {
    n || (E.current = void 0, I.current = !1, O(), R());
  }, [n, O, R]), f.useEffect(() => () => {
    O(), be(w), be(S), R();
  }, [a, i.domReference, O, R]);
  const F = f.useMemo(() => {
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
        function T() {
          !k.current && !v.current && o(!0, A, "hover");
        }
        p && !qn(E.current) || n || Nn(x.current) === 0 || I.current && C.movementX ** 2 + C.movementY ** 2 < 2 || (be(S), E.current === "touch" ? T() : (I.current = !0, S.current = window.setTimeout(T, Nn(x.current))));
      }
    };
  }, [p, o, n, v, x]);
  return f.useMemo(() => a ? {
    reference: F
  } : {}, [a, F]);
}
const Yn = () => {
}, ds = /* @__PURE__ */ f.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: Yn,
  setState: Yn,
  isInstantPhase: !1
}), Bc = () => f.useContext(ds);
function bd(e) {
  const {
    children: t,
    delay: n,
    timeoutMs: o = 0
  } = e, [r, s] = f.useReducer((c, u) => ({
    ...c,
    ...u
  }), {
    delay: n,
    timeoutMs: o,
    initialDelay: n,
    currentId: null,
    isInstantPhase: !1
  }), i = f.useRef(null), a = f.useCallback((c) => {
    s({
      currentId: c
    });
  }, []);
  return _e(() => {
    r.currentId ? i.current === null ? i.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), i.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(ds.Provider, {
    value: f.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: a
    }), [r, a]),
    children: t
  });
}
function vd(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: i = !0
  } = t, a = s ?? r, c = Bc(), {
    currentId: u,
    setCurrentId: p,
    initialDelay: m,
    setState: d,
    timeoutMs: h
  } = c;
  return _e(() => {
    i && u && (d({
      delay: {
        open: 1,
        close: Zt(m, "close")
      }
    }), u !== a && o(!1));
  }, [i, a, o, d, u, m]), _e(() => {
    function y() {
      o(!1), d({
        delay: m,
        currentId: null
      });
    }
    if (i && u && !n && u === a) {
      if (h) {
        const g = window.setTimeout(y, h);
        return () => {
          clearTimeout(g);
        };
      }
      y();
    }
  }, [i, n, d, u, a, o, m, h]), _e(() => {
    i && (p === Yn || !n || p(a));
  }, [i, n, p, a]), c;
}
function On(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && nn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Uc(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Hc = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Vc = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, wr = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function xd(e, t) {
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
    referencePress: p = !1,
    referencePressEvent: m = "pointerdown",
    ancestorScroll: d = !1,
    bubbles: h,
    capture: y
  } = t, g = To(), b = Fe(typeof c == "function" ? c : () => !1), v = typeof c == "function" ? b : c, x = f.useRef(!1), {
    escapeKey: E,
    outsidePress: w
  } = wr(h), {
    escapeKey: j,
    outsidePress: S
  } = wr(y), k = f.useRef(!1), M = Fe((R) => {
    var _;
    if (!n || !i || !a || R.key !== "Escape" || k.current)
      return;
    const F = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, P = g ? Xt(g.nodesRef.current, F) : [];
    if (!E && (R.stopPropagation(), P.length > 0)) {
      let C = !0;
      if (P.forEach((A) => {
        var T;
        if ((T = A.context) != null && T.open && !A.context.dataRef.current.__escapeKeyBubbles) {
          C = !1;
          return;
        }
      }), !C)
        return;
    }
    o(!1, Aa(R) ? R.nativeEvent : R, "escape-key");
  }), $ = Fe((R) => {
    var _;
    const F = () => {
      var P;
      M(R), (P = wt(R)) == null || P.removeEventListener("keydown", F);
    };
    (_ = wt(R)) == null || _.addEventListener("keydown", F);
  }), I = Fe((R) => {
    var _;
    const F = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const P = x.current;
    if (x.current = !1, u === "click" && P || F || typeof v == "function" && !v(R))
      return;
    const C = wt(R), A = "[" + Mo("inert") + "]", T = ut(r.floating).querySelectorAll(A);
    let X = ee(C) ? C : null;
    for (; X && !tt(X); ) {
      const K = it(X);
      if (tt(K) || !ee(K))
        break;
      X = K;
    }
    if (T.length && ee(C) && !Da(C) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !It(C, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(T).every((K) => !It(X, K)))
      return;
    if (Ae(C) && O) {
      const K = tt(C), q = Te(C), oe = /auto|scroll/, Y = K || oe.test(q.overflowX), G = K || oe.test(q.overflowY), re = Y && C.clientWidth > 0 && C.scrollWidth > C.clientWidth, ae = G && C.clientHeight > 0 && C.scrollHeight > C.clientHeight, J = q.direction === "rtl", ye = ae && (J ? R.offsetX <= C.offsetWidth - C.clientWidth : R.offsetX > C.clientWidth), pe = re && R.offsetY > C.clientHeight;
      if (ye || pe)
        return;
    }
    const B = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, W = g && Xt(g.nodesRef.current, B).some((K) => {
      var q;
      return Mn(R, (q = K.context) == null ? void 0 : q.elements.floating);
    });
    if (Mn(R, r.floating) || Mn(R, r.domReference) || W)
      return;
    const se = g ? Xt(g.nodesRef.current, B) : [];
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
  }), N = Fe((R) => {
    var _;
    const F = () => {
      var P;
      I(R), (P = wt(R)) == null || P.removeEventListener(u, F);
    };
    (_ = wt(R)) == null || _.addEventListener(u, F);
  });
  f.useEffect(() => {
    if (!n || !i)
      return;
    s.current.__escapeKeyBubbles = E, s.current.__outsidePressBubbles = w;
    let R = -1;
    function _(T) {
      o(!1, T, "ancestor-scroll");
    }
    function F() {
      window.clearTimeout(R), k.current = !0;
    }
    function P() {
      R = window.setTimeout(
        () => {
          k.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        yn() ? 5 : 0
      );
    }
    const C = ut(r.floating);
    a && (C.addEventListener("keydown", j ? $ : M, j), C.addEventListener("compositionstart", F), C.addEventListener("compositionend", P)), v && C.addEventListener(u, S ? N : I, S);
    let A = [];
    return d && (ee(r.domReference) && (A = nt(r.domReference)), ee(r.floating) && (A = A.concat(nt(r.floating))), !ee(r.reference) && r.reference && r.reference.contextElement && (A = A.concat(nt(r.reference.contextElement)))), A = A.filter((T) => {
      var X;
      return T !== ((X = C.defaultView) == null ? void 0 : X.visualViewport);
    }), A.forEach((T) => {
      T.addEventListener("scroll", _);
    }), () => {
      a && (C.removeEventListener("keydown", j ? $ : M, j), C.removeEventListener("compositionstart", F), C.removeEventListener("compositionend", P)), v && C.removeEventListener(u, S ? N : I, S), A.forEach((T) => {
        T.removeEventListener("scroll", _);
      }), window.clearTimeout(R);
    };
  }, [s, r, a, v, u, n, o, d, i, E, w, M, j, $, I, S, N]), f.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, v, u]);
  const z = f.useMemo(() => ({
    onKeyDown: M,
    ...p && {
      [Hc[m]]: (R) => {
        o(!1, R.nativeEvent, "reference-press");
      },
      ...m !== "click" && {
        onClick(R) {
          o(!1, R.nativeEvent, "reference-press");
        }
      }
    }
  }), [M, o, p, m]), O = f.useMemo(() => {
    function R(_) {
      _.button === 0 && (x.current = !0);
    }
    return {
      onKeyDown: M,
      onMouseDown: R,
      onMouseUp: R,
      [Vc[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [M, u, s]);
  return f.useMemo(() => i ? {
    reference: z,
    floating: O
  } : {}, [i, z, O]);
}
function Kc(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = us(), s = f.useRef({}), [i] = f.useState(() => Fc()), a = ko() != null, [c, u] = f.useState(o.reference), p = Fe((h, y, g) => {
    s.current.openEvent = h ? y : void 0, i.emit("openchange", {
      open: h,
      event: y,
      reason: g,
      nested: a
    }), n?.(h, y, g);
  }), m = f.useMemo(() => ({
    setPositionReference: u
  }), []), d = f.useMemo(() => ({
    reference: c || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [c, o.reference, o.floating]);
  return f.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: p,
    elements: d,
    events: i,
    floatingId: r,
    refs: m
  }), [t, p, d, i, r, m]);
}
function fs(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, i = Kc({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), a = r.rootContext || i, c = a.elements, [u, p] = f.useState(null), [m, d] = f.useState(null), y = c?.domReference || u, g = f.useRef(null), b = To();
  _e(() => {
    y && (g.current = y);
  }, [y]);
  const v = Rc({
    ...r,
    elements: {
      ...c,
      ...m && {
        reference: m
      }
    }
  }), x = f.useCallback((k) => {
    const M = ee(k) ? {
      getBoundingClientRect: () => k.getBoundingClientRect(),
      getClientRects: () => k.getClientRects(),
      contextElement: k
    } : k;
    d(M), v.refs.setReference(M);
  }, [v.refs]), E = f.useCallback((k) => {
    (ee(k) || k === null) && (g.current = k, p(k)), (ee(v.refs.reference.current) || v.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    k !== null && !ee(k)) && v.refs.setReference(k);
  }, [v.refs]), w = f.useMemo(() => ({
    ...v.refs,
    setReference: E,
    setPositionReference: x,
    domReference: g
  }), [v.refs, E, x]), j = f.useMemo(() => ({
    ...v.elements,
    domReference: y
  }), [v.elements, y]), S = f.useMemo(() => ({
    ...v,
    ...a,
    refs: w,
    elements: j,
    nodeId: s
  }), [v, w, j, s, a]);
  return _e(() => {
    a.dataRef.current.floatingContext = S;
    const k = b?.nodesRef.current.find((M) => M.id === s);
    k && (k.context = S);
  }), f.useMemo(() => ({
    ...v,
    context: S,
    refs: w,
    elements: j
  }), [v, w, j, S]);
}
function Ln() {
  return Sa() && Ca();
}
function wd(e, t) {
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
  } = t, u = f.useRef(!1), p = f.useRef(-1), m = f.useRef(!0);
  f.useEffect(() => {
    if (!a) return;
    const h = ge(i.domReference);
    function y() {
      !n && Ae(i.domReference) && i.domReference === ir(ut(i.domReference)) && (u.current = !0);
    }
    function g() {
      m.current = !0;
    }
    function b() {
      m.current = !1;
    }
    return h.addEventListener("blur", y), Ln() && (h.addEventListener("keydown", g, !0), h.addEventListener("pointerdown", b, !0)), () => {
      h.removeEventListener("blur", y), Ln() && (h.removeEventListener("keydown", g, !0), h.removeEventListener("pointerdown", b, !0));
    };
  }, [i.domReference, n, a]), f.useEffect(() => {
    if (!a) return;
    function h(y) {
      let {
        reason: g
      } = y;
      (g === "reference-press" || g === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", h), () => {
      r.off("openchange", h);
    };
  }, [r, a]), f.useEffect(() => () => {
    be(p);
  }, []);
  const d = f.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(h) {
      if (u.current) return;
      const y = wt(h.nativeEvent);
      if (c && ee(y)) {
        if (Ln() && !h.relatedTarget) {
          if (!m.current && !ka(y))
            return;
        } else if (!Ta(y))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const y = h.relatedTarget, g = h.nativeEvent, b = ee(y) && y.hasAttribute(Mo("focus-guard")) && y.getAttribute("data-type") === "outside";
      p.current = window.setTimeout(() => {
        var v;
        const x = ir(i.domReference ? i.domReference.ownerDocument : document);
        !y && x === i.domReference || It((v = s.current.floatingContext) == null ? void 0 : v.refs.floating.current, x) || It(i.domReference, x) || b || o(!1, g, "focus");
      });
    }
  }), [s, i.domReference, o, c]);
  return f.useMemo(() => a ? {
    reference: d
  } : {}, [a, d]);
}
function Fn(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [gr]: i,
      [yr]: a,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [Ac]: ""
    },
    ...s,
    ...t.map((i) => {
      const a = i ? i[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((i, a) => (a && Object.entries(a).forEach((c) => {
      let [u, p] = c;
      if (!(r && [gr, yr].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof p == "function") {
            var m;
            (m = o.get(u)) == null || m.push(p), i[u] = function() {
              for (var d, h = arguments.length, y = new Array(h), g = 0; g < h; g++)
                y[g] = arguments[g];
              return (d = o.get(u)) == null ? void 0 : d.map((b) => b(...y)).find((b) => b !== void 0);
            };
          }
        } else
          i[u] = p;
    }), i), {})
  };
}
function Wc(e) {
  e === void 0 && (e = []);
  const t = e.map((a) => a?.reference), n = e.map((a) => a?.floating), o = e.map((a) => a?.item), r = f.useCallback(
    (a) => Fn(a, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = f.useCallback(
    (a) => Fn(a, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), i = f.useCallback(
    (a) => Fn(a, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return f.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: i
  }), [r, s, i]);
}
const Gc = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function Ed(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: i
  } = e, {
    enabled: a = !0,
    role: c = "dialog"
  } = t, u = us(), p = ((n = s.domReference) == null ? void 0 : n.id) || u, m = f.useMemo(() => {
    var x;
    return ((x = Ma(s.floating)) == null ? void 0 : x.id) || i;
  }, [s.floating, i]), d = (o = Gc.get(c)) != null ? o : c, y = ko() != null, g = f.useMemo(() => d === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? m : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": d === "alertdialog" ? "dialog" : d,
    "aria-controls": r ? m : void 0,
    ...d === "listbox" && {
      role: "combobox"
    },
    ...d === "menu" && {
      id: p
    },
    ...d === "menu" && y && {
      role: "menuitem"
    },
    ...c === "select" && {
      "aria-autocomplete": "none"
    },
    ...c === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [d, m, y, r, p, c]), b = f.useMemo(() => {
    const x = {
      id: m,
      ...d && {
        role: d
      }
    };
    return d === "tooltip" || c === "label" ? x : {
      ...x,
      ...d === "menu" && {
        "aria-labelledby": p
      }
    };
  }, [d, m, p, c]), v = f.useCallback((x) => {
    let {
      active: E,
      selected: w
    } = x;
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
          "aria-selected": w
        };
    }
    return {};
  }, [m, c]);
  return f.useMemo(() => a ? {
    reference: g,
    floating: b,
    item: v
  } : {}, [a, g, b, v]);
}
function ps(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...ps(e, r.id, n)]);
}
function Er(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let i = 0, a = s - 1; i < s; a = i++) {
    const [c, u] = t[i] || [0, 0], [p, m] = t[a] || [0, 0];
    u >= o != m >= o && n <= (p - c) * (o - u) / (m - u) + c && (r = !r);
  }
  return r;
}
function qc(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Yc(e) {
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
    const h = performance.now(), y = h - c;
    if (i === null || a === null || y === 0)
      return i = m, a = d, c = h, null;
    const g = m - i, b = d - a, x = Math.sqrt(g * g + b * b) / y;
    return i = m, a = d, c = h, x;
  }
  const p = (m) => {
    let {
      x: d,
      y: h,
      placement: y,
      elements: g,
      onClose: b,
      nodeId: v,
      tree: x
    } = m;
    return function(w) {
      function j() {
        be(r), b();
      }
      if (be(r), !g.domReference || !g.floating || y == null || d == null || h == null)
        return;
      const {
        clientX: S,
        clientY: k
      } = w, M = [S, k], $ = Uc(w), I = w.type === "mouseleave", N = On(g.floating, $), z = On(g.domReference, $), O = g.domReference.getBoundingClientRect(), R = g.floating.getBoundingClientRect(), _ = y.split("-")[0], F = d > R.right - R.width / 2, P = h > R.bottom - R.height / 2, C = qc(M, O), A = R.width > O.width, T = R.height > O.height, X = (A ? O : R).left, B = (A ? O : R).right, W = (T ? O : R).top, se = (T ? O : R).bottom;
      if (N && (s = !0, !I))
        return;
      if (z && (s = !1), z && !I) {
        s = !0;
        return;
      }
      if (I && ee(w.relatedTarget) && On(g.floating, w.relatedTarget) || x && ps(x.nodesRef.current, v).length)
        return;
      if (_ === "top" && h >= O.bottom - 1 || _ === "bottom" && h <= O.top + 1 || _ === "left" && d >= O.right - 1 || _ === "right" && d <= O.left + 1)
        return j();
      let K = [];
      switch (_) {
        case "top":
          K = [[X, O.top + 1], [X, R.bottom - 1], [B, R.bottom - 1], [B, O.top + 1]];
          break;
        case "bottom":
          K = [[X, R.top + 1], [X, O.bottom - 1], [B, O.bottom - 1], [B, R.top + 1]];
          break;
        case "left":
          K = [[R.right - 1, se], [R.right - 1, W], [O.left + 1, W], [O.left + 1, se]];
          break;
        case "right":
          K = [[O.right - 1, se], [O.right - 1, W], [R.left + 1, W], [R.left + 1, se]];
          break;
      }
      function q(oe) {
        let [Y, G] = oe;
        switch (_) {
          case "top": {
            const re = [A ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], ae = [A ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], J = [[R.left, F || A ? R.bottom - t : R.top], [R.right, F ? A ? R.bottom - t : R.top : R.bottom - t]];
            return [re, ae, ...J];
          }
          case "bottom": {
            const re = [A ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], ae = [A ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], J = [[R.left, F || A ? R.top + t : R.bottom], [R.right, F ? A ? R.top + t : R.bottom : R.top + t]];
            return [re, ae, ...J];
          }
          case "left": {
            const re = [Y + t + 1, T ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y + t + 1, T ? G - t / 2 : P ? G + t * 4 : G - t * 4];
            return [...[[P || T ? R.right - t : R.left, R.top], [P ? T ? R.right - t : R.left : R.right - t, R.bottom]], re, ae];
          }
          case "right": {
            const re = [Y - t, T ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y - t, T ? G - t / 2 : P ? G + t * 4 : G - t * 4], J = [[P || T ? R.left + t : R.right, R.top], [P ? T ? R.left + t : R.right : R.left + t, R.bottom]];
            return [re, ae, ...J];
          }
        }
      }
      if (!Er([S, k], K)) {
        if (s && !C)
          return j();
        if (!I && o) {
          const oe = u(w.clientX, w.clientY);
          if (oe !== null && oe < 0.1)
            return j();
        }
        Er([S, k], q([d, h])) ? !s && o && (r.current = window.setTimeout(j, 40)) : j();
      }
    };
  };
  return p.__options = {
    blockPointerEvents: n
  }, p;
}
var ms = { root: "m_515a97f8" };
const Ao = fe((e) => {
  const t = Z("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, p = mt({
    name: "VisuallyHidden",
    classes: ms,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c
  });
  return /* @__PURE__ */ l.jsx(at, {
    component: "span",
    ...p("root"),
    ...u
  });
});
Ao.classes = ms;
Ao.displayName = "@mantine/core/VisuallyHidden";
function Rr(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Cr(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Xc = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Jc({ position: e, arrowSize: t, dir: n }) {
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
function Zc({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: i, dir: a }) {
  if (r === "merge") {
    const d = Jc({
      position: e,
      arrowSize: t,
      dir: a
    });
    if (d) return d;
  }
  const [c, u = "center"] = e.split("-"), p = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [Xc[c]]: o
  }, m = -t / 2;
  return c === "left" ? {
    ...p,
    ...Rr(u, i, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...p,
    ...Rr(u, i, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...p,
    ...Cr(u, s, n, r, a),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...p,
    ...Cr(u, s, n, r, a),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Qc({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function hs({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: i, arrowY: a, style: c, ...u }) {
  const { dir: p } = ht();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...Zc({
        position: e,
        arrowSize: t,
        arrowOffset: n,
        arrowRadius: o,
        arrowPosition: r,
        dir: p,
        arrowX: i,
        arrowY: a
      })
    }
  }) : null;
}
hs.displayName = "@mantine/core/FloatingArrow";
function gs(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function el({ open: e, close: t, openDelay: n, closeDelay: o }) {
  const r = f.useRef(-1), s = f.useRef(-1), i = () => {
    window.clearTimeout(r.current), window.clearTimeout(s.current);
  }, a = () => {
    i(), n === 0 || n === void 0 ? e() : r.current = window.setTimeout(e, n);
  }, c = () => {
    i(), o === 0 || o === void 0 ? t() : s.current = window.setTimeout(t, o);
  };
  return f.useEffect(() => i, []), {
    openDropdown: a,
    closeDropdown: c
  };
}
var ys = { root: "m_9814e45f" };
const tl = { zIndex: pn("modal") }, bs = dn((e, { gradient: t, color: n, backgroundOpacity: o, blur: r, radius: s, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || o !== void 0) && Ii(n || "#000", o ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${st(r)})` : void 0,
  "--overlay-radius": s === void 0 ? void 0 : go(s),
  "--overlay-z-index": i?.toString()
} })), Ct = un((e) => {
  const t = Z("Overlay", tl, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, fixed: c, center: u, children: p, radius: m, zIndex: d, gradient: h, blur: y, color: g, backgroundOpacity: b, mod: v, attributes: x, ...E } = t, w = mt({
    name: "Overlay",
    props: t,
    classes: ys,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: x,
    vars: a,
    varsResolver: bs
  });
  return /* @__PURE__ */ l.jsx(at, {
    ...w("root"),
    mod: [{
      center: u,
      fixed: c
    }, v],
    ...E,
    children: p
  });
});
Ct.classes = ys;
Ct.varsResolver = bs;
Ct.displayName = "@mantine/core/Overlay";
function $n(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let vt = null;
function nl({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || $n(n) : e;
  if (t) {
    if (vt) {
      if (document.body.contains(vt)) return vt;
      vt = null;
    }
    const o = document.querySelector("[data-mantine-shared-portal-node]");
    if (o)
      return vt = o, o;
    const r = $n(n);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), vt = r, r;
  }
  return $n(n);
}
const ol = { reuseTargetNode: !0 }, vs = fe((e) => {
  const { children: t, target: n, reuseTargetNode: o, ref: r, ...s } = Z("Portal", ol, e), [i, a] = f.useState(!1), c = f.useRef(null);
  return Hn(() => (a(!0), c.current = nl({
    target: n,
    reuseTargetNode: o,
    ...s
  }), tn(r, c.current), !n && !o && c.current && document.body.appendChild(c.current), () => {
    !n && !o && c.current && document.body.removeChild(c.current);
  }), [n]), !i || !c.current ? null : Wr.createPortal(/* @__PURE__ */ l.jsx(l.Fragment, { children: t }), c.current);
});
vs.displayName = "@mantine/core/Portal";
const xn = fe(({ withinPortal: e = !0, children: t, ...n }) => Gr() === "test" || !e ? /* @__PURE__ */ l.jsx(l.Fragment, { children: t }) : /* @__PURE__ */ l.jsx(vs, {
  ...n,
  children: t
}));
xn.displayName = "@mantine/core/OptionalPortal";
const [rl, wn] = wo("Popover component was not found in the tree");
function xs({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const i = f.useRef(!1), a = f.useRef(!1), c = f.useRef(null), u = f.useRef(t);
  u.current = t;
  const p = (y, g, b) => {
    r({
      getBoundingClientRect: () => ({
        x: y,
        y: g,
        width: 0,
        height: 0,
        top: g,
        left: y,
        right: y,
        bottom: g,
        toJSON: () => {
        }
      }),
      contextElement: b
    }), s();
  }, m = ne(e.onMouseDown, (y) => {
    t || y.button === 2 && y.stopPropagation();
  }), d = ne(e.onContextMenu, (y) => {
    t || y.defaultPrevented || (y.preventDefault(), !a.current && (p(y.clientX, y.clientY, y.currentTarget), i.current && (a.current = !0)));
  }), h = ia((y) => {
    if (u.current || a.current) return;
    const g = y, b = g.touches[0] ?? g.changedTouches[0];
    b && (p(b.clientX, b.clientY, c.current), a.current = !0);
  }, {
    threshold: o,
    events: ["touch"],
    cancelOnMove: !0,
    onStart: (y) => {
      i.current = !0, a.current = !1, c.current = y.currentTarget;
    },
    onFinish: (y) => {
      i.current = !1, a.current = !1, u.current || y.preventDefault();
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
function ws(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("PopoverContextMenu", null, e), r = zt(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = wn(), i = xs({
    childProps: r.props,
    disabled: n || s.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: s.reference,
    open: () => {
      s.opened || s.onToggle();
    }
  });
  return f.cloneElement(r, i);
}
ws.displayName = "@mantine/core/PopoverContextMenu";
function Io({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = ta(t), s = We(r, o), i = zt(e);
  return i ? f.cloneElement(i, { [n]: s }) : e;
}
function Es(e) {
  return /* @__PURE__ */ l.jsx(Ao, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Io.displayName = "@mantine/core/FocusTrap";
Es.displayName = "@mantine/core/FocusTrapInitialFocus";
Io.InitialFocus = Es;
var Rs = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const No = fe((e) => {
  const t = Z("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: i, variant: a, classNames: c, styles: u, ref: p, ...m } = t, d = wn(), { dir: h } = ht(), y = d.arrowPosition === "merge" && d.withArrow ? Qc({
    position: d.placement,
    dir: h
  }) : void 0, g = Yi({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), b = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, v = We(p, d.floating);
  return d.disabled ? null : /* @__PURE__ */ l.jsx(xn, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ l.jsx(yo, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (x) => /* @__PURE__ */ l.jsx(Io, {
        active: d.trapFocus && d.opened,
        innerRef: v,
        children: /* @__PURE__ */ l.jsxs(at, {
          ...b,
          ...m,
          variant: a,
          onKeyDownCapture: Ki(() => {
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
                ...x,
                ...y,
                zIndex: d.zIndex,
                top: d.y ?? 0,
                left: d.x ?? 0,
                width: d.width === "target" ? void 0 : st(d.width),
                ...d.referenceHidden ? { display: "none" } : null
              },
              d.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(hs, {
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
No.classes = Rs;
No.displayName = "@mantine/core/PopoverDropdown";
const sl = {
  refProp: "ref",
  popupType: "dialog"
}, Cs = fe((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Z("PopoverTarget", sl, e), i = zt(t);
  if (!i) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const a = s, c = wn(), u = We(c.reference, aa(i), r), p = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, m = i.props;
  return f.cloneElement(i, {
    ...a,
    ...p,
    ...c.targetProps,
    className: qr(c.targetProps.className, a.className, m.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (d) => {
      c.onToggle(), m.onClick?.(d);
    } }
  });
});
Cs.displayName = "@mantine/core/PopoverTarget";
function il(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function al(e, t, n, o) {
  const r = il(e.middlewares), s = [Sc(e.offset), Tc()];
  if (r.flip && !n) {
    const i = typeof r.flip == "boolean" ? {} : r.flip, a = o ? {
      fallbackStrategy: "initialPlacement",
      ...i
    } : i;
    s.push(Dc(a));
  }
  if (r.shift) {
    const i = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(jc((a) => {
      const c = a.placement.startsWith("top") || a.placement.startsWith("bottom");
      return {
        limiter: Pc(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...i
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? hr() : hr(r.inline)), s.push(Mc({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(kc({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: i, availableWidth: a, availableHeight: c, ...u }) {
      const p = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: i,
        availableWidth: a,
        availableHeight: c,
        ...u
      }) : Object.assign(p, {
        maxWidth: `${a}px`,
        maxHeight: `${c}px`
      })), e.width === "target" && Object.assign(p, { width: `${i.reference.width}px` });
    }
  })), s;
}
function cl(e) {
  const [t, n] = jt({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = f.useRef(t), r = f.useRef(!1), [s, i] = f.useState(null), a = e.preventPositionChangeWhenVisible !== !1, c = f.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && i(null));
  const u = f.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && i(null));
  const p = f.useCallback(() => i(null), []), m = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, h = fs({
    open: t,
    strategy: e.strategy,
    placement: a ? s ?? e.position : e.position,
    middleware: al(e, () => h, a && s !== null, a),
    whileElementsMounted: e.keepMounted ? void 0 : fr
  });
  f.useEffect(() => {
    if (!e.keepMounted) return;
    const g = h.refs.reference.current, b = h.refs.floating.current;
    if (t && g && b) return fr(g, b, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), Hn(() => {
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
  const y = f.useRef(h.placement);
  return Hn(() => {
    y.current !== h.placement && (y.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), Vr(() => {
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
    resetLockedPlacement: p
  };
}
const ll = {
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
  zIndex: pn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Ss = dn((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : go(t),
  "--popover-shadow": Ni(n)
} }));
function de(e) {
  const t = Z("Popover", ll, e), { children: n, position: o, offset: r, onPositionChange: s, opened: i, transitionProps: a, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: p, middlewares: m, withArrow: d, arrowSize: h, arrowOffset: y, arrowRadius: g, arrowPosition: b, unstyled: v, classNames: x, styles: E, closeOnClickOutside: w, withinPortal: j, portalProps: S, closeOnEscape: k, clickOutsideEvents: M, trapFocus: $, onClose: I, onDismiss: N, onOpen: z, onChange: O, zIndex: R, radius: _, shadow: F, id: P, defaultOpened: C, __staticSelector: A, withRoles: T, disabled: X, returnFocus: B, variant: W, keepMounted: se, keepMountedMode: K, vars: q, floatingStrategy: oe, withOverlay: Y, overlayProps: G, hideDetached: re, attributes: ae, preventPositionChangeWhenVisible: J, ...ye } = t, pe = mt({
    name: A,
    props: t,
    classes: Rs,
    classNames: x,
    styles: E,
    unstyled: v,
    attributes: ae,
    rootSelector: "dropdown",
    vars: q,
    varsResolver: Ss
  }), { resolvedStyles: Xe } = bo({
    classNames: x,
    styles: E,
    props: t
  }), we = f.useRef(null), [Je, gt] = f.useState(null), [Ze, Ut] = f.useState(null), { dir: Ht } = ht(), Vt = Gr(), Tt = Yr(P), Q = cl({
    middlewares: m,
    width: p,
    position: gs(Ht, o),
    offset: typeof r == "number" ? r + (d ? h / 2 : 0) : r,
    arrowRef: we,
    arrowOffset: y,
    onPositionChange: s,
    opened: i,
    defaultOpened: C,
    onChange: O,
    onOpen: z,
    onClose: I,
    onDismiss: N,
    strategy: oe,
    disabled: X,
    preventPositionChangeWhenVisible: J,
    keepMounted: se
  });
  qi(() => {
    w && (Q.onClose(), N?.());
  }, M, [Je, Ze]);
  const Mt = f.useCallback((He) => {
    gt(He), Q.floating.refs.setReference(He);
  }, [Q.floating.refs.setReference]), yt = f.useCallback((He) => {
    Ut(He), Q.floating.refs.setFloating(He);
  }, [Q.floating.refs.setFloating]), jn = f.useCallback(() => {
    a?.onExited?.(), c?.(), Q.resetLockedPlacement();
  }, [
    a?.onExited,
    c,
    Q.resetLockedPlacement
  ]), ct = f.useCallback(() => {
    a?.onEntered?.(), u?.();
  }, [a?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(rl, {
    value: {
      returnFocus: B,
      disabled: X,
      controlled: Q.controlled,
      reference: Mt,
      floating: yt,
      x: Q.floating.x,
      y: Q.floating.y,
      arrowX: Q.floating?.middlewareData?.arrow?.x,
      arrowY: Q.floating?.middlewareData?.arrow?.y,
      opened: Q.opened,
      arrowRef: we,
      transitionProps: {
        ...a,
        onExited: jn,
        onEntered: ct
      },
      width: p,
      withArrow: d,
      arrowSize: h,
      arrowOffset: y,
      arrowRadius: g,
      arrowPosition: b,
      placement: Q.floating.placement,
      trapFocus: $,
      withinPortal: j,
      portalProps: S,
      zIndex: R,
      radius: _,
      shadow: F,
      closeOnEscape: k,
      onDismiss: N,
      onClose: Q.onClose,
      onToggle: Q.onToggle,
      getTargetId: () => Tt,
      getDropdownId: () => `${Tt}-dropdown`,
      withRoles: T,
      targetProps: ye,
      __staticSelector: A,
      classNames: x,
      styles: E,
      unstyled: v,
      variant: W,
      keepMounted: se,
      keepMountedMode: K,
      getStyles: pe,
      resolvedStyles: Xe,
      floatingStrategy: oe,
      referenceHidden: re && Vt !== "test" ? Q.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Y && /* @__PURE__ */ l.jsx(yo, {
      transition: "fade",
      mounted: Q.opened,
      duration: a?.duration || 250,
      exitDuration: a?.exitDuration || 250,
      children: (He) => /* @__PURE__ */ l.jsx(xn, {
        withinPortal: j,
        children: /* @__PURE__ */ l.jsx(Ct, {
          ...G,
          ...pe("overlay", {
            className: G?.className,
            style: [He, G?.style]
          })
        })
      })
    })]
  });
}
de.Target = Cs;
de.Dropdown = No;
de.ContextMenu = ws;
de.varsResolver = Ss;
de.displayName = "@mantine/core/Popover";
de.extend = (e) => e;
de.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(de, {
    ...e,
    ...n
  });
  return t.extend = de.extend, t.displayName = `WithProps(${de.displayName})`, t;
};
function js({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: st(t),
      height: st(t),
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
js.displayName = "@mantine/core/AccordionChevron";
var Ps = { root: "m_849cf0da" };
const ul = { underline: "hover" }, an = un((e) => {
  const { underline: t, className: n, unstyled: o, mod: r, ...s } = Z("Anchor", ul, e);
  return /* @__PURE__ */ l.jsx(Pe, {
    component: "a",
    className: qr({ [Ps.root]: !o }, n),
    ...s,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: o
  });
});
an.classes = Ps;
an.displayName = "@mantine/core/Anchor";
function Ds({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: st(e),
    height: st(e),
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
function Rd({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(Ds, { ...t });
}
var ks = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Sr = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: pn("overlay")
}, Ts = dn((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), En = fe((e) => {
  const t = Z("LoadingOverlay", Sr, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, transitionProps: c, loaderProps: u, overlayProps: p, visible: m, zIndex: d, attributes: h, onEnter: y, onEntered: g, onExit: b, onExited: v, ...x } = t, E = fn(), w = mt({
    name: "LoadingOverlay",
    classes: ks,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: a,
    varsResolver: Ts
  }), j = {
    ...Sr.overlayProps,
    ...p
  };
  return /* @__PURE__ */ l.jsx(yo, {
    transition: "fade",
    ...c,
    mounted: !!m,
    onEnter: y,
    onEntered: g,
    onExit: b,
    onExited: v,
    children: (S) => /* @__PURE__ */ l.jsxs(at, {
      ...w("root", { style: S }),
      ...x,
      children: [
        /* @__PURE__ */ l.jsx(Oi, {
          unstyled: i,
          ...u,
          ...w("loader", {
            className: u?.className,
            style: u?.style
          })
        }),
        /* @__PURE__ */ l.jsx(Ct, {
          ...j,
          ...w("overlay", {
            className: j?.className,
            style: j?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: p?.color || E.white
        }),
        /* @__PURE__ */ l.jsx(Ct, {
          ...j,
          ...w("overlay", {
            className: j?.className,
            style: j?.style
          }),
          lightHidden: !0,
          unstyled: i,
          color: p?.color || E.colors.dark[5]
        })
      ]
    })
  });
});
En.classes = ks;
En.varsResolver = Ts;
En.displayName = "@mantine/core/LoadingOverlay";
const [dl, ve] = wo("Menu component was not found in the tree"), Ms = f.createContext(null);
function As(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuCheckboxGroup", null, e), [s, i] = jt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), a = f.useCallback((c) => {
    i(s.includes(c) ? s.filter((u) => u !== c) : [...s, c]);
  }, [s, i]);
  return /* @__PURE__ */ l.jsx(Ms, {
    value: {
      values: s,
      onChange: a
    },
    children: r
  });
}
As.displayName = "@mantine/core/MenuCheckboxGroup";
const St = f.createContext(null);
function Is({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: i, children: a, disabled: c, dataDisabled: u, className: p, style: m, styles: d, classNames: h, buttonRef: y, others: g }) {
  const b = ve(), v = f.use(St), x = fn(), { dir: E } = ht(), w = f.useRef(null), j = ne(g.onClick, () => {
    u || (o(), s && b.closeDropdownImmediately());
  }), S = ne(g.onMouseMove, () => {
    if (!b.hasSearch) return;
    const N = w.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== w.current && z.closest("[data-menu-dropdown]") === N && z.removeAttribute("data-menu-active");
    });
  }), k = ne(g.onKeyDown, (N) => {
    N.key === "ArrowLeft" && v && (v.close(), v.focusParentItem());
  }), M = r ? x.variantColorResolver({
    color: r,
    theme: x,
    variant: "light"
  }) : void 0, $ = r ? vo({
    color: r,
    theme: x
  }) : null, I = b.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(_t, {
    onMouseDown: (N) => N.preventDefault(),
    ...g,
    unstyled: b.unstyled,
    tabIndex: b.menuItemTabIndex,
    ...b.getStyles("item", {
      className: p,
      style: m,
      styles: d,
      classNames: h
    }),
    ref: We(w, y),
    role: e,
    "aria-checked": t,
    disabled: c,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": c || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Eo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: b.loop,
      dir: E,
      orientation: "vertical",
      onKeyDown: k
    }),
    __vars: {
      "--menu-item-color": $?.isThemeColor && $?.shade === void 0 ? `var(--mantine-color-${$.color}-6)` : M?.color,
      "--menu-item-hover": M?.hover
    },
    children: [
      I && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemIndicator", {
          styles: d,
          classNames: h
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      a && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemLabel", {
          styles: d,
          classNames: h
        }),
        "data-menu-item-label": !0,
        children: a
      }),
      i && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemSection", {
          styles: d,
          classNames: h
        }),
        "data-position": "right",
        children: i
      })
    ]
  });
}
var Ie = {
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
const Oo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: p, "data-disabled": m, value: d, checked: h, defaultChecked: y, onChange: g, checkIcon: b, ref: v, ...x } = Z("MenuCheckboxItem", null, e), E = ve(), w = f.use(Ms), j = w && d !== void 0 ? w.values.includes(d) : void 0, [S, k] = jt({
    value: h ?? j,
    defaultValue: y,
    finalValue: !1,
    onChange: g
  }), M = b ?? E.checkIcon ?? /* @__PURE__ */ l.jsx(Ds, { size: 10 });
  return /* @__PURE__ */ l.jsx(Is, {
    role: "menuitemcheckbox",
    checked: S,
    indicator: M,
    onSelect: () => {
      g ? k(!S) : w && d !== void 0 ? w.onChange(d) : k(!S);
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: p,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: v,
    others: x,
    children: u
  });
});
Oo.classes = Ie;
Oo.displayName = "@mantine/core/MenuCheckboxItem";
function Ns(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("MenuContextMenu", null, e), r = zt(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = ve(), i = wn(), a = xs({
    childProps: r.props,
    disabled: n || i.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: i.reference,
    open: () => s.openDropdown()
  });
  return f.cloneElement(r, a);
}
Ns.displayName = "@mantine/core/MenuContextMenu";
const Lo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuDivider", null, e), a = ve();
  return /* @__PURE__ */ l.jsx(at, {
    ...a.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Lo.classes = Ie;
Lo.displayName = "@mantine/core/MenuDivider";
const fl = 500;
function jr(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function pl(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function Os({ enabled: e, opened: t, getDropdown: n }) {
  const o = f.useRef({
    buffer: "",
    timeoutId: null
  });
  return f.useEffect(() => {
    if (t && e) return;
    const r = o.current;
    r.timeoutId !== null && (window.clearTimeout(r.timeoutId), r.timeoutId = null), r.buffer = "";
  }, [t, e]), f.useEffect(() => () => {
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
    }, fl);
    const u = document.activeElement, p = u ? a.indexOf(u) : -1;
    let m = null;
    if (c.buffer.length === 1 || pl(c.buffer)) {
      const d = c.buffer[0], h = p + 1;
      for (let y = 0; y < a.length; y += 1) {
        const g = (h + y) % a.length;
        if (jr(a[g]).startsWith(d)) {
          m = a[g];
          break;
        }
      }
    } else for (let d = 0; d < a.length; d += 1) if (jr(a[d]).startsWith(c.buffer)) {
      m = a[d];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const Fo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onKeyDown: c, children: u, ref: p, ...m } = Z("MenuDropdown", null, e), d = f.useRef(null), h = ve(), y = Os({
    enabled: !h.hasSearch,
    opened: h.opened,
    getDropdown: () => d.current
  }), g = ne(c, (x) => {
    y(x), !(x.defaultPrevented || h.hasSearch) && (x.key === "ArrowUp" || x.key === "ArrowDown") && (x.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), b = ne(i, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.openDropdown()), v = ne(a, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.closeDropdown());
  return /* @__PURE__ */ l.jsxs(de.Dropdown, {
    ...m,
    onMouseEnter: b,
    onMouseLeave: v,
    role: "menu",
    "aria-orientation": "vertical",
    ref: We(p, d),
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
Fo.classes = Ie;
Fo.displayName = "@mantine/core/MenuDropdown";
const $o = un((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, leftSection: c, rightSection: u, children: p, disabled: m, "data-disabled": d, ref: h, ...y } = Z("MenuItem", null, e), g = ve(), b = f.use(St), v = fn(), { dir: x } = ht(), E = f.useRef(null), w = y, j = ne(w.onClick, () => {
    d || (typeof a == "boolean" ? a && g.closeDropdownImmediately() : g.closeOnItemClick && g.closeDropdownImmediately());
  }), S = ne(w.onMouseMove, () => {
    if (!g.hasSearch) return;
    const I = E.current?.closest("[data-menu-dropdown]");
    I && I.querySelectorAll("[data-menu-active]").forEach((N) => {
      N !== E.current && N.closest("[data-menu-dropdown]") === I && N.removeAttribute("data-menu-active");
    });
  }), k = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, M = i ? vo({
    color: i,
    theme: v
  }) : null, $ = ne(w.onKeyDown, (I) => {
    I.key === "ArrowLeft" && b && (b.close(), b.focusParentItem());
  });
  return /* @__PURE__ */ l.jsxs(_t, {
    onMouseDown: (I) => I.preventDefault(),
    ...y,
    unstyled: g.unstyled,
    tabIndex: g.menuItemTabIndex,
    ...g.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: We(E, h),
    role: "menuitem",
    disabled: m,
    "data-menu-item": !0,
    "data-disabled": m || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Eo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: x,
      orientation: "vertical",
      onKeyDown: $
    }),
    __vars: {
      "--menu-item-color": M?.isThemeColor && M?.shade === void 0 ? `var(--mantine-color-${M.color}-6)` : k?.color,
      "--menu-item-hover": k?.hover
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
      p && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: p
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
$o.classes = Ie;
$o.displayName = "@mantine/core/MenuItem";
const _o = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuLabel", null, e), a = ve();
  return /* @__PURE__ */ l.jsx(at, {
    ...a.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
_o.classes = Ie;
_o.displayName = "@mantine/core/MenuLabel";
const Ls = f.createContext(null);
function Fs(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuRadioGroup", null, e), [s, i] = jt({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(Ls, {
    value: {
      value: s,
      onChange: (a) => i(a)
    },
    children: r
  });
}
Fs.displayName = "@mantine/core/MenuRadioGroup";
function ml({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: st(e),
      height: st(e),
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
const zo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: p, "data-disabled": m, value: d, checked: h, onChange: y, checkIcon: g, ref: b, ...v } = Z("MenuRadioItem", null, e), x = ve(), E = f.use(Ls), w = h ?? (E ? E.value === d : !1), j = g ?? x.checkIcon ?? /* @__PURE__ */ l.jsx(ml, { size: 5 });
  return /* @__PURE__ */ l.jsx(Is, {
    role: "menuitemradio",
    checked: w,
    indicator: j,
    onSelect: () => {
      w || (y ? y(d) : E && E.onChange(d));
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: p,
    dataDisabled: m,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: b,
    others: v,
    children: u
  });
});
zo.classes = Ie;
zo.displayName = "@mantine/core/MenuRadioItem";
const hl = "[data-menu-item]:not([data-disabled])", gl = "[data-menu-active]";
function _n(e) {
  return e?.closest("[data-menu-dropdown]");
}
function yl(e) {
  return e ? Array.from(e.querySelectorAll(hl)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function Xn(e) {
  e && e.querySelectorAll(gl).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function qt(e, t) {
  Xn(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function zn(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const bl = { clearSearchOnClose: !0 }, Bo = fe((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: i, ref: a, ...c } = Z("MenuSearch", bl, e), u = ve(), p = f.useRef(null), m = We(a, p), d = f.useRef(r);
  d.current = r, f.useEffect(() => u.registerSearch(), [u.registerSearch]), f.useEffect(() => {
    i ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [i, u.searchExitClearRef]), f.useEffect(() => {
    u.opened || Xn(_n(p.current));
  }, [u.opened]);
  const h = ne(r, (b) => {
    Xn(_n(b.currentTarget));
  }), y = ne(o, (b) => {
    if (b.defaultPrevented) return;
    const v = _n(b.currentTarget), x = yl(v);
    if (b.key === "ArrowDown") {
      if (b.preventDefault(), x.length === 0) return;
      const E = zn(x);
      qt(x[E >= x.length - 1 ? u.loop ? 0 : E : E + 1] ?? null, v);
    } else if (b.key === "ArrowUp") {
      if (b.preventDefault(), x.length === 0) return;
      const E = zn(x);
      qt(x[E <= 0 ? E === -1 || u.loop ? x.length - 1 : 0 : E - 1] ?? null, v);
    } else if (b.key === "Home")
      b.preventDefault(), x.length > 0 && qt(x[0], v);
    else if (b.key === "End")
      b.preventDefault(), x.length > 0 && qt(x[x.length - 1], v);
    else if (b.key === "Enter") {
      if (b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229) return;
      const E = x[zn(x)];
      E && (b.preventDefault(), E.hasAttribute("data-sub-menu-item") ? (E.focus(), E.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : E.click());
    }
  }), g = u.getStyles("search");
  return /* @__PURE__ */ l.jsx(Li, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...c,
    ref: m,
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    onKeyDown: y,
    onChange: h,
    __staticSelector: "Menu"
  });
});
Bo.classes = Ie;
Bo.displayName = "@mantine/core/MenuSearch";
const Uo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onPointerEnter: c, onPointerLeave: u, onKeyDown: p, children: m, ref: d, ...h } = Z("MenuSubDropdown", null, e), y = f.useRef(null), g = ve(), b = f.use(St), v = Os({
    enabled: !g.hasSearch,
    opened: b?.opened ?? !1,
    getDropdown: () => y.current
  }), x = ne(p, (w) => {
    v(w), !w.ctrlKey && !w.metaKey && !w.altKey && w.key.length === 1 && w.key !== " " && w.stopPropagation();
  }), E = b?.getFloatingProps({
    onMouseEnter: i,
    onMouseLeave: a,
    onPointerEnter: c,
    onPointerLeave: u
  });
  return /* @__PURE__ */ l.jsx(de.Dropdown, {
    ...h,
    ...E,
    role: "menu",
    "aria-orientation": "vertical",
    ref: We(d, y, b?.setFloating),
    ...g.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: x,
    children: m
  });
});
Uo.classes = Ie;
Uo.displayName = "@mantine/core/MenuSubDropdown";
const Ho = un((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, leftSection: a, rightSection: c, children: u, disabled: p, "data-disabled": m, closeMenuOnClick: d, ref: h, ...y } = Z("MenuSubItem", null, e), g = ve(), b = f.use(St), v = fn(), { dir: x } = ht(), E = f.useRef(null), w = y, j = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, S = i ? vo({
    color: i,
    theme: v
  }) : null, k = ne(w.onKeyDown, (N) => {
    N.key === "ArrowRight" && (b?.open(), b?.focusFirstItem()), N.key === "ArrowLeft" && b?.parentContext && (b.parentContext.close(), b.parentContext.focusParentItem());
  }), M = ne(w.onClick, () => {
    !m && d && g.closeDropdownImmediately();
  }), $ = ne(w.onMouseMove, () => {
    if (!g.hasSearch) return;
    const N = E.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== E.current && z.closest("[data-menu-dropdown]") === N && z.removeAttribute("data-menu-active");
    });
  }), I = b?.getReferenceProps({
    onMouseEnter: w.onMouseEnter,
    onMouseLeave: w.onMouseLeave,
    onPointerEnter: w.onPointerEnter,
    onPointerLeave: w.onPointerLeave
  });
  return /* @__PURE__ */ l.jsxs(_t, {
    onMouseDown: (N) => N.preventDefault(),
    ...y,
    ...I,
    unstyled: g.unstyled,
    tabIndex: g.menuItemTabIndex,
    ...g.getStyles("item", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ref: We(E, h, b?.setReference),
    role: "menuitem",
    disabled: p,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": p || m || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: M,
    onMouseMove: $,
    onKeyDown: Eo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: x,
      orientation: "vertical",
      onKeyDown: k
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
        children: c || /* @__PURE__ */ l.jsx(js, {
          ...g.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Ho.classes = Ie;
Ho.displayName = "@mantine/core/MenuSubItem";
function $s({ children: e, refProp: t }) {
  if (!xo(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return ve(), /* @__PURE__ */ l.jsx(de.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
$s.displayName = "@mantine/core/MenuSubTarget";
const vl = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function kt(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: i, onChange: a, ...c } = Z("MenuSub", vl, e), u = Yr(), [p, m] = jt({
    value: i,
    finalValue: !1,
    onChange: a
  }), d = f.use(St), h = ve(), { dir: y } = ht(), g = gs(y, r), b = d?.registerOpenSub ?? h.registerOpenSub, v = f.useRef(null), x = f.useCallback((z) => {
    const O = v.current;
    return O && O !== z && O(), v.current = z, () => {
      v.current === z && (v.current = null);
    };
  }, []), E = f.useRef(m);
  E.current = m;
  const w = f.useCallback(() => E.current(!0), []), j = f.useCallback(() => E.current(!1), []);
  f.useEffect(() => {
    if (p)
      return b(j);
  }, [
    p,
    b,
    j
  ]);
  const { context: S, refs: k } = fs({
    placement: g,
    open: p,
    onOpenChange: (z) => {
      z ? w() : j();
    }
  }), { getReferenceProps: M, getFloatingProps: $ } = Wc([zc(S, {
    handleClose: s ? Yc(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), I = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), N = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ l.jsx(St, {
    value: {
      opened: p,
      close: j,
      open: w,
      focusFirstItem: I,
      focusParentItem: N,
      parentContext: d,
      setReference: k.setReference,
      setFloating: k.setFloating,
      getReferenceProps: M,
      getFloatingProps: $,
      registerOpenSub: x
    },
    children: /* @__PURE__ */ l.jsx(de, {
      opened: p,
      onChange: (z) => z ? w() : j(),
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
kt.Target = $s;
kt.Dropdown = Uo;
kt.Item = Ho;
const xl = { refProp: "ref" };
function _s(e) {
  const { children: t, refProp: n, ...o } = Z("MenuTarget", xl, e), r = zt(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = ve(), i = r.props, a = ne(i.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), c = ne(i.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = ne(i.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ l.jsx(de.Target, {
    refProp: n,
    popupType: "menu",
    ...o,
    children: f.cloneElement(r, {
      onClick: a,
      onMouseEnter: c,
      onMouseLeave: u,
      "data-expanded": s.opened ? !0 : void 0
    })
  });
}
_s.displayName = "@mantine/core/MenuTarget";
const wl = {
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
}, te = fe((e) => {
  const t = Z("Menu", wl, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: i, trapFocus: a, onChange: c, closeOnItemClick: u, loop: p, closeOnEscape: m, trigger: d, openDelay: h, closeDelay: y, classNames: g, styles: b, unstyled: v, variant: x, vars: E, menuItemTabIndex: w, keepMounted: j, withInitialFocusPlaceholder: S, attributes: k, onExitTransitionEnd: M, alignItemsLabels: $, checkIcon: I, ...N } = t, z = mt({
    name: "Menu",
    classes: Ie,
    props: t,
    classNames: g,
    styles: b,
    unstyled: v,
    attributes: k
  }), [O, R] = jt({
    value: s,
    defaultValue: i,
    finalValue: !1,
    onChange: c
  }), [_, F] = f.useState(!1), P = () => {
    R(!1), F(!1), O && r?.();
  }, C = () => {
    R(!0), !O && o?.();
  }, A = () => {
    O ? P() : C();
  }, { openDropdown: T, closeDropdown: X } = el({
    open: C,
    close: P,
    closeDelay: y,
    openDelay: h
  }), B = f.useRef(null), W = f.useCallback((ye) => {
    const pe = B.current;
    return pe && pe !== ye && pe(), B.current = ye, () => {
      B.current === ye && (B.current = null);
    };
  }, []), se = f.useRef(0), [K, q] = f.useState(!1), oe = f.useCallback(() => (se.current += 1, se.current === 1 && q(!0), () => {
    se.current -= 1, se.current === 0 && q(!1);
  }), []), Y = f.useRef(null), G = () => {
    Y.current?.(), M?.();
  }, re = (ye) => Wi("[data-menu-item]", "[data-menu-dropdown]", ye), { resolvedClassNames: ae, resolvedStyles: J } = bo({
    classNames: g,
    styles: b,
    props: t
  });
  return /* @__PURE__ */ l.jsx(dl, {
    value: {
      getStyles: z,
      opened: O,
      toggleDropdown: A,
      getItemIndex: re,
      openedViaClick: _,
      setOpenedViaClick: F,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? P : X,
      openDropdown: d === "click" ? C : T,
      closeDropdownImmediately: P,
      loop: p,
      trigger: d,
      unstyled: v,
      menuItemTabIndex: w,
      withInitialFocusPlaceholder: S,
      registerOpenSub: W,
      hasSearch: K,
      registerSearch: oe,
      searchExitClearRef: Y,
      alignItemsLabels: $,
      checkIcon: I
    },
    children: /* @__PURE__ */ l.jsx(de, {
      returnFocus: !0,
      ...N,
      opened: O,
      onChange: A,
      defaultOpened: i,
      trapFocus: j ? !1 : a,
      closeOnEscape: m,
      __staticSelector: "Menu",
      classNames: ae,
      styles: J,
      unstyled: v,
      variant: x,
      keepMounted: j,
      onExitTransitionEnd: G,
      children: n
    })
  });
});
te.displayName = "@mantine/core/Menu";
te.classes = Ie;
te.Item = $o;
te.Label = _o;
te.Dropdown = Fo;
te.Target = _s;
te.Divider = Lo;
te.Search = Bo;
te.Sub = kt;
te.CheckboxItem = Oo;
te.CheckboxGroup = As;
te.RadioItem = zo;
te.RadioGroup = Fs;
te.ContextMenu = Ns;
const [El, Rl] = wo("Dropzone component was not found in tree");
function Vo(e) {
  const t = (n) => {
    const { children: o, ...r } = Z(`Dropzone${er(e)}`, {}, n), s = Rl(), i = xo(o) ? o : /* @__PURE__ */ l.jsx("span", { children: o });
    return s[e] ? f.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${er(e)}`, t;
}
const Cl = Vo("accept"), Sl = Vo("reject"), jl = Vo("idle");
var Nt = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const zs = /* @__PURE__ */ new Map([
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
var Pl = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function ft(e, t, n) {
  const o = e, { webkitRelativePath: r } = e, s = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof o.path != "string" && Pr(o, "path", s), n !== void 0 && Object.defineProperty(o, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Pr(o, "relativePath", s), o;
}
function Dl(e, t = zs) {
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
function Pr(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const kl = [".DS_Store", "Thumbs.db"];
async function Tl(e, { mimeTypes: t = zs } = {}) {
  return (await Ml(e)).map((n) => n instanceof File ? Dl(n, t) : n);
}
async function Ml(e) {
  return Ot(e) && Bs(e.dataTransfer) ? Ll(e.dataTransfer, e.type) : Al(e) ? Fl(e.clipboardData) : Il(e) ? Nl(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Ol(e) : [];
}
function Bs(e) {
  return Ot(e);
}
function Al(e) {
  return Ot(e) && Bs(e.clipboardData);
}
function Il(e) {
  return Ot(e) && Ot(e.target);
}
function Ot(e) {
  return typeof e == "object" && e !== null;
}
function Nl(e) {
  return cn(e.target.files).map((t) => ft(t));
}
async function Ol(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => ft(t));
}
async function Ll(e, t) {
  const n = cn(e.items).filter((o) => o.kind === "file");
  return t !== "drop" ? n : Us(Hs(await Promise.all(n.map($l))));
}
function Fl(e) {
  const t = cn(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return Us((t.length > 0 ? t : cn(e.files)).map((n) => ft(n)));
}
function Us(e) {
  return e.filter((t) => kl.indexOf(t.name) === -1);
}
function cn(e) {
  return e === null ? [] : Array.from(e);
}
async function $l(e) {
  if (typeof e.webkitGetAsEntry != "function") return Dr(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await Vs(e);
    return n?.kind === "directory" ? Ks(n, `/${n.name}`) : Ws(t);
  }
  return Dr(e, t);
}
function Hs(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...Hs(n)) : t.push(n);
  return t;
}
async function Dr(e, t) {
  const n = e.getAsFile(), o = await Vs(e);
  if (o != null) {
    const r = n ?? await o.getFile();
    return r.handle = o, ft(r);
  }
  if (!n) throw new Pl(e);
  return ft(n, t?.fullPath ?? void 0);
}
async function Vs(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function Ks(e, t) {
  const n = [];
  for await (const o of e.values()) {
    const r = `${t}/${o.name}`;
    if (o.kind === "directory") n.push(...await Ks(o, r));
    else {
      const s = await o.getFile();
      n.push(ft(s, r, o));
    }
  }
  return n;
}
async function _l(e) {
  return e.isDirectory ? Ws(e) : zl(e);
}
function Ws(e) {
  const t = e.createReader();
  return new Promise((n, o) => {
    const r = [];
    function s() {
      t.readEntries(async (i) => {
        if (i.length) {
          const a = Promise.all(i.map(_l));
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
async function zl(e) {
  return new Promise((t, n) => {
    e.file((o) => {
      t(ft(o, e.fullPath));
    }, (o) => {
      n(o);
    });
  });
}
function Bn(e, t) {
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
const Bl = typeof Bn == "function" ? Bn : Bn.default, Ul = "file-invalid-type", Hl = "file-too-large", Vl = "file-too-small", Kl = "too-many-files";
function Wl(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Ul,
    message: `File type must be ${n}`
  };
}
const kr = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function Gs(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < kr.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${kr[n]}`;
}
function Tr(e) {
  return {
    code: Hl,
    message: `File is larger than ${Gs(e)}`
  };
}
function Mr(e) {
  return {
    code: Vl,
    message: `File is smaller than ${Gs(e)}`
  };
}
const qs = {
  code: Kl,
  message: "Too many files"
};
function Gl(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function Ys(e, t) {
  const n = e.type === "application/x-moz-file" || Bl(e, t ?? "") || Gl(e);
  return [n, n ? null : Wl(t)];
}
function Xs(e, t, n) {
  if (Ee(e.size))
    if (Ee(t) && Ee(n)) {
      if (e.size > n) return [!1, Tr(n)];
      if (e.size < t) return [!1, Mr(t)];
    } else {
      if (Ee(t) && e.size < t) return [!1, Mr(t)];
      if (Ee(n) && e.size > n) return [!1, Tr(n)];
    }
  return [!0, null];
}
function Ee(e) {
  return e != null;
}
function ql(e) {
  return e != null && typeof e.then == "function";
}
function Yl({ files: e, accept: t, minSize: n, maxSize: o, multiple: r, maxFiles: s = 0, validator: i, getErrorMessage: a }) {
  const c = [], u = [], p = (d, h) => a && typeof File < "u" && h instanceof File ? {
    ...d,
    message: a(d, h)
  } : d;
  e.forEach((d) => {
    const [h, y] = Ys(d, t), [g, b] = Xs(d, n, o);
    h && g ? c.push(d) : u.push({
      file: d,
      errors: [y, b].filter((v) => v != null).map((v) => p(v, d))
    });
  });
  const m = r ? s >= 1 ? s : Number.POSITIVE_INFINITY : 1;
  return c.length > m && c.slice(m).forEach((d) => {
    u.push({
      file: d,
      errors: [p(qs, d)]
    });
  }), u.length > 0 ? {
    verdict: "reject",
    rejections: u
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: u
  };
}
function At(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function xt(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Xl) : !!e.target && !!e.target.files;
}
function Xl(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Ar(e) {
  e.preventDefault();
}
function Jl(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function Zl(e) {
  return e.indexOf("Edge/") !== -1;
}
function Ql(e = window.navigator.userAgent) {
  return Jl(e) || Zl(e);
}
function je(...e) {
  return (t, ...n) => e.some((o) => (!At(t) && o && o(t, ...n), At(t)));
}
function eu() {
  return "showOpenFilePicker" in window;
}
function Lt(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function Js(e) {
  if (Ee(e))
    return Array.isArray(e) ? e.filter((t) => Ee(t) && Ee(t.accept)) : [{ accept: e }];
}
function tu(e) {
  const t = [], n = Object.keys(e);
  for (const o of Object.values(e)) for (const r of Lt(o)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function nu(e) {
  const t = Js(e);
  if (!Ee(t)) return;
  const n = {};
  for (const o of t) for (const [r, s] of Object.entries(o.accept)) {
    const i = n[r] ?? (n[r] = []);
    for (const a of Lt(s)) i.includes(a) || i.push(a);
  }
  return n;
}
function ou(e) {
  const t = Js(e);
  if (!Ee(t)) return;
  const n = t.map((o) => {
    const r = Object.entries(o.accept).filter(([s, i]) => {
      let a = !0;
      return Zs(s) || (console.warn(`Skipped "${s}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), a = !1), (!(Array.isArray(i) || typeof i == "string") || !Lt(i).every(Jn)) && (console.warn(`Skipped "${s}" because an invalid file extension was provided.`), a = !1), a;
    }).reduce((s, [i, a]) => (s[i] = Lt(a), s), {});
    return {
      description: Ee(o.description) && o.description !== "" ? o.description : tu(r),
      accept: r
    };
  }).filter((o) => Object.keys(o.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Ir(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (Ee(e)) return Object.entries(e).reduce((n, [o, r]) => {
    const s = Lt(r);
    return t && au(o) && s.some(Jn) ? n.push(...s) : n.push(o, ...s), n;
  }, []).filter((n) => Zs(n) || Jn(n)).join(",");
}
function ru(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function su(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function iu(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Zs(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function au(e) {
  return e.endsWith("/*");
}
function Jn(e) {
  return /^.*\.[\w]+$/.test(e);
}
const cu = f.forwardRef(({ children: e, ...t }, n) => {
  const { open: o, ...r } = Qs(t);
  return f.useImperativeHandle(n, () => ({ open: o }), [o]), /* @__PURE__ */ l.jsx(l.Fragment, { children: e?.({
    ...r,
    open: o
  }) });
});
cu.displayName = "Dropzone";
const Zn = {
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
function Qs(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: o = Tl, maxSize: r = Number.POSITIVE_INFINITY, minSize: s = 0, multiple: i = !0, maxFiles: a = 0, onDragEnter: c, onDragLeave: u, onDragOver: p, onDrop: m, onDropAccepted: d, onDropRejected: h, onFileDialogCancel: y, onFileDialogOpen: g, useFsAccessApi: b = !1, autoFocus: v = !1, preventDropOnDocument: x = !0, noClick: E = !1, noKeyboard: w = !1, noDrag: j = !1, noDragEventsBubbling: S = !1, noPaste: k = !1, onError: M, validator: $, getErrorMessage: I } = e, N = f.useMemo(() => nu(t), [t]), z = f.useMemo(() => Ir(N), [N]), O = f.useMemo(() => Ir(N, { omitWildcardMimeTypesWithExtensions: !0 }), [N]), R = f.useMemo(() => ou(t), [t]), _ = f.useMemo(() => typeof g == "function" ? g : Nr, [g]), F = f.useMemo(() => typeof y == "function" ? y : Nr, [y]), P = f.useRef(null), C = f.useRef(null), [A, T] = f.useReducer(lu, Zn), { isFocused: X, isFileDialogActive: B } = A, W = f.useRef(B);
  W.current = B;
  const se = f.useRef(null), K = f.useCallback(() => {
    se.current?.abort();
    const D = new AbortController();
    return se.current = D, T({
      type: "setProcessing",
      isProcessing: !0
    }), D.signal;
  }, []), q = f.useCallback((D) => {
    D.aborted || T({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), oe = f.useRef(typeof window < "u" && window.isSecureContext && b && eu()), Y = () => {
    !oe.current && B && setTimeout(() => {
      if (C.current) {
        const { files: D } = C.current;
        D?.length || (T({ type: "closeDialog" }), F());
      }
    }, 300);
  };
  f.useEffect(() => (window.addEventListener("focus", Y, !1), () => {
    window.removeEventListener("focus", Y, !1);
  }), [
    C,
    B,
    F,
    oe
  ]);
  const G = f.useRef([]), re = f.useRef([]), ae = (D) => {
    P.current && D.target && P.current.contains(D.target) && D.defaultPrevented || (D.preventDefault(), G.current = []);
  };
  f.useEffect(() => (x && (document.addEventListener("dragover", Ar, !1), document.addEventListener("drop", ae, !1)), () => {
    x && (document.removeEventListener("dragover", Ar), document.removeEventListener("drop", ae));
  }), [P, x]), f.useEffect(() => {
    const D = (Ne) => {
      Ne.target && (re.current = [...re.current, Ne.target]), xt(Ne) && T({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, U = (Ne) => {
      re.current = re.current.filter((Qe) => Qe !== Ne.target && Qe !== null), !(re.current.length > 0) && T({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, V = () => {
      re.current = [], T({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, Se = () => {
      re.current = [], T({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", D, !1), document.addEventListener("dragleave", U, !1), document.addEventListener("dragend", V, !1), document.addEventListener("drop", Se, !1), () => {
      document.removeEventListener("dragenter", D), document.removeEventListener("dragleave", U), document.removeEventListener("dragend", V), document.removeEventListener("drop", Se);
    };
  }, [P]), f.useEffect(() => (!n && v && P.current && P.current.focus(), () => {
  }), [
    P,
    v,
    n
  ]);
  const J = f.useCallback((D) => {
    M ? M(D) : console.error(D);
  }, [M]), ye = f.useCallback((D) => {
    D.preventDefault(), D.persist?.(), ct(D), !W.current && (G.current = [...G.current, D.target], xt(D) && Promise.resolve(o(D)).then((U) => {
      if (At(D) && !S) return;
      const V = U.length > 0 ? Yl({
        files: U,
        accept: z,
        minSize: s,
        maxSize: r,
        multiple: i,
        maxFiles: a,
        validator: $,
        getErrorMessage: I
      }) : null;
      T({
        isDragAccept: V?.verdict === "accept",
        isDragReject: V?.verdict === "reject",
        isDragUnknown: V?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: V?.rejections ?? [],
        type: "setDraggedFiles"
      }), c && c(D);
    }).catch((U) => J(U)));
  }, [
    o,
    c,
    J,
    S,
    z,
    s,
    r,
    i,
    a,
    $,
    I
  ]), pe = f.useCallback((D) => {
    if (D.preventDefault(), D.persist?.(), ct(D), W.current) return !1;
    const U = xt(D);
    if (U && D.dataTransfer) try {
      D.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return U && p && p(D), !1;
  }, [p, S]), Xe = f.useCallback((D) => {
    D.preventDefault(), D.persist?.(), ct(D);
    const U = G.current.filter((Se) => P.current?.contains(Se)), V = U.indexOf(D.target);
    V !== -1 && U.splice(V, 1), G.current = U, !(U.length > 0) && (T({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), xt(D) && u && u(D));
  }, [
    P,
    u,
    S
  ]), we = f.useCallback(async (D, U, V) => {
    const Se = (ce, me) => I ? {
      ...ce,
      message: I(ce, me)
    } : ce, Ne = (ce) => {
      const me = [], Oe = [];
      ce.forEach(({ file: Le, accepted: ki, acceptError: Ti, sizeMatch: Mi, sizeError: Ai, customErrors: Pn }) => {
        if (ki && Mi && !Pn) me.push(Le);
        else {
          let Dn = [Ti, Ai];
          Pn && (Dn = Dn.concat(Pn)), Oe.push({
            file: Le,
            errors: Dn.filter((kn) => kn != null).map((kn) => Se(kn, Le))
          });
        }
      });
      const bt = i ? a >= 1 ? a : Number.POSITIVE_INFINITY : 1;
      me.length > bt && me.splice(bt).forEach((Le) => {
        Oe.push({
          file: Le,
          errors: [Se(qs, Le)]
        });
      }), T({
        acceptedFiles: me,
        fileRejections: Oe,
        type: "setFiles"
      }), m && m(me, Oe, U), Oe.length > 0 && h && h(Oe, U), me.length > 0 && d && d(me, U);
    }, Qe = D.map((ce) => {
      const [me, Oe] = Ys(ce, O), [bt, Le] = Xs(ce, s, r);
      return {
        file: ce,
        accepted: me,
        acceptError: Oe,
        sizeMatch: bt,
        sizeError: Le,
        customErrors: $ ? $(ce) : null
      };
    });
    if (!Qe.some(({ customErrors: ce }) => ql(ce))) {
      Ne(Qe);
      return;
    }
    let Kt;
    try {
      Kt = await Promise.all(Qe.map(async ({ customErrors: ce, ...me }) => ({
        ...me,
        customErrors: await ce
      })));
    } catch (ce) {
      V.aborted || (q(V), J(ce));
      return;
    }
    V.aborted || Ne(Kt);
  }, [
    T,
    i,
    O,
    s,
    r,
    a,
    m,
    d,
    h,
    $,
    I,
    J,
    q
  ]), Je = f.useCallback((D) => {
    if (D.preventDefault(), D.persist?.(), ct(D), G.current = [], !(W.current && D.dataTransfer) && (T({ type: "reset" }), xt(D))) {
      const U = K();
      Promise.resolve(o(D)).then((V) => {
        if (!U.aborted) {
          if (At(D) && !S) {
            q(U);
            return;
          }
          return we(V, D, U);
        }
      }).catch((V) => {
        U.aborted || (q(U), J(V));
      });
    }
  }, [
    o,
    we,
    J,
    S,
    K,
    q
  ]), gt = f.useCallback((D) => {
    if (!xt(D)) return;
    D.preventDefault(), D.persist?.(), ct(D);
    const U = K();
    Promise.resolve(o(D)).then((V) => {
      if (!U.aborted) {
        if (At(D) && !S) {
          q(U);
          return;
        }
        return we(V, D, U);
      }
    }).catch((V) => {
      U.aborted || (q(U), J(V));
    });
  }, [
    o,
    we,
    J,
    S,
    K,
    q
  ]), Ze = f.useCallback(() => {
    if (oe.current) {
      T({ type: "openDialog" }), _();
      const D = {
        multiple: i,
        types: R
      };
      let U;
      window.showOpenFilePicker(D).then((V) => (U = K(), o(V))).then((V) => {
        if (T({ type: "closeDialog" }), !U.aborted)
          return we(V, null, U);
      }).catch((V) => {
        U && q(U), ru(V) ? (F(V), T({ type: "closeDialog" })) : su(V) || iu(V) ? (oe.current = !1, C.current ? (C.current.value = "", C.current.click()) : J(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : J(V);
      });
      return;
    }
    C.current && (T({ type: "openDialog" }), _(), C.current.value = "", C.current.click());
  }, [
    T,
    _,
    F,
    b,
    we,
    J,
    R,
    i,
    K,
    q
  ]), Ut = f.useCallback((D) => {
    P.current?.isEqualNode(D.target) && (D.key === " " || D.key === "Enter" || D.keyCode === 32 || D.keyCode === 13) && (D.preventDefault(), Ze());
  }, [P, Ze]), Ht = f.useCallback(() => {
    T({ type: "focus" });
  }, []), Vt = f.useCallback(() => {
    T({ type: "blur" });
  }, []), Tt = f.useCallback(() => {
    E || (Ql() ? setTimeout(Ze, 0) : Ze());
  }, [E, Ze]), Q = (D) => n ? null : D, Mt = (D) => w ? null : Q(D), yt = (D) => j ? null : Q(D), jn = (D) => k ? null : Q(D), ct = (D) => {
    S && D.stopPropagation();
  }, He = f.useMemo(() => ({ refKey: D = "ref", role: U, onKeyDown: V, onFocus: Se, onBlur: Ne, onClick: Qe, onDragEnter: Kt, onDragOver: ce, onDragLeave: me, onDrop: Oe, onPaste: bt, ...Le } = {}) => ({
    onKeyDown: Mt(je(V, Ut)),
    onFocus: Mt(je(Se, Ht)),
    onBlur: Mt(je(Ne, Vt)),
    onClick: Q(je(Qe, Tt)),
    onDragEnter: yt(je(Kt, ye)),
    onDragOver: yt(je(ce, pe)),
    onDragLeave: yt(je(me, Xe)),
    onDrop: yt(je(Oe, Je)),
    onPaste: jn(je(bt, gt)),
    role: typeof U == "string" && U !== "" ? U : "presentation",
    [D]: P,
    ...!n && !w ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Le
  }), [
    P,
    Ut,
    Ht,
    Vt,
    Tt,
    ye,
    pe,
    Xe,
    Je,
    gt,
    w,
    j,
    k,
    n
  ]), Pi = f.useCallback((D) => {
    D.stopPropagation();
  }, []), Di = f.useMemo(() => ({ refKey: D = "ref", onChange: U, onClick: V, ...Se } = {}) => ({
    accept: O,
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
    onChange: Q(je(U, Je)),
    onClick: Q(je(V, Pi)),
    tabIndex: -1,
    [D]: C,
    ...Se
  }), [
    C,
    t,
    i,
    Je,
    n
  ]);
  return {
    ...A,
    isFocused: X && !n,
    getRootProps: He,
    getInputProps: Di,
    rootRef: P,
    inputRef: C,
    open: Q(Ze)
  };
}
function lu(e, t) {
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
        ...Zn,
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
      return { ...Zn };
    default:
      return e;
  }
}
function Nr() {
}
function uu(e) {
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
function du(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? uu(n) : n);
}
const fu = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, ei = dn((e, { radius: t, variant: n, acceptColor: o, rejectColor: r }) => {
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
    "--dropzone-radius": go(t),
    "--dropzone-accept-color": s.color,
    "--dropzone-accept-bg": s.background,
    "--dropzone-reject-color": i.color,
    "--dropzone-reject-bg": i.background
  } };
}), qe = fe((e) => {
  const t = Z("Dropzone", fu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, radius: c, disabled: u, loading: p, multiple: m, maxSize: d, accept: h, children: y, onDropAny: g, onDrop: b, onReject: v, openRef: x, name: E, maxFiles: w, autoFocus: j, activateOnClick: S, activateOnDrag: k, dragEventsBubbling: M, activateOnKeyboard: $, onDragEnter: I, onDragLeave: N, onDragOver: z, onFileDialogCancel: O, onFileDialogOpen: R, preventDropOnDocument: _, useFsAccessApi: F, getFilesFromEvent: P, validator: C, rejectColor: A, acceptColor: T, enablePointerEvents: X, loaderProps: B, inputProps: W, mod: se, attributes: K, ...q } = t, oe = mt({
    name: "Dropzone",
    classes: Nt,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: K,
    vars: a,
    varsResolver: ei
  }), { getRootProps: Y, getInputProps: G, isDragAccept: re, isDragReject: ae, isDragActive: J, open: ye } = Qs({
    onDrop: g,
    onDropAccepted: b,
    onDropRejected: v,
    disabled: u || p,
    accept: Array.isArray(h) ? h.reduce((Je, gt) => ({
      ...Je,
      [gt]: []
    }), {}) : h,
    multiple: m,
    maxSize: d,
    maxFiles: w,
    autoFocus: j,
    noClick: !S,
    noDrag: !k,
    noDragEventsBubbling: !M,
    noKeyboard: !$,
    onDragEnter: I,
    onDragLeave: N,
    onDragOver: z,
    onFileDialogCancel: O,
    onFileDialogOpen: R,
    preventDropOnDocument: _,
    useFsAccessApi: F,
    validator: C,
    ...P ? { getFilesFromEvent: du(P) } : null
  });
  tn(x, ye);
  const pe = J && re, Xe = J && ae, we = !pe && !Xe;
  return /* @__PURE__ */ l.jsx(El, {
    value: {
      accept: pe,
      reject: Xe,
      idle: we
    },
    children: /* @__PURE__ */ l.jsxs(at, {
      ...Y(),
      ...oe("root", { focusable: !0 }),
      ...q,
      mod: [{
        accept: pe,
        reject: Xe,
        idle: we,
        disabled: u,
        loading: p,
        "activate-on-click": S
      }, se],
      children: [
        /* @__PURE__ */ l.jsx(En, {
          visible: p,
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
          children: y
        })
      ]
    })
  });
});
qe.classes = Nt;
qe.varsResolver = ei;
qe.displayName = "@mantine/dropzone/Dropzone";
qe.Accept = Cl;
qe.Idle = jl;
qe.Reject = Sl;
const pu = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: pn("max"),
  withinPortal: !0
}, Ko = fe((e) => {
  const t = Z("DropzoneFullScreen", pu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, active: c, onDrop: u, onReject: p, zIndex: m, withinPortal: d, portalProps: h, attributes: y, mod: g, ...b } = t, v = mt({
    name: "DropzoneFullScreen",
    classes: Nt,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: y,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: x, resolvedStyles: E } = bo({
    classNames: n,
    styles: s,
    props: t
  }), [w, j] = f.useState(0), [S, { open: k, close: M }] = oa(!1), $ = (N) => {
    N.dataTransfer?.types.includes("Files") && (j((z) => z + 1), k());
  }, I = () => {
    j((N) => N - 1);
  };
  return f.useEffect(() => {
    w === 0 && M();
  }, [w]), f.useEffect(() => {
    if (c)
      return document.addEventListener("dragenter", $, !1), document.addEventListener("dragleave", I, !1), () => {
        document.removeEventListener("dragenter", $, !1), document.removeEventListener("dragleave", I, !1);
      };
  }, [c]), /* @__PURE__ */ l.jsx(xn, {
    ...h,
    withinPortal: d,
    children: /* @__PURE__ */ l.jsx(at, {
      ...v("fullScreen", { style: {
        opacity: S ? 1 : 0,
        pointerEvents: S ? "all" : "none",
        zIndex: m
      } }),
      children: /* @__PURE__ */ l.jsx(qe, {
        activateOnClick: !1,
        ...b,
        classNames: x,
        styles: E,
        unstyled: i,
        className: Nt.dropzone,
        onDrop: (N) => {
          u?.(N), M(), j(0);
        },
        onReject: (N) => {
          p?.(N), M(), j(0);
        }
      })
    })
  });
});
Ko.classes = Nt;
Ko.displayName = "@mantine/dropzone/DropzoneFullScreen";
qe.FullScreen = Ko;
const mu = qe;
function Rn() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function ti(e) {
  return e.layers ?? [];
}
function hu(e) {
  return e.version ?? 0;
}
class Ce extends Error {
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
    throw Rn(), new Ce("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new Ce(o, r, s);
  }
  if (n.status !== 204)
    return await n.json();
}
async function Cd(e = "", t = 200, n = {}) {
  const o = new URLSearchParams({ limit: String(t) });
  e && o.set("query", e), n.sort && o.set("sort", n.sort), n.templatesOnly && o.set("templatesOnly", "true");
  const r = await H(
    `/api/projects?${o.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: r.projects, unreadable: r.unreadable ?? [] };
}
async function Sd(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`);
}
function gu(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function jd(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${gu(e.id)}?view=gallery`;
}
async function Pd(e, t, n, o, r) {
  return H("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function Dd(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function kd(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Td(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
const pt = /* @__PURE__ */ new Map();
function Md(e, t) {
  t === null ? pt.delete(e) : pt.set(e, t);
}
function Ad(e) {
  return pt.get(e) ?? null;
}
function Cn(e, t) {
  return e ? `${t}${t.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(e)}` : t;
}
function ni(e, t) {
  return e ? { ...t, pageId: e } : t;
}
async function Id(e) {
  return Bt(`/api/projects/${encodeURIComponent(e)}/pages`, void 0, null);
}
async function Nd(e, t, n) {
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
function oi(e, t) {
  const n = Qn.get(e);
  if (t && n && t !== n)
    throw new Ce("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
}
const Qn = /* @__PURE__ */ new Map();
function Od(e, t) {
  t === null ? Qn.delete(e) : Qn.set(e, t);
}
async function Or(e, t) {
  return H(Cn(t, `/api/projects/${encodeURIComponent(e)}/document`));
}
async function Ld(e, t) {
  try {
    return await Or(e, t);
  } catch (n) {
    if (t !== null && n instanceof Ce && n.code === "noSuchPage") return Or(e, null);
    throw n;
  }
}
async function Fd(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function Bt(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw Rn(), new Ce("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, i = null;
    try {
      const a = await o.json();
      r = a?.error?.code ?? r, s = a?.error?.message ?? s, i = a?.error?.details ?? null;
    } catch {
    }
    throw new Ce(r, s, i);
  }
  return await o.json();
}
async function $d() {
  return Bt("/api/open-tabs", void 0, { projects: [], active: null });
}
async function _d(e) {
  await Bt("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function zd(e) {
  return (await Bt(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Bd(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return H(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Ud(e, t, n, o, r = !1) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ni(t, {
        operation: n,
        expectedVersion: o,
        dryRun: r,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
}
async function Hd(e, t, n, o, r) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ni(t, {
        expectedVersion: r,
        label: n,
        commands: o,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
}
const Vd = ["bar", "column", "line", "area", "pie", "donut", "scatter"], yu = ["chart", "table", "qr"], bu = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Kd(e, t, n, o) {
  return oi(e, t), H(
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
async function Wd(e, t, n, o, r) {
  return oi(e, t), H(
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
function Gd(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of yu) {
    const o = t[bu[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function qd(e, t) {
  return H(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...t })
  });
}
async function Yd(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Xd(e, t, n, o = {}) {
  const r = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print", "pdfMode", "pageSize"])
    o[i] !== void 0 && (r[i] = o[i]);
  const s = pt.get(e);
  return s && o.format !== "pdf" && o.pages === void 0 && (r.pageId = s), H(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function Jd() {
  const e = await Bt("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Zd(e) {
  return H(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Qd() {
  await H("/api/shutdown", { method: "POST" });
}
async function ef() {
  return H("/api/version");
}
async function tf() {
  return H("/api/agent-access");
}
async function nf() {
  return H("/api/agent-sessions");
}
async function of() {
  return H("/api/activity", { cache: "no-store" });
}
function rf(e, t, n, o) {
  return H(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: o,
    redirect: "error"
  });
}
async function sf() {
  return H("/api/update-status");
}
async function af(e) {
  return H("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function cf(e, t, n) {
  const o = await fetch(
    Cn(t, `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(n.name)}`),
    {
      method: "POST",
      headers: { "content-type": n.type || "application/octet-stream" },
      body: n
    }
  );
  if (o.status === 401)
    throw Rn(), new Ce("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText;
    try {
      const i = await o.json();
      r = i?.error?.code ?? r, s = i?.error?.message ?? s;
    } catch {
    }
    throw new Ce(r, s, null);
  }
  return await o.json();
}
const lf = ["fill", "contain", "cover"], uf = 8;
function df(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function ff(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const pf = [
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
], mf = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function hf(e) {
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
function gf(e) {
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
async function yf(e) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function bf(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function vf(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function xf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function wf(e, t, n = 1, o) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function Ef(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function Rf() {
  return (await H("/api/fonts")).families;
}
function Cf(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function Sf() {
  return (await H(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function jf() {
  const e = await H("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function Pf(e) {
  return H(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Df(e) {
  return H(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function kf() {
  return H("/api/fonts/catalogue");
}
async function Tf(e) {
  return H("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Mf(e, t) {
  return Cn(pt.get(e), `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`);
}
async function Af(e, t) {
  return URL.createObjectURL(await ri(e, t));
}
function If(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
function Nf(e) {
  return e instanceof Ce ? e.status === null ? !0 : e.status < 500 && ![408, 425, 429].includes(e.status) : !1;
}
async function ri(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw Rn(), new Ce("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new Ce(o, r, s, n.status);
  }
  return await n.blob();
}
function eo(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode);
  const s = o?.pageId === void 0 ? pt.get(e) : o.pageId;
  return s && r.set("pageId", s), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function Of(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return H(
    Cn(pt.get(e), `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`)
  );
}
function si(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && si(r.children ?? [], r.id, n + 1, o);
  return o;
}
function Lf(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function Ff(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Lr = 56, $f = 60, vu = 2, xu = 350, ii = 250, Fr = 240, Ve = /* @__PURE__ */ new Map(), rt = /* @__PURE__ */ new Map(), ke = /* @__PURE__ */ new Map(), xe = [], to = /* @__PURE__ */ new Set(), Sn = /* @__PURE__ */ new Set();
let no = 0, Un = null, Wo = 0, oo = 0, ai = () => !0, Go = () => !1;
function _f(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function zf(e) {
  ai = e;
}
function Bf(e) {
  Go = e;
}
function Uf(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function Hf(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, i = e.transform;
  if (n && i && !i.rotation && i.width >= 0 && i.height >= 0 && i.width + i.height > 0) {
    const c = Math.max(i.width, i.height), u = Math.max(i.width, c / 6, 1), p = Math.max(i.height, c / 6, 1), m = Math.max(0, n.x + i.x - (u - i.width) / 2), d = Math.max(0, n.y + i.y - (p - i.height) / 2), h = Math.min(o, m + u), y = Math.min(r, d + p);
    if (h - m >= 1 && y - d >= 1) {
      const g = (x) => Math.round(x * 100) / 100, b = { x: g(m), y: g(d), w: g(h - m), h: g(y - d) }, v = Math.min(4, Lr / Math.max(b.w, b.h));
      return eo(t.project, t.version, Number(v.toFixed(4)), { ...s, region: b });
    }
  }
  const a = Math.min(1, Lr / Math.max(o, r, 1));
  return eo(t.project, t.version, Number(a.toFixed(4)), s);
}
function $r(e) {
  return Ve.get(e)?.image ?? null;
}
function Vf() {
  Wo = Date.now() + xu, oo += 1;
}
function Kf(e = null) {
  for (const [t, n] of Ve) n.project !== e && Ve.delete(t);
  for (const [t, n] of rt) n !== e && rt.delete(t);
  for (const [t, n] of ke) n.project !== e && ke.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project !== e && xe.splice(t, 1);
}
async function Wf(e) {
  Sn.add(e);
  for (const [t, n] of Ve) n.project === e && Ve.delete(t);
  for (const [t, n] of rt) n === e && rt.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project === e && xe.splice(t, 1);
  for (const [t, n] of ke)
    if (n.project === e) {
      ke.delete(t);
      for (const o of n.listeners) o(null);
    }
  await Promise.all([...to].filter((t) => t.project === e).map((t) => t.done));
}
function Gf(e) {
  Sn.delete(e);
}
function wu(e, t, n, o) {
  if (Sn.has(e) || rt.has(t))
    return o(null), () => {
    };
  let r = ke.get(t);
  r || (r = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, ke.set(t, r), xe.push(r)), r.url = n, r.listeners.add(o);
  const s = r;
  return Ft(), () => {
    if (s.listeners.delete(o), s.listeners.size > 0 || ke.get(t) !== s) return;
    ke.delete(t);
    const i = xe.indexOf(s);
    i >= 0 && xe.splice(i, 1);
  };
}
function Ft(e = 0) {
  Un === null && (Un = setTimeout(() => {
    Un = null, Eu();
  }, Math.max(e, Wo - Date.now(), 0)));
}
function Eu() {
  if (xe.length !== 0) {
    if (Date.now() < Wo) {
      Ft();
      return;
    }
    if (!ai() || Go()) {
      Ft(ii);
      return;
    }
    for (; no < vu && xe.length > 0; ) {
      const e = xe.shift();
      Ru(e);
    }
  }
}
function _r(e) {
  xe.push(e), Ft(ii);
}
function Yt(e, t) {
  ke.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function Ru(e) {
  const t = Sn.has(e.project) ? null : e.url();
  if (t === null) {
    ke.get(e.key) === e && Yt(e, null);
    return;
  }
  no += 1;
  const n = oo;
  let o = null, r = !1;
  const s = (async () => {
    try {
      o = await Cu(await ri(t));
    } catch (a) {
      const c = a instanceof Ce ? a.status : null;
      r = c !== null && c >= 400 && c < 500;
    }
  })(), i = { project: e.project, done: s };
  if (to.add(i), await s, to.delete(i), no -= 1, Ft(), ke.get(e.key) === e)
    if (o !== null) {
      if (oo !== n || Go()) {
        _r(e);
        return;
      }
      Ve.set(e.key, { project: e.project, image: o });
      for (const a of Ve.keys()) {
        if (Ve.size <= Fr) break;
        Ve.delete(a);
      }
      Yt(e, o);
    } else r ? (rt.set(e.key, e.project), rt.size > Fr && rt.clear(), Yt(e, null)) : e.retried ? Yt(e, null) : (e.retried = !0, _r(e));
}
function Cu(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
let Qt = { project: null, document: null };
const ro = /* @__PURE__ */ new Set();
let ci = null;
function qf(e, t) {
  if (!(Qt.project === e && Qt.document === t)) {
    Qt = { project: e, document: t };
    for (const n of ro) n();
  }
}
function Yf(e) {
  ci = e;
}
function Su(e) {
  return ro.add(e), () => ro.delete(e);
}
const ju = 192;
function Pu(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Jo(Math.round(e.width))} × ${Jo(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Du(e, t, n) {
  const o = t.canvas;
  for (const r of ti(t)) {
    const s = r;
    if (s.type !== "image" && s.type !== "svg" || s.asset !== n.id || s.visible === !1) continue;
    const i = r.transform;
    if (i.rotation) continue;
    const a = Math.max(0, Math.floor(i.x)), c = Math.max(0, Math.floor(i.y)), u = Math.min(Math.floor(o.width), Math.ceil(i.x + i.width)) - a, p = Math.min(Math.floor(o.height), Math.ceil(i.y + i.height)) - c;
    if (u < 1 || p < 1) continue;
    const m = Math.min(1, ju / Math.max(u, p)), d = eo(e, hu(t), Number(m.toFixed(4)), {
      only: [r.id],
      region: { x: a, y: c, w: u, h: p },
      encode: "fast"
    }), h = [e, "asset", n.hash, `${o.width}x${o.height}`, JSON.stringify(r)].join(`
`);
    return { url: d, key: h };
  }
  return null;
}
function ku({ project: e, url: t, cacheKey: n, visible: o }) {
  const [r, s] = f.useState(() => $r(n) ?? ""), i = f.useRef({ project: e, url: t });
  return i.current = { project: e, url: t }, f.useEffect(() => {
    const a = $r(n);
    if (s(a ?? ""), !(a || !o || !i.current.url))
      return wu(
        e,
        n,
        () => i.current.project === e ? i.current.url : null,
        (c) => s(c ?? "")
      );
  }, [n, e, o]), t && r ? /* @__PURE__ */ l.jsx("img", { className: "asset-thumb-image", src: r, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Tu() {
  const e = f.useSyncExternalStore(Su, () => Qt);
  Ue();
  const t = f.useRef(null), [n, o] = f.useState(!1);
  f.useEffect(() => {
    const a = t.current;
    if (!a || typeof IntersectionObserver > "u") return;
    const c = new IntersectionObserver((u) => {
      o(u.some((p) => p.isIntersecting));
    });
    return c.observe(a), () => c.disconnect();
  }, []);
  const { project: r, document: s } = e, i = (s?.assets ?? []).filter((a) => a.mediaType.startsWith("image/"));
  return /* @__PURE__ */ l.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ l.jsx(Pe, { component: "h3", className: "add-group-title", children: L("assets.projectTitle") }),
    i.length === 0 || !r || !s ? /* @__PURE__ */ l.jsx("p", { className: "hint asset-empty", children: L("assets.empty") }) : /* @__PURE__ */ l.jsx("div", { className: "asset-grid", children: i.map((a) => {
      const c = Du(r, s, a), u = c?.url ?? null, p = c?.key ?? [r, "asset", a.hash].join(`
`), m = Pu(a);
      return /* @__PURE__ */ l.jsxs(
        ie,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": a.id,
          title: m,
          "aria-label": L("assets.insert", { name: m }),
          onClick: () => ci?.(a),
          children: [
            /* @__PURE__ */ l.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${a.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ l.jsx(ku, { project: r, url: u, cacheKey: p, visible: n })
            ] }),
            /* @__PURE__ */ l.jsx("span", { className: "asset-thumb-name", children: m })
          ]
        },
        a.id
      );
    }) })
  ] });
}
const li = [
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
], Mu = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Au(e, t) {
  const n = e.split("+"), o = n[n.length - 1] ?? "", r = new Set(n.slice(0, -1).filter((i) => Mu.has(i))), s = o.length === 1 && !/[\p{L}\p{N}\s]/u.test(o);
  return t.key.toLowerCase() === (o === "Space" ? " " : o.toLowerCase()) && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && (t.shiftKey === r.has("Shift") || s && !r.has("Shift"));
}
function Xf(e, t) {
  const n = li.find((o) => o.id === e);
  return n ? n.bindings.filter((o) => Au(o.keys, t)).map((o) => o.scope) : [];
}
function Iu() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function ui(e) {
  const t = li.find((n) => n.id === e);
  return Nu(t?.bindings[0]?.keys ?? "");
}
function Nu(e) {
  return e.replace("Mod", Iu() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let di = null;
function Jf(e) {
  di = e;
}
const le = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), zr = {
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
}, Br = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, so = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, Ou = {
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
function Lu() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      _t,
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
    /* @__PURE__ */ l.jsx(ue, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: le("ph-house") })
  ] });
}
function Fu() {
  return Ue(), /* @__PURE__ */ l.jsx(
    ue,
    {
      id: "command-palette",
      type: "button",
      size: 36,
      variant: "subtle",
      color: "gray",
      className: "icon-button",
      "aria-label": L("commands.title"),
      title: `${L("commands.title")} (${ui("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: le("ph-magnifying-glass")
    }
  );
}
function $u() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ l.jsx(ue, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: le("ph-plus") }),
      /* @__PURE__ */ l.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ l.jsxs(ie, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: so, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          le("ph-plus"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ l.jsx(Fu, {}),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ l.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ l.jsxs(ie, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: Br, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        le("ph-clock-counter-clockwise"),
        /* @__PURE__ */ l.jsxs("span", { children: [
          /* @__PURE__ */ l.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ l.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx(ue, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: le("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ l.jsx(ue, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: le("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ l.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ l.jsx(ue, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: le("ph-gear-six") }),
      /* @__PURE__ */ l.jsxs(ie, { id: "export", className: "button button-primary export-button", type: "button", styles: Br, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        le("ph-export"),
        /* @__PURE__ */ l.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        le("ph-caret-down")
      ] })
    ] })
  ] });
}
const _u = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function zu() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    _u.map((e) => /* @__PURE__ */ l.jsxs(ie, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: zr, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      le(e.icon),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ l.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ l.jsxs(ie, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: zr, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      le("ph-sidebar-simple"),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function Bu({ kind: e }) {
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
const Uu = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], Hu = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function Vu() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ l.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ l.jsx(ue, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: le("ph-x") })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ l.jsx("div", { className: "add-group text-preset-list", children: Hu.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ l.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx(Pe, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ l.jsx("div", { className: "shape-row", children: Uu.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ l.jsx(Bu, { kind: e.kind }) }),
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ l.jsx(Tu, {})
    ] }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsxs(
          mu,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Ou,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && di?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = L("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              le("ph-cloud-arrow-up"),
              /* @__PURE__ */ l.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
            ]
          }
        ),
        /* @__PURE__ */ l.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
        /* @__PURE__ */ l.jsxs(ie, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: so, children: [
          le("ph-chart-bar"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("span", { className: "add-group-mark", children: le("ph-layout") }),
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ l.jsxs(ie, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: so, children: [
        le("ph-arrow-square-out"),
        /* @__PURE__ */ l.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ l.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function Ku() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), o = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(o instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  $e("chrome-brand", e, /* @__PURE__ */ l.jsx(Lu, {})), $e("chrome-header", t, /* @__PURE__ */ l.jsx($u, {})), $e("chrome-tools", n, /* @__PURE__ */ l.jsx(zu, {})), $e("chrome-add", o, /* @__PURE__ */ l.jsx(Vu, {}));
}
let qo = { agents: [], polling: !1, project: [], workspace: [] };
const io = /* @__PURE__ */ new Set();
let fi;
function Zf(e) {
  fi = e;
}
function Wu() {
  return fi;
}
function Gu(e) {
  qo = e;
  for (const t of io) t();
}
function Qf(e) {
  Gu({ ...qo, agents: e });
}
function qu(e) {
  return io.add(e), () => {
    io.delete(e);
  };
}
function pi(e) {
  const t = () => qo[e];
  return f.useSyncExternalStore(qu, t, t);
}
function ep() {
  document.getElementById("home-activity-toggle")?.click();
}
let Ur;
function Yu(e, t) {
  const n = si(ti(e)), o = n.find(({ layer: u }) => u.id === t);
  if (!o) return null;
  const r = o.layer.transform;
  let s = r.x + r.width / 2, i = r.y + r.height / 2, a = r.rotation ?? 0, c = o.parent;
  for (; c; ) {
    const u = n.find(({ layer: g }) => g.id === c);
    if (!u) return null;
    const p = u.layer.transform, m = p.rotation ?? 0, d = m * Math.PI / 180, h = (s - p.width / 2) * (p.flipHorizontal ? -1 : 1), y = (i - p.height / 2) * (p.flipVertical ? -1 : 1);
    s = p.x + p.width / 2 + h * Math.cos(d) - y * Math.sin(d), i = p.y + p.height / 2 + h * Math.sin(d) + y * Math.cos(d), a = m + (!!p.flipHorizontal != !!p.flipVertical ? -a : a), c = u.parent;
  }
  return { x: s - r.width / 2, y: i - r.height / 2, width: r.width, height: r.height, angle: a };
}
function tp(e, t, n) {
  const o = document.getElementById("overlay");
  if (!o) return;
  window.clearTimeout(Ur);
  const r = () => o.querySelectorAll(".agent-edit, .agent-edit-box").forEach((c) => c.remove());
  if (r(), !e.length) return;
  const s = new Set(e);
  let i = !1;
  function a(c) {
    const u = document.createElement("span");
    if (u.className = "agent-edit", u.setAttribute("aria-hidden", "true"), !i) {
      const p = document.createElement("bdi");
      p.className = "agent-edit-label", p.textContent = t || L("activity.agent"), u.append(p), i = !0;
    }
    c.append(u);
  }
  for (const c of o.querySelectorAll(".layer-hitbox"))
    s.delete(c.dataset.id ?? "") && a(c);
  for (const c of s) {
    const u = Yu(n, c);
    if (!u) continue;
    const p = document.createElement("div");
    p.className = "agent-edit-box", p.dataset.id = c, p.style.left = `${u.x * 100 / n.canvas.width}%`, p.style.top = `${u.y * 100 / n.canvas.height}%`, p.style.width = `${u.width * 100 / n.canvas.width}%`, p.style.height = `${u.height * 100 / n.canvas.height}%`, p.style.transform = `rotate(${u.angle}deg)`, o.append(p), a(p);
  }
  i && (Ur = window.setTimeout(r, 3e3));
}
let $t = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: L("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, ao = "ph-check-circle", co = "save.allChangesSaved";
const lo = /* @__PURE__ */ new Set();
function Ye(e) {
  $t = { ...$t, ...e };
  for (const t of lo) t();
}
function Xu(e) {
  return lo.add(e), () => {
    lo.delete(e);
  };
}
function Yo() {
  return f.useSyncExternalStore(Xu, () => $t);
}
function Ju() {
  Ue();
  const [e, t] = f.useState({ icon: ao, key: co });
  return f.useEffect(() => (uo = t, t({ icon: ao, key: co }), () => {
    uo = null;
  }), []), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, title: L(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("span", { className: "save-text", children: L(e.key) })
  ] });
}
let uo = null;
function Zu({ onConsent: e, onDismiss: t }) {
  Ue();
  const n = Yo(), o = n.banner, r = pi("polling");
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ l.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": L("updates.consentLabel"),
          children: [
            /* @__PURE__ */ l.jsx(Pe, { className: "notice-text", children: L("updates.consentQuestion") }),
            /* @__PURE__ */ l.jsxs(Fi, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(
                ie,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: L("updates.checkButton")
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
                  children: L("updates.dontCheckButton")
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
          "aria-label": L("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx(Pe, { id: "update-banner-text", className: "notice-text", "data-version": o?.version ?? "", children: o?.text ?? "" }),
            o?.notesUrl ? /* @__PURE__ */ l.jsx(an, { id: "update-banner-link", href: o.notesUrl, target: "_blank", rel: "noopener noreferrer", children: L("updates.releaseNotes") }) : /* @__PURE__ */ l.jsx(an, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: L("updates.releaseNotes") }),
            /* @__PURE__ */ l.jsx(
              ue,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: L("updates.dismiss"),
                "aria-label": L("updates.dismissShort"),
                onClick: () => o && t(o.version),
                children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "status-line", hidden: !n.message && !r, children: [
      r && /* @__PURE__ */ l.jsxs("span", { id: "activity-polling", role: "status", title: L("activity.fallback"), children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }),
        L("activity.polling")
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "status", "data-kind": n.kind, "aria-live": "polite", title: n.message, children: n.message })
    ] })
  ] });
}
function Qu() {
  Ue();
  const e = Yo().agents, t = pi("agents"), n = t.find((s) => s.tool) ?? t[0], o = e ? Bi("agents.connected", e) : "", r = [L("activity.tab"), o, ...t.map(({ name: s, tool: i }) => i ? `${s} · ${i}` : s)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ l.jsx(
    _t,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: r,
      "aria-label": r,
      onClick: () => Wu().open(),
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
function ed() {
  Ue();
  const e = Yo().dimensions;
  return /* @__PURE__ */ l.jsx("span", { id: "document-dimensions", children: e ?? L("projects.noneOpen") });
}
function np(e, t, n) {
  $e(
    "status-chrome",
    e,
    /* @__PURE__ */ l.jsx(Zu, { onConsent: t, onDismiss: n })
  );
}
function op(e) {
  $e("agent-indicator", e, /* @__PURE__ */ l.jsx(Qu, {}));
}
function rp(e, t = "info") {
  Ye({ message: e, kind: t });
}
function sp(e) {
  Ye({ kind: e });
}
function ip() {
  return $t.kind;
}
function ap(e) {
  Ye({ dimensions: e });
}
function cp(e) {
  Ye({ defaultPack: e });
}
function lp(e) {
  Ye({ fontCount: e });
}
function up(e) {
  Ye({ update: e });
}
function dp(e) {
  $t.agents !== e && Ye({ agents: e });
}
function fp(e) {
  Ye({ consentVisible: e });
}
function pp(e) {
  Ye({ banner: e });
}
function mp(e, t) {
  ao = e, co = t, uo?.({ icon: e, key: t });
}
function td(e) {
  $e("save-indicator", e, /* @__PURE__ */ l.jsx(Ju, {}));
}
const fo = /* @__PURE__ */ new Map();
function mi(e) {
  const t = fo.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function hi(e, t) {
  try {
    window.localStorage.setItem(e, t), fo.delete(e);
  } catch {
    fo.set(e, t);
  }
}
const gi = (e) => `assemblash-layout-v1-${e}`, hp = (e) => mi(gi(e)), gp = (e, t) => hi(gi(e), t);
function yi(e) {
  return e ? e.pages.length > 1 || e.pages.length === 1 && e.pages[0].pageId !== e.root : !1;
}
function yp(e, t) {
  if (!e || !yi(e)) return null;
  const n = e.pages.map((o) => o.pageId);
  return t && n.includes(t) ? t : n.includes(e.root) ? e.root : n[0] ?? null;
}
function bp(e, t) {
  return yi(e) || e.root !== t ? t : null;
}
function vp(e, t) {
  if (!e) return 0;
  const n = e.pages.findIndex((o) => o.pageId === (t ?? e.root));
  return n < 0 ? 0 : n;
}
function xp(e, t) {
  const n = e.pages.map((r) => r.pageId), o = n.indexOf(t);
  return o < 0 ? null : n[o + 1] ?? n[o - 1] ?? null;
}
function wp(e, t, n, o, r) {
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
function Ep(e, t) {
  return e.pages.length === t.pages.length && e.pages.every((n, o) => {
    const r = t.pages[o];
    return n.pageId === r.pageId && n.version === r.version;
  });
}
const bi = "assemblash-active-page-v1";
function vi() {
  try {
    const e = JSON.parse(mi(bi) ?? "{}");
    if (e && typeof e == "object" && !Array.isArray(e))
      return Object.fromEntries(
        Object.entries(e).filter((t) => typeof t[1] == "string")
      );
  } catch {
  }
  return {};
}
function Rp(e) {
  return vi()[e] ?? null;
}
function Cp(e, t) {
  const n = vi();
  t === null ? delete n[e] : n[e] = t, hi(bi, JSON.stringify(n));
}
let Et = { index: 0, count: 1, busy: !1, open: !1 };
const po = /* @__PURE__ */ new Set();
let xi = null;
function nd() {
  return Et;
}
function Sp(e) {
  if (!(e.index === Et.index && e.count === Et.count && e.busy === Et.busy && e.open === Et.open)) {
    Et = e;
    for (const t of po) t();
  }
}
function od(e) {
  return po.add(e), () => {
    po.delete(e);
  };
}
function jp(e) {
  xi = e;
}
function et(e) {
  xi?.[e]();
}
const Hr = 72, rd = 76;
function Pp(e, t, n, o, r = 0) {
  const s = (m) => r > 0 ? Math.round(m * r) / r : m, i = Math.max(0, e.findIndex((m) => m.pageId === t)), a = (m) => m === i ? n : { width: e[m].width * o, height: e[m].height * o }, c = e.map((m, d) => ({ pageId: m.pageId, index: d, x: 0, y: 0, ...a(d) }));
  for (let m = i + 1; m < c.length; m += 1) {
    const d = c[m - 1];
    c[m].y = s(d.y + d.height + Hr);
  }
  for (let m = i - 1; m >= 0; m -= 1)
    c[m].y = s(c[m + 1].y - Hr - c[m].height);
  for (const m of c) m.x = s((n.width - m.width) / 2);
  const u = c[c.length - 1], p = (u ? u.y + u.height : n.height) + 20;
  return c.length <= 1 ? { slots: c, extents: { top: 0, bottom: 0, side: 0 }, addY: p } : {
    slots: c,
    addY: p,
    extents: {
      top: Math.max(0, -c[0].y),
      bottom: Math.max(0, u.y + u.height - n.height) + rd,
      side: Math.max(0, ...c.map((m) => -m.x))
    }
  };
}
const he = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function sd() {
  return Ue(), /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": L("canvas.label"), children: [
    /* @__PURE__ */ l.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ l.jsx("div", { id: "overlay" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-stack" })
  ] }) });
}
let wi = !1;
const mo = /* @__PURE__ */ new Set();
function Dp(e) {
  wi = e;
  for (const t of mo) t();
}
function id(e) {
  return mo.add(e), () => {
    mo.delete(e);
  };
}
function ad() {
  Ue();
  const e = f.useSyncExternalStore(od, nd), t = e.index >= e.count - 1, n = e.busy || !e.open;
  return /* @__PURE__ */ l.jsxs("div", { className: "page-controls", role: "group", "aria-label": L("pages.label"), children: [
    /* @__PURE__ */ l.jsx(
      ue,
      {
        id: "page-previous",
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        disabled: n || e.index === 0,
        onClick: () => et("previous"),
        title: L("pages.previous"),
        "aria-label": L("pages.previous"),
        children: he("ph-caret-up")
      }
    ),
    /* @__PURE__ */ l.jsx(
      "span",
      {
        id: "page-indicator",
        className: "page-indicator",
        "aria-live": "polite",
        title: L("pages.shown", { index: e.index + 1, count: e.count }),
        children: L("pages.position", { index: e.index + 1, count: e.count })
      }
    ),
    /* @__PURE__ */ l.jsx(
      ue,
      {
        id: "page-next",
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        disabled: n || t,
        onClick: () => et("next"),
        title: L("pages.next"),
        "aria-label": L("pages.next"),
        children: he("ph-caret-down")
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
        onClick: () => et("add"),
        title: L("pages.addTitle"),
        leftSection: he("ph-plus"),
        children: L("pages.add")
      }
    ),
    /* @__PURE__ */ l.jsxs(te, { position: "top-end", shadow: "md", withinPortal: !0, children: [
      /* @__PURE__ */ l.jsx(te.Target, { children: /* @__PURE__ */ l.jsx(
        ue,
        {
          id: "page-menu",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          disabled: n,
          title: L("pages.more"),
          "aria-label": L("pages.more"),
          children: he("ph-dots-three")
        }
      ) }),
      /* @__PURE__ */ l.jsxs(te.Dropdown, { children: [
        /* @__PURE__ */ l.jsx(te.Item, { leftSection: he("ph-copy"), onClick: () => et("duplicate"), children: L("pages.duplicate") }),
        /* @__PURE__ */ l.jsx(te.Item, { leftSection: he("ph-images"), onClick: () => et("addImages"), children: L("pages.addImages") }),
        /* @__PURE__ */ l.jsx(te.Divider, {}),
        /* @__PURE__ */ l.jsx(
          te.Item,
          {
            leftSection: he("ph-arrow-up"),
            disabled: e.index === 0,
            onClick: () => et("moveUp"),
            children: L("pages.moveUp")
          }
        ),
        /* @__PURE__ */ l.jsx(
          te.Item,
          {
            leftSection: he("ph-arrow-down"),
            disabled: t,
            onClick: () => et("moveDown"),
            children: L("pages.moveDown")
          }
        ),
        /* @__PURE__ */ l.jsx(te.Divider, {}),
        /* @__PURE__ */ l.jsx(
          te.Item,
          {
            leftSection: he("ph-trash"),
            color: "red",
            disabled: e.count <= 1,
            onClick: () => et("remove"),
            children: L("pages.remove")
          }
        )
      ] })
    ] })
  ] });
}
function cd() {
  Ue();
  const e = f.useSyncExternalStore(id, () => wi), t = `${L(e ? "panels.showAll" : "panels.hideAll")} (${ui("panels.toggle")})`;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": L("canvas.zoomLabel"), children: [
      /* @__PURE__ */ l.jsxs(
        ie,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: L("editor.canvasSizeBackground"),
          "aria-label": L("editor.canvasSizeBackground"),
          children: [
            he("ph-frame-corners"),
            /* @__PURE__ */ l.jsx(ed, {})
          ]
        }
      ),
      /* @__PURE__ */ l.jsx(ue, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: L("canvas.zoomOut"), "aria-label": L("canvas.zoomOut"), children: he("ph-minus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-value", type: "button", title: L("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: L("canvas.zoomFit") }),
      /* @__PURE__ */ l.jsx(ue, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: L("canvas.zoomIn"), "aria-label": L("canvas.zoomIn"), children: he("ph-plus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-100", type: "button", title: L("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ l.jsx(ue, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: L("canvas.zoomFitButton"), "aria-label": L("canvas.zoomFitButton"), children: he("ph-corners-out") }),
      /* @__PURE__ */ l.jsx(
        ue,
        {
          id: "panels-toggle",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          "aria-pressed": e,
          title: t,
          "aria-label": t,
          children: he(e ? "ph-eye-slash" : "ph-eye")
        }
      ),
      /* @__PURE__ */ l.jsx(ad, {})
    ] }),
    /* @__PURE__ */ l.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      he("ph-hand-grabbing"),
      /* @__PURE__ */ l.jsx("span", { children: L("canvas.panHint") })
    ] })
  ] });
}
function ld(e) {
  $e("canvas-surface", e, /* @__PURE__ */ l.jsx(sd, {}));
}
function ud(e) {
  $e("canvas-controls", e, /* @__PURE__ */ l.jsx(cd, {}));
}
const dd = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], fd = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let ln = !1, ho = null;
function kp(e) {
  ln = e, ho?.(e);
}
function Tp() {
  return ln;
}
function pd() {
  Ue();
  const [e, t] = f.useState(ln);
  return f.useEffect(() => (ho = t, t(ln), () => {
    ho = null;
  }), []), /* @__PURE__ */ l.jsxs($i, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "strong", children: L("position.title") }),
      /* @__PURE__ */ l.jsx(ue, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: L("position.close"), "aria-label": L("position.close"), children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: L("position.alignCanvas") }),
      /* @__PURE__ */ l.jsx("div", { className: "anchor-grid", children: dd.map(([n, o, r]) => /* @__PURE__ */ l.jsx(
        ue,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: L(r),
          "aria-label": L(r),
          children: /* @__PURE__ */ l.jsx("i", { className: `ph ${o}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: L("position.alignSelection") }),
      /* @__PURE__ */ l.jsx("div", { className: "popover-actions", children: fd.map(([n, o]) => /* @__PURE__ */ l.jsx(ie, { type: "button", variant: "default", "data-layout": n, children: L(o) }, n)) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: L("position.distribute") }),
      /* @__PURE__ */ l.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ l.jsxs(ie, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          L("position.horizontal")
        ] }),
        /* @__PURE__ */ l.jsxs(ie, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          L("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Pe, { component: "h3", children: L("position.size") }),
      /* @__PURE__ */ l.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function md(e) {
  $e("position-popover", e, /* @__PURE__ */ l.jsx(pd, {}));
}
const Ei = document.getElementById("mantine-root");
if (!(Ei instanceof HTMLElement)) throw new Error("Missing Mantine root");
const Ri = document.getElementById("canvas-surface-root");
if (!(Ri instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Ci = document.getElementById("canvas-controls-root");
if (!(Ci instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const Si = document.getElementById("position-popover-root");
if (!(Si instanceof HTMLElement)) throw new Error("Missing position popover mount");
_i(Ei);
zi(() => {
  Ku(), ld(Ri), ud(Ci), md(Si);
});
const ji = document.getElementById("save-state");
if (!(ji instanceof HTMLElement)) throw new Error("Missing save indicator mount");
td(ji);
import("./chunk-app.js");
export {
  Tf as $,
  js as A,
  Sc as B,
  Rd as C,
  Dc as D,
  Mc as E,
  Io as F,
  hr as G,
  fr as H,
  gs as I,
  Qc as J,
  hs as K,
  en as L,
  qi as M,
  tf as N,
  xn as O,
  de as P,
  Ce as Q,
  ml as R,
  Mf as S,
  hu as T,
  Ef as U,
  Xd as V,
  ri as W,
  Cf as X,
  jf as Y,
  kf as Z,
  Sf as _,
  ht as a,
  qf as a$,
  cp as a0,
  Df as a1,
  Pf as a2,
  Vd as a3,
  rf as a4,
  sf as a5,
  xf as a6,
  cf as a7,
  wf as a8,
  vf as a9,
  sp as aA,
  ip as aB,
  np as aC,
  op as aD,
  hi as aE,
  Nf as aF,
  eo as aG,
  Tp as aH,
  Xf as aI,
  Zf as aJ,
  mp as aK,
  lp as aL,
  af as aM,
  Pd as aN,
  rp as aO,
  Ud as aP,
  Dp as aQ,
  ui as aR,
  Hd as aS,
  mi as aT,
  Or as aU,
  tp as aV,
  up as aW,
  fp as aX,
  pp as aY,
  bp as aZ,
  Ad as a_,
  Af as aa,
  gu as ab,
  li as ac,
  Nu as ad,
  Wu as ae,
  pi as af,
  si as ag,
  ti as ah,
  Lf as ai,
  Ff as aj,
  _f as ak,
  Uf as al,
  $r as am,
  wu as an,
  df as ao,
  Hf as ap,
  pf as aq,
  mf as ar,
  jd as as,
  Cd as at,
  te as au,
  Yo as av,
  hp as aw,
  gp as ax,
  $d as ay,
  ef as az,
  yd as b,
  ap as b0,
  Gd as b1,
  ff as b2,
  Gu as b3,
  Gf as b4,
  If as b5,
  hf as b6,
  yf as b7,
  Bd as b8,
  Id as b9,
  bf as bA,
  kp as bB,
  Zd as bC,
  wp as bD,
  Jf as bE,
  Yf as bF,
  Kd as bG,
  kd as bH,
  Yu as bI,
  qd as bJ,
  ep as bK,
  of as bL,
  nf as bM,
  dp as bN,
  Qd as bO,
  Rf as bP,
  Dd as bQ,
  Qf as bR,
  Ep as bS,
  xp as bT,
  Wd as bU,
  Yd as bV,
  Pu as bW,
  Td as bX,
  Od as ba,
  yp as bb,
  Rp as bc,
  Md as bd,
  Fd as be,
  Sd as bf,
  _d as bg,
  Nd as bh,
  Jd as bi,
  Of as bj,
  gf as bk,
  Wf as bl,
  zd as bm,
  Sp as bn,
  vp as bo,
  Pp as bp,
  zf as bq,
  Bf as br,
  Ld as bs,
  Cp as bt,
  jp as bu,
  Vf as bv,
  Kf as bw,
  $f as bx,
  lf as by,
  uf as bz,
  wo as c,
  Yi as d,
  Ct as e,
  Eo as f,
  pn as g,
  zt as h,
  xo as i,
  aa as j,
  Ds as k,
  tn as l,
  na as m,
  Vi as n,
  fs as o,
  nt as p,
  bd as q,
  vd as r,
  jc as s,
  Wc as t,
  We as u,
  zc as v,
  Yc as w,
  wd as x,
  Ed as y,
  xd as z
};
