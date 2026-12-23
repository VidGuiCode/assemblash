import { r as p, p as fs, R as pr, q as ps, t as ms, j as l, f as fe, u as Z, a as ct, B as Ge, v as vn, c as Kt, w as Po, x as it, y as ma, z as Zn, C as hs, D as Mo, i as gs, d as Dt, e as ko, b as bs, E as ha, T as Re, k as ga, F as wn, L as ba, H as Do, U as Wt, I as ya, n as Te, o as ie, m as _e, A as le, G as va, P as wa, s as xa, J as Ea } from "./chunk-mantine-root.js";
import { t as A, formatNumber as Qn, formatCount as Ra } from "./i18n.js";
function Ao(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== p.Fragment : !1;
}
function To(e) {
  const t = p.createContext(null);
  return [t, () => {
    const o = p.use(t);
    if (o === null) throw new Error(e);
    return o;
  }];
}
function ln(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function mr(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function hr(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Ca(e, t, n) {
  return ln(e, n) === ln(t, n);
}
function Io({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: i }) {
  return (a) => {
    n?.(a);
    const c = Array.from(ln(a.currentTarget, e)?.querySelectorAll(t) || []).filter((b) => Ca(a.currentTarget, b, e)), u = c.findIndex((b) => a.currentTarget === b), f = hr(u, c, o), m = mr(u, c, o), d = s === "rtl" ? m : f, h = s === "rtl" ? f : m;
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
        a.stopPropagation(), a.preventDefault(), c[hr(-1, c, !1)]?.focus();
        break;
      case "End":
        a.stopPropagation(), a.preventDefault(), c[mr(c.length, c, !1)]?.focus();
    }
  };
}
const Sa = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function xn(e) {
  return Sa[e];
}
const ja = () => {
};
function Pa(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || ja : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ne(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function Ma(e, t, n) {
  return n ? Array.from(ln(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function gr(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
const ka = ["mousedown", "touchstart"];
function Da(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), i = t || ka, a = p.useEffectEvent((u) => {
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
function Aa({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return fs(() => {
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
const Ta = /input|select|textarea|button|object/, ys = "a, input, select, textarea, button, object, [tabindex]";
function Ia(e) {
  return e.style.display === "none";
}
function Na(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (Ia(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function vs(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function eo(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(vs(e));
  return (Ta.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && Na(e);
}
function ws(e) {
  const t = vs(e);
  return (Number.isNaN(t) || t >= 0) && eo(e);
}
function Oa(e) {
  return Array.from(e.querySelectorAll(ys)).filter(ws);
}
function La(e, t) {
  const n = Oa(e);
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
function Fa(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const i = Array.from(r.querySelectorAll(ys));
      s = i.find(ws) || i.find(eo) || null, !s && eo(r) && (s = r);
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
      s.key === "Tab" && t.current && La(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
function un(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function $a(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((o) => {
      const r = un(o, n);
      r && t.set(o, r);
    }), t.size > 0) return () => {
      e.forEach((o) => {
        const r = t.get(o);
        r && typeof r == "function" ? r() : un(o, null);
      }), t.clear();
    };
  };
}
function qe(...e) {
  return p.useCallback($a(...e), e);
}
function _a(e = !1, t = {}) {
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
const za = ["mouse", "touch"], Ba = 10;
function Ua(e, t = {}) {
  const { threshold: n = 400, events: o = za, cancelOnMove: r = !1, onStart: s, onFinish: i, onCancel: a } = t, c = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, b = r === !0 ? Ba : r === !1 ? 0 : r, g = (E) => {
      !yr(E) && !to(E) || (s && s(E), m.current = br(E), u.current = !0, f.current = window.setTimeout(() => {
        e(E), c.current = !0;
      }, n));
    }, y = (E) => {
      !yr(E) && !to(E) || (c.current ? i && i(E) : u.current && a && a(E), c.current = !1, u.current = !1, m.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, v = (E) => {
      if (!h || !u.current || c.current) return;
      const x = br(E);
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
function br(e) {
  if (to(e)) {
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
function to(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function yr(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Ha(e) {
  const t = pr.version;
  return typeof pr.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Gt(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !Ao(t[0]) ? null : t[0];
}
const Va = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ht() {
  return p.use(Va);
}
function En() {
  return typeof window < "u";
}
function At(e) {
  return xs(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function be(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Ye(e) {
  var t;
  return (t = (xs(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function xs(e) {
  return En() ? e instanceof Node || e instanceof be(e).Node : !1;
}
function te(e) {
  return En() ? e instanceof Element || e instanceof be(e).Element : !1;
}
function Ie(e) {
  return En() ? e instanceof HTMLElement || e instanceof be(e).HTMLElement : !1;
}
function dn(e) {
  return !En() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof be(e).ShadowRoot;
}
function Rn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = De(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function Ka(e) {
  return /^(table|td|th)$/.test(At(e));
}
function Cn(e) {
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
const Wa = /transform|translate|scale|rotate|perspective|filter/, Ga = /paint|layout|strict|content/, ut = (e) => !!e && e !== "none";
let _n;
function No(e) {
  const t = te(e) ? De(e) : e;
  return ut(t.transform) || ut(t.translate) || ut(t.scale) || ut(t.rotate) || ut(t.perspective) || !Sn() && (ut(t.backdropFilter) || ut(t.filter)) || Wa.test(t.willChange || "") || Ga.test(t.contain || "");
}
function qa(e) {
  let t = at(e);
  for (; Ie(t) && !nt(t); ) {
    if (No(t))
      return t;
    if (Cn(t))
      return null;
    t = at(t);
  }
  return null;
}
function Sn() {
  return _n == null && (_n = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), _n;
}
function nt(e) {
  return /^(html|body|#document)$/.test(At(e));
}
function De(e) {
  return be(e).getComputedStyle(e);
}
function jn(e) {
  return te(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function at(e) {
  if (At(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    dn(e) && e.host || // Fallback.
    Ye(e)
  );
  return dn(t) ? t.host : t;
}
function Es(e) {
  const t = at(e);
  return nt(t) ? (e.ownerDocument || e).body : Ie(t) && Rn(t) ? t : Es(t);
}
function ot(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = Es(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), i = be(r);
  if (s) {
    const a = no(i);
    return t.concat(i, i.visualViewport || [], Rn(r) ? r : [], a && n ? ot(a) : []);
  } else
    return t.concat(r, ot(r, [], n));
}
function no(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const Ya = ["top", "right", "bottom", "left"], Ae = Math.min, Se = Math.max, fn = Math.round, en = Math.floor, We = (e) => ({
  x: e,
  y: e
}), Xa = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Rs(e, t, n) {
  return Se(e, Ae(t, n));
}
function Be(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Ue(e) {
  return e.split("-")[0];
}
function Tt(e) {
  return e.split("-")[1];
}
function Oo(e) {
  return e === "x" ? "y" : "x";
}
function Lo(e) {
  return e === "y" ? "height" : "width";
}
function Me(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Fo(e) {
  return Oo(Me(e));
}
function Ja(e, t, n) {
  n === void 0 && (n = !1);
  const o = Tt(e), r = Fo(e), s = Lo(r);
  let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = pn(i)), [i, pn(i)];
}
function Za(e) {
  const t = pn(e);
  return [oo(e), t, oo(t)];
}
function oo(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const vr = ["left", "right"], wr = ["right", "left"], Qa = ["top", "bottom"], ec = ["bottom", "top"];
function tc(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? wr : vr : t ? vr : wr;
    case "left":
    case "right":
      return t ? Qa : ec;
    default:
      return [];
  }
}
function nc(e, t, n, o) {
  const r = Tt(e);
  let s = tc(Ue(e), n === "start", o);
  return r && (s = s.map((i) => i + "-" + r), t && (s = s.concat(s.map(oo)))), s;
}
function pn(e) {
  const t = Ue(e);
  return Xa[t] + e.slice(t.length);
}
function oc(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function $o(e) {
  return typeof e != "number" ? oc(e) : {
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
function rc() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function sc() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function ic() {
  return /apple/i.test(navigator.vendor);
}
function ac() {
  return rc().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function cc() {
  return sc().includes("jsdom/");
}
const xr = "data-floating-ui-focusable", lc = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function Er(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function _t(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && dn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Rt(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function zn(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function uc(e) {
  return e.matches("html,body");
}
function dt(e) {
  return e?.ownerDocument || document;
}
function dc(e) {
  return Ie(e) && e.matches(lc);
}
function fc(e) {
  if (!e || cc()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function pc(e) {
  return e ? e.hasAttribute(xr) ? e : e.querySelector("[" + xr + "]") || e : null;
}
function rn(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...rn(e, r.id, n)]);
}
function mc(e) {
  return "nativeEvent" in e;
}
function ro(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var hc = typeof document < "u", gc = function() {
}, ze = hc ? p.useLayoutEffect : gc;
const bc = {
  ...ps
};
function tn(e) {
  const t = p.useRef(e);
  return ze(() => {
    t.current = e;
  }), t;
}
const yc = bc.useInsertionEffect, vc = yc || ((e) => e());
function $e(e) {
  const t = p.useRef(() => {
  });
  return vc(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Rr(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Me(t), i = Fo(t), a = Lo(i), c = Ue(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, d = o[a] / 2 - r[a] / 2;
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
  const b = Tt(t);
  return b && (h[i] += d * (b === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function wc(e, t) {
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
  } = Be(t, e), b = $o(h), y = a[d ? m === "floating" ? "reference" : "floating" : m], v = rt(await s.getClippingRect({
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
const xc = 50, Ec = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: wc
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let u = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: m
  } = Rr(u, o, c), d = o, h = 0;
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
    }, S && h < xc && (h++, typeof S == "object" && (S.placement && (d = S.placement), S.rects && (u = S.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : S.rects), {
      x: f,
      y: m
    } = Rr(u, d, c)), g = -1);
  }
  return {
    x: f,
    y: m,
    placement: d,
    strategy: r,
    middlewareData: b
  };
}, Rc = (e) => ({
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
    const m = $o(f), d = {
      x: n,
      y: o
    }, h = Fo(r), b = Lo(h), g = await i.getDimensions(u), y = h === "y", v = y ? "top" : "left", w = y ? "bottom" : "right", E = y ? "clientHeight" : "clientWidth", x = s.reference[b] + s.reference[h] - d[h] - s.floating[b], j = d[h] - s.reference[h], S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
    let k = S ? S[E] : 0;
    (!k || !await (i.isElement == null ? void 0 : i.isElement(S))) && (k = a.floating[E] || s.floating[b]);
    const T = x / 2 - j / 2, $ = k / 2 - g[b] / 2 - 1, N = Ae(m[v], $), O = Ae(m[w], $), z = k - g[b] - O, L = k / 2 - g[b] / 2 + T, R = Rs(N, L, z), _ = !c.arrow && Tt(r) != null && L !== R && s.reference[b] / 2 - (L < N ? N : O) - g[b] / 2 < 0, F = _ ? L < N ? L - N : L - z : 0;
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
}), Cc = function(e) {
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
      const v = Ue(r), w = Me(a), E = Ue(a) === a, x = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), j = d || (E || !g ? [pn(a)] : Za(a)), S = b !== "none";
      !d && S && j.push(...nc(a, g, b, x));
      const k = [a, ...j], T = await c.detectOverflow(t, y), $ = [];
      let N = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && $.push(T[v]), m) {
        const R = Ja(r, i, x);
        $.push(T[R[0]], T[R[1]]);
      }
      if (N = [...N, {
        placement: r,
        overflows: $
      }], !$.every((R) => R <= 0)) {
        var O, z;
        const R = (((O = s.flip) == null ? void 0 : O.index) || 0) + 1, _ = k[R];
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
                  const I = Me(C.placement);
                  return I === w || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  I === "y";
                }
                return !0;
              }).map((C) => [C.placement, C.overflows.filter((I) => I > 0).reduce((I, D) => I + D, 0)]).sort((C, I) => C[1] - I[1])[0]) == null ? void 0 : L[0];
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
function Cr(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Sr(e) {
  return Ya.some((t) => e[t] >= 0);
}
const Sc = function(e) {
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
          }), a = Cr(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: a,
              referenceHidden: Sr(a)
            }
          };
        }
        case "escaped": {
          const i = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), a = Cr(i, n.floating);
          return {
            data: {
              escapedOffsets: a,
              escaped: Sr(a)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function Cs(e) {
  const t = Ae(...e.map((s) => s.left)), n = Ae(...e.map((s) => s.top)), o = Se(...e.map((s) => s.right)), r = Se(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function jc(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => rt(Cs(r)));
}
const Pc = function(e) {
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
      const m = jc(f), d = rt(Cs(f)), h = $o(a);
      function b() {
        if (m.length === 2 && (m[0].left > m[1].right || m[1].left > m[0].right) && c != null && u != null)
          return m.find((y) => c > y.left - h.left && c < y.right + h.right && u > y.top - h.top && u < y.bottom + h.bottom) || d;
        if (m.length >= 2) {
          if (Me(n) === "y") {
            const S = m[0], k = m[m.length - 1], T = Ue(n) === "top", $ = S.top, N = k.bottom, O = T ? S.left : k.left, z = T ? S.right : k.right;
            return rt({
              x: O,
              y: $,
              width: z - O,
              height: N - $
            });
          }
          const y = Ue(n) === "left", v = Se(...m.map((S) => S.right)), w = Ae(...m.map((S) => S.left)), E = m.filter((S) => y ? S.left === w : S.right === v), x = E[0].top, j = E[E.length - 1].bottom;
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
}, Ss = /* @__PURE__ */ new Set(["left", "top"]);
async function Mc(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = Ue(n), a = Tt(n), c = Me(n) === "y", u = Ss.has(i) ? -1 : 1, f = s && c ? -1 : 1, m = Be(t, e);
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
const kc = function(e) {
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
      } = t, c = await Mc(t, e);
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
}, Dc = function(e) {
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
      }, m = await s.detectOverflow(t, u), d = Me(r), h = Oo(d);
      let b = f[h], g = f[d];
      const y = (w, E) => Rs(E + m[w === "y" ? "top" : "left"], E, E - m[w === "y" ? "bottom" : "right"]);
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
}, Ac = function(e) {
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
      }, h = Me(i), b = Oo(h);
      let g = d[b], y = d[h];
      const v = Be(u, t), w = typeof v == "number" ? {
        mainAxis: v,
        crossAxis: 0
      } : {
        mainAxis: (n = v.mainAxis) != null ? n : 0,
        crossAxis: (o = v.crossAxis) != null ? o : 0
      };
      if (f) {
        const j = b === "y" ? "height" : "width", S = a.reference[b] - a.floating[j] + w.mainAxis, k = a.reference[b] + a.reference[j] - w.mainAxis;
        g < S ? g = S : g > k && (g = k);
      }
      if (m) {
        var E, x;
        const j = b === "y" ? "width" : "height", S = Ss.has(Ue(i)), k = a.reference[h] - a.floating[j] + (S && ((E = c.offset) == null ? void 0 : E[h]) || 0) + (S ? 0 : w.crossAxis), T = a.reference[h] + a.reference[j] + (S ? 0 : ((x = c.offset) == null ? void 0 : x[h]) || 0) - (S ? w.crossAxis : 0);
        y < k ? y = k : y > T && (y = T);
      }
      return {
        [b]: g,
        [h]: y
      };
    }
  };
}, Tc = function(e) {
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
      } = Be(e, t), c = await r.detectOverflow(t, a), u = Ue(n), f = Tt(n), m = Me(n) === "y", {
        width: d,
        height: h
      } = o.floating;
      let b, g;
      u === "top" || u === "bottom" ? (b = u, g = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (g = u, b = f === "end" ? "top" : "bottom");
      const y = h - c.top - c.bottom, v = d - c.left - c.right, w = Ae(h - c[b], y), E = Ae(d - c[g], v), x = t.middlewareData.shift, j = !x;
      let S = w, k = E;
      x != null && x.enabled.x && (k = v), x != null && x.enabled.y && (S = y), j && !f && (m ? k = d - 2 * Se(c.left, c.right) : S = h - 2 * Se(c.top, c.bottom)), await i({
        ...t,
        availableWidth: k,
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
function js(e) {
  const t = De(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = Ie(e), s = r ? e.offsetWidth : n, i = r ? e.offsetHeight : o, a = fn(n) !== s || fn(o) !== i;
  return a && (n = s, o = i), {
    width: n,
    height: o,
    $: a
  };
}
function _o(e) {
  return te(e) ? e : e.contextElement;
}
function jt(e) {
  const t = _o(e);
  if (!Ie(t))
    return We(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = js(t);
  let i = (s ? fn(n.width) : n.width) / o, a = (s ? fn(n.height) : n.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const Ic = /* @__PURE__ */ We(0);
function Ps(e) {
  const t = be(e);
  return !Sn() || !t.visualViewport ? Ic : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Nc(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === be(e);
}
function ft(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = _o(e);
  let i = We(1);
  t && (o ? te(o) && (i = jt(o)) : i = jt(e));
  const a = Nc(s, n, o) ? Ps(s) : We(0);
  let c = (r.left + a.x) / i.x, u = (r.top + a.y) / i.y, f = r.width / i.x, m = r.height / i.y;
  if (s && o) {
    const d = be(s), h = te(o) ? be(o) : o;
    let b = d, g = no(b);
    for (; g && h !== b; ) {
      const y = jt(g), v = g.getBoundingClientRect(), w = De(g), E = v.left + (g.clientLeft + parseFloat(w.paddingLeft)) * y.x, x = v.top + (g.clientTop + parseFloat(w.paddingTop)) * y.y;
      c *= y.x, u *= y.y, f *= y.x, m *= y.y, c += E, u += x, b = be(g), g = no(b);
    }
  }
  return rt({
    width: f,
    height: m,
    x: c,
    y: u
  });
}
function Pn(e, t) {
  const n = jn(e).scrollLeft;
  return t ? t.left + n : ft(Ye(e)).left + n;
}
function Ms(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Pn(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Oc(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", i = Ye(o), a = t ? Cn(t.floating) : !1;
  if (o === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = We(1);
  const f = We(0), m = Ie(o);
  if ((m || !s) && ((At(o) !== "body" || Rn(i)) && (c = jn(o)), m)) {
    const h = ft(o);
    u = jt(o), f.x = h.x + o.clientLeft, f.y = h.y + o.clientTop;
  }
  const d = i && !m && !s ? Ms(i, c) : We(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - c.scrollTop * u.y + f.y + d.y
  };
}
function Lc(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Fc(e) {
  const t = jn(e), n = e.ownerDocument.body, o = Se(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Se(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Pn(e);
  const i = -t.scrollTop;
  return De(n).direction === "rtl" && (s += Se(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: i
  };
}
const $c = 25;
function _c(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = be(e), s = Ye(e), i = r.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, u = 0, f = 0;
  if (i) {
    const d = !Sn() || t === "fixed";
    o ? d || (u = -i.offsetLeft, f = -i.offsetTop) : (a = i.width, c = i.height, d && (u = i.offsetLeft, f = i.offsetTop));
  }
  if (Pn(s) <= 0) {
    const d = s.ownerDocument, h = d.body, b = getComputedStyle(h), g = d.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, y = Math.abs(s.clientWidth - h.clientWidth - g), v = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? y / 2 : y;
    v <= $c && (a -= v);
  }
  return {
    width: a,
    height: c,
    x: u,
    y: f
  };
}
function zc(e, t) {
  const n = ft(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = jt(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: u
  };
}
function jr(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = _c(e, n, t);
  else if (t === "document")
    o = Fc(Ye(e));
  else if (te(t))
    o = zc(t, n);
  else {
    const r = Ps(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return rt(o);
}
function Bc(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ot(e, [], !1).filter((a) => te(a) && At(a) !== "body"), r = null;
  const s = De(e).position === "fixed";
  let i = s ? at(e) : e;
  for (; te(i) && !nt(i); ) {
    const a = De(i), c = No(i), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && a.position === "static") ? o = o.filter((m) => m !== i) : r = a, i = at(i);
  }
  return t.set(e, o), o;
}
function Uc(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const i = [...n === "clippingAncestors" ? Cn(t) ? [] : Bc(t, this._c) : [].concat(n), o], a = jr(t, i[0], r);
  let c = a.top, u = a.right, f = a.bottom, m = a.left;
  for (let d = 1; d < i.length; d++) {
    const h = jr(t, i[d], r);
    c = Se(h.top, c), u = Ae(h.right, u), f = Ae(h.bottom, f), m = Se(h.left, m);
  }
  return {
    width: u - m,
    height: f - c,
    x: m,
    y: c
  };
}
function Hc(e) {
  const {
    width: t,
    height: n
  } = js(e);
  return {
    width: t,
    height: n
  };
}
function Vc(e, t, n) {
  const o = Ie(t), r = Ye(t), s = n === "fixed", i = ft(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = We(0);
  if ((o || !s) && ((At(t) !== "body" || Rn(r)) && (a = jn(t)), o)) {
    const d = ft(t, !0, s, t);
    c.x = d.x + t.clientLeft, c.y = d.y + t.clientTop;
  }
  !o && r && (c.x = Pn(r));
  const u = r && !o && !s ? Ms(r, a) : We(0), f = i.left + a.scrollLeft - c.x - u.x, m = i.top + a.scrollTop - c.y - u.y;
  return {
    x: f,
    y: m,
    width: i.width,
    height: i.height
  };
}
function Bn(e) {
  return De(e).position === "static";
}
function Pr(e, t) {
  if (!Ie(e) || De(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Ye(e) === n && (n = n.ownerDocument.body), n;
}
function ks(e, t) {
  const n = be(e);
  if (Cn(e))
    return n;
  if (!Ie(e)) {
    let r = at(e);
    for (; r && !nt(r); ) {
      if (te(r) && !Bn(r))
        return r;
      r = at(r);
    }
    return n;
  }
  let o = Pr(e, t);
  for (; o && Ka(o) && Bn(o); )
    o = Pr(o, t);
  return o && nt(o) && Bn(o) && !No(o) ? n : o || qa(e) || n;
}
const Kc = async function(e) {
  const t = this.getOffsetParent || ks, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Vc(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function Wc(e) {
  return De(e).direction === "rtl";
}
const Gc = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Oc,
  getDocumentElement: Ye,
  getClippingRect: Uc,
  getOffsetParent: ks,
  getElementRects: Kc,
  getClientRects: Lc,
  getDimensions: Hc,
  getScale: jt,
  isElement: te,
  isRTL: Wc
};
function Ds(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function qc(e, t, n) {
  let o = null, r;
  const s = Ye(e);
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
    const v = en(b), w = en(s.clientWidth - (h + g)), E = en(s.clientHeight - (b + y)), x = en(h), S = {
      rootMargin: -v + "px " + -w + "px " + -E + "px " + -x + "px",
      threshold: Se(0, Ae(1, m)) || 1
    };
    let k = !0;
    function T($) {
      const N = $[0].intersectionRatio;
      if (!Ds(d, e.getBoundingClientRect()))
        return a();
      if (N !== m) {
        if (!k)
          return a();
        N ? a(!1, N) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      k = !1;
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
  const c = be(e), u = () => a(n);
  return c.addEventListener("resize", u), a(!0), () => {
    c.removeEventListener("resize", u), i();
  };
}
function Mr(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = _o(e), f = r || s ? [...u ? ot(u) : [], ...t ? ot(t) : []] : [];
  f.forEach((v) => {
    r && v.addEventListener("scroll", n), s && v.addEventListener("resize", n);
  });
  const m = u && a ? qc(u, n, s) : null;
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
    g && !Ds(g, v) && n(), g = v, b = requestAnimationFrame(y);
  }
  return n(), () => {
    var v;
    f.forEach((w) => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), m?.(), (v = h) == null || v.disconnect(), h = null, c && cancelAnimationFrame(b);
  };
}
const Yc = kc, Xc = Dc, Jc = Cc, Zc = Tc, Qc = Sc, kr = Rc, el = Pc, tl = Ac, nl = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...Gc,
    ...r.platform,
    _c: o
  };
  return Ec(e, t, {
    ...r,
    platform: s
  });
};
var ol = typeof document < "u", rl = function() {
}, sn = ol ? p.useLayoutEffect : rl;
function mn(e, t) {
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
        if (!mn(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !mn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function As(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Dr(e, t) {
  const n = As(e);
  return Math.round(t * n) / n;
}
function Un(e) {
  const t = p.useRef(e);
  return sn(() => {
    t.current = e;
  }), t;
}
function sl(e) {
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
  mn(d, o) || h(o);
  const [b, g] = p.useState(null), [y, v] = p.useState(null), w = p.useCallback((C) => {
    C !== S.current && (S.current = C, g(C));
  }, []), E = p.useCallback((C) => {
    C !== k.current && (k.current = C, v(C));
  }, []), x = s || b, j = i || y, S = p.useRef(null), k = p.useRef(null), T = p.useRef(f), $ = c != null, N = Un(c), O = Un(r), z = Un(u), L = p.useCallback(() => {
    if (!S.current || !k.current)
      return;
    const C = {
      placement: t,
      strategy: n,
      middleware: d
    };
    O.current && (C.platform = O.current), nl(S.current, k.current, C).then((I) => {
      const D = {
        ...I,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      R.current && !mn(T.current, D) && (T.current = D, ms.flushSync(() => {
        m(D);
      }));
    });
  }, [d, t, n, O, z]);
  sn(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, m((C) => ({
      ...C,
      isPositioned: !1
    })));
  }, [u]);
  const R = p.useRef(!1);
  sn(() => (R.current = !0, () => {
    R.current = !1;
  }), []), sn(() => {
    if (x && (S.current = x), j && (k.current = j), x && j) {
      if (N.current)
        return N.current(x, j, L);
      L();
    }
  }, [x, j, L, N, $]);
  const _ = p.useMemo(() => ({
    reference: S,
    floating: k,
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
    const I = Dr(F.floating, f.x), D = Dr(F.floating, f.y);
    return a ? {
      ...C,
      transform: "translate(" + I + "px, " + D + "px)",
      ...As(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: n,
      left: I,
      top: D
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
const il = (e) => {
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
      return o && t(o) ? o.current != null ? kr({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? kr({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, al = (e, t) => {
  const n = Yc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, cl = (e, t) => {
  const n = Xc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, ll = (e, t) => ({
  fn: tl(e).fn,
  options: [e, t]
}), ul = (e, t) => {
  const n = Jc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, dl = (e, t) => {
  const n = Zc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, fl = (e, t) => {
  const n = Qc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Ar = (e, t) => {
  const n = el(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, pl = (e, t) => {
  const n = il(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function xf(e) {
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
const ml = "data-floating-ui-focusable", Tr = "active", Ir = "selected", hl = {
  ...ps
};
let Nr = !1, gl = 0;
const Or = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + gl++
);
function bl() {
  const [e, t] = p.useState(() => Nr ? Or() : void 0);
  return ze(() => {
    e == null && t(Or());
  }, []), p.useEffect(() => {
    Nr = !0;
  }, []), e;
}
const yl = hl.useId, Ts = yl || bl;
function vl() {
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
const wl = /* @__PURE__ */ p.createContext(null), xl = /* @__PURE__ */ p.createContext(null), zo = () => {
  var e;
  return ((e = p.useContext(wl)) == null ? void 0 : e.id) || null;
}, Bo = () => p.useContext(xl);
function Uo(e) {
  return "data-floating-ui-" + e;
}
function ve(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const Lr = /* @__PURE__ */ Uo("safe-polygon");
function an(e, t, n) {
  if (n && !ro(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Hn(e) {
  return typeof e == "function" ? e() : e;
}
function El(e, t) {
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
  } = t, h = Bo(), b = zo(), g = tn(u), y = tn(c), v = tn(n), w = tn(m), E = p.useRef(), x = p.useRef(-1), j = p.useRef(), S = p.useRef(-1), k = p.useRef(!0), T = p.useRef(!1), $ = p.useRef(() => {
  }), N = p.useRef(!1), O = $e(() => {
    var P;
    const C = (P = r.current.openEvent) == null ? void 0 : P.type;
    return C?.includes("mouse") && C !== "mousedown";
  });
  p.useEffect(() => {
    if (!a) return;
    function P(C) {
      let {
        open: I
      } = C;
      I || (ve(x), ve(S), k.current = !0, N.current = !1);
    }
    return s.on("openchange", P), () => {
      s.off("openchange", P);
    };
  }, [a, s]), p.useEffect(() => {
    if (!a || !g.current || !n) return;
    function P(I) {
      O() && o(!1, I, "hover");
    }
    const C = dt(i.floating).documentElement;
    return C.addEventListener("mouseleave", P), () => {
      C.removeEventListener("mouseleave", P);
    };
  }, [i.floating, n, o, a, g, O]);
  const z = p.useCallback(function(P, C, I) {
    C === void 0 && (C = !0), I === void 0 && (I = "hover");
    const D = an(y.current, "close", E.current);
    D && !j.current ? (ve(x), x.current = window.setTimeout(() => o(!1, P, I), D)) : C && (ve(x), o(!1, P, I));
  }, [y, o]), L = $e(() => {
    $.current(), j.current = void 0;
  }), R = $e(() => {
    if (T.current) {
      const P = dt(i.floating).body;
      P.style.pointerEvents = "", P.removeAttribute(Lr), T.current = !1;
    }
  }), _ = $e(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!a) return;
    function P(B) {
      if (ve(x), k.current = !1, f && !ro(E.current) || Hn(w.current) > 0 && !an(y.current, "open"))
        return;
      const K = an(y.current, "open", E.current);
      K ? x.current = window.setTimeout(() => {
        v.current || o(!0, B, "hover");
      }, K) : n || o(!0, B, "hover");
    }
    function C(B) {
      if (_()) {
        R();
        return;
      }
      $.current();
      const K = dt(i.floating);
      if (ve(S), N.current = !1, g.current && r.current.floatingContext) {
        n || ve(x), j.current = g.current({
          ...r.current.floatingContext,
          tree: h,
          x: B.clientX,
          y: B.clientY,
          onClose() {
            R(), L(), _() || z(B, !0, "safe-polygon");
          }
        });
        const V = j.current;
        K.addEventListener("mousemove", V), $.current = () => {
          K.removeEventListener("mousemove", V);
        };
        return;
      }
      (E.current !== "touch" || !_t(i.floating, B.relatedTarget)) && z(B);
    }
    function I(B) {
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
    function D() {
      ve(x);
    }
    function X(B) {
      _() || z(B, !1);
    }
    if (te(i.domReference)) {
      const B = i.domReference, K = i.floating;
      return n && B.addEventListener("mouseleave", I), d && B.addEventListener("mousemove", P, {
        once: !0
      }), B.addEventListener("mouseenter", P), B.addEventListener("mouseleave", C), K && (K.addEventListener("mouseleave", I), K.addEventListener("mouseenter", D), K.addEventListener("mouseleave", X)), () => {
        n && B.removeEventListener("mouseleave", I), d && B.removeEventListener("mousemove", P), B.removeEventListener("mouseenter", P), B.removeEventListener("mouseleave", C), K && (K.removeEventListener("mouseleave", I), K.removeEventListener("mouseenter", D), K.removeEventListener("mouseleave", X));
      };
    }
  }, [i, a, e, f, d, z, L, R, o, n, v, h, y, g, r, _, w]), ze(() => {
    var P;
    if (a && n && (P = g.current) != null && (P = P.__options) != null && P.blockPointerEvents && O()) {
      T.current = !0;
      const I = i.floating;
      if (te(i.domReference) && I) {
        var C;
        const D = dt(i.floating).body;
        D.setAttribute(Lr, "");
        const X = i.domReference, B = h == null || (C = h.nodesRef.current.find((K) => K.id === b)) == null || (C = C.context) == null ? void 0 : C.elements.floating;
        return B && (B.style.pointerEvents = ""), D.style.pointerEvents = "none", X.style.pointerEvents = "auto", I.style.pointerEvents = "auto", () => {
          D.style.pointerEvents = "", X.style.pointerEvents = "", I.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, b, i, h, g, O]), ze(() => {
    n || (E.current = void 0, N.current = !1, L(), R());
  }, [n, L, R]), p.useEffect(() => () => {
    L(), ve(x), ve(S), R();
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
          nativeEvent: I
        } = C;
        function D() {
          !k.current && !v.current && o(!0, I, "hover");
        }
        f && !ro(E.current) || n || Hn(w.current) === 0 || N.current && C.movementX ** 2 + C.movementY ** 2 < 2 || (ve(S), E.current === "touch" ? D() : (N.current = !0, S.current = window.setTimeout(D, Hn(w.current))));
      }
    };
  }, [f, o, n, v, w]);
  return p.useMemo(() => a ? {
    reference: F
  } : {}, [a, F]);
}
const so = () => {
}, Is = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: so,
  setState: so,
  isInstantPhase: !1
}), Rl = () => p.useContext(Is);
function Ef(e) {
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
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(Is.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: a
    }), [r, a]),
    children: t
  });
}
function Rf(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: i = !0
  } = t, a = s ?? r, c = Rl(), {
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
        close: an(m, "close")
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
    i && (f === so || !n || f(a));
  }, [i, n, f, a]), c;
}
function Vn(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && dn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Cl(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Sl = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, jl = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, Fr = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Cf(e, t) {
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
  } = t, g = Bo(), y = $e(typeof c == "function" ? c : () => !1), v = typeof c == "function" ? y : c, w = p.useRef(!1), {
    escapeKey: E,
    outsidePress: x
  } = Fr(h), {
    escapeKey: j,
    outsidePress: S
  } = Fr(b), k = p.useRef(!1), T = $e((R) => {
    var _;
    if (!n || !i || !a || R.key !== "Escape" || k.current)
      return;
    const F = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, P = g ? rn(g.nodesRef.current, F) : [];
    if (!E && (R.stopPropagation(), P.length > 0)) {
      let C = !0;
      if (P.forEach((I) => {
        var D;
        if ((D = I.context) != null && D.open && !I.context.dataRef.current.__escapeKeyBubbles) {
          C = !1;
          return;
        }
      }), !C)
        return;
    }
    o(!1, mc(R) ? R.nativeEvent : R, "escape-key");
  }), $ = $e((R) => {
    var _;
    const F = () => {
      var P;
      T(R), (P = Rt(R)) == null || P.removeEventListener("keydown", F);
    };
    (_ = Rt(R)) == null || _.addEventListener("keydown", F);
  }), N = $e((R) => {
    var _;
    const F = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const P = w.current;
    if (w.current = !1, u === "click" && P || F || typeof v == "function" && !v(R))
      return;
    const C = Rt(R), I = "[" + Uo("inert") + "]", D = dt(r.floating).querySelectorAll(I);
    let X = te(C) ? C : null;
    for (; X && !nt(X); ) {
      const V = at(X);
      if (nt(V) || !te(V))
        break;
      X = V;
    }
    if (D.length && te(C) && !uc(C) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !_t(C, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(D).every((V) => !_t(X, V)))
      return;
    if (Ie(C) && L) {
      const V = nt(C), q = De(C), oe = /auto|scroll/, Y = V || oe.test(q.overflowX), W = V || oe.test(q.overflowY), re = Y && C.clientWidth > 0 && C.scrollWidth > C.clientWidth, ae = W && C.clientHeight > 0 && C.scrollHeight > C.clientHeight, Q = q.direction === "rtl", ye = ae && (Q ? R.offsetX <= C.offsetWidth - C.clientWidth : R.offsetX > C.clientWidth), he = re && R.offsetY > C.clientHeight;
      if (ye || he)
        return;
    }
    const B = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, K = g && rn(g.nodesRef.current, B).some((V) => {
      var q;
      return zn(R, (q = V.context) == null ? void 0 : q.elements.floating);
    });
    if (zn(R, r.floating) || zn(R, r.domReference) || K)
      return;
    const se = g ? rn(g.nodesRef.current, B) : [];
    if (se.length > 0) {
      let V = !0;
      if (se.forEach((q) => {
        var oe;
        if ((oe = q.context) != null && oe.open && !q.context.dataRef.current.__outsidePressBubbles) {
          V = !1;
          return;
        }
      }), !V)
        return;
    }
    o(!1, R, "outside-press");
  }), O = $e((R) => {
    var _;
    const F = () => {
      var P;
      N(R), (P = Rt(R)) == null || P.removeEventListener(u, F);
    };
    (_ = Rt(R)) == null || _.addEventListener(u, F);
  });
  p.useEffect(() => {
    if (!n || !i)
      return;
    s.current.__escapeKeyBubbles = E, s.current.__outsidePressBubbles = x;
    let R = -1;
    function _(D) {
      o(!1, D, "ancestor-scroll");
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
        Sn() ? 5 : 0
      );
    }
    const C = dt(r.floating);
    a && (C.addEventListener("keydown", j ? $ : T, j), C.addEventListener("compositionstart", F), C.addEventListener("compositionend", P)), v && C.addEventListener(u, S ? O : N, S);
    let I = [];
    return d && (te(r.domReference) && (I = ot(r.domReference)), te(r.floating) && (I = I.concat(ot(r.floating))), !te(r.reference) && r.reference && r.reference.contextElement && (I = I.concat(ot(r.reference.contextElement)))), I = I.filter((D) => {
      var X;
      return D !== ((X = C.defaultView) == null ? void 0 : X.visualViewport);
    }), I.forEach((D) => {
      D.addEventListener("scroll", _);
    }), () => {
      a && (C.removeEventListener("keydown", j ? $ : T, j), C.removeEventListener("compositionstart", F), C.removeEventListener("compositionend", P)), v && C.removeEventListener(u, S ? O : N, S), I.forEach((D) => {
        D.removeEventListener("scroll", _);
      }), window.clearTimeout(R);
    };
  }, [s, r, a, v, u, n, o, d, i, E, x, T, j, $, N, S, O]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, v, u]);
  const z = p.useMemo(() => ({
    onKeyDown: T,
    ...f && {
      [Sl[m]]: (R) => {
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
      [jl[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [T, u, s]);
  return p.useMemo(() => i ? {
    reference: z,
    floating: L
  } : {}, [i, z, L]);
}
function Pl(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = Ts(), s = p.useRef({}), [i] = p.useState(() => vl()), a = zo() != null, [c, u] = p.useState(o.reference), f = $e((h, b, g) => {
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
function Ns(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, i = Pl({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), a = r.rootContext || i, c = a.elements, [u, f] = p.useState(null), [m, d] = p.useState(null), b = c?.domReference || u, g = p.useRef(null), y = Bo();
  ze(() => {
    b && (g.current = b);
  }, [b]);
  const v = sl({
    ...r,
    elements: {
      ...c,
      ...m && {
        reference: m
      }
    }
  }), w = p.useCallback((k) => {
    const T = te(k) ? {
      getBoundingClientRect: () => k.getBoundingClientRect(),
      getClientRects: () => k.getClientRects(),
      contextElement: k
    } : k;
    d(T), v.refs.setReference(T);
  }, [v.refs]), E = p.useCallback((k) => {
    (te(k) || k === null) && (g.current = k, f(k)), (te(v.refs.reference.current) || v.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    k !== null && !te(k)) && v.refs.setReference(k);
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
    const k = y?.nodesRef.current.find((T) => T.id === s);
    k && (k.context = S);
  }), p.useMemo(() => ({
    ...v,
    context: S,
    refs: x,
    elements: j
  }), [v, x, j, S]);
}
function Kn() {
  return ac() && ic();
}
function Sf(e, t) {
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
    const h = be(i.domReference);
    function b() {
      !n && Ie(i.domReference) && i.domReference === Er(dt(i.domReference)) && (u.current = !0);
    }
    function g() {
      m.current = !0;
    }
    function y() {
      m.current = !1;
    }
    return h.addEventListener("blur", b), Kn() && (h.addEventListener("keydown", g, !0), h.addEventListener("pointerdown", y, !0)), () => {
      h.removeEventListener("blur", b), Kn() && (h.removeEventListener("keydown", g, !0), h.removeEventListener("pointerdown", y, !0));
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
    ve(f);
  }, []);
  const d = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(h) {
      if (u.current) return;
      const b = Rt(h.nativeEvent);
      if (c && te(b)) {
        if (Kn() && !h.relatedTarget) {
          if (!m.current && !dc(b))
            return;
        } else if (!fc(b))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const b = h.relatedTarget, g = h.nativeEvent, y = te(b) && b.hasAttribute(Uo("focus-guard")) && b.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var v;
        const w = Er(i.domReference ? i.domReference.ownerDocument : document);
        !b && w === i.domReference || _t((v = s.current.floatingContext) == null ? void 0 : v.refs.floating.current, w) || _t(i.domReference, w) || y || o(!1, g, "focus");
      });
    }
  }), [s, i.domReference, o, c]);
  return p.useMemo(() => a ? {
    reference: d
  } : {}, [a, d]);
}
function Wn(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [Tr]: i,
      [Ir]: a,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [ml]: ""
    },
    ...s,
    ...t.map((i) => {
      const a = i ? i[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((i, a) => (a && Object.entries(a).forEach((c) => {
      let [u, f] = c;
      if (!(r && [Tr, Ir].includes(u)))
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
function Ml(e) {
  e === void 0 && (e = []);
  const t = e.map((a) => a?.reference), n = e.map((a) => a?.floating), o = e.map((a) => a?.item), r = p.useCallback(
    (a) => Wn(a, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (a) => Wn(a, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), i = p.useCallback(
    (a) => Wn(a, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: i
  }), [r, s, i]);
}
const kl = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function jf(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: i
  } = e, {
    enabled: a = !0,
    role: c = "dialog"
  } = t, u = Ts(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, m = p.useMemo(() => {
    var w;
    return ((w = pc(s.floating)) == null ? void 0 : w.id) || i;
  }, [s.floating, i]), d = (o = kl.get(c)) != null ? o : c, b = zo() != null, g = p.useMemo(() => d === "tooltip" || c === "label" ? {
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
function Os(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Os(e, r.id, n)]);
}
function $r(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let i = 0, a = s - 1; i < s; a = i++) {
    const [c, u] = t[i] || [0, 0], [f, m] = t[a] || [0, 0];
    u >= o != m >= o && n <= (f - c) * (o - u) / (m - u) + c && (r = !r);
  }
  return r;
}
function Dl(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Al(e) {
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
        ve(r), y();
      }
      if (ve(r), !g.domReference || !g.floating || b == null || d == null || h == null)
        return;
      const {
        clientX: S,
        clientY: k
      } = x, T = [S, k], $ = Cl(x), N = x.type === "mouseleave", O = Vn(g.floating, $), z = Vn(g.domReference, $), L = g.domReference.getBoundingClientRect(), R = g.floating.getBoundingClientRect(), _ = b.split("-")[0], F = d > R.right - R.width / 2, P = h > R.bottom - R.height / 2, C = Dl(T, L), I = R.width > L.width, D = R.height > L.height, X = (I ? L : R).left, B = (I ? L : R).right, K = (D ? L : R).top, se = (D ? L : R).bottom;
      if (O && (s = !0, !N))
        return;
      if (z && (s = !1), z && !N) {
        s = !0;
        return;
      }
      if (N && te(x.relatedTarget) && Vn(g.floating, x.relatedTarget) || w && Os(w.nodesRef.current, v).length)
        return;
      if (_ === "top" && h >= L.bottom - 1 || _ === "bottom" && h <= L.top + 1 || _ === "left" && d >= L.right - 1 || _ === "right" && d <= L.left + 1)
        return j();
      let V = [];
      switch (_) {
        case "top":
          V = [[X, L.top + 1], [X, R.bottom - 1], [B, R.bottom - 1], [B, L.top + 1]];
          break;
        case "bottom":
          V = [[X, R.top + 1], [X, L.bottom - 1], [B, L.bottom - 1], [B, R.top + 1]];
          break;
        case "left":
          V = [[R.right - 1, se], [R.right - 1, K], [L.left + 1, K], [L.left + 1, se]];
          break;
        case "right":
          V = [[L.right - 1, se], [L.right - 1, K], [R.left + 1, K], [R.left + 1, se]];
          break;
      }
      function q(oe) {
        let [Y, W] = oe;
        switch (_) {
          case "top": {
            const re = [I ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, W + t + 1], ae = [I ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, W + t + 1], Q = [[R.left, F || I ? R.bottom - t : R.top], [R.right, F ? I ? R.bottom - t : R.top : R.bottom - t]];
            return [re, ae, ...Q];
          }
          case "bottom": {
            const re = [I ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, W - t], ae = [I ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, W - t], Q = [[R.left, F || I ? R.top + t : R.bottom], [R.right, F ? I ? R.top + t : R.bottom : R.top + t]];
            return [re, ae, ...Q];
          }
          case "left": {
            const re = [Y + t + 1, D ? W + t / 2 : P ? W + t * 4 : W - t * 4], ae = [Y + t + 1, D ? W - t / 2 : P ? W + t * 4 : W - t * 4];
            return [...[[P || D ? R.right - t : R.left, R.top], [P ? D ? R.right - t : R.left : R.right - t, R.bottom]], re, ae];
          }
          case "right": {
            const re = [Y - t, D ? W + t / 2 : P ? W + t * 4 : W - t * 4], ae = [Y - t, D ? W - t / 2 : P ? W + t * 4 : W - t * 4], Q = [[P || D ? R.left + t : R.right, R.top], [P ? D ? R.left + t : R.right : R.left + t, R.bottom]];
            return [re, ae, ...Q];
          }
        }
      }
      if (!$r([S, k], V)) {
        if (s && !C)
          return j();
        if (!N && o) {
          const oe = u(x.clientX, x.clientY);
          if (oe !== null && oe < 0.1)
            return j();
        }
        $r([S, k], q([d, h])) ? !s && o && (r.current = window.setTimeout(j, 40)) : j();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
var Ls = { root: "m_515a97f8" };
const Ho = fe((e) => {
  const t = Z("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = ct({
    name: "VisuallyHidden",
    classes: Ls,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c
  });
  return /* @__PURE__ */ l.jsx(Ge, {
    component: "span",
    ...f("root"),
    ...u
  });
});
Ho.classes = Ls;
Ho.displayName = "@mantine/core/VisuallyHidden";
function _r(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function zr(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Tl = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Il({ position: e, arrowSize: t, dir: n }) {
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
function Nl({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: i, dir: a }) {
  if (r === "merge") {
    const d = Il({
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
    [Tl[c]]: o
  }, m = -t / 2;
  return c === "left" ? {
    ...f,
    ..._r(u, i, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...f,
    ..._r(u, i, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...f,
    ...zr(u, s, n, r, a),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...f,
    ...zr(u, s, n, r, a),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Ol({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Fs({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: i, arrowY: a, style: c, ...u }) {
  const { dir: f } = ht();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...Nl({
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
Fs.displayName = "@mantine/core/FloatingArrow";
function $s(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function Ll({ open: e, close: t, openDelay: n, closeDelay: o }) {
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
var _s = { root: "m_9814e45f" };
const Fl = { zIndex: xn("modal") }, zs = Kt((e, { gradient: t, color: n, backgroundOpacity: o, blur: r, radius: s, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || o !== void 0) && ma(n || "#000", o ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${it(r)})` : void 0,
  "--overlay-radius": s === void 0 ? void 0 : Po(s),
  "--overlay-z-index": i?.toString()
} })), Pt = vn((e) => {
  const t = Z("Overlay", Fl, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, fixed: c, center: u, children: f, radius: m, zIndex: d, gradient: h, blur: b, color: g, backgroundOpacity: y, mod: v, attributes: w, ...E } = t, x = ct({
    name: "Overlay",
    props: t,
    classes: _s,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: a,
    varsResolver: zs
  });
  return /* @__PURE__ */ l.jsx(Ge, {
    ...x("root"),
    mod: [{
      center: u,
      fixed: c
    }, v],
    ...E,
    children: f
  });
});
Pt.classes = _s;
Pt.varsResolver = zs;
Pt.displayName = "@mantine/core/Overlay";
function Gn(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let vt = null;
function $l({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || Gn(n) : e;
  if (t) {
    if (vt) {
      if (document.body.contains(vt)) return vt;
      vt = null;
    }
    const o = document.querySelector("[data-mantine-shared-portal-node]");
    if (o)
      return vt = o, o;
    const r = Gn(n);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), vt = r, r;
  }
  return Gn(n);
}
const _l = { reuseTargetNode: !0 }, Bs = fe((e) => {
  const { children: t, target: n, reuseTargetNode: o, ref: r, ...s } = Z("Portal", _l, e), [i, a] = p.useState(!1), c = p.useRef(null);
  return Zn(() => (a(!0), c.current = $l({
    target: n,
    reuseTargetNode: o,
    ...s
  }), un(r, c.current), !n && !o && c.current && document.body.appendChild(c.current), () => {
    !n && !o && c.current && document.body.removeChild(c.current);
  }), [n]), !i || !c.current ? null : ms.createPortal(/* @__PURE__ */ l.jsx(l.Fragment, { children: t }), c.current);
});
Bs.displayName = "@mantine/core/Portal";
const Mn = fe(({ withinPortal: e = !0, children: t, ...n }) => hs() === "test" || !e ? /* @__PURE__ */ l.jsx(l.Fragment, { children: t }) : /* @__PURE__ */ l.jsx(Bs, {
  ...n,
  children: t
}));
Mn.displayName = "@mantine/core/OptionalPortal";
const [zl, kn] = To("Popover component was not found in the tree");
function Us({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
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
  }), h = Ua((b) => {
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
function Hs(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("PopoverContextMenu", null, e), r = Gt(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = kn(), i = Us({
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
Hs.displayName = "@mantine/core/PopoverContextMenu";
function Vo({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = Fa(t), s = qe(r, o), i = Gt(e);
  return i ? p.cloneElement(i, { [n]: s }) : e;
}
function Vs(e) {
  return /* @__PURE__ */ l.jsx(Ho, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Vo.displayName = "@mantine/core/FocusTrap";
Vs.displayName = "@mantine/core/FocusTrapInitialFocus";
Vo.InitialFocus = Vs;
var Ks = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Ko = fe((e) => {
  const t = Z("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: i, variant: a, classNames: c, styles: u, ref: f, ...m } = t, d = kn(), { dir: h } = ht(), b = d.arrowPosition === "merge" && d.withArrow ? Ol({
    position: d.placement,
    dir: h
  }) : void 0, g = Aa({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), y = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, v = qe(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ l.jsx(Mn, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ l.jsx(Mo, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (w) => /* @__PURE__ */ l.jsx(Vo, {
        active: d.trapFocus && d.opened,
        innerRef: v,
        children: /* @__PURE__ */ l.jsxs(Ge, {
          ...y,
          ...m,
          variant: a,
          onKeyDownCapture: Pa(() => {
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
          children: [s, /* @__PURE__ */ l.jsx(Fs, {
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
Ko.classes = Ks;
Ko.displayName = "@mantine/core/PopoverDropdown";
const Bl = {
  refProp: "ref",
  popupType: "dialog"
}, Ws = fe((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Z("PopoverTarget", Bl, e), i = Gt(t);
  if (!i) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const a = s, c = kn(), u = qe(c.reference, Ha(i), r), f = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, m = i.props;
  return p.cloneElement(i, {
    ...a,
    ...f,
    ...c.targetProps,
    className: gs(c.targetProps.className, a.className, m.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (d) => {
      c.onToggle(), m.onClick?.(d);
    } }
  });
});
Ws.displayName = "@mantine/core/PopoverTarget";
function Ul(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Hl(e, t, n, o) {
  const r = Ul(e.middlewares), s = [al(e.offset), fl()];
  if (r.flip && !n) {
    const i = typeof r.flip == "boolean" ? {} : r.flip, a = o ? {
      fallbackStrategy: "initialPlacement",
      ...i
    } : i;
    s.push(ul(a));
  }
  if (r.shift) {
    const i = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(cl((a) => {
      const c = a.placement.startsWith("top") || a.placement.startsWith("bottom");
      return {
        limiter: ll(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...i
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Ar() : Ar(r.inline)), s.push(pl({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(dl({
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
function Vl(e) {
  const [t, n] = Dt({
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
  }, h = Ns({
    open: t,
    strategy: e.strategy,
    placement: a ? s ?? e.position : e.position,
    middleware: Hl(e, () => h, a && s !== null, a),
    whileElementsMounted: e.keepMounted ? void 0 : Mr
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const g = h.refs.reference.current, y = h.refs.floating.current;
    if (t && g && y) return Mr(g, y, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), Zn(() => {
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
  return Zn(() => {
    b.current !== h.placement && (b.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), fs(() => {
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
const Kl = {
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
  zIndex: xn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Gs = Kt((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Po(t),
  "--popover-shadow": ha(n)
} }));
function me(e) {
  const t = Z("Popover", Kl, e), { children: n, position: o, offset: r, onPositionChange: s, opened: i, transitionProps: a, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: f, middlewares: m, withArrow: d, arrowSize: h, arrowOffset: b, arrowRadius: g, arrowPosition: y, unstyled: v, classNames: w, styles: E, closeOnClickOutside: x, withinPortal: j, portalProps: S, closeOnEscape: k, clickOutsideEvents: T, trapFocus: $, onClose: N, onDismiss: O, onOpen: z, onChange: L, zIndex: R, radius: _, shadow: F, id: P, defaultOpened: C, __staticSelector: I, withRoles: D, disabled: X, returnFocus: B, variant: K, keepMounted: se, keepMountedMode: V, vars: q, floatingStrategy: oe, withOverlay: Y, overlayProps: W, hideDetached: re, attributes: ae, preventPositionChangeWhenVisible: Q, ...ye } = t, he = ct({
    name: I,
    props: t,
    classes: Ks,
    classNames: w,
    styles: E,
    unstyled: v,
    attributes: ae,
    rootSelector: "dropdown",
    vars: q,
    varsResolver: Gs
  }), { resolvedStyles: Ze } = ko({
    classNames: w,
    styles: E,
    props: t
  }), Ee = p.useRef(null), [Qe, gt] = p.useState(null), [et, Xt] = p.useState(null), { dir: Jt } = ht(), Zt = hs(), Nt = bs(P), ee = Vl({
    middlewares: m,
    width: f,
    position: $s(Jt, o),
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
  Da(() => {
    x && (ee.onClose(), O?.());
  }, T, [Qe, et]);
  const Ot = p.useCallback((He) => {
    gt(He), ee.floating.refs.setReference(He);
  }, [ee.floating.refs.setReference]), bt = p.useCallback((He) => {
    Xt(He), ee.floating.refs.setFloating(He);
  }, [ee.floating.refs.setFloating]), On = p.useCallback(() => {
    a?.onExited?.(), c?.(), ee.resetLockedPlacement();
  }, [
    a?.onExited,
    c,
    ee.resetLockedPlacement
  ]), lt = p.useCallback(() => {
    a?.onEntered?.(), u?.();
  }, [a?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(zl, {
    value: {
      returnFocus: B,
      disabled: X,
      controlled: ee.controlled,
      reference: Ot,
      floating: bt,
      x: ee.floating.x,
      y: ee.floating.y,
      arrowX: ee.floating?.middlewareData?.arrow?.x,
      arrowY: ee.floating?.middlewareData?.arrow?.y,
      opened: ee.opened,
      arrowRef: Ee,
      transitionProps: {
        ...a,
        onExited: On,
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
      closeOnEscape: k,
      onDismiss: O,
      onClose: ee.onClose,
      onToggle: ee.onToggle,
      getTargetId: () => Nt,
      getDropdownId: () => `${Nt}-dropdown`,
      withRoles: D,
      targetProps: ye,
      __staticSelector: I,
      classNames: w,
      styles: E,
      unstyled: v,
      variant: K,
      keepMounted: se,
      keepMountedMode: V,
      getStyles: he,
      resolvedStyles: Ze,
      floatingStrategy: oe,
      referenceHidden: re && Zt !== "test" ? ee.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Y && /* @__PURE__ */ l.jsx(Mo, {
      transition: "fade",
      mounted: ee.opened,
      duration: a?.duration || 250,
      exitDuration: a?.exitDuration || 250,
      children: (He) => /* @__PURE__ */ l.jsx(Mn, {
        withinPortal: j,
        children: /* @__PURE__ */ l.jsx(Pt, {
          ...W,
          ...he("overlay", {
            className: W?.className,
            style: [He, W?.style]
          })
        })
      })
    })]
  });
}
me.Target = Ws;
me.Dropdown = Ko;
me.ContextMenu = Hs;
me.varsResolver = Gs;
me.displayName = "@mantine/core/Popover";
me.extend = (e) => e;
me.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(me, {
    ...e,
    ...n
  });
  return t.extend = me.extend, t.displayName = `WithProps(${me.displayName})`, t;
};
function qs({ style: e, size: t = 16, ...n }) {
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
qs.displayName = "@mantine/core/AccordionChevron";
var Ys = { root: "m_849cf0da" };
const Wl = { underline: "hover" }, hn = vn((e) => {
  const { underline: t, className: n, unstyled: o, mod: r, ...s } = Z("Anchor", Wl, e);
  return /* @__PURE__ */ l.jsx(Re, {
    component: "a",
    className: gs({ [Ys.root]: !o }, n),
    ...s,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: o
  });
});
hn.classes = Ys;
hn.displayName = "@mantine/core/Anchor";
function Xs({ size: e, style: t, ...n }) {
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
function Pf({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(Xs, { ...t });
}
var Js = { root: "m_dc6f14e2" };
const Zs = Kt((e, { size: t }) => ({ root: { "--kbd-fz": ga(t, "kbd-fz") } })), Dn = fe((e) => {
  const t = Z("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = ct({
    name: "Kbd",
    classes: Js,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c,
    vars: a,
    varsResolver: Zs
  });
  return /* @__PURE__ */ l.jsx(Ge, {
    component: "kbd",
    ...f("root"),
    ...u
  });
});
Dn.classes = Js;
Dn.varsResolver = Zs;
Dn.displayName = "@mantine/core/Kbd";
var Qs = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Br = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: xn("overlay")
}, ei = Kt((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), An = fe((e) => {
  const t = Z("LoadingOverlay", Br, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, transitionProps: c, loaderProps: u, overlayProps: f, visible: m, zIndex: d, attributes: h, onEnter: b, onEntered: g, onExit: y, onExited: v, ...w } = t, E = wn(), x = ct({
    name: "LoadingOverlay",
    classes: Qs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: a,
    varsResolver: ei
  }), j = {
    ...Br.overlayProps,
    ...f
  };
  return /* @__PURE__ */ l.jsx(Mo, {
    transition: "fade",
    ...c,
    mounted: !!m,
    onEnter: b,
    onEntered: g,
    onExit: y,
    onExited: v,
    children: (S) => /* @__PURE__ */ l.jsxs(Ge, {
      ...x("root", { style: S }),
      ...w,
      children: [
        /* @__PURE__ */ l.jsx(ba, {
          unstyled: i,
          ...u,
          ...x("loader", {
            className: u?.className,
            style: u?.style
          })
        }),
        /* @__PURE__ */ l.jsx(Pt, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: f?.color || E.white
        }),
        /* @__PURE__ */ l.jsx(Pt, {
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
An.classes = Qs;
An.varsResolver = ei;
An.displayName = "@mantine/core/LoadingOverlay";
const [Gl, we] = To("Menu component was not found in the tree"), ti = p.createContext(null);
function ni(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuCheckboxGroup", null, e), [s, i] = Dt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), a = p.useCallback((c) => {
    i(s.includes(c) ? s.filter((u) => u !== c) : [...s, c]);
  }, [s, i]);
  return /* @__PURE__ */ l.jsx(ti, {
    value: {
      values: s,
      onChange: a
    },
    children: r
  });
}
ni.displayName = "@mantine/core/MenuCheckboxGroup";
const Mt = p.createContext(null);
function oi({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: i, children: a, disabled: c, dataDisabled: u, className: f, style: m, styles: d, classNames: h, buttonRef: b, others: g }) {
  const y = we(), v = p.use(Mt), w = wn(), { dir: E } = ht(), x = p.useRef(null), j = ne(g.onClick, () => {
    u || (o(), s && y.closeDropdownImmediately());
  }), S = ne(g.onMouseMove, () => {
    if (!y.hasSearch) return;
    const O = x.current?.closest("[data-menu-dropdown]");
    O && O.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== x.current && z.closest("[data-menu-dropdown]") === O && z.removeAttribute("data-menu-active");
    });
  }), k = ne(g.onKeyDown, (O) => {
    O.key === "ArrowLeft" && v && (v.close(), v.focusParentItem());
  }), T = r ? w.variantColorResolver({
    color: r,
    theme: w,
    variant: "light"
  }) : void 0, $ = r ? Do({
    color: r,
    theme: w
  }) : null, N = y.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(Wt, {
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
    ref: qe(x, b),
    role: e,
    "aria-checked": t,
    disabled: c,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": c || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Io({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: y.loop,
      dir: E,
      orientation: "vertical",
      onKeyDown: k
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
const Wo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, defaultChecked: b, onChange: g, checkIcon: y, ref: v, ...w } = Z("MenuCheckboxItem", null, e), E = we(), x = p.use(ti), j = x && d !== void 0 ? x.values.includes(d) : void 0, [S, k] = Dt({
    value: h ?? j,
    defaultValue: b,
    finalValue: !1,
    onChange: g
  }), T = y ?? E.checkIcon ?? /* @__PURE__ */ l.jsx(Xs, { size: 10 });
  return /* @__PURE__ */ l.jsx(oi, {
    role: "menuitemcheckbox",
    checked: S,
    indicator: T,
    onSelect: () => {
      g ? k(!S) : x && d !== void 0 ? x.onChange(d) : k(!S);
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
Wo.classes = Ne;
Wo.displayName = "@mantine/core/MenuCheckboxItem";
function ri(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("MenuContextMenu", null, e), r = Gt(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = we(), i = kn(), a = Us({
    childProps: r.props,
    disabled: n || i.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: i.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, a);
}
ri.displayName = "@mantine/core/MenuContextMenu";
const Go = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuDivider", null, e), a = we();
  return /* @__PURE__ */ l.jsx(Ge, {
    ...a.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Go.classes = Ne;
Go.displayName = "@mantine/core/MenuDivider";
const ql = 500;
function Ur(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function Yl(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function si({ enabled: e, opened: t, getDropdown: n }) {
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
    }, ql);
    const u = document.activeElement, f = u ? a.indexOf(u) : -1;
    let m = null;
    if (c.buffer.length === 1 || Yl(c.buffer)) {
      const d = c.buffer[0], h = f + 1;
      for (let b = 0; b < a.length; b += 1) {
        const g = (h + b) % a.length;
        if (Ur(a[g]).startsWith(d)) {
          m = a[g];
          break;
        }
      }
    } else for (let d = 0; d < a.length; d += 1) if (Ur(a[d]).startsWith(c.buffer)) {
      m = a[d];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const qo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onKeyDown: c, children: u, ref: f, ...m } = Z("MenuDropdown", null, e), d = p.useRef(null), h = we(), b = si({
    enabled: !h.hasSearch,
    opened: h.opened,
    getDropdown: () => d.current
  }), g = ne(c, (w) => {
    b(w), !(w.defaultPrevented || h.hasSearch) && (w.key === "ArrowUp" || w.key === "ArrowDown") && (w.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), y = ne(i, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.openDropdown()), v = ne(a, () => (h.trigger === "hover" || h.trigger === "click-hover") && h.closeDropdown());
  return /* @__PURE__ */ l.jsxs(me.Dropdown, {
    ...m,
    onMouseEnter: y,
    onMouseLeave: v,
    role: "menu",
    "aria-orientation": "vertical",
    ref: qe(f, d),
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
qo.classes = Ne;
qo.displayName = "@mantine/core/MenuDropdown";
const Yo = vn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, leftSection: c, rightSection: u, children: f, disabled: m, "data-disabled": d, ref: h, ...b } = Z("MenuItem", null, e), g = we(), y = p.use(Mt), v = wn(), { dir: w } = ht(), E = p.useRef(null), x = b, j = ne(x.onClick, () => {
    d || (typeof a == "boolean" ? a && g.closeDropdownImmediately() : g.closeOnItemClick && g.closeDropdownImmediately());
  }), S = ne(x.onMouseMove, () => {
    if (!g.hasSearch) return;
    const N = E.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((O) => {
      O !== E.current && O.closest("[data-menu-dropdown]") === N && O.removeAttribute("data-menu-active");
    });
  }), k = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, T = i ? Do({
    color: i,
    theme: v
  }) : null, $ = ne(x.onKeyDown, (N) => {
    N.key === "ArrowLeft" && y && (y.close(), y.focusParentItem());
  });
  return /* @__PURE__ */ l.jsxs(Wt, {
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
    ref: qe(E, h),
    role: "menuitem",
    disabled: m,
    "data-menu-item": !0,
    "data-disabled": m || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: S,
    onKeyDown: Io({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
      orientation: "vertical",
      onKeyDown: $
    }),
    __vars: {
      "--menu-item-color": T?.isThemeColor && T?.shade === void 0 ? `var(--mantine-color-${T.color}-6)` : k?.color,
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
Yo.classes = Ne;
Yo.displayName = "@mantine/core/MenuItem";
const Xo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuLabel", null, e), a = we();
  return /* @__PURE__ */ l.jsx(Ge, {
    ...a.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Xo.classes = Ne;
Xo.displayName = "@mantine/core/MenuLabel";
const ii = p.createContext(null);
function ai(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuRadioGroup", null, e), [s, i] = Dt({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(ii, {
    value: {
      value: s,
      onChange: (a) => i(a)
    },
    children: r
  });
}
ai.displayName = "@mantine/core/MenuRadioGroup";
function Xl({ size: e, style: t, ...n }) {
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
const Jo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, onChange: b, checkIcon: g, ref: y, ...v } = Z("MenuRadioItem", null, e), w = we(), E = p.use(ii), x = h ?? (E ? E.value === d : !1), j = g ?? w.checkIcon ?? /* @__PURE__ */ l.jsx(Xl, { size: 5 });
  return /* @__PURE__ */ l.jsx(oi, {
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
Jo.classes = Ne;
Jo.displayName = "@mantine/core/MenuRadioItem";
const Jl = "[data-menu-item]:not([data-disabled])", Zl = "[data-menu-active]";
function qn(e) {
  return e?.closest("[data-menu-dropdown]");
}
function Ql(e) {
  return e ? Array.from(e.querySelectorAll(Jl)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function io(e) {
  e && e.querySelectorAll(Zl).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function nn(e, t) {
  io(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Yn(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const eu = { clearSearchOnClose: !0 }, Zo = fe((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: i, ref: a, ...c } = Z("MenuSearch", eu, e), u = we(), f = p.useRef(null), m = qe(a, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    i ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [i, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || io(qn(f.current));
  }, [u.opened]);
  const h = ne(r, (y) => {
    io(qn(y.currentTarget));
  }), b = ne(o, (y) => {
    if (y.defaultPrevented) return;
    const v = qn(y.currentTarget), w = Ql(v);
    if (y.key === "ArrowDown") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Yn(w);
      nn(w[E >= w.length - 1 ? u.loop ? 0 : E : E + 1] ?? null, v);
    } else if (y.key === "ArrowUp") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Yn(w);
      nn(w[E <= 0 ? E === -1 || u.loop ? w.length - 1 : 0 : E - 1] ?? null, v);
    } else if (y.key === "Home")
      y.preventDefault(), w.length > 0 && nn(w[0], v);
    else if (y.key === "End")
      y.preventDefault(), w.length > 0 && nn(w[w.length - 1], v);
    else if (y.key === "Enter") {
      if (y.nativeEvent.isComposing || y.nativeEvent.keyCode === 229) return;
      const E = w[Yn(w)];
      E && (y.preventDefault(), E.hasAttribute("data-sub-menu-item") ? (E.focus(), E.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : E.click());
    }
  }), g = u.getStyles("search");
  return /* @__PURE__ */ l.jsx(ya, {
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
Zo.classes = Ne;
Zo.displayName = "@mantine/core/MenuSearch";
const Qo = fe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onPointerEnter: c, onPointerLeave: u, onKeyDown: f, children: m, ref: d, ...h } = Z("MenuSubDropdown", null, e), b = p.useRef(null), g = we(), y = p.use(Mt), v = si({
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
  return /* @__PURE__ */ l.jsx(me.Dropdown, {
    ...h,
    ...E,
    role: "menu",
    "aria-orientation": "vertical",
    ref: qe(d, b, y?.setFloating),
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
Qo.classes = Ne;
Qo.displayName = "@mantine/core/MenuSubDropdown";
const er = vn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, leftSection: a, rightSection: c, children: u, disabled: f, "data-disabled": m, closeMenuOnClick: d, ref: h, ...b } = Z("MenuSubItem", null, e), g = we(), y = p.use(Mt), v = wn(), { dir: w } = ht(), E = p.useRef(null), x = b, j = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, S = i ? Do({
    color: i,
    theme: v
  }) : null, k = ne(x.onKeyDown, (O) => {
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
  return /* @__PURE__ */ l.jsxs(Wt, {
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
    ref: qe(E, h, y?.setReference),
    role: "menuitem",
    disabled: f,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": f || m || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: T,
    onMouseMove: $,
    onKeyDown: Io({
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
        children: c || /* @__PURE__ */ l.jsx(qs, {
          ...g.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
er.classes = Ne;
er.displayName = "@mantine/core/MenuSubItem";
function ci({ children: e, refProp: t }) {
  if (!Ao(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return we(), /* @__PURE__ */ l.jsx(me.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
ci.displayName = "@mantine/core/MenuSubTarget";
const tu = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function It(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: i, onChange: a, ...c } = Z("MenuSub", tu, e), u = bs(), [f, m] = Dt({
    value: i,
    finalValue: !1,
    onChange: a
  }), d = p.use(Mt), h = we(), { dir: b } = ht(), g = $s(b, r), y = d?.registerOpenSub ?? h.registerOpenSub, v = p.useRef(null), w = p.useCallback((z) => {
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
  const { context: S, refs: k } = Ns({
    placement: g,
    open: f,
    onOpenChange: (z) => {
      z ? x() : j();
    }
  }), { getReferenceProps: T, getFloatingProps: $ } = Ml([El(S, {
    handleClose: s ? Al(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), N = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), O = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ l.jsx(Mt, {
    value: {
      opened: f,
      close: j,
      open: x,
      focusFirstItem: N,
      focusParentItem: O,
      parentContext: d,
      setReference: k.setReference,
      setFloating: k.setFloating,
      getReferenceProps: T,
      getFloatingProps: $,
      registerOpenSub: w
    },
    children: /* @__PURE__ */ l.jsx(me, {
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
It.extend = (e) => e;
It.displayName = "@mantine/core/MenuSub";
It.Target = ci;
It.Dropdown = Qo;
It.Item = er;
const nu = { refProp: "ref" };
function li(e) {
  const { children: t, refProp: n, ...o } = Z("MenuTarget", nu, e), r = Gt(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = we(), i = r.props, a = ne(i.onClick, () => {
    s.trigger === "click" ? s.toggleDropdown() : s.trigger === "click-hover" && (s.setOpenedViaClick(!0), s.opened || s.openDropdown());
  }), c = ne(i.onMouseEnter, () => (s.trigger === "hover" || s.trigger === "click-hover") && s.openDropdown()), u = ne(i.onMouseLeave, () => {
    (s.trigger === "hover" || s.trigger === "click-hover" && !s.openedViaClick) && s.closeDropdown();
  });
  return /* @__PURE__ */ l.jsx(me.Target, {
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
li.displayName = "@mantine/core/MenuTarget";
const ou = {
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
}, J = fe((e) => {
  const t = Z("Menu", ou, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: i, trapFocus: a, onChange: c, closeOnItemClick: u, loop: f, closeOnEscape: m, trigger: d, openDelay: h, closeDelay: b, classNames: g, styles: y, unstyled: v, variant: w, vars: E, menuItemTabIndex: x, keepMounted: j, withInitialFocusPlaceholder: S, attributes: k, onExitTransitionEnd: T, alignItemsLabels: $, checkIcon: N, ...O } = t, z = ct({
    name: "Menu",
    classes: Ne,
    props: t,
    classNames: g,
    styles: y,
    unstyled: v,
    attributes: k
  }), [L, R] = Dt({
    value: s,
    defaultValue: i,
    finalValue: !1,
    onChange: c
  }), [_, F] = p.useState(!1), P = () => {
    R(!1), F(!1), L && r?.();
  }, C = () => {
    R(!0), !L && o?.();
  }, I = () => {
    L ? P() : C();
  }, { openDropdown: D, closeDropdown: X } = Ll({
    open: C,
    close: P,
    closeDelay: b,
    openDelay: h
  }), B = p.useRef(null), K = p.useCallback((ye) => {
    const he = B.current;
    return he && he !== ye && he(), B.current = ye, () => {
      B.current === ye && (B.current = null);
    };
  }, []), se = p.useRef(0), [V, q] = p.useState(!1), oe = p.useCallback(() => (se.current += 1, se.current === 1 && q(!0), () => {
    se.current -= 1, se.current === 0 && q(!1);
  }), []), Y = p.useRef(null), W = () => {
    Y.current?.(), T?.();
  }, re = (ye) => Ma("[data-menu-item]", "[data-menu-dropdown]", ye), { resolvedClassNames: ae, resolvedStyles: Q } = ko({
    classNames: g,
    styles: y,
    props: t
  });
  return /* @__PURE__ */ l.jsx(Gl, {
    value: {
      getStyles: z,
      opened: L,
      toggleDropdown: I,
      getItemIndex: re,
      openedViaClick: _,
      setOpenedViaClick: F,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? P : X,
      openDropdown: d === "click" ? C : D,
      closeDropdownImmediately: P,
      loop: f,
      trigger: d,
      unstyled: v,
      menuItemTabIndex: x,
      withInitialFocusPlaceholder: S,
      registerOpenSub: K,
      hasSearch: V,
      registerSearch: oe,
      searchExitClearRef: Y,
      alignItemsLabels: $,
      checkIcon: N
    },
    children: /* @__PURE__ */ l.jsx(me, {
      returnFocus: !0,
      ...O,
      opened: L,
      onChange: I,
      defaultOpened: i,
      trapFocus: j ? !1 : a,
      closeOnEscape: m,
      __staticSelector: "Menu",
      classNames: ae,
      styles: Q,
      unstyled: v,
      variant: w,
      keepMounted: j,
      onExitTransitionEnd: W,
      children: n
    })
  });
});
J.displayName = "@mantine/core/Menu";
J.classes = Ne;
J.Item = Yo;
J.Label = Xo;
J.Dropdown = qo;
J.Target = li;
J.Divider = Go;
J.Search = Zo;
J.Sub = It;
J.CheckboxItem = Wo;
J.CheckboxGroup = ni;
J.RadioItem = Jo;
J.RadioGroup = ai;
J.ContextMenu = ri;
const [ru, su] = To("Dropzone component was not found in tree");
function tr(e) {
  const t = (n) => {
    const { children: o, ...r } = Z(`Dropzone${gr(e)}`, {}, n), s = su(), i = Ao(o) ? o : /* @__PURE__ */ l.jsx("span", { children: o });
    return s[e] ? p.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${gr(e)}`, t;
}
const iu = tr("accept"), au = tr("reject"), cu = tr("idle");
var zt = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const ui = /* @__PURE__ */ new Map([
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
var lu = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function pt(e, t, n) {
  const o = e, { webkitRelativePath: r } = e, s = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof o.path != "string" && Hr(o, "path", s), n !== void 0 && Object.defineProperty(o, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Hr(o, "relativePath", s), o;
}
function uu(e, t = ui) {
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
function Hr(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const du = [".DS_Store", "Thumbs.db"];
async function fu(e, { mimeTypes: t = ui } = {}) {
  return (await pu(e)).map((n) => n instanceof File ? uu(n, t) : n);
}
async function pu(e) {
  return Bt(e) && di(e.dataTransfer) ? yu(e.dataTransfer, e.type) : mu(e) ? vu(e.clipboardData) : hu(e) ? gu(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? bu(e) : [];
}
function di(e) {
  return Bt(e);
}
function mu(e) {
  return Bt(e) && di(e.clipboardData);
}
function hu(e) {
  return Bt(e) && Bt(e.target);
}
function Bt(e) {
  return typeof e == "object" && e !== null;
}
function gu(e) {
  return gn(e.target.files).map((t) => pt(t));
}
async function bu(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => pt(t));
}
async function yu(e, t) {
  const n = gn(e.items).filter((o) => o.kind === "file");
  return t !== "drop" ? n : fi(pi(await Promise.all(n.map(wu))));
}
function vu(e) {
  const t = gn(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return fi((t.length > 0 ? t : gn(e.files)).map((n) => pt(n)));
}
function fi(e) {
  return e.filter((t) => du.indexOf(t.name) === -1);
}
function gn(e) {
  return e === null ? [] : Array.from(e);
}
async function wu(e) {
  if (typeof e.webkitGetAsEntry != "function") return Vr(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await mi(e);
    return n?.kind === "directory" ? hi(n, `/${n.name}`) : gi(t);
  }
  return Vr(e, t);
}
function pi(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...pi(n)) : t.push(n);
  return t;
}
async function Vr(e, t) {
  const n = e.getAsFile(), o = await mi(e);
  if (o != null) {
    const r = n ?? await o.getFile();
    return r.handle = o, pt(r);
  }
  if (!n) throw new lu(e);
  return pt(n, t?.fullPath ?? void 0);
}
async function mi(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function hi(e, t) {
  const n = [];
  for await (const o of e.values()) {
    const r = `${t}/${o.name}`;
    if (o.kind === "directory") n.push(...await hi(o, r));
    else {
      const s = await o.getFile();
      n.push(pt(s, r, o));
    }
  }
  return n;
}
async function xu(e) {
  return e.isDirectory ? gi(e) : Eu(e);
}
function gi(e) {
  const t = e.createReader();
  return new Promise((n, o) => {
    const r = [];
    function s() {
      t.readEntries(async (i) => {
        if (i.length) {
          const a = Promise.all(i.map(xu));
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
async function Eu(e) {
  return new Promise((t, n) => {
    e.file((o) => {
      t(pt(o, e.fullPath));
    }, (o) => {
      n(o);
    });
  });
}
function Xn(e, t) {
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
const Ru = typeof Xn == "function" ? Xn : Xn.default, Cu = "file-invalid-type", Su = "file-too-large", ju = "file-too-small", Pu = "too-many-files";
function Mu(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Cu,
    message: `File type must be ${n}`
  };
}
const Kr = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function bi(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < Kr.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${Kr[n]}`;
}
function Wr(e) {
  return {
    code: Su,
    message: `File is larger than ${bi(e)}`
  };
}
function Gr(e) {
  return {
    code: ju,
    message: `File is smaller than ${bi(e)}`
  };
}
const yi = {
  code: Pu,
  message: "Too many files"
};
function ku(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function vi(e, t) {
  const n = e.type === "application/x-moz-file" || Ru(e, t ?? "") || ku(e);
  return [n, n ? null : Mu(t)];
}
function wi(e, t, n) {
  if (Ce(e.size))
    if (Ce(t) && Ce(n)) {
      if (e.size > n) return [!1, Wr(n)];
      if (e.size < t) return [!1, Gr(t)];
    } else {
      if (Ce(t) && e.size < t) return [!1, Gr(t)];
      if (Ce(n) && e.size > n) return [!1, Wr(n)];
    }
  return [!0, null];
}
function Ce(e) {
  return e != null;
}
function Du(e) {
  return e != null && typeof e.then == "function";
}
function Au({ files: e, accept: t, minSize: n, maxSize: o, multiple: r, maxFiles: s = 0, validator: i, getErrorMessage: a }) {
  const c = [], u = [], f = (d, h) => a && typeof File < "u" && h instanceof File ? {
    ...d,
    message: a(d, h)
  } : d;
  e.forEach((d) => {
    const [h, b] = vi(d, t), [g, y] = wi(d, n, o);
    h && g ? c.push(d) : u.push({
      file: d,
      errors: [b, y].filter((v) => v != null).map((v) => f(v, d))
    });
  });
  const m = r ? s >= 1 ? s : Number.POSITIVE_INFINITY : 1;
  return c.length > m && c.slice(m).forEach((d) => {
    u.push({
      file: d,
      errors: [f(yi, d)]
    });
  }), u.length > 0 ? {
    verdict: "reject",
    rejections: u
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: u
  };
}
function Ft(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function wt(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Tu) : !!e.target && !!e.target.files;
}
function Tu(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function qr(e) {
  e.preventDefault();
}
function Iu(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function Nu(e) {
  return e.indexOf("Edge/") !== -1;
}
function Ou(e = window.navigator.userAgent) {
  return Iu(e) || Nu(e);
}
function Pe(...e) {
  return (t, ...n) => e.some((o) => (!Ft(t) && o && o(t, ...n), Ft(t)));
}
function Lu() {
  return "showOpenFilePicker" in window;
}
function Ut(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function xi(e) {
  if (Ce(e))
    return Array.isArray(e) ? e.filter((t) => Ce(t) && Ce(t.accept)) : [{ accept: e }];
}
function Fu(e) {
  const t = [], n = Object.keys(e);
  for (const o of Object.values(e)) for (const r of Ut(o)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function $u(e) {
  const t = xi(e);
  if (!Ce(t)) return;
  const n = {};
  for (const o of t) for (const [r, s] of Object.entries(o.accept)) {
    const i = n[r] ?? (n[r] = []);
    for (const a of Ut(s)) i.includes(a) || i.push(a);
  }
  return n;
}
function _u(e) {
  const t = xi(e);
  if (!Ce(t)) return;
  const n = t.map((o) => {
    const r = Object.entries(o.accept).filter(([s, i]) => {
      let a = !0;
      return Ei(s) || (console.warn(`Skipped "${s}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), a = !1), (!(Array.isArray(i) || typeof i == "string") || !Ut(i).every(ao)) && (console.warn(`Skipped "${s}" because an invalid file extension was provided.`), a = !1), a;
    }).reduce((s, [i, a]) => (s[i] = Ut(a), s), {});
    return {
      description: Ce(o.description) && o.description !== "" ? o.description : Fu(r),
      accept: r
    };
  }).filter((o) => Object.keys(o.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Yr(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (Ce(e)) return Object.entries(e).reduce((n, [o, r]) => {
    const s = Ut(r);
    return t && Hu(o) && s.some(ao) ? n.push(...s) : n.push(o, ...s), n;
  }, []).filter((n) => Ei(n) || ao(n)).join(",");
}
function zu(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function Bu(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function Uu(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Ei(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function Hu(e) {
  return e.endsWith("/*");
}
function ao(e) {
  return /^.*\.[\w]+$/.test(e);
}
const Vu = p.forwardRef(({ children: e, ...t }, n) => {
  const { open: o, ...r } = Ri(t);
  return p.useImperativeHandle(n, () => ({ open: o }), [o]), /* @__PURE__ */ l.jsx(l.Fragment, { children: e?.({
    ...r,
    open: o
  }) });
});
Vu.displayName = "Dropzone";
const co = {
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
function Ri(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: o = fu, maxSize: r = Number.POSITIVE_INFINITY, minSize: s = 0, multiple: i = !0, maxFiles: a = 0, onDragEnter: c, onDragLeave: u, onDragOver: f, onDrop: m, onDropAccepted: d, onDropRejected: h, onFileDialogCancel: b, onFileDialogOpen: g, useFsAccessApi: y = !1, autoFocus: v = !1, preventDropOnDocument: w = !0, noClick: E = !1, noKeyboard: x = !1, noDrag: j = !1, noDragEventsBubbling: S = !1, noPaste: k = !1, onError: T, validator: $, getErrorMessage: N } = e, O = p.useMemo(() => $u(t), [t]), z = p.useMemo(() => Yr(O), [O]), L = p.useMemo(() => Yr(O, { omitWildcardMimeTypesWithExtensions: !0 }), [O]), R = p.useMemo(() => _u(t), [t]), _ = p.useMemo(() => typeof g == "function" ? g : Xr, [g]), F = p.useMemo(() => typeof b == "function" ? b : Xr, [b]), P = p.useRef(null), C = p.useRef(null), [I, D] = p.useReducer(Ku, co), { isFocused: X, isFileDialogActive: B } = I, K = p.useRef(B);
  K.current = B;
  const se = p.useRef(null), V = p.useCallback(() => {
    se.current?.abort();
    const M = new AbortController();
    return se.current = M, D({
      type: "setProcessing",
      isProcessing: !0
    }), M.signal;
  }, []), q = p.useCallback((M) => {
    M.aborted || D({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), oe = p.useRef(typeof window < "u" && window.isSecureContext && y && Lu()), Y = () => {
    !oe.current && B && setTimeout(() => {
      if (C.current) {
        const { files: M } = C.current;
        M?.length || (D({ type: "closeDialog" }), F());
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
  const W = p.useRef([]), re = p.useRef([]), ae = (M) => {
    P.current && M.target && P.current.contains(M.target) && M.defaultPrevented || (M.preventDefault(), W.current = []);
  };
  p.useEffect(() => (w && (document.addEventListener("dragover", qr, !1), document.addEventListener("drop", ae, !1)), () => {
    w && (document.removeEventListener("dragover", qr), document.removeEventListener("drop", ae));
  }), [P, w]), p.useEffect(() => {
    const M = (Oe) => {
      Oe.target && (re.current = [...re.current, Oe.target]), wt(Oe) && D({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, U = (Oe) => {
      re.current = re.current.filter((tt) => tt !== Oe.target && tt !== null), !(re.current.length > 0) && D({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, H = () => {
      re.current = [], D({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, je = () => {
      re.current = [], D({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", M, !1), document.addEventListener("dragleave", U, !1), document.addEventListener("dragend", H, !1), document.addEventListener("drop", je, !1), () => {
      document.removeEventListener("dragenter", M), document.removeEventListener("dragleave", U), document.removeEventListener("dragend", H), document.removeEventListener("drop", je);
    };
  }, [P]), p.useEffect(() => (!n && v && P.current && P.current.focus(), () => {
  }), [
    P,
    v,
    n
  ]);
  const Q = p.useCallback((M) => {
    T ? T(M) : console.error(M);
  }, [T]), ye = p.useCallback((M) => {
    M.preventDefault(), M.persist?.(), lt(M), !K.current && (W.current = [...W.current, M.target], wt(M) && Promise.resolve(o(M)).then((U) => {
      if (Ft(M) && !S) return;
      const H = U.length > 0 ? Au({
        files: U,
        accept: z,
        minSize: s,
        maxSize: r,
        multiple: i,
        maxFiles: a,
        validator: $,
        getErrorMessage: N
      }) : null;
      D({
        isDragAccept: H?.verdict === "accept",
        isDragReject: H?.verdict === "reject",
        isDragUnknown: H?.verdict === "unknown",
        isDragActive: !0,
        dragFileRejections: H?.rejections ?? [],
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
  ]), he = p.useCallback((M) => {
    if (M.preventDefault(), M.persist?.(), lt(M), K.current) return !1;
    const U = wt(M);
    if (U && M.dataTransfer) try {
      M.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return U && f && f(M), !1;
  }, [f, S]), Ze = p.useCallback((M) => {
    M.preventDefault(), M.persist?.(), lt(M);
    const U = W.current.filter((je) => P.current?.contains(je)), H = U.indexOf(M.target);
    H !== -1 && U.splice(H, 1), W.current = U, !(U.length > 0) && (D({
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
  ]), Ee = p.useCallback(async (M, U, H) => {
    const je = (ce, ge) => N ? {
      ...ce,
      message: N(ce, ge)
    } : ce, Oe = (ce) => {
      const ge = [], Le = [];
      ce.forEach(({ file: Fe, accepted: ua, acceptError: da, sizeMatch: fa, sizeError: pa, customErrors: Ln }) => {
        if (ua && fa && !Ln) ge.push(Fe);
        else {
          let Fn = [da, pa];
          Ln && (Fn = Fn.concat(Ln)), Le.push({
            file: Fe,
            errors: Fn.filter(($n) => $n != null).map(($n) => je($n, Fe))
          });
        }
      });
      const yt = i ? a >= 1 ? a : Number.POSITIVE_INFINITY : 1;
      ge.length > yt && ge.splice(yt).forEach((Fe) => {
        Le.push({
          file: Fe,
          errors: [je(yi, Fe)]
        });
      }), D({
        acceptedFiles: ge,
        fileRejections: Le,
        type: "setFiles"
      }), m && m(ge, Le, U), Le.length > 0 && h && h(Le, U), ge.length > 0 && d && d(ge, U);
    }, tt = M.map((ce) => {
      const [ge, Le] = vi(ce, L), [yt, Fe] = wi(ce, s, r);
      return {
        file: ce,
        accepted: ge,
        acceptError: Le,
        sizeMatch: yt,
        sizeError: Fe,
        customErrors: $ ? $(ce) : null
      };
    });
    if (!tt.some(({ customErrors: ce }) => Du(ce))) {
      Oe(tt);
      return;
    }
    let Qt;
    try {
      Qt = await Promise.all(tt.map(async ({ customErrors: ce, ...ge }) => ({
        ...ge,
        customErrors: await ce
      })));
    } catch (ce) {
      H.aborted || (q(H), Q(ce));
      return;
    }
    H.aborted || Oe(Qt);
  }, [
    D,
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
  ]), Qe = p.useCallback((M) => {
    if (M.preventDefault(), M.persist?.(), lt(M), W.current = [], !(K.current && M.dataTransfer) && (D({ type: "reset" }), wt(M))) {
      const U = V();
      Promise.resolve(o(M)).then((H) => {
        if (!U.aborted) {
          if (Ft(M) && !S) {
            q(U);
            return;
          }
          return Ee(H, M, U);
        }
      }).catch((H) => {
        U.aborted || (q(U), Q(H));
      });
    }
  }, [
    o,
    Ee,
    Q,
    S,
    V,
    q
  ]), gt = p.useCallback((M) => {
    if (!wt(M)) return;
    M.preventDefault(), M.persist?.(), lt(M);
    const U = V();
    Promise.resolve(o(M)).then((H) => {
      if (!U.aborted) {
        if (Ft(M) && !S) {
          q(U);
          return;
        }
        return Ee(H, M, U);
      }
    }).catch((H) => {
      U.aborted || (q(U), Q(H));
    });
  }, [
    o,
    Ee,
    Q,
    S,
    V,
    q
  ]), et = p.useCallback(() => {
    if (oe.current) {
      D({ type: "openDialog" }), _();
      const M = {
        multiple: i,
        types: R
      };
      let U;
      window.showOpenFilePicker(M).then((H) => (U = V(), o(H))).then((H) => {
        if (D({ type: "closeDialog" }), !U.aborted)
          return Ee(H, null, U);
      }).catch((H) => {
        U && q(U), zu(H) ? (F(H), D({ type: "closeDialog" })) : Bu(H) || Uu(H) ? (oe.current = !1, C.current ? (C.current.value = "", C.current.click()) : Q(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : Q(H);
      });
      return;
    }
    C.current && (D({ type: "openDialog" }), _(), C.current.value = "", C.current.click());
  }, [
    D,
    _,
    F,
    y,
    Ee,
    Q,
    R,
    i,
    V,
    q
  ]), Xt = p.useCallback((M) => {
    P.current?.isEqualNode(M.target) && (M.key === " " || M.key === "Enter" || M.keyCode === 32 || M.keyCode === 13) && (M.preventDefault(), et());
  }, [P, et]), Jt = p.useCallback(() => {
    D({ type: "focus" });
  }, []), Zt = p.useCallback(() => {
    D({ type: "blur" });
  }, []), Nt = p.useCallback(() => {
    E || (Ou() ? setTimeout(et, 0) : et());
  }, [E, et]), ee = (M) => n ? null : M, Ot = (M) => x ? null : ee(M), bt = (M) => j ? null : ee(M), On = (M) => k ? null : ee(M), lt = (M) => {
    S && M.stopPropagation();
  }, He = p.useMemo(() => ({ refKey: M = "ref", role: U, onKeyDown: H, onFocus: je, onBlur: Oe, onClick: tt, onDragEnter: Qt, onDragOver: ce, onDragLeave: ge, onDrop: Le, onPaste: yt, ...Fe } = {}) => ({
    onKeyDown: Ot(Pe(H, Xt)),
    onFocus: Ot(Pe(je, Jt)),
    onBlur: Ot(Pe(Oe, Zt)),
    onClick: ee(Pe(tt, Nt)),
    onDragEnter: bt(Pe(Qt, ye)),
    onDragOver: bt(Pe(ce, he)),
    onDragLeave: bt(Pe(ge, Ze)),
    onDrop: bt(Pe(Le, Qe)),
    onPaste: On(Pe(yt, gt)),
    role: typeof U == "string" && U !== "" ? U : "presentation",
    [M]: P,
    ...!n && !x ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Fe
  }), [
    P,
    Xt,
    Jt,
    Zt,
    Nt,
    ye,
    he,
    Ze,
    Qe,
    gt,
    x,
    j,
    k,
    n
  ]), ca = p.useCallback((M) => {
    M.stopPropagation();
  }, []), la = p.useMemo(() => ({ refKey: M = "ref", onChange: U, onClick: H, ...je } = {}) => ({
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
    onChange: ee(Pe(U, Qe)),
    onClick: ee(Pe(H, ca)),
    tabIndex: -1,
    [M]: C,
    ...je
  }), [
    C,
    t,
    i,
    Qe,
    n
  ]);
  return {
    ...I,
    isFocused: X && !n,
    getRootProps: He,
    getInputProps: la,
    rootRef: P,
    inputRef: C,
    open: ee(et)
  };
}
function Ku(e, t) {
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
        ...co,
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
      return { ...co };
    default:
      return e;
  }
}
function Xr() {
}
function Wu(e) {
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
function Gu(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? Wu(n) : n);
}
const qu = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Ci = Kt((e, { radius: t, variant: n, acceptColor: o, rejectColor: r }) => {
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
    "--dropzone-radius": Po(t),
    "--dropzone-accept-color": s.color,
    "--dropzone-accept-bg": s.background,
    "--dropzone-reject-color": i.color,
    "--dropzone-reject-bg": i.background
  } };
}), Xe = fe((e) => {
  const t = Z("Dropzone", qu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, radius: c, disabled: u, loading: f, multiple: m, maxSize: d, accept: h, children: b, onDropAny: g, onDrop: y, onReject: v, openRef: w, name: E, maxFiles: x, autoFocus: j, activateOnClick: S, activateOnDrag: k, dragEventsBubbling: T, activateOnKeyboard: $, onDragEnter: N, onDragLeave: O, onDragOver: z, onFileDialogCancel: L, onFileDialogOpen: R, preventDropOnDocument: _, useFsAccessApi: F, getFilesFromEvent: P, validator: C, rejectColor: I, acceptColor: D, enablePointerEvents: X, loaderProps: B, inputProps: K, mod: se, attributes: V, ...q } = t, oe = ct({
    name: "Dropzone",
    classes: zt,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: V,
    vars: a,
    varsResolver: Ci
  }), { getRootProps: Y, getInputProps: W, isDragAccept: re, isDragReject: ae, isDragActive: Q, open: ye } = Ri({
    onDrop: g,
    onDropAccepted: y,
    onDropRejected: v,
    disabled: u || f,
    accept: Array.isArray(h) ? h.reduce((Qe, gt) => ({
      ...Qe,
      [gt]: []
    }), {}) : h,
    multiple: m,
    maxSize: d,
    maxFiles: x,
    autoFocus: j,
    noClick: !S,
    noDrag: !k,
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
    ...P ? { getFilesFromEvent: Gu(P) } : null
  });
  un(w, ye);
  const he = Q && re, Ze = Q && ae, Ee = !he && !Ze;
  return /* @__PURE__ */ l.jsx(ru, {
    value: {
      accept: he,
      reject: Ze,
      idle: Ee
    },
    children: /* @__PURE__ */ l.jsxs(Ge, {
      ...Y(),
      ...oe("root", { focusable: !0 }),
      ...q,
      mod: [{
        accept: he,
        reject: Ze,
        idle: Ee,
        disabled: u,
        loading: f,
        "activate-on-click": S
      }, se],
      children: [
        /* @__PURE__ */ l.jsx(An, {
          visible: f,
          overlayProps: { radius: c },
          unstyled: i,
          loaderProps: B
        }),
        /* @__PURE__ */ l.jsx("input", {
          ...W(K),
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
Xe.classes = zt;
Xe.varsResolver = Ci;
Xe.displayName = "@mantine/dropzone/Dropzone";
Xe.Accept = iu;
Xe.Idle = cu;
Xe.Reject = au;
const Yu = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: xn("max"),
  withinPortal: !0
}, nr = fe((e) => {
  const t = Z("DropzoneFullScreen", Yu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, active: c, onDrop: u, onReject: f, zIndex: m, withinPortal: d, portalProps: h, attributes: b, mod: g, ...y } = t, v = ct({
    name: "DropzoneFullScreen",
    classes: zt,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: w, resolvedStyles: E } = ko({
    classNames: n,
    styles: s,
    props: t
  }), [x, j] = p.useState(0), [S, { open: k, close: T }] = _a(!1), $ = (O) => {
    O.dataTransfer?.types.includes("Files") && (j((z) => z + 1), k());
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
  }, [c]), /* @__PURE__ */ l.jsx(Mn, {
    ...h,
    withinPortal: d,
    children: /* @__PURE__ */ l.jsx(Ge, {
      ...v("fullScreen", { style: {
        opacity: S ? 1 : 0,
        pointerEvents: S ? "all" : "none",
        zIndex: m
      } }),
      children: /* @__PURE__ */ l.jsx(Xe, {
        activateOnClick: !1,
        ...y,
        classNames: w,
        styles: E,
        unstyled: i,
        className: zt.dropzone,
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
nr.classes = zt;
nr.displayName = "@mantine/dropzone/DropzoneFullScreen";
Xe.FullScreen = nr;
const Xu = Xe;
function Tn() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function Si(e) {
  return e.layers ?? [];
}
function Ju(e) {
  return e.version ?? 0;
}
const ji = /* @__PURE__ */ new WeakMap();
function Mf(e) {
  return ji.get(e) ?? null;
}
function or(e, t) {
  e && t && ji.set(e, t);
}
class ue extends Error {
  code;
  details;
  /** The HTTP status of the answer, when the caller recorded it. */
  status;
  constructor(t, n, o, r = null) {
    super(n), this.name = "ApiError", this.code = t, this.details = o, this.status = r;
  }
}
class Pi extends Error {
  /** The page was read after that, so it shows what the server has. */
  pageRead = !1;
}
async function Mi(e, t) {
  try {
    return await fetch(e, t);
  } catch (n) {
    throw Ii(n) ? n : new Pi(n instanceof Error ? n.message : String(n));
  }
}
let Ht = null;
function kf(e) {
  Ht = e;
}
function ki(e) {
  return !rd(e) || e instanceof ue && e.code === "saveUncertain";
}
let Zu = 0;
const Qu = Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join("");
async function qt(e, t, n, o) {
  const r = `${Qu}-${++Zu}`;
  let s;
  try {
    s = await G(`/api/projects/${encodeURIComponent(e)}/${t}`, {
      method: n,
      headers: { "content-type": "application/json", "x-assemblash-request": r },
      body: JSON.stringify(o)
    });
  } catch (u) {
    throw ki(u) && Ht?.lostWrite(e, r), u;
  }
  const { transaction: i, transactionId: a } = s, c = i ?? a;
  return c && Ht?.wrote(e, c), s;
}
async function G(e, t, n) {
  const o = await Mi(e, t);
  if (o.status === 401)
    throw Tn(), new ue("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, i = null;
    try {
      const a = await o.json();
      a?.error && (r = a.error.code ?? r, s = a.error.message ?? s, i = a.error.details ?? null);
    } catch {
    }
    throw new ue(r, s, i, o.status);
  }
  if (n?.(o), o.status !== 204)
    try {
      return await o.json();
    } catch (r) {
      throw Ii(r) ? r : new Pi(r instanceof Error ? r.message : String(r));
    }
}
async function Df(e = "", t = 200, n = {}) {
  const o = new URLSearchParams({ limit: String(t) });
  e && o.set("query", e), n.sort && o.set("sort", n.sort), n.templatesOnly && o.set("templatesOnly", "true");
  const r = await G(
    `/api/projects?${o.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: r.projects, unreadable: r.unreadable ?? [] };
}
async function Af(e) {
  return G(`/api/projects/${encodeURIComponent(e)}`);
}
function ed(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function Tf(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${ed(e.id)}?view=gallery`;
}
async function If(e, t, n, o, r) {
  return G("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function Nf(e, t) {
  return G(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function Of(e, t) {
  return G(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Lf(e) {
  return G(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
const mt = /* @__PURE__ */ new Map();
function Ff(e, t) {
  t === null ? mt.delete(e) : mt.set(e, t);
}
function $f(e) {
  return mt.get(e) ?? null;
}
function In(e, t) {
  return e ? `${t}${t.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(e)}` : t;
}
function Di(e, t) {
  return e ? { ...t, pageId: e } : t;
}
async function _f(e) {
  let t = null;
  const n = await Yt(
    `/api/projects/${encodeURIComponent(e)}/pages`,
    void 0,
    null,
    (r) => {
      t = r.headers.get("date");
    }
  ), o = Date.parse(t ?? "");
  return n && { ...n, readAt: Number.isNaN(o) ? null : o };
}
async function zf(e, t, n) {
  return qt(e, "pages", "POST", {
    ...t,
    ...n ? { expectedPages: n } : {},
    actor: { kind: "human", name: "reference UI" }
  });
}
function Ai(e, t) {
  const n = lo.get(e);
  if (t && n && t !== n)
    throw new ue("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
}
const lo = /* @__PURE__ */ new Map();
function Bf(e, t) {
  t === null ? lo.delete(e) : lo.set(e, t);
}
async function Jr(e, t) {
  let n = null;
  const o = await G(
    In(t, `/api/projects/${encodeURIComponent(e)}/document`),
    void 0,
    (r) => {
      n = r.headers.get("x-assemblash-revision");
    }
  );
  if (or(o, n), t !== null && o.id !== t)
    throw new ue(
      "pageDocumentMismatch",
      `the document of page ${t} is the document of page ${o.id}`,
      { pageId: t, foundPageId: o.id },
      422
    );
  return o;
}
async function Uf(e, t) {
  try {
    return await Jr(e, t);
  } catch (n) {
    if (t !== null && n instanceof ue && n.code === "noSuchPage") return Jr(e, null);
    throw n;
  }
}
async function Hf(e, t) {
  return (await G(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function Yt(e, t, n, o) {
  const r = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (r.status === 404 || r.status === 405) return n;
  if (r.status === 401)
    throw Tn(), new ue("unauthorized", "this server needs an access token", null);
  if (!r.ok) {
    let s = `http${r.status}`, i = r.statusText, a = null;
    try {
      const c = await r.json();
      s = c?.error?.code ?? s, i = c?.error?.message ?? i, a = c?.error?.details ?? null;
    } catch {
    }
    throw new ue(s, i, a, r.status);
  }
  return o?.(r), await r.json();
}
async function Vf() {
  return Yt("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Kf(e) {
  await Yt("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Wf(e) {
  return (await Yt(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Gf(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return G(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function qf(e, t, n, o, r = !1, s = null) {
  const i = await qt(e, "operations?includeDocument=true", "POST", Di(t, {
    operation: n,
    expectedVersion: o,
    ...s === null ? {} : { expectedRevision: s },
    dryRun: r,
    actor: { kind: "human", name: "reference UI" }
  }));
  return or(i.document, i.revision), i;
}
async function Yf(e, t, n, o, r, s = null) {
  const i = await qt(e, "operation-batches?includeDocument=true", "POST", Di(t, {
    expectedVersion: r,
    ...s === null ? {} : { expectedRevision: s },
    label: n,
    commands: o,
    actor: { kind: "human", name: "reference UI" }
  }));
  return or(i.document, i.revision), i;
}
const Xf = ["bar", "column", "line", "area", "pie", "donut", "scatter"], td = ["chart", "table", "qr"], nd = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function Jf(e, t, n, o, r = null) {
  return Ai(e, t), qt(e, "generated-layers", "POST", {
    ...n,
    centered: !0,
    expectedVersion: o,
    ...r === null ? {} : { expectedRevision: r },
    actor: { kind: "human", name: "reference UI" }
  });
}
async function Zf(e, t, n, o, r, s = null) {
  return Ai(e, t), qt(e, `generated-layers/${encodeURIComponent(n)}`, "PUT", {
    ...o,
    expectedVersion: r,
    ...s === null ? {} : { expectedRevision: s },
    actor: { kind: "human", name: "reference UI" }
  });
}
function Qf(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of td) {
    const o = t[nd[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function ep(e, t, n) {
  return Ti(e, t, n, { expectedTransaction: n });
}
async function tp(e, t, n) {
  return Ti(e, "undo", t, { agentTransaction: t, expectedVersion: n });
}
async function Ti(e, t, n, o) {
  let r;
  try {
    r = await G(`/api/projects/${encodeURIComponent(e)}/${t}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...o })
    });
  } catch (s) {
    throw ki(s) && Ht?.lostStep(e, t, n), s instanceof ue && s.code === "badRequest" ? new ue("editorTooOld", s.message, null, s.status) : s;
  }
  return Ht?.took(e, t, n, r), r;
}
async function np(e, t, n, o = {}) {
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
  return s && o.format !== "pdf" && o.pages === void 0 && o.pageIds === void 0 && (r.pageId = s), G(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function op() {
  const e = await Yt("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function rp(e) {
  return G(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function sp() {
  await G("/api/shutdown", { method: "POST" });
}
async function od() {
  return G("/api/version");
}
async function ip(e) {
  const { version: t } = await od(), n = t.split(/[.+-]/).map(Number);
  for (const [o, r] of e.entries()) {
    const s = n[o] ?? 0;
    if (s > r) return;
    if (!(s >= r)) throw new ue("editorTooOld", `the editor is Assemblash ${t}`, null);
  }
}
async function ap() {
  return G("/api/agent-access");
}
async function cp() {
  return G("/api/agent-sessions");
}
async function lp() {
  return G("/api/activity", { cache: "no-store" });
}
function up(e, t, n, o) {
  return G(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: o,
    redirect: "error"
  });
}
async function dp() {
  return G("/api/update-status");
}
async function fp(e) {
  return G("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function pp(e, t, n) {
  const o = await Mi(
    In(t, `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(n.name)}`),
    {
      method: "POST",
      headers: { "content-type": n.type || "application/octet-stream" },
      body: n
    }
  );
  if (o.status === 401)
    throw Tn(), new ue("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText;
    try {
      const i = await o.json();
      r = i?.error?.code ?? r, s = i?.error?.message ?? s;
    } catch {
    }
    throw new ue(r, s, null);
  }
  return await o.json();
}
const mp = ["fill", "contain", "cover"], hp = 8;
function gp(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function bp(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const yp = [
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
], vp = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function wp(e) {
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
function xp(e) {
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
async function Ep(e) {
  return (await G(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function Rp(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function Cp(e, t) {
  return (await G(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function Sp(e) {
  return G(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function jp(e, t, n = 1, o) {
  return G(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function Pp(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function Mp() {
  return (await G("/api/fonts")).families;
}
function kp(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function Dp() {
  return (await G(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function Ap() {
  const e = await G("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function Tp(e) {
  return G(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Ip(e) {
  return G(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function Np() {
  return G("/api/fonts/catalogue");
}
async function Op(e) {
  return G("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Lp(e, t) {
  return In(mt.get(e), `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`);
}
async function Fp(e, t) {
  return URL.createObjectURL(await Ni(e, t));
}
function Ii(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
function rd(e) {
  return e instanceof ue ? e.status === null ? !0 : e.status < 500 && ![408, 425, 429].includes(e.status) : !1;
}
async function Ni(e, t) {
  return await (await rr(e, t)).blob();
}
async function $p(e, t) {
  const n = await rr(e), o = await n.blob();
  if (t.hash !== void 0 && n.headers.get("x-assemblash-hash") !== t.hash || o.size !== t.bytes)
    throw new ue("exportReplaced", "another export replaced this file before the download", null);
  return o;
}
async function _p(e, t) {
  const n = await rr(e, t);
  return { blob: await n.blob(), revision: n.headers.get("x-assemblash-revision") };
}
async function rr(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw Tn(), new ue("unauthorized", "this server needs an access token", null);
  if (!n.ok) {
    let o = `http${n.status}`, r = n.statusText, s = null;
    try {
      const i = await n.json();
      i?.error && (o = i.error.code ?? o, r = i.error.message ?? r, s = i.error.details ?? null);
    } catch {
    }
    throw new ue(o, r, s, n.status);
  }
  return n;
}
function uo(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode);
  const s = o?.pageId === void 0 ? mt.get(e) : o.pageId;
  return s && r.set("pageId", s), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function zp(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return G(
    In(mt.get(e), `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`)
  );
}
function Oi(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && Oi(r.children ?? [], r.id, n + 1, o);
  return o;
}
function Bp(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function Up(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Zr = 56, Hp = 60, sd = 2, id = 350, Li = 250, Qr = 240, Ke = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), ke = /* @__PURE__ */ new Map(), xe = [], fo = /* @__PURE__ */ new Set(), Nn = /* @__PURE__ */ new Set();
let po = 0, Jn = null, sr = 0, mo = 0, Fi = () => !0, ir = () => !1;
function Vp(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function Kp(e) {
  Fi = e;
}
function Wp(e) {
  ir = e;
}
function Gp(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function qp(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, i = e.transform;
  if (n && i && !i.rotation && i.width >= 0 && i.height >= 0 && i.width + i.height > 0) {
    const c = Math.max(i.width, i.height), u = Math.max(i.width, c / 6, 1), f = Math.max(i.height, c / 6, 1), m = Math.max(0, n.x + i.x - (u - i.width) / 2), d = Math.max(0, n.y + i.y - (f - i.height) / 2), h = Math.min(o, m + u), b = Math.min(r, d + f);
    if (h - m >= 1 && b - d >= 1) {
      const g = (w) => Math.round(w * 100) / 100, y = { x: g(m), y: g(d), w: g(h - m), h: g(b - d) }, v = Math.min(4, Zr / Math.max(y.w, y.h));
      return uo(t.project, t.version, Number(v.toFixed(4)), { ...s, region: y });
    }
  }
  const a = Math.min(1, Zr / Math.max(o, r, 1));
  return uo(t.project, t.version, Number(a.toFixed(4)), s);
}
function es(e) {
  return Ke.get(e)?.image ?? null;
}
function Yp() {
  sr = Date.now() + id, mo += 1;
}
function Xp(e = null) {
  for (const [t, n] of Ke) n.project !== e && Ke.delete(t);
  for (const [t, n] of st) n !== e && st.delete(t);
  for (const [t, n] of ke) n.project !== e && ke.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project !== e && xe.splice(t, 1);
}
async function Jp(e) {
  Nn.add(e);
  for (const [t, n] of Ke) n.project === e && Ke.delete(t);
  for (const [t, n] of st) n === e && st.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project === e && xe.splice(t, 1);
  for (const [t, n] of ke)
    if (n.project === e) {
      ke.delete(t);
      for (const o of n.listeners) o(null);
    }
  await Promise.all([...fo].filter((t) => t.project === e).map((t) => t.done));
}
function Zp(e) {
  Nn.delete(e);
}
function ad(e, t, n, o) {
  if (Nn.has(e) || st.has(t))
    return o(null), () => {
    };
  let r = ke.get(t);
  r || (r = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, ke.set(t, r), xe.push(r)), r.url = n, r.listeners.add(o);
  const s = r;
  return Vt(), () => {
    if (s.listeners.delete(o), s.listeners.size > 0 || ke.get(t) !== s) return;
    ke.delete(t);
    const i = xe.indexOf(s);
    i >= 0 && xe.splice(i, 1);
  };
}
function Vt(e = 0) {
  Jn === null && (Jn = setTimeout(() => {
    Jn = null, cd();
  }, Math.max(e, sr - Date.now(), 0)));
}
function cd() {
  if (xe.length !== 0) {
    if (Date.now() < sr) {
      Vt();
      return;
    }
    if (!Fi() || ir()) {
      Vt(Li);
      return;
    }
    for (; po < sd && xe.length > 0; ) {
      const e = xe.shift();
      ld(e);
    }
  }
}
function ts(e) {
  xe.push(e), Vt(Li);
}
function on(e, t) {
  ke.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function ld(e) {
  const t = Nn.has(e.project) ? null : e.url();
  if (t === null) {
    ke.get(e.key) === e && on(e, null);
    return;
  }
  po += 1;
  const n = mo;
  let o = null, r = !1;
  const s = (async () => {
    try {
      o = await ud(await Ni(t));
    } catch (a) {
      const c = a instanceof ue ? a.status : null;
      r = c !== null && c >= 400 && c < 500;
    }
  })(), i = { project: e.project, done: s };
  if (fo.add(i), await s, fo.delete(i), po -= 1, Vt(), ke.get(e.key) === e)
    if (o !== null) {
      if (mo !== n || ir()) {
        ts(e);
        return;
      }
      Ke.set(e.key, { project: e.project, image: o });
      for (const a of Ke.keys()) {
        if (Ke.size <= Qr) break;
        Ke.delete(a);
      }
      on(e, o);
    } else r ? (st.set(e.key, e.project), st.size > Qr && st.clear(), on(e, null)) : e.retried ? on(e, null) : (e.retried = !0, ts(e));
}
function ud(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
let cn = { project: null, document: null };
const ho = /* @__PURE__ */ new Set();
let $i = null;
function Qp(e, t) {
  if (!(cn.project === e && cn.document === t)) {
    cn = { project: e, document: t };
    for (const n of ho) n();
  }
}
function em(e) {
  $i = e;
}
function dd(e) {
  return ho.add(e), () => ho.delete(e);
}
const fd = 192;
function pd(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Qn(Math.round(e.width))} × ${Qn(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function md(e, t, n) {
  const o = t.canvas;
  for (const r of Si(t)) {
    const s = r;
    if (s.type !== "image" && s.type !== "svg" || s.asset !== n.id || s.visible === !1) continue;
    const i = r.transform;
    if (i.rotation) continue;
    const a = Math.max(0, Math.floor(i.x)), c = Math.max(0, Math.floor(i.y)), u = Math.min(Math.floor(o.width), Math.ceil(i.x + i.width)) - a, f = Math.min(Math.floor(o.height), Math.ceil(i.y + i.height)) - c;
    if (u < 1 || f < 1) continue;
    const m = Math.min(1, fd / Math.max(u, f)), d = uo(e, Ju(t), Number(m.toFixed(4)), {
      only: [r.id],
      region: { x: a, y: c, w: u, h: f },
      encode: "fast"
    }), h = [e, "asset", n.hash, `${o.width}x${o.height}`, JSON.stringify(r)].join(`
`);
    return { url: d, key: h };
  }
  return null;
}
function hd({ project: e, url: t, cacheKey: n, visible: o }) {
  const [r, s] = p.useState(() => es(n) ?? ""), i = p.useRef({ project: e, url: t });
  return i.current = { project: e, url: t }, p.useEffect(() => {
    const a = es(n);
    if (s(a ?? ""), !(a || !o || !i.current.url))
      return ad(
        e,
        n,
        () => i.current.project === e ? i.current.url : null,
        (c) => s(c ?? "")
      );
  }, [n, e, o]), t && r ? /* @__PURE__ */ l.jsx("img", { className: "asset-thumb-image", src: r, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function gd() {
  const e = p.useSyncExternalStore(dd, () => cn);
  Te();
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
    /* @__PURE__ */ l.jsx(Re, { component: "h3", className: "add-group-title", children: A("assets.projectTitle") }),
    i.length === 0 || !r || !s ? /* @__PURE__ */ l.jsx("p", { className: "hint asset-empty", children: A("assets.empty") }) : /* @__PURE__ */ l.jsx("div", { className: "asset-grid", children: i.map((a) => {
      const c = md(r, s, a), u = c?.url ?? null, f = c?.key ?? [r, "asset", a.hash].join(`
`), m = pd(a);
      return /* @__PURE__ */ l.jsxs(
        ie,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": a.id,
          title: m,
          "aria-label": A("assets.insert", { name: m }),
          onClick: () => $i?.(a),
          children: [
            /* @__PURE__ */ l.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${a.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ l.jsx(hd, { project: r, url: u, cacheKey: f, visible: n })
            ] }),
            /* @__PURE__ */ l.jsx("span", { className: "asset-thumb-name", children: m })
          ]
        },
        a.id
      );
    }) })
  ] });
}
const _i = [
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
  { id: "snapOff", label: "shortcuts.snapOff", bindings: [{ keys: "Mod", scope: "canvas" }] },
  { id: "apply", label: "shortcuts.apply", bindings: [{ keys: "Mod+Enter", scope: "text" }] },
  { id: "rename", label: "context.rename", bindings: [{ keys: "F2", scope: "tree" }] },
  { id: "select", label: "shortcuts.select", bindings: [{ keys: "Space", scope: "tree" }, { keys: "Enter", scope: "tree" }] },
  { id: "select.add", label: "shortcuts.add", bindings: ["Mod+Enter", "Shift+Enter", "Mod+Space", "Shift+Space"].map((e) => ({ keys: e, scope: "tree" })) },
  { id: "tabs.focus", label: "shortcuts.tabsFocus", bindings: ["ArrowLeft", "ArrowRight", "Home", "End"].map((e) => ({ keys: e, scope: "tabs" })) },
  { id: "tabs.move", label: "shortcuts.tabsMove", bindings: [{ keys: "Alt+Shift+ArrowLeft", scope: "tabs" }, { keys: "Alt+Shift+ArrowRight", scope: "tabs" }] },
  { id: "tabs.close", label: "shortcuts.tabsClose", bindings: [{ keys: "Delete", scope: "tabs" }] }
], bd = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function yd(e, t) {
  const n = e.split("+"), o = n[n.length - 1] ?? "", r = new Set(n.slice(0, -1).filter((i) => bd.has(i))), s = o.length === 1 && !/[\p{L}\p{N}\s]/u.test(o);
  return t.key.toLowerCase() === (o === "Space" ? " " : o.toLowerCase()) && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && (t.shiftKey === r.has("Shift") || s && !r.has("Shift"));
}
function tm(e, t) {
  const n = _i.find((o) => o.id === e);
  return n ? n.bindings.filter((o) => yd(o.keys, t)).map((o) => o.scope) : [];
}
function vd() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function ar(e) {
  const t = _i.find((n) => n.id === e);
  return zi(t?.bindings[0]?.keys ?? "");
}
function zi(e) {
  return e.replace("Mod", vd() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let Bi = null, Ui = null, xt;
function nm(e, t) {
  Bi = e, Ui = t;
}
const de = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), ns = {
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
}, os = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, go = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, wd = {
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
function xd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Wt,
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
    /* @__PURE__ */ l.jsx(le, { id: "home-button", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Home", "data-i18n-attr": "title:home.button;aria-label:home.button", "aria-label": "Home", children: de("ph-house") })
  ] });
}
function Ed() {
  return Te(), /* @__PURE__ */ l.jsx(
    le,
    {
      id: "command-palette",
      type: "button",
      size: 36,
      variant: "subtle",
      color: "gray",
      className: "icon-button",
      "aria-label": A("commands.title"),
      title: `${A("commands.title")} (${ar("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: de("ph-magnifying-glass")
    }
  );
}
function Rd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ l.jsx(le, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: de("ph-plus") }),
      /* @__PURE__ */ l.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ l.jsxs(ie, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: go, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          de("ph-plus"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ l.jsx(Ed, {}),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ l.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ l.jsxs(ie, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: os, title: "Show history", "data-i18n-attr": "title:history.show", children: [
        de("ph-clock-counter-clockwise"),
        /* @__PURE__ */ l.jsxs("span", { children: [
          /* @__PURE__ */ l.jsx("span", { className: "sr-only", "data-i18n": "history.version", children: "Version" }),
          " ",
          /* @__PURE__ */ l.jsx("span", { id: "version", children: "–" })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx(le, { id: "undo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Undo", "data-i18n-attr": "title:history.undo;aria-label:history.undo", "aria-label": "Undo", children: de("ph-arrow-counter-clockwise") }),
      /* @__PURE__ */ l.jsx(le, { id: "redo", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", disabled: !0, title: "Redo", "data-i18n-attr": "title:history.redo;aria-label:history.redo", "aria-label": "Redo", children: de("ph-arrow-clockwise") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-actions", children: [
      /* @__PURE__ */ l.jsx("span", { id: "agents-indicator-root" }),
      /* @__PURE__ */ l.jsx(le, { id: "settings", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "Settings", "data-i18n-attr": "title:settings.openButton;aria-label:settings.openButton", "aria-label": "Settings", children: de("ph-gear-six") }),
      /* @__PURE__ */ l.jsxs(ie, { id: "export", className: "button button-primary export-button", type: "button", styles: os, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        de("ph-export"),
        /* @__PURE__ */ l.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        de("ph-caret-down")
      ] })
    ] })
  ] });
}
const Cd = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function Sd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    Cd.map((e) => /* @__PURE__ */ l.jsxs(ie, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: ns, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      de(e.icon),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ l.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ l.jsxs(ie, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: ns, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      de("ph-sidebar-simple"),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function jd({ kind: e }) {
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
const Pd = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], Md = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function kd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ l.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ l.jsx(le, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: de("ph-x") })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ l.jsx("div", { className: "add-group text-preset-list", children: Md.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ l.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx(Re, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ l.jsx("div", { className: "shape-row", children: Pd.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ l.jsx(jd, { kind: e.kind }) }),
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ l.jsx(gd, {})
    ] }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsxs(
          Xu,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: wd,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onFileDialogOpen: () => {
              xt = Ui?.();
            },
            onFileDialogCancel: () => {
              xt = void 0;
            },
            onDragEnter: () => {
              xt = void 0;
            },
            onDrop: (e) => {
              const t = xt;
              xt = void 0, e[0] && Bi?.(e[0], t);
            },
            onReject: (e) => {
              xt = void 0;
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = A("uploads.failed", { name: e[0].file.name }));
            },
            children: [
              de("ph-cloud-arrow-up"),
              /* @__PURE__ */ l.jsx("strong", { "data-i18n": "uploads.dropFiles", children: "Drop files here" }),
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "uploads.orBrowse", children: "or browse images and SVG" })
            ]
          }
        ),
        /* @__PURE__ */ l.jsx("div", { id: "upload-feedback", className: "upload-feedback", "aria-live": "polite" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "generated.uploadsHint", children: "Make a chart or a table from CSV, or a QR code from text." }),
        /* @__PURE__ */ l.jsxs(ie, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: go, children: [
          de("ph-chart-bar"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("span", { className: "add-group-mark", children: de("ph-layout") }),
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ l.jsxs(ie, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: go, children: [
        de("ph-arrow-square-out"),
        /* @__PURE__ */ l.jsx("span", { "data-i18n": "templates.openTools", children: "Open template tools" })
      ] })
    ] }) }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-fonts-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "fonts.rendererHint", children: "The families the renderer draws with. Imported files are copied into the workspace font store." }),
      /* @__PURE__ */ l.jsx("div", { id: "fonts-mantine-mount" })
    ] }) })
  ] });
}
function Dd() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), o = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(o instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  _e("chrome-brand", e, /* @__PURE__ */ l.jsx(xd, {})), _e("chrome-header", t, /* @__PURE__ */ l.jsx(Rd, {})), _e("chrome-tools", n, /* @__PURE__ */ l.jsx(Sd, {})), _e("chrome-add", o, /* @__PURE__ */ l.jsx(kd, {}));
}
let cr = { agents: [], polling: !1, project: [], workspace: [] };
const bo = /* @__PURE__ */ new Set();
let Hi;
function om(e) {
  Hi = e;
}
function Ad() {
  return Hi;
}
function Td(e) {
  cr = e;
  for (const t of bo) t();
}
function rm(e) {
  Td({ ...cr, agents: e });
}
function Id(e) {
  return bo.add(e), () => {
    bo.delete(e);
  };
}
function Vi(e) {
  const t = () => cr[e];
  return p.useSyncExternalStore(Id, t, t);
}
function sm() {
  document.getElementById("home-activity-toggle")?.click();
}
let rs;
function Nd(e, t) {
  const n = Oi(Si(e)), o = n.find(({ layer: u }) => u.id === t);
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
function im(e, t, n) {
  const o = document.getElementById("overlay");
  if (!o) return;
  window.clearTimeout(rs);
  const r = () => o.querySelectorAll(".agent-edit, .agent-edit-box").forEach((c) => c.remove());
  if (r(), !e.length) return;
  const s = new Set(e);
  let i = !1;
  function a(c) {
    const u = document.createElement("span");
    if (u.className = "agent-edit", u.setAttribute("aria-hidden", "true"), !i) {
      const f = document.createElement("bdi");
      f.className = "agent-edit-label", f.textContent = t || A("activity.agent"), u.append(f), i = !0;
    }
    c.append(u);
  }
  for (const c of o.querySelectorAll(".layer-hitbox"))
    s.delete(c.dataset.id ?? "") && a(c);
  for (const c of s) {
    const u = Nd(n, c);
    if (!u) continue;
    const f = document.createElement("div");
    f.className = "agent-edit-box", f.dataset.id = c, f.style.left = `${u.x * 100 / n.canvas.width}%`, f.style.top = `${u.y * 100 / n.canvas.height}%`, f.style.width = `${u.width * 100 / n.canvas.width}%`, f.style.height = `${u.height * 100 / n.canvas.height}%`, f.style.transform = `rotate(${u.angle}deg)`, o.append(f), a(f);
  }
  i && (rs = window.setTimeout(r, 3e3));
}
let kt = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: A("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, yo = "ph-check-circle", vo = "save.allChangesSaved";
const wo = /* @__PURE__ */ new Set();
function Je(e) {
  kt = { ...kt, ...e };
  for (const t of wo) t();
}
function Od(e) {
  return wo.add(e), () => {
    wo.delete(e);
  };
}
function lr() {
  return p.useSyncExternalStore(Od, () => kt);
}
function Ld() {
  Te();
  const [e, t] = p.useState({ icon: yo, key: vo });
  return p.useEffect(() => (xo = t, t({ icon: yo, key: vo }), () => {
    xo = null;
  }), []), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, title: A(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("span", { className: "save-text", children: A(e.key) })
  ] });
}
let xo = null;
function Fd({ onConsent: e, onDismiss: t }) {
  Te();
  const n = lr(), o = n.banner, r = Vi("polling");
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "notice-stack", children: [
      /* @__PURE__ */ l.jsxs(
        "section",
        {
          id: "consent-bar",
          className: "notice-bar float-surface",
          hidden: !n.consentVisible,
          "aria-label": A("updates.consentLabel"),
          children: [
            /* @__PURE__ */ l.jsx(Re, { className: "notice-text", children: A("updates.consentQuestion") }),
            /* @__PURE__ */ l.jsxs(va, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(
                ie,
                {
                  id: "consent-notify",
                  className: "button button-primary",
                  type: "button",
                  variant: "filled",
                  onClick: () => e("notify"),
                  children: A("updates.checkButton")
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
                  children: A("updates.dontCheckButton")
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
          "aria-label": A("updates.newVersionLabel"),
          children: [
            /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-circle-up", "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx(Re, { id: "update-banner-text", className: "notice-text", "data-version": o?.version ?? "", children: o?.text ?? "" }),
            o?.notesUrl ? /* @__PURE__ */ l.jsx(hn, { id: "update-banner-link", href: o.notesUrl, target: "_blank", rel: "noopener noreferrer", children: A("updates.releaseNotes") }) : /* @__PURE__ */ l.jsx(hn, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: A("updates.releaseNotes") }),
            /* @__PURE__ */ l.jsx(
              le,
              {
                id: "update-banner-dismiss",
                className: "icon-button",
                type: "button",
                variant: "subtle",
                title: A("updates.dismiss"),
                "aria-label": A("updates.dismissShort"),
                onClick: () => o && t(o.version),
                children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" })
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "status-line", hidden: !n.message && !r, children: [
      r && /* @__PURE__ */ l.jsxs("span", { id: "activity-polling", role: "status", title: A("activity.fallback"), children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }),
        A("activity.polling")
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "status", "data-kind": n.kind, "aria-live": "polite", title: n.message, children: n.message })
    ] })
  ] });
}
function $d() {
  Te();
  const e = lr().agents, t = Vi("agents"), n = t.find((s) => s.tool) ?? t[0], o = e ? Ra("agents.connected", e) : "", r = [A("activity.tab"), o, ...t.map(({ name: s, tool: i }) => i ? `${s} · ${i}` : s)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ l.jsx(
    Wt,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: r,
      "aria-label": r,
      onClick: () => Ad().open(),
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
function _d() {
  Te();
  const e = lr().dimensions;
  return /* @__PURE__ */ l.jsx("span", { id: "document-dimensions", children: e ?? A("projects.noneOpen") });
}
function am(e, t, n) {
  _e(
    "status-chrome",
    e,
    /* @__PURE__ */ l.jsx(Fd, { onConsent: t, onDismiss: n })
  );
}
function cm(e) {
  _e("agent-indicator", e, /* @__PURE__ */ l.jsx($d, {}));
}
function lm(e, t = "info") {
  Je({ message: e, kind: t });
}
function um(e) {
  Je({ kind: e });
}
function dm() {
  return kt.message;
}
function fm() {
  return kt.kind;
}
function pm(e) {
  Je({ dimensions: e });
}
function mm(e) {
  Je({ defaultPack: e });
}
function hm(e) {
  Je({ fontCount: e });
}
function gm(e) {
  Je({ update: e });
}
function bm(e) {
  kt.agents !== e && Je({ agents: e });
}
function ym(e) {
  Je({ consentVisible: e });
}
function vm(e) {
  Je({ banner: e });
}
function wm(e, t) {
  yo = e, vo = t, xo?.({ icon: e, key: t });
}
function zd(e) {
  _e("save-indicator", e, /* @__PURE__ */ l.jsx(Ld, {}));
}
const Eo = /* @__PURE__ */ new Map();
function ur(e) {
  const t = Eo.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function dr(e, t) {
  try {
    window.localStorage.setItem(e, t), Eo.delete(e);
  } catch {
    Eo.set(e, t);
  }
}
const Ki = (e) => `assemblash-layout-v1-${e}`, xm = (e) => ur(Ki(e)), Em = (e, t) => dr(Ki(e), t);
function Wi(e) {
  return e ? e.pages.length > 1 || e.pages.length === 1 && e.pages[0].pageId !== e.root : !1;
}
function Rm(e, t) {
  if (!e || !Wi(e)) return null;
  const n = e.pages.map((o) => o.pageId);
  return t && n.includes(t) ? t : n.includes(e.root) ? e.root : n[0] ?? null;
}
function Cm(e, t) {
  return Wi(e) || e.root !== t ? t : null;
}
function Sm(e, t) {
  if (!e) return 0;
  const n = e.pages.findIndex((o) => o.pageId === (t ?? e.root));
  return n < 0 ? 0 : n;
}
function jm(e, t) {
  const n = e.pages.map((r) => r.pageId), o = n.indexOf(t);
  return o < 0 ? null : n[o + 1] ?? n[o - 1] ?? null;
}
function Pm(e, t, n, o, r) {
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
class Mm {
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
const Gi = "assemblash-active-page-v1";
function qi() {
  try {
    const e = JSON.parse(ur(Gi) ?? "{}");
    if (e && typeof e == "object" && !Array.isArray(e))
      return Object.fromEntries(
        Object.entries(e).filter((t) => typeof t[1] == "string")
      );
  } catch {
  }
  return {};
}
function km(e) {
  return qi()[e] ?? null;
}
function Dm(e, t) {
  const n = qi();
  t === null ? delete n[e] : n[e] = t, dr(Gi, JSON.stringify(n));
}
let Ct = { index: 0, count: 1, busy: !1, open: !1 };
const Ro = /* @__PURE__ */ new Set();
let Yi = null;
function Bd() {
  return Ct;
}
function Am(e) {
  if (!(e.index === Ct.index && e.count === Ct.count && e.busy === Ct.busy && e.open === Ct.open)) {
    Ct = e;
    for (const t of Ro) t();
  }
}
function Ud(e) {
  return Ro.add(e), () => {
    Ro.delete(e);
  };
}
function Tm(e) {
  Yi = e;
}
function Ve(e) {
  Yi?.[e]();
}
const ss = 72, Hd = 76;
function Im(e, t, n, o, r = 0) {
  const s = (m) => r > 0 ? Math.round(m * r) / r : m, i = Math.max(0, e.findIndex((m) => m.pageId === t)), a = (m) => m === i ? n : { width: e[m].width * o, height: e[m].height * o }, c = e.map((m, d) => ({ pageId: m.pageId, index: d, x: 0, y: 0, ...a(d) }));
  for (let m = i + 1; m < c.length; m += 1) {
    const d = c[m - 1];
    c[m].y = s(d.y + d.height + ss);
  }
  for (let m = i - 1; m >= 0; m -= 1)
    c[m].y = s(c[m + 1].y - ss - c[m].height);
  for (const m of c) m.x = s((n.width - m.width) / 2);
  const u = c[c.length - 1], f = (u ? u.y + u.height : n.height) + 20;
  return c.length <= 1 ? { slots: c, extents: { top: 0, bottom: 0, side: 0 }, addY: f } : {
    slots: c,
    addY: f,
    extents: {
      top: Math.max(0, -c[0].y),
      bottom: Math.max(0, u.y + u.height - n.height) + Hd,
      side: Math.max(0, ...c.map((m) => -m.x))
    }
  };
}
const Vd = 200;
class Et extends Error {
  constructor(t, n = null, o = 0) {
    super(t), this.fault = t, this.axis = n, this.size = o, this.name = "GuideProblem";
  }
  fault;
  axis;
  size;
}
const Kd = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Xi(e) {
  if (!e || typeof e != "object") return !1;
  const { axis: t, position: n } = e;
  return (t === "horizontal" || t === "vertical") && typeof n == "number" && Number.isFinite(n);
}
function Nm(e) {
  return Array.isArray(e.guides) ? e.guides.filter(Xi) : [];
}
function is(e) {
  return e.guides !== void 0 && e.guides !== null && !Array.isArray(e.guides);
}
function fr(e, t) {
  return t === "vertical" ? e.width : e.height;
}
function Wd(e, t) {
  return t.position >= 0 && t.position <= fr(e, t.axis);
}
function Gd(e, t) {
  if (e.kind === "clear" && is(t)) return [];
  if (is(t)) throw new Et("unreadable");
  const n = Array.isArray(t.guides) ? [...t.guides] : [], o = (c) => n.findIndex((u) => Kd(u, c));
  if (e.kind === "clear") {
    for (const c of e.guides) {
      const u = o(c);
      u >= 0 && n.splice(u, 1);
    }
    return n;
  }
  if (e.kind === "remove") {
    const c = o(e.guide);
    if (c < 0) throw new Et("gone", e.guide.axis);
    return n.splice(c, 1), n;
  }
  const r = e.kind === "add" ? e.axis : e.guide.axis, s = e.kind === "add" ? n.length : o(e.guide);
  if (s < 0) throw new Et("gone", r);
  const i = e.position + 0, a = fr(t, r);
  if (!(i >= 0 && i <= a)) throw new Et("outside", r, a);
  if (n.some((c, u) => u !== s && Xi(c) && c.axis === r && c.position === i))
    throw new Et("duplicate", r);
  if (e.kind === "add" && n.length >= Vd) throw new Et("tooMany");
  return n[s] = e.kind === "add" ? { axis: r, position: i } : { ...e.guide, position: i }, n;
}
function Om(e, t) {
  return { op: "updateCanvas", guides: Gd(e, t) };
}
const as = 8;
function Lm(e, t, n, o) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const r = (e - t) / n;
  return r < -as / n || r > o + as / n ? null : Math.min(o, Math.max(0, Math.round(r))) + 0;
}
const Ji = ["top", "right", "bottom", "left"], qd = 56, Yd = 5;
function Xd(e) {
  const t = 10 ** Math.floor(Math.log10(e) + 1e-9), n = Math.round(e / t);
  return (n < 2 ? 2 : n < 5 ? 5 : 10) * t;
}
function Zi(e) {
  if (!Number.isFinite(e) || e <= 0) return { major: 100, minor: 10 };
  let t = 1;
  for (; t * e < qd && t < 1e9; ) t = Xd(t);
  const n = [10, 5, 2, 1].find((o) => t % o === 0 && t / o * e >= Yd) ?? 1;
  return { major: t, minor: t / n };
}
function Jd(e, t, n) {
  if (![e, t, n].every(Number.isFinite) || n <= 0 || t <= 0) return [];
  const { major: o, minor: r } = Zi(n), s = Math.round(o / r), i = r * n, a = [], c = Math.floor(-e / (o * n)) * s, u = Math.floor((t - e) / i + 1e-9);
  for (let f = c; f <= u; f += 1) {
    const m = f * r;
    a.push({ value: m + 0, at: e + m * n, major: f % s === 0 });
  }
  return a;
}
function cs(e, t, n, o, r) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const s = Math.max(0, -e / n), i = Math.min(o, (t - e) / n);
  if (s >= i) return null;
  if (r && r.from <= s && r.to >= i && r.to <= o && (r.to - r.from) * n <= 3 * t) return r;
  const a = t / 2 / n;
  return { from: Math.max(0, Math.floor(s - a)), to: Math.min(o, Math.ceil(i + a)) };
}
function ls({ from: e, to: t }, n, o) {
  const r = [];
  if (!Number.isFinite(o) || o <= 0) return r;
  for (let s = Math.max(1, Math.ceil(e / o)); s * o <= t && s * o < n; s += 1) r.push(s * o);
  return r;
}
function Qi(e) {
  const t = Ji.map((n) => e?.[n] ?? 0);
  return t.every((n) => Number.isFinite(n) && n >= 0) && t.some((n) => n > 0);
}
function ea(e) {
  return { top: e.top ?? 0, right: e.right ?? 0, bottom: e.bottom ?? 0, left: e.left ?? 0 };
}
function Zd(e) {
  if (!Qi(e.margins)) return null;
  const t = ea(e.margins);
  return t.left + t.right < e.width && t.top + t.bottom < e.height ? t : null;
}
function Qd(e) {
  return Qi(e.bleed) ? ea(e.bleed) : null;
}
function ef(e) {
  const t = typeof e == "string" ? /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i.exec(e) : null;
  if (!t) return !1;
  const [n, o, r, s] = t.slice(1).map((i) => parseInt(i ?? "ff", 16));
  return s > 127 && 0.299 * n + 0.587 * o + 0.114 * r < 110;
}
function Fm(e) {
  const t = (n) => e ? String(e[n] ?? 0) : "";
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
function $m(e) {
  if (Ji.every((n) => e[n].trim() === "")) return null;
  const t = (n) => Number(e[n].trim() || "0");
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
const ta = "assemblash-overlays-v1", us = { rulers: !1, grid: !1, margins: !0, bleed: !0, guides: !0, snap: !0 };
function tf() {
  try {
    const e = JSON.parse(ur(ta) ?? "{}"), t = e && typeof e == "object" ? e : {}, n = (o) => typeof t[o] == "boolean" ? t[o] : us[o];
    return { rulers: n("rulers"), grid: n("grid"), margins: n("margins"), bleed: n("bleed"), guides: n("guides"), snap: n("snap") };
  } catch {
    return us;
  }
}
let bn = null;
const Co = /* @__PURE__ */ new Set();
function $t() {
  return bn ??= tf(), bn;
}
function nf(e) {
  const t = $t();
  bn = { ...t, [e]: !t[e] }, dr(ta, JSON.stringify(bn));
  for (const n of Co) n();
}
function of(e) {
  return Co.add(e), () => {
    Co.delete(e);
  };
}
const Lt = 20, rf = 6, St = "http://www.w3.org/2000/svg";
class ds {
  constructor(t, n) {
    this.vertical = n, this.svg.setAttribute("class", `ruler ruler-${n ? "left" : "top"}`), this.page.setAttribute("class", "ruler-page"), this.lines.setAttribute("class", "ruler-lines"), this.svg.append(this.page, this.lines), t.append(this.svg);
  }
  vertical;
  svg = document.createElementNS(St, "svg");
  page = document.createElementNS(St, "rect");
  lines = document.createElementNS(St, "path");
  numbers = [];
  draw(t, n, o, r) {
    this.svg.style[this.vertical ? "height" : "width"] = `${o}px`;
    const s = Math.min(o, Math.max(0, t)), i = Math.min(o, Math.max(0, t + r * n));
    this.page.setAttribute(this.vertical ? "y" : "x", String(s)), this.page.setAttribute(this.vertical ? "height" : "width", String(i - s)), this.page.setAttribute(this.vertical ? "width" : "height", String(Lt));
    let a = "", c = 0;
    for (const { value: u, at: f, major: m } of Jd(t, o, n)) {
      const d = Math.round(f * 100) / 100 + 0.5, h = m ? 0 : Lt - 6;
      if (a += this.vertical ? `M${h} ${d}H${Lt}` : `M${d} ${h}V${Lt}`, !m) continue;
      const b = Qn(u);
      if (d + 3 < Lt || d + 3 + b.length * rf > o) continue;
      const g = this.numbers[c] ?? this.addNumber();
      c += 1, g.textContent !== b && (g.textContent = b), g.dataset.value = String(u), g.setAttribute("transform", this.vertical ? `translate(9 ${d + 3}) rotate(-90)` : `translate(${d + 3} 9)`);
    }
    this.lines.setAttribute("d", a);
    for (const u of this.numbers.splice(c)) u.remove();
  }
  addNumber() {
    const t = document.createElementNS(St, "text");
    return this.vertical && t.setAttribute("text-anchor", "end"), this.svg.append(t), this.numbers.push(t), t;
  }
}
function sf(e, t) {
  return `${t.position / fr(e, t.axis) * 100}%`;
}
class _m {
  /** `rulers` lies over the stage viewport. `marks` is a child of the canvas element. */
  constructor(t, n) {
    this.rulers = t, this.marks = n, this.top = new ds(t, !1), this.left = new ds(t, !0), this.grid.setAttribute("class", "page-grid"), this.grid.setAttribute("preserveAspectRatio", "none"), this.gridPath.setAttribute("vector-effect", "non-scaling-stroke"), this.grid.append(this.gridPath), this.margins.className = "page-line page-margins", this.trim.className = "page-line page-trim", this.bleed.className = "page-line page-bleed", this.guides.className = "page-guides", n.append(this.grid, this.bleed, this.trim, this.margins, this.guides);
  }
  rulers;
  marks;
  top;
  left;
  margins = document.createElement("div");
  trim = document.createElement("div");
  bleed = document.createElement("div");
  guides = document.createElement("div");
  grid = document.createElementNS(St, "svg");
  gridPath = document.createElementNS(St, "path");
  shown = null;
  gridShown = null;
  /** Draws the guides. `moving` is the line of a drag, in place of its guide. */
  drawGuides(t, n, o) {
    const r = (s, i) => {
      const a = document.createElement("div");
      return a.className = `page-guide page-guide-${s.axis}${i ? " page-guide-moving" : ""}`, a.dataset.position = String(s.position), a.style[s.axis === "vertical" ? "left" : "top"] = sf(t, s), a;
    };
    this.guides.hidden = !$t().guides && !o, this.guides.replaceChildren(
      ...$t().guides ? n.filter((s) => Wd(t, s)).map((s) => r(s, !1)) : [],
      ...o ? [r(o, !0)] : []
    );
  }
  draw(t, n) {
    const o = $t();
    if (this.rulers.hidden = !o.rulers, o.rulers && (this.top.draw(n.x, n.scale, n.width, t.width), this.left.draw(n.y, n.scale, n.height, t.height)), this.drawGrid(t, n, o.grid), this.shown?.canvas === t && this.shown.switches === o) return;
    this.shown = { canvas: t, switches: o }, this.marks.dataset.paper = ef(t.background) ? "dark" : "light";
    const r = o.margins ? Zd(t) : null, s = o.bleed ? Qd(t) : null;
    this.place(this.margins, t, r, 1), this.place(this.trim, t, s && { top: 0, right: 0, bottom: 0, left: 0 }, 1), this.place(this.bleed, t, s, -1);
  }
  /** Draws the grid again when the step changes or the view leaves the part that has lines. */
  drawGrid(t, n, o) {
    const r = this.gridShown?.canvas === t ? this.gridShown : null, s = o ? cs(n.x, n.width, n.scale, t.width, r?.x ?? null) : null, i = o ? cs(n.y, n.height, n.scale, t.height, r?.y ?? null) : null;
    if (this.grid.toggleAttribute("hidden", !s || !i), !s || !i) return;
    const { major: a } = Zi(n.scale);
    if (r?.x === s && r.y === i && r.major === a) return;
    this.gridShown = { canvas: t, major: a, x: s, y: i };
    const c = s.to - s.from, u = i.to - i.from;
    this.grid.setAttribute("viewBox", `${s.from} ${i.from} ${c} ${u}`), this.grid.style.left = `${s.from / t.width * 100}%`, this.grid.style.top = `${i.from / t.height * 100}%`, this.grid.style.width = `${c / t.width * 100}%`, this.grid.style.height = `${u / t.height * 100}%`, this.grid.dataset.step = String(a), this.gridPath.setAttribute(
      "d",
      ls(s, t.width, a).map((f) => `M${f} ${i.from}V${i.to}`).join("") + ls(i, t.height, a).map((f) => `M${s.from} ${f}H${s.to}`).join("")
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
const pe = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function af() {
  return Te(), /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": A("canvas.label"), children: [
    /* @__PURE__ */ l.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-marks", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("div", { id: "overlay" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-stack" })
  ] }) });
}
let na = !1;
const So = /* @__PURE__ */ new Set();
function zm(e) {
  na = e;
  for (const t of So) t();
}
function cf(e) {
  return So.add(e), () => {
    So.delete(e);
  };
}
function lf() {
  Te();
  const e = p.useSyncExternalStore(Ud, Bd), t = e.index >= e.count - 1, n = e.busy || !e.open, [o, r] = p.useState(e);
  return /* @__PURE__ */ l.jsxs("div", { className: "page-controls", role: "group", "aria-label": A("pages.label"), children: [
    /* @__PURE__ */ l.jsx(
      le,
      {
        id: "page-previous",
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        disabled: n || e.index === 0,
        onClick: () => Ve("previous"),
        title: A("pages.previous"),
        "aria-label": A("pages.previous"),
        children: pe("ph-caret-up")
      }
    ),
    /* @__PURE__ */ l.jsx(
      "span",
      {
        id: "page-indicator",
        className: "page-indicator",
        "aria-live": "polite",
        title: A("pages.shown", { index: e.index + 1, count: e.count }),
        children: A("pages.position", { index: e.index + 1, count: e.count })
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
        onClick: () => Ve("next"),
        title: A("pages.next"),
        "aria-label": A("pages.next"),
        children: pe("ph-caret-down")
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
        onClick: () => Ve("add"),
        title: A("pages.addTitle"),
        leftSection: pe("ph-plus"),
        children: A("pages.add")
      }
    ),
    /* @__PURE__ */ l.jsxs(J, { position: "top-end", shadow: "md", withinPortal: !0, onOpen: () => {
      r(e), Ve("menuOpens");
    }, children: [
      /* @__PURE__ */ l.jsx(J.Target, { children: /* @__PURE__ */ l.jsx(
        le,
        {
          id: "page-menu",
          type: "button",
          size: 36,
          variant: "subtle",
          color: "gray",
          disabled: n,
          title: A("pages.more"),
          "aria-label": A("pages.more"),
          children: pe("ph-dots-three")
        }
      ) }),
      /* @__PURE__ */ l.jsxs(J.Dropdown, { children: [
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: pe("ph-copy"), onClick: () => Ve("duplicate"), children: A("pages.duplicate") }),
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: pe("ph-images"), onClick: () => Ve("addImages"), children: A("pages.addImages") }),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: pe("ph-arrow-up"),
            disabled: o.index === 0,
            onClick: () => Ve("moveUp"),
            children: A("pages.moveUp")
          }
        ),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: pe("ph-arrow-down"),
            disabled: o.index >= o.count - 1,
            onClick: () => Ve("moveDown"),
            children: A("pages.moveDown")
          }
        ),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: pe("ph-trash"),
            color: "red",
            disabled: o.count <= 1,
            onClick: () => Ve("remove"),
            children: A("pages.remove")
          }
        )
      ] })
    ] })
  ] });
}
const uf = [
  { name: "rulers", label: "view.rulers", icon: "ph-ruler" },
  { name: "grid", label: "view.grid", icon: "ph-grid-four" },
  { name: "margins", label: "view.margins", icon: "ph-selection" },
  { name: "bleed", label: "view.bleed", icon: "ph-crop" },
  { name: "guides", label: "view.guides", icon: "ph-line-segments" },
  { name: "snap", label: "view.snap", icon: "ph-magnet" }
];
function df() {
  Te();
  const e = p.useSyncExternalStore(of, $t);
  return /* @__PURE__ */ l.jsxs(J, { id: "view-menu", position: "top-end", shadow: "md", withinPortal: !0, closeOnItemClick: !1, children: [
    /* @__PURE__ */ l.jsx(J.Target, { children: /* @__PURE__ */ l.jsx(
      le,
      {
        type: "button",
        size: 36,
        variant: "subtle",
        color: "gray",
        title: A("view.menu"),
        "aria-label": A("view.menu"),
        children: pe("ph-ruler")
      }
    ) }),
    /* @__PURE__ */ l.jsx(J.Dropdown, { children: uf.map(({ name: t, label: n }) => /* @__PURE__ */ l.jsxs(
      J.Item,
      {
        role: "menuitemcheckbox",
        "aria-checked": e[t],
        "data-overlay": t,
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-check", "aria-hidden": "true", style: { opacity: e[t] ? 1 : 0 } }),
        rightSection: t === "rulers" ? /* @__PURE__ */ l.jsx(Dn, { size: "xs", children: ar("rulers") }) : void 0,
        "aria-label": A(n),
        "aria-describedby": t === "snap" ? "snap-hint" : void 0,
        onClick: () => nf(t),
        children: [
          A(n),
          t === "snap" && /* @__PURE__ */ l.jsx(Re, { id: "snap-hint", size: "xs", c: "dimmed", maw: 250, children: A("view.snapHint", { key: zi("Mod") }) })
        ]
      },
      t
    )) })
  ] });
}
function ff() {
  Te();
  const e = p.useSyncExternalStore(cf, () => na), t = `${A(e ? "panels.showAll" : "panels.hideAll")} (${ar("panels.toggle")})`;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "zoom-controls float-surface", role: "group", "aria-label": A("canvas.zoomLabel"), children: [
      /* @__PURE__ */ l.jsxs(
        ie,
        {
          id: "edit-canvas",
          className: "zoom-document",
          type: "button",
          variant: "subtle",
          color: "gray",
          title: A("editor.canvasSizeBackground"),
          "aria-label": A("editor.canvasSizeBackground"),
          children: [
            pe("ph-frame-corners"),
            /* @__PURE__ */ l.jsx(_d, {})
          ]
        }
      ),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomOut"), "aria-label": A("canvas.zoomOut"), children: pe("ph-minus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-value", type: "button", title: A("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: A("canvas.zoomFit") }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomIn"), "aria-label": A("canvas.zoomIn"), children: pe("ph-plus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-100", type: "button", title: A("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomFitButton"), "aria-label": A("canvas.zoomFitButton"), children: pe("ph-corners-out") }),
      /* @__PURE__ */ l.jsx(df, {}),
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
          children: pe(e ? "ph-eye-slash" : "ph-eye")
        }
      ),
      /* @__PURE__ */ l.jsx(lf, {})
    ] }),
    /* @__PURE__ */ l.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      pe("ph-hand-grabbing"),
      /* @__PURE__ */ l.jsx("span", { children: A("canvas.panHint") })
    ] })
  ] });
}
function pf(e) {
  _e("canvas-surface", e, /* @__PURE__ */ l.jsx(af, {}));
}
function mf(e) {
  _e("canvas-controls", e, /* @__PURE__ */ l.jsx(ff, {}));
}
const hf = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], gf = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let yn = !1, jo = null;
function Bm(e) {
  yn = e, jo?.(e);
}
function Um() {
  return yn;
}
function bf() {
  Te();
  const [e, t] = p.useState(yn);
  return p.useEffect(() => (jo = t, t(yn), () => {
    jo = null;
  }), []), /* @__PURE__ */ l.jsxs(wa, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ l.jsx(Re, { component: "strong", children: A("position.title") }),
      /* @__PURE__ */ l.jsx(le, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: A("position.close"), "aria-label": A("position.close"), children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h3", children: A("position.alignCanvas") }),
      /* @__PURE__ */ l.jsx("div", { className: "anchor-grid", children: hf.map(([n, o, r]) => /* @__PURE__ */ l.jsx(
        le,
        {
          type: "button",
          variant: "default",
          "data-canvas-anchor": n,
          title: A(r),
          "aria-label": A(r),
          children: /* @__PURE__ */ l.jsx("i", { className: `ph ${o}`, "aria-hidden": "true" })
        },
        n
      )) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h3", children: A("position.alignSelection") }),
      /* @__PURE__ */ l.jsx("div", { className: "popover-actions", children: gf.map(([n, o]) => /* @__PURE__ */ l.jsx(ie, { type: "button", variant: "default", "data-layout": n, children: A(o) }, n)) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h3", children: A("position.distribute") }),
      /* @__PURE__ */ l.jsxs("div", { className: "popover-actions two", children: [
        /* @__PURE__ */ l.jsxs(ie, { type: "button", variant: "default", "data-layout": "distribute-horizontal", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          " ",
          A("position.horizontal")
        ] }),
        /* @__PURE__ */ l.jsxs(ie, { type: "button", variant: "default", "data-layout": "distribute-vertical", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-rows", "aria-hidden": "true" }),
          " ",
          A("position.vertical")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h3", children: A("position.size") }),
      /* @__PURE__ */ l.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function yf(e) {
  _e("position-popover", e, /* @__PURE__ */ l.jsx(bf, {}));
}
const oa = document.getElementById("mantine-root");
if (!(oa instanceof HTMLElement)) throw new Error("Missing Mantine root");
const ra = document.getElementById("canvas-surface-root");
if (!(ra instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const sa = document.getElementById("canvas-controls-root");
if (!(sa instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const ia = document.getElementById("position-popover-root");
if (!(ia instanceof HTMLElement)) throw new Error("Missing position popover mount");
xa(oa);
Ea(() => {
  Dd(), pf(ra), mf(sa), yf(ia);
});
const aa = document.getElementById("save-state");
if (!(aa instanceof HTMLElement)) throw new Error("Missing save indicator mount");
zd(aa);
import("./chunk-app.js");
export {
  kp as $,
  qs as A,
  al as B,
  Pf as C,
  ul as D,
  pl as E,
  Vo as F,
  Ar as G,
  Mr as H,
  $s as I,
  Ol as J,
  Fs as K,
  ln as L,
  Da as M,
  ap as N,
  Mn as O,
  me as P,
  ue as Q,
  Xl as R,
  Lp as S,
  Ju as T,
  Pp as U,
  Wi as V,
  uo as W,
  _f as X,
  np as Y,
  $p as Z,
  Ni as _,
  ht as a,
  tm as a$,
  Ap as a0,
  Np as a1,
  Dp as a2,
  Op as a3,
  mm as a4,
  Ip as a5,
  Tp as a6,
  Ad as a7,
  Vi as a8,
  Xf as a9,
  Vp as aA,
  Gp as aB,
  es as aC,
  ad as aD,
  gp as aE,
  qp as aF,
  yp as aG,
  vp as aH,
  Tf as aI,
  Df as aJ,
  Fp as aK,
  J as aL,
  lr as aM,
  xm as aN,
  Em as aO,
  Vf as aP,
  od as aQ,
  um as aR,
  fm as aS,
  dm as aT,
  am as aU,
  cm as aV,
  lm as aW,
  dr as aX,
  rd as aY,
  _p as aZ,
  _m as a_,
  up as aa,
  Ji as ab,
  Fm as ac,
  $m as ad,
  dp as ae,
  Sp as af,
  pp as ag,
  jp as ah,
  Cp as ai,
  ed as aj,
  Lm as ak,
  Vd as al,
  of as am,
  $t as an,
  Nm as ao,
  is as ap,
  nf as aq,
  Wd as ar,
  Zd as as,
  _i as at,
  Dn as au,
  zi as av,
  Oi as aw,
  Si as ax,
  Bp as ay,
  Up as az,
  xf as b,
  Hp as b$,
  om as b0,
  wm as b1,
  hm as b2,
  fp as b3,
  Lt as b4,
  If as b5,
  Um as b6,
  zm as b7,
  ar as b8,
  Mf as b9,
  Ep as bA,
  Gf as bB,
  Ii as bC,
  Hf as bD,
  Af as bE,
  Kf as bF,
  op as bG,
  wp as bH,
  Jp as bI,
  Wf as bJ,
  xp as bK,
  Im as bL,
  Qd as bM,
  Ff as bN,
  ef as bO,
  sf as bP,
  zp as bQ,
  Kp as bR,
  Wp as bS,
  Uf as bT,
  kf as bU,
  Dm as bV,
  Gd as bW,
  zf as bX,
  Tm as bY,
  Yp as bZ,
  Xp as b_,
  qf as ba,
  ur as bb,
  Jr as bc,
  or as bd,
  im as be,
  Et as bf,
  Pi as bg,
  gm as bh,
  ym as bi,
  vm as bj,
  Mm as bk,
  Bf as bl,
  Rm as bm,
  $f as bn,
  km as bo,
  Om as bp,
  Cm as bq,
  Qp as br,
  pm as bs,
  Td as bt,
  Am as bu,
  Sm as bv,
  Zp as bw,
  Qf as bx,
  bp as by,
  hp as bz,
  To as c,
  mp as c0,
  Zf as c1,
  Yf as c2,
  Bm as c3,
  rp as c4,
  Mp as c5,
  ep as c6,
  Pm as c7,
  nm as c8,
  em as c9,
  Jf as ca,
  uf as cb,
  Nf as cc,
  Of as cd,
  Lf as ce,
  Nd as cf,
  tp as cg,
  sm as ch,
  lp as ci,
  cp as cj,
  bm as ck,
  sp as cl,
  rm as cm,
  jm as cn,
  ip as co,
  Rp as cp,
  pd as cq,
  Aa as d,
  Pt as e,
  Io as f,
  xn as g,
  Gt as h,
  Ao as i,
  Ha as j,
  Xs as k,
  un as l,
  $a as m,
  ja as n,
  Ns as o,
  ot as p,
  Ef as q,
  Rf as r,
  cl as s,
  Ml as t,
  qe as u,
  El as v,
  Al as w,
  Sf as x,
  jf as y,
  Cf as z
};
