import { m as lh, n as Tc, c as ro, u as st, a as Zi, b as ch, d as Ab, O as mi, g as sr, F as Lb, e as Db, f as dh, A as uh, P as Wt, i as $b, h as Qi, j as Nd, C as fh, k as ph, l as hh, R as mh, o as gh, s as vh, p as Ob, q as zb, r as Fb, t as _b, v as Bb, w as Vb, x as Hb, y as qb, z as Ub, B as Wb, D as lf, E as Kb, G as Ql, H as Gb, I as Yb, J as Xb, K as cf, L as df, M as Jb, N as gi, Q as Te, S as Zb, T as Re, U as vi, V as Qb, W as Yo, X as Pd, Y as ew, Z as yi, _ as el, $ as Mc, a0 as tw, a1 as yh, a2 as nw, a3 as uf, a4 as ow, a5 as rw, a6 as sw, a7 as ff, a8 as bh, a9 as wh, aa as Xa, ab as mn, ac as aw, ad as iw, ae as xh, af as lw, ag as Td, ah as cw, ai as dw, aj as uw, ak as fw, al as pw, am as Sh, an as ar, ao as Md, ap as hw, aq as tl, ar as Rd, as as mw, at as jh, au as $s, av as pf, aw as Le, ax as Me, ay as Vs, az as bi, aA as gw, aB as vw, aC as hf, aD as yw, aE as Id, aF as bw, aG as kh, aH as Os, aI as Rc, aJ as nl, aK as wi, aL as zn, aM as ww, aN as Ms, aO as ls, aP as Ch, aQ as xw, aR as Sw, aS as mf, aT as gf, aU as jw, aV as kw, aW as Cw, aX as Eh, aY as Xo, aZ as Nh, a_ as Ew, a$ as vf, b0 as Nw, b1 as Pw, b2 as Tw, b3 as Mw, b4 as yf, b5 as Rw, b6 as cs, b7 as Iw, b8 as Ph, b9 as mt, ba as ir, bb as Th, bc as ca, bd as Mh, be as Aw, bf as Rh, bg as ol, bh as Lw, bi as Dw, bj as Ih, bk as $w, bl as Ad, bm as Ow, bn as lr, bo as Ld, bp as zw, bq as Fw, br as _w, bs as Bw, bt as Ah, bu as Dd, bv as Vw, bw as Hw, bx as qw, by as $d, bz as Uw, bA as Ww, bB as Kw, bC as Lh, bD as Gw, bE as Yw, bF as Dh, bG as Xw, bH as Jw, bI as Od, bJ as $h, bK as zd, bL as Zw, bM as da, bN as Qw, bO as Oh, bP as zh, bQ as ex, bR as tx, bS as Fd, bT as nx, bU as rl, bV as ox, bW as rx, bX as sx, bY as Fh, bZ as ax, b_ as ix, b$ as lx, c0 as bf, c1 as wf, c2 as _h, c3 as Bh, c4 as cx, c5 as dx, c6 as ux, c7 as fx, c8 as px, c9 as hx, ca as mx, cb as gx, cc as vx, cd as yx, ce as bx, cf as wx, cg as xx, ch as Sx, ci as jx, cj as kx, ck as Ic, cl as Cx, cm as Ex, cn as Nx, co as Px, cp as Tx, cq as Mx } from "./chunk-main.js";
import { K as xi, r as v, M as Rx, z as sl, p as Br, t as qn, N as Ix, O as Ax, f as be, u as ie, C as Vh, F as cr, Q as _d, j as l, B as ae, a as _e, c as Ke, x as Je, b as ln, S as qt, E as Lx, i as Jn, V as al, D as Si, P as en, v as Hh, W as qh, X as Dx, Y as $x, Z as Ox, _ as Bd, $ as Vd, U as Mn, a0 as Io, d as jt, w as Ot, g as yt, k as Ze, I as on, a1 as ji, l as zx, H as il, a2 as ds, h as Uh, a3 as Fx, e as ll, A as bn, R as Er, a4 as xf, a5 as Ja, L as Wh, m as He, n as Ae, T as J, o as ne, G as Se, a6 as _x, J as ki } from "./chunk-mantine-root.js";
import { u as Bx, I as Xt, T as Sf, S as pe } from "./chunk-Title.js";
import { t as f, formatCount as Ge, formatNumber as ge, getLocale as Eo, readNumber as Kh, numberText as Vx, setLocale as Hx } from "./i18n.js";
function Ci(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function qx(e, t) {
  return e in t ? xi(t[e]) : xi(e);
}
function Ux(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: qx(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Ar(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function bo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Wx(e, t) {
  if (e === t || Number.isNaN(e) && Number.isNaN(t)) return !0;
  if (!(e instanceof Object) || !(t instanceof Object)) return !1;
  const n = Object.keys(e), { length: o } = n;
  if (o !== Object.keys(t).length) return !1;
  for (let r = 0; r < o; r += 1) {
    const s = n[r];
    if (!(s in t) || e[s] !== t[s] && !(Number.isNaN(e[s]) && Number.isNaN(t[s]))) return !1;
  }
  return !0;
}
function Tr(e) {
  const t = v.useRef(e);
  return v.useEffect(() => {
    t.current = e;
  }), v.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function cl(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Tr(e), i = v.useRef(0), c = v.useRef(0), d = v.useRef(null), u = v.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function y() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const C = d.current;
            g(), a(...C);
          }
        }, s));
      }
      if (r && m) {
        a(...h);
        const C = () => {
          g();
        }, S = () => {
          i.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        p.flush = S, p.cancel = k, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !m) {
        p._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...h));
        }, S = () => {
          g();
        };
        p.flush = C, p.cancel = S;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), y();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (g(), a(...h));
      }, w = () => {
        g();
      };
      p.flush = x, p.cancel = w, i.current = window.setTimeout(x, n), y();
    }, {
      flush: () => {
      },
      cancel: () => {
      },
      isPending: () => p._hasPendingCallback,
      _isFirstCall: !0,
      _hasPendingCallback: !1
    });
    return p;
  }, [
    a,
    n,
    r,
    s
  ]);
  return v.useEffect(() => () => {
    o ? u.flush() : u.cancel();
  }, [u, o]), u;
}
function Kx(e, t) {
  return Rx("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Gx = (e) => (e + 1) % 1e6;
function Yx() {
  const [, e] = v.useReducer(Gx, 0);
  return e;
}
function Xx(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Gh(e) {
  return {
    x: bo(e.x, 0, 1),
    y: bo(e.y, 0, 1)
  };
}
function Yh(e, t, n = "ltr") {
  const o = v.useRef(!1), r = v.useRef(!1), s = v.useRef(0), a = v.useRef(null), [i, c] = v.useState(!1);
  return v.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: v.useCallback((d) => {
      const u = ({ x: S, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const N = d.getBoundingClientRect();
            if (N.width && N.height) {
              const A = bo((S - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: bo((k - N.top) / N.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (S) => {
        m(), S.preventDefault(), x(S);
      }, x = (S) => u({
        x: S.clientX,
        y: S.clientY
      }), w = (S) => {
        S.cancelable && S.preventDefault(), m(), C(S);
      }, C = (S) => {
        S.cancelable && S.preventDefault(), u({
          x: S.changedTouches[0].clientX,
          y: S.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", y), d?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", y), d.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function Jx(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Wx(e[n], t[n])) return !1;
  return !0;
}
function Zx(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return Jx(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function jf(e, t) {
  v.useEffect(e, Zx(t));
}
function Qx(e, t, n = { autoInvoke: !1 }) {
  const o = v.useRef(null), r = Tr(e), s = v.useCallback((...i) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...i), o.current = null;
    }, t));
  }, [t]), a = v.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return v.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function e0(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function t0() {
  const [e, t] = v.useState(!1);
  return sl(() => {
    t(typeof window < "u" && !n0() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function n0() {
  return navigator.userAgent.includes("OPR");
}
function o0(e, t, n) {
  const o = v.useRef(null);
  v.useEffect(() => {
    o.current && (o.current.disconnect(), o.current = null);
    const r = typeof n == "function" ? n() : n;
    return r && (o.current = new MutationObserver(e), o.current.observe(r, t)), () => {
      o.current && (o.current.disconnect(), o.current = null);
    };
  }, [
    e,
    t,
    n
  ]);
}
function r0() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function s0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function ec(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Ei(e) {
  return typeof e == "number" && e > 0;
}
function a0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, p] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    qn.flushSync(() => p(S));
  }, y = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, x = (S) => {
    const k = e ?? s0(S);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Br(() => {
    w.current += 1;
    const S = w.current, k = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (qn.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = ec(d);
        if (!Ei(N)) {
          g({}), m("entered"), c();
          return;
        }
        y({
          ...x(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      qn.flushSync(() => m("exiting"));
      const N = ec(d);
      if (!Ei(N)) {
        g(a), m("exited"), c();
        return;
      }
      y({
        ...x(N),
        willChange: "height",
        height: N
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || y({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "height"))
      if (r) {
        const k = ec(d);
        k === u.height ? g({}) : y({ height: k }), m("entered"), c();
      } else u.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: lh(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...u
      }
    })
  };
}
function i0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function tc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function l0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, p] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    qn.flushSync(() => p(S));
  }, y = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, x = (S) => {
    const k = e ?? i0(S);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Br(() => {
    w.current += 1;
    const S = w.current, k = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (qn.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = tc(d);
        if (!Ei(N)) {
          g({}), m("entered"), c();
          return;
        }
        y({
          ...x(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      qn.flushSync(() => m("exiting"));
      const N = tc(d);
      if (!Ei(N)) {
        g(a), m("exited"), c();
        return;
      }
      y({
        ...x(N),
        willChange: "width",
        width: N
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || y({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "width"))
      if (r) {
        const k = tc(d);
        k === u.width ? g({}) : y({ width: k }), m("entered"), c();
      } else u.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: lh(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...u
      }
    })
  };
}
function Xh() {
  return typeof process < "u" && process.env, "development";
}
function Jh(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function c0(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Za(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Za(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Fn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Fn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function En(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function ua(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function kf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function d0({ keepTransitions: e } = {}) {
  const t = v.useRef(Tc), n = v.useRef(-1), o = v.use(Ix), r = Ax(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : kf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : kf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = Kx("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function Ni(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Ni(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const u0 = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Zh = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...m } = ie("Collapse", u0, e), g = Vh(), y = cr(), x = _d(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? l0 : a0)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ l.jsx(ae, {
      ...m,
      style: {
        ...Ni(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(v.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(ae, {
        ...m,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(ae, {
      ...m,
      style: s,
      ref: p,
      children: t
    }) : null;
  const S = C.state === "exited";
  let k;
  return d === !1 ? k = S ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ l.jsx(v.Activity, {
    mode: S ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(ae, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...Ni(s, y),
        ...d && u === "display-none" && S ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
Zh.displayName = "@mantine/core/Collapse";
const [f0, cn] = ro("ScrollArea.Root component was not found in tree");
function No(e, t) {
  const n = v.useEffectEvent(t);
  sl(() => {
    let o = 0;
    if (e) {
      const r = new ResizeObserver(() => {
        cancelAnimationFrame(o), o = window.requestAnimationFrame(n);
      });
      return r.observe(e), () => {
        window.cancelAnimationFrame(o), r.unobserve(e);
      };
    }
  }, [e]);
}
function p0(e) {
  const { style: t, ...n } = e, o = cn(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
  return No(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), No(o.scrollbarY, () => {
    const d = o.scrollbarY?.offsetWidth || 0;
    o.onCornerWidthChange(d), s(d);
  }), c ? /* @__PURE__ */ l.jsx("div", {
    ...n,
    style: {
      ...t,
      width: r,
      height: a
    }
  }) : null;
}
function h0(e) {
  const t = cn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(p0, { ...e }) : null;
}
const m0 = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Qh(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", m0, e), [i, c] = v.useState(null), [d, u] = v.useState(null), [p, h] = v.useState(null), [m, g] = v.useState(null), [y, x] = v.useState(null), [w, C] = v.useState(0), [S, k] = v.useState(0), [N, A] = v.useState(!1), [O, T] = v.useState(!1), L = st(s, c);
  return /* @__PURE__ */ l.jsx(f0, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: u,
      content: p,
      onContentChange: h,
      scrollbarX: m,
      onScrollbarXChange: g,
      scrollbarXEnabled: N,
      onScrollbarXEnabledChange: A,
      scrollbarY: y,
      onScrollbarYChange: x,
      scrollbarYEnabled: O,
      onScrollbarYEnabledChange: T,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...a,
      ref: L,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${S}px`
      }
    })
  });
}
Qh.displayName = "@mantine/core/ScrollAreaRoot";
function em(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function dl(e) {
  const t = em(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function tm(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function g0(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Cf(e, t, n = "ltr") {
  const o = dl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = g0(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return tm([0, a], [0, i])(c);
}
function v0(e, t, n, o = "ltr") {
  const r = dl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return tm([c, d], p)(e);
}
function nm(e, t) {
  return e > 0 && e < t;
}
function ho(e) {
  return e ? parseInt(e, 10) : 0;
}
function Vo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [y0, om] = ro("ScrollAreaScrollbar was not found in tree");
function rm(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...p } = e, h = cn(), [m, g] = v.useState(null), y = st(u, g), x = v.useRef(null), w = v.useRef(""), { viewport: C } = h, S = t.content - t.viewport, k = v.useEffectEvent(c), N = Tr(a), A = cl(d, 10), O = (T) => {
    if (x.current) {
      const L = T.clientX - x.current.left, M = T.clientY - x.current.top;
      i({
        x: L,
        y: M
      });
    }
  };
  return v.useEffect(() => {
    const T = (L) => {
      const M = L.target;
      m?.contains(M) && k(L, S);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    m,
    S
  ]), v.useEffect(N, [t, N]), No(m, A), No(h.content, A), /* @__PURE__ */ l.jsx(y0, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Tr(o),
      onThumbPointerUp: Tr(r),
      onThumbPositionChange: N,
      onThumbPointerDown: Tr(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: Vo(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: Vo(e.onPointerMove, O),
      onPointerUp: Vo(e.onPointerUp, (T) => {
        const L = T.target;
        L.hasPointerCapture(T.pointerId) && (T.preventDefault(), L.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const sm = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = cn(), [i, c] = v.useState(), d = v.useRef(null), u = st(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(rm, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${dl(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(m), nm(m, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: ho(i.paddingLeft),
          paddingEnd: ho(i.paddingRight)
        }
      });
    }
  });
};
sm.displayName = "@mantine/core/ScrollAreaScrollbarX";
function am(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = cn(), [i, c] = v.useState(), d = v.useRef(null), u = st(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(rm, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${dl(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(m), nm(m, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: ho(i.paddingTop),
          paddingEnd: ho(i.paddingBottom)
        }
      });
    }
  });
}
am.displayName = "@mantine/core/ScrollAreaScrollbarY";
function ul(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Zi(), r = cn(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = em(i.viewport, i.content), u = {
    ...n,
    sizes: i,
    onSizesChange: c,
    hasThumb: d > 0 && d < 1,
    onThumbChange: (h) => {
      s.current = h;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (h) => {
      a.current = h;
    }
  }, p = (h, m) => v0(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(sm, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Cf(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(am, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Cf(h, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${m}px, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollTop = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollTop = p(h));
    }
  }) : null;
}
ul.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Hd(e) {
  const t = cn(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = cl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return No(t.viewport, i), No(t.content, i), n || r ? /* @__PURE__ */ l.jsx(ul, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Hd.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function im(e) {
  const { forceMount: t, ...n } = e, o = cn(), [r, s] = v.useState(!1);
  return v.useEffect(() => {
    const { scrollArea: a } = o;
    let i = 0;
    if (a) {
      const c = () => {
        window.clearTimeout(i), s(!0);
      }, d = () => {
        i = window.setTimeout(() => s(!1), o.scrollHideDelay);
      };
      return a.addEventListener("pointerenter", c), a.addEventListener("pointerleave", d), () => {
        window.clearTimeout(i), a.removeEventListener("pointerenter", c), a.removeEventListener("pointerleave", d);
      };
    }
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Hd, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
im.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function b0(e) {
  const { forceMount: t, ...n } = e, o = cn(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = cl(() => a("idle"), 100);
  return v.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), v.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let u = c[d];
      const p = () => {
        const h = c[d];
        u !== h && (a("scrolling"), i()), u = h;
      };
      return c.addEventListener("scroll", p), () => c.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(ul, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Vo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Vo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Ac(e) {
  const { forceMount: t, ...n } = e, o = cn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(im, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(b0, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Hd, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(ul, { ...n }) : null;
}
Ac.displayName = "@mantine/core/ScrollAreaScrollbar";
function w0(e, t = () => {
}) {
  let n = {
    left: e.scrollLeft,
    top: e.scrollTop
  }, o = 0;
  return (function r() {
    const s = {
      left: e.scrollLeft,
      top: e.scrollTop
    }, a = n.left !== s.left, i = n.top !== s.top;
    (a || i) && t(), n = s, o = window.requestAnimationFrame(r);
  })(), () => window.cancelAnimationFrame(o);
}
function lm(e) {
  const { style: t, ref: n, ...o } = e, r = cn(), s = om(), { onThumbPositionChange: a } = s, i = st(n, s.onThumbChange), c = v.useRef(void 0), d = cl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !c.current) {
          const h = w0(u, a);
          c.current = h, a();
        }
      };
      return a(), u.addEventListener("scroll", p), () => u.removeEventListener("scroll", p);
    }
  }, [
    r.viewport,
    d,
    a
  ]), /* @__PURE__ */ l.jsx("div", {
    "data-state": s.hasThumb ? "visible" : "hidden",
    ...o,
    ref: i,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: Vo(e.onPointerDownCapture, (u) => {
      const p = u.target.getBoundingClientRect(), h = u.clientX - p.left, m = u.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: Vo(e.onPointerUp, s.onThumbPointerUp)
  });
}
lm.displayName = "@mantine/core/ScrollAreaThumb";
function Lc(e) {
  const { forceMount: t, ...n } = e, o = om();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(lm, { ...n }) : null;
}
Lc.displayName = "@mantine/core/ScrollAreaThumb";
function cm({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = cn(), a = st(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: p, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, y = d >= u - p - 1;
      h > m && (g || y) && c.stopPropagation();
    }
  };
  return /* @__PURE__ */ l.jsx(ae, {
    ...r,
    ref: a,
    onWheel: i,
    "data-scrollarea-viewport": !0,
    style: {
      overflowX: s.scrollbarXEnabled ? "scroll" : "hidden",
      overflowY: s.scrollbarYEnabled ? "scroll" : "hidden",
      ...t
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...s.getStyles("content"),
      ref: s.onContentChange,
      children: e
    })
  });
}
cm.displayName = "@mantine/core/ScrollAreaViewport";
var qd = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const dm = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, um = Ke((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Je(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Ln = be((e) => {
  const t = ie("ScrollArea", dm, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: S, onRightReached: k, overscrollBehavior: N, startScrollPosition: A, verticalScrollbarPosition: O, attributes: T, ...L } = t, [M, B] = v.useState(!1), [z, _] = v.useState(!1), [D, H] = v.useState(!1), F = v.useRef(!0), R = v.useRef(!1), E = v.useRef(!0), P = v.useRef(!1), $ = _e({
    name: "ScrollArea",
    props: t,
    classes: qd,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: um
  }), V = v.useRef(null), [I, q] = v.useState(null), X = v.useCallback((oe) => {
    q((ce) => ce === oe ? ce : oe);
  }, []), ee = ch([
    h,
    V,
    X
  ]);
  return No(y === "present" ? I : null, () => {
    const oe = V.current;
    oe && (_(oe.scrollHeight > oe.clientHeight), H(oe.scrollWidth > oe.clientWidth));
  }), sl(() => {
    A && V.current && V.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Qh, {
    getStyles: $,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...$("root"),
    ...L,
    children: [
      /* @__PURE__ */ l.jsx(cm, {
        ...p,
        ...$("viewport", { style: p?.style }),
        ref: ee,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (oe) => {
          p?.onScroll?.(oe), m?.({
            x: oe.currentTarget.scrollLeft,
            y: oe.currentTarget.scrollTop
          });
          const { scrollTop: ce, scrollHeight: fe, clientHeight: Ee, scrollLeft: re, scrollWidth: G, clientWidth: le } = oe.currentTarget, me = ce - (fe - Ee) >= -0.8, ve = ce === 0;
          me && !R.current && w?.(), ve && !F.current && C?.(), R.current = me, F.current = ve;
          const te = re - (G - le) >= -0.8, K = re === 0;
          te && !P.current && k?.(), K && !E.current && S?.(), P.current = te, E.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Ac, {
        ...$("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Lc, { ...$("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Ac, {
        ...$("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Lc, { ...$("thumb") })
      }),
      /* @__PURE__ */ l.jsx(h0, {
        ...$("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": M || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Ln.displayName = "@mantine/core/ScrollArea";
const Ud = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: m, viewportProps: g, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: S, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: A, ...O } = ie("ScrollAreaAutosize", dm, e), T = v.useRef(null), [L, M] = v.useState(null), B = v.useCallback((F) => {
    M((R) => R === F ? R : F);
  }, []), z = ch([
    u,
    T,
    B
  ]), _ = v.useRef(!1), D = v.useRef(!1), H = v.useEffectEvent(() => {
    const F = T.current;
    if (!F || !A) return;
    const R = F.scrollHeight > F.clientHeight;
    R !== _.current && (D.current ? A(R) : (D.current = !0, R && A(!0)), _.current = R);
  });
  return No(A ? L : null, H), /* @__PURE__ */ l.jsx(ae, {
    ...O,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ l.jsx(ae, {
      style: {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflow: "hidden",
        ...y === "y" && { minWidth: 0 },
        ...y === "x" && { minHeight: 0 },
        ...y === "xy" && {
          minWidth: 0,
          minHeight: 0
        },
        ...y === !1 && {
          minWidth: 0,
          minHeight: 0
        }
      },
      children: /* @__PURE__ */ l.jsx(Ln, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: z,
        onScrollPositionChange: p,
        unstyled: h,
        variant: m,
        viewportProps: g,
        vars: w,
        scrollbars: y,
        onBottomReached: C,
        onTopReached: S,
        startScrollPosition: k,
        verticalScrollbarPosition: N,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Ln.classes = qd;
Ln.varsResolver = um;
Ud.displayName = "@mantine/core/ScrollAreaAutosize";
Ud.classes = qd;
Ln.Autosize = Ud;
const x0 = {
  duration: 100,
  transition: "fade"
};
function Ef(e, t) {
  return {
    ...x0,
    ...t,
    ...e
  };
}
const [S0, so] = ro("ModalBase component was not found in tree");
function j0({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = _d() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function k0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = ln(e), [d, u] = v.useState(!1), [p, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = j0({
    opened: n,
    transitionDuration: m
  });
  return Xx("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), Ab({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: g,
    setTitleMounted: u,
    setBodyMounted: h
  };
}
var Nn = function() {
  return Nn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Nn.apply(this, arguments);
};
function fm(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function C0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Qa = "right-scroll-bar-position", ei = "width-before-scroll-bar", E0 = "with-scroll-bars-hidden", N0 = "--removed-body-scroll-bar-size";
function nc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function P0(e, t) {
  var n = v.useState(function() {
    return {
      // value
      value: e,
      // last callback
      callback: t,
      // "memoized" public interface
      facade: {
        get current() {
          return n.value;
        },
        set current(o) {
          var r = n.value;
          r !== o && (n.value = o, n.callback(o, r));
        }
      }
    };
  })[0];
  return n.callback = t, n.facade;
}
var T0 = typeof window < "u" ? v.useLayoutEffect : v.useEffect, Nf = /* @__PURE__ */ new WeakMap();
function M0(e, t) {
  var n = P0(null, function(o) {
    return e.forEach(function(r) {
      return nc(r, o);
    });
  });
  return T0(function() {
    var o = Nf.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || nc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || nc(i, a);
      });
    }
    Nf.set(n, e);
  }, [e]), n;
}
function R0(e) {
  return e;
}
function I0(e, t) {
  t === void 0 && (t = R0);
  var n = [], o = !1, r = {
    read: function() {
      if (o)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var a = t(s, o);
      return n.push(a), function() {
        n = n.filter(function(i) {
          return i !== a;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (o = !0; n.length; ) {
        var a = n;
        n = [], a.forEach(s);
      }
      n = {
        push: function(i) {
          return s(i);
        },
        filter: function() {
          return n;
        }
      };
    },
    assignMedium: function(s) {
      o = !0;
      var a = [];
      if (n.length) {
        var i = n;
        n = [], i.forEach(s), a = n;
      }
      var c = function() {
        var u = a;
        a = [], u.forEach(s);
      }, d = function() {
        return Promise.resolve().then(c);
      };
      d(), n = {
        push: function(u) {
          a.push(u), d();
        },
        filter: function(u) {
          return a = a.filter(u), n;
        }
      };
    }
  };
  return r;
}
function A0(e) {
  e === void 0 && (e = {});
  var t = I0(null);
  return t.options = Nn({ async: !0, ssr: !1 }, e), t;
}
var pm = function(e) {
  var t = e.sideCar, n = fm(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Nn({}, n));
};
pm.isSideCarExport = !0;
function L0(e, t) {
  return e.useMedium(t), pm;
}
var hm = A0(), oc = function() {
}, fl = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: oc,
    onWheelCapture: oc,
    onTouchMoveCapture: oc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, S = e.gapMode, k = fm(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, A = M0([n, t]), O = Nn(Nn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    u && v.createElement(N, { sideCar: hm, removeScrollBar: d, shards: p, noRelative: m, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: S }),
    a ? v.cloneElement(v.Children.only(i), Nn(Nn({}, O), { ref: A })) : v.createElement(C, Nn({}, O, { className: c, ref: A }), i)
  );
});
fl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
fl.classNames = {
  fullWidth: ei,
  zeroRight: Qa
};
var D0 = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function $0() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = D0();
  return t && e.setAttribute("nonce", t), e;
}
function O0(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function z0(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var F0 = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = $0()) && (O0(t, n), z0(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, _0 = function() {
  var e = F0();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, mm = function() {
  var e = _0(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, B0 = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, rc = function(e) {
  return parseInt(e || "", 10) || 0;
}, V0 = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [rc(n), rc(o), rc(r)];
}, H0 = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return B0;
  var t = V0(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, q0 = mm(), Lr = "data-scroll-locked", U0 = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(E0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(Lr, `] {
    overflow: hidden `).concat(o, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(o, ";"),
    n === "margin" && `
    padding-left: `.concat(r, `px;
    padding-top: `).concat(s, `px;
    padding-right: `).concat(a, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(i, "px ").concat(o, `;
    `),
    n === "padding" && "padding-right: ".concat(i, "px ").concat(o, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Qa, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ei, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Qa, " .").concat(Qa, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ei, " .").concat(ei, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(Lr, `] {
    `).concat(N0, ": ").concat(i, `px;
  }
`);
}, Pf = function() {
  var e = parseInt(document.body.getAttribute(Lr) || "0", 10);
  return isFinite(e) ? e : 0;
}, W0 = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Lr, (Pf() + 1).toString()), function() {
      var e = Pf() - 1;
      e <= 0 ? document.body.removeAttribute(Lr) : document.body.setAttribute(Lr, e.toString());
    };
  }, []);
}, K0 = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  W0();
  var s = v.useMemo(function() {
    return H0(r);
  }, [r]);
  return v.createElement(q0, { styles: U0(s, !t, r, n ? "" : "!important") });
}, Dc = !1;
if (typeof window < "u")
  try {
    var La = Object.defineProperty({}, "passive", {
      get: function() {
        return Dc = !0, !0;
      }
    });
    window.addEventListener("test", La, La), window.removeEventListener("test", La, La);
  } catch {
    Dc = !1;
  }
var wr = Dc ? { passive: !1 } : !1, G0 = function(e) {
  return e.tagName === "TEXTAREA";
}, gm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !G0(e) && n[t] === "visible")
  );
}, Y0 = function(e) {
  return gm(e, "overflowY");
}, X0 = function(e) {
  return gm(e, "overflowX");
}, Tf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = vm(e, o);
    if (r) {
      var s = ym(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, J0 = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Z0 = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, vm = function(e, t) {
  return e === "v" ? Y0(t) : X0(t);
}, ym = function(e, t) {
  return e === "v" ? J0(t) : Z0(t);
}, Q0 = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, eS = function(e, t, n, o, r) {
  var s = Q0(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var m = ym(e, i), g = m[0], y = m[1], x = m[2], w = y - x - s * g;
    (g || w) && vm(e, i) && (p += w, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, Da = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Mf = function(e) {
  return [e.deltaX, e.deltaY];
}, Rf = function(e) {
  return e && "current" in e ? e.current : e;
}, tS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, nS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, oS = 0, xr = [];
function rS(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(oS++)[0], s = v.useState(mm)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = C0([e.lockRef.current], (e.shards || []).map(Rf), !0).filter(Boolean);
      return y.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), y.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = v.useCallback(function(y, x) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Da(y), C = n.current, S = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], N, A = y.target, O = Math.abs(S) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && A.type === "range")
      return !1;
    var T = window.getSelection(), L = T && T.anchorNode, M = L ? L === A || L.contains(A) : !1;
    if (M)
      return !1;
    var B = Tf(O, A);
    if (!B)
      return !0;
    if (B ? N = O : (N = O === "v" ? "h" : "v", B = Tf(O, A)), !B)
      return !1;
    if (!o.current && "changedTouches" in y && (S || k) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return eS(z, x, y, z === "h" ? S : k);
  }, []), c = v.useCallback(function(y) {
    var x = y;
    if (!(!xr.length || xr[xr.length - 1] !== s)) {
      var w = "deltaY" in x ? Mf(x) : Da(x), C = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && tS(N.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var S = (a.current.shards || []).map(Rf).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), k = S.length > 0 ? i(x, S[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(y, x, w, C) {
    var S = { name: y, delta: x, target: w, should: C, shadowParent: sS(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== S;
      });
    }, 1);
  }, []), u = v.useCallback(function(y) {
    n.current = Da(y), o.current = void 0;
  }, []), p = v.useCallback(function(y) {
    d(y.type, Mf(y), y.target, i(y, e.lockRef.current));
  }, []), h = v.useCallback(function(y) {
    d(y.type, Da(y), y.target, i(y, e.lockRef.current));
  }, []);
  v.useEffect(function() {
    return xr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, wr), document.addEventListener("touchmove", c, wr), document.addEventListener("touchstart", u, wr), function() {
      xr = xr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, wr), document.removeEventListener("touchmove", c, wr), document.removeEventListener("touchstart", u, wr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    g ? v.createElement(s, { styles: nS(r) }) : null,
    m ? v.createElement(K0, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function sS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const aS = L0(hm, rS);
var bm = v.forwardRef(function(e, t) {
  return v.createElement(fl, Nn({}, e, { ref: t, sideCar: aS }));
});
bm.classNames = fl.classNames;
function wm({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: m, lockScroll: g, children: y, zIndex: x, shadow: w, padding: C, __vars: S, unstyled: k, removeScrollProps: N, __handledEscapeEvents: A, ...O }) {
  const { _id: T, titleMounted: L, bodyMounted: M, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = k0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: A
  }), { key: D, ...H } = N || {};
  return /* @__PURE__ */ l.jsx(mi, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(S0, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: p,
        onExitTransitionEnd: a,
        onEnterTransitionEnd: i,
        transitionProps: {
          ...s,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${T}-title`,
        getBodyId: () => `${T}-body`,
        titleMounted: L,
        bodyMounted: M,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(bm, {
        enabled: B && g,
        ...H,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...S,
            "--mb-z-index": (x || sr("modal")).toString(),
            "--mb-shadow": Lx(w),
            "--mb-padding": qt(C)
          },
          children: y
        })
      }, D)
    })
  });
}
wm.displayName = "@mantine/core/ModalBase";
function iS() {
  const e = so();
  return v.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Vr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function xm({ className: e, ...t }) {
  const n = iS(), o = so();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: Jn({ [Vr.body]: !o.unstyled }, e),
    ...t
  });
}
xm.displayName = "@mantine/core/ModalBaseBody";
function Sm({ className: e, onClick: t, ...n }) {
  const o = so();
  return /* @__PURE__ */ l.jsx(al, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Jn({ [Vr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Sm.displayName = "@mantine/core/ModalBaseCloseButton";
function jm({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = so();
  return /* @__PURE__ */ l.jsx(Si, {
    mounted: i.opened,
    transition: "pop",
    ...i.transitionProps,
    onExited: () => {
      i.onExitTransitionEnd?.(), i.transitionProps?.onExited?.();
    },
    onEntered: () => {
      i.onEnterTransitionEnd?.(), i.transitionProps?.onEntered?.();
    },
    ...e,
    children: (c) => /* @__PURE__ */ l.jsx("div", {
      ...n,
      className: Jn({ [Vr.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Lb, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(en, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: Jn({ [Vr.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
jm.displayName = "@mantine/core/ModalBaseContent";
function km({ className: e, ...t }) {
  const n = so();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: Jn({ [Vr.header]: !n.unstyled }, e),
    ...t
  });
}
km.displayName = "@mantine/core/ModalBaseHeader";
const lS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function cS(e) {
  const t = so();
  return {
    ...lS,
    ...t.transitionProps,
    ...e
  };
}
function Cm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = so(), a = cS(t);
  return /* @__PURE__ */ l.jsx(Si, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Db, {
      fixed: !0,
      style: [n, i],
      zIndex: s.zIndex,
      unstyled: s.unstyled,
      onClick: (c) => {
        e?.(c), s.closeOnClickOutside && s.onClose();
      },
      ...r
    })
  });
}
Cm.displayName = "@mantine/core/ModalBaseOverlay";
function dS() {
  const e = so();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Em({ className: e, ...t }) {
  const n = dS(), o = so();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: Jn({ [Vr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Em.displayName = "@mantine/core/ModalBaseTitle";
function uS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const fS = {
  gap: {
    type: "spacing",
    property: "gap"
  },
  rowGap: {
    type: "spacing",
    property: "rowGap"
  },
  columnGap: {
    type: "spacing",
    property: "columnGap"
  },
  align: {
    type: "identity",
    property: "alignItems"
  },
  justify: {
    type: "identity",
    property: "justifyContent"
  },
  wrap: {
    type: "identity",
    property: "flexWrap"
  },
  direction: {
    type: "identity",
    property: "flexDirection"
  }
};
var Nm = { root: "m_8bffd616" };
const wo = Hh((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: p, justify: h, wrap: m, direction: g, attributes: y, ...x } = t, w = _e({
    name: "Flex",
    classes: Nm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = cr(), S = qh(), k = Dx({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: u,
      align: p,
      justify: h,
      wrap: m,
      direction: g
    },
    theme: C,
    data: fS
  }), N = $x(), A = N && k.hasResponsiveStyles ? Ox(k.styles, k.media) : S;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Bd, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", {
      className: A,
      style: Vd(k.inlineStyles)
    }),
    ...x
  })] });
});
wo.classes = Nm;
wo.displayName = "@mantine/core/Flex";
function pS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function hS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = v.useRef(-1), i = v.useRef(e), [c, d] = v.useState(!1), [u, p] = v.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), A = ho(k.borderTopWidth) + ho(N.borderTopWidth), O = ho(k.borderLeftWidth) + ho(N.borderLeftWidth), T = {
      top: (x.top - w.top) / S - A,
      left: (x.left - w.left) / C - O,
      width: x.width / C,
      height: x.height / S
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = v.useRef(null), y = v.useRef(null);
  return v.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (y.current = new ResizeObserver(m), y.current.observe(t)), () => {
        g.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), v.useEffect(() => {
    if (t) {
      const x = (w) => {
        pS(w.target, t) && (m(), p(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), v.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), Qx(() => {
    Xh() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), o0((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: u
  };
}
var Pm = { root: "m_96b553a6" };
const Tm = Ke((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), pl = be((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: y, ref: x, ...w } = t, C = _d(), S = _e({
    name: "FloatingIndicator",
    classes: Pm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Tm,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: N, hidden: A } = hS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), O = st(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: A
    }, p],
    ...S("root"),
    ...w
  });
});
pl.displayName = "@mantine/core/FloatingIndicator";
pl.classes = Pm;
pl.varsResolver = Tm;
const [mS, Wd] = ro("Accordion component was not found in the tree"), [gS, Mm] = ro("Accordion.Item component was not found in the tree");
var fa = {
  root: "m_9bdbb667",
  panel: "m_df78851f",
  content: "m_4ba554d4",
  itemTitle: "m_8fa820a0",
  control: "m_4ba585b8",
  "control--default": "m_6939a5e9",
  "control--contained": "m_4271d21b",
  label: "m_df3ffa0f",
  chevron: "m_3f35ae96",
  icon: "m_9bd771fe",
  item: "m_9bd7b098",
  "item--default": "m_fe19b709",
  "item--contained": "m_1f921b3b",
  "item--filled": "m_2cdf939a",
  "item--separated": "m_9f59b069"
};
const Kd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: p, mod: h, ...m } = ie("AccordionControl", null, e), { value: g } = Mm(), y = Wd(), x = y.isItemActive(g), w = typeof y.order == "number", C = `h${y.order}`, S = /* @__PURE__ */ l.jsxs(Mn, {
    ...y.getStyles("control", {
      className: n,
      classNames: t,
      style: o,
      styles: r,
      variant: y.variant
    }),
    unstyled: y.unstyled,
    mod: [
      "accordion-control",
      {
        active: x,
        "chevron-position": y.chevronPosition,
        disabled: p
      },
      h
    ],
    onClick: (k) => {
      c?.(k), y.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: dh({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(ae, {
        component: "span",
        mod: {
          rotate: !y.disableChevronRotation && x,
          position: y.chevronPosition
        },
        ...y.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: a || y.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: u
      }),
      i && /* @__PURE__ */ l.jsx(ae, {
        component: "span",
        mod: { "chevron-position": y.chevronPosition },
        ...y.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ l.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: S
  }) : S;
});
Kd.displayName = "@mantine/core/AccordionControl";
Kd.classes = fa;
const Gd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ie("AccordionItem", null, e), d = Wd();
  return /* @__PURE__ */ l.jsx(gS, {
    value: { value: a },
    children: /* @__PURE__ */ l.jsx(ae, {
      mod: [{ active: d.isItemActive(a) }, i],
      ...d.getStyles("item", {
        className: n,
        classNames: t,
        styles: r,
        style: o,
        variant: d.variant
      }),
      ...c
    })
  });
});
Gd.displayName = "@mantine/core/AccordionItem";
Gd.classes = fa;
const Yd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: u } = Mm(), p = Wd();
  return /* @__PURE__ */ l.jsx(Zh, {
    ...p.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: p.isItemActive(u),
    transitionDuration: p.transitionDuration ?? 200,
    role: "region",
    id: p.getRegionId(u),
    "aria-labelledby": p.getControlId(u),
    keepMounted: i ?? p.keepMounted,
    keepMountedMode: c ?? p.keepMountedMode,
    ...d,
    children: /* @__PURE__ */ l.jsx("div", {
      ...p.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
Yd.displayName = "@mantine/core/AccordionPanel";
Yd.classes = fa;
const vS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Rm = Ke((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Je(n),
  "--accordion-radius": o === void 0 ? void 0 : Ot(o)
} })), $e = Io((e) => {
  const t = ie("Accordion", vS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: p, onChange: h, id: m, loop: g, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: S, order: k, chevron: N, variant: A, radius: O, chevronIconSize: T, attributes: L, keepMounted: M, keepMountedMode: B, ...z } = t, _ = ln(m), [D, H] = jt({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (P) => Array.isArray(D) ? D.includes(P) : P === D, R = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const $ = Array.isArray(D) ? D.includes(P) ? D.filter((V) => V !== P) : [...D, P] : P === D ? null : P;
    H($);
  }, E = _e({
    name: "Accordion",
    classes: fa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: Rm
  });
  return /* @__PURE__ */ l.jsx(mS, {
    value: {
      isItemActive: F,
      onChange: R,
      getControlId: Ci(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ci(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(uh, { size: T }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: E,
      variant: A,
      unstyled: a,
      keepMounted: M,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...E("root"),
      id: _,
      ...z,
      variant: A,
      "data-accordion": !0,
      children: c
    })
  });
});
$e.classes = fa;
$e.varsResolver = Rm;
$e.displayName = "@mantine/core/Accordion";
$e.Item = Gd;
$e.Panel = Yd;
$e.Control = Kd;
$e.Chevron = uh;
var Im = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Am = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Ot(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), pa = be((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: p, id: h, icon: m, withCloseButton: g, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: S, attributes: k, ...N } = t, A = _e({
    name: "Alert",
    classes: Im,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Am
  }), O = ln(h), T = u && `${O}-title` || void 0, L = `${O}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
    id: O,
    ...A("root", { variant: w }),
    variant: w,
    ...N,
    role: S || "alert",
    "aria-describedby": p ? L : void 0,
    "aria-labelledby": u ? T : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...A("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...A("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...A("body"),
          children: [u && /* @__PURE__ */ l.jsx("div", {
            ...A("title"),
            "data-with-close-button": g || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: T,
              ...A("label"),
              children: u
            })
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: L,
            ...A("message"),
            "data-variant": w,
            children: p
          })]
        }),
        g && /* @__PURE__ */ l.jsx(al, {
          ...A("closeButton"),
          onClick: y,
          variant: "transparent",
          size: 16,
          iconSize: 16,
          "aria-label": x,
          unstyled: a
        })
      ]
    })
  });
});
pa.classes = Im;
pa.varsResolver = Am;
pa.displayName = "@mantine/core/Alert";
function Lm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Lm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Dm(e) {
  return e ? e.map((t) => Lm(t)) : [];
}
function $m(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...$m(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Pt = {
  dropdown: "m_88b62a41",
  search: "m_985517d8",
  options: "m_b2821a6e",
  option: "m_92253aa5",
  empty: "m_2530cd1d",
  header: "m_858f94bd",
  footer: "m_82b967cb",
  group: "m_254f3e4f",
  groupLabel: "m_2bb2e9e5",
  chevron: "m_2943220b",
  optionsDropdownOption: "m_390b5f4",
  optionsDropdownCheckIcon: "m_8ee53fc2",
  optionsDropdownCheckPlaceholder: "m_a530ee0a"
};
const yS = { error: null }, Om = Ke((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Ze(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? yt(n, e) : void 0
} })), ha = be((e) => {
  const t = ie("ComboboxChevron", yS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: p, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Pt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Om,
    attributes: u,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: "svg",
    ...h,
    ...m("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: o },
      p
    ],
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
ha.classes = Pt;
ha.varsResolver = Om;
ha.displayName = "@mantine/core/ComboboxChevron";
const [bS, Jt] = ro("Combobox component was not found in tree");
function zm({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(on.ClearButton, {
    tabIndex: -1,
    "aria-hidden": !0,
    ...o,
    onMouseDown: (r) => {
      r.preventDefault(), e?.(r);
    },
    onClick: (r) => {
      n(), t?.(r);
    }
  });
}
zm.displayName = "@mantine/core/ComboboxClearButton";
const Xd = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), i = Jt();
  return /* @__PURE__ */ l.jsx(Wt.Dropdown, {
    ...a,
    role: "presentation",
    "data-hidden": s || void 0,
    "data-floating-height": i.floatingHeight || void 0,
    ...i.getStyles("dropdown", {
      className: o,
      style: r,
      classNames: t,
      styles: n
    })
  });
});
Xd.classes = Pt;
Xd.displayName = "@mantine/core/ComboboxDropdown";
const wS = { refProp: "ref" }, Fm = be((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", wS, e);
  if (Jt(), !$b(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Fm.displayName = "@mantine/core/ComboboxDropdownTarget";
const Jd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), i = Jt();
  return /* @__PURE__ */ l.jsx(ae, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
Jd.classes = Pt;
Jd.displayName = "@mantine/core/ComboboxEmpty";
function Zd({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Jt(), [c, d] = v.useState(null), u = (m) => {
    if (e?.(m), !i.readOnly && n) {
      if (m.nativeEvent.isComposing) return;
      if (m.nativeEvent.code === "ArrowDown" && (m.preventDefault(), i.store.dropdownOpened ? d(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), m.nativeEvent.code === "ArrowUp" && (m.preventDefault(), i.store.dropdownOpened ? d(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), m.nativeEvent.code === "Enter" || m.nativeEvent.code === "NumpadEnter") {
        if (m.nativeEvent.keyCode === 229) return;
        const g = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && g !== -1 ? (m.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (m.preventDefault(), i.store.openDropdown("keyboard"));
      }
      m.key === "Escape" && i.store.closeDropdown("keyboard"), m.nativeEvent.code === "Space" && s === "button" && (m.preventDefault(), i.store.toggleDropdown("keyboard"));
    }
  };
  return {
    ...o ? {
      ...r ? { role: "combobox" } : {},
      "aria-haspopup": "listbox",
      "aria-expanded": r ? !!(i.store.listId && i.store.dropdownOpened) : void 0,
      "aria-controls": i.store.dropdownOpened && i.store.listId ? i.store.listId : void 0,
      "aria-activedescendant": i.store.dropdownOpened && c || void 0,
      autoComplete: a,
      "data-expanded": i.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": i.store.dropdownOpened || void 0
    } : {},
    onKeyDown: u,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const xS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, _m = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxEventsTarget", xS, e), u = Qi(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Jt(), h = Zd({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: i
  });
  return v.cloneElement(u, {
    ...h,
    ...d,
    [n]: st(c, p.store.targetRef, Nd(u))
  });
});
_m.displayName = "@mantine/core/ComboboxEventsTarget";
const Qd = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), i = Jt();
  return /* @__PURE__ */ l.jsx(ae, {
    ...i.getStyles("footer", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...a,
    onMouseDown: (c) => {
      c.preventDefault();
    }
  });
});
Qd.classes = Pt;
Qd.displayName = "@mantine/core/ComboboxFooter";
const eu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ie("ComboboxGroup", null, e), u = Jt(), p = ln(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(ae, {
    role: "group",
    "aria-labelledby": h ? p : void 0,
    ...u.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ l.jsx("div", {
      id: p,
      ...u.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
eu.classes = Pt;
eu.displayName = "@mantine/core/ComboboxGroup";
const tu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), i = Jt();
  return /* @__PURE__ */ l.jsx(ae, {
    ...i.getStyles("header", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...a,
    onMouseDown: (c) => {
      c.preventDefault();
    }
  });
});
tu.classes = Pt;
tu.displayName = "@mantine/core/ComboboxHeader";
function Bm({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Bm.displayName = "@mantine/core/ComboboxHiddenInput";
const nu = be((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: m, mod: g, ...y } = t, x = Jt(), w = v.useId(), C = c || w;
  return /* @__PURE__ */ l.jsx(ae, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...y,
    id: C,
    mod: [
      "combobox-option",
      {
        "combobox-active": d,
        "combobox-disabled": h,
        "combobox-selected": m
      },
      g
    ],
    role: "option",
    onClick: (S) => {
      h ? S.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(S));
    },
    onMouseDown: (S) => {
      S.preventDefault(), u?.(S);
    },
    onMouseOver: (S) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), p?.(S);
    }
  });
});
nu.classes = Pt;
nu.displayName = "@mantine/core/ComboboxOption";
const ou = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ie("ComboboxOptions", null, e), d = Jt(), u = ln(s);
  return v.useEffect(() => {
    d.store.setListId(u);
  }, [u]), /* @__PURE__ */ l.jsx(ae, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...c,
    id: u,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
ou.classes = Pt;
ou.displayName = "@mantine/core/ComboboxOptions";
const SS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, ru = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...p } = ie("ComboboxSearch", SS, e), h = Jt(), m = h.getStyles("search"), g = Zd({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(on, {
    ref: st(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
ru.classes = Pt;
ru.displayName = "@mantine/core/ComboboxSearch";
const jS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Vm = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxTarget", jS, e), u = Qi(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Jt(), h = Zd({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: u.props.onKeyDown,
    onClick: u.props.onClick,
    autoComplete: i
  }), m = v.cloneElement(u, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ l.jsx(Wt.Target, {
    refProp: n,
    ref: st(c, p.store.targetRef),
    children: m
  });
});
Vm.displayName = "@mantine/core/ComboboxTarget";
function kS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function CS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function ES(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function su({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = jt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = v.useRef(null), u = v.useRef(-1), p = v.useRef(null), h = v.useRef(null), m = v.useRef(-1), g = v.useRef(-1), y = v.useRef(-1), x = v.useCallback((F = "unknown") => {
    i || (c(!0), r?.(F));
  }, [
    c,
    r,
    i
  ]), w = v.useCallback((F = "unknown") => {
    i && (c(!1), o?.(F));
  }, [
    c,
    o,
    i
  ]), C = v.useCallback((F = "unknown") => {
    i ? w(F) : x(F);
  }, [
    w,
    x,
    i
  ]), S = v.useCallback(() => {
    const F = En(h.current);
    Za(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((F) => {
    const R = En(h.current), E = Za(`#${d.current}`, R), P = E ? Fn("[data-combobox-option]", E) : null;
    if (!P) return null;
    const $ = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return u.current = $, P?.[$] && !P[$].hasAttribute("data-combobox-disabled") ? (S(), P[$].setAttribute("data-combobox-selected", "true"), P[$].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[$].id) : null;
  }, [a, S]), N = v.useCallback(() => {
    const F = En(h.current), R = Za(`#${d.current} [data-combobox-active]`, F);
    if (R) {
      const E = Fn(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === R);
      return k(E);
    }
    return k(0);
  }, [k]), A = v.useCallback(() => {
    const F = En(h.current), R = Fn(`#${d.current} [data-combobox-option]`, F);
    return k(CS(u.current, R, s));
  }, [k, s]), O = v.useCallback(() => {
    const F = En(h.current), R = Fn(`#${d.current} [data-combobox-option]`, F);
    return k(kS(u.current, R, s));
  }, [k, s]), T = v.useCallback(() => {
    const F = En(h.current), R = Fn(`#${d.current} [data-combobox-option]`, F);
    return k(ES(R));
  }, [k]), L = v.useCallback((F = "selected", R) => {
    if (typeof F == "number") {
      u.current = F;
      const E = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, E);
      R?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const E = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, E), $ = P.findIndex((V) => V.hasAttribute(`data-combobox-${F}`));
      u.current = $, R?.scrollIntoView && P[$]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), M = v.useCallback(() => {
    u.current = -1, S();
  }, [S]), B = v.useCallback(() => {
    const F = En(h.current);
    Fn(`#${d.current} [data-combobox-option]`, F)?.[u.current]?.click();
  }, []), z = v.useCallback((F) => {
    d.current = F;
  }, []), _ = v.useCallback(() => {
    m.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), D = v.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), H = v.useCallback(() => u.current, []);
  return v.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: H,
    selectOption: k,
    selectFirstOption: T,
    selectActiveOption: N,
    selectNextOption: A,
    selectPreviousOption: O,
    resetSelectedOption: M,
    updateSelectedOptionIndex: L,
    listId: d.current,
    setListId: z,
    clickSelectedOption: B,
    searchRef: p,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: D
  };
}
const NS = {
  keepMounted: !0,
  keepMountedMode: "display-none",
  withinPortal: !0,
  resetSelectionOnOptionHover: !1,
  width: "target",
  transitionProps: {
    transition: "fade",
    duration: 0
  },
  size: "sm"
}, Hm = Ke((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": ji(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Je(n),
    "--combobox-option-fz": ji(t),
    "--combobox-option-padding": Ze(t, "combobox-option-padding")
  }
})), Ie = (e) => {
  const t = ie("Combobox", NS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, S = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: L, elements: M, ...B }) => {
        M.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: L,
          elements: M,
          ...B
        }) : z && Object.assign(M.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = su(), N = a || k, A = _e({
    name: m || "Combobox",
    classes: Pt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: Hm
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(bS, {
    value: {
      getStyles: A,
      store: N,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(Wt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: S,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, PS = (e) => e;
Ie.extend = PS;
Ie.classes = Pt;
Ie.varsResolver = Hm;
Ie.displayName = "@mantine/core/Combobox";
Ie.Target = Vm;
Ie.Dropdown = Xd;
Ie.Options = ou;
Ie.Option = nu;
Ie.Search = ru;
Ie.Empty = Jd;
Ie.Chevron = ha;
Ie.Footer = Qd;
Ie.Header = tu;
Ie.EventsTarget = _m;
Ie.DropdownTarget = Fm;
Ie.Group = eu;
Ie.ClearButton = zm;
Ie.HiddenInput = Bm;
function qm({ children: e, role: t }) {
  const n = v.use(zx);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const au = v.createContext(null), TS = { hiddenInputValuesSeparator: "," }, iu = Io(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...m } = ie("CheckboxGroup", TS, e), [g, y] = jt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (S) => {
    const k = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const N = g.includes(k);
    !N && p && g.length >= p || y(N ? g.filter((A) => A !== k) : [...g, k]);
  }, w = (S) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(S), N = g.length >= p;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(au, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(on.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(qm, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: C,
        ...u
      })]
    })
  });
}));
iu.classes = on.Wrapper.classes;
iu.displayName = "@mantine/core/CheckboxGroup";
var Um = { card: "m_26775b0a" };
const Wm = v.createContext(null), MS = { withBorder: !0 }, Km = Ke((e, { radius: t }) => ({ card: { "--card-radius": Ot(t) } })), hl = be((e) => {
  const t = ie("CheckboxCard", MS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: m, onChange: g, indeterminate: y, attributes: x, ...w } = t, C = _e({
    name: "CheckboxCard",
    classes: Um,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Km,
    rootSelector: "card"
  }), S = v.use(au), k = typeof c == "boolean" ? c : S ? S.value.includes(p || "") : void 0, [N, A] = jt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(Wm, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": u,
        checked: N,
        indeterminate: y
      }, d],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": y ? "mixed" : N,
      onClick: (O) => {
        h?.(O), S?.onChange(p || ""), A(!N);
      }
    })
  });
});
hl.displayName = "@mantine/core/CheckboxCard";
hl.classes = Um;
hl.varsResolver = Km;
var Gm = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const RS = {
  icon: fh,
  variant: "filled",
  radius: "sm"
}, Ym = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = il({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ot(t),
    "--checkbox-color": s === "outline" ? c : yt(n, e),
    "--checkbox-icon-color": r ? yt(r, e) : ua(a, e) ? ds({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), ml = be((e) => {
  const t = ie("CheckboxIndicator", RS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: m, checked: g, mod: y, variant: x, disabled: w, attributes: C, ...S } = t, k = _e({
    name: "CheckboxIndicator",
    classes: Gm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Ym,
    rootSelector: "indicator"
  }), N = v.use(Wm), A = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: O,
      disabled: w
    }, y],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
ml.displayName = "@mantine/core/CheckboxIndicator";
ml.classes = Gm;
ml.varsResolver = Ym;
var Xm = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const IS = Xm;
function lu({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: p, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: S, attributes: k, ...N }) {
  const A = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Xm,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...A("root"),
    __vars: {
      "--label-fz": ji(h),
      "--label-lh": Ze(h, "label-lh")
    },
    mod: [{ "label-position": m }, S],
    variant: x,
    size: h,
    ...N,
    children: /* @__PURE__ */ l.jsxs(ae, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...A("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": u || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(ae, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": u || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(on.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: c
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(on.Error, {
            id: T,
            size: h,
            __inheritStyles: !1,
            ...A("error"),
            children: p
          })
        ]
      })]
    })
  });
}
lu.displayName = "@mantine/core/InlineInput";
var Jm = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const AS = {
  labelPosition: "right",
  icon: fh,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Zm = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = il({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Ze(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ot(t),
    "--checkbox-color": s === "outline" ? c : yt(n, e),
    "--checkbox-icon-color": r ? yt(r, e) : ua(a, e) ? ds({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), jn = be((e) => {
  const t = ie("Checkbox", AS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: p, radius: h, wrapperProps: m, checked: g, labelPosition: y, description: x, error: w, disabled: C, variant: S, indeterminate: k, icon: N, rootRef: A, iconColor: O, onChange: T, autoContrast: L, mod: M, attributes: B, readOnly: z, onClick: _, withErrorStyles: D, ref: H, ...F } = t, R = v.useRef(null), E = v.use(au), P = p || E?.size, $ = _e({
    name: "Checkbox",
    props: t,
    classes: Jm,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Zm
  }), { styleProps: V, rest: I } = Uh(F), q = ln(u), X = [
    x ? `${q}-description` : void 0,
    w && typeof w != "boolean" ? `${q}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ee = {
    checked: E?.value.includes(I.value) ?? g,
    onChange: (fe) => {
      z || (E?.onChange(fe), T?.(fe));
    }
  }, oe = E?.isDisabled?.(I.value) ?? !1, ce = C || oe;
  return v.useEffect(() => {
    R.current && (R.current.indeterminate = k || !1, k ? R.current.setAttribute("data-indeterminate", "true") : R.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(lu, {
    ...$("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: q,
    size: P,
    labelPosition: y,
    label: d,
    description: x,
    error: w,
    disabled: ce,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ee.checked || g || void 0,
    variant: S,
    ref: A,
    mod: M,
    attributes: B,
    inert: I.inert,
    ...V,
    ...m,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...$("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: q,
        ref: st(R, H),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...$("input", {
          focusable: !0,
          variant: S
        }),
        ...I,
        ...ee,
        "aria-describedby": X,
        disabled: ce,
        inert: I.inert,
        type: "checkbox",
        onClick: (fe) => {
          z && ee.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...$("icon")
      })]
    })
  });
});
jn.classes = {
  ...Jm,
  ...IS
};
jn.varsResolver = Zm;
jn.displayName = "@mantine/core/Checkbox";
jn.Group = iu;
jn.Indicator = ml;
jn.Card = hl;
function Hs(e) {
  return "group" in e;
}
function Qm({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Hs(a) && r.push({
      group: a.group,
      items: Qm({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Hs(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function LS(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function eg(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Hs(n)) eg(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function DS(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function tg({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Hs(e)) {
    const c = DS(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(ph, { className: Pt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Pt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Ie.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Jn({ [Pt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : u
    });
  }
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(tg, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(Ie.Group, {
    label: e.group,
    children: i
  });
}
function $S({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": S }) {
  const k = Jt();
  eg(e);
  const N = typeof r == "string" ? (o || Qm)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = LS(N), O = N.map((T, L) => /* @__PURE__ */ l.jsx(tg, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, Hs(T) ? `group-${typeof T.group == "string" ? T.group : L}` : `${T.value}`));
  return /* @__PURE__ */ l.jsx(Ie.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ie.Options, {
      labelledBy: x,
      "aria-label": S,
      children: [c ? /* @__PURE__ */ l.jsx(Ln.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, A && g && /* @__PURE__ */ l.jsx(Ie.Empty, { children: g })]
    })
  });
}
function OS(e) {
  const t = e.currentTarget;
  return En(t).activeElement !== t;
}
var ng = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const If = { withShadow: !0 }, og = Ke((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ot(t),
  "--cs-size": Je(n)
} })), dr = Hh((e) => {
  const t = ie("ColorSwatch", If, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: p, attributes: h, ...m } = ie("ColorSwatch", If, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: ng,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: og
  });
  return /* @__PURE__ */ l.jsxs(ae, {
    ...g("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...g("alphaOverlay") }),
      u && /* @__PURE__ */ l.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...g("childrenOverlay"),
        children: p
      })
    ]
  });
});
dr.classes = ng;
dr.varsResolver = og;
dr.displayName = "@mantine/core/ColorSwatch";
function tn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function zS({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const FS = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function _S(e, t = "deg") {
  return Number(e) * (FS[t] || 1);
}
const BS = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Af(e) {
  const t = BS.exec(e);
  return t ? zS({
    h: _S(t[1], t[2]),
    s: Number(t[3]),
    l: Number(t[4]),
    a: t[5] === void 0 ? 1 : Number(t[5]) / (t[6] ? 100 : 1)
  }) : {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
function $c({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: tn(60 * (a < 0 ? a + 6 : a), 3),
    s: tn(r ? s / r * 100 : 0, 3),
    v: tn(r / 255 * 100, 3),
    a: o
  };
}
function Oc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? $c({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : $c({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function VS(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => tn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Oc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Oc(o),
    a: r
  };
}
const HS = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Lf(e) {
  const t = HS.exec(e);
  return t ? $c({
    r: Number(t[1]) / (t[2] ? 100 / 255 : 1),
    g: Number(t[3]) / (t[4] ? 100 / 255 : 1),
    b: Number(t[5]) / (t[6] ? 100 / 255 : 1),
    a: t[7] === void 0 ? 1 : Number(t[7]) / (t[8] ? 100 : 1)
  }) : {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const rg = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, qS = {
  hex: Oc,
  hexa: VS,
  rgb: Lf,
  rgba: Lf,
  hsl: Af,
  hsla: Af
};
function Rs(e) {
  for (const [, t] of Object.entries(rg)) if (t.test(e)) return !0;
  return !1;
}
function Fo(e) {
  if (typeof e != "string") return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
  if (e === "transparent") return {
    h: 0,
    s: 0,
    v: 0,
    a: 0
  };
  const t = e.trim();
  for (const [n, o] of Object.entries(rg)) if (o.test(t)) return qS[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const gl = v.createContext(null);
function cu({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
cu.displayName = "@mantine/core/ColorPickerThumb";
var vl = {
  wrapper: "m_fee9c77",
  preview: "m_9dddfbac",
  body: "m_bffecc3e",
  sliders: "m_3283bb96",
  thumb: "m_40d572ba",
  swatch: "m_d8ee6fd8",
  swatches: "m_5711e686",
  saturation: "m_202a296e",
  saturationOverlay: "m_11b3db02",
  slider: "m_d856d47d",
  sliderOverlay: "m_8f327113"
};
const us = be((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: m = !0, value: g, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: S = "ColorPicker", attributes: k, ref: N, ...A } = t, O = _e({
    name: S,
    classes: vl,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = v.use(gl)?.getStyles || O, L = cr(), [M, B] = v.useState({
    y: 0,
    x: g / u
  }), z = v.useRef(M), _ = (E) => p ? Math.round(E * u) : E * u, { ref: D } = Yh(({ x: E, y: P }) => {
    z.current = {
      x: E,
      y: P
    }, c?.(_(E));
  }, {
    onScrubEnd: () => {
      const { x: E } = z.current;
      d?.(_(E)), C?.();
    },
    onScrubStart: w
  });
  Br(() => {
    B({
      y: 0,
      x: g / u
    });
  }, [g]);
  const H = (E, P) => {
    E.preventDefault();
    const $ = Gh(P);
    c?.(_($.x)), d?.(_($.x));
  }, F = (E) => {
    switch (E.key) {
      case "ArrowRight":
        H(E, {
          x: M.x + 0.05,
          y: M.y
        });
        break;
      case "ArrowLeft":
        H(E, {
          x: M.x - 0.05,
          y: M.y
        });
    }
  }, R = y.map((E, P) => /* @__PURE__ */ v.createElement("div", {
    ...T("sliderOverlay"),
    style: E,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(ae, {
    ...A,
    ref: st(D, N),
    ...T("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": L.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [R, /* @__PURE__ */ l.jsx(cu, {
      position: M,
      ...T("thumb", { style: {
        top: Je(1),
        background: x
      } })
    })]
  });
});
us.displayName = "@mantine/core/ColorSlider";
us.classes = vl;
const US = { __staticSelector: "AlphaSlider" }, du = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", US, e);
  return /* @__PURE__ */ l.jsx(us, {
    ...s,
    value: t,
    onChange: (a) => n?.(tn(a, 2)),
    onChangeEnd: (a) => o?.(tn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Je(8)} ${Je(8)}`,
        backgroundPosition: `0 0, 0 ${Je(4)}, ${Je(4)} ${Je(-4)}, ${Je(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Je(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Je(4)} inset` }
    ]
  });
});
du.displayName = "@mantine/core/AlphaSlider";
du.classes = us.classes;
function sg({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: tn([
      a,
      d,
      c,
      c,
      u,
      a
    ][p] * 255),
    g: tn([
      u,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: tn([
      c,
      c,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: tn(o, 2)
  };
}
function Df(e, t) {
  const { r: n, g: o, b: r, a: s } = sg(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${tn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function $f({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${tn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function ti(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function ag(e) {
  const { r: t, g: n, b: o } = sg(e);
  return `#${ti(t)}${ti(n)}${ti(o)}`;
}
function WS(e) {
  const t = Math.round(e.a * 255);
  return `${ag(e)}${ti(t)}`;
}
const sc = {
  hex: ag,
  hexa: (e) => WS(e),
  rgb: (e) => Df(e, !1),
  rgba: (e) => Df(e, !0),
  hsl: (e) => $f(e, !1),
  hsla: (e) => $f(e, !0)
};
function pn(e, t) {
  return t ? e in sc ? sc[e](t) : sc.hex(t) : "#000000";
}
const KS = { __staticSelector: "HueSlider" }, uu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", KS, e);
  return /* @__PURE__ */ l.jsx(us, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Je(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Je(4)} inset` }]
  });
});
uu.displayName = "@mantine/core/HueSlider";
uu.classes = us.classes;
function ig({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: p } = v.use(gl), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: y } = Yh(({ x: C, y: S }) => {
    g.current = {
      x: C,
      y: S
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - S) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: S } = g.current;
      n({
        s: Math.round(C * 100),
        v: Math.round((1 - S) * 100)
      }), d?.();
    },
    onScrubStart: c
  });
  v.useEffect(() => {
    m({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (C, S) => {
    C.preventDefault();
    const k = Gh(S);
    t({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    }), n({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    });
  }, w = (C) => {
    switch (C.key) {
      case "ArrowUp":
        x(C, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        x(C, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        x(C, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        x(C, {
          x: h.x - 0.05,
          y: h.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(ae, {
    ...p("saturation"),
    ref: y,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": pn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(cu, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
ig.displayName = "@mantine/core/Saturation";
function lg({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = v.use(gl), p = a.map((h, m) => /* @__PURE__ */ v.createElement(dr, {
    ...u.getStyles("swatch"),
    unstyled: u.unstyled,
    component: "button",
    type: "button",
    color: h,
    key: m,
    radius: "sm",
    onClick: () => {
      n(h), o?.(h);
    },
    "aria-label": h,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === h && /* @__PURE__ */ l.jsx(ph, {
    size: "35%",
    color: Fx(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
lg.displayName = "@mantine/core/Swatches";
const GS = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, cg = Ke((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Ze(t, "cp-preview-size"),
  "--cp-width": Ze(t, "cp-width"),
  "--cp-body-spacing": qt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Ze(t, "cp-thumb-size"),
  "--cp-saturation-height": Ze(t, "cp-saturation-height")
} })), yl = be((e) => {
  const t = ie("ColorPicker", GS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: m, size: g, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: S, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: A, __staticSelector: O, mod: T, attributes: L, name: M, hiddenInputProps: B, ...z } = t, _ = _e({
    name: O,
    props: t,
    classes: vl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: cg
  }), D = v.useRef(c || "hex"), H = v.useRef(""), F = v.useRef(-1), R = v.useRef(!1), E = c === "hexa" || c === "rgba" || c === "hsla", [P, $, V] = jt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [I, q] = v.useState(Fo(P)), X = () => {
    window.clearTimeout(F.current), R.current = !0;
  }, ee = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      R.current = !1;
    }, 200);
  }, oe = (ce) => {
    q((fe) => {
      const Ee = {
        ...fe,
        ...ce
      };
      return H.current = pn(D.current, Ee), Ee;
    }), $(H.current);
  };
  return Br(() => {
    typeof d == "string" && Rs(d) && !R.current && q(Fo(d));
  }, [d]), Br(() => {
    D.current = c || "hex", $(pn(D.current, I));
  }, [c]), /* @__PURE__ */ l.jsx(gl, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, T],
      ...z,
      children: [
        M && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: M,
          value: P,
          ...B
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ig, {
          value: I,
          onChange: oe,
          onChangeEnd: ({ s: ce, v: fe }) => h?.(pn(D.current, {
            ...I,
            s: ce,
            v: fe
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: y,
          onScrubStart: X,
          onScrubEnd: ee
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(uu, {
              value: I.h,
              onChange: (ce) => oe({ h: ce }),
              onChangeEnd: (ce) => h?.(pn(D.current, {
                ...I,
                h: ce
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: ee
            }), E && /* @__PURE__ */ l.jsx(du, {
              value: I.a,
              onChange: (ce) => oe({ a: ce }),
              onChangeEnd: (ce) => {
                h?.(pn(D.current, {
                  ...I,
                  a: ce
                }));
              },
              size: g,
              color: pn("hex", I),
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: ee
            })]
          }), E && /* @__PURE__ */ l.jsx(dr, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ l.jsx(lg, {
          data: S,
          swatchesPerRow: k,
          focusable: C,
          setValue: $,
          value: P,
          onChangeEnd: (ce) => {
            const fe = pn(c, Fo(ce));
            A?.(fe), h?.(fe), V || q(Fo(ce));
          }
        })
      ]
    })
  });
});
yl.classes = vl;
yl.varsResolver = cg;
yl.displayName = "@mantine/core/ColorPicker";
function YS({ style: e, ...t }) {
  return /* @__PURE__ */ l.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      width: "var(--ci-eye-dropper-icon-size)",
      height: "var(--ci-eye-dropper-icon-size)",
      ...e
    },
    viewBox: "0 0 24 24",
    strokeWidth: "1.5",
    stroke: "currentColor",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    ...t,
    children: [
      /* @__PURE__ */ l.jsx("path", {
        stroke: "none",
        d: "M0 0h24v24H0z",
        fill: "none"
      }),
      /* @__PURE__ */ l.jsx("path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" }),
      /* @__PURE__ */ l.jsx("path", { d: "M12 3l0 4" }),
      /* @__PURE__ */ l.jsx("path", { d: "M12 21l0 -3" }),
      /* @__PURE__ */ l.jsx("path", { d: "M3 12l4 0" }),
      /* @__PURE__ */ l.jsx("path", { d: "M21 12l-3 0" }),
      /* @__PURE__ */ l.jsx("path", { d: "M12 12l0 .01" })
    ]
  });
}
var Of = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const zf = {
  format: "hex",
  fixOnBlur: !0,
  withPreview: !0,
  swatchesPerRow: 7,
  withPicker: !0,
  popoverProps: { transitionProps: {
    transition: "fade",
    duration: 0
  } },
  withEyeDropper: !0,
  size: "sm",
  leftSectionPointerEvents: "none"
}, dg = Ke((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Ze(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Ze(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Ze(t, "ci-preview-size") }
})), ma = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], zf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: S, inputProps: k, format: N = "hex", wrapperProps: A, readOnly: O, withPicker: T, swatches: L, disabled: M, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: D, ...H } = Bx("ColorInput", zf, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: Of,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: dg
  }), { resolvedClassNames: R, resolvedStyles: E } = ll({
    classNames: n,
    styles: o,
    props: t
  }), [P, $] = v.useState(!1), [V, I] = v.useState(""), [q, X] = jt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: ee, open: oe } = t0(), ce = /* @__PURE__ */ l.jsx(bn, {
    ...h,
    ...F("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => oe().then((G) => {
      if (G?.sRGBHex) {
        const le = pn(N, Fo(G.sRGBHex));
        X(le), x?.(le);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(YS, { ...F("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), $(!0);
  }, Ee = (G) => {
    a && X(V), S?.(G), $(!1);
  }, re = (G) => {
    w?.(G), $(!0);
  };
  return v.useEffect(() => {
    (Rs(q) || q.trim() === "") && I(q);
  }, [q]), Br(() => {
    Rs(q) && X(pn(N, Fo(q)));
  }, [N]), /* @__PURE__ */ l.jsx(on.Wrapper, {
    ...A,
    classNames: R,
    styles: E,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Wt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...i,
      classNames: R,
      styles: E,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(on, {
        autoComplete: "off",
        ...H,
        ...k,
        classNames: R,
        styles: E,
        disabled: M,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: re,
        spellCheck: !1,
        value: q,
        onChange: (G) => {
          const le = G.currentTarget.value;
          X(le), Rs(le) && x?.(pn(N, Fo(le)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(dr, {
          color: Rs(q) ? q : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !M && !O && ee ? ce : null)
      }) }), /* @__PURE__ */ l.jsx(Wt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: Of.dropdown,
        children: /* @__PURE__ */ l.jsx(yl, {
          __staticSelector: "ColorInput",
          value: q,
          onChange: X,
          onChangeEnd: x,
          format: N,
          swatches: L,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: E,
          classNames: R,
          onColorSwatchClick: () => p && $(!1),
          attributes: A.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
ma.classes = Xt.classes;
ma.varsResolver = dg;
ma.displayName = "@mantine/core/ColorInput";
var ug = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const XS = { orientation: "horizontal" }, fg = Ke((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? yt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Ze(o, "divider-size")
} })), bl = be((e) => {
  const t = ie("Divider", XS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: p, mod: h, attributes: m, ...g } = t, y = _e({
    name: "Divider",
    classes: ug,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: fg
  });
  return /* @__PURE__ */ l.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...y("root"),
    ...g,
    children: u && /* @__PURE__ */ l.jsx(ae, {
      component: "span",
      mod: { position: p },
      ...y("label"),
      children: u
    })
  });
});
bl.classes = ug;
bl.varsResolver = fg;
bl.displayName = "@mantine/core/Divider";
const pg = Io((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: p, ...h } = ie("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return hh(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: st(p, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
pg.displayName = "@mantine/core/FileButton";
const JS = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), ZS = {
  valueComponent: JS,
  size: "sm"
}, wl = Io((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], ZS, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: S, placeholder: k, component: N, resetRef: A, classNames: O, styles: T, attributes: L, ...M } = t, B = v.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = ll({
    classNames: O,
    styles: T,
    props: t
  }), [D, H] = jt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(D) ? D.length !== 0 : D !== null, R = /* @__PURE__ */ l.jsx(al, {
    ...g,
    variant: "subtle",
    onClick: () => H(i ? [] : null),
    size: S,
    unstyled: n
  }), E = h && F && !y;
  return v.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(pg, {
    onChange: H,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: st(B, A),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(Xt, {
      component: N || "button",
      rightSection: C,
      __clearSection: R,
      __clearable: E,
      __clearSectionMode: m,
      ...P,
      ...M,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: S,
      classNames: O,
      styles: T,
      attributes: L,
      children: F ? /* @__PURE__ */ l.jsx(p, { value: D }) : /* @__PURE__ */ l.jsx(on.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: L,
        children: k
      })
    })
  });
});
wl.classes = Xt.classes;
wl.displayName = "@mantine/core/FileInput";
const QS = [
  "borderBottomWidth",
  "borderLeftWidth",
  "borderRightWidth",
  "borderTopWidth",
  "boxSizing",
  "fontFamily",
  "fontSize",
  "fontStyle",
  "fontWeight",
  "letterSpacing",
  "lineHeight",
  "paddingBottom",
  "paddingLeft",
  "paddingRight",
  "paddingTop",
  "tabSize",
  "textIndent",
  "textRendering",
  "textTransform",
  "width",
  "wordBreak",
  "wordSpacing",
  "scrollbarGutter"
], Ff = {
  "min-height": "0",
  "max-height": "none",
  height: "0",
  visibility: "hidden",
  overflow: "hidden",
  position: "absolute",
  "z-index": "-1000",
  top: "0",
  right: "0",
  display: "block"
};
function _f(e) {
  Object.keys(Ff).forEach((t) => {
    e.style.setProperty(t, Ff[t], "important");
  });
}
function ej(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of QS) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ut = null;
function tj(e, t, n = 1, o = 1 / 0) {
  ut || (ut = document.createElement("textarea"), ut.setAttribute("tabindex", "-1"), ut.setAttribute("aria-hidden", "true"), ut.setAttribute("aria-label", "autosize measurement"), _f(ut)), ut.parentNode === null && document.body.appendChild(ut);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    ut.style[h] = a[h];
  }), _f(ut), ut.value = t;
  let c = i === "border-box" ? ut.scrollHeight + s : ut.scrollHeight - r;
  ut.value = t, c = i === "border-box" ? ut.scrollHeight + s : ut.scrollHeight - r, ut.value = "x";
  const d = ut.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function nj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = st(a, o), c = v.useRef(0), d = v.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const g = ej(m);
    if (!g) return;
    const [y] = tj(g, m.value || m.placeholder || "x", t, e);
    c.current !== y && (c.current = y, m.style.setProperty("height", `${y}px`, "important"));
  }, p = v.useEffectEvent(u), h = (m) => {
    s || u(), n?.(m);
  };
  return v.useLayoutEffect(u), v.useEffect(() => {
    const m = () => u();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), v.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    d.current = m.offsetWidth;
    let g = 0;
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return y.observe(m), () => {
      cancelAnimationFrame(g), y.disconnect();
    };
  }, []), v.useEffect(() => {
    const m = () => u();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), v.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
        const y = a.current.value;
        requestAnimationFrame(() => {
          a.current && y !== a.current.value && u();
        });
      }
    };
    return document.body.addEventListener("reset", m), () => document.body.removeEventListener("reset", m);
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...r,
    onChange: h,
    ref: i
  });
}
const Jo = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Xh() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Xt, {
    component: d ? nj : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...u
  });
});
Jo.classes = Xt.classes;
Jo.displayName = "@mantine/core/Textarea";
const [oj, fs] = ro("Modal component was not found in tree");
var ao = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const xl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), i = fs();
  return /* @__PURE__ */ l.jsx(xm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
xl.classes = ao;
xl.displayName = "@mantine/core/ModalBody";
const Sl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), i = fs();
  return /* @__PURE__ */ l.jsx(Sm, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Sl.classes = ao;
Sl.displayName = "@mantine/core/ModalCloseButton";
const jl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ie("ModalContent", null, e), d = fs(), u = d.scrollAreaComponent || uS;
  return /* @__PURE__ */ l.jsx(jm, {
    ...d.getStyles("content", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    innerProps: d.getStyles("inner", {
      className: n,
      style: o,
      styles: r,
      classNames: t
    }),
    "data-full-screen": d.fullScreen || void 0,
    "data-modal-content": !0,
    "data-hidden": i || void 0,
    ...c,
    children: /* @__PURE__ */ l.jsx(u, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Je(d.yOffset)} * 2))` },
      children: a
    })
  });
});
jl.classes = ao;
jl.displayName = "@mantine/core/ModalContent";
const kl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), i = fs();
  return /* @__PURE__ */ l.jsx(km, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
kl.classes = ao;
kl.displayName = "@mantine/core/ModalHeader";
const Cl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), i = fs();
  return /* @__PURE__ */ l.jsx(Cm, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Cl.classes = ao;
Cl.displayName = "@mantine/core/ModalOverlay";
const rj = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: sr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, hg = Ke((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ot(t),
  "--modal-size": Ze(n, "modal-size"),
  "--modal-y-offset": Je(o),
  "--modal-x-offset": Je(r)
} })), ga = be((e) => {
  const t = ie("ModalRoot", rj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: m, __staticSelector: g, attributes: y, ...x } = t, w = _e({
    name: g,
    classes: ao,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: hg
  });
  return /* @__PURE__ */ l.jsx(oj, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(wm, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Ln.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
ga.classes = ao;
ga.varsResolver = hg;
ga.displayName = "@mantine/core/ModalRoot";
const mg = v.createContext(null);
function gg({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(sr("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(mg, {
    value: {
      stack: t,
      addModal: (a, i) => {
        n((c) => [.../* @__PURE__ */ new Set([...c, a])]), r((c) => typeof i == "number" && typeof c == "number" ? Math.max(c, i) : c);
      },
      removeModal: (a) => n((i) => i.filter((c) => c !== a)),
      getZIndex: (a) => `calc(${o} + ${t.indexOf(a)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: o,
      handledEscapeEvents: s
    },
    children: e
  });
}
gg.displayName = "@mantine/core/ModalStack";
const El = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), i = fs();
  return /* @__PURE__ */ l.jsx(Em, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
El.classes = ao;
El.displayName = "@mantine/core/ModalTitle";
const sj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: sr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, dt = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...p } = ie("Modal", sj, e), h = v.use(mg), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, u || sr("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(ga, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(Cl, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(jl, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(kl, { children: [t && /* @__PURE__ */ l.jsx(El, { children: t }), r && /* @__PURE__ */ l.jsx(Sl, { ...s })] }), /* @__PURE__ */ l.jsx(xl, { children: a })]
    })]
  });
});
dt.classes = ao;
dt.displayName = "@mantine/core/Modal";
dt.Root = ga;
dt.Overlay = Cl;
dt.Content = jl;
dt.Body = xl;
dt.Header = kl;
dt.Title = El;
dt.CloseButton = Sl;
dt.Stack = gg;
function aj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function ij(e) {
  return "group" in e;
}
function fu({ data: e }) {
  if (ij(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(fu, { data: s }, s.value));
    return /* @__PURE__ */ l.jsx("optgroup", {
      label: e.group,
      children: r
    });
  }
  const { value: t, label: n, ...o } = e;
  return /* @__PURE__ */ l.jsx("option", {
    value: e.value,
    ...o,
    children: e.label
  });
}
fu.displayName = "@mantine/core/NativeSelectOption";
const lj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Po = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], lj, e), c = Dm(t).map((d, u) => /* @__PURE__ */ l.jsx(fu, { data: d }, u));
  return /* @__PURE__ */ l.jsx(Xt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(ha, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Po.classes = Xt.classes;
Po.displayName = "@mantine/core/NativeSelect";
function vg(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Hr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Hr || (Hr = {}));
function fo() {
}
function cj(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function qs(e) {
  return !!(e || "").match(/\d/);
}
function mo(e) {
  return e == null;
}
function dj(e) {
  return typeof e == "number" && isNaN(e);
}
function yg(e) {
  return mo(e) || dj(e) || typeof e == "number" && !isFinite(e);
}
function bg(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function uj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function fj(e, t, n) {
  var o = uj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function Bf(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function pu(e, t) {
  t === void 0 && (t = !0);
  var n = e[0] === "-", o = n && t;
  e = e.replace("-", "");
  var r = e.split("."), s = r[0], a = r[1] || "";
  return {
    beforeDecimal: s,
    afterDecimal: a,
    hasNegation: n,
    addNegation: o
  };
}
function pj(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function wg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function Vf(e, t) {
  return Array(t + 1).join(e);
}
function xg(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + Vf("0", Math.abs(a)) + r : a >= i ? r = r + Vf("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function Hf(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = pu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = wg(u[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + p + g + h;
}
function Oo(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Sg = cj(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), hj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function mj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function ac(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function gj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function vj(e) {
  return {
    from: {
      start: 0,
      end: 0
    },
    to: {
      start: 0,
      end: e.length
    },
    lastValue: ""
  };
}
function yj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function bj(e, t, n, o, r, s, a) {
  a === void 0 && (a = yj);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, u = e.length, p = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var g = 0, y = u; g < y; g++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (x && p[g] !== !0) {
        h[m] = g, p[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < d && (h[w] === -1 || !s(n[w])); )
    w++;
  var C = w === d || h[w] === -1 ? u : h[w];
  for (w = o - 1; w > 0 && h[w] === -1; )
    w--;
  var S = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return S > C ? C : o - S < C - o ? S : C;
}
function qf(e, t, n, o) {
  var r = e.length;
  if (t = mj(t, 0, r), o === "left") {
    for (; t >= 0 && !n[t]; )
      t--;
    t === -1 && (t = n.indexOf(!0));
  } else {
    for (; t <= r && !n[t]; )
      t++;
    t > r && (t = n.lastIndexOf(!0));
  }
  return t === -1 && (t = r), t;
}
function wj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(qs(e[n]) || qs(e[n - 1]));
  return t;
}
function jg(e, t, n, o, r, s) {
  s === void 0 && (s = fo);
  var a = Bf(function(g, y) {
    var x, w;
    return yg(g) ? (w = "", x = "") : typeof g == "number" || y ? (w = typeof g == "number" ? xg(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = v.useState(function() {
    return a(mo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = Bf(function(g, y) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), p = e, h = n;
  mo(e) && (p = c.numAsString, h = !0);
  var m = a(p, h);
  return v.useMemo(function() {
    d(m);
  }, [m.formattedValue]), v.useEffect(function() {
    if (!mo(t) && mo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Hr.props });
    }
  }, []), [c, u];
}
function xj(e) {
  return e.replace(/[^0-9]/g, "");
}
function Sj(e) {
  return e;
}
function jj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Sj);
  var i = e.removeFormatting;
  i === void 0 && (i = xj);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = fo);
  var m = e.onKeyDown;
  m === void 0 && (m = fo);
  var g = e.onMouseUp;
  g === void 0 && (g = fo);
  var y = e.onFocus;
  y === void 0 && (y = fo);
  var x = e.onBlur;
  x === void 0 && (x = fo);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = wj);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = qs);
  var k = e.isCharacterSame, N = vg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = jg(w, c, !!d, a, i, u), O = A[0], T = O.formattedValue, L = O.numAsString, M = A[1], B = v.useRef(), z = v.useRef({ formattedValue: T, numAsString: L }), _ = function(U, Y) {
    z.current = { formattedValue: U.formattedValue, numAsString: U.value }, M(U, Y);
  }, D = v.useState(!1), H = D[0], F = D[1], R = v.useRef(null), E = v.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  v.useEffect(function() {
    return F(!0), function() {
      clearTimeout(E.current.setCaretTimeout), clearTimeout(E.current.focusTimeout);
    };
  }, []);
  var P = a, $ = function(U, Y) {
    var se = parseFloat(Y);
    return {
      formattedValue: U,
      value: Y,
      floatValue: isNaN(se) ? void 0 : se
    };
  }, V = function(U, Y, se) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (Oo(U, Y), E.current.setCaretTimeout = setTimeout(function() {
      U.value === se && U.selectionStart !== Y && Oo(U, Y);
    }, 0));
  }, I = function(U, Y, se) {
    return qf(U, Y, C(U), se);
  }, q = function(U, Y, se) {
    var Ne = C(Y), Oe = bj(Y, T, U, se, Ne, S, k);
    return Oe = qf(Y, Oe, Ne), Oe;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var se = U.input, Ne = U.source, Oe = U.event, xe = U.numAsString, ke;
    if (se) {
      var at = U.inputValue || se.value, Be = ac(se);
      se.value = Y, ke = q(at, Y, Be), ke !== void 0 && V(se, ke, Y);
    }
    Y !== T && _($(Y, xe), { event: Oe, source: Ne });
  };
  v.useEffect(function() {
    var U = z.current, Y = U.formattedValue, se = U.numAsString;
    (T !== Y || L !== se) && _($(T, L), {
      event: void 0,
      source: Hr.props
    });
  }, [T, L]);
  var ee = R.current ? ac(R.current) : void 0, oe = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  oe(function() {
    var U = R.current;
    if (T !== z.current.formattedValue && U) {
      var Y = q(z.current.formattedValue, T, ee);
      U.value = T, V(U, Y, T);
    }
  }, [T]);
  var ce = function(U, Y, se) {
    var Ne = Y.target, Oe = B.current ? hj(B.current, Ne.selectionEnd) : Sg(T, U), xe = Object.assign(Object.assign({}, Oe), { lastValue: T }), ke = i(U, xe), at = P(ke);
    if (ke = i(at, void 0), p && !p($(at, ke))) {
      var Be = Y.target, je = ac(Be), Et = q(U, T, je);
      return Be.value = T, V(Be, Et, T), !1;
    }
    return X({
      formattedValue: at,
      numAsString: ke,
      inputValue: U,
      event: Y,
      source: se,
      input: Y.target
    }), !0;
  }, fe = function(U, Y) {
    Y === void 0 && (Y = 0);
    var se = U.selectionStart, Ne = U.selectionEnd;
    B.current = { selectionStart: se, selectionEnd: Ne + Y };
  }, Ee = function(U) {
    var Y = U.target, se = Y.value, Ne = ce(se, U, Hr.event);
    Ne && h(U), B.current = void 0;
  }, re = function(U) {
    var Y = U.target, se = U.key, Ne = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
    xe === void 0 && (xe = "");
    var ke;
    se === "ArrowLeft" || se === "Backspace" ? ke = Math.max(Ne - 1, 0) : se === "ArrowRight" ? ke = Math.min(Ne + 1, xe.length) : se === "Delete" && (ke = Ne);
    var at = 0;
    se === "Delete" && Ne === Oe && (at = 1);
    var Be = se === "ArrowLeft" || se === "ArrowRight";
    if (ke === void 0 || Ne !== Oe && !Be) {
      m(U), fe(Y, at);
      return;
    }
    var je = ke;
    if (Be) {
      var Et = se === "ArrowLeft" ? "left" : "right";
      je = I(xe, ke, Et), je !== ke && U.preventDefault();
    } else se === "Delete" && !S(xe[ke]) ? je = I(xe, ke, "right") : se === "Backspace" && !S(xe[ke]) && (je = I(xe, ke, "left"));
    je !== ke && V(Y, je, xe), m(U), fe(Y, at);
  }, G = function(U) {
    var Y = U.target, se = function() {
      var Ne = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      if (xe === void 0 && (xe = ""), Ne === Oe) {
        var ke = I(xe, Ne);
        ke !== Ne && V(Y, ke, xe);
      }
    };
    se(), requestAnimationFrame(function() {
      se();
    }), g(U), fe(Y);
  }, le = function(U) {
    U.persist && U.persist();
    var Y = U.target, se = U.currentTarget;
    R.current = Y, E.current.focusTimeout = setTimeout(function() {
      var Ne = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      xe === void 0 && (xe = "");
      var ke = I(xe, Ne);
      ke !== Ne && !(Ne === 0 && Oe === xe.length) && V(Y, ke, xe), y(Object.assign(Object.assign({}, U), { currentTarget: se }));
    }, 0);
  }, me = function(U) {
    R.current = null, clearTimeout(E.current.focusTimeout), clearTimeout(E.current.setCaretTimeout), x(U);
  }, ve = H && gj() ? "numeric" : void 0, te = Object.assign({ inputMode: ve }, N, {
    type: t,
    value: T,
    onChange: Ee,
    onKeyDown: re,
    onMouseUp: G,
    onFocus: le,
    onBlur: me
  });
  if (n === "text")
    return r ? Er.createElement(Er.Fragment, null, r(T, N) || null) : Er.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var K = o;
    return Er.createElement(K, Object.assign({}, te, { ref: s }));
  }
  return Er.createElement("input", Object.assign({}, te, { ref: s }));
}
function Uf(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = Nl(t), d = c.thousandSeparator, u = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = pu(e, a), m = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = wg(g, n, !!o)), d && (m = fj(m, d, i)), r && (m = r + m), s && (g = g + s), y && (m = "-" + m), e = m + (p && u || "") + g, e;
}
function Nl(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function kj(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Cj(e, t) {
  return new RegExp("(^-)|[0-9]|" + bg(e), "g");
}
function Ej(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Nj(e, t, n) {
  var o;
  t === void 0 && (t = vj(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, p = d.end, h = Nl(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[p] === g;
  if (qs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(R, E, P) {
    var $ = !1, V = !1;
    s.startsWith("-") ? $ = !1 : R.startsWith("--") ? ($ = !1, V = !0) : a.startsWith("-") && R.length === a.length ? $ = !1 : R[0] === "-" && ($ = !0);
    var I = $ ? 1 : 0;
    return V && (I = 2), I && (R = R.substring(I), E -= I, P -= I), { value: R, start: E, end: P, hasNegation: $ };
  }, C = w(e, u, p), S = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = w(t.lastValue, c.start, c.end), N = k.start, A = k.end, O = k.value, T = e.substring(u, p);
  e.length && O.length && (N > O.length - a.length || A < s.length) && !(T && a.startsWith(T)) && (e = O);
  var L = 0;
  e.startsWith(s) ? L += s.length : u < s.length && (L = u), e = e.substring(L), p -= L;
  var M = e.length, B = e.length - a.length;
  e.endsWith(a) ? M = B : (p > B || p > e.length - a.length) && (M = p), e = e.substring(0, M), e = kj(S ? "-" + e : e, r), e = (e.match(Cj(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(bg(g), "g"), function(R, E) {
    return E === z ? "." : "";
  });
  var _ = pu(e, r), D = _.beforeDecimal, H = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(H) && (e = F ? "-" : ""), e;
}
function Pj(e, t) {
  var n = t.prefix;
  n === void 0 && (n = "");
  var o = t.suffix;
  o === void 0 && (o = "");
  var r = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), s = e[0] === "-";
  r.fill(!1, 0, Math.min(n.length + (s ? 1 : 0), e.length));
  var a = e.length;
  return r.fill(!1, a - o.length + 1, a + 1), r;
}
function Tj(e) {
  var t = Nl(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
  r === void 0 && (r = "");
  var s = e.allowNegative;
  if (s === void 0 && (s = !0), n === o)
    throw new Error(`
        Decimal separator can't be same as thousand separator.
        thousandSeparator: ` + n + ` (thousandSeparator = {true} is same as thousandSeparator = ",")
        decimalSeparator: ` + o + ` (default value for decimalSeparator is .)
     `);
  return r.startsWith("-") && s && (console.error(`
      Prefix can't start with '-' when allowNegative is true.
      prefix: ` + r + `
      allowNegative: ` + s + `
    `), s = !1), Object.assign(Object.assign({}, e), { allowNegative: s });
}
function Mj(e) {
  e = Tj(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = fo);
  var s = e.onBlur;
  s === void 0 && (s = fo);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = vg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = Nl(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(F) {
    return Uf(F, e);
  }, S = function(F, R) {
    return Nj(F, R, e);
  }, k = mo(p) ? u : p, N = h ?? Ej(k, d, t);
  mo(p) ? mo(u) || (N = N || typeof u == "number") : N = N || typeof p == "number";
  var A = function(F) {
    return yg(F) ? F : (typeof F == "number" && (F = xg(F)), N && typeof i == "number" ? Hf(F, i, !!c) : F);
  }, O = jg(A(p), A(u), !!N, C, S, m), T = O[0], L = T.numAsString, M = T.formattedValue, B = O[1], z = function(F) {
    var R = F.target, E = F.key, P = R.selectionStart, $ = R.selectionEnd, V = R.value;
    if (V === void 0 && (V = ""), (E === "Backspace" || E === "Delete") && $ < d.length && V !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== $) {
      r(F);
      return;
    }
    E === "Backspace" && V[0] === "-" && P === d.length + 1 && n && Oo(R, 1), i && c && (E === "Backspace" && V[P - 1] === x ? (Oo(R, P - 1), F.preventDefault()) : E === "Delete" && V[P] === x && F.preventDefault()), w?.includes(E) && V[P] === x && Oo(R, P + 1);
    var I = a === !0 ? "," : a;
    E === "Backspace" && V[P - 1] === I && Oo(R, P - 1), E === "Delete" && V[P] === I && Oo(R, P + 1), r(F);
  }, _ = function(F) {
    var R = L;
    if (R.match(/\d/g) || (R = ""), o || (R = pj(R)), c && i && (R = Hf(R, i, c)), R !== L) {
      var E = Uf(R, e);
      B({
        formattedValue: E,
        value: R,
        floatValue: parseFloat(R)
      }, {
        event: F,
        source: Hr.event
      });
    }
    s(F);
  }, D = function(F) {
    return F === x ? !0 : qs(F);
  }, H = function(F) {
    var R = F.currentValue, E = F.lastValue, P = F.formattedValue, $ = F.currentValueIndex, V = F.formattedValueIndex, I = R[$], q = P[V], X = Sg(E, R), ee = X.to, oe = function(ce) {
      return S(ce).indexOf(".") + d.length;
    };
    return p === 0 && c && i && R[ee.start] === x && oe(R) < $ && oe(P) > V ? !1 : $ >= ee.start && $ < ee.end && w && w.includes(I) && q === x ? !0 : I === q;
  };
  return Object.assign(Object.assign({}, g), {
    value: M,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: H,
    onValueChange: B,
    format: C,
    removeFormatting: S,
    getCaretBoundary: function(F) {
      return Pj(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function Rj(e) {
  var t = Mj(e);
  return Er.createElement(jj, Object.assign({}, t));
}
function Wf(e, t) {
  return /\d/.test(e) || e === t;
}
function Ij(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Wf(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Wf(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function Aj(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Lj(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, y) => (s.has(g) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = Aj(e, c + 1) === p ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function Kf({ direction: e, style: t, ...n }) {
  return /* @__PURE__ */ l.jsx("svg", {
    style: {
      width: "var(--ni-chevron-size)",
      height: "var(--ni-chevron-size)",
      transform: e === "up" ? "rotate(180deg)" : void 0,
      ...t
    },
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    ...n,
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
}
var zc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Dj = /^(0\.0*|-0(\.0*)?)$/, Gf = /^-?0\d+(\.\d+)?\.?$/, $j = /\.\d*0$/, kg = /^-?\d+\.$/;
function Fc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function ic(e) {
  return typeof e == "bigint";
}
function lc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Fc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Cg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function cc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Cg(e, t);
}
function Is(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function $a(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ni(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Oj(e) {
  return e.toString().replace(".", "").length;
}
function zj(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Oj(t) < 14 && t !== "";
}
function Fj(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const dc = {
  size: "sm",
  step: 1,
  clampBehavior: "blur",
  allowDecimal: !0,
  allowNegative: !0,
  withKeyboardEvents: !0,
  allowLeadingZeros: !0,
  trimLeadingZeroesOnBlur: !0,
  startValue: 0,
  allowedDecimalSeparators: [".", ","]
}, Eg = Ke((e, { size: t }) => ({ controls: { "--ni-chevron-size": Ze(t, "ni-chevron-size") } }));
function Yf(e, t) {
  return t ? `${e}.` : e;
}
function _j(e, t) {
  const n = kg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Yf(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : bo(r, t.min, t.max);
  return !t.trim && s === r ? e : Yf(s, n);
}
function Bj(e, t) {
  if (e === "" || e === "-") return e;
  const n = Is(e);
  return n === null ? e : t.clampBehavior === "blur" ? ni(n, t.min, t.max) : n;
}
const qr = Io((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], dc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: p, min: h, step: m, hideControls: g, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: S, decimalScale: k, onKeyDown: N, onKeyDownCapture: A, handlersRef: O, startValue: T, disabled: L, rightSectionPointerEvents: M, allowNegative: B, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: H, stepHoldDelay: F, allowLeadingZeros: R, withKeyboardEvents: E, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: $, selectAllOnFocus: V, onMinReached: I, onMaxReached: q, onFocus: X, attributes: ee, ref: oe, ...ce } = t, fe = B ?? !0, Ee = R ?? !0, re = _e({
    name: "NumberInput",
    classes: zc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ee,
    vars: a,
    varsResolver: Eg
  }), { resolvedClassNames: G, resolvedStyles: le } = ll({
    classNames: o,
    styles: r,
    props: t
  }), me = v.useRef(ic(d) || ic(u) ? "bigint" : "number");
  ic(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ve = me.current === "bigint", [te, K] = jt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), U = F !== void 0 && H !== void 0, Y = v.useRef(null), se = v.useRef(null), Ne = v.useRef(0), Oe = typeof h == "number" ? h : void 0, xe = typeof p == "number" ? p : void 0, ke = typeof m == "number" ? m : dc.step, at = typeof T == "number" ? T : dc.startValue, Be = $a(h), je = $a(p), Et = $a(m) ?? BigInt(1), ze = $a(T) ?? BigInt(0), et = (Q) => !Cg(Q, fe) || Ee && Gf.test(Q) ? Q : Is(Q) ?? Q, Cn = (Q) => {
    const de = Number(Q);
    return Number.isSafeInteger(de) ? de : void 0;
  }, zt = (Q, de) => {
    de.source === "event" && K(ve ? et(Q.value) : zj(Q.floatValue, Q.value) && !Dj.test(Q.value) && !(Ee && Gf.test(Q.value)) && !$j.test(Q.value) && !kg.test(Q.value) ? Q.floatValue : Q.value), c?.(Q, de);
  }, un = (Q) => {
    const de = String(Q).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return de ? Math.max(0, (de[1] ? de[1].length : 0) - (de[2] ? +de[2] : 0)) : 0;
  }, Ft = (Q) => {
    Y.current && typeof Q < "u" && Y.current.setSelectionRange(Q, Q);
  }, io = v.useRef(Tc);
  io.current = () => {
    if (ve) {
      if (!cc(te, fe)) return;
      let Xe;
      const Ue = te;
      if (typeof Ue == "bigint") {
        const Ye = Ue + Et;
        je !== void 0 && Ye > je && q?.(), Xe = je !== void 0 && Ye > je ? je : Ye;
      } else if (typeof Ue == "string" && Ue !== "") {
        const Ye = Is(Ue);
        if (Ye === null) return;
        const _t = Ye + Et;
        je !== void 0 && _t > je && q?.(), Xe = je !== void 0 && _t > je ? je : _t;
      } else Xe = ni(ze, Be, je);
      const Pe = Xe.toString();
      K(Xe), c?.({
        floatValue: Cn(Xe),
        formattedValue: Pe,
        value: Pe
      }, { source: "increment" }), setTimeout(() => Ft(Y.current?.value.length), 0);
      return;
    }
    if (!lc(te)) return;
    let Q;
    const de = un(te), gt = un(ke), Qt = Math.max(de, gt), De = 10 ** Qt;
    if (!Fc(te) && (typeof te != "number" || Number.isNaN(te))) Q = bo(at, Oe, xe);
    else if (xe !== void 0) {
      const Xe = (Math.round(Number(te) * De) + Math.round(ke * De)) / De;
      Xe > xe && q?.(), Q = Xe <= xe ? Xe : xe;
    } else Q = (Math.round(Number(te) * De) + Math.round(ke * De)) / De;
    const qe = Q.toFixed(Qt);
    K(parseFloat(qe)), c?.({
      floatValue: parseFloat(qe),
      formattedValue: qe,
      value: qe
    }, { source: "increment" }), setTimeout(() => Ft(Y.current?.value.length), 0);
  };
  const lo = v.useRef(Tc);
  lo.current = () => {
    if (ve) {
      if (!cc(te, fe)) return;
      let Ue;
      const Pe = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ye = te;
      if (typeof Ye == "bigint") {
        const fn = Ye - Et;
        Pe !== void 0 && fn < Pe && I?.(), Ue = Pe !== void 0 && fn < Pe ? Pe : fn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const fn = Is(Ye);
        if (fn === null) return;
        const yr = fn - Et;
        Pe !== void 0 && yr < Pe && I?.(), Ue = Pe !== void 0 && yr < Pe ? Pe : yr;
      } else Ue = ni(ze, Pe, je);
      const _t = Ue.toString();
      K(Ue), c?.({
        floatValue: Cn(Ue),
        formattedValue: _t,
        value: _t
      }, { source: "decrement" }), setTimeout(() => Ft(Y.current?.value.length), 0);
      return;
    }
    if (!lc(te)) return;
    let Q;
    const de = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, gt = un(te), Qt = un(ke), De = Math.max(gt, Qt), qe = 10 ** De;
    if (!Fc(te) && typeof te != "number" || Number.isNaN(te)) Q = bo(at, de, xe);
    else {
      const Ue = (Math.round(Number(te) * qe) - Math.round(ke * qe)) / qe;
      de !== void 0 && Ue < de && I?.(), Q = de !== void 0 && Ue < de ? de : Ue;
    }
    const Xe = Q.toFixed(De);
    K(parseFloat(Xe)), c?.({
      floatValue: parseFloat(Xe),
      formattedValue: Xe,
      value: Xe
    }, { source: "decrement" }), setTimeout(() => Ft(Y.current?.value.length), 0);
  };
  const it = (Q) => {
    const de = Q.clipboardData.getData("text"), gt = ce.decimalSeparator || ".", Qt = ce.thousandSeparator === !0 ? "," : ce.thousandSeparator === !1 ? void 0 : ce.thousandSeparator, De = Lj(de, {
      decimalSeparator: gt,
      thousandSeparator: Qt,
      allowedDecimalSeparators: $ || [".", ","],
      thousandsGroupStyle: ce.thousandsGroupStyle
    });
    if (De !== de) {
      Q.preventDefault();
      const qe = Y.current;
      if (qe) {
        const Xe = qe.selectionStart ?? 0, Ue = qe.selectionEnd ?? 0, Pe = qe.value, Ye = Pe.substring(0, Xe) + De + Pe.substring(Ue);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(qe, Ye), qe.dispatchEvent(new Event("change", { bubbles: !0 }));
        const _t = Xe + De.length;
        setTimeout(() => Ft(Ij(Ye, _t, qe.value, gt)), 0);
      }
    }
    ce.onPaste?.(Q);
  }, Zt = (Q) => {
    N?.(Q), !(z || !E) && (Q.key === "ArrowUp" && (Q.preventDefault(), io.current?.()), Q.key === "ArrowDown" && (Q.preventDefault(), lo.current?.()));
  }, Do = (Q) => {
    if (A?.(Q), Q.key === "Backspace") {
      const de = Y.current;
      de && de.selectionStart === 0 && de.selectionStart === de.selectionEnd && (Q.preventDefault(), window.setTimeout(() => Ft(0), 0));
    }
  }, vr = (Q) => {
    V && window.setTimeout(() => Y.current?.select(), 0), X?.(Q);
  }, $o = (Q) => {
    let de = te;
    ve ? (w === "blur" && typeof de == "bigint" && (de = ni(de, Be, je)), P && typeof de == "string" && (de = Bj(de, {
      min: Be,
      max: je,
      clampBehavior: w
    }))) : typeof de == "number" ? w === "blur" && (de = bo(de, Oe, xe)) : typeof de == "string" && (de = _j(de, {
      min: Oe,
      max: xe,
      trim: !!P && un(de) < 15,
      clamp: w === "blur"
    })), te !== de && K(de), C?.(Q);
  };
  hh(O, {
    increment: io.current,
    decrement: lo.current
  });
  const $n = (Q) => {
    Q ? io.current?.() : lo.current?.(), Ne.current += 1;
  }, W = (Q) => {
    if ($n(Q), U) {
      const de = typeof H == "number" ? H : H(Ne.current);
      se.current = window.setTimeout(() => W(Q), de);
    }
  }, we = (Q, de) => {
    Q.preventDefault(), Y.current?.focus(), $n(de), U && (se.current = window.setTimeout(() => W(de), F));
  }, Fe = () => {
    se.current && window.clearTimeout(se.current), se.current = null, Ne.current = 0;
  }, On = /* @__PURE__ */ l.jsxs("div", {
    ...re("controls"),
    children: [/* @__PURE__ */ l.jsx(Mn, {
      ...re("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && xe !== void 0 && te >= xe || typeof te == "bigint" && je !== void 0 && te >= je,
      mod: { direction: "up" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        we(Q, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(Kf, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Mn, {
      ...re("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && Oe !== void 0 && te <= Oe || typeof te == "bigint" && Be !== void 0 && te <= Be,
      mod: { direction: "down" },
      onMouseDown: (Q) => Q.preventDefault(),
      onPointerDown: (Q) => {
        we(Q, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(Kf, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Xt, {
    component: Rj,
    allowNegative: B,
    className: Jn(zc.root, n),
    size: _,
    ...ce,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: z,
    disabled: L,
    value: typeof te == "bigint" ? te.toString() : te,
    getInputRef: st(oe, Y),
    onValueChange: zt,
    rightSection: g || z || !(ve ? cc(te, fe) : lc(te)) ? y : y || On,
    classNames: G,
    styles: le,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : S ? k : 0,
    onPaste: it,
    onFocus: vr,
    onKeyDown: Zt,
    onKeyDownCapture: Do,
    rightSectionPointerEvents: M ?? (L ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: R,
    allowedDecimalSeparators: $,
    onBlur: $o,
    attributes: ee,
    isAllowed: (Q) => {
      if (!(!x || x(Q))) return !1;
      if (w !== "strict") return !0;
      if (!ve) return Fj(Q.floatValue, Oe, xe);
      if (Q.value === "" || Q.value === "-") return !0;
      const de = Is(Q.value);
      return de === null ? !0 : (Be === void 0 || de >= Be) && (je === void 0 || de <= je);
    }
  });
});
qr.classes = {
  ...Xt.classes,
  ...zc
};
qr.varsResolver = Eg;
qr.displayName = "@mantine/core/NumberInput";
const hu = v.createContext(null), mu = Io(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = ie("RadioGroup", null, e), p = ln(i), [h, m] = jt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(hu, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(on.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(qm, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
mu.classes = on.Wrapper.classes;
mu.displayName = "@mantine/core/RadioGroup";
var Ng = { card: "m_9dc8ae12" };
const Pg = v.createContext(null), Vj = { withBorder: !0 }, Tg = Ke((e, { radius: t }) => ({ card: { "--card-radius": Ot(t) } })), Pl = be((e) => {
  const t = ie("RadioCard", Vj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, name: m, onKeyDown: g, attributes: y, ...x } = t, w = _e({
    name: "RadioCard",
    classes: Ng,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Tg,
    rootSelector: "card"
  }), { dir: C } = Zi(), S = v.use(hu), k = typeof c == "boolean" ? c : S?.value === p || !1, N = m || S?.name, A = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), L = T.findIndex((z) => z === O.target), M = L + 1 >= T.length ? 0 : L + 1, B = L - 1 < 0 ? T.length - 1 : L - 1;
      O.nativeEvent.code === "ArrowDown" && (T[M].focus(), T[M].click()), O.nativeEvent.code === "ArrowUp" && (T[B].focus(), T[B].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? B : M].focus(), T[C === "ltr" ? B : M].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? M : B].focus(), T[C === "ltr" ? M : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(Pg, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": u,
        checked: k
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": k,
      name: N,
      onClick: (O) => {
        h?.(O), S?.onChange(p || "");
      },
      onKeyDown: A
    })
  });
});
Pl.displayName = "@mantine/core/RadioCard";
Pl.classes = Ng;
Pl.varsResolver = Tg;
var Mg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Hj = { icon: mh }, Rg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = il({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Ze(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ot(t),
    "--radio-color": s === "outline" ? c : yt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Ze(o, "radio-size")} * 0.4)` : Ze(o, "radio-icon-size"),
    "--radio-icon-color": r ? yt(r, e) : ua(a, e) ? ds({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Tl = be((e) => {
  const t = ie("RadioIndicator", Hj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: p, autoContrast: h, checked: m, mod: g, variant: y, disabled: x, attributes: w, ...C } = t, S = _e({
    name: "RadioIndicator",
    classes: Mg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Rg,
    rootSelector: "indicator"
  }), k = v.use(Pg), N = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...S("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: x
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...S("icon") })
  });
});
Tl.displayName = "@mantine/core/RadioIndicator";
Tl.classes = Mg;
Tl.varsResolver = Rg;
var Ig = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const qj = {
  labelPosition: "right",
  withErrorStyles: !0
}, Ag = Ke((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = il({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Ze(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ot(n),
    "--radio-color": s === "outline" ? c : yt(o, e),
    "--radio-icon-color": r ? yt(r, e) : ua(a, e) ? ds({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Ze(t, "radio-icon-size")
  } };
}), To = be((e) => {
  const t = ie("Radio", qj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: p, description: h, error: m, radius: g, color: y, variant: x, disabled: w, wrapperProps: C, icon: S = mh, rootRef: k, iconColor: N, onChange: A, mod: O, attributes: T, withErrorStyles: L, checked: M, ...B } = t, z = _e({
    name: "Radio",
    classes: Ig,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Ag
  }), _ = v.use(hu), D = _?.size ?? d, H = t.size ? d : D, { styleProps: F, rest: R } = Uh(B), E = ln(c), P = [
    h ? `${E}-description` : void 0,
    m && typeof m != "boolean" ? `${E}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, $ = _ ? _.value === R.value : void 0, V = {
    checked: $ ?? M,
    name: R.name ?? _?.name,
    onChange: (I) => {
      _?.onChange(I), A?.(I);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(lu, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: E,
    size: H,
    labelPosition: p,
    label: u,
    description: h,
    error: m,
    disabled: V.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ($ ?? M) || void 0,
    variant: x,
    ref: k,
    mod: O,
    attributes: T,
    ...F,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(ae, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...R,
        ...V,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": L
        },
        id: E,
        type: "radio",
        "aria-describedby": P
      }), /* @__PURE__ */ l.jsx(S, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
To.classes = Ig;
To.varsResolver = Ag;
To.displayName = "@mantine/core/Radio";
To.Group = mu;
To.Card = Pl;
To.Indicator = Tl;
function Uj({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: p } = gh({
    placement: t,
    middleware: [vh({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = v.useCallback(({ clientX: y, clientY: x }) => {
    !Number.isFinite(y) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: y,
        y: x,
        left: y + h,
        top: x + m,
        right: y,
        bottom: x
      };
    } });
  }, [c.reference]);
  return v.useEffect(() => {
    if (d.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", g);
      const x = Ob(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", u);
      }), () => {
        y.removeEventListener("mousemove", g), x.forEach((w) => {
          w.removeEventListener("scroll", u);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    u,
    g,
    o
  ]), {
    handleMouseMove: g,
    x: a,
    y: i,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var Ml = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const Wj = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: sr("popover")
}, Lg = Ke((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Ot(t),
  "--tooltip-bg": n ? yt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Rl = be((e) => {
  const t = ie("TooltipFloating", Wj, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: p, label: h, offset: m, position: g, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: S, vars: k, portalProps: N, attributes: A, ref: O, ...T } = t, L = cr(), M = _e({
    name: "TooltipFloating",
    props: t,
    classes: Ml,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Lg
  }), { handleMouseMove: B, x: z, y: _, opened: D, boundaryRef: H, floating: F, setOpened: R } = Uj({
    offset: m,
    position: g,
    defaultOpened: C
  }), E = Qi(n);
  if (!E) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = st(H, Nd(E), O), $ = E.props, V = (q) => {
    $.onMouseEnter?.(q), B(q), R(!0);
  }, I = (q) => {
    $.onMouseLeave?.(q), R(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(mi, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...T,
      ...M("tooltip", { style: {
        ...Ni(s, L),
        zIndex: x,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: S,
      ref: F,
      mod: { multiline: y },
      children: h
    })
  }), v.cloneElement(E, {
    ...$,
    [o]: P,
    onMouseEnter: V,
    onMouseLeave: I
  })] });
});
Rl.classes = Ml;
Rl.varsResolver = Lg;
Rl.displayName = "@mantine/core/TooltipFloating";
const Dg = v.createContext({ withinGroup: !1 }), Kj = {
  openDelay: 0,
  closeDelay: 0
};
function gu(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", Kj, e);
  return /* @__PURE__ */ l.jsx(Dg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(zb, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
gu.displayName = "@mantine/core/TooltipGroup";
gu.extend = (e) => e;
function Gj(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function Yj(e) {
  const t = Gj(e.middlewares), n = [Wb(e.offset)];
  return t.shift && n.push(vh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? lf() : lf(t.flip)), n.push(Kb({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Ql() : Ql(t.inline)) : e.inline && n.push(Ql()), n;
}
function Xj(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(Dg).withinGroup, s = ln(), a = v.useCallback((N) => {
    n(N), N && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: m } = {} } } = gh({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: Yj(e),
    whileElementsMounted: Gb
  }), { delay: g, currentId: y, setCurrentId: x } = Fb(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = _b([
    Bb(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Vb() : null
    }),
    Hb(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    qb(d, { role: "tooltip" }),
    Ub(d, { enabled: typeof e.opened > "u" })
  ]), S = v.useRef(p);
  sl(() => {
    S.current !== p && (S.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && y && y !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: u.setReference,
    floating: u.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: p
  };
}
const Jj = {
  position: "top",
  refProp: "ref",
  withinPortal: !0,
  arrowSize: 4,
  arrowOffset: 5,
  arrowRadius: 0,
  arrowPosition: "side",
  offset: 5,
  transitionProps: {
    duration: 100,
    transition: "fade"
  },
  events: {
    hover: !0,
    focus: !1,
    touch: !1
  },
  zIndex: sr("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, $g = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Ot(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), ur = be((e) => {
  const t = ie("Tooltip", Jj, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: m, classNames: g, styles: y, unstyled: x, style: w, className: C, withArrow: S, arrowSize: k, arrowOffset: N, arrowRadius: A, arrowPosition: O, offset: T, transitionProps: L, multiline: M, events: B, interactive: z, zIndex: _, disabled: D, onClick: H, onMouseEnter: F, onMouseLeave: R, inline: E, variant: P, keepMounted: $, vars: V, portalProps: I, mod: q, floatingStrategy: X, middlewares: ee, autoContrast: oe, attributes: ce, target: fe, ref: Ee, ...re } = t, { dir: G } = Zi(), le = v.useRef(null), me = Xj({
    position: Yb(G, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: B,
    interactive: z,
    arrowRef: le,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (S ? k / 2 : 0) : T,
    inline: E,
    strategy: X,
    middlewares: ee
  });
  v.useEffect(() => {
    const xe = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    xe && me.reference(xe);
  }, [fe, me]);
  const ve = _e({
    name: "Tooltip",
    props: t,
    classes: Ml,
    className: C,
    style: w,
    classNames: g,
    styles: y,
    unstyled: x,
    attributes: ce,
    rootSelector: "tooltip",
    vars: V,
    varsResolver: $g
  }), te = Qi(n);
  if (!fe && !te) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), U = z && !D && !!me.opened, Y = O === "merge" && S ? Xb({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const xe = Ef(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(mi, {
      ...I,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(Si, {
        ...xe,
        keepMounted: $,
        mounted: !D && !!me.opened,
        duration: me.isGroupPhase ? 10 : xe.duration,
        children: (ke) => /* @__PURE__ */ l.jsxs(ae, {
          ...re,
          "data-fixed": X === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: M,
            interactive: U
          }, q],
          ...K,
          ...me.getFloatingProps({
            ref: me.floating,
            className: K.className,
            style: {
              ...K.style,
              ...ke,
              ...Y,
              zIndex: _,
              top: me.y ?? 0,
              left: me.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(cf, {
            ref: le,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: S,
            position: me.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: A,
            arrowPosition: O,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const se = te.props, Ne = st(me.reference, Nd(te), Ee), Oe = Ef(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(mi, {
    ...I,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(Si, {
      ...Oe,
      keepMounted: $,
      mounted: !D && !!me.opened,
      duration: me.isGroupPhase ? 10 : Oe.duration,
      children: (xe) => /* @__PURE__ */ l.jsxs(ae, {
        ...re,
        "data-fixed": X === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: M,
          interactive: U
        }, q],
        ...me.getFloatingProps({
          ref: me.floating,
          className: ve("tooltip").className,
          style: {
            ...ve("tooltip").style,
            ...xe,
            ...Y,
            zIndex: _,
            top: me.y ?? 0,
            left: me.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(cf, {
          ref: le,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: S,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: A,
          arrowPosition: O,
          ...ve("arrow")
        })]
      })
    })
  }), v.cloneElement(te, me.getReferenceProps({
    onClick: H,
    onMouseEnter: F,
    onMouseLeave: R,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...se,
    className: Jn(C, se.className),
    [r]: Ne
  }))] });
});
ur.classes = Ml;
ur.varsResolver = $g;
ur.displayName = "@mantine/core/Tooltip";
ur.Floating = Rl;
ur.Group = gu;
var Og = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const Zj = { withItemsBorders: !0 }, zg = Ke((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ot(t),
  "--sc-color": n ? yt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Ze(r, "sc-padding"),
  "--sc-font-size": ji(r)
} })), Mo = Io((e) => {
  const t = ie("SegmentedControl", Zj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: p, size: h, name: m, disabled: g, readOnly: y, fullWidth: x, orientation: w, radius: C, color: S, transitionDuration: k, transitionTimingFunction: N, variant: A, autoContrast: O, withItemsBorders: T, mod: L, attributes: M, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: Og,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: zg
  }), D = cr(), H = c.map((re) => c0(re) ? {
    label: `${re}`,
    value: re
  } : re), F = r0(), [R, E] = v.useState(xf()), [P, $] = v.useState(null), [V, I] = v.useState({}), q = (re, G) => {
    re === null || V[G] === re || (V[G] = re, I({ ...V }));
  }, [X, ee] = jt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? H.find((re) => !re.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), oe = ln(m), ce = H.map((re) => `${re.value}`), fe = H.map((re) => /* @__PURE__ */ v.createElement(ae, {
    ..._("control"),
    mod: {
      active: X === re.value,
      orientation: w
    },
    key: `${re.value}`
  }, /* @__PURE__ */ v.createElement("input", {
    ..._("input"),
    disabled: g || re.disabled,
    type: "radio",
    name: oe,
    value: `${re.value}`,
    id: `${oe}-${re.value}`,
    checked: X === re.value,
    onChange: () => !y && ee(re.value),
    "data-focus-ring": D.focusRing,
    key: `${re.value}-input`
  }), /* @__PURE__ */ v.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: X === re.value && !(g || re.disabled),
      disabled: g || re.disabled,
      "read-only": y
    },
    htmlFor: `${oe}-${re.value}`,
    ref: (G) => q(G, `${re.value}`),
    __vars: { "--sc-label-color": S !== void 0 ? ds({
      color: S,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${re.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: re.label
  })))), Ee = st(B, $);
  return jf(() => {
    E(xf());
  }, [c.length]), jf(() => {
    I((re) => {
      const G = {};
      return ce.forEach((le) => {
        le in re && (G[le] = re[le]);
      }), Object.keys(G).length === Object.keys(re).length ? re : G;
    });
  }, [ce]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(ae, {
    ..._("root"),
    variant: A,
    size: h,
    ref: Ee,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: F,
      "with-items-borders": T
    }, L],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(pl, {
      target: V[`${X}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, R), fe]
  });
});
Mo.classes = Og;
Mo.varsResolver = zg;
Mo.displayName = "@mantine/core/SegmentedControl";
const Qj = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Dr = Io((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], Qj, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: m, data: g, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: S, comboboxProps: k, readOnly: N, disabled: A, filter: O, limit: T, withScrollArea: L, maxDropdownHeight: M, floatingHeight: B, size: z, searchable: _, rightSection: D, checkIconPosition: H, withCheckIcon: F, withAlignedLabels: R, nothingFoundMessage: E, name: P, form: $, searchValue: V, defaultSearchValue: I, onSearchChange: q, allowDeselect: X, error: ee, rightSectionPointerEvents: oe, id: ce, clearable: fe, clearSectionMode: Ee, clearButtonProps: re, hiddenInputProps: G, renderOption: le, onClear: me, autoComplete: ve, scrollAreaProps: te, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: se, autoSelectOnBlur: Ne, openOnFocus: Oe, attributes: xe, ...ke } = t, at = v.useMemo(() => Dm(g), [g]), Be = v.useRef({}), je = v.useMemo(() => $m(at), [at]), Et = ln(ce), [ze, et, Cn] = jt({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), zt = ze != null ? `${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`] : void 0, un = e0(zt), [Ft, io, lo] = jt({
    value: V,
    defaultValue: I,
    finalValue: zt ? zt.label : "",
    onChange: q
  }), it = su({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? it.selectFirstOption() : it.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(it.resetSelectedOption, 0);
    }
  }), Zt = (W) => {
    io(W), it.resetSelectedOption();
  }, { resolvedClassNames: Do, resolvedStyles: vr } = ll({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    w && it.selectFirstOption();
  }, [w, Ft]), v.useEffect(() => {
    y === null && Zt(""), y != null && zt && (un?.value !== zt.value || un?.label !== zt.label) && Zt(zt.label);
  }, [y, zt]), v.useEffect(() => {
    !Cn && !lo && Zt(ze != null ? `${ze}` in je ? je[`${ze}`]?.label : Be.current[`${ze}`]?.label || "" : "");
  }, [je, ze]), v.useEffect(() => {
    ze && `${ze}` in je && (Be.current[`${ze}`] = je[`${ze}`]);
  }, [je, ze]);
  const $o = /* @__PURE__ */ l.jsx(Ie.ClearButton, {
    ...re,
    onClear: () => {
      et(null, null), Zt(""), me?.();
    }
  }), $n = fe && ze != null && !A && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ie, {
    store: it,
    __staticSelector: "Select",
    classNames: Do,
    styles: vr,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: xe,
    floatingHeight: B,
    keepMounted: Ne,
    onOptionSubmit: (W) => {
      S?.(W);
      const we = X && `${je[W].value}` == `${ze}` ? null : je[W], Fe = we ? we.value : null;
      Fe !== ze && et(Fe, we), !Cn && Zt(Fe != null && we?.label || ""), it.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Ie.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Xt, {
        id: Et,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Ie.Chevron, {
          size: z,
          error: ee,
          unstyled: r,
          color: se
        }),
        __clearSection: $o,
        __clearable: $n,
        __clearSectionMode: Ee,
        rightSection: D,
        rightSectionPointerEvents: oe || "none",
        ...ke,
        size: z,
        __staticSelector: "Select",
        disabled: A,
        readOnly: N || !_,
        value: Ft,
        onChange: (W) => {
          if (OS(W)) {
            if (!N) {
              const we = aj(je, W.currentTarget.value);
              we && `${we.value}` != `${ze}` && (et(we.value, we), !Cn && Zt(we.label));
            }
            return;
          }
          Zt(W.currentTarget.value), it.openDropdown(), w && it.selectFirstOption();
        },
        onFocus: (W) => {
          Oe && _ && it.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Ne && it.clickSelectedOption(), it.closeDropdown();
          const we = ze != null && (`${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`]);
          Zt(we && we.label || ""), p?.(W);
        },
        onClick: (W) => {
          _ ? it.openDropdown() : it.toggleDropdown(), h?.(W);
        },
        classNames: Do,
        styles: vr,
        unstyled: r,
        pointer: !_,
        error: ee,
        attributes: xe
      })
    }), /* @__PURE__ */ l.jsx($S, {
      data: at,
      hidden: N || A,
      filter: O,
      search: Ft,
      limit: T,
      hiddenWhenEmpty: !E,
      withScrollArea: L,
      maxDropdownHeight: M,
      filterOptions: !!_ && zt?.label !== Ft,
      value: ze,
      checkIconPosition: H,
      withCheckIcon: F,
      withAlignedLabels: R,
      nothingFoundMessage: E,
      unstyled: r,
      labelId: ke.label ? `${Et}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: le,
      scrollAreaProps: te
    })]
  }), /* @__PURE__ */ l.jsx(Ie.HiddenInput, {
    value: ze,
    name: P,
    form: $,
    disabled: A,
    ...G
  })] });
});
Dr.classes = {
  ...Xt.classes,
  ...Ie.classes
};
Dr.displayName = "@mantine/core/Select";
function Fg(e) {
  if (e !== void 0)
    return typeof e == "number" ? Je(e) : e;
}
function ek({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = cr(), i = t === void 0 ? e : t, c = o !== void 0, d = Vd({
    "--sg-spacing-x": qt(Ar(e)),
    "--sg-spacing-y": qt(Ar(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Fg(o) } : { "--sg-cols": Ar(n)?.toString() }
  }), u = Ja(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = Ux(Ja(u), a.breakpoints).filter((h) => Ja(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Bd, {
    styles: d,
    media: p,
    selector: s
  });
}
function uc(e) {
  return typeof e == "object" && e !== null ? Ja(e) : [];
}
function tk(e) {
  return e.sort((t, n) => xi(t) - xi(n));
}
function nk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return tk(Array.from(/* @__PURE__ */ new Set([
    ...uc(e),
    ...uc(t),
    ...o !== void 0 ? [] : uc(n)
  ])));
}
function ok({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Vd({
    "--sg-spacing-x": qt(Ar(e)),
    "--sg-spacing-y": qt(Ar(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Fg(o) } : { "--sg-cols": Ar(n)?.toString() }
  }), d = nk({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = qt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = qt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(Bd, {
    styles: c,
    container: p,
    selector: s
  });
}
var _g = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const rk = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Un = be((e) => {
  const t = ie("SimpleGrid", rk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: m, autoRows: g, attributes: y, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: _g,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = qh(), S = h !== void 0 ? m || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ok, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": S
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ek, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": S
  })] });
});
Un.classes = _g;
Un.displayName = "@mantine/core/SimpleGrid";
const [sk, ak] = ro("Table component was not found in the tree");
var va = {
  table: "m_b23fa0ef",
  th: "m_4e7aa4f3",
  tr: "m_4e7aa4fd",
  td: "m_4e7aa4ef",
  tbody: "m_b2404537",
  thead: "m_b242d975",
  caption: "m_9e5a3ac7",
  scrollContainer: "m_a100c15",
  scrollContainerInner: "m_62259741"
};
function ik(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function fr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = ie(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, p = ak();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...ik(p, t),
      ...p.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...u
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = va, o;
}
const _c = fr("th", { columnBorder: !0 }), Bg = fr("td", { columnBorder: !0 }), oi = fr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Vg = fr("thead", { stickyHeader: !0 }), Hg = fr("tbody"), qg = fr("tfoot"), Ug = fr("caption", { captionSide: !0 }), lk = { type: "scrollarea" }, Wg = Ke((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Je(t),
  "--table-max-height": Je(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Il = be((e) => {
  const t = ie("TableScrollContainer", lk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: m, ...g } = t, y = _e({
    name: "TableScrollContainer",
    classes: va,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Wg,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: p === "scrollarea" ? Ln : "div",
    ...p === "scrollarea" ? u ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...y("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ l.jsx("div", {
      ...y("scrollContainerInner"),
      children: c
    })
  });
});
Il.classes = va;
Il.varsResolver = Wg;
Il.displayName = "@mantine/core/TableScrollContainer";
function vu({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Ug, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Vg, { children: /* @__PURE__ */ l.jsx(oi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(_c, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Hg, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(oi, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Bg, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(qg, { children: /* @__PURE__ */ l.jsx(oi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(_c, { children: t }, n)) }) })
  ] });
}
vu.displayName = "@mantine/core/TableDataRenderer";
const ck = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Kg = Ke((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": qt(o),
  "--table-vertical-spacing": qt(r),
  "--table-border-color": s ? yt(s, e) : void 0,
  "--table-striped-color": c && a ? yt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? yt(i, e) : void 0,
  "--table-sticky-header-offset": p ? Je(u) : void 0
} })), xt = be((e) => {
  const t = ie("Table", ck, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: S, data: k, children: N, stickyHeader: A, stickyHeaderOffset: O, mod: T, tabularNums: L, attributes: M, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: va,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "table",
    vars: i,
    varsResolver: Kg,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, D = u || "bottom", H = v.useMemo(() => ({
    getStyles: z,
    stickyHeader: A,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: y,
    withRowBorders: x,
    captionSide: D
  }), [
    z,
    A,
    _,
    g,
    y,
    x,
    D
  ]);
  return /* @__PURE__ */ l.jsx(sk, {
    value: H,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: L
      }, T],
      ...z("table"),
      ...B,
      children: N || !!k && /* @__PURE__ */ l.jsx(vu, { data: k })
    })
  });
});
xt.classes = va;
xt.varsResolver = Kg;
xt.displayName = "@mantine/core/Table";
xt.Td = Bg;
xt.Th = _c;
xt.Tr = oi;
xt.Thead = Vg;
xt.Tbody = Hg;
xt.Tfoot = qg;
xt.Caption = Ug;
xt.ScrollContainer = Il;
xt.DataRenderer = vu;
const [dk, yu] = ro("Tabs component was not found in the tree");
var ya = {
  root: "m_89d60db1",
  "list--default": "m_576c9d4",
  list: "m_89d33d6d",
  tab: "m_4ec4dce6",
  panel: "m_b0c91715",
  tabSection: "m_fc420b1f",
  tabLabel: "m_42bbd1ae",
  "tab--default": "m_539e827b",
  "list--outline": "m_6772fbd5",
  "tab--outline": "m_b59ab47c",
  "tab--pills": "m_c3381914"
};
const bu = be((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, p = yu();
  return /* @__PURE__ */ l.jsx(ae, {
    ...p.getStyles("list", {
      className: o,
      style: c,
      classNames: a,
      styles: i,
      props: t,
      variant: p.variant
    }),
    role: "tablist",
    variant: p.variant,
    mod: [{
      grow: r,
      orientation: p.orientation,
      placement: p.orientation === "vertical" && p.placement,
      inverted: p.inverted
    }, d],
    "aria-orientation": p.orientation,
    __vars: { "--tabs-justify": s },
    ...u,
    children: n
  });
});
bu.classes = ya;
bu.displayName = "@mantine/core/TabsList";
const wu = be((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, p = Vh(), h = yu();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = g && y && p !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : g || m ? n : null;
  return /* @__PURE__ */ l.jsx(ae, {
    ...h.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, m ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, c],
    role: "tabpanel",
    id: h.getPanelId(r),
    "aria-labelledby": h.getTabId(r),
    ...u,
    children: x
  });
});
wu.classes = ya;
wu.displayName = "@mantine/core/TabsPanel";
const xu = be((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: p, classNames: h, styles: m, vars: g, mod: y, tabIndex: x, ...w } = t, C = cr(), { dir: S } = Zi(), k = yu(), N = a === k.value, A = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, O = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Mn, {
    ...k.getStyles("tab", {
      className: n,
      style: p,
      variant: k.variant,
      ...O
    }),
    disabled: d,
    unstyled: k.unstyled,
    variant: k.variant,
    mod: [{
      active: N,
      disabled: d,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, y],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": N,
    tabIndex: x !== void 0 ? x : N || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: A,
    __vars: { "--tabs-color": u ? yt(u, C) : void 0 },
    onKeyDown: dh({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: S,
      onKeyDown: c
    }),
    ...w,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", O),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", O),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", O),
        "data-position": "right",
        children: r
      })
    ]
  });
});
xu.classes = ya;
xu.displayName = "@mantine/core/TabsTab";
const Xf = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", uk = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Gg = Ke((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Ot(t),
  "--tabs-color": yt(n, e),
  "--tabs-text-color": ua(o, e) ? ds({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), wt = be((e) => {
  const t = ie("Tabs", uk, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: m, inverted: g, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: S, unstyled: k, className: N, style: A, vars: O, autoContrast: T, mod: L, attributes: M, ...B } = t, z = ln(c), _ = v.useRef(/* @__PURE__ */ new Set()), D = Yx(), H = v.useCallback((P, $) => {
    const V = _.current;
    $ && !V.has(P) ? (V.add(P), D()) : !$ && V.has(P) && (V.delete(P), D());
  }, []), [F, R] = jt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), E = _e({
    name: "Tabs",
    props: t,
    classes: ya,
    className: N,
    style: A,
    classNames: C,
    styles: S,
    unstyled: k,
    attributes: M,
    vars: O,
    varsResolver: Gg
  });
  return /* @__PURE__ */ l.jsx(dk, {
    value: {
      placement: y,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: Ci(`${z}-tab`, Xf),
      getPanelId: Ci(`${z}-panel`, Xf),
      onChange: R,
      allowTabDeactivation: u,
      variant: p,
      color: h,
      radius: m,
      inverted: g,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: k,
      getStyles: E,
      mountedPanels: _,
      setMountedPanel: H
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      id: z,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && y
      }, L],
      ...E("root"),
      ...B,
      children: a
    })
  });
});
wt.classes = ya;
wt.varsResolver = Gg;
wt.displayName = "@mantine/core/Tabs";
wt.Tab = xu;
wt.Panel = wu;
wt.List = bu;
const Qe = be((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(Xt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
Qe.classes = Xt.classes;
Qe.displayName = "@mantine/core/TextInput";
function Us(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Us(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function Pi(e, t, n = []) {
  const o = Us(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Pi(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Yg(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Yg(n.children)) : t.push(n.value), t), []);
}
function Al(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Al(r.children, t, n);
    if (s.currentTreeChecked.length === r.children.length) {
      const a = s.currentTreeChecked.every((c) => c.checked), i = {
        checked: a,
        indeterminate: !a,
        value: r.value,
        hasChildren: !0
      };
      o.push(i), n.push(i);
    } else if (s.currentTreeChecked.length > 0) {
      const a = {
        checked: !1,
        indeterminate: !0,
        value: r.value,
        hasChildren: !0
      };
      o.push(a), n.push(a);
    }
  } else if (t.includes(r.value)) {
    const s = {
      checked: !0,
      indeterminate: !1,
      value: r.value,
      hasChildren: !1
    };
    o.push(s), n.push(s);
  }
  return {
    result: n,
    currentTreeChecked: o
  };
}
function fk(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Al(t, n).result.some((o) => o.value === e && o.checked);
}
const pk = Jh(fk);
function hk(e, t, n) {
  return n.length === 0 ? !1 : Al(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const mk = Jh(hk);
function Xg(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Xg(e, r.children, n, o);
  }), o;
}
function gk(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Pi(r, t))), Array.from(new Set(o));
}
function Jg(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Jg(n.children));
  return t;
}
function Zg({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, y] = v.useState([]), [x, w] = jt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, S] = jt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = jt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, O] = v.useState(null), T = v.useRef(/* @__PURE__ */ new Set()), L = v.useRef(/* @__PURE__ */ new Set()), [M, B] = v.useState([]), [z, _] = v.useState({}), D = v.useCallback((K) => {
    w(Xg(x, K, C)), N(gk(k, K, m)), y(K);
  }, [
    C,
    k,
    x,
    m
  ]), H = v.useCallback(async (K) => {
    if (h && !(T.current.has(K) || L.current.has(K))) {
      T.current.add(K), B(Array.from(T.current)), _((U) => {
        if (!(K in U)) return U;
        const Y = { ...U };
        return delete Y[K], Y;
      });
      try {
        await h(K), L.current.add(K);
      } catch (U) {
        const Y = U instanceof Error ? U : new Error(String(U));
        _((se) => ({
          ...se,
          [K]: Y
        }));
      } finally {
        T.current.delete(K), B(Array.from(T.current));
      }
    }
  }, [h]), F = v.useCallback((K) => {
    if (!h) return;
    const U = Us(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && H(K);
  }, [
    h,
    g,
    H
  ]), R = v.useCallback((K) => {
    const U = {
      ...x,
      [K]: !x[K]
    };
    U[K] ? c?.(K) : i?.(K), U[K] && F(K), w(U);
  }, [
    i,
    c,
    x,
    F
  ]), E = v.useCallback((K) => {
    x[K] !== !1 && i?.(K), w({
      ...x,
      [K]: !1
    });
  }, [i, x]), P = v.useCallback((K) => {
    x[K] !== !0 && c?.(K), F(K), w({
      ...x,
      [K]: !0
    });
  }, [
    c,
    x,
    F
  ]), $ = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !0, F(U);
    }), w(K);
  }, [x, F]), V = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [x]), I = v.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((U) => U !== K);
    O(K), S([...C, K]);
  }, [C]), q = v.useCallback((K) => {
    O(K), S(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = v.useCallback((K) => {
    A === K && O(null), S(C.filter((U) => U !== K));
  }, [C]), ee = v.useCallback(() => {
    S([]), O(null);
  }, []), oe = v.useCallback((K) => {
    if (m)
      k.includes(K) || N([...k, K]);
    else {
      const U = Pi(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    m
  ]), ce = v.useCallback((K) => {
    if (m) N(k.filter((U) => U !== K));
    else {
      const U = Pi(K, g);
      N(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    m
  ]), fe = v.useCallback(() => {
    N(m ? Jg(g) : Yg(g));
  }, [g, m]), Ee = v.useCallback(() => {
    N([]);
  }, []), re = v.useCallback(() => m ? k.map((K) => {
    const U = Us(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : Al(g, k).result, [
    m,
    k,
    g
  ]), G = v.useCallback((K) => m ? k.includes(K) : pk(K, g, k), [
    m,
    k,
    g
  ]), le = v.useCallback((K) => m ? !1 : mk(K, g, k), [
    m,
    k,
    g
  ]), me = v.useCallback((K) => M.includes(K), [M]), ve = v.useCallback((K) => z[K] || null, [z]), te = v.useCallback((K) => {
    L.current.delete(K), _((U) => {
      if (!(K in U)) return U;
      const Y = { ...U };
      return delete Y[K], Y;
    });
  }, []);
  return v.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: C,
    checkedState: k,
    anchorNode: A,
    initialize: D,
    toggleExpanded: R,
    collapse: E,
    expand: P,
    expandAllNodes: $,
    collapseAllNodes: V,
    setExpandedState: w,
    checkNode: oe,
    uncheckNode: ce,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: N,
    toggleSelected: I,
    select: q,
    deselect: X,
    clearSelected: ee,
    setSelectedState: S,
    getCheckedNodes: re,
    isNodeChecked: G,
    isNodeIndeterminate: le,
    isNodeLoading: me,
    getNodeLoadError: ve,
    loadNode: H,
    invalidateNode: te
  }), [
    m,
    a,
    x,
    C,
    k,
    A,
    D,
    R,
    E,
    P,
    $,
    V,
    w,
    oe,
    ce,
    fe,
    Ee,
    N,
    I,
    q,
    X,
    ee,
    S,
    re,
    G,
    le,
    me,
    ve,
    H,
    te
  ]);
}
function vk(e, t, n) {
  const o = Us(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function yk(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const bk = {
  elementProps: {},
  dragHandleProps: void 0
};
function wk({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = v.useState(!1);
  return v.useEffect(() => {
    if (!i || !c) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (y) => {
        if (i && !c) return;
        y.stopPropagation(), y.dataTransfer.effectAllowed = "move", y.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = y.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (y) => {
        const x = s.current.draggedValue;
        if (!x || x === e || vk(o, x, e)) return;
        const w = y.currentTarget, C = yk(y, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: C
        })) {
          const k = s.current.currentDropTarget;
          k && k !== w && k.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        y.preventDefault(), y.stopPropagation(), y.dataTransfer.dropEffect = "move";
        const S = s.current.currentDropTarget;
        S && S !== w && S.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
      },
      onDragLeave: (y) => {
        const x = y.currentTarget, w = y.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (y) => {
        y.preventDefault(), y.stopPropagation();
        const x = y.currentTarget, w = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const C = s.current.draggedValue;
        if (C && w && C !== e) {
          const S = {
            draggedNode: C,
            targetNode: e,
            position: w
          };
          (!a || a(S)) && r(S);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (y) => {
        const x = y.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : bk;
}
function Jf(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function xk(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Su({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const S = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, A = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, M = (e.children || []).map((E) => /* @__PURE__ */ l.jsx(Su, {
    node: E,
    flatValues: d,
    getStyles: t,
    rootIndex: void 0,
    level: i + 1,
    controller: o,
    expandOnClick: r,
    isSubtree: !0,
    renderNode: c,
    selectOnClick: s,
    allowRangeSelection: u,
    expandOnSpace: p,
    checkOnSpace: h,
    keepMounted: m,
    onDragDrop: g,
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, E.value)), { elementProps: B, dragHandleProps: z } = wk({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: L,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: x
  }), _ = (E) => {
    if (E.nativeEvent.code === "ArrowRight")
      if (E.stopPropagation(), E.preventDefault(), L) {
        const P = E.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (E.nativeEvent.code === "ArrowLeft") {
      if (E.stopPropagation(), E.preventDefault(), L && A) o.collapse(e.value);
      else if (a) {
        const P = df(E.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (E.nativeEvent.code === "ArrowDown" || E.nativeEvent.code === "ArrowUp") {
      const P = df(E.currentTarget, "[data-tree-root]");
      if (!P) return;
      E.stopPropagation(), E.preventDefault();
      const $ = Array.from(P.querySelectorAll("[role=treeitem]")).filter((X) => xk(X, P)), V = $.indexOf(E.currentTarget);
      if (V === -1) return;
      const I = E.nativeEvent.code === "ArrowDown" ? V + 1 : V - 1, q = $[I];
      if (q?.setAttribute("data-focus-ring", "true"), q?.focus(), E.shiftKey) {
        const X = $[I];
        X && o.setSelectedState(Jf(o.anchorNode, X.dataset.value, d));
      }
    }
    E.nativeEvent.code === "Space" && (p && (E.stopPropagation(), E.preventDefault(), o.toggleExpanded(e.value)), h && (E.stopPropagation(), E.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (E) => {
    E.stopPropagation(), u && E.shiftKey && o.anchorNode ? (o.setSelectedState(Jf(o.anchorNode, e.value, d)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, H = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: D,
    "data-selected": H || void 0,
    "data-value": e.value,
    ...B
  }, R = L && O && M.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": H,
    "data-value": e.value,
    "data-selected": H || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
    onBlur: (E) => {
      E.currentTarget.contains(E.relatedTarget) || E.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: S,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: H,
        isRoot: i === 1,
        tree: o,
        expanded: L,
        hasChildren: A,
        isLoading: O,
        loadError: T,
        elementProps: F,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...F,
        children: e.label
      }),
      R && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Wh, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && M.length > 0 ? /* @__PURE__ */ l.jsx(v.Activity, {
        mode: L ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(ae, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: M
        })
      }) : L && M.length > 0 && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: M
      })
    ]
  });
}
Su.displayName = "@mantine/core/TreeNode";
var Qg = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function ev(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...ev(n.children)), t), []);
}
const Sk = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, tv = Ke((e, { levelOffset: t }) => ({ root: { "--level-offset": qt(t) } })), Ll = be((e) => {
  const t = ie("Tree", Sk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: S, allowDrop: k, withDragHandle: N, withLines: A, attributes: O, ref: T, ...L } = t, M = Zg(), B = u || M, z = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Qg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: tv
  }), D = Jb(() => m && B.clearSelected()), H = st(T, D), F = v.useMemo(() => ev(c), [c]);
  v.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const R = c.map((E, P) => /* @__PURE__ */ l.jsx(Su, {
    node: E,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: p,
    flatValues: F,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: S,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: z,
    data: c
  }, E.value));
  return /* @__PURE__ */ l.jsx(ae, {
    component: "ul",
    ref: H,
    ..._("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": B.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: R
  });
});
Ll.displayName = "@mantine/core/Tree";
Ll.classes = Qg;
Ll.varsResolver = tv;
function jk(e) {
  switch (e) {
    case "batch":
      return "batchApplied";
    case "undo":
      return "undone";
    case "redo":
      return "redone";
    default:
      return "applied";
  }
}
function nv(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function ov(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, p = jk(u);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: u,
    kind: p,
    ...nv(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function kk(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function Ck(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function Ek(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = ov(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function Nk(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => ov(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: m, kind: g, recordedAt: y, operation: x, outcome: w } = u, C = a.get(p), S = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: m,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...nv(w ?? C, r),
        canUndo: S && o.sequence === void 0 ? void 0 : S && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function Pk(e) {
  let t = null, n, o, r, s = 0, a = !1;
  function i() {
    window.clearTimeout(r), s = 0, o !== void 0 && (window.clearInterval(o), o = void 0, e.polling(!1));
  }
  function c() {
    window.clearTimeout(r), s++, s >= 3 && o === void 0 && (e.polling(!0), o = window.setInterval(e.poll, 1500), e.poll()), (!t || t.readyState === EventSource.CLOSED) && (window.clearTimeout(n), n = window.setTimeout(d, o === void 0 ? 1e3 : 5e3));
  }
  function d() {
    if (a) return;
    try {
      t = new EventSource("/api/events");
    } catch {
      c();
      return;
    }
    const u = t;
    u.onopen = () => {
      u === t && (window.clearTimeout(r), r = window.setTimeout(i, 3e3));
    }, u.onerror = () => {
      u === t && c();
    }, u.onmessage = ({ data: p }) => {
      if (u !== t) return;
      let h;
      try {
        h = JSON.parse(p);
      } catch {
        return;
      }
      switch (h?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          i(), e.receive(h);
      }
    };
  }
  return d(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function Zf(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function rv(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Zf(e.executable)}`,
    `args = [${t.map(Zf).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function sv(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function Tk({
  host: e,
  controller: t
}) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState(!1), a = v.useRef(e);
  a.current = e, v.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : rv(n);
  return /* @__PURE__ */ l.jsxs(
    dt,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => s(!1),
      title: f("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ l.jsx(wo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Sf, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: f("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "md", children: f("agents.introConfig") }),
        /* @__PURE__ */ l.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          f("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "assemblash token show" }),
          " ",
          f("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "Authorization: Bearer <token>" }),
          f("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ l.jsx(pe, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(pe, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(wo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Sf, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ne,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  sv(c.text).then(
                    () => a.current.say(f("agents.copied", { title: c.title })),
                    (d) => a.current.say(
                      f("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  f("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(wo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ne, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function Mk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ l.jsx(Tk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await gi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Te ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = rv(await gi()).find((i) => i.id === "json");
      await sv(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const av = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function iv(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Qf = "original", Oa = 90, ri = "raster", si = "canvas", ep = 25.4 / 72, za = 0.1, Rk = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], Ik = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], Ak = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function fc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * ep, x = o * ep;
    return {
      pageSize: t,
      pageWidthMm: y,
      pageHeightMm: x,
      artworkWidthMm: y,
      artworkHeightMm: x,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  }
  const [s, a] = Ak[t], i = r ? a : s, c = r ? s : a;
  if (n <= 0 || o <= 0)
    return {
      pageSize: t,
      pageWidthMm: i,
      pageHeightMm: c,
      artworkWidthMm: i,
      artworkHeightMm: c,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  const d = Math.min(i / n, c / o), u = n * d, p = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - p) / 2), g = h >= za || m >= za;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: g && h >= za ? h : 0,
    padYMm: g && m >= za ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function Lk(e) {
  return Math.round(e * 10) / 10;
}
const Dk = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function $k(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = Dk.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function tp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function Ok(e, t) {
  switch (e.format) {
    case "png":
    case "svg":
      return {};
    case "jpeg":
      return { format: "jpeg", quality: Math.round(e.quality) };
    case "webp":
      return { format: "webp" };
    case "pdf": {
      const n = {
        format: "pdf",
        pdfMode: e.pdfMode ?? ri,
        pageSize: e.pageSize ?? si
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function zk(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Zb(t, Re(n)),
      filename: `${o}.svg`
    };
  const s = iv(e);
  return { url: vi(t, o, s), filename: `${o}.${s}` };
}
const pc = [
  {
    id: "original",
    label: f("export.original"),
    detail: f("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: f("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: f("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: f("export.resolution8k"), detail: f("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
], Fk = 60;
function _k(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Qb(e),
    pages: e.pages.map((t, n) => ({
      id: t.pageId,
      number: n + 1,
      width: t.width,
      height: t.height,
      version: t.version,
      bleed: t.bleed === !0
    }))
  };
}
function Bk(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, u] = c.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || u < 1) return n("notANumber", a.trim());
    if (d > u) return n("reversed", a.trim());
    o.push([d, u]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, i] of o)
    for (let c = a; c <= i; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, i) => a - i) };
}
function Fa(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function np(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function Vk(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function Hk(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function qk(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function op(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function _a(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function Uk(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function lv(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, Fk - 1 - n);
}
function Wk(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = lv(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function Kk(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const Gk = 144;
function Yk(e, t) {
  switch (e.kind) {
    case "empty":
      return f("export.rangeEmpty");
    case "notANumber":
      return f("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return f("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return f("export.rangeOutOfRange", { value: e.value, count: ge(t) });
  }
}
function Xk({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(pa, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ne, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function Jk(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(Se, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      en,
      {
        component: "button",
        type: "button",
        "data-pages": r.id,
        role: "radio",
        "aria-checked": n === r.id,
        withBorder: !0,
        p: "xs",
        style: e.choiceStyle(n === r.id),
        onClick: () => e.onScope(r.id),
        children: /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(Se, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "export-range",
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? Yk(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ge("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: ge(r.number) }), a = Math.min(1, Gk / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Yo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            jn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: ge(r.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(r.id, i.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const Zk = {
  exportFormatNotSupported: "refusals.exportFormatNotSupported",
  exportQualityOutOfRange: "refusals.exportQualityOutOfRange",
  lossyWebpNotSupported: "refusals.lossyWebpNotSupported",
  exportQualityNotApplicable: "refusals.exportQualityNotApplicable",
  printNeedsPdf: "refusals.printNeedsPdf",
  pagesNeedPdf: "refusals.pagesNeedPdf",
  pdfModeNotSupported: "refusals.pdfModeNotSupported",
  pdfModeNeedsPdf: "refusals.pdfModeNeedsPdf",
  pageSizeNotSupported: "refusals.pageSizeNotSupported",
  pageSizeNeedsPdf: "refusals.pageSizeNeedsPdf",
  invalidPageSelection: "refusals.invalidPageSelection",
  colorSpaceNotSupported: "refusals.colorSpaceNotSupported",
  exportEncodingFailed: "refusals.exportEncodingFailed",
  pageDocumentMismatch: "refusals.pageDocumentMismatch",
  separateFilesNeedImage: "refusals.separateFilesNeedImage",
  pageListChanged: "refusals.pageListChanged",
  noSuchPage: "refusals.noSuchPage",
  exportReplaced: "refusals.exportReplaced",
  exportOutsideProject: "refusals.exportOutsideProject",
  exportOverProjectFile: "refusals.exportOverProjectFile",
  exportOverSpecialFile: "refusals.exportOverSpecialFile",
  invalidPageSetName: "refusals.invalidPageSetName",
  pageSetUnreadable: "refusals.pageSetUnreadable"
};
function rp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function co(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function sp(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function cv(e) {
  const t = Zk[e.code];
  if (t) return f(t);
  const n = rp(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: co(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: co(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => co(rp(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: co(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => co(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: co(n.set),
        project: co(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: co(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: sp(n.pages), limit: sp(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const Qk = 4294967295, eC = 65535, tC = 33, Bc = 30, Vc = 46, nC = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function oC(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = nC[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function rC(e) {
  return e.reduce(
    (t, n) => t + Bc + Vc + 2 * n.name.length + n.data.size,
    22
  );
}
async function sC(e) {
  if (rC(e) > Qk || e.length > eC)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = oC(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, tC, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(Bc));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(Vc));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += Bc + i.length + a.data.size, r += Vc + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const aC = 0.5;
function Ss(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? aC : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function iC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function hc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function lC(e) {
  return e < 1024 ? f("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function js(e) {
  return av.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function ap(e) {
  return e instanceof Te ? cv(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function At(e) {
  return ge(Lk(e));
}
function cC(e) {
  if (e.page !== null && e.reason !== null) {
    const t = ge(e.page);
    return e.project && e.layerId ? f("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? f("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? f("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : f("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function ks(e) {
  const t = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
  if (t === 0) return;
  const n = Array.from(
    e.currentTarget.querySelectorAll('[role="radio"]:not(:disabled)')
  );
  if (n.length < 2) return;
  const o = n.indexOf(e.target);
  if (o < 0) return;
  e.preventDefault();
  const r = n[(o + t + n.length) % n.length];
  r.focus(), r.click();
}
const ip = 3;
function dC({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: At(e.pageWidthMm),
    height: At(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : f("export.pagePreviewSize", {
    width: At(e.pageWidthMm),
    height: At(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: At(e.artworkWidthMm),
    height: At(e.artworkHeightMm),
    pad: At(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: At(e.artworkWidthMm),
    height: At(e.artworkHeightMm),
    pad: At(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(en, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(J, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function uC({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(Qf), [a, i] = v.useState(Oa), [c, d] = v.useState(!1), [u, p] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, y] = v.useState(null), [x, w] = v.useState(/* @__PURE__ */ new Set()), [C, S] = v.useState(""), [k, N] = v.useState(null), [A, O] = v.useState(ri), [T, L] = v.useState(si), [M, B] = v.useState("assemblash-export"), [z, _] = v.useState(null), [D, H] = v.useState([]), [F, R] = v.useState(null), [E, P] = v.useState(!1), [$, V] = v.useState(!1), [I, q] = v.useState(null), [X, ee] = v.useState(null);
  Ae();
  const oe = v.useRef(null), ce = v.useRef(0), fe = v.useRef(0), Ee = e.document(), re = e.pageSet(), G = n === "pdf", le = n === "svg" || G && A === "vector", me = pc.find((W) => W.id === r) ?? pc[0], ve = h.status === "ready" ? h.list : null, te = ve !== null && ve.pages.length > 1, K = Vk(u, G, re !== null), U = K === "set" && re !== null, Y = U || !ve ? null : te ? Hk(ve.pages, K === "set" ? "all" : K, g, x) : [...ve.pages], se = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Ne = se ? { canvas: { width: se.width, height: se.height } } : null, Oe = Y !== null && Uk(Y), xe = Y ? Y.some((W) => W.bleed) || !te && Ee !== null && tp(Ee) : Ee !== null && tp(Ee), ke = !G && Y !== null && Y.length > 1, at = G && Ne ? fc(Ne, T) : null, Be = te && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, je = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function Et(W) {
    const we = Y?.length ? Y : se ? [se] : [];
    return le ? 1 : op(we, W);
  }
  function ze() {
    oe.current && URL.revokeObjectURL(oe.current), oe.current = null, ee(null), R(null), _(null), H([]);
  }
  function et() {
    ce.current += 1, P(!1), ze();
  }
  async function Cn(W, we, Fe) {
    fe.current += 1;
    const On = fe.current;
    m({ status: "loading" });
    try {
      const Q = _k(await Pd(W));
      if (On !== fe.current) return;
      const de = Q?.pages ?? [], gt = e.document()?.id, Qt = de.find((qe) => qe.id === we) ?? de.find((qe) => qe.id === gt) ?? de[0] ?? null, De = qk(de, Fe);
      y(Qt?.id ?? null), w(De), S(Fa(np(de, De))), N(null), m({ status: "ready", list: Q });
    } catch (Q) {
      On === fe.current && m({ status: "failed", text: ap(Q) });
    }
  }
  function zt(W) {
    W !== K && (et(), p(W), W === "selected" && ve && x.size === 0 && g && un(/* @__PURE__ */ new Set([g])));
  }
  function un(W) {
    w(W), S(ve ? Fa(np(ve.pages, W)) : ""), N(null);
  }
  function Ft(W, we) {
    et();
    const Fe = new Set(x);
    we ? Fe.add(W) : Fe.delete(W), un(Fe);
  }
  function io(W) {
    if (et(), S(W), !ve) return;
    const we = Bk(W, ve.pages.length);
    N(we.ok ? null : we.problem), we.ok ? w(new Set(we.numbers.map((Fe) => ve.pages[Fe - 1].id))) : we.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function lo() {
    if (!se || !Ne) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && re)
      return A === "vector" ? f("export.pageSetVectorSummary", { count: ge(re.count), set: re.set }) : f("export.pageSetSummary", { count: ge(re.count), set: re.set });
    if (Be || Y && Y.length === 0) return f("export.noPages");
    if (ke && Y) {
      const De = Wk(hc(M), Y, iv(n)), qe = De.length > ip ? `${De.slice(0, ip - 1).join(", ")} … ${De.at(-1)}` : De.join(", ");
      return `${Ge("export.batchSummary", De.length, { format: js(n), pages: Fa(Y.map((Xe) => Xe.number)) })} ${qe}`;
    }
    const W = _a(se, Et(me.longEdge)), we = `${ge(W.width)} × ${ge(W.height)}`;
    if (n === "svg") return `${we} · ${f("export.svgSummary")}`;
    if (!G) return `${we} · ${f("export.imageSummary", { format: js(n) })}`;
    const Fe = fc(Ne, T), On = At(Fe.pageWidthMm), Q = At(Fe.pageHeightMm), de = A === "vector" ? f("export.vectorPdfSummary", { width: On, height: Q }) : f("export.rasterPdfSummary", { pixels: we, width: On, height: Q }), gt = Y ?? null;
    return gt ? `${te ? Ge("export.pdfPagesNumbered", gt.length, { pages: Fa(gt.map((De) => De.number)) }) : Ge("export.pdfPages", gt.length)} · ${de}` : de;
  }
  v.useEffect(() => {
    const W = () => {
      const we = e.document(), Fe = e.project();
      if (!we || !Fe) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      et(), B(hc(we.name ?? Fe)), o("png"), s(Qf), i(Oa), d(!1), p("auto"), O(ri), L(si), q(Fe), V(!0), Cn(Fe, we.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, oe.current && URL.revokeObjectURL(oe.current);
    };
  }, [t, e]);
  function it(W) {
    W !== n && (et(), o(W), W === "pdf" && s("original"));
  }
  async function Zt(W) {
    if (W.preventDefault(), E || je || !W.currentTarget.reportValidity()) return;
    const we = e.document();
    if (!I || !we || !se) return;
    if (e.project() !== I) {
      $n();
      return;
    }
    const Fe = Et(me.longEdge), On = _a(se, Fe), Q = js(n), de = hc(M);
    B(de);
    const gt = ke && Y ? lv(de, Y) : de, Qt = {
      ...Ok({
        format: n,
        quality: a,
        pageSet: U && re ? re.set : null,
        pdfMode: A,
        pageSize: T
      }),
      ...G && c && xe ? { print: !0 } : {},
      ...ve && Y ? Kk(ve, Y, G) : {}
    }, De = n === "svg" && !ve?.named;
    n === "svg" && (Qt.format = "svg");
    const qe = zk(n, I, we, gt, !De);
    et();
    const Xe = ce.current, Ue = () => Xe !== ce.current;
    P(!0), await e.guard(f("export.openButton"), async () => {
      if (!Ue())
        try {
          const Pe = De ? { path: "", ...On, bytes: 0 } : await ew(I, gt, Fe, Qt), Ye = Pe.files && Pe.files.length > 1 ? Pe.files : null, _t = Ye ? Ye.length : G && Pe.pages !== void 0 ? Pe.pages : null;
          if (_t !== null ? e.say(Ge("export.exportedCount", _t, { format: Q })) : De || e.say(f("export.exported", { width: ge(Pe.width), height: ge(Pe.height), format: Q })), Ue()) return;
          let fn, yr = qe.filename;
          if (Ye) {
            const br = [];
            for (const Zl of Ye) {
              const Aa = Zl.path.slice(Zl.path.lastIndexOf("/") + 1), af = Aa.lastIndexOf(".");
              if (br.push({ name: Aa, data: await yi(vi(I, Aa.slice(0, af), Aa.slice(af + 1)), Zl) }), Ue()) return;
            }
            fn = await sC(br), yr = `${gt}.zip`;
          } else
            fn = De ? await el(qe.url) : await yi(qe.url, Pe);
          if (Ue()) return;
          oe.current = URL.createObjectURL(fn), ee({ url: oe.current, filename: yr }), H($k(Pe.warnings).map((br) => (
            // Only a page set has pages of more than one project.
            U || br.project !== I ? br : { ...br, project: null }
          )));
          const Jl = lC(De || Ye ? fn.size : Pe.bytes);
          R(Ye ? Ge("export.readyFiles", Ye.length, { format: Q, size: Jl }) : _t !== null ? Ge("export.readyCount", _t, { format: Q, size: Jl }) : `${ge(Pe.width)} × ${ge(Pe.height)} ${f("export.ready", { format: Q, size: Jl })}`), De && e.say(f("export.exported", { width: ge(Pe.width), height: ge(Pe.height), format: Q }));
        } catch (Pe) {
          throw Ue() || (_({ code: Pe instanceof Te ? Pe.code : "unexpected", text: ap(Pe) }), Pe instanceof Te && (Pe.code === "pageListChanged" || Pe.code === "noSuchPage") && await Cn(I, g, x)), Pe;
        }
    }), Ue() || P(!1);
  }
  const Do = U && re ? re.count : Y?.length ?? 1, vr = E ? Do > 1 ? f("export.renderingPages", { count: ge(Do) }) : f("export.renderingSize", (() => {
    const W = se ? _a(se, Et(me.longEdge)) : { width: 0, height: 0 };
    return { width: ge(W.width), height: ge(W.height) };
  })()) : F ?? lo(), $o = te && ve ? [
    { id: "this", icon: "ph-file", label: f("export.pagesCurrent", { page: ge(ve.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ge("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: f("export.pagesThis") }];
  G && re && $o.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: ge(re.count), set: re.set }) });
  const $n = () => {
    fe.current += 1, V(!1), et();
  };
  return /* @__PURE__ */ l.jsx(dt, { id: "export-dialog", "data-state": $ ? "open" : "closed", opened: $, onClose: $n, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    Zt(W);
  }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, size: "lg", children: f("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "subtle", "aria-label": f("common.close"), onClick: $n, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", role: "group", "aria-label": f("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("export.presets") }),
        [
          ["png", "original", f("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", f("export.original")]
        ].map(([W, we, Fe]) => /* @__PURE__ */ l.jsxs(
          ne,
          {
            "data-preset": W + "-" + we,
            type: "button",
            size: "compact-xs",
            disabled: E,
            variant: "light",
            onClick: () => {
              it(W), s(we), i(Oa), d(!1), u === "set" && p("auto"), O(ri), L(si), et();
            },
            children: [
              js(W),
              " · ",
              Fe
            ]
          },
          W + we
        ))
      ] }),
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: ks, children: av.map((W) => /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: Ss(n === W.id), onClick: () => it(W.id), children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }),
    $ && h.status === "failed" && I ? /* @__PURE__ */ l.jsx(Xk, { text: h.text, retry: () => {
      et(), Cn(I, g ?? Ee?.id ?? null, x);
    } }) : null,
    $ && I && $o.length > 1 ? /* @__PURE__ */ l.jsx(
      Jk,
      {
        project: I,
        pages: ve?.pages ?? [],
        options: $o,
        scope: te || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: Be,
        choiceStyle: Ss,
        onKeyDown: ks,
        onScope: zt,
        onToggle: Ft,
        onRange: io
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: ks, children: Rk.map((W) => /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": A === W.id, withBorder: !0, p: "xs", style: Ss(A === W.id), onClick: () => {
        et(), O(W.id);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: f(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: ks, children: Ik.map((W) => {
        const we = Ne ? fc(Ne, W.id) : null;
        return /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: Ss(T === W.id), onClick: () => {
          et(), L(W.id);
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "xs", children: we ? f("export.pageSizeMm", { width: At(we.pageWidthMm), height: At(we.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      at && se ? /* @__PURE__ */ l.jsx(
        dC,
        {
          layout: at,
          page: se,
          note: Oe && Y ? f("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(pe, { id: "export-resolution-row", "aria-disabled": le, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(Se, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": le, grow: !0, onKeyDown: ks, children: pc.map((W) => {
        const we = se ? _a(se, op(Y?.length ? Y : [se], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(en, { component: "button", type: "button", "data-resolution": W.id, disabled: le, role: "radio", "aria-checked": r === W.id && !le, withBorder: !0, p: "xs", style: Ss(r === W.id && !le, le), onClick: () => {
          s(W.id), et();
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? f("export.original") : W.id === "8k" ? f("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", children: we ? `${ge(we.width)} × ${ge(we.height)}` : f(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(qr, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      et(), i(typeof W == "number" ? W : Number(W) || Oa);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ l.jsx(jn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (W) => {
      et(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(Qe, { id: "export-name", label: f("export.fileName"), value: M, onChange: (W) => {
      et(), B(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ l.jsx(en, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: Ge("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((W, we) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: cC(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${we}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ l.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: vr }),
      /* @__PURE__ */ l.jsxs(Se, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(ne, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          f("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(ne, { id: "export-cancel", type: "button", variant: "default", onClick: $n, children: f("common.cancel") }),
        /* @__PURE__ */ l.jsxs(ne, { id: "export-confirm", type: "submit", loading: E, disabled: je, value: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${E ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          E ? f("export.rendering") : f("export.confirm", { format: js(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function fC(e) {
  const t = iC("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ l.jsx(uC, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function lp(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function ju(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Dl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(ju), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function pC(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function dv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function mc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function hC(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = lp(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, m = 1 + p / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let x, w;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(T, g, y);
  } else
    x = i ? Math.max(h, g) : 1, w = c ? Math.max(m, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const L = a.some((B) => B.width * x < Math.min(1, B.width)), M = a.some((B) => B.height * w < Math.min(1, B.height));
    if (!L && !M) break;
    s.ratio ? x = w = mc(x) : (L && (x = mc(x)), M && (w = mc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, S = e.height * w, k = lp(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : c * (S - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - S / 2,
    width: C,
    height: S
  };
  if (t === 0 && (N.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, N.y = s.centre || c === 0 ? e.y + (e.height - S) / 2 : c > 0 ? e.y : e.y + e.height - S), !Object.values(N).every(Number.isFinite) || C <= 0 || S <= 0) return null;
  const A = N.width / e.width, O = N.height / e.height;
  return a.some((T) => {
    const L = T.width * A, M = T.height * O;
    return !Number.isFinite(L) || !Number.isFinite(M) || L < Math.min(1, T.width) || M < Math.min(1, T.height);
  }) ? null : N;
}
function mC(e, t) {
  const n = new Set(t), o = (e.layers ?? []).filter((a) => a.visible !== !1), r = o.findIndex((a) => n.has(a.id));
  if (r < 0 || o.slice(r).some((a) => !n.has(a.id))) return null;
  const s = o.slice(r);
  if (s.length !== n.size || s.some((a) => a.clip || (a.effects?.length ?? 0) > 0 || a.blendMode !== void 0 && a.blendMode !== "normal")) return null;
  for (const a of s) {
    if (a.type === "text")
      return null;
    if (a.type === "image") {
      if (a.fit !== "fill") return null;
    } else if (a.type === "shape") {
      const i = a.shape;
      if (a.stroke || typeof a.fill != "string" || typeof i != "object" || i === null || !("kind" in i) || i.kind !== "rect" || "cornerRadius" in i && i.cornerRadius !== 0) return null;
    } else return null;
  }
  return s;
}
function gC(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, A = e.type === "group" && (a < 0 || i < 0), O = [1, 0, 0, 1, u + (A ? 0 : c) - k, p + (A ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, y = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, S = [g, y, y, x, n.x + n.width / 2 - g * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return S.every(Number.isFinite) ? S : null;
}
class uv {
  job = null;
  waiting = null;
  lastDuration = 0;
  notBefore = 0;
  maxSpacing;
  now;
  onIdle;
  constructor(t = {}) {
    this.maxSpacing = t.maxSpacing ?? 400, this.now = t.now ?? (() => Date.now()), this.onIdle = t.onIdle;
  }
  /** The key of the request in flight or about to start, if any. */
  get pendingKey() {
    return this.waiting?.key ?? this.job?.key ?? null;
  }
  /**
   * Asks for `run`, unless the request with this key is already on its way.
   *
   * `run` receives the signal that cancels it. It owns its own errors: the
   * slot reports nothing, and a run that throws only frees the slot.
   */
  request(t, n) {
    if (this.waiting) {
      if (this.waiting.key === t) {
        this.waiting.run = n;
        return;
      }
      clearTimeout(this.waiting.timer), this.waiting = null;
    }
    if (this.job) {
      if (this.job.key === t) return;
      const r = Math.min(this.maxSpacing, this.lastDuration / 2);
      this.notBefore = Math.max(this.notBefore, this.job.startedAt + r), this.job.controller.abort(), this.job = null;
    }
    const o = this.notBefore - this.now();
    if (o > 4) {
      const r = setTimeout(() => {
        const s = this.waiting;
        this.waiting = null, s && this.start(s.key, s.run);
      }, o);
      this.waiting = { key: t, run: n, timer: r };
      return;
    }
    this.start(t, n);
  }
  /** Cancels the request in flight and the one about to start. */
  cancel() {
    const t = this.job !== null || this.waiting !== null;
    this.waiting && clearTimeout(this.waiting.timer), this.waiting = null, this.job?.controller.abort(), this.job = null, t && this.onIdle?.();
  }
  /** Drops a request that has not started. The one in flight continues. */
  clearWaiting() {
    this.waiting && (clearTimeout(this.waiting.timer), this.waiting = null, this.job || this.onIdle?.());
  }
  /** Resolves when the request in flight, if any, has finished. Never rejects. */
  idle() {
    return this.job?.done ?? Promise.resolve();
  }
  start(t, n) {
    const o = new AbortController(), r = { key: t, controller: o, startedAt: this.now(), done: Promise.resolve() };
    this.job = r;
    let s;
    try {
      s = n(o.signal);
    } catch (a) {
      s = Promise.reject(a);
    }
    r.done = s.then(
      () => {
        o.signal.aborted || (this.lastDuration = Math.max(0, this.now() - r.startedAt), this.notBefore = 0);
      },
      () => {
      }
    ).finally(() => {
      this.job === r && (this.job = null, this.waiting || this.onIdle?.());
    });
  }
}
function vC(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, u = new AbortController(), p = { signal: u.signal };
    let h;
    const m = () => {
      u.abort(), h?.remove(), r = null;
    };
    r = m;
    const g = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, y = (x) => {
      const w = Math.min(c.right, Math.max(c.left, x.clientX)), C = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, C),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, C)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !h && !g(x)) return;
      if (!i || !n()) return m();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const w = y(x);
      h.style.left = `${100 * (w.left - c.left) / c.width}%`, h.style.top = `${100 * (w.top - c.top) / c.height}%`, h.style.width = `${100 * (w.right - w.left) / c.width}%`, h.style.height = `${100 * (w.bottom - w.top) / c.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = y(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((S) => {
        const k = S.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((S) => S.dataset.id).filter((S) => !!S);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", m, p), window.addEventListener("blur", m, p), window.addEventListener("wheel", m, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...p, capture: !0 });
  }), () => r?.();
}
const gc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function yC({ commands: e, protectedLayer: t, presses: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": f("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (o) => n.down(o.nativeEvent),
      onKeyDown: (o) => n.down(o.nativeEvent),
      children: e.map((o) => {
        const r = t && (o.key === "context.lock" || o.key === "context.unlock"), s = f(r ? "layers.protectedMark" : o.key);
        return /* @__PURE__ */ l.jsx(ur, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          bn,
          {
            size: 30,
            variant: "subtle",
            color: o.key === "context.delete" ? "red" : "gray",
            "aria-label": s,
            "data-selection-action": o.key,
            "data-once": o.key === "context.delete" ? "" : void 0,
            disabled: o.disabled,
            onClick: (a) => n.click(a.nativeEvent),
            children: /* @__PURE__ */ l.jsx("i", { className: `ph ${r ? "ph-shield-check" : o.icon}`, "aria-hidden": "true" })
          }
        ) }, o.key);
      })
    }
  );
}
function bC(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), p = n(), h = u.left + p.left, m = u.left + t.clientWidth - p.right, g = u.top + p.top, y = u.top + t.clientHeight - p.bottom, { width: x, height: w } = d.getBoundingClientRect(), C = c.top - w - 46, S = c.bottom + 14, k = C >= g ? C : S;
    if (c.right <= h || c.left >= m || c.bottom <= g || c.top >= y || x > m - h || k + w > y) {
      e.hidden = !0;
      return;
    }
    const N = Math.max(h, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(N - u.left)}px`, e.style.top = `${Math.round(k - u.top)}px`;
  }, a = () => {
    o.held() || r || !e.firstElementChild || (e.style.pointerEvents = "none", r = requestAnimationFrame(s));
  };
  t.addEventListener("scroll", a, { passive: !0 }), window.addEventListener("resize", a);
  let i;
  return {
    reposition: a,
    set(c, d) {
      if (!c.length) {
        e.hidden = !0, i?.(), i = void 0;
        return;
      }
      const u = c.filter((p) => p.kind === "item" && gc.includes(p.key));
      u.sort((p, h) => gc.indexOf(p.key) - gc.indexOf(h.key)), i = He("selection-tools", e, /* @__PURE__ */ l.jsx(yC, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function wC(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  let r = null;
  const s = (m) => {
    r = m, requestAnimationFrame(() => {
      r = null;
    });
  }, a = () => [...o.values()].some((m) => m.held), i = (m) => {
    const g = a();
    m(), g && !a() && n();
  }, c = (m) => i(() => o.delete(m)), d = () => i(() => {
    for (const [m, g] of o) g.up && o.delete(m);
  }), u = (m, g, y) => {
    g.up = !0, y || requestAnimationFrame(() => {
      o.get(m) === g && c(m);
    });
  }, p = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, g) => {
    o.set(m, { button: g, command: t(g), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (m) => {
    r = null, d(), c(m.pointerId);
  }, !0), window.addEventListener("pointerup", (m) => {
    const g = o.get(m.pointerId);
    g && (g.button.contains(document.elementFromPoint(m.clientX, m.clientY)) ? u(m.pointerId, g, m.pointerType !== "mouse") : c(m.pointerId));
  }, !0), window.addEventListener("pointercancel", (m) => c(m.pointerId), !0), window.addEventListener("pointermove", (m) => {
    m.pointerType === "mouse" && m.buttons === 0 && c(m.pointerId);
  }, !0), window.addEventListener("keydown", (m) => {
    const g = p(m);
    r = null, !m.repeat && (d(), g && c(g));
  }, !0), window.addEventListener("keyup", (m) => {
    const g = p(m);
    if (g === "Enter" && c(g), g !== "Space") return;
    const y = e(m.target), x = o.get(g);
    y ? s(g) : r = null, x && x.button === y ? u(g, x, !1) : c(g);
  }, !0), window.addEventListener("blur", () => i(() => {
    for (const m of o.values()) m.held = !1;
  })), {
    /** For `pointerdown` and `keydown` on the buttons. */
    down(m) {
      const g = e(m.target);
      if (!g) return;
      if (m instanceof PointerEvent) {
        m.button === 0 && h(m.pointerId, g);
        return;
      }
      const y = p(m);
      y === "Enter" && s(y), y && !m.repeat && h(y, g);
    },
    click(m) {
      const g = e(m.target);
      if (!g) return;
      if (!m.isTrusted) {
        t(g)?.run();
        return;
      }
      const y = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = y === null && m.detail > 0 ? [...o].filter(([S, k]) => typeof S == "number" && k.button === g).at(-1)?.[0] : void 0, w = y ?? x ?? r;
      if (r = null, w === null) {
        t(g)?.run();
        return;
      }
      const C = o.get(w);
      if (C)
        try {
          C.button === g && C.command?.run();
        } finally {
          c(w);
        }
    },
    held: a,
    commands: () => [...o.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const xC = 0.1, SC = 8, jC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], kC = 2048, CC = 4096, EC = 32;
function Ti(e) {
  return Number.isFinite(e) ? Math.min(SC, Math.max(xC, e)) : 1;
}
function fv(e, t, n = kC) {
  const o = Math.max(e.width, e.height), r = jC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function pv(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function hv(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const o = Math.max(t.left, n.left), r = Math.max(t.top, n.top), s = Math.min(t.left + t.width, n.left + n.width), a = Math.min(t.top + t.height, n.top + n.height);
  if (s <= o || a <= r) return null;
  const i = e.width / t.width, c = e.height / t.height;
  return {
    x: (o - t.left) * i,
    y: (r - t.top) * c,
    width: (s - o) * i,
    height: (a - r) * c
  };
}
function mv(e, t, n, o = 0, r = CC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, EC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (y, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const S = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + x) * s - 1e-9)));
    if (k <= S) return null;
    const N = Math.max(0, Math.floor((r - (k - S)) / 2)), A = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, S - A), to: Math.min(C, k + A) };
  }, u = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!u || !p) return null;
  const h = (y, x, w) => {
    const C = y / s;
    let S = (x - y) / s;
    for (let k = 0; k < 8 && C + S > w; k += 1) S *= 1 - 2 ** -52;
    return C + S > w && (S = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: S };
  }, m = h(u.from, u.to, e.width), g = h(p.from, p.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
    h: g.length,
    scale: s,
    pixels: {
      x: u.from,
      y: p.from,
      width: u.to - u.from,
      height: p.to - p.from
    }
  };
}
function gv(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function ku(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function vv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const m = Math.max(0, u - p - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + p;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function NC(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function PC(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function TC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function cp(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const MC = "Aa Bb 0123", Sr = /* @__PURE__ */ new Map(), Hc = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ new WeakSet();
function RC(e) {
  let t = Sr.get(e);
  if (!t && (t = el(e).catch((n) => {
    throw Sr.delete(e), n;
  }), Sr.set(e, t), Sr.size > 64)) {
    const n = Sr.keys().next().value;
    n && Sr.delete(n);
  }
  return t;
}
function Uc(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Hc.get(t);
    n && URL.revokeObjectURL(n), Hc.delete(t), qc.add(t), t.removeAttribute("src");
  }
}
function IC(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), RC(t).then((a) => {
    if (!r.isConnected || qc.has(r)) return;
    const i = URL.createObjectURL(a);
    Hc.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || qc.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function AC(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function yv(e, t, n = MC) {
  IC(e, Mc(t, n), "fonts.previewUnavailable");
}
function bv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let LC = 0;
function DC({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(wv, { host: e, actions: s, onCommit: r }) });
}
let $C = 0;
function OC(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function zC({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = v.useRef(null);
  return v.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && yv(i, t), () => Uc(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ie.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function wv({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, u] = v.useState(-1), p = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++$C}`, []), g = su({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), x = o.trim().toLowerCase(), w = x ? y.families.filter((T) => T.toLowerCase().includes(x)) : y.families, C = v.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), S = v.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), p.current?.blur(), t(T);
  }, [C, t]), k = v.useCallback(() => {
    C();
    const T = p.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const L = OC(T, e.store());
    if (!L) {
      a(!0);
      return;
    }
    h.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), N = v.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), A = v.useCallback((T) => {
    p.current = T, T && (T.onfocus = () => qn.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      qn.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = (L) => qn.flushSync(() => O(L)));
  }, [n, k, N, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && u((L) => {
        const M = T.key === "ArrowDown" ? 1 : -1;
        return (L + M + w.length) % w.length;
      });
      return;
    }
    if (T.key === "Enter" && g.dropdownOpened && d >= 0) {
      const L = w[d];
      L && (T.preventDefault(), S(L));
      return;
    }
    T.key === "Escape" && g.dropdownOpened && (T.preventDefault(), T.stopPropagation(), C());
  }
  return v.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${m}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, m]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Ie,
      {
        store: g,
        onOptionSubmit: S,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ l.jsx(Ie.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            Qe,
            {
              ref: A,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? f("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (T) => {
                r(T.currentTarget.value), a(!1), u(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Ie.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ie.Options, { id: m, role: "listbox", children: [
                  w.map((T, L) => {
                    const M = bv(T, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      zC,
                      {
                        id: `${m}-${L}`,
                        family: T,
                        face: AC(M),
                        active: L === d,
                        selected: L === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), S(T);
                        }
                      },
                      T
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx(Ie.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: f("fonts.notInstalled") })
  ] });
}
function FC(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++LC}`,
    n,
    /* @__PURE__ */ l.jsx(wv, { host: e, onCommit: t, actions: o })
  );
  return {
    root: n,
    setFamily: (s) => {
      o.initialFamily = s, o.setFamily?.(s);
    },
    setDisabled: (s) => {
      o.initialDisabled = s, o.setDisabled?.(s);
    },
    destroy: r
  };
}
const dp = "Aa Bb 0123";
function Cs(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Eo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function up(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const jr = /* @__PURE__ */ new Map();
function _C(e) {
  let t = jr.get(e);
  if (!t && (t = el(e).catch((n) => {
    throw jr.delete(e), n;
  }), jr.set(e, t), jr.size > 64)) {
    const n = jr.keys().next().value;
    n && jr.delete(n);
  }
  return t;
}
function fp({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), _C(e).then((d) => {
      i && (c = URL.createObjectURL(d), r(c));
    }).catch(() => {
      i && a(!0);
    }), () => {
      i = !1, c && URL.revokeObjectURL(c);
    };
  }, [e, n]), /* @__PURE__ */ l.jsxs("span", { className: "font-specimen", children: [
    /* @__PURE__ */ l.jsx(
      "img",
      {
        className: "font-specimen-image",
        "data-font-specimen": "",
        src: o || void 0,
        alt: "",
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", hidden: !s, children: f(t) })
  ] });
}
function BC({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(dp), [c, d] = v.useState(dp), [u, p] = v.useState([]), [h, m] = v.useState(null), [g, y] = v.useState(null), [x, w] = v.useState(!1), [C, S] = v.useState(""), [k, N] = v.useState(!1), [A, O] = v.useState(0), [T, L] = v.useState(null), M = Ae(), [B, z] = v.useState(!1), _ = v.useRef(n), D = v.useRef(null), H = v.useRef(null), F = v.useRef(void 0);
  _.current = n;
  const R = v.useCallback((G, le) => {
    _.current = G, o(G), s(le), e.fontsChanged({ families: G, faces: le });
  }, [e]), E = v.useCallback(async () => {
    const G = await tw();
    R([...G.families], [...G.faces]);
  }, [R]);
  v.useLayoutEffect(() => (t.reload = E, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, E]);
  const P = v.useRef(null), $ = v.useCallback(() => (P.current ??= yh().then((G) => (m(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  v.useEffect(() => {
    $().catch(() => m(null));
  }, [$]);
  const V = v.useCallback(async () => {
    try {
      const G = await $(), le = G.packs.default ?? [], me = G.families.filter((ve) => le.includes(ve.family)).reduce((ve, te) => ve + te.bytes, 0);
      S(le.length ? f("fonts.defaultPackDescription", { names: Cs(le), bytes: up(me) }) : f("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      S(G instanceof Te ? f("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : f("fonts.packDescribeError")), N(!0);
    }
  }, [$]);
  v.useEffect(() => {
    n.length || V();
  }, [n.length, V, M]), v.useEffect(() => {
    if (!B || g) return;
    let G = !0;
    return nw().then((le) => {
      G && y(le);
    }).catch(() => {
      G && y({});
    }), () => {
      G = !1;
    };
  }, [B, g]);
  const I = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), q = v.useCallback(async () => {
    await e.guard(f("fonts.installFonts"), async () => {
      w(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const G = await uf("default");
        await E(), await I(), e.say(f("fonts.installedFamilies", { names: Cs(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, I, E]), X = x || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    ow({
      description: C,
      error: k,
      disabled: X,
      installing: x,
      install: q
    });
  }, [C, k, X, x, q]), !B) return null;
  const ee = (G) => {
    e.guard(f("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await uf(G), await E(), await I(), e.say(f("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((le) => le + 1);
      }
    });
  }, oe = (G) => {
    const le = [...G ?? []];
    H.current && (H.current.value = ""), le.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let me = 0;
      const ve = [];
      for (const K of le)
        try {
          const U = await sw(K);
          me += 1;
          const Y = [...new Set(U.imported.map((se) => se.family))];
          ve.push(Y.length ? `${K.name} → ${Cs(Y)}` : f("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ve.push(U instanceof Te ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      p(ve), await E(), me && await I();
      const te = le.length - me;
      me ? e.say(Ge("fonts.importResult", me, {
        refused: te ? Ge("fonts.refusedCount", te) : ""
      })) : e.say(f("fonts.noneImported", { refused: Ge("fonts.refusedCount", te) }), "error");
    });
  }, ce = (G) => {
    window.confirm(f("fonts.confirmRemove", { family: G })) && e.guard(f("fonts.removeAction", { family: G }), async () => {
      p([]);
      const le = await rw(G);
      p([Ge("fonts.removedFiles", le.removed, { family: G })]), await E(), await I(), e.say(f("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const le = G.trim();
      !le || [...le].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(le);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], re = n.length === 0;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !re, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        ne,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: X,
          onClick: () => {
            q();
          },
          children: /* @__PURE__ */ l.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(J, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        className: "font-sample-field",
        ref: (G) => {
          G && (G.oninput = () => fe(G.value));
        },
        "data-testid": "font-sample",
        label: f("fonts.customSample"),
        "aria-label": f("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: re,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: re, children: n.map((G) => {
      const le = r.filter((te) => te.family === G), me = le.map(
        (te) => `${te.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(te.weight)}`
      ).join(", "), ve = le.find((te) => te.weight === 400 && te.style === "normal") ?? le.find((te) => te.style === "normal") ?? le[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ l.jsxs(Se, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: G }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Ge("fonts.faceCount", le.length, { described: me }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            ne,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": G,
              "data-testid": `remove-font-${G}`,
              "aria-label": f("fonts.removeFamily", { family: G }),
              onClick: () => ce(G),
              children: f("fonts.removeButton")
            }
          )
        ] }),
        ve ? /* @__PURE__ */ l.jsx(
          fp,
          {
            url: Mc(ve, a),
            unavailable: "fonts.previewUnavailable",
            generation: A + M
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ l.jsx(
      $e,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ee.length === 0,
        value: T,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs($e.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx($e.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx(pe, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ee.map((G) => {
            const le = h?.packs[G] ?? [], me = le.filter((te) => !n.includes(te)), ve = h?.families.filter((te) => me.includes(te.family)).reduce((te, K) => te + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              ne,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: me.length === 0,
                onClick: () => ee(G),
                children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: f("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", children: me.length ? f("fonts.namedPackDownload", { names: Cs(le), bytes: up(ve) }) : f("fonts.namedPackInstalled", { names: Cs(le) }) }),
                  /* @__PURE__ */ l.jsx(Se, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: le.map((te) => {
                    const K = r.filter((se) => se.family === te).find((se) => se.weight === 400 && se.style === "normal") ?? r.find((se) => se.family === te), U = g?.[te], Y = K ? Mc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: te }),
                      Y ? /* @__PURE__ */ l.jsx(
                        fp,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + M
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.cataloguePreviewUnavailable") }) : null
                    ] }, te);
                  }) })
                ] })
              },
              G
            );
          }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => H.current?.click(),
        children: f("fonts.importFile")
      }
    ),
    /* @__PURE__ */ l.jsx(
      "input",
      {
        id: "font-file",
        ref: H,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (G) => oe(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((G, le) => /* @__PURE__ */ l.jsx("p", { children: G }, `${le}-${G}`)) })
  ] });
}
function VC(e, t) {
  t.replaceChildren();
  const n = {
    reload: async () => {
    },
    focusInstall: () => {
    },
    hasFamilies: () => !1,
    setVisible: () => {
    }
  };
  return He("font-manager", t, /* @__PURE__ */ l.jsx(BC, { host: e, controller: n })), n;
}
class HC {
  pending = [];
  running = null;
  runningFate = { failed: !1 };
  /**
   * Observers for page chrome: busy indicators, instrumentation. Called on
   * every state change and every settlement; must not throw.
   */
  onActiveChange = null;
  onSettled = null;
  /** Whether an action is running or waiting, i.e. work is outstanding. */
  get active() {
    return this.running !== null || this.pending.length > 0;
  }
  /** Whether an action that can change something is running or waiting. */
  get writing() {
    return !!(this.running && !this.running.reads) || this.pending.some(({ action: t }) => !t.reads);
  }
  /**
   * The newest writing action that is not settled, or `null`. An undo right
   * behind an edit is for that edit: when it fails, there is nothing to undo.
   */
  get lastWrite() {
    return this.pending.filter(({ action: n }) => !n.reads).at(-1)?.fate ?? (this.running && !this.running.reads ? this.runningFate : null);
  }
  /** How many actions are waiting. Exposed for diagnostics, not decisions. */
  get size() {
    return this.pending.length;
  }
  /** Use the same queue without coalescing or treating refusal as success. */
  async outcome(t, n, o = {}) {
    let r;
    return await this.enqueue({
      label: t,
      coalesceKey: null,
      background: o.background ?? !1,
      reads: o.reads ?? o.background ?? !1,
      run: async () => {
        r = { status: "applied", value: await n() };
      },
      onError: (s) => {
        r = { status: "refused", error: s };
      }
    }), r;
  }
  /**
   * Queues an action. The returned promise settles when the action has run
   * (or failed), or when a newer same-key action superseded it. It never
   * rejects: failures are the caller's `onError` business, so that callers
   * chaining `.finally(...)` — tearing down a drag preview, say — are never
   * handed an unhandled rejection.
   */
  enqueue(t) {
    return new Promise((n) => {
      const o = { resolve: n };
      if (t.coalesceKey !== null) {
        const r = this.pending.length - 1, s = this.pending[r];
        if (s && s.action.coalesceKey === t.coalesceKey) {
          this.pending.splice(r, 1);
          try {
            s.action.onSuperseded?.();
          } catch {
          }
          s.settled.resolve(), this.emitSettled(s.action.label, !1, !0, s.queuedAt, null);
        }
      }
      this.pending.push({
        action: t,
        fate: { failed: !1 },
        settled: o,
        queuedAt: performance.now()
      }), this.running ? this.emitActive() : this.pump();
    });
  }
  async pump() {
    this.running = this.pending[0]?.action ?? null, this.runningFate = this.pending[0]?.fate ?? this.runningFate, this.emitActive();
    try {
      for (; ; ) {
        const t = this.pending.shift();
        if (!t) break;
        this.running = t.action, this.runningFate = t.fate;
        const n = performance.now();
        try {
          await t.action.run(), t.settled.resolve(), this.emitSettled(t.action.label, !0, !1, t.queuedAt, n);
        } catch (o) {
          t.fate.failed = !0;
          try {
            t.action.onError?.(o);
          } catch {
          }
          t.settled.resolve(), this.emitSettled(t.action.label, !1, !1, t.queuedAt, n);
        }
      }
    } finally {
      this.running = null, this.emitActive();
    }
  }
  emitActive() {
    try {
      this.onActiveChange?.(this.active, this.pending.at(-1)?.action.background ?? !1);
    } catch {
    }
  }
  emitSettled(t, n, o, r, s) {
    try {
      this.onSettled?.({
        label: t,
        ok: n,
        superseded: o,
        waitedMs: Math.round(performance.now() - r),
        ranMs: s === null ? null : Math.round(performance.now() - s)
      });
    } catch {
    }
  }
}
const xv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Sv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, jv = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, kv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, qC = [
  { id: "square", label: "home.instagram", preset: xv },
  { id: "slide", label: "home.slide", preset: Sv },
  { id: "a4", label: "home.a4", preset: jv },
  { id: "poster", label: "home.poster", preset: kv },
  { id: "custom", label: "home.custom", preset: null }
], pp = [
  xv,
  Sv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  jv,
  kv
];
function UC({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [u, p] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, y] = v.useState(!1);
  Ae(), v.useEffect(() => (t.current = (w = pp[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), p("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), S = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(S) || !Number.isFinite(k)) && !(S <= 0 || k <= 0 || g)) {
      y(!0);
      try {
        await e.create(C, S, k, u) && o(!1);
      } finally {
        y(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => o(!1),
      title: f("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "new-project-name",
            label: f("common.name"),
            placeholder: f("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ l.jsx(Un, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: pp.map((w) => /* @__PURE__ */ l.jsx(
            ne,
            {
              type: "button",
              "data-size": w.size,
              variant: h === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), d(w.height), m(w.size);
              },
              children: f(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(Se, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            qr,
            {
              id: "new-project-width",
              label: f("common.width"),
              value: a,
              onChange: (w) => {
                i(w), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            qr,
            {
              id: "new-project-height",
              label: f("common.height"),
              value: c,
              onChange: (w) => {
                d(w), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            ma,
            {
              id: "new-project-background",
              label: f("common.background"),
              value: u,
              onChange: p,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(Se, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "create-project-confirm", type: "submit", loading: g, children: f("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function WC(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ l.jsx(UC, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const Ws = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), hp = {
  updateCanvas: "activity.canvas",
  create: "activity.created",
  update: "activity.updated",
  delete: "activity.deleted",
  duplicate: "activity.duplicated",
  move: "activity.moved",
  resize: "activity.resized",
  rotate: "activity.rotated",
  reorder: "activity.reordered",
  group: "activity.grouped",
  ungroup: "activity.ungrouped",
  setVisible: "activity.visibility",
  setLocked: "activity.lock",
  rename: "activity.renamed",
  align: "activity.aligned",
  centerOnCanvas: "activity.centered",
  distribute: "activity.distributed",
  snapTo: "activity.snapped",
  definePreset: "activity.definePreset",
  deletePreset: "activity.deletePreset",
  defineSlot: "activity.defineSlot",
  updateSlot: "activity.updateSlot",
  removeSlot: "activity.removeSlot",
  applyPreset: "activity.applyPreset",
  setLayerMeta: "activity.metadata",
  insertPage: "activity.pageInserted",
  insertPages: "activity.pagesInserted",
  movePage: "activity.pageMoved",
  removePage: "activity.pageRemoved",
  batch: "activity.batch"
};
function Cu({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(hp, t) ? f(hp[t]) : f("activity.changed");
}
function KC(e) {
  const t = Cu({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== Cv ? `${t}: ${e.label}` : t;
}
function GC({ actor: e }) {
  if (e.kind === "human" && e.detail === Cv) return f("steps.studio");
  const t = e.kind === "human" ? f("steps.person") : Eu(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const Cv = "reference UI";
function Eu(e) {
  switch (e) {
    case "agent":
      return f("activity.agent");
    case "human":
      return f("activity.you");
    case "cli":
      return f("activity.cli");
    case "script":
      return f("activity.script");
    case "adapter":
      return f("activity.adapter");
    default:
      return f("activity.otherClient");
  }
}
function YC() {
  Ae();
  const e = bh("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ge("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Ws(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Ev(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const XC = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Eu(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
  return /* @__PURE__ */ l.jsxs(
    "li",
    {
      className: "activity-row",
      "data-actor": a,
      "data-project": t.project,
      "data-transaction": t.transaction,
      children: [
        /* @__PURE__ */ l.jsxs("div", { className: "activity-byline", children: [
          /* @__PURE__ */ l.jsx("span", { className: "activity-badge", children: i }),
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ l.jsx("span", { className: "activity-badge", children: f("activity.agent") }),
          c && c !== i && /* @__PURE__ */ l.jsx("bdi", { className: "activity-name", title: c, children: c }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Cu(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          ne,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : f("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: Ws("crosshair"),
            onClick: () => {
              r?.(), ff().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        p && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            ne,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: Ws("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), ff().undo(t);
              },
              children: f("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ l.jsx("small", { id: s, children: f(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function Nv({ scope: e, onAction: t }) {
  Ae();
  const n = bh(e), o = Eo(), r = v.useMemo(() => Ev(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(YC, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Ws("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      XC,
      {
        entry: s,
        workspace: e === "workspace",
        dates: r,
        onAction: t
      },
      `${s.project}/${s.transaction}`
    )) })
  ] });
}
function JC() {
  Ae();
  const [e, t] = v.useState(!1), n = v.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Ws("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: f("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      dt,
      {
        opened: e,
        onClose: n,
        title: f("activity.workspace"),
        closeButtonProps: { "aria-label": f("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Nv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function ZC({ controller: e }) {
  const [t, n] = v.useState(null), [o, r] = v.useState(!1);
  Ae();
  const [s, a] = v.useState(""), i = v.useRef(null), c = v.useRef(null), d = v.useRef(null), u = v.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = v.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const y = g.value.trim();
    if (!y) return;
    const x = t?.submit;
    u(), x?.(y);
  }, [u, t]), h = v.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    dt,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: u,
      title: t ? f(t.titleKey) : f("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": f("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (m) => {
        m && Object.defineProperty(m, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: f("dialogs.documentSetup") }),
        /* @__PURE__ */ l.jsxs(
          "form",
          {
            ref: c,
            onSubmit: p,
            onKeyDown: (m) => {
              m.key === "Enter" && (m.preventDefault(), c.current && d.current && c.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                Qe,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? f(t.labelKey) : f("common.name") }),
                  value: s,
                  onChange: (m) => a(m.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(wo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: u, children: f("common.cancel") }),
                /* @__PURE__ */ l.jsx(ne, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? f(t.confirmKey) : f("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function QC() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ l.jsx(ZC, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
function eE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), s = v.useRef(null), a = v.useCallback(() => {
    e.closed?.(), r(!1);
  }, [e]);
  e.show = (d) => {
    d && n(d), r(d !== null);
  };
  const i = t?.direction !== "redo", c = t?.text();
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "step-question",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: a,
      title: f(i ? "steps.undoTitle" : "steps.redoTitle"),
      centered: !0,
      size: "min(30rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: { "aria-label": f("common.close") },
      children: t && c && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        pe,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (d) => {
            d.repeat && (d.key === "Enter" || d.key === " ") && d.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(J, { size: "sm", role: t.changed ? "alert" : void 0, children: f(t.changed ? "steps.changed" : i ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: c.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: c.page }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: c.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(wo, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(ne, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, onClick: a, children: f("common.cancel") }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
                a(), t.confirm();
              }, children: f(i ? "steps.undoThis" : "steps.redoThis") })
            ] })
          ]
        },
        t.transaction
      )
    }
  );
}
function tE() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  He("step-question", e, /* @__PURE__ */ l.jsx(eE, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, {
    ask(r) {
      n++, o = { ...r, changed: r.changed ?? !1 }, t.show?.(o);
    },
    isOpen: () => o !== null,
    count: () => n,
    close(r) {
      !o || r !== void 0 && o.project !== r || (o = null, t.show?.(null));
    }
  };
}
class nE {
  undo;
  redo;
  known = /* @__PURE__ */ new Set();
  opening = /* @__PURE__ */ new Set();
  /** Request ids of writes without an answer. The server can have made them. */
  lostWrites = /* @__PURE__ */ new Set();
  /** An undo or a redo without an answer. */
  lostStep = null;
  /** `state` is what the server had before the page showed the project. */
  constructor(t) {
    this.undo = t.undoStep ?? null, this.redo = t.redoStep ?? null;
    for (const n of [this.undo, this.redo]) n && this.opening.add(n.transaction);
  }
  trusts(t) {
    return this.known.has(t.transaction) || t.request !== void 0 && this.lostWrites.has(t.request) || this.opening.has(t.transaction) && t.actor.kind === "human";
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
    this.known.add(t), this.undo = { transaction: t, actor: { kind: "human" } }, this.redo = null, this.lostStep = null;
  }
  /** The person took a step. `state` is from the same answer. */
  took(t, n, o) {
    this.known.add(n), this.undo = o.undoStep ?? null, this.redo = o.redoStep ?? null, this.lostStep = null;
    const r = t === "undo" ? this.undo : this.redo;
    r && this.opening.has(n) && this.opening.add(r.transaction);
  }
  /** A change went out and no answer came. */
  lostWrite(t) {
    this.lostWrites.add(t);
  }
  /** An undo or a redo went out and no answer came. */
  lost(t, n) {
    const o = this[t];
    o?.transaction === n && (this.lostStep = { direction: t, step: o });
  }
  /**
   * Looks for the person's own work that got no answer in what the server has
   * now. Answers whether it found some: then the person's next step is known
   * again. The work of another client is never taken for it.
   */
  find(t) {
    const n = t.undoStep;
    if (n?.request !== void 0 && this.lostWrites.has(n.request) && this.undo?.transaction !== n.transaction)
      return this.wrote(n.transaction), !0;
    const o = this.lostStep;
    return !o || (o.direction === "undo" ? t.redoStep : t.undoStep)?.transaction !== o.step.transaction ? !1 : (this.took(o.direction, o.step.transaction, t), !0);
  }
  /** The server has no such step. */
  none(t) {
    this[t] = null;
  }
}
function oE(e, t, n) {
  let o = null, r = null;
  const s = (c = o) => {
    !c || o !== c || (o = null, n());
  }, a = (c, d) => {
    s();
    const u = d && t();
    d && u && (o = { by: c, control: d, value: u });
  }, i = (c, d) => {
    const u = o;
    u?.by === c && (d ? window.setTimeout(() => s(u), 400) : requestAnimationFrame(() => s(u)));
  };
  return window.addEventListener("pointerdown", (c) => {
    c.button === 0 ? a(c.pointerId, e(c.target)) : s();
  }, !0), window.addEventListener("pointerup", (c) => i(c.pointerId, c.pointerType !== "mouse"), !0), window.addEventListener("pointercancel", (c) => {
    o?.by === c.pointerId && s();
  }, !0), window.addEventListener("pointermove", (c) => {
    c.pointerType === "mouse" && c.buttons === 0 && o?.by === c.pointerId && s();
  }, !0), window.addEventListener("keydown", (c) => {
    c.code === "Space" && !c.repeat && a("Space", e(c.target));
  }, !0), window.addEventListener("keyup", (c) => {
    c.code === "Space" && i("Space", !1);
  }, !0), window.addEventListener("blur", () => s()), window.addEventListener("click", (c) => {
    const d = o;
    !c.isTrusted || !d || e(c.target) !== d.control || (r = d.value, window.setTimeout(() => {
      r = null, s(d);
    }, 0));
  }, !0), {
    /** The state at the press that goes on. */
    held: () => o?.value ?? null,
    /** The state at the press of the click that runs now. */
    clicking: () => r,
    /** What the press belongs to is gone. */
    drop: () => {
      o = null;
    }
  };
}
const rE = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Pv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function mp(e) {
  return e === "qr" ? "data" : "csv";
}
function sE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, u] = v.useState("bar"), [p, h] = v.useState(""), [m, g] = v.useState(null), [y, x] = v.useState(""), [w, C] = v.useState(""), [S, k] = v.useState(null), [N, A] = v.useState(!1), O = v.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : mp(z.kind)), u("bar"), h(""), g(null), x(z.spec), C(""), k(null), A(!1), r(!0);
  };
  const T = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(y);
      } catch {
        throw new Error(f("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(f("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(f("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(f("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, L = async (z) => {
    if (z.preventDefault(), !t || N) return;
    k(null);
    let _;
    try {
      _ = await T();
    } catch (D) {
      k(D instanceof Error ? D.message : String(D));
      return;
    }
    A(!0);
    try {
      await t.submit(_), O();
    } catch (D) {
      A(!1), k(D instanceof Error ? D.message : String(D));
    }
  }, M = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: f(M ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": f("common.close") },
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (z) => {
        L(z);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        M ? null : /* @__PURE__ */ l.jsx(
          Mo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(mp(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: f(rE[z]) }))
          }
        ),
        M ? null : /* @__PURE__ */ l.jsx(
          Mo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (z) => {
              c(z), k(null);
            },
            data: B
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            wl,
            {
              id: "generated-csv",
              label: f("generated.csvFile"),
              description: f(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Po,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: wh.map((z) => ({ value: z, label: f(Pv[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              Qe,
              {
                id: "generated-title",
                label: f("generated.chartTitle"),
                value: p,
                onChange: (z) => h(z.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          Qe,
          {
            id: "generated-qr-data",
            label: f("generated.qrData"),
            description: f("generated.qrDataHint"),
            value: w,
            onChange: (z) => C(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          Jo,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: y,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        S ? /* @__PURE__ */ l.jsx(pa, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ l.jsxs(wo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: O, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "generated-confirm", type: "submit", loading: N, children: f(M ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function aE() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ l.jsx(sE, { controller: t }));
  const n = (o) => {
    if (!t.open) throw new Error("Mantine generated-layer dialog failed to mount");
    t.open(o);
  };
  return {
    insert(o) {
      n({ mode: "insert", kind: "chart", spec: "", submit: o });
    },
    replace(o, r, s) {
      n({ mode: "replace", kind: o, spec: JSON.stringify(r, null, 2), submit: s });
    }
  };
}
let zo, Ur = { phase: "idle" };
const Wc = /* @__PURE__ */ new Set();
let ai = null;
const Pn = {
  configure(e) {
    zo = e;
  },
  subscribe(e) {
    return Wc.add(e), () => {
      Wc.delete(e);
    };
  },
  snapshot: () => Ur,
  busy: () => Ur.phase !== "idle",
  status(e) {
    hn({ status: e });
  },
  cancel() {
    ai?.abort();
  }
};
function hn(e) {
  Ur = { ...Ur, ...e };
  for (const t of Wc) t();
}
function Tv(e) {
  switch (e instanceof Te ? e.code : "") {
    case "updateBusy":
      return "updates.busy";
    case "updateInvalid":
      return "updates.invalid";
    case "updateChanged":
      return "updates.changed";
    case "updateWrite":
      return "updates.writeFailed";
    case "updateUnavailable":
      return "updates.unavailable";
    default:
      return "updates.offline";
  }
}
async function iE() {
  if (!Pn.busy()) {
    hn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Xa("check");
      zo.status(e), hn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      hn({ phase: "idle", error: Tv(e) });
    }
  }
}
function Mv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function lE(e) {
  const t = Date.now() + 75e3;
  for (; Date.now() < t; ) {
    await new Promise((n) => window.setTimeout(n, 400));
    try {
      const n = async (s) => {
        const a = await fetch(s, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(2500) });
        if (!a.ok) throw new Error();
        return a.json();
      }, o = await n("/api/update-status");
      if (o.studio?.restart?.requestId !== e.requestId) continue;
      const r = await n("/api/agent-access");
      if (Mv(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function cE() {
  const e = Ur.status;
  if (Pn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (zo.canSave && !zo.canSave()) {
    hn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = zo.failedWrites();
  ai = n, hn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await gi(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Xa("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), ai = null, hn({ phase: "saving" }), await zo.save(s, o), hn({ phase: "restarting" });
    try {
      await Xa("restart", t);
    } catch (i) {
      if (i instanceof Te) throw i;
    }
    if (hn({ phase: "reconnecting" }), await lE(s)) {
      window.location.reload();
      return;
    }
    hn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Xa("cancel", t).catch(() => {
    }), zo.discard();
    const s = n.signal.aborted;
    hn({
      phase: "idle",
      error: s ? void 0 : Ur.phase === "saving" ? "updates.saveFailed" : Tv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    ai = null;
  }
}
function dE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function uE({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(Pn.subscribe, Pn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = d0(), [d, u] = v.useState(!1), [p, h] = v.useState("settings-agents");
  Ae();
  const m = v.useRef(null), g = v.useRef(null), y = v.useRef(null);
  function x(S = "settings-agents", k) {
    h(S), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function w() {
    Pn.busy() || u(!1);
  }
  v.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), v.useLayoutEffect(() => {
    const S = y.current;
    if (S)
      return Object.defineProperty(S, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(S, "close", {
        configurable: !0,
        value: (k) => w()
      }), () => {
        delete S.open, delete S.close;
      };
  }, [d]), v.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(S) {
    S.preventDefault(), S.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ l.jsx(dt, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs($e, { value: p, onChange: (S) => {
      a || h(S);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(jn, { id: "setting-follow", ref: m, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(ne, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Po, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: f("settings.languageEnglish") },
            { value: "fr", label: f("settings.languageFrench") },
            { value: "de", label: f("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            on.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: f("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Mo,
                {
                  id: "setting-appearance",
                  name: "setting-appearance",
                  "aria-labelledby": "setting-appearance-label",
                  fullWidth: !0,
                  value: i === "auto" ? "system" : i,
                  onChange: (S) => {
                    S === "system" ? c("auto") : (S === "light" || S === "dark") && c(S);
                  },
                  data: [
                    { value: "system", label: f("settings.appearanceSystem") },
                    { value: "light", label: f("settings.appearanceLight") },
                    { value: "dark", label: f("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(pe, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: f("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: f("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: f("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("updates.installed") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("updates.available") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? f("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(pe, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("updates.installation") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-owner", children: s ? f(`updates.owner.${s.owner}`) : f("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("updates.explain") }),
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  iE();
                },
                children: f("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  cE();
                },
                children: f("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              ne,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Pn.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Wh, { size: "xs" }),
            /* @__PURE__ */ l.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            jn,
            {
              id: "setting-update-check",
              disabled: a,
              label: f("updates.dailyCheckSetting"),
              description: f("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function fE() {
  const e = dE("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ l.jsx(uE, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Nr = ["margins", "bleed"], Mi = [
  "width",
  "height",
  ...Nr.flatMap((e) => mn.map((t) => `${e}.${t}`))
], Kc = () => ({ texts: {} }), Rv = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Wr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return aw(e[n])[o];
}
function Kr(e, t, n) {
  return e.texts[n]?.text ?? Wr(t, n);
}
function Iv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function gp(e, t, n, o, r) {
  const s = Wr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Iv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function Gc(e, t, n, o) {
  const r = t.background ?? null;
  Rv(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Av(e, t) {
  for (const n of Mi) {
    const o = e.texts[n];
    o && Iv(o, Wr(t, n)) && delete e.texts[n];
  }
  e.background && Gc(e, t, e.background.color, e.background.transparent);
}
function vc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Ri(e) {
  return !!(e.texts.width || e.texts.height);
}
function pE(e, t, n) {
  const o = mn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Kr(e, t, r).trim() === "")
  };
}
function hE(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Kr(e, t, n).trim() === "") {
    const a = pE(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function mE(e, t) {
  const n = Mi.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Wr(t, o);
  });
  return e.background && !Rv(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ba(e, t, n) {
  const o = mn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Kr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Lv(e, t) {
  const n = (s) => {
    if (!mn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(mn.map((c) => [c, Kr(e, t, `${s}.${c}`)])), i = iw(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Ri(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function gE(e, t) {
  const n = Lv(e, t);
  if (!("margins" in n) && !Ri(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function vE(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function yE(e, t) {
  const n = e ? structuredClone(e) : Kc();
  return Av(n, t), n;
}
function vp(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Ks = "assemblash-restart-v1";
function bE(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Ks, t), sessionStorage.getItem(Ks) !== t) throw new Error("could not save the view");
}
function wE() {
  const e = `${Ks}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Dv() {
  try {
    sessionStorage.removeItem(Ks);
  } catch {
  }
}
async function xE() {
  try {
    const e = sessionStorage.getItem(Ks);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([xh(), gi()]);
    if (!Mv(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !vp(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => vp(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function SE(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Gr = 64;
class jE {
  entries = [];
  activeId = null;
  /** Tabs in strip order. */
  get all() {
    return this.entries;
  }
  get size() {
    return this.entries.length;
  }
  get active() {
    return this.find(this.activeId);
  }
  find(t) {
    return t === null ? null : this.entries.find((n) => n.id === t) ?? null;
  }
  has(t) {
    return this.find(t) !== null;
  }
  /**
   * Adds a tab at the end of the strip, or returns the tab that already shows
   * this project. A second open never adds a second tab.
   */
  open(t, n) {
    const o = this.find(t);
    if (o) return { entry: o, added: !1 };
    if (this.entries.length >= Gr) throw new RangeError(`at most ${Gr} tabs`);
    const r = { id: t, record: n(), changed: !1, group: null };
    return this.entries.push(r), { entry: r, added: !0 };
  }
  /** Makes a tab the visible one. Viewing a tab clears its change marker. */
  activate(t) {
    const n = this.find(t);
    return this.activeId = n ? n.id : null, n && (n.changed = !1), n;
  }
  /**
   * Removes a tab. Returns the tab that becomes visible when the removed one
   * was visible: the right neighbour, else the left one, else none.
   */
  close(t) {
    const n = this.entries.findIndex((s) => s.id === t);
    if (n < 0) return { removed: null, next: this.active };
    const [o] = this.entries.splice(n, 1);
    if (this.activeId !== t) return { removed: o ?? null, next: this.active };
    const r = this.entries[n] ?? this.entries[n - 1] ?? null;
    return this.activeId = null, { removed: o ?? null, next: r };
  }
  /** Moves a tab to a new index in the strip. Out-of-range indexes clamp. */
  move(t, n) {
    const o = this.entries.findIndex((a) => a.id === t);
    if (o < 0) return !1;
    const r = Math.max(0, Math.min(this.entries.length - 1, Math.trunc(n)));
    if (r === o) return !1;
    const [s] = this.entries.splice(o, 1);
    return this.entries.splice(r, 0, s), !0;
  }
  /**
   * Puts the tabs in this order. Ids that are not open are ignored. Open tabs
   * that the order leaves out stay after the others, in their old order.
   */
  arrange(t) {
    const n = t.map((r) => this.find(r)).filter((r, s, a) => r !== null && a.indexOf(r) === s), o = this.entries.filter((r) => !n.includes(r));
    this.entries = [...n, ...o];
  }
  /**
   * Marks the tabs of a page set with their page numbers, in manifest order.
   * Tabs that had this set before and are not in `pages` lose the mark. A tab
   * is in one set at most: the set opened last marks it.
   */
  setGroup(t, n) {
    for (const o of this.entries)
      o.group?.set === t && (o.group = null);
    n.forEach((o, r) => {
      const s = this.find(o);
      s && (s.group = { set: t, page: r + 1, count: n.length });
    });
  }
  /** Gives a tab a new project id, for a project renamed while open. */
  rename(t, n) {
    const o = this.find(t);
    return !o || t !== n && this.has(n) ? null : (this.activeId === t && (this.activeId = n), o.id = n, o);
  }
  /** Sets the change marker of a hidden tab. The visible tab never gets one. */
  markChanged(t) {
    const n = this.find(t);
    return !n || n.id === this.activeId || n.changed ? !1 : (n.changed = !0, !0);
  }
  views() {
    return this.entries.map((t) => ({
      id: t.id,
      changed: t.changed,
      active: t.id === this.activeId,
      group: t.group
    }));
  }
  serialize() {
    return { projects: this.entries.map((t) => t.id), active: this.activeId };
  }
}
function Nu(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Gr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function kE(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function CE(e, t, n = Gr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: SE(t, e) };
}
const yc = {
  root: { width: "100%", height: "auto", minHeight: "3rem", paddingBlock: "0.5rem" },
  inner: { width: "100%" },
  label: {
    display: "grid",
    width: "100%",
    minWidth: 0,
    gap: "0.25rem",
    textAlign: "left"
  }
};
function EE({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(f("projects.searchPlaceholder")), [u, p] = v.useState(!1), [h, m] = v.useState(-1), [g, y] = v.useState(t.pageSets), x = Ae(), w = v.useRef(null), C = v.useRef(!1), S = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (R) => {
    if (k.current = R, r(R), m(-1), !R.query) {
      const E = R.currentProject ? R.projects.find((P) => P.id === R.currentProject) : void 0;
      d(E?.name ?? E?.id ?? (R.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (R) => {
    const E = k.current, P = { ...E, currentProject: R };
    k.current = P, r(P);
    const $ = R ? E.projects.find((V) => V.id === R) : void 0;
    d($?.name ?? $?.id ?? (E.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, t.setPageSets = (R) => y(R), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (R) => {
    p((E) => {
      const P = R ?? !E;
      return P && !E && (C.current = !0), P;
    }), R === !1 && m(-1);
  }, () => {
    window.clearTimeout(S.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), v.useEffect(() => {
    e.openChanged?.(u), u && C.current && w.current?.focus(), C.current = !1;
  }, [u]), v.useEffect(() => {
    if (s) return;
    const R = o.currentProject ? o.projects.find((E) => E.id === o.currentProject) : void 0;
    d(R?.name ?? R?.id ?? (o.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, [x]), v.useEffect(() => {
    const R = (E) => {
      (!(E.target instanceof Node) || !n.contains(E.target)) && (p(!1), m(-1));
    };
    return document.addEventListener("pointerdown", R), () => document.removeEventListener("pointerdown", R);
  }, [n]);
  function N(R) {
    p(R), R || m(-1);
  }
  function A(R) {
    const E = { ...k.current, currentProject: R.id };
    k.current = E, r(E), d(R.name ?? R.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openProject(R.id);
  }
  function O(R) {
    i.current = R, a(R), window.clearTimeout(S.current), S.current = window.setTimeout(() => e.search(R.trim()), 150);
  }
  function T(R) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openPageSet(R);
  }
  const L = kE(g, s), M = o.projects.length + L.length, B = (R) => R < o.projects.length ? `project-option-${R}` : `page-set-option-${R - o.projects.length}`;
  function z(R) {
    if (u || N(!0), M === 0) return;
    const E = R > 0 ? 0 : M - 1, P = h < 0 ? E : Math.max(0, Math.min(M - 1, h + R));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((R) => !_ || R.id.toLocaleLowerCase().includes(_)), H = o.projects.length === 0 && L.length === 0 && D.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", F = u && h >= 0 && h < M ? B(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": f("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        "aria-autocomplete": "list",
        "aria-activedescendant": F,
        role: "combobox",
        onChange: (R) => O(R.currentTarget.value),
        onFocus: () => N(!0),
        onKeyDown: (R) => {
          if (R.key === "ArrowDown" || R.key === "ArrowUp") {
            R.preventDefault(), z(R.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (R.key === "Escape") {
            N(!1);
            return;
          }
          if (R.key !== "Enter") return;
          const E = w.current?.value ?? i.current;
          E !== i.current && (i.current = E, a(E));
          const P = h >= o.projects.length ? L[h - o.projects.length] : void 0;
          if (P) {
            R.preventDefault(), T(P);
            return;
          }
          const $ = o.projects[h], V = E.trim().toLocaleLowerCase(), q = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === V || (X.name ?? X.id).toLocaleLowerCase() === V
          ) ?? $;
          q && (R.preventDefault(), A(q));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": f("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        onClick: () => {
          const R = !u;
          R && (C.current = !0), N(R);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-caret-down", "aria-hidden": "true" })
      }
    ),
    /* @__PURE__ */ l.jsxs(
      "div",
      {
        id: "project-options",
        className: "project-options",
        role: "listbox",
        "aria-label": f("projects.optionsLabel"),
        hidden: !u,
        children: [
          u && o.projects.map((R, E) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `project-option-${E}`,
              className: `project-option${E === h ? " active" : ""}`,
              styles: yc,
              type: "button",
              variant: "subtle",
              title: R.name ?? R.id,
              "data-project-id": R.id,
              role: "option",
              "aria-selected": R.id === o.currentProject,
              onClick: () => A(R),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: R.name ?? R.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(R.layers),
                    children: Ge("projects.layerCount", R.layers)
                  }
                )
              ]
            },
            R.id
          )),
          u && D.map((R) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              className: "project-option project-option-unreadable",
              styles: yc,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: R.reason,
              "data-unreadable-project": R.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: R.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("projects.unreadable") })
              ]
            },
            `unreadable:${R.id}`
          )),
          u && L.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: f("pageSets.heading") }) : null,
          u && L.map((R, E) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `page-set-option-${E}`,
              className: `project-option page-set-option${o.projects.length + E === h ? " active" : ""}`,
              styles: yc,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: R }),
              "data-page-set": R,
              role: "option",
              "aria-selected": !1,
              onClick: () => T(R),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  R
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("pageSets.option") })
              ]
            },
            `set:${R}`
          )),
          u && H ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: H }) : null
        ]
      }
    )
  ] });
}
function NE(e, t) {
  t.replaceChildren();
  const n = {
    pageSets: [],
    setProjects: () => {
    },
    setCurrentProject: () => {
    },
    setPageSets: () => {
    },
    focus: () => {
    },
    setOpen: () => {
    }
  }, o = He(
    "project-picker",
    t,
    /* @__PURE__ */ l.jsx(
      EE,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
  );
  function r(s, a, i, c = []) {
    n.setProjects({ projects: s, query: a, currentProject: i, unreadable: c });
  }
  return {
    setProjects: r,
    setCurrentProject(s) {
      n.setCurrentProject(s);
    },
    setPageSets(s) {
      n.pageSets = s, n.setPageSets(s);
    },
    focus: () => n.focus(),
    setOpen: (s) => n.setOpen(s),
    destroy: o
  };
}
function PE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function yp(e) {
  return e.kind ?? "text";
}
const TE = 384;
function ME({ host: e, projectController: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState(() => /* @__PURE__ */ new Map()), [a, i] = v.useState([]), [c, d] = v.useState(""), [u, p] = v.useState([]), [h, m] = v.useState(!1), [g, y] = v.useState(!1);
  Ae();
  const [x, w] = v.useState(null), C = v.useRef([]), S = v.useRef(h);
  S.current = h;
  const k = v.useRef(null), N = v.useRef(null), A = v.useRef(null);
  function O() {
    for (const E of C.current) URL.revokeObjectURL(E);
    C.current = [];
  }
  function T() {
    const E = {};
    for (const P of n) {
      const $ = r.get(P.name);
      $ && (E[P.name] = $);
    }
    return E;
  }
  function L(E, P) {
    s(($) => new Map($).set(E, P));
  }
  async function M(E, P) {
    O(), p([]);
    const $ = P.previews;
    if ($ && $.length === P.variants.length) {
      p(P.variants.map((I, q) => ({ variant: I, url: $[q] ?? "" })));
      return;
    }
    const V = await Promise.all(P.variants.map(async (I) => {
      const q = URL.createObjectURL(await yi(vi(E, I.name), I));
      return C.current.push(q), { variant: I, url: q };
    }));
    p(V);
  }
  async function B(E) {
    await e.guard(f("templates.downloadButton"), async (P) => {
      const $ = URL.createObjectURL(await yi(vi(P, E.name), E)), V = document.createElement("a");
      V.href = $, V.download = `${E.name}.png`, V.click(), setTimeout(() => URL.revokeObjectURL($), 1e3);
    });
  }
  async function z(E, P) {
    await e.guard(E, async ($) => {
      const V = await cw($, P, 1, TE);
      await M($, V), e.say(Ge("templates.renderedCount", V.variants.length, {
        what: E,
        version: ge(V.templateVersion)
      }));
    });
  }
  async function _(E = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), O(), p([]), !P) {
      o([]), S.current = !1, m(!1);
      return;
    }
    const $ = await lw(P), V = $.isTemplate ? $.slots : [];
    o(V), S.current = V.length > 0, m(V.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const q of V)
      yp(q) === "color" && I.set(q.name, "#000000");
    if (E) {
      for (const [q, X] of E.values)
        V.some((ee) => ee.name === q) && I.set(q, X);
      i([...E.batch]), d(E.variantName);
    }
    s(I);
  }
  v.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: y,
      isVisible: () => S.current
    };
  }), v.useEffect(() => () => {
    t.current = null, O();
  }, [t]);
  function D(E) {
    return E === null || E === e.project() ? !0 : (e.say(f("status.editNotSent"), "error"), !1);
  }
  async function H(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = N.current;
    N.current = null, !(!P || !D($)) && await e.guard(f("templates.loadValues"), async (V) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const X = await dw(V, await P.text());
        i(X), e.say(Ge("templates.loadedVariants", X.length, { file: P.name }));
        return;
      }
      const I = JSON.parse(await P.text());
      if (!Array.isArray(I)) throw new Error(f("templates.expectedArray"));
      const q = [];
      for (const X of I) {
        const ee = X;
        if (typeof ee.name != "string") throw new Error(f("templates.missingName"));
        const oe = {};
        for (const [ce, fe] of Object.entries(ee.values ?? {})) oe[ce] = String(fe);
        q.push({ name: ee.name, values: oe });
      }
      i(q), e.say(Ge("templates.loadedVariants", q.length, { file: P.name }));
    });
  }
  async function F(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = x;
    w(null);
    const V = N.current;
    N.current = null, !(!P || !$ || !D(V)) && await e.guard(f("templates.importImage"), async (I) => {
      const q = await Td(I, null, P);
      L($, q.asset.id), await e.refresh(), s((X) => new Map(X)), e.say(f("templates.importedImage", { file: P.name, slot: $ }));
    });
  }
  const R = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(pe, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": f("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("templates.workspace") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: f("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "templates-close", type: "button", variant: "subtle", title: f("templates.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(pe, { id: "slot-form", gap: "sm", children: n.map((E) => {
          const P = yp(E), $ = r.get(E.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(pe, { gap: 4, "data-slot": E.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Dr, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: r.get(E.name) ?? "", onChange: (V) => L(E.name, V ?? ""), data: [{ value: "", label: f(R.length ? "templates.leaveAsIs" : "templates.noImages") }, ...R.map((V) => ({ value: V.id, label: V.path }))] }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(E.name), N.current = e.project(), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(Qe, { type: "color", label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (V) => L(E.name, V.currentTarget.value) }) : /* @__PURE__ */ l.jsx(Qe, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (V) => L(E.name, V.currentTarget.value) }),
            E.description && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: E.description })
          ] }, E.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (E) => {
          F(E);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "preview-variant", type: "button", onClick: () => {
            z(f("templates.preview"), [{ name: "preview", values: T() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ l.jsx(Qe, { id: "variant-name", label: f("templates.variantName"), value: c, onChange: (E) => d(E.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(ne, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const E = c.trim();
            if (!E) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: E, values: T() }]), d(""), e.say(f("templates.addedToBatch", { name: E }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ l.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((E, P) => /* @__PURE__ */ l.jsx(en, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(J, { fw: 600, children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(E.values).map(([$, V]) => `${$}=${V}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "subtle", onClick: () => i(($) => $.filter((V, I) => I !== P)), children: f("templates.removeButton") })
        ] }) }, `${P}-${E.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: A, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (E) => {
          H(E);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "load-values", type: "button", variant: "default", onClick: () => {
            N.current = e.project(), A.current?.click();
          }, children: f("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(ne, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(f("templates.renderBatch"), a);
          }, children: a.length ? Ge("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(ne, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: E, url: P }) => /* @__PURE__ */ l.jsxs(en, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: f("templates.variantAlt", { name: E.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(J, { component: "strong", children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", children: f("templates.bytesSize", { width: ge(E.width), height: ge(E.height), bytes: ge(E.bytes) }) }),
            /* @__PURE__ */ l.jsx(J, { component: "code", size: "xs", title: E.hash, children: E.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", size: "xs", onClick: () => {
              B(E);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${E.name}-${E.hash}`)) })
      ] })
    ] })
  ] });
}
function RE(e) {
  const t = PE("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ l.jsx(ME, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function bp(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const bc = "application/x-assemblash-tab";
function IE({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${uw(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function AE({ host: e, bind: t }) {
  Ae();
  const [n, o] = v.useState([]), [r, s] = v.useState(null), a = v.useRef(null), i = v.useRef(null);
  v.useEffect(() => {
    t(o);
  }, [t]), v.useEffect(() => {
    const g = a.current;
    g && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(g)}"]`)?.focus());
  }, [n]);
  const c = n.find((g) => g.active)?.id ?? null;
  if (v.useEffect(() => {
    c !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const d = n.some((g) => g.active), u = (g) => {
    const y = n[(g + n.length) % n.length];
    y && i.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, p = (g, y, x) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = x.id, e.move(x.id, y + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), u(y + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), u(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(x.id));
  }, h = (g, y) => {
    g.button === 1 && (g.preventDefault(), e.close(y));
  }, m = (g, y) => {
    const x = g.currentTarget.getBoundingClientRect();
    return g.clientX > x.left + x.width / 2 ? y + 1 : y;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": f("tabs.label"),
      title: f("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, y) => {
        const x = g.group, w = !!x && !bp(n[y - 1], g), C = !!x && !bp(g, n[y + 1]), S = x ? f("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, S, g.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": g.active || void 0,
            "data-changed": g.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": C || void 0,
            "data-drop": r === y ? "before" : r === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (N) => {
              N.dataTransfer.setData(bc, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(bc) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(m(N, y)));
            },
            onDrop: (N) => {
              const A = N.dataTransfer.getData(bc);
              if (s(null), !A) return;
              N.preventDefault();
              const O = n.findIndex((L) => L.id === A);
              let T = m(N, y);
              O >= 0 && O < T && (T -= 1), e.move(A, T);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: f("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Mn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${g.id}`,
                  "data-tab-id": g.id,
                  "aria-selected": g.active,
                  tabIndex: g.active || !d && y === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (N) => h(N, g.id),
                  onMouseDown: (N) => {
                    N.button === 1 && N.preventDefault();
                  },
                  onKeyDown: (N) => p(N, y, g),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(IE, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    S ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${S}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                al,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": f("tabs.close", { name: g.name }),
                  title: f("tabs.close", { name: g.name }),
                  onClick: () => e.close(g.id)
                }
              )
            ]
          },
          g.id
        );
      })
    }
  );
}
function LE(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ l.jsx(AE, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const DE = 3;
class $E {
  constructor(t) {
    this.stage = t;
  }
  stage;
  drag = null;
  pointerId = -1;
  /** The person saw that a release removes the guide. */
  saidRemoval = !1;
  start = { x: 0, y: 0 };
  listeners = null;
  get active() {
    return this.drag !== null;
  }
  begin(t, n, o) {
    if (this.drag || t.button !== 0 || !t.isPrimary) return;
    const r = this.stage.target();
    if (!r) return;
    t.preventDefault(), t.stopPropagation(), this.pointerId = t.pointerId, this.start = { x: t.clientX, y: t.clientY }, this.saidRemoval = !1, this.drag = { target: r, axis: n, guide: o, position: o?.position ?? null, moved: !1, pointer: { ...this.start } }, this.listeners = new AbortController();
    const s = { signal: this.listeners.signal }, a = (i) => (c) => {
      c.pointerId === this.pointerId && i(c);
    };
    window.addEventListener("pointermove", a((i) => this.place(i.clientX, i.clientY, !0)), s), window.addEventListener("pointerup", a((i) => this.release(i)), s), window.addEventListener("pointercancel", a(() => this.cancel()), s), window.addEventListener("lostpointercapture", a(() => this.cancel()), { ...s, capture: !0 }), window.addEventListener("blur", () => this.cancel(), s), this.stage.capture(t.pointerId, !0);
  }
  /** Ends the drag and changes nothing. */
  cancel() {
    this.end() && this.stage.draw(null);
  }
  /** A document came to the page, or the page went. */
  pageChanged() {
    this.drag && !this.stage.isShown(this.drag.target) && this.cancel();
  }
  /** The page moved below the pointer, or got another size. */
  viewChanged() {
    this.drag?.moved && this.place(this.drag.pointer.x, this.drag.pointer.y, !0);
  }
  end() {
    const t = this.drag;
    return this.drag = null, this.listeners?.abort(), this.listeners = null, t && this.stage.capture(this.pointerId, !1), t;
  }
  place(t, n, o) {
    const r = this.drag;
    if (!r) return;
    if (!this.stage.isShown(r.target)) return this.cancel();
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= DE) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : fw(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
  }
  release(t) {
    this.place(t.clientX, t.clientY, !1);
    const n = this.end();
    if (!n) return;
    if (!n.moved) {
      this.stage.draw(null), n.guide && this.stage.click(t);
      return;
    }
    const { guide: o, position: r } = n, s = o ? r === null ? this.saidRemoval ? { kind: "remove", guide: o } : null : r === o.position ? null : { kind: "move", guide: o, position: r } : r === null ? null : { kind: "add", axis: n.axis, position: r };
    s && this.stage.commit(s, n.target), this.stage.draw(null);
  }
}
let $v = null;
const Yc = /* @__PURE__ */ new Set();
function wp(e) {
  $v = e;
  for (const t of Yc) t();
}
function OE(e) {
  return Yc.add(e), () => {
    Yc.delete(e);
  };
}
function Ov(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: ge(pw) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
  }
}
const wc = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function zE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = Vx(e.position), [i, c] = v.useState(a), [d, u] = v.useState(null), p = v.useRef(!1), h = (g, y) => {
    if (p.current) return;
    if (g === a) return u(null);
    const x = Kh(g);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    p.current = !0, y && s({ ...e, position: x });
  }, m = f("guides.position", { axis: wc(e.axis) });
  return /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: wc(e.axis) }),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: i,
        "data-untouched": i === a ? "" : void 0,
        "aria-label": m,
        error: d,
        description: t ? f("guides.outsidePage") : void 0,
        onChange: (g) => {
          c(g.currentTarget.value), u(null);
        },
        onBlur: (g) => h(g.currentTarget.value, !1),
        onKeyDown: (g) => {
          g.key === "Enter" ? (g.preventDefault(), h(g.currentTarget.value, !0)) : g.key === "Escape" && (g.preventDefault(), g.stopPropagation(), c(a), u(null));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      bn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: wc(e.axis), position: ge(e.position) }),
        onClick: () => {
          p.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (p.current = !1, u(g)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function FE({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Kh(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Mo,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": f("guides.direction"),
        onChange: (i) => {
          n(i === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: f("guides.vertical") }, { value: "horizontal", label: f("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        id: "guide-new-position",
        size: "xs",
        inputMode: "decimal",
        autoComplete: "off",
        "aria-label": f("guides.newPosition"),
        placeholder: f(t === "vertical" ? "guides.fromLeft" : "guides.fromTop"),
        "data-untouched": o === "" ? "" : void 0,
        value: o,
        error: s,
        onChange: (i) => {
          r(i.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(ne, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: f("guides.add") })
  ] });
}
function _E({ edit: e, refused: t }) {
  Ae();
  const n = v.useSyncExternalStore(OE, () => $v), { rulers: o } = v.useSyncExternalStore(Sh, ar), r = v.useRef(null), s = v.useRef(null);
  if (v.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((y) => y.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, i = Md(a), c = /* @__PURE__ */ new Map(), d = [...i].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, m = c.get(h) ?? 0;
    return c.set(h, m + 1), { guide: p, name: `${h}:${m}` };
  }), u = hw(a);
  return /* @__PURE__ */ l.jsxs(pe, { ref: r, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("guides.hint") }),
    !o && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => tl("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ l.jsx(J, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsx(FE, { edit: e }, Eo()),
    d.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, m) => /* @__PURE__ */ l.jsx(
      zE,
      {
        name: h,
        guide: p,
        outside: !Rd(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: m };
        }
      },
      `${Eo()}:${h}`
    )) }),
    (d.length > 0 || u) && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          e({ kind: "clear", guides: i }), s.current = { index: 0 };
        },
        children: f("guides.clear")
      }
    )
  ] }, n.page);
}
function BE(e, t, n) {
  return He("guide-panel", e, /* @__PURE__ */ l.jsx(_E, { edit: t, refused: n }));
}
const xp = 6, VE = 3, Rn = 1e-6, As = { guide: 0, margin: 1, page: 2, layer: 3 };
function zv(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(ju({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && zv(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Sp(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Rn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function jp(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: As.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Sp([...e, ...n.map(r), ...o.map(r)]),
    centres: Sp([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function Fv({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: As.page })), d = c(a), u = c(i);
  if (o)
    for (const w of Md(e))
      Rd(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: As.guide });
  const p = r ? mw(e) : null;
  if (p) {
    for (const w of [p.left, a - p.right]) d.push({ at: w, rank: As.margin });
    for (const w of [p.top, i - p.bottom]) u.push({ at: w, rank: As.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = zv(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > g);
  return {
    x: jp(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: jp(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function Ii(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const kp = (e) => e;
function _v(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Ii(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Rn || c <= n.distance + Rn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function Xc(e, t) {
  const n = e[Ii(e, t - Rn, (o) => o.at)];
  return n && n.at <= t + Rn ? n.at : void 0;
}
function HE(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return Xc(o, n) !== void 0 || Xc(r, n) !== void 0;
}
function Cp(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = _v(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => Xc(a[g], e + m + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Ii(o.ends, c + r + Rn, kp) - 1], u = o.starts[Ii(o.starts, c + t - r - Rn, kp)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Jc = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function qE(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Cp(e.x, e.width, t, o.x, r), a = Cp(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Jc(s.at, a.at) };
}
function UE(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, y, x) => {
    if (g === 0 || m <= 0) return null;
    const w = g > 0 ? h + m : h, C = g > 0 ? h : h + m, S = _v((s ? [w + y, C - y] : [w + y]).map((A) => ({ value: A, lines: x.edges })), i);
    if (!S) return null;
    const k = S.edge === 0 ? S.at - w : C - S.at, N = 1 + g * k * (s ? 2 : 1) / m;
    return N * m < Math.min(1, m) ? null : { delta: k, at: S.at, distance: S.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, x = (k, N, A) => k * (A - 1) * N / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), S = w && (!C || w.distance <= C.distance + Rn) ? w : C;
    return S ? {
      dx: x(d.x, e.width, S.factor),
      dy: x(d.y, e.height, S.factor),
      marks: Jc(S === w ? [S.at] : [], S === w ? [] : [S.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: Jc(u ? [u.at] : [], p ? [p.at] : []) };
}
function WE(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Rn || Math.abs(r + s - o) <= Rn;
  });
}
const Zc = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function KE(e) {
  return e.map((t) => ({
    item: t,
    text: Zc(t.label),
    extra: Zc(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Ep(e, t) {
  const n = e.indexOf(t);
  if (n === 0) return e.length === t.length ? 0 : 1;
  if (n > 0) return (e[n - 1] === " " ? 2 : 3) + n / (e.length + 1);
  let o = -1, r = -1;
  for (const s of t) {
    if (r = e.indexOf(s, r + 1), r < 0) return 1 / 0;
    o < 0 && (o = r);
  }
  return 5 + (r - o + 1 - t.length) * 0.1 + o * 0.01;
}
function GE(e, t, n = 60) {
  const o = Zc(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Ep(a, d), 4 + Ep(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function YE(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function XE() {
  return /* @__PURE__ */ l.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    jh.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(Se, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        YE(r),
        " ",
        /* @__PURE__ */ l.jsx($s, { size: "sm", children: pf(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs($s, { size: "sm", children: [
        pf("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function JE({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => KE(e), [e]), c = v.useMemo(() => GE(i, n), [i, n]);
  return v.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsx(
      Qe,
      {
        id: "command-search",
        "data-autofocus": !0,
        value: n,
        autoComplete: "off",
        role: "combobox",
        "aria-controls": "command-results",
        "aria-expanded": "true",
        "aria-autocomplete": "list",
        "aria-activedescendant": c[r] ? `command-option-${r}` : void 0,
        "aria-label": f("commands.title"),
        placeholder: f("commands.placeholder"),
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !c.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + c.length) % c.length)) : d.key === "Enter" && c[r] && (d.preventDefault(), t(c[r])));
        }
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": f("commands.title"), children: c.map((d, u) => /* @__PURE__ */ l.jsxs(
      Mn,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": r === u,
        id: `command-option-${u}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => s(u),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(J, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx($s, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(J, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx($s, { children: "↵" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx($s, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function ZE(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ae();
    const [r, s] = v.useState(null);
    v.useLayoutEffect(() => {
      n = (i) => {
        t = i !== null, s(i);
      };
    }, []);
    const a = () => n(null);
    return /* @__PURE__ */ l.jsx(
      dt,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(XE, {}) : r && /* @__PURE__ */ l.jsx(JE, { commands: r, choose: (i) => {
          a(), requestAnimationFrame(() => i.run());
        } })
      }
    );
  }
  return He("command-palette", e, /* @__PURE__ */ l.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const xo = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Gs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function QE(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Id(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function e1({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && gw(e) ? vw(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? hf(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = hf(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return yw(p, s, () => {
      const h = r.current;
      return h && h.project === p ? bw(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    xo(QE(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Va({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: xo(e) });
}
function t1({ layer: e, finish: t }) {
  const n = v.useRef(null), o = v.useRef(!1);
  v.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    Qe,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Gs(e),
      classNames: { input: "layer-rename" },
      "aria-label": f("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function n1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: m }) {
  const [g, y] = v.useState(!1), [x, w] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const S = s.selectedIds.includes(e.id), k = !r && Vs(e), N = r || !!bi(e), A = !r && !e.protected && !e.readOnly, O = (L, M) => {
    S || a.select(e.id, !1), a.contextMenu?.(e.id, L, M);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    ae,
    {
      ...i,
      className: `${i.className} layer${S ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: (L) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        i.onClick(L), a.select(e.id, L.shiftKey || L.ctrlKey || L.metaKey);
      },
      onContextMenu: (L) => {
        L.preventDefault(), O(L.clientX, L.clientY);
      },
      onPointerDown: (L) => {
        if (L.pointerType !== "touch" || !a.contextMenu) return;
        T();
        const M = L.clientX, B = L.clientY;
        C.current = { x: M, y: B, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(M, B);
        }, 450) };
      },
      onPointerMove: (L) => {
        C.current && Math.hypot(L.clientX - C.current.x, L.clientY - C.current.y) > 8 && T();
      },
      onPointerUp: T,
      onPointerCancel: T,
      onDragStart: (L) => {
        L.dataTransfer.setData("text/plain", e.id), y(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        y(!1), w(!1), a.dragEnds?.();
      },
      onDragOver: (L) => {
        L.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (L) => {
        L.preventDefault(), w(!1);
        const M = L.dataTransfer.getData("text/plain");
        if (!M || M === e.id || !s.document) return;
        const B = Le(Me(s.document)), z = n ? B.find((H) => H.layer.id === n)?.layer : null, D = (z?.type === "group" ? z.children ?? [] : Me(s.document)).filter((H) => H.id !== M).findIndex((H) => H.id === e.id) + 1;
        a.reorder(M, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(Se, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": f(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: (L) => {
              L.stopPropagation(), m();
            },
            children: xo(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(e1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(t1, { layer: e, finish: (L) => {
          u(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ l.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: bi(e) ?? f("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), k && d();
            },
            children: Gs(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: A ? /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (L) => {
              L.stopPropagation(), a.toggleLocked(e.id);
            },
            children: xo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Va, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Va, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Va, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: f(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": f(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (L) => {
              L.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: xo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Va, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function o1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Me(e.document) : [], i = v.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (y) => Gs(y).toLowerCase().includes(p) || y.type === "group" && (y.children ?? []).some(h), m = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (y, x, w, C) => [...y].reverse().filter((S) => !p || h(S)).map((S) => ({
      value: S.id,
      label: Gs(S),
      layer: S,
      parent: x,
      guarded: w,
      offset: C,
      ...S.type === "group" ? { children: g(S.children ?? [], S.id, w || !Vs(S), m(S, C)) } : {}
    }));
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(i), p;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), u = Zg({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: d,
    onExpandedStateChange: s,
    onSelectedStateChange(p) {
      if (p.length) {
        t.select(p[0], !1);
        for (const h of p.slice(1)) t.select(h, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    Ll,
    {
      id: "layers",
      "aria-label": f("layers.tab"),
      data: i,
      tree: u,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (p) => {
        const h = p.target;
        if (h.getAttribute("role") !== "treeitem" && !h.classList.contains("layer")) return;
        const m = c.get(h.dataset.value ?? "");
        if (m && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !m.guarded && Vs(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(m.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: m, expanded: g, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: S } = p;
        return /* @__PURE__ */ l.jsx(
          n1,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: S,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: m,
            renaming: n === x.id,
            startRename: () => {
              t.renameStarts?.(x.id), o(x.id);
            },
            finishRename: () => o(null),
            expanded: g,
            hasChildren: y,
            toggleExpanded: () => u.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: xo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function r1({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Eo(), s = v.useMemo(() => Ev(r), [r]), a = new Map(e.document ? Le(Me(e.document)).map(({ layer: i }) => [i.id, Gs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, p = Cu({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, y = g ? `${p} · ${g}` : p, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Eu(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: p }),
              g && /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ l.jsxs(J, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
                u && Number.isFinite(u.getTime()) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ l.jsx(
                    "time",
                    {
                      title: s.full.format(u),
                      dateTime: u.toISOString(),
                      children: s.short.format(u)
                    }
                  )
                ] }) : null
              ] })
            ] }),
            d ? /* @__PURE__ */ l.jsx("span", { className: "history-now", children: f("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function s1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Le(Me(e.document)) : [], s = r.filter((p) => e.selectedIds.includes(p.layer.id)), a = s.length > 0 && s.every((p) => {
    if (!Vs(p.layer)) return !1;
    let h = p.parent;
    for (; h; ) {
      const m = r.find((g) => g.layer.id === h);
      if (!m || !Vs(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = v.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, u = (p) => {
    (p === "properties" || p === "layers" || p === "history" || p === "activity") && (o(p), t.showDock(p));
  };
  return /* @__PURE__ */ l.jsxs(
    wt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(wt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ l.jsx(wt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "layer-search",
              value: e.query,
              disabled: Np(e.document),
              placeholder: f(Np(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (p) => t.setQuery(p.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(o1, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            Se,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (p) => t.presses.down(p.nativeEvent),
              onKeyDown: (p) => t.presses.down(p.nativeEvent),
              children: [
                /* @__PURE__ */ l.jsx(
                  ne,
                  {
                    id: "group-layers",
                    "data-once": !0,
                    variant: "default",
                    size: "xs",
                    hidden: !d,
                    disabled: !d,
                    leftSection: xo("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.groupButton")
                  }
                ),
                /* @__PURE__ */ l.jsx(
                  ne,
                  {
                    id: "delete-layer",
                    "data-once": !0,
                    variant: "subtle",
                    color: "red",
                    size: "xs",
                    hidden: !c,
                    disabled: !c,
                    leftSection: xo("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(r1, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(wt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Nv, { scope: "project" }) })
      ]
    }
  );
}
function Np(e) {
  return !e || Me(e).length === 0;
}
function a1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(s1, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Bv(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function i1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Bv(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of Le(Me(e))) {
    if (r.type === "shape" && o(r.fill), r.type === "text") {
      o(r.color);
      for (const s of r.runs ?? [])
        s && typeof s == "object" && "color" in s && o(s.color);
    }
    (r.type === "text" || r.type === "shape") && o(r.stroke?.color);
    for (const s of r.effects ?? [])
      s && typeof s == "object" && "color" in s && o(s.color);
  }
  for (const { properties: r } of e.presets ?? [])
    o(r.color), o(r.fill), o(r.stroke?.color);
  return [...t];
}
function l1(e, t) {
  const n = Bv(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Qc = [], Ai = null, Vv = null;
function Hv(e) {
  Ai !== e && (Ai = e, Vv = null);
}
function c1({ choose: e }) {
  const t = Vv ??= Ai ? i1(Ai) : [];
  return /* @__PURE__ */ l.jsx(Ln.Autosize, { mah: 144, children: [["recent", Qc], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(Se, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      dr,
      {
        component: "button",
        type: "button",
        color: r,
        size: 24,
        title: r,
        "aria-label": r,
        style: { cursor: "pointer" },
        onClick: () => e(r)
      },
      r
    )) })
  ] }, n)) });
}
const Pp = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Tp(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Li(e) {
  return Array.isArray(e) ? `[${e.map(Li).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Li(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Mp(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Li(e) === Li(t);
}
function qv({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [p, h] = v.useState(typeof n == "string" || i !== void 0 ? "solid" : "json"), [m, g] = v.useState(i ?? u), [y, x] = v.useState(Tp(n)), [w, C] = v.useState(i !== void 0), [S, k] = v.useState(""), [N, A] = v.useState(!1), [O, T] = v.useState(!1), L = v.useRef(n);
  v.useEffect(() => {
    c?.(p === "solid" && !Pp.test(m.trim()) ? m : void 0);
  }, [p, m]);
  function M(D) {
    let H = D.trim();
    if (!Pp.test(H)) {
      C(!0);
      return;
    }
    C(!1), typeof L.current == "string" && /^#[\da-f]{6}$/i.test(L.current) && /^#([\da-f]{6})ff$/i.test(H) && (H = H.slice(0, 7)), k(""), !Mp(L.current, H) && (Qc = l1(Qc, H), L.current = H, a(H));
  }
  function B() {
    let D;
    try {
      D = JSON.parse(y);
    } catch {
      k(f("paint.jsonSyntaxError"));
      return;
    }
    if (!D || typeof D != "object" || Array.isArray(D) || !("kind" in D)) {
      k(f("paint.jsonObjectError"));
      return;
    }
    k("");
    const H = D;
    C(!1), !Mp(L.current, H) && (L.current = H, a(H));
  }
  const z = /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": w || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Mo,
      {
        "aria-label": t,
        value: p,
        onChange: (D) => h(D),
        data: [
          { value: "solid", label: f("paint.solid") },
          { value: "json", label: f("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    p === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          ma,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: m,
            format: "hexa",
            fixOnBlur: !1,
            disabled: s,
            onChange: (D) => g(D),
            onChangeEnd: M,
            onBlur: (D) => M(D.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              bn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": O,
                "data-swatches-trigger": e,
                "aria-label": f("paint.swatches"),
                title: f("paint.swatches"),
                onClick: () => T(!O),
                children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        d ? /* @__PURE__ */ l.jsx(
          ne,
          {
            type: "button",
            size: "sm",
            variant: "light",
            className: d.className,
            title: d.title,
            disabled: s || d.disabled,
            onClick: d.onClear,
            children: d.label
          }
        ) : null
      ] }),
      O && !s && /* @__PURE__ */ l.jsx(c1, { choose: (D) => {
        g(D), M(D), T(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Jo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: y,
          onChange: (D) => {
            x(D.currentTarget.value), C(D.currentTarget.value !== Tp(L.current));
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: S || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ne, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: B, children: f("paint.applyJson") }),
          d ? /* @__PURE__ */ l.jsx(
            ne,
            {
              type: "button",
              size: "xs",
              variant: "light",
              className: d.className,
              title: d.title,
              disabled: s || d.disabled,
              onClick: d.onClear,
              children: d.label
            }
          ) : null
        ] })
      ] })
    ] }),
    S ? /* @__PURE__ */ l.jsx(J, { size: "xs", c: "red", role: "alert", children: S }) : null
  ] });
  if (!r) return z;
  const _ = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Wt,
    {
      id: e,
      opened: N,
      onChange: A,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": N,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": w || void 0,
            onClick: () => A((D) => !D),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: _ })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: z })
      ]
    }
  );
}
let d1 = 0;
function Uv(e, t) {
  return He(`paint-${++d1}`, e, /* @__PURE__ */ l.jsx(qv, { ...t }));
}
let Wv = 0;
function $l(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Kv(e) {
  const t = e.runs.every(td) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Wv, raw: structuredClone(n), legacy: !t || !td(n) })), error: "", pending: !1 };
}
function ed(e = "") {
  return { key: ++Wv, raw: { text: e } };
}
function ii(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function td(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e;
  if (typeof t.text != "string") return !1;
  for (const o of ["fontFamily", "fontStyle"])
    if (t[o] != null && typeof t[o] != "string") return !1;
  if (t.fontStyle != null && !["normal", "italic"].includes(String(t.fontStyle))) return !1;
  for (const o of ["fontSize", "fontWeight", "letterSpacing"]) {
    const r = t[o];
    if (r != null && (typeof r != "number" || !Number.isFinite(r))) return !1;
  }
  if (typeof t.fontSize == "number" && t.fontSize <= 0 || typeof t.fontWeight == "number" && (!Number.isInteger(t.fontWeight) || t.fontWeight < 100 || t.fontWeight > 900)) return !1;
  const n = t.color;
  return !(n != null && !u1(n));
}
function u1(e) {
  if (typeof e == "string") return /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(e);
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e, n = (s) => typeof s == "number" && Number.isFinite(s);
  if (t.kind === "linear") {
    if (Object.hasOwn(t, "angle") && !n(t.angle)) return !1;
  } else if (t.kind === "radial") {
    if (Object.hasOwn(t, "radius") && (!n(t.radius) || t.radius <= 0)) return !1;
    if (Object.hasOwn(t, "center")) {
      const s = t.center;
      if (!s || typeof s != "object" || Array.isArray(s) || !n(s.x) || !n(s.y)) return !1;
    }
  } else return !1;
  const o = t.stops;
  if (!Array.isArray(o) || o.length === 0 || o.length > 16) return !1;
  let r = -1;
  return o.every((s) => !s || typeof s != "object" || Array.isArray(s) || !n(s.offset) || s.offset < 0 || s.offset > 1 || s.offset <= r || typeof s.color != "string" || !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(s.color) || Object.hasOwn(s, "alpha") && (!n(s.alpha) || s.alpha < 0 || s.alpha > 1) ? !1 : (r = s.offset, !0));
}
function f1(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Pr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function xc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Rp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Pr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function p1(e, t) {
  if (!Pr(e) || !Pr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...xc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Rp(e.stops), s = Rp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Pr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? xc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Pr(e.center)) {
    const r = xc(e.center, ["x", "y"]);
    Pr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function nd(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function h1(e) {
  if (!nd(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(ii) && t.every(td)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function m1(e) {
  Ae();
  const [, t] = v.useState(0), n = v.useRef(null), o = $l(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(Kv(e.capture)), i("#runs-add");
  }, u = (g, y, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    ii(w) && (w.raw = f1(w.raw, y, x), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !nd(r)) return;
    r.pending = !0, r.error = "", c(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), i(g.status === "applied" ? "#runs-edit" : "#runs-error");
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, c(r), i("#runs-error")) : i("textarea[data-run-text], #runs-add");
  }
  function m(g, y, x, w, C) {
    const S = g[x], k = S != null, N = `run-${r.rows[y].key}-${x}`, A = `${f("runs.row", { number: y + 1 })}: ${f(w)}`;
    return /* @__PURE__ */ l.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Dr,
        {
          "aria-label": `${A}: ${f("runs.mode")}`,
          label: f(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: (O) => u(y, x, O === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(DC, { host: e.fonts, label: A, value: String(k ? S : C), disabled: s || !k, onCommit: (O) => u(y, x, O) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Dr,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          value: String(k ? S : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (O) => u(y, x, O)
        }
      ) : /* @__PURE__ */ l.jsx(
        Qe,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? S : C),
          disabled: s || !k,
          onChange: (O) => {
            const T = O.currentTarget.value;
            u(y, x, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("runs.title") }),
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", role: "status", children: f("runs.conflict") }),
      /* @__PURE__ */ l.jsx(xt, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(xt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ l.jsx(xt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(xt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: f("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(Se, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: s || y + x < 0 || y + x >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + x]] = [r.rows[y + x], r.rows[y]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: f(w)
              },
              x
            )),
            /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${f("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: f("runs.delete")
              }
            )
          ] })
        ] }),
        ii(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Jo,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${y + 1}`,
              label: f("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => u(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Un, { cols: 2, spacing: "xs", children: [
            m(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Dr,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (x) => u(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            qv,
            {
              id: `run-${g.key}-paint`,
              label: `${f("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", p1(r.rows[y].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Jo, { "aria-label": `${f("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ed(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((g) => !ii(g)) && /* @__PURE__ */ l.jsx(ne, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = ed(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ne, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-apply", size: "xs", disabled: s || !nd(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ne, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let g1 = 0;
function v1(e, t) {
  return He(`text-runs-${++g1}`, e, /* @__PURE__ */ l.jsx(m1, { ...t }));
}
function y1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = v.useState(null), [i, c] = v.useState(t);
  v.useEffect(() => c(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), u = [
    { value: "", label: f("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Po,
      {
        id: "canvas-background-image",
        label: f("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: u,
        disabled: n,
        onChange: (p) => {
          const h = p.currentTarget.value, m = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Po,
      {
        id: "canvas-background-image-fit",
        label: f("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: f("canvas.imageFitFill") },
          { value: "contain", label: f("canvas.imageFitContain") },
          { value: "cover", label: f("canvas.imageFitCover") }
        ],
        onChange: (p) => {
          if (!i) return;
          const h = { ...i, fit: p.currentTarget.value };
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(Se, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        wl,
        {
          id: "canvas-background-upload",
          label: f("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (p) => {
            a(p), p && r(p);
          },
          disabled: n,
          clearable: !0,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ l.jsx(
        ne,
        {
          id: "canvas-background-image-clear",
          type: "button",
          variant: "light",
          color: "red",
          disabled: n,
          onClick: () => {
            c(null), o(null);
          },
          children: f("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let b1 = 0;
function w1(e, t) {
  return He(
    `canvas-image-${++b1}`,
    e,
    /* @__PURE__ */ l.jsx(y1, { ...t })
  );
}
const x1 = [
  { value: "top-left", glyph: "↖", key: "position.topLeft" },
  { value: "top", glyph: "↑", key: "position.top" },
  { value: "top-right", glyph: "↗", key: "position.topRight" },
  { value: "left", glyph: "←", key: "position.left" },
  { value: "center", glyph: "•", key: "canvas.anchorCenter" },
  { value: "right", glyph: "→", key: "position.right" },
  { value: "bottom-left", glyph: "↙", key: "position.bottomLeft" },
  { value: "bottom", glyph: "↓", key: "position.bottom" },
  { value: "bottom-right", glyph: "↘", key: "position.bottomRight" }
];
function S1({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    To.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Un, { cols: 3, className: "canvas-size-anchor-grid", children: x1.map((o) => /* @__PURE__ */ l.jsx(
        To,
        {
          value: o.value,
          label: /* @__PURE__ */ l.jsx("span", { title: f(o.key), children: o.glyph }),
          "aria-label": f(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function j1(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, u] = v.useState(n);
    return v.useEffect(() => (r = (p, h) => {
      c(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(S1, { value: i, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function k1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function C1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(k1(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const $r = (e) => typeof e == "function" ? e() : e;
function E1(e) {
  Ae();
  const t = $r(e.label), n = e.title === void 0 ? void 0 : $r(e.title), o = v.useRef(e.value), r = v.useRef(null), s = v.useRef(null);
  v.useEffect(() => () => s.current?.(), []);
  const a = (c) => {
    c !== o.current && (o.current = c, e.onCommit(c));
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Po,
      {
        ref: (c) => {
          c && e.onMount?.(c);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((c) => ({ value: c.value, label: $r(c.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (c) => a(c.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      Jo,
      {
        ref: (c) => {
          c && e.onMount?.(c);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        rows: e.rows,
        maxLength: e.maxLength,
        placeholder: e.placeholder,
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (c) => {
          c.nativeEvent.type === "change" && a(c.currentTarget.value);
        },
        onBlur: (c) => a(c.currentTarget.value),
        onKeyDown: (c) => {
          c.key !== "Enter" || !(c.ctrlKey || c.metaKey) || (c.preventDefault(), a(c.currentTarget.value));
        }
      }
    );
  const i = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: f("properties.scrub"),
      onPointerDown: (c) => {
        !r.current || !e.scrub || (s.current?.(), s.current = C1(c.nativeEvent, c.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    Qe,
    {
      ref: (c) => {
        r.current = c, c && e.onMount?.(c);
      },
      id: e.id,
      label: i,
      "aria-label": t,
      title: n,
      size: e.size,
      type: e.type ?? "text",
      defaultValue: e.value,
      disabled: e.disabled,
      min: e.min,
      max: e.max,
      step: e.step,
      list: e.list,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (c) => {
        c.nativeEvent.type === "change" && a(c.currentTarget.value);
      },
      onBlur: (c) => a(c.currentTarget.value),
      onKeyDown: (c) => {
        c.key === "Enter" && (c.preventDefault(), a(c.currentTarget.value));
      }
    }
  );
}
function N1(e) {
  Ae();
  const t = $r(e.label), n = e.title === void 0 ? void 0 : $r(e.title), o = /* @__PURE__ */ l.jsx(
    ne,
    {
      ref: (r) => {
        r && e.onMount?.(r);
      },
      id: e.id,
      type: e.type ?? "button",
      className: e.className,
      variant: e.variant ?? "default",
      color: e.color,
      disabled: e.disabled,
      title: n,
      "aria-label": t,
      leftSection: e.icon ? /* @__PURE__ */ l.jsx("i", { className: `ph ${e.icon}`, "aria-hidden": "true" }) : void 0,
      onClick: e.onClick,
      children: /* @__PURE__ */ l.jsx("span", { className: e.iconOnly ? "sr-only" : "toolbar-label", children: t })
    }
  );
  return e.tooltip ? /* @__PURE__ */ l.jsx(ur, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Pu = 0;
function P1(e) {
  Ae();
  const [t, n] = v.useState(e.checked);
  return v.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    jn,
    {
      id: e.id,
      label: $r(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function zs(e, t) {
  return He(`inspector-checkbox-${++Pu}`, e, /* @__PURE__ */ l.jsx(P1, { ...t }));
}
function Lt(e, t) {
  return He(`inspector-field-${++Pu}`, e, /* @__PURE__ */ l.jsx(E1, { ...t }));
}
function ft(e, t) {
  return He(`inspector-button-${++Pu}`, e, /* @__PURE__ */ l.jsx(N1, { ...t }));
}
const Ip = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Ap({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Ip[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Ip.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function T1(e) {
  Ae();
  const [t, n] = v.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    Wt,
    {
      opened: t,
      onChange: n,
      width: "min(22rem, calc(100vw - 1rem))",
      trapFocus: !0,
      returnFocus: !0,
      withinPortal: !0,
      shadow: "md",
      zIndex: 400,
      position: "bottom-end",
      children: [
        /* @__PURE__ */ l.jsx(Wt.Target, { children: /* @__PURE__ */ l.jsx(
          ne,
          {
            type: "button",
            size: "compact-xs",
            variant: "subtle",
            disabled: e.disabled,
            "data-picker": e.kind,
            leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-squares-four", "aria-hidden": "true" }),
            onClick: () => n(!t),
            children: o
          }
        ) }),
        /* @__PURE__ */ l.jsx(Wt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(Ln.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Un, { cols: 3, spacing: 4, children: (e.kind === "blend" ? kh : Os).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              en,
              {
                component: "button",
                type: "button",
                "data-choice": r,
                withBorder: !0,
                p: 6,
                "aria-pressed": e.kind === "blend" ? r === e.current : void 0,
                style: { cursor: "pointer", borderColor: r === e.current ? "var(--color-accent)" : void 0 },
                onClick: () => {
                  n(!1), r !== e.current && e.choose(r);
                },
                children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(Ap, { blend: r }) : /* @__PURE__ */ l.jsx(Ap, { effect: r }),
                  /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
                ] })
              },
              r
            );
          }) })
        ] }) })
      ]
    }
  );
}
let M1 = 0;
function Gv(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++M1}`, n, /* @__PURE__ */ l.jsx(T1, { ...t }));
}
function R1({ state: e, onClose: t }) {
  Ae(), v.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = v.useRef(null);
  return v.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    en,
    {
      ref: n,
      id: "context-menu",
      className: "context-menu",
      role: "menu",
      tabIndex: -1,
      hidden: !e.open,
      shadow: "md",
      p: "xs",
      style: { position: "fixed", left: e.x, top: e.y, zIndex: 500 },
      onKeyDown: (o) => {
        const r = [...o.currentTarget.querySelectorAll('button[role="menuitem"]:not(:disabled)')];
        if (!r.length) return;
        const s = r.indexOf(document.activeElement);
        let a = s;
        if (o.key === "ArrowDown") a = (s + 1 + r.length) % r.length;
        else if (o.key === "ArrowUp") a = (s - 1 + r.length) % r.length;
        else if (o.key === "Home") a = 0;
        else if (o.key === "End") a = r.length - 1;
        else if (o.key === "Escape") {
          o.preventDefault(), o.stopPropagation(), t();
          return;
        } else return;
        o.preventDefault(), r[a]?.focus();
      },
      children: /* @__PURE__ */ l.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(bl, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
        ne,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: o.disabled,
          leftSection: /* @__PURE__ */ l.jsx("i", { className: `ph ${o.icon}`, "aria-hidden": "true" }),
          onClick: () => {
            t(), o.run();
          },
          children: f(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function I1(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => {
      n = c, i(c);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(R1, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = He("context-menu", e, /* @__PURE__ */ l.jsx(r, {}));
  return {
    open(a, i, c) {
      const d = { open: !0, items: a, x: i, y: c };
      n = d, o(d);
    },
    close() {
      o({ ...n, open: !1 });
    },
    isOpen() {
      return n.open;
    },
    destroy: s
  };
}
const po = 200, Yv = "assemblash-home-v1";
function A1() {
  try {
    const e = JSON.parse(localStorage.getItem(Yv) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Tu(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class L1 {
  state = {
    visible: !1,
    ...A1(),
    query: "",
    limit: po,
    list: null,
    more: !1,
    loading: !0,
    error: null,
    legacy: !1
  };
  listeners = /* @__PURE__ */ new Set();
  request = null;
  key = "";
  scrollTop = 0;
  snapshot = () => this.state;
  subscribe = (t) => (this.listeners.add(t), () => this.listeners.delete(t));
  update(t) {
    this.state = { ...this.state, ...t };
    for (const n of this.listeners) n();
  }
  showLoading() {
    this.update({ visible: !0, loading: !0, error: null });
  }
  show(t) {
    const n = t?.projects.some((o) => Rc(o) === null);
    this.update(n ? { visible: !0, legacy: n, templatesOnly: !1, sort: "modified" } : { visible: !0 }), this.refresh(t);
  }
  showError(t) {
    this.update({ visible: !0, loading: !1, error: t instanceof Error ? t.message : String(t) });
  }
  hide() {
    this.request?.abort(), this.request = null, this.update({ visible: !1 });
  }
  /** A confirmed rename or deletion also invalidates an older list in flight. */
  forget(t) {
    this.request?.abort(), this.request = null, this.key = "";
    const n = this.state.list;
    n && this.update({
      loading: !1,
      list: {
        projects: n.projects.filter((o) => o.id !== t),
        unreadable: n.unreadable.filter((o) => o.id !== t)
      }
    });
  }
  setQuery(t) {
    if (this.scrollTop = 0, this.update({ ...t, limit: po }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Yv, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + po }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === po || t.projects.length < po + 1);
    try {
      const d = c ? t : await nl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Tu(d), p = d.projects.length > i;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => Rc(m) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, i), unreadable: d.unreadable },
        more: p,
        legacy: h,
        loading: !1,
        error: null
      });
    } catch (d) {
      o.signal.aborted || this.update({ loading: !1, error: d instanceof Error ? d.message : String(d) });
    } finally {
      this.request === o && (this.request = null);
    }
  }
}
class Xv {
  constructor(t, n) {
    this.ready = n, this.observer = new IntersectionObserver((o) => {
      for (const r of o) {
        const s = this.cards.get(r.target);
        s && (s.visible = r.isIntersecting && r.intersectionRatio > 0, !s.visible && !(this.ready && s.url) && this.release(s));
      }
      this.schedule();
    }, { root: t, threshold: [0, 1e-5] });
  }
  ready;
  observer;
  cards = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Map();
  paused = /* @__PURE__ */ new Set();
  timer;
  watch(t, n, o) {
    const r = { id: n, image: t, source: o, visible: !1 };
    return this.cards.set(t, r), this.observer.observe(t), () => this.unwatch(r);
  }
  unwatch(t) {
    this.cards.get(t.image) === t && (this.cards.delete(t.image), this.observer.unobserve(t.image), this.release(t), this.cards.size || (this.observer.disconnect(), this.timer !== void 0 && window.clearTimeout(this.timer), this.timer = void 0));
  }
  release(t) {
    t.request?.abort(), t.request = void 0, t.image.removeAttribute("src"), t.url && URL.revokeObjectURL(t.url), t.url = void 0, t.failed = !1;
  }
  /** Tabs keep small completed images while scrolling. Give the canvas
   * priority after an edit and coalesce changes before the first read. */
  schedule() {
    if (!this.ready) return this.pump();
    this.timer !== void 0 || !this.cards.size || (this.timer = window.setTimeout(() => {
      this.timer = void 0, this.pump();
    }, 140));
  }
  pump() {
    if (!(this.pending.size >= 2))
      for (const t of this.cards.values()) {
        if (!t.visible || t.url || t.failed || this.pending.has(t) || this.paused.has(t.id)) continue;
        if (this.ready && !this.ready()) return this.schedule();
        const n = new AbortController();
        t.request = n;
        const o = wi(t.source, n.signal).then((r) => {
          if (n.signal.aborted || this.paused.has(t.id)) {
            URL.revokeObjectURL(r);
            return;
          }
          t.url = r, t.image.src = r;
        }).catch(() => {
          n.signal.aborted || (t.failed = !0);
        }).finally(() => {
          this.pending.delete(t), t.request = void 0, this.pump();
        });
        if (this.pending.set(t, o), this.pending.size >= 2) break;
      }
  }
  /** Let reads in progress finish before a rename or a deletion. */
  async pause(t) {
    this.paused.add(t);
    for (const [n, o] of this.pending)
      n.id === t && await o;
  }
  /** Detach the old images before a later listing can reuse the id. */
  forget(t) {
    for (const n of this.cards.values())
      n.id === t && this.unwatch(n);
    this.paused.delete(t);
  }
  resume(t) {
    this.paused.delete(t), this.pump();
  }
  invalidate() {
    for (const t of this.cards.values()) this.release(t);
    this.pump();
  }
}
const nt = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function D1(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function $1({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = ww(), a = (i) => i === null ? f("home.unavailable") : ge(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: f("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("robot"),
          f("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("text-aa"),
          f("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          nt("arrows-clockwise"),
          f("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: D1(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-copy", type: "button", variant: "default", leftSection: nt("copy"), onClick: e.copyConfig, children: f("home.copy") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: f("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: f("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: nt("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? f("fonts.installingDefault") : f("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: f("home.manageFonts") })
    ] })
  ] });
}
function O1({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: qC.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Mn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : nt("sliders-horizontal") }),
          /* @__PURE__ */ l.jsxs("span", { children: [
            /* @__PURE__ */ l.jsx("strong", { children: f(o) }),
            /* @__PURE__ */ l.jsx("small", { children: n ? `${n.width} × ${n.height} px` : f("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const z1 = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: p, documentId: h } = t, m = t.name || a, g = u == null ? null : new Date(u), y = s && m !== a ? `${m} (${a})` : m, x = v.useRef(null), [w, C] = v.useState(!1), [S, k] = v.useState(!1);
  v.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [N, A] = v.useState(!1), O = f("home.actions", { name: y }), T = Rc(t);
  v.useLayoutEffect(() => {
    if (x.current && T) return o.watch(x.current, a, T);
  }, [o, T, a, h, p, u, i, c]);
  const L = () => n.duplicate(a, t.name ?? null), M = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    bn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: O,
      "aria-label": O,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => C(!0),
      onKeyDown: (D) => {
        D.key === "ArrowDown" && !S && (D.preventDefault(), D.currentTarget.click());
      },
      children: nt("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (D) => A(D.pointerType === "mouse"),
      onPointerLeave: () => A(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Mn, { type: "button", className: "home-open", title: y, "aria-label": f("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            nt("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: y }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                ge(i),
                " × ",
                ge(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Ge("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(bn.Group, { "aria-label": O, children: [
          ["open", "folder-open", f("projects.openLabel"), B],
          ["duplicate", "copy", f("home.duplicate"), L],
          ["export", "export", f("export.openButton"), M],
          ["delete", "trash", f("common.delete"), z]
        ].map(([D, H, F, R]) => /* @__PURE__ */ l.jsx(
          bn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: R,
            children: nt(H)
          },
          D
        )) }) }),
        t.isTemplate && /* @__PURE__ */ l.jsx(
          ne,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: L,
            leftSection: nt("copy"),
            children: f("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(zn, { position: "bottom-end", shadow: "md", opened: S, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(zn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(zn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "open", leftSection: nt("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "duplicate", leftSection: nt("copy"), onClick: L, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "rename", leftSection: nt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "export", leftSection: nt("export"), onClick: M, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(zn.Divider, {}),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "delete", leftSection: nt("trash"), color: "red", onClick: z, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function F1({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: p, error: h, legacy: m } = r, g = v.useRef(!0), y = Eo(), x = v.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = v.useMemo(() => {
    const N = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const O of d?.projects ?? []) {
      const T = O.name || O.id;
      N.has(T) && A.add(T), N.add(T);
    }
    return A;
  }, [d]);
  if (v.useLayoutEffect(() => {
    if (!s) return;
    g.current || (o.scrollTop = e.scrollTop), g.current = !1;
    const N = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", N), () => o.removeEventListener("scroll", N);
  }, [s, e, o, a, i, c]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !p, S = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": S || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: S ? f("home.welcome") : f("home.title") }),
        S && /* @__PURE__ */ l.jsx("p", { children: f("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(JC, {}),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: nt("plus"),
            onClick: () => t.create(null),
            children: f("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(O1, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: f("home.projects") }),
          /* @__PURE__ */ l.jsx(
            Qe,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: nt("magnifying-glass"),
              placeholder: f("home.search"),
              "aria-label": f("home.search"),
              value: a,
              onChange: (N) => e.setQuery({ query: N.currentTarget.value })
            }
          ),
          !m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "home-templates",
                type: "button",
                variant: c ? "light" : "default",
                "aria-pressed": c,
                leftSection: nt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: f("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Po,
              {
                id: "home-sort",
                "aria-label": f("home.sort"),
                value: i,
                data: [{ value: "modified", label: f("home.modified") }, { value: "name", label: f("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        p && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: f("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: f("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: f("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          nt(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? f("home.noResults") : f("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            ne,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: f("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: N, reason: A }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            nt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: A })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            z1,
            {
              project: N,
              disambiguate: w.has(N.name || N.id),
              host: t,
              thumbnails: n,
              date: x
            },
            N.id
          ))
        ] }),
        u && /* @__PURE__ */ l.jsx(
          ne,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: p,
            onClick: () => e.showMore(),
            children: f("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx($1, { host: t, first: S })
    ] })
  ] });
}
function _1(e) {
  He("studio-home", e.root, /* @__PURE__ */ l.jsx(F1, { ...e }));
}
function Lp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function B1(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Lp(e, n, o), s = (p) => {
    const h = e[p];
    return h.x >= t.x + t.width || h.x + h.width <= t.x;
  };
  let a = r;
  if (r) {
    let { first: p, last: h } = r;
    for (; p <= h && s(p); ) p += 1;
    for (; h > p && s(h); ) h -= 1;
    a = p <= h ? { first: p, last: h } : null;
  }
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = Lp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function Jv(e, t, n) {
  const o = Math.max(t.x, n.x), r = Math.max(t.y, n.y), s = Math.min(t.x + t.width, n.x + n.width), a = Math.min(t.y + t.height, n.y + n.height);
  if (s <= o || a <= r) return null;
  const i = e.width / t.width, c = e.height / t.height;
  return {
    x: (o - t.x) * i,
    y: (r - t.y) * c,
    width: (s - o) * i,
    height: (a - r) * c
  };
}
function V1(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, c = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: p, shown: h } = u, m = i(p, n.visible);
    if (!m && !i(p, n.near)) continue;
    const g = fv(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && pv(g, r)) {
      const w = Jv(u, p, t), C = w && mv(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const H1 = 2;
class q1 {
  waiting = [];
  running = /* @__PURE__ */ new Map();
  quiet;
  onIdle;
  constructor(t = {}) {
    this.quiet = t.quiet ?? (() => !0), this.onIdle = t.onIdle;
  }
  /** Whether a request that is not a prefetch runs or waits. */
  get busy() {
    return this.waiting.some((t) => !t.idle) || [...this.running.values()].some((t) => !t.idle);
  }
  /**
   * Replaces the wanted requests. At most two run at the same time, as many
   * as the engine renders. With `keep`, a request that already runs can finish although it is not in the
   * list: the engine finishes a render that it has started, so its image can
   * as well go into the store.
   */
  want(t, { keep: n = !1 } = {}) {
    if (this.waiting = t.filter((o) => !this.running.has(o.key)), !n) {
      const o = new Set(t.map((r) => r.key));
      for (const r of this.running.values()) o.has(r.key) || this.cancel(r);
    }
    this.pump();
  }
  /** Starts what can start. Call it when `quiet` can have changed. */
  pump() {
    for (; this.waiting.length > 0; ) {
      const t = this.waiting[0];
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= H1) break;
      this.waiting.shift(), this.start(t);
    }
    this.busy || this.onIdle?.();
  }
  /** Resolves when nothing runs. Never rejects. */
  async idle() {
    for (; this.running.size > 0; ) await Promise.all([...this.running.values()].map((t) => t.done));
  }
  cancel(t) {
    this.running.delete(t.key), t.controller.abort();
  }
  start(t) {
    const n = new AbortController(), o = { key: t.key, idle: t.idle, controller: n, done: Promise.resolve() };
    this.running.set(t.key, o);
    let r;
    try {
      r = t.run(n.signal);
    } catch (s) {
      r = Promise.reject(s);
    }
    o.done = r.catch(() => {
    }).then(() => {
      this.running.get(t.key) === o && (this.running.delete(t.key), this.pump());
    });
  }
}
const Ys = [500, 1e3, 2e3, 4e3, 8e3], U1 = 100;
class W1 {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Ys[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= U1) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Ys.length ? null : n.at : 0;
  }
  /** The page came into view: its failed requests can be sent now. A refused one stays refused. */
  seen(t) {
    for (const [n, o] of this.failures) o.page === t && !o.final && this.failures.delete(n);
  }
  /** Forgets the records of each page that `matches`: its content changed, or it is gone. */
  forget(t) {
    for (const [n, o] of this.failures) t(o.page) && this.failures.delete(n);
  }
  clear() {
    this.failures.clear();
  }
  get size() {
    return this.failures.size;
  }
}
const K1 = 64 * 1024 * 1024;
class G1 {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? K1, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
  }
  get bytes() {
    return this.total;
  }
  get size() {
    return this.entries.size;
  }
  /**
   * States the content that a page has now, and returns its name. The images
   * of other content are dropped. With `changed` the content is new although
   * the version can be the same; only for a server without revisions.
   */
  note(t, { version: n, revision: o }, r = !1) {
    const s = this.pages.get(t);
    if (s && (o === void 0 ? !s.named && s.version === n && !r : s.current === o)) return s.current;
    const i = o ?? this.newName();
    return this.pages.set(t, { version: n, named: o !== void 0, current: i, known: [i] }), this.drop((c) => c.page === t && c.content !== i), i;
  }
  /** The content of a page now, or null for a page that was never noted. */
  content(t) {
    return this.pages.get(t)?.current ?? null;
  }
  /** Whether an image of `content` can still show. */
  usable(t, n) {
    return this.rank(t, n) >= 0;
  }
  /** The order of the contents of a page: a newer one has a larger number. -1 for one that ended. */
  rank(t, n) {
    return this.pages.get(t)?.known.indexOf(n) ?? -1;
  }
  /**
   * Without revisions: the content of each page that `matches` can have
   * changed, also when its version is the same. The images stay, to show
   * until the engine has answered, but none of them is current. A page with
   * a revision needs no doubt: the next page list says what it has.
   */
  doubt(t = () => !0) {
    for (const [n, o] of this.pages)
      o.named || !t(n) || (o.current = this.newName(), o.known = [...o.known, o.current].slice(-8));
  }
  /**
   * The content that an answer shows, or null when it is of no use any more.
   *
   * `asked` is the content of the page when the request was sent, `said` the
   * revision that came with the answer. The page can change between the two.
   * The answer is then newer than the page list: it can show, under its own
   * name, and it is current when the page list has that name.
   */
  answered(t, n, o) {
    const r = this.pages.get(t);
    if (!r) return null;
    const s = o ?? n;
    return r.known.includes(s) ? s : o === null || r.current !== n ? null : (r.known.push(s), s);
  }
  /** Keeps an image, unless its page certainly has other content now. Returns its URL, or null. */
  put(t, n, o, r) {
    if (!this.usable(t, n)) return null;
    const s = `${t}
${o}`, a = this.entries.get(s);
    if (a && this.rank(t, a.content) > this.rank(t, n)) return null;
    a && this.remove(s, a);
    const i = { page: t, content: n, scale: o, url: this.createUrl(r), bytes: r.size, image: null };
    this.entries.set(s, i), this.total += i.bytes;
    for (const [c, d] of this.entries) {
      if (this.total <= this.limit || d === i) break;
      this.remove(c, d);
    }
    return i.url;
  }
  /**
   * The best stored image of a page for `scale`. The newest content comes
   * first; then that scale, else the next larger one, else the largest one.
   */
  best(t, n) {
    let o = null;
    for (const r of this.entries.values()) {
      if (r.page !== t) continue;
      const s = o ? this.rank(t, r.content) - this.rank(t, o.content) : 1;
      if (!o || s > 0) o = r;
      else {
        if (s < 0) continue;
        (o.scale < n ? r.scale > o.scale : r.scale >= n && r.scale < o.scale) && (o = r);
      }
    }
    if (o) {
      const r = `${o.page}
${o.scale}`;
      this.entries.delete(r), this.entries.set(r, o);
    }
    return o;
  }
  /** Whether this store made `url` and still holds it. */
  owns(t) {
    for (const n of this.entries.values()) if (n.url === t) return !0;
    return !1;
  }
  /** Forgets each page that `matches`, with its images. */
  forget(t) {
    this.drop((n) => t(n.page));
    for (const n of [...this.pages.keys()]) t(n) && this.pages.delete(n);
  }
  newName() {
    return `~${++this.names}`;
  }
  drop(t) {
    for (const [n, o] of [...this.entries]) t(o) && this.remove(n, o);
  }
  remove(t, n) {
    this.entries.delete(t), this.total -= n.bytes, this.revokeUrl(n.url);
  }
}
const Y1 = 132, X1 = 96;
function Ha(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Es(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function qa(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class gn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new q1({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Ha("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new G1();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new W1();
  /** Looks again when a failed request can be sent again. */
  retryTimer = null;
  /** The name of a page in the store. */
  static key(t, n) {
    return `${t}
${n}`;
  }
  /** Puts a new layout on the page. `look` must follow: it says which pages show. */
  layout(t) {
    const n = this.layoutNow;
    if (this.layoutNow = t, !t || n?.project !== t.project) {
      for (const i of [...this.mounted.values()]) this.unmount(i);
      this.clearRetries(), t && this.store.doubt((i) => i.startsWith(`${t.project}
`));
    }
    if (!t) {
      this.viewNow = null, this.queue.want([], { keep: !0 }), this.root.replaceChildren();
      return;
    }
    this.note(t.project, t.pages, t.active, t.listed);
    const o = new Map(t.stack.slots.map((i) => [i.pageId, i]));
    for (const i of [...this.mounted.values()]) {
      const c = o.get(i.pageId);
      !c || i.ghost === null != (i.pageId === t.active) || i.name === null != (t.stack.slots.length === 1) || i.insert === null != (c.index === t.stack.slots.length - 1) ? this.unmount(i) : this.position(i, c);
    }
    Es(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    qa(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = gn.key(t, i.pageId);
      if (s.add(c), i.pageId === o && i.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, i) !== d && this.retries.forget((u) => u === c);
    }
    if (!r) return;
    const a = (i) => i.startsWith(`${t}
`) && !s.has(i);
    this.store.forget(a), this.retries.forget(a);
  }
  /** Shows the pages for one position of the view, and asks for the pixels they need. */
  look(t) {
    const n = this.layoutNow;
    if (!n) return;
    this.viewNow = t;
    const { slots: o } = n.stack;
    if (o.length === 1 && this.mounted.has(o[0].pageId) && this.add.parentElement === this.root) {
      this.drawState();
      return;
    }
    const r = B1(o, t.rect);
    if (!r) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const c of o) {
      const d = this.mounted.get(c.pageId);
      (c.index >= r.mounted.first && c.index <= r.mounted.last || d && s !== null && this.nodes(d).some((p) => p.contains(s))) && a.add(c.pageId);
    }
    let i = this.add.parentElement !== this.root;
    for (const c of [...this.mounted.values()])
      a.has(c.pageId) || this.unmount(c);
    for (const c of o)
      !a.has(c.pageId) || this.mounted.has(c.pageId) || (this.mount(c, n), i = !0);
    for (const c of this.mounted.values()) {
      const d = r.visible !== null && c.slot.index >= r.visible.first && c.slot.index <= r.visible.last;
      d && !c.inView && this.retries.seen(gn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = gn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
    return s && a !== null && this.store.rank(r, s.content) >= this.store.rank(r, a) ? { url: s.url, scale: s.scale } : null;
  }
  /**
   * The content of any page can have changed. A request that failed starts
   * new. Without revisions, the visible pages are asked for again now, the
   * others when they show.
   */
  doubt() {
    this.store.doubt(), this.clearRetries(), this.viewNow && this.look(this.viewNow);
  }
  /** The previews of the active page can have ended: a prefetch can start. */
  pump() {
    this.queue.pump();
  }
  /** Resolves when no request of the stack is on its way. */
  idle() {
    return this.queue.idle();
  }
  /** Drops what the stack keeps about the pages of a project. */
  forget(t) {
    const n = (o) => o.startsWith(`${t}
`);
    this.store.forget(n), this.retries.forget(n);
  }
  // --- elements ---------------------------------------------------------------
  nodes(t) {
    return [t.name, this.hasActions(t) ? t.actions : null, t.insert, t.ghost].filter((n) => n !== null);
  }
  /** A page too narrow for its label and its buttons shows the label only. */
  hasActions(t) {
    return t.name === null || t.slot.width >= Y1;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Ha("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Ha("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const p = t.index < s - 1 ? Ha("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const m = { pageId: o, name: i, actions: c, duplicate: d, addAfter: u, insert: p, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, m), this.position(m, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), qa(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Es(t.duplicate, this.host.text("duplicate", s)), Es(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Es(t.insert, this.host.text("insert", s)), qa(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Es(t.ghost, this.host.text("show", s)), qa(t.ghost, n.x, n.y, n.width, n.height));
  }
  unmount(t) {
    this.dropRegion(t), t.base = null, t.loading = null;
    for (const n of this.nodes(t)) n.remove();
    this.mounted.delete(t.pageId);
  }
  /** Puts the elements in page order. An element in its place does not move, so it keeps the focus. */
  order() {
    const t = [...this.mounted.values()].sort((o, r) => o.slot.index - r.slot.index);
    let n = this.root.firstChild;
    for (const o of [...t.flatMap((r) => this.nodes(r)), this.add])
      o === n ? n = n.nextSibling : this.root.insertBefore(o, n);
  }
  // --- pixels -----------------------------------------------------------------
  request(t, n, o) {
    const { project: r } = t, s = [], a = new Map(t.pages.map((u) => [u.pageId, u]));
    for (const u of this.mounted.values()) {
      const p = a.get(u.pageId);
      if (!u.ghost || !p) continue;
      const h = gn.key(r, u.pageId);
      this.showStored(u, h, n);
      const m = this.store.content(h), g = (y) => y !== null && y.content === m;
      s.push({
        pageId: u.pageId,
        width: p.width,
        height: p.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: g(u.base),
          sharp: (y, x) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && gv(u.region.region, x, p, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !Jv(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = V1({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: X1
    }), c = [], d = Date.now();
    for (const u of i) {
      const p = a.get(u.pageId), h = gn.key(r, u.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: g, scale: y } = u, x = [h, m, y, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
`), w = this.retries.next(x);
      if (w !== null) {
        if (w > d) {
          this.lookAgain(w);
          continue;
        }
        c.push({
          key: x,
          idle: u.idle,
          run: async (C) => {
            let S;
            try {
              S = await this.host.fetch(r, p, y, g, C);
            } catch (N) {
              if (C.aborted) return;
              const A = this.retries.failed(x, h, Date.now(), this.host.refused(N));
              A !== null && this.lookAgain(A);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, S.revision);
            S.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(u.pageId, h, k, g, S.blob, C) : this.store.put(h, k, y, S.blob) !== null && this.arrived(u.pageId, h));
          }
        });
      }
    }
    this.queue.want(c, { keep: n.moving }), this.drawState();
  }
  /** Looks at the same view again at a time, for the requests that failed. */
  lookAgain(t) {
    if (this.retryTimer && this.retryTimer.at <= t) return;
    this.retryTimer && window.clearTimeout(this.retryTimer.id);
    const n = window.setTimeout(() => {
      this.retryTimer = null, this.viewNow && this.look(this.viewNow);
    }, Math.max(0, t - Date.now()) + 5);
    this.retryTimer = { id: n, at: t };
  }
  clearRetries() {
    this.retries.clear(), this.retryTimer && window.clearTimeout(this.retryTimer.id), this.retryTimer = null;
  }
  arrived(t, n) {
    const o = this.mounted.get(t);
    o?.ghost && this.viewNow && this.layoutNow && n === gn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((p) => p.pageId === t.pageId) || !t.ghost) return;
    const s = o.zoom * o.density, a = this.store.best(n, Math.min(1, s));
    if (!a) return;
    const i = t.base;
    if (i && (i.content === a.content ? i.scale === a.scale : this.store.rank(n, i.content) > this.store.rank(n, a.content)) || i && i.content === a.content && o.moving && i.scale > a.scale || t.loading === a.url) return;
    t.loading = a.url;
    const c = a.image ?? document.createElement("img");
    a.image || (c.alt = "", c.draggable = !1, c.decoding = "async", c.src = a.url, a.image = c);
    const d = { image: c, content: a.content, scale: a.scale }, u = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(c), this.matchRegion(t);
    };
    if (!i || c.complete) {
      u();
      return;
    }
    c.decode().then(() => !0, () => !1).then((p) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (p ? u() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), u = this.mounted.get(t), p = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !u?.ghost || !p || !this.store.usable(n, o)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${r.x / p.width * 100}%`, c.style.top = `${r.y / p.height * 100}%`, c.style.width = `${r.w / p.width * 100}%`, c.style.height = `${r.h / p.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(u), u.region = { image: c, content: o, scale: r.scale, region: r, url: i }, u.ghost.append(c), this.matchRegion(u);
  }
  /** A region shows only over an image of the same content. */
  matchRegion(t) {
    t.region && (t.region.image.hidden = t.base?.content !== t.region.content);
  }
  dropRegion(t) {
    const n = t.region;
    t.region = null, n && (n.image.remove(), URL.revokeObjectURL(n.url));
  }
  /** Lets the page say when the previews of the visible pages have arrived. */
  drawState() {
    const t = this.viewNow?.moving ? "moving" : this.queue.busy ? "loading" : "settled";
    this.root.dataset.view !== t && (this.root.dataset.view = t);
  }
}
const J1 = {
  Canvas: "canvas.section",
  Guides: "guides.section",
  Transform: "properties.transform",
  Typography: "properties.typography",
  Image: "properties.image",
  Media: "properties.media",
  Shape: "properties.shape",
  "Clip and mirror": "properties.clipMirror",
  Appearance: "properties.appearance",
  Effects: "properties.effects",
  Presets: "properties.presets",
  Slots: "properties.slots"
}, Z1 = {
  Canvas: "ph-frame-corners",
  Guides: "ph-line-segments",
  Transform: "ph-arrows-out-cardinal",
  Typography: "ph-text-aa",
  Image: "ph-image",
  Media: "ph-image",
  Shape: "ph-shapes",
  "Clip and mirror": "ph-crop",
  Appearance: "ph-palette",
  Effects: "ph-magic-wand",
  Presets: "ph-swatches",
  Slots: "ph-brackets-curly"
};
function Q1({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = Ms(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = J1[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    $e,
    {
      value: r,
      onChange: (c) => {
        s(c), ls(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs($e.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${Z1[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(J, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let eN = 0;
function tN(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++eN}`, a = He(
    s,
    o,
    /* @__PURE__ */ l.jsx(Q1, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const nN = Xi().catch((e) => ({ error: e })), oN = Ch().catch(() => null), rN = xw();
function Mu(e) {
  return {
    project: e,
    document: null,
    presets: [],
    slots: [],
    selection: [],
    drag: null,
    zoom: null,
    pan: null,
    editingText: null
  };
}
let b = Mu(null);
function Ru(e) {
  return {
    state: Mu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ue = new jE(), Mt = new HC(), Yr = /* @__PURE__ */ new Map(), Wn = [];
let od = 0;
Mt.onSettled = (e) => {
  !e.ok && !e.superseded && od++, Wn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Wn.length > 50 && Wn.shift(), ty();
};
function rd(e, t) {
  Pw(e, t);
}
let sd = !1, Xs = !1, Zv = 0, Qv = 0;
function ey() {
  Xs = !0, Qv = Zv;
}
let Ua = null;
Mt.onActiveChange = (e, t) => {
  e && !sd && (Xs = !1, t || (Ua = mf() === "error" ? gf() : null)), sd = e, !t && (e ? (Xs || Sw("info"), rd("ph-circle-notch", "save.working")) : mf() !== "error" && (Ua !== null && gf() === Ua && he(""), Ua = null, rd("ph-check-circle", "save.allChangesSaved")));
};
function sN() {
  for (let e = Wn.length - 1; e >= 0; e--) {
    const t = Wn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  ty();
}
const aN = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Wn;
function ty() {
  if (!aN) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Wn[Wn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Mt.size}, records ${Wn.length}` : "no interactions yet";
}
const Iu = "#3366cc";
function iN(e) {
  return typeof e == "string" ? e : null;
}
const ny = "#111111", oy = 2, lN = ["rect", "ellipse"];
function cN(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Dp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function dN(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function uN(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Vt = null, Au = 0, St = null, Ho = [], wn = null, Js = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function $p(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const pt = fE(), qo = ZE(Z("command-palette-root"));
let Zs = "", yn = null, Xr = "layers", kr = null;
const fN = a1(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Zs,
  history: yn,
  dock: Xr
}, {
  setQuery(e) {
    Zs = e, It();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], It(), ct(), lt(), window.matchMedia("(max-width: 720px)").matches && Du()?.type !== "text" && Dn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && Le(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && Le(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    eo("rename", [e]);
  },
  rename(e, t) {
    to($t.get("rename") ?? null, () => {
      ye("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    kr = e && eo("drag", Le(Me(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    kr && rn.delete(kr), kr = null;
  },
  reorder(e, t, n) {
    const o = kr;
    if (kr = null, !o) return;
    rn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    to(r, () => {
      ye("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => Jr.down(e),
    click: (e) => Jr.click(e)
  },
  undo() {
    j.undo.click();
  },
  redo() {
    j.redo.click();
  },
  showDock(e) {
    Lo(e);
  },
  contextMenu(e, t, n) {
    ct(), lt(), aa(t, n);
  }
});
function ry() {
  return j.canvas.dataset.view !== "moving" && j.canvas.dataset.view !== "loading" && !b.drag && !St && !b.editingText && !j.overlay.querySelector(".selection-marquee");
}
ex(ry);
tx(() => Mt.active);
const Dt = I1(Z("context-menu-root")), j = {
  newProject: Z("new-project"),
  home: Z("home-button"),
  projectAdd: Z("project-add"),
  projectMenu: Z("project-menu"),
  workspace: Z("workspace"),
  renameProject: Z("rename-project"),
  duplicateProject: Z("duplicate-project"),
  deleteProject: Z("delete-project"),
  reload: Z("reload"),
  get search() {
    return Z("project-search");
  },
  canvasEmpty: Z("canvas-empty"),
  canvas: Z("canvas"),
  canvasImage: Z("canvas-image"),
  overlay: Z("overlay"),
  pageStack: Z("page-stack"),
  structure: Z("structure-panel"),
  layers: Z("layers"),
  layerSearch: Z("layer-search"),
  inspector: Z("inspector"),
  advancedInspector: Z("advanced-inspector"),
  propertiesPanel: Z("properties-panel"),
  propertiesTab: Z("properties-tab"),
  history: Z("history"),
  layersTab: Z("layers-tab"),
  historyTab: Z("history-tab"),
  layersView: Z("layers-view"),
  historyView: Z("history-view"),
  historyShortcut: Z("history-shortcut"),
  statusChromeRoot: Z("status-chrome-root"),
  version: Z("version"),
  selectTool: Z("select-tool"),
  addPanel: Z("add-panel"),
  addPanelTitle: Z("add-panel-title"),
  addPanelClose: Z("add-panel-close"),
  dockToggle: Z("dock-toggle"),
  addText: Z("add-text"),
  addShape: Z("add-shape"),
  addImage: Z("add-image"),
  addFonts: Z("add-fonts"),
  uploadFeedback: Z("upload-feedback"),
  openTemplates: Z("open-templates"),
  deleteLayer: Z("delete-layer"),
  groupLayers: Z("group-layers"),
  undo: Z("undo"),
  redo: Z("redo"),
  exportButton: Z("export"),
  shutdown: Z("shutdown"),
  agents: Z("agents"),
  positionPopover: Z("position-popover"),
  positionClose: Z("position-close"),
  positionFields: Z("position-fields"),
  contextMenu: Z("context-menu"),
  stageViewport: Z("stage-viewport"),
  canvasControlsRoot: Z("canvas-controls-root"),
  stage: Z("stage"),
  zoomOut: Z("zoom-out"),
  zoomValue: Z("zoom-value"),
  zoomIn: Z("zoom-in"),
  zoom100: Z("zoom-100"),
  zoomFit: Z("zoom-fit"),
  editCanvas: Z("edit-canvas"),
  panelsToggle: Z("panels-toggle"),
  get templatesPanel() {
    return Z("templates");
  },
  templatesToggle: Z("templates-toggle"),
  get templatesClose() {
    return Z("templates-close");
  },
  settings: Z("settings"),
  settingsForm: Z("settings-form"),
  settingFollow: Z("setting-follow"),
  settingLanguage: Z("setting-language"),
  settingsFontsOpen: Z("settings-fonts-open"),
  settingUpdateCheck: Z("setting-update-check"),
  updateNote: Z("update-note"),
  canvasHints: Z("canvas-hints")
}, Jr = wC(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  WN,
  () => {
    qu(), It();
  }
), Di = bC(Z("selection-tools-root"), j.stageViewport, vs, Jr);
jw(
  j.statusChromeRoot,
  (e) => {
    py(e);
  },
  (e) => {
    Eh(uy, e), Ih(null);
  }
);
kw(Z("agents-indicator-root"));
const Ao = NE({
  openProject: (e) => Gi(e),
  search: () => {
    Ve("search", async () => {
      await Yl(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Yt(), Ve("open page set", () => pP(e), "read");
  },
  openChanged: (e) => {
    const t = j.projectMenu.parentElement, n = j.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), j.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && j.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
j.projectAdd.addEventListener("click", () => Ao.setOpen());
j.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !j.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Ao.setOpen(!1), j.projectAdd.focus());
});
j.projectMenu.addEventListener("focusout", (e) => {
  if (!j.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || j.projectMenu.contains(t) || j.projectAdd.contains(t) || Ao.setOpen(!1);
});
const pN = QC(), _o = tE(), sy = aE();
function ba(e, t, n, o) {
  pN.request(e, t, n, o);
}
function he(e, t = "info") {
  Cw(e, t);
}
const go = { families: [], faces: [] };
let li = null;
const uo = /* @__PURE__ */ new Map();
let Op = "";
async function Ve(e, t, n = "write") {
  await Mt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    run: async () => {
      const o = rt();
      try {
        await t();
      } catch (r) {
        const s = r instanceof ol;
        throw o && We(o) && (s || r instanceof Te && r.code === "versionConflict") && await bt().then(() => {
          s && (r.pageRead = !0);
        }, () => {
        }), r;
      }
    },
    onError: (o) => Rt(e, o)
  });
}
function rt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function We(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function tt(e) {
  const t = ot.get(e.project);
  return t ? Bw(t, e.document) : lr(e.project) === e.document ? e.document : null;
}
function ay(e) {
  if (b.project !== e) throw new Te("editNotSent", "edit not sent", null);
}
function hN(e) {
  if (ay(e.project), b.document && We(e)) return b.document;
  throw new Te("editNotSentPage", "edit not sent", null);
}
function Zo(e, t, n = rt(), o) {
  return n ? Ca(e, os(n, []), t, { done: o }) : Promise.resolve(!1);
}
const mN = {
  editNotSent: "status.editNotSent",
  editNotSentPage: "status.editNotSentPage",
  editDropped: "status.layersChanged",
  agentStepChanged: "activity.agentStepChanged",
  unauthorized: "errors.unauthorized",
  noSuchProject: "errors.noSuchProject",
  projectExists: "errors.projectExists",
  versionConflict: "errors.versionConflict",
  layersChanged: "status.layersChanged",
  saveUncertain: "errors.saveUncertain",
  projectFilesChanged: "errors.projectFilesChanged",
  projectLocked: "errors.projectLocked",
  invalidProjectId: "errors.invalidProjectId",
  malformedRequest: "errors.malformedRequest",
  payloadTooLarge: "errors.payloadTooLarge",
  invalidFilename: "errors.invalidFilename",
  unsupportedFontFormat: "errors.unsupportedFontFormat",
  unknownFontFamily: "errors.unknownFontFamily",
  layerNotFound: "errors.layerNotFound",
  invalidExportName: "errors.invalidExportName",
  pageNotSupported: "pages.generatedRootOnly",
  editorTooOld: "errors.editorTooOld"
};
function ps(e) {
  const t = cv(e);
  if (t) return t;
  const n = mN[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function iy(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Rt(e, t) {
  ey(), rd("ph-warning-circle", "save.needsAttention"), t instanceof Te ? he(ps(t), "error") : t instanceof ef ? he(f("fonts.noneInstalled"), "error") : t instanceof Rh ? he(Ov(t), "error") : t instanceof ol ? he(iy(t), "error") : he(f("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Zn = RE({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: gs,
  refresh: () => bt()
}), xn = new L1(), Fs = new Xv(j.canvasEmpty), Zr = VC({
  project: () => b.project,
  document: () => b.document,
  say: he,
  guard: Ve,
  refresh: () => bt(),
  fontsChanged: (e) => {
    Tw(e.families.length);
    const t = JSON.stringify(e);
    li !== null && li !== t && (Fs.invalidate(), Ko.invalidate()), li = t, go.families = [...e.families], go.faces = [...e.faces], lt();
  }
}, Z("fonts-mantine-mount")), gN = Zr.reload().catch(() => {
  li = "";
}), ly = fC({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = ue.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  // An export writes a file and does not change the project.
  guard: (e, t) => Ve(e, t, "read")
}), cy = WC({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ve("create", async () => {
      nf() && (await Rw(e, t, n, o, e), r = !0, await jb(e) && he(f("projects.created", { id: e })));
    }), r;
  }
}), ad = Mk({ say: he });
_1({
  root: j.canvasEmpty,
  model: xn,
  thumbnails: Fs,
  host: {
    create: (e) => cy.open(e),
    open: Gi,
    duplicate: of,
    rename: Cb,
    remove: Eb,
    export: (e) => {
      Ve("export project", async () => {
        await Ma(e), ue.active?.id === e && b.project === e && b.document && ly.open();
      }, "read");
    },
    fonts: () => {
      Ve("fonts", () => rr(), "read");
    },
    agents: () => {
      ad.open();
    },
    copyConfig: () => {
      ad.copyConfig();
    }
  }
});
j.agents.addEventListener("click", () => {
  pt.isOpen() && pt.close();
}, { capture: !0 });
const dy = "assemblash-follow-v1";
function Qs() {
  return Th(dy) !== "off";
}
function vN(e = "settings-agents") {
  j.settingFollow.checked = Qs();
  const t = Eo(), n = t === "pseudo" ? "en" : t;
  j.settingLanguage.value = n, pt.open(e, { follow: Qs(), language: n });
}
j.settings.addEventListener("click", () => vN());
j.settingLanguage.value = Eo();
j.settingLanguage.addEventListener("change", () => {
  Hx(j.settingLanguage.value);
});
_x(() => {
  gr();
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = f(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = f(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? f("canvas.noColor", { label: n }) : f("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", f("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = f("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = j.canvasImage.dataset.previewName;
  e && (j.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (j.version.textContent = ge(Re(b.document)), Dd(
    `${ge(Math.round(b.document.canvas.width))} × ${ge(Math.round(b.document.canvas.height))}`
  ), ss());
});
j.settingFollow.addEventListener("change", () => {
  Eh(dy, j.settingFollow.checked ? "on" : "off"), j.settingFollow.checked && Hn(!0);
});
j.settingsFontsOpen.addEventListener("click", () => {
  pt.close(), Ve("fonts", () => rr(!0), "read");
});
const uy = "assemblash-update-banner-v1";
async function fy() {
  let e;
  try {
    e = await xh();
  } catch {
    return;
  }
  Lu(e);
}
function Lu(e) {
  Pn.status(e), Lw(e), j.settingUpdateCheck.checked = e.consent === "notify", Dw(e.consent === null);
  const t = Th(uy), n = e.newer && !!e.latest && t !== e.latest;
  Ih(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function py(e) {
  try {
    const t = await Mw(e);
    Lu(t), he(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    Rt(f("updates.saveChoiceFailed"), t), fy();
  }
}
j.settingUpdateCheck.addEventListener("change", () => {
  py(j.settingUpdateCheck.checked ? "notify" : "off");
});
j.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && pt.close();
});
function Sn() {
  return ko?.ids ?? b.selection;
}
function Du() {
  if (!b.document || Sn().length !== 1) return null;
  const e = Sn()[0];
  return Le(Me(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function ht() {
  if (!b.document) return [];
  const e = new Set(Sn());
  return Le(Me(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Qr(e, t = !1) {
  const n = bi(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = Le(Me(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = bi(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function vt(e) {
  return Qr(e) === null;
}
function id() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Le(Me(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !vt(o.layer) || !Hu(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function yN(e, t) {
  let n = 0, o = { x: 0, y: 0 }, r = -1;
  const s = (c) => {
    c.pointerId === r && Math.hypot(c.clientX - o.x, c.clientY - o.y) > 8 && i();
  }, a = (c) => {
    c.pointerId === r && i();
  }, i = () => {
    window.clearTimeout(n), n = 0, window.removeEventListener("pointermove", s, !0), window.removeEventListener("pointerup", a, !0), window.removeEventListener("pointercancel", a, !0);
  };
  e.addEventListener("pointerdown", (c) => {
    c.pointerType !== "touch" && c.pointerType !== "pen" || (i(), r = c.pointerId, o = { x: c.clientX, y: c.clientY }, window.addEventListener("pointermove", s, !0), window.addEventListener("pointerup", a, !0), window.addEventListener("pointercancel", a, !0), n = window.setTimeout(() => {
      i(), aa(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let zp = null, ld;
const hy = "assemblash-pan-hint-v1";
function bN() {
  try {
    return window.sessionStorage.getItem(hy) !== null;
  } catch {
    return !1;
  }
}
function wN() {
  window.clearTimeout(ld), j.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(hy, "panned");
  } catch {
  }
}
function xN() {
  !b.project || zp === b.project || bN() || (zp = b.project, j.canvasHints.hidden = !1, window.clearTimeout(ld), ld = window.setTimeout(() => {
    j.canvasHints.hidden = !0;
  }, 5e3));
}
let ci = 0;
async function bt(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++ci, r = await Ol(n, e);
  if (o !== ci || b.project !== n) return;
  const s = await (t ? ca : Fd)(n, r);
  o !== ci || b.project !== n || jN(n, s);
}
const ot = /* @__PURE__ */ new Map(), nn = /* @__PURE__ */ new Map();
nx({
  wrote(e, t) {
    nn.get(e)?.wrote(t), _o.close(e);
  },
  took: (e, t, n, o) => nn.get(e)?.took(t, n, o),
  lostWrite: (e, t) => nn.get(e)?.lostWrite(t),
  lostStep: (e, t, n) => nn.get(e)?.lost(t, n)
});
const my = new $w();
let ea = !1;
function Fp(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Ol(e, t = null) {
  const n = my.start(e);
  let o;
  try {
    o = await Pd(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = Fp(ot.get(e), r);
  n(!0) && (ot.set(e, o), o?.undoStep !== void 0 && !nn.has(e) && nn.set(e, new nE(o)), Ad(e, o?.root ?? null), o && r && Tt.note(e, o.pages, r, !0));
  const a = ot.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = Ow(a, i ? t : lr(e) ?? Ld(e));
  return e === b.project && (r && da(e, tt({ project: e, document: r })), Oi(), $i(), r && !j.canvas.hidden && !kt && Fp(a, r) !== s && ss()), c;
}
function hs(e, t = 0) {
  Ol(e).then((n) => {
    e !== b.project || !b.document || (n !== lr(e) ? Ve("follow pages", () => bt(), "background") : Ra && SN(e, b.document.id));
  }).catch((n) => {
    t === 0 && Rt("pages", n);
    const o = Xo(n) ? void 0 : Ys[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && hs(e, t + 1);
    }, o);
  });
}
let _p = null;
function SN(e, t) {
  const n = ot.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || _p === o || (_p = o, Hn(!1, { project: e, documentId: t }));
}
function _s() {
  Tt.doubt(), b.project && ot.get(b.project) && hs(b.project);
}
function $u(e) {
  Tt.forget(e), ot.delete(e), nn.delete(e), _o.close(e), my.release(e), Ad(e, null), da(e, null);
}
function jN(e, t) {
  b.document && b.document.id !== t.id && (CN(t.id), Ut?.keep(), b.drag && sa(b.drag), b.drag = null, b.selection = [], Kt());
  const n = tt({ project: e, document: t.id });
  da(e, n), Ld(e) !== n && rl(e, n), pr(t, !0), Oi();
}
const di = /* @__PURE__ */ new Set();
function $i() {
  if (!b.project) return;
  const e = ot.get(b.project), t = (n) => [...di].some((o) => o.project === b.project && o.direction === n);
  e ? (Mr(j.undo, e.canUndo || t("redo")), Mr(j.redo, e.canRedo || t("undo"))) : yn && (Mr(j.undo, yn.position !== 0), Mr(j.redo, yn.position < yn.head));
}
function Mr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function kN(e, t) {
  const n = ot.get(e) ?? null;
  ot.set(t, n);
  const o = nn.get(e);
  o && nn.set(t, o), Ad(t, n?.root ?? null), da(t, lr(e)), rl(t, Ld(e));
}
function So() {
  const e = b.project ? ot.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function Qo() {
  return b.project ? lr(b.project) ?? ot.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Oi() {
  const e = b.project ? ot.get(b.project) ?? null : null, t = b.project ? lr(b.project) : null;
  Hw({
    index: qw(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: ea,
    open: !!(b.project && b.document)
  });
}
function zl() {
  const e = b.project ? ot.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function gy(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = zd(zl(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function vy(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function CN(e) {
  const t = Qo();
  if (!b.document || !t || t === e || j.canvas.hidden) return;
  if (In(), Na(), b.zoom === null || !b.pan || !Uo) {
    b.pan = null;
    return;
  }
  const n = zd(zl(), t, Uo, Uo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Tt = new gn(j.pageStack, {
  fetch: (e, t, n, o, r) => Nh(
    Yo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => hs(e),
  refused: Xo,
  text: (e, t) => {
    switch (e) {
      case "name":
        return f("pages.pageName", { index: t });
      case "duplicate":
        return f("pages.duplicateNumbered", { index: t });
      case "addAfter":
        return f("pages.addAfter", { index: t });
      case "insert":
        return f("pages.insertHere");
      case "show":
        return f("pages.showPage", { index: t });
      case "addTitle":
        return f("pages.addTitle");
      case "add":
        return f("pages.add");
    }
  },
  show: (e) => {
    gs("show page", () => zu(e), !1);
  },
  duplicate: (e) => {
    ea || Ey(e);
  },
  addAt: (e) => {
    ea || Cy(e > 0 ? So()[e - 1] ?? null : null);
  },
  regions: () => es,
  loading: () => xa.pendingKey !== null || _n.pendingKey !== null
});
function yy(e) {
  const t = b.document;
  if (!b.project || !t) {
    Tt.layout(null);
    return;
  }
  const n = zl(), o = zd(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === ot.get(b.project)?.pages, s = ar().bleed ? (Zw(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Tt.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ms(e = kt !== null || jo !== 0) {
  if (!b.document || j.canvas.hidden || !Bn) return;
  const t = kt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Bn.left - er.x, y: Bn.top - er.y, width: ud.width, height: ud.height };
  by.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Fi * n,
    width: o.width * n,
    height: o.height * n
  }), Tt.look({ rect: o, zoom: Fi * n, density: window.devicePixelRatio || 1, moving: e }), Qn.viewChanged(), b.drag?.moved && rs(b.drag);
}
const by = new Ew(Z("rulers"), Z("page-marks"));
function wy() {
  j.workspace.classList.toggle("show-rulers", ar().rulers);
}
wy();
Sh(() => {
  wy(), Uo && yy(Uo), ms(), ta();
});
let cd = null, Bo = null;
const vo = document.createElement("div");
vo.id = "guide-readout";
vo.setAttribute("aria-hidden", "true");
vo.hidden = !0;
document.body.append(vo);
function Ou(e) {
  return Bo && We(Bo.target) ? { ...e.canvas, guides: Bo.list } : e.canvas;
}
function xy(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Qn = new $E({
  target: rt,
  isShown: (e) => We(e) && !j.canvas.hidden,
  page(e) {
    const t = j.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!ar().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + yf : n < o.top + yf;
  },
  capture(e, t) {
    try {
      t ? j.canvas.setPointerCapture(e) : j.canvas.hasPointerCapture(e) && j.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    cd = e, ta();
  },
  commit(e, t) {
    const n = Sy(e, t);
    n && Rt("edit guides", n);
  },
  click(e) {
    const t = xy(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], It(), lt(), ct());
  }
});
function Sy(e, t) {
  if (b.document && We(t))
    try {
      const o = ox(e, Ou(b.document));
      Bo = { target: t, list: o };
    } catch (o) {
      if (o instanceof Rh) return o;
      throw o;
    }
  const n = Bo;
  return e.kind === "add" && !ar().guides && tl("guides"), ta(), ye("edit guides", (o) => zw(e, o.canvas), void 0, t).finally(() => {
    Bo === n && (Bo = null, ta());
  }), null;
}
function ta() {
  j.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = rt();
  if (vo.hidden = !cd, !e || !t) return wp(null);
  const n = Ou(e), o = Md(n), r = cd, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  by.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (vo.textContent = r.position !== null ? f("guides.readout", { position: ge(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), vo.style.left = `${r.pointer.x + 14}px`, vo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = ar();
  if (a && i) {
    const c = j.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => Rd(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", Oh(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => Qn.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          xy(m, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      j.overlay.insertBefore(u, c);
    }
  }
  wp({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Qn.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function gs(e, t, n = !0) {
  const o = b.project;
  o && await Ve(e, async () => {
    ay(o), await t(o);
  }, n ? "write" : "read");
}
const na = /* @__PURE__ */ new Set();
function jy(e, t, n) {
  for (const o of na)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function ky() {
  return b.project ? { project: b.project, pages: So() } : null;
}
let Nt = null, zi = null;
function wa(e, t, n = ky()) {
  if (n) {
    if (na.add(n), n.project !== b.project) return Rt(e, new Te("editNotSent", "edit not sent", null));
    gs(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        ea = !0, Oi();
        const s = n.pages, a = await rx(o, await r.change, s);
        jy(o, s, a.pages), await bt(r.show(a)), he(r.message(a));
      } finally {
        na.delete(n), ea = !1, Oi();
      }
    });
  }
}
function Cy(e) {
  wa("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: Ny(n, n.pageIds[0]) })
  }));
}
function Ey(e, t) {
  wa("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: Ny(n, n.pageIds[0]) })
  }), t);
}
async function zu(e) {
  if (!b.project) return;
  await bt(e, !0);
  const n = So();
  he(f("pages.shown", { index: n.indexOf(Qo() ?? "") + 1, count: n.length }));
}
function Ny(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Kn = document.createElement("input");
Kn.type = "file";
Kn.multiple = !0;
Kn.accept = "image/png,image/jpeg,image/webp,image/gif";
Kn.hidden = !0;
document.body.append(Kn);
Kn.addEventListener("change", () => {
  const e = [...Kn.files ?? []];
  Kn.value = "";
  const t = zi ?? Nt;
  if (zi = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  wa("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Td(s, tt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Ge("pages.imagesAdded", a.pageIds.length)
  }), o);
});
sx({
  previous: () => Vp(-1),
  next: () => Vp(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Cy(Qo()),
  menuOpens: () => {
    Nt && (Nt !== zi && na.delete(Nt.basis), Nt.content && rn.delete(Nt.content));
    const e = Qo(), t = ky(), n = mr(rt());
    Nt = e && t ? { page: e, basis: t, content: n } : null, t && na.add(t), n && rn.add(n);
  },
  duplicate: () => {
    Nt && Ey(Nt.page, Nt.basis);
  },
  addImages: () => {
    zi = Nt, Kn.click();
  },
  moveUp: () => Bp(-1),
  moveDown: () => Bp(1),
  remove: () => {
    Nt && EN(Nt);
  }
});
function EN({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && rn.add(o), wa("remove page", (r, s) => {
    o && rn.delete(o);
    const a = r.indexOf(e), i = ot.get(s);
    if (!i || a < 0) throw new Te("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === Qo() ? Nx(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Te("versionConflict", "the page is not known", null);
    return { change: (async () => (await Px([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => f("pages.removed") };
  }, t);
}
function Bp(e) {
  if (!Nt) return;
  const { page: t, basis: n } = Nt;
  wa("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function Vp(e) {
  gs("show page", async () => {
    const t = So()[So().indexOf(Qo() ?? "") + e];
    t && await zu(t);
  }, !1);
}
function pr(e, t = !1) {
  b.document && e.id !== b.document.id && (tr(), Ui?.());
  const n = document.activeElement;
  !(oa.held() !== null && n instanceof Element && n.matches("button, summary, input[type=checkbox], input[type=radio]")) && b.selection.length && n instanceof HTMLElement && [j.inspector, j.advancedInspector, j.positionFields].some((u) => u.contains(n)) && n.blur(), Rr && Re(e) === Rr.version && (Rr.revision ?? mt(e)) === mt(e) && zy(Rr.from, Ct(e)), e !== Hp && (Hp = e, Tn += 1, Fh());
  const r = b.document;
  b.document = e, Uu(e), Qn.pageChanged(), Hv(e);
  const s = r !== e && (!r || Re(r) !== Re(e) || JSON.stringify(r) !== JSON.stringify(e));
  b.project && ot.get(b.project)?.pages.find((u) => u.pageId === e.id)?.revision === void 0 && Tt.store.note(gn.key(b.project, e.id), { version: Re(e) }, s && r?.id === e.id), ue.active && s && (ue.active.record.thumbnailRevision++, dn()), Ah(b.project, e);
  const a = new Set(Le(Me(e)).map(({ layer: u }) => u.id));
  b.selection.every((u) => a.has(u)) || (b.selection = b.selection.filter((u) => a.has(u))), j.version.textContent = ge(Re(e)), j.canvasEmpty.hidden = !0, j.canvas.hidden = !1, j.canvasControlsRoot.hidden = !1, bd && (bd = !1, Ro(!0, !1)), xN(), Dd(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: i } = b;
  (wn !== null || i && s) && Re(e) !== wn && (Kt(), i && (i.previewActive = !1, i.adoptedDelta = void 0));
  const c = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, d = c !== fd;
  fd = c, MN(e), ss(), _u(), d ? no() : Bu(), It(), ct(), Ky(), Ut?.form.isConnected && !b.selection.length && Ut.target.project === b.project && Ut.target.document === e.id ? Ut.follow(e) : lt(), Py(t);
}
function Py(e = !1) {
  !e && b.project && ot.get(b.project) && hs(b.project), NN().catch((t) => Rt("presets", t)), qN().catch((t) => Rt("history", t));
}
let dd = 0;
async function NN() {
  if (!b.project) return;
  const e = ++dd, t = await Ww(b.project);
  e === dd && (b.presets = t);
}
const PN = 110, Ty = 96, TN = 96;
let kt = null, Gn = 0, jo = 0, Fi = 1, er = { x: 0, y: 0 }, Fu = null, ud = { width: 0, height: 0 }, Uo = null, Bn = null, fd = null;
function vn() {
  j.canvas.dataset.view = kt !== null || jo !== 0 ? "moving" : xa.pendingKey !== null || _n.pendingKey !== null ? "loading" : "settled";
}
function My() {
  vn(), Tt.pump();
}
const xa = new uv({ onIdle: My }), _n = new uv({ onIdle: My });
let Ns = 0, _i = null, Tn = 0, Hp = null, es = !1, qp = null, Ls = null, Yn = null, Wo = null, ui = null;
async function Ry() {
  await Promise.all([xa.idle(), _n.idle(), Tt.idle()]);
}
function MN(e) {
  if (!b.project) return;
  const t = gn.key(b.project, e.id);
  if (ui === t) return;
  const n = ui !== null;
  if (ui = t, !n) return;
  ts(), Bi(null), Yn = null;
  const o = Tt.held(b.project, e.id, hr());
  o && (Bi(o.url), Yn = { project: b.project, revision: Tn, scale: o.scale });
}
function Bi(e) {
  const t = j.canvasImage.src;
  e === null ? j.canvasImage.removeAttribute("src") : j.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Tt.store.owns(t) && URL.revokeObjectURL(t);
}
function _u(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Re(b.document), o = Tn, r = hr(), s = zl().length > 1 ? gn.key(t, b.document.id) : null, a = s === null ? null : Tt.store.content(s);
  _i = r, Ns += 1;
  const i = Ns;
  xa.request(`${t}
${n}
${r}
${Ns}`, async (c) => {
    let d;
    try {
      d = await Nh(Yo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || Lh(g)) return;
      e === 0 && Rt("preview", g);
      const y = Xo(g) ? void 0 : Ys[e];
      if (y === void 0) {
        Ns === i && !Xo(g) && (_i = null);
        return;
      }
      window.setTimeout(() => {
        Ns === i && b.project === t && Tn === o && _u(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || Tn !== o)
      return;
    const { blob: p, revision: h } = d, m = s !== null && a !== null ? Tt.store.answered(s, a, h) : null;
    Bi((s !== null && m !== null ? Tt.store.put(s, m, r, p) : null) ?? URL.createObjectURL(p)), Yn = { project: t, revision: o, scale: r }, !b.drag && (wn === null || n >= wn) && Kt(), j.canvasImage.dataset.previewName = u.name ?? t, j.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), Wo && !Ay() && ts(), Ly(), sN();
  }), vn();
}
function RN() {
  !b.document || hr() === _i || _u();
}
function vs() {
  const e = window.getComputedStyle(j.stage), t = (n) => {
    const o = Number.parseFloat(n);
    return Number.isFinite(o) ? Math.max(0, o) : 0;
  };
  return {
    left: t(e.paddingLeft),
    right: t(e.paddingRight),
    top: t(e.paddingTop),
    bottom: t(e.paddingBottom)
  };
}
function Sa(e = vs()) {
  if (!b.document) return 1;
  const t = Math.max(1, j.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, j.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function ja() {
  return b.zoom ?? Sa();
}
function hr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return fv(b.document.canvas, ja() * e);
}
function Iy() {
  return Fi * (window.devicePixelRatio || 1);
}
function Ay() {
  return !es || !b.document || j.canvas.hidden ? !1 : pv(hr(), Iy());
}
function ts() {
  const e = Wo;
  Wo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Ly() {
  const e = Wo;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Tn, n = Yn !== null && Yn.project === e.project && Yn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Up() {
  es && (es = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ts());
}
function Bu() {
  if (!b.project || !b.document || j.canvas.hidden || !Ay()) {
    _n.cancel();
    const u = b.document ? hr() : 0;
    (!es || !b.document || j.canvas.hidden || Yn !== null && Yn.scale >= u) && ts(), vn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Re(b.document), o = Tn, r = window.devicePixelRatio || 1, s = Iy(), a = hv(t, Xu(j.canvas), nr()), i = a && mv(t, a, s, Math.round(TN * r));
  if (!a || !i) {
    _n.cancel(), ts(), vn();
    return;
  }
  const c = Wo;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && gv(c.region, a, t, 0.5 / i.scale)) {
    _n.cancel(), vn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === qp) {
    _n.cancel(), vn();
    return;
  }
  _n.request(d, async (u) => {
    let p;
    try {
      const w = await el(
        Yo(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = TC(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !cp(C, i.pixels)) {
        Up();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || Lh(w)) return;
      w instanceof Te && w.code === "previewTooLarge" ? qp = d : Xo(w) ? Rt("preview", w) : IN(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const m = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || Tn !== o, y = m && cp({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && Up(), g || !y) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = Wo;
    Wo = { project: e, revision: o, region: i, url: p, image: h }, Ls = null, Ly(), j.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), vn();
}
function IN(e, t) {
  const n = { key: e, count: Ls?.key === e ? Ls.count + 1 : 1 };
  n.count === 1 && Rt("preview", t);
  const o = Ys[n.count - 1];
  Ls = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    Ls === n && jo === 0 && Bu();
  }, o);
}
function AN() {
  b.document && hv(b.document.canvas, Xu(j.canvas), nr()) && RN(), Bu();
}
function It() {
  fN.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: Jr.held(),
    query: Zs,
    history: yn,
    dock: Xr,
    thumbnails: LN()
  });
}
let Wp = null, Kp = null;
function LN() {
  return b.project !== Wp && (Wp = b.project, ax(b.project)), !b.project || !b.document || (b.document !== Kp && (Kp = b.document, Fh()), Le(Me(b.document)).length > ix) ? null : {
    project: b.project,
    version: Re(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function Vu(e, t) {
  let n = { x: 0, y: 0 }, o = t;
  for (; o !== null; ) {
    const r = e.find(({ layer: s }) => s.id === o);
    if (!r || (r.layer.transform.rotation ?? 0) !== 0) return null;
    n = {
      x: n.x + r.layer.transform.x,
      y: n.y + r.layer.transform.y
    }, o = r.parent;
  }
  return n;
}
function Hu(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return Vu(e, t);
}
function ct() {
  Di.reposition();
  for (const c of [...j.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (ta(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Le(Me(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = Hu(n, d);
    return u ? [{
      layer: c,
      x: c.transform.x + u.x,
      y: c.transform.y + u.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (u) => {
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((p) => p !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), It(), lt(), ct();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), or(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), It(), lt(), ct(), aa(u.clientX, u.clientY);
    }), yN(d), j.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  Ku(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Dl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), aa(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => vt(c))) {
    a.addEventListener("pointerdown", (d) => Cc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && or(u.id);
    }), id() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of id() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Cc(p, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Cc(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => Qr(c)).filter(Boolean).join("; ");
  j.overlay.append(a);
}
j.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== j.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let Ut = null, Wa = null;
const DN = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ka = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function $N(e) {
  const t = rt();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = ue.active?.record.canvasDrafts;
  let s = yE(r?.get(t.document), n);
  const a = document.createElement("form");
  a.id = "canvas-settings", a.className = "canvas-settings", a.setAttribute("aria-label", f("canvas.settingsLabel")), a.innerHTML = [
    '<h2 data-i18n="common.canvas">Canvas</h2>',
    '<div class="property-grid"><div class="field" id="canvas-width-mount"></div><div class="field" id="canvas-height-mount"></div></div>',
    '<div class="canvas-background-field"><span data-i18n="common.background">Background</span><div id="canvas-background-paint"></div></div>',
    '<div id="canvas-background-image-mount"></div>',
    '<div class="canvas-transparent" id="canvas-transparent-mount"></div>',
    '<fieldset class="canvas-anchor-fieldset" aria-describedby="canvas-anchor-hint">',
    '<legend data-i18n="canvas.anchor">Anchor</legend><div class="canvas-size-anchor-grid" id="canvas-size-anchor-grid"></div>',
    '<p id="canvas-anchor-hint" class="hint" data-i18n="canvas.anchorHint">Keep this point fixed when resizing. Layers keep their size.</p></fieldset>',
    ...Nr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ka[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ka[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${mn.map(($) => `<div class="field" id="canvas-${P}-${$}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let $ = P();
    return Ce.push(() => $()), () => ki(() => {
      $(), $ = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const m = (P, $) => {
    P.disabled = !$, $ ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of Mi) {
    const $ = `canvas-${P.replace(".", "-")}`;
    Ce.push(Lt(i(`${$}-mount`), {
      id: $,
      label: () => g(P),
      value: Kr(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(V) {
        if (d.get(P) === V) return;
        const I = V;
        d.set(P, I), u.set(I, P), D();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: Ba(s, n, "margins"), bleed: Ba(s, n, "bleed") }, x = {}, w = Object.fromEntries(Nr.map((P) => [P, c(() => zs(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: y[P],
    onChange($) {
      if (y[P] = $, !$ || Ba(s, n, P)) return;
      const V = mn.filter((X) => !s.texts[`${P}.${X}`]?.bad), I = [x[P], ...V].find((X) => X && V.includes(X));
      if (!I) return;
      const q = Kr(s, n, `${P}.${I}`);
      for (const X of mn) C(`${P}.${X}`, q);
      H();
    }
  }))]));
  for (const P of Nr)
    Ce.push(ft(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Ka[P].clear),
      variant: "subtle",
      onClick() {
        for (const $ of mn) C(`${P}.${$}`, "");
        H();
      }
    }));
  function C(P, $) {
    const V = d.get(P);
    V && (V.value = $), gp(s, n, P, $, !1);
  }
  let S = "#ffffff", k = !1;
  const N = () => {
    S = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const A = c(() => Uv(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: S,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      S = P, k && (k = !1, O()), Gc(s, n, S, k), D();
    }
  })), O = c(() => zs(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, A()), Gc(s, n, S, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const L = c(() => w1(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ye(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const $ = T?.fit ?? "fill";
      Zo("upload canvas background image", async (V, I) => {
        const { asset: q, revision: X } = await gb(V, I, P);
        return ir(V.project, tt(V), { op: "updateCanvas", backgroundImage: { asset: q.id, fit: $ } }, Re(I), !1, X);
      }, t);
    }
  })), M = j1(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ce.push(M.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Wa?.document === t.document && (_.textContent = Wa.message, _.hidden = !1), Wa = null, Ce.push(ft(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => f("canvas.reset"),
    title: () => f("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, D();
    },
    onClick: () => {
    }
  })), Ce.push(ft(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => f("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      p = P, D();
    },
    onClick: () => {
    }
  }));
  function D() {
    if (!p || !h || d.size < Mi.length) return;
    for (const [V, I] of d) {
      const q = hE(s, n, V);
      I.setCustomValidity(q ? f(DN[q]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !Ri(s), M.setState(s.anchor ?? "top-left", !Ri(s));
    const P = mE(s, n).map((V) => {
      if (V === "background") {
        const q = n.background ?? null, X = q === null ? f("canvas.transparentBackground") : typeof q == "string" ? q : f("paint.gradient");
        return `${f("common.background")}: ${X}`;
      }
      return `${V.includes(".") ? `${f(Ka[V.split(".")[0]].label)} ` : ""}${g(V)}: ${Wr(n, V) || "–"}`;
    }), $ = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== $ && (z.textContent = $), z.hidden = !$, m(p, !vc(s)), m(h, !vc(s));
  }
  function H() {
    _.hidden = !0, _.textContent = "", D();
  }
  const F = (P) => {
    const $ = P.target, V = $ instanceof HTMLInputElement ? u.get($) : void 0;
    if (V && $ instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[V]?.bad) && gp(s, n, V, $.value, $.validity.badInput);
      const I = Nr.find((q) => V.startsWith(`${q}.`));
      if (I && P.type === "input" && (x[I] = V.split(".")[1]), I && y[I] && P.type === "input" && !$.validity.badInput)
        for (const q of mn) `${I}.${q}` !== V && C(`${I}.${q}`, $.value);
    }
    H();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const $ = s.badColor !== void 0;
    s = Kc(), _.hidden = !0, $ && A(), b.document?.id === t.document && E(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !p || p.disabled || !a.reportValidity()) return;
    const $ = gE(s, n);
    if ($) {
      _.textContent = f(
        $.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge($.total), size: ge($.size) }
      ), _.hidden = !1;
      return;
    }
    const V = s, I = Object.keys(V.texts).length > 0;
    s = Kc(), H(), R(), ye("update canvas", (q) => Lv(V, q.canvas), (q) => {
      const ee = We(t) && Ut?.target.document === t.document;
      ee && Ut.keep(), r?.set(t.document, vE(V, r.get(t.document))), ee && (I && q instanceof Te && Xo(q) && (Wa = { document: t.document, message: ps(q) }), Ut = null, lt());
    }, t);
  });
  function R() {
    vc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function E(P) {
    const $ = { color: S, transparent: k }, V = n;
    n = P.canvas, Av(s, n);
    for (const [q, X] of d) {
      const ee = Wr(n, q);
      !s.texts[q] && (X.value !== ee || X.validity.badInput) && (X.value = ee);
    }
    for (const q of Nr) {
      const X = Ba(s, n, q), ee = mn.some((oe) => s.texts[`${q}.${oe}`]);
      X === y[q] || X && (ee || JSON.stringify(V[q]) === JSON.stringify(n[q])) || (y[q] = X, w[q]());
    }
    N(), !jc($.color, S) && !a.querySelector("[data-unapplied-paint]") && A(), $.transparent !== k && O();
    const I = n.backgroundImage ?? null;
    (!jc(I, T) || !jc(o, P.assets ?? [])) && (T = I, o = P.assets ?? [], L()), D();
  }
  Ut = { target: t, form: a, follow: E, keep: R }, D(), e.append(a);
}
function Or(e, t) {
  const n = tN(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return $y.push(n.destroy), n.body;
}
const Dy = [], Ce = [], $y = [];
let yo = 0;
function Sc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(Uv(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function jc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Gp(e, t) {
  const n = FC({ store: () => go }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Dy.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Yp = "";
function ON(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Yp && e.length === 1 && e[0]?.type === "text" && (Lo("properties"), window.matchMedia("(max-width: 720px)").matches && !zr() && Dn(!0)), Yp = t;
}
let Vi = !1;
const oa = oE(
  (e) => e instanceof Element && [j.inspector, j.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = mr(rt());
    return e && b.document ? { basis: e, doc: Ct(b.document) } : null;
  },
  () => {
    Vi && (Vi = !1, lt());
  }
);
function zN(e, t) {
  const n = oa.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return mr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && We(e) ? Xp(Ct(b.document)) : /* @__PURE__ */ new Map(), s = Xp(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [u, p] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!u || !p))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(u[h]) !== JSON.stringify(p[h]) && (o.broken = !0);
  }
  return o;
}
function Xp(e) {
  return new Map(Le(Me(e)).map(({ layer: t }) => [t.id, t]));
}
function lt() {
  const e = oa.held();
  if (e && We(e.basis.target)) {
    Vi = !0, qu(), ws(ht());
    return;
  }
  oa.drop(), Vi = !1, ki(FN);
}
function FN() {
  Ut?.keep(), Ut = null;
  for (const M of Dy.splice(0)) M.destroy();
  for (const M of Ce.splice(0)) M();
  for (const M of $y.splice(0)) M();
  Uc(j.inspector), Uc(j.advancedInspector), j.inspector.replaceChildren(), j.advancedInspector.replaceChildren();
  let e = j.advancedInspector;
  const t = (M) => (e = Or(j.advancedInspector, M), e), n = ht(), o = n.length === 1 ? n[0] ?? null : null;
  ON(n);
  const r = n.map((M) => M.id).join(",");
  if (r !== Op && (uo.clear(), Op = r), ws(n), j.inspector.hidden = n.length === 0, qu(), n.length === 0) {
    const M = document.createElement("p");
    if (M.className = "empty-panel-copy", M.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", M.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(M), b.document) {
      const B = Or(j.advancedInspector, "Canvas");
      $N(B);
      const z = rt();
      z && Ce.push(BE(Or(j.advancedInspector, "Guides"), (_) => {
        const D = Sy(_, z);
        return D && Ov(D);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((M) => !vt(M));
  let a = 0;
  const i = (M, B, z, _ = s, D = "toolbar-action", H, F = !1) => {
    const R = document.createElement("span");
    return R.className = "inspector-button-host", R.style.display = "contents", Ce.push(ft(R, {
      id: `inspector-action-${++a}`,
      label: () => f(M),
      icon: B,
      className: D,
      iconOnly: F,
      tooltip: !0,
      disabled: _,
      onMount(E) {
        H?.(E);
      },
      onClick: z
    })), R;
  };
  if (o?.type === "text") {
    const M = document.createElement("label");
    M.className = "toolbar-field toolbar-font", M.append($p("editor.fontFamily")), M.firstElementChild?.classList.add("sr-only");
    const B = Gp(o, s);
    M.append(B.root), j.inspector.append(M);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ce.push(Lt(z, {
      id: "toolbar-font-size",
      label: () => f("editor.fontSize"),
      title: () => f("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (H) => {
        ye("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(H)
        });
      }
    })), j.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Sc(
      _,
      "text-color",
      f("editor.textColour"),
      o.color ?? "#000000",
      s,
      (H) => {
        ye("change colour", { op: "update", id: o.id, color: H });
      },
      "toolbar-colour",
      void 0,
      !0
    ), j.inspector.append(_);
    for (const [H, F] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const R = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[H], E = i(R, F, () => {
        ye(`align text ${H}`, { op: "update", id: o.id, align: H });
      }, s, "icon-button toolbar-icon", (P) => {
        const $ = (o.align ?? "left") === H;
        P.dataset.textAlign = H, P.classList.toggle("selected", $), P.setAttribute("aria-pressed", String($));
      }, !0);
      j.inspector.append(E);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", j.inspector.append(D);
  } else {
    const M = document.createElement("span");
    M.className = "selection-label", n.length === 1 ? M.textContent = o?.type ?? f("editor.layerGeneric") : (M.dataset.i18nCount = "editor.layerCount", M.dataset.count = String(n.length), M.textContent = Ge("editor.layerCount", n.length)), j.inspector.append(M);
  }
  const c = n.map((M) => M.id);
  if (j.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ye("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ye("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => oo(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const M = i("layers.groupButton", "ph-stack", () => {
      ye("group", { op: "group", ids: c });
    });
    M.toggleAttribute("data-once", !0), j.inspector.append(M);
  }
  if (j.inspector.append(i("editor.duplicate", "ph-copy", () => {
    sn("duplicate", c.map((M) => ({ op: "duplicate", id: M })));
  })), !o) {
    const M = document.createElement("p");
    M.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    M.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", M.textContent = z ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(M);
    return;
  }
  const d = Qr(o);
  if (d) {
    const M = document.createElement("p");
    M.className = "guarded-note", M.textContent = d, e.append(M);
  }
  const u = (M, B, z, _ = "number", D, H, F = !1) => {
    const R = document.createElement("div");
    R.className = "field", Ce.push(Lt(R, {
      id: H ?? `field-${M.replaceAll(".", "-")}`,
      label: () => f(M),
      value: B,
      type: _,
      className: H,
      disabled: d !== null || F,
      list: D,
      scrub: M === "properties.fontSize" ? { min: 1 } : M === "properties.cornerRadius" || M === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(E) {
        if (E === B) return;
        const P = z(E);
        P && ye(`change ${f(M)}`, P);
      }
    })), e.append(R);
  }, p = (M, B, z, _, D, H = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ce.push(Lt(F, {
      id: B,
      label: () => f(M),
      value: z,
      className: B,
      disabled: d !== null || H,
      options: _,
      onCommit: D
    })), e.append(F);
  }, h = (M, B, z, _, D) => {
    const H = document.createElement("div");
    H.className = "field paint-field", Sc(
      H,
      B,
      f(M),
      z,
      d !== null,
      (F) => {
        ye(`change ${f(M)}`, _(F));
      },
      B,
      D ? {
        label: f("canvas.none"),
        className: D.className,
        title: f("canvas.removeColor", { label: f(M).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(H);
  };
  if (o.type === "text") {
    e = t("Typography");
    const M = document.createElement("span");
    M.style.display = "contents", Ce.push(ft(M, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => or(o.id)
    })), e.append(M);
    const B = go.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, D), B) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const q = go.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (q)
        yv(I, q);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = f("fonts.previewUnavailable"), I.append(X);
      }
      z.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = f("properties.fontMissing");
      const q = document.createElement("span");
      q.style.display = "contents", Ce.push(ft(q, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ve("fonts", () => rr(!0), "read");
        }
      })), z.append(I, q);
    }
    e.append(z);
    const H = document.createElement("label");
    H.className = "field", H.append($p("properties.font"));
    const F = Gp(o, d !== null);
    H.append(F.root), e.append(H), u("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const R = bv(o.fontFamily, go.faces);
    if (R.length) {
      const I = o.fontWeight ?? 400, q = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...R.filter((ee) => ee.style === q).map((ee) => ee.weight),
        I
      ])].sort((ee, oe) => ee - oe);
      p(
        "properties.weight",
        "font-weight",
        String(I),
        X.map((ee) => ({ value: String(ee), label: String(ee) })),
        (ee) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(ee) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const E = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, $ = R.filter((I) => I.weight === P).map((I) => I.style === "oblique" ? "italic" : I.style), V = R.length ? [.../* @__PURE__ */ new Set([...$, E])] : [E];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      V.map((I) => ({ value: I, label: I })),
      (I) => {
        ye("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        ye("change vertical align", { op: "update", id: o.id, verticalAlign: I });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, color: I })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: o.stroke?.width ?? 1 } }),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => ({ op: "update", id: o.id, stroke: { color: o.stroke?.color ?? "#000000", width: Number(I) } })), b.project && b.document) {
      const I = Qp(b.project, b.document, o), q = document.createElement("div");
      e.append(q), Ce.push(v1(q, {
        capture: I,
        layer: o,
        drafts: Yr,
        disabled: d !== null,
        fonts: { store: () => go },
        submit: JN,
        reload: async () => {
          const X = await Mt.outcome("reload runs", async () => {
            if (b.project !== I.project || b.document?.id !== I.document) throw new Error(f("runs.notSent"));
            const ee = await ca(I.project, tt(I));
            if (b.project !== I.project || b.document?.id !== I.document) throw new Error(f("runs.notSent"));
            const oe = Le(Me(ee)).find((ce) => ce.layer.id === I.layer)?.layer;
            if (!oe || oe.type !== "text") throw new Error(f("runs.notSent"));
            Yr.set($l(I), Kv(Qp(I.project, ee, oe))), pr(ee);
          }, { reads: !0 });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (M, B, z) => {
    const _ = `transform-${M.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push(Lt(D, {
      id: _,
      label: () => f(M),
      value: B,
      type: "number",
      scrub: M === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : M === "properties.width" || M === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(H) {
        const F = z(H);
        F && ye(`change ${f(M)}`, F);
      }
    })), m.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (M) => Jp(o, Number(M), y.y)), g("properties.y", String(y.y), (M) => Jp(o, y.x, Number(M))), g("properties.width", String(y.width), (M) => Zp(o, Number(M), y.height)), g("properties.height", String(y.height), (M) => Zp(o, y.width, Number(M))), g("properties.rotation", String(y.rotation ?? 0), (M) => ({ op: "rotate", id: o.id, degrees: Number(M) })), g("properties.opacity", String(o.opacity ?? 1), (M) => ({ op: "update", id: o.id, opacity: Number(M) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    lx.map((M) => ({ value: M, label: M })),
    (M) => {
      ye("change fit", { op: "update", id: o.id, fit: M });
    }
  ), o.type === "image")) {
    const M = dN(o), B = uN(o), z = B?.width ?? null, _ = B?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, H = document.createElement("p");
    H.className = "hint";
    const F = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    H.dataset.i18n = F, H.textContent = f(F), e.append(H);
    const R = M ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, E = (I, q, X, ee) => {
      u(I, String(X), (oe) => ee(Number(oe)), "number", void 0, q, !D);
    }, P = (I) => !Number.isFinite(I.x) || !Number.isFinite(I.y) || !(I.width > 0) || !(I.height > 0) ? null : { op: "update", id: o.id, crop: I };
    E("canvas.cropX", "crop-x", R.x, (I) => P({ ...R, x: I })), E("canvas.cropY", "crop-y", R.y, (I) => P({ ...R, y: I })), E("canvas.cropWidth", "crop-width", R.width, (I) => P({ ...R, width: I })), E("canvas.cropHeight", "crop-height", R.height, (I) => P({ ...R, height: I }));
    const $ = document.createElement("div");
    $.className = "field";
    const V = document.createElement("span");
    V.style.display = "contents", Ce.push(ft(V, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || M === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), $.append(V), e.append($);
  }
  const x = Fw(o);
  if (x) {
    e = t("Generated");
    const M = document.createElement("p");
    if (M.className = "hint", M.dataset.i18n = "generated.inspectorHint", M.textContent = f("generated.inspectorHint"), e.append(M), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        wh.map((D) => ({ value: D, label: f(Pv[D]) })),
        (D) => {
          D !== _ && Zo(
            "change chart type",
            (H, F) => bf(
              H.project,
              tt(H),
              o.id,
              { chartType: D },
              Re(F),
              mt(F)
            ),
            void 0,
            (H) => he(f("generated.regeneratedVersion", { version: H.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ce.push(ft(z, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = rt(), D = eo("dialog", [o.id]);
        !_ || !D || sy.replace(x.kind, x.spec, (H) => "spec" in H ? vb(
          "replace generated spec",
          _,
          D,
          (F, R) => bf(
            F.project,
            tt(F),
            o.id,
            { spec: H.spec },
            Re(R),
            mt(R)
          ),
          (F) => he(f("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const M = Id(o), B = o.stroke?.color ?? ny, z = o.stroke?.width ?? oy, _ = (I, q, X, ee, oe, ce) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = I, Ee.textContent = f(I);
      const re = document.createElement("span");
      re.className = "shape-paint", Sc(
        re,
        q,
        f(I),
        X,
        d !== null,
        (G) => {
          ye(`change ${f(I)}`, oe(G));
        },
        q,
        {
          label: f("canvas.none"),
          className: `small ${q}-none`,
          title: f("canvas.removeColor", { label: f(I).toLowerCase() }),
          disabled: !ee,
          onClear: () => {
            ye(`clear ${f(I)}`, ce());
          }
        }
      ), ee || (re.title = f("canvas.noColor", { label: f(I).toLowerCase() })), fe.append(Ee, re), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? Iu,
      !!o.fill,
      (I) => ({ op: "update", id: o.id, fill: I }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (I) => ({ op: "update", id: o.id, stroke: { color: I, width: z } }),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(z),
      (I) => ({
        op: "update",
        id: o.id,
        stroke: { color: B, width: Number(I) }
      }),
      "number",
      void 0,
      "shape-stroke-width"
    ), M === "rect" && u(
      "properties.cornerRadius",
      String(_w(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (I, q) => {
      const X = uo.get(q);
      if (!X) return;
      const ee = document.createElement("span");
      ee.className = `control-error ${q}-note`, ee.textContent = X, I.append(ee);
    }, H = (I) => (q) => {
      uo.set(
        I,
        q instanceof Te ? ps(q) : String(q)
      ), lt();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const R = o.shape, E = M === "path" && typeof R.d == "string" ? R.d : "";
    Ce.push(Lt(F, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
      type: "textarea",
      value: E,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (I) => {
        const q = I.trim();
        !q || q === E || (uo.delete("path-d"), ye("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: q }
        }, H("path-d")));
      }
    })), D(F, "path-d"), e.append(F);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const $ = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Lt(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: $,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (I) => {
        const q = I.trim();
        uo.delete("dash");
        const X = q ? q.split(",").map((oe) => Number(oe.trim())) : [];
        if (X.some((oe) => !Number.isFinite(oe) || oe <= 0)) {
          uo.set("dash", f("canvas.dashPositiveError")), lt();
          return;
        }
        if (X.length > wf) {
          uo.set("dash", f("canvas.dashMaxError", { count: wf })), lt();
          return;
        }
        const ee = {
          ...o.stroke ?? { color: B, width: z },
          dashArray: X.length ? X : null
        };
        ye("change dash pattern", { op: "update", id: o.id, stroke: ee }, H("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const V = (I, q, X, ee) => {
      const oe = o.stroke?.[X], ce = typeof oe == "string" ? oe : null, fe = ce && !ee.includes(ce) ? [...ee, ce] : [...ee];
      p(I, q, ce ?? ee[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        const re = {
          ...o.stroke ?? { color: B, width: z },
          [X]: Ee
        };
        ye(`change ${f(I).toLowerCase()}`, { op: "update", id: o.id, stroke: re });
      });
    };
    if (V("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), V("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), M === "line") {
      const I = (q, X, ee) => {
        const oe = R[ee], ce = typeof oe == "string" && oe !== "none" && !["arrow", "circle"].includes(oe) ? ["none", "arrow", "circle", oe] : ["none", "arrow", "circle"];
        p(
          q,
          X,
          typeof oe == "string" ? oe : "none",
          ce.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ye(`change ${f(q).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [ee]: fe
            });
          }
        );
      };
      I("properties.markerStart", "shape-marker-start", "markerStart"), I("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = cN(o), C = [...lN];
  w && !C.includes(w) && C.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((M) => ({ value: M, label: M })), (M) => {
    if (M === (w ?? "none")) return;
    const B = M === "none" ? null : M === "rect" ? { shape: "rect", cornerRadius: Dp(o) } : { shape: M };
    ye("change clip", { op: "update", id: o.id, clip: B });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(Dp(o)),
    (M) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(M) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const S = document.createElement("div");
  S.className = "property-flags";
  const k = (M, B, z, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(zs(D, {
      id: B,
      label: () => f(M),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (H) => {
        ye(f(M).toLowerCase(), { op: "update", id: o.id, [z]: H });
      }
    })), S.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance");
  const N = o.blendMode ?? "normal", A = (M) => {
    ye("change blend mode", { op: "update", id: o.id, blendMode: M });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    N,
    kh.map((M) => ({ value: M, label: () => f(`blend.${M}`) })),
    A
  ), Ce.push(Gv(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: A
  })), _N(j.advancedInspector, o, d !== null), BN(j.advancedInspector, o, d !== null), VN(j.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(zs(T, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (M) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: M });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ce.push(zs(L, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Qr(o, !0) !== null,
    onChange: (M) => {
      ye(M ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: M });
    }
  })), O.append(T, L), e.append(O);
}
function kc(e) {
  const t = Os.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function _N(e, t, n) {
  const o = t.effects ?? [], r = Or(e, "Effects"), s = (p) => {
    ye("effects", { op: "update", id: t.id, effects: p });
  };
  for (const [p, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = kc(h.type), Os.some((S) => S === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const y = Uw(h);
    y.length > 1 && m.classList.add("multi");
    const x = (S) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${p}-${S.name}`;
      return Ce.push(Lt(k, {
        id: N,
        label: () => `${kc(h.type)} ${S.name === "degrees" ? f("effects.degrees") : h.type === "invert" && S.name === "amount" ? f("effects.amount") : S.name}`,
        value: String(S.value),
        type: S.kind === "color" ? "text" : "number",
        step: S.kind === "number" ? S.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = S.name;
        },
        onCommit: (A) => {
          const O = S.kind === "color" ? A.trim() : Number(A);
          typeof O == "number" && !Number.isFinite(O) || O !== S.value && s(o.map((T, L) => L === p ? { ...T, [S.name]: O } : T));
        }
      })), k;
    };
    if (y.length === 1 && y[0])
      m.append(x(y[0]));
    else if (y.length > 1) {
      const S = document.createElement("span");
      S.className = "effect-fields";
      for (const k of y) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, N.append(A, x(k)), S.append(N);
      }
      m.append(S);
    }
    const w = (S) => {
      const k = [...o], N = k[p], A = k[S];
      !N || !A || (k[p] = A, k[S] = N, s(k));
    }, C = (S, k, N, A, O) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ce.push(ft(T, {
        id: `effect-action-${t.id}-${p}-${S}`,
        className: S,
        label: k,
        title: k,
        icon: N,
        disabled: A,
        onClick: O
      })), T;
    };
    m.append(
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => w(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => w(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s(o.filter((S, k) => k !== p)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => s([...o, Jw(p)]);
  let c = Os[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Lt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: Os.map((p) => ({ value: p, label: () => kc(p) })),
    onCommit: (p) => {
      c = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(ft(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = j.advancedInspector.querySelector(".effect-chooser");
      p && (c = p.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ce.push(Gv(r, { kind: "effects", disabled: n, choose: i }));
}
function BN(e, t, n) {
  const o = Or(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = f("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(ft(d, {
      id: `preset-apply-${++yo}`,
      label: () => f("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        ye(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ft(u, {
      id: `preset-remove-${++yo}`,
      label: () => f("common.delete"),
      className: "small",
      onClick: () => {
        ye(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(u), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(ft(s, {
    id: `preset-save-${++yo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = eo("dialog", [t.id]);
      ba("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        to(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Tx(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function VN(e, t) {
  const n = Or(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(ft(u, {
      id: `slot-edit-${++yo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => HN(c, i)
    })), c.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(ft(p, {
      id: `slot-remove-${++yo}`,
      label: () => f("common.remove"),
      className: "small",
      onClick: () => {
        ye(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), c.append(p), n.append(c);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ce.push(Lt(s, {
    id: `slot-kind-${++yo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(ft(a, {
    id: `slot-offer-${++yo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const i = eo("dialog", [t.id]), c = r;
      ba("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        to(i, () => {
          ye(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function HN(e, t) {
  e.replaceChildren();
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++yo;
  Ce.push(Lt(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Lt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Lt(r, {
    id: `slot-edit-layer-${i}`,
    label: () => f("slots.layerId"),
    title: () => f("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    if (!d) {
      lt();
      return;
    }
    const u = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    u && ye(`update slot ${t.name}`, {
      op: "updateSlot",
      name: t.name,
      slot: {
        name: u,
        layer: e.querySelector(".slot-edit-layer")?.value.trim() || t.layer,
        kind: e.querySelector(".slot-edit-kind")?.value ?? t.kind ?? "text",
        description: t.description,
        required: t.required ?? !1
      }
    });
  };
  Ce.push(ft(s, {
    id: `slot-edit-save-${i}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(ft(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let pd = 0;
async function qN() {
  if (!b.project) return;
  const e = ++pd, t = await Kw(b.project);
  e === pd && (yn = t, gr(), It(), $i());
}
function Jp(e, t, n) {
  const o = t - e.transform.x, r = n - e.transform.y;
  return o === 0 && r === 0 ? null : { op: "move", id: e.id, dx: o, dy: r };
}
function Zp(e, t, n) {
  return t === e.transform.width && n === e.transform.height ? null : { op: "resize", id: e.id, width: t, height: n };
}
function UN(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const kn = /* @__PURE__ */ new Set(), rn = /* @__PURE__ */ new Set(), fi = /* @__PURE__ */ new WeakMap();
function Ct(e) {
  let t = fi.get(e);
  return t || (t = structuredClone(e), Mh(t, mt(e)), fi.set(e, t), fi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Mt.writing && e.preventDefault();
});
function ns(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", mt(e) ?? String(Re(e))]]);
  const o = new Map(Le(Me(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: p, visible: h, locked: m, protected: g, readOnly: y } = d.layer;
      if (i.push([u, p, h, m, g, y]), d === c) continue;
      const { clip: x, opacity: w, blendMode: C, effects: S } = d.layer;
      i.push(n ? [x, w, C, S] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function mr(e, t = null, n = !1) {
  if (!e || !b.document || !We(e)) return null;
  const o = Ct(b.document);
  return { target: e, ids: t, content: n, seen: ns(o, { ids: t, content: n }), broken: !1, checked: o };
}
function ys(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = ns(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Oy() {
  return [...[...kn].map(({ basis: e }) => e), ...rn, ...Jr.commands().map(({ basis: e }) => e), oa.held()?.basis, b.drag?.basis, St?.basis].filter((e) => e != null);
}
function zy(e, t) {
  if (e.id === t.id)
    for (const n of Oy()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = ns(e, n), r = ns(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const $t = /* @__PURE__ */ new Map();
let ko = null;
function eo(e, t = b.selection) {
  const n = $t.get(e);
  n && rn.delete(n), $t.delete(e);
  const o = mr(rt(), [...t], !0);
  return o && ($t.set(e, o), rn.add(o)), o;
}
function to(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && We(e.target) ? Ct(b.document) : null, r = o && ns(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : ys(e, o)))))
    return Hi(e), Rt("command", new Te(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = ko;
  ko = e;
  try {
    t();
  } finally {
    ko = a;
  }
  return !0;
}
function Hi(e) {
  if (e === $t.get("dialog") || e === $t.get("rename") || !b.document || !We(e.target)) return;
  Object.assign(e, { seen: ns(Ct(b.document), e), broken: !1, checked: null });
  const t = $t.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Hi(t);
}
function qu() {
  const e = ht(), t = Jr.held();
  t || (j.deleteLayer.disabled = e.length === 0 || e.some((s) => !vt(s)), j.groupLayers.disabled = e.length < 2 || e.some((s) => !vt(s)));
  const n = $t.get("tools");
  if (!e.length) {
    n && rn.delete(n), $t.delete("tools"), t || Di.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && We(n.target) ? n : eo("tools");
  t || Di.set(ql(e, r), e.some((s) => !!s.protected));
}
function WN(e) {
  const t = $t.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = ql(ht(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Rr = null;
async function hd(e, t, n) {
  Rr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Rr = null;
  }
}
function ka(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function md(e) {
  if (kn.delete(e), e.dropped = !0, !ka(e) || !e.basis) return;
  const t = new Map(b.document && We(e.target) ? Le(Me(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...kn];
  for (const r of Oy()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && md(s));
  }
}
function Uu(e) {
  const t = [...kn].filter((o) => o.target.project === b.project && o.target.document === e.id && ka(o));
  if (!t.length && !fi.has(e)) return !1;
  const n = new Map(Le(Me(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Le(Me(Ct(e)))) {
    const r = n.get(o.id);
    r && (r.transform = { ...o.transform });
  }
  for (const o of t.flatMap(({ operations: r }) => r)) {
    if (o.op !== "move" && o.op !== "resize" && o.op !== "rotate") continue;
    const r = n.get(o.id);
    r && (o.op === "move" ? (r.transform.x += o.dx, r.transform.y += o.dy) : o.op === "resize" ? (r.transform.width = o.width, r.transform.height = o.height) : r.transform.rotation = o.degrees);
  }
  return t.length > 0;
}
function os(e, t, n = zN(e, t)) {
  const o = { target: e, operations: t, layers: KN(t), basis: n, dropped: !1, started: ++Zv, selection: b.selection, opened: ko };
  return kn.add(o), b.document && We(e) && ka(o) && Uu(b.document) && (ct(), cs() && ws(ht())), o;
}
function KN(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function GN(e, t) {
  const n = kn.has(e) && ka(e);
  if (md(e), !b.document || !We(e.target) || (n && (Kt(), Uu(b.document), It(), ct(), b.drag && (b.drag.previewActive = !1), Ky()), lt(), Xo(t) && !(t instanceof Te && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await Fy(e.target);
  } catch {
    return;
  }
  if (t instanceof ol) {
    t.pageRead = !0;
    for (const r of [...kn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !ys(r.basis, o) && md(r);
  }
}
async function Fy(e) {
  const t = await ca(e.project, tt(e));
  return We(e) && pr(t), Ct(t);
}
async function YN(e, t, n = () => !0) {
  if (e.dropped) throw new Te("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Ct(hN(o));
    const c = (d) => {
      if (!r) throw new Te("editNotSentPage", "edit not sent", null);
      if (!ys(r, d) || !n(d)) throw new Te(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Te && u.code === "versionConflict")) throw u;
        i = await Fy(o), c(i);
      }
  } catch (c) {
    throw await GN(e, c), c;
  }
  if (kn.delete(e), a.created?.length && We(o) && XN(e) && (b.selection = _y = a.created), !a.document) await hd(i, a, () => bt());
  else if (We(o)) {
    const { document: c } = a;
    await hd(i, a, async () => pr(c));
  }
  return a;
}
let _y = null;
function XN(e) {
  if (Dt.isOpen() || cs() || qo.isOpen() || b.editingText) return !1;
  if (b.selection === _y) return !0;
  const t = new Set(Le(b.document ? Me(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Ca(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Mt.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await YN(t, n, r);
      c = !0, (s || !Xs || t.started > Qv) && (Xs = !1, s ? s(d) : he(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Te && d.code === "editDropped") && !i && Rt(e, d), t.opened && Hi(t.opened);
      const p = $t.get("tools");
      p && t.layers.some((h) => p.ids?.includes(h)) && Hi(p), a?.(d);
    },
    onSuperseded: () => {
      kn.delete(t);
    }
  }), c;
}
function Qp(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: mt(Ct(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function JN(e) {
  const t = h1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Mt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = Le(Me(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || Qr(s)) throw new Error(f("runs.notSent"));
    const a = Ct(b.document), i = await ir(r.project, tt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await ca(r.project, tt(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    Yr.delete($l(r)), zy(a, c), pr(c), he(f("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (Rt("apply runs", o.error), { status: n ? "committed" : o.error instanceof Te ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Te ? ps(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
async function ye(e, t, n, o = rt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await Ca(
    e,
    os(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return c ? ir(a.project, tt(a), c, Re(i), !1, mt(i)) : { version: Re(i), revision: mt(i) ?? void 0 };
    },
    { key: s || r ? null : UN(t), onRefusal: n }
  );
}
async function ZN(e, t) {
  await sn(e, t);
}
async function sn(e, t, n = rt(), o, r) {
  !n || t.length === 0 || await Ca(
    e,
    os(n, t, o),
    (s, a) => _h(s.project, tt(s), e, t, Re(a), mt(a)),
    { needs: r }
  );
}
function By(e) {
  const t = Dl(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
  return {
    // The handles of one layer turn with it, so they use its own box.
    bounds: n ? { x: n.x, y: n.y, width: n.width, height: n.height } : t,
    box: t,
    origins: e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({
      id: o.id,
      x: o.transform.x,
      y: o.transform.y,
      absoluteX: r,
      absoluteY: s,
      width: a,
      height: i,
      rotation: o.transform.rotation ?? 0,
      layer: structuredClone(o)
    }))
  };
}
function Cc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || j.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !id()) return;
  tr();
  const r = j.canvas, s = j.canvas.getBoundingClientRect();
  if (b.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: n,
    handle: o,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: r,
    project: b.project,
    document: b.document.id,
    version: Re(b.document),
    basis: mr(rt(), t.map(({ layer: a }) => a.id)),
    generation: ++Au,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Gu() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...By(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !QN(b.drag)) {
    wn !== null && Kt(), gd(b.drag);
    const a = Vt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Vt === a && gd(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Yt();
  }
}
function QN(e) {
  return e.mode !== "move" || !b.document || Js === null || wn !== Re(b.document) ? !1 : (e.adoptedDelta = Js, e.previewActive = !0, Bl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function Wu(e) {
  return !b.project || !b.document ? null : `${b.project}:${Tn}:${[...e].sort().join(",")}`;
}
function Vy() {
  const e = Vt;
  if (Vt = null, !!e) {
    e.baseUrl && !Ho.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Ho.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Ho.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Ku(e) {
  const t = Wu(e);
  if (!t || !b.project || !b.document) return;
  if (Vt?.key === t) return Vt.pending;
  Vy();
  const n = b.project, o = Re(b.document), r = hr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Vt = s, s.pending = Promise.all([
    wi(Yo(n, o, r, { exclude: e, encode: "fast" })),
    wi(Yo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Vt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Vt === s && (Vt = null);
  }), s.pending;
}
function gd(e) {
  if (e.mode === "resize") {
    qi(e);
    return;
  }
  const t = Vt;
  if (e.previewActive || t?.key !== Wu(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, j.overlay.before(n, o), j.canvasImage.classList.add("drag-preview-hidden"), Ho = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Bl(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Kt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), j.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Ho) URL.revokeObjectURL(e);
  Ho = [], wn = null, Js = null, Vy();
}
function ra(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Fl(e) {
  return !e.cancelled && e.generation === Au && We(e) && b.document !== null && e.basis !== null && ys(e.basis, Ct(b.document));
}
function sa(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function tr() {
  const e = b.drag?.mode === "resize" ? b.drag : St;
  e && (e.cancelled = !0, Au += 1, b.drag === e && (b.drag = null), St = null, sa(e), Kt(), delete j.canvas.dataset.resizePreview, ct());
}
function Yt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return tr();
  e.cancelled = !0, b.drag = null, sa(e), e.adoptedDelta ? Bl(e, 0, 0) : Kt(), ct();
}
function Hy(e, t, n) {
  const o = hC(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: ra(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !ra(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function qy(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : dv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function eP(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || ra(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = zh(e.project, n.id, t.width).then((r) => {
    if (!Fl(e) || e.measurement !== o || e.epoch !== o.epoch || ra(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && _l(e));
  }).catch(() => {
  });
}
function Ds(e) {
  (e.previewActive || wn !== null || document.querySelector(".drag-preview-image")) && Kt(), e.previewActive = !1, j.canvas.dataset.resizePreview = "handles-only";
}
function qi(e) {
  if (!b.document || e.cancelled || !Fl(e)) return;
  const t = e.next, n = mC(b.document, e.ids), o = t ? qy(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const m = ju({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = j.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...kn].some((u) => We(u.target) && ka(u));
  if (!t || !n || r || !a || i) {
    Ds(e);
    return;
  }
  const c = Vt;
  if (!c || c.key !== Wu(e.ids) || !c.baseUrl) {
    Ds(e), Ku(e.ids).then(() => {
      b.drag === e && qi(e);
    });
    return;
  }
  if (!c.items) {
    Ds(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await wi(Yo(e.project, e.version, hr(), { only: [p.id], encode: "fast" })) });
        if (Vt !== c) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = u, b.drag === e && qi(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return gC(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    Ds(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", j.overlay.before(u);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", j.overlay.before(h);
    }
    j.canvasImage.classList.add("drag-preview-hidden"), Ho = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  j.canvas.dataset.resizePreview = "items";
}
function _l(e) {
  if (!Fl(e)) {
    Yu(e);
    return;
  }
  const t = Hy(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Ds(e);
    return;
  }
  eP(e, t);
  const n = j.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), qi(e);
}
function Bl(e, t, n) {
  if (e.mode === "resize") {
    _l(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function Gu() {
  const e = j.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Uy(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Yt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, rs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Wy(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), rs(t), !0);
}
function Wy(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function tP() {
  const e = nr(), t = vs(), n = j.canvas.getBoundingClientRect(), o = Gu(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function eh(e) {
  const { snap: t, guides: n, margins: o } = ar();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = Ou(b.document), s = tP(), a = `${Tn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: Fv({ canvas: r, layers: Me(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function th({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = Fv({ canvas: n.canvas, layers: Me(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => HE(o, r));
  };
}
function nP(e) {
  if (!b.document || !We(e)) return !1;
  const t = Le(Me(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? Hu(t, r.parent) : null;
    if (!r || !s || !vt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, By(n)), !0);
}
function Yu(e) {
  const t = e.cancelled || e.basis?.broken || !We(e);
  b.drag ? Yt() : tr(), !t && (ey(), he(f("status.layersChanged"), "error"));
}
function Ky() {
  const e = b.drag ?? St;
  if (!(!e || !b.document)) {
    if (!e.basis || !ys(e.basis, Ct(b.document)) || !nP(e)) {
      Yu(e);
      return;
    }
    if (e.version = Re(b.document), e.snap = void 0, b.drag !== e) return _l(e);
    !e.previewActive && e.mode !== "resize" && Ku(e.ids).then(() => {
      b.drag === e && gd(e);
    }), e.moved && rs(e);
  }
}
let Ps = { key: "", nodes: [] };
function Gy(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Ps.key && Ps.nodes.every((o) => o.isConnected))) {
    for (const o of Ps.nodes) o.remove();
    Ps = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = Qw(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Oh(t, { axis: o, position: r }), s;
    }) }, j.overlay.append(...Ps.nodes);
  }
}
function rs(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Wy(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= VE)) return;
  const n = j.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = Gu(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = qE(e.box, a, i, eh(e), xp * o));
  else if (e.mode === "resize") {
    const d = eh(e);
    d && ({ dx: a, dy: i, marks: e.marks } = UE(e.box, e.handle ?? "se", a, i, { ratio: ra(e), centre: e.alt }, d, xp * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Bl(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? WE(e.next, e.marks) : [];
  }
  Gy(e.marks);
  const c = j.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Yy(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(Le(Me(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && rs(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (rs(t, e), b.drag !== t)) return;
  if (Gy([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, _l(t), b.drag = null, St = t, sa(t), await t.measurement?.pending, St !== t) return;
    if (!Fl(t)) {
      Yu(t);
      return;
    }
    if (t.invalid) {
      tr();
      return;
    }
    const s = Hy(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      tr();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      St = null, Kt(), ct();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of qy(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (St = null, !a.length) {
      Kt(), ct();
      return;
    }
    wn = t.previewActive ? t.version + 1 : null, Js = null, await sn("resize selection", a, t, t.basis, th(t)), delete j.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, sa(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : Yy(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    wn === null && Kt();
    return;
  }
  wn = Re(b.document) + 1, Js = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, sn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, th(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Yt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Yt();
}, !0);
window.addEventListener("blur", Yt);
function Ea() {
  if (!b.document) return [];
  const e = Le(Me(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Sn().includes(t.id)) return [];
    const o = Vu(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function oP(e = Ea()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Dl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Xy(e = Ea()) {
  return e.length === 0 ? null : Dl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Xu(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function nr() {
  const e = j.stageViewport.getBoundingClientRect();
  return {
    left: e.left + j.stageViewport.clientLeft,
    top: e.top + j.stageViewport.clientTop,
    width: j.stageViewport.clientWidth,
    height: j.stageViewport.clientHeight
  };
}
function rP() {
  const e = nr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Jy() {
  if (!b.document) return;
  Di.reposition(), j.stageViewport.classList.add("has-canvas"), j.stageViewport.classList.toggle("at-fit", b.zoom === null), j.stage.classList.add("has-canvas");
  const e = vs(), t = ku(b.document.canvas, b.zoom ?? Sa(e)), n = nr();
  ud = { width: n.width, height: n.height };
  const o = vv(n, e, Ty, window.devicePixelRatio || 1), r = vy(o, gy(t));
  Fu = { insets: e, margins: r, pasteboard: o }, Fi = t.scale, Uo = t, er = { x: e.left + r.left, y: e.top + r.top }, j.canvas.style.width = `${t.width}px`, j.canvas.style.height = `${t.height}px`, j.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, j.canvas.style.setProperty("--canvas-scale", String(t.scale)), j.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, j.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, yy(t);
}
function sP() {
  j.stageViewport.classList.remove("has-canvas", "at-fit"), j.stage.classList.remove("has-canvas"), j.stage.style.width = "", j.stage.style.height = "", j.canvas.style.margin = "";
}
let Ec = null;
function aP() {
  const e = window.devicePixelRatio || 1;
  if (Ec?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Ec = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Ec;
}
function iP() {
  if (!b.document) return { x: 0, y: 0 };
  const e = vs(), t = ku(b.document.canvas, b.zoom ?? Sa(e));
  return {
    x: e.left + (j.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (j.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Ju(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  j.stageViewport.scrollLeft = n(er.x - e.x), j.stageViewport.scrollTop = n(er.y - e.y), Bn = { left: j.stageViewport.scrollLeft, top: j.stageViewport.scrollTop }, ms(!0);
}
function Na() {
  if (!b.document || !Bn) return !1;
  const e = j.stageViewport.scrollLeft, t = j.stageViewport.scrollTop;
  return Math.abs(e - Bn.left) < 0.75 && Math.abs(t - Bn.top) < 0.75 ? !1 : (Bn = { left: e, top: t }, b.pan = { x: er.x - e, y: er.y - t }, !0);
}
function Zu(e) {
  const t = e === null ? f("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  j.zoomValue.textContent !== t && (j.zoomValue.textContent = t);
}
function ss() {
  b.document && (In(), Na(), Jy(), Ju(b.pan ?? iP()), Zu(b.zoom), j.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(Sa() * 100)) }) : f("canvas.zoomResetFit"), ms());
}
function Vl() {
  !b.document || j.canvas.hidden || (b.zoom === null && (b.pan = null), ss(), no());
}
function Zy() {
  Gn !== 0 && window.cancelAnimationFrame(Gn), Gn = 0, kt = null, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), window.clearTimeout(jo), jo = 0, xa.clearWaiting(), _n.clearWaiting(), fd = null, Bn = null, Fu = null, Uo = null, Tt.layout(null), vn();
}
function no() {
  window.clearTimeout(jo), jo = window.setTimeout(() => {
    jo = 0, In(), AN(), ms(), vn();
  }, PN), vn();
}
function Hl() {
  if (!b.document || j.canvas.hidden) return null;
  const e = kt;
  if (e) {
    if (e.stale) {
      const o = j.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = nr(), e.stale = !1;
    }
    return e;
  }
  const t = Xu(j.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = ja();
  return kt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: nr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, j.canvas.classList.add("camera-moving"), kt;
}
function Qy(e) {
  const t = Fu;
  if (!t || !b.document) return;
  const n = e.zoomed ? ku(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = aP();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = vv(o, t.insets, Ty, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = vy(r, gy(n)));
  const s = NC(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function eb() {
  Gn === 0 && (Gn = window.requestAnimationFrame(() => {
    Gn = 0, lP();
  }));
}
function lP() {
  const e = kt;
  e && (j.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Zu(e.zoom), ms(!0));
}
function cP(e, t, n) {
  const o = Hl();
  o && (tb(o, o.zoom * e, t, n), eb(), no());
}
function tb(e, t, n, o) {
  const r = Ti(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Qy(e);
}
function dP(e, t) {
  const n = Hl();
  if (!n) {
    j.stageViewport.scrollLeft -= e, j.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && wN(), n.x += e, n.y += t, Qy(n), eb(), no();
}
function In() {
  const e = kt;
  e && (e.stale && Hl(), kt = null, Gn !== 0 && window.cancelAnimationFrame(Gn), Gn = 0, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Jy(), Ju(b.pan), Zu(b.zoom), j.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(Sa() * 100)) }) : f("canvas.zoomResetFit"), vn()));
}
function bs(e, t = rP()) {
  if (!b.document) return;
  if (In(), e === null) {
    b.zoom = null, b.pan = null, ss(), no();
    return;
  }
  const n = Hl();
  n ? (tb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Ti(n.zoom), In()) : (b.zoom = Ti(e), ss()), no();
}
function or(e) {
  const t = rt();
  if (!b.document || !t) return;
  const n = Le(Me(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !vt(r)) return;
  const s = Vu(n, o?.parent ?? null), a = mr(t);
  if (!s || !a) return;
  j.overlay.querySelector(".inline-text-editor")?.remove();
  const i = uP(t, r.id), c = Ga.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = iN(r.color) ?? "#000000", j.overlay.append(u);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), j.overlay.append(p));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, rn.add(a), u.focus(), u.select();
  let m = !1;
  const g = (y) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), p.remove(), h.editingText = null, Ui = null, rn.delete(a), y === "leave" && d && x !== r.text) {
      Ga.set(i, { text: x, from: c.from }), he(f("status.textKept"), "error"), ct();
      return;
    }
    if (Ga.delete(i), y === "discard" || x === r.text) return ct();
    ye("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = b.document && We(t) ? b.document : null, S = C && Le(Me(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(S?.type === "text" && S.text === x)) {
        if (C && !S) {
          he(f("status.textLayerGone", { text: x }), "error");
          return;
        }
        Ga.set(i, { text: x, from: r.text }), S?.type === "text" && !b.drag && !St && !b.editingText && !Mt.size && or(S.id), b.editingText?.id !== r.id ? he(f("status.textKept"), "error") : w instanceof Te && w.code === "versionConflict" && he(f("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Ui = () => g("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), g("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let Ui = null;
const Ga = /* @__PURE__ */ new Map(), uP = (e, t) => `${e.project}
${e.document}
${t}`;
function ws(e) {
  let t = cs() ? $t.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && We(t.target) && Le(Me(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Bh(!1), t = void 0), !t) return ki(() => nh(e, null));
  const o = ko;
  ko = t;
  try {
    ki(() => nh(ht(), t));
  } finally {
    ko = o;
  }
}
function nh(e, t) {
  for (const s of Nc) s();
  Nc = [];
  const n = Ea(), o = oP(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Lt(j.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !vt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const p = Number(u);
        Number.isFinite(p) && !to(t, () => d(p)) && ws(ht());
      }
    }), d = (u) => {
      if (i === "x" || i === "y") {
        const p = i === "x" ? u - o.x : 0, h = i === "y" ? u - o.y : 0;
        sn("position selection", e.map((m) => ({ op: "move", id: m.id, dx: p, dy: h })));
      } else if (i === "rotation" && e[0])
        ye("rotate layer", { op: "rotate", id: e[0].id, degrees: u });
      else {
        if (i === "width" && e.length === 1 && e[0]?.type === "text") {
          const { id: m, transform: { height: g } } = e[0], y = Math.max(1, u);
          Zo("resize text box", async (x, w) => {
            const C = await zh(x.project, m, u).then((S) => Math.max(1, Math.ceil(S.height)), () => g);
            return _h(
              x.project,
              tt(x),
              "resize text box",
              [{ op: "resize", id: m, width: y, height: C }],
              Re(w),
              mt(w)
            );
          });
          return;
        }
        const p = {
          ...o,
          width: i === "width" ? Math.max(1, u) : o.width,
          height: i === "height" ? Math.max(1, u) : o.height
        }, h = [];
        for (const m of n) {
          const g = n.length === 1 ? {
            x: m.x,
            y: m.y,
            width: i === "width" ? p.width : m.width,
            height: i === "height" ? p.height : m.height
          } : dv(m, o, p), y = g.x - m.x, x = g.y - m.y;
          (y || x) && h.push({ op: "move", id: m.layer.id, dx: y, dy: x }), h.push({
            op: "resize",
            id: m.layer.id,
            width: g.width,
            height: g.height
          });
        }
        sn("resize selection", h);
      }
    };
    Nc.push(c);
  }
}
let Nc = [];
function oo(e) {
  const t = e ?? !cs();
  if (Bh(t), !t) return;
  eo("popover"), ws(ht());
  const o = j.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = j.inspector.getBoundingClientRect().left + 8, s = j.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  j.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, j.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, j.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const nb = "assemblash-layer-clipboard-v1";
function Wi() {
  if (!b.project || !b.document || Sn().length === 0) return !1;
  const e = Le(Me(b.document)), t = new Set(Sn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(nb, JSON.stringify({ project: b.project, layers: n })), he(Ge("editor.copiedLayers", n.length)), n.length > 0;
}
function ob() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(nb) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function rb() {
  const e = ob();
  if (!e || !b.project) {
    he(f("editor.nothingToPaste"), "error");
    return;
  }
  sn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Ki(e = "delete selection") {
  const t = ht();
  t.length === 0 || t.some((n) => !vt(n)) || sn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ya(e) {
  const t = Sn()[0];
  if (!b.document || !t || Sn().length !== 1) return;
  const n = (o) => {
    const r = Le(Me(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !vt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Me(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !kn.size && !n(b.document) || ye(`send ${e}`, n);
}
function aa(e, t) {
  Dt.open(ql(ht(), eo("menu")), e, t);
}
function ql(e, t) {
  const n = e.length > 0 && e.every(vt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, p = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: p, run: () => {
      to(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => or(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Wi() && Ki("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Wi();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", rb, !ob(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    sn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Ki(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Ya("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Ya("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Ya("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Ya("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ye("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ye("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ye(i ? "unlock layer" : "lock layer", c[0]) : c.length && sn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Qr(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ye(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Lo("layers");
    const c = j.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Cr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Cr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Cr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Cr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Cr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Cr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ye("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ye("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Cr(e) {
  if (!b.document) return;
  const t = ht(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Xy(Ea());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Gi(e) {
  Yt(), Ve("open", () => Ma(e), "read");
}
const Pa = /* @__PURE__ */ new Map();
let sb = [];
function Ul(e) {
  return e.record.state.document?.name ?? Pa.get(e.id) ?? e.id;
}
const ab = Z("project-tabs-root"), Ko = new Xv(ab, () => !Mt.active && ry()), fP = LE({
  images: Ko,
  activate: (e) => {
    ue.active?.id !== e && (Yt(), Ve("switch tab", () => Ma(e), "read"));
  },
  close: (e) => {
    Yt(), Ve("close tab", () => hP(e));
  },
  move: (e, t) => {
    ue.move(e, t) && (dn(), Xn());
  }
}, ab);
function dn() {
  fP.setTabs(ue.all.map((e) => ({
    id: e.id,
    name: Ul(e),
    active: e === ue.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), j.home.setAttribute("aria-pressed", String(ue.active === null));
}
async function pP(e) {
  const n = (await cx(e)).pages.map((s) => s.project), o = CE(n, ue.all.map((s) => s.id));
  if (o.kind === "empty") {
    he(f("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    he(f("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Fd(s, lr(s))]);
  } catch (s) {
    for (const [a] of r) await $h(a).catch(() => !1);
    throw s;
  }
  Ta();
  for (const [s, a] of r) {
    const { entry: i } = ue.open(s, () => Ru(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ue.arrange(o.order), ue.setGroup(e, o.pages), await as(ue.find(o.pages[0])), Xn(), he(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let vd = Promise.resolve();
function ib(e) {
  e.layerQuery = Zs, e.historySnapshot = yn, e.activeDock = Xr, e.addSection = j.addPanel.classList.contains("collapsed") ? null : la, e.templateDraft = Zn.draft(), e.templateOpen = e.addSection === "add-template-section" && j.openTemplates.hidden, Ut?.keep();
}
Pn.configure({
  status: Lu,
  discard: Dv,
  canSave: wE,
  failedWrites: () => od,
  async save(e, t) {
    const n = await Mt.outcome("save tabs", async () => {
      if (od !== t || b.drag || St || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Yr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      In(), Na(), ue.active && ib(ue.active.record);
      const o = lb();
      await vd, await Dh(o);
      const r = Nu(await Ch());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      bE({
        identity: e,
        active: o.active,
        home: !ue.active,
        runs: [...Yr.values()],
        tabs: ue.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: u, pan: p } = c.state, h = c.templateDraft, m = c.state.document.id;
          return {
            id: s,
            document: m,
            changed: a,
            group: i,
            selection: d,
            zoom: u,
            pan: p,
            layerQuery: c.layerQuery,
            activeDock: c.activeDock,
            addSection: c.addSection,
            templateOpen: c.templateOpen,
            canvas: c.canvasDrafts.get(m),
            pageCanvases: [...c.canvasDrafts].filter(([g]) => g !== m),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function lb() {
  const e = ue.serialize();
  return e.active === null && Gt !== null && ue.has(Gt) && (e.active = Gt), e;
}
function Xn() {
  const e = lb();
  vd = vd.then(() => Dh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function Ta() {
  MP(), Ui?.();
  const e = ue.active;
  if (!e) return;
  const t = e.record;
  Yt(), Qn.cancel(), In(), Na(), Zy(), ib(t), b.drag = null, Dt.close(), oo(!1), Kt(), cb(), ci++, dd++, pd++, uo.clear();
}
function cb() {
  Bi(null), ui = null, delete j.canvasImage.dataset.previewName, _i = null, Yn = null, ts();
}
function Go(e) {
  ue.activate(e?.id ?? null), e && ($d(e.id), xn.snapshot().visible && (xn.hide(), la === "add-fonts-section" && An()), j.canvasEmpty.hidden = !0), Gt = null;
  const t = e?.record;
  if (b = t?.state ?? Mu(null), Hv(b.document), Ah(b.project, b.document), Zs = t?.layerQuery ?? "", yn = t?.historySnapshot ?? null, Xr = t?.activeDock ?? "layers", t && !oh) {
    oh = !0;
    const n = Ms("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Xr = n), !an()) {
      const o = Ms("drawer");
      o === "closed" ? t.addSection = null : o && ia.some(([r]) => r === o) && (t.addSection = o);
    }
    j.structure.classList.toggle("dock-closed", Ms("dock") === "closed"), j.dockToggle.setAttribute("aria-expanded", String(Kl())), bd = Ms("panels") === "hidden";
  }
  if (gr(), Ao.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) An();
    else if (t.addSection !== la || j.addPanel.classList.contains("collapsed")) {
      const n = ia.find(([o]) => o === t.addSection);
      n && xs(n[0], n[2]);
    }
  }
  dn();
}
async function Ma(e) {
  const t = ue.active, n = Gt;
  if (e && !ue.has(e) && !nf()) return;
  if (t && t.id === e) {
    b.selection = [], Kt(), await yd();
    return;
  }
  if (Ta(), e === null) {
    Go(null), _r(), Xn();
    return;
  }
  const o = ue.find(e);
  if (o) {
    await as(o), Xn();
    return;
  }
  const { entry: r } = ue.open(e, () => Ru(e));
  try {
    Go(r), await yd();
  } catch (s) {
    throw ue.close(r.id), Go(null), Gt = n, t && ue.has(t.id) ? await as(t).catch(() => _r()) : _r(), s;
  }
  dn(), Xn();
}
async function as(e) {
  Go(e);
  const t = e.record;
  if (!b.document) {
    await yd(t.templateDraft);
    return;
  }
  try {
    await bt();
  } catch (n) {
    throw pr(b.document), n;
  }
  await Zn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Gl(t.templateOpen), Wl(), dn(), he(f("projects.opened", { name: Ul(e) }));
}
async function hP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = Ul(t), o = ue.active === t;
  o && Ta();
  const { next: r } = ue.close(e);
  Gt === e && (Gt = ue.all[0]?.id ?? null), Ko.forget(e), dn();
  const s = Od(e);
  o && await Ry(), await s, $u(e), await $h(e), o && (r ? await as(r) : (Go(null), _r())), Xn(), he(f("tabs.closed", { name: n }));
}
async function mP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = ue.active === t;
  n && Ta();
  const { next: o } = ue.close(e);
  Gt === e && (Gt = ue.all[0]?.id ?? null), Ko.forget(e), Od(e), $u(e), rl(e, null), n && (o ? await as(o) : (Go(null), _r())), dn(), Xn();
}
async function gP(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Nu(t);
  for (const s of o.projects)
    if (!(ue.has(s) || e && e.size <= po && !e.has(s)))
      try {
        const a = await Fd(s, await Ol(s));
        da(s, tt({ project: s, document: a.id }));
        const { entry: i } = ue.open(s, () => Ru(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : Ti(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: ed().key })), Yr.set($l(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ue.size === 0) return;
  const r = ue.find(o.active) ?? ue.all[0];
  try {
    await as(r);
  } catch (s) {
    Rt("open", s);
  }
  dn(), Xn();
}
function Wl() {
  j.renameProject.disabled = !b.project, j.duplicateProject.disabled = !b.project, j.deleteProject.disabled = !b.project, j.reload.disabled = !b.project;
}
async function yd(e = null) {
  try {
    await bt();
  } catch (t) {
    const n = t instanceof Te ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Te) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = Pa.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Gw(b.project, o), await bt(), he(f("projects.recovered"));
  }
  if (await Zn.projectChanged(e), Wl(), dn(), he(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await Yw(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        he(
          f("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
j.reload.addEventListener("click", () => {
  Ve("reload", async () => {
    await bt(), he(f("projects.refreshed"));
  }, "read");
});
j.newProject.addEventListener("click", () => {
  Ao.setOpen(!1), cy.open();
});
let Gt = null;
async function db() {
  const e = ue.active;
  e && (Ta(), Go(null), Gt = e.id, _r());
}
function Qu() {
  if (!ue.active) {
    j.canvasEmpty.scrollTop = 0;
    return;
  }
  Yt(), Ve("home", db, "read");
}
j.home.addEventListener("click", Qu);
Z("home-logo").addEventListener("click", Qu);
j.agents.addEventListener("click", () => {
  ad.open();
});
const ia = [
  ["add-text-section", "toolbar.textButton", j.addText],
  ["add-shape-section", "toolbar.elementsButton", j.addShape],
  ["add-upload-section", "toolbar.uploadsButton", j.addImage],
  ["add-template-section", "toolbar.templatesButton", j.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", j.addFonts]
];
function ub(e) {
  for (const t of [j.selectTool, j.addText, j.addShape, j.addImage, j.templatesToggle, j.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let la = "add-text-section", oh = !1, bd = !1;
function an() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Kl() {
  return an() ? j.structure.classList.contains("mobile-open") : !j.structure.classList.contains("dock-closed");
}
function Dn(e) {
  e && Ro(!1, !1), an() ? j.structure.classList.toggle("mobile-open", e) : (j.structure.classList.toggle("dock-closed", !e), b.project && ls("dock", e ? "open" : "closed")), j.dockToggle.setAttribute("aria-expanded", String(Kl()));
}
function zr() {
  return j.workspace.classList.contains("panels-hidden");
}
function Ro(e, t = !0) {
  if (e === zr() || e && j.canvas.hidden) return;
  const n = document.activeElement, o = j.templatesPanel, r = n instanceof HTMLElement && [j.addPanel, j.structure, j.inspector, document.getElementById("selection-tools-root"), j.selectTool.closest(".toolrail"), j.positionPopover, o].some((s) => s?.contains(n));
  j.workspace.classList.toggle("panels-hidden", e), b.project && ls("panels", e ? "hidden" : "shown"), Iw(e), e && (oo(!1), o.classList.contains("open") && (Zn.setOpen(!1), j.openTemplates.hidden = !1), r && (j.canvas.hidden ? j.panelsToggle.getClientRects().length > 0 ? j.panelsToggle : j.home : j.canvas).focus()), t && he(e ? f("panels.hiddenStatus", { keys: Ph("panels.toggle") }) : f("panels.shownStatus"));
}
let Bs = null;
function xs(e = "add-text-section", t = j.addText) {
  Ro(!1, !1), la = e, b.project && !an() && ls("drawer", e), Zr.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !j.addPanel.contains(n) ? Bs = n : (j.addPanel.classList.contains("collapsed") || !Bs) && (Bs = t), j.addPanel.classList.remove("collapsed"), an() && Dn(!1);
  const o = ia.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  j.addPanelTitle.dataset.i18n = o, j.addPanelTitle.textContent = f(o);
  for (const [r] of ia) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Gl(e === "add-template-section"), j.addPanel.scrollTop = 0, ub(t);
}
function Gl(e = !0) {
  const t = e && Zn.isVisible();
  Zn.setOpen(t), j.openTemplates.hidden = t;
}
function An() {
  b.project && !an() && ls("drawer", "closed"), Zr.setVisible(!1), j.addPanel.classList.add("collapsed"), ub(j.selectTool);
}
function vP() {
  const e = Bs;
  An(), Bs = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : j.canvas.hidden || j.canvas.focus();
}
j.addPanelClose.addEventListener("click", An);
j.addText.addEventListener("click", () => xs("add-text-section", j.addText));
j.addShape.addEventListener("click", () => xs("add-shape-section", j.addShape));
j.addImage.addEventListener("click", () => xs("add-upload-section", j.addImage));
j.templatesToggle.addEventListener("click", () => xs("add-template-section", j.templatesToggle));
j.addFonts.addEventListener("click", () => {
  Ve("fonts", () => rr(), "read");
});
async function rr(e = !1) {
  xs("add-fonts-section", j.addFonts), await Zr.reload(), e && Zr.focusInstall();
}
async function yP(e) {
  try {
    return ((await yh()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class ef extends Error {
}
async function bP(e) {
  const t = rt();
  t && await Ca(`add ${e}`, os(t, []), (n, o) => wP(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(f("editor.addedText", { preset: f(o) }));
      const [r] = n ?? [];
      r && b.selection.join() === r && or(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof ef && rr(!0).catch((o) => Rt("fonts", o));
    }
  });
}
async function wP(e, t, n) {
  const o = await dx(), r = (e === "caption" ? await yP(o) : void 0) ?? o[0];
  if (!r) throw new ef();
  const s = {
    plain: { text: "Add text", fontSize: 24, width: 460, height: 80 },
    heading: { text: "Add a heading", fontSize: 64, width: 600, height: 100 },
    subheading: { text: "Add a subheading", fontSize: 36, width: 520, height: 64 },
    body: { text: "Add body text", fontSize: 22, width: 460, height: 120 },
    caption: { text: "Add a caption", fontSize: 16, width: 360, height: 40 }
  }[e], a = {
    x: Math.round((n.canvas.width - s.width) / 2),
    y: Math.round((n.canvas.height - s.height) / 2),
    width: s.width,
    height: s.height
  };
  return ir(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: a,
      type: "text",
      text: s.text,
      fontFamily: r,
      fontSize: s.fontSize,
      lineHeight: 1.15,
      color: "#101820"
    },
    Re(n),
    !1,
    mt(n)
  );
}
async function xP(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: ny, width: oy } } : { fill: Iu }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return ir(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: a,
      ...s
    },
    Re(n),
    !1,
    mt(n)
  );
}
async function SP(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return ir(
    t.project,
    tt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Iu
    },
    Re(n),
    !1,
    mt(n)
  );
}
j.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = rt();
  o && bP(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    Zo(
      `add ${s}`,
      (i, c) => xP(s, i, c),
      r,
      () => he(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && ba("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Zo("add path", (i, c) => SP(a, i, c), r, () => he(f("editor.addedPath")));
  });
});
j.undo.addEventListener("click", () => fb("undo"));
j.redo.addEventListener("click", () => fb("redo"));
let rh = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? rh = t : (t || rh) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function fb(e) {
  if (_o.isOpen() || !b.project) return;
  const t = Mt.lastWrite, n = _o.count(), o = [...di].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  di.add(s), $i(), gs(e, async (a) => {
    t?.failed || _o.count() !== n || r && !r.done || (await jP(a, e), s.done = _o.count() === n);
  }).finally(() => {
    di.delete(s), $i();
  });
}
async function jP(e, t) {
  const n = nn.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await hb(e, t, r.take);
      } catch (a) {
        if (!pb(a)) throw a;
      }
    const s = await wd(e);
    if (!n?.find(s)) return xd(e, t, s);
  }
  xd(e, t, await wd(e));
}
function pb(e) {
  return e instanceof Te && e.code === "historyStepChanged";
}
async function wd(e) {
  const t = await Pd(e);
  if (!t || t.undoStep === void 0) throw new Te("editorTooOld", "no steps", null);
  return t;
}
function xd(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    nn.get(e)?.none(t), he(f(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  _o.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: KC(r),
      page: r.pageId === void 0 ? f("steps.pageList") : s < 0 ? f("steps.otherPage") : f("pages.pageName", { index: s + 1 }),
      by: nn.get(e)?.isOwn(r.transaction) ? f("activity.you") : GC(r)
    }),
    confirm: () => {
      gs(t, async () => {
        try {
          await hb(e, t, r.transaction);
        } catch (a) {
          if (!pb(a)) throw a;
          xd(e, t, await wd(e), !0);
        }
      });
    }
  }), Ve("follow", () => bt(), "background");
}
async function hb(e, t, n) {
  const o = So(), r = Qo(), s = b.document && Ct(b.document), a = await ux(e, t, n);
  if (await Ol(e), b.project !== e) return;
  const i = ot.get(e)?.root, c = i && r ? fx(i, o, So(), r, a.pageId ?? null) : null;
  if (c?.list) {
    jy(e, o, So()), await bt(c.page), he(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await zu(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await hd(d ? s : null, a, () => bt());
  }
}
j.exportButton.addEventListener("click", () => ly.open());
px((e, t) => Sd(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), rt);
hx(kP);
function kP(e) {
  Zo(
    "add asset",
    (t, n) => mb(t, n, e, mt(n)),
    void 0,
    (t) => he(f("uploads.addedVersion", { name: Mx(e), version: t.version }))
  );
}
function mb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = pC(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return ir(e.project, tt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Re(t), !1, o);
}
async function gb(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Td(e.project, tt(e), n);
  if (!s || !a) throw new Te("editorTooOld", "no revision", null);
  if (r !== Re(t) || s !== mt(t)) throw new Te("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function vb(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && We(t) && !ys(n, Ct(b.document)));
    let c = n ? null : os(t, []);
    if (n && !to(n, () => {
      c = os(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Ca(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof Te ? d.code === "malformedRequest" ? d.message : ps(d) : d instanceof ol ? iy(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = rt();
  if (!e) {
    he(f("generated.needsProject"), "error");
    return;
  }
  sy.insert((t) => vb("insert generated layer", e, null, async (n, o) => {
    const r = await mx(n.project, tt(n), t, Re(o), mt(o));
    return { ...r, created: [r.layer] };
  }, (n) => he(f("generated.addedVersion", { version: n.version }))));
});
function Sd(e, t, n, o = rt()) {
  e && Zo(t === "svg" ? "add vector" : "add image", async (r, s) => {
    j.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await gb(r, s, e);
    return mb(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    he(f("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    j.uploadFeedback.textContent = f(r ? "uploads.added" : "uploads.failed", { name: e.name });
  });
}
for (const e of ["dragenter", "dragover"])
  j.stageViewport.addEventListener(e, (t) => t.preventDefault());
j.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !b.document) return;
  const n = j.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Sd(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Sd(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Lo(e) {
  Xr = e, b.project && ls("view", e), It();
}
j.historyShortcut.addEventListener("click", () => Lo("history"));
j.dockToggle.addEventListener("click", () => {
  const e = !Kl();
  Dn(e), e && (an() && An(), j.layersTab.focus());
});
j.selectTool.addEventListener("click", () => {
  b.document && (An(), Zn.setOpen(!1), an() && Dn(!1), j.canvas.focus());
});
j.positionClose.addEventListener("click", () => oo(!1));
j.positionPopover.addEventListener("click", (e) => {
  const t = $t.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || to(t, () => CP(e)) || ws(ht());
});
function CP(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Sn().length > 0 && b.document) {
    const a = Ea(), i = Xy(a);
    if (!i) return;
    const d = {
      "top-left": { horizontal: "left", vertical: "top" },
      "top-center": { horizontal: "center", vertical: "top" },
      "top-right": { horizontal: "right", vertical: "top" },
      "middle-left": { horizontal: "left", vertical: "middle" },
      center: { horizontal: "center", vertical: "middle" },
      "middle-right": { horizontal: "right", vertical: "middle" },
      "bottom-left": { horizontal: "left", vertical: "bottom" },
      "bottom-center": { horizontal: "center", vertical: "bottom" },
      "bottom-right": { horizontal: "right", vertical: "bottom" }
    }[n];
    if (!d) return;
    const u = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const m of ht())
      u.push({ op: "move", id: m.id, dx: p - i.x, dy: h - i.y });
    oo(!1), ZN(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || Sn().length === 0) return;
  const r = [...Sn()];
  let s = null;
  switch (o) {
    case "center-horizontal":
      s = { op: "centerOnCanvas", ids: r, axis: "horizontal" };
      break;
    case "center-vertical":
      s = { op: "centerOnCanvas", ids: r, axis: "vertical" };
      break;
    case "align-left":
      s = { op: "align", ids: r, edge: "left" };
      break;
    case "align-center-horizontal":
      s = { op: "align", ids: r, edge: "centerHorizontal" };
      break;
    case "align-right":
      s = { op: "align", ids: r, edge: "right" };
      break;
    case "align-top":
      s = { op: "align", ids: r, edge: "top" };
      break;
    case "align-center-vertical":
      s = { op: "align", ids: r, edge: "centerVertical" };
      break;
    case "align-bottom":
      s = { op: "align", ids: r, edge: "bottom" };
      break;
    case "distribute-horizontal":
      s = { op: "distribute", ids: r, axis: "horizontal" };
      break;
    case "distribute-vertical":
      s = { op: "distribute", ids: r, axis: "vertical" };
      break;
  }
  s && (oo(!1), ye("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  cs() && !j.positionPopover.contains(t) && !j.inspector.contains(t) && oo(!1), Dt.isOpen() && !j.contextMenu.contains(t) && Dt.close();
});
j.openTemplates.addEventListener("click", () => {
  if (!Zn.isVisible()) {
    he(f("editor.noSlotsHint")), An(), Lo("properties"), Dn(!0);
    return;
  }
  Gl(!0), j.templatesPanel.scrollIntoView({ block: "nearest" });
});
j.templatesClose.addEventListener("click", () => Gl(!1));
j.zoomOut.addEventListener("click", () => bs(ja() / 1.2));
j.zoomIn.addEventListener("click", () => bs(ja() * 1.2));
j.zoomValue.addEventListener("click", () => bs(null));
j.zoom100.addEventListener("click", () => bs(1));
j.zoomFit.addEventListener("click", () => bs(null));
j.panelsToggle.addEventListener("click", () => Ro(!zr()));
j.editCanvas.addEventListener("click", () => {
  Dt.close(), b.selection = [], It(), ct(), lt(), Lo("properties"), Ro(!1, !1), Dn(!0);
});
function yb(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || Qn.active || j.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * j.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  cP(n, e.clientX, e.clientY);
}
j.stageViewport.addEventListener("wheel", yb, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) yb(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? j.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    j.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
j.stageViewport.addEventListener("scroll", () => {
  !b.document || j.canvas.hidden || !Na() || (kt && (kt.stale = !0), no(), kt || ms(!0));
}, { passive: !0 });
function bb() {
  j.structure.classList.remove("mobile-open"), an() && (Zr.setVisible(!1), j.addPanel.classList.add("collapsed")), j.dockToggle.setAttribute("aria-expanded", String(Kl()));
}
const EP = new MutationObserver(Vl);
for (const e of [j.workspace, j.addPanel, j.structure])
  EP.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Pc = j.statusChromeRoot.querySelector(".notice-stack");
Pc && new ResizeObserver(() => {
  const e = Pc.offsetHeight;
  j.workspace.style.setProperty("--notice-height", `${e}px`), j.workspace.toggleAttribute("data-notice", e > 0), Vl();
}).observe(Pc);
window.addEventListener("resize", () => {
  Vl(), bb();
});
const NP = new ResizeObserver(Vl);
NP.observe(j.stageViewport);
bb();
let is = !1, Ir = null, tf = !1, wb = !1, Fr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (tf = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  tf = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  wb = tf;
}, { capture: !0 });
j.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Fr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
j.stageViewport.addEventListener("pointerleave", () => {
  Fr = null;
});
j.canvas.addEventListener("blur", () => {
  delete j.canvas.dataset.pointerFocus;
});
function PP() {
  if (!Fr) return !1;
  const e = document.elementFromPoint(Fr.x, Fr.y);
  return e !== null && j.stageViewport.contains(e);
}
function TP(e) {
  e.pointerType !== "touch" && (Fr = { x: e.clientX, y: e.clientY }), !(!b.document || j.canvas.hidden) && (Yi(e.target) || (j.canvas.dataset.pointerFocus = "", document.activeElement !== j.canvas && j.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Uy(e) || e.code === "Space" && (is && e.preventDefault(), is = !1, j.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  is = !1, j.stageViewport.classList.remove("pan-ready"), Ir?.();
});
j.stageViewport.addEventListener("pointerdown", (e) => {
  if (TP(e), e.button !== 1 && !(is && e.button === 0)) {
    In();
    return;
  }
  e.preventDefault(), e.stopPropagation(), Ir?.();
  let t = { x: e.clientX, y: e.clientY };
  j.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (dP(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), j.stageViewport.classList.remove("panning"), Ir === o && (Ir = null), kt && (In(), no());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  Ir = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const MP = vC(
  j.stage,
  j.overlay,
  () => !!(b.document && !b.drag && !St && !Qn.active && !b.editingText && !is && !Ir && !Dt.isOpen() && !cs()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, It(), lt(), ct());
  }
), RP = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', xb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function IP(e) {
  if (!b.document || j.canvas.hidden || b.editingText || pt.isOpen() || Dt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Yi(t) || t.closest(xb) ? !1 : t === j.canvas || !wb && PP() ? !0 : j.stageViewport.contains(t) && !t.closest(RP);
}
function Yi(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Sb() {
  if (b.drag || St || b.editingText || pt.isOpen() || qo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const p = jh.find((h) => h.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: u,
      hint: p ? Ph(p.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => j.newProject.click()), t("settings.openButton", "ph-gear-six", () => j.settings.click()), t("shortcuts.title", "ph-keyboard", qo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => j.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ve("fonts", () => rr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Qu), t("export.openButton", "ph-export", () => j.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => j.reload.click()), j.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => j.undo.click()), j.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => j.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => j.panelsToggle.click());
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => j.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      j.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a);
    for (const { name: i, label: c, icon: d } of gx)
      t(c, d, () => tl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        an() && An(), Dn(!0), Lo(i);
      });
    for (const [, i, c] of ia)
      c !== j.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of ql(ht(), eo("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => j.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: f("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => bs(i / 100)
      });
  }
  for (const a of ue.all)
    e.push({
      id: `tab-${a.id}`,
      group: f("commands.open"),
      label: Ul(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ue.active && Gi(a.id);
      }
    });
  for (const a of sb) {
    const i = a.name || a.id;
    ue.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Gi(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => of(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Le(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: Pb(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && Tb(i.id);
        }
      });
  const o = Du(), r = o?.type === "text" && vt(o), s = $t.get("palette") ?? null;
  for (const a of go.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && to(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : Ve("fonts", async () => {
          await rr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Dt.close(), oo(!1), qo.open(e);
}
Z("command-palette").addEventListener("click", Sb);
window.addEventListener("keydown", (e) => {
  if (qo.isOpen() || Pn.busy() || e.isComposing || e.defaultPrevented) return;
  if (Qn.active) {
    e.preventDefault(), e.key === "Escape" && Qn.cancel();
    return;
  }
  if (b.drag) {
    Uy(e) || e.preventDefault();
    return;
  }
  const t = (u) => vf(u, e).length > 0, n = e.target instanceof Element && e.target.closest(xb);
  if (!n && !pt.isOpen() && !b.editingText && !b.drag && !St && (t("commands") || t("shortcuts") && !Yi(e.target))) {
    e.preventDefault(), t("commands") ? Sb() : qo.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !pt.isOpen() && !Dt.isOpen()) return;
  if (e.key === "Escape" && St) {
    e.preventDefault(), tr();
    return;
  }
  const o = vf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Ro(!zr());
    return;
  }
  const r = (t("undo") || t("redo")) && e.target instanceof Element && e.target.matches("[data-untouched]");
  if (Yi(e.target) && !r) return;
  if (o.includes("canvas") && e.target === j.canvas && !j.canvas.hidden && !b.editingText && !pt.isOpen() && !Dt.isOpen() && !j.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Ro(!zr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!IP(e.target)) return;
    is = !0, j.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (j.canvas.hidden) return;
    e.preventDefault(), tl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? j.redo : j.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Wi();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), ht().every(vt) && Wi() && Ki("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), rb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const u = ht();
    u.length && u.every(vt) && sn("duplicate", u.map((p) => ({ op: "duplicate", id: p.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const u = ht();
    if (e.shiftKey) {
      const p = u.length === 1 && u[0]?.type === "group" ? u[0] : null;
      p && ye("ungroup", { op: "ungroup", id: p.id });
    } else u.length > 1 && u.every(vt) && ye("group", { op: "group", ids: u.map((p) => p.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const u = j.canvas.getBoundingClientRect();
    aa(u.left + u.width / 2, u.top + u.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Dt.isOpen()) {
      Dt.close(), j.canvas.focus();
      return;
    }
    if (pt.isOpen()) {
      pt.close();
      return;
    }
    if (!j.addPanel.classList.contains("collapsed") && !zr()) {
      e.preventDefault(), vP();
      return;
    }
    b.selection = [], Dt.close(), oo(!1), It(), ct(), lt();
    return;
  }
  const s = Du(), a = ht();
  if (t("edit") && s?.type === "text" && vt(s)) {
    e.preventDefault(), or(s.id);
    return;
  }
  if (a.length === 0 || a.some((u) => !vt(u))) return;
  if (t("delete")) {
    e.preventDefault(), Ki();
    return;
  }
  const i = e.shiftKey ? 10 : 1, d = {
    ArrowLeft: [-i, 0],
    ArrowRight: [i, 0],
    ArrowUp: [0, -i],
    ArrowDown: [0, i]
  }[e.key];
  if (d && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const u = Yy(a.map((h) => h.id)), p = rt();
    sn("nudge selection", u.map((h) => ({ op: "move", id: h, dx: d[0], dy: d[1] })), p, mr(p, u));
  }
});
function _r() {
  Yt(), Ro(!1, !1), Dd(null), j.canvas.hidden = !0, j.canvasControlsRoot.hidden = !0, j.canvasHints.hidden = !0, Zy(), sP(), cb(), la === "add-fonts-section" && An(), Zn.setOpen(!1), j.canvasEmpty.hidden = !1, xn.show(), Wl(), Mr(j.undo, !1), Mr(j.redo, !1), j.version.textContent = "–", It(), ct(), lt();
}
function nf() {
  return ue.size < Gr ? !0 : (he(f("home.tabLimit", { max: Gr }), "error"), !1);
}
async function jb(e) {
  try {
    return await Yl(e), !0;
  } catch (t) {
    const n = t instanceof Te ? ps(t) : String(t);
    return he(f("home.createdClosed", { id: e, error: n }), "error"), xn.refresh(), !1;
  }
}
async function kb(e, t) {
  try {
    await Promise.all([Fs.pause(e), Ko.pause(e), Od(e), Ry()]);
    const n = await t();
    return Fs.forget(e), Ko.forget(e), xn.forget(e), Pa.delete(e), n;
  } catch (n) {
    throw $d(e), Fs.resume(e), Ko.resume(e), n;
  }
}
function Cb(e, t) {
  ba("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ve("rename project", async () => {
      const o = await kb(e, () => vx(e, n));
      he(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ue.find(e);
      r && ue.rename(e, o.project) && (r.record.state.project = o.project, kN(e, o.project), $u(e), rl(e, null), Gt === e && (Gt = o.project), $d(o.project), Xn()), await Yl(), r && ue.active === r && (Ao.setCurrentProject(o.project), await bt()), dn();
    });
  });
}
function of(e, t) {
  ba("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ve("copy project", async () => {
      if (!nf()) return;
      const o = await yx(e, n);
      await jb(o.id) && he(f("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Eb(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ve("delete project", async () => {
    await kb(e, () => bx(e)), await mP(e), he(f("projects.deleted", { name: n })), await Yl();
  });
}
j.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (pt.isOpen() && pt.close(), Cb(e, b.document?.name ?? null));
});
j.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (pt.isOpen() && pt.close(), of(e, b.document?.name ?? null));
});
j.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (pt.isOpen() && pt.close(), Eb(e, b.document?.name ?? null));
});
function Xi(e = po + 1) {
  return nl("", e, { sort: "modified" });
}
async function Nb() {
  try {
    Ao.setPageSets(await Xw());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Yl(e, t = !1) {
  e && (j.search.value = "");
  const n = j.search.value.trim(), o = await (n ? nl(n) : Xi());
  rf(o.projects, n, o.unreadable), t || (Nb(), e ? await Ma(e) : await xn.refresh(n ? void 0 : o));
}
function rf(e, t, n = []) {
  Mb = Tu({ projects: [...e], unreadable: [...n] }), t || (sb = e);
  for (const o of e) o.name && Pa.set(o.id, o.name);
  Ao.setProjects(e, t, b.project, n);
}
let Ji = [], Vn = [], Ra = !1, pi = 0, hi = !1;
function Pb(e, t) {
  if (e.name) return e.name;
  const n = Id(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${ge(t + 1)}`;
}
function sh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Le(Me(e)).entries())
    t.set(o.id, Pb(o, n));
  return t;
}
function gr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ue.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, sh(r)), t.get(r);
  }
  Vw({
    agents: Ji,
    polling: Ra,
    workspace: Ek(Vn, Pa, e ? void 0 : n),
    project: e && b.project ? Nk(Vn, b.project, e.id, yn, sh(e)) : []
  });
}
function jd(e) {
  Ji = e, Ic(e.length);
}
async function ah(e) {
  return b.project !== e.project && await Ma(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (he(f("activity.layerMissing"), "error"), !1) : !0;
}
function Tb(e) {
  const t = b.document && wx(b.document, e);
  if (!t) {
    he(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], ct(), lt(), It(), an() && Dn(!1), In();
  const n = ja(), o = vs();
  b.pan = {
    x: (j.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (j.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Ju(b.pan), no(), j.canvas.focus({ preventScroll: !0 });
}
Nw({
  open() {
    if (!b.project) {
      Sx();
      return;
    }
    an() && An(), Dn(!0), Lo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ve("focus layer", async () => {
      !e.canFocus || !e.layerId || !await ah(e) || Tb(e.layerId);
    }, "read");
  },
  undo(e) {
    Ve("undo agent step", async () => {
      if (!(!e.canUndo || !await ah(e))) {
        try {
          const t = await xx(e.project, e.transaction, e.version);
          he(f("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Te && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await bt(), sf(), he(f("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await bt();
      }
    });
  }
});
async function sf() {
  const e = ++pi, t = Vn, n = Ji;
  try {
    const o = await jx();
    if (e !== pi || o.type !== "snapshot") return;
    n === Ji && jd(o.agents);
    const r = Vn;
    Vn = Ck(o.activity, t, r);
    for (const { id: s, record: a } of ue.all) {
      const i = Vn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Hn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    gr();
  } catch {
    e === pi && Ra && Rb();
  }
}
function AP(e) {
  switch (e.type) {
    case "agents":
      jd(e.agents), Ex(e.agents);
      return;
    case "snapshot":
      pi++, jd(e.agents), Vn = e.activity.slice().reverse(), Hn(hi), hi && _s(), hi = !0;
      break;
    case "project": {
      const t = e.activity;
      Vn = kk(Vn, t);
      const n = b.project === t.project && Co();
      if (Hn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && _s(), n) return;
      break;
    }
    case "assets":
      Hn(!1, e);
      break;
    case "workspace":
      _s(), sf(), Hn(!0);
      return;
  }
  gr();
}
let Mb = "", ih = !0;
async function Rb() {
  if (ih)
    try {
      const { count: e } = await kx();
      (!hi || Ra) && Ic(e);
    } catch (e) {
      e instanceof Te && e.code.startsWith("http4") && (ih = !1, Ic(null));
    }
}
let Bt = null;
function LP(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === j.search || e.target instanceof Node && j.canvasEmpty.contains(e.target) || LP(e.target) && (Bt = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Bt && (Bt = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Bt && (Bt = null);
}, !0);
function DP() {
  return Bt !== document.activeElement && (Bt = null), Bt instanceof HTMLInputElement && Bt.type === "number" && Ut?.form.contains(Bt) || Bt instanceof Element && Bt.closest("#guides-panel") ? !1 : Bt !== null;
}
function Ib() {
  return document.visibilityState === "visible" && !Pn.busy() && !qo.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !St && !kt && !b.editingText && !DP() && Qs() && !document.body.classList.contains("stopped");
}
function Co() {
  return !sd && Ib();
}
const Ht = /* @__PURE__ */ new Map();
let Ia = !1, kd = 0, Cd, Ed = !1, Ts = 0;
function Hn(e, t) {
  if (Qs()) {
    if (e)
      for (const { id: n, record: o } of ue.all) {
        const r = o.state.document;
        r && !Ht.has(n) && Ht.set(n, { project: n, documentId: r.id });
      }
    t && ue.has(t.project) && Ht.set(t.project, t), (!t || t.project !== b.project) && (Ia = !0, kd++), Xl();
  }
}
function Xl(e = 0) {
  Ed || document.visibilityState !== "visible" || !Qs() || !Ia && !Ht.size || (window.clearTimeout(Cd), !e && Co() ? zP() : Cd = window.setTimeout(() => Xl(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Hn(!1) : Xl(), b.project && document.visibilityState === "visible" && _s();
});
async function $P(e) {
  const { project: t, documentId: n, edit: o } = e, r = ue.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ue.active, i = a ? yn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const c = await Mt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await ca(t, tt({ project: t, document: n }));
    if (ue.find(t) !== r || d.id !== n) return;
    if (!Ib() || Mt.size) {
      Ht.get(t) === e && Ht.set(t, { ...e });
      return;
    }
    const u = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const p of [s, Ct(s)]) Mh(p, mt(d));
    if (r === ue.active)
      u ? Py() : pr(d), o?.actor.kind === "agent" && o.version === Re(d) && Aw([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Le(Me(d)).map(({ layer: m }) => m.id));
      p.state.selection = p.state.selection.filter((m) => h.has(m)), p.historySnapshot = null, ue.markChanged(t), b.project || gr(), dn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Te && d.code === "noSuchProject") {
      Ia = !0;
      return;
    }
    if (d instanceof Te && d.code === "noSuchPage") {
      r === ue.active && hs(t);
      return;
    }
    throw d;
  }
}
async function OP() {
  const e = kd, t = j.search.value.trim(), n = await Xi();
  if (!Co()) return;
  if (xn.refresh(n, !0), !j.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await nl(t) : n;
    if (!Co() || t !== j.search.value.trim()) return;
    Tu(s) !== Mb && rf(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = po + 1;
  for (; o.length === r && ue.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await Xi(r)).projects, !Co()) return;
  for (const { id: s, record: a } of ue.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !Ht.has(s) && Ht.set(s, { project: s, documentId: i.id });
  }
  e === kd && (Ia = !1);
}
async function zP() {
  Ed = !0;
  try {
    const e = b.project && Ht.get(b.project), t = [...Ht.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Co()) break;
      Ht.get(n.project) === n && (await $P(n), Ht.get(n.project) === n && Co() && Ht.delete(n.project));
    }
    Ia && Co() && await OP(), Ts = 0;
  } catch {
    Ts = Math.min(5e3, Ts ? Ts * 2 : 300);
  } finally {
    Ed = !1, Xl(Ts);
  }
}
const FP = Pk({
  receive: AP,
  polling(e) {
    Ra = e, gr(), _s();
  },
  poll() {
    document.visibilityState === "visible" && (sf(), Hn(!1), b.project && ot.get(b.project) && hs(b.project));
  }
});
j.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && Ve("stop", async () => {
    await Cx(), FP(), window.clearTimeout(Cd), j.shutdown.disabled = !0, document.body.classList.add("stopped"), he(f("app.stopped"));
  });
});
Ve("start", async () => {
  const [e, t] = await Promise.all([rN, oN]), n = Nu(t).projects.length === 0 ? requestAnimationFrame(() => xn.showLoading()) : null, o = await nN;
  n !== null && cancelAnimationFrame(n), j.shutdown.hidden = !e.canShutdown, es = PC(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Nb();
  Rb(), fy();
  const s = "error" in o ? null : o;
  s && rf(s.projects, "", s.unreadable);
  const a = await xE();
  if (await gP(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ue.active && await db(), ue.active || (dn(), Wl(), "error" in o ? xn.showError(o.error) : xn.show(o)), await Promise.all([r, gN]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ue.find(c.id)?.record.state.document?.id !== c.document) ? he(`${f("updates.partial")}${i}`, "error") : (Dv(), he(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(f("status.ready", { version: e.version }));
}, "read");
