import { r as f, p as Ur, R as Xo, q as Hr, t as Vr, j as l, f as fe, u as Z, a as mt, B as ct, v as dn, c as fn, w as go, x as it, y as Ti, z as Vn, C as Kr, D as yo, i as Wr, d as jt, e as bo, b as Gr, E as Mi, T as je, F as pn, L as Ai, H as vo, U as _t, I as Ii, n as He, o as ie, m as $e, A as ue, G as Ni, P as Oi, s as Li, J as Fi } from "./chunk-mantine-root.js";
import { t as L, formatNumber as Jo, formatCount as $i } from "./i18n.js";
function wo(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== f.Fragment : !1;
}
function xo(e) {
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
function _i(e, t, n) {
  return en(e, n) === en(t, n);
}
function Ro({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: i }) {
  return (a) => {
    n?.(a);
    const c = Array.from(en(a.currentTarget, e)?.querySelectorAll(t) || []).filter((y) => _i(a.currentTarget, y, e)), d = c.findIndex((y) => a.currentTarget === y), p = Qo(d, c, o), h = Zo(d, c, o), u = s === "rtl" ? h : p, m = s === "rtl" ? p : h;
    switch (a.key) {
      case "ArrowRight":
        i === "horizontal" && (a.stopPropagation(), a.preventDefault(), c[u].focus(), r && c[u].click());
        break;
      case "ArrowLeft":
        i === "horizontal" && (a.stopPropagation(), a.preventDefault(), c[m].focus(), r && c[m].click());
        break;
      case "ArrowUp":
        i === "vertical" && (a.stopPropagation(), a.preventDefault(), c[h].focus(), r && c[h].click());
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
const zi = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function mn(e) {
  return zi[e];
}
const Bi = () => {
};
function Ui(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || Bi : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ne(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function Hi(e, t, n) {
  return n ? Array.from(en(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function er(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
const Vi = ["mousedown", "touchstart"];
function Ki(e, t, n, o = !0, r = !1) {
  const s = f.useRef(null), i = t || Vi, a = f.useEffectEvent((d) => {
    const { target: p } = d ?? {};
    if (!document.body.contains(p) && p?.tagName !== "HTML") return;
    const h = d.composedPath();
    Array.isArray(n) ? n.every((u) => !!u && !h.includes(u)) && e(d) : s.current && !h.includes(s.current) && e(d);
  }), c = i.join(",");
  return f.useEffect(() => {
    if (!o) return;
    const d = c.split(",");
    return d.forEach((p) => document.addEventListener(p, a, r)), () => {
      d.forEach((p) => document.removeEventListener(p, a, r));
    };
  }, [
    c,
    o,
    r
  ]), s;
}
function Wi({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = f.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return Ur(() => {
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
const Gi = /input|select|textarea|button|object/, qr = "a, input, select, textarea, button, object, [tabindex]";
function qi(e) {
  return e.style.display === "none";
}
function Yi(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (qi(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function Yr(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Kn(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(Yr(e));
  return (Gi.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && Yi(e);
}
function Xr(e) {
  const t = Yr(e);
  return (Number.isNaN(t) || t >= 0) && Kn(e);
}
function Xi(e) {
  return Array.from(e.querySelectorAll(qr)).filter(Xr);
}
function Ji(e, t) {
  const n = Xi(e);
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
function Zi(e = !0) {
  const t = f.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const i = Array.from(r.querySelectorAll(qr));
      s = i.find(Xr) || i.find(Kn) || null, !s && Kn(r) && (s = r);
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
      s.key === "Tab" && t.current && Ji(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
function tn(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function Qi(...e) {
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
function Ge(...e) {
  return f.useCallback(Qi(...e), e);
}
function ea(e = !1, t = {}) {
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
const ta = ["mouse", "touch"], na = 10;
function oa(e, t = {}) {
  const { threshold: n = 400, events: o = ta, cancelOnMove: r = !1, onStart: s, onFinish: i, onCancel: a } = t, c = f.useRef(!1), d = f.useRef(!1), p = f.useRef(-1), h = f.useRef(null);
  f.useEffect(() => () => window.clearTimeout(p.current), []);
  const u = o.join(",");
  return f.useMemo(() => {
    if (typeof e != "function") return {};
    const m = r !== !1, y = r === !0 ? na : r === !1 ? 0 : r, g = (R) => {
      !nr(R) && !Wn(R) || (s && s(R), h.current = tr(R), d.current = !0, p.current = window.setTimeout(() => {
        e(R), c.current = !0;
      }, n));
    }, b = (R) => {
      !nr(R) && !Wn(R) || (c.current ? i && i(R) : d.current && a && a(R), c.current = !1, d.current = !1, h.current = null, p.current !== -1 && (window.clearTimeout(p.current), p.current = -1));
    }, v = (R) => {
      if (!m || !d.current || c.current) return;
      const x = tr(R);
      if (!x || !h.current) return;
      const j = x.x - h.current.x, S = x.y - h.current.y;
      Math.sqrt(j * j + S * S) > y && b(R);
    }, w = {};
    return o.includes("mouse") && (w.onMouseDown = g, w.onMouseUp = b, w.onMouseLeave = b, m && (w.onMouseMove = v)), o.includes("touch") && (w.onTouchStart = g, w.onTouchEnd = b, w.onTouchCancel = b, m && (w.onTouchMove = v)), w;
  }, [
    e,
    n,
    a,
    i,
    s,
    r,
    u
  ]);
}
function tr(e) {
  if (Wn(e)) {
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
function Wn(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function nr(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function ra(e) {
  const t = Xo.version;
  return typeof Xo.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function zt(e) {
  const t = f.Children.toArray(e);
  return t.length !== 1 || !wo(t[0]) ? null : t[0];
}
const sa = f.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ht() {
  return f.use(sa);
}
function hn() {
  return typeof window < "u";
}
function Pt(e) {
  return Jr(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ge(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function qe(e) {
  var t;
  return (t = (Jr(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Jr(e) {
  return hn() ? e instanceof Node || e instanceof ge(e).Node : !1;
}
function ee(e) {
  return hn() ? e instanceof Element || e instanceof ge(e).Element : !1;
}
function Ae(e) {
  return hn() ? e instanceof HTMLElement || e instanceof ge(e).HTMLElement : !1;
}
function nn(e) {
  return !hn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ge(e).ShadowRoot;
}
function gn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = ke(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function ia(e) {
  return /^(table|td|th)$/.test(Pt(e));
}
function yn(e) {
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
const aa = /transform|translate|scale|rotate|perspective|filter/, ca = /paint|layout|strict|content/, ut = (e) => !!e && e !== "none";
let Mn;
function Eo(e) {
  const t = ee(e) ? ke(e) : e;
  return ut(t.transform) || ut(t.translate) || ut(t.scale) || ut(t.rotate) || ut(t.perspective) || !bn() && (ut(t.backdropFilter) || ut(t.filter)) || aa.test(t.willChange || "") || ca.test(t.contain || "");
}
function la(e) {
  let t = at(e);
  for (; Ae(t) && !nt(t); ) {
    if (Eo(t))
      return t;
    if (yn(t))
      return null;
    t = at(t);
  }
  return null;
}
function bn() {
  return Mn == null && (Mn = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Mn;
}
function nt(e) {
  return /^(html|body|#document)$/.test(Pt(e));
}
function ke(e) {
  return ge(e).getComputedStyle(e);
}
function vn(e) {
  return ee(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function at(e) {
  if (Pt(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    nn(e) && e.host || // Fallback.
    qe(e)
  );
  return nn(t) ? t.host : t;
}
function Zr(e) {
  const t = at(e);
  return nt(t) ? (e.ownerDocument || e).body : Ae(t) && gn(t) ? t : Zr(t);
}
function ot(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = Zr(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), i = ge(r);
  if (s) {
    const a = Gn(i);
    return t.concat(i, i.visualViewport || [], gn(r) ? r : [], a && n ? ot(a) : []);
  } else
    return t.concat(r, ot(r, [], n));
}
function Gn(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const ua = ["top", "right", "bottom", "left"], Te = Math.min, Ee = Math.max, on = Math.round, Wt = Math.floor, We = (e) => ({
  x: e,
  y: e
}), da = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Qr(e, t, n) {
  return Ee(e, Te(t, n));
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
function Pe(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function jo(e) {
  return Co(Pe(e));
}
function fa(e, t, n) {
  n === void 0 && (n = !1);
  const o = Dt(e), r = jo(e), s = So(r);
  let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = rn(i)), [i, rn(i)];
}
function pa(e) {
  const t = rn(e);
  return [qn(e), t, qn(t)];
}
function qn(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const or = ["left", "right"], rr = ["right", "left"], ma = ["top", "bottom"], ha = ["bottom", "top"];
function ga(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? rr : or : t ? or : rr;
    case "left":
    case "right":
      return t ? ma : ha;
    default:
      return [];
  }
}
function ya(e, t, n, o) {
  const r = Dt(e);
  let s = ga(Be(e), n === "start", o);
  return r && (s = s.map((i) => i + "-" + r), t && (s = s.concat(s.map(qn)))), s;
}
function rn(e) {
  const t = Be(e);
  return da[t] + e.slice(t.length);
}
function ba(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Po(e) {
  return typeof e != "number" ? ba(e) : {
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
function va() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function wa() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function xa() {
  return /apple/i.test(navigator.vendor);
}
function Ra() {
  return va().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function Ea() {
  return wa().includes("jsdom/");
}
const sr = "data-floating-ui-focusable", Ca = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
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
function xt(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function An(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function Sa(e) {
  return e.matches("html,body");
}
function dt(e) {
  return e?.ownerDocument || document;
}
function ja(e) {
  return Ae(e) && e.matches(Ca);
}
function Pa(e) {
  if (!e || Ea()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function Da(e) {
  return e ? e.hasAttribute(sr) ? e : e.querySelector("[" + sr + "]") || e : null;
}
function Xt(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Xt(e, r.id, n)]);
}
function ka(e) {
  return "nativeEvent" in e;
}
function Yn(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Ta = typeof document < "u", Ma = function() {
}, _e = Ta ? f.useLayoutEffect : Ma;
const Aa = {
  ...Hr
};
function Gt(e) {
  const t = f.useRef(e);
  return _e(() => {
    t.current = e;
  }), t;
}
const Ia = Aa.useInsertionEffect, Na = Ia || ((e) => e());
function Fe(e) {
  const t = f.useRef(() => {
  });
  return Na(() => {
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
  const s = Pe(t), i = jo(t), a = So(i), c = Be(t), d = s === "y", p = o.x + o.width / 2 - r.width / 2, h = o.y + o.height / 2 - r.height / 2, u = o[a] / 2 - r[a] / 2;
  let m;
  switch (c) {
    case "top":
      m = {
        x: p,
        y: o.y - r.height
      };
      break;
    case "bottom":
      m = {
        x: p,
        y: o.y + o.height
      };
      break;
    case "right":
      m = {
        x: o.x + o.width,
        y: h
      };
      break;
    case "left":
      m = {
        x: o.x - r.width,
        y: h
      };
      break;
    default:
      m = {
        x: o.x,
        y: o.y
      };
  }
  const y = Dt(t);
  return y && (m[i] += u * (y === "end" ? 1 : -1) * (n && d ? -1 : 1)), m;
}
async function Oa(e, t) {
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
    boundary: d = "clippingAncestors",
    rootBoundary: p = "viewport",
    elementContext: h = "floating",
    altBoundary: u = !1,
    padding: m = 0
  } = ze(t, e), y = Po(m), b = a[u ? h === "floating" ? "reference" : "floating" : h], v = rt(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(b))) == null || n ? b : b.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
    boundary: d,
    rootBoundary: p,
    strategy: c
  })), w = h === "floating" ? {
    x: o,
    y: r,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, R = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)), x = await (s.isElement == null ? void 0 : s.isElement(R)) && await (s.getScale == null ? void 0 : s.getScale(R)) || {
    x: 1,
    y: 1
  }, j = rt(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: a,
    rect: w,
    offsetParent: R,
    strategy: c
  }) : w);
  return {
    top: (v.top - j.top + y.top) / x.y,
    bottom: (j.bottom - v.bottom + y.bottom) / x.y,
    left: (v.left - j.left + y.left) / x.x,
    right: (j.right - v.right + y.right) / x.x
  };
}
const La = 50, Fa = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: Oa
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let d = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: p,
    y: h
  } = ar(d, o, c), u = o, m = 0;
  const y = {};
  for (let g = 0; g < s.length; g++) {
    const b = s[g];
    if (!b)
      continue;
    const {
      name: v,
      fn: w
    } = b, {
      x: R,
      y: x,
      data: j,
      reset: S
    } = await w({
      x: p,
      y: h,
      initialPlacement: o,
      placement: u,
      strategy: r,
      middlewareData: y,
      rects: d,
      platform: a,
      elements: {
        reference: e,
        floating: t
      }
    });
    p = R ?? p, h = x ?? h, y[v] = {
      ...y[v],
      ...j
    }, S && m < La && (m++, typeof S == "object" && (S.placement && (u = S.placement), S.rects && (d = S.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : S.rects), {
      x: p,
      y: h
    } = ar(d, u, c)), g = -1);
  }
  return {
    x: p,
    y: h,
    placement: u,
    strategy: r,
    middlewareData: y
  };
}, $a = (e) => ({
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
      element: d,
      padding: p = 0
    } = ze(e, t) || {};
    if (d == null)
      return {};
    const h = Po(p), u = {
      x: n,
      y: o
    }, m = jo(r), y = So(m), g = await i.getDimensions(d), b = m === "y", v = b ? "top" : "left", w = b ? "bottom" : "right", R = b ? "clientHeight" : "clientWidth", x = s.reference[y] + s.reference[m] - u[m] - s.floating[y], j = u[m] - s.reference[m], S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(d));
    let k = S ? S[R] : 0;
    (!k || !await (i.isElement == null ? void 0 : i.isElement(S))) && (k = a.floating[R] || s.floating[y]);
    const M = x / 2 - j / 2, $ = k / 2 - g[y] / 2 - 1, I = Te(h[v], $), N = Te(h[w], $), z = k - g[y] - N, O = k / 2 - g[y] / 2 + M, E = Qr(I, O, z), _ = !c.arrow && Dt(r) != null && O !== E && s.reference[y] / 2 - (O < I ? I : N) - g[y] / 2 < 0, F = _ ? O < I ? O - I : O - z : 0;
    return {
      [m]: u[m] + F,
      data: {
        [m]: E,
        centerOffset: O - E - F,
        ..._ && {
          alignmentOffset: F
        }
      },
      reset: _
    };
  }
}), _a = function(e) {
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
        elements: d
      } = t, {
        mainAxis: p = !0,
        crossAxis: h = !0,
        fallbackPlacements: u,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: y = "none",
        flipAlignment: g = !0,
        ...b
      } = ze(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const v = Be(r), w = Pe(a), R = Be(a) === a, x = await (c.isRTL == null ? void 0 : c.isRTL(d.floating)), j = u || (R || !g ? [rn(a)] : pa(a)), S = y !== "none";
      !u && S && j.push(...ya(a, g, y, x));
      const k = [a, ...j], M = await c.detectOverflow(t, b), $ = [];
      let I = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (p && $.push(M[v]), h) {
        const E = fa(r, i, x);
        $.push(M[E[0]], M[E[1]]);
      }
      if (I = [...I, {
        placement: r,
        overflows: $
      }], !$.every((E) => E <= 0)) {
        var N, z;
        const E = (((N = s.flip) == null ? void 0 : N.index) || 0) + 1, _ = k[E];
        if (_ && (!(h === "alignment" ? w !== Pe(_) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        I.every((C) => Pe(C.placement) === w ? C.overflows[0] > 0 : !0)))
          return {
            data: {
              index: E,
              overflows: I
            },
            reset: {
              placement: _
            }
          };
        let F = (z = I.filter((P) => P.overflows[0] <= 0).sort((P, C) => P.overflows[1] - C.overflows[1])[0]) == null ? void 0 : z.placement;
        if (!F)
          switch (m) {
            case "bestFit": {
              var O;
              const P = (O = I.filter((C) => {
                if (S) {
                  const A = Pe(C.placement);
                  return A === w || // Create a bias to the `y` side axis due to horizontal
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
  return ua.some((t) => e[t] >= 0);
}
const za = function(e) {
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
function es(e) {
  const t = Te(...e.map((s) => s.left)), n = Te(...e.map((s) => s.top)), o = Ee(...e.map((s) => s.right)), r = Ee(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Ba(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => rt(es(r)));
}
const Ua = function(e) {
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
        y: d
      } = ze(e, t), p = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!p.length)
        return {};
      const h = Ba(p), u = rt(es(p)), m = Po(a);
      function y() {
        if (h.length === 2 && (h[0].left > h[1].right || h[1].left > h[0].right) && c != null && d != null)
          return h.find((b) => c > b.left - m.left && c < b.right + m.right && d > b.top - m.top && d < b.bottom + m.bottom) || u;
        if (h.length >= 2) {
          if (Pe(n) === "y") {
            const S = h[0], k = h[h.length - 1], M = Be(n) === "top", $ = S.top, I = k.bottom, N = M ? S.left : k.left, z = M ? S.right : k.right;
            return rt({
              x: N,
              y: $,
              width: z - N,
              height: I - $
            });
          }
          const b = Be(n) === "left", v = Ee(...h.map((S) => S.right)), w = Te(...h.map((S) => S.left)), R = h.filter((S) => b ? S.left === w : S.right === v), x = R[0].top, j = R[R.length - 1].bottom;
          return rt({
            x: w,
            y: x,
            width: v - w,
            height: j - x
          });
        }
        return u;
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
}, ts = /* @__PURE__ */ new Set(["left", "top"]);
async function Ha(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = Be(n), a = Dt(n), c = Pe(n) === "y", d = ts.has(i) ? -1 : 1, p = s && c ? -1 : 1, h = ze(t, e);
  let {
    mainAxis: u,
    crossAxis: m,
    alignmentAxis: y
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return a && typeof y == "number" && (m = a === "end" ? y * -1 : y), c ? {
    x: m * p,
    y: u * d
  } : {
    x: u * d,
    y: m * p
  };
}
const Va = function(e) {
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
      } = t, c = await Ha(t, e);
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
}, Ka = function(e) {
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
              x: R,
              y: x
            } = w;
            return {
              x: R,
              y: x
            };
          }
        },
        ...d
      } = ze(e, t), p = {
        x: n,
        y: o
      }, h = await s.detectOverflow(t, d), u = Pe(r), m = Co(u);
      let y = p[m], g = p[u];
      const b = (w, R) => Qr(R + h[w === "y" ? "top" : "left"], R, R - h[w === "y" ? "bottom" : "right"]);
      i && (y = b(m, y)), a && (g = b(u, g));
      const v = c.fn({
        ...t,
        [m]: y,
        [u]: g
      });
      return {
        ...v,
        data: {
          x: v.x - n,
          y: v.y - o,
          enabled: {
            [m]: i,
            [u]: a
          }
        }
      };
    }
  };
}, Wa = function(e) {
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
        offset: d = 0,
        mainAxis: p = !0,
        crossAxis: h = !0
      } = ze(e, t), u = {
        x: r,
        y: s
      }, m = Pe(i), y = Co(m);
      let g = u[y], b = u[m];
      const v = ze(d, t), w = typeof v == "number" ? {
        mainAxis: v,
        crossAxis: 0
      } : {
        mainAxis: (n = v.mainAxis) != null ? n : 0,
        crossAxis: (o = v.crossAxis) != null ? o : 0
      };
      if (p) {
        const j = y === "y" ? "height" : "width", S = a.reference[y] - a.floating[j] + w.mainAxis, k = a.reference[y] + a.reference[j] - w.mainAxis;
        g < S ? g = S : g > k && (g = k);
      }
      if (h) {
        var R, x;
        const j = y === "y" ? "width" : "height", S = ts.has(Be(i)), k = a.reference[m] - a.floating[j] + (S && ((R = c.offset) == null ? void 0 : R[m]) || 0) + (S ? 0 : w.crossAxis), M = a.reference[m] + a.reference[j] + (S ? 0 : ((x = c.offset) == null ? void 0 : x[m]) || 0) - (S ? w.crossAxis : 0);
        b < k ? b = k : b > M && (b = M);
      }
      return {
        [y]: g,
        [m]: b
      };
    }
  };
}, Ga = function(e) {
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
      } = ze(e, t), c = await r.detectOverflow(t, a), d = Be(n), p = Dt(n), h = Pe(n) === "y", {
        width: u,
        height: m
      } = o.floating;
      let y, g;
      d === "top" || d === "bottom" ? (y = d, g = p === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (g = d, y = p === "end" ? "top" : "bottom");
      const b = m - c.top - c.bottom, v = u - c.left - c.right, w = Te(m - c[y], b), R = Te(u - c[g], v), x = t.middlewareData.shift, j = !x;
      let S = w, k = R;
      x != null && x.enabled.x && (k = v), x != null && x.enabled.y && (S = b), j && !p && (h ? k = u - 2 * Ee(c.left, c.right) : S = m - 2 * Ee(c.top, c.bottom)), await i({
        ...t,
        availableWidth: k,
        availableHeight: S
      });
      const M = await r.getDimensions(s.floating);
      return u !== M.width || m !== M.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function ns(e) {
  const t = ke(e);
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
function Et(e) {
  const t = Do(e);
  if (!Ae(t))
    return We(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = ns(t);
  let i = (s ? on(n.width) : n.width) / o, a = (s ? on(n.height) : n.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const qa = /* @__PURE__ */ We(0);
function os(e) {
  const t = ge(e);
  return !bn() || !t.visualViewport ? qa : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Ya(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ge(e);
}
function ft(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Do(e);
  let i = We(1);
  t && (o ? ee(o) && (i = Et(o)) : i = Et(e));
  const a = Ya(s, n, o) ? os(s) : We(0);
  let c = (r.left + a.x) / i.x, d = (r.top + a.y) / i.y, p = r.width / i.x, h = r.height / i.y;
  if (s && o) {
    const u = ge(s), m = ee(o) ? ge(o) : o;
    let y = u, g = Gn(y);
    for (; g && m !== y; ) {
      const b = Et(g), v = g.getBoundingClientRect(), w = ke(g), R = v.left + (g.clientLeft + parseFloat(w.paddingLeft)) * b.x, x = v.top + (g.clientTop + parseFloat(w.paddingTop)) * b.y;
      c *= b.x, d *= b.y, p *= b.x, h *= b.y, c += R, d += x, y = ge(g), g = Gn(y);
    }
  }
  return rt({
    width: p,
    height: h,
    x: c,
    y: d
  });
}
function wn(e, t) {
  const n = vn(e).scrollLeft;
  return t ? t.left + n : ft(qe(e)).left + n;
}
function rs(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - wn(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Xa(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", i = qe(o), a = t ? yn(t.floating) : !1;
  if (o === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = We(1);
  const p = We(0), h = Ae(o);
  if ((h || !s) && ((Pt(o) !== "body" || gn(i)) && (c = vn(o)), h)) {
    const m = ft(o);
    d = Et(o), p.x = m.x + o.clientLeft, p.y = m.y + o.clientTop;
  }
  const u = i && !h && !s ? rs(i, c) : We(0);
  return {
    width: n.width * d.x,
    height: n.height * d.y,
    x: n.x * d.x - c.scrollLeft * d.x + p.x + u.x,
    y: n.y * d.y - c.scrollTop * d.y + p.y + u.y
  };
}
function Ja(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Za(e) {
  const t = vn(e), n = e.ownerDocument.body, o = Ee(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Ee(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + wn(e);
  const i = -t.scrollTop;
  return ke(n).direction === "rtl" && (s += Ee(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: i
  };
}
const Qa = 25;
function ec(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ge(e), s = qe(e), i = r.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, d = 0, p = 0;
  if (i) {
    const u = !bn() || t === "fixed";
    o ? u || (d = -i.offsetLeft, p = -i.offsetTop) : (a = i.width, c = i.height, u && (d = i.offsetLeft, p = i.offsetTop));
  }
  if (wn(s) <= 0) {
    const u = s.ownerDocument, m = u.body, y = getComputedStyle(m), g = u.compatMode === "CSS1Compat" && parseFloat(y.marginLeft) + parseFloat(y.marginRight) || 0, b = Math.abs(s.clientWidth - m.clientWidth - g), v = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? b / 2 : b;
    v <= Qa && (a -= v);
  }
  return {
    width: a,
    height: c,
    x: d,
    y: p
  };
}
function tc(e, t) {
  const n = ft(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = Et(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = r * s.x, d = o * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: d
  };
}
function ur(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = ec(e, n, t);
  else if (t === "document")
    o = Za(qe(e));
  else if (ee(t))
    o = tc(t, n);
  else {
    const r = os(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return rt(o);
}
function nc(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ot(e, [], !1).filter((a) => ee(a) && Pt(a) !== "body"), r = null;
  const s = ke(e).position === "fixed";
  let i = s ? at(e) : e;
  for (; ee(i) && !nt(i); ) {
    const a = ke(i), c = Eo(i), d = r ? r.position : s ? "fixed" : "";
    !c && (d === "fixed" || d === "absolute" && a.position === "static") ? o = o.filter((h) => h !== i) : r = a, i = at(i);
  }
  return t.set(e, o), o;
}
function oc(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const i = [...n === "clippingAncestors" ? yn(t) ? [] : nc(t, this._c) : [].concat(n), o], a = ur(t, i[0], r);
  let c = a.top, d = a.right, p = a.bottom, h = a.left;
  for (let u = 1; u < i.length; u++) {
    const m = ur(t, i[u], r);
    c = Ee(m.top, c), d = Te(m.right, d), p = Te(m.bottom, p), h = Ee(m.left, h);
  }
  return {
    width: d - h,
    height: p - c,
    x: h,
    y: c
  };
}
function rc(e) {
  const {
    width: t,
    height: n
  } = ns(e);
  return {
    width: t,
    height: n
  };
}
function sc(e, t, n) {
  const o = Ae(t), r = qe(t), s = n === "fixed", i = ft(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = We(0);
  if ((o || !s) && ((Pt(t) !== "body" || gn(r)) && (a = vn(t)), o)) {
    const u = ft(t, !0, s, t);
    c.x = u.x + t.clientLeft, c.y = u.y + t.clientTop;
  }
  !o && r && (c.x = wn(r));
  const d = r && !o && !s ? rs(r, a) : We(0), p = i.left + a.scrollLeft - c.x - d.x, h = i.top + a.scrollTop - c.y - d.y;
  return {
    x: p,
    y: h,
    width: i.width,
    height: i.height
  };
}
function In(e) {
  return ke(e).position === "static";
}
function dr(e, t) {
  if (!Ae(e) || ke(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return qe(e) === n && (n = n.ownerDocument.body), n;
}
function ss(e, t) {
  const n = ge(e);
  if (yn(e))
    return n;
  if (!Ae(e)) {
    let r = at(e);
    for (; r && !nt(r); ) {
      if (ee(r) && !In(r))
        return r;
      r = at(r);
    }
    return n;
  }
  let o = dr(e, t);
  for (; o && ia(o) && In(o); )
    o = dr(o, t);
  return o && nt(o) && In(o) && !Eo(o) ? n : o || la(e) || n;
}
const ic = async function(e) {
  const t = this.getOffsetParent || ss, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: sc(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function ac(e) {
  return ke(e).direction === "rtl";
}
const cc = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Xa,
  getDocumentElement: qe,
  getClippingRect: oc,
  getOffsetParent: ss,
  getElementRects: ic,
  getClientRects: Ja,
  getDimensions: rc,
  getScale: Et,
  isElement: ee,
  isRTL: ac
};
function is(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function lc(e, t, n) {
  let o = null, r;
  const s = qe(e);
  function i() {
    var p;
    clearTimeout(r), (p = o) == null || p.disconnect(), o = null;
  }
  function a(p, h) {
    p === void 0 && (p = !1), h === void 0 && (h = 1), i();
    const u = e.getBoundingClientRect(), {
      left: m,
      top: y,
      width: g,
      height: b
    } = u;
    if (p || t(), !g || !b)
      return;
    const v = Wt(y), w = Wt(s.clientWidth - (m + g)), R = Wt(s.clientHeight - (y + b)), x = Wt(m), S = {
      rootMargin: -v + "px " + -w + "px " + -R + "px " + -x + "px",
      threshold: Ee(0, Te(1, h)) || 1
    };
    let k = !0;
    function M($) {
      const I = $[0].intersectionRatio;
      if (!is(u, e.getBoundingClientRect()))
        return a();
      if (I !== h) {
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
  const c = ge(e), d = () => a(n);
  return c.addEventListener("resize", d), a(!0), () => {
    c.removeEventListener("resize", d), i();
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
  } = o, d = Do(e), p = r || s ? [...d ? ot(d) : [], ...t ? ot(t) : []] : [];
  p.forEach((v) => {
    r && v.addEventListener("scroll", n), s && v.addEventListener("resize", n);
  });
  const h = d && a ? lc(d, n, s) : null;
  let u = -1, m = null;
  i && (m = new ResizeObserver((v) => {
    let [w] = v;
    w && w.target === d && m && t && (m.unobserve(t), cancelAnimationFrame(u), u = requestAnimationFrame(() => {
      var R;
      (R = m) == null || R.observe(t);
    })), n();
  }), d && !c && m.observe(d), t && m.observe(t));
  let y, g = c ? ft(e) : null;
  c && b();
  function b() {
    const v = ft(e);
    g && !is(g, v) && n(), g = v, y = requestAnimationFrame(b);
  }
  return n(), () => {
    var v;
    p.forEach((w) => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), h?.(), (v = m) == null || v.disconnect(), m = null, c && cancelAnimationFrame(y);
  };
}
const uc = Va, dc = Ka, fc = _a, pc = Ga, mc = za, pr = $a, hc = Ua, gc = Wa, yc = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...cc,
    ...r.platform,
    _c: o
  };
  return Fa(e, t, {
    ...r,
    platform: s
  });
};
var bc = typeof document < "u", vc = function() {
}, Jt = bc ? f.useLayoutEffect : vc;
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
function as(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function mr(e, t) {
  const n = as(e);
  return Math.round(t * n) / n;
}
function Nn(e) {
  const t = f.useRef(e);
  return Jt(() => {
    t.current = e;
  }), t;
}
function wc(e) {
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
    open: d
  } = e, [p, h] = f.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [u, m] = f.useState(o);
  sn(u, o) || m(o);
  const [y, g] = f.useState(null), [b, v] = f.useState(null), w = f.useCallback((C) => {
    C !== S.current && (S.current = C, g(C));
  }, []), R = f.useCallback((C) => {
    C !== k.current && (k.current = C, v(C));
  }, []), x = s || y, j = i || b, S = f.useRef(null), k = f.useRef(null), M = f.useRef(p), $ = c != null, I = Nn(c), N = Nn(r), z = Nn(d), O = f.useCallback(() => {
    if (!S.current || !k.current)
      return;
    const C = {
      placement: t,
      strategy: n,
      middleware: u
    };
    N.current && (C.platform = N.current), yc(S.current, k.current, C).then((A) => {
      const T = {
        ...A,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      E.current && !sn(M.current, T) && (M.current = T, Vr.flushSync(() => {
        h(T);
      }));
    });
  }, [u, t, n, N, z]);
  Jt(() => {
    d === !1 && M.current.isPositioned && (M.current.isPositioned = !1, h((C) => ({
      ...C,
      isPositioned: !1
    })));
  }, [d]);
  const E = f.useRef(!1);
  Jt(() => (E.current = !0, () => {
    E.current = !1;
  }), []), Jt(() => {
    if (x && (S.current = x), j && (k.current = j), x && j) {
      if (I.current)
        return I.current(x, j, O);
      O();
    }
  }, [x, j, O, I, $]);
  const _ = f.useMemo(() => ({
    reference: S,
    floating: k,
    setReference: w,
    setFloating: R
  }), [w, R]), F = f.useMemo(() => ({
    reference: x,
    floating: j
  }), [x, j]), P = f.useMemo(() => {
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
      ...as(F.floating) >= 1.5 && {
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
const xc = (e) => {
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
}, Rc = (e, t) => {
  const n = uc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Ec = (e, t) => {
  const n = dc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Cc = (e, t) => ({
  fn: gc(e).fn,
  options: [e, t]
}), Sc = (e, t) => {
  const n = fc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, jc = (e, t) => {
  const n = pc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Pc = (e, t) => {
  const n = mc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, hr = (e, t) => {
  const n = hc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Dc = (e, t) => {
  const n = xc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function md(e) {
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
const kc = "data-floating-ui-focusable", gr = "active", yr = "selected", Tc = {
  ...Hr
};
let br = !1, Mc = 0;
const vr = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + Mc++
);
function Ac() {
  const [e, t] = f.useState(() => br ? vr() : void 0);
  return _e(() => {
    e == null && t(vr());
  }, []), f.useEffect(() => {
    br = !0;
  }, []), e;
}
const Ic = Tc.useId, cs = Ic || Ac;
function Nc() {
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
const Oc = /* @__PURE__ */ f.createContext(null), Lc = /* @__PURE__ */ f.createContext(null), ko = () => {
  var e;
  return ((e = f.useContext(Oc)) == null ? void 0 : e.id) || null;
}, To = () => f.useContext(Lc);
function Mo(e) {
  return "data-floating-ui-" + e;
}
function be(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const wr = /* @__PURE__ */ Mo("safe-polygon");
function Zt(e, t, n) {
  if (n && !Yn(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function On(e) {
  return typeof e == "function" ? e() : e;
}
function Fc(e, t) {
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
    handleClose: d = null,
    mouseOnly: p = !1,
    restMs: h = 0,
    move: u = !0
  } = t, m = To(), y = ko(), g = Gt(d), b = Gt(c), v = Gt(n), w = Gt(h), R = f.useRef(), x = f.useRef(-1), j = f.useRef(), S = f.useRef(-1), k = f.useRef(!0), M = f.useRef(!1), $ = f.useRef(() => {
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
      A || (be(x), be(S), k.current = !0, I.current = !1);
    }
    return s.on("openchange", P), () => {
      s.off("openchange", P);
    };
  }, [a, s]), f.useEffect(() => {
    if (!a || !g.current || !n) return;
    function P(A) {
      N() && o(!1, A, "hover");
    }
    const C = dt(i.floating).documentElement;
    return C.addEventListener("mouseleave", P), () => {
      C.removeEventListener("mouseleave", P);
    };
  }, [i.floating, n, o, a, g, N]);
  const z = f.useCallback(function(P, C, A) {
    C === void 0 && (C = !0), A === void 0 && (A = "hover");
    const T = Zt(b.current, "close", R.current);
    T && !j.current ? (be(x), x.current = window.setTimeout(() => o(!1, P, A), T)) : C && (be(x), o(!1, P, A));
  }, [b, o]), O = Fe(() => {
    $.current(), j.current = void 0;
  }), E = Fe(() => {
    if (M.current) {
      const P = dt(i.floating).body;
      P.style.pointerEvents = "", P.removeAttribute(wr), M.current = !1;
    }
  }), _ = Fe(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  f.useEffect(() => {
    if (!a) return;
    function P(B) {
      if (be(x), k.current = !1, p && !Yn(R.current) || On(w.current) > 0 && !Zt(b.current, "open"))
        return;
      const W = Zt(b.current, "open", R.current);
      W ? x.current = window.setTimeout(() => {
        v.current || o(!0, B, "hover");
      }, W) : n || o(!0, B, "hover");
    }
    function C(B) {
      if (_()) {
        E();
        return;
      }
      $.current();
      const W = dt(i.floating);
      if (be(S), I.current = !1, g.current && r.current.floatingContext) {
        n || be(x), j.current = g.current({
          ...r.current.floatingContext,
          tree: m,
          x: B.clientX,
          y: B.clientY,
          onClose() {
            E(), O(), _() || z(B, !0, "safe-polygon");
          }
        });
        const K = j.current;
        W.addEventListener("mousemove", K), $.current = () => {
          W.removeEventListener("mousemove", K);
        };
        return;
      }
      (R.current !== "touch" || !It(i.floating, B.relatedTarget)) && z(B);
    }
    function A(B) {
      _() || r.current.floatingContext && (g.current == null || g.current({
        ...r.current.floatingContext,
        tree: m,
        x: B.clientX,
        y: B.clientY,
        onClose() {
          E(), O(), _() || z(B);
        }
      })(B));
    }
    function T() {
      be(x);
    }
    function X(B) {
      _() || z(B, !1);
    }
    if (ee(i.domReference)) {
      const B = i.domReference, W = i.floating;
      return n && B.addEventListener("mouseleave", A), u && B.addEventListener("mousemove", P, {
        once: !0
      }), B.addEventListener("mouseenter", P), B.addEventListener("mouseleave", C), W && (W.addEventListener("mouseleave", A), W.addEventListener("mouseenter", T), W.addEventListener("mouseleave", X)), () => {
        n && B.removeEventListener("mouseleave", A), u && B.removeEventListener("mousemove", P), B.removeEventListener("mouseenter", P), B.removeEventListener("mouseleave", C), W && (W.removeEventListener("mouseleave", A), W.removeEventListener("mouseenter", T), W.removeEventListener("mouseleave", X));
      };
    }
  }, [i, a, e, p, u, z, O, E, o, n, v, m, b, g, r, _, w]), _e(() => {
    var P;
    if (a && n && (P = g.current) != null && (P = P.__options) != null && P.blockPointerEvents && N()) {
      M.current = !0;
      const A = i.floating;
      if (ee(i.domReference) && A) {
        var C;
        const T = dt(i.floating).body;
        T.setAttribute(wr, "");
        const X = i.domReference, B = m == null || (C = m.nodesRef.current.find((W) => W.id === y)) == null || (C = C.context) == null ? void 0 : C.elements.floating;
        return B && (B.style.pointerEvents = ""), T.style.pointerEvents = "none", X.style.pointerEvents = "auto", A.style.pointerEvents = "auto", () => {
          T.style.pointerEvents = "", X.style.pointerEvents = "", A.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, y, i, m, g, N]), _e(() => {
    n || (R.current = void 0, I.current = !1, O(), E());
  }, [n, O, E]), f.useEffect(() => () => {
    O(), be(x), be(S), E();
  }, [a, i.domReference, O, E]);
  const F = f.useMemo(() => {
    function P(C) {
      R.current = C.pointerType;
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
        p && !Yn(R.current) || n || On(w.current) === 0 || I.current && C.movementX ** 2 + C.movementY ** 2 < 2 || (be(S), R.current === "touch" ? T() : (I.current = !0, S.current = window.setTimeout(T, On(w.current))));
      }
    };
  }, [p, o, n, v, w]);
  return f.useMemo(() => a ? {
    reference: F
  } : {}, [a, F]);
}
const Xn = () => {
}, ls = /* @__PURE__ */ f.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: Xn,
  setState: Xn,
  isInstantPhase: !1
}), $c = () => f.useContext(ls);
function hd(e) {
  const {
    children: t,
    delay: n,
    timeoutMs: o = 0
  } = e, [r, s] = f.useReducer((c, d) => ({
    ...c,
    ...d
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
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(ls.Provider, {
    value: f.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: a
    }), [r, a]),
    children: t
  });
}
function gd(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: i = !0
  } = t, a = s ?? r, c = $c(), {
    currentId: d,
    setCurrentId: p,
    initialDelay: h,
    setState: u,
    timeoutMs: m
  } = c;
  return _e(() => {
    i && d && (u({
      delay: {
        open: 1,
        close: Zt(h, "close")
      }
    }), d !== a && o(!1));
  }, [i, a, o, u, d, h]), _e(() => {
    function y() {
      o(!1), u({
        delay: h,
        currentId: null
      });
    }
    if (i && d && !n && d === a) {
      if (m) {
        const g = window.setTimeout(y, m);
        return () => {
          clearTimeout(g);
        };
      }
      y();
    }
  }, [i, n, u, d, a, o, h, m]), _e(() => {
    i && (p === Xn || !n || p(a));
  }, [i, n, p, a]), c;
}
function Ln(e, t) {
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
function _c(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const zc = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Bc = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, xr = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function yd(e, t) {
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
    outsidePressEvent: d = "pointerdown",
    referencePress: p = !1,
    referencePressEvent: h = "pointerdown",
    ancestorScroll: u = !1,
    bubbles: m,
    capture: y
  } = t, g = To(), b = Fe(typeof c == "function" ? c : () => !1), v = typeof c == "function" ? b : c, w = f.useRef(!1), {
    escapeKey: R,
    outsidePress: x
  } = xr(m), {
    escapeKey: j,
    outsidePress: S
  } = xr(y), k = f.useRef(!1), M = Fe((E) => {
    var _;
    if (!n || !i || !a || E.key !== "Escape" || k.current)
      return;
    const F = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, P = g ? Xt(g.nodesRef.current, F) : [];
    if (!R && (E.stopPropagation(), P.length > 0)) {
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
    o(!1, ka(E) ? E.nativeEvent : E, "escape-key");
  }), $ = Fe((E) => {
    var _;
    const F = () => {
      var P;
      M(E), (P = xt(E)) == null || P.removeEventListener("keydown", F);
    };
    (_ = xt(E)) == null || _.addEventListener("keydown", F);
  }), I = Fe((E) => {
    var _;
    const F = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const P = w.current;
    if (w.current = !1, d === "click" && P || F || typeof v == "function" && !v(E))
      return;
    const C = xt(E), A = "[" + Mo("inert") + "]", T = dt(r.floating).querySelectorAll(A);
    let X = ee(C) ? C : null;
    for (; X && !nt(X); ) {
      const K = at(X);
      if (nt(K) || !ee(K))
        break;
      X = K;
    }
    if (T.length && ee(C) && !Sa(C) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !It(C, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(T).every((K) => !It(X, K)))
      return;
    if (Ae(C) && O) {
      const K = nt(C), q = ke(C), oe = /auto|scroll/, Y = K || oe.test(q.overflowX), G = K || oe.test(q.overflowY), re = Y && C.clientWidth > 0 && C.scrollWidth > C.clientWidth, ae = G && C.clientHeight > 0 && C.scrollHeight > C.clientHeight, J = q.direction === "rtl", ye = ae && (J ? E.offsetX <= C.offsetWidth - C.clientWidth : E.offsetX > C.clientWidth), pe = re && E.offsetY > C.clientHeight;
      if (ye || pe)
        return;
    }
    const B = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, W = g && Xt(g.nodesRef.current, B).some((K) => {
      var q;
      return An(E, (q = K.context) == null ? void 0 : q.elements.floating);
    });
    if (An(E, r.floating) || An(E, r.domReference) || W)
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
    o(!1, E, "outside-press");
  }), N = Fe((E) => {
    var _;
    const F = () => {
      var P;
      I(E), (P = xt(E)) == null || P.removeEventListener(d, F);
    };
    (_ = xt(E)) == null || _.addEventListener(d, F);
  });
  f.useEffect(() => {
    if (!n || !i)
      return;
    s.current.__escapeKeyBubbles = R, s.current.__outsidePressBubbles = x;
    let E = -1;
    function _(T) {
      o(!1, T, "ancestor-scroll");
    }
    function F() {
      window.clearTimeout(E), k.current = !0;
    }
    function P() {
      E = window.setTimeout(
        () => {
          k.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        bn() ? 5 : 0
      );
    }
    const C = dt(r.floating);
    a && (C.addEventListener("keydown", j ? $ : M, j), C.addEventListener("compositionstart", F), C.addEventListener("compositionend", P)), v && C.addEventListener(d, S ? N : I, S);
    let A = [];
    return u && (ee(r.domReference) && (A = ot(r.domReference)), ee(r.floating) && (A = A.concat(ot(r.floating))), !ee(r.reference) && r.reference && r.reference.contextElement && (A = A.concat(ot(r.reference.contextElement)))), A = A.filter((T) => {
      var X;
      return T !== ((X = C.defaultView) == null ? void 0 : X.visualViewport);
    }), A.forEach((T) => {
      T.addEventListener("scroll", _);
    }), () => {
      a && (C.removeEventListener("keydown", j ? $ : M, j), C.removeEventListener("compositionstart", F), C.removeEventListener("compositionend", P)), v && C.removeEventListener(d, S ? N : I, S), A.forEach((T) => {
        T.removeEventListener("scroll", _);
      }), window.clearTimeout(E);
    };
  }, [s, r, a, v, d, n, o, u, i, R, x, M, j, $, I, S, N]), f.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, v, d]);
  const z = f.useMemo(() => ({
    onKeyDown: M,
    ...p && {
      [zc[h]]: (E) => {
        o(!1, E.nativeEvent, "reference-press");
      },
      ...h !== "click" && {
        onClick(E) {
          o(!1, E.nativeEvent, "reference-press");
        }
      }
    }
  }), [M, o, p, h]), O = f.useMemo(() => {
    function E(_) {
      _.button === 0 && (w.current = !0);
    }
    return {
      onKeyDown: M,
      onMouseDown: E,
      onMouseUp: E,
      [Bc[d]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [M, d, s]);
  return f.useMemo(() => i ? {
    reference: z,
    floating: O
  } : {}, [i, z, O]);
}
function Uc(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = cs(), s = f.useRef({}), [i] = f.useState(() => Nc()), a = ko() != null, [c, d] = f.useState(o.reference), p = Fe((m, y, g) => {
    s.current.openEvent = m ? y : void 0, i.emit("openchange", {
      open: m,
      event: y,
      reason: g,
      nested: a
    }), n?.(m, y, g);
  }), h = f.useMemo(() => ({
    setPositionReference: d
  }), []), u = f.useMemo(() => ({
    reference: c || o.reference || null,
    floating: o.floating || null,
    domReference: o.reference
  }), [c, o.reference, o.floating]);
  return f.useMemo(() => ({
    dataRef: s,
    open: t,
    onOpenChange: p,
    elements: u,
    events: i,
    floatingId: r,
    refs: h
  }), [t, p, u, i, r, h]);
}
function us(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, i = Uc({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), a = r.rootContext || i, c = a.elements, [d, p] = f.useState(null), [h, u] = f.useState(null), y = c?.domReference || d, g = f.useRef(null), b = To();
  _e(() => {
    y && (g.current = y);
  }, [y]);
  const v = wc({
    ...r,
    elements: {
      ...c,
      ...h && {
        reference: h
      }
    }
  }), w = f.useCallback((k) => {
    const M = ee(k) ? {
      getBoundingClientRect: () => k.getBoundingClientRect(),
      getClientRects: () => k.getClientRects(),
      contextElement: k
    } : k;
    u(M), v.refs.setReference(M);
  }, [v.refs]), R = f.useCallback((k) => {
    (ee(k) || k === null) && (g.current = k, p(k)), (ee(v.refs.reference.current) || v.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    k !== null && !ee(k)) && v.refs.setReference(k);
  }, [v.refs]), x = f.useMemo(() => ({
    ...v.refs,
    setReference: R,
    setPositionReference: w,
    domReference: g
  }), [v.refs, R, w]), j = f.useMemo(() => ({
    ...v.elements,
    domReference: y
  }), [v.elements, y]), S = f.useMemo(() => ({
    ...v,
    ...a,
    refs: x,
    elements: j,
    nodeId: s
  }), [v, x, j, s, a]);
  return _e(() => {
    a.dataRef.current.floatingContext = S;
    const k = b?.nodesRef.current.find((M) => M.id === s);
    k && (k.context = S);
  }), f.useMemo(() => ({
    ...v,
    context: S,
    refs: x,
    elements: j
  }), [v, x, j, S]);
}
function Fn() {
  return Ra() && xa();
}
function bd(e, t) {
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
  } = t, d = f.useRef(!1), p = f.useRef(-1), h = f.useRef(!0);
  f.useEffect(() => {
    if (!a) return;
    const m = ge(i.domReference);
    function y() {
      !n && Ae(i.domReference) && i.domReference === ir(dt(i.domReference)) && (d.current = !0);
    }
    function g() {
      h.current = !0;
    }
    function b() {
      h.current = !1;
    }
    return m.addEventListener("blur", y), Fn() && (m.addEventListener("keydown", g, !0), m.addEventListener("pointerdown", b, !0)), () => {
      m.removeEventListener("blur", y), Fn() && (m.removeEventListener("keydown", g, !0), m.removeEventListener("pointerdown", b, !0));
    };
  }, [i.domReference, n, a]), f.useEffect(() => {
    if (!a) return;
    function m(y) {
      let {
        reason: g
      } = y;
      (g === "reference-press" || g === "escape-key") && (d.current = !0);
    }
    return r.on("openchange", m), () => {
      r.off("openchange", m);
    };
  }, [r, a]), f.useEffect(() => () => {
    be(p);
  }, []);
  const u = f.useMemo(() => ({
    onMouseLeave() {
      d.current = !1;
    },
    onFocus(m) {
      if (d.current) return;
      const y = xt(m.nativeEvent);
      if (c && ee(y)) {
        if (Fn() && !m.relatedTarget) {
          if (!h.current && !ja(y))
            return;
        } else if (!Pa(y))
          return;
      }
      o(!0, m.nativeEvent, "focus");
    },
    onBlur(m) {
      d.current = !1;
      const y = m.relatedTarget, g = m.nativeEvent, b = ee(y) && y.hasAttribute(Mo("focus-guard")) && y.getAttribute("data-type") === "outside";
      p.current = window.setTimeout(() => {
        var v;
        const w = ir(i.domReference ? i.domReference.ownerDocument : document);
        !y && w === i.domReference || It((v = s.current.floatingContext) == null ? void 0 : v.refs.floating.current, w) || It(i.domReference, w) || b || o(!1, g, "focus");
      });
    }
  }), [s, i.domReference, o, c]);
  return f.useMemo(() => a ? {
    reference: u
  } : {}, [a, u]);
}
function $n(e, t, n) {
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
      [kc]: ""
    },
    ...s,
    ...t.map((i) => {
      const a = i ? i[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((i, a) => (a && Object.entries(a).forEach((c) => {
      let [d, p] = c;
      if (!(r && [gr, yr].includes(d)))
        if (d.indexOf("on") === 0) {
          if (o.has(d) || o.set(d, []), typeof p == "function") {
            var h;
            (h = o.get(d)) == null || h.push(p), i[d] = function() {
              for (var u, m = arguments.length, y = new Array(m), g = 0; g < m; g++)
                y[g] = arguments[g];
              return (u = o.get(d)) == null ? void 0 : u.map((b) => b(...y)).find((b) => b !== void 0);
            };
          }
        } else
          i[d] = p;
    }), i), {})
  };
}
function Hc(e) {
  e === void 0 && (e = []);
  const t = e.map((a) => a?.reference), n = e.map((a) => a?.floating), o = e.map((a) => a?.item), r = f.useCallback(
    (a) => $n(a, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = f.useCallback(
    (a) => $n(a, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), i = f.useCallback(
    (a) => $n(a, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return f.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: i
  }), [r, s, i]);
}
const Vc = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function vd(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: i
  } = e, {
    enabled: a = !0,
    role: c = "dialog"
  } = t, d = cs(), p = ((n = s.domReference) == null ? void 0 : n.id) || d, h = f.useMemo(() => {
    var w;
    return ((w = Da(s.floating)) == null ? void 0 : w.id) || i;
  }, [s.floating, i]), u = (o = Vc.get(c)) != null ? o : c, y = ko() != null, g = f.useMemo(() => u === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? h : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": u === "alertdialog" ? "dialog" : u,
    "aria-controls": r ? h : void 0,
    ...u === "listbox" && {
      role: "combobox"
    },
    ...u === "menu" && {
      id: p
    },
    ...u === "menu" && y && {
      role: "menuitem"
    },
    ...c === "select" && {
      "aria-autocomplete": "none"
    },
    ...c === "combobox" && {
      "aria-autocomplete": "list"
    }
  }, [u, h, y, r, p, c]), b = f.useMemo(() => {
    const w = {
      id: h,
      ...u && {
        role: u
      }
    };
    return u === "tooltip" || c === "label" ? w : {
      ...w,
      ...u === "menu" && {
        "aria-labelledby": p
      }
    };
  }, [u, h, p, c]), v = f.useCallback((w) => {
    let {
      active: R,
      selected: x
    } = w;
    const j = {
      role: "option",
      ...R && {
        id: h + "-fui-option"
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
  }, [h, c]);
  return f.useMemo(() => a ? {
    reference: g,
    floating: b,
    item: v
  } : {}, [a, g, b, v]);
}
function ds(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...ds(e, r.id, n)]);
}
function Rr(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let i = 0, a = s - 1; i < s; a = i++) {
    const [c, d] = t[i] || [0, 0], [p, h] = t[a] || [0, 0];
    d >= o != h >= o && n <= (p - c) * (o - d) / (h - d) + c && (r = !r);
  }
  return r;
}
function Kc(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Wc(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, i = null, a = null, c = typeof performance < "u" ? performance.now() : 0;
  function d(h, u) {
    const m = performance.now(), y = m - c;
    if (i === null || a === null || y === 0)
      return i = h, a = u, c = m, null;
    const g = h - i, b = u - a, w = Math.sqrt(g * g + b * b) / y;
    return i = h, a = u, c = m, w;
  }
  const p = (h) => {
    let {
      x: u,
      y: m,
      placement: y,
      elements: g,
      onClose: b,
      nodeId: v,
      tree: w
    } = h;
    return function(x) {
      function j() {
        be(r), b();
      }
      if (be(r), !g.domReference || !g.floating || y == null || u == null || m == null)
        return;
      const {
        clientX: S,
        clientY: k
      } = x, M = [S, k], $ = _c(x), I = x.type === "mouseleave", N = Ln(g.floating, $), z = Ln(g.domReference, $), O = g.domReference.getBoundingClientRect(), E = g.floating.getBoundingClientRect(), _ = y.split("-")[0], F = u > E.right - E.width / 2, P = m > E.bottom - E.height / 2, C = Kc(M, O), A = E.width > O.width, T = E.height > O.height, X = (A ? O : E).left, B = (A ? O : E).right, W = (T ? O : E).top, se = (T ? O : E).bottom;
      if (N && (s = !0, !I))
        return;
      if (z && (s = !1), z && !I) {
        s = !0;
        return;
      }
      if (I && ee(x.relatedTarget) && Ln(g.floating, x.relatedTarget) || w && ds(w.nodesRef.current, v).length)
        return;
      if (_ === "top" && m >= O.bottom - 1 || _ === "bottom" && m <= O.top + 1 || _ === "left" && u >= O.right - 1 || _ === "right" && u <= O.left + 1)
        return j();
      let K = [];
      switch (_) {
        case "top":
          K = [[X, O.top + 1], [X, E.bottom - 1], [B, E.bottom - 1], [B, O.top + 1]];
          break;
        case "bottom":
          K = [[X, E.top + 1], [X, O.bottom - 1], [B, O.bottom - 1], [B, E.top + 1]];
          break;
        case "left":
          K = [[E.right - 1, se], [E.right - 1, W], [O.left + 1, W], [O.left + 1, se]];
          break;
        case "right":
          K = [[O.right - 1, se], [O.right - 1, W], [E.left + 1, W], [E.left + 1, se]];
          break;
      }
      function q(oe) {
        let [Y, G] = oe;
        switch (_) {
          case "top": {
            const re = [A ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], ae = [A ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], J = [[E.left, F || A ? E.bottom - t : E.top], [E.right, F ? A ? E.bottom - t : E.top : E.bottom - t]];
            return [re, ae, ...J];
          }
          case "bottom": {
            const re = [A ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], ae = [A ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], J = [[E.left, F || A ? E.top + t : E.bottom], [E.right, F ? A ? E.top + t : E.bottom : E.top + t]];
            return [re, ae, ...J];
          }
          case "left": {
            const re = [Y + t + 1, T ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y + t + 1, T ? G - t / 2 : P ? G + t * 4 : G - t * 4];
            return [...[[P || T ? E.right - t : E.left, E.top], [P ? T ? E.right - t : E.left : E.right - t, E.bottom]], re, ae];
          }
          case "right": {
            const re = [Y - t, T ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y - t, T ? G - t / 2 : P ? G + t * 4 : G - t * 4], J = [[P || T ? E.left + t : E.right, E.top], [P ? T ? E.left + t : E.right : E.left + t, E.bottom]];
            return [re, ae, ...J];
          }
        }
      }
      if (!Rr([S, k], K)) {
        if (s && !C)
          return j();
        if (!I && o) {
          const oe = d(x.clientX, x.clientY);
          if (oe !== null && oe < 0.1)
            return j();
        }
        Rr([S, k], q([u, m])) ? !s && o && (r.current = window.setTimeout(j, 40)) : j();
      }
    };
  };
  return p.__options = {
    blockPointerEvents: n
  }, p;
}
var fs = { root: "m_515a97f8" };
const Ao = fe((e) => {
  const t = Z("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...d } = t, p = mt({
    name: "VisuallyHidden",
    classes: fs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c
  });
  return /* @__PURE__ */ l.jsx(ct, {
    component: "span",
    ...p("root"),
    ...d
  });
});
Ao.classes = fs;
Ao.displayName = "@mantine/core/VisuallyHidden";
function Er(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Cr(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Gc = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function qc({ position: e, arrowSize: t, dir: n }) {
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
function Yc({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: i, dir: a }) {
  if (r === "merge") {
    const u = qc({
      position: e,
      arrowSize: t,
      dir: a
    });
    if (u) return u;
  }
  const [c, d = "center"] = e.split("-"), p = {
    width: t,
    height: t,
    transform: "rotate(45deg)",
    position: "absolute",
    [Gc[c]]: o
  }, h = -t / 2;
  return c === "left" ? {
    ...p,
    ...Er(d, i, n, r),
    right: h,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...p,
    ...Er(d, i, n, r),
    left: h,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...p,
    ...Cr(d, s, n, r, a),
    bottom: h,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...p,
    ...Cr(d, s, n, r, a),
    top: h,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Xc({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function ps({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: i, arrowY: a, style: c, ...d }) {
  const { dir: p } = ht();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...d,
    style: {
      ...c,
      ...Yc({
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
ps.displayName = "@mantine/core/FloatingArrow";
function ms(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function Jc({ open: e, close: t, openDelay: n, closeDelay: o }) {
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
var hs = { root: "m_9814e45f" };
const Zc = { zIndex: mn("modal") }, gs = fn((e, { gradient: t, color: n, backgroundOpacity: o, blur: r, radius: s, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || o !== void 0) && Ti(n || "#000", o ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${it(r)})` : void 0,
  "--overlay-radius": s === void 0 ? void 0 : go(s),
  "--overlay-z-index": i?.toString()
} })), Ct = dn((e) => {
  const t = Z("Overlay", Zc, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, fixed: c, center: d, children: p, radius: h, zIndex: u, gradient: m, blur: y, color: g, backgroundOpacity: b, mod: v, attributes: w, ...R } = t, x = mt({
    name: "Overlay",
    props: t,
    classes: hs,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: a,
    varsResolver: gs
  });
  return /* @__PURE__ */ l.jsx(ct, {
    ...x("root"),
    mod: [{
      center: d,
      fixed: c
    }, v],
    ...R,
    children: p
  });
});
Ct.classes = hs;
Ct.varsResolver = gs;
Ct.displayName = "@mantine/core/Overlay";
function _n(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let vt = null;
function Qc({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || _n(n) : e;
  if (t) {
    if (vt) {
      if (document.body.contains(vt)) return vt;
      vt = null;
    }
    const o = document.querySelector("[data-mantine-shared-portal-node]");
    if (o)
      return vt = o, o;
    const r = _n(n);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), vt = r, r;
  }
  return _n(n);
}
const el = { reuseTargetNode: !0 }, ys = fe((e) => {
  const { children: t, target: n, reuseTargetNode: o, ref: r, ...s } = Z("Portal", el, e), [i, a] = f.useState(!1), c = f.useRef(null);
  return Vn(() => (a(!0), c.current = Qc({
    target: n,
    reuseTargetNode: o,
    ...s
  }), tn(r, c.current), !n && !o && c.current && document.body.appendChild(c.current), () => {
    !n && !o && c.current && document.body.removeChild(c.current);
  }), [n]), !i || !c.current ? null : Vr.createPortal(/* @__PURE__ */ l.jsx(l.Fragment, { children: t }), c.current);
});
ys.displayName = "@mantine/core/Portal";
const xn = fe(({ withinPortal: e = !0, children: t, ...n }) => Kr() === "test" || !e ? /* @__PURE__ */ l.jsx(l.Fragment, { children: t }) : /* @__PURE__ */ l.jsx(ys, {
  ...n,
  children: t
}));
xn.displayName = "@mantine/core/OptionalPortal";
const [tl, Rn] = xo("Popover component was not found in the tree");
function bs({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
  const i = f.useRef(!1), a = f.useRef(!1), c = f.useRef(null), d = f.useRef(t);
  d.current = t;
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
  }, h = ne(e.onMouseDown, (y) => {
    t || y.button === 2 && y.stopPropagation();
  }), u = ne(e.onContextMenu, (y) => {
    t || y.defaultPrevented || (y.preventDefault(), !a.current && (p(y.clientX, y.clientY, y.currentTarget), i.current && (a.current = !0)));
  }), m = oa((y) => {
    if (d.current || a.current) return;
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
      i.current = !1, a.current = !1, d.current || y.preventDefault();
    },
    onCancel: () => {
      i.current = !1, a.current = !1;
    }
  });
  return {
    onContextMenu: u,
    onMouseDown: h,
    onTouchStart: ne(e.onTouchStart, m.onTouchStart),
    onTouchEnd: ne(e.onTouchEnd, m.onTouchEnd),
    onTouchCancel: ne(e.onTouchCancel, m.onTouchCancel),
    onTouchMove: ne(e.onTouchMove, m.onTouchMove),
    style: t ? e.style : {
      ...e.style,
      WebkitTouchCallout: "none",
      WebkitUserSelect: "none",
      userSelect: "none"
    },
    "data-expanded": n ? !0 : void 0
  };
}
function vs(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("PopoverContextMenu", null, e), r = zt(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Rn(), i = bs({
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
vs.displayName = "@mantine/core/PopoverContextMenu";
function Io({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = Zi(t), s = Ge(r, o), i = zt(e);
  return i ? f.cloneElement(i, { [n]: s }) : e;
}
function ws(e) {
  return /* @__PURE__ */ l.jsx(Ao, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Io.displayName = "@mantine/core/FocusTrap";
ws.displayName = "@mantine/core/FocusTrapInitialFocus";
Io.InitialFocus = ws;
var xs = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const No = fe((e) => {
  const t = Z("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: i, variant: a, classNames: c, styles: d, ref: p, ...h } = t, u = Rn(), { dir: m } = ht(), y = u.arrowPosition === "merge" && u.withArrow ? Xc({
    position: u.placement,
    dir: m
  }) : void 0, g = Wi({
    opened: u.opened,
    shouldReturnFocus: u.returnFocus
  }), b = u.withRoles ? {
    "aria-labelledby": u.getTargetId(),
    id: u.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, v = Ge(p, u.floating);
  return u.disabled ? null : /* @__PURE__ */ l.jsx(xn, {
    ...u.portalProps,
    withinPortal: u.withinPortal,
    children: /* @__PURE__ */ l.jsx(yo, {
      mounted: u.opened,
      ...u.transitionProps,
      transition: u.transitionProps?.transition || "fade",
      duration: u.transitionProps?.duration ?? 150,
      keepMounted: u.keepMounted,
      keepMountedMode: u.keepMountedMode,
      exitDuration: typeof u.transitionProps?.exitDuration == "number" ? u.transitionProps.exitDuration : u.transitionProps?.duration,
      children: (w) => /* @__PURE__ */ l.jsx(Io, {
        active: u.trapFocus && u.opened,
        innerRef: v,
        children: /* @__PURE__ */ l.jsxs(ct, {
          ...b,
          ...h,
          variant: a,
          onKeyDownCapture: Ui(() => {
            u.onClose?.(), u.onDismiss?.();
          }, {
            active: u.closeOnEscape,
            onTrigger: g,
            onKeyDown: i
          }),
          "data-position": u.placement,
          "data-fixed": u.floatingStrategy === "fixed" || void 0,
          ...u.getStyles("dropdown", {
            className: n,
            props: t,
            classNames: c,
            styles: d,
            style: [
              {
                ...w,
                ...y,
                zIndex: u.zIndex,
                top: u.y ?? 0,
                left: u.x ?? 0,
                width: u.width === "target" ? void 0 : it(u.width),
                ...u.referenceHidden ? { display: "none" } : null
              },
              u.resolvedStyles?.dropdown,
              d?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(ps, {
            ref: u.arrowRef,
            arrowX: u.arrowX,
            arrowY: u.arrowY,
            visible: u.withArrow,
            position: u.placement,
            arrowSize: u.arrowSize,
            arrowRadius: u.arrowRadius,
            arrowOffset: u.arrowOffset,
            arrowPosition: u.arrowPosition,
            ...u.getStyles("arrow", {
              props: t,
              classNames: c,
              styles: d
            })
          })]
        })
      })
    })
  });
});
No.classes = xs;
No.displayName = "@mantine/core/PopoverDropdown";
const nl = {
  refProp: "ref",
  popupType: "dialog"
}, Rs = fe((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Z("PopoverTarget", nl, e), i = zt(t);
  if (!i) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const a = s, c = Rn(), d = Ge(c.reference, ra(i), r), p = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, h = i.props;
  return f.cloneElement(i, {
    ...a,
    ...p,
    ...c.targetProps,
    className: Wr(c.targetProps.className, a.className, h.className),
    [n]: d,
    ...c.controlled ? null : { onClick: (u) => {
      c.onToggle(), h.onClick?.(u);
    } }
  });
});
Rs.displayName = "@mantine/core/PopoverTarget";
function ol(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function rl(e, t, n, o) {
  const r = ol(e.middlewares), s = [Rc(e.offset), Pc()];
  if (r.flip && !n) {
    const i = typeof r.flip == "boolean" ? {} : r.flip, a = o ? {
      fallbackStrategy: "initialPlacement",
      ...i
    } : i;
    s.push(Sc(a));
  }
  if (r.shift) {
    const i = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(Ec((a) => {
      const c = a.placement.startsWith("top") || a.placement.startsWith("bottom");
      return {
        limiter: Cc(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...i
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? hr() : hr(r.inline)), s.push(Dc({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(jc({
    ...typeof r.size == "boolean" ? {} : r.size,
    apply({ rects: i, availableWidth: a, availableHeight: c, ...d }) {
      const p = t().refs.floating.current?.style ?? {};
      r.size && (typeof r.size == "object" && r.size.apply ? r.size.apply({
        rects: i,
        availableWidth: a,
        availableHeight: c,
        ...d
      }) : Object.assign(p, {
        maxWidth: `${a}px`,
        maxHeight: `${c}px`
      })), e.width === "target" && Object.assign(p, { width: `${i.reference.width}px` });
    }
  })), s;
}
function sl(e) {
  const [t, n] = jt({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = f.useRef(t), r = f.useRef(!1), [s, i] = f.useState(null), a = e.preventPositionChangeWhenVisible !== !1, c = f.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && i(null));
  const d = f.useRef(e.position);
  e.position !== d.current && (d.current = e.position, r.current = !1, s !== null && i(null));
  const p = f.useCallback(() => i(null), []), h = () => {
    t && !e.disabled && n(!1);
  }, u = () => {
    e.disabled || n(!t);
  }, m = us({
    open: t,
    strategy: e.strategy,
    placement: a ? s ?? e.position : e.position,
    middleware: rl(e, () => m, a && s !== null, a),
    whileElementsMounted: e.keepMounted ? void 0 : fr
  });
  f.useEffect(() => {
    if (!e.keepMounted) return;
    const g = m.refs.reference.current, b = m.refs.floating.current;
    if (t && g && b) return fr(g, b, m.update);
  }, [
    e.keepMounted,
    t,
    m.update,
    m.elements.reference,
    m.elements.floating
  ]), Vn(() => {
    if (!t) {
      r.current = !1;
      return;
    }
    if (!a || s !== null) return;
    const g = m.refs.floating.current;
    if (!(!g || g.offsetHeight === 0 || g.offsetWidth === 0)) {
      if (!r.current) {
        r.current = !0, m.update();
        return;
      }
      m.isPositioned && i(m.placement);
    }
  }, [
    a,
    t,
    m.isPositioned,
    m.placement,
    s,
    m.update
  ]);
  const y = f.useRef(m.placement);
  return Vn(() => {
    y.current !== m.placement && (y.current = m.placement, e.onPositionChange?.(m.placement));
  }, [m.placement]), Ur(() => {
    t !== o.current && (t ? e.onOpen?.() : e.onClose?.()), o.current = t;
  }, [
    t,
    e.onClose,
    e.onOpen
  ]), {
    floating: m,
    controlled: typeof e.opened == "boolean",
    opened: t,
    onClose: h,
    onToggle: u,
    resetLockedPlacement: p
  };
}
const il = {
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
  zIndex: mn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Es = fn((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : go(t),
  "--popover-shadow": Mi(n)
} }));
function de(e) {
  const t = Z("Popover", il, e), { children: n, position: o, offset: r, onPositionChange: s, opened: i, transitionProps: a, onExitTransitionEnd: c, onEnterTransitionEnd: d, width: p, middlewares: h, withArrow: u, arrowSize: m, arrowOffset: y, arrowRadius: g, arrowPosition: b, unstyled: v, classNames: w, styles: R, closeOnClickOutside: x, withinPortal: j, portalProps: S, closeOnEscape: k, clickOutsideEvents: M, trapFocus: $, onClose: I, onDismiss: N, onOpen: z, onChange: O, zIndex: E, radius: _, shadow: F, id: P, defaultOpened: C, __staticSelector: A, withRoles: T, disabled: X, returnFocus: B, variant: W, keepMounted: se, keepMountedMode: K, vars: q, floatingStrategy: oe, withOverlay: Y, overlayProps: G, hideDetached: re, attributes: ae, preventPositionChangeWhenVisible: J, ...ye } = t, pe = mt({
    name: A,
    props: t,
    classes: xs,
    classNames: w,
    styles: R,
    unstyled: v,
    attributes: ae,
    rootSelector: "dropdown",
    vars: q,
    varsResolver: Es
  }), { resolvedStyles: Je } = bo({
    classNames: w,
    styles: R,
    props: t
  }), xe = f.useRef(null), [Ze, gt] = f.useState(null), [Qe, Ut] = f.useState(null), { dir: Ht } = ht(), Vt = Kr(), Tt = Gr(P), Q = sl({
    middlewares: h,
    width: p,
    position: ms(Ht, o),
    offset: typeof r == "number" ? r + (u ? m / 2 : 0) : r,
    arrowRef: xe,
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
  Ki(() => {
    x && (Q.onClose(), N?.());
  }, M, [Ze, Qe]);
  const Mt = f.useCallback((Ve) => {
    gt(Ve), Q.floating.refs.setReference(Ve);
  }, [Q.floating.refs.setReference]), yt = f.useCallback((Ve) => {
    Ut(Ve), Q.floating.refs.setFloating(Ve);
  }, [Q.floating.refs.setFloating]), Pn = f.useCallback(() => {
    a?.onExited?.(), c?.(), Q.resetLockedPlacement();
  }, [
    a?.onExited,
    c,
    Q.resetLockedPlacement
  ]), lt = f.useCallback(() => {
    a?.onEntered?.(), d?.();
  }, [a?.onEntered, d]);
  return /* @__PURE__ */ l.jsxs(tl, {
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
      arrowRef: xe,
      transitionProps: {
        ...a,
        onExited: Pn,
        onEntered: lt
      },
      width: p,
      withArrow: u,
      arrowSize: m,
      arrowOffset: y,
      arrowRadius: g,
      arrowPosition: b,
      placement: Q.floating.placement,
      trapFocus: $,
      withinPortal: j,
      portalProps: S,
      zIndex: E,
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
      classNames: w,
      styles: R,
      unstyled: v,
      variant: W,
      keepMounted: se,
      keepMountedMode: K,
      getStyles: pe,
      resolvedStyles: Je,
      floatingStrategy: oe,
      referenceHidden: re && Vt !== "test" ? Q.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Y && /* @__PURE__ */ l.jsx(yo, {
      transition: "fade",
      mounted: Q.opened,
      duration: a?.duration || 250,
      exitDuration: a?.exitDuration || 250,
      children: (Ve) => /* @__PURE__ */ l.jsx(xn, {
        withinPortal: j,
        children: /* @__PURE__ */ l.jsx(Ct, {
          ...G,
          ...pe("overlay", {
            className: G?.className,
            style: [Ve, G?.style]
          })
        })
      })
    })]
  });
}
de.Target = Rs;
de.Dropdown = No;
de.ContextMenu = vs;
de.varsResolver = Es;
de.displayName = "@mantine/core/Popover";
de.extend = (e) => e;
de.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(de, {
    ...e,
    ...n
  });
  return t.extend = de.extend, t.displayName = `WithProps(${de.displayName})`, t;
};
function Cs({ style: e, size: t = 16, ...n }) {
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
Cs.displayName = "@mantine/core/AccordionChevron";
var Ss = { root: "m_849cf0da" };
const al = { underline: "hover" }, an = dn((e) => {
  const { underline: t, className: n, unstyled: o, mod: r, ...s } = Z("Anchor", al, e);
  return /* @__PURE__ */ l.jsx(je, {
    component: "a",
    className: Wr({ [Ss.root]: !o }, n),
    ...s,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: o
  });
});
an.classes = Ss;
an.displayName = "@mantine/core/Anchor";
function js({ size: e, style: t, ...n }) {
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
function wd({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(js, { ...t });
}
var Ps = {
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
  zIndex: mn("overlay")
}, Ds = fn((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), En = fe((e) => {
  const t = Z("LoadingOverlay", Sr, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, transitionProps: c, loaderProps: d, overlayProps: p, visible: h, zIndex: u, attributes: m, onEnter: y, onEntered: g, onExit: b, onExited: v, ...w } = t, R = pn(), x = mt({
    name: "LoadingOverlay",
    classes: Ps,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: m,
    vars: a,
    varsResolver: Ds
  }), j = {
    ...Sr.overlayProps,
    ...p
  };
  return /* @__PURE__ */ l.jsx(yo, {
    transition: "fade",
    ...c,
    mounted: !!h,
    onEnter: y,
    onEntered: g,
    onExit: b,
    onExited: v,
    children: (S) => /* @__PURE__ */ l.jsxs(ct, {
      ...x("root", { style: S }),
      ...w,
      children: [
        /* @__PURE__ */ l.jsx(Ai, {
          unstyled: i,
          ...d,
          ...x("loader", {
            className: d?.className,
            style: d?.style
          })
        }),
        /* @__PURE__ */ l.jsx(Ct, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: p?.color || R.white
        }),
        /* @__PURE__ */ l.jsx(Ct, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          lightHidden: !0,
          unstyled: i,
          color: p?.color || R.colors.dark[5]
        })
      ]
    })
  });
});
En.classes = Ps;
En.varsResolver = Ds;
En.displayName = "@mantine/core/LoadingOverlay";
const [cl, ve] = xo("Menu component was not found in the tree"), ks = f.createContext(null);
function Ts(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuCheckboxGroup", null, e), [s, i] = jt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), a = f.useCallback((c) => {
    i(s.includes(c) ? s.filter((d) => d !== c) : [...s, c]);
  }, [s, i]);
  return /* @__PURE__ */ l.jsx(ks, {
    value: {
      values: s,
      onChange: a
    },
    children: r
  });
}
Ts.displayName = "@mantine/core/MenuCheckboxGroup";
const St = f.createContext(null);
function Ms({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: i, children: a, disabled: c, dataDisabled: d, className: p, style: h, styles: u, classNames: m, buttonRef: y, others: g }) {
  const b = ve(), v = f.use(St), w = pn(), { dir: R } = ht(), x = f.useRef(null), j = ne(g.onClick, () => {
    d || (o(), s && b.closeDropdownImmediately());
  }), S = ne(g.onMouseMove, () => {
    if (!b.hasSearch) return;
    const N = x.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== x.current && z.closest("[data-menu-dropdown]") === N && z.removeAttribute("data-menu-active");
    });
  }), k = ne(g.onKeyDown, (N) => {
    N.key === "ArrowLeft" && v && (v.close(), v.focusParentItem());
  }), M = r ? w.variantColorResolver({
    color: r,
    theme: w,
    variant: "light"
  }) : void 0, $ = r ? vo({
    color: r,
    theme: w
  }) : null, I = b.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(_t, {
    onMouseDown: (N) => N.preventDefault(),
    ...g,
    unstyled: b.unstyled,
    tabIndex: b.menuItemTabIndex,
    ...b.getStyles("item", {
      className: p,
      style: h,
      styles: u,
      classNames: m
    }),
    ref: Ge(x, y),
    role: e,
    "aria-checked": t,
    disabled: c,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": c || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Ro({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: b.loop,
      dir: R,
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
          styles: u,
          classNames: m
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      a && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemLabel", {
          styles: u,
          classNames: m
        }),
        "data-menu-item-label": !0,
        children: a
      }),
      i && /* @__PURE__ */ l.jsx("div", {
        ...b.getStyles("itemSection", {
          styles: u,
          classNames: m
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
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: d, disabled: p, "data-disabled": h, value: u, checked: m, defaultChecked: y, onChange: g, checkIcon: b, ref: v, ...w } = Z("MenuCheckboxItem", null, e), R = ve(), x = f.use(ks), j = x && u !== void 0 ? x.values.includes(u) : void 0, [S, k] = jt({
    value: m ?? j,
    defaultValue: y,
    finalValue: !1,
    onChange: g
  }), M = b ?? R.checkIcon ?? /* @__PURE__ */ l.jsx(js, { size: 10 });
  return /* @__PURE__ */ l.jsx(Ms, {
    role: "menuitemcheckbox",
    checked: S,
    indicator: M,
    onSelect: () => {
      g ? k(!S) : x && u !== void 0 ? x.onChange(u) : k(!S);
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: p,
    dataDisabled: h,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: v,
    others: w,
    children: d
  });
});
Oo.classes = Ie;
Oo.displayName = "@mantine/core/MenuCheckboxItem";
function As(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("MenuContextMenu", null, e), r = zt(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = ve(), i = Rn(), a = bs({
    childProps: r.props,
    disabled: n || i.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: i.reference,
    open: () => s.openDropdown()
  });
  return f.cloneElement(r, a);
}
As.displayName = "@mantine/core/MenuContextMenu";
const Lo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuDivider", null, e), a = ve();
  return /* @__PURE__ */ l.jsx(ct, {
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
const ll = 500;
function jr(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function ul(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function Is({ enabled: e, opened: t, getDropdown: n }) {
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
    const a = Array.from(i.querySelectorAll("[data-menu-item]:not([data-disabled])")).filter((u) => u.closest("[data-menu-dropdown]") === i);
    if (a.length === 0) return;
    const c = o.current;
    c.buffer = (c.buffer + r.key).toLowerCase(), c.timeoutId !== null && window.clearTimeout(c.timeoutId), c.timeoutId = window.setTimeout(() => {
      c.buffer = "", c.timeoutId = null;
    }, ll);
    const d = document.activeElement, p = d ? a.indexOf(d) : -1;
    let h = null;
    if (c.buffer.length === 1 || ul(c.buffer)) {
      const u = c.buffer[0], m = p + 1;
      for (let y = 0; y < a.length; y += 1) {
        const g = (m + y) % a.length;
        if (jr(a[g]).startsWith(u)) {
          h = a[g];
          break;
        }
      }
    } else for (let u = 0; u < a.length; u += 1) if (jr(a[u]).startsWith(c.buffer)) {
      h = a[u];
      break;
    }
    h && (r.preventDefault(), h.focus());
  };
}
const Fo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onKeyDown: c, children: d, ref: p, ...h } = Z("MenuDropdown", null, e), u = f.useRef(null), m = ve(), y = Is({
    enabled: !m.hasSearch,
    opened: m.opened,
    getDropdown: () => u.current
  }), g = ne(c, (w) => {
    y(w), !(w.defaultPrevented || m.hasSearch) && (w.key === "ArrowUp" || w.key === "ArrowDown") && (w.preventDefault(), u.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), b = ne(i, () => (m.trigger === "hover" || m.trigger === "click-hover") && m.openDropdown()), v = ne(a, () => (m.trigger === "hover" || m.trigger === "click-hover") && m.closeDropdown());
  return /* @__PURE__ */ l.jsxs(de.Dropdown, {
    ...h,
    onMouseEnter: b,
    onMouseLeave: v,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ge(p, u),
    ...m.getStyles("dropdown", {
      className: n,
      style: o,
      styles: r,
      classNames: t,
      withStaticClass: !1
    }),
    tabIndex: -1,
    "data-menu-dropdown": !0,
    onKeyDown: g,
    children: [m.withInitialFocusPlaceholder && !m.hasSearch && /* @__PURE__ */ l.jsx("div", {
      role: "presentation",
      tabIndex: -1,
      "data-autofocus": !0,
      "data-mantine-stop-propagation": !0,
      style: { outline: 0 }
    }), d]
  });
});
Fo.classes = Ie;
Fo.displayName = "@mantine/core/MenuDropdown";
const $o = dn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, leftSection: c, rightSection: d, children: p, disabled: h, "data-disabled": u, ref: m, ...y } = Z("MenuItem", null, e), g = ve(), b = f.use(St), v = pn(), { dir: w } = ht(), R = f.useRef(null), x = y, j = ne(x.onClick, () => {
    u || (typeof a == "boolean" ? a && g.closeDropdownImmediately() : g.closeOnItemClick && g.closeDropdownImmediately());
  }), S = ne(x.onMouseMove, () => {
    if (!g.hasSearch) return;
    const I = R.current?.closest("[data-menu-dropdown]");
    I && I.querySelectorAll("[data-menu-active]").forEach((N) => {
      N !== R.current && N.closest("[data-menu-dropdown]") === I && N.removeAttribute("data-menu-active");
    });
  }), k = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, M = i ? vo({
    color: i,
    theme: v
  }) : null, $ = ne(x.onKeyDown, (I) => {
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
    ref: Ge(R, m),
    role: "menuitem",
    disabled: h,
    "data-menu-item": !0,
    "data-disabled": h || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Ro({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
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
      d && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: d
      })
    ]
  });
});
$o.classes = Ie;
$o.displayName = "@mantine/core/MenuItem";
const _o = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuLabel", null, e), a = ve();
  return /* @__PURE__ */ l.jsx(ct, {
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
const Ns = f.createContext(null);
function Os(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuRadioGroup", null, e), [s, i] = jt({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(Ns, {
    value: {
      value: s,
      onChange: (a) => i(a)
    },
    children: r
  });
}
Os.displayName = "@mantine/core/MenuRadioGroup";
function dl({ size: e, style: t, ...n }) {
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
const zo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: d, disabled: p, "data-disabled": h, value: u, checked: m, onChange: y, checkIcon: g, ref: b, ...v } = Z("MenuRadioItem", null, e), w = ve(), R = f.use(Ns), x = m ?? (R ? R.value === u : !1), j = g ?? w.checkIcon ?? /* @__PURE__ */ l.jsx(dl, { size: 5 });
  return /* @__PURE__ */ l.jsx(Ms, {
    role: "menuitemradio",
    checked: x,
    indicator: j,
    onSelect: () => {
      x || (y ? y(u) : R && R.onChange(u));
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: p,
    dataDisabled: h,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: b,
    others: v,
    children: d
  });
});
zo.classes = Ie;
zo.displayName = "@mantine/core/MenuRadioItem";
const fl = "[data-menu-item]:not([data-disabled])", pl = "[data-menu-active]";
function zn(e) {
  return e?.closest("[data-menu-dropdown]");
}
function ml(e) {
  return e ? Array.from(e.querySelectorAll(fl)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function Jn(e) {
  e && e.querySelectorAll(pl).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function qt(e, t) {
  Jn(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Bn(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const hl = { clearSearchOnClose: !0 }, Bo = fe((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: i, ref: a, ...c } = Z("MenuSearch", hl, e), d = ve(), p = f.useRef(null), h = Ge(a, p), u = f.useRef(r);
  u.current = r, f.useEffect(() => d.registerSearch(), [d.registerSearch]), f.useEffect(() => {
    i ? d.searchExitClearRef.current = () => {
      u.current?.({ currentTarget: { value: "" } });
    } : d.searchExitClearRef.current = null;
  }, [i, d.searchExitClearRef]), f.useEffect(() => {
    d.opened || Jn(zn(p.current));
  }, [d.opened]);
  const m = ne(r, (b) => {
    Jn(zn(b.currentTarget));
  }), y = ne(o, (b) => {
    if (b.defaultPrevented) return;
    const v = zn(b.currentTarget), w = ml(v);
    if (b.key === "ArrowDown") {
      if (b.preventDefault(), w.length === 0) return;
      const R = Bn(w);
      qt(w[R >= w.length - 1 ? d.loop ? 0 : R : R + 1] ?? null, v);
    } else if (b.key === "ArrowUp") {
      if (b.preventDefault(), w.length === 0) return;
      const R = Bn(w);
      qt(w[R <= 0 ? R === -1 || d.loop ? w.length - 1 : 0 : R - 1] ?? null, v);
    } else if (b.key === "Home")
      b.preventDefault(), w.length > 0 && qt(w[0], v);
    else if (b.key === "End")
      b.preventDefault(), w.length > 0 && qt(w[w.length - 1], v);
    else if (b.key === "Enter") {
      if (b.nativeEvent.isComposing || b.nativeEvent.keyCode === 229) return;
      const R = w[Bn(w)];
      R && (b.preventDefault(), R.hasAttribute("data-sub-menu-item") ? (R.focus(), R.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : R.click());
    }
  }), g = d.getStyles("search");
  return /* @__PURE__ */ l.jsx(Ii, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...c,
    ref: h,
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    onKeyDown: y,
    onChange: m,
    __staticSelector: "Menu"
  });
});
Bo.classes = Ie;
Bo.displayName = "@mantine/core/MenuSearch";
const Uo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onPointerEnter: c, onPointerLeave: d, onKeyDown: p, children: h, ref: u, ...m } = Z("MenuSubDropdown", null, e), y = f.useRef(null), g = ve(), b = f.use(St), v = Is({
    enabled: !g.hasSearch,
    opened: b?.opened ?? !1,
    getDropdown: () => y.current
  }), w = ne(p, (x) => {
    v(x), !x.ctrlKey && !x.metaKey && !x.altKey && x.key.length === 1 && x.key !== " " && x.stopPropagation();
  }), R = b?.getFloatingProps({
    onMouseEnter: i,
    onMouseLeave: a,
    onPointerEnter: c,
    onPointerLeave: d
  });
  return /* @__PURE__ */ l.jsx(de.Dropdown, {
    ...m,
    ...R,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ge(u, y, b?.setFloating),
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
    children: h
  });
});
Uo.classes = Ie;
Uo.displayName = "@mantine/core/MenuSubDropdown";
const Ho = dn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, leftSection: a, rightSection: c, children: d, disabled: p, "data-disabled": h, closeMenuOnClick: u, ref: m, ...y } = Z("MenuSubItem", null, e), g = ve(), b = f.use(St), v = pn(), { dir: w } = ht(), R = f.useRef(null), x = y, j = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, S = i ? vo({
    color: i,
    theme: v
  }) : null, k = ne(x.onKeyDown, (N) => {
    N.key === "ArrowRight" && (b?.open(), b?.focusFirstItem()), N.key === "ArrowLeft" && b?.parentContext && (b.parentContext.close(), b.parentContext.focusParentItem());
  }), M = ne(x.onClick, () => {
    !h && u && g.closeDropdownImmediately();
  }), $ = ne(x.onMouseMove, () => {
    if (!g.hasSearch) return;
    const N = R.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== R.current && z.closest("[data-menu-dropdown]") === N && z.removeAttribute("data-menu-active");
    });
  }), I = b?.getReferenceProps({
    onMouseEnter: x.onMouseEnter,
    onMouseLeave: x.onMouseLeave,
    onPointerEnter: x.onPointerEnter,
    onPointerLeave: x.onPointerLeave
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
    ref: Ge(R, m, b?.setReference),
    role: "menuitem",
    disabled: p,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": p || h || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: M,
    onMouseMove: $,
    onKeyDown: Ro({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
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
      d && /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemLabel", {
          styles: r,
          classNames: t
        }),
        "data-menu-item-label": !0,
        children: d
      }),
      /* @__PURE__ */ l.jsx("div", {
        ...g.getStyles("itemSection", {
          styles: r,
          classNames: t
        }),
        "data-position": "right",
        children: c || /* @__PURE__ */ l.jsx(Cs, {
          ...g.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Ho.classes = Ie;
Ho.displayName = "@mantine/core/MenuSubItem";
function Ls({ children: e, refProp: t }) {
  if (!wo(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return ve(), /* @__PURE__ */ l.jsx(de.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
Ls.displayName = "@mantine/core/MenuSubTarget";
const gl = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function kt(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: i, onChange: a, ...c } = Z("MenuSub", gl, e), d = Gr(), [p, h] = jt({
    value: i,
    finalValue: !1,
    onChange: a
  }), u = f.use(St), m = ve(), { dir: y } = ht(), g = ms(y, r), b = u?.registerOpenSub ?? m.registerOpenSub, v = f.useRef(null), w = f.useCallback((z) => {
    const O = v.current;
    return O && O !== z && O(), v.current = z, () => {
      v.current === z && (v.current = null);
    };
  }, []), R = f.useRef(h);
  R.current = h;
  const x = f.useCallback(() => R.current(!0), []), j = f.useCallback(() => R.current(!1), []);
  f.useEffect(() => {
    if (p)
      return b(j);
  }, [
    p,
    b,
    j
  ]);
  const { context: S, refs: k } = us({
    placement: g,
    open: p,
    onOpenChange: (z) => {
      z ? x() : j();
    }
  }), { getReferenceProps: M, getFloatingProps: $ } = Hc([Fc(S, {
    handleClose: s ? Wc(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), I = () => window.setTimeout(() => {
    document.getElementById(`${d}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), N = () => window.setTimeout(() => {
    document.getElementById(`${d}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ l.jsx(St, {
    value: {
      opened: p,
      close: j,
      open: x,
      focusFirstItem: I,
      focusParentItem: N,
      parentContext: u,
      setReference: k.setReference,
      setFloating: k.setFloating,
      getReferenceProps: M,
      getFloatingProps: $,
      registerOpenSub: w
    },
    children: /* @__PURE__ */ l.jsx(de, {
      opened: p,
      onChange: (z) => z ? x() : j(),
      withArrow: !1,
      id: d,
      position: r,
      ...c,
      withinPortal: !1,
      children: t
    })
  });
}
kt.extend = (e) => e;
kt.displayName = "@mantine/core/MenuSub";
kt.Target = Ls;
kt.Dropdown = Uo;
kt.Item = Ho;
const yl = { refProp: "ref" };
function Fs(e) {
  const { children: t, refProp: n, ...o } = Z("MenuTarget", yl, e), r = zt(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = ve(), i = r.props, a = ne(i.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), c = ne(i.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), d = ne(i.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ l.jsx(de.Target, {
    refProp: n,
    popupType: "menu",
    ...o,
    children: f.cloneElement(r, {
      onClick: a,
      onMouseEnter: c,
      onMouseLeave: d,
      "data-expanded": s.opened ? !0 : void 0
    })
  });
}
Fs.displayName = "@mantine/core/MenuTarget";
const bl = {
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
  const t = Z("Menu", bl, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: i, trapFocus: a, onChange: c, closeOnItemClick: d, loop: p, closeOnEscape: h, trigger: u, openDelay: m, closeDelay: y, classNames: g, styles: b, unstyled: v, variant: w, vars: R, menuItemTabIndex: x, keepMounted: j, withInitialFocusPlaceholder: S, attributes: k, onExitTransitionEnd: M, alignItemsLabels: $, checkIcon: I, ...N } = t, z = mt({
    name: "Menu",
    classes: Ie,
    props: t,
    classNames: g,
    styles: b,
    unstyled: v,
    attributes: k
  }), [O, E] = jt({
    value: s,
    defaultValue: i,
    finalValue: !1,
    onChange: c
  }), [_, F] = f.useState(!1), P = () => {
    E(!1), F(!1), O && r?.();
  }, C = () => {
    E(!0), !O && o?.();
  }, A = () => {
    O ? P() : C();
  }, { openDropdown: T, closeDropdown: X } = Jc({
    open: C,
    close: P,
    closeDelay: y,
    openDelay: m
  }), B = f.useRef(null), W = f.useCallback((ye) => {
    const pe = B.current;
    return pe && pe !== ye && pe(), B.current = ye, () => {
      B.current === ye && (B.current = null);
    };
  }, []), se = f.useRef(0), [K, q] = f.useState(!1), oe = f.useCallback(() => (se.current += 1, se.current === 1 && q(!0), () => {
    se.current -= 1, se.current === 0 && q(!1);
  }), []), Y = f.useRef(null), G = () => {
    Y.current?.(), M?.();
  }, re = (ye) => Hi("[data-menu-item]", "[data-menu-dropdown]", ye), { resolvedClassNames: ae, resolvedStyles: J } = bo({
    classNames: g,
    styles: b,
    props: t
  });
  return /* @__PURE__ */ l.jsx(cl, {
    value: {
      getStyles: z,
      opened: O,
      toggleDropdown: A,
      getItemIndex: re,
      openedViaClick: _,
      setOpenedViaClick: F,
      closeOnItemClick: d,
      closeDropdown: u === "click" ? P : X,
      openDropdown: u === "click" ? C : T,
      closeDropdownImmediately: P,
      loop: p,
      trigger: u,
      unstyled: v,
      menuItemTabIndex: x,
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
      closeOnEscape: h,
      __staticSelector: "Menu",
      classNames: ae,
      styles: J,
      unstyled: v,
      variant: w,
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
te.Target = Fs;
te.Divider = Lo;
te.Search = Bo;
te.Sub = kt;
te.CheckboxItem = Oo;
te.CheckboxGroup = Ts;
te.RadioItem = zo;
te.RadioGroup = Os;
te.ContextMenu = As;
const [vl, wl] = xo("Dropzone component was not found in tree");
function Vo(e) {
  const t = (n) => {
    const { children: o, ...r } = Z(`Dropzone${er(e)}`, {}, n), s = wl(), i = wo(o) ? o : /* @__PURE__ */ l.jsx("span", { children: o });
    return s[e] ? f.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${er(e)}`, t;
}
const xl = Vo("accept"), Rl = Vo("reject"), El = Vo("idle");
var Nt = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const $s = /* @__PURE__ */ new Map([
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
var Cl = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function pt(e, t, n) {
  const o = e, { webkitRelativePath: r } = e, s = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof o.path != "string" && Pr(o, "path", s), n !== void 0 && Object.defineProperty(o, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Pr(o, "relativePath", s), o;
}
function Sl(e, t = $s) {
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
const jl = [".DS_Store", "Thumbs.db"];
async function Pl(e, { mimeTypes: t = $s } = {}) {
  return (await Dl(e)).map((n) => n instanceof File ? Sl(n, t) : n);
}
async function Dl(e) {
  return Ot(e) && _s(e.dataTransfer) ? Il(e.dataTransfer, e.type) : kl(e) ? Nl(e.clipboardData) : Tl(e) ? Ml(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Al(e) : [];
}
function _s(e) {
  return Ot(e);
}
function kl(e) {
  return Ot(e) && _s(e.clipboardData);
}
function Tl(e) {
  return Ot(e) && Ot(e.target);
}
function Ot(e) {
  return typeof e == "object" && e !== null;
}
function Ml(e) {
  return cn(e.target.files).map((t) => pt(t));
}
async function Al(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => pt(t));
}
async function Il(e, t) {
  const n = cn(e.items).filter((o) => o.kind === "file");
  return t !== "drop" ? n : zs(Bs(await Promise.all(n.map(Ol))));
}
function Nl(e) {
  const t = cn(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return zs((t.length > 0 ? t : cn(e.files)).map((n) => pt(n)));
}
function zs(e) {
  return e.filter((t) => jl.indexOf(t.name) === -1);
}
function cn(e) {
  return e === null ? [] : Array.from(e);
}
async function Ol(e) {
  if (typeof e.webkitGetAsEntry != "function") return Dr(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await Us(e);
    return n?.kind === "directory" ? Hs(n, `/${n.name}`) : Vs(t);
  }
  return Dr(e, t);
}
function Bs(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...Bs(n)) : t.push(n);
  return t;
}
async function Dr(e, t) {
  const n = e.getAsFile(), o = await Us(e);
  if (o != null) {
    const r = n ?? await o.getFile();
    return r.handle = o, pt(r);
  }
  if (!n) throw new Cl(e);
  return pt(n, t?.fullPath ?? void 0);
}
async function Us(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function Hs(e, t) {
  const n = [];
  for await (const o of e.values()) {
    const r = `${t}/${o.name}`;
    if (o.kind === "directory") n.push(...await Hs(o, r));
    else {
      const s = await o.getFile();
      n.push(pt(s, r, o));
    }
  }
  return n;
}
async function Ll(e) {
  return e.isDirectory ? Vs(e) : Fl(e);
}
function Vs(e) {
  const t = e.createReader();
  return new Promise((n, o) => {
    const r = [];
    function s() {
      t.readEntries(async (i) => {
        if (i.length) {
          const a = Promise.all(i.map(Ll));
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
async function Fl(e) {
  return new Promise((t, n) => {
    e.file((o) => {
      t(pt(o, e.fullPath));
    }, (o) => {
      n(o);
    });
  });
}
function Un(e, t) {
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
const $l = typeof Un == "function" ? Un : Un.default, _l = "file-invalid-type", zl = "file-too-large", Bl = "file-too-small", Ul = "too-many-files";
function Hl(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: _l,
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
function Ks(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < kr.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${kr[n]}`;
}
function Tr(e) {
  return {
    code: zl,
    message: `File is larger than ${Ks(e)}`
  };
}
function Mr(e) {
  return {
    code: Bl,
    message: `File is smaller than ${Ks(e)}`
  };
}
const Ws = {
  code: Ul,
  message: "Too many files"
};
function Vl(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function Gs(e, t) {
  const n = e.type === "application/x-moz-file" || $l(e, t ?? "") || Vl(e);
  return [n, n ? null : Hl(t)];
}
function qs(e, t, n) {
  if (Re(e.size))
    if (Re(t) && Re(n)) {
      if (e.size > n) return [!1, Tr(n)];
      if (e.size < t) return [!1, Mr(t)];
    } else {
      if (Re(t) && e.size < t) return [!1, Mr(t)];
      if (Re(n) && e.size > n) return [!1, Tr(n)];
    }
  return [!0, null];
}
function Re(e) {
  return e != null;
}
function Kl(e) {
  return e != null && typeof e.then == "function";
}
function Wl({ files: e, accept: t, minSize: n, maxSize: o, multiple: r, maxFiles: s = 0, validator: i, getErrorMessage: a }) {
  const c = [], d = [], p = (u, m) => a && typeof File < "u" && m instanceof File ? {
    ...u,
    message: a(u, m)
  } : u;
  e.forEach((u) => {
    const [m, y] = Gs(u, t), [g, b] = qs(u, n, o);
    m && g ? c.push(u) : d.push({
      file: u,
      errors: [y, b].filter((v) => v != null).map((v) => p(v, u))
    });
  });
  const h = r ? s >= 1 ? s : Number.POSITIVE_INFINITY : 1;
  return c.length > h && c.slice(h).forEach((u) => {
    d.push({
      file: u,
      errors: [p(Ws, u)]
    });
  }), d.length > 0 ? {
    verdict: "reject",
    rejections: d
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: d
  };
}
function At(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function wt(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Gl) : !!e.target && !!e.target.files;
}
function Gl(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Ar(e) {
  e.preventDefault();
}
function ql(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function Yl(e) {
  return e.indexOf("Edge/") !== -1;
}
function Xl(e = window.navigator.userAgent) {
  return ql(e) || Yl(e);
}
function Se(...e) {
  return (t, ...n) => e.some((o) => (!At(t) && o && o(t, ...n), At(t)));
}
function Jl() {
  return "showOpenFilePicker" in window;
}
function Lt(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function Ys(e) {
  if (Re(e))
    return Array.isArray(e) ? e.filter((t) => Re(t) && Re(t.accept)) : [{ accept: e }];
}
function Zl(e) {
  const t = [], n = Object.keys(e);
  for (const o of Object.values(e)) for (const r of Lt(o)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function Ql(e) {
  const t = Ys(e);
  if (!Re(t)) return;
  const n = {};
  for (const o of t) for (const [r, s] of Object.entries(o.accept)) {
    const i = n[r] ?? (n[r] = []);
    for (const a of Lt(s)) i.includes(a) || i.push(a);
  }
  return n;
}
function eu(e) {
  const t = Ys(e);
  if (!Re(t)) return;
  const n = t.map((o) => {
    const r = Object.entries(o.accept).filter(([s, i]) => {
      let a = !0;
      return Xs(s) || (console.warn(`Skipped "${s}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), a = !1), (!(Array.isArray(i) || typeof i == "string") || !Lt(i).every(Zn)) && (console.warn(`Skipped "${s}" because an invalid file extension was provided.`), a = !1), a;
    }).reduce((s, [i, a]) => (s[i] = Lt(a), s), {});
    return {
      description: Re(o.description) && o.description !== "" ? o.description : Zl(r),
      accept: r
    };
  }).filter((o) => Object.keys(o.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Ir(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (Re(e)) return Object.entries(e).reduce((n, [o, r]) => {
    const s = Lt(r);
    return t && ru(o) && s.some(Zn) ? n.push(...s) : n.push(o, ...s), n;
  }, []).filter((n) => Xs(n) || Zn(n)).join(",");
}
function tu(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function nu(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function ou(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Xs(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function ru(e) {
  return e.endsWith("/*");
}
function Zn(e) {
  return /^.*\.[\w]+$/.test(e);
}
const su = f.forwardRef(({ children: e, ...t }, n) => {
  const { open: o, ...r } = Js(t);
  return f.useImperativeHandle(n, () => ({ open: o }), [o]), /* @__PURE__ */ l.jsx(l.Fragment, { children: e?.({
    ...r,
    open: o
  }) });
});
su.displayName = "Dropzone";
const Qn = {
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
function Js(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: o = Pl, maxSize: r = Number.POSITIVE_INFINITY, minSize: s = 0, multiple: i = !0, maxFiles: a = 0, onDragEnter: c, onDragLeave: d, onDragOver: p, onDrop: h, onDropAccepted: u, onDropRejected: m, onFileDialogCancel: y, onFileDialogOpen: g, useFsAccessApi: b = !1, autoFocus: v = !1, preventDropOnDocument: w = !0, noClick: R = !1, noKeyboard: x = !1, noDrag: j = !1, noDragEventsBubbling: S = !1, noPaste: k = !1, onError: M, validator: $, getErrorMessage: I } = e, N = f.useMemo(() => Ql(t), [t]), z = f.useMemo(() => Ir(N), [N]), O = f.useMemo(() => Ir(N, { omitWildcardMimeTypesWithExtensions: !0 }), [N]), E = f.useMemo(() => eu(t), [t]), _ = f.useMemo(() => typeof g == "function" ? g : Nr, [g]), F = f.useMemo(() => typeof y == "function" ? y : Nr, [y]), P = f.useRef(null), C = f.useRef(null), [A, T] = f.useReducer(iu, Qn), { isFocused: X, isFileDialogActive: B } = A, W = f.useRef(B);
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
  }, []), oe = f.useRef(typeof window < "u" && window.isSecureContext && b && Jl()), Y = () => {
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
  f.useEffect(() => (w && (document.addEventListener("dragover", Ar, !1), document.addEventListener("drop", ae, !1)), () => {
    w && (document.removeEventListener("dragover", Ar), document.removeEventListener("drop", ae));
  }), [P, w]), f.useEffect(() => {
    const D = (Ne) => {
      Ne.target && (re.current = [...re.current, Ne.target]), wt(Ne) && T({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, U = (Ne) => {
      re.current = re.current.filter((et) => et !== Ne.target && et !== null), !(re.current.length > 0) && T({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, V = () => {
      re.current = [], T({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, Ce = () => {
      re.current = [], T({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", D, !1), document.addEventListener("dragleave", U, !1), document.addEventListener("dragend", V, !1), document.addEventListener("drop", Ce, !1), () => {
      document.removeEventListener("dragenter", D), document.removeEventListener("dragleave", U), document.removeEventListener("dragend", V), document.removeEventListener("drop", Ce);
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
    D.preventDefault(), D.persist?.(), lt(D), !W.current && (G.current = [...G.current, D.target], wt(D) && Promise.resolve(o(D)).then((U) => {
      if (At(D) && !S) return;
      const V = U.length > 0 ? Wl({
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
    if (D.preventDefault(), D.persist?.(), lt(D), W.current) return !1;
    const U = wt(D);
    if (U && D.dataTransfer) try {
      D.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return U && p && p(D), !1;
  }, [p, S]), Je = f.useCallback((D) => {
    D.preventDefault(), D.persist?.(), lt(D);
    const U = G.current.filter((Ce) => P.current?.contains(Ce)), V = U.indexOf(D.target);
    V !== -1 && U.splice(V, 1), G.current = U, !(U.length > 0) && (T({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), wt(D) && d && d(D));
  }, [
    P,
    d,
    S
  ]), xe = f.useCallback(async (D, U, V) => {
    const Ce = (ce, me) => I ? {
      ...ce,
      message: I(ce, me)
    } : ce, Ne = (ce) => {
      const me = [], Oe = [];
      ce.forEach(({ file: Le, accepted: ji, acceptError: Pi, sizeMatch: Di, sizeError: ki, customErrors: Dn }) => {
        if (ji && Di && !Dn) me.push(Le);
        else {
          let kn = [Pi, ki];
          Dn && (kn = kn.concat(Dn)), Oe.push({
            file: Le,
            errors: kn.filter((Tn) => Tn != null).map((Tn) => Ce(Tn, Le))
          });
        }
      });
      const bt = i ? a >= 1 ? a : Number.POSITIVE_INFINITY : 1;
      me.length > bt && me.splice(bt).forEach((Le) => {
        Oe.push({
          file: Le,
          errors: [Ce(Ws, Le)]
        });
      }), T({
        acceptedFiles: me,
        fileRejections: Oe,
        type: "setFiles"
      }), h && h(me, Oe, U), Oe.length > 0 && m && m(Oe, U), me.length > 0 && u && u(me, U);
    }, et = D.map((ce) => {
      const [me, Oe] = Gs(ce, O), [bt, Le] = qs(ce, s, r);
      return {
        file: ce,
        accepted: me,
        acceptError: Oe,
        sizeMatch: bt,
        sizeError: Le,
        customErrors: $ ? $(ce) : null
      };
    });
    if (!et.some(({ customErrors: ce }) => Kl(ce))) {
      Ne(et);
      return;
    }
    let Kt;
    try {
      Kt = await Promise.all(et.map(async ({ customErrors: ce, ...me }) => ({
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
    h,
    u,
    m,
    $,
    I,
    J,
    q
  ]), Ze = f.useCallback((D) => {
    if (D.preventDefault(), D.persist?.(), lt(D), G.current = [], !(W.current && D.dataTransfer) && (T({ type: "reset" }), wt(D))) {
      const U = K();
      Promise.resolve(o(D)).then((V) => {
        if (!U.aborted) {
          if (At(D) && !S) {
            q(U);
            return;
          }
          return xe(V, D, U);
        }
      }).catch((V) => {
        U.aborted || (q(U), J(V));
      });
    }
  }, [
    o,
    xe,
    J,
    S,
    K,
    q
  ]), gt = f.useCallback((D) => {
    if (!wt(D)) return;
    D.preventDefault(), D.persist?.(), lt(D);
    const U = K();
    Promise.resolve(o(D)).then((V) => {
      if (!U.aborted) {
        if (At(D) && !S) {
          q(U);
          return;
        }
        return xe(V, D, U);
      }
    }).catch((V) => {
      U.aborted || (q(U), J(V));
    });
  }, [
    o,
    xe,
    J,
    S,
    K,
    q
  ]), Qe = f.useCallback(() => {
    if (oe.current) {
      T({ type: "openDialog" }), _();
      const D = {
        multiple: i,
        types: E
      };
      let U;
      window.showOpenFilePicker(D).then((V) => (U = K(), o(V))).then((V) => {
        if (T({ type: "closeDialog" }), !U.aborted)
          return xe(V, null, U);
      }).catch((V) => {
        U && q(U), tu(V) ? (F(V), T({ type: "closeDialog" })) : nu(V) || ou(V) ? (oe.current = !1, C.current ? (C.current.value = "", C.current.click()) : J(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : J(V);
      });
      return;
    }
    C.current && (T({ type: "openDialog" }), _(), C.current.value = "", C.current.click());
  }, [
    T,
    _,
    F,
    b,
    xe,
    J,
    E,
    i,
    K,
    q
  ]), Ut = f.useCallback((D) => {
    P.current?.isEqualNode(D.target) && (D.key === " " || D.key === "Enter" || D.keyCode === 32 || D.keyCode === 13) && (D.preventDefault(), Qe());
  }, [P, Qe]), Ht = f.useCallback(() => {
    T({ type: "focus" });
  }, []), Vt = f.useCallback(() => {
    T({ type: "blur" });
  }, []), Tt = f.useCallback(() => {
    R || (Xl() ? setTimeout(Qe, 0) : Qe());
  }, [R, Qe]), Q = (D) => n ? null : D, Mt = (D) => x ? null : Q(D), yt = (D) => j ? null : Q(D), Pn = (D) => k ? null : Q(D), lt = (D) => {
    S && D.stopPropagation();
  }, Ve = f.useMemo(() => ({ refKey: D = "ref", role: U, onKeyDown: V, onFocus: Ce, onBlur: Ne, onClick: et, onDragEnter: Kt, onDragOver: ce, onDragLeave: me, onDrop: Oe, onPaste: bt, ...Le } = {}) => ({
    onKeyDown: Mt(Se(V, Ut)),
    onFocus: Mt(Se(Ce, Ht)),
    onBlur: Mt(Se(Ne, Vt)),
    onClick: Q(Se(et, Tt)),
    onDragEnter: yt(Se(Kt, ye)),
    onDragOver: yt(Se(ce, pe)),
    onDragLeave: yt(Se(me, Je)),
    onDrop: yt(Se(Oe, Ze)),
    onPaste: Pn(Se(bt, gt)),
    role: typeof U == "string" && U !== "" ? U : "presentation",
    [D]: P,
    ...!n && !x ? { tabIndex: 0 } : {},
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
    Je,
    Ze,
    gt,
    x,
    j,
    k,
    n
  ]), Ci = f.useCallback((D) => {
    D.stopPropagation();
  }, []), Si = f.useMemo(() => ({ refKey: D = "ref", onChange: U, onClick: V, ...Ce } = {}) => ({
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
    onChange: Q(Se(U, Ze)),
    onClick: Q(Se(V, Ci)),
    tabIndex: -1,
    [D]: C,
    ...Ce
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
    getRootProps: Ve,
    getInputProps: Si,
    rootRef: P,
    inputRef: C,
    open: Q(Qe)
  };
}
function iu(e, t) {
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
        ...Qn,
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
      return { ...Qn };
    default:
      return e;
  }
}
function Nr() {
}
function au(e) {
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
function cu(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? au(n) : n);
}
const lu = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Zs = fn((e, { radius: t, variant: n, acceptColor: o, rejectColor: r }) => {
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
}), Ye = fe((e) => {
  const t = Z("Dropzone", lu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, radius: c, disabled: d, loading: p, multiple: h, maxSize: u, accept: m, children: y, onDropAny: g, onDrop: b, onReject: v, openRef: w, name: R, maxFiles: x, autoFocus: j, activateOnClick: S, activateOnDrag: k, dragEventsBubbling: M, activateOnKeyboard: $, onDragEnter: I, onDragLeave: N, onDragOver: z, onFileDialogCancel: O, onFileDialogOpen: E, preventDropOnDocument: _, useFsAccessApi: F, getFilesFromEvent: P, validator: C, rejectColor: A, acceptColor: T, enablePointerEvents: X, loaderProps: B, inputProps: W, mod: se, attributes: K, ...q } = t, oe = mt({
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
    varsResolver: Zs
  }), { getRootProps: Y, getInputProps: G, isDragAccept: re, isDragReject: ae, isDragActive: J, open: ye } = Js({
    onDrop: g,
    onDropAccepted: b,
    onDropRejected: v,
    disabled: d || p,
    accept: Array.isArray(m) ? m.reduce((Ze, gt) => ({
      ...Ze,
      [gt]: []
    }), {}) : m,
    multiple: h,
    maxSize: u,
    maxFiles: x,
    autoFocus: j,
    noClick: !S,
    noDrag: !k,
    noDragEventsBubbling: !M,
    noKeyboard: !$,
    onDragEnter: I,
    onDragLeave: N,
    onDragOver: z,
    onFileDialogCancel: O,
    onFileDialogOpen: E,
    preventDropOnDocument: _,
    useFsAccessApi: F,
    validator: C,
    ...P ? { getFilesFromEvent: cu(P) } : null
  });
  tn(w, ye);
  const pe = J && re, Je = J && ae, xe = !pe && !Je;
  return /* @__PURE__ */ l.jsx(vl, {
    value: {
      accept: pe,
      reject: Je,
      idle: xe
    },
    children: /* @__PURE__ */ l.jsxs(ct, {
      ...Y(),
      ...oe("root", { focusable: !0 }),
      ...q,
      mod: [{
        accept: pe,
        reject: Je,
        idle: xe,
        disabled: d,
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
          name: R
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
Ye.classes = Nt;
Ye.varsResolver = Zs;
Ye.displayName = "@mantine/dropzone/Dropzone";
Ye.Accept = xl;
Ye.Idle = El;
Ye.Reject = Rl;
const uu = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: mn("max"),
  withinPortal: !0
}, Ko = fe((e) => {
  const t = Z("DropzoneFullScreen", uu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, active: c, onDrop: d, onReject: p, zIndex: h, withinPortal: u, portalProps: m, attributes: y, mod: g, ...b } = t, v = mt({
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
  }), { resolvedClassNames: w, resolvedStyles: R } = bo({
    classNames: n,
    styles: s,
    props: t
  }), [x, j] = f.useState(0), [S, { open: k, close: M }] = ea(!1), $ = (N) => {
    N.dataTransfer?.types.includes("Files") && (j((z) => z + 1), k());
  }, I = () => {
    j((N) => N - 1);
  };
  return f.useEffect(() => {
    x === 0 && M();
  }, [x]), f.useEffect(() => {
    if (c)
      return document.addEventListener("dragenter", $, !1), document.addEventListener("dragleave", I, !1), () => {
        document.removeEventListener("dragenter", $, !1), document.removeEventListener("dragleave", I, !1);
      };
  }, [c]), /* @__PURE__ */ l.jsx(xn, {
    ...m,
    withinPortal: u,
    children: /* @__PURE__ */ l.jsx(ct, {
      ...v("fullScreen", { style: {
        opacity: S ? 1 : 0,
        pointerEvents: S ? "all" : "none",
        zIndex: h
      } }),
      children: /* @__PURE__ */ l.jsx(Ye, {
        activateOnClick: !1,
        ...b,
        classNames: w,
        styles: R,
        unstyled: i,
        className: Nt.dropzone,
        onDrop: (N) => {
          d?.(N), M(), j(0);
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
Ye.FullScreen = Ko;
const du = Ye;
function Cn() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function Qs(e) {
  return e.layers ?? [];
}
function fu(e) {
  return e.version ?? 0;
}
class Me extends Error {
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
    throw Cn(), new Me("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new Me(o, r, s);
  }
  if (n.status !== 204)
    return await n.json();
}
async function xd(e = "", t = 200, n = {}) {
  const o = new URLSearchParams({ limit: String(t) });
  e && o.set("query", e), n.sort && o.set("sort", n.sort), n.templatesOnly && o.set("templatesOnly", "true");
  const r = await H(
    `/api/projects?${o.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: r.projects, unreadable: r.unreadable ?? [] };
}
async function Rd(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`);
}
function pu(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function Ed(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${pu(e.id)}?view=gallery`;
}
async function Cd(e, t, n, o, r) {
  return H("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function Sd(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function jd(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Pd(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
const Ue = /* @__PURE__ */ new Map();
function Dd(e, t) {
  t === null ? Ue.delete(e) : Ue.set(e, t);
}
function kd(e) {
  return Ue.get(e) ?? null;
}
function Sn(e, t) {
  const n = Ue.get(e);
  return n ? `${t}${t.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(n)}` : t;
}
function ei(e, t) {
  const n = Ue.get(e);
  return n ? { ...t, pageId: n } : t;
}
async function Td(e) {
  return Bt(`/api/projects/${encodeURIComponent(e)}/pages`, void 0, null);
}
async function Md(e, t, n) {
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
function ti(e, t) {
  const n = Ue.get(e);
  if (n && t && n !== t)
    throw new Me("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
}
const ln = /* @__PURE__ */ new Map();
function Ad(e, t) {
  t === null ? ln.delete(e) : ln.set(e, t);
}
async function Id(e) {
  try {
    return await H(Sn(e, `/api/projects/${encodeURIComponent(e)}/document`));
  } catch (t) {
    if (t instanceof Me && t.code === "noSuchPage" && Ue.has(e))
      return Ue.delete(e), H(`/api/projects/${encodeURIComponent(e)}/document`);
    throw t;
  }
}
async function Nd(e, t) {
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
    throw Cn(), new Me("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, i = null;
    try {
      const a = await o.json();
      r = a?.error?.code ?? r, s = a?.error?.message ?? s, i = a?.error?.details ?? null;
    } catch {
    }
    throw new Me(r, s, i);
  }
  return await o.json();
}
async function Od() {
  return Bt("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Ld(e) {
  await Bt("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Fd(e) {
  return (await Bt(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function $d(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return H(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function _d(e, t, n, o = !1) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ei(e, {
        operation: t,
        expectedVersion: n,
        dryRun: o,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
}
async function zd(e, t, n, o) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(ei(e, {
        expectedVersion: o,
        label: t,
        commands: n,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
}
const Bd = ["bar", "column", "line", "area", "pie", "donut", "scatter"], mu = ["chart", "table", "qr"], hu = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Ud(e, t, n) {
  return ti(e, ln.get(e) ?? null), H(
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
async function Hd(e, t, n, o) {
  return ti(e, ln.get(e) ?? null), H(
    `/api/projects/${encodeURIComponent(e)}/generated-layers/${encodeURIComponent(t)}`,
    {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...n,
        expectedVersion: o,
        actor: { kind: "human", name: "reference UI" }
      })
    }
  );
}
function Vd(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of mu) {
    const o = t[hu[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function Kd(e, t) {
  return H(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...t })
  });
}
async function Wd(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Gd(e, t, n, o = {}) {
  const r = { name: t, scale: n };
  for (const i of ["format", "quality", "pages", "print", "pdfMode", "pageSize"])
    o[i] !== void 0 && (r[i] = o[i]);
  const s = Ue.get(e);
  return s && o.format !== "pdf" && o.pages === void 0 && (r.pageId = s), H(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function qd() {
  const e = await Bt("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Yd(e) {
  return H(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Xd() {
  await H("/api/shutdown", { method: "POST" });
}
async function Jd() {
  return H("/api/version");
}
async function Zd() {
  return H("/api/agent-access");
}
async function Qd() {
  return H("/api/agent-sessions");
}
async function ef() {
  return H("/api/activity", { cache: "no-store" });
}
function tf(e, t, n, o) {
  return H(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: o,
    redirect: "error"
  });
}
async function nf() {
  return H("/api/update-status");
}
async function of(e) {
  return H("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function rf(e, t) {
  const n = await fetch(
    Sn(e, `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(t.name)}`),
    {
      method: "POST",
      headers: { "content-type": t.type || "application/octet-stream" },
      body: t
    }
  );
  if (n.status === 401)
    throw Cn(), new Me("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText;
    try {
      const s = await n.json();
      o = s?.error?.code ?? o, r = s?.error?.message ?? r;
    } catch {
    }
    throw new Me(o, r, null);
  }
  return await n.json();
}
const sf = ["fill", "contain", "cover"], af = 8;
function cf(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function lf(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const uf = [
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
], df = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function ff(e) {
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
function pf(e) {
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
async function mf(e) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function hf(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function gf(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function yf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function bf(e, t, n = 1, o) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function vf(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function wf() {
  return (await H("/api/fonts")).families;
}
function xf(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function Rf() {
  return (await H(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function Ef() {
  const e = await H("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function Cf(e) {
  return H(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Sf(e) {
  return H(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function jf() {
  return H("/api/fonts/catalogue");
}
async function Pf(e) {
  return H("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Df(e, t) {
  return Sn(e, `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`);
}
async function kf(e, t) {
  return URL.createObjectURL(await ni(e, t));
}
function Tf(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
async function ni(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw Cn(), new Me("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new Me(o, r, s, n.status);
  }
  return await n.blob();
}
function eo(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode);
  const s = o?.pageId === void 0 ? Ue.get(e) : o.pageId;
  return s && r.set("pageId", s), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function Mf(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return H(
    Sn(e, `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`)
  );
}
function oi(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && oi(r.children ?? [], r.id, n + 1, o);
  return o;
}
function Af(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function If(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Or = 56, Nf = 60, gu = 2, yu = 350, ri = 250, Lr = 240, Ke = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), De = /* @__PURE__ */ new Map(), we = [], to = /* @__PURE__ */ new Set(), jn = /* @__PURE__ */ new Set();
let no = 0, Hn = null, Wo = 0, oo = 0, si = () => !0, Go = () => !1;
function Of(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function Lf(e) {
  si = e;
}
function Ff(e) {
  Go = e;
}
function $f(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function _f(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, i = e.transform;
  if (n && i && !i.rotation && i.width >= 0 && i.height >= 0 && i.width + i.height > 0) {
    const c = Math.max(i.width, i.height), d = Math.max(i.width, c / 6, 1), p = Math.max(i.height, c / 6, 1), h = Math.max(0, n.x + i.x - (d - i.width) / 2), u = Math.max(0, n.y + i.y - (p - i.height) / 2), m = Math.min(o, h + d), y = Math.min(r, u + p);
    if (m - h >= 1 && y - u >= 1) {
      const g = (w) => Math.round(w * 100) / 100, b = { x: g(h), y: g(u), w: g(m - h), h: g(y - u) }, v = Math.min(4, Or / Math.max(b.w, b.h));
      return eo(t.project, t.version, Number(v.toFixed(4)), { ...s, region: b });
    }
  }
  const a = Math.min(1, Or / Math.max(o, r, 1));
  return eo(t.project, t.version, Number(a.toFixed(4)), s);
}
function Fr(e) {
  return Ke.get(e)?.image ?? null;
}
function zf() {
  Wo = Date.now() + yu, oo += 1;
}
function Bf(e = null) {
  for (const [t, n] of Ke) n.project !== e && Ke.delete(t);
  for (const [t, n] of st) n !== e && st.delete(t);
  for (const [t, n] of De) n.project !== e && De.delete(t);
  for (let t = we.length - 1; t >= 0; t -= 1)
    we[t].project !== e && we.splice(t, 1);
}
async function Uf(e) {
  jn.add(e);
  for (const [t, n] of Ke) n.project === e && Ke.delete(t);
  for (const [t, n] of st) n === e && st.delete(t);
  for (let t = we.length - 1; t >= 0; t -= 1)
    we[t].project === e && we.splice(t, 1);
  for (const [t, n] of De)
    if (n.project === e) {
      De.delete(t);
      for (const o of n.listeners) o(null);
    }
  await Promise.all([...to].filter((t) => t.project === e).map((t) => t.done));
}
function Hf(e) {
  jn.delete(e);
}
function bu(e, t, n, o) {
  if (jn.has(e) || st.has(t))
    return o(null), () => {
    };
  let r = De.get(t);
  r || (r = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, De.set(t, r), we.push(r)), r.url = n, r.listeners.add(o);
  const s = r;
  return Ft(), () => {
    if (s.listeners.delete(o), s.listeners.size > 0 || De.get(t) !== s) return;
    De.delete(t);
    const i = we.indexOf(s);
    i >= 0 && we.splice(i, 1);
  };
}
function Ft(e = 0) {
  Hn === null && (Hn = setTimeout(() => {
    Hn = null, vu();
  }, Math.max(e, Wo - Date.now(), 0)));
}
function vu() {
  if (we.length !== 0) {
    if (Date.now() < Wo) {
      Ft();
      return;
    }
    if (!si() || Go()) {
      Ft(ri);
      return;
    }
    for (; no < gu && we.length > 0; ) {
      const e = we.shift();
      wu(e);
    }
  }
}
function $r(e) {
  we.push(e), Ft(ri);
}
function Yt(e, t) {
  De.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function wu(e) {
  const t = jn.has(e.project) ? null : e.url();
  if (t === null) {
    De.get(e.key) === e && Yt(e, null);
    return;
  }
  no += 1;
  const n = oo;
  let o = null, r = !1;
  const s = (async () => {
    try {
      o = await xu(await ni(t));
    } catch (a) {
      const c = a instanceof Me ? a.status : null;
      r = c !== null && c >= 400 && c < 500;
    }
  })(), i = { project: e.project, done: s };
  if (to.add(i), await s, to.delete(i), no -= 1, Ft(), De.get(e.key) === e)
    if (o !== null) {
      if (oo !== n || Go()) {
        $r(e);
        return;
      }
      Ke.set(e.key, { project: e.project, image: o });
      for (const a of Ke.keys()) {
        if (Ke.size <= Lr) break;
        Ke.delete(a);
      }
      Yt(e, o);
    } else r ? (st.set(e.key, e.project), st.size > Lr && st.clear(), Yt(e, null)) : e.retried ? Yt(e, null) : (e.retried = !0, $r(e));
}
function xu(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
let Qt = { project: null, document: null };
const ro = /* @__PURE__ */ new Set();
let ii = null;
function Vf(e, t) {
  if (!(Qt.project === e && Qt.document === t)) {
    Qt = { project: e, document: t };
    for (const n of ro) n();
  }
}
function Kf(e) {
  ii = e;
}
function Ru(e) {
  return ro.add(e), () => ro.delete(e);
}
const Eu = 192;
function Cu(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Jo(Math.round(e.width))} × ${Jo(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function Su(e, t, n) {
  const o = t.canvas;
  for (const r of Qs(t)) {
    const s = r;
    if (s.type !== "image" && s.type !== "svg" || s.asset !== n.id || s.visible === !1) continue;
    const i = r.transform;
    if (i.rotation) continue;
    const a = Math.max(0, Math.floor(i.x)), c = Math.max(0, Math.floor(i.y)), d = Math.min(Math.floor(o.width), Math.ceil(i.x + i.width)) - a, p = Math.min(Math.floor(o.height), Math.ceil(i.y + i.height)) - c;
    if (d < 1 || p < 1) continue;
    const h = Math.min(1, Eu / Math.max(d, p)), u = eo(e, fu(t), Number(h.toFixed(4)), {
      only: [r.id],
      region: { x: a, y: c, w: d, h: p },
      encode: "fast"
    }), m = [e, "asset", n.hash, `${o.width}x${o.height}`, JSON.stringify(r)].join(`
`);
    return { url: u, key: m };
  }
  return null;
}
function ju({ project: e, url: t, cacheKey: n, visible: o }) {
  const [r, s] = f.useState(() => Fr(n) ?? ""), i = f.useRef({ project: e, url: t });
  return i.current = { project: e, url: t }, f.useEffect(() => {
    const a = Fr(n);
    if (s(a ?? ""), !(a || !o || !i.current.url))
      return bu(
        e,
        n,
        () => i.current.project === e ? i.current.url : null,
        (c) => s(c ?? "")
      );
  }, [n, e, o]), t && r ? /* @__PURE__ */ l.jsx("img", { className: "asset-thumb-image", src: r, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function Pu() {
  const e = f.useSyncExternalStore(Ru, () => Qt);
  He();
  const t = f.useRef(null), [n, o] = f.useState(!1);
  f.useEffect(() => {
    const a = t.current;
    if (!a || typeof IntersectionObserver > "u") return;
    const c = new IntersectionObserver((d) => {
      o(d.some((p) => p.isIntersecting));
    });
    return c.observe(a), () => c.disconnect();
  }, []);
  const { project: r, document: s } = e, i = (s?.assets ?? []).filter((a) => a.mediaType.startsWith("image/"));
  return /* @__PURE__ */ l.jsxs("div", { className: "add-group", id: "project-assets", ref: t, children: [
    /* @__PURE__ */ l.jsx(je, { component: "h3", className: "add-group-title", children: L("assets.projectTitle") }),
    i.length === 0 || !r || !s ? /* @__PURE__ */ l.jsx("p", { className: "hint asset-empty", children: L("assets.empty") }) : /* @__PURE__ */ l.jsx("div", { className: "asset-grid", children: i.map((a) => {
      const c = Su(r, s, a), d = c?.url ?? null, p = c?.key ?? [r, "asset", a.hash].join(`
`), h = Cu(a);
      return /* @__PURE__ */ l.jsxs(
        ie,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": a.id,
          title: h,
          "aria-label": L("assets.insert", { name: h }),
          onClick: () => ii?.(a),
          children: [
            /* @__PURE__ */ l.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${a.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ l.jsx(ju, { project: r, url: d, cacheKey: p, visible: n })
            ] }),
            /* @__PURE__ */ l.jsx("span", { className: "asset-thumb-name", children: h })
          ]
        },
        a.id
      );
    }) })
  ] });
}
const ai = [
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
], Du = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function ku(e, t) {
  const n = e.split("+"), o = n[n.length - 1] ?? "", r = new Set(n.slice(0, -1).filter((i) => Du.has(i))), s = o.length === 1 && !/[\p{L}\p{N}\s]/u.test(o);
  return t.key.toLowerCase() === (o === "Space" ? " " : o.toLowerCase()) && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && (t.shiftKey === r.has("Shift") || s && !r.has("Shift"));
}
function Wf(e, t) {
  const n = ai.find((o) => o.id === e);
  return n ? n.bindings.filter((o) => ku(o.keys, t)).map((o) => o.scope) : [];
}
function Tu() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function ci(e) {
  const t = ai.find((n) => n.id === e);
  return Mu(t?.bindings[0]?.keys ?? "");
}
function Mu(e) {
  return e.replace("Mod", Tu() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let li = null;
function Gf(e) {
  li = e;
}
const le = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), _r = {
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
}, zr = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, so = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, Au = {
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
function Iu() {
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
function Nu() {
  return He(), /* @__PURE__ */ l.jsx(
    ue,
    {
      id: "command-palette",
      type: "button",
      size: 36,
      variant: "subtle",
      color: "gray",
      className: "icon-button",
      "aria-label": L("commands.title"),
      title: `${L("commands.title")} (${ci("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: le("ph-magnifying-glass")
    }
  );
}
function Ou() {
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
    /* @__PURE__ */ l.jsx(Nu, {}),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ l.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ l.jsxs(ie, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: zr, title: "Show history", "data-i18n-attr": "title:history.show", children: [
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
      /* @__PURE__ */ l.jsxs(ie, { id: "export", className: "button button-primary export-button", type: "button", styles: zr, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        le("ph-export"),
        /* @__PURE__ */ l.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        le("ph-caret-down")
      ] })
    ] })
  ] });
}
const Lu = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function Fu() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    Lu.map((e) => /* @__PURE__ */ l.jsxs(ie, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: _r, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      le(e.icon),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ l.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ l.jsxs(ie, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: _r, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      le("ph-sidebar-simple"),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function $u({ kind: e }) {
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
const _u = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], zu = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function Bu() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ l.jsx(je, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ l.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ l.jsx(ue, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: le("ph-x") })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ l.jsx("div", { className: "add-group text-preset-list", children: zu.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ l.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx(je, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ l.jsx("div", { className: "shape-row", children: _u.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ l.jsx($u, { kind: e.kind }) }),
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ l.jsx(Pu, {})
    ] }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsxs(
          du,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Au,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && li?.(e[0]);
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
function Uu() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), o = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(o instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  $e("chrome-brand", e, /* @__PURE__ */ l.jsx(Iu, {})), $e("chrome-header", t, /* @__PURE__ */ l.jsx(Ou, {})), $e("chrome-tools", n, /* @__PURE__ */ l.jsx(Fu, {})), $e("chrome-add", o, /* @__PURE__ */ l.jsx(Bu, {}));
}
let qo = { agents: [], polling: !1, project: [], workspace: [] };
const io = /* @__PURE__ */ new Set();
let ui;
function qf(e) {
  ui = e;
}
function Hu() {
  return ui;
}
function Vu(e) {
  qo = e;
  for (const t of io) t();
}
function Yf(e) {
  Vu({ ...qo, agents: e });
}
function Ku(e) {
  return io.add(e), () => {
    io.delete(e);
  };
}
function di(e) {
  const t = () => qo[e];
  return f.useSyncExternalStore(Ku, t, t);
}
function Xf() {
  document.getElementById("home-activity-toggle")?.click();
}
let Br;
function Wu(e, t) {
  const n = oi(Qs(e)), o = n.find(({ layer: d }) => d.id === t);
  if (!o) return null;
  const r = o.layer.transform;
  let s = r.x + r.width / 2, i = r.y + r.height / 2, a = r.rotation ?? 0, c = o.parent;
  for (; c; ) {
    const d = n.find(({ layer: g }) => g.id === c);
    if (!d) return null;
    const p = d.layer.transform, h = p.rotation ?? 0, u = h * Math.PI / 180, m = (s - p.width / 2) * (p.flipHorizontal ? -1 : 1), y = (i - p.height / 2) * (p.flipVertical ? -1 : 1);
    s = p.x + p.width / 2 + m * Math.cos(u) - y * Math.sin(u), i = p.y + p.height / 2 + m * Math.sin(u) + y * Math.cos(u), a = h + (!!p.flipHorizontal != !!p.flipVertical ? -a : a), c = d.parent;
  }
  return { x: s - r.width / 2, y: i - r.height / 2, width: r.width, height: r.height, angle: a };
}
function Jf(e, t, n) {
  const o = document.getElementById("overlay");
  if (!o) return;
  window.clearTimeout(Br);
  const r = () => o.querySelectorAll(".agent-edit, .agent-edit-box").forEach((c) => c.remove());
  if (r(), !e.length) return;
  const s = new Set(e);
  let i = !1;
  function a(c) {
    const d = document.createElement("span");
    if (d.className = "agent-edit", d.setAttribute("aria-hidden", "true"), !i) {
      const p = document.createElement("bdi");
      p.className = "agent-edit-label", p.textContent = t || L("activity.agent"), d.append(p), i = !0;
    }
    c.append(d);
  }
  for (const c of o.querySelectorAll(".layer-hitbox"))
    s.delete(c.dataset.id ?? "") && a(c);
  for (const c of s) {
    const d = Wu(n, c);
    if (!d) continue;
    const p = document.createElement("div");
    p.className = "agent-edit-box", p.dataset.id = c, p.style.left = `${d.x * 100 / n.canvas.width}%`, p.style.top = `${d.y * 100 / n.canvas.height}%`, p.style.width = `${d.width * 100 / n.canvas.width}%`, p.style.height = `${d.height * 100 / n.canvas.height}%`, p.style.transform = `rotate(${d.angle}deg)`, o.append(p), a(p);
  }
  i && (Br = window.setTimeout(r, 3e3));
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
function Xe(e) {
  $t = { ...$t, ...e };
  for (const t of lo) t();
}
function Gu(e) {
  return lo.add(e), () => {
    lo.delete(e);
  };
}
function Yo() {
  return f.useSyncExternalStore(Gu, () => $t);
}
function qu() {
  He();
  const [e, t] = f.useState({ icon: ao, key: co });
  return f.useEffect(() => (uo = t, t({ icon: ao, key: co }), () => {
    uo = null;
  }), []), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, title: L(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("span", { className: "save-text", children: L(e.key) })
  ] });
}
let uo = null;
function Yu({ onConsent: e, onDismiss: t }) {
  He();
  const n = Yo(), o = n.banner, r = di("polling");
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
            /* @__PURE__ */ l.jsx(je, { className: "notice-text", children: L("updates.consentQuestion") }),
            /* @__PURE__ */ l.jsxs(Ni, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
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
            /* @__PURE__ */ l.jsx(je, { id: "update-banner-text", className: "notice-text", "data-version": o?.version ?? "", children: o?.text ?? "" }),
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
function Xu() {
  He();
  const e = Yo().agents, t = di("agents"), n = t.find((s) => s.tool) ?? t[0], o = e ? $i("agents.connected", e) : "", r = [L("activity.tab"), o, ...t.map(({ name: s, tool: i }) => i ? `${s} · ${i}` : s)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ l.jsx(
    _t,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: r,
      "aria-label": r,
      onClick: () => Hu().open(),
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
function Ju() {
  He();
  const e = Yo().dimensions;
  return /* @__PURE__ */ l.jsx("span", { id: "document-dimensions", children: e ?? L("projects.noneOpen") });
}
function Zf(e, t, n) {
  $e(
    "status-chrome",
    e,
    /* @__PURE__ */ l.jsx(Yu, { onConsent: t, onDismiss: n })
  );
}
function Qf(e) {
  $e("agent-indicator", e, /* @__PURE__ */ l.jsx(Xu, {}));
}
function ep(e, t = "info") {
  Xe({ message: e, kind: t });
}
function tp(e) {
  Xe({ kind: e });
}
function np() {
  return $t.kind;
}
function op(e) {
  Xe({ dimensions: e });
}
function rp(e) {
  Xe({ defaultPack: e });
}
function sp(e) {
  Xe({ fontCount: e });
}
function ip(e) {
  Xe({ update: e });
}
function ap(e) {
  $t.agents !== e && Xe({ agents: e });
}
function cp(e) {
  Xe({ consentVisible: e });
}
function lp(e) {
  Xe({ banner: e });
}
function up(e, t) {
  ao = e, co = t, uo?.({ icon: e, key: t });
}
function Zu(e) {
  $e("save-indicator", e, /* @__PURE__ */ l.jsx(qu, {}));
}
const fo = /* @__PURE__ */ new Map();
function fi(e) {
  const t = fo.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function pi(e, t) {
  try {
    window.localStorage.setItem(e, t), fo.delete(e);
  } catch {
    fo.set(e, t);
  }
}
const mi = (e) => `assemblash-layout-v1-${e}`, dp = (e) => fi(mi(e)), fp = (e, t) => pi(mi(e), t);
function Qu(e) {
  return e ? e.pages.length > 1 || e.pages.length === 1 && e.pages[0].pageId !== e.root : !1;
}
function pp(e, t) {
  if (!e || !Qu(e)) return null;
  const n = e.pages.map((o) => o.pageId);
  return t && n.includes(t) ? t : n.includes(e.root) ? e.root : n[0] ?? null;
}
function mp(e, t) {
  if (!e) return 0;
  const n = e.pages.findIndex((o) => o.pageId === (t ?? e.root));
  return n < 0 ? 0 : n;
}
function hp(e, t) {
  const n = e.pages.map((r) => r.pageId), o = n.indexOf(t);
  return o < 0 ? null : n[o + 1] ?? n[o - 1] ?? null;
}
const hi = "assemblash-active-page-v1";
function gi() {
  try {
    const e = JSON.parse(fi(hi) ?? "{}");
    if (e && typeof e == "object" && !Array.isArray(e))
      return Object.fromEntries(
        Object.entries(e).filter((t) => typeof t[1] == "string")
      );
  } catch {
  }
  return {};
}
function gp(e) {
  return gi()[e] ?? null;
}
function yp(e, t) {
  const n = gi();
  t === null ? delete n[e] : n[e] = t, pi(hi, JSON.stringify(n));
}
let Rt = { index: 0, count: 1, busy: !1, open: !1 };
const po = /* @__PURE__ */ new Set();
let yi = null;
function ed() {
  return Rt;
}
function bp(e) {
  if (!(e.index === Rt.index && e.count === Rt.count && e.busy === Rt.busy && e.open === Rt.open)) {
    Rt = e;
    for (const t of po) t();
  }
}
function td(e) {
  return po.add(e), () => {
    po.delete(e);
  };
}
function vp(e) {
  yi = e;
}
function tt(e) {
  yi?.[e]();
}
const he = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function nd() {
  return He(), /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": L("canvas.label"), children: [
    /* @__PURE__ */ l.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ l.jsx("div", { id: "overlay" })
  ] }) });
}
let bi = !1;
const mo = /* @__PURE__ */ new Set();
function wp(e) {
  bi = e;
  for (const t of mo) t();
}
function od(e) {
  return mo.add(e), () => {
    mo.delete(e);
  };
}
function rd() {
  He();
  const e = f.useSyncExternalStore(td, ed), t = e.index >= e.count - 1, n = e.busy || !e.open;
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
        onClick: () => tt("previous"),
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
        onClick: () => tt("next"),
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
        onClick: () => tt("add"),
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
        /* @__PURE__ */ l.jsx(te.Item, { leftSection: he("ph-copy"), onClick: () => tt("duplicate"), children: L("pages.duplicate") }),
        /* @__PURE__ */ l.jsx(te.Item, { leftSection: he("ph-images"), onClick: () => tt("addImages"), children: L("pages.addImages") }),
        /* @__PURE__ */ l.jsx(te.Divider, {}),
        /* @__PURE__ */ l.jsx(
          te.Item,
          {
            leftSection: he("ph-arrow-up"),
            disabled: e.index === 0,
            onClick: () => tt("moveUp"),
            children: L("pages.moveUp")
          }
        ),
        /* @__PURE__ */ l.jsx(
          te.Item,
          {
            leftSection: he("ph-arrow-down"),
            disabled: t,
            onClick: () => tt("moveDown"),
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
            onClick: () => tt("remove"),
            children: L("pages.remove")
          }
        )
      ] })
    ] })
  ] });
}
function sd() {
  He();
  const e = f.useSyncExternalStore(od, () => bi), t = `${L(e ? "panels.showAll" : "panels.hideAll")} (${ci("panels.toggle")})`;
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
            /* @__PURE__ */ l.jsx(Ju, {})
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
      /* @__PURE__ */ l.jsx(rd, {})
    ] }),
    /* @__PURE__ */ l.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      he("ph-hand-grabbing"),
      /* @__PURE__ */ l.jsx("span", { children: L("canvas.panHint") })
    ] })
  ] });
}
function id(e) {
  $e("canvas-surface", e, /* @__PURE__ */ l.jsx(nd, {}));
}
function ad(e) {
  $e("canvas-controls", e, /* @__PURE__ */ l.jsx(sd, {}));
}
const cd = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], ld = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let un = !1, ho = null;
function xp(e) {
  un = e, ho?.(e);
}
function Rp() {
  return un;
}
function ud() {
  He();
  const [e, t] = f.useState(un);
  return f.useEffect(() => (ho = t, t(un), () => {
    ho = null;
  }), []), /* @__PURE__ */ l.jsxs(Oi, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ l.jsx(je, { component: "strong", children: L("position.title") }),
      /* @__PURE__ */ l.jsx(ue, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: L("position.close"), "aria-label": L("position.close"), children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(je, { component: "h3", children: L("position.alignCanvas") }),
      /* @__PURE__ */ l.jsx("div", { className: "anchor-grid", children: cd.map(([n, o, r]) => /* @__PURE__ */ l.jsx(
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
      /* @__PURE__ */ l.jsx(je, { component: "h3", children: L("position.alignSelection") }),
      /* @__PURE__ */ l.jsx("div", { className: "popover-actions", children: ld.map(([n, o]) => /* @__PURE__ */ l.jsx(ie, { type: "button", variant: "default", "data-layout": n, children: L(o) }, n)) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(je, { component: "h3", children: L("position.distribute") }),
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
      /* @__PURE__ */ l.jsx(je, { component: "h3", children: L("position.size") }),
      /* @__PURE__ */ l.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function dd(e) {
  $e("position-popover", e, /* @__PURE__ */ l.jsx(ud, {}));
}
const vi = document.getElementById("mantine-root");
if (!(vi instanceof HTMLElement)) throw new Error("Missing Mantine root");
const wi = document.getElementById("canvas-surface-root");
if (!(wi instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const xi = document.getElementById("canvas-controls-root");
if (!(xi instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const Ri = document.getElementById("position-popover-root");
if (!(Ri instanceof HTMLElement)) throw new Error("Missing position popover mount");
Li(vi);
Fi(() => {
  Uu(), id(wi), ad(xi), dd(Ri);
});
const Ei = document.getElementById("save-state");
if (!(Ei instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Zu(Ei);
import("./chunk-app.js");
export {
  Pf as $,
  Cs as A,
  Rc as B,
  wd as C,
  Sc as D,
  Dc as E,
  Io as F,
  hr as G,
  fr as H,
  ms as I,
  Xc as J,
  ps as K,
  en as L,
  Ki as M,
  Zd as N,
  xn as O,
  de as P,
  Me as Q,
  dl as R,
  Df as S,
  fu as T,
  vf as U,
  Gd as V,
  ni as W,
  xf as X,
  Ef as Y,
  jf as Z,
  Rf as _,
  ht as a,
  Hf as a$,
  rp as a0,
  Sf as a1,
  Cf as a2,
  Bd as a3,
  tf as a4,
  nf as a5,
  yf as a6,
  rf as a7,
  bf as a8,
  gf as a9,
  tp as aA,
  np as aB,
  Zf as aC,
  Qf as aD,
  pi as aE,
  Rp as aF,
  Wf as aG,
  qf as aH,
  up as aI,
  sp as aJ,
  of as aK,
  Cd as aL,
  ep as aM,
  wp as aN,
  ci as aO,
  fi as aP,
  Id as aQ,
  Jf as aR,
  ip as aS,
  cp as aT,
  lp as aU,
  Vd as aV,
  lf as aW,
  jd as aX,
  Vf as aY,
  op as aZ,
  Vu as a_,
  kf as aa,
  pu as ab,
  ai as ac,
  Mu as ad,
  Hu as ae,
  di as af,
  oi as ag,
  Qs as ah,
  Af as ai,
  If as aj,
  Of as ak,
  $f as al,
  Fr as am,
  bu as an,
  cf as ao,
  _f as ap,
  uf as aq,
  df as ar,
  Ed as as,
  xd as at,
  te as au,
  Yo as av,
  dp as aw,
  fp as ax,
  Od as ay,
  Jd as az,
  md as b,
  ff as b0,
  hf as b1,
  mf as b2,
  $d as b3,
  eo as b4,
  Tf as b5,
  Nd as b6,
  Rd as b7,
  Ld as b8,
  qd as b9,
  Wd as bA,
  Gf as bB,
  Kf as bC,
  Ud as bD,
  Wu as bE,
  Xf as bF,
  ef as bG,
  Qd as bH,
  ap as bI,
  Xd as bJ,
  Md as bK,
  wf as bL,
  Qu as bM,
  yp as bN,
  Sd as bO,
  Yf as bP,
  hp as bQ,
  Cu as bR,
  Pd as bS,
  Mf as ba,
  pf as bb,
  Uf as bc,
  Fd as bd,
  Lf as be,
  Ff as bf,
  Td as bg,
  Ad as bh,
  kd as bi,
  pp as bj,
  gp as bk,
  Dd as bl,
  bp as bm,
  mp as bn,
  vp as bo,
  zf as bp,
  Bf as bq,
  Nf as br,
  sf as bs,
  Hd as bt,
  af as bu,
  _d as bv,
  zd as bw,
  xp as bx,
  Yd as by,
  Kd as bz,
  xo as c,
  Wi as d,
  Ct as e,
  Ro as f,
  mn as g,
  zt as h,
  wo as i,
  ra as j,
  js as k,
  tn as l,
  Qi as m,
  Bi as n,
  us as o,
  ot as p,
  hd as q,
  gd as r,
  Ec as s,
  Hc as t,
  Ge as u,
  Fc as v,
  Wc as w,
  bd as x,
  vd as y,
  yd as z
};
