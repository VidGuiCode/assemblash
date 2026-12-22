import { r as p, p as ls, R as ur, q as us, t as ds, j as l, f as de, u as Z, a as ct, B as Ge, v as gn, c as Ht, w as Co, x as it, y as ia, z as Yn, C as fs, D as So, i as ps, d as kt, e as jo, b as ms, E as aa, T as Re, k as ca, F as bn, L as la, H as Po, U as Vt, I as ua, n as Te, o as ie, m as _e, A as le, G as da, P as fa, s as pa, J as ma } from "./chunk-mantine-root.js";
import { t as A, formatNumber as Xn, formatCount as ha } from "./i18n.js";
function Mo(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== p.Fragment : !1;
}
function ko(e) {
  const t = p.createContext(null);
  return [t, () => {
    const o = p.use(t);
    if (o === null) throw new Error(e);
    return o;
  }];
}
function sn(e, t) {
  let n = e;
  for (; (n = n.parentElement) && !n.matches(t); ) ;
  return n;
}
function dr(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function fr(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function ga(e, t, n) {
  return sn(e, n) === sn(t, n);
}
function Do({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: i }) {
  return (a) => {
    n?.(a);
    const c = Array.from(sn(a.currentTarget, e)?.querySelectorAll(t) || []).filter((b) => ga(a.currentTarget, b, e)), u = c.findIndex((b) => a.currentTarget === b), f = fr(u, c, o), m = dr(u, c, o), d = s === "rtl" ? m : f, h = s === "rtl" ? f : m;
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
        a.stopPropagation(), a.preventDefault(), c[fr(-1, c, !1)]?.focus();
        break;
      case "End":
        a.stopPropagation(), a.preventDefault(), c[dr(c.length, c, !1)]?.focus();
    }
  };
}
const ba = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function yn(e) {
  return ba[e];
}
const ya = () => {
};
function va(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || ya : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ne(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function wa(e, t, n) {
  return n ? Array.from(sn(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function pr(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
const xa = ["mousedown", "touchstart"];
function Ea(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), i = t || xa, a = p.useEffectEvent((u) => {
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
function Ra({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return ls(() => {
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
const Ca = /input|select|textarea|button|object/, hs = "a, input, select, textarea, button, object, [tabindex]";
function Sa(e) {
  return e.style.display === "none";
}
function ja(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (Sa(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function gs(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function Jn(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(gs(e));
  return (Ca.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && ja(e);
}
function bs(e) {
  const t = gs(e);
  return (Number.isNaN(t) || t >= 0) && Jn(e);
}
function Pa(e) {
  return Array.from(e.querySelectorAll(hs)).filter(bs);
}
function Ma(e, t) {
  const n = Pa(e);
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
function ka(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const i = Array.from(r.querySelectorAll(hs));
      s = i.find(bs) || i.find(Jn) || null, !s && Jn(r) && (s = r);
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
      s.key === "Tab" && t.current && Ma(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
function an(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function Da(...e) {
  const t = /* @__PURE__ */ new Map();
  return (n) => {
    if (e.forEach((o) => {
      const r = an(o, n);
      r && t.set(o, r);
    }), t.size > 0) return () => {
      e.forEach((o) => {
        const r = t.get(o);
        r && typeof r == "function" ? r() : an(o, null);
      }), t.clear();
    };
  };
}
function qe(...e) {
  return p.useCallback(Da(...e), e);
}
function Aa(e = !1, t = {}) {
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
const Ta = ["mouse", "touch"], Ia = 10;
function Na(e, t = {}) {
  const { threshold: n = 400, events: o = Ta, cancelOnMove: r = !1, onStart: s, onFinish: i, onCancel: a } = t, c = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), m = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const h = r !== !1, b = r === !0 ? Ia : r === !1 ? 0 : r, g = (E) => {
      !hr(E) && !Zn(E) || (s && s(E), m.current = mr(E), u.current = !0, f.current = window.setTimeout(() => {
        e(E), c.current = !0;
      }, n));
    }, y = (E) => {
      !hr(E) && !Zn(E) || (c.current ? i && i(E) : u.current && a && a(E), c.current = !1, u.current = !1, m.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, v = (E) => {
      if (!h || !u.current || c.current) return;
      const x = mr(E);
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
function mr(e) {
  if (Zn(e)) {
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
function Zn(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function hr(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Oa(e) {
  const t = ur.version;
  return typeof ur.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function Kt(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !Mo(t[0]) ? null : t[0];
}
const La = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function ht() {
  return p.use(La);
}
function vn() {
  return typeof window < "u";
}
function Dt(e) {
  return ys(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ge(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Ye(e) {
  var t;
  return (t = (ys(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ys(e) {
  return vn() ? e instanceof Node || e instanceof ge(e).Node : !1;
}
function te(e) {
  return vn() ? e instanceof Element || e instanceof ge(e).Element : !1;
}
function Ie(e) {
  return vn() ? e instanceof HTMLElement || e instanceof ge(e).HTMLElement : !1;
}
function cn(e) {
  return !vn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ge(e).ShadowRoot;
}
function wn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = De(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function Fa(e) {
  return /^(table|td|th)$/.test(Dt(e));
}
function xn(e) {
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
const $a = /transform|translate|scale|rotate|perspective|filter/, _a = /paint|layout|strict|content/, ut = (e) => !!e && e !== "none";
let Ln;
function Ao(e) {
  const t = te(e) ? De(e) : e;
  return ut(t.transform) || ut(t.translate) || ut(t.scale) || ut(t.rotate) || ut(t.perspective) || !En() && (ut(t.backdropFilter) || ut(t.filter)) || $a.test(t.willChange || "") || _a.test(t.contain || "");
}
function za(e) {
  let t = at(e);
  for (; Ie(t) && !nt(t); ) {
    if (Ao(t))
      return t;
    if (xn(t))
      return null;
    t = at(t);
  }
  return null;
}
function En() {
  return Ln == null && (Ln = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Ln;
}
function nt(e) {
  return /^(html|body|#document)$/.test(Dt(e));
}
function De(e) {
  return ge(e).getComputedStyle(e);
}
function Rn(e) {
  return te(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function at(e) {
  if (Dt(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    cn(e) && e.host || // Fallback.
    Ye(e)
  );
  return cn(t) ? t.host : t;
}
function vs(e) {
  const t = at(e);
  return nt(t) ? (e.ownerDocument || e).body : Ie(t) && wn(t) ? t : vs(t);
}
function ot(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = vs(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), i = ge(r);
  if (s) {
    const a = Qn(i);
    return t.concat(i, i.visualViewport || [], wn(r) ? r : [], a && n ? ot(a) : []);
  } else
    return t.concat(r, ot(r, [], n));
}
function Qn(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const Ba = ["top", "right", "bottom", "left"], Ae = Math.min, Se = Math.max, ln = Math.round, Jt = Math.floor, We = (e) => ({
  x: e,
  y: e
}), Ua = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ws(e, t, n) {
  return Se(e, Ae(t, n));
}
function Be(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Ue(e) {
  return e.split("-")[0];
}
function At(e) {
  return e.split("-")[1];
}
function To(e) {
  return e === "x" ? "y" : "x";
}
function Io(e) {
  return e === "y" ? "height" : "width";
}
function Me(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function No(e) {
  return To(Me(e));
}
function Ha(e, t, n) {
  n === void 0 && (n = !1);
  const o = At(e), r = No(e), s = Io(r);
  let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = un(i)), [i, un(i)];
}
function Va(e) {
  const t = un(e);
  return [eo(e), t, eo(t)];
}
function eo(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const gr = ["left", "right"], br = ["right", "left"], Ka = ["top", "bottom"], Wa = ["bottom", "top"];
function Ga(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? br : gr : t ? gr : br;
    case "left":
    case "right":
      return t ? Ka : Wa;
    default:
      return [];
  }
}
function qa(e, t, n, o) {
  const r = At(e);
  let s = Ga(Ue(e), n === "start", o);
  return r && (s = s.map((i) => i + "-" + r), t && (s = s.concat(s.map(eo)))), s;
}
function un(e) {
  const t = Ue(e);
  return Ua[t] + e.slice(t.length);
}
function Ya(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function Oo(e) {
  return typeof e != "number" ? Ya(e) : {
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
function Xa() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function Ja() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function Za() {
  return /apple/i.test(navigator.vendor);
}
function Qa() {
  return Xa().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function ec() {
  return Ja().includes("jsdom/");
}
const yr = "data-floating-ui-focusable", tc = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function vr(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function $t(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && cn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Et(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Fn(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function nc(e) {
  return e.matches("html,body");
}
function dt(e) {
  return e?.ownerDocument || document;
}
function oc(e) {
  return Ie(e) && e.matches(tc);
}
function rc(e) {
  if (!e || ec()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function sc(e) {
  return e ? e.hasAttribute(yr) ? e : e.querySelector("[" + yr + "]") || e : null;
}
function tn(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...tn(e, r.id, n)]);
}
function ic(e) {
  return "nativeEvent" in e;
}
function to(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var ac = typeof document < "u", cc = function() {
}, ze = ac ? p.useLayoutEffect : cc;
const lc = {
  ...us
};
function Zt(e) {
  const t = p.useRef(e);
  return ze(() => {
    t.current = e;
  }), t;
}
const uc = lc.useInsertionEffect, dc = uc || ((e) => e());
function $e(e) {
  const t = p.useRef(() => {
  });
  return dc(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function wr(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Me(t), i = No(t), a = Io(i), c = Ue(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, m = o.y + o.height / 2 - r.height / 2, d = o[a] / 2 - r[a] / 2;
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
  const b = At(t);
  return b && (h[i] += d * (b === "end" ? 1 : -1) * (n && u ? -1 : 1)), h;
}
async function fc(e, t) {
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
  } = Be(t, e), b = Oo(h), y = a[d ? m === "floating" ? "reference" : "floating" : m], v = rt(await s.getClippingRect({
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
const pc = 50, mc = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: fc
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let u = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: m
  } = wr(u, o, c), d = o, h = 0;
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
    }, S && h < pc && (h++, typeof S == "object" && (S.placement && (d = S.placement), S.rects && (u = S.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : S.rects), {
      x: f,
      y: m
    } = wr(u, d, c)), g = -1);
  }
  return {
    x: f,
    y: m,
    placement: d,
    strategy: r,
    middlewareData: b
  };
}, hc = (e) => ({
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
    const m = Oo(f), d = {
      x: n,
      y: o
    }, h = No(r), b = Io(h), g = await i.getDimensions(u), y = h === "y", v = y ? "top" : "left", w = y ? "bottom" : "right", E = y ? "clientHeight" : "clientWidth", x = s.reference[b] + s.reference[h] - d[h] - s.floating[b], j = d[h] - s.reference[h], S = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
    let k = S ? S[E] : 0;
    (!k || !await (i.isElement == null ? void 0 : i.isElement(S))) && (k = a.floating[E] || s.floating[b]);
    const T = x / 2 - j / 2, $ = k / 2 - g[b] / 2 - 1, N = Ae(m[v], $), O = Ae(m[w], $), z = k - g[b] - O, L = k / 2 - g[b] / 2 + T, R = ws(N, L, z), _ = !c.arrow && At(r) != null && L !== R && s.reference[b] / 2 - (L < N ? N : O) - g[b] / 2 < 0, F = _ ? L < N ? L - N : L - z : 0;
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
}), gc = function(e) {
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
      const v = Ue(r), w = Me(a), E = Ue(a) === a, x = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), j = d || (E || !g ? [un(a)] : Va(a)), S = b !== "none";
      !d && S && j.push(...qa(a, g, b, x));
      const k = [a, ...j], T = await c.detectOverflow(t, y), $ = [];
      let N = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && $.push(T[v]), m) {
        const R = Ha(r, i, x);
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
function xr(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Er(e) {
  return Ba.some((t) => e[t] >= 0);
}
const bc = function(e) {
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
          }), a = xr(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: a,
              referenceHidden: Er(a)
            }
          };
        }
        case "escaped": {
          const i = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), a = xr(i, n.floating);
          return {
            data: {
              escapedOffsets: a,
              escaped: Er(a)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function xs(e) {
  const t = Ae(...e.map((s) => s.left)), n = Ae(...e.map((s) => s.top)), o = Se(...e.map((s) => s.right)), r = Se(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function yc(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => rt(xs(r)));
}
const vc = function(e) {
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
      const m = yc(f), d = rt(xs(f)), h = Oo(a);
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
}, Es = /* @__PURE__ */ new Set(["left", "top"]);
async function wc(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = Ue(n), a = At(n), c = Me(n) === "y", u = Es.has(i) ? -1 : 1, f = s && c ? -1 : 1, m = Be(t, e);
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
const xc = function(e) {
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
      } = t, c = await wc(t, e);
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
}, Ec = function(e) {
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
      }, m = await s.detectOverflow(t, u), d = Me(r), h = To(d);
      let b = f[h], g = f[d];
      const y = (w, E) => ws(E + m[w === "y" ? "top" : "left"], E, E - m[w === "y" ? "bottom" : "right"]);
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
}, Rc = function(e) {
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
      }, h = Me(i), b = To(h);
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
        const j = b === "y" ? "width" : "height", S = Es.has(Ue(i)), k = a.reference[h] - a.floating[j] + (S && ((E = c.offset) == null ? void 0 : E[h]) || 0) + (S ? 0 : w.crossAxis), T = a.reference[h] + a.reference[j] + (S ? 0 : ((x = c.offset) == null ? void 0 : x[h]) || 0) - (S ? w.crossAxis : 0);
        y < k ? y = k : y > T && (y = T);
      }
      return {
        [b]: g,
        [h]: y
      };
    }
  };
}, Cc = function(e) {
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
      } = Be(e, t), c = await r.detectOverflow(t, a), u = Ue(n), f = At(n), m = Me(n) === "y", {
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
function Rs(e) {
  const t = De(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = Ie(e), s = r ? e.offsetWidth : n, i = r ? e.offsetHeight : o, a = ln(n) !== s || ln(o) !== i;
  return a && (n = s, o = i), {
    width: n,
    height: o,
    $: a
  };
}
function Lo(e) {
  return te(e) ? e : e.contextElement;
}
function St(e) {
  const t = Lo(e);
  if (!Ie(t))
    return We(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Rs(t);
  let i = (s ? ln(n.width) : n.width) / o, a = (s ? ln(n.height) : n.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const Sc = /* @__PURE__ */ We(0);
function Cs(e) {
  const t = ge(e);
  return !En() || !t.visualViewport ? Sc : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function jc(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ge(e);
}
function ft(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Lo(e);
  let i = We(1);
  t && (o ? te(o) && (i = St(o)) : i = St(e));
  const a = jc(s, n, o) ? Cs(s) : We(0);
  let c = (r.left + a.x) / i.x, u = (r.top + a.y) / i.y, f = r.width / i.x, m = r.height / i.y;
  if (s && o) {
    const d = ge(s), h = te(o) ? ge(o) : o;
    let b = d, g = Qn(b);
    for (; g && h !== b; ) {
      const y = St(g), v = g.getBoundingClientRect(), w = De(g), E = v.left + (g.clientLeft + parseFloat(w.paddingLeft)) * y.x, x = v.top + (g.clientTop + parseFloat(w.paddingTop)) * y.y;
      c *= y.x, u *= y.y, f *= y.x, m *= y.y, c += E, u += x, b = ge(g), g = Qn(b);
    }
  }
  return rt({
    width: f,
    height: m,
    x: c,
    y: u
  });
}
function Cn(e, t) {
  const n = Rn(e).scrollLeft;
  return t ? t.left + n : ft(Ye(e)).left + n;
}
function Ss(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - Cn(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Pc(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", i = Ye(o), a = t ? xn(t.floating) : !1;
  if (o === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = We(1);
  const f = We(0), m = Ie(o);
  if ((m || !s) && ((Dt(o) !== "body" || wn(i)) && (c = Rn(o)), m)) {
    const h = ft(o);
    u = St(o), f.x = h.x + o.clientLeft, f.y = h.y + o.clientTop;
  }
  const d = i && !m && !s ? Ss(i, c) : We(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - c.scrollTop * u.y + f.y + d.y
  };
}
function Mc(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function kc(e) {
  const t = Rn(e), n = e.ownerDocument.body, o = Se(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = Se(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + Cn(e);
  const i = -t.scrollTop;
  return De(n).direction === "rtl" && (s += Se(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: i
  };
}
const Dc = 25;
function Ac(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ge(e), s = Ye(e), i = r.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, u = 0, f = 0;
  if (i) {
    const d = !En() || t === "fixed";
    o ? d || (u = -i.offsetLeft, f = -i.offsetTop) : (a = i.width, c = i.height, d && (u = i.offsetLeft, f = i.offsetTop));
  }
  if (Cn(s) <= 0) {
    const d = s.ownerDocument, h = d.body, b = getComputedStyle(h), g = d.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, y = Math.abs(s.clientWidth - h.clientWidth - g), v = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? y / 2 : y;
    v <= Dc && (a -= v);
  }
  return {
    width: a,
    height: c,
    x: u,
    y: f
  };
}
function Tc(e, t) {
  const n = ft(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = St(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: u
  };
}
function Rr(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Ac(e, n, t);
  else if (t === "document")
    o = kc(Ye(e));
  else if (te(t))
    o = Tc(t, n);
  else {
    const r = Cs(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return rt(o);
}
function Ic(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = ot(e, [], !1).filter((a) => te(a) && Dt(a) !== "body"), r = null;
  const s = De(e).position === "fixed";
  let i = s ? at(e) : e;
  for (; te(i) && !nt(i); ) {
    const a = De(i), c = Ao(i), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && a.position === "static") ? o = o.filter((m) => m !== i) : r = a, i = at(i);
  }
  return t.set(e, o), o;
}
function Nc(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const i = [...n === "clippingAncestors" ? xn(t) ? [] : Ic(t, this._c) : [].concat(n), o], a = Rr(t, i[0], r);
  let c = a.top, u = a.right, f = a.bottom, m = a.left;
  for (let d = 1; d < i.length; d++) {
    const h = Rr(t, i[d], r);
    c = Se(h.top, c), u = Ae(h.right, u), f = Ae(h.bottom, f), m = Se(h.left, m);
  }
  return {
    width: u - m,
    height: f - c,
    x: m,
    y: c
  };
}
function Oc(e) {
  const {
    width: t,
    height: n
  } = Rs(e);
  return {
    width: t,
    height: n
  };
}
function Lc(e, t, n) {
  const o = Ie(t), r = Ye(t), s = n === "fixed", i = ft(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = We(0);
  if ((o || !s) && ((Dt(t) !== "body" || wn(r)) && (a = Rn(t)), o)) {
    const d = ft(t, !0, s, t);
    c.x = d.x + t.clientLeft, c.y = d.y + t.clientTop;
  }
  !o && r && (c.x = Cn(r));
  const u = r && !o && !s ? Ss(r, a) : We(0), f = i.left + a.scrollLeft - c.x - u.x, m = i.top + a.scrollTop - c.y - u.y;
  return {
    x: f,
    y: m,
    width: i.width,
    height: i.height
  };
}
function $n(e) {
  return De(e).position === "static";
}
function Cr(e, t) {
  if (!Ie(e) || De(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Ye(e) === n && (n = n.ownerDocument.body), n;
}
function js(e, t) {
  const n = ge(e);
  if (xn(e))
    return n;
  if (!Ie(e)) {
    let r = at(e);
    for (; r && !nt(r); ) {
      if (te(r) && !$n(r))
        return r;
      r = at(r);
    }
    return n;
  }
  let o = Cr(e, t);
  for (; o && Fa(o) && $n(o); )
    o = Cr(o, t);
  return o && nt(o) && $n(o) && !Ao(o) ? n : o || za(e) || n;
}
const Fc = async function(e) {
  const t = this.getOffsetParent || js, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: Lc(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function $c(e) {
  return De(e).direction === "rtl";
}
const _c = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Pc,
  getDocumentElement: Ye,
  getClippingRect: Nc,
  getOffsetParent: js,
  getElementRects: Fc,
  getClientRects: Mc,
  getDimensions: Oc,
  getScale: St,
  isElement: te,
  isRTL: $c
};
function Ps(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function zc(e, t, n) {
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
    const v = Jt(b), w = Jt(s.clientWidth - (h + g)), E = Jt(s.clientHeight - (b + y)), x = Jt(h), S = {
      rootMargin: -v + "px " + -w + "px " + -E + "px " + -x + "px",
      threshold: Se(0, Ae(1, m)) || 1
    };
    let k = !0;
    function T($) {
      const N = $[0].intersectionRatio;
      if (!Ps(d, e.getBoundingClientRect()))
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
  const c = ge(e), u = () => a(n);
  return c.addEventListener("resize", u), a(!0), () => {
    c.removeEventListener("resize", u), i();
  };
}
function Sr(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = Lo(e), f = r || s ? [...u ? ot(u) : [], ...t ? ot(t) : []] : [];
  f.forEach((v) => {
    r && v.addEventListener("scroll", n), s && v.addEventListener("resize", n);
  });
  const m = u && a ? zc(u, n, s) : null;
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
    g && !Ps(g, v) && n(), g = v, b = requestAnimationFrame(y);
  }
  return n(), () => {
    var v;
    f.forEach((w) => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), m?.(), (v = h) == null || v.disconnect(), h = null, c && cancelAnimationFrame(b);
  };
}
const Bc = xc, Uc = Ec, Hc = gc, Vc = Cc, Kc = bc, jr = hc, Wc = vc, Gc = Rc, qc = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ..._c,
    ...r.platform,
    _c: o
  };
  return mc(e, t, {
    ...r,
    platform: s
  });
};
var Yc = typeof document < "u", Xc = function() {
}, nn = Yc ? p.useLayoutEffect : Xc;
function dn(e, t) {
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
        if (!dn(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !dn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Ms(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Pr(e, t) {
  const n = Ms(e);
  return Math.round(t * n) / n;
}
function _n(e) {
  const t = p.useRef(e);
  return nn(() => {
    t.current = e;
  }), t;
}
function Jc(e) {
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
  dn(d, o) || h(o);
  const [b, g] = p.useState(null), [y, v] = p.useState(null), w = p.useCallback((C) => {
    C !== S.current && (S.current = C, g(C));
  }, []), E = p.useCallback((C) => {
    C !== k.current && (k.current = C, v(C));
  }, []), x = s || b, j = i || y, S = p.useRef(null), k = p.useRef(null), T = p.useRef(f), $ = c != null, N = _n(c), O = _n(r), z = _n(u), L = p.useCallback(() => {
    if (!S.current || !k.current)
      return;
    const C = {
      placement: t,
      strategy: n,
      middleware: d
    };
    O.current && (C.platform = O.current), qc(S.current, k.current, C).then((I) => {
      const D = {
        ...I,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      R.current && !dn(T.current, D) && (T.current = D, ds.flushSync(() => {
        m(D);
      }));
    });
  }, [d, t, n, O, z]);
  nn(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, m((C) => ({
      ...C,
      isPositioned: !1
    })));
  }, [u]);
  const R = p.useRef(!1);
  nn(() => (R.current = !0, () => {
    R.current = !1;
  }), []), nn(() => {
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
    const I = Pr(F.floating, f.x), D = Pr(F.floating, f.y);
    return a ? {
      ...C,
      transform: "translate(" + I + "px, " + D + "px)",
      ...Ms(F.floating) >= 1.5 && {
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
const Zc = (e) => {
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
      return o && t(o) ? o.current != null ? jr({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? jr({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, Qc = (e, t) => {
  const n = Bc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, el = (e, t) => {
  const n = Uc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, tl = (e, t) => ({
  fn: Gc(e).fn,
  options: [e, t]
}), nl = (e, t) => {
  const n = Hc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, ol = (e, t) => {
  const n = Vc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, rl = (e, t) => {
  const n = Kc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Mr = (e, t) => {
  const n = Wc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, sl = (e, t) => {
  const n = Zc(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function df(e) {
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
const il = "data-floating-ui-focusable", kr = "active", Dr = "selected", al = {
  ...us
};
let Ar = !1, cl = 0;
const Tr = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + cl++
);
function ll() {
  const [e, t] = p.useState(() => Ar ? Tr() : void 0);
  return ze(() => {
    e == null && t(Tr());
  }, []), p.useEffect(() => {
    Ar = !0;
  }, []), e;
}
const ul = al.useId, ks = ul || ll;
function dl() {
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
const fl = /* @__PURE__ */ p.createContext(null), pl = /* @__PURE__ */ p.createContext(null), Fo = () => {
  var e;
  return ((e = p.useContext(fl)) == null ? void 0 : e.id) || null;
}, $o = () => p.useContext(pl);
function _o(e) {
  return "data-floating-ui-" + e;
}
function ye(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const Ir = /* @__PURE__ */ _o("safe-polygon");
function on(e, t, n) {
  if (n && !to(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function zn(e) {
  return typeof e == "function" ? e() : e;
}
function ml(e, t) {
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
  } = t, h = $o(), b = Fo(), g = Zt(u), y = Zt(c), v = Zt(n), w = Zt(m), E = p.useRef(), x = p.useRef(-1), j = p.useRef(), S = p.useRef(-1), k = p.useRef(!0), T = p.useRef(!1), $ = p.useRef(() => {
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
      I || (ye(x), ye(S), k.current = !0, N.current = !1);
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
    const D = on(y.current, "close", E.current);
    D && !j.current ? (ye(x), x.current = window.setTimeout(() => o(!1, P, I), D)) : C && (ye(x), o(!1, P, I));
  }, [y, o]), L = $e(() => {
    $.current(), j.current = void 0;
  }), R = $e(() => {
    if (T.current) {
      const P = dt(i.floating).body;
      P.style.pointerEvents = "", P.removeAttribute(Ir), T.current = !1;
    }
  }), _ = $e(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!a) return;
    function P(B) {
      if (ye(x), k.current = !1, f && !to(E.current) || zn(w.current) > 0 && !on(y.current, "open"))
        return;
      const W = on(y.current, "open", E.current);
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
      (E.current !== "touch" || !$t(i.floating, B.relatedTarget)) && z(B);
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
      ye(x);
    }
    function X(B) {
      _() || z(B, !1);
    }
    if (te(i.domReference)) {
      const B = i.domReference, W = i.floating;
      return n && B.addEventListener("mouseleave", I), d && B.addEventListener("mousemove", P, {
        once: !0
      }), B.addEventListener("mouseenter", P), B.addEventListener("mouseleave", C), W && (W.addEventListener("mouseleave", I), W.addEventListener("mouseenter", D), W.addEventListener("mouseleave", X)), () => {
        n && B.removeEventListener("mouseleave", I), d && B.removeEventListener("mousemove", P), B.removeEventListener("mouseenter", P), B.removeEventListener("mouseleave", C), W && (W.removeEventListener("mouseleave", I), W.removeEventListener("mouseenter", D), W.removeEventListener("mouseleave", X));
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
        D.setAttribute(Ir, "");
        const X = i.domReference, B = h == null || (C = h.nodesRef.current.find((W) => W.id === b)) == null || (C = C.context) == null ? void 0 : C.elements.floating;
        return B && (B.style.pointerEvents = ""), D.style.pointerEvents = "none", X.style.pointerEvents = "auto", I.style.pointerEvents = "auto", () => {
          D.style.pointerEvents = "", X.style.pointerEvents = "", I.style.pointerEvents = "";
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
          nativeEvent: I
        } = C;
        function D() {
          !k.current && !v.current && o(!0, I, "hover");
        }
        f && !to(E.current) || n || zn(w.current) === 0 || N.current && C.movementX ** 2 + C.movementY ** 2 < 2 || (ye(S), E.current === "touch" ? D() : (N.current = !0, S.current = window.setTimeout(D, zn(w.current))));
      }
    };
  }, [f, o, n, v, w]);
  return p.useMemo(() => a ? {
    reference: F
  } : {}, [a, F]);
}
const no = () => {
}, Ds = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: no,
  setState: no,
  isInstantPhase: !1
}), hl = () => p.useContext(Ds);
function ff(e) {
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
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(Ds.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: a
    }), [r, a]),
    children: t
  });
}
function pf(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: i = !0
  } = t, a = s ?? r, c = hl(), {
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
        close: on(m, "close")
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
    i && (f === no || !n || f(a));
  }, [i, n, f, a]), c;
}
function Bn(e, t) {
  if (!e || !t)
    return !1;
  const n = t.getRootNode == null ? void 0 : t.getRootNode();
  if (e.contains(t))
    return !0;
  if (n && cn(n)) {
    let o = t;
    for (; o; ) {
      if (e === o)
        return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function gl(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const bl = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, yl = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, Nr = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function mf(e, t) {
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
  } = t, g = $o(), y = $e(typeof c == "function" ? c : () => !1), v = typeof c == "function" ? y : c, w = p.useRef(!1), {
    escapeKey: E,
    outsidePress: x
  } = Nr(h), {
    escapeKey: j,
    outsidePress: S
  } = Nr(b), k = p.useRef(!1), T = $e((R) => {
    var _;
    if (!n || !i || !a || R.key !== "Escape" || k.current)
      return;
    const F = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, P = g ? tn(g.nodesRef.current, F) : [];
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
    o(!1, ic(R) ? R.nativeEvent : R, "escape-key");
  }), $ = $e((R) => {
    var _;
    const F = () => {
      var P;
      T(R), (P = Et(R)) == null || P.removeEventListener("keydown", F);
    };
    (_ = Et(R)) == null || _.addEventListener("keydown", F);
  }), N = $e((R) => {
    var _;
    const F = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const P = w.current;
    if (w.current = !1, u === "click" && P || F || typeof v == "function" && !v(R))
      return;
    const C = Et(R), I = "[" + _o("inert") + "]", D = dt(r.floating).querySelectorAll(I);
    let X = te(C) ? C : null;
    for (; X && !nt(X); ) {
      const K = at(X);
      if (nt(K) || !te(K))
        break;
      X = K;
    }
    if (D.length && te(C) && !nc(C) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !$t(C, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(D).every((K) => !$t(X, K)))
      return;
    if (Ie(C) && L) {
      const K = nt(C), q = De(C), oe = /auto|scroll/, Y = K || oe.test(q.overflowX), G = K || oe.test(q.overflowY), re = Y && C.clientWidth > 0 && C.scrollWidth > C.clientWidth, ae = G && C.clientHeight > 0 && C.scrollHeight > C.clientHeight, Q = q.direction === "rtl", be = ae && (Q ? R.offsetX <= C.offsetWidth - C.clientWidth : R.offsetX > C.clientWidth), me = re && R.offsetY > C.clientHeight;
      if (be || me)
        return;
    }
    const B = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, W = g && tn(g.nodesRef.current, B).some((K) => {
      var q;
      return Fn(R, (q = K.context) == null ? void 0 : q.elements.floating);
    });
    if (Fn(R, r.floating) || Fn(R, r.domReference) || W)
      return;
    const se = g ? tn(g.nodesRef.current, B) : [];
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
      N(R), (P = Et(R)) == null || P.removeEventListener(u, F);
    };
    (_ = Et(R)) == null || _.addEventListener(u, F);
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
        En() ? 5 : 0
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
      [bl[m]]: (R) => {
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
      [yl[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [T, u, s]);
  return p.useMemo(() => i ? {
    reference: z,
    floating: L
  } : {}, [i, z, L]);
}
function vl(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = ks(), s = p.useRef({}), [i] = p.useState(() => dl()), a = Fo() != null, [c, u] = p.useState(o.reference), f = $e((h, b, g) => {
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
function As(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, i = vl({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), a = r.rootContext || i, c = a.elements, [u, f] = p.useState(null), [m, d] = p.useState(null), b = c?.domReference || u, g = p.useRef(null), y = $o();
  ze(() => {
    b && (g.current = b);
  }, [b]);
  const v = Jc({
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
function Un() {
  return Qa() && Za();
}
function hf(e, t) {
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
      !n && Ie(i.domReference) && i.domReference === vr(dt(i.domReference)) && (u.current = !0);
    }
    function g() {
      m.current = !0;
    }
    function y() {
      m.current = !1;
    }
    return h.addEventListener("blur", b), Un() && (h.addEventListener("keydown", g, !0), h.addEventListener("pointerdown", y, !0)), () => {
      h.removeEventListener("blur", b), Un() && (h.removeEventListener("keydown", g, !0), h.removeEventListener("pointerdown", y, !0));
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
      const b = Et(h.nativeEvent);
      if (c && te(b)) {
        if (Un() && !h.relatedTarget) {
          if (!m.current && !oc(b))
            return;
        } else if (!rc(b))
          return;
      }
      o(!0, h.nativeEvent, "focus");
    },
    onBlur(h) {
      u.current = !1;
      const b = h.relatedTarget, g = h.nativeEvent, y = te(b) && b.hasAttribute(_o("focus-guard")) && b.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var v;
        const w = vr(i.domReference ? i.domReference.ownerDocument : document);
        !b && w === i.domReference || $t((v = s.current.floatingContext) == null ? void 0 : v.refs.floating.current, w) || $t(i.domReference, w) || y || o(!1, g, "focus");
      });
    }
  }), [s, i.domReference, o, c]);
  return p.useMemo(() => a ? {
    reference: d
  } : {}, [a, d]);
}
function Hn(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [kr]: i,
      [Dr]: a,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [il]: ""
    },
    ...s,
    ...t.map((i) => {
      const a = i ? i[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((i, a) => (a && Object.entries(a).forEach((c) => {
      let [u, f] = c;
      if (!(r && [kr, Dr].includes(u)))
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
function wl(e) {
  e === void 0 && (e = []);
  const t = e.map((a) => a?.reference), n = e.map((a) => a?.floating), o = e.map((a) => a?.item), r = p.useCallback(
    (a) => Hn(a, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (a) => Hn(a, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), i = p.useCallback(
    (a) => Hn(a, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: i
  }), [r, s, i]);
}
const xl = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function gf(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: i
  } = e, {
    enabled: a = !0,
    role: c = "dialog"
  } = t, u = ks(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, m = p.useMemo(() => {
    var w;
    return ((w = sc(s.floating)) == null ? void 0 : w.id) || i;
  }, [s.floating, i]), d = (o = xl.get(c)) != null ? o : c, b = Fo() != null, g = p.useMemo(() => d === "tooltip" || c === "label" ? {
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
function Ts(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Ts(e, r.id, n)]);
}
function Or(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let i = 0, a = s - 1; i < s; a = i++) {
    const [c, u] = t[i] || [0, 0], [f, m] = t[a] || [0, 0];
    u >= o != m >= o && n <= (f - c) * (o - u) / (m - u) + c && (r = !r);
  }
  return r;
}
function El(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Rl(e) {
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
        clientY: k
      } = x, T = [S, k], $ = gl(x), N = x.type === "mouseleave", O = Bn(g.floating, $), z = Bn(g.domReference, $), L = g.domReference.getBoundingClientRect(), R = g.floating.getBoundingClientRect(), _ = b.split("-")[0], F = d > R.right - R.width / 2, P = h > R.bottom - R.height / 2, C = El(T, L), I = R.width > L.width, D = R.height > L.height, X = (I ? L : R).left, B = (I ? L : R).right, W = (D ? L : R).top, se = (D ? L : R).bottom;
      if (O && (s = !0, !N))
        return;
      if (z && (s = !1), z && !N) {
        s = !0;
        return;
      }
      if (N && te(x.relatedTarget) && Bn(g.floating, x.relatedTarget) || w && Ts(w.nodesRef.current, v).length)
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
            const re = [I ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], ae = [I ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G + t + 1], Q = [[R.left, F || I ? R.bottom - t : R.top], [R.right, F ? I ? R.bottom - t : R.top : R.bottom - t]];
            return [re, ae, ...Q];
          }
          case "bottom": {
            const re = [I ? Y + t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], ae = [I ? Y - t / 2 : F ? Y + t * 4 : Y - t * 4, G - t], Q = [[R.left, F || I ? R.top + t : R.bottom], [R.right, F ? I ? R.top + t : R.bottom : R.top + t]];
            return [re, ae, ...Q];
          }
          case "left": {
            const re = [Y + t + 1, D ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y + t + 1, D ? G - t / 2 : P ? G + t * 4 : G - t * 4];
            return [...[[P || D ? R.right - t : R.left, R.top], [P ? D ? R.right - t : R.left : R.right - t, R.bottom]], re, ae];
          }
          case "right": {
            const re = [Y - t, D ? G + t / 2 : P ? G + t * 4 : G - t * 4], ae = [Y - t, D ? G - t / 2 : P ? G + t * 4 : G - t * 4], Q = [[P || D ? R.left + t : R.right, R.top], [P ? D ? R.left + t : R.right : R.left + t, R.bottom]];
            return [re, ae, ...Q];
          }
        }
      }
      if (!Or([S, k], K)) {
        if (s && !C)
          return j();
        if (!N && o) {
          const oe = u(x.clientX, x.clientY);
          if (oe !== null && oe < 0.1)
            return j();
        }
        Or([S, k], q([d, h])) ? !s && o && (r.current = window.setTimeout(j, 40)) : j();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
var Is = { root: "m_515a97f8" };
const zo = de((e) => {
  const t = Z("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = ct({
    name: "VisuallyHidden",
    classes: Is,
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
zo.classes = Is;
zo.displayName = "@mantine/core/VisuallyHidden";
function Lr(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Fr(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Cl = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Sl({ position: e, arrowSize: t, dir: n }) {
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
function jl({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: i, dir: a }) {
  if (r === "merge") {
    const d = Sl({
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
    [Cl[c]]: o
  }, m = -t / 2;
  return c === "left" ? {
    ...f,
    ...Lr(u, i, n, r),
    right: m,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...f,
    ...Lr(u, i, n, r),
    left: m,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...f,
    ...Fr(u, s, n, r, a),
    bottom: m,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...f,
    ...Fr(u, s, n, r, a),
    top: m,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Pl({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Ns({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: i, arrowY: a, style: c, ...u }) {
  const { dir: f } = ht();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...jl({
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
Ns.displayName = "@mantine/core/FloatingArrow";
function Os(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function Ml({ open: e, close: t, openDelay: n, closeDelay: o }) {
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
var Ls = { root: "m_9814e45f" };
const kl = { zIndex: yn("modal") }, Fs = Ht((e, { gradient: t, color: n, backgroundOpacity: o, blur: r, radius: s, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || o !== void 0) && ia(n || "#000", o ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${it(r)})` : void 0,
  "--overlay-radius": s === void 0 ? void 0 : Co(s),
  "--overlay-z-index": i?.toString()
} })), jt = gn((e) => {
  const t = Z("Overlay", kl, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, fixed: c, center: u, children: f, radius: m, zIndex: d, gradient: h, blur: b, color: g, backgroundOpacity: y, mod: v, attributes: w, ...E } = t, x = ct({
    name: "Overlay",
    props: t,
    classes: Ls,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: a,
    varsResolver: Fs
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
jt.classes = Ls;
jt.varsResolver = Fs;
jt.displayName = "@mantine/core/Overlay";
function Vn(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let vt = null;
function Dl({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || Vn(n) : e;
  if (t) {
    if (vt) {
      if (document.body.contains(vt)) return vt;
      vt = null;
    }
    const o = document.querySelector("[data-mantine-shared-portal-node]");
    if (o)
      return vt = o, o;
    const r = Vn(n);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), vt = r, r;
  }
  return Vn(n);
}
const Al = { reuseTargetNode: !0 }, $s = de((e) => {
  const { children: t, target: n, reuseTargetNode: o, ref: r, ...s } = Z("Portal", Al, e), [i, a] = p.useState(!1), c = p.useRef(null);
  return Yn(() => (a(!0), c.current = Dl({
    target: n,
    reuseTargetNode: o,
    ...s
  }), an(r, c.current), !n && !o && c.current && document.body.appendChild(c.current), () => {
    !n && !o && c.current && document.body.removeChild(c.current);
  }), [n]), !i || !c.current ? null : ds.createPortal(/* @__PURE__ */ l.jsx(l.Fragment, { children: t }), c.current);
});
$s.displayName = "@mantine/core/Portal";
const Sn = de(({ withinPortal: e = !0, children: t, ...n }) => fs() === "test" || !e ? /* @__PURE__ */ l.jsx(l.Fragment, { children: t }) : /* @__PURE__ */ l.jsx($s, {
  ...n,
  children: t
}));
Sn.displayName = "@mantine/core/OptionalPortal";
const [Tl, jn] = ko("Popover component was not found in the tree");
function _s({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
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
  }), h = Na((b) => {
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
function zs(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("PopoverContextMenu", null, e), r = Kt(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = jn(), i = _s({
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
zs.displayName = "@mantine/core/PopoverContextMenu";
function Bo({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = ka(t), s = qe(r, o), i = Kt(e);
  return i ? p.cloneElement(i, { [n]: s }) : e;
}
function Bs(e) {
  return /* @__PURE__ */ l.jsx(zo, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Bo.displayName = "@mantine/core/FocusTrap";
Bs.displayName = "@mantine/core/FocusTrapInitialFocus";
Bo.InitialFocus = Bs;
var Us = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Uo = de((e) => {
  const t = Z("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: i, variant: a, classNames: c, styles: u, ref: f, ...m } = t, d = jn(), { dir: h } = ht(), b = d.arrowPosition === "merge" && d.withArrow ? Pl({
    position: d.placement,
    dir: h
  }) : void 0, g = Ra({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), y = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, v = qe(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ l.jsx(Sn, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ l.jsx(So, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (w) => /* @__PURE__ */ l.jsx(Bo, {
        active: d.trapFocus && d.opened,
        innerRef: v,
        children: /* @__PURE__ */ l.jsxs(Ge, {
          ...y,
          ...m,
          variant: a,
          onKeyDownCapture: va(() => {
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
          children: [s, /* @__PURE__ */ l.jsx(Ns, {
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
Uo.classes = Us;
Uo.displayName = "@mantine/core/PopoverDropdown";
const Il = {
  refProp: "ref",
  popupType: "dialog"
}, Hs = de((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Z("PopoverTarget", Il, e), i = Kt(t);
  if (!i) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const a = s, c = jn(), u = qe(c.reference, Oa(i), r), f = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, m = i.props;
  return p.cloneElement(i, {
    ...a,
    ...f,
    ...c.targetProps,
    className: ps(c.targetProps.className, a.className, m.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (d) => {
      c.onToggle(), m.onClick?.(d);
    } }
  });
});
Hs.displayName = "@mantine/core/PopoverTarget";
function Nl(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Ol(e, t, n, o) {
  const r = Nl(e.middlewares), s = [Qc(e.offset), rl()];
  if (r.flip && !n) {
    const i = typeof r.flip == "boolean" ? {} : r.flip, a = o ? {
      fallbackStrategy: "initialPlacement",
      ...i
    } : i;
    s.push(nl(a));
  }
  if (r.shift) {
    const i = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(el((a) => {
      const c = a.placement.startsWith("top") || a.placement.startsWith("bottom");
      return {
        limiter: tl(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...i
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Mr() : Mr(r.inline)), s.push(sl({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(ol({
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
function Ll(e) {
  const [t, n] = kt({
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
  }, h = As({
    open: t,
    strategy: e.strategy,
    placement: a ? s ?? e.position : e.position,
    middleware: Ol(e, () => h, a && s !== null, a),
    whileElementsMounted: e.keepMounted ? void 0 : Sr
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const g = h.refs.reference.current, y = h.refs.floating.current;
    if (t && g && y) return Sr(g, y, h.update);
  }, [
    e.keepMounted,
    t,
    h.update,
    h.elements.reference,
    h.elements.floating
  ]), Yn(() => {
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
  return Yn(() => {
    b.current !== h.placement && (b.current = h.placement, e.onPositionChange?.(h.placement));
  }, [h.placement]), ls(() => {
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
const Fl = {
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
  zIndex: yn("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, Vs = Ht((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Co(t),
  "--popover-shadow": aa(n)
} }));
function pe(e) {
  const t = Z("Popover", Fl, e), { children: n, position: o, offset: r, onPositionChange: s, opened: i, transitionProps: a, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: f, middlewares: m, withArrow: d, arrowSize: h, arrowOffset: b, arrowRadius: g, arrowPosition: y, unstyled: v, classNames: w, styles: E, closeOnClickOutside: x, withinPortal: j, portalProps: S, closeOnEscape: k, clickOutsideEvents: T, trapFocus: $, onClose: N, onDismiss: O, onOpen: z, onChange: L, zIndex: R, radius: _, shadow: F, id: P, defaultOpened: C, __staticSelector: I, withRoles: D, disabled: X, returnFocus: B, variant: W, keepMounted: se, keepMountedMode: K, vars: q, floatingStrategy: oe, withOverlay: Y, overlayProps: G, hideDetached: re, attributes: ae, preventPositionChangeWhenVisible: Q, ...be } = t, me = ct({
    name: I,
    props: t,
    classes: Us,
    classNames: w,
    styles: E,
    unstyled: v,
    attributes: ae,
    rootSelector: "dropdown",
    vars: q,
    varsResolver: Vs
  }), { resolvedStyles: Ze } = jo({
    classNames: w,
    styles: E,
    props: t
  }), Ee = p.useRef(null), [Qe, gt] = p.useState(null), [et, Gt] = p.useState(null), { dir: qt } = ht(), Yt = fs(), It = ms(P), ee = Ll({
    middlewares: m,
    width: f,
    position: Os(qt, o),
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
  Ea(() => {
    x && (ee.onClose(), O?.());
  }, T, [Qe, et]);
  const Nt = p.useCallback((He) => {
    gt(He), ee.floating.refs.setReference(He);
  }, [ee.floating.refs.setReference]), bt = p.useCallback((He) => {
    Gt(He), ee.floating.refs.setFloating(He);
  }, [ee.floating.refs.setFloating]), Tn = p.useCallback(() => {
    a?.onExited?.(), c?.(), ee.resetLockedPlacement();
  }, [
    a?.onExited,
    c,
    ee.resetLockedPlacement
  ]), lt = p.useCallback(() => {
    a?.onEntered?.(), u?.();
  }, [a?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(Tl, {
    value: {
      returnFocus: B,
      disabled: X,
      controlled: ee.controlled,
      reference: Nt,
      floating: bt,
      x: ee.floating.x,
      y: ee.floating.y,
      arrowX: ee.floating?.middlewareData?.arrow?.x,
      arrowY: ee.floating?.middlewareData?.arrow?.y,
      opened: ee.opened,
      arrowRef: Ee,
      transitionProps: {
        ...a,
        onExited: Tn,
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
      getTargetId: () => It,
      getDropdownId: () => `${It}-dropdown`,
      withRoles: D,
      targetProps: be,
      __staticSelector: I,
      classNames: w,
      styles: E,
      unstyled: v,
      variant: W,
      keepMounted: se,
      keepMountedMode: K,
      getStyles: me,
      resolvedStyles: Ze,
      floatingStrategy: oe,
      referenceHidden: re && Yt !== "test" ? ee.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Y && /* @__PURE__ */ l.jsx(So, {
      transition: "fade",
      mounted: ee.opened,
      duration: a?.duration || 250,
      exitDuration: a?.exitDuration || 250,
      children: (He) => /* @__PURE__ */ l.jsx(Sn, {
        withinPortal: j,
        children: /* @__PURE__ */ l.jsx(jt, {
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
pe.Target = Hs;
pe.Dropdown = Uo;
pe.ContextMenu = zs;
pe.varsResolver = Vs;
pe.displayName = "@mantine/core/Popover";
pe.extend = (e) => e;
pe.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(pe, {
    ...e,
    ...n
  });
  return t.extend = pe.extend, t.displayName = `WithProps(${pe.displayName})`, t;
};
function Ks({ style: e, size: t = 16, ...n }) {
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
Ks.displayName = "@mantine/core/AccordionChevron";
var Ws = { root: "m_849cf0da" };
const $l = { underline: "hover" }, fn = gn((e) => {
  const { underline: t, className: n, unstyled: o, mod: r, ...s } = Z("Anchor", $l, e);
  return /* @__PURE__ */ l.jsx(Re, {
    component: "a",
    className: ps({ [Ws.root]: !o }, n),
    ...s,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: o
  });
});
fn.classes = Ws;
fn.displayName = "@mantine/core/Anchor";
function Gs({ size: e, style: t, ...n }) {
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
function bf({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(Gs, { ...t });
}
var qs = { root: "m_dc6f14e2" };
const Ys = Ht((e, { size: t }) => ({ root: { "--kbd-fz": ca(t, "kbd-fz") } })), Pn = de((e) => {
  const t = Z("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = ct({
    name: "Kbd",
    classes: qs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c,
    vars: a,
    varsResolver: Ys
  });
  return /* @__PURE__ */ l.jsx(Ge, {
    component: "kbd",
    ...f("root"),
    ...u
  });
});
Pn.classes = qs;
Pn.varsResolver = Ys;
Pn.displayName = "@mantine/core/Kbd";
var Xs = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const $r = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: yn("overlay")
}, Js = Ht((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), Mn = de((e) => {
  const t = Z("LoadingOverlay", $r, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, transitionProps: c, loaderProps: u, overlayProps: f, visible: m, zIndex: d, attributes: h, onEnter: b, onEntered: g, onExit: y, onExited: v, ...w } = t, E = bn(), x = ct({
    name: "LoadingOverlay",
    classes: Xs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: h,
    vars: a,
    varsResolver: Js
  }), j = {
    ...$r.overlayProps,
    ...f
  };
  return /* @__PURE__ */ l.jsx(So, {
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
        /* @__PURE__ */ l.jsx(la, {
          unstyled: i,
          ...u,
          ...x("loader", {
            className: u?.className,
            style: u?.style
          })
        }),
        /* @__PURE__ */ l.jsx(jt, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: f?.color || E.white
        }),
        /* @__PURE__ */ l.jsx(jt, {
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
Mn.classes = Xs;
Mn.varsResolver = Js;
Mn.displayName = "@mantine/core/LoadingOverlay";
const [_l, we] = ko("Menu component was not found in the tree"), Zs = p.createContext(null);
function Qs(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuCheckboxGroup", null, e), [s, i] = kt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), a = p.useCallback((c) => {
    i(s.includes(c) ? s.filter((u) => u !== c) : [...s, c]);
  }, [s, i]);
  return /* @__PURE__ */ l.jsx(Zs, {
    value: {
      values: s,
      onChange: a
    },
    children: r
  });
}
Qs.displayName = "@mantine/core/MenuCheckboxGroup";
const Pt = p.createContext(null);
function ei({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: i, children: a, disabled: c, dataDisabled: u, className: f, style: m, styles: d, classNames: h, buttonRef: b, others: g }) {
  const y = we(), v = p.use(Pt), w = bn(), { dir: E } = ht(), x = p.useRef(null), j = ne(g.onClick, () => {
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
  }) : void 0, $ = r ? Po({
    color: r,
    theme: w
  }) : null, N = y.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(Vt, {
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
    onKeyDown: Do({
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
const Ho = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, defaultChecked: b, onChange: g, checkIcon: y, ref: v, ...w } = Z("MenuCheckboxItem", null, e), E = we(), x = p.use(Zs), j = x && d !== void 0 ? x.values.includes(d) : void 0, [S, k] = kt({
    value: h ?? j,
    defaultValue: b,
    finalValue: !1,
    onChange: g
  }), T = y ?? E.checkIcon ?? /* @__PURE__ */ l.jsx(Gs, { size: 10 });
  return /* @__PURE__ */ l.jsx(ei, {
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
Ho.classes = Ne;
Ho.displayName = "@mantine/core/MenuCheckboxItem";
function ti(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("MenuContextMenu", null, e), r = Kt(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = we(), i = jn(), a = _s({
    childProps: r.props,
    disabled: n || i.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: i.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, a);
}
ti.displayName = "@mantine/core/MenuContextMenu";
const Vo = de((e) => {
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
Vo.classes = Ne;
Vo.displayName = "@mantine/core/MenuDivider";
const zl = 500;
function _r(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function Bl(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function ni({ enabled: e, opened: t, getDropdown: n }) {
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
    }, zl);
    const u = document.activeElement, f = u ? a.indexOf(u) : -1;
    let m = null;
    if (c.buffer.length === 1 || Bl(c.buffer)) {
      const d = c.buffer[0], h = f + 1;
      for (let b = 0; b < a.length; b += 1) {
        const g = (h + b) % a.length;
        if (_r(a[g]).startsWith(d)) {
          m = a[g];
          break;
        }
      }
    } else for (let d = 0; d < a.length; d += 1) if (_r(a[d]).startsWith(c.buffer)) {
      m = a[d];
      break;
    }
    m && (r.preventDefault(), m.focus());
  };
}
const Ko = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onKeyDown: c, children: u, ref: f, ...m } = Z("MenuDropdown", null, e), d = p.useRef(null), h = we(), b = ni({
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
Ko.classes = Ne;
Ko.displayName = "@mantine/core/MenuDropdown";
const Wo = gn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, leftSection: c, rightSection: u, children: f, disabled: m, "data-disabled": d, ref: h, ...b } = Z("MenuItem", null, e), g = we(), y = p.use(Pt), v = bn(), { dir: w } = ht(), E = p.useRef(null), x = b, j = ne(x.onClick, () => {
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
  }) : void 0, T = i ? Po({
    color: i,
    theme: v
  }) : null, $ = ne(x.onKeyDown, (N) => {
    N.key === "ArrowLeft" && y && (y.close(), y.focusParentItem());
  });
  return /* @__PURE__ */ l.jsxs(Vt, {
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
    onKeyDown: Do({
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
Wo.classes = Ne;
Wo.displayName = "@mantine/core/MenuItem";
const Go = de((e) => {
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
Go.classes = Ne;
Go.displayName = "@mantine/core/MenuLabel";
const oi = p.createContext(null);
function ri(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuRadioGroup", null, e), [s, i] = kt({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(oi, {
    value: {
      value: s,
      onChange: (a) => i(a)
    },
    children: r
  });
}
ri.displayName = "@mantine/core/MenuRadioGroup";
function Ul({ size: e, style: t, ...n }) {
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
const qo = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": m, value: d, checked: h, onChange: b, checkIcon: g, ref: y, ...v } = Z("MenuRadioItem", null, e), w = we(), E = p.use(oi), x = h ?? (E ? E.value === d : !1), j = g ?? w.checkIcon ?? /* @__PURE__ */ l.jsx(Ul, { size: 5 });
  return /* @__PURE__ */ l.jsx(ei, {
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
qo.classes = Ne;
qo.displayName = "@mantine/core/MenuRadioItem";
const Hl = "[data-menu-item]:not([data-disabled])", Vl = "[data-menu-active]";
function Kn(e) {
  return e?.closest("[data-menu-dropdown]");
}
function Kl(e) {
  return e ? Array.from(e.querySelectorAll(Hl)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function oo(e) {
  e && e.querySelectorAll(Vl).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function Qt(e, t) {
  oo(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Wn(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const Wl = { clearSearchOnClose: !0 }, Yo = de((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: i, ref: a, ...c } = Z("MenuSearch", Wl, e), u = we(), f = p.useRef(null), m = qe(a, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    i ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [i, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || oo(Kn(f.current));
  }, [u.opened]);
  const h = ne(r, (y) => {
    oo(Kn(y.currentTarget));
  }), b = ne(o, (y) => {
    if (y.defaultPrevented) return;
    const v = Kn(y.currentTarget), w = Kl(v);
    if (y.key === "ArrowDown") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Wn(w);
      Qt(w[E >= w.length - 1 ? u.loop ? 0 : E : E + 1] ?? null, v);
    } else if (y.key === "ArrowUp") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Wn(w);
      Qt(w[E <= 0 ? E === -1 || u.loop ? w.length - 1 : 0 : E - 1] ?? null, v);
    } else if (y.key === "Home")
      y.preventDefault(), w.length > 0 && Qt(w[0], v);
    else if (y.key === "End")
      y.preventDefault(), w.length > 0 && Qt(w[w.length - 1], v);
    else if (y.key === "Enter") {
      if (y.nativeEvent.isComposing || y.nativeEvent.keyCode === 229) return;
      const E = w[Wn(w)];
      E && (y.preventDefault(), E.hasAttribute("data-sub-menu-item") ? (E.focus(), E.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : E.click());
    }
  }), g = u.getStyles("search");
  return /* @__PURE__ */ l.jsx(ua, {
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
Yo.classes = Ne;
Yo.displayName = "@mantine/core/MenuSearch";
const Xo = de((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onPointerEnter: c, onPointerLeave: u, onKeyDown: f, children: m, ref: d, ...h } = Z("MenuSubDropdown", null, e), b = p.useRef(null), g = we(), y = p.use(Pt), v = ni({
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
Xo.classes = Ne;
Xo.displayName = "@mantine/core/MenuSubDropdown";
const Jo = gn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, leftSection: a, rightSection: c, children: u, disabled: f, "data-disabled": m, closeMenuOnClick: d, ref: h, ...b } = Z("MenuSubItem", null, e), g = we(), y = p.use(Pt), v = bn(), { dir: w } = ht(), E = p.useRef(null), x = b, j = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, S = i ? Po({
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
  return /* @__PURE__ */ l.jsxs(Vt, {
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
    onKeyDown: Do({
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
        children: c || /* @__PURE__ */ l.jsx(Ks, {
          ...g.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
Jo.classes = Ne;
Jo.displayName = "@mantine/core/MenuSubItem";
function si({ children: e, refProp: t }) {
  if (!Mo(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return we(), /* @__PURE__ */ l.jsx(pe.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
si.displayName = "@mantine/core/MenuSubTarget";
const Gl = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function Tt(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: i, onChange: a, ...c } = Z("MenuSub", Gl, e), u = ms(), [f, m] = kt({
    value: i,
    finalValue: !1,
    onChange: a
  }), d = p.use(Pt), h = we(), { dir: b } = ht(), g = Os(b, r), y = d?.registerOpenSub ?? h.registerOpenSub, v = p.useRef(null), w = p.useCallback((z) => {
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
  const { context: S, refs: k } = As({
    placement: g,
    open: f,
    onOpenChange: (z) => {
      z ? x() : j();
    }
  }), { getReferenceProps: T, getFloatingProps: $ } = wl([ml(S, {
    handleClose: s ? Rl(typeof s == "object" ? s : void 0) : void 0,
    delay: {
      open: o,
      close: n
    }
  })]), N = () => window.setTimeout(() => {
    document.getElementById(`${u}-dropdown`)?.querySelectorAll("[data-menu-item]:not([data-disabled])")[0]?.focus();
  }, 16), O = () => window.setTimeout(() => {
    document.getElementById(`${u}-target`)?.focus();
  }, 16);
  return /* @__PURE__ */ l.jsx(Pt, {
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
Tt.extend = (e) => e;
Tt.displayName = "@mantine/core/MenuSub";
Tt.Target = si;
Tt.Dropdown = Xo;
Tt.Item = Jo;
const ql = { refProp: "ref" };
function ii(e) {
  const { children: t, refProp: n, ...o } = Z("MenuTarget", ql, e), r = Kt(t);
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
ii.displayName = "@mantine/core/MenuTarget";
const Yl = {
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
  const t = Z("Menu", Yl, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: i, trapFocus: a, onChange: c, closeOnItemClick: u, loop: f, closeOnEscape: m, trigger: d, openDelay: h, closeDelay: b, classNames: g, styles: y, unstyled: v, variant: w, vars: E, menuItemTabIndex: x, keepMounted: j, withInitialFocusPlaceholder: S, attributes: k, onExitTransitionEnd: T, alignItemsLabels: $, checkIcon: N, ...O } = t, z = ct({
    name: "Menu",
    classes: Ne,
    props: t,
    classNames: g,
    styles: y,
    unstyled: v,
    attributes: k
  }), [L, R] = kt({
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
  }, { openDropdown: D, closeDropdown: X } = Ml({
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
  }, re = (be) => wa("[data-menu-item]", "[data-menu-dropdown]", be), { resolvedClassNames: ae, resolvedStyles: Q } = jo({
    classNames: g,
    styles: y,
    props: t
  });
  return /* @__PURE__ */ l.jsx(_l, {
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
      onExitTransitionEnd: G,
      children: n
    })
  });
});
J.displayName = "@mantine/core/Menu";
J.classes = Ne;
J.Item = Wo;
J.Label = Go;
J.Dropdown = Ko;
J.Target = ii;
J.Divider = Vo;
J.Search = Yo;
J.Sub = Tt;
J.CheckboxItem = Ho;
J.CheckboxGroup = Qs;
J.RadioItem = qo;
J.RadioGroup = ri;
J.ContextMenu = ti;
const [Xl, Jl] = ko("Dropzone component was not found in tree");
function Zo(e) {
  const t = (n) => {
    const { children: o, ...r } = Z(`Dropzone${pr(e)}`, {}, n), s = Jl(), i = Mo(o) ? o : /* @__PURE__ */ l.jsx("span", { children: o });
    return s[e] ? p.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${pr(e)}`, t;
}
const Zl = Zo("accept"), Ql = Zo("reject"), eu = Zo("idle");
var _t = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const ai = /* @__PURE__ */ new Map([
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
var tu = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function pt(e, t, n) {
  const o = e, { webkitRelativePath: r } = e, s = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof o.path != "string" && zr(o, "path", s), n !== void 0 && Object.defineProperty(o, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), zr(o, "relativePath", s), o;
}
function nu(e, t = ai) {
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
function zr(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const ou = [".DS_Store", "Thumbs.db"];
async function ru(e, { mimeTypes: t = ai } = {}) {
  return (await su(e)).map((n) => n instanceof File ? nu(n, t) : n);
}
async function su(e) {
  return zt(e) && ci(e.dataTransfer) ? uu(e.dataTransfer, e.type) : iu(e) ? du(e.clipboardData) : au(e) ? cu(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? lu(e) : [];
}
function ci(e) {
  return zt(e);
}
function iu(e) {
  return zt(e) && ci(e.clipboardData);
}
function au(e) {
  return zt(e) && zt(e.target);
}
function zt(e) {
  return typeof e == "object" && e !== null;
}
function cu(e) {
  return pn(e.target.files).map((t) => pt(t));
}
async function lu(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => pt(t));
}
async function uu(e, t) {
  const n = pn(e.items).filter((o) => o.kind === "file");
  return t !== "drop" ? n : li(ui(await Promise.all(n.map(fu))));
}
function du(e) {
  const t = pn(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return li((t.length > 0 ? t : pn(e.files)).map((n) => pt(n)));
}
function li(e) {
  return e.filter((t) => ou.indexOf(t.name) === -1);
}
function pn(e) {
  return e === null ? [] : Array.from(e);
}
async function fu(e) {
  if (typeof e.webkitGetAsEntry != "function") return Br(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await di(e);
    return n?.kind === "directory" ? fi(n, `/${n.name}`) : pi(t);
  }
  return Br(e, t);
}
function ui(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...ui(n)) : t.push(n);
  return t;
}
async function Br(e, t) {
  const n = e.getAsFile(), o = await di(e);
  if (o != null) {
    const r = n ?? await o.getFile();
    return r.handle = o, pt(r);
  }
  if (!n) throw new tu(e);
  return pt(n, t?.fullPath ?? void 0);
}
async function di(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function fi(e, t) {
  const n = [];
  for await (const o of e.values()) {
    const r = `${t}/${o.name}`;
    if (o.kind === "directory") n.push(...await fi(o, r));
    else {
      const s = await o.getFile();
      n.push(pt(s, r, o));
    }
  }
  return n;
}
async function pu(e) {
  return e.isDirectory ? pi(e) : mu(e);
}
function pi(e) {
  const t = e.createReader();
  return new Promise((n, o) => {
    const r = [];
    function s() {
      t.readEntries(async (i) => {
        if (i.length) {
          const a = Promise.all(i.map(pu));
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
async function mu(e) {
  return new Promise((t, n) => {
    e.file((o) => {
      t(pt(o, e.fullPath));
    }, (o) => {
      n(o);
    });
  });
}
function Gn(e, t) {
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
const hu = typeof Gn == "function" ? Gn : Gn.default, gu = "file-invalid-type", bu = "file-too-large", yu = "file-too-small", vu = "too-many-files";
function wu(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: gu,
    message: `File type must be ${n}`
  };
}
const Ur = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function mi(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < Ur.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${Ur[n]}`;
}
function Hr(e) {
  return {
    code: bu,
    message: `File is larger than ${mi(e)}`
  };
}
function Vr(e) {
  return {
    code: yu,
    message: `File is smaller than ${mi(e)}`
  };
}
const hi = {
  code: vu,
  message: "Too many files"
};
function xu(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function gi(e, t) {
  const n = e.type === "application/x-moz-file" || hu(e, t ?? "") || xu(e);
  return [n, n ? null : wu(t)];
}
function bi(e, t, n) {
  if (Ce(e.size))
    if (Ce(t) && Ce(n)) {
      if (e.size > n) return [!1, Hr(n)];
      if (e.size < t) return [!1, Vr(t)];
    } else {
      if (Ce(t) && e.size < t) return [!1, Vr(t)];
      if (Ce(n) && e.size > n) return [!1, Hr(n)];
    }
  return [!0, null];
}
function Ce(e) {
  return e != null;
}
function Eu(e) {
  return e != null && typeof e.then == "function";
}
function Ru({ files: e, accept: t, minSize: n, maxSize: o, multiple: r, maxFiles: s = 0, validator: i, getErrorMessage: a }) {
  const c = [], u = [], f = (d, h) => a && typeof File < "u" && h instanceof File ? {
    ...d,
    message: a(d, h)
  } : d;
  e.forEach((d) => {
    const [h, b] = gi(d, t), [g, y] = bi(d, n, o);
    h && g ? c.push(d) : u.push({
      file: d,
      errors: [b, y].filter((v) => v != null).map((v) => f(v, d))
    });
  });
  const m = r ? s >= 1 ? s : Number.POSITIVE_INFINITY : 1;
  return c.length > m && c.slice(m).forEach((d) => {
    u.push({
      file: d,
      errors: [f(hi, d)]
    });
  }), u.length > 0 ? {
    verdict: "reject",
    rejections: u
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: u
  };
}
function Lt(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function wt(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Cu) : !!e.target && !!e.target.files;
}
function Cu(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function Kr(e) {
  e.preventDefault();
}
function Su(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function ju(e) {
  return e.indexOf("Edge/") !== -1;
}
function Pu(e = window.navigator.userAgent) {
  return Su(e) || ju(e);
}
function Pe(...e) {
  return (t, ...n) => e.some((o) => (!Lt(t) && o && o(t, ...n), Lt(t)));
}
function Mu() {
  return "showOpenFilePicker" in window;
}
function Bt(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function yi(e) {
  if (Ce(e))
    return Array.isArray(e) ? e.filter((t) => Ce(t) && Ce(t.accept)) : [{ accept: e }];
}
function ku(e) {
  const t = [], n = Object.keys(e);
  for (const o of Object.values(e)) for (const r of Bt(o)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function Du(e) {
  const t = yi(e);
  if (!Ce(t)) return;
  const n = {};
  for (const o of t) for (const [r, s] of Object.entries(o.accept)) {
    const i = n[r] ?? (n[r] = []);
    for (const a of Bt(s)) i.includes(a) || i.push(a);
  }
  return n;
}
function Au(e) {
  const t = yi(e);
  if (!Ce(t)) return;
  const n = t.map((o) => {
    const r = Object.entries(o.accept).filter(([s, i]) => {
      let a = !0;
      return vi(s) || (console.warn(`Skipped "${s}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), a = !1), (!(Array.isArray(i) || typeof i == "string") || !Bt(i).every(ro)) && (console.warn(`Skipped "${s}" because an invalid file extension was provided.`), a = !1), a;
    }).reduce((s, [i, a]) => (s[i] = Bt(a), s), {});
    return {
      description: Ce(o.description) && o.description !== "" ? o.description : ku(r),
      accept: r
    };
  }).filter((o) => Object.keys(o.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function Wr(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (Ce(e)) return Object.entries(e).reduce((n, [o, r]) => {
    const s = Bt(r);
    return t && Ou(o) && s.some(ro) ? n.push(...s) : n.push(o, ...s), n;
  }, []).filter((n) => vi(n) || ro(n)).join(",");
}
function Tu(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function Iu(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function Nu(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function vi(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function Ou(e) {
  return e.endsWith("/*");
}
function ro(e) {
  return /^.*\.[\w]+$/.test(e);
}
const Lu = p.forwardRef(({ children: e, ...t }, n) => {
  const { open: o, ...r } = wi(t);
  return p.useImperativeHandle(n, () => ({ open: o }), [o]), /* @__PURE__ */ l.jsx(l.Fragment, { children: e?.({
    ...r,
    open: o
  }) });
});
Lu.displayName = "Dropzone";
const so = {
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
function wi(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: o = ru, maxSize: r = Number.POSITIVE_INFINITY, minSize: s = 0, multiple: i = !0, maxFiles: a = 0, onDragEnter: c, onDragLeave: u, onDragOver: f, onDrop: m, onDropAccepted: d, onDropRejected: h, onFileDialogCancel: b, onFileDialogOpen: g, useFsAccessApi: y = !1, autoFocus: v = !1, preventDropOnDocument: w = !0, noClick: E = !1, noKeyboard: x = !1, noDrag: j = !1, noDragEventsBubbling: S = !1, noPaste: k = !1, onError: T, validator: $, getErrorMessage: N } = e, O = p.useMemo(() => Du(t), [t]), z = p.useMemo(() => Wr(O), [O]), L = p.useMemo(() => Wr(O, { omitWildcardMimeTypesWithExtensions: !0 }), [O]), R = p.useMemo(() => Au(t), [t]), _ = p.useMemo(() => typeof g == "function" ? g : Gr, [g]), F = p.useMemo(() => typeof b == "function" ? b : Gr, [b]), P = p.useRef(null), C = p.useRef(null), [I, D] = p.useReducer(Fu, so), { isFocused: X, isFileDialogActive: B } = I, W = p.useRef(B);
  W.current = B;
  const se = p.useRef(null), K = p.useCallback(() => {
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
  }, []), oe = p.useRef(typeof window < "u" && window.isSecureContext && y && Mu()), Y = () => {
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
  const G = p.useRef([]), re = p.useRef([]), ae = (M) => {
    P.current && M.target && P.current.contains(M.target) && M.defaultPrevented || (M.preventDefault(), G.current = []);
  };
  p.useEffect(() => (w && (document.addEventListener("dragover", Kr, !1), document.addEventListener("drop", ae, !1)), () => {
    w && (document.removeEventListener("dragover", Kr), document.removeEventListener("drop", ae));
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
    }, V = () => {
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
    return document.addEventListener("dragenter", M, !1), document.addEventListener("dragleave", U, !1), document.addEventListener("dragend", V, !1), document.addEventListener("drop", je, !1), () => {
      document.removeEventListener("dragenter", M), document.removeEventListener("dragleave", U), document.removeEventListener("dragend", V), document.removeEventListener("drop", je);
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
      if (Lt(M) && !S) return;
      const V = U.length > 0 ? Ru({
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
  }, [f, S]), Ze = p.useCallback((M) => {
    M.preventDefault(), M.persist?.(), lt(M);
    const U = G.current.filter((je) => P.current?.contains(je)), V = U.indexOf(M.target);
    V !== -1 && U.splice(V, 1), G.current = U, !(U.length > 0) && (D({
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
    const je = (ce, he) => N ? {
      ...ce,
      message: N(ce, he)
    } : ce, Oe = (ce) => {
      const he = [], Le = [];
      ce.forEach(({ file: Fe, accepted: na, acceptError: oa, sizeMatch: ra, sizeError: sa, customErrors: In }) => {
        if (na && ra && !In) he.push(Fe);
        else {
          let Nn = [oa, sa];
          In && (Nn = Nn.concat(In)), Le.push({
            file: Fe,
            errors: Nn.filter((On) => On != null).map((On) => je(On, Fe))
          });
        }
      });
      const yt = i ? a >= 1 ? a : Number.POSITIVE_INFINITY : 1;
      he.length > yt && he.splice(yt).forEach((Fe) => {
        Le.push({
          file: Fe,
          errors: [je(hi, Fe)]
        });
      }), D({
        acceptedFiles: he,
        fileRejections: Le,
        type: "setFiles"
      }), m && m(he, Le, U), Le.length > 0 && h && h(Le, U), he.length > 0 && d && d(he, U);
    }, tt = M.map((ce) => {
      const [he, Le] = gi(ce, L), [yt, Fe] = bi(ce, s, r);
      return {
        file: ce,
        accepted: he,
        acceptError: Le,
        sizeMatch: yt,
        sizeError: Fe,
        customErrors: $ ? $(ce) : null
      };
    });
    if (!tt.some(({ customErrors: ce }) => Eu(ce))) {
      Oe(tt);
      return;
    }
    let Xt;
    try {
      Xt = await Promise.all(tt.map(async ({ customErrors: ce, ...he }) => ({
        ...he,
        customErrors: await ce
      })));
    } catch (ce) {
      V.aborted || (q(V), Q(ce));
      return;
    }
    V.aborted || Oe(Xt);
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
    if (M.preventDefault(), M.persist?.(), lt(M), G.current = [], !(W.current && M.dataTransfer) && (D({ type: "reset" }), wt(M))) {
      const U = K();
      Promise.resolve(o(M)).then((V) => {
        if (!U.aborted) {
          if (Lt(M) && !S) {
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
        if (Lt(M) && !S) {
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
  ]), et = p.useCallback(() => {
    if (oe.current) {
      D({ type: "openDialog" }), _();
      const M = {
        multiple: i,
        types: R
      };
      let U;
      window.showOpenFilePicker(M).then((V) => (U = K(), o(V))).then((V) => {
        if (D({ type: "closeDialog" }), !U.aborted)
          return Ee(V, null, U);
      }).catch((V) => {
        U && q(U), Tu(V) ? (F(V), D({ type: "closeDialog" })) : Iu(V) || Nu(V) ? (oe.current = !1, C.current ? (C.current.value = "", C.current.click()) : Q(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : Q(V);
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
    K,
    q
  ]), Gt = p.useCallback((M) => {
    P.current?.isEqualNode(M.target) && (M.key === " " || M.key === "Enter" || M.keyCode === 32 || M.keyCode === 13) && (M.preventDefault(), et());
  }, [P, et]), qt = p.useCallback(() => {
    D({ type: "focus" });
  }, []), Yt = p.useCallback(() => {
    D({ type: "blur" });
  }, []), It = p.useCallback(() => {
    E || (Pu() ? setTimeout(et, 0) : et());
  }, [E, et]), ee = (M) => n ? null : M, Nt = (M) => x ? null : ee(M), bt = (M) => j ? null : ee(M), Tn = (M) => k ? null : ee(M), lt = (M) => {
    S && M.stopPropagation();
  }, He = p.useMemo(() => ({ refKey: M = "ref", role: U, onKeyDown: V, onFocus: je, onBlur: Oe, onClick: tt, onDragEnter: Xt, onDragOver: ce, onDragLeave: he, onDrop: Le, onPaste: yt, ...Fe } = {}) => ({
    onKeyDown: Nt(Pe(V, Gt)),
    onFocus: Nt(Pe(je, qt)),
    onBlur: Nt(Pe(Oe, Yt)),
    onClick: ee(Pe(tt, It)),
    onDragEnter: bt(Pe(Xt, be)),
    onDragOver: bt(Pe(ce, me)),
    onDragLeave: bt(Pe(he, Ze)),
    onDrop: bt(Pe(Le, Qe)),
    onPaste: Tn(Pe(yt, gt)),
    role: typeof U == "string" && U !== "" ? U : "presentation",
    [M]: P,
    ...!n && !x ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...Fe
  }), [
    P,
    Gt,
    qt,
    Yt,
    It,
    be,
    me,
    Ze,
    Qe,
    gt,
    x,
    j,
    k,
    n
  ]), ea = p.useCallback((M) => {
    M.stopPropagation();
  }, []), ta = p.useMemo(() => ({ refKey: M = "ref", onChange: U, onClick: V, ...je } = {}) => ({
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
    onClick: ee(Pe(V, ea)),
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
    getInputProps: ta,
    rootRef: P,
    inputRef: C,
    open: ee(et)
  };
}
function Fu(e, t) {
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
        ...so,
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
      return { ...so };
    default:
      return e;
  }
}
function Gr() {
}
function $u(e) {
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
function _u(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? $u(n) : n);
}
const zu = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, xi = Ht((e, { radius: t, variant: n, acceptColor: o, rejectColor: r }) => {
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
    "--dropzone-radius": Co(t),
    "--dropzone-accept-color": s.color,
    "--dropzone-accept-bg": s.background,
    "--dropzone-reject-color": i.color,
    "--dropzone-reject-bg": i.background
  } };
}), Xe = de((e) => {
  const t = Z("Dropzone", zu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, radius: c, disabled: u, loading: f, multiple: m, maxSize: d, accept: h, children: b, onDropAny: g, onDrop: y, onReject: v, openRef: w, name: E, maxFiles: x, autoFocus: j, activateOnClick: S, activateOnDrag: k, dragEventsBubbling: T, activateOnKeyboard: $, onDragEnter: N, onDragLeave: O, onDragOver: z, onFileDialogCancel: L, onFileDialogOpen: R, preventDropOnDocument: _, useFsAccessApi: F, getFilesFromEvent: P, validator: C, rejectColor: I, acceptColor: D, enablePointerEvents: X, loaderProps: B, inputProps: W, mod: se, attributes: K, ...q } = t, oe = ct({
    name: "Dropzone",
    classes: _t,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: K,
    vars: a,
    varsResolver: xi
  }), { getRootProps: Y, getInputProps: G, isDragAccept: re, isDragReject: ae, isDragActive: Q, open: be } = wi({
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
    ...P ? { getFilesFromEvent: _u(P) } : null
  });
  an(w, be);
  const me = Q && re, Ze = Q && ae, Ee = !me && !Ze;
  return /* @__PURE__ */ l.jsx(Xl, {
    value: {
      accept: me,
      reject: Ze,
      idle: Ee
    },
    children: /* @__PURE__ */ l.jsxs(Ge, {
      ...Y(),
      ...oe("root", { focusable: !0 }),
      ...q,
      mod: [{
        accept: me,
        reject: Ze,
        idle: Ee,
        disabled: u,
        loading: f,
        "activate-on-click": S
      }, se],
      children: [
        /* @__PURE__ */ l.jsx(Mn, {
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
Xe.classes = _t;
Xe.varsResolver = xi;
Xe.displayName = "@mantine/dropzone/Dropzone";
Xe.Accept = Zl;
Xe.Idle = eu;
Xe.Reject = Ql;
const Bu = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: yn("max"),
  withinPortal: !0
}, Qo = de((e) => {
  const t = Z("DropzoneFullScreen", Bu, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, active: c, onDrop: u, onReject: f, zIndex: m, withinPortal: d, portalProps: h, attributes: b, mod: g, ...y } = t, v = ct({
    name: "DropzoneFullScreen",
    classes: _t,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: w, resolvedStyles: E } = jo({
    classNames: n,
    styles: s,
    props: t
  }), [x, j] = p.useState(0), [S, { open: k, close: T }] = Aa(!1), $ = (O) => {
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
  }, [c]), /* @__PURE__ */ l.jsx(Sn, {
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
        className: _t.dropzone,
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
Qo.classes = _t;
Qo.displayName = "@mantine/dropzone/DropzoneFullScreen";
Xe.FullScreen = Qo;
const Uu = Xe;
function kn() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function Ei(e) {
  return e.layers ?? [];
}
function Hu(e) {
  return e.version ?? 0;
}
const Ri = /* @__PURE__ */ new WeakMap();
function yf(e) {
  return Ri.get(e) ?? null;
}
function er(e, t) {
  e && t && Ri.set(e, t);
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
class Vu extends Error {
  /** The page was read after that, so it shows what the server has. */
  pageRead = !1;
}
async function Ci(e, t) {
  try {
    return await fetch(e, t);
  } catch (n) {
    throw qu(n) ? n : new Vu(n instanceof Error ? n.message : String(n));
  }
}
async function H(e, t, n) {
  const o = await Ci(e, t);
  if (o.status === 401)
    throw kn(), new ve("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, i = null;
    try {
      const a = await o.json();
      a?.error && (r = a.error.code ?? r, s = a.error.message ?? s, i = a.error.details ?? null);
    } catch {
    }
    throw new ve(r, s, i, o.status);
  }
  if (n?.(o), o.status !== 204)
    return await o.json();
}
async function vf(e = "", t = 200, n = {}) {
  const o = new URLSearchParams({ limit: String(t) });
  e && o.set("query", e), n.sort && o.set("sort", n.sort), n.templatesOnly && o.set("templatesOnly", "true");
  const r = await H(
    `/api/projects?${o.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: r.projects, unreadable: r.unreadable ?? [] };
}
async function wf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`);
}
function Ku(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function xf(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${Ku(e.id)}?view=gallery`;
}
async function Ef(e, t, n, o, r) {
  return H("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function Rf(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function Cf(e, t) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t })
    }
  );
}
async function Sf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
const mt = /* @__PURE__ */ new Map();
function jf(e, t) {
  t === null ? mt.delete(e) : mt.set(e, t);
}
function Pf(e) {
  return mt.get(e) ?? null;
}
function Dn(e, t) {
  return e ? `${t}${t.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(e)}` : t;
}
function Si(e, t) {
  return e ? { ...t, pageId: e } : t;
}
async function Mf(e) {
  return Wt(`/api/projects/${encodeURIComponent(e)}/pages`, void 0, null);
}
async function kf(e, t, n) {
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
function ji(e, t) {
  const n = io.get(e);
  if (t && n && t !== n)
    throw new ve("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
}
const io = /* @__PURE__ */ new Map();
function Df(e, t) {
  t === null ? io.delete(e) : io.set(e, t);
}
async function qr(e, t) {
  let n = null;
  const o = await H(
    Dn(t, `/api/projects/${encodeURIComponent(e)}/document`),
    void 0,
    (r) => {
      n = r.headers.get("x-assemblash-revision");
    }
  );
  if (er(o, n), t !== null && o.id !== t)
    throw new ve(
      "pageDocumentMismatch",
      `the document of page ${t} is the document of page ${o.id}`,
      { pageId: t, foundPageId: o.id },
      422
    );
  return o;
}
async function Af(e, t) {
  try {
    return await qr(e, t);
  } catch (n) {
    if (t !== null && n instanceof ve && n.code === "noSuchPage") return qr(e, null);
    throw n;
  }
}
async function Tf(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function Wt(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw kn(), new ve("unauthorized", "this server needs an access token", null);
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
async function If() {
  return Wt("/api/open-tabs", void 0, { projects: [], active: null });
}
async function Nf(e) {
  await Wt("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function Of(e) {
  return (await Wt(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function Lf(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return H(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function Ff(e, t, n, o, r = !1, s = null) {
  const i = await H(
    `/api/projects/${encodeURIComponent(e)}/operations?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Si(t, {
        operation: n,
        expectedVersion: o,
        ...s === null ? {} : { expectedRevision: s },
        dryRun: r,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
  return er(i.document, i.revision), i;
}
async function $f(e, t, n, o, r, s = null) {
  const i = await H(
    `/api/projects/${encodeURIComponent(e)}/operation-batches?includeDocument=true`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Si(t, {
        expectedVersion: r,
        ...s === null ? {} : { expectedRevision: s },
        label: n,
        commands: o,
        actor: { kind: "human", name: "reference UI" }
      }))
    }
  );
  return er(i.document, i.revision), i;
}
const _f = ["bar", "column", "line", "area", "pie", "donut", "scatter"], Wu = ["chart", "table", "qr"], Gu = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function zf(e, t, n, o) {
  return ji(e, t), H(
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
async function Bf(e, t, n, o, r) {
  return ji(e, t), H(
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
function Uf(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of Wu) {
    const o = t[Gu[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function Hf(e, t) {
  return H(`/api/projects/${encodeURIComponent(e)}/undo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...t })
  });
}
async function Vf(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/redo`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ actor: { kind: "human", name: "reference UI" } })
  });
}
async function Kf(e, t, n, o = {}) {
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
async function Wf() {
  const e = await Wt("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Gf(e) {
  return H(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function qf() {
  await H("/api/shutdown", { method: "POST" });
}
async function Yf() {
  return H("/api/version");
}
async function Xf() {
  return H("/api/agent-access");
}
async function Jf() {
  return H("/api/agent-sessions");
}
async function Zf() {
  return H("/api/activity", { cache: "no-store" });
}
function Qf(e, t, n, o) {
  return H(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: o,
    redirect: "error"
  });
}
async function ep() {
  return H("/api/update-status");
}
async function tp(e) {
  return H("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function np(e, t, n) {
  const o = await Ci(
    Dn(t, `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(n.name)}`),
    {
      method: "POST",
      headers: { "content-type": n.type || "application/octet-stream" },
      body: n
    }
  );
  if (o.status === 401)
    throw kn(), new ve("unauthorized", "this server needs an access token", null);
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
const op = ["fill", "contain", "cover"], rp = 8;
function sp(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function ip(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const ap = [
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
], cp = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function lp(e) {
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
function up(e) {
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
async function dp(e) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function fp(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function pp(e, t) {
  return (await H(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function mp(e) {
  return H(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function hp(e, t, n = 1, o) {
  return H(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function gp(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function bp() {
  return (await H("/api/fonts")).families;
}
function yp(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function vp() {
  return (await H(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function wp() {
  const e = await H("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function xp(e) {
  return H(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Ep(e) {
  return H(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function Rp() {
  return H("/api/fonts/catalogue");
}
async function Cp(e) {
  return H("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function Sp(e, t) {
  return Dn(mt.get(e), `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`);
}
async function jp(e, t) {
  return URL.createObjectURL(await Pi(e, t));
}
function qu(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
function Pp(e) {
  return e instanceof ve ? e.status === null ? !0 : e.status < 500 && ![408, 425, 429].includes(e.status) : !1;
}
async function Pi(e, t) {
  return await (await tr(e, t)).blob();
}
async function Mp(e, t) {
  const n = await tr(e), o = await n.blob();
  if (t.hash !== void 0 && n.headers.get("x-assemblash-hash") !== t.hash || o.size !== t.bytes)
    throw new ve("exportReplaced", "another export replaced this file before the download", null);
  return o;
}
async function kp(e, t) {
  const n = await tr(e, t);
  return { blob: await n.blob(), revision: n.headers.get("x-assemblash-revision") };
}
async function tr(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw kn(), new ve("unauthorized", "this server needs an access token", null);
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
function ao(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode);
  const s = o?.pageId === void 0 ? mt.get(e) : o.pageId;
  return s && r.set("pageId", s), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function Dp(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return H(
    Dn(mt.get(e), `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`)
  );
}
function Mi(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && Mi(r.children ?? [], r.id, n + 1, o);
  return o;
}
function Ap(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function Tp(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const Yr = 56, Ip = 60, Yu = 2, Xu = 350, ki = 250, Xr = 240, Ke = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), ke = /* @__PURE__ */ new Map(), xe = [], co = /* @__PURE__ */ new Set(), An = /* @__PURE__ */ new Set();
let lo = 0, qn = null, nr = 0, uo = 0, Di = () => !0, or = () => !1;
function Np(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function Op(e) {
  Di = e;
}
function Lp(e) {
  or = e;
}
function Fp(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function $p(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, i = e.transform;
  if (n && i && !i.rotation && i.width >= 0 && i.height >= 0 && i.width + i.height > 0) {
    const c = Math.max(i.width, i.height), u = Math.max(i.width, c / 6, 1), f = Math.max(i.height, c / 6, 1), m = Math.max(0, n.x + i.x - (u - i.width) / 2), d = Math.max(0, n.y + i.y - (f - i.height) / 2), h = Math.min(o, m + u), b = Math.min(r, d + f);
    if (h - m >= 1 && b - d >= 1) {
      const g = (w) => Math.round(w * 100) / 100, y = { x: g(m), y: g(d), w: g(h - m), h: g(b - d) }, v = Math.min(4, Yr / Math.max(y.w, y.h));
      return ao(t.project, t.version, Number(v.toFixed(4)), { ...s, region: y });
    }
  }
  const a = Math.min(1, Yr / Math.max(o, r, 1));
  return ao(t.project, t.version, Number(a.toFixed(4)), s);
}
function Jr(e) {
  return Ke.get(e)?.image ?? null;
}
function _p() {
  nr = Date.now() + Xu, uo += 1;
}
function zp(e = null) {
  for (const [t, n] of Ke) n.project !== e && Ke.delete(t);
  for (const [t, n] of st) n !== e && st.delete(t);
  for (const [t, n] of ke) n.project !== e && ke.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project !== e && xe.splice(t, 1);
}
async function Bp(e) {
  An.add(e);
  for (const [t, n] of Ke) n.project === e && Ke.delete(t);
  for (const [t, n] of st) n === e && st.delete(t);
  for (let t = xe.length - 1; t >= 0; t -= 1)
    xe[t].project === e && xe.splice(t, 1);
  for (const [t, n] of ke)
    if (n.project === e) {
      ke.delete(t);
      for (const o of n.listeners) o(null);
    }
  await Promise.all([...co].filter((t) => t.project === e).map((t) => t.done));
}
function Up(e) {
  An.delete(e);
}
function Ju(e, t, n, o) {
  if (An.has(e) || st.has(t))
    return o(null), () => {
    };
  let r = ke.get(t);
  r || (r = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, ke.set(t, r), xe.push(r)), r.url = n, r.listeners.add(o);
  const s = r;
  return Ut(), () => {
    if (s.listeners.delete(o), s.listeners.size > 0 || ke.get(t) !== s) return;
    ke.delete(t);
    const i = xe.indexOf(s);
    i >= 0 && xe.splice(i, 1);
  };
}
function Ut(e = 0) {
  qn === null && (qn = setTimeout(() => {
    qn = null, Zu();
  }, Math.max(e, nr - Date.now(), 0)));
}
function Zu() {
  if (xe.length !== 0) {
    if (Date.now() < nr) {
      Ut();
      return;
    }
    if (!Di() || or()) {
      Ut(ki);
      return;
    }
    for (; lo < Yu && xe.length > 0; ) {
      const e = xe.shift();
      Qu(e);
    }
  }
}
function Zr(e) {
  xe.push(e), Ut(ki);
}
function en(e, t) {
  ke.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function Qu(e) {
  const t = An.has(e.project) ? null : e.url();
  if (t === null) {
    ke.get(e.key) === e && en(e, null);
    return;
  }
  lo += 1;
  const n = uo;
  let o = null, r = !1;
  const s = (async () => {
    try {
      o = await ed(await Pi(t));
    } catch (a) {
      const c = a instanceof ve ? a.status : null;
      r = c !== null && c >= 400 && c < 500;
    }
  })(), i = { project: e.project, done: s };
  if (co.add(i), await s, co.delete(i), lo -= 1, Ut(), ke.get(e.key) === e)
    if (o !== null) {
      if (uo !== n || or()) {
        Zr(e);
        return;
      }
      Ke.set(e.key, { project: e.project, image: o });
      for (const a of Ke.keys()) {
        if (Ke.size <= Xr) break;
        Ke.delete(a);
      }
      en(e, o);
    } else r ? (st.set(e.key, e.project), st.size > Xr && st.clear(), en(e, null)) : e.retried ? en(e, null) : (e.retried = !0, Zr(e));
}
function ed(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
let rn = { project: null, document: null };
const fo = /* @__PURE__ */ new Set();
let Ai = null;
function Hp(e, t) {
  if (!(rn.project === e && rn.document === t)) {
    rn = { project: e, document: t };
    for (const n of fo) n();
  }
}
function Vp(e) {
  Ai = e;
}
function td(e) {
  return fo.add(e), () => fo.delete(e);
}
const nd = 192;
function od(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${Xn(Math.round(e.width))} × ${Xn(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function rd(e, t, n) {
  const o = t.canvas;
  for (const r of Ei(t)) {
    const s = r;
    if (s.type !== "image" && s.type !== "svg" || s.asset !== n.id || s.visible === !1) continue;
    const i = r.transform;
    if (i.rotation) continue;
    const a = Math.max(0, Math.floor(i.x)), c = Math.max(0, Math.floor(i.y)), u = Math.min(Math.floor(o.width), Math.ceil(i.x + i.width)) - a, f = Math.min(Math.floor(o.height), Math.ceil(i.y + i.height)) - c;
    if (u < 1 || f < 1) continue;
    const m = Math.min(1, nd / Math.max(u, f)), d = ao(e, Hu(t), Number(m.toFixed(4)), {
      only: [r.id],
      region: { x: a, y: c, w: u, h: f },
      encode: "fast"
    }), h = [e, "asset", n.hash, `${o.width}x${o.height}`, JSON.stringify(r)].join(`
`);
    return { url: d, key: h };
  }
  return null;
}
function sd({ project: e, url: t, cacheKey: n, visible: o }) {
  const [r, s] = p.useState(() => Jr(n) ?? ""), i = p.useRef({ project: e, url: t });
  return i.current = { project: e, url: t }, p.useEffect(() => {
    const a = Jr(n);
    if (s(a ?? ""), !(a || !o || !i.current.url))
      return Ju(
        e,
        n,
        () => i.current.project === e ? i.current.url : null,
        (c) => s(c ?? "")
      );
  }, [n, e, o]), t && r ? /* @__PURE__ */ l.jsx("img", { className: "asset-thumb-image", src: r, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function id() {
  const e = p.useSyncExternalStore(td, () => rn);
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
      const c = rd(r, s, a), u = c?.url ?? null, f = c?.key ?? [r, "asset", a.hash].join(`
`), m = od(a);
      return /* @__PURE__ */ l.jsxs(
        ie,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": a.id,
          title: m,
          "aria-label": A("assets.insert", { name: m }),
          onClick: () => Ai?.(a),
          children: [
            /* @__PURE__ */ l.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${a.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ l.jsx(sd, { project: r, url: u, cacheKey: f, visible: n })
            ] }),
            /* @__PURE__ */ l.jsx("span", { className: "asset-thumb-name", children: m })
          ]
        },
        a.id
      );
    }) })
  ] });
}
const Ti = [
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
], ad = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function cd(e, t) {
  const n = e.split("+"), o = n[n.length - 1] ?? "", r = new Set(n.slice(0, -1).filter((i) => ad.has(i))), s = o.length === 1 && !/[\p{L}\p{N}\s]/u.test(o);
  return t.key.toLowerCase() === (o === "Space" ? " " : o.toLowerCase()) && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && (t.shiftKey === r.has("Shift") || s && !r.has("Shift"));
}
function Kp(e, t) {
  const n = Ti.find((o) => o.id === e);
  return n ? n.bindings.filter((o) => cd(o.keys, t)).map((o) => o.scope) : [];
}
function ld() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function rr(e) {
  const t = Ti.find((n) => n.id === e);
  return Ii(t?.bindings[0]?.keys ?? "");
}
function Ii(e) {
  return e.replace("Mod", ld() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let Ni = null;
function Wp(e) {
  Ni = e;
}
const ue = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), Qr = {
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
}, es = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, po = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, ud = {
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
function dd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Vt,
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
function fd() {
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
      title: `${A("commands.title")} (${rr("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: ue("ph-magnifying-glass")
    }
  );
}
function pd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ l.jsx(le, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: ue("ph-plus") }),
      /* @__PURE__ */ l.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ l.jsxs(ie, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: po, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          ue("ph-plus"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ l.jsx(fd, {}),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ l.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ l.jsxs(ie, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: es, title: "Show history", "data-i18n-attr": "title:history.show", children: [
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
      /* @__PURE__ */ l.jsxs(ie, { id: "export", className: "button button-primary export-button", type: "button", styles: es, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        ue("ph-export"),
        /* @__PURE__ */ l.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        ue("ph-caret-down")
      ] })
    ] })
  ] });
}
const md = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function hd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    md.map((e) => /* @__PURE__ */ l.jsxs(ie, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: Qr, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      ue(e.icon),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ l.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ l.jsxs(ie, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: Qr, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      ue("ph-sidebar-simple"),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function gd({ kind: e }) {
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
const bd = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], yd = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function vd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ l.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ l.jsx(le, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: ue("ph-x") })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ l.jsx("div", { className: "add-group text-preset-list", children: yd.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ l.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx(Re, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ l.jsx("div", { className: "shape-row", children: bd.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ l.jsx(gd, { kind: e.kind }) }),
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ l.jsx(id, {})
    ] }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsxs(
          Uu,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: ud,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onDrop: (e) => {
              e[0] && Ni?.(e[0]);
            },
            onReject: (e) => {
              const t = document.getElementById("upload-feedback");
              t && e[0] && (t.textContent = A("uploads.failed", { name: e[0].file.name }));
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
        /* @__PURE__ */ l.jsxs(ie, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: po, children: [
          ue("ph-chart-bar"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("span", { className: "add-group-mark", children: ue("ph-layout") }),
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ l.jsxs(ie, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: po, children: [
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
function wd() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), o = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(o instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  _e("chrome-brand", e, /* @__PURE__ */ l.jsx(dd, {})), _e("chrome-header", t, /* @__PURE__ */ l.jsx(pd, {})), _e("chrome-tools", n, /* @__PURE__ */ l.jsx(hd, {})), _e("chrome-add", o, /* @__PURE__ */ l.jsx(vd, {}));
}
let sr = { agents: [], polling: !1, project: [], workspace: [] };
const mo = /* @__PURE__ */ new Set();
let Oi;
function Gp(e) {
  Oi = e;
}
function xd() {
  return Oi;
}
function Ed(e) {
  sr = e;
  for (const t of mo) t();
}
function qp(e) {
  Ed({ ...sr, agents: e });
}
function Rd(e) {
  return mo.add(e), () => {
    mo.delete(e);
  };
}
function Li(e) {
  const t = () => sr[e];
  return p.useSyncExternalStore(Rd, t, t);
}
function Yp() {
  document.getElementById("home-activity-toggle")?.click();
}
let ts;
function Cd(e, t) {
  const n = Mi(Ei(e)), o = n.find(({ layer: u }) => u.id === t);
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
function Xp(e, t, n) {
  const o = document.getElementById("overlay");
  if (!o) return;
  window.clearTimeout(ts);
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
    const u = Cd(n, c);
    if (!u) continue;
    const f = document.createElement("div");
    f.className = "agent-edit-box", f.dataset.id = c, f.style.left = `${u.x * 100 / n.canvas.width}%`, f.style.top = `${u.y * 100 / n.canvas.height}%`, f.style.width = `${u.width * 100 / n.canvas.width}%`, f.style.height = `${u.height * 100 / n.canvas.height}%`, f.style.transform = `rotate(${u.angle}deg)`, o.append(f), a(f);
  }
  i && (ts = window.setTimeout(r, 3e3));
}
let Mt = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: A("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, ho = "ph-check-circle", go = "save.allChangesSaved";
const bo = /* @__PURE__ */ new Set();
function Je(e) {
  Mt = { ...Mt, ...e };
  for (const t of bo) t();
}
function Sd(e) {
  return bo.add(e), () => {
    bo.delete(e);
  };
}
function ir() {
  return p.useSyncExternalStore(Sd, () => Mt);
}
function jd() {
  Te();
  const [e, t] = p.useState({ icon: ho, key: go });
  return p.useEffect(() => (yo = t, t({ icon: ho, key: go }), () => {
    yo = null;
  }), []), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, title: A(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("span", { className: "save-text", children: A(e.key) })
  ] });
}
let yo = null;
function Pd({ onConsent: e, onDismiss: t }) {
  Te();
  const n = ir(), o = n.banner, r = Li("polling");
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
            /* @__PURE__ */ l.jsxs(da, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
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
            o?.notesUrl ? /* @__PURE__ */ l.jsx(fn, { id: "update-banner-link", href: o.notesUrl, target: "_blank", rel: "noopener noreferrer", children: A("updates.releaseNotes") }) : /* @__PURE__ */ l.jsx(fn, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: A("updates.releaseNotes") }),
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
function Md() {
  Te();
  const e = ir().agents, t = Li("agents"), n = t.find((s) => s.tool) ?? t[0], o = e ? ha("agents.connected", e) : "", r = [A("activity.tab"), o, ...t.map(({ name: s, tool: i }) => i ? `${s} · ${i}` : s)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ l.jsx(
    Vt,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: r,
      "aria-label": r,
      onClick: () => xd().open(),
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
function kd() {
  Te();
  const e = ir().dimensions;
  return /* @__PURE__ */ l.jsx("span", { id: "document-dimensions", children: e ?? A("projects.noneOpen") });
}
function Jp(e, t, n) {
  _e(
    "status-chrome",
    e,
    /* @__PURE__ */ l.jsx(Pd, { onConsent: t, onDismiss: n })
  );
}
function Zp(e) {
  _e("agent-indicator", e, /* @__PURE__ */ l.jsx(Md, {}));
}
function Qp(e, t = "info") {
  Je({ message: e, kind: t });
}
function em(e) {
  Je({ kind: e });
}
function tm() {
  return Mt.message;
}
function nm() {
  return Mt.kind;
}
function om(e) {
  Je({ dimensions: e });
}
function rm(e) {
  Je({ defaultPack: e });
}
function sm(e) {
  Je({ fontCount: e });
}
function im(e) {
  Je({ update: e });
}
function am(e) {
  Mt.agents !== e && Je({ agents: e });
}
function cm(e) {
  Je({ consentVisible: e });
}
function lm(e) {
  Je({ banner: e });
}
function um(e, t) {
  ho = e, go = t, yo?.({ icon: e, key: t });
}
function Dd(e) {
  _e("save-indicator", e, /* @__PURE__ */ l.jsx(jd, {}));
}
const vo = /* @__PURE__ */ new Map();
function ar(e) {
  const t = vo.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function cr(e, t) {
  try {
    window.localStorage.setItem(e, t), vo.delete(e);
  } catch {
    vo.set(e, t);
  }
}
const Fi = (e) => `assemblash-layout-v1-${e}`, dm = (e) => ar(Fi(e)), fm = (e, t) => cr(Fi(e), t);
function $i(e) {
  return e ? e.pages.length > 1 || e.pages.length === 1 && e.pages[0].pageId !== e.root : !1;
}
function pm(e, t) {
  if (!e || !$i(e)) return null;
  const n = e.pages.map((o) => o.pageId);
  return t && n.includes(t) ? t : n.includes(e.root) ? e.root : n[0] ?? null;
}
function mm(e, t) {
  return $i(e) || e.root !== t ? t : null;
}
function hm(e, t) {
  if (!e) return 0;
  const n = e.pages.findIndex((o) => o.pageId === (t ?? e.root));
  return n < 0 ? 0 : n;
}
function gm(e, t) {
  const n = e.pages.map((r) => r.pageId), o = n.indexOf(t);
  return o < 0 ? null : n[o + 1] ?? n[o - 1] ?? null;
}
function bm(e, t, n, o, r) {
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
class ym {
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
const _i = "assemblash-active-page-v1";
function zi() {
  try {
    const e = JSON.parse(ar(_i) ?? "{}");
    if (e && typeof e == "object" && !Array.isArray(e))
      return Object.fromEntries(
        Object.entries(e).filter((t) => typeof t[1] == "string")
      );
  } catch {
  }
  return {};
}
function vm(e) {
  return zi()[e] ?? null;
}
function wm(e, t) {
  const n = zi();
  t === null ? delete n[e] : n[e] = t, cr(_i, JSON.stringify(n));
}
let Rt = { index: 0, count: 1, busy: !1, open: !1 };
const wo = /* @__PURE__ */ new Set();
let Bi = null;
function Ad() {
  return Rt;
}
function xm(e) {
  if (!(e.index === Rt.index && e.count === Rt.count && e.busy === Rt.busy && e.open === Rt.open)) {
    Rt = e;
    for (const t of wo) t();
  }
}
function Td(e) {
  return wo.add(e), () => {
    wo.delete(e);
  };
}
function Em(e) {
  Bi = e;
}
function Ve(e) {
  Bi?.[e]();
}
const ns = 72, Id = 76;
function Rm(e, t, n, o, r = 0) {
  const s = (m) => r > 0 ? Math.round(m * r) / r : m, i = Math.max(0, e.findIndex((m) => m.pageId === t)), a = (m) => m === i ? n : { width: e[m].width * o, height: e[m].height * o }, c = e.map((m, d) => ({ pageId: m.pageId, index: d, x: 0, y: 0, ...a(d) }));
  for (let m = i + 1; m < c.length; m += 1) {
    const d = c[m - 1];
    c[m].y = s(d.y + d.height + ns);
  }
  for (let m = i - 1; m >= 0; m -= 1)
    c[m].y = s(c[m + 1].y - ns - c[m].height);
  for (const m of c) m.x = s((n.width - m.width) / 2);
  const u = c[c.length - 1], f = (u ? u.y + u.height : n.height) + 20;
  return c.length <= 1 ? { slots: c, extents: { top: 0, bottom: 0, side: 0 }, addY: f } : {
    slots: c,
    addY: f,
    extents: {
      top: Math.max(0, -c[0].y),
      bottom: Math.max(0, u.y + u.height - n.height) + Id,
      side: Math.max(0, ...c.map((m) => -m.x))
    }
  };
}
const Nd = 200;
class xt extends Error {
  constructor(t, n = null, o = 0) {
    super(t), this.fault = t, this.axis = n, this.size = o, this.name = "GuideProblem";
  }
  fault;
  axis;
  size;
}
const Od = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Ui(e) {
  if (!e || typeof e != "object") return !1;
  const { axis: t, position: n } = e;
  return (t === "horizontal" || t === "vertical") && typeof n == "number" && Number.isFinite(n);
}
function Cm(e) {
  return Array.isArray(e.guides) ? e.guides.filter(Ui) : [];
}
function os(e) {
  return e.guides !== void 0 && e.guides !== null && !Array.isArray(e.guides);
}
function lr(e, t) {
  return t === "vertical" ? e.width : e.height;
}
function Ld(e, t) {
  return t.position >= 0 && t.position <= lr(e, t.axis);
}
function Fd(e, t) {
  if (e.kind === "clear" && os(t)) return [];
  if (os(t)) throw new xt("unreadable");
  const n = Array.isArray(t.guides) ? [...t.guides] : [], o = (c) => n.findIndex((u) => Od(u, c));
  if (e.kind === "clear") {
    for (const c of e.guides) {
      const u = o(c);
      u >= 0 && n.splice(u, 1);
    }
    return n;
  }
  if (e.kind === "remove") {
    const c = o(e.guide);
    if (c < 0) throw new xt("gone", e.guide.axis);
    return n.splice(c, 1), n;
  }
  const r = e.kind === "add" ? e.axis : e.guide.axis, s = e.kind === "add" ? n.length : o(e.guide);
  if (s < 0) throw new xt("gone", r);
  const i = e.position + 0, a = lr(t, r);
  if (!(i >= 0 && i <= a)) throw new xt("outside", r, a);
  if (n.some((c, u) => u !== s && Ui(c) && c.axis === r && c.position === i))
    throw new xt("duplicate", r);
  if (e.kind === "add" && n.length >= Nd) throw new xt("tooMany");
  return n[s] = e.kind === "add" ? { axis: r, position: i } : { ...e.guide, position: i }, n;
}
function Sm(e, t) {
  return { op: "updateCanvas", guides: Fd(e, t) };
}
const rs = 8;
function jm(e, t, n, o) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const r = (e - t) / n;
  return r < -rs / n || r > o + rs / n ? null : Math.min(o, Math.max(0, Math.round(r))) + 0;
}
const Hi = ["top", "right", "bottom", "left"], $d = 56, _d = 5;
function zd(e) {
  const t = 10 ** Math.floor(Math.log10(e) + 1e-9), n = Math.round(e / t);
  return (n < 2 ? 2 : n < 5 ? 5 : 10) * t;
}
function Vi(e) {
  if (!Number.isFinite(e) || e <= 0) return { major: 100, minor: 10 };
  let t = 1;
  for (; t * e < $d && t < 1e9; ) t = zd(t);
  const n = [10, 5, 2, 1].find((o) => t % o === 0 && t / o * e >= _d) ?? 1;
  return { major: t, minor: t / n };
}
function Bd(e, t, n) {
  if (![e, t, n].every(Number.isFinite) || n <= 0 || t <= 0) return [];
  const { major: o, minor: r } = Vi(n), s = Math.round(o / r), i = r * n, a = [], c = Math.floor(-e / (o * n)) * s, u = Math.floor((t - e) / i + 1e-9);
  for (let f = c; f <= u; f += 1) {
    const m = f * r;
    a.push({ value: m + 0, at: e + m * n, major: f % s === 0 });
  }
  return a;
}
function ss(e, t, n, o, r) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const s = Math.max(0, -e / n), i = Math.min(o, (t - e) / n);
  if (s >= i) return null;
  if (r && r.from <= s && r.to >= i && r.to <= o && (r.to - r.from) * n <= 3 * t) return r;
  const a = t / 2 / n;
  return { from: Math.max(0, Math.floor(s - a)), to: Math.min(o, Math.ceil(i + a)) };
}
function is({ from: e, to: t }, n, o) {
  const r = [];
  if (!Number.isFinite(o) || o <= 0) return r;
  for (let s = Math.max(1, Math.ceil(e / o)); s * o <= t && s * o < n; s += 1) r.push(s * o);
  return r;
}
function Ki(e) {
  const t = Hi.map((n) => e?.[n] ?? 0);
  return t.every((n) => Number.isFinite(n) && n >= 0) && t.some((n) => n > 0);
}
function Wi(e) {
  return { top: e.top ?? 0, right: e.right ?? 0, bottom: e.bottom ?? 0, left: e.left ?? 0 };
}
function Ud(e) {
  if (!Ki(e.margins)) return null;
  const t = Wi(e.margins);
  return t.left + t.right < e.width && t.top + t.bottom < e.height ? t : null;
}
function Hd(e) {
  return Ki(e.bleed) ? Wi(e.bleed) : null;
}
function Vd(e) {
  const t = typeof e == "string" ? /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i.exec(e) : null;
  if (!t) return !1;
  const [n, o, r, s] = t.slice(1).map((i) => parseInt(i ?? "ff", 16));
  return s > 127 && 0.299 * n + 0.587 * o + 0.114 * r < 110;
}
function Pm(e) {
  const t = (n) => e ? String(e[n] ?? 0) : "";
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
function Mm(e) {
  if (Hi.every((n) => e[n].trim() === "")) return null;
  const t = (n) => Number(e[n].trim() || "0");
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
const Gi = "assemblash-overlays-v1", as = { rulers: !1, grid: !1, margins: !0, bleed: !0, guides: !0, snap: !0 };
function Kd() {
  try {
    const e = JSON.parse(ar(Gi) ?? "{}"), t = e && typeof e == "object" ? e : {}, n = (o) => typeof t[o] == "boolean" ? t[o] : as[o];
    return { rulers: n("rulers"), grid: n("grid"), margins: n("margins"), bleed: n("bleed"), guides: n("guides"), snap: n("snap") };
  } catch {
    return as;
  }
}
let mn = null;
const xo = /* @__PURE__ */ new Set();
function Ft() {
  return mn ??= Kd(), mn;
}
function Wd(e) {
  const t = Ft();
  mn = { ...t, [e]: !t[e] }, cr(Gi, JSON.stringify(mn));
  for (const n of xo) n();
}
function Gd(e) {
  return xo.add(e), () => {
    xo.delete(e);
  };
}
const Ot = 20, qd = 6, Ct = "http://www.w3.org/2000/svg";
class cs {
  constructor(t, n) {
    this.vertical = n, this.svg.setAttribute("class", `ruler ruler-${n ? "left" : "top"}`), this.page.setAttribute("class", "ruler-page"), this.lines.setAttribute("class", "ruler-lines"), this.svg.append(this.page, this.lines), t.append(this.svg);
  }
  vertical;
  svg = document.createElementNS(Ct, "svg");
  page = document.createElementNS(Ct, "rect");
  lines = document.createElementNS(Ct, "path");
  numbers = [];
  draw(t, n, o, r) {
    this.svg.style[this.vertical ? "height" : "width"] = `${o}px`;
    const s = Math.min(o, Math.max(0, t)), i = Math.min(o, Math.max(0, t + r * n));
    this.page.setAttribute(this.vertical ? "y" : "x", String(s)), this.page.setAttribute(this.vertical ? "height" : "width", String(i - s)), this.page.setAttribute(this.vertical ? "width" : "height", String(Ot));
    let a = "", c = 0;
    for (const { value: u, at: f, major: m } of Bd(t, o, n)) {
      const d = Math.round(f * 100) / 100 + 0.5, h = m ? 0 : Ot - 6;
      if (a += this.vertical ? `M${h} ${d}H${Ot}` : `M${d} ${h}V${Ot}`, !m) continue;
      const b = Xn(u);
      if (d + 3 < Ot || d + 3 + b.length * qd > o) continue;
      const g = this.numbers[c] ?? this.addNumber();
      c += 1, g.textContent !== b && (g.textContent = b), g.dataset.value = String(u), g.setAttribute("transform", this.vertical ? `translate(9 ${d + 3}) rotate(-90)` : `translate(${d + 3} 9)`);
    }
    this.lines.setAttribute("d", a);
    for (const u of this.numbers.splice(c)) u.remove();
  }
  addNumber() {
    const t = document.createElementNS(Ct, "text");
    return this.vertical && t.setAttribute("text-anchor", "end"), this.svg.append(t), this.numbers.push(t), t;
  }
}
function Yd(e, t) {
  return `${t.position / lr(e, t.axis) * 100}%`;
}
class km {
  /** `rulers` lies over the stage viewport. `marks` is a child of the canvas element. */
  constructor(t, n) {
    this.rulers = t, this.marks = n, this.top = new cs(t, !1), this.left = new cs(t, !0), this.grid.setAttribute("class", "page-grid"), this.grid.setAttribute("preserveAspectRatio", "none"), this.gridPath.setAttribute("vector-effect", "non-scaling-stroke"), this.grid.append(this.gridPath), this.margins.className = "page-line page-margins", this.trim.className = "page-line page-trim", this.bleed.className = "page-line page-bleed", this.guides.className = "page-guides", n.append(this.grid, this.bleed, this.trim, this.margins, this.guides);
  }
  rulers;
  marks;
  top;
  left;
  margins = document.createElement("div");
  trim = document.createElement("div");
  bleed = document.createElement("div");
  guides = document.createElement("div");
  grid = document.createElementNS(Ct, "svg");
  gridPath = document.createElementNS(Ct, "path");
  shown = null;
  gridShown = null;
  /** Draws the guides. `moving` is the line of a drag, in place of its guide. */
  drawGuides(t, n, o) {
    const r = (s, i) => {
      const a = document.createElement("div");
      return a.className = `page-guide page-guide-${s.axis}${i ? " page-guide-moving" : ""}`, a.dataset.position = String(s.position), a.style[s.axis === "vertical" ? "left" : "top"] = Yd(t, s), a;
    };
    this.guides.hidden = !Ft().guides && !o, this.guides.replaceChildren(
      ...Ft().guides ? n.filter((s) => Ld(t, s)).map((s) => r(s, !1)) : [],
      ...o ? [r(o, !0)] : []
    );
  }
  draw(t, n) {
    const o = Ft();
    if (this.rulers.hidden = !o.rulers, o.rulers && (this.top.draw(n.x, n.scale, n.width, t.width), this.left.draw(n.y, n.scale, n.height, t.height)), this.drawGrid(t, n, o.grid), this.shown?.canvas === t && this.shown.switches === o) return;
    this.shown = { canvas: t, switches: o }, this.marks.dataset.paper = Vd(t.background) ? "dark" : "light";
    const r = o.margins ? Ud(t) : null, s = o.bleed ? Hd(t) : null;
    this.place(this.margins, t, r, 1), this.place(this.trim, t, s && { top: 0, right: 0, bottom: 0, left: 0 }, 1), this.place(this.bleed, t, s, -1);
  }
  /** Draws the grid again when the step changes or the view leaves the part that has lines. */
  drawGrid(t, n, o) {
    const r = this.gridShown?.canvas === t ? this.gridShown : null, s = o ? ss(n.x, n.width, n.scale, t.width, r?.x ?? null) : null, i = o ? ss(n.y, n.height, n.scale, t.height, r?.y ?? null) : null;
    if (this.grid.toggleAttribute("hidden", !s || !i), !s || !i) return;
    const { major: a } = Vi(n.scale);
    if (r?.x === s && r.y === i && r.major === a) return;
    this.gridShown = { canvas: t, major: a, x: s, y: i };
    const c = s.to - s.from, u = i.to - i.from;
    this.grid.setAttribute("viewBox", `${s.from} ${i.from} ${c} ${u}`), this.grid.style.left = `${s.from / t.width * 100}%`, this.grid.style.top = `${i.from / t.height * 100}%`, this.grid.style.width = `${c / t.width * 100}%`, this.grid.style.height = `${u / t.height * 100}%`, this.grid.dataset.step = String(a), this.gridPath.setAttribute(
      "d",
      is(s, t.width, a).map((f) => `M${f} ${i.from}V${i.to}`).join("") + is(i, t.height, a).map((f) => `M${s.from} ${f}H${s.to}`).join("")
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
function Xd() {
  return Te(), /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": A("canvas.label"), children: [
    /* @__PURE__ */ l.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-marks", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("div", { id: "overlay" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-stack" })
  ] }) });
}
let qi = !1;
const Eo = /* @__PURE__ */ new Set();
function Dm(e) {
  qi = e;
  for (const t of Eo) t();
}
function Jd(e) {
  return Eo.add(e), () => {
    Eo.delete(e);
  };
}
function Zd() {
  Te();
  const e = p.useSyncExternalStore(Td, Ad), t = e.index >= e.count - 1, n = e.busy || !e.open, [o, r] = p.useState(e);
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
        children: fe("ph-caret-up")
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
        onClick: () => Ve("add"),
        title: A("pages.addTitle"),
        leftSection: fe("ph-plus"),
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
          children: fe("ph-dots-three")
        }
      ) }),
      /* @__PURE__ */ l.jsxs(J.Dropdown, { children: [
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: fe("ph-copy"), onClick: () => Ve("duplicate"), children: A("pages.duplicate") }),
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: fe("ph-images"), onClick: () => Ve("addImages"), children: A("pages.addImages") }),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: fe("ph-arrow-up"),
            disabled: o.index === 0,
            onClick: () => Ve("moveUp"),
            children: A("pages.moveUp")
          }
        ),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: fe("ph-arrow-down"),
            disabled: o.index >= o.count - 1,
            onClick: () => Ve("moveDown"),
            children: A("pages.moveDown")
          }
        ),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: fe("ph-trash"),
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
const Qd = [
  { name: "rulers", label: "view.rulers", icon: "ph-ruler" },
  { name: "grid", label: "view.grid", icon: "ph-grid-four" },
  { name: "margins", label: "view.margins", icon: "ph-selection" },
  { name: "bleed", label: "view.bleed", icon: "ph-crop" },
  { name: "guides", label: "view.guides", icon: "ph-line-segments" },
  { name: "snap", label: "view.snap", icon: "ph-magnet" }
];
function ef() {
  Te();
  const e = p.useSyncExternalStore(Gd, Ft);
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
        children: fe("ph-ruler")
      }
    ) }),
    /* @__PURE__ */ l.jsx(J.Dropdown, { children: Qd.map(({ name: t, label: n }) => /* @__PURE__ */ l.jsxs(
      J.Item,
      {
        role: "menuitemcheckbox",
        "aria-checked": e[t],
        "data-overlay": t,
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-check", "aria-hidden": "true", style: { opacity: e[t] ? 1 : 0 } }),
        rightSection: t === "rulers" ? /* @__PURE__ */ l.jsx(Pn, { size: "xs", children: rr("rulers") }) : void 0,
        "aria-label": A(n),
        "aria-describedby": t === "snap" ? "snap-hint" : void 0,
        onClick: () => Wd(t),
        children: [
          A(n),
          t === "snap" && /* @__PURE__ */ l.jsx(Re, { id: "snap-hint", size: "xs", c: "dimmed", maw: 250, children: A("view.snapHint", { key: Ii("Mod") }) })
        ]
      },
      t
    )) })
  ] });
}
function tf() {
  Te();
  const e = p.useSyncExternalStore(Jd, () => qi), t = `${A(e ? "panels.showAll" : "panels.hideAll")} (${rr("panels.toggle")})`;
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
            fe("ph-frame-corners"),
            /* @__PURE__ */ l.jsx(kd, {})
          ]
        }
      ),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomOut"), "aria-label": A("canvas.zoomOut"), children: fe("ph-minus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-value", type: "button", title: A("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: A("canvas.zoomFit") }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomIn"), "aria-label": A("canvas.zoomIn"), children: fe("ph-plus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-100", type: "button", title: A("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomFitButton"), "aria-label": A("canvas.zoomFitButton"), children: fe("ph-corners-out") }),
      /* @__PURE__ */ l.jsx(ef, {}),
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
      /* @__PURE__ */ l.jsx(Zd, {})
    ] }),
    /* @__PURE__ */ l.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      fe("ph-hand-grabbing"),
      /* @__PURE__ */ l.jsx("span", { children: A("canvas.panHint") })
    ] })
  ] });
}
function nf(e) {
  _e("canvas-surface", e, /* @__PURE__ */ l.jsx(Xd, {}));
}
function of(e) {
  _e("canvas-controls", e, /* @__PURE__ */ l.jsx(tf, {}));
}
const rf = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], sf = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let hn = !1, Ro = null;
function Am(e) {
  hn = e, Ro?.(e);
}
function Tm() {
  return hn;
}
function af() {
  Te();
  const [e, t] = p.useState(hn);
  return p.useEffect(() => (Ro = t, t(hn), () => {
    Ro = null;
  }), []), /* @__PURE__ */ l.jsxs(fa, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ l.jsx(Re, { component: "strong", children: A("position.title") }),
      /* @__PURE__ */ l.jsx(le, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: A("position.close"), "aria-label": A("position.close"), children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Re, { component: "h3", children: A("position.alignCanvas") }),
      /* @__PURE__ */ l.jsx("div", { className: "anchor-grid", children: rf.map(([n, o, r]) => /* @__PURE__ */ l.jsx(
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
      /* @__PURE__ */ l.jsx("div", { className: "popover-actions", children: sf.map(([n, o]) => /* @__PURE__ */ l.jsx(ie, { type: "button", variant: "default", "data-layout": n, children: A(o) }, n)) })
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
function cf(e) {
  _e("position-popover", e, /* @__PURE__ */ l.jsx(af, {}));
}
const Yi = document.getElementById("mantine-root");
if (!(Yi instanceof HTMLElement)) throw new Error("Missing Mantine root");
const Xi = document.getElementById("canvas-surface-root");
if (!(Xi instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const Ji = document.getElementById("canvas-controls-root");
if (!(Ji instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const Zi = document.getElementById("position-popover-root");
if (!(Zi instanceof HTMLElement)) throw new Error("Missing position popover mount");
pa(Yi);
ma(() => {
  wd(), nf(Xi), of(Ji), cf(Zi);
});
const Qi = document.getElementById("save-state");
if (!(Qi instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Dd(Qi);
import("./chunk-app.js");
export {
  yp as $,
  Ks as A,
  Qc as B,
  bf as C,
  nl as D,
  sl as E,
  Bo as F,
  Mr as G,
  Sr as H,
  Os as I,
  Pl as J,
  Ns as K,
  sn as L,
  Ea as M,
  Xf as N,
  Sn as O,
  pe as P,
  ve as Q,
  Ul as R,
  Sp as S,
  Hu as T,
  gp as U,
  $i as V,
  ao as W,
  Mf as X,
  Kf as Y,
  Mp as Z,
  Pi as _,
  ht as a,
  Kp as a$,
  wp as a0,
  Rp as a1,
  vp as a2,
  Cp as a3,
  rm as a4,
  Ep as a5,
  xp as a6,
  _f as a7,
  Qf as a8,
  Hi as a9,
  Np as aA,
  Fp as aB,
  Jr as aC,
  Ju as aD,
  sp as aE,
  $p as aF,
  ap as aG,
  cp as aH,
  xf as aI,
  vf as aJ,
  jp as aK,
  J as aL,
  ir as aM,
  dm as aN,
  fm as aO,
  If as aP,
  Yf as aQ,
  em as aR,
  nm as aS,
  tm as aT,
  Jp as aU,
  Zp as aV,
  Qp as aW,
  cr as aX,
  Pp as aY,
  kp as aZ,
  km as a_,
  Pm as aa,
  Mm as ab,
  ep as ac,
  mp as ad,
  np as ae,
  hp as af,
  pp as ag,
  Ku as ah,
  jm as ai,
  Nd as aj,
  Gd as ak,
  Ft as al,
  Cm as am,
  os as an,
  Wd as ao,
  Ld as ap,
  Ud as aq,
  Ti as ar,
  Pn as as,
  Ii as at,
  xd as au,
  Li as av,
  Mi as aw,
  Ei as ax,
  Ap as ay,
  Tp as az,
  df as b,
  Bf as b$,
  Gp as b0,
  um as b1,
  sm as b2,
  tp as b3,
  Ot as b4,
  Ef as b5,
  Tm as b6,
  Dm as b7,
  rr as b8,
  yf as b9,
  dp as bA,
  Lf as bB,
  qu as bC,
  Tf as bD,
  wf as bE,
  Nf as bF,
  Wf as bG,
  up as bH,
  Bp as bI,
  Of as bJ,
  Rm as bK,
  Hd as bL,
  jf as bM,
  Vd as bN,
  Yd as bO,
  Dp as bP,
  Op as bQ,
  Lp as bR,
  Af as bS,
  wm as bT,
  Fd as bU,
  kf as bV,
  Em as bW,
  _p as bX,
  zp as bY,
  Ip as bZ,
  op as b_,
  Ff as ba,
  ar as bb,
  qr as bc,
  er as bd,
  Xp as be,
  xt as bf,
  Vu as bg,
  im as bh,
  cm as bi,
  lm as bj,
  ym as bk,
  Df as bl,
  pm as bm,
  Pf as bn,
  vm as bo,
  Sm as bp,
  Uf as bq,
  ip as br,
  mm as bs,
  Hp as bt,
  om as bu,
  Ed as bv,
  xm as bw,
  hm as bx,
  Up as by,
  lp as bz,
  ko as c,
  rp as c0,
  $f as c1,
  Am as c2,
  Gf as c3,
  bp as c4,
  bm as c5,
  Wp as c6,
  Vp as c7,
  zf as c8,
  Qd as c9,
  Rf as ca,
  Cf as cb,
  Sf as cc,
  Cd as cd,
  Hf as ce,
  Yp as cf,
  Zf as cg,
  Jf as ch,
  am as ci,
  qf as cj,
  qp as ck,
  gm as cl,
  fp as cm,
  Vf as cn,
  od as co,
  Ra as d,
  jt as e,
  Do as f,
  yn as g,
  Kt as h,
  Mo as i,
  Oa as j,
  Gs as k,
  an as l,
  Da as m,
  ya as n,
  As as o,
  ot as p,
  ff as q,
  pf as r,
  el as s,
  wl as t,
  qe as u,
  ml as v,
  Rl as w,
  hf as x,
  gf as y,
  mf as z
};
