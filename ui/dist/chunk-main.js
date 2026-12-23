import { r as p, p as vs, R as vr, q as ws, t as xs, j as l, f as pe, u as Z, a as lt, B as qe, v as wn, c as Wt, w as Mo, x as at, y as Sa, z as Qn, C as Es, D as Do, i as Rs, d as At, e as Ao, b as Ss, E as Ca, T as Se, k as ja, F as xn, L as Pa, H as To, U as Gt, I as ka, n as Ie, o as ie, m as ze, A as le, G as Ma, P as Da, s as Aa, J as Ta } from "./chunk-mantine-root.js";
import { t as A, formatNumber as eo, formatCount as Ia } from "./i18n.js";
function Io(e) {
  return Array.isArray(e) || e === null ? !1 : typeof e == "object" ? e.type !== p.Fragment : !1;
}
function No(e) {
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
function wr(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].disabled) return o;
  }
  return e;
}
function xr(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].disabled) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].disabled) return o;
  }
  return e;
}
function Na(e, t, n) {
  return ln(e, n) === ln(t, n);
}
function Oo({ parentSelector: e, siblingSelector: t, onKeyDown: n, loop: o = !0, activateOnFocus: r = !1, dir: s = "rtl", orientation: i }) {
  return (a) => {
    n?.(a);
    const c = Array.from(ln(a.currentTarget, e)?.querySelectorAll(t) || []).filter((b) => Na(a.currentTarget, b, e)), u = c.findIndex((b) => a.currentTarget === b), f = xr(u, c, o), h = wr(u, c, o), d = s === "rtl" ? h : f, m = s === "rtl" ? f : h;
    switch (a.key) {
      case "ArrowRight":
        i === "horizontal" && (a.stopPropagation(), a.preventDefault(), c[d].focus(), r && c[d].click());
        break;
      case "ArrowLeft":
        i === "horizontal" && (a.stopPropagation(), a.preventDefault(), c[m].focus(), r && c[m].click());
        break;
      case "ArrowUp":
        i === "vertical" && (a.stopPropagation(), a.preventDefault(), c[h].focus(), r && c[h].click());
        break;
      case "ArrowDown":
        i === "vertical" && (a.stopPropagation(), a.preventDefault(), c[f].focus(), r && c[f].click());
        break;
      case "Home":
        a.stopPropagation(), a.preventDefault(), c[xr(-1, c, !1)]?.focus();
        break;
      case "End":
        a.stopPropagation(), a.preventDefault(), c[wr(c.length, c, !1)]?.focus();
    }
  };
}
const Oa = {
  app: 100,
  modal: 200,
  popover: 300,
  overlay: 400,
  max: 9999
};
function En(e) {
  return Oa[e];
}
const La = () => {
};
function Fa(e, t = { active: !0 }) {
  return typeof e != "function" || !t.active ? t.onKeyDown || La : (n) => {
    n.key === "Escape" && (e(n), t.onTrigger?.());
  };
}
function ne(e, t) {
  return (n) => {
    e?.(n), t?.(n);
  };
}
function $a(e, t, n) {
  return n ? Array.from(ln(n, t)?.querySelectorAll(e) || []).findIndex((o) => o === n) : null;
}
function Er(e) {
  return typeof e != "string" ? "" : e.charAt(0).toUpperCase() + e.slice(1);
}
const _a = ["mousedown", "touchstart"];
function za(e, t, n, o = !0, r = !1) {
  const s = p.useRef(null), i = t || _a, a = p.useEffectEvent((u) => {
    const { target: f } = u ?? {};
    if (!document.body.contains(f) && f?.tagName !== "HTML") return;
    const h = u.composedPath();
    Array.isArray(n) ? n.every((d) => !!d && !h.includes(d)) && e(u) : s.current && !h.includes(s.current) && e(u);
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
function Ba({ opened: e, shouldReturnFocus: t = !0 }) {
  const n = p.useRef(null), o = () => {
    n.current && "focus" in n.current && typeof n.current.focus == "function" && n.current?.focus({ preventScroll: !0 });
  };
  return vs(() => {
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
const Ua = /input|select|textarea|button|object/, Cs = "a, input, select, textarea, button, object, [tabindex]";
function Ha(e) {
  return e.style.display === "none";
}
function Va(e) {
  if (e.getAttribute("aria-hidden") || e.getAttribute("hidden") || e.getAttribute("type") === "hidden") return !1;
  let t = e;
  for (; t && !(t === document.body || t.nodeType === 11); ) {
    if (Ha(t)) return !1;
    t = t.parentNode;
  }
  return !0;
}
function js(e) {
  let t = e.getAttribute("tabindex");
  return t === null && (t = void 0), parseInt(t, 10);
}
function to(e) {
  const t = e.nodeName.toLowerCase(), n = !Number.isNaN(js(e));
  return (Ua.test(t) && !e.disabled || e instanceof HTMLAnchorElement && e.href || n) && Va(e);
}
function Ps(e) {
  const t = js(e);
  return (Number.isNaN(t) || t >= 0) && to(e);
}
function Ka(e) {
  return Array.from(e.querySelectorAll(Cs)).filter(Ps);
}
function Wa(e, t) {
  const n = Ka(e);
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
function Ga(e = !0) {
  const t = p.useRef(null), n = (r) => {
    let s = r.querySelector("[data-autofocus]");
    if (!s) {
      const i = Array.from(r.querySelectorAll(Cs));
      s = i.find(Ps) || i.find(to) || null, !s && to(r) && (s = r);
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
      s.key === "Tab" && t.current && Wa(t.current, s);
    };
    return document.addEventListener("keydown", r), () => document.removeEventListener("keydown", r);
  }, [e]), o;
}
function un(e, t) {
  if (typeof e == "function") return e(t);
  typeof e == "object" && e !== null && "current" in e && (e.current = t);
}
function qa(...e) {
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
function Ye(...e) {
  return p.useCallback(qa(...e), e);
}
function Ya(e = !1, t = {}) {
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
const Xa = ["mouse", "touch"], Ja = 10;
function Za(e, t = {}) {
  const { threshold: n = 400, events: o = Xa, cancelOnMove: r = !1, onStart: s, onFinish: i, onCancel: a } = t, c = p.useRef(!1), u = p.useRef(!1), f = p.useRef(-1), h = p.useRef(null);
  p.useEffect(() => () => window.clearTimeout(f.current), []);
  const d = o.join(",");
  return p.useMemo(() => {
    if (typeof e != "function") return {};
    const m = r !== !1, b = r === !0 ? Ja : r === !1 ? 0 : r, g = (E) => {
      !Sr(E) && !no(E) || (s && s(E), h.current = Rr(E), u.current = !0, f.current = window.setTimeout(() => {
        e(E), c.current = !0;
      }, n));
    }, y = (E) => {
      !Sr(E) && !no(E) || (c.current ? i && i(E) : u.current && a && a(E), c.current = !1, u.current = !1, h.current = null, f.current !== -1 && (window.clearTimeout(f.current), f.current = -1));
    }, v = (E) => {
      if (!m || !u.current || c.current) return;
      const x = Rr(E);
      if (!x || !h.current) return;
      const j = x.x - h.current.x, C = x.y - h.current.y;
      Math.sqrt(j * j + C * C) > b && y(E);
    }, w = {};
    return o.includes("mouse") && (w.onMouseDown = g, w.onMouseUp = y, w.onMouseLeave = y, m && (w.onMouseMove = v)), o.includes("touch") && (w.onTouchStart = g, w.onTouchEnd = y, w.onTouchCancel = y, m && (w.onTouchMove = v)), w;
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
function Rr(e) {
  if (no(e)) {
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
function no(e) {
  return window.TouchEvent ? e.nativeEvent instanceof TouchEvent : "touches" in e.nativeEvent;
}
function Sr(e) {
  return e.nativeEvent instanceof MouseEvent;
}
function Qa(e) {
  const t = vr.version;
  return typeof vr.version != "string" || t.startsWith("18.") ? e?.ref : e?.props?.ref;
}
function qt(e) {
  const t = p.Children.toArray(e);
  return t.length !== 1 || !Io(t[0]) ? null : t[0];
}
const ec = p.createContext({
  dir: "ltr",
  toggleDirection: () => {
  },
  setDirection: () => {
  }
});
function bt() {
  return p.use(ec);
}
function Rn() {
  return typeof window < "u";
}
function Tt(e) {
  return ks(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ye(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Xe(e) {
  var t;
  return (t = (ks(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function ks(e) {
  return Rn() ? e instanceof Node || e instanceof ye(e).Node : !1;
}
function te(e) {
  return Rn() ? e instanceof Element || e instanceof ye(e).Element : !1;
}
function Ne(e) {
  return Rn() ? e instanceof HTMLElement || e instanceof ye(e).HTMLElement : !1;
}
function dn(e) {
  return !Rn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ye(e).ShadowRoot;
}
function Sn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: o,
    display: r
  } = Ae(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && r !== "inline" && r !== "contents";
}
function tc(e) {
  return /^(table|td|th)$/.test(Tt(e));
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
const nc = /transform|translate|scale|rotate|perspective|filter/, oc = /paint|layout|strict|content/, dt = (e) => !!e && e !== "none";
let zn;
function Lo(e) {
  const t = te(e) ? Ae(e) : e;
  return dt(t.transform) || dt(t.translate) || dt(t.scale) || dt(t.rotate) || dt(t.perspective) || !jn() && (dt(t.backdropFilter) || dt(t.filter)) || nc.test(t.willChange || "") || oc.test(t.contain || "");
}
function rc(e) {
  let t = ct(e);
  for (; Ne(t) && !ot(t); ) {
    if (Lo(t))
      return t;
    if (Cn(t))
      return null;
    t = ct(t);
  }
  return null;
}
function jn() {
  return zn == null && (zn = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), zn;
}
function ot(e) {
  return /^(html|body|#document)$/.test(Tt(e));
}
function Ae(e) {
  return ye(e).getComputedStyle(e);
}
function Pn(e) {
  return te(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function ct(e) {
  if (Tt(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    dn(e) && e.host || // Fallback.
    Xe(e)
  );
  return dn(t) ? t.host : t;
}
function Ms(e) {
  const t = ct(e);
  return ot(t) ? (e.ownerDocument || e).body : Ne(t) && Sn(t) ? t : Ms(t);
}
function rt(e, t, n) {
  var o;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = Ms(e), s = r === ((o = e.ownerDocument) == null ? void 0 : o.body), i = ye(r);
  if (s) {
    const a = oo(i);
    return t.concat(i, i.visualViewport || [], Sn(r) ? r : [], a && n ? rt(a) : []);
  } else
    return t.concat(r, rt(r, [], n));
}
function oo(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
const sc = ["top", "right", "bottom", "left"], Te = Math.min, je = Math.max, fn = Math.round, en = Math.floor, Ge = (e) => ({
  x: e,
  y: e
}), ic = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ds(e, t, n) {
  return je(e, Te(t, n));
}
function Ue(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function He(e) {
  return e.split("-")[0];
}
function It(e) {
  return e.split("-")[1];
}
function Fo(e) {
  return e === "x" ? "y" : "x";
}
function $o(e) {
  return e === "y" ? "height" : "width";
}
function Me(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function _o(e) {
  return Fo(Me(e));
}
function ac(e, t, n) {
  n === void 0 && (n = !1);
  const o = It(e), r = _o(e), s = $o(r);
  let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[s] > t.floating[s] && (i = pn(i)), [i, pn(i)];
}
function cc(e) {
  const t = pn(e);
  return [ro(e), t, ro(t)];
}
function ro(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Cr = ["left", "right"], jr = ["right", "left"], lc = ["top", "bottom"], uc = ["bottom", "top"];
function dc(e, t, n) {
  switch (e) {
    case "top":
    case "bottom":
      return n ? t ? jr : Cr : t ? Cr : jr;
    case "left":
    case "right":
      return t ? lc : uc;
    default:
      return [];
  }
}
function fc(e, t, n, o) {
  const r = It(e);
  let s = dc(He(e), n === "start", o);
  return r && (s = s.map((i) => i + "-" + r), t && (s = s.concat(s.map(ro)))), s;
}
function pn(e) {
  const t = He(e);
  return ic[t] + e.slice(t.length);
}
function pc(e) {
  var t, n, o, r;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (n = e.right) != null ? n : 0,
    bottom: (o = e.bottom) != null ? o : 0,
    left: (r = e.left) != null ? r : 0
  };
}
function zo(e) {
  return typeof e != "number" ? pc(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function st(e) {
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
function hc() {
  const e = navigator.userAgentData;
  return e != null && e.platform ? e.platform : navigator.platform;
}
function mc() {
  const e = navigator.userAgentData;
  return e && Array.isArray(e.brands) ? e.brands.map((t) => {
    let {
      brand: n,
      version: o
    } = t;
    return n + "/" + o;
  }).join(" ") : navigator.userAgent;
}
function gc() {
  return /apple/i.test(navigator.vendor);
}
function bc() {
  return hc().toLowerCase().startsWith("mac") && !navigator.maxTouchPoints;
}
function yc() {
  return mc().includes("jsdom/");
}
const Pr = "data-floating-ui-focusable", vc = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
function kr(e) {
  let t = e.activeElement;
  for (; ((n = t) == null || (n = n.shadowRoot) == null ? void 0 : n.activeElement) != null; ) {
    var n;
    t = t.shadowRoot.activeElement;
  }
  return t;
}
function Bt(e, t) {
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
function St(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function Bn(e, t) {
  if (t == null)
    return !1;
  if ("composedPath" in e)
    return e.composedPath().includes(t);
  const n = e;
  return n.target != null && t.contains(n.target);
}
function wc(e) {
  return e.matches("html,body");
}
function ft(e) {
  return e?.ownerDocument || document;
}
function xc(e) {
  return Ne(e) && e.matches(vc);
}
function Ec(e) {
  if (!e || yc()) return !0;
  try {
    return e.matches(":focus-visible");
  } catch {
    return !0;
  }
}
function Rc(e) {
  return e ? e.hasAttribute(Pr) ? e : e.querySelector("[" + Pr + "]") || e : null;
}
function rn(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...rn(e, r.id, n)]);
}
function Sc(e) {
  return "nativeEvent" in e;
}
function so(e, t) {
  const n = ["mouse", "pen"];
  return n.push("", void 0), n.includes(e);
}
var Cc = typeof document < "u", jc = function() {
}, Be = Cc ? p.useLayoutEffect : jc;
const Pc = {
  ...ws
};
function tn(e) {
  const t = p.useRef(e);
  return Be(() => {
    t.current = e;
  }), t;
}
const kc = Pc.useInsertionEffect, Mc = kc || ((e) => e());
function _e(e) {
  const t = p.useRef(() => {
  });
  return Mc(() => {
    t.current = e;
  }), p.useCallback(function() {
    for (var n = arguments.length, o = new Array(n), r = 0; r < n; r++)
      o[r] = arguments[r];
    return t.current == null ? void 0 : t.current(...o);
  }, []);
}
function Mr(e, t, n) {
  let {
    reference: o,
    floating: r
  } = e;
  const s = Me(t), i = _o(t), a = $o(i), c = He(t), u = s === "y", f = o.x + o.width / 2 - r.width / 2, h = o.y + o.height / 2 - r.height / 2, d = o[a] / 2 - r[a] / 2;
  let m;
  switch (c) {
    case "top":
      m = {
        x: f,
        y: o.y - r.height
      };
      break;
    case "bottom":
      m = {
        x: f,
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
  const b = It(t);
  return b && (m[i] += d * (b === "end" ? 1 : -1) * (n && u ? -1 : 1)), m;
}
async function Dc(e, t) {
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
    elementContext: h = "floating",
    altBoundary: d = !1,
    padding: m = 0
  } = Ue(t, e), b = zo(m), y = a[d ? h === "floating" ? "reference" : "floating" : h], v = st(await s.getClippingRect({
    element: (n = await (s.isElement == null ? void 0 : s.isElement(y))) == null || n ? y : y.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(a.floating)),
    boundary: u,
    rootBoundary: f,
    strategy: c
  })), w = h === "floating" ? {
    x: o,
    y: r,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(a.floating)), x = await (s.isElement == null ? void 0 : s.isElement(E)) && await (s.getScale == null ? void 0 : s.getScale(E)) || {
    x: 1,
    y: 1
  }, j = st(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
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
const Ac = 50, Tc = async (e, t, n) => {
  const {
    placement: o = "bottom",
    strategy: r = "absolute",
    middleware: s = [],
    platform: i
  } = n, a = i.detectOverflow ? i : {
    ...i,
    detectOverflow: Dc
  }, c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let u = await i.getElementRects({
    reference: e,
    floating: t,
    strategy: r
  }), {
    x: f,
    y: h
  } = Mr(u, o, c), d = o, m = 0;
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
      reset: C
    } = await w({
      x: f,
      y: h,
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
    f = E ?? f, h = x ?? h, b[v] = {
      ...b[v],
      ...j
    }, C && m < Ac && (m++, typeof C == "object" && (C.placement && (d = C.placement), C.rects && (u = C.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: t,
      strategy: r
    }) : C.rects), {
      x: f,
      y: h
    } = Mr(u, d, c)), g = -1);
  }
  return {
    x: f,
    y: h,
    placement: d,
    strategy: r,
    middlewareData: b
  };
}, Ic = (e) => ({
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
    } = Ue(e, t) || {};
    if (u == null)
      return {};
    const h = zo(f), d = {
      x: n,
      y: o
    }, m = _o(r), b = $o(m), g = await i.getDimensions(u), y = m === "y", v = y ? "top" : "left", w = y ? "bottom" : "right", E = y ? "clientHeight" : "clientWidth", x = s.reference[b] + s.reference[m] - d[m] - s.floating[b], j = d[m] - s.reference[m], C = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
    let M = C ? C[E] : 0;
    (!M || !await (i.isElement == null ? void 0 : i.isElement(C))) && (M = a.floating[E] || s.floating[b]);
    const T = x / 2 - j / 2, $ = M / 2 - g[b] / 2 - 1, N = Te(h[v], $), O = Te(h[w], $), z = M - g[b] - O, L = M / 2 - g[b] / 2 + T, R = Ds(N, L, z), _ = !c.arrow && It(r) != null && L !== R && s.reference[b] / 2 - (L < N ? N : O) - g[b] / 2 < 0, F = _ ? L < N ? L - N : L - z : 0;
    return {
      [m]: d[m] + F,
      data: {
        [m]: R,
        centerOffset: L - R - F,
        ..._ && {
          alignmentOffset: F
        }
      },
      reset: _
    };
  }
}), Nc = function(e) {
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
        crossAxis: h = !0,
        fallbackPlacements: d,
        fallbackStrategy: m = "bestFit",
        fallbackAxisSideDirection: b = "none",
        flipAlignment: g = !0,
        ...y
      } = Ue(e, t);
      if ((n = s.arrow) != null && n.alignmentOffset)
        return {};
      const v = He(r), w = Me(a), E = He(a) === a, x = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), j = d || (E || !g ? [pn(a)] : cc(a)), C = b !== "none";
      !d && C && j.push(...fc(a, g, b, x));
      const M = [a, ...j], T = await c.detectOverflow(t, y), $ = [];
      let N = ((o = s.flip) == null ? void 0 : o.overflows) || [];
      if (f && $.push(T[v]), h) {
        const R = ac(r, i, x);
        $.push(T[R[0]], T[R[1]]);
      }
      if (N = [...N, {
        placement: r,
        overflows: $
      }], !$.every((R) => R <= 0)) {
        var O, z;
        const R = (((O = s.flip) == null ? void 0 : O.index) || 0) + 1, _ = M[R];
        if (_ && (!(h === "alignment" ? w !== Me(_) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        N.every((S) => Me(S.placement) === w ? S.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: N
            },
            reset: {
              placement: _
            }
          };
        let F = (z = N.filter((P) => P.overflows[0] <= 0).sort((P, S) => P.overflows[1] - S.overflows[1])[0]) == null ? void 0 : z.placement;
        if (!F)
          switch (m) {
            case "bestFit": {
              var L;
              const P = (L = N.filter((S) => {
                if (C) {
                  const I = Me(S.placement);
                  return I === w || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  I === "y";
                }
                return !0;
              }).map((S) => [S.placement, S.overflows.filter((I) => I > 0).reduce((I, D) => I + D, 0)]).sort((S, I) => S[1] - I[1])[0]) == null ? void 0 : L[0];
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
function Dr(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Ar(e) {
  return sc.some((t) => e[t] >= 0);
}
const Oc = function(e) {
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
      } = Ue(e, t);
      switch (r) {
        case "referenceHidden": {
          const i = await o.detectOverflow(t, {
            ...s,
            elementContext: "reference"
          }), a = Dr(i, n.reference);
          return {
            data: {
              referenceHiddenOffsets: a,
              referenceHidden: Ar(a)
            }
          };
        }
        case "escaped": {
          const i = await o.detectOverflow(t, {
            ...s,
            altBoundary: !0
          }), a = Dr(i, n.floating);
          return {
            data: {
              escapedOffsets: a,
              escaped: Ar(a)
            }
          };
        }
        default:
          return {};
      }
    }
  };
};
function As(e) {
  const t = Te(...e.map((s) => s.left)), n = Te(...e.map((s) => s.top)), o = je(...e.map((s) => s.right)), r = je(...e.map((s) => s.bottom));
  return {
    x: t,
    y: n,
    width: o - t,
    height: r - n
  };
}
function Lc(e) {
  const t = e.slice().sort((r, s) => r.y - s.y), n = [];
  let o = null;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !o || s.y - o.y > o.height / 2 ? n.push([s]) : n[n.length - 1].push(s), o = s;
  }
  return n.map((r) => st(As(r)));
}
const Fc = function(e) {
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
      } = Ue(e, t), f = Array.from(await (s.getClientRects == null ? void 0 : s.getClientRects(o.reference)) || []);
      if (!f.length)
        return {};
      const h = Lc(f), d = st(As(f)), m = zo(a);
      function b() {
        if (h.length === 2 && (h[0].left > h[1].right || h[1].left > h[0].right) && c != null && u != null)
          return h.find((y) => c > y.left - m.left && c < y.right + m.right && u > y.top - m.top && u < y.bottom + m.bottom) || d;
        if (h.length >= 2) {
          if (Me(n) === "y") {
            const C = h[0], M = h[h.length - 1], T = He(n) === "top", $ = C.top, N = M.bottom, O = T ? C.left : M.left, z = T ? C.right : M.right;
            return st({
              x: O,
              y: $,
              width: z - O,
              height: N - $
            });
          }
          const y = He(n) === "left", v = je(...h.map((C) => C.right)), w = Te(...h.map((C) => C.left)), E = h.filter((C) => y ? C.left === w : C.right === v), x = E[0].top, j = E[E.length - 1].bottom;
          return st({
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
}, Ts = /* @__PURE__ */ new Set(["left", "top"]);
async function $c(e, t) {
  const {
    placement: n,
    platform: o,
    elements: r
  } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = He(n), a = It(n), c = Me(n) === "y", u = Ts.has(i) ? -1 : 1, f = s && c ? -1 : 1, h = Ue(t, e);
  let {
    mainAxis: d,
    crossAxis: m,
    alignmentAxis: b
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return a && typeof b == "number" && (m = a === "end" ? b * -1 : b), c ? {
    x: m * f,
    y: d * u
  } : {
    x: d * u,
    y: m * f
  };
}
const _c = function(e) {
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
      } = t, c = await $c(t, e);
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
}, zc = function(e) {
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
      } = Ue(e, t), f = {
        x: n,
        y: o
      }, h = await s.detectOverflow(t, u), d = Me(r), m = Fo(d);
      let b = f[m], g = f[d];
      const y = (w, E) => Ds(E + h[w === "y" ? "top" : "left"], E, E - h[w === "y" ? "bottom" : "right"]);
      i && (b = y(m, b)), a && (g = y(d, g));
      const v = c.fn({
        ...t,
        [m]: b,
        [d]: g
      });
      return {
        ...v,
        data: {
          x: v.x - n,
          y: v.y - o,
          enabled: {
            [m]: i,
            [d]: a
          }
        }
      };
    }
  };
}, Bc = function(e) {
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
        crossAxis: h = !0
      } = Ue(e, t), d = {
        x: r,
        y: s
      }, m = Me(i), b = Fo(m);
      let g = d[b], y = d[m];
      const v = Ue(u, t), w = typeof v == "number" ? {
        mainAxis: v,
        crossAxis: 0
      } : {
        mainAxis: (n = v.mainAxis) != null ? n : 0,
        crossAxis: (o = v.crossAxis) != null ? o : 0
      };
      if (f) {
        const j = b === "y" ? "height" : "width", C = a.reference[b] - a.floating[j] + w.mainAxis, M = a.reference[b] + a.reference[j] - w.mainAxis;
        g < C ? g = C : g > M && (g = M);
      }
      if (h) {
        var E, x;
        const j = b === "y" ? "width" : "height", C = Ts.has(He(i)), M = a.reference[m] - a.floating[j] + (C && ((E = c.offset) == null ? void 0 : E[m]) || 0) + (C ? 0 : w.crossAxis), T = a.reference[m] + a.reference[j] + (C ? 0 : ((x = c.offset) == null ? void 0 : x[m]) || 0) - (C ? w.crossAxis : 0);
        y < M ? y = M : y > T && (y = T);
      }
      return {
        [b]: g,
        [m]: y
      };
    }
  };
}, Uc = function(e) {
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
      } = Ue(e, t), c = await r.detectOverflow(t, a), u = He(n), f = It(n), h = Me(n) === "y", {
        width: d,
        height: m
      } = o.floating;
      let b, g;
      u === "top" || u === "bottom" ? (b = u, g = f === (await (r.isRTL == null ? void 0 : r.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (g = u, b = f === "end" ? "top" : "bottom");
      const y = m - c.top - c.bottom, v = d - c.left - c.right, w = Te(m - c[b], y), E = Te(d - c[g], v), x = t.middlewareData.shift, j = !x;
      let C = w, M = E;
      x != null && x.enabled.x && (M = v), x != null && x.enabled.y && (C = y), j && !f && (h ? M = d - 2 * je(c.left, c.right) : C = m - 2 * je(c.top, c.bottom)), await i({
        ...t,
        availableWidth: M,
        availableHeight: C
      });
      const T = await r.getDimensions(s.floating);
      return d !== T.width || m !== T.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Is(e) {
  const t = Ae(e);
  let n = parseFloat(t.width) || 0, o = parseFloat(t.height) || 0;
  const r = Ne(e), s = r ? e.offsetWidth : n, i = r ? e.offsetHeight : o, a = fn(n) !== s || fn(o) !== i;
  return a && (n = s, o = i), {
    width: n,
    height: o,
    $: a
  };
}
function Bo(e) {
  return te(e) ? e : e.contextElement;
}
function Pt(e) {
  const t = Bo(e);
  if (!Ne(t))
    return Ge(1);
  const n = t.getBoundingClientRect(), {
    width: o,
    height: r,
    $: s
  } = Is(t);
  let i = (s ? fn(n.width) : n.width) / o, a = (s ? fn(n.height) : n.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!a || !Number.isFinite(a)) && (a = 1), {
    x: i,
    y: a
  };
}
const Hc = /* @__PURE__ */ Ge(0);
function Ns(e) {
  const t = ye(e);
  return !jn() || !t.visualViewport ? Hc : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function Vc(e, t, n) {
  return t === void 0 && (t = !1), !!n && t && n === ye(e);
}
function pt(e, t, n, o) {
  t === void 0 && (t = !1), n === void 0 && (n = !1);
  const r = e.getBoundingClientRect(), s = Bo(e);
  let i = Ge(1);
  t && (o ? te(o) && (i = Pt(o)) : i = Pt(e));
  const a = Vc(s, n, o) ? Ns(s) : Ge(0);
  let c = (r.left + a.x) / i.x, u = (r.top + a.y) / i.y, f = r.width / i.x, h = r.height / i.y;
  if (s && o) {
    const d = ye(s), m = te(o) ? ye(o) : o;
    let b = d, g = oo(b);
    for (; g && m !== b; ) {
      const y = Pt(g), v = g.getBoundingClientRect(), w = Ae(g), E = v.left + (g.clientLeft + parseFloat(w.paddingLeft)) * y.x, x = v.top + (g.clientTop + parseFloat(w.paddingTop)) * y.y;
      c *= y.x, u *= y.y, f *= y.x, h *= y.y, c += E, u += x, b = ye(g), g = oo(b);
    }
  }
  return st({
    width: f,
    height: h,
    x: c,
    y: u
  });
}
function kn(e, t) {
  const n = Pn(e).scrollLeft;
  return t ? t.left + n : pt(Xe(e)).left + n;
}
function Os(e, t) {
  const n = e.getBoundingClientRect(), o = n.left + t.scrollLeft - kn(e, n), r = n.top + t.scrollTop;
  return {
    x: o,
    y: r
  };
}
function Kc(e) {
  let {
    elements: t,
    rect: n,
    offsetParent: o,
    strategy: r
  } = e;
  const s = r === "fixed", i = Xe(o), a = t ? Cn(t.floating) : !1;
  if (o === i || a && s)
    return n;
  let c = {
    scrollLeft: 0,
    scrollTop: 0
  }, u = Ge(1);
  const f = Ge(0), h = Ne(o);
  if ((h || !s) && ((Tt(o) !== "body" || Sn(i)) && (c = Pn(o)), h)) {
    const m = pt(o);
    u = Pt(o), f.x = m.x + o.clientLeft, f.y = m.y + o.clientTop;
  }
  const d = i && !h && !s ? Os(i, c) : Ge(0);
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + f.x + d.x,
    y: n.y * u.y - c.scrollTop * u.y + f.y + d.y
  };
}
function Wc(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Gc(e) {
  const t = Pn(e), n = e.ownerDocument.body, o = je(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), r = je(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight);
  let s = -t.scrollLeft + kn(e);
  const i = -t.scrollTop;
  return Ae(n).direction === "rtl" && (s += je(e.clientWidth, n.clientWidth) - o), {
    width: o,
    height: r,
    x: s,
    y: i
  };
}
const qc = 25;
function Yc(e, t, n) {
  n === void 0 && (n = "viewport");
  const o = n === "layoutViewport", r = ye(e), s = Xe(e), i = r.visualViewport;
  let a = s.clientWidth, c = s.clientHeight, u = 0, f = 0;
  if (i) {
    const d = !jn() || t === "fixed";
    o ? d || (u = -i.offsetLeft, f = -i.offsetTop) : (a = i.width, c = i.height, d && (u = i.offsetLeft, f = i.offsetTop));
  }
  if (kn(s) <= 0) {
    const d = s.ownerDocument, m = d.body, b = getComputedStyle(m), g = d.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, y = Math.abs(s.clientWidth - m.clientWidth - g), v = getComputedStyle(s).scrollbarGutter === "stable both-edges" ? y / 2 : y;
    v <= qc && (a -= v);
  }
  return {
    width: a,
    height: c,
    x: u,
    y: f
  };
}
function Xc(e, t) {
  const n = pt(e, !0, t === "fixed"), o = n.top + e.clientTop, r = n.left + e.clientLeft, s = Pt(e), i = e.clientWidth * s.x, a = e.clientHeight * s.y, c = r * s.x, u = o * s.y;
  return {
    width: i,
    height: a,
    x: c,
    y: u
  };
}
function Tr(e, t, n) {
  let o;
  if (t === "viewport" || t === "layoutViewport")
    o = Yc(e, n, t);
  else if (t === "document")
    o = Gc(Xe(e));
  else if (te(t))
    o = Xc(t, n);
  else {
    const r = Ns(e);
    o = {
      x: t.x - r.x,
      y: t.y - r.y,
      width: t.width,
      height: t.height
    };
  }
  return st(o);
}
function Jc(e, t) {
  const n = t.get(e);
  if (n)
    return n;
  let o = rt(e, [], !1).filter((a) => te(a) && Tt(a) !== "body"), r = null;
  const s = Ae(e).position === "fixed";
  let i = s ? ct(e) : e;
  for (; te(i) && !ot(i); ) {
    const a = Ae(i), c = Lo(i), u = r ? r.position : s ? "fixed" : "";
    !c && (u === "fixed" || u === "absolute" && a.position === "static") ? o = o.filter((h) => h !== i) : r = a, i = ct(i);
  }
  return t.set(e, o), o;
}
function Zc(e) {
  let {
    element: t,
    boundary: n,
    rootBoundary: o,
    strategy: r
  } = e;
  const i = [...n === "clippingAncestors" ? Cn(t) ? [] : Jc(t, this._c) : [].concat(n), o], a = Tr(t, i[0], r);
  let c = a.top, u = a.right, f = a.bottom, h = a.left;
  for (let d = 1; d < i.length; d++) {
    const m = Tr(t, i[d], r);
    c = je(m.top, c), u = Te(m.right, u), f = Te(m.bottom, f), h = je(m.left, h);
  }
  return {
    width: u - h,
    height: f - c,
    x: h,
    y: c
  };
}
function Qc(e) {
  const {
    width: t,
    height: n
  } = Is(e);
  return {
    width: t,
    height: n
  };
}
function el(e, t, n) {
  const o = Ne(t), r = Xe(t), s = n === "fixed", i = pt(e, !0, s, t);
  let a = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const c = Ge(0);
  if ((o || !s) && ((Tt(t) !== "body" || Sn(r)) && (a = Pn(t)), o)) {
    const d = pt(t, !0, s, t);
    c.x = d.x + t.clientLeft, c.y = d.y + t.clientTop;
  }
  !o && r && (c.x = kn(r));
  const u = r && !o && !s ? Os(r, a) : Ge(0), f = i.left + a.scrollLeft - c.x - u.x, h = i.top + a.scrollTop - c.y - u.y;
  return {
    x: f,
    y: h,
    width: i.width,
    height: i.height
  };
}
function Un(e) {
  return Ae(e).position === "static";
}
function Ir(e, t) {
  if (!Ne(e) || Ae(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let n = e.offsetParent;
  return Xe(e) === n && (n = n.ownerDocument.body), n;
}
function Ls(e, t) {
  const n = ye(e);
  if (Cn(e))
    return n;
  if (!Ne(e)) {
    let r = ct(e);
    for (; r && !ot(r); ) {
      if (te(r) && !Un(r))
        return r;
      r = ct(r);
    }
    return n;
  }
  let o = Ir(e, t);
  for (; o && tc(o) && Un(o); )
    o = Ir(o, t);
  return o && ot(o) && Un(o) && !Lo(o) ? n : o || rc(e) || n;
}
const tl = async function(e) {
  const t = this.getOffsetParent || Ls, n = this.getDimensions, o = await n(e.floating);
  return {
    reference: el(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: o.width,
      height: o.height
    }
  };
};
function nl(e) {
  return Ae(e).direction === "rtl";
}
const ol = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Kc,
  getDocumentElement: Xe,
  getClippingRect: Zc,
  getOffsetParent: Ls,
  getElementRects: tl,
  getClientRects: Wc,
  getDimensions: Qc,
  getScale: Pt,
  isElement: te,
  isRTL: nl
};
function Fs(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function rl(e, t, n) {
  let o = null, r;
  const s = Xe(e);
  function i() {
    var f;
    clearTimeout(r), (f = o) == null || f.disconnect(), o = null;
  }
  function a(f, h) {
    f === void 0 && (f = !1), h === void 0 && (h = 1), i();
    const d = e.getBoundingClientRect(), {
      left: m,
      top: b,
      width: g,
      height: y
    } = d;
    if (f || t(), !g || !y)
      return;
    const v = en(b), w = en(s.clientWidth - (m + g)), E = en(s.clientHeight - (b + y)), x = en(m), C = {
      rootMargin: -v + "px " + -w + "px " + -E + "px " + -x + "px",
      threshold: je(0, Te(1, h)) || 1
    };
    let M = !0;
    function T($) {
      const N = $[0].intersectionRatio;
      if (!Fs(d, e.getBoundingClientRect()))
        return a();
      if (N !== h) {
        if (!M)
          return a();
        N ? a(!1, N) : r = setTimeout(() => {
          a(!1, 1e-7);
        }, 1e3);
      }
      M = !1;
    }
    try {
      o = new IntersectionObserver(T, {
        ...C,
        // Handle <iframe>s
        root: s.ownerDocument
      });
    } catch {
      o = new IntersectionObserver(T, C);
    }
    o.observe(e);
  }
  const c = ye(e), u = () => a(n);
  return c.addEventListener("resize", u), a(!0), () => {
    c.removeEventListener("resize", u), i();
  };
}
function Nr(e, t, n, o) {
  o === void 0 && (o = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: s = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: a = typeof IntersectionObserver == "function",
    animationFrame: c = !1
  } = o, u = Bo(e), f = r || s ? [...u ? rt(u) : [], ...t ? rt(t) : []] : [];
  f.forEach((v) => {
    r && v.addEventListener("scroll", n), s && v.addEventListener("resize", n);
  });
  const h = u && a ? rl(u, n, s) : null;
  let d = -1, m = null;
  i && (m = new ResizeObserver((v) => {
    let [w] = v;
    w && w.target === u && m && t && (m.unobserve(t), cancelAnimationFrame(d), d = requestAnimationFrame(() => {
      var E;
      (E = m) == null || E.observe(t);
    })), n();
  }), u && !c && m.observe(u), t && m.observe(t));
  let b, g = c ? pt(e) : null;
  c && y();
  function y() {
    const v = pt(e);
    g && !Fs(g, v) && n(), g = v, b = requestAnimationFrame(y);
  }
  return n(), () => {
    var v;
    f.forEach((w) => {
      r && w.removeEventListener("scroll", n), s && w.removeEventListener("resize", n);
    }), h?.(), (v = m) == null || v.disconnect(), m = null, c && cancelAnimationFrame(b);
  };
}
const sl = _c, il = zc, al = Nc, cl = Uc, ll = Oc, Or = Ic, ul = Fc, dl = Bc, fl = (e, t, n) => {
  const o = /* @__PURE__ */ new Map(), r = n ?? {}, s = {
    ...ol,
    ...r.platform,
    _c: o
  };
  return Tc(e, t, {
    ...r,
    platform: s
  });
};
var pl = typeof document < "u", hl = function() {
}, sn = pl ? p.useLayoutEffect : hl;
function hn(e, t) {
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
        if (!hn(e[o], t[o]))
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
      if (!(s === "_owner" && e.$$typeof) && !hn(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function $s(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Lr(e, t) {
  const n = $s(e);
  return Math.round(t * n) / n;
}
function Hn(e) {
  const t = p.useRef(e);
  return sn(() => {
    t.current = e;
  }), t;
}
function ml(e) {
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
  } = e, [f, h] = p.useState({
    x: 0,
    y: 0,
    strategy: n,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [d, m] = p.useState(o);
  hn(d, o) || m(o);
  const [b, g] = p.useState(null), [y, v] = p.useState(null), w = p.useCallback((S) => {
    S !== C.current && (C.current = S, g(S));
  }, []), E = p.useCallback((S) => {
    S !== M.current && (M.current = S, v(S));
  }, []), x = s || b, j = i || y, C = p.useRef(null), M = p.useRef(null), T = p.useRef(f), $ = c != null, N = Hn(c), O = Hn(r), z = Hn(u), L = p.useCallback(() => {
    if (!C.current || !M.current)
      return;
    const S = {
      placement: t,
      strategy: n,
      middleware: d
    };
    O.current && (S.platform = O.current), fl(C.current, M.current, S).then((I) => {
      const D = {
        ...I,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: z.current !== !1
      };
      R.current && !hn(T.current, D) && (T.current = D, xs.flushSync(() => {
        h(D);
      }));
    });
  }, [d, t, n, O, z]);
  sn(() => {
    u === !1 && T.current.isPositioned && (T.current.isPositioned = !1, h((S) => ({
      ...S,
      isPositioned: !1
    })));
  }, [u]);
  const R = p.useRef(!1);
  sn(() => (R.current = !0, () => {
    R.current = !1;
  }), []), sn(() => {
    if (x && (C.current = x), j && (M.current = j), x && j) {
      if (N.current)
        return N.current(x, j, L);
      L();
    }
  }, [x, j, L, N, $]);
  const _ = p.useMemo(() => ({
    reference: C,
    floating: M,
    setReference: w,
    setFloating: E
  }), [w, E]), F = p.useMemo(() => ({
    reference: x,
    floating: j
  }), [x, j]), P = p.useMemo(() => {
    const S = {
      position: n,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return S;
    const I = Lr(F.floating, f.x), D = Lr(F.floating, f.y);
    return a ? {
      ...S,
      transform: "translate(" + I + "px, " + D + "px)",
      ...$s(F.floating) >= 1.5 && {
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
const gl = (e) => {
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
      return o && t(o) ? o.current != null ? Or({
        element: o.current,
        padding: r
      }).fn(n) : {} : o ? Or({
        element: o,
        padding: r
      }).fn(n) : {};
    }
  };
}, bl = (e, t) => {
  const n = sl(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, yl = (e, t) => {
  const n = il(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, vl = (e, t) => ({
  fn: dl(e).fn,
  options: [e, t]
}), wl = (e, t) => {
  const n = al(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, xl = (e, t) => {
  const n = cl(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, El = (e, t) => {
  const n = ll(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Fr = (e, t) => {
  const n = ul(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
}, Rl = (e, t) => {
  const n = gl(e);
  return {
    name: n.name,
    fn: n.fn,
    options: [e, t]
  };
};
function $f(e) {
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
const Sl = "data-floating-ui-focusable", $r = "active", _r = "selected", Cl = {
  ...ws
};
let zr = !1, jl = 0;
const Br = () => (
  // Ensure the id is unique with multiple independent versions of Floating UI
  // on <React 18
  "floating-ui-" + Math.random().toString(36).slice(2, 6) + jl++
);
function Pl() {
  const [e, t] = p.useState(() => zr ? Br() : void 0);
  return Be(() => {
    e == null && t(Br());
  }, []), p.useEffect(() => {
    zr = !0;
  }, []), e;
}
const kl = Cl.useId, _s = kl || Pl;
function Ml() {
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
const Dl = /* @__PURE__ */ p.createContext(null), Al = /* @__PURE__ */ p.createContext(null), Uo = () => {
  var e;
  return ((e = p.useContext(Dl)) == null ? void 0 : e.id) || null;
}, Ho = () => p.useContext(Al);
function Vo(e) {
  return "data-floating-ui-" + e;
}
function we(e) {
  e.current !== -1 && (clearTimeout(e.current), e.current = -1);
}
const Ur = /* @__PURE__ */ Vo("safe-polygon");
function an(e, t, n) {
  if (n && !so(n))
    return 0;
  if (typeof e == "number")
    return e;
  if (typeof e == "function") {
    const o = e();
    return typeof o == "number" ? o : o?.[t];
  }
  return e?.[t];
}
function Vn(e) {
  return typeof e == "function" ? e() : e;
}
function Tl(e, t) {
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
    restMs: h = 0,
    move: d = !0
  } = t, m = Ho(), b = Uo(), g = tn(u), y = tn(c), v = tn(n), w = tn(h), E = p.useRef(), x = p.useRef(-1), j = p.useRef(), C = p.useRef(-1), M = p.useRef(!0), T = p.useRef(!1), $ = p.useRef(() => {
  }), N = p.useRef(!1), O = _e(() => {
    var P;
    const S = (P = r.current.openEvent) == null ? void 0 : P.type;
    return S?.includes("mouse") && S !== "mousedown";
  });
  p.useEffect(() => {
    if (!a) return;
    function P(S) {
      let {
        open: I
      } = S;
      I || (we(x), we(C), M.current = !0, N.current = !1);
    }
    return s.on("openchange", P), () => {
      s.off("openchange", P);
    };
  }, [a, s]), p.useEffect(() => {
    if (!a || !g.current || !n) return;
    function P(I) {
      O() && o(!1, I, "hover");
    }
    const S = ft(i.floating).documentElement;
    return S.addEventListener("mouseleave", P), () => {
      S.removeEventListener("mouseleave", P);
    };
  }, [i.floating, n, o, a, g, O]);
  const z = p.useCallback(function(P, S, I) {
    S === void 0 && (S = !0), I === void 0 && (I = "hover");
    const D = an(y.current, "close", E.current);
    D && !j.current ? (we(x), x.current = window.setTimeout(() => o(!1, P, I), D)) : S && (we(x), o(!1, P, I));
  }, [y, o]), L = _e(() => {
    $.current(), j.current = void 0;
  }), R = _e(() => {
    if (T.current) {
      const P = ft(i.floating).body;
      P.style.pointerEvents = "", P.removeAttribute(Ur), T.current = !1;
    }
  }), _ = _e(() => r.current.openEvent ? ["click", "mousedown"].includes(r.current.openEvent.type) : !1);
  p.useEffect(() => {
    if (!a) return;
    function P(B) {
      if (we(x), M.current = !1, f && !so(E.current) || Vn(w.current) > 0 && !an(y.current, "open"))
        return;
      const K = an(y.current, "open", E.current);
      K ? x.current = window.setTimeout(() => {
        v.current || o(!0, B, "hover");
      }, K) : n || o(!0, B, "hover");
    }
    function S(B) {
      if (_()) {
        R();
        return;
      }
      $.current();
      const K = ft(i.floating);
      if (we(C), N.current = !1, g.current && r.current.floatingContext) {
        n || we(x), j.current = g.current({
          ...r.current.floatingContext,
          tree: m,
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
      (E.current !== "touch" || !Bt(i.floating, B.relatedTarget)) && z(B);
    }
    function I(B) {
      _() || r.current.floatingContext && (g.current == null || g.current({
        ...r.current.floatingContext,
        tree: m,
        x: B.clientX,
        y: B.clientY,
        onClose() {
          R(), L(), _() || z(B);
        }
      })(B));
    }
    function D() {
      we(x);
    }
    function X(B) {
      _() || z(B, !1);
    }
    if (te(i.domReference)) {
      const B = i.domReference, K = i.floating;
      return n && B.addEventListener("mouseleave", I), d && B.addEventListener("mousemove", P, {
        once: !0
      }), B.addEventListener("mouseenter", P), B.addEventListener("mouseleave", S), K && (K.addEventListener("mouseleave", I), K.addEventListener("mouseenter", D), K.addEventListener("mouseleave", X)), () => {
        n && B.removeEventListener("mouseleave", I), d && B.removeEventListener("mousemove", P), B.removeEventListener("mouseenter", P), B.removeEventListener("mouseleave", S), K && (K.removeEventListener("mouseleave", I), K.removeEventListener("mouseenter", D), K.removeEventListener("mouseleave", X));
      };
    }
  }, [i, a, e, f, d, z, L, R, o, n, v, m, y, g, r, _, w]), Be(() => {
    var P;
    if (a && n && (P = g.current) != null && (P = P.__options) != null && P.blockPointerEvents && O()) {
      T.current = !0;
      const I = i.floating;
      if (te(i.domReference) && I) {
        var S;
        const D = ft(i.floating).body;
        D.setAttribute(Ur, "");
        const X = i.domReference, B = m == null || (S = m.nodesRef.current.find((K) => K.id === b)) == null || (S = S.context) == null ? void 0 : S.elements.floating;
        return B && (B.style.pointerEvents = ""), D.style.pointerEvents = "none", X.style.pointerEvents = "auto", I.style.pointerEvents = "auto", () => {
          D.style.pointerEvents = "", X.style.pointerEvents = "", I.style.pointerEvents = "";
        };
      }
    }
  }, [a, n, b, i, m, g, O]), Be(() => {
    n || (E.current = void 0, N.current = !1, L(), R());
  }, [n, L, R]), p.useEffect(() => () => {
    L(), we(x), we(C), R();
  }, [a, i.domReference, L, R]);
  const F = p.useMemo(() => {
    function P(S) {
      E.current = S.pointerType;
    }
    return {
      onPointerDown: P,
      onPointerEnter: P,
      onMouseMove(S) {
        const {
          nativeEvent: I
        } = S;
        function D() {
          !M.current && !v.current && o(!0, I, "hover");
        }
        f && !so(E.current) || n || Vn(w.current) === 0 || N.current && S.movementX ** 2 + S.movementY ** 2 < 2 || (we(C), E.current === "touch" ? D() : (N.current = !0, C.current = window.setTimeout(D, Vn(w.current))));
      }
    };
  }, [f, o, n, v, w]);
  return p.useMemo(() => a ? {
    reference: F
  } : {}, [a, F]);
}
const io = () => {
}, zs = /* @__PURE__ */ p.createContext({
  delay: 0,
  initialDelay: 0,
  timeoutMs: 0,
  currentId: null,
  setCurrentId: io,
  setState: io,
  isInstantPhase: !1
}), Il = () => p.useContext(zs);
function _f(e) {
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
  return Be(() => {
    r.currentId ? i.current === null ? i.current = r.currentId : r.isInstantPhase || s({
      isInstantPhase: !0
    }) : (r.isInstantPhase && s({
      isInstantPhase: !1
    }), i.current = null);
  }, [r.currentId, r.isInstantPhase]), /* @__PURE__ */ l.jsx(zs.Provider, {
    value: p.useMemo(() => ({
      ...r,
      setState: s,
      setCurrentId: a
    }), [r, a]),
    children: t
  });
}
function zf(e, t) {
  t === void 0 && (t = {});
  const {
    open: n,
    onOpenChange: o,
    floatingId: r
  } = e, {
    id: s,
    enabled: i = !0
  } = t, a = s ?? r, c = Il(), {
    currentId: u,
    setCurrentId: f,
    initialDelay: h,
    setState: d,
    timeoutMs: m
  } = c;
  return Be(() => {
    i && u && (d({
      delay: {
        open: 1,
        close: an(h, "close")
      }
    }), u !== a && o(!1));
  }, [i, a, o, d, u, h]), Be(() => {
    function b() {
      o(!1), d({
        delay: h,
        currentId: null
      });
    }
    if (i && u && !n && u === a) {
      if (m) {
        const g = window.setTimeout(b, m);
        return () => {
          clearTimeout(g);
        };
      }
      b();
    }
  }, [i, n, d, u, a, o, h, m]), Be(() => {
    i && (f === io || !n || f(a));
  }, [i, n, f, a]), c;
}
function Kn(e, t) {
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
function Nl(e) {
  return "composedPath" in e ? e.composedPath()[0] : e.target;
}
const Ol = {
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  click: "onClick"
}, Ll = {
  pointerdown: "onPointerDownCapture",
  mousedown: "onMouseDownCapture",
  click: "onClickCapture"
}, Hr = (e) => {
  var t, n;
  return {
    escapeKey: typeof e == "boolean" ? e : (t = e?.escapeKey) != null ? t : !1,
    outsidePress: typeof e == "boolean" ? e : (n = e?.outsidePress) != null ? n : !0
  };
};
function Bf(e, t) {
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
    referencePressEvent: h = "pointerdown",
    ancestorScroll: d = !1,
    bubbles: m,
    capture: b
  } = t, g = Ho(), y = _e(typeof c == "function" ? c : () => !1), v = typeof c == "function" ? y : c, w = p.useRef(!1), {
    escapeKey: E,
    outsidePress: x
  } = Hr(m), {
    escapeKey: j,
    outsidePress: C
  } = Hr(b), M = p.useRef(!1), T = _e((R) => {
    var _;
    if (!n || !i || !a || R.key !== "Escape" || M.current)
      return;
    const F = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, P = g ? rn(g.nodesRef.current, F) : [];
    if (!E && (R.stopPropagation(), P.length > 0)) {
      let S = !0;
      if (P.forEach((I) => {
        var D;
        if ((D = I.context) != null && D.open && !I.context.dataRef.current.__escapeKeyBubbles) {
          S = !1;
          return;
        }
      }), !S)
        return;
    }
    o(!1, Sc(R) ? R.nativeEvent : R, "escape-key");
  }), $ = _e((R) => {
    var _;
    const F = () => {
      var P;
      T(R), (P = St(R)) == null || P.removeEventListener("keydown", F);
    };
    (_ = St(R)) == null || _.addEventListener("keydown", F);
  }), N = _e((R) => {
    var _;
    const F = s.current.insideReactTree;
    s.current.insideReactTree = !1;
    const P = w.current;
    if (w.current = !1, u === "click" && P || F || typeof v == "function" && !v(R))
      return;
    const S = St(R), I = "[" + Vo("inert") + "]", D = ft(r.floating).querySelectorAll(I);
    let X = te(S) ? S : null;
    for (; X && !ot(X); ) {
      const V = ct(X);
      if (ot(V) || !te(V))
        break;
      X = V;
    }
    if (D.length && te(S) && !wc(S) && // Clicked on a direct ancestor (e.g. FloatingOverlay).
    !Bt(S, r.floating) && // If the target root element contains none of the markers, then the
    // element was injected after the floating element rendered.
    Array.from(D).every((V) => !Bt(X, V)))
      return;
    if (Ne(S) && L) {
      const V = ot(S), q = Ae(S), oe = /auto|scroll/, Y = V || oe.test(q.overflowX), W = V || oe.test(q.overflowY), re = Y && S.clientWidth > 0 && S.scrollWidth > S.clientWidth, ae = W && S.clientHeight > 0 && S.scrollHeight > S.clientHeight, Q = q.direction === "rtl", ve = ae && (Q ? R.offsetX <= S.offsetWidth - S.clientWidth : R.offsetX > S.clientWidth), ge = re && R.offsetY > S.clientHeight;
      if (ve || ge)
        return;
    }
    const B = (_ = s.current.floatingContext) == null ? void 0 : _.nodeId, K = g && rn(g.nodesRef.current, B).some((V) => {
      var q;
      return Bn(R, (q = V.context) == null ? void 0 : q.elements.floating);
    });
    if (Bn(R, r.floating) || Bn(R, r.domReference) || K)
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
  }), O = _e((R) => {
    var _;
    const F = () => {
      var P;
      N(R), (P = St(R)) == null || P.removeEventListener(u, F);
    };
    (_ = St(R)) == null || _.addEventListener(u, F);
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
      window.clearTimeout(R), M.current = !0;
    }
    function P() {
      R = window.setTimeout(
        () => {
          M.current = !1;
        },
        // 0ms or 1ms don't work in Safari. 5ms appears to consistently work.
        // Only apply to WebKit for the test to remain 0ms.
        jn() ? 5 : 0
      );
    }
    const S = ft(r.floating);
    a && (S.addEventListener("keydown", j ? $ : T, j), S.addEventListener("compositionstart", F), S.addEventListener("compositionend", P)), v && S.addEventListener(u, C ? O : N, C);
    let I = [];
    return d && (te(r.domReference) && (I = rt(r.domReference)), te(r.floating) && (I = I.concat(rt(r.floating))), !te(r.reference) && r.reference && r.reference.contextElement && (I = I.concat(rt(r.reference.contextElement)))), I = I.filter((D) => {
      var X;
      return D !== ((X = S.defaultView) == null ? void 0 : X.visualViewport);
    }), I.forEach((D) => {
      D.addEventListener("scroll", _);
    }), () => {
      a && (S.removeEventListener("keydown", j ? $ : T, j), S.removeEventListener("compositionstart", F), S.removeEventListener("compositionend", P)), v && S.removeEventListener(u, C ? O : N, C), I.forEach((D) => {
        D.removeEventListener("scroll", _);
      }), window.clearTimeout(R);
    };
  }, [s, r, a, v, u, n, o, d, i, E, x, T, j, $, N, C, O]), p.useEffect(() => {
    s.current.insideReactTree = !1;
  }, [s, v, u]);
  const z = p.useMemo(() => ({
    onKeyDown: T,
    ...f && {
      [Ol[h]]: (R) => {
        o(!1, R.nativeEvent, "reference-press");
      },
      ...h !== "click" && {
        onClick(R) {
          o(!1, R.nativeEvent, "reference-press");
        }
      }
    }
  }), [T, o, f, h]), L = p.useMemo(() => {
    function R(_) {
      _.button === 0 && (w.current = !0);
    }
    return {
      onKeyDown: T,
      onMouseDown: R,
      onMouseUp: R,
      [Ll[u]]: () => {
        s.current.insideReactTree = !0;
      }
    };
  }, [T, u, s]);
  return p.useMemo(() => i ? {
    reference: z,
    floating: L
  } : {}, [i, z, L]);
}
function Fl(e) {
  const {
    open: t = !1,
    onOpenChange: n,
    elements: o
  } = e, r = _s(), s = p.useRef({}), [i] = p.useState(() => Ml()), a = Uo() != null, [c, u] = p.useState(o.reference), f = _e((m, b, g) => {
    s.current.openEvent = m ? b : void 0, i.emit("openchange", {
      open: m,
      event: b,
      reason: g,
      nested: a
    }), n?.(m, b, g);
  }), h = p.useMemo(() => ({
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
    refs: h
  }), [t, f, d, i, r, h]);
}
function Bs(e) {
  var t, n;
  let {
    elements: o,
    ...r
  } = e === void 0 ? {} : e;
  const {
    nodeId: s
  } = r, i = Fl({
    ...r,
    elements: {
      reference: (t = o?.reference) != null ? t : null,
      floating: (n = o?.floating) != null ? n : null
    }
  }), a = r.rootContext || i, c = a.elements, [u, f] = p.useState(null), [h, d] = p.useState(null), b = c?.domReference || u, g = p.useRef(null), y = Ho();
  Be(() => {
    b && (g.current = b);
  }, [b]);
  const v = ml({
    ...r,
    elements: {
      ...c,
      ...h && {
        reference: h
      }
    }
  }), w = p.useCallback((M) => {
    const T = te(M) ? {
      getBoundingClientRect: () => M.getBoundingClientRect(),
      getClientRects: () => M.getClientRects(),
      contextElement: M
    } : M;
    d(T), v.refs.setReference(T);
  }, [v.refs]), E = p.useCallback((M) => {
    (te(M) || M === null) && (g.current = M, f(M)), (te(v.refs.reference.current) || v.refs.reference.current === null || // Don't allow setting virtual elements using the old technique back to
    // `null` to support `positionReference` + an unstable `reference`
    // callback ref.
    M !== null && !te(M)) && v.refs.setReference(M);
  }, [v.refs]), x = p.useMemo(() => ({
    ...v.refs,
    setReference: E,
    setPositionReference: w,
    domReference: g
  }), [v.refs, E, w]), j = p.useMemo(() => ({
    ...v.elements,
    domReference: b
  }), [v.elements, b]), C = p.useMemo(() => ({
    ...v,
    ...a,
    refs: x,
    elements: j,
    nodeId: s
  }), [v, x, j, s, a]);
  return Be(() => {
    a.dataRef.current.floatingContext = C;
    const M = y?.nodesRef.current.find((T) => T.id === s);
    M && (M.context = C);
  }), p.useMemo(() => ({
    ...v,
    context: C,
    refs: x,
    elements: j
  }), [v, x, j, C]);
}
function Wn() {
  return bc() && gc();
}
function Uf(e, t) {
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
  } = t, u = p.useRef(!1), f = p.useRef(-1), h = p.useRef(!0);
  p.useEffect(() => {
    if (!a) return;
    const m = ye(i.domReference);
    function b() {
      !n && Ne(i.domReference) && i.domReference === kr(ft(i.domReference)) && (u.current = !0);
    }
    function g() {
      h.current = !0;
    }
    function y() {
      h.current = !1;
    }
    return m.addEventListener("blur", b), Wn() && (m.addEventListener("keydown", g, !0), m.addEventListener("pointerdown", y, !0)), () => {
      m.removeEventListener("blur", b), Wn() && (m.removeEventListener("keydown", g, !0), m.removeEventListener("pointerdown", y, !0));
    };
  }, [i.domReference, n, a]), p.useEffect(() => {
    if (!a) return;
    function m(b) {
      let {
        reason: g
      } = b;
      (g === "reference-press" || g === "escape-key") && (u.current = !0);
    }
    return r.on("openchange", m), () => {
      r.off("openchange", m);
    };
  }, [r, a]), p.useEffect(() => () => {
    we(f);
  }, []);
  const d = p.useMemo(() => ({
    onMouseLeave() {
      u.current = !1;
    },
    onFocus(m) {
      if (u.current) return;
      const b = St(m.nativeEvent);
      if (c && te(b)) {
        if (Wn() && !m.relatedTarget) {
          if (!h.current && !xc(b))
            return;
        } else if (!Ec(b))
          return;
      }
      o(!0, m.nativeEvent, "focus");
    },
    onBlur(m) {
      u.current = !1;
      const b = m.relatedTarget, g = m.nativeEvent, y = te(b) && b.hasAttribute(Vo("focus-guard")) && b.getAttribute("data-type") === "outside";
      f.current = window.setTimeout(() => {
        var v;
        const w = kr(i.domReference ? i.domReference.ownerDocument : document);
        !b && w === i.domReference || Bt((v = s.current.floatingContext) == null ? void 0 : v.refs.floating.current, w) || Bt(i.domReference, w) || y || o(!1, g, "focus");
      });
    }
  }), [s, i.domReference, o, c]);
  return p.useMemo(() => a ? {
    reference: d
  } : {}, [a, d]);
}
function Gn(e, t, n) {
  const o = /* @__PURE__ */ new Map(), r = n === "item";
  let s = e;
  if (r && e) {
    const {
      [$r]: i,
      [_r]: a,
      ...c
    } = e;
    s = c;
  }
  return {
    ...n === "floating" && {
      tabIndex: -1,
      [Sl]: ""
    },
    ...s,
    ...t.map((i) => {
      const a = i ? i[n] : null;
      return typeof a == "function" ? e ? a(e) : null : a;
    }).concat(e).reduce((i, a) => (a && Object.entries(a).forEach((c) => {
      let [u, f] = c;
      if (!(r && [$r, _r].includes(u)))
        if (u.indexOf("on") === 0) {
          if (o.has(u) || o.set(u, []), typeof f == "function") {
            var h;
            (h = o.get(u)) == null || h.push(f), i[u] = function() {
              for (var d, m = arguments.length, b = new Array(m), g = 0; g < m; g++)
                b[g] = arguments[g];
              return (d = o.get(u)) == null ? void 0 : d.map((y) => y(...b)).find((y) => y !== void 0);
            };
          }
        } else
          i[u] = f;
    }), i), {})
  };
}
function $l(e) {
  e === void 0 && (e = []);
  const t = e.map((a) => a?.reference), n = e.map((a) => a?.floating), o = e.map((a) => a?.item), r = p.useCallback(
    (a) => Gn(a, e, "reference"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    t
  ), s = p.useCallback(
    (a) => Gn(a, e, "floating"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    n
  ), i = p.useCallback(
    (a) => Gn(a, e, "item"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    o
  );
  return p.useMemo(() => ({
    getReferenceProps: r,
    getFloatingProps: s,
    getItemProps: i
  }), [r, s, i]);
}
const _l = /* @__PURE__ */ new Map([["select", "listbox"], ["combobox", "listbox"], ["label", !1]]);
function Hf(e, t) {
  var n, o;
  t === void 0 && (t = {});
  const {
    open: r,
    elements: s,
    floatingId: i
  } = e, {
    enabled: a = !0,
    role: c = "dialog"
  } = t, u = _s(), f = ((n = s.domReference) == null ? void 0 : n.id) || u, h = p.useMemo(() => {
    var w;
    return ((w = Rc(s.floating)) == null ? void 0 : w.id) || i;
  }, [s.floating, i]), d = (o = _l.get(c)) != null ? o : c, b = Uo() != null, g = p.useMemo(() => d === "tooltip" || c === "label" ? {
    ["aria-" + (c === "label" ? "labelledby" : "describedby")]: r ? h : void 0
  } : {
    "aria-expanded": r ? "true" : "false",
    "aria-haspopup": d === "alertdialog" ? "dialog" : d,
    "aria-controls": r ? h : void 0,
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
  }, [d, h, b, r, f, c]), y = p.useMemo(() => {
    const w = {
      id: h,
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
  }, [d, h, f, c]), v = p.useCallback((w) => {
    let {
      active: E,
      selected: x
    } = w;
    const j = {
      role: "option",
      ...E && {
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
  return p.useMemo(() => a ? {
    reference: g,
    floating: y,
    item: v
  } : {}, [a, g, y, v]);
}
function Us(e, t, n) {
  return n === void 0 && (n = !0), e.filter((r) => {
    var s;
    return r.parentId === t && (!n || ((s = r.context) == null ? void 0 : s.open));
  }).flatMap((r) => [r, ...Us(e, r.id, n)]);
}
function Vr(e, t) {
  const [n, o] = e;
  let r = !1;
  const s = t.length;
  for (let i = 0, a = s - 1; i < s; a = i++) {
    const [c, u] = t[i] || [0, 0], [f, h] = t[a] || [0, 0];
    u >= o != h >= o && n <= (f - c) * (o - u) / (h - u) + c && (r = !r);
  }
  return r;
}
function zl(e, t) {
  return e[0] >= t.x && e[0] <= t.x + t.width && e[1] >= t.y && e[1] <= t.y + t.height;
}
function Bl(e) {
  e === void 0 && (e = {});
  const {
    buffer: t = 0.5,
    blockPointerEvents: n = !1,
    requireIntent: o = !0
  } = e, r = {
    current: -1
  };
  let s = !1, i = null, a = null, c = typeof performance < "u" ? performance.now() : 0;
  function u(h, d) {
    const m = performance.now(), b = m - c;
    if (i === null || a === null || b === 0)
      return i = h, a = d, c = m, null;
    const g = h - i, y = d - a, w = Math.sqrt(g * g + y * y) / b;
    return i = h, a = d, c = m, w;
  }
  const f = (h) => {
    let {
      x: d,
      y: m,
      placement: b,
      elements: g,
      onClose: y,
      nodeId: v,
      tree: w
    } = h;
    return function(x) {
      function j() {
        we(r), y();
      }
      if (we(r), !g.domReference || !g.floating || b == null || d == null || m == null)
        return;
      const {
        clientX: C,
        clientY: M
      } = x, T = [C, M], $ = Nl(x), N = x.type === "mouseleave", O = Kn(g.floating, $), z = Kn(g.domReference, $), L = g.domReference.getBoundingClientRect(), R = g.floating.getBoundingClientRect(), _ = b.split("-")[0], F = d > R.right - R.width / 2, P = m > R.bottom - R.height / 2, S = zl(T, L), I = R.width > L.width, D = R.height > L.height, X = (I ? L : R).left, B = (I ? L : R).right, K = (D ? L : R).top, se = (D ? L : R).bottom;
      if (O && (s = !0, !N))
        return;
      if (z && (s = !1), z && !N) {
        s = !0;
        return;
      }
      if (N && te(x.relatedTarget) && Kn(g.floating, x.relatedTarget) || w && Us(w.nodesRef.current, v).length)
        return;
      if (_ === "top" && m >= L.bottom - 1 || _ === "bottom" && m <= L.top + 1 || _ === "left" && d >= L.right - 1 || _ === "right" && d <= L.left + 1)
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
      if (!Vr([C, M], V)) {
        if (s && !S)
          return j();
        if (!N && o) {
          const oe = u(x.clientX, x.clientY);
          if (oe !== null && oe < 0.1)
            return j();
        }
        Vr([C, M], q([d, m])) ? !s && o && (r.current = window.setTimeout(j, 40)) : j();
      }
    };
  };
  return f.__options = {
    blockPointerEvents: n
  }, f;
}
var Hs = { root: "m_515a97f8" };
const Ko = pe((e) => {
  const t = Z("VisuallyHidden", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = lt({
    name: "VisuallyHidden",
    classes: Hs,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c
  });
  return /* @__PURE__ */ l.jsx(qe, {
    component: "span",
    ...f("root"),
    ...u
  });
});
Ko.classes = Hs;
Ko.displayName = "@mantine/core/VisuallyHidden";
function Kr(e, t, n, o) {
  return e === "center" || o === "center" ? { top: t } : e === "end" ? { bottom: n } : e === "start" ? { top: n } : {};
}
function Wr(e, t, n, o, r) {
  return e === "center" || o === "center" ? { left: t } : e === "end" ? { [r === "ltr" ? "right" : "left"]: n } : e === "start" ? { [r === "ltr" ? "left" : "right"]: n } : {};
}
const Ul = {
  bottom: "borderTopLeftRadius",
  left: "borderTopRightRadius",
  right: "borderBottomLeftRadius",
  top: "borderBottomRightRadius"
};
function Hl({ position: e, arrowSize: t, dir: n }) {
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
function Vl({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, arrowX: s, arrowY: i, dir: a }) {
  if (r === "merge") {
    const d = Hl({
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
    [Ul[c]]: o
  }, h = -t / 2;
  return c === "left" ? {
    ...f,
    ...Kr(u, i, n, r),
    right: h,
    borderLeftColor: "transparent",
    borderBottomColor: "transparent",
    clipPath: "polygon(100% 0, 0 0, 100% 100%)"
  } : c === "right" ? {
    ...f,
    ...Kr(u, i, n, r),
    left: h,
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 100%)"
  } : c === "top" ? {
    ...f,
    ...Wr(u, s, n, r, a),
    bottom: h,
    borderTopColor: "transparent",
    borderLeftColor: "transparent",
    clipPath: "polygon(0 100%, 100% 100%, 100% 0)"
  } : c === "bottom" ? {
    ...f,
    ...Wr(u, s, n, r, a),
    top: h,
    borderBottomColor: "transparent",
    borderRightColor: "transparent",
    clipPath: "polygon(0 100%, 0 0, 100% 0)"
  } : {};
}
function Kl({ position: e, dir: t }) {
  const [n, o] = e.split("-");
  if (!o) return;
  const r = o === "start" && t === "ltr" || o === "end" && t === "rtl";
  if (n === "bottom") return r ? { borderTopLeftRadius: 0 } : { borderTopRightRadius: 0 };
  if (n === "top") return r ? { borderBottomLeftRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "left") return o === "start" ? { borderTopRightRadius: 0 } : { borderBottomRightRadius: 0 };
  if (n === "right") return o === "start" ? { borderTopLeftRadius: 0 } : { borderBottomLeftRadius: 0 };
}
function Vs({ position: e, arrowSize: t, arrowOffset: n, arrowRadius: o, arrowPosition: r, visible: s, arrowX: i, arrowY: a, style: c, ...u }) {
  const { dir: f } = bt();
  return s ? /* @__PURE__ */ l.jsx("div", {
    role: "presentation",
    ...u,
    style: {
      ...c,
      ...Vl({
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
Vs.displayName = "@mantine/core/FloatingArrow";
function Ks(e, t) {
  if (e === "rtl" && (t.includes("right") || t.includes("left"))) {
    const [n, o] = t.split("-"), r = n === "right" ? "left" : "right";
    return o === void 0 ? r : `${r}-${o}`;
  }
  return t;
}
function Wl({ open: e, close: t, openDelay: n, closeDelay: o }) {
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
var Ws = { root: "m_9814e45f" };
const Gl = { zIndex: En("modal") }, Gs = Wt((e, { gradient: t, color: n, backgroundOpacity: o, blur: r, radius: s, zIndex: i }) => ({ root: {
  "--overlay-bg": t || (n !== void 0 || o !== void 0) && Sa(n || "#000", o ?? 0.6) || void 0,
  "--overlay-filter": r ? `blur(${at(r)})` : void 0,
  "--overlay-radius": s === void 0 ? void 0 : Mo(s),
  "--overlay-z-index": i?.toString()
} })), kt = wn((e) => {
  const t = Z("Overlay", Gl, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, fixed: c, center: u, children: f, radius: h, zIndex: d, gradient: m, blur: b, color: g, backgroundOpacity: y, mod: v, attributes: w, ...E } = t, x = lt({
    name: "Overlay",
    props: t,
    classes: Ws,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: w,
    vars: a,
    varsResolver: Gs
  });
  return /* @__PURE__ */ l.jsx(qe, {
    ...x("root"),
    mod: [{
      center: u,
      fixed: c
    }, v],
    ...E,
    children: f
  });
});
kt.classes = Ws;
kt.varsResolver = Gs;
kt.displayName = "@mantine/core/Overlay";
function qn(e) {
  const t = document.createElement("div");
  return t.setAttribute("data-portal", "true"), typeof e.className == "string" && t.classList.add(...e.className.split(" ").filter(Boolean)), typeof e.style == "object" && Object.assign(t.style, e.style), typeof e.id == "string" && t.setAttribute("id", e.id), t;
}
let xt = null;
function ql({ target: e, reuseTargetNode: t, ...n }) {
  if (e)
    return typeof e == "string" ? document.querySelector(e) || qn(n) : e;
  if (t) {
    if (xt) {
      if (document.body.contains(xt)) return xt;
      xt = null;
    }
    const o = document.querySelector("[data-mantine-shared-portal-node]");
    if (o)
      return xt = o, o;
    const r = qn(n);
    return r.setAttribute("data-mantine-shared-portal-node", "true"), document.body.appendChild(r), xt = r, r;
  }
  return qn(n);
}
const Yl = { reuseTargetNode: !0 }, qs = pe((e) => {
  const { children: t, target: n, reuseTargetNode: o, ref: r, ...s } = Z("Portal", Yl, e), [i, a] = p.useState(!1), c = p.useRef(null);
  return Qn(() => (a(!0), c.current = ql({
    target: n,
    reuseTargetNode: o,
    ...s
  }), un(r, c.current), !n && !o && c.current && document.body.appendChild(c.current), () => {
    !n && !o && c.current && document.body.removeChild(c.current);
  }), [n]), !i || !c.current ? null : xs.createPortal(/* @__PURE__ */ l.jsx(l.Fragment, { children: t }), c.current);
});
qs.displayName = "@mantine/core/Portal";
const Mn = pe(({ withinPortal: e = !0, children: t, ...n }) => Es() === "test" || !e ? /* @__PURE__ */ l.jsx(l.Fragment, { children: t }) : /* @__PURE__ */ l.jsx(qs, {
  ...n,
  children: t
}));
Mn.displayName = "@mantine/core/OptionalPortal";
const [Xl, Dn] = No("Popover component was not found in the tree");
function Ys({ childProps: e, disabled: t, opened: n, longPressDelay: o = 500, setReference: r, open: s }) {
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
  }, h = ne(e.onMouseDown, (b) => {
    t || b.button === 2 && b.stopPropagation();
  }), d = ne(e.onContextMenu, (b) => {
    t || b.defaultPrevented || (b.preventDefault(), !a.current && (f(b.clientX, b.clientY, b.currentTarget), i.current && (a.current = !0)));
  }), m = Za((b) => {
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
function Xs(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("PopoverContextMenu", null, e), r = qt(t);
  if (!r) throw new Error("Popover.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = Dn(), i = Ys({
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
Xs.displayName = "@mantine/core/PopoverContextMenu";
function Wo({ children: e, active: t = !0, refProp: n = "ref", innerRef: o }) {
  const r = Ga(t), s = Ye(r, o), i = qt(e);
  return i ? p.cloneElement(i, { [n]: s }) : e;
}
function Js(e) {
  return /* @__PURE__ */ l.jsx(Ko, {
    tabIndex: -1,
    "data-autofocus": !0,
    ...e
  });
}
Wo.displayName = "@mantine/core/FocusTrap";
Js.displayName = "@mantine/core/FocusTrapInitialFocus";
Wo.InitialFocus = Js;
var Zs = {
  dropdown: "m_38a85659",
  arrow: "m_a31dc6c1",
  overlay: "m_3d7bc908"
};
const Go = pe((e) => {
  const t = Z("PopoverDropdown", null, e), { className: n, style: o, vars: r, children: s, onKeyDownCapture: i, variant: a, classNames: c, styles: u, ref: f, ...h } = t, d = Dn(), { dir: m } = bt(), b = d.arrowPosition === "merge" && d.withArrow ? Kl({
    position: d.placement,
    dir: m
  }) : void 0, g = Ba({
    opened: d.opened,
    shouldReturnFocus: d.returnFocus
  }), y = d.withRoles ? {
    "aria-labelledby": d.getTargetId(),
    id: d.getDropdownId(),
    role: "dialog",
    tabIndex: -1
  } : {}, v = Ye(f, d.floating);
  return d.disabled ? null : /* @__PURE__ */ l.jsx(Mn, {
    ...d.portalProps,
    withinPortal: d.withinPortal,
    children: /* @__PURE__ */ l.jsx(Do, {
      mounted: d.opened,
      ...d.transitionProps,
      transition: d.transitionProps?.transition || "fade",
      duration: d.transitionProps?.duration ?? 150,
      keepMounted: d.keepMounted,
      keepMountedMode: d.keepMountedMode,
      exitDuration: typeof d.transitionProps?.exitDuration == "number" ? d.transitionProps.exitDuration : d.transitionProps?.duration,
      children: (w) => /* @__PURE__ */ l.jsx(Wo, {
        active: d.trapFocus && d.opened,
        innerRef: v,
        children: /* @__PURE__ */ l.jsxs(qe, {
          ...y,
          ...h,
          variant: a,
          onKeyDownCapture: Fa(() => {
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
                width: d.width === "target" ? void 0 : at(d.width),
                ...d.referenceHidden ? { display: "none" } : null
              },
              d.resolvedStyles?.dropdown,
              u?.dropdown,
              o
            ]
          }),
          children: [s, /* @__PURE__ */ l.jsx(Vs, {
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
Go.classes = Zs;
Go.displayName = "@mantine/core/PopoverDropdown";
const Jl = {
  refProp: "ref",
  popupType: "dialog"
}, Qs = pe((e) => {
  const { children: t, refProp: n, popupType: o, ref: r, ...s } = Z("PopoverTarget", Jl, e), i = qt(t);
  if (!i) throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const a = s, c = Dn(), u = Ye(c.reference, Qa(i), r), f = c.withRoles ? {
    "aria-haspopup": o,
    "aria-expanded": c.opened,
    "aria-controls": c.opened ? c.getDropdownId() : void 0,
    id: c.getTargetId()
  } : {}, h = i.props;
  return p.cloneElement(i, {
    ...a,
    ...f,
    ...c.targetProps,
    className: Rs(c.targetProps.className, a.className, h.className),
    [n]: u,
    ...c.controlled ? null : { onClick: (d) => {
      c.onToggle(), h.onClick?.(d);
    } }
  });
});
Qs.displayName = "@mantine/core/PopoverTarget";
function Zl(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Ql(e, t, n, o) {
  const r = Zl(e.middlewares), s = [bl(e.offset), El()];
  if (r.flip && !n) {
    const i = typeof r.flip == "boolean" ? {} : r.flip, a = o ? {
      fallbackStrategy: "initialPlacement",
      ...i
    } : i;
    s.push(wl(a));
  }
  if (r.shift) {
    const i = typeof r.shift == "boolean" ? {} : r.shift;
    s.push(yl((a) => {
      const c = a.placement.startsWith("top") || a.placement.startsWith("bottom");
      return {
        limiter: vl(),
        padding: 5,
        ...e.width === "target" && c ? { mainAxis: !1 } : null,
        ...i
      };
    }));
  }
  return r.inline && s.push(typeof r.inline == "boolean" ? Fr() : Fr(r.inline)), s.push(Rl({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), (r.size || e.width === "target") && s.push(xl({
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
function eu(e) {
  const [t, n] = At({
    value: e.opened,
    defaultValue: e.defaultOpened,
    finalValue: !1,
    onChange: e.onChange
  }), o = p.useRef(t), r = p.useRef(!1), [s, i] = p.useState(null), a = e.preventPositionChangeWhenVisible !== !1, c = p.useRef(t);
  t !== c.current && (c.current = t, t && s !== null && i(null));
  const u = p.useRef(e.position);
  e.position !== u.current && (u.current = e.position, r.current = !1, s !== null && i(null));
  const f = p.useCallback(() => i(null), []), h = () => {
    t && !e.disabled && n(!1);
  }, d = () => {
    e.disabled || n(!t);
  }, m = Bs({
    open: t,
    strategy: e.strategy,
    placement: a ? s ?? e.position : e.position,
    middleware: Ql(e, () => m, a && s !== null, a),
    whileElementsMounted: e.keepMounted ? void 0 : Nr
  });
  p.useEffect(() => {
    if (!e.keepMounted) return;
    const g = m.refs.reference.current, y = m.refs.floating.current;
    if (t && g && y) return Nr(g, y, m.update);
  }, [
    e.keepMounted,
    t,
    m.update,
    m.elements.reference,
    m.elements.floating
  ]), Qn(() => {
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
  const b = p.useRef(m.placement);
  return Qn(() => {
    b.current !== m.placement && (b.current = m.placement, e.onPositionChange?.(m.placement));
  }, [m.placement]), vs(() => {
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
    onToggle: d,
    resetLockedPlacement: f
  };
}
const tu = {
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
  zIndex: En("popover"),
  __staticSelector: "Popover",
  width: "max-content"
}, ei = Wt((e, { radius: t, shadow: n }) => ({ dropdown: {
  "--popover-radius": t === void 0 ? void 0 : Mo(t),
  "--popover-shadow": Ca(n)
} }));
function me(e) {
  const t = Z("Popover", tu, e), { children: n, position: o, offset: r, onPositionChange: s, opened: i, transitionProps: a, onExitTransitionEnd: c, onEnterTransitionEnd: u, width: f, middlewares: h, withArrow: d, arrowSize: m, arrowOffset: b, arrowRadius: g, arrowPosition: y, unstyled: v, classNames: w, styles: E, closeOnClickOutside: x, withinPortal: j, portalProps: C, closeOnEscape: M, clickOutsideEvents: T, trapFocus: $, onClose: N, onDismiss: O, onOpen: z, onChange: L, zIndex: R, radius: _, shadow: F, id: P, defaultOpened: S, __staticSelector: I, withRoles: D, disabled: X, returnFocus: B, variant: K, keepMounted: se, keepMountedMode: V, vars: q, floatingStrategy: oe, withOverlay: Y, overlayProps: W, hideDetached: re, attributes: ae, preventPositionChangeWhenVisible: Q, ...ve } = t, ge = lt({
    name: I,
    props: t,
    classes: Zs,
    classNames: w,
    styles: E,
    unstyled: v,
    attributes: ae,
    rootSelector: "dropdown",
    vars: q,
    varsResolver: ei
  }), { resolvedStyles: Qe } = Ao({
    classNames: w,
    styles: E,
    props: t
  }), Re = p.useRef(null), [et, yt] = p.useState(null), [tt, Xt] = p.useState(null), { dir: Jt } = bt(), Zt = Es(), Lt = Ss(P), ee = eu({
    middlewares: h,
    width: f,
    position: Ks(Jt, o),
    offset: typeof r == "number" ? r + (d ? m / 2 : 0) : r,
    arrowRef: Re,
    arrowOffset: b,
    onPositionChange: s,
    opened: i,
    defaultOpened: S,
    onChange: L,
    onOpen: z,
    onClose: N,
    onDismiss: O,
    strategy: oe,
    disabled: X,
    preventPositionChangeWhenVisible: Q,
    keepMounted: se
  });
  za(() => {
    x && (ee.onClose(), O?.());
  }, T, [et, tt]);
  const Ft = p.useCallback((Ve) => {
    yt(Ve), ee.floating.refs.setReference(Ve);
  }, [ee.floating.refs.setReference]), vt = p.useCallback((Ve) => {
    Xt(Ve), ee.floating.refs.setFloating(Ve);
  }, [ee.floating.refs.setFloating]), Ln = p.useCallback(() => {
    a?.onExited?.(), c?.(), ee.resetLockedPlacement();
  }, [
    a?.onExited,
    c,
    ee.resetLockedPlacement
  ]), ut = p.useCallback(() => {
    a?.onEntered?.(), u?.();
  }, [a?.onEntered, u]);
  return /* @__PURE__ */ l.jsxs(Xl, {
    value: {
      returnFocus: B,
      disabled: X,
      controlled: ee.controlled,
      reference: Ft,
      floating: vt,
      x: ee.floating.x,
      y: ee.floating.y,
      arrowX: ee.floating?.middlewareData?.arrow?.x,
      arrowY: ee.floating?.middlewareData?.arrow?.y,
      opened: ee.opened,
      arrowRef: Re,
      transitionProps: {
        ...a,
        onExited: Ln,
        onEntered: ut
      },
      width: f,
      withArrow: d,
      arrowSize: m,
      arrowOffset: b,
      arrowRadius: g,
      arrowPosition: y,
      placement: ee.floating.placement,
      trapFocus: $,
      withinPortal: j,
      portalProps: C,
      zIndex: R,
      radius: _,
      shadow: F,
      closeOnEscape: M,
      onDismiss: O,
      onClose: ee.onClose,
      onToggle: ee.onToggle,
      getTargetId: () => Lt,
      getDropdownId: () => `${Lt}-dropdown`,
      withRoles: D,
      targetProps: ve,
      __staticSelector: I,
      classNames: w,
      styles: E,
      unstyled: v,
      variant: K,
      keepMounted: se,
      keepMountedMode: V,
      getStyles: ge,
      resolvedStyles: Qe,
      floatingStrategy: oe,
      referenceHidden: re && Zt !== "test" ? ee.floating.middlewareData.hide?.referenceHidden : !1
    },
    children: [n, Y && /* @__PURE__ */ l.jsx(Do, {
      transition: "fade",
      mounted: ee.opened,
      duration: a?.duration || 250,
      exitDuration: a?.exitDuration || 250,
      children: (Ve) => /* @__PURE__ */ l.jsx(Mn, {
        withinPortal: j,
        children: /* @__PURE__ */ l.jsx(kt, {
          ...W,
          ...ge("overlay", {
            className: W?.className,
            style: [Ve, W?.style]
          })
        })
      })
    })]
  });
}
me.Target = Qs;
me.Dropdown = Go;
me.ContextMenu = Xs;
me.varsResolver = ei;
me.displayName = "@mantine/core/Popover";
me.extend = (e) => e;
me.withProps = (e) => {
  const t = (n) => /* @__PURE__ */ l.jsx(me, {
    ...e,
    ...n
  });
  return t.extend = me.extend, t.displayName = `WithProps(${me.displayName})`, t;
};
function ti({ style: e, size: t = 16, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      ...e,
      width: at(t),
      height: at(t),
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
ti.displayName = "@mantine/core/AccordionChevron";
var ni = { root: "m_849cf0da" };
const nu = { underline: "hover" }, mn = wn((e) => {
  const { underline: t, className: n, unstyled: o, mod: r, ...s } = Z("Anchor", nu, e);
  return /* @__PURE__ */ l.jsx(Se, {
    component: "a",
    className: Rs({ [ni.root]: !o }, n),
    ...s,
    mod: [{ underline: t }, r],
    __staticSelector: "Anchor",
    unstyled: o
  });
});
mn.classes = ni;
mn.displayName = "@mantine/core/Anchor";
function oi({ size: e, style: t, ...n }) {
  const o = e !== void 0 ? {
    width: at(e),
    height: at(e),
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
function Vf({ indeterminate: e, ...t }) {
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
  }) : /* @__PURE__ */ l.jsx(oi, { ...t });
}
var ri = { root: "m_dc6f14e2" };
const si = Wt((e, { size: t }) => ({ root: { "--kbd-fz": ja(t, "kbd-fz") } })), An = pe((e) => {
  const t = Z("Kbd", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, attributes: c, ...u } = t, f = lt({
    name: "Kbd",
    classes: ri,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: c,
    vars: a,
    varsResolver: si
  });
  return /* @__PURE__ */ l.jsx(qe, {
    component: "kbd",
    ...f("root"),
    ...u
  });
});
An.classes = ri;
An.varsResolver = si;
An.displayName = "@mantine/core/Kbd";
var ii = {
  root: "m_6e45937b",
  loader: "m_e8eb006c",
  overlay: "m_df587f17"
};
const Gr = {
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  overlayProps: { backgroundOpacity: 0.75 },
  zIndex: En("overlay")
}, ai = Wt((e, { zIndex: t }) => ({ root: { "--lo-z-index": t?.toString() } })), Tn = pe((e) => {
  const t = Z("LoadingOverlay", Gr, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, transitionProps: c, loaderProps: u, overlayProps: f, visible: h, zIndex: d, attributes: m, onEnter: b, onEntered: g, onExit: y, onExited: v, ...w } = t, E = xn(), x = lt({
    name: "LoadingOverlay",
    classes: ii,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: m,
    vars: a,
    varsResolver: ai
  }), j = {
    ...Gr.overlayProps,
    ...f
  };
  return /* @__PURE__ */ l.jsx(Do, {
    transition: "fade",
    ...c,
    mounted: !!h,
    onEnter: b,
    onEntered: g,
    onExit: y,
    onExited: v,
    children: (C) => /* @__PURE__ */ l.jsxs(qe, {
      ...x("root", { style: C }),
      ...w,
      children: [
        /* @__PURE__ */ l.jsx(Pa, {
          unstyled: i,
          ...u,
          ...x("loader", {
            className: u?.className,
            style: u?.style
          })
        }),
        /* @__PURE__ */ l.jsx(kt, {
          ...j,
          ...x("overlay", {
            className: j?.className,
            style: j?.style
          }),
          darkHidden: !0,
          unstyled: i,
          color: f?.color || E.white
        }),
        /* @__PURE__ */ l.jsx(kt, {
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
Tn.classes = ii;
Tn.varsResolver = ai;
Tn.displayName = "@mantine/core/LoadingOverlay";
const [ou, xe] = No("Menu component was not found in the tree"), ci = p.createContext(null);
function li(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuCheckboxGroup", null, e), [s, i] = At({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), a = p.useCallback((c) => {
    i(s.includes(c) ? s.filter((u) => u !== c) : [...s, c]);
  }, [s, i]);
  return /* @__PURE__ */ l.jsx(ci, {
    value: {
      values: s,
      onChange: a
    },
    children: r
  });
}
li.displayName = "@mantine/core/MenuCheckboxGroup";
const Mt = p.createContext(null);
function ui({ role: e, checked: t, indicator: n, onSelect: o, color: r, closeMenuOnClick: s, rightSection: i, children: a, disabled: c, dataDisabled: u, className: f, style: h, styles: d, classNames: m, buttonRef: b, others: g }) {
  const y = xe(), v = p.use(Mt), w = xn(), { dir: E } = bt(), x = p.useRef(null), j = ne(g.onClick, () => {
    u || (o(), s && y.closeDropdownImmediately());
  }), C = ne(g.onMouseMove, () => {
    if (!y.hasSearch) return;
    const O = x.current?.closest("[data-menu-dropdown]");
    O && O.querySelectorAll("[data-menu-active]").forEach((z) => {
      z !== x.current && z.closest("[data-menu-dropdown]") === O && z.removeAttribute("data-menu-active");
    });
  }), M = ne(g.onKeyDown, (O) => {
    O.key === "ArrowLeft" && v && (v.close(), v.focusParentItem());
  }), T = r ? w.variantColorResolver({
    color: r,
    theme: w,
    variant: "light"
  }) : void 0, $ = r ? To({
    color: r,
    theme: w
  }) : null, N = y.alignItemsLabels !== "none" || t;
  return /* @__PURE__ */ l.jsxs(Gt, {
    onMouseDown: (O) => O.preventDefault(),
    ...g,
    unstyled: y.unstyled,
    tabIndex: y.menuItemTabIndex,
    ...y.getStyles("item", {
      className: f,
      style: h,
      styles: d,
      classNames: m
    }),
    ref: Ye(x, b),
    role: e,
    "aria-checked": t,
    disabled: c,
    "data-menu-item": !0,
    "data-checked": t || void 0,
    "data-disabled": c || u || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: C,
    onKeyDown: Oo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: y.loop,
      dir: E,
      orientation: "vertical",
      onKeyDown: M
    }),
    __vars: {
      "--menu-item-color": $?.isThemeColor && $?.shade === void 0 ? `var(--mantine-color-${$.color}-6)` : T?.color,
      "--menu-item-hover": T?.hover
    },
    children: [
      N && /* @__PURE__ */ l.jsx("div", {
        ...y.getStyles("itemIndicator", {
          styles: d,
          classNames: m
        }),
        "data-checked": t || void 0,
        children: t ? n : null
      }),
      a && /* @__PURE__ */ l.jsx("div", {
        ...y.getStyles("itemLabel", {
          styles: d,
          classNames: m
        }),
        "data-menu-item-label": !0,
        children: a
      }),
      i && /* @__PURE__ */ l.jsx("div", {
        ...y.getStyles("itemSection", {
          styles: d,
          classNames: m
        }),
        "data-position": "right",
        children: i
      })
    ]
  });
}
var Oe = {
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
const qo = pe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": h, value: d, checked: m, defaultChecked: b, onChange: g, checkIcon: y, ref: v, ...w } = Z("MenuCheckboxItem", null, e), E = xe(), x = p.use(ci), j = x && d !== void 0 ? x.values.includes(d) : void 0, [C, M] = At({
    value: m ?? j,
    defaultValue: b,
    finalValue: !1,
    onChange: g
  }), T = y ?? E.checkIcon ?? /* @__PURE__ */ l.jsx(oi, { size: 10 });
  return /* @__PURE__ */ l.jsx(ui, {
    role: "menuitemcheckbox",
    checked: C,
    indicator: T,
    onSelect: () => {
      g ? M(!C) : x && d !== void 0 ? x.onChange(d) : M(!C);
    },
    color: i,
    closeMenuOnClick: a,
    rightSection: c,
    disabled: f,
    dataDisabled: h,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: v,
    others: w,
    children: u
  });
});
qo.classes = Oe;
qo.displayName = "@mantine/core/MenuCheckboxItem";
function di(e) {
  const { children: t, disabled: n, longPressDelay: o } = Z("MenuContextMenu", null, e), r = qt(t);
  if (!r) throw new Error("Menu.ContextMenu component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = xe(), i = Dn(), a = Ys({
    childProps: r.props,
    disabled: n || i.disabled,
    opened: s.opened,
    longPressDelay: o,
    setReference: i.reference,
    open: () => s.openDropdown()
  });
  return p.cloneElement(r, a);
}
di.displayName = "@mantine/core/MenuContextMenu";
const Yo = pe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuDivider", null, e), a = xe();
  return /* @__PURE__ */ l.jsx(qe, {
    ...a.getStyles("divider", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Yo.classes = Oe;
Yo.displayName = "@mantine/core/MenuDivider";
const ru = 500;
function qr(e) {
  return ((e.querySelector("[data-menu-item-label]") ?? e).textContent ?? "").trim().toLowerCase();
}
function su(e) {
  return e.length > 1 && e.split("").every((t) => t === e[0]);
}
function fi({ enabled: e, opened: t, getDropdown: n }) {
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
    }, ru);
    const u = document.activeElement, f = u ? a.indexOf(u) : -1;
    let h = null;
    if (c.buffer.length === 1 || su(c.buffer)) {
      const d = c.buffer[0], m = f + 1;
      for (let b = 0; b < a.length; b += 1) {
        const g = (m + b) % a.length;
        if (qr(a[g]).startsWith(d)) {
          h = a[g];
          break;
        }
      }
    } else for (let d = 0; d < a.length; d += 1) if (qr(a[d]).startsWith(c.buffer)) {
      h = a[d];
      break;
    }
    h && (r.preventDefault(), h.focus());
  };
}
const Xo = pe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onKeyDown: c, children: u, ref: f, ...h } = Z("MenuDropdown", null, e), d = p.useRef(null), m = xe(), b = fi({
    enabled: !m.hasSearch,
    opened: m.opened,
    getDropdown: () => d.current
  }), g = ne(c, (w) => {
    b(w), !(w.defaultPrevented || m.hasSearch) && (w.key === "ArrowUp" || w.key === "ArrowDown") && (w.preventDefault(), d.current?.querySelectorAll("[data-menu-item]:not(:disabled)")[0]?.focus());
  }), y = ne(i, () => (m.trigger === "hover" || m.trigger === "click-hover") && m.openDropdown()), v = ne(a, () => (m.trigger === "hover" || m.trigger === "click-hover") && m.closeDropdown());
  return /* @__PURE__ */ l.jsxs(me.Dropdown, {
    ...h,
    onMouseEnter: y,
    onMouseLeave: v,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ye(f, d),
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
    }), u]
  });
});
Xo.classes = Oe;
Xo.displayName = "@mantine/core/MenuDropdown";
const Jo = wn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, leftSection: c, rightSection: u, children: f, disabled: h, "data-disabled": d, ref: m, ...b } = Z("MenuItem", null, e), g = xe(), y = p.use(Mt), v = xn(), { dir: w } = bt(), E = p.useRef(null), x = b, j = ne(x.onClick, () => {
    d || (typeof a == "boolean" ? a && g.closeDropdownImmediately() : g.closeOnItemClick && g.closeDropdownImmediately());
  }), C = ne(x.onMouseMove, () => {
    if (!g.hasSearch) return;
    const N = E.current?.closest("[data-menu-dropdown]");
    N && N.querySelectorAll("[data-menu-active]").forEach((O) => {
      O !== E.current && O.closest("[data-menu-dropdown]") === N && O.removeAttribute("data-menu-active");
    });
  }), M = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, T = i ? To({
    color: i,
    theme: v
  }) : null, $ = ne(x.onKeyDown, (N) => {
    N.key === "ArrowLeft" && y && (y.close(), y.focusParentItem());
  });
  return /* @__PURE__ */ l.jsxs(Gt, {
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
    ref: Ye(E, m),
    role: "menuitem",
    disabled: h,
    "data-menu-item": !0,
    "data-disabled": h || d || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: j,
    onMouseMove: C,
    onKeyDown: Oo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
      orientation: "vertical",
      onKeyDown: $
    }),
    __vars: {
      "--menu-item-color": T?.isThemeColor && T?.shade === void 0 ? `var(--mantine-color-${T.color}-6)` : M?.color,
      "--menu-item-hover": M?.hover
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
Jo.classes = Oe;
Jo.displayName = "@mantine/core/MenuItem";
const Zo = pe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...i } = Z("MenuLabel", null, e), a = xe();
  return /* @__PURE__ */ l.jsx(qe, {
    ...a.getStyles("label", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    ...i
  });
});
Zo.classes = Oe;
Zo.displayName = "@mantine/core/MenuLabel";
const pi = p.createContext(null);
function hi(e) {
  const { value: t, defaultValue: n, onChange: o, children: r } = Z("MenuRadioGroup", null, e), [s, i] = At({
    value: t,
    defaultValue: n,
    finalValue: null,
    onChange: o
  });
  return /* @__PURE__ */ l.jsx(pi, {
    value: {
      value: s,
      onChange: (a) => i(a)
    },
    children: r
  });
}
hi.displayName = "@mantine/core/MenuRadioGroup";
function iu({ size: e, style: t, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 5 5",
    style: {
      width: at(e),
      height: at(e),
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
const Qo = pe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, closeMenuOnClick: a, rightSection: c, children: u, disabled: f, "data-disabled": h, value: d, checked: m, onChange: b, checkIcon: g, ref: y, ...v } = Z("MenuRadioItem", null, e), w = xe(), E = p.use(pi), x = m ?? (E ? E.value === d : !1), j = g ?? w.checkIcon ?? /* @__PURE__ */ l.jsx(iu, { size: 5 });
  return /* @__PURE__ */ l.jsx(ui, {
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
    dataDisabled: h,
    className: n,
    style: o,
    styles: r,
    classNames: t,
    buttonRef: y,
    others: v,
    children: u
  });
});
Qo.classes = Oe;
Qo.displayName = "@mantine/core/MenuRadioItem";
const au = "[data-menu-item]:not([data-disabled])", cu = "[data-menu-active]";
function Yn(e) {
  return e?.closest("[data-menu-dropdown]");
}
function lu(e) {
  return e ? Array.from(e.querySelectorAll(au)).filter((t) => t.closest("[data-menu-dropdown]") === e) : [];
}
function ao(e) {
  e && e.querySelectorAll(cu).forEach((t) => {
    t.closest("[data-menu-dropdown]") === e && t.removeAttribute("data-menu-active");
  });
}
function nn(e, t) {
  ao(t), e && (e.setAttribute("data-menu-active", "true"), e.scrollIntoView({ block: "nearest" }));
}
function Xn(e) {
  return e.findIndex((t) => t.hasAttribute("data-menu-active"));
}
const uu = { clearSearchOnClose: !0 }, er = pe((e) => {
  const { classNames: t, styles: n, onKeyDown: o, onChange: r, size: s, clearSearchOnClose: i, ref: a, ...c } = Z("MenuSearch", uu, e), u = xe(), f = p.useRef(null), h = Ye(a, f), d = p.useRef(r);
  d.current = r, p.useEffect(() => u.registerSearch(), [u.registerSearch]), p.useEffect(() => {
    i ? u.searchExitClearRef.current = () => {
      d.current?.({ currentTarget: { value: "" } });
    } : u.searchExitClearRef.current = null;
  }, [i, u.searchExitClearRef]), p.useEffect(() => {
    u.opened || ao(Yn(f.current));
  }, [u.opened]);
  const m = ne(r, (y) => {
    ao(Yn(y.currentTarget));
  }), b = ne(o, (y) => {
    if (y.defaultPrevented) return;
    const v = Yn(y.currentTarget), w = lu(v);
    if (y.key === "ArrowDown") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Xn(w);
      nn(w[E >= w.length - 1 ? u.loop ? 0 : E : E + 1] ?? null, v);
    } else if (y.key === "ArrowUp") {
      if (y.preventDefault(), w.length === 0) return;
      const E = Xn(w);
      nn(w[E <= 0 ? E === -1 || u.loop ? w.length - 1 : 0 : E - 1] ?? null, v);
    } else if (y.key === "Home")
      y.preventDefault(), w.length > 0 && nn(w[0], v);
    else if (y.key === "End")
      y.preventDefault(), w.length > 0 && nn(w[w.length - 1], v);
    else if (y.key === "Enter") {
      if (y.nativeEvent.isComposing || y.nativeEvent.keyCode === 229) return;
      const E = w[Xn(w)];
      E && (y.preventDefault(), E.hasAttribute("data-sub-menu-item") ? (E.focus(), E.dispatchEvent(new KeyboardEvent("keydown", {
        key: "ArrowRight",
        bubbles: !0
      }))) : E.click());
    }
  }), g = u.getStyles("search");
  return /* @__PURE__ */ l.jsx(ka, {
    "data-autofocus": !0,
    "data-mantine-stop-propagation": !0,
    type: "search",
    size: s,
    ...c,
    ref: h,
    classNames: [{ input: g.className }, t],
    styles: [{ input: g.style }, n],
    onKeyDown: b,
    onChange: m,
    __staticSelector: "Menu"
  });
});
er.classes = Oe;
er.displayName = "@mantine/core/MenuSearch";
const tr = pe((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, onMouseEnter: i, onMouseLeave: a, onPointerEnter: c, onPointerLeave: u, onKeyDown: f, children: h, ref: d, ...m } = Z("MenuSubDropdown", null, e), b = p.useRef(null), g = xe(), y = p.use(Mt), v = fi({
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
    ...m,
    ...E,
    role: "menu",
    "aria-orientation": "vertical",
    ref: Ye(d, b, y?.setFloating),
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
tr.classes = Oe;
tr.displayName = "@mantine/core/MenuSubDropdown";
const nr = wn((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, color: i, leftSection: a, rightSection: c, children: u, disabled: f, "data-disabled": h, closeMenuOnClick: d, ref: m, ...b } = Z("MenuSubItem", null, e), g = xe(), y = p.use(Mt), v = xn(), { dir: w } = bt(), E = p.useRef(null), x = b, j = i ? v.variantColorResolver({
    color: i,
    theme: v,
    variant: "light"
  }) : void 0, C = i ? To({
    color: i,
    theme: v
  }) : null, M = ne(x.onKeyDown, (O) => {
    O.key === "ArrowRight" && (y?.open(), y?.focusFirstItem()), O.key === "ArrowLeft" && y?.parentContext && (y.parentContext.close(), y.parentContext.focusParentItem());
  }), T = ne(x.onClick, () => {
    !h && d && g.closeDropdownImmediately();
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
  return /* @__PURE__ */ l.jsxs(Gt, {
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
    ref: Ye(E, m, y?.setReference),
    role: "menuitem",
    disabled: f,
    "data-menu-item": !0,
    "data-sub-menu-item": !0,
    "data-disabled": f || h || void 0,
    "data-mantine-stop-propagation": !0,
    onClick: T,
    onMouseMove: $,
    onKeyDown: Oo({
      siblingSelector: "[data-menu-item]:not([data-disabled])",
      parentSelector: "[data-menu-dropdown]",
      activateOnFocus: !1,
      loop: g.loop,
      dir: w,
      orientation: "vertical",
      onKeyDown: M
    }),
    __vars: {
      "--menu-item-color": C?.isThemeColor && C?.shade === void 0 ? `var(--mantine-color-${C.color}-6)` : j?.color,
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
        children: c || /* @__PURE__ */ l.jsx(ti, {
          ...g.getStyles("chevron"),
          size: 14
        })
      })
    ]
  });
});
nr.classes = Oe;
nr.displayName = "@mantine/core/MenuSubItem";
function mi({ children: e, refProp: t }) {
  if (!Io(e)) throw new Error("Menu.Sub.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return xe(), /* @__PURE__ */ l.jsx(me.Target, {
    refProp: t,
    popupType: "menu",
    children: e
  });
}
mi.displayName = "@mantine/core/MenuSubTarget";
const du = {
  offset: 0,
  position: "right-start",
  safeAreaPolygon: !0,
  transitionProps: { duration: 0 },
  openDelay: 0,
  middlewares: { shift: { crossAxis: !0 } }
};
function Nt(e) {
  const { children: t, closeDelay: n, openDelay: o, position: r, safeAreaPolygon: s, opened: i, onChange: a, ...c } = Z("MenuSub", du, e), u = Ss(), [f, h] = At({
    value: i,
    finalValue: !1,
    onChange: a
  }), d = p.use(Mt), m = xe(), { dir: b } = bt(), g = Ks(b, r), y = d?.registerOpenSub ?? m.registerOpenSub, v = p.useRef(null), w = p.useCallback((z) => {
    const L = v.current;
    return L && L !== z && L(), v.current = z, () => {
      v.current === z && (v.current = null);
    };
  }, []), E = p.useRef(h);
  E.current = h;
  const x = p.useCallback(() => E.current(!0), []), j = p.useCallback(() => E.current(!1), []);
  p.useEffect(() => {
    if (f)
      return y(j);
  }, [
    f,
    y,
    j
  ]);
  const { context: C, refs: M } = Bs({
    placement: g,
    open: f,
    onOpenChange: (z) => {
      z ? x() : j();
    }
  }), { getReferenceProps: T, getFloatingProps: $ } = $l([Tl(C, {
    handleClose: s ? Bl(typeof s == "object" ? s : void 0) : void 0,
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
      setReference: M.setReference,
      setFloating: M.setFloating,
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
Nt.extend = (e) => e;
Nt.displayName = "@mantine/core/MenuSub";
Nt.Target = mi;
Nt.Dropdown = tr;
Nt.Item = nr;
const fu = { refProp: "ref" };
function gi(e) {
  const { children: t, refProp: n, ...o } = Z("MenuTarget", fu, e), r = qt(t);
  if (!r) throw new Error("Menu.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const s = xe(), i = r.props, a = ne(i.onClick, () => {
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
gi.displayName = "@mantine/core/MenuTarget";
const pu = {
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
}, J = pe((e) => {
  const t = Z("Menu", pu, e), { children: n, onOpen: o, onClose: r, opened: s, defaultOpened: i, trapFocus: a, onChange: c, closeOnItemClick: u, loop: f, closeOnEscape: h, trigger: d, openDelay: m, closeDelay: b, classNames: g, styles: y, unstyled: v, variant: w, vars: E, menuItemTabIndex: x, keepMounted: j, withInitialFocusPlaceholder: C, attributes: M, onExitTransitionEnd: T, alignItemsLabels: $, checkIcon: N, ...O } = t, z = lt({
    name: "Menu",
    classes: Oe,
    props: t,
    classNames: g,
    styles: y,
    unstyled: v,
    attributes: M
  }), [L, R] = At({
    value: s,
    defaultValue: i,
    finalValue: !1,
    onChange: c
  }), [_, F] = p.useState(!1), P = () => {
    R(!1), F(!1), L && r?.();
  }, S = () => {
    R(!0), !L && o?.();
  }, I = () => {
    L ? P() : S();
  }, { openDropdown: D, closeDropdown: X } = Wl({
    open: S,
    close: P,
    closeDelay: b,
    openDelay: m
  }), B = p.useRef(null), K = p.useCallback((ve) => {
    const ge = B.current;
    return ge && ge !== ve && ge(), B.current = ve, () => {
      B.current === ve && (B.current = null);
    };
  }, []), se = p.useRef(0), [V, q] = p.useState(!1), oe = p.useCallback(() => (se.current += 1, se.current === 1 && q(!0), () => {
    se.current -= 1, se.current === 0 && q(!1);
  }), []), Y = p.useRef(null), W = () => {
    Y.current?.(), T?.();
  }, re = (ve) => $a("[data-menu-item]", "[data-menu-dropdown]", ve), { resolvedClassNames: ae, resolvedStyles: Q } = Ao({
    classNames: g,
    styles: y,
    props: t
  });
  return /* @__PURE__ */ l.jsx(ou, {
    value: {
      getStyles: z,
      opened: L,
      toggleDropdown: I,
      getItemIndex: re,
      openedViaClick: _,
      setOpenedViaClick: F,
      closeOnItemClick: u,
      closeDropdown: d === "click" ? P : X,
      openDropdown: d === "click" ? S : D,
      closeDropdownImmediately: P,
      loop: f,
      trigger: d,
      unstyled: v,
      menuItemTabIndex: x,
      withInitialFocusPlaceholder: C,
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
      closeOnEscape: h,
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
J.classes = Oe;
J.Item = Jo;
J.Label = Zo;
J.Dropdown = Xo;
J.Target = gi;
J.Divider = Yo;
J.Search = er;
J.Sub = Nt;
J.CheckboxItem = qo;
J.CheckboxGroup = li;
J.RadioItem = Qo;
J.RadioGroup = hi;
J.ContextMenu = di;
const [hu, mu] = No("Dropzone component was not found in tree");
function or(e) {
  const t = (n) => {
    const { children: o, ...r } = Z(`Dropzone${Er(e)}`, {}, n), s = mu(), i = Io(o) ? o : /* @__PURE__ */ l.jsx("span", { children: o });
    return s[e] ? p.cloneElement(i, r) : null;
  };
  return t.displayName = `@mantine/dropzone/${Er(e)}`, t;
}
const gu = or("accept"), bu = or("reject"), yu = or("idle");
var Ut = {
  root: "m_d46a4834",
  inner: "m_b85f7144",
  fullScreen: "m_96f6e9ad",
  dropzone: "m_7946116d"
};
const bi = /* @__PURE__ */ new Map([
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
var vu = class extends Error {
  constructor(e) {
    super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
  }
};
function ht(e, t, n) {
  const o = e, { webkitRelativePath: r } = e, s = typeof t == "string" ? t : typeof r == "string" && r.length > 0 ? r : `./${e.name}`;
  return typeof o.path != "string" && Yr(o, "path", s), n !== void 0 && Object.defineProperty(o, "handle", {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  }), Yr(o, "relativePath", s), o;
}
function wu(e, t = bi) {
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
function Yr(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !1,
    configurable: !1,
    enumerable: !0
  });
}
const xu = [".DS_Store", "Thumbs.db"];
async function Eu(e, { mimeTypes: t = bi } = {}) {
  return (await Ru(e)).map((n) => n instanceof File ? wu(n, t) : n);
}
async function Ru(e) {
  return Ht(e) && yi(e.dataTransfer) ? ku(e.dataTransfer, e.type) : Su(e) ? Mu(e.clipboardData) : Cu(e) ? ju(e) : Array.isArray(e) && e.every((t) => "getFile" in t && typeof t.getFile == "function") ? Pu(e) : [];
}
function yi(e) {
  return Ht(e);
}
function Su(e) {
  return Ht(e) && yi(e.clipboardData);
}
function Cu(e) {
  return Ht(e) && Ht(e.target);
}
function Ht(e) {
  return typeof e == "object" && e !== null;
}
function ju(e) {
  return gn(e.target.files).map((t) => ht(t));
}
async function Pu(e) {
  return (await Promise.all(e.map((t) => t.getFile()))).map((t) => ht(t));
}
async function ku(e, t) {
  const n = gn(e.items).filter((o) => o.kind === "file");
  return t !== "drop" ? n : vi(wi(await Promise.all(n.map(Du))));
}
function Mu(e) {
  const t = gn(e.items).filter((n) => n.kind === "file").map((n) => n.getAsFile()).filter((n) => n !== null);
  return vi((t.length > 0 ? t : gn(e.files)).map((n) => ht(n)));
}
function vi(e) {
  return e.filter((t) => xu.indexOf(t.name) === -1);
}
function gn(e) {
  return e === null ? [] : Array.from(e);
}
async function Du(e) {
  if (typeof e.webkitGetAsEntry != "function") return Xr(e);
  const t = e.webkitGetAsEntry();
  if (t?.isDirectory) {
    const n = await xi(e);
    return n?.kind === "directory" ? Ei(n, `/${n.name}`) : Ri(t);
  }
  return Xr(e, t);
}
function wi(e) {
  const t = [];
  for (const n of e) Array.isArray(n) ? t.push(...wi(n)) : t.push(n);
  return t;
}
async function Xr(e, t) {
  const n = e.getAsFile(), o = await xi(e);
  if (o != null) {
    const r = n ?? await o.getFile();
    return r.handle = o, ht(r);
  }
  if (!n) throw new vu(e);
  return ht(n, t?.fullPath ?? void 0);
}
async function xi(e) {
  if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function Ei(e, t) {
  const n = [];
  for await (const o of e.values()) {
    const r = `${t}/${o.name}`;
    if (o.kind === "directory") n.push(...await Ei(o, r));
    else {
      const s = await o.getFile();
      n.push(ht(s, r, o));
    }
  }
  return n;
}
async function Au(e) {
  return e.isDirectory ? Ri(e) : Tu(e);
}
function Ri(e) {
  const t = e.createReader();
  return new Promise((n, o) => {
    const r = [];
    function s() {
      t.readEntries(async (i) => {
        if (i.length) {
          const a = Promise.all(i.map(Au));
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
async function Tu(e) {
  return new Promise((t, n) => {
    e.file((o) => {
      t(ht(o, e.fullPath));
    }, (o) => {
      n(o);
    });
  });
}
function Jn(e, t) {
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
const Iu = typeof Jn == "function" ? Jn : Jn.default, Nu = "file-invalid-type", Ou = "file-too-large", Lu = "file-too-small", Fu = "too-many-files";
function $u(e = "") {
  const t = e.split(","), n = t.length > 1 ? `one of ${t.join(", ")}` : t[0];
  return {
    code: Nu,
    message: `File type must be ${n}`
  };
}
const Jr = [
  "KB",
  "MB",
  "GB",
  "TB",
  "PB"
];
function Si(e) {
  if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
  let t = e / 1024, n = 0;
  for (; t >= 1024 && n < Jr.length - 1; )
    t /= 1024, n++;
  return `${Number(t.toFixed(2))} ${Jr[n]}`;
}
function Zr(e) {
  return {
    code: Ou,
    message: `File is larger than ${Si(e)}`
  };
}
function Qr(e) {
  return {
    code: Lu,
    message: `File is smaller than ${Si(e)}`
  };
}
const Ci = {
  code: Fu,
  message: "Too many files"
};
function _u(e) {
  return e.type === "" && typeof e.getAsFile == "function";
}
function ji(e, t) {
  const n = e.type === "application/x-moz-file" || Iu(e, t ?? "") || _u(e);
  return [n, n ? null : $u(t)];
}
function Pi(e, t, n) {
  if (Ce(e.size))
    if (Ce(t) && Ce(n)) {
      if (e.size > n) return [!1, Zr(n)];
      if (e.size < t) return [!1, Qr(t)];
    } else {
      if (Ce(t) && e.size < t) return [!1, Qr(t)];
      if (Ce(n) && e.size > n) return [!1, Zr(n)];
    }
  return [!0, null];
}
function Ce(e) {
  return e != null;
}
function zu(e) {
  return e != null && typeof e.then == "function";
}
function Bu({ files: e, accept: t, minSize: n, maxSize: o, multiple: r, maxFiles: s = 0, validator: i, getErrorMessage: a }) {
  const c = [], u = [], f = (d, m) => a && typeof File < "u" && m instanceof File ? {
    ...d,
    message: a(d, m)
  } : d;
  e.forEach((d) => {
    const [m, b] = ji(d, t), [g, y] = Pi(d, n, o);
    m && g ? c.push(d) : u.push({
      file: d,
      errors: [b, y].filter((v) => v != null).map((v) => f(v, d))
    });
  });
  const h = r ? s >= 1 ? s : Number.POSITIVE_INFINITY : 1;
  return c.length > h && c.slice(h).forEach((d) => {
    u.push({
      file: d,
      errors: [f(Ci, d)]
    });
  }), u.length > 0 ? {
    verdict: "reject",
    rejections: u
  } : {
    verdict: i ? "unknown" : "accept",
    rejections: u
  };
}
function _t(e) {
  return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : typeof e.cancelBubble < "u" ? e.cancelBubble : !1;
}
function Et(e) {
  const t = e.dataTransfer ?? e.clipboardData;
  return t ? Array.prototype.some.call(t.types, (n) => n === "Files" || n === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Uu) : !!e.target && !!e.target.files;
}
function Uu(e) {
  return typeof e == "object" && e !== null && e.kind === "file";
}
function es(e) {
  e.preventDefault();
}
function Hu(e) {
  return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function Vu(e) {
  return e.indexOf("Edge/") !== -1;
}
function Ku(e = window.navigator.userAgent) {
  return Hu(e) || Vu(e);
}
function ke(...e) {
  return (t, ...n) => e.some((o) => (!_t(t) && o && o(t, ...n), _t(t)));
}
function Wu() {
  return "showOpenFilePicker" in window;
}
function Vt(e) {
  return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function ki(e) {
  if (Ce(e))
    return Array.isArray(e) ? e.filter((t) => Ce(t) && Ce(t.accept)) : [{ accept: e }];
}
function Gu(e) {
  const t = [], n = Object.keys(e);
  for (const o of Object.values(e)) for (const r of Vt(o)) t.includes(r) || t.push(r);
  return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function qu(e) {
  const t = ki(e);
  if (!Ce(t)) return;
  const n = {};
  for (const o of t) for (const [r, s] of Object.entries(o.accept)) {
    const i = n[r] ?? (n[r] = []);
    for (const a of Vt(s)) i.includes(a) || i.push(a);
  }
  return n;
}
function Yu(e) {
  const t = ki(e);
  if (!Ce(t)) return;
  const n = t.map((o) => {
    const r = Object.entries(o.accept).filter(([s, i]) => {
      let a = !0;
      return Mi(s) || (console.warn(`Skipped "${s}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), a = !1), (!(Array.isArray(i) || typeof i == "string") || !Vt(i).every(co)) && (console.warn(`Skipped "${s}" because an invalid file extension was provided.`), a = !1), a;
    }).reduce((s, [i, a]) => (s[i] = Vt(a), s), {});
    return {
      description: Ce(o.description) && o.description !== "" ? o.description : Gu(r),
      accept: r
    };
  }).filter((o) => Object.keys(o.accept).length > 0);
  return n.length > 0 ? n : void 0;
}
function ts(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
  if (Ce(e)) return Object.entries(e).reduce((n, [o, r]) => {
    const s = Vt(r);
    return t && Qu(o) && s.some(co) ? n.push(...s) : n.push(o, ...s), n;
  }, []).filter((n) => Mi(n) || co(n)).join(",");
}
function Xu(e) {
  return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function Ju(e) {
  return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function Zu(e) {
  return e instanceof DOMException && e.name === "NotAllowedError";
}
function Mi(e) {
  return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function Qu(e) {
  return e.endsWith("/*");
}
function co(e) {
  return /^.*\.[\w]+$/.test(e);
}
const ed = p.forwardRef(({ children: e, ...t }, n) => {
  const { open: o, ...r } = Di(t);
  return p.useImperativeHandle(n, () => ({ open: o }), [o]), /* @__PURE__ */ l.jsx(l.Fragment, { children: e?.({
    ...r,
    open: o
  }) });
});
ed.displayName = "Dropzone";
const lo = {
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
function Di(e = {}) {
  const { accept: t, disabled: n = !1, getFilesFromEvent: o = Eu, maxSize: r = Number.POSITIVE_INFINITY, minSize: s = 0, multiple: i = !0, maxFiles: a = 0, onDragEnter: c, onDragLeave: u, onDragOver: f, onDrop: h, onDropAccepted: d, onDropRejected: m, onFileDialogCancel: b, onFileDialogOpen: g, useFsAccessApi: y = !1, autoFocus: v = !1, preventDropOnDocument: w = !0, noClick: E = !1, noKeyboard: x = !1, noDrag: j = !1, noDragEventsBubbling: C = !1, noPaste: M = !1, onError: T, validator: $, getErrorMessage: N } = e, O = p.useMemo(() => qu(t), [t]), z = p.useMemo(() => ts(O), [O]), L = p.useMemo(() => ts(O, { omitWildcardMimeTypesWithExtensions: !0 }), [O]), R = p.useMemo(() => Yu(t), [t]), _ = p.useMemo(() => typeof g == "function" ? g : ns, [g]), F = p.useMemo(() => typeof b == "function" ? b : ns, [b]), P = p.useRef(null), S = p.useRef(null), [I, D] = p.useReducer(td, lo), { isFocused: X, isFileDialogActive: B } = I, K = p.useRef(B);
  K.current = B;
  const se = p.useRef(null), V = p.useCallback(() => {
    se.current?.abort();
    const k = new AbortController();
    return se.current = k, D({
      type: "setProcessing",
      isProcessing: !0
    }), k.signal;
  }, []), q = p.useCallback((k) => {
    k.aborted || D({
      type: "setProcessing",
      isProcessing: !1
    });
  }, []), oe = p.useRef(typeof window < "u" && window.isSecureContext && y && Wu()), Y = () => {
    !oe.current && B && setTimeout(() => {
      if (S.current) {
        const { files: k } = S.current;
        k?.length || (D({ type: "closeDialog" }), F());
      }
    }, 300);
  };
  p.useEffect(() => (window.addEventListener("focus", Y, !1), () => {
    window.removeEventListener("focus", Y, !1);
  }), [
    S,
    B,
    F,
    oe
  ]);
  const W = p.useRef([]), re = p.useRef([]), ae = (k) => {
    P.current && k.target && P.current.contains(k.target) && k.defaultPrevented || (k.preventDefault(), W.current = []);
  };
  p.useEffect(() => (w && (document.addEventListener("dragover", es, !1), document.addEventListener("drop", ae, !1)), () => {
    w && (document.removeEventListener("dragover", es), document.removeEventListener("drop", ae));
  }), [P, w]), p.useEffect(() => {
    const k = (Le) => {
      Le.target && (re.current = [...re.current, Le.target]), Et(Le) && D({
        isDragGlobal: !0,
        type: "setDragGlobal"
      });
    }, U = (Le) => {
      re.current = re.current.filter((nt) => nt !== Le.target && nt !== null), !(re.current.length > 0) && D({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, H = () => {
      re.current = [], D({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    }, Pe = () => {
      re.current = [], D({
        isDragGlobal: !1,
        type: "setDragGlobal"
      });
    };
    return document.addEventListener("dragenter", k, !1), document.addEventListener("dragleave", U, !1), document.addEventListener("dragend", H, !1), document.addEventListener("drop", Pe, !1), () => {
      document.removeEventListener("dragenter", k), document.removeEventListener("dragleave", U), document.removeEventListener("dragend", H), document.removeEventListener("drop", Pe);
    };
  }, [P]), p.useEffect(() => (!n && v && P.current && P.current.focus(), () => {
  }), [
    P,
    v,
    n
  ]);
  const Q = p.useCallback((k) => {
    T ? T(k) : console.error(k);
  }, [T]), ve = p.useCallback((k) => {
    k.preventDefault(), k.persist?.(), ut(k), !K.current && (W.current = [...W.current, k.target], Et(k) && Promise.resolve(o(k)).then((U) => {
      if (_t(k) && !C) return;
      const H = U.length > 0 ? Bu({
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
      }), c && c(k);
    }).catch((U) => Q(U)));
  }, [
    o,
    c,
    Q,
    C,
    z,
    s,
    r,
    i,
    a,
    $,
    N
  ]), ge = p.useCallback((k) => {
    if (k.preventDefault(), k.persist?.(), ut(k), K.current) return !1;
    const U = Et(k);
    if (U && k.dataTransfer) try {
      k.dataTransfer.dropEffect = "copy";
    } catch {
    }
    return U && f && f(k), !1;
  }, [f, C]), Qe = p.useCallback((k) => {
    k.preventDefault(), k.persist?.(), ut(k);
    const U = W.current.filter((Pe) => P.current?.contains(Pe)), H = U.indexOf(k.target);
    H !== -1 && U.splice(H, 1), W.current = U, !(U.length > 0) && (D({
      type: "setDraggedFiles",
      isDragActive: !1,
      isDragAccept: !1,
      isDragReject: !1,
      isDragUnknown: !1,
      dragFileRejections: []
    }), Et(k) && u && u(k));
  }, [
    P,
    u,
    C
  ]), Re = p.useCallback(async (k, U, H) => {
    const Pe = (ce, be) => N ? {
      ...ce,
      message: N(ce, be)
    } : ce, Le = (ce) => {
      const be = [], Fe = [];
      ce.forEach(({ file: $e, accepted: wa, acceptError: xa, sizeMatch: Ea, sizeError: Ra, customErrors: Fn }) => {
        if (wa && Ea && !Fn) be.push($e);
        else {
          let $n = [xa, Ra];
          Fn && ($n = $n.concat(Fn)), Fe.push({
            file: $e,
            errors: $n.filter((_n) => _n != null).map((_n) => Pe(_n, $e))
          });
        }
      });
      const wt = i ? a >= 1 ? a : Number.POSITIVE_INFINITY : 1;
      be.length > wt && be.splice(wt).forEach(($e) => {
        Fe.push({
          file: $e,
          errors: [Pe(Ci, $e)]
        });
      }), D({
        acceptedFiles: be,
        fileRejections: Fe,
        type: "setFiles"
      }), h && h(be, Fe, U), Fe.length > 0 && m && m(Fe, U), be.length > 0 && d && d(be, U);
    }, nt = k.map((ce) => {
      const [be, Fe] = ji(ce, L), [wt, $e] = Pi(ce, s, r);
      return {
        file: ce,
        accepted: be,
        acceptError: Fe,
        sizeMatch: wt,
        sizeError: $e,
        customErrors: $ ? $(ce) : null
      };
    });
    if (!nt.some(({ customErrors: ce }) => zu(ce))) {
      Le(nt);
      return;
    }
    let Qt;
    try {
      Qt = await Promise.all(nt.map(async ({ customErrors: ce, ...be }) => ({
        ...be,
        customErrors: await ce
      })));
    } catch (ce) {
      H.aborted || (q(H), Q(ce));
      return;
    }
    H.aborted || Le(Qt);
  }, [
    D,
    i,
    L,
    s,
    r,
    a,
    h,
    d,
    m,
    $,
    N,
    Q,
    q
  ]), et = p.useCallback((k) => {
    if (k.preventDefault(), k.persist?.(), ut(k), W.current = [], !(K.current && k.dataTransfer) && (D({ type: "reset" }), Et(k))) {
      const U = V();
      Promise.resolve(o(k)).then((H) => {
        if (!U.aborted) {
          if (_t(k) && !C) {
            q(U);
            return;
          }
          return Re(H, k, U);
        }
      }).catch((H) => {
        U.aborted || (q(U), Q(H));
      });
    }
  }, [
    o,
    Re,
    Q,
    C,
    V,
    q
  ]), yt = p.useCallback((k) => {
    if (!Et(k)) return;
    k.preventDefault(), k.persist?.(), ut(k);
    const U = V();
    Promise.resolve(o(k)).then((H) => {
      if (!U.aborted) {
        if (_t(k) && !C) {
          q(U);
          return;
        }
        return Re(H, k, U);
      }
    }).catch((H) => {
      U.aborted || (q(U), Q(H));
    });
  }, [
    o,
    Re,
    Q,
    C,
    V,
    q
  ]), tt = p.useCallback(() => {
    if (oe.current) {
      D({ type: "openDialog" }), _();
      const k = {
        multiple: i,
        types: R
      };
      let U;
      window.showOpenFilePicker(k).then((H) => (U = V(), o(H))).then((H) => {
        if (D({ type: "closeDialog" }), !U.aborted)
          return Re(H, null, U);
      }).catch((H) => {
        U && q(U), Xu(H) ? (F(H), D({ type: "closeDialog" })) : Ju(H) || Zu(H) ? (oe.current = !1, S.current ? (S.current.value = "", S.current.click()) : Q(/* @__PURE__ */ new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : Q(H);
      });
      return;
    }
    S.current && (D({ type: "openDialog" }), _(), S.current.value = "", S.current.click());
  }, [
    D,
    _,
    F,
    y,
    Re,
    Q,
    R,
    i,
    V,
    q
  ]), Xt = p.useCallback((k) => {
    P.current?.isEqualNode(k.target) && (k.key === " " || k.key === "Enter" || k.keyCode === 32 || k.keyCode === 13) && (k.preventDefault(), tt());
  }, [P, tt]), Jt = p.useCallback(() => {
    D({ type: "focus" });
  }, []), Zt = p.useCallback(() => {
    D({ type: "blur" });
  }, []), Lt = p.useCallback(() => {
    E || (Ku() ? setTimeout(tt, 0) : tt());
  }, [E, tt]), ee = (k) => n ? null : k, Ft = (k) => x ? null : ee(k), vt = (k) => j ? null : ee(k), Ln = (k) => M ? null : ee(k), ut = (k) => {
    C && k.stopPropagation();
  }, Ve = p.useMemo(() => ({ refKey: k = "ref", role: U, onKeyDown: H, onFocus: Pe, onBlur: Le, onClick: nt, onDragEnter: Qt, onDragOver: ce, onDragLeave: be, onDrop: Fe, onPaste: wt, ...$e } = {}) => ({
    onKeyDown: Ft(ke(H, Xt)),
    onFocus: Ft(ke(Pe, Jt)),
    onBlur: Ft(ke(Le, Zt)),
    onClick: ee(ke(nt, Lt)),
    onDragEnter: vt(ke(Qt, ve)),
    onDragOver: vt(ke(ce, ge)),
    onDragLeave: vt(ke(be, Qe)),
    onDrop: vt(ke(Fe, et)),
    onPaste: Ln(ke(wt, yt)),
    role: typeof U == "string" && U !== "" ? U : "presentation",
    [k]: P,
    ...!n && !x ? { tabIndex: 0 } : {},
    ...n ? { "aria-disabled": !0 } : {},
    ...$e
  }), [
    P,
    Xt,
    Jt,
    Zt,
    Lt,
    ve,
    ge,
    Qe,
    et,
    yt,
    x,
    j,
    M,
    n
  ]), ya = p.useCallback((k) => {
    k.stopPropagation();
  }, []), va = p.useMemo(() => ({ refKey: k = "ref", onChange: U, onClick: H, ...Pe } = {}) => ({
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
    onChange: ee(ke(U, et)),
    onClick: ee(ke(H, ya)),
    tabIndex: -1,
    [k]: S,
    ...Pe
  }), [
    S,
    t,
    i,
    et,
    n
  ]);
  return {
    ...I,
    isFocused: X && !n,
    getRootProps: Ve,
    getInputProps: va,
    rootRef: P,
    inputRef: S,
    open: ee(tt)
  };
}
function td(e, t) {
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
        ...lo,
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
      return { ...lo };
    default:
      return e;
  }
}
function ns() {
}
function nd(e) {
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
function od(e) {
  return async (t) => (await e(t)).map((n) => n instanceof File ? nd(n) : n);
}
const rd = {
  multiple: !0,
  maxSize: 1 / 0,
  activateOnClick: !0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  useFsAccessApi: !1,
  variant: "light",
  rejectColor: "red"
}, Ai = Wt((e, { radius: t, variant: n, acceptColor: o, rejectColor: r }) => {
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
    "--dropzone-radius": Mo(t),
    "--dropzone-accept-color": s.color,
    "--dropzone-accept-bg": s.background,
    "--dropzone-reject-color": i.color,
    "--dropzone-reject-bg": i.background
  } };
}), Je = pe((e) => {
  const t = Z("Dropzone", rd, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, radius: c, disabled: u, loading: f, multiple: h, maxSize: d, accept: m, children: b, onDropAny: g, onDrop: y, onReject: v, openRef: w, name: E, maxFiles: x, autoFocus: j, activateOnClick: C, activateOnDrag: M, dragEventsBubbling: T, activateOnKeyboard: $, onDragEnter: N, onDragLeave: O, onDragOver: z, onFileDialogCancel: L, onFileDialogOpen: R, preventDropOnDocument: _, useFsAccessApi: F, getFilesFromEvent: P, validator: S, rejectColor: I, acceptColor: D, enablePointerEvents: X, loaderProps: B, inputProps: K, mod: se, attributes: V, ...q } = t, oe = lt({
    name: "Dropzone",
    classes: Ut,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: V,
    vars: a,
    varsResolver: Ai
  }), { getRootProps: Y, getInputProps: W, isDragAccept: re, isDragReject: ae, isDragActive: Q, open: ve } = Di({
    onDrop: g,
    onDropAccepted: y,
    onDropRejected: v,
    disabled: u || f,
    accept: Array.isArray(m) ? m.reduce((et, yt) => ({
      ...et,
      [yt]: []
    }), {}) : m,
    multiple: h,
    maxSize: d,
    maxFiles: x,
    autoFocus: j,
    noClick: !C,
    noDrag: !M,
    noDragEventsBubbling: !T,
    noKeyboard: !$,
    onDragEnter: N,
    onDragLeave: O,
    onDragOver: z,
    onFileDialogCancel: L,
    onFileDialogOpen: R,
    preventDropOnDocument: _,
    useFsAccessApi: F,
    validator: S,
    ...P ? { getFilesFromEvent: od(P) } : null
  });
  un(w, ve);
  const ge = Q && re, Qe = Q && ae, Re = !ge && !Qe;
  return /* @__PURE__ */ l.jsx(hu, {
    value: {
      accept: ge,
      reject: Qe,
      idle: Re
    },
    children: /* @__PURE__ */ l.jsxs(qe, {
      ...Y(),
      ...oe("root", { focusable: !0 }),
      ...q,
      mod: [{
        accept: ge,
        reject: Qe,
        idle: Re,
        disabled: u,
        loading: f,
        "activate-on-click": C
      }, se],
      children: [
        /* @__PURE__ */ l.jsx(Tn, {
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
Je.classes = Ut;
Je.varsResolver = Ai;
Je.displayName = "@mantine/dropzone/Dropzone";
Je.Accept = gu;
Je.Idle = yu;
Je.Reject = bu;
const sd = {
  maxSize: 1 / 0,
  activateOnDrag: !0,
  dragEventsBubbling: !0,
  activateOnKeyboard: !0,
  active: !0,
  zIndex: En("max"),
  withinPortal: !0
}, rr = pe((e) => {
  const t = Z("DropzoneFullScreen", sd, e), { classNames: n, className: o, style: r, styles: s, unstyled: i, vars: a, active: c, onDrop: u, onReject: f, zIndex: h, withinPortal: d, portalProps: m, attributes: b, mod: g, ...y } = t, v = lt({
    name: "DropzoneFullScreen",
    classes: Ut,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: i,
    attributes: b,
    rootSelector: "fullScreen"
  }), { resolvedClassNames: w, resolvedStyles: E } = Ao({
    classNames: n,
    styles: s,
    props: t
  }), [x, j] = p.useState(0), [C, { open: M, close: T }] = Ya(!1), $ = (O) => {
    O.dataTransfer?.types.includes("Files") && (j((z) => z + 1), M());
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
    ...m,
    withinPortal: d,
    children: /* @__PURE__ */ l.jsx(qe, {
      ...v("fullScreen", { style: {
        opacity: C ? 1 : 0,
        pointerEvents: C ? "all" : "none",
        zIndex: h
      } }),
      children: /* @__PURE__ */ l.jsx(Je, {
        activateOnClick: !1,
        ...y,
        classNames: w,
        styles: E,
        unstyled: i,
        className: Ut.dropzone,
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
rr.classes = Ut;
rr.displayName = "@mantine/dropzone/DropzoneFullScreen";
Je.FullScreen = rr;
const id = Je, ad = 100;
function Ti(e, t = ad) {
  const n = [];
  for (let o = e.length; o > 0; o -= t) n.push(e.slice(Math.max(0, o - t), o));
  return n.length ? n : [[]];
}
class Kf {
  undo;
  redo;
  known = /* @__PURE__ */ new Set();
  opening;
  /** Request ids of writes without an answer. The server can have made them. */
  lostWrites = /* @__PURE__ */ new Set();
  /** The steps of an undo and a redo without an answer. Both can be open: a second one can go out before the first is found. */
  lostSteps = {};
  /**
   * `state` is what the server had before the page showed the project, and
   * `steps` has the transaction of each step that undo and redo reached then.
   */
  constructor(t, n) {
    this.undo = t.undoStep ?? null, this.redo = t.redoStep ?? null, this.opening = new Set(n);
  }
  trusts(t) {
    return this.known.has(t.transaction) || this.isLostWrite(t) || t.actor.kind === "human" && this.opening.has(t.transaction);
  }
  /** Whether this is the person's own write that got no answer. An agent can copy an id. */
  isLostWrite(t) {
    return t.request !== void 0 && this.lostWrites.has(t.request) && t.actor.kind === "human";
  }
  /** The person knows this step now. Its request id is used up. */
  knows(t, ...n) {
    this.known.add(t);
    for (const o of n) o?.transaction === t && o.request !== void 0 && this.lostWrites.delete(o.request);
  }
  /** Whether the person made this step in this window, or confirmed it. */
  isOwn(t) {
    return this.known.has(t);
  }
  /** The step that the person expects, when it needs no question. */
  next(t) {
    const n = this[t];
    return n && this.trusts(n) ? { take: n.transaction } : { look: !0 };
  }
  /** The person's own change was saved. It ends the steps to redo. */
  wrote(t) {
    this.known.add(t), this.undo = { transaction: t, actor: { kind: "human" } }, this.redo = null, this.lostSteps = {};
  }
  /** The person took a step. `state` is from the same answer. */
  took(t, n, o) {
    this.knows(n, this[t], o.undoStep, o.redoStep), this.undo = o.undoStep ?? null, this.redo = o.redoStep ?? null, this.lostSteps = {};
  }
  /** A change went out and no answer came. */
  lostWrite(t) {
    this.lostWrites.add(t);
  }
  /** The writes without an answer that are not found yet, by request id. */
  looksFor() {
    return [...this.lostWrites];
  }
  /** An undo or a redo went out and no answer came. The person knew the step, or confirmed it. */
  lost(t, n) {
    this.lostSteps[t] = n;
  }
  /**
   * Looks for the person's own work that got no answer in what the server has
   * now. Answers whether it found some: then the person's next step is known
   * again. The work of another client is never taken for it.
   */
  find(t) {
    for (const o of ["undo", "redo"]) {
      const r = this.lostSteps[o], s = o === "undo" ? t.redoStep : t.undoStep;
      if (!(!r || s?.transaction !== r))
        return this.took(o, r, t), !0;
    }
    const n = t.undoStep;
    return !n || !this.isLostWrite(n) ? !1 : this.undo?.transaction === n.transaction ? this.trusts(this.undo) ? !1 : (this.knows(n.transaction, n), !0) : (this.knows(n.transaction, n), this.wrote(n.transaction), !0);
  }
  /** The server has no such step. */
  none(t) {
    this[t] = null;
  }
}
function In() {
  window.location.pathname !== "/login.html" && window.location.replace("/login.html");
}
function Ii(e) {
  return e.layers ?? [];
}
function cd(e) {
  return e.version ?? 0;
}
const Ni = /* @__PURE__ */ new WeakMap();
function Wf(e) {
  return Ni.get(e) ?? null;
}
function sr(e, t) {
  e && t && Ni.set(e, t);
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
class Oi extends Error {
  /** The page was read after that, so it shows what the server has. */
  pageRead = !1;
}
async function Li(e, t) {
  try {
    return await fetch(e, t);
  } catch (n) {
    throw Bi(n) ? n : new Oi(n instanceof Error ? n.message : String(n));
  }
}
let mt = null;
function Gf(e) {
  mt = e;
}
function Fi(e) {
  return !gd(e) || ld(e);
}
function ld(e) {
  return e instanceof ue && ["saveUncertain", "requestRepeated"].includes(e.code);
}
function ir(e, t = Ti(mt?.looksFor(e) ?? [])[0] ?? []) {
  return t.length ? { "x-assemblash-find": t.join(",") } : {};
}
let ud = 0;
const dd = Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, "0")).join("");
function ar() {
  return `${dd}-${++ud}`;
}
async function Yt(e, t, n, o) {
  const r = ar();
  let s;
  try {
    s = await G(`/api/projects/${encodeURIComponent(e)}/${t}`, {
      method: n,
      headers: { "content-type": "application/json", "x-assemblash-request": r },
      body: JSON.stringify(o)
    });
  } catch (u) {
    throw Fi(u) && mt?.lostWrite(e, r), u;
  }
  const { transaction: i, transactionId: a } = s, c = i ?? a;
  return c && mt?.wrote(e, c), s;
}
async function G(e, t, n) {
  const o = await Li(e, t);
  if (o.status === 401)
    throw In(), new ue("unauthorized", "this server needs an access token", null);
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
      throw Bi(r) ? r : new Oi(r instanceof Error ? r.message : String(r));
    }
}
async function qf(e = "", t = 200, n = {}) {
  const o = new URLSearchParams({ limit: String(t) });
  e && o.set("query", e), n.sort && o.set("sort", n.sort), n.templatesOnly && o.set("templatesOnly", "true");
  const r = await G(
    `/api/projects?${o.toString()}`,
    n.signal ? { signal: n.signal } : void 0
  );
  return { projects: r.projects, unreadable: r.unreadable ?? [] };
}
async function Yf(e) {
  return G(`/api/projects/${encodeURIComponent(e)}`);
}
function fd(e) {
  return `/api/projects/${encodeURIComponent(e)}/thumbnail.png`;
}
function Xf(e) {
  return e.isTemplate === void 0 || e.width === void 0 || e.height === void 0 ? null : `${fd(e.id)}?view=gallery`;
}
async function Jf(e, t, n, o, r) {
  return G("/api/projects", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: e, width: t, height: n, background: o, name: r })
  });
}
async function Zf(e, t) {
  return G(
    `/api/projects/${encodeURIComponent(e)}/rename`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: t })
    }
  );
}
async function Qf(e, t) {
  return G(
    `/api/projects/${encodeURIComponent(e)}/duplicate`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: t, name: t })
    }
  );
}
async function ep(e) {
  return G(`/api/projects/${encodeURIComponent(e)}`, {
    method: "DELETE"
  });
}
const gt = /* @__PURE__ */ new Map();
function tp(e, t) {
  t === null ? gt.delete(e) : gt.set(e, t);
}
function np(e) {
  return gt.get(e) ?? null;
}
function Nn(e, t) {
  return e ? `${t}${t.includes("?") ? "&" : "?"}pageId=${encodeURIComponent(e)}` : t;
}
function $i(e, t) {
  return e ? { ...t, pageId: e } : t;
}
async function op(e, t = !1) {
  return Ot(`/api/projects/${encodeURIComponent(e)}/pages${t ? "?allSteps=true" : ""}`, { headers: ir(e) }, null);
}
async function rp(e) {
  let t = null;
  for (const n of Ti(mt?.looksFor(e) ?? []))
    if (t = await Ot(`/api/projects/${encodeURIComponent(e)}/pages`, { headers: ir(e, n) }, null), t?.undoStep?.request !== void 0 || t?.undoStep?.actor.kind !== "human") break;
  return t;
}
async function sp(e, t, n) {
  return Yt(e, "pages", "POST", {
    ...t,
    ...n ? { expectedPages: n } : {},
    actor: { kind: "human", name: "reference UI" }
  });
}
function _i(e, t) {
  const n = uo.get(e);
  if (t && n && t !== n)
    throw new ue("pageNotSupported", "chart, table and QR code layers go to the first page only", null);
}
const uo = /* @__PURE__ */ new Map();
function ip(e, t) {
  t === null ? uo.delete(e) : uo.set(e, t);
}
async function os(e, t) {
  let n = null;
  const o = await G(
    Nn(t, `/api/projects/${encodeURIComponent(e)}/document`),
    void 0,
    (r) => {
      n = r.headers.get("x-assemblash-revision");
    }
  );
  if (sr(o, n), t !== null && o.id !== t)
    throw new ue(
      "pageDocumentMismatch",
      `the document of page ${t} is the document of page ${o.id}`,
      { pageId: t, foundPageId: o.id },
      422
    );
  return o;
}
async function ap(e, t) {
  try {
    return await os(e, t);
  } catch (n) {
    if (t !== null && n instanceof ue && n.code === "noSuchPage") return os(e, null);
    throw n;
  }
}
async function cp(e, t) {
  return (await G(
    `/api/projects/${encodeURIComponent(e)}/recover-lock`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expectedPid: t })
    }
  )).unlocked;
}
async function Ot(e, t, n) {
  const o = await fetch(e, { ...t, method: t?.method ?? "GET" });
  if (o.status === 404 || o.status === 405) return n;
  if (o.status === 401)
    throw In(), new ue("unauthorized", "this server needs an access token", null);
  if (!o.ok) {
    let r = `http${o.status}`, s = o.statusText, i = null;
    try {
      const a = await o.json();
      r = a?.error?.code ?? r, s = a?.error?.message ?? s, i = a?.error?.details ?? null;
    } catch {
    }
    throw new ue(r, s, i, o.status);
  }
  return await o.json();
}
async function lp() {
  return Ot("/api/open-tabs", void 0, { projects: [], active: null });
}
async function up(e) {
  await Ot("/api/open-tabs", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(e)
  }, null);
}
async function dp(e) {
  return (await Ot(
    `/api/projects/${encodeURIComponent(e)}/close`,
    { method: "POST", headers: { "content-type": "application/json" }, body: "{}" },
    { closed: !1 }
  )).closed;
}
async function fp(e, t = 100) {
  const n = new URLSearchParams({ tail: String(t) });
  return G(`/api/projects/${encodeURIComponent(e)}/history?${n.toString()}`);
}
async function pp(e, t, n, o, r = !1, s = null) {
  const i = await Yt(e, "operations?includeDocument=true", "POST", $i(t, {
    operation: n,
    expectedVersion: o,
    ...s === null ? {} : { expectedRevision: s },
    dryRun: r,
    actor: { kind: "human", name: "reference UI" }
  }));
  return sr(i.document, i.revision), i;
}
async function hp(e, t, n, o, r, s = null) {
  const i = await Yt(e, "operation-batches?includeDocument=true", "POST", $i(t, {
    expectedVersion: r,
    ...s === null ? {} : { expectedRevision: s },
    label: n,
    commands: o,
    actor: { kind: "human", name: "reference UI" }
  }));
  return sr(i.document, i.revision), i;
}
const mp = ["bar", "column", "line", "area", "pie", "donut", "scatter"], pd = ["chart", "table", "qr"], hd = {
  chart: "assemblash.chart",
  table: "assemblash.table",
  qr: "assemblash.qr"
};
async function gp(e, t, n, o, r = null) {
  return _i(e, t), Yt(e, "generated-layers", "POST", {
    ...n,
    centered: !0,
    expectedVersion: o,
    ...r === null ? {} : { expectedRevision: r },
    actor: { kind: "human", name: "reference UI" }
  });
}
async function bp(e, t, n, o, r, s = null) {
  return _i(e, t), Yt(e, `generated-layers/${encodeURIComponent(n)}`, "PUT", {
    ...o,
    expectedVersion: r,
    ...s === null ? {} : { expectedRevision: s },
    actor: { kind: "human", name: "reference UI" }
  });
}
function yp(e) {
  if (e.type !== "svg") return null;
  const t = e;
  for (const n of pd) {
    const o = t[hd[n]];
    if (o && typeof o == "object" && !Array.isArray(o)) {
      const r = o.spec;
      if (r && typeof r == "object" && !Array.isArray(r))
        return { kind: n, spec: r };
    }
  }
  return null;
}
async function vp(e, t, n) {
  return zi(e, t, n, { expectedTransaction: n });
}
async function wp(e, t, n) {
  return zi(e, "undo", t, { agentTransaction: t, expectedVersion: n });
}
async function zi(e, t, n, o) {
  let r;
  try {
    r = await G(`/api/projects/${encodeURIComponent(e)}/${t}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-assemblash-request": ar(), ...ir(e) },
      body: JSON.stringify({ actor: { kind: "human", name: "reference UI" }, ...o })
    });
  } catch (s) {
    throw Fi(s) && mt?.lostStep(e, t, n), s instanceof ue && s.code === "badRequest" ? new ue("editorTooOld", s.message, null, s.status) : s;
  }
  return mt?.took(e, t, n, r), r;
}
async function xp(e, t, n, o = {}) {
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
  const s = gt.get(e);
  return s && o.format !== "pdf" && o.pages === void 0 && o.pageIds === void 0 && (r.pageId = s), G(`/api/projects/${encodeURIComponent(e)}/export`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(r)
  });
}
async function Ep() {
  const e = await Ot("/api/page-sets", void 0, { pageSets: [] });
  return Array.isArray(e.pageSets) ? e.pageSets.filter((t) => typeof t == "string") : [];
}
async function Rp(e) {
  return G(`/api/page-sets/${encodeURIComponent(e)}`);
}
async function Sp() {
  await G("/api/shutdown", { method: "POST" });
}
async function md() {
  return G("/api/version");
}
async function Cp(e) {
  const { version: t } = await md(), n = t.split(/[.+-]/).map(Number);
  for (const [o, r] of e.entries()) {
    const s = n[o] ?? 0;
    if (s > r) return;
    if (!(s >= r)) throw new ue("editorTooOld", `the editor is Assemblash ${t}`, null);
  }
}
async function jp() {
  return G("/api/agent-access");
}
async function Pp() {
  return G("/api/agent-sessions");
}
async function kp() {
  return G("/api/activity", { cache: "no-store" });
}
function Mp(e, t, n, o) {
  return G(`/api/update-${e}`, {
    method: "POST",
    headers: { "content-type": "application/json", "X-Assemblash-Update": e },
    body: JSON.stringify({ requestId: t, version: n }),
    signal: o,
    redirect: "error"
  });
}
async function Dp() {
  return G("/api/update-status");
}
async function Ap(e) {
  return G("/api/update-consent", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ updateCheck: e })
  });
}
async function Tp(e, t, n) {
  const o = await Li(
    Nn(t, `/api/projects/${encodeURIComponent(e)}/assets?filename=${encodeURIComponent(n.name)}`),
    {
      method: "POST",
      headers: { "content-type": n.type || "application/octet-stream", "x-assemblash-request": ar() },
      body: n
    }
  );
  if (o.status === 401)
    throw In(), new ue("unauthorized", "this server needs an access token", null);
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
const Ip = ["fill", "contain", "cover"], Np = 8;
function Op(e) {
  if (e.type !== "shape") return null;
  const t = e.shape;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.kind;
    if (typeof n == "string") return n;
  }
  return null;
}
function Lp(e) {
  if (e.type !== "shape") return 0;
  const t = e.shape;
  if (t && typeof t == "object") {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
const Fp = [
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
], $p = [
  "brightness",
  "contrast",
  "saturation",
  "blur",
  "grain",
  "dropShadow",
  "hueRotate",
  "invert"
];
function _p(e) {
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
function zp(e) {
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
async function Bp(e) {
  return (await G(
    `/api/projects/${encodeURIComponent(e)}/presets`
  )).presets;
}
function Up(e) {
  const t = {
    opacity: e.opacity ?? 1,
    blendMode: e.blendMode ?? "normal",
    effects: e.effects ?? []
  };
  return e.type === "text" && (t.fontFamily = e.fontFamily, t.fontSize = e.fontSize, t.color = e.color ?? "#000000", t.align = e.align ?? "left", t.lineHeight = e.lineHeight ?? 1.2, t.paragraphSpacing = e.paragraphSpacing ?? 0), e.type === "shape" && (e.fill && (t.fill = e.fill), e.stroke && (t.stroke = e.stroke)), t;
}
async function Hp(e, t) {
  return (await G(
    `/api/projects/${encodeURIComponent(e)}/variants/csv`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ csv: t })
    }
  )).variants;
}
async function Vp(e) {
  return G(`/api/projects/${encodeURIComponent(e)}/slots`);
}
async function Kp(e, t, n = 1, o) {
  return G(
    `/api/projects/${encodeURIComponent(e)}/variants`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ variants: t, scale: n, preview: o })
    }
  );
}
function Wp(e, t, n = "png") {
  return `/api/projects/${encodeURIComponent(e)}/exports/${encodeURIComponent(t)}.${n}`;
}
async function Gp() {
  return (await G("/api/fonts")).families;
}
function qp(e, t = "Aa Bb 0123") {
  return `/api/fonts/specimen.png?${new URLSearchParams({
    family: e.family,
    weight: String(e.weight),
    style: e.style,
    hash: e.hash,
    sample: t
  }).toString()}`;
}
async function Yp() {
  return (await G(
    "/catalogue-specimens/manifest.json"
  )).families;
}
async function Xp() {
  const e = await G("/api/fonts");
  return { families: e.families ?? [], faces: e.faces ?? [] };
}
async function Jp(e) {
  return G(
    `/api/fonts?filename=${encodeURIComponent(e.name)}`,
    {
      method: "POST",
      headers: { "content-type": e.type || "application/octet-stream" },
      body: e
    }
  );
}
async function Zp(e) {
  return G(
    `/api/fonts/${encodeURIComponent(e)}`,
    { method: "DELETE" }
  );
}
async function Qp() {
  return G("/api/fonts/catalogue");
}
async function eh(e) {
  return G("/api/fonts/install", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pack: e })
  });
}
function th(e, t) {
  return Nn(gt.get(e), `/api/projects/${encodeURIComponent(e)}/preview.svg?v=${t}`);
}
async function nh(e, t) {
  return URL.createObjectURL(await Ui(e, t));
}
function Bi(e) {
  return typeof e == "object" && e !== null && e.name === "AbortError";
}
function gd(e) {
  return e instanceof ue ? e.status === null ? !0 : e.status < 500 && ![408, 425, 429].includes(e.status) : !1;
}
async function Ui(e, t) {
  return await (await cr(e, t)).blob();
}
async function oh(e, t) {
  const n = await cr(e), o = await n.blob();
  if (t.hash !== void 0 && n.headers.get("x-assemblash-hash") !== t.hash || o.size !== t.bytes)
    throw new ue("exportReplaced", "another export replaced this file before the download", null);
  return o;
}
async function rh(e, t) {
  const n = await cr(e, t);
  return { blob: await n.blob(), revision: n.headers.get("x-assemblash-revision") };
}
async function cr(e, t) {
  const n = await fetch(e, t ? { signal: t, cache: "no-store" } : { cache: "no-store" });
  if (n.status === 401)
    throw In(), new ue("unauthorized", "this server needs an access token", null);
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
function fo(e, t, n = 1, o) {
  const r = new URLSearchParams({ scale: String(n), v: String(t) });
  o?.only?.length && r.set("only", o.only.join(",")), o?.exclude?.length && r.set("exclude", o.exclude.join(",")), o?.region && (r.set("x", String(o.region.x)), r.set("y", String(o.region.y)), r.set("w", String(o.region.w)), r.set("h", String(o.region.h))), o?.encode && r.set("encode", o.encode);
  const s = o?.pageId === void 0 ? gt.get(e) : o.pageId;
  return s && r.set("pageId", s), `/api/projects/${encodeURIComponent(e)}/preview.png?${r.toString()}`;
}
async function sh(e, t, n) {
  const o = new URLSearchParams({ id: t, width: String(n) });
  return G(
    Nn(gt.get(e), `/api/projects/${encodeURIComponent(e)}/text-layout?${o.toString()}`)
  );
}
function Hi(e, t = null, n = 0, o = []) {
  for (const r of e)
    o.push({ layer: r, parent: t, depth: n }), r.type === "group" && Hi(r.children ?? [], r.id, n + 1, o);
  return o;
}
function ih(e) {
  return !e.protected && !e.readOnly && !e.locked;
}
function ah(e) {
  return e.protected ? "protected — no tool can change this layer" : e.readOnly ? "read-only — inspectable but never mutable" : e.locked ? "locked — unlock it to make changes" : null;
}
const rs = 56, ch = 60, bd = 2, yd = 350, Vi = 250, ss = 240, We = /* @__PURE__ */ new Map(), it = /* @__PURE__ */ new Map(), De = /* @__PURE__ */ new Map(), Ee = [], po = /* @__PURE__ */ new Set(), On = /* @__PURE__ */ new Set();
let ho = 0, Zn = null, lr = 0, mo = 0, Ki = () => !0, ur = () => !1;
function lh(e) {
  return e.visible !== !1 && (e.type === "image" || e.type === "svg" || e.type === "shape");
}
function uh(e) {
  Ki = e;
}
function dh(e) {
  ur = e;
}
function fh(e, t, n) {
  const o = n ? `${n.x},${n.y}` : "-";
  return `${t.project}
${t.canvas.width}x${t.canvas.height}
${o}
${JSON.stringify(e)}`;
}
function ph(e, t, n) {
  const { width: o, height: r } = t.canvas, s = { only: [e.id], encode: "fast" }, i = e.transform;
  if (n && i && !i.rotation && i.width >= 0 && i.height >= 0 && i.width + i.height > 0) {
    const c = Math.max(i.width, i.height), u = Math.max(i.width, c / 6, 1), f = Math.max(i.height, c / 6, 1), h = Math.max(0, n.x + i.x - (u - i.width) / 2), d = Math.max(0, n.y + i.y - (f - i.height) / 2), m = Math.min(o, h + u), b = Math.min(r, d + f);
    if (m - h >= 1 && b - d >= 1) {
      const g = (w) => Math.round(w * 100) / 100, y = { x: g(h), y: g(d), w: g(m - h), h: g(b - d) }, v = Math.min(4, rs / Math.max(y.w, y.h));
      return fo(t.project, t.version, Number(v.toFixed(4)), { ...s, region: y });
    }
  }
  const a = Math.min(1, rs / Math.max(o, r, 1));
  return fo(t.project, t.version, Number(a.toFixed(4)), s);
}
function is(e) {
  return We.get(e)?.image ?? null;
}
function hh() {
  lr = Date.now() + yd, mo += 1;
}
function mh(e = null) {
  for (const [t, n] of We) n.project !== e && We.delete(t);
  for (const [t, n] of it) n !== e && it.delete(t);
  for (const [t, n] of De) n.project !== e && De.delete(t);
  for (let t = Ee.length - 1; t >= 0; t -= 1)
    Ee[t].project !== e && Ee.splice(t, 1);
}
async function gh(e) {
  On.add(e);
  for (const [t, n] of We) n.project === e && We.delete(t);
  for (const [t, n] of it) n === e && it.delete(t);
  for (let t = Ee.length - 1; t >= 0; t -= 1)
    Ee[t].project === e && Ee.splice(t, 1);
  for (const [t, n] of De)
    if (n.project === e) {
      De.delete(t);
      for (const o of n.listeners) o(null);
    }
  await Promise.all([...po].filter((t) => t.project === e).map((t) => t.done));
}
function bh(e) {
  On.delete(e);
}
function vd(e, t, n, o) {
  if (On.has(e) || it.has(t))
    return o(null), () => {
    };
  let r = De.get(t);
  r || (r = { key: t, project: e, url: n, listeners: /* @__PURE__ */ new Set(), retried: !1 }, De.set(t, r), Ee.push(r)), r.url = n, r.listeners.add(o);
  const s = r;
  return Kt(), () => {
    if (s.listeners.delete(o), s.listeners.size > 0 || De.get(t) !== s) return;
    De.delete(t);
    const i = Ee.indexOf(s);
    i >= 0 && Ee.splice(i, 1);
  };
}
function Kt(e = 0) {
  Zn === null && (Zn = setTimeout(() => {
    Zn = null, wd();
  }, Math.max(e, lr - Date.now(), 0)));
}
function wd() {
  if (Ee.length !== 0) {
    if (Date.now() < lr) {
      Kt();
      return;
    }
    if (!Ki() || ur()) {
      Kt(Vi);
      return;
    }
    for (; ho < bd && Ee.length > 0; ) {
      const e = Ee.shift();
      xd(e);
    }
  }
}
function as(e) {
  Ee.push(e), Kt(Vi);
}
function on(e, t) {
  De.delete(e.key);
  for (const n of e.listeners) n(t);
}
async function xd(e) {
  const t = On.has(e.project) ? null : e.url();
  if (t === null) {
    De.get(e.key) === e && on(e, null);
    return;
  }
  ho += 1;
  const n = mo;
  let o = null, r = !1;
  const s = (async () => {
    try {
      o = await Ed(await Ui(t));
    } catch (a) {
      const c = a instanceof ue ? a.status : null;
      r = c !== null && c >= 400 && c < 500;
    }
  })(), i = { project: e.project, done: s };
  if (po.add(i), await s, po.delete(i), ho -= 1, Kt(), De.get(e.key) === e)
    if (o !== null) {
      if (mo !== n || ur()) {
        as(e);
        return;
      }
      We.set(e.key, { project: e.project, image: o });
      for (const a of We.keys()) {
        if (We.size <= ss) break;
        We.delete(a);
      }
      on(e, o);
    } else r ? (it.set(e.key, e.project), it.size > ss && it.clear(), on(e, null)) : e.retried ? on(e, null) : (e.retried = !0, as(e));
}
function Ed(e) {
  return new Promise((t, n) => {
    const o = new FileReader();
    o.onload = () => t(String(o.result)), o.onerror = () => n(o.error ?? new Error("the thumbnail was not read")), o.readAsDataURL(e);
  });
}
let cn = { project: null, document: null };
const go = /* @__PURE__ */ new Set();
let Wi = null;
function yh(e, t) {
  if (!(cn.project === e && cn.document === t)) {
    cn = { project: e, document: t };
    for (const n of go) n();
  }
}
function vh(e) {
  Wi = e;
}
function Rd(e) {
  return go.add(e), () => go.delete(e);
}
const Sd = 192;
function Cd(e) {
  const t = (e.mediaType.split("/")[1] ?? "").replace(/\+.*$/u, "").toUpperCase(), n = e.width && e.height ? `${eo(Math.round(e.width))} × ${eo(Math.round(e.height))}` : "";
  return [t, n].filter(Boolean).join(" · ");
}
function jd(e, t, n) {
  const o = t.canvas;
  for (const r of Ii(t)) {
    const s = r;
    if (s.type !== "image" && s.type !== "svg" || s.asset !== n.id || s.visible === !1) continue;
    const i = r.transform;
    if (i.rotation) continue;
    const a = Math.max(0, Math.floor(i.x)), c = Math.max(0, Math.floor(i.y)), u = Math.min(Math.floor(o.width), Math.ceil(i.x + i.width)) - a, f = Math.min(Math.floor(o.height), Math.ceil(i.y + i.height)) - c;
    if (u < 1 || f < 1) continue;
    const h = Math.min(1, Sd / Math.max(u, f)), d = fo(e, cd(t), Number(h.toFixed(4)), {
      only: [r.id],
      region: { x: a, y: c, w: u, h: f },
      encode: "fast"
    }), m = [e, "asset", n.hash, `${o.width}x${o.height}`, JSON.stringify(r)].join(`
`);
    return { url: d, key: m };
  }
  return null;
}
function Pd({ project: e, url: t, cacheKey: n, visible: o }) {
  const [r, s] = p.useState(() => is(n) ?? ""), i = p.useRef({ project: e, url: t });
  return i.current = { project: e, url: t }, p.useEffect(() => {
    const a = is(n);
    if (s(a ?? ""), !(a || !o || !i.current.url))
      return vd(
        e,
        n,
        () => i.current.project === e ? i.current.url : null,
        (c) => s(c ?? "")
      );
  }, [n, e, o]), t && r ? /* @__PURE__ */ l.jsx("img", { className: "asset-thumb-image", src: r, alt: "", "aria-hidden": "true", decoding: "async" }) : null;
}
function kd() {
  const e = p.useSyncExternalStore(Rd, () => cn);
  Ie();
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
    /* @__PURE__ */ l.jsx(Se, { component: "h3", className: "add-group-title", children: A("assets.projectTitle") }),
    i.length === 0 || !r || !s ? /* @__PURE__ */ l.jsx("p", { className: "hint asset-empty", children: A("assets.empty") }) : /* @__PURE__ */ l.jsx("div", { className: "asset-grid", children: i.map((a) => {
      const c = jd(r, s, a), u = c?.url ?? null, f = c?.key ?? [r, "asset", a.hash].join(`
`), h = Cd(a);
      return /* @__PURE__ */ l.jsxs(
        ie,
        {
          type: "button",
          variant: "default",
          className: "add-card asset-thumb",
          "data-asset": a.id,
          title: h,
          "aria-label": A("assets.insert", { name: h }),
          onClick: () => Wi?.(a),
          children: [
            /* @__PURE__ */ l.jsxs("span", { className: "asset-thumb-frame", children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${a.mediaType === "image/svg+xml" ? "ph-vector-two" : "ph-image"}`, "aria-hidden": "true" }),
              /* @__PURE__ */ l.jsx(Pd, { project: r, url: u, cacheKey: f, visible: n })
            ] }),
            /* @__PURE__ */ l.jsx("span", { className: "asset-thumb-name", children: h })
          ]
        },
        a.id
      );
    }) })
  ] });
}
const Gi = [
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
], Md = /* @__PURE__ */ new Set(["Mod", "Alt", "Shift"]);
function Dd(e, t) {
  const n = e.split("+"), o = n[n.length - 1] ?? "", r = new Set(n.slice(0, -1).filter((i) => Md.has(i))), s = o.length === 1 && !/[\p{L}\p{N}\s]/u.test(o);
  return t.key.toLowerCase() === (o === "Space" ? " " : o.toLowerCase()) && (t.ctrlKey || t.metaKey) === r.has("Mod") && t.altKey === r.has("Alt") && (t.shiftKey === r.has("Shift") || s && !r.has("Shift"));
}
function wh(e, t) {
  const n = Gi.find((o) => o.id === e);
  return n ? n.bindings.filter((o) => Dd(o.keys, t)).map((o) => o.scope) : [];
}
function Ad() {
  return typeof navigator < "u" && /Mac|iPhone|iPad/.test(navigator.platform);
}
function dr(e) {
  const t = Gi.find((n) => n.id === e);
  return qi(t?.bindings[0]?.keys ?? "");
}
function qi(e) {
  return e.replace("Mod", Ad() ? "⌘" : "Ctrl").replace("ArrowLeft", "←").replace("ArrowRight", "→").replace("ArrowUp", "↑").replace("ArrowDown", "↓");
}
let Yi = null, Xi = null, Rt;
function xh(e, t) {
  Yi = e, Xi = t;
}
const de = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" }), cs = {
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
}, ls = {
  root: { height: "var(--header-control-height)", minHeight: "var(--header-control-height)" },
  inner: { height: "100%" }
}, bo = {
  inner: { justifyContent: "flex-start" },
  label: { flex: "0 1 auto" }
}, Td = {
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
function Id() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Gt,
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
function Nd() {
  return Ie(), /* @__PURE__ */ l.jsx(
    le,
    {
      id: "command-palette",
      type: "button",
      size: 36,
      variant: "subtle",
      color: "gray",
      className: "icon-button",
      "aria-label": A("commands.title"),
      title: `${A("commands.title")} (${dr("commands")})`,
      "aria-haspopup": "dialog",
      "aria-keyshortcuts": "Control+k Meta+k",
      children: de("ph-magnifying-glass")
    }
  );
}
function Od() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "project-control", children: [
      /* @__PURE__ */ l.jsx(le, { id: "project-add", className: "icon-button", type: "button", size: 36, variant: "subtle", color: "gray", title: "New or open project", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "project-menu", "data-i18n-attr": "title:projects.openMenu;aria-label:projects.openMenu", "aria-label": "New or open project", children: de("ph-plus") }),
      /* @__PURE__ */ l.jsxs("div", { id: "project-menu", className: "project-menu float-surface", role: "dialog", "aria-label": "New or open project", "data-i18n-attr": "aria-label:projects.openMenu", children: [
        /* @__PURE__ */ l.jsxs(ie, { id: "new-project", className: "project-menu-new", type: "button", variant: "default", styles: bo, "aria-label": "New project", "data-i18n-attr": "aria-label:projects.newButton", children: [
          de("ph-plus"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "projects.newButton", children: "New project" })
        ] }),
        /* @__PURE__ */ l.jsx("div", { className: "project-combobox" })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "topbar-spacer" }),
    /* @__PURE__ */ l.jsx(Nd, {}),
    /* @__PURE__ */ l.jsxs("div", { className: "topbar-history", role: "group", "aria-label": "Document history", "data-i18n-attr": "aria-label:history.documentLabel", children: [
      /* @__PURE__ */ l.jsx("span", { id: "save-state", className: "save-state" }),
      /* @__PURE__ */ l.jsxs(ie, { id: "history-shortcut", className: "version-pill", type: "button", variant: "subtle", color: "gray", styles: ls, title: "Show history", "data-i18n-attr": "title:history.show", children: [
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
      /* @__PURE__ */ l.jsxs(ie, { id: "export", className: "button button-primary export-button", type: "button", styles: ls, "aria-label": "Export", "data-i18n-attr": "aria-label:export.openButton", children: [
        de("ph-export"),
        /* @__PURE__ */ l.jsx("span", { className: "export-label", "data-i18n": "export.openButton", children: "Export" }),
        de("ph-caret-down")
      ] })
    ] })
  ] });
}
const Ld = [
  { id: "select-tool", icon: "ph-cursor", aria: "toolbar.selectButton", label: "toolbar.selectButton", pressed: "false" },
  { id: "add-text", icon: "ph-text-t", aria: "toolbar.openText", label: "toolbar.textButton", pressed: "true", controls: "add-panel", active: !0 },
  { id: "add-shape", icon: "ph-shapes", aria: "toolbar.openElements", label: "toolbar.elementsButton", pressed: "false", controls: "add-panel" },
  { id: "add-image", icon: "ph-image", aria: "toolbar.openUploads", label: "toolbar.uploadsButton", pressed: "false", controls: "add-panel" },
  { id: "templates-toggle", icon: "ph-layout", aria: "toolbar.openTemplates", label: "toolbar.templatesButton", pressed: "false", controls: "add-panel" },
  { id: "add-fonts", icon: "ph-text-aa", aria: "toolbar.openFonts", label: "toolbar.fontsButton", pressed: "false", controls: "add-panel" }
];
function Fd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    Ld.map((e) => /* @__PURE__ */ l.jsxs(ie, { id: e.id, type: "button", variant: "subtle", className: `tool${"active" in e && e.active ? " active" : ""}`, styles: cs, "aria-label": e.aria, title: e.label.split(".")[1], "aria-pressed": e.pressed, "aria-controls": "controls" in e ? e.controls : void 0, "data-i18n-attr": `aria-label:${e.aria};title:${e.label}`, children: [
      de(e.icon),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": e.label, children: e.label.split(".")[1] })
    ] }, e.id)),
    /* @__PURE__ */ l.jsx("span", { className: "toolrail-spacer" }),
    /* @__PURE__ */ l.jsxs(ie, { id: "dock-toggle", className: "tool", type: "button", variant: "subtle", styles: cs, "aria-label": "Toggle properties and layers", title: "Panels", "aria-expanded": "true", "aria-controls": "structure-panel", "data-i18n-attr": "aria-label:toolbar.togglePanels;title:toolbar.panelsButton", children: [
      de("ph-sidebar-simple"),
      /* @__PURE__ */ l.jsx("span", { className: "tool-label", "data-i18n": "toolbar.panelsButton", children: "Panels" })
    ] })
  ] });
}
function $d({ kind: e }) {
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
const _d = [
  { kind: "rect", label: "shapes.rectangle", text: "Rectangle" },
  { kind: "ellipse", label: "shapes.ellipse", text: "Ellipse" },
  { kind: "line", label: "shapes.line", text: "Line" },
  { kind: "path", label: "shapes.path", text: "Path" }
], zd = [
  { preset: "heading", label: "text.heading", text: "Heading", size: 64 },
  { preset: "subheading", label: "text.subheading", text: "Subheading", size: 36 },
  { preset: "body", label: "text.body", text: "Body text", size: 22, more: !0 },
  { preset: "plain", label: "text.plain", text: "Plain text", size: 24 },
  { preset: "caption", label: "text.caption", text: "Mono caption", size: 16 }
];
function Bd() {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "panel-heading", children: [
      /* @__PURE__ */ l.jsx(Se, { component: "h2", id: "add-panel-title", children: /* @__PURE__ */ l.jsx("span", { "data-i18n": "toolbar.textButton", children: "Text" }) }),
      /* @__PURE__ */ l.jsx(le, { id: "add-panel-close", className: "icon-button", type: "button", variant: "subtle", title: "Collapse Add panel", "data-i18n-attr": "title:panels.collapseAdd;aria-label:panels.collapseAdd", "aria-label": "Collapse Add panel", children: de("ph-x") })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-text-section", "aria-labelledby": "add-panel-title", children: /* @__PURE__ */ l.jsx("div", { className: "add-group text-preset-list", children: zd.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: `add-card text-preset ${e.preset}`, type: "button", variant: "default", "data-text-preset": e.preset, children: [
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-sample", "data-i18n": e.label, children: e.text }),
      "more" in e && /* @__PURE__ */ l.jsx("span", { className: "text-preset-more", "data-i18n": "text.bodySample", children: "Use it for sentences and longer passages." }),
      /* @__PURE__ */ l.jsx("span", { className: "text-preset-size", "aria-hidden": "true", children: e.size })
    ] }, e.preset)) }) }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-shape-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsx(Se, { component: "h3", className: "add-group-title", "data-i18n": "elements.shapes", children: "Shapes" }),
        /* @__PURE__ */ l.jsx("div", { className: "shape-row", children: _d.map((e) => /* @__PURE__ */ l.jsxs(ie, { className: "add-card shape-preset", type: "button", variant: "default", radius: 12, "data-shape": e.kind, children: [
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-icon", children: /* @__PURE__ */ l.jsx($d, { kind: e.kind }) }),
          /* @__PURE__ */ l.jsx("span", { className: "shape-preset-label", "data-i18n": e.label, children: e.text })
        ] }, e.kind)) })
      ] }),
      /* @__PURE__ */ l.jsx(kd, {})
    ] }),
    /* @__PURE__ */ l.jsxs("section", { className: "add-section", id: "add-upload-section", "aria-labelledby": "add-panel-title", hidden: !0, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
        /* @__PURE__ */ l.jsxs(
          id,
          {
            id: "upload-dropzone",
            className: "upload-dropzone",
            styles: Td,
            multiple: !1,
            dragEventsBubbling: !1,
            accept: { "image/png": [".png"], "image/jpeg": [".jpg", ".jpeg"], "image/webp": [".webp"], "image/gif": [".gif"], "image/svg+xml": [".svg"] },
            inputProps: { id: "image-file" },
            onFileDialogOpen: () => {
              Rt = Xi?.();
            },
            onFileDialogCancel: () => {
              Rt = void 0;
            },
            onDragEnter: () => {
              Rt = void 0;
            },
            onDrop: (e) => {
              const t = Rt;
              Rt = void 0, e[0] && Yi?.(e[0], t);
            },
            onReject: (e) => {
              Rt = void 0;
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
        /* @__PURE__ */ l.jsxs(ie, { id: "open-generated", className: "wide-action", type: "button", variant: "default", styles: bo, children: [
          de("ph-chart-bar"),
          /* @__PURE__ */ l.jsx("span", { "data-i18n": "generated.insertButton", children: "Chart, table or QR code" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("section", { className: "add-section", id: "add-template-section", "aria-labelledby": "add-panel-title", hidden: !0, children: /* @__PURE__ */ l.jsxs("div", { className: "add-group", children: [
      /* @__PURE__ */ l.jsx("span", { className: "add-group-mark", children: de("ph-layout") }),
      /* @__PURE__ */ l.jsx("p", { className: "hint", "data-i18n": "templates.fillWorkspaceHint", children: "Fill project slots and render variants from this workspace." }),
      /* @__PURE__ */ l.jsxs(ie, { id: "open-templates", className: "wide-action", type: "button", variant: "default", styles: bo, children: [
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
function Ud() {
  const e = document.getElementById("chrome-brand-root"), t = document.getElementById("chrome-header-root"), n = document.getElementById("chrome-toolrail-root"), o = document.getElementById("chrome-add-root");
  if (!(e instanceof HTMLElement) || !(t instanceof HTMLElement) || !(n instanceof HTMLElement) || !(o instanceof HTMLElement))
    throw new Error("Missing editor chrome mounts");
  ze("chrome-brand", e, /* @__PURE__ */ l.jsx(Id, {})), ze("chrome-header", t, /* @__PURE__ */ l.jsx(Od, {})), ze("chrome-tools", n, /* @__PURE__ */ l.jsx(Fd, {})), ze("chrome-add", o, /* @__PURE__ */ l.jsx(Bd, {}));
}
let fr = { agents: [], polling: !1, project: [], workspace: [] };
const yo = /* @__PURE__ */ new Set();
let Ji;
function Eh(e) {
  Ji = e;
}
function Hd() {
  return Ji;
}
function Vd(e) {
  fr = e;
  for (const t of yo) t();
}
function Rh(e) {
  Vd({ ...fr, agents: e });
}
function Kd(e) {
  return yo.add(e), () => {
    yo.delete(e);
  };
}
function Zi(e) {
  const t = () => fr[e];
  return p.useSyncExternalStore(Kd, t, t);
}
function Sh() {
  document.getElementById("home-activity-toggle")?.click();
}
let us;
function Wd(e, t) {
  const n = Hi(Ii(e)), o = n.find(({ layer: u }) => u.id === t);
  if (!o) return null;
  const r = o.layer.transform;
  let s = r.x + r.width / 2, i = r.y + r.height / 2, a = r.rotation ?? 0, c = o.parent;
  for (; c; ) {
    const u = n.find(({ layer: g }) => g.id === c);
    if (!u) return null;
    const f = u.layer.transform, h = f.rotation ?? 0, d = h * Math.PI / 180, m = (s - f.width / 2) * (f.flipHorizontal ? -1 : 1), b = (i - f.height / 2) * (f.flipVertical ? -1 : 1);
    s = f.x + f.width / 2 + m * Math.cos(d) - b * Math.sin(d), i = f.y + f.height / 2 + m * Math.sin(d) + b * Math.cos(d), a = h + (!!f.flipHorizontal != !!f.flipVertical ? -a : a), c = u.parent;
  }
  return { x: s - r.width / 2, y: i - r.height / 2, width: r.width, height: r.height, angle: a };
}
function Ch(e, t, n) {
  const o = document.getElementById("overlay");
  if (!o) return;
  window.clearTimeout(us);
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
    const u = Wd(n, c);
    if (!u) continue;
    const f = document.createElement("div");
    f.className = "agent-edit-box", f.dataset.id = c, f.style.left = `${u.x * 100 / n.canvas.width}%`, f.style.top = `${u.y * 100 / n.canvas.height}%`, f.style.width = `${u.width * 100 / n.canvas.width}%`, f.style.height = `${u.height * 100 / n.canvas.height}%`, f.style.transform = `rotate(${u.angle}deg)`, o.append(f), a(f);
  }
  i && (us = window.setTimeout(r, 3e3));
}
let Dt = {
  update: null,
  fontCount: null,
  defaultPack: null,
  message: A("status.starting"),
  kind: "info",
  dimensions: null,
  agents: null,
  consentVisible: !1,
  banner: null
}, vo = "ph-check-circle", wo = "save.allChangesSaved";
const xo = /* @__PURE__ */ new Set();
function Ze(e) {
  Dt = { ...Dt, ...e };
  for (const t of xo) t();
}
function Gd(e) {
  return xo.add(e), () => {
    xo.delete(e);
  };
}
function pr() {
  return p.useSyncExternalStore(Gd, () => Dt);
}
function qd() {
  Ie();
  const [e, t] = p.useState({ icon: vo, key: wo });
  return p.useEffect(() => (Eo = t, t({ icon: vo, key: wo }), () => {
    Eo = null;
  }), []), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, title: A(e.key), "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("span", { className: "save-text", children: A(e.key) })
  ] });
}
let Eo = null;
function Yd({ onConsent: e, onDismiss: t }) {
  Ie();
  const n = pr(), o = n.banner, r = Zi("polling");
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
            /* @__PURE__ */ l.jsx(Se, { className: "notice-text", children: A("updates.consentQuestion") }),
            /* @__PURE__ */ l.jsxs(Ma, { className: "notice-actions", gap: "sm", justify: "flex-end", wrap: "wrap", children: [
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
            /* @__PURE__ */ l.jsx(Se, { id: "update-banner-text", className: "notice-text", "data-version": o?.version ?? "", children: o?.text ?? "" }),
            o?.notesUrl ? /* @__PURE__ */ l.jsx(mn, { id: "update-banner-link", href: o.notesUrl, target: "_blank", rel: "noopener noreferrer", children: A("updates.releaseNotes") }) : /* @__PURE__ */ l.jsx(mn, { id: "update-banner-link", hidden: !0, target: "_blank", rel: "noopener noreferrer", children: A("updates.releaseNotes") }),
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
function Xd() {
  Ie();
  const e = pr().agents, t = Zi("agents"), n = t.find((s) => s.tool) ?? t[0], o = e ? Ia("agents.connected", e) : "", r = [A("activity.tab"), o, ...t.map(({ name: s, tool: i }) => i ? `${s} · ${i}` : s)].filter(Boolean).join(" · ");
  return /* @__PURE__ */ l.jsx(
    Gt,
    {
      type: "button",
      id: "agents-connected",
      className: "agents-connected",
      hidden: !e,
      title: r,
      "aria-label": r,
      onClick: () => Hd().open(),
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
function Jd() {
  Ie();
  const e = pr().dimensions;
  return /* @__PURE__ */ l.jsx("span", { id: "document-dimensions", children: e ?? A("projects.noneOpen") });
}
function jh(e, t, n) {
  ze(
    "status-chrome",
    e,
    /* @__PURE__ */ l.jsx(Yd, { onConsent: t, onDismiss: n })
  );
}
function Ph(e) {
  ze("agent-indicator", e, /* @__PURE__ */ l.jsx(Xd, {}));
}
function kh(e, t = "info") {
  Ze({ message: e, kind: t });
}
function Mh(e) {
  Ze({ kind: e });
}
function Dh() {
  return Dt.message;
}
function Ah() {
  return Dt.kind;
}
function Th(e) {
  Ze({ dimensions: e });
}
function Ih(e) {
  Ze({ defaultPack: e });
}
function Nh(e) {
  Ze({ fontCount: e });
}
function Oh(e) {
  Ze({ update: e });
}
function Lh(e) {
  Dt.agents !== e && Ze({ agents: e });
}
function Fh(e) {
  Ze({ consentVisible: e });
}
function $h(e) {
  Ze({ banner: e });
}
function _h(e, t) {
  vo = e, wo = t, Eo?.({ icon: e, key: t });
}
function Zd(e) {
  ze("save-indicator", e, /* @__PURE__ */ l.jsx(qd, {}));
}
const Ro = /* @__PURE__ */ new Map();
function hr(e) {
  const t = Ro.get(e);
  if (t !== void 0) return t;
  try {
    return window.localStorage.getItem(e);
  } catch {
    return null;
  }
}
function mr(e, t) {
  try {
    window.localStorage.setItem(e, t), Ro.delete(e);
  } catch {
    Ro.set(e, t);
  }
}
const Qi = (e) => `assemblash-layout-v1-${e}`, zh = (e) => hr(Qi(e)), Bh = (e, t) => mr(Qi(e), t);
function ea(e) {
  return e ? e.pages.length > 1 || e.pages.length === 1 && e.pages[0].pageId !== e.root : !1;
}
function Uh(e, t) {
  if (!e || !ea(e)) return null;
  const n = e.pages.map((o) => o.pageId);
  return t && n.includes(t) ? t : n.includes(e.root) ? e.root : n[0] ?? null;
}
function Hh(e, t) {
  return ea(e) || e.root !== t ? t : null;
}
function Vh(e, t) {
  if (!e) return 0;
  const n = e.pages.findIndex((o) => o.pageId === (t ?? e.root));
  return n < 0 ? 0 : n;
}
function Kh(e, t) {
  const n = e.pages.map((r) => r.pageId), o = n.indexOf(t);
  return o < 0 ? null : n[o + 1] ?? n[o - 1] ?? null;
}
function Wh(e, t, n, o, r) {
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
class Gh {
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
const ta = "assemblash-active-page-v1";
function na() {
  try {
    const e = JSON.parse(hr(ta) ?? "{}");
    if (e && typeof e == "object" && !Array.isArray(e))
      return Object.fromEntries(
        Object.entries(e).filter((t) => typeof t[1] == "string")
      );
  } catch {
  }
  return {};
}
function qh(e) {
  return na()[e] ?? null;
}
function Yh(e, t) {
  const n = na();
  t === null ? delete n[e] : n[e] = t, mr(ta, JSON.stringify(n));
}
let Ct = { index: 0, count: 1, busy: !1, open: !1 };
const So = /* @__PURE__ */ new Set();
let oa = null;
function Qd() {
  return Ct;
}
function Xh(e) {
  if (!(e.index === Ct.index && e.count === Ct.count && e.busy === Ct.busy && e.open === Ct.open)) {
    Ct = e;
    for (const t of So) t();
  }
}
function ef(e) {
  return So.add(e), () => {
    So.delete(e);
  };
}
function Jh(e) {
  oa = e;
}
function Ke(e) {
  oa?.[e]();
}
const ds = 72, tf = 76;
function Zh(e, t, n, o, r = 0) {
  const s = (h) => r > 0 ? Math.round(h * r) / r : h, i = Math.max(0, e.findIndex((h) => h.pageId === t)), a = (h) => h === i ? n : { width: e[h].width * o, height: e[h].height * o }, c = e.map((h, d) => ({ pageId: h.pageId, index: d, x: 0, y: 0, ...a(d) }));
  for (let h = i + 1; h < c.length; h += 1) {
    const d = c[h - 1];
    c[h].y = s(d.y + d.height + ds);
  }
  for (let h = i - 1; h >= 0; h -= 1)
    c[h].y = s(c[h + 1].y - ds - c[h].height);
  for (const h of c) h.x = s((n.width - h.width) / 2);
  const u = c[c.length - 1], f = (u ? u.y + u.height : n.height) + 20;
  return c.length <= 1 ? { slots: c, extents: { top: 0, bottom: 0, side: 0 }, addY: f } : {
    slots: c,
    addY: f,
    extents: {
      top: Math.max(0, -c[0].y),
      bottom: Math.max(0, u.y + u.height - n.height) + tf,
      side: Math.max(0, ...c.map((h) => -h.x))
    }
  };
}
const ra = ["top", "right", "bottom", "left"], nf = 56, of = 5;
function rf(e) {
  const t = 10 ** Math.floor(Math.log10(e) + 1e-9), n = Math.round(e / t);
  return (n < 2 ? 2 : n < 5 ? 5 : 10) * t;
}
function sa(e) {
  if (!Number.isFinite(e) || e <= 0) return { major: 100, minor: 10 };
  let t = 1;
  for (; t * e < nf && t < 1e9; ) t = rf(t);
  const n = [10, 5, 2, 1].find((o) => t % o === 0 && t / o * e >= of) ?? 1;
  return { major: t, minor: t / n };
}
function sf(e, t, n) {
  if (![e, t, n].every(Number.isFinite) || n <= 0 || t <= 0) return [];
  const { major: o, minor: r } = sa(n), s = Math.round(o / r), i = r * n, a = [], c = Math.floor(-e / (o * n)) * s, u = Math.floor((t - e) / i + 1e-9);
  for (let f = c; f <= u; f += 1) {
    const h = f * r;
    a.push({ value: h + 0, at: e + h * n, major: f % s === 0 });
  }
  return a;
}
function fs(e, t, n, o, r) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const s = Math.max(0, -e / n), i = Math.min(o, (t - e) / n);
  if (s >= i) return null;
  if (r && r.from <= s && r.to >= i && r.to <= o && (r.to - r.from) * n <= 3 * t) return r;
  const a = t / 2 / n;
  return { from: Math.max(0, Math.floor(s - a)), to: Math.min(o, Math.ceil(i + a)) };
}
function ps({ from: e, to: t }, n, o) {
  const r = [];
  if (!Number.isFinite(o) || o <= 0) return r;
  for (let s = Math.max(1, Math.ceil(e / o)); s * o <= t && s * o < n; s += 1) r.push(s * o);
  return r;
}
function ia(e) {
  const t = ra.map((n) => e?.[n] ?? 0);
  return t.every((n) => Number.isFinite(n) && n >= 0) && t.some((n) => n > 0);
}
function aa(e) {
  return { top: e.top ?? 0, right: e.right ?? 0, bottom: e.bottom ?? 0, left: e.left ?? 0 };
}
function gr(e) {
  if (!ia(e.margins)) return null;
  const t = aa(e.margins);
  return t.left + t.right < e.width && t.top + t.bottom < e.height ? t : null;
}
function af(e) {
  return ia(e.bleed) ? aa(e.bleed) : null;
}
function cf(e) {
  const t = typeof e == "string" ? /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i.exec(e) : null;
  if (!t) return !1;
  const [n, o, r, s] = t.slice(1).map((i) => parseInt(i ?? "ff", 16));
  return s > 127 && 0.299 * n + 0.587 * o + 0.114 * r < 110;
}
function Qh(e) {
  const t = (n) => e ? String(e[n] ?? 0) : "";
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
function em(e) {
  if (ra.every((n) => e[n].trim() === "")) return null;
  const t = (n) => Number(e[n].trim() || "0");
  return { top: t("top"), right: t("right"), bottom: t("bottom"), left: t("left") };
}
const ca = 200;
class fe extends Error {
  constructor(t, n = null, o = 0, r = 0) {
    super(t), this.fault = t, this.axis = n, this.size = o, this.count = r, this.name = "GuideProblem";
  }
  fault;
  axis;
  size;
  count;
}
const lf = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function br(e) {
  if (!e || typeof e != "object") return !1;
  const { axis: t, position: n } = e;
  return (t === "horizontal" || t === "vertical") && typeof n == "number" && Number.isFinite(n);
}
function la(e) {
  return Array.isArray(e.guides) ? e.guides.filter(br) : [];
}
function Co(e) {
  return e.guides !== void 0 && e.guides !== null && !Array.isArray(e.guides);
}
function yr(e, t) {
  return t === "vertical" ? e.width : e.height;
}
function uf(e, t) {
  return t.position >= 0 && t.position <= yr(e, t.axis);
}
const ua = { columns3: { x: 3, y: 1 }, columns12: { x: 12, y: 1 }, grid3: { x: 3, y: 3 } }, df = (e) => Math.round(e * 1e3) / 1e3;
function hs(e, t, n, o) {
  if (o === 1) return [];
  const r = e - n, s = r - t;
  if (!(s >= o - 1e-6)) return null;
  const i = Array.from({ length: o - 1 }, (a, c) => df(t + (c + 1) * s / o));
  return t > 0 && i.unshift(t), n > 0 && i.push(r), i.filter((a) => a > 0 && a < e);
}
function ff(e, t, n) {
  const o = n === "safe" ? gr(e) : { top: 0, right: 0, bottom: 0, left: 0 };
  if (!o) return null;
  const { x: r, y: s } = ua[t], i = hs(e.width, o.left, o.right, r), a = hs(e.height, o.top, o.bottom, s);
  return !i || !a ? null : {
    lines: [
      ...i.map((c) => ({ axis: "vertical", position: c })),
      ...a.map((c) => ({ axis: "horizontal", position: c }))
    ],
    cell: { width: (e.width - o.left - o.right) / r, height: (e.height - o.top - o.bottom) / s }
  };
}
function pf(e) {
  const t = /* @__PURE__ */ new Map();
  for (const s of Object.keys(ua)) for (const i of ["page", "safe"]) t.set(`${s} ${i}`, hf(e, s, i));
  const n = [...t].map(([s, { result: i }]) => [s, i instanceof fe ? [i.fault, i.count] : i]), { guides: o, ...r } = e;
  return { of: (s, i) => t.get(`${s} ${i}`), key: JSON.stringify([r, o ?? [], n]) };
}
function hf(e, t, n) {
  if (Co(e)) return { layout: null, result: new fe("unreadable") };
  if (bn(e.guides)) return { layout: null, result: new fe("number") };
  if (n === "safe" && !gr(e)) return { layout: null, result: new fe("noArea") };
  const o = ff(e, t, n);
  if (!o) return { layout: o, result: new fe("tooSmall") };
  if (mf(e, o.lines)) return { layout: o, result: new fe("same") };
  const r = ms(e).filter((i) => !br(i)), s = gf(e, r, o.lines);
  return s.length > Math.max(ca, ms(e).length) ? { layout: o, result: new fe("noRoom", null, 0, r.length) } : bn(s) ? { layout: o, result: new fe("number") } : { layout: o, result: { op: "updateCanvas", guides: s } };
}
const ms = (e) => Array.isArray(e.guides) ? e.guides : [];
function mf(e, t) {
  const n = (o) => o.map(({ axis: r, position: s }) => `${r}:${s}`).sort().join();
  return n(la(e)) === n(t);
}
function gf(e, t, n) {
  const o = la(e);
  return [...t, ...n.map(({ axis: r, position: s }) => {
    const i = o.findIndex((a) => a.axis === r && a.position === s);
    return i < 0 ? { axis: r, position: s } : o.splice(i, 1)[0];
  })];
}
function bn(e) {
  return typeof e == "number" ? Number.isInteger(e) && !Number.isSafeInteger(e) : typeof e == "object" && e !== null && Object.values(e).some(bn);
}
function bf(e, t) {
  const n = yf(e, t);
  if (bn(n)) throw new fe("number");
  return n;
}
function yf(e, t) {
  if (e.kind === "clear" && Co(t)) return [];
  if (Co(t)) throw new fe("unreadable");
  const n = Array.isArray(t.guides) ? [...t.guides] : [];
  if (e.kind === "layout") {
    const c = pf(t);
    if (c.key !== e.seen) throw new fe("changed");
    const { result: u } = c.of(e.name, e.area);
    if (u instanceof fe) throw u;
    return u.guides;
  }
  const o = (c) => n.findIndex((u) => lf(u, c));
  if (e.kind === "clear") {
    for (const c of e.guides) {
      const u = o(c);
      u >= 0 && n.splice(u, 1);
    }
    return n;
  }
  if (e.kind === "remove") {
    const c = o(e.guide);
    if (c < 0) throw new fe("gone", e.guide.axis);
    return n.splice(c, 1), n;
  }
  const r = e.kind === "add" ? e.axis : e.guide.axis, s = e.kind === "add" ? n.length : o(e.guide);
  if (s < 0) throw new fe("gone", r);
  const i = e.position + 0, a = yr(t, r);
  if (!(i >= 0 && i <= a)) throw new fe("outside", r, a);
  if (n.some((c, u) => u !== s && br(c) && c.axis === r && c.position === i))
    throw new fe("duplicate", r);
  if (e.kind === "add" && n.length >= ca) throw new fe("tooMany");
  return n[s] = e.kind === "add" ? { axis: r, position: i } : { ...e.guide, position: i }, n;
}
function tm(e, t) {
  return { op: "updateCanvas", guides: bf(e, t) };
}
const gs = 8;
function nm(e, t, n, o) {
  if (![e, t, n, o].every(Number.isFinite) || n <= 0) return null;
  const r = (e - t) / n;
  return r < -gs / n || r > o + gs / n ? null : Math.min(o, Math.max(0, Math.round(r))) + 0;
}
const da = "assemblash-overlays-v1", bs = { rulers: !1, grid: !1, margins: !0, bleed: !0, guides: !0, snap: !0 };
function vf() {
  try {
    const e = JSON.parse(hr(da) ?? "{}"), t = e && typeof e == "object" ? e : {}, n = (o) => typeof t[o] == "boolean" ? t[o] : bs[o];
    return { rulers: n("rulers"), grid: n("grid"), margins: n("margins"), bleed: n("bleed"), guides: n("guides"), snap: n("snap") };
  } catch {
    return bs;
  }
}
let yn = null;
const jo = /* @__PURE__ */ new Set();
function zt() {
  return yn ??= vf(), yn;
}
function wf(e) {
  const t = zt();
  yn = { ...t, [e]: !t[e] }, mr(da, JSON.stringify(yn));
  for (const n of jo) n();
}
function xf(e) {
  return jo.add(e), () => {
    jo.delete(e);
  };
}
const $t = 20, Ef = 6, jt = "http://www.w3.org/2000/svg";
class ys {
  constructor(t, n) {
    this.vertical = n, this.svg.setAttribute("class", `ruler ruler-${n ? "left" : "top"}`), this.page.setAttribute("class", "ruler-page"), this.lines.setAttribute("class", "ruler-lines"), this.svg.append(this.page, this.lines), t.append(this.svg);
  }
  vertical;
  svg = document.createElementNS(jt, "svg");
  page = document.createElementNS(jt, "rect");
  lines = document.createElementNS(jt, "path");
  numbers = [];
  draw(t, n, o, r) {
    this.svg.style[this.vertical ? "height" : "width"] = `${o}px`;
    const s = Math.min(o, Math.max(0, t)), i = Math.min(o, Math.max(0, t + r * n));
    this.page.setAttribute(this.vertical ? "y" : "x", String(s)), this.page.setAttribute(this.vertical ? "height" : "width", String(i - s)), this.page.setAttribute(this.vertical ? "width" : "height", String($t));
    let a = "", c = 0;
    for (const { value: u, at: f, major: h } of sf(t, o, n)) {
      const d = Math.round(f * 100) / 100 + 0.5, m = h ? 0 : $t - 6;
      if (a += this.vertical ? `M${m} ${d}H${$t}` : `M${d} ${m}V${$t}`, !h) continue;
      const b = eo(u);
      if (d + 3 < $t || d + 3 + b.length * Ef > o) continue;
      const g = this.numbers[c] ?? this.addNumber();
      c += 1, g.textContent !== b && (g.textContent = b), g.dataset.value = String(u), g.setAttribute("transform", this.vertical ? `translate(9 ${d + 3}) rotate(-90)` : `translate(${d + 3} 9)`);
    }
    this.lines.setAttribute("d", a);
    for (const u of this.numbers.splice(c)) u.remove();
  }
  addNumber() {
    const t = document.createElementNS(jt, "text");
    return this.vertical && t.setAttribute("text-anchor", "end"), this.svg.append(t), this.numbers.push(t), t;
  }
}
function Rf(e, t) {
  return `${t.position / yr(e, t.axis) * 100}%`;
}
class om {
  /** `rulers` lies over the stage viewport. `marks` is a child of the canvas element. */
  constructor(t, n) {
    this.rulers = t, this.marks = n, this.top = new ys(t, !1), this.left = new ys(t, !0), this.grid.setAttribute("class", "page-grid"), this.grid.setAttribute("preserveAspectRatio", "none"), this.gridPath.setAttribute("vector-effect", "non-scaling-stroke"), this.grid.append(this.gridPath), this.margins.className = "page-line page-margins", this.trim.className = "page-line page-trim", this.bleed.className = "page-line page-bleed", this.guides.className = "page-guides", n.append(this.grid, this.bleed, this.trim, this.margins, this.guides);
  }
  rulers;
  marks;
  top;
  left;
  margins = document.createElement("div");
  trim = document.createElement("div");
  bleed = document.createElement("div");
  guides = document.createElement("div");
  grid = document.createElementNS(jt, "svg");
  gridPath = document.createElementNS(jt, "path");
  shown = null;
  gridShown = null;
  /** Draws the guides. `moving` is the line of a drag, in place of its guide. */
  drawGuides(t, n, o) {
    const r = (s, i) => {
      const a = document.createElement("div");
      return a.className = `page-guide page-guide-${s.axis}${i ? " page-guide-moving" : ""}`, a.dataset.position = String(s.position), a.style[s.axis === "vertical" ? "left" : "top"] = Rf(t, s), a;
    };
    this.guides.hidden = !zt().guides && !o, this.guides.replaceChildren(
      ...zt().guides ? n.filter((s) => uf(t, s)).map((s) => r(s, !1)) : [],
      ...o ? [r(o, !0)] : []
    );
  }
  draw(t, n) {
    const o = zt();
    if (this.rulers.hidden = !o.rulers, o.rulers && (this.top.draw(n.x, n.scale, n.width, t.width), this.left.draw(n.y, n.scale, n.height, t.height)), this.drawGrid(t, n, o.grid), this.shown?.canvas === t && this.shown.switches === o) return;
    this.shown = { canvas: t, switches: o }, this.marks.dataset.paper = cf(t.background) ? "dark" : "light";
    const r = o.margins ? gr(t) : null, s = o.bleed ? af(t) : null;
    this.place(this.margins, t, r, 1), this.place(this.trim, t, s && { top: 0, right: 0, bottom: 0, left: 0 }, 1), this.place(this.bleed, t, s, -1);
  }
  /** Draws the grid again when the step changes or the view leaves the part that has lines. */
  drawGrid(t, n, o) {
    const r = this.gridShown?.canvas === t ? this.gridShown : null, s = o ? fs(n.x, n.width, n.scale, t.width, r?.x ?? null) : null, i = o ? fs(n.y, n.height, n.scale, t.height, r?.y ?? null) : null;
    if (this.grid.toggleAttribute("hidden", !s || !i), !s || !i) return;
    const { major: a } = sa(n.scale);
    if (r?.x === s && r.y === i && r.major === a) return;
    this.gridShown = { canvas: t, major: a, x: s, y: i };
    const c = s.to - s.from, u = i.to - i.from;
    this.grid.setAttribute("viewBox", `${s.from} ${i.from} ${c} ${u}`), this.grid.style.left = `${s.from / t.width * 100}%`, this.grid.style.top = `${i.from / t.height * 100}%`, this.grid.style.width = `${c / t.width * 100}%`, this.grid.style.height = `${u / t.height * 100}%`, this.grid.dataset.step = String(a), this.gridPath.setAttribute(
      "d",
      ps(s, t.width, a).map((f) => `M${f} ${i.from}V${i.to}`).join("") + ps(i, t.height, a).map((f) => `M${s.from} ${f}H${s.to}`).join("")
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
const he = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Sf() {
  return Ie(), /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsxs("div", { id: "canvas", hidden: !0, tabIndex: 0, "aria-label": A("canvas.label"), children: [
    /* @__PURE__ */ l.jsx("img", { id: "canvas-image", alt: "" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-marks", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx("div", { id: "overlay" }),
    /* @__PURE__ */ l.jsx("div", { id: "page-stack" })
  ] }) });
}
let fa = !1;
const Po = /* @__PURE__ */ new Set();
function rm(e) {
  fa = e;
  for (const t of Po) t();
}
function Cf(e) {
  return Po.add(e), () => {
    Po.delete(e);
  };
}
function jf() {
  Ie();
  const e = p.useSyncExternalStore(ef, Qd), t = e.index >= e.count - 1, n = e.busy || !e.open, [o, r] = p.useState(e);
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
        onClick: () => Ke("previous"),
        title: A("pages.previous"),
        "aria-label": A("pages.previous"),
        children: he("ph-caret-up")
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
        onClick: () => Ke("next"),
        title: A("pages.next"),
        "aria-label": A("pages.next"),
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
        onClick: () => Ke("add"),
        title: A("pages.addTitle"),
        leftSection: he("ph-plus"),
        children: A("pages.add")
      }
    ),
    /* @__PURE__ */ l.jsxs(J, { position: "top-end", shadow: "md", withinPortal: !0, onOpen: () => {
      r(e), Ke("menuOpens");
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
          children: he("ph-dots-three")
        }
      ) }),
      /* @__PURE__ */ l.jsxs(J.Dropdown, { children: [
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: he("ph-copy"), onClick: () => Ke("duplicate"), children: A("pages.duplicate") }),
        /* @__PURE__ */ l.jsx(J.Item, { leftSection: he("ph-images"), onClick: () => Ke("addImages"), children: A("pages.addImages") }),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: he("ph-arrow-up"),
            disabled: o.index === 0,
            onClick: () => Ke("moveUp"),
            children: A("pages.moveUp")
          }
        ),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: he("ph-arrow-down"),
            disabled: o.index >= o.count - 1,
            onClick: () => Ke("moveDown"),
            children: A("pages.moveDown")
          }
        ),
        /* @__PURE__ */ l.jsx(J.Divider, {}),
        /* @__PURE__ */ l.jsx(
          J.Item,
          {
            leftSection: he("ph-trash"),
            color: "red",
            disabled: o.count <= 1,
            onClick: () => Ke("remove"),
            children: A("pages.remove")
          }
        )
      ] })
    ] })
  ] });
}
const Pf = [
  { name: "rulers", label: "view.rulers", icon: "ph-ruler" },
  { name: "grid", label: "view.grid", icon: "ph-grid-four" },
  { name: "margins", label: "view.margins", icon: "ph-selection" },
  { name: "bleed", label: "view.bleed", icon: "ph-crop" },
  { name: "guides", label: "view.guides", icon: "ph-line-segments" },
  { name: "snap", label: "view.snap", icon: "ph-magnet" }
];
function kf() {
  Ie();
  const e = p.useSyncExternalStore(xf, zt);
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
        children: he("ph-ruler")
      }
    ) }),
    /* @__PURE__ */ l.jsx(J.Dropdown, { children: Pf.map(({ name: t, label: n }) => /* @__PURE__ */ l.jsxs(
      J.Item,
      {
        role: "menuitemcheckbox",
        "aria-checked": e[t],
        "data-overlay": t,
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-check", "aria-hidden": "true", style: { opacity: e[t] ? 1 : 0 } }),
        rightSection: t === "rulers" ? /* @__PURE__ */ l.jsx(An, { size: "xs", children: dr("rulers") }) : void 0,
        "aria-label": A(n),
        "aria-describedby": t === "snap" ? "snap-hint" : void 0,
        onClick: () => wf(t),
        children: [
          A(n),
          t === "snap" && /* @__PURE__ */ l.jsx(Se, { id: "snap-hint", size: "xs", c: "dimmed", maw: 250, children: A("view.snapHint", { key: qi("Mod") }) })
        ]
      },
      t
    )) })
  ] });
}
function Mf() {
  Ie();
  const e = p.useSyncExternalStore(Cf, () => fa), t = `${A(e ? "panels.showAll" : "panels.hideAll")} (${dr("panels.toggle")})`;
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
            he("ph-frame-corners"),
            /* @__PURE__ */ l.jsx(Jd, {})
          ]
        }
      ),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-out", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomOut"), "aria-label": A("canvas.zoomOut"), children: he("ph-minus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-value", type: "button", title: A("canvas.zoomCurrent"), variant: "subtle", color: "gray", children: A("canvas.zoomFit") }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-in", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomIn"), "aria-label": A("canvas.zoomIn"), children: he("ph-plus") }),
      /* @__PURE__ */ l.jsx(ie, { id: "zoom-100", type: "button", title: A("canvas.zoomSet100"), variant: "subtle", color: "gray", children: "100%" }),
      /* @__PURE__ */ l.jsx(le, { id: "zoom-fit", type: "button", size: 36, variant: "subtle", color: "gray", title: A("canvas.zoomFitButton"), "aria-label": A("canvas.zoomFitButton"), children: he("ph-corners-out") }),
      /* @__PURE__ */ l.jsx(kf, {}),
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
          children: he(e ? "ph-eye-slash" : "ph-eye")
        }
      ),
      /* @__PURE__ */ l.jsx(jf, {})
    ] }),
    /* @__PURE__ */ l.jsxs("p", { id: "canvas-hints", className: "canvas-hints", hidden: !0, children: [
      he("ph-hand-grabbing"),
      /* @__PURE__ */ l.jsx("span", { children: A("canvas.panHint") })
    ] })
  ] });
}
function Df(e) {
  ze("canvas-surface", e, /* @__PURE__ */ l.jsx(Sf, {}));
}
function Af(e) {
  ze("canvas-controls", e, /* @__PURE__ */ l.jsx(Mf, {}));
}
const Tf = [
  ["top-left", "ph-arrow-up-left", "position.topLeft"],
  ["top-center", "ph-arrow-up", "position.topCenter"],
  ["top-right", "ph-arrow-up-right", "position.topRight"],
  ["middle-left", "ph-arrow-left", "position.middleLeft"],
  ["center", "ph-crosshair-simple", "position.center"],
  ["middle-right", "ph-arrow-right", "position.middleRight"],
  ["bottom-left", "ph-arrow-down-left", "position.bottomLeft"],
  ["bottom-center", "ph-arrow-down", "position.bottomCenter"],
  ["bottom-right", "ph-arrow-down-right", "position.bottomRight"]
], If = [
  ["align-left", "position.left"],
  ["align-center-horizontal", "position.centers"],
  ["align-right", "position.right"],
  ["align-top", "position.top"],
  ["align-center-vertical", "position.middles"],
  ["align-bottom", "position.bottom"]
];
let vn = !1, ko = null;
function sm(e) {
  vn = e, ko?.(e);
}
function im() {
  return vn;
}
function Nf() {
  Ie();
  const [e, t] = p.useState(vn);
  return p.useEffect(() => (ko = t, t(vn), () => {
    ko = null;
  }), []), /* @__PURE__ */ l.jsxs(Da, { id: "position-popover", className: "position-popover", shadow: "md", hidden: !e, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "popover-heading", children: [
      /* @__PURE__ */ l.jsx(Se, { component: "strong", children: A("position.title") }),
      /* @__PURE__ */ l.jsx(le, { id: "position-close", className: "icon-button", type: "button", variant: "subtle", title: A("position.close"), "aria-label": A("position.close"), children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-x", "aria-hidden": "true" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Se, { component: "h3", children: A("position.alignCanvas") }),
      /* @__PURE__ */ l.jsx("div", { className: "anchor-grid", children: Tf.map(([n, o, r]) => /* @__PURE__ */ l.jsx(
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
      /* @__PURE__ */ l.jsx(Se, { component: "h3", children: A("position.alignSelection") }),
      /* @__PURE__ */ l.jsx("div", { className: "popover-actions", children: If.map(([n, o]) => /* @__PURE__ */ l.jsx(ie, { type: "button", variant: "default", "data-layout": n, children: A(o) }, n)) })
    ] }),
    /* @__PURE__ */ l.jsxs("section", { children: [
      /* @__PURE__ */ l.jsx(Se, { component: "h3", children: A("position.distribute") }),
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
      /* @__PURE__ */ l.jsx(Se, { component: "h3", children: A("position.size") }),
      /* @__PURE__ */ l.jsx("div", { id: "position-fields", className: "position-fields" })
    ] })
  ] });
}
function Of(e) {
  ze("position-popover", e, /* @__PURE__ */ l.jsx(Nf, {}));
}
const pa = document.getElementById("mantine-root");
if (!(pa instanceof HTMLElement)) throw new Error("Missing Mantine root");
const ha = document.getElementById("canvas-surface-root");
if (!(ha instanceof HTMLElement)) throw new Error("Missing canvas surface mount");
const ma = document.getElementById("canvas-controls-root");
if (!(ma instanceof HTMLElement)) throw new Error("Missing canvas controls mount");
const ga = document.getElementById("position-popover-root");
if (!(ga instanceof HTMLElement)) throw new Error("Missing position popover mount");
Aa(pa);
Ta(() => {
  Ud(), Df(ha), Af(ma), Of(ga);
});
const ba = document.getElementById("save-state");
if (!(ba instanceof HTMLElement)) throw new Error("Missing save indicator mount");
Zd(ba);
import("./chunk-app.js");
export {
  qp as $,
  ti as A,
  bl as B,
  Vf as C,
  wl as D,
  Rl as E,
  Wo as F,
  Fr as G,
  Nr as H,
  Ks as I,
  Kl as J,
  Vs as K,
  ln as L,
  za as M,
  jp as N,
  Mn as O,
  me as P,
  ue as Q,
  iu as R,
  th as S,
  cd as T,
  Wp as U,
  ea as V,
  fo as W,
  op as X,
  xp as Y,
  oh as Z,
  Ui as _,
  bt as a,
  gd as a$,
  Xp as a0,
  Qp as a1,
  Yp as a2,
  eh as a3,
  Ih as a4,
  Zp as a5,
  Jp as a6,
  Hd as a7,
  Zi as a8,
  ca as a9,
  Ii as aA,
  ih as aB,
  ah as aC,
  lh as aD,
  fh as aE,
  is as aF,
  vd as aG,
  Op as aH,
  ph as aI,
  Fp as aJ,
  $p as aK,
  Xf as aL,
  qf as aM,
  nh as aN,
  J as aO,
  pr as aP,
  zh as aQ,
  Bh as aR,
  lp as aS,
  md as aT,
  Mh as aU,
  Ah as aV,
  Dh as aW,
  jh as aX,
  Ph as aY,
  kh as aZ,
  mr as a_,
  xf as aa,
  zt as ab,
  la as ac,
  Co as ad,
  wf as ae,
  uf as af,
  pf as ag,
  gr as ah,
  fe as ai,
  ua as aj,
  mp as ak,
  Mp as al,
  ra as am,
  Qh as an,
  em as ao,
  Dp as ap,
  Vp as aq,
  Tp as ar,
  Kp as as,
  Hp as at,
  fd as au,
  nm as av,
  Gi as aw,
  An as ax,
  qi as ay,
  Hi as az,
  $f as b,
  bf as b$,
  rh as b0,
  om as b1,
  wh as b2,
  Eh as b3,
  _h as b4,
  Nh as b5,
  Ap as b6,
  $t as b7,
  sp as b8,
  Jf as b9,
  yp as bA,
  Lp as bB,
  Np as bC,
  Bp as bD,
  fp as bE,
  Bi as bF,
  cp as bG,
  Yf as bH,
  up as bI,
  Ep as bJ,
  ld as bK,
  _p as bL,
  gh as bM,
  dp as bN,
  zp as bO,
  Zh as bP,
  af as bQ,
  tp as bR,
  cf as bS,
  Rf as bT,
  sh as bU,
  uh as bV,
  dh as bW,
  ap as bX,
  Gf as bY,
  Yh as bZ,
  Vh as b_,
  im as ba,
  rm as bb,
  dr as bc,
  Wf as bd,
  pp as be,
  hr as bf,
  os as bg,
  sr as bh,
  Ch as bi,
  Oh as bj,
  Fh as bk,
  $h as bl,
  Gh as bm,
  Kf as bn,
  ip as bo,
  Uh as bp,
  np as bq,
  qh as br,
  tm as bs,
  Xh as bt,
  Hh as bu,
  yh as bv,
  Th as bw,
  Vd as bx,
  Oi as by,
  bh as bz,
  No as c,
  Jh as c0,
  hh as c1,
  mh as c2,
  ch as c3,
  Ip as c4,
  bp as c5,
  hp as c6,
  sm as c7,
  Rp as c8,
  Gp as c9,
  rp as ca,
  vp as cb,
  Wh as cc,
  xh as cd,
  vh as ce,
  gp as cf,
  Pf as cg,
  Zf as ch,
  Qf as ci,
  ep as cj,
  Wd as ck,
  wp as cl,
  Sh as cm,
  kp as cn,
  Pp as co,
  Lh as cp,
  Sp as cq,
  Rh as cr,
  Kh as cs,
  Cp as ct,
  Up as cu,
  Cd as cv,
  Ba as d,
  kt as e,
  Oo as f,
  En as g,
  qt as h,
  Io as i,
  Qa as j,
  oi as k,
  un as l,
  qa as m,
  La as n,
  Bs as o,
  rt as p,
  _f as q,
  zf as r,
  yl as s,
  $l as t,
  Ye as u,
  Tl as v,
  Bl as w,
  Uf as x,
  Hf as y,
  Bf as z
};
