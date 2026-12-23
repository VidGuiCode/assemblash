import { m as Ch, n as Vc, c as so, u as it, a as cl, b as Eh, d as nw, O as ji, g as ir, F as ow, e as rw, f as Nh, A as Ph, P as Kt, i as sw, h as dl, j as Bd, C as Th, k as Mh, l as Rh, R as Ih, o as Ah, s as Lh, p as aw, q as iw, r as lw, t as cw, v as dw, w as uw, x as fw, y as pw, z as hw, B as mw, D as xf, E as gw, G as fc, H as vw, I as yw, J as bw, K as Sf, L as jf, M as ww, N as ki, Q as Ne, S as xw, T as Re, U as Ci, V as Sw, W as Jo, X as Vd, Y as jw, Z as Ei, _ as ul, $ as Hc, a0 as kw, a1 as Dh, a2 as Cw, a3 as kf, a4 as Ew, a5 as Nw, a6 as Pw, a7 as Cf, a8 as $h, a9 as Oh, aa as oi, ab as mn, ac as Tw, ad as Mw, ae as zh, af as Rw, ag as Hd, ah as Iw, ai as Aw, aj as Lw, ak as Dw, al as $w, am as Fh, an as lr, ao as qd, ap as Ow, aq as fl, ar as Wd, as as zw, at as _h, au as _s, av as Ef, aw as Le, ax as Me, ay as Us, az as Ni, aA as Fw, aB as _w, aC as Nf, aD as Bw, aE as Ud, aF as Vw, aG as Bh, aH as Bs, aI as qc, aJ as pl, aK as Pi, aL as zn, aM as Hw, aN as Ls, aO as hs, aP as Vh, aQ as qw, aR as Ww, aS as Pf, aT as Tf, aU as Uw, aV as Kw, aW as Gw, aX as Hh, aY as Zo, aZ as qh, a_ as Yw, a$ as Mf, b0 as Xw, b1 as Jw, b2 as Zw, b3 as Qw, b4 as Rf, b5 as ex, b6 as ma, b7 as tx, b8 as Wh, b9 as gt, ba as cr, bb as Uh, bc as ga, bd as Kh, be as nx, bf as Gh, bg as hl, bh as ox, bi as rx, bj as Yh, bk as sx, bl as Kd, bm as ax, bn as dr, bo as Gd, bp as ix, bq as lx, br as Xh, bs as Yd, bt as cx, bu as dx, bv as ux, bw as Xd, bx as fx, by as px, bz as If, bA as hx, bB as mx, bC as Jh, bD as gx, bE as vx, bF as Zh, bG as yx, bH as bx, bI as Jd, bJ as Qh, bK as wx, bL as Zd, bM as xx, bN as va, bO as Sx, bP as em, bQ as tm, bR as jx, bS as kx, bT as Qd, bU as Cx, bV as ml, bW as Ex, bX as Nx, bY as Px, bZ as nm, b_ as Tx, b$ as Mx, c0 as Rx, c1 as Af, c2 as om, c3 as rm, c4 as Ix, c5 as Ax, c6 as Lx, c7 as Dx, c8 as $x, c9 as Ox, ca as zx, cb as Fx, cc as _x, cd as Bx, ce as Vx, cf as Hx, cg as qx, ch as Wx, ci as Ux, cj as Kx, ck as Wc, cl as Gx, cm as Yx, cn as Xx, co as Jx, cp as Zx, cq as Qx } from "./chunk-main.js";
import { K as Ti, r as v, M as e0, z as gl, p as Wr, t as Wn, N as t0, O as n0, f as be, u as le, C as sm, F as ur, Q as eu, j as l, B as ae, a as _e, c as Ke, x as Ze, b as ln, S as Wt, E as o0, i as Zn, V as vl, D as Mi, P as tn, v as am, W as im, X as r0, Y as s0, Z as a0, _ as tu, $ as nu, U as Mn, a0 as Do, d as kt, w as zt, g as bt, k as Qe, I as on, a1 as Ri, l as i0, H as yl, a2 as ms, h as lm, a3 as l0, e as bl, A as bn, R as Tr, a4 as Lf, a5 as ri, L as cm, m as He, n as Ae, T as J, o as ne, G as Se, a6 as c0, J as Ii } from "./chunk-mantine-root.js";
import { u as d0, I as Jt, T as Df, S as pe } from "./chunk-Title.js";
import { t as f, formatCount as Ge, formatNumber as ge, getLocale as To, readNumber as dm, numberText as u0, setLocale as f0 } from "./i18n.js";
function Ai(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function p0(e, t) {
  return e in t ? Ti(t[e]) : Ti(e);
}
function h0(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: p0(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Or(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function So(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function m0(e, t) {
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
function Ar(e) {
  const t = v.useRef(e);
  return v.useEffect(() => {
    t.current = e;
  }), v.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function wl(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Ar(e), i = v.useRef(0), c = v.useRef(0), d = v.useRef(null), u = v.useMemo(() => {
    const p = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = p._isFirstCall;
      p._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function b() {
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
        p.flush = S, p.cancel = k, i.current = window.setTimeout(C, n), b();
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
        i.current = window.setTimeout(k, n), b();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (g(), a(...h));
      }, w = () => {
        g();
      };
      p.flush = x, p.cancel = w, i.current = window.setTimeout(x, n), b();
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
function g0(e, t) {
  return e0("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const v0 = (e) => (e + 1) % 1e6;
function y0() {
  const [, e] = v.useReducer(v0, 0);
  return e;
}
function b0(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function um(e) {
  return {
    x: So(e.x, 0, 1),
    y: So(e.y, 0, 1)
  };
}
function fm(e, t, n = "ltr") {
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
              const A = So((S - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: So((k - N.top) / N.height, 0, 1)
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
      }, b = (S) => {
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
      return d?.addEventListener("mousedown", b), d?.addEventListener("touchstart", w, { passive: !1 }), a.current = () => {
        h(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", b), d.removeEventListener("touchstart", w));
      };
    }, [n, e]),
    active: i
  };
}
function w0(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!m0(e[n], t[n])) return !1;
  return !0;
}
function x0(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return w0(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function $f(e, t) {
  v.useEffect(e, x0(t));
}
function S0(e, t, n = { autoInvoke: !1 }) {
  const o = v.useRef(null), r = Ar(e), s = v.useCallback((...i) => {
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
function j0(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function k0() {
  const [e, t] = v.useState(!1);
  return gl(() => {
    t(typeof window < "u" && !C0() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function C0() {
  return navigator.userAgent.includes("OPR");
}
function E0(e, t, n) {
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
function N0() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function P0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function pc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Li(e) {
  return typeof e == "number" && e > 0;
}
function T0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, p] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    Wn.flushSync(() => p(S));
  }, b = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, x = (S) => {
    const k = e ?? P0(S);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Wr(() => {
    w.current += 1;
    const S = w.current, k = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Wn.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = pc(d);
        if (!Li(N)) {
          g({}), m("entered"), c();
          return;
        }
        b({
          ...x(N),
          height: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Wn.flushSync(() => m("exiting"));
      const N = pc(d);
      if (!Li(N)) {
        g(a), m("exited"), c();
        return;
      }
      b({
        ...x(N),
        willChange: "height",
        height: N
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "height"))
      if (r) {
        const k = pc(d);
        k === u.height ? g({}) : b({ height: k }), m("entered"), c();
      } else u.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Ch(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...u
      }
    })
  };
}
function M0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function hc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function R0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, p] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (S) => {
    Wn.flushSync(() => p(S));
  }, b = (S) => {
    g((k) => ({
      ...k,
      ...S
    }));
  }, x = (S) => {
    const k = e ?? M0(S);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Wr(() => {
    w.current += 1;
    const S = w.current, k = () => w.current === S;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Wn.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = hc(d);
        if (!Li(N)) {
          g({}), m("entered"), c();
          return;
        }
        b({
          ...x(N),
          width: N
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Wn.flushSync(() => m("exiting"));
      const N = hc(d);
      if (!Li(N)) {
        g(a), m("exited"), c();
        return;
      }
      b({
        ...x(N),
        willChange: "width",
        width: N
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const C = (S) => {
    if (!(S.target !== d.current || S.propertyName !== "width"))
      if (r) {
        const k = hc(d);
        k === u.width ? g({}) : b({ width: k }), m("entered"), c();
      } else u.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (S) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Ch(d, S?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...S?.style,
        ...u
      }
    })
  };
}
function pm() {
  return typeof process < "u" && process.env, "development";
}
function hm(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function I0(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function si(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = si(e, s.shadowRoot);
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
function ya(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Of(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function A0({ keepTransitions: e } = {}) {
  const t = v.useRef(Vc), n = v.useRef(-1), o = v.use(t0), r = n0(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : Of(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Of(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = g0("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function Di(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Di(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const L0 = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, mm = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: p, orientation: h, ...m } = le("Collapse", L0, e), g = sm(), b = ur(), x = eu(), w = b.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? R0 : T0)({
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
        ...Di(s, b),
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
        ...Di(s, b),
        ...d && u === "display-none" && S ? { display: "none" } : {}
      },
      ref: p
    }),
    children: k
  });
});
mm.displayName = "@mantine/core/Collapse";
const [D0, cn] = so("ScrollArea.Root component was not found in tree");
function Mo(e, t) {
  const n = v.useEffectEvent(t);
  gl(() => {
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
function $0(e) {
  const { style: t, ...n } = e, o = cn(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
  return Mo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), Mo(o.scrollbarY, () => {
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
function O0(e) {
  const t = cn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx($0, { ...e }) : null;
}
const z0 = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function gm(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = le("ScrollAreaRoot", z0, e), [i, c] = v.useState(null), [d, u] = v.useState(null), [p, h] = v.useState(null), [m, g] = v.useState(null), [b, x] = v.useState(null), [w, C] = v.useState(0), [S, k] = v.useState(0), [N, A] = v.useState(!1), [$, T] = v.useState(!1), L = it(s, c);
  return /* @__PURE__ */ l.jsx(D0, {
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
      scrollbarY: b,
      onScrollbarYChange: x,
      scrollbarYEnabled: $,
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
gm.displayName = "@mantine/core/ScrollAreaRoot";
function vm(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function xl(e) {
  const t = vm(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function ym(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function F0(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function zf(e, t, n = "ltr") {
  const o = xl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = F0(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return ym([0, a], [0, i])(c);
}
function _0(e, t, n, o = "ltr") {
  const r = xl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, p = o === "ltr" ? [0, u] : [u * -1, 0];
  return ym([c, d], p)(e);
}
function bm(e, t) {
  return e > 0 && e < t;
}
function go(e) {
  return e ? parseInt(e, 10) : 0;
}
function qo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [B0, wm] = so("ScrollAreaScrollbar was not found in tree");
function xm(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...p } = e, h = cn(), [m, g] = v.useState(null), b = it(u, g), x = v.useRef(null), w = v.useRef(""), { viewport: C } = h, S = t.content - t.viewport, k = v.useEffectEvent(c), N = Ar(a), A = wl(d, 10), $ = (T) => {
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
  ]), v.useEffect(N, [t, N]), Mo(m, A), Mo(h.content, A), /* @__PURE__ */ l.jsx(B0, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Ar(o),
      onThumbPointerUp: Ar(r),
      onThumbPositionChange: N,
      onThumbPointerDown: Ar(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: qo(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", $(T));
      }),
      onPointerMove: qo(e.onPointerMove, $),
      onPointerUp: qo(e.onPointerUp, (T) => {
        const L = T.target;
        L.hasPointerCapture(T.pointerId) && (T.preventDefault(), L.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const Sm = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = cn(), [i, c] = v.useState(), d = v.useRef(null), u = it(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(xm, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${xl(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(m), bm(m, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: go(i.paddingLeft),
          paddingEnd: go(i.paddingRight)
        }
      });
    }
  });
};
Sm.displayName = "@mantine/core/ScrollAreaScrollbarX";
function jm(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = cn(), [i, c] = v.useState(), d = v.useRef(null), u = it(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(xm, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${xl(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(m), bm(m, h) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: go(i.paddingTop),
          paddingEnd: go(i.paddingBottom)
        }
      });
    }
  });
}
jm.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Sl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = cl(), r = cn(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = vm(i.viewport, i.content), u = {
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
  }, p = (h, m) => _0(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Sm, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = zf(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = p(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(jm, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = zf(h, i);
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
Sl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function ou(e) {
  const t = cn(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = wl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Mo(t.viewport, i), Mo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Sl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
ou.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function km(e) {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(ou, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
km.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function V0(e) {
  const { forceMount: t, ...n } = e, o = cn(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = wl(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Sl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: qo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: qo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Uc(e) {
  const { forceMount: t, ...n } = e, o = cn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(km, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(V0, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(ou, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Sl, { ...n }) : null;
}
Uc.displayName = "@mantine/core/ScrollAreaScrollbar";
function H0(e, t = () => {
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
function Cm(e) {
  const { style: t, ref: n, ...o } = e, r = cn(), s = wm(), { onThumbPositionChange: a } = s, i = it(n, s.onThumbChange), c = v.useRef(void 0), d = wl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const p = () => {
        if (d(), !c.current) {
          const h = H0(u, a);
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
    onPointerDownCapture: qo(e.onPointerDownCapture, (u) => {
      const p = u.target.getBoundingClientRect(), h = u.clientX - p.left, m = u.clientY - p.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: qo(e.onPointerUp, s.onThumbPointerUp)
  });
}
Cm.displayName = "@mantine/core/ScrollAreaThumb";
function Kc(e) {
  const { forceMount: t, ...n } = e, o = wm();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(Cm, { ...n }) : null;
}
Kc.displayName = "@mantine/core/ScrollAreaThumb";
function Em({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = cn(), a = it(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: p, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, b = d >= u - p - 1;
      h > m && (g || b) && c.stopPropagation();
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
Em.displayName = "@mantine/core/ScrollAreaViewport";
var ru = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Nm = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Pm = Ke((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ze(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Ln = be((e) => {
  const t = le("ScrollArea", Nm, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: p, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: S, onRightReached: k, overscrollBehavior: N, startScrollPosition: A, verticalScrollbarPosition: $, attributes: T, ...L } = t, [M, H] = v.useState(!1), [O, _] = v.useState(!1), [F, q] = v.useState(!1), z = v.useRef(!0), R = v.useRef(!1), E = v.useRef(!0), P = v.useRef(!1), D = _e({
    name: "ScrollArea",
    props: t,
    classes: ru,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Pm
  }), V = v.useRef(null), [I, B] = v.useState(null), X = v.useCallback((re) => {
    B((ce) => ce === re ? ce : re);
  }, []), Q = Eh([
    h,
    V,
    X
  ]);
  return Mo(b === "present" ? I : null, () => {
    const re = V.current;
    re && (_(re.scrollHeight > re.clientHeight), q(re.scrollWidth > re.clientWidth));
  }), gl(() => {
    A && V.current && V.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(gm, {
    getStyles: D,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...D("root"),
    ...L,
    children: [
      /* @__PURE__ */ l.jsx(Em, {
        ...p,
        ...D("viewport", { style: p?.style }),
        ref: Q,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": $ || void 0,
        "data-horizontal-hidden": b === "present" && !F ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !O ? "true" : void 0,
        onScroll: (re) => {
          p?.onScroll?.(re), m?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: ce, scrollHeight: fe, clientHeight: Ee, scrollLeft: oe, scrollWidth: G, clientWidth: ie } = re.currentTarget, me = ce - (fe - Ee) >= -0.8, ve = ce === 0;
          me && !R.current && w?.(), ve && !z.current && C?.(), R.current = me, z.current = ve;
          const te = oe - (G - ie) >= -0.8, K = oe === 0;
          te && !P.current && k?.(), K && !E.current && S?.(), P.current = te, E.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Uc, {
        ...D("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": $ || void 0,
        "data-hidden": d === "never" || b === "present" && !F ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => H(!0),
        onMouseLeave: () => H(!1),
        children: /* @__PURE__ */ l.jsx(Kc, { ...D("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Uc, {
        ...D("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": $ || void 0,
        "data-hidden": d === "never" || b === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => H(!0),
        onMouseLeave: () => H(!1),
        children: /* @__PURE__ */ l.jsx(Kc, { ...D("thumb") })
      }),
      /* @__PURE__ */ l.jsx(O0, {
        ...D("corner"),
        "data-vertical-scrollbar-position": $ || void 0,
        "data-hovered": M || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Ln.displayName = "@mantine/core/ScrollArea";
const su = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: p, unstyled: h, variant: m, viewportProps: g, scrollbars: b, style: x, vars: w, onBottomReached: C, onTopReached: S, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: A, ...$ } = le("ScrollAreaAutosize", Nm, e), T = v.useRef(null), [L, M] = v.useState(null), H = v.useCallback((z) => {
    M((R) => R === z ? R : z);
  }, []), O = Eh([
    u,
    T,
    H
  ]), _ = v.useRef(!1), F = v.useRef(!1), q = v.useEffectEvent(() => {
    const z = T.current;
    if (!z || !A) return;
    const R = z.scrollHeight > z.clientHeight;
    R !== _.current && (F.current ? A(R) : (F.current = !0, R && A(!0)), _.current = R);
  });
  return Mo(A ? L : null, q), /* @__PURE__ */ l.jsx(ae, {
    ...$,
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
        ...b === "y" && { minWidth: 0 },
        ...b === "x" && { minHeight: 0 },
        ...b === "xy" && {
          minWidth: 0,
          minHeight: 0
        },
        ...b === !1 && {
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
        viewportRef: O,
        onScrollPositionChange: p,
        unstyled: h,
        variant: m,
        viewportProps: g,
        vars: w,
        scrollbars: b,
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
Ln.classes = ru;
Ln.varsResolver = Pm;
su.displayName = "@mantine/core/ScrollAreaAutosize";
su.classes = ru;
Ln.Autosize = su;
const q0 = {
  duration: 100,
  transition: "fade"
};
function Ff(e, t) {
  return {
    ...q0,
    ...t,
    ...e
  };
}
const [W0, ao] = so("ModalBase component was not found in tree");
function U0({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = eu() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function K0({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = ln(e), [d, u] = v.useState(!1), [p, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = U0({
    opened: n,
    transitionDuration: m
  });
  return b0("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), nw({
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
function Tm(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function G0(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ai = "right-scroll-bar-position", ii = "width-before-scroll-bar", Y0 = "with-scroll-bars-hidden", X0 = "--removed-body-scroll-bar-size";
function mc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function J0(e, t) {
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
var Z0 = typeof window < "u" ? v.useLayoutEffect : v.useEffect, _f = /* @__PURE__ */ new WeakMap();
function Q0(e, t) {
  var n = J0(null, function(o) {
    return e.forEach(function(r) {
      return mc(r, o);
    });
  });
  return Z0(function() {
    var o = _f.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || mc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || mc(i, a);
      });
    }
    _f.set(n, e);
  }, [e]), n;
}
function eS(e) {
  return e;
}
function tS(e, t) {
  t === void 0 && (t = eS);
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
function nS(e) {
  e === void 0 && (e = {});
  var t = tS(null);
  return t.options = Nn({ async: !0, ssr: !1 }, e), t;
}
var Mm = function(e) {
  var t = e.sideCar, n = Tm(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Nn({}, n));
};
Mm.isSideCarExport = !0;
function oS(e, t) {
  return e.useMedium(t), Mm;
}
var Rm = nS(), gc = function() {
}, jl = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: gc,
    onWheelCapture: gc,
    onTouchMoveCapture: gc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, p = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, S = e.gapMode, k = Tm(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, A = Q0([n, t]), $ = Nn(Nn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    u && v.createElement(N, { sideCar: Rm, removeScrollBar: d, shards: p, noRelative: m, noIsolation: g, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: S }),
    a ? v.cloneElement(v.Children.only(i), Nn(Nn({}, $), { ref: A })) : v.createElement(C, Nn({}, $, { className: c, ref: A }), i)
  );
});
jl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
jl.classNames = {
  fullWidth: ii,
  zeroRight: ai
};
var rS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function sS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = rS();
  return t && e.setAttribute("nonce", t), e;
}
function aS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function iS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var lS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = sS()) && (aS(t, n), iS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, cS = function() {
  var e = lS();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Im = function() {
  var e = cS(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, dS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, vc = function(e) {
  return parseInt(e || "", 10) || 0;
}, uS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [vc(n), vc(o), vc(r)];
}, fS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return dS;
  var t = uS(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, pS = Im(), zr = "data-scroll-locked", hS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(Y0, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(zr, `] {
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
  
  .`).concat(ai, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ii, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ai, " .").concat(ai, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ii, " .").concat(ii, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(zr, `] {
    `).concat(X0, ": ").concat(i, `px;
  }
`);
}, Bf = function() {
  var e = parseInt(document.body.getAttribute(zr) || "0", 10);
  return isFinite(e) ? e : 0;
}, mS = function() {
  v.useEffect(function() {
    return document.body.setAttribute(zr, (Bf() + 1).toString()), function() {
      var e = Bf() - 1;
      e <= 0 ? document.body.removeAttribute(zr) : document.body.setAttribute(zr, e.toString());
    };
  }, []);
}, gS = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  mS();
  var s = v.useMemo(function() {
    return fS(r);
  }, [r]);
  return v.createElement(pS, { styles: hS(s, !t, r, n ? "" : "!important") });
}, Gc = !1;
if (typeof window < "u")
  try {
    var Ba = Object.defineProperty({}, "passive", {
      get: function() {
        return Gc = !0, !0;
      }
    });
    window.addEventListener("test", Ba, Ba), window.removeEventListener("test", Ba, Ba);
  } catch {
    Gc = !1;
  }
var Sr = Gc ? { passive: !1 } : !1, vS = function(e) {
  return e.tagName === "TEXTAREA";
}, Am = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !vS(e) && n[t] === "visible")
  );
}, yS = function(e) {
  return Am(e, "overflowY");
}, bS = function(e) {
  return Am(e, "overflowX");
}, Vf = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Lm(e, o);
    if (r) {
      var s = Dm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, wS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, xS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Lm = function(e, t) {
  return e === "v" ? yS(t) : bS(t);
}, Dm = function(e, t) {
  return e === "v" ? wS(t) : xS(t);
}, SS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, jS = function(e, t, n, o, r) {
  var s = SS(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, p = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Dm(e, i), g = m[0], b = m[1], x = m[2], w = b - x - s * g;
    (g || w) && Lm(e, i) && (p += w, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(p) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, Va = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Hf = function(e) {
  return [e.deltaX, e.deltaY];
}, qf = function(e) {
  return e && "current" in e ? e.current : e;
}, kS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, CS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, ES = 0, jr = [];
function NS(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(ES++)[0], s = v.useState(Im)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = G0([e.lockRef.current], (e.shards || []).map(qf), !0).filter(Boolean);
      return b.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = v.useCallback(function(b, x) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = Va(b), C = n.current, S = "deltaX" in b ? b.deltaX : C[0] - w[0], k = "deltaY" in b ? b.deltaY : C[1] - w[1], N, A = b.target, $ = Math.abs(S) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && $ === "h" && A.type === "range")
      return !1;
    var T = window.getSelection(), L = T && T.anchorNode, M = L ? L === A || L.contains(A) : !1;
    if (M)
      return !1;
    var H = Vf($, A);
    if (!H)
      return !0;
    if (H ? N = $ : (N = $ === "v" ? "h" : "v", H = Vf($, A)), !H)
      return !1;
    if (!o.current && "changedTouches" in b && (S || k) && (o.current = N), !N)
      return !0;
    var O = o.current || N;
    return jS(O, x, b, O === "h" ? S : k);
  }, []), c = v.useCallback(function(b) {
    var x = b;
    if (!(!jr.length || jr[jr.length - 1] !== s)) {
      var w = "deltaY" in x ? Hf(x) : Va(x), C = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && kS(N.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var S = (a.current.shards || []).map(qf).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), k = S.length > 0 ? i(x, S[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(b, x, w, C) {
    var S = { name: b, delta: x, target: w, should: C, shadowParent: PS(w) };
    t.current.push(S), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== S;
      });
    }, 1);
  }, []), u = v.useCallback(function(b) {
    n.current = Va(b), o.current = void 0;
  }, []), p = v.useCallback(function(b) {
    d(b.type, Hf(b), b.target, i(b, e.lockRef.current));
  }, []), h = v.useCallback(function(b) {
    d(b.type, Va(b), b.target, i(b, e.lockRef.current));
  }, []);
  v.useEffect(function() {
    return jr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Sr), document.addEventListener("touchmove", c, Sr), document.addEventListener("touchstart", u, Sr), function() {
      jr = jr.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", c, Sr), document.removeEventListener("touchmove", c, Sr), document.removeEventListener("touchstart", u, Sr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    g ? v.createElement(s, { styles: CS(r) }) : null,
    m ? v.createElement(gS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function PS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const TS = oS(Rm, NS);
var $m = v.forwardRef(function(e, t) {
  return v.createElement(jl, Nn({}, e, { ref: t, sideCar: TS }));
});
$m.classNames = jl.classNames;
function Om({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: p, withinPortal: h, portalProps: m, lockScroll: g, children: b, zIndex: x, shadow: w, padding: C, __vars: S, unstyled: k, removeScrollProps: N, __handledEscapeEvents: A, ...$ }) {
  const { _id: T, titleMounted: L, bodyMounted: M, shouldLockScroll: H, setTitleMounted: O, setBodyMounted: _ } = K0({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: A
  }), { key: F, ...q } = N || {};
  return /* @__PURE__ */ l.jsx(ji, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(W0, {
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
        setTitleMounted: O,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx($m, {
        enabled: H && g,
        ...q,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...$,
          id: T,
          __vars: {
            ...S,
            "--mb-z-index": (x || ir("modal")).toString(),
            "--mb-shadow": o0(w),
            "--mb-padding": Wt(C)
          },
          children: b
        })
      }, F)
    })
  });
}
Om.displayName = "@mantine/core/ModalBase";
function MS() {
  const e = ao();
  return v.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Ur = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function zm({ className: e, ...t }) {
  const n = MS(), o = ao();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: Zn({ [Ur.body]: !o.unstyled }, e),
    ...t
  });
}
zm.displayName = "@mantine/core/ModalBaseBody";
function Fm({ className: e, onClick: t, ...n }) {
  const o = ao();
  return /* @__PURE__ */ l.jsx(vl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: Zn({ [Ur.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Fm.displayName = "@mantine/core/ModalBaseCloseButton";
function _m({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = ao();
  return /* @__PURE__ */ l.jsx(Mi, {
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
      className: Zn({ [Ur.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(ow, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(tn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: Zn({ [Ur.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
_m.displayName = "@mantine/core/ModalBaseContent";
function Bm({ className: e, ...t }) {
  const n = ao();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: Zn({ [Ur.header]: !n.unstyled }, e),
    ...t
  });
}
Bm.displayName = "@mantine/core/ModalBaseHeader";
const RS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function IS(e) {
  const t = ao();
  return {
    ...RS,
    ...t.transitionProps,
    ...e
  };
}
function Vm({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = ao(), a = IS(t);
  return /* @__PURE__ */ l.jsx(Mi, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(rw, {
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
Vm.displayName = "@mantine/core/ModalBaseOverlay";
function AS() {
  const e = ao();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Hm({ className: e, ...t }) {
  const n = AS(), o = ao();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: Zn({ [Ur.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Hm.displayName = "@mantine/core/ModalBaseTitle";
function LS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const DS = {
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
var qm = { root: "m_8bffd616" };
const jo = am((e) => {
  const t = le("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: p, justify: h, wrap: m, direction: g, attributes: b, ...x } = t, w = _e({
    name: "Flex",
    classes: qm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), C = ur(), S = im(), k = r0({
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
    data: DS
  }), N = s0(), A = N && k.hasResponsiveStyles ? a0(k.styles, k.media) : S;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(tu, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", {
      className: A,
      style: nu(k.inlineStyles)
    }),
    ...x
  })] });
});
jo.classes = qm;
jo.displayName = "@mantine/core/Flex";
function $S(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function OS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = v.useRef(-1), i = v.useRef(e), [c, d] = v.useState(!1), [u, p] = v.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, S = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), A = go(k.borderTopWidth) + go(N.borderTopWidth), $ = go(k.borderLeftWidth) + go(N.borderLeftWidth), T = {
      top: (x.top - w.top) / S - A,
      left: (x.left - w.left) / C - $,
      width: x.width / C,
      height: x.height / S
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, g = v.useRef(null), b = v.useRef(null);
  return v.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return g.current = new ResizeObserver(m), g.current.observe(e), t && (b.current = new ResizeObserver(m), b.current.observe(t)), () => {
        g.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), v.useEffect(() => {
    if (t) {
      const x = (w) => {
        $S(w.target, t) && (m(), p(!1));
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
  }, [s]), S0(() => {
    pm() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), E0((x) => {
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
var Wm = { root: "m_96b553a6" };
const Um = Ke((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), kl = be((e) => {
  const t = le("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: p, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: b, ref: x, ...w } = t, C = eu(), S = _e({
    name: "FloatingIndicator",
    classes: Wm,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Um,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: N, hidden: A } = OS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), $ = it(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: $,
    mod: [{
      initialized: N,
      hidden: A
    }, p],
    ...S("root"),
    ...w
  });
});
kl.displayName = "@mantine/core/FloatingIndicator";
kl.classes = Wm;
kl.varsResolver = Um;
const [zS, au] = so("Accordion component was not found in the tree"), [FS, Km] = so("Accordion.Item component was not found in the tree");
var ba = {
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
const iu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: p, mod: h, ...m } = le("AccordionControl", null, e), { value: g } = Km(), b = au(), x = b.isItemActive(g), w = typeof b.order == "number", C = `h${b.order}`, S = /* @__PURE__ */ l.jsxs(Mn, {
    ...b.getStyles("control", {
      className: n,
      classNames: t,
      style: o,
      styles: r,
      variant: b.variant
    }),
    unstyled: b.unstyled,
    mod: [
      "accordion-control",
      {
        active: x,
        "chevron-position": b.chevronPosition,
        disabled: p
      },
      h
    ],
    onClick: (k) => {
      c?.(k), b.onChange(g);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": b.getRegionId(g),
    id: b.getControlId(g),
    onKeyDown: Nh({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: b.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(ae, {
        component: "span",
        mod: {
          rotate: !b.disableChevronRotation && x,
          position: b.chevronPosition
        },
        ...b.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: a || b.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...b.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: u
      }),
      i && /* @__PURE__ */ l.jsx(ae, {
        component: "span",
        mod: { "chevron-position": b.chevronPosition },
        ...b.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ l.jsx(C, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: S
  }) : S;
});
iu.displayName = "@mantine/core/AccordionControl";
iu.classes = ba;
const lu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = le("AccordionItem", null, e), d = au();
  return /* @__PURE__ */ l.jsx(FS, {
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
lu.displayName = "@mantine/core/AccordionItem";
lu.classes = ba;
const cu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = le("AccordionPanel", null, e), { value: u } = Km(), p = au();
  return /* @__PURE__ */ l.jsx(mm, {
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
cu.displayName = "@mantine/core/AccordionPanel";
cu.classes = ba;
const _S = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Gm = Ke((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ze(n),
  "--accordion-radius": o === void 0 ? void 0 : zt(o)
} })), $e = Do((e) => {
  const t = le("Accordion", _S, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: p, onChange: h, id: m, loop: g, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: S, order: k, chevron: N, variant: A, radius: $, chevronIconSize: T, attributes: L, keepMounted: M, keepMountedMode: H, ...O } = t, _ = ln(m), [F, q] = kt({
    value: u,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: h
  }), z = (P) => Array.isArray(F) ? F.includes(P) : P === F, R = (P) => {
    if (!Array.isArray(F) && w && P === F) return;
    const D = Array.isArray(F) ? F.includes(P) ? F.filter((V) => V !== P) : [...F, P] : P === F ? null : P;
    q(D);
  }, E = _e({
    name: "Accordion",
    classes: ba,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: Gm
  });
  return /* @__PURE__ */ l.jsx(zS, {
    value: {
      isItemActive: z,
      onChange: R,
      getControlId: Ai(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Ai(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(Ph, { size: T }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: E,
      variant: A,
      unstyled: a,
      keepMounted: M,
      keepMountedMode: H
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      ...E("root"),
      id: _,
      ...O,
      variant: A,
      "data-accordion": !0,
      children: c
    })
  });
});
$e.classes = ba;
$e.varsResolver = Gm;
$e.displayName = "@mantine/core/Accordion";
$e.Item = lu;
$e.Panel = cu;
$e.Control = iu;
$e.Chevron = Ph;
var Ym = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Xm = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : zt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), wa = be((e) => {
  const t = le("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: p, id: h, icon: m, withCloseButton: g, onClose: b, closeButtonLabel: x, variant: w, autoContrast: C, role: S, attributes: k, ...N } = t, A = _e({
    name: "Alert",
    classes: Ym,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: Xm
  }), $ = ln(h), T = u && `${$}-title` || void 0, L = `${$}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
    id: $,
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
        g && /* @__PURE__ */ l.jsx(vl, {
          ...A("closeButton"),
          onClick: b,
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
wa.classes = Ym;
wa.varsResolver = Xm;
wa.displayName = "@mantine/core/Alert";
function Jm(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Jm(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Zm(e) {
  return e ? e.map((t) => Jm(t)) : [];
}
function Qm(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Qm(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Tt = {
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
const BS = { error: null }, eg = Ke((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Qe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? bt(n, e) : void 0
} })), xa = be((e) => {
  const t = le("ComboboxChevron", BS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: p, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Tt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: eg,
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
xa.classes = Tt;
xa.varsResolver = eg;
xa.displayName = "@mantine/core/ComboboxChevron";
const [VS, Zt] = so("Combobox component was not found in tree");
function tg({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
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
tg.displayName = "@mantine/core/ComboboxClearButton";
const du = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = le("ComboboxDropdown", null, e), i = Zt();
  return /* @__PURE__ */ l.jsx(Kt.Dropdown, {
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
du.classes = Tt;
du.displayName = "@mantine/core/ComboboxDropdown";
const HS = { refProp: "ref" }, ng = be((e) => {
  const { children: t, refProp: n, ref: o } = le("ComboboxDropdownTarget", HS, e);
  if (Zt(), !sw(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Kt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
ng.displayName = "@mantine/core/ComboboxDropdownTarget";
const uu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxEmpty", null, e), i = Zt();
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
uu.classes = Tt;
uu.displayName = "@mantine/core/ComboboxEmpty";
function fu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Zt(), [c, d] = v.useState(null), u = (m) => {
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
const qS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, og = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxEventsTarget", qS, e), u = dl(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Zt(), h = fu({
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
    [n]: it(c, p.store.targetRef, Bd(u))
  });
});
og.displayName = "@mantine/core/ComboboxEventsTarget";
const pu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxFooter", null, e), i = Zt();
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
pu.classes = Tt;
pu.displayName = "@mantine/core/ComboboxFooter";
const hu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = le("ComboboxGroup", null, e), u = Zt(), p = ln(c), h = i != null && i !== !1 && i !== "";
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
hu.classes = Tt;
hu.displayName = "@mantine/core/ComboboxGroup";
const mu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxHeader", null, e), i = Zt();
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
mu.classes = Tt;
mu.displayName = "@mantine/core/ComboboxHeader";
function rg({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
rg.displayName = "@mantine/core/ComboboxHiddenInput";
const gu = be((e) => {
  const t = le("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: p, disabled: h, selected: m, mod: g, ...b } = t, x = Zt(), w = v.useId(), C = c || w;
  return /* @__PURE__ */ l.jsx(ae, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...b,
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
gu.classes = Tt;
gu.displayName = "@mantine/core/ComboboxOption";
const vu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = le("ComboboxOptions", null, e), d = Zt(), u = ln(s);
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
vu.classes = Tt;
vu.displayName = "@mantine/core/ComboboxOptions";
const WS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, yu = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...p } = le("ComboboxSearch", WS, e), h = Zt(), m = h.getStyles("search"), g = fu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(on, {
    ref: it(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...p,
    __staticSelector: "Combobox"
  });
});
yu.classes = Tt;
yu.displayName = "@mantine/core/ComboboxSearch";
const US = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, sg = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxTarget", US, e), u = dl(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = Zt(), h = fu({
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
  return /* @__PURE__ */ l.jsx(Kt.Target, {
    refProp: n,
    ref: it(c, p.store.targetRef),
    children: m
  });
});
sg.displayName = "@mantine/core/ComboboxTarget";
function KS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function GS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function YS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function bu({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = kt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = v.useRef(null), u = v.useRef(-1), p = v.useRef(null), h = v.useRef(null), m = v.useRef(-1), g = v.useRef(-1), b = v.useRef(-1), x = v.useCallback((z = "unknown") => {
    i || (c(!0), r?.(z));
  }, [
    c,
    r,
    i
  ]), w = v.useCallback((z = "unknown") => {
    i && (c(!1), o?.(z));
  }, [
    c,
    o,
    i
  ]), C = v.useCallback((z = "unknown") => {
    i ? w(z) : x(z);
  }, [
    w,
    x,
    i
  ]), S = v.useCallback(() => {
    const z = En(h.current);
    si(`#${d.current} [data-combobox-selected]`, z)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((z) => {
    const R = En(h.current), E = si(`#${d.current}`, R), P = E ? Fn("[data-combobox-option]", E) : null;
    if (!P) return null;
    const D = z >= P.length ? 0 : z < 0 ? P.length - 1 : z;
    return u.current = D, P?.[D] && !P[D].hasAttribute("data-combobox-disabled") ? (S(), P[D].setAttribute("data-combobox-selected", "true"), P[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[D].id) : null;
  }, [a, S]), N = v.useCallback(() => {
    const z = En(h.current), R = si(`#${d.current} [data-combobox-active]`, z);
    if (R) {
      const E = Fn(`#${d.current} [data-combobox-option]`, z).findIndex((P) => P === R);
      return k(E);
    }
    return k(0);
  }, [k]), A = v.useCallback(() => {
    const z = En(h.current), R = Fn(`#${d.current} [data-combobox-option]`, z);
    return k(GS(u.current, R, s));
  }, [k, s]), $ = v.useCallback(() => {
    const z = En(h.current), R = Fn(`#${d.current} [data-combobox-option]`, z);
    return k(KS(u.current, R, s));
  }, [k, s]), T = v.useCallback(() => {
    const z = En(h.current), R = Fn(`#${d.current} [data-combobox-option]`, z);
    return k(YS(R));
  }, [k]), L = v.useCallback((z = "selected", R) => {
    if (typeof z == "number") {
      u.current = z;
      const E = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, E);
      R?.scrollIntoView && P[z]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const E = En(h.current), P = Fn(`#${d.current} [data-combobox-option]`, E), D = P.findIndex((V) => V.hasAttribute(`data-combobox-${z}`));
      u.current = D, R?.scrollIntoView && P[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), M = v.useCallback(() => {
    u.current = -1, S();
  }, [S]), H = v.useCallback(() => {
    const z = En(h.current);
    Fn(`#${d.current} [data-combobox-option]`, z)?.[u.current]?.click();
  }, []), O = v.useCallback((z) => {
    d.current = z;
  }, []), _ = v.useCallback(() => {
    m.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), F = v.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = v.useCallback(() => u.current, []);
  return v.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: u.current,
    getSelectedOptionIndex: q,
    selectOption: k,
    selectFirstOption: T,
    selectActiveOption: N,
    selectNextOption: A,
    selectPreviousOption: $,
    resetSelectedOption: M,
    updateSelectedOptionIndex: L,
    listId: d.current,
    setListId: O,
    clickSelectedOption: H,
    searchRef: p,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: F
  };
}
const XS = {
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
}, ag = Ke((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Ri(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ze(n),
    "--combobox-option-fz": Ri(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  }
})), Ie = (e) => {
  const t = le("Combobox", XS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: p, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: b, floatingHeight: x, middlewares: w, ...C } = t, S = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: L, elements: M, ...H }) => {
        M.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const O = w?.size;
        typeof O == "object" && O.apply ? O.apply({
          availableHeight: T,
          availableWidth: L,
          elements: M,
          ...H
        }) : O && Object.assign(M.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = bu(), N = a || k, A = _e({
    name: m || "Combobox",
    classes: Tt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: i,
    varsResolver: ag
  }), $ = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(VS, {
    value: {
      getStyles: A,
      store: N,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(Kt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: S,
      onChange: (T) => !T && $(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, JS = (e) => e;
Ie.extend = JS;
Ie.classes = Tt;
Ie.varsResolver = ag;
Ie.displayName = "@mantine/core/Combobox";
Ie.Target = sg;
Ie.Dropdown = du;
Ie.Options = vu;
Ie.Option = gu;
Ie.Search = yu;
Ie.Empty = uu;
Ie.Chevron = xa;
Ie.Footer = pu;
Ie.Header = mu;
Ie.EventsTarget = og;
Ie.DropdownTarget = ng;
Ie.Group = hu;
Ie.ClearButton = tg;
Ie.HiddenInput = rg;
function ig({ children: e, role: t }) {
  const n = v.use(i0);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const wu = v.createContext(null), ZS = { hiddenInputValuesSeparator: "," }, xu = Do(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: p, disabled: h, ...m } = le("CheckboxGroup", ZS, e), [g, b] = kt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (S) => {
    const k = typeof S == "string" ? S : S.currentTarget.value;
    if (i) return;
    const N = g.includes(k);
    !N && p && g.length >= p || b(N ? g.filter((A) => A !== k) : [...g, k]);
  }, w = (S) => {
    if (h) return !0;
    if (!p) return !1;
    const k = g.includes(S), N = g.length >= p;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(wu, {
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
      children: [/* @__PURE__ */ l.jsx(ig, {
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
xu.classes = on.Wrapper.classes;
xu.displayName = "@mantine/core/CheckboxGroup";
var lg = { card: "m_26775b0a" };
const cg = v.createContext(null), QS = { withBorder: !0 }, dg = Ke((e, { radius: t }) => ({ card: { "--card-radius": zt(t) } })), Cl = be((e) => {
  const t = le("CheckboxCard", QS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, defaultChecked: m, onChange: g, indeterminate: b, attributes: x, ...w } = t, C = _e({
    name: "CheckboxCard",
    classes: lg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: dg,
    rootSelector: "card"
  }), S = v.use(wu), k = typeof c == "boolean" ? c : S ? S.value.includes(p || "") : void 0, [N, A] = kt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(cg, {
    value: {
      checked: N,
      indeterminate: b
    },
    children: /* @__PURE__ */ l.jsx(Mn, {
      mod: [{
        "with-border": u,
        checked: N,
        indeterminate: b
      }, d],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : N,
      onClick: ($) => {
        h?.($), S?.onChange(p || ""), A(!N);
      }
    })
  });
});
Cl.displayName = "@mantine/core/CheckboxCard";
Cl.classes = lg;
Cl.varsResolver = dg;
var ug = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const ej = {
  icon: Th,
  variant: "filled",
  radius: "sm"
}, fg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = yl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : zt(t),
    "--checkbox-color": s === "outline" ? c : bt(n, e),
    "--checkbox-icon-color": r ? bt(r, e) : ya(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), El = be((e) => {
  const t = le("CheckboxIndicator", ej, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: p, iconColor: h, autoContrast: m, checked: g, mod: b, variant: x, disabled: w, attributes: C, ...S } = t, k = _e({
    name: "CheckboxIndicator",
    classes: ug,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: fg,
    rootSelector: "indicator"
  }), N = v.use(cg), A = typeof d == "boolean" ? d : N?.indeterminate, $ = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: $,
      disabled: w
    }, b],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
El.displayName = "@mantine/core/CheckboxIndicator";
El.classes = ug;
El.varsResolver = fg;
var pg = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const tj = pg;
function Su({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: p, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: b = "label", variant: x, style: w, vars: C, mod: S, attributes: k, ...N }) {
  const A = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: pg,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), $ = c ? `${d}-description` : void 0, T = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...A("root"),
    __vars: {
      "--label-fz": Ri(h),
      "--label-lh": Qe(h, "label-lh")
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
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": u || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(on.Description, {
            id: $,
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
Su.displayName = "@mantine/core/InlineInput";
var hg = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const nj = {
  labelPosition: "right",
  icon: Th,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, mg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = yl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : zt(t),
    "--checkbox-color": s === "outline" ? c : bt(n, e),
    "--checkbox-icon-color": r ? bt(r, e) : ya(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), jn = be((e) => {
  const t = le("Checkbox", nj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: p, radius: h, wrapperProps: m, checked: g, labelPosition: b, description: x, error: w, disabled: C, variant: S, indeterminate: k, icon: N, rootRef: A, iconColor: $, onChange: T, autoContrast: L, mod: M, attributes: H, readOnly: O, onClick: _, withErrorStyles: F, ref: q, ...z } = t, R = v.useRef(null), E = v.use(wu), P = p || E?.size, D = _e({
    name: "Checkbox",
    props: t,
    classes: hg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: H,
    vars: i,
    varsResolver: mg
  }), { styleProps: V, rest: I } = lm(z), B = ln(u), X = [
    x ? `${B}-description` : void 0,
    w && typeof w != "boolean" ? `${B}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: E?.value.includes(I.value) ?? g,
    onChange: (fe) => {
      O || (E?.onChange(fe), T?.(fe));
    }
  }, re = E?.isDisabled?.(I.value) ?? !1, ce = C || re;
  return v.useEffect(() => {
    R.current && (R.current.indeterminate = k || !1, k ? R.current.setAttribute("data-indeterminate", "true") : R.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(Su, {
    ...D("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: B,
    size: P,
    labelPosition: b,
    label: d,
    description: x,
    error: w,
    disabled: ce,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || g || void 0,
    variant: S,
    ref: A,
    mod: M,
    attributes: H,
    inert: I.inert,
    ...V,
    ...m,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...D("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: B,
        ref: it(R, q),
        mod: {
          error: !!w,
          "with-error-styles": F
        },
        ...D("input", {
          focusable: !0,
          variant: S
        }),
        ...I,
        ...Q,
        "aria-describedby": X,
        disabled: ce,
        inert: I.inert,
        type: "checkbox",
        onClick: (fe) => {
          O && Q.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...D("icon")
      })]
    })
  });
});
jn.classes = {
  ...hg,
  ...tj
};
jn.varsResolver = mg;
jn.displayName = "@mantine/core/Checkbox";
jn.Group = xu;
jn.Indicator = El;
jn.Card = Cl;
function Ks(e) {
  return "group" in e;
}
function gg({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Ks(a) && r.push({
      group: a.group,
      items: gg({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Ks(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function oj(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function vg(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Ks(n)) vg(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function rj(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function yg({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Ks(e)) {
    const c = rj(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Mh, { className: Tt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Tt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Ie.Option, {
      value: e.value,
      disabled: e.disabled,
      className: Zn({ [Tt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(yg, {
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
function sj({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: p = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": S }) {
  const k = Zt();
  vg(e);
  const N = typeof r == "string" ? (o || gg)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = oj(N), $ = N.map((T, L) => /* @__PURE__ */ l.jsx(yg, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: p,
    value: h,
    checkIconPosition: m,
    unstyled: b,
    renderOption: w
  }, Ks(T) ? `group-${typeof T.group == "string" ? T.group : L}` : `${T.value}`));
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
        children: $
      }) : $, A && g && /* @__PURE__ */ l.jsx(Ie.Empty, { children: g })]
    })
  });
}
function aj(e) {
  const t = e.currentTarget;
  return En(t).activeElement !== t;
}
var bg = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Wf = { withShadow: !0 }, wg = Ke((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : zt(t),
  "--cs-size": Ze(n)
} })), fr = am((e) => {
  const t = le("ColorSwatch", Wf, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: p, attributes: h, ...m } = le("ColorSwatch", Wf, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: bg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: wg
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
fr.classes = bg;
fr.varsResolver = wg;
fr.displayName = "@mantine/core/ColorSwatch";
function nn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function ij({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const lj = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function cj(e, t = "deg") {
  return Number(e) * (lj[t] || 1);
}
const dj = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Uf(e) {
  const t = dj.exec(e);
  return t ? ij({
    h: cj(t[1], t[2]),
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
function Yc({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: nn(60 * (a < 0 ? a + 6 : a), 3),
    s: nn(r ? s / r * 100 : 0, 3),
    v: nn(r / 255 * 100, 3),
    a: o
  };
}
function Xc(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Yc({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Yc({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function uj(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => nn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Xc(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Xc(o),
    a: r
  };
}
const fj = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Kf(e) {
  const t = fj.exec(e);
  return t ? Yc({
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
const xg = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, pj = {
  hex: Xc,
  hexa: uj,
  rgb: Kf,
  rgba: Kf,
  hsl: Uf,
  hsla: Uf
};
function Ds(e) {
  for (const [, t] of Object.entries(xg)) if (t.test(e)) return !0;
  return !1;
}
function Vo(e) {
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
  for (const [n, o] of Object.entries(xg)) if (o.test(t)) return pj[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Nl = v.createContext(null);
function ju({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
ju.displayName = "@mantine/core/ColorPickerThumb";
var Pl = {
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
const gs = be((e) => {
  const t = le("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: p, size: h = "md", focusable: m = !0, value: g, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: S = "ColorPicker", attributes: k, ref: N, ...A } = t, $ = _e({
    name: S,
    classes: Pl,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = v.use(Nl)?.getStyles || $, L = ur(), [M, H] = v.useState({
    y: 0,
    x: g / u
  }), O = v.useRef(M), _ = (E) => p ? Math.round(E * u) : E * u, { ref: F } = fm(({ x: E, y: P }) => {
    O.current = {
      x: E,
      y: P
    }, c?.(_(E));
  }, {
    onScrubEnd: () => {
      const { x: E } = O.current;
      d?.(_(E)), C?.();
    },
    onScrubStart: w
  });
  Wr(() => {
    H({
      y: 0,
      x: g / u
    });
  }, [g]);
  const q = (E, P) => {
    E.preventDefault();
    const D = um(P);
    c?.(_(D.x)), d?.(_(D.x));
  }, z = (E) => {
    switch (E.key) {
      case "ArrowRight":
        q(E, {
          x: M.x + 0.05,
          y: M.y
        });
        break;
      case "ArrowLeft":
        q(E, {
          x: M.x - 0.05,
          y: M.y
        });
    }
  }, R = b.map((E, P) => /* @__PURE__ */ v.createElement("div", {
    ...T("sliderOverlay"),
    style: E,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(ae, {
    ...A,
    ref: it(F, N),
    ...T("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": g,
    "aria-valuemax": u,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: z,
    "data-focus-ring": L.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [R, /* @__PURE__ */ l.jsx(ju, {
      position: M,
      ...T("thumb", { style: {
        top: Ze(1),
        background: x
      } })
    })]
  });
});
gs.displayName = "@mantine/core/ColorSlider";
gs.classes = Pl;
const hj = { __staticSelector: "AlphaSlider" }, ku = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("AlphaSlider", hj, e);
  return /* @__PURE__ */ l.jsx(gs, {
    ...s,
    value: t,
    onChange: (a) => n?.(nn(a, 2)),
    onChangeEnd: (a) => o?.(nn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${Ze(8)} ${Ze(8)}`,
        backgroundPosition: `0 0, 0 ${Ze(4)}, ${Ze(4)} ${Ze(-4)}, ${Ze(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ze(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ze(4)} inset` }
    ]
  });
});
ku.displayName = "@mantine/core/AlphaSlider";
ku.classes = gs.classes;
function Sg({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: nn([
      a,
      d,
      c,
      c,
      u,
      a
    ][p] * 255),
    g: nn([
      u,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: nn([
      c,
      c,
      u,
      a,
      a,
      d
    ][p] * 255),
    a: nn(o, 2)
  };
}
function Gf(e, t) {
  const { r: n, g: o, b: r, a: s } = Sg(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${nn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Yf({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${nn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function li(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function jg(e) {
  const { r: t, g: n, b: o } = Sg(e);
  return `#${li(t)}${li(n)}${li(o)}`;
}
function mj(e) {
  const t = Math.round(e.a * 255);
  return `${jg(e)}${li(t)}`;
}
const yc = {
  hex: jg,
  hexa: (e) => mj(e),
  rgb: (e) => Gf(e, !1),
  rgba: (e) => Gf(e, !0),
  hsl: (e) => Yf(e, !1),
  hsla: (e) => Yf(e, !0)
};
function pn(e, t) {
  return t ? e in yc ? yc[e](t) : yc.hex(t) : "#000000";
}
const gj = { __staticSelector: "HueSlider" }, Cu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("HueSlider", gj, e);
  return /* @__PURE__ */ l.jsx(gs, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${Ze(1)} inset, rgb(0, 0, 0, .15) 0 0 ${Ze(4)} inset` }]
  });
});
Cu.displayName = "@mantine/core/HueSlider";
Cu.classes = gs.classes;
function kg({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: p } = v.use(Nl), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: b } = fm(({ x: C, y: S }) => {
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
    const k = um(S);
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
    ref: b,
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
      /* @__PURE__ */ l.jsx(ju, {
        position: h,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
kg.displayName = "@mantine/core/Saturation";
function Cg({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = v.use(Nl), p = a.map((h, m) => /* @__PURE__ */ v.createElement(fr, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Mh, {
    size: "35%",
    color: l0(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: p
  });
}
Cg.displayName = "@mantine/core/Swatches";
const vj = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Eg = Ke((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Qe(t, "cp-preview-size"),
  "--cp-width": Qe(t, "cp-width"),
  "--cp-body-spacing": Wt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Qe(t, "cp-thumb-size"),
  "--cp-saturation-height": Qe(t, "cp-saturation-height")
} })), Tl = be((e) => {
  const t = le("ColorPicker", vj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: p, onChangeEnd: h, withPicker: m, size: g, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: C, swatches: S, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: A, __staticSelector: $, mod: T, attributes: L, name: M, hiddenInputProps: H, ...O } = t, _ = _e({
    name: $,
    props: t,
    classes: Pl,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Eg
  }), F = v.useRef(c || "hex"), q = v.useRef(""), z = v.useRef(-1), R = v.useRef(!1), E = c === "hexa" || c === "rgba" || c === "hsla", [P, D, V] = kt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: p
  }), [I, B] = v.useState(Vo(P)), X = () => {
    window.clearTimeout(z.current), R.current = !0;
  }, Q = () => {
    window.clearTimeout(z.current), z.current = window.setTimeout(() => {
      R.current = !1;
    }, 200);
  }, re = (ce) => {
    B((fe) => {
      const Ee = {
        ...fe,
        ...ce
      };
      return q.current = pn(F.current, Ee), Ee;
    }), D(q.current);
  };
  return Wr(() => {
    typeof d == "string" && Ds(d) && !R.current && B(Vo(d));
  }, [d]), Wr(() => {
    F.current = c || "hex", D(pn(F.current, I));
  }, [c]), /* @__PURE__ */ l.jsx(Nl, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(ae, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, T],
      ...O,
      children: [
        M && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: M,
          value: P,
          ...H
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(kg, {
          value: I,
          onChange: re,
          onChangeEnd: ({ s: ce, v: fe }) => h?.(pn(F.current, {
            ...I,
            s: ce,
            v: fe
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: b,
          onScrubStart: X,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(Cu, {
              value: I.h,
              onChange: (ce) => re({ h: ce }),
              onChangeEnd: (ce) => h?.(pn(F.current, {
                ...I,
                h: ce
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: Q
            }), E && /* @__PURE__ */ l.jsx(ku, {
              value: I.a,
              onChange: (ce) => re({ a: ce }),
              onChangeEnd: (ce) => {
                h?.(pn(F.current, {
                  ...I,
                  a: ce
                }));
              },
              size: g,
              color: pn("hex", I),
              focusable: C,
              "aria-label": w,
              onScrubStart: X,
              onScrubEnd: Q
            })]
          }), E && /* @__PURE__ */ l.jsx(fr, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(S) && /* @__PURE__ */ l.jsx(Cg, {
          data: S,
          swatchesPerRow: k,
          focusable: C,
          setValue: D,
          value: P,
          onChangeEnd: (ce) => {
            const fe = pn(c, Vo(ce));
            A?.(fe), h?.(fe), V || B(Vo(ce));
          }
        })
      ]
    })
  });
});
Tl.classes = Pl;
Tl.varsResolver = Eg;
Tl.displayName = "@mantine/core/ColorPicker";
function yj({ style: e, ...t }) {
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
var Xf = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Jf = {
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
}, Ng = Ke((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Qe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Qe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Qe(t, "ci-preview-size") }
})), Sa = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Jf, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: p, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: b, onChangeEnd: x, onClick: w, onFocus: C, onBlur: S, inputProps: k, format: N = "hex", wrapperProps: A, readOnly: $, withPicker: T, swatches: L, disabled: M, leftSection: H, rightSection: O, swatchesPerRow: _, fullWidth: F, ...q } = d0("ColorInput", Jf, e), z = _e({
    name: "ColorInput",
    props: t,
    classes: Xf,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Ng
  }), { resolvedClassNames: R, resolvedStyles: E } = bl({
    classNames: n,
    styles: o,
    props: t
  }), [P, D] = v.useState(!1), [V, I] = v.useState(""), [B, X] = kt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: b
  }), { supported: Q, open: re } = k0(), ce = /* @__PURE__ */ l.jsx(bn, {
    ...h,
    ...z("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((G) => {
      if (G?.sRGBHex) {
        const ie = pn(N, Vo(G.sRGBHex));
        X(ie), x?.(ie);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(yj, { ...z("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), D(!0);
  }, Ee = (G) => {
    a && X(V), S?.(G), D(!1);
  }, oe = (G) => {
    w?.(G), D(!0);
  };
  return v.useEffect(() => {
    (Ds(B) || B.trim() === "") && I(B);
  }, [B]), Wr(() => {
    Ds(B) && X(pn(N, Vo(B)));
  }, [N]), /* @__PURE__ */ l.jsx(on.Wrapper, {
    ...A,
    classNames: R,
    styles: E,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Kt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: F ? "target" : void 0,
      ...i,
      classNames: R,
      styles: E,
      unstyled: r,
      withRoles: !1,
      disabled: $ || T === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ l.jsx(Kt.Target, { children: /* @__PURE__ */ l.jsx(on, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: R,
        styles: E,
        disabled: M,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ee,
        onClick: oe,
        spellCheck: !1,
        value: B,
        onChange: (G) => {
          const ie = G.currentTarget.value;
          X(ie), Ds(ie) && x?.(pn(N, Vo(ie)));
        },
        leftSection: H || (c ? /* @__PURE__ */ l.jsx(fr, {
          color: Ds(B) ? B : "#fff",
          size: "var(--ci-preview-size)",
          ...z("colorPreview")
        }) : null),
        readOnly: s || $,
        pointer: s,
        unstyled: r,
        rightSection: O || (d && !M && !$ && Q ? ce : null)
      }) }), /* @__PURE__ */ l.jsx(Kt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: Xf.dropdown,
        children: /* @__PURE__ */ l.jsx(Tl, {
          __staticSelector: "ColorInput",
          value: B,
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
          onColorSwatchClick: () => p && D(!1),
          attributes: A.attributes,
          fullWidth: F
        })
      })]
    })
  });
});
Sa.classes = Jt.classes;
Sa.varsResolver = Ng;
Sa.displayName = "@mantine/core/ColorInput";
var Pg = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const bj = { orientation: "horizontal" }, Tg = Ke((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? bt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Qe(o, "divider-size")
} })), Ml = be((e) => {
  const t = le("Divider", bj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: p, mod: h, attributes: m, ...g } = t, b = _e({
    name: "Divider",
    classes: Pg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Tg
  });
  return /* @__PURE__ */ l.jsx(ae, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...b("root"),
    ...g,
    children: u && /* @__PURE__ */ l.jsx(ae, {
      component: "span",
      mod: { position: p },
      ...b("label"),
      children: u
    })
  });
});
Ml.classes = Pg;
Ml.varsResolver = Tg;
Ml.displayName = "@mantine/core/Divider";
const Mg = Do((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: p, ...h } = le("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Rh(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: b,
    ref: it(p, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
Mg.displayName = "@mantine/core/FileButton";
const wj = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), xj = {
  valueComponent: wj,
  size: "sm"
}, Rl = Do((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "FileInput"
  ], xj, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: p, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: b, capture: x, fileInputProps: w, rightSection: C, size: S, placeholder: k, component: N, resetRef: A, classNames: $, styles: T, attributes: L, ...M } = t, H = v.useRef(null), { resolvedClassNames: O, resolvedStyles: _ } = bl({
    classNames: $,
    styles: T,
    props: t
  }), [F, q] = kt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), z = Array.isArray(F) ? F.length !== 0 : F !== null, R = /* @__PURE__ */ l.jsx(vl, {
    ...g,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: S,
    unstyled: n
  }), E = h && z && !b;
  return v.useEffect(() => {
    (Array.isArray(F) && F.length === 0 || F === null) && H.current?.();
  }, [F]), /* @__PURE__ */ l.jsx(Mg, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: it(H, A),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(Jt, {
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
      classNames: $,
      styles: T,
      attributes: L,
      children: z ? /* @__PURE__ */ l.jsx(p, { value: F }) : /* @__PURE__ */ l.jsx(on.Placeholder, {
        __staticSelector: "FileInput",
        classNames: O,
        styles: _,
        attributes: L,
        children: k
      })
    })
  });
});
Rl.classes = Jt.classes;
Rl.displayName = "@mantine/core/FileInput";
const Sj = [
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
], Zf = {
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
function Qf(e) {
  Object.keys(Zf).forEach((t) => {
    e.style.setProperty(t, Zf[t], "important");
  });
}
function jj(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Sj) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ft = null;
function kj(e, t, n = 1, o = 1 / 0) {
  ft || (ft = document.createElement("textarea"), ft.setAttribute("tabindex", "-1"), ft.setAttribute("aria-hidden", "true"), ft.setAttribute("aria-label", "autosize measurement"), Qf(ft)), ft.parentNode === null && document.body.appendChild(ft);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    ft.style[h] = a[h];
  }), Qf(ft), ft.value = t;
  let c = i === "border-box" ? ft.scrollHeight + s : ft.scrollHeight - r;
  ft.value = t, c = i === "border-box" ? ft.scrollHeight + s : ft.scrollHeight - r, ft.value = "x";
  const d = ft.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function Cj({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = it(a, o), c = v.useRef(0), d = v.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const g = jj(m);
    if (!g) return;
    const [b] = kj(g, m.value || m.placeholder || "x", t, e);
    c.current !== b && (c.current = b, m.style.setProperty("height", `${b}px`, "important"));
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
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(p));
    });
    return b.observe(m), () => {
      cancelAnimationFrame(g), b.disconnect();
    };
  }, []), v.useEffect(() => {
    const m = () => u();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), v.useEffect(() => {
    const m = (g) => {
      if (a.current?.form === g.target && !s) {
        const b = a.current.value;
        requestAnimationFrame(() => {
          a.current && b !== a.current.value && u();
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
const Qo = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = le([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && pm() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Jt, {
    component: d ? Cj : "textarea",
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
Qo.classes = Jt.classes;
Qo.displayName = "@mantine/core/Textarea";
const [Ej, vs] = so("Modal component was not found in tree");
var io = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Il = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalBody", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(zm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Il.classes = io;
Il.displayName = "@mantine/core/ModalBody";
const Al = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalCloseButton", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(Fm, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Al.classes = io;
Al.displayName = "@mantine/core/ModalCloseButton";
const Ll = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = le("ModalContent", null, e), d = vs(), u = d.scrollAreaComponent || LS;
  return /* @__PURE__ */ l.jsx(_m, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${Ze(d.yOffset)} * 2))` },
      children: a
    })
  });
});
Ll.classes = io;
Ll.displayName = "@mantine/core/ModalContent";
const Dl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalHeader", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(Bm, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Dl.classes = io;
Dl.displayName = "@mantine/core/ModalHeader";
const $l = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalOverlay", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(Vm, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
$l.classes = io;
$l.displayName = "@mantine/core/ModalOverlay";
const Nj = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ir("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Rg = Ke((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : zt(t),
  "--modal-size": Qe(n, "modal-size"),
  "--modal-y-offset": Ze(o),
  "--modal-x-offset": Ze(r)
} })), ja = be((e) => {
  const t = le("ModalRoot", Nj, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: p, centered: h, xOffset: m, __staticSelector: g, attributes: b, ...x } = t, w = _e({
    name: g,
    classes: io,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Rg
  });
  return /* @__PURE__ */ l.jsx(Ej, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(Om, {
      ...w("root"),
      "data-full-screen": p || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Ln.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
ja.classes = io;
ja.varsResolver = Rg;
ja.displayName = "@mantine/core/ModalRoot";
const Ig = v.createContext(null);
function Ag({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(ir("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Ig, {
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
Ag.displayName = "@mantine/core/ModalStack";
const Ol = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalTitle", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(Hm, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ol.classes = io;
Ol.displayName = "@mantine/core/ModalTitle";
const Pj = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ir("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ut = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...p } = le("Modal", Pj, e), h = v.use(Ig), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, u || ir("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(ja, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...p,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx($l, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(Ll, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(Dl, { children: [t && /* @__PURE__ */ l.jsx(Ol, { children: t }), r && /* @__PURE__ */ l.jsx(Al, { ...s })] }), /* @__PURE__ */ l.jsx(Il, { children: a })]
    })]
  });
});
ut.classes = io;
ut.displayName = "@mantine/core/Modal";
ut.Root = ja;
ut.Overlay = $l;
ut.Content = Ll;
ut.Body = Il;
ut.Header = Dl;
ut.Title = Ol;
ut.CloseButton = Al;
ut.Stack = Ag;
function Tj(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function Mj(e) {
  return "group" in e;
}
function Eu({ data: e }) {
  if (Mj(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(Eu, { data: s }, s.value));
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
Eu.displayName = "@mantine/core/NativeSelectOption";
const Rj = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Ro = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = le([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Rj, e), c = Zm(t).map((d, u) => /* @__PURE__ */ l.jsx(Eu, { data: d }, u));
  return /* @__PURE__ */ l.jsx(Jt, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(xa, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Ro.classes = Jt.classes;
Ro.displayName = "@mantine/core/NativeSelect";
function Lg(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var Kr;
(function(e) {
  e.event = "event", e.props = "prop";
})(Kr || (Kr = {}));
function ho() {
}
function Ij(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function Gs(e) {
  return !!(e || "").match(/\d/);
}
function vo(e) {
  return e == null;
}
function Aj(e) {
  return typeof e == "number" && isNaN(e);
}
function Dg(e) {
  return vo(e) || Aj(e) || typeof e == "number" && !isFinite(e);
}
function $g(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Lj(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Dj(e, t, n) {
  var o = Lj(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function ep(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Nu(e, t) {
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
function $j(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Og(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function tp(e, t) {
  return Array(t + 1).join(e);
}
function zg(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + tp("0", Math.abs(a)) + r : a >= i ? r = r + tp("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function np(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Nu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), p = s;
  s && Number(u[0]) && (p = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, u[0]));
  var h = Og(u[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + p + g + h;
}
function _o(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Fg = Ij(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), Oj = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function zj(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function bc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Fj() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function _j(e) {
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
function Bj(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function Vj(e, t, n, o, r, s, a) {
  a === void 0 && (a = Bj);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, u = e.length, p = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var g = 0, b = u; g < b; g++) {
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
function op(e, t, n, o) {
  var r = e.length;
  if (t = zj(t, 0, r), o === "left") {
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
function Hj(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Gs(e[n]) || Gs(e[n - 1]));
  return t;
}
function _g(e, t, n, o, r, s) {
  s === void 0 && (s = ho);
  var a = ep(function(g, b) {
    var x, w;
    return Dg(g) ? (w = "", x = "") : typeof g == "number" || b ? (w = typeof g == "number" ? zg(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = v.useState(function() {
    return a(vo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = ep(function(g, b) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, b);
  }), p = e, h = n;
  vo(e) && (p = c.numAsString, h = !0);
  var m = a(p, h);
  return v.useMemo(function() {
    d(m);
  }, [m.formattedValue]), v.useEffect(function() {
    if (!vo(t) && vo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Kr.props });
    }
  }, []), [c, u];
}
function qj(e) {
  return e.replace(/[^0-9]/g, "");
}
function Wj(e) {
  return e;
}
function Uj(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = Wj);
  var i = e.removeFormatting;
  i === void 0 && (i = qj);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, p = e.isAllowed, h = e.onChange;
  h === void 0 && (h = ho);
  var m = e.onKeyDown;
  m === void 0 && (m = ho);
  var g = e.onMouseUp;
  g === void 0 && (g = ho);
  var b = e.onFocus;
  b === void 0 && (b = ho);
  var x = e.onBlur;
  x === void 0 && (x = ho);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = Hj);
  var S = e.isValidInputCharacter;
  S === void 0 && (S = Gs);
  var k = e.isCharacterSame, N = Lg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = _g(w, c, !!d, a, i, u), $ = A[0], T = $.formattedValue, L = $.numAsString, M = A[1], H = v.useRef(), O = v.useRef({ formattedValue: T, numAsString: L }), _ = function(W, Y) {
    O.current = { formattedValue: W.formattedValue, numAsString: W.value }, M(W, Y);
  }, F = v.useState(!1), q = F[0], z = F[1], R = v.useRef(null), E = v.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  v.useEffect(function() {
    return z(!0), function() {
      clearTimeout(E.current.setCaretTimeout), clearTimeout(E.current.focusTimeout);
    };
  }, []);
  var P = a, D = function(W, Y) {
    var se = parseFloat(Y);
    return {
      formattedValue: W,
      value: Y,
      floatValue: isNaN(se) ? void 0 : se
    };
  }, V = function(W, Y, se) {
    W.selectionStart === 0 && W.selectionEnd === W.value.length || (_o(W, Y), E.current.setCaretTimeout = setTimeout(function() {
      W.value === se && W.selectionStart !== Y && _o(W, Y);
    }, 0));
  }, I = function(W, Y, se) {
    return op(W, Y, C(W), se);
  }, B = function(W, Y, se) {
    var Pe = C(Y), Oe = Vj(Y, T, W, se, Pe, S, k);
    return Oe = op(Y, Oe, Pe), Oe;
  }, X = function(W) {
    var Y = W.formattedValue;
    Y === void 0 && (Y = "");
    var se = W.input, Pe = W.source, Oe = W.event, xe = W.numAsString, ke;
    if (se) {
      var lt = W.inputValue || se.value, Be = bc(se);
      se.value = Y, ke = B(lt, Y, Be), ke !== void 0 && V(se, ke, Y);
    }
    Y !== T && _(D(Y, xe), { event: Oe, source: Pe });
  };
  v.useEffect(function() {
    var W = O.current, Y = W.formattedValue, se = W.numAsString;
    (T !== Y || L !== se) && _(D(T, L), {
      event: void 0,
      source: Kr.props
    });
  }, [T, L]);
  var Q = R.current ? bc(R.current) : void 0, re = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  re(function() {
    var W = R.current;
    if (T !== O.current.formattedValue && W) {
      var Y = B(O.current.formattedValue, T, Q);
      W.value = T, V(W, Y, T);
    }
  }, [T]);
  var ce = function(W, Y, se) {
    var Pe = Y.target, Oe = H.current ? Oj(H.current, Pe.selectionEnd) : Fg(T, W), xe = Object.assign(Object.assign({}, Oe), { lastValue: T }), ke = i(W, xe), lt = P(ke);
    if (ke = i(lt, void 0), p && !p(D(lt, ke))) {
      var Be = Y.target, je = bc(Be), Nt = B(W, T, je);
      return Be.value = T, V(Be, Nt, T), !1;
    }
    return X({
      formattedValue: lt,
      numAsString: ke,
      inputValue: W,
      event: Y,
      source: se,
      input: Y.target
    }), !0;
  }, fe = function(W, Y) {
    Y === void 0 && (Y = 0);
    var se = W.selectionStart, Pe = W.selectionEnd;
    H.current = { selectionStart: se, selectionEnd: Pe + Y };
  }, Ee = function(W) {
    var Y = W.target, se = Y.value, Pe = ce(se, W, Kr.event);
    Pe && h(W), H.current = void 0;
  }, oe = function(W) {
    var Y = W.target, se = W.key, Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
    xe === void 0 && (xe = "");
    var ke;
    se === "ArrowLeft" || se === "Backspace" ? ke = Math.max(Pe - 1, 0) : se === "ArrowRight" ? ke = Math.min(Pe + 1, xe.length) : se === "Delete" && (ke = Pe);
    var lt = 0;
    se === "Delete" && Pe === Oe && (lt = 1);
    var Be = se === "ArrowLeft" || se === "ArrowRight";
    if (ke === void 0 || Pe !== Oe && !Be) {
      m(W), fe(Y, lt);
      return;
    }
    var je = ke;
    if (Be) {
      var Nt = se === "ArrowLeft" ? "left" : "right";
      je = I(xe, ke, Nt), je !== ke && W.preventDefault();
    } else se === "Delete" && !S(xe[ke]) ? je = I(xe, ke, "right") : se === "Backspace" && !S(xe[ke]) && (je = I(xe, ke, "left"));
    je !== ke && V(Y, je, xe), m(W), fe(Y, lt);
  }, G = function(W) {
    var Y = W.target, se = function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      if (xe === void 0 && (xe = ""), Pe === Oe) {
        var ke = I(xe, Pe);
        ke !== Pe && V(Y, ke, xe);
      }
    };
    se(), requestAnimationFrame(function() {
      se();
    }), g(W), fe(Y);
  }, ie = function(W) {
    W.persist && W.persist();
    var Y = W.target, se = W.currentTarget;
    R.current = Y, E.current.focusTimeout = setTimeout(function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      xe === void 0 && (xe = "");
      var ke = I(xe, Pe);
      ke !== Pe && !(Pe === 0 && Oe === xe.length) && V(Y, ke, xe), b(Object.assign(Object.assign({}, W), { currentTarget: se }));
    }, 0);
  }, me = function(W) {
    R.current = null, clearTimeout(E.current.focusTimeout), clearTimeout(E.current.setCaretTimeout), x(W);
  }, ve = q && Fj() ? "numeric" : void 0, te = Object.assign({ inputMode: ve }, N, {
    type: t,
    value: T,
    onChange: Ee,
    onKeyDown: oe,
    onMouseUp: G,
    onFocus: ie,
    onBlur: me
  });
  if (n === "text")
    return r ? Tr.createElement(Tr.Fragment, null, r(T, N) || null) : Tr.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var K = o;
    return Tr.createElement(K, Object.assign({}, te, { ref: s }));
  }
  return Tr.createElement("input", Object.assign({}, te, { ref: s }));
}
function rp(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = zl(t), d = c.thousandSeparator, u = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, h = Nu(e, a), m = h.beforeDecimal, g = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (g = Og(g, n, !!o)), d && (m = Dj(m, d, i)), r && (m = r + m), s && (g = g + s), b && (m = "-" + m), e = m + (p && u || "") + g, e;
}
function zl(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function Kj(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function Gj(e, t) {
  return new RegExp("(^-)|[0-9]|" + $g(e), "g");
}
function Yj(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function Xj(e, t, n) {
  var o;
  t === void 0 && (t = _j(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, p = d.end, h = zl(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, b = e[p] === g;
  if (Gs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(R, E, P) {
    var D = !1, V = !1;
    s.startsWith("-") ? D = !1 : R.startsWith("--") ? (D = !1, V = !0) : a.startsWith("-") && R.length === a.length ? D = !1 : R[0] === "-" && (D = !0);
    var I = D ? 1 : 0;
    return V && (I = 2), I && (R = R.substring(I), E -= I, P -= I), { value: R, start: E, end: P, hasNegation: D };
  }, C = w(e, u, p), S = C.hasNegation;
  o = C, e = o.value, u = o.start, p = o.end;
  var k = w(t.lastValue, c.start, c.end), N = k.start, A = k.end, $ = k.value, T = e.substring(u, p);
  e.length && $.length && (N > $.length - a.length || A < s.length) && !(T && a.startsWith(T)) && (e = $);
  var L = 0;
  e.startsWith(s) ? L += s.length : u < s.length && (L = u), e = e.substring(L), p -= L;
  var M = e.length, H = e.length - a.length;
  e.endsWith(a) ? M = H : (p > H || p > e.length - a.length) && (M = p), e = e.substring(0, M), e = Kj(S ? "-" + e : e, r), e = (e.match(Gj(g)) || []).join("");
  var O = e.indexOf(g);
  e = e.replace(new RegExp($g(g), "g"), function(R, E) {
    return E === O ? "." : "";
  });
  var _ = Nu(e, r), F = _.beforeDecimal, q = _.afterDecimal, z = _.addNegation;
  return d.end - d.start < c.end - c.start && F === "" && b && !parseFloat(q) && (e = z ? "-" : ""), e;
}
function Jj(e, t) {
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
function Zj(e) {
  var t = zl(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function Qj(e) {
  e = Zj(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = ho);
  var s = e.onBlur;
  s === void 0 && (s = ho);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, p = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = Lg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = zl(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, C = function(z) {
    return rp(z, e);
  }, S = function(z, R) {
    return Xj(z, R, e);
  }, k = vo(p) ? u : p, N = h ?? Yj(k, d, t);
  vo(p) ? vo(u) || (N = N || typeof u == "number") : N = N || typeof p == "number";
  var A = function(z) {
    return Dg(z) ? z : (typeof z == "number" && (z = zg(z)), N && typeof i == "number" ? np(z, i, !!c) : z);
  }, $ = _g(A(p), A(u), !!N, C, S, m), T = $[0], L = T.numAsString, M = T.formattedValue, H = $[1], O = function(z) {
    var R = z.target, E = z.key, P = R.selectionStart, D = R.selectionEnd, V = R.value;
    if (V === void 0 && (V = ""), (E === "Backspace" || E === "Delete") && D < d.length && V !== "-") {
      z.preventDefault();
      return;
    }
    if (P !== D) {
      r(z);
      return;
    }
    E === "Backspace" && V[0] === "-" && P === d.length + 1 && n && _o(R, 1), i && c && (E === "Backspace" && V[P - 1] === x ? (_o(R, P - 1), z.preventDefault()) : E === "Delete" && V[P] === x && z.preventDefault()), w?.includes(E) && V[P] === x && _o(R, P + 1);
    var I = a === !0 ? "," : a;
    E === "Backspace" && V[P - 1] === I && _o(R, P - 1), E === "Delete" && V[P] === I && _o(R, P + 1), r(z);
  }, _ = function(z) {
    var R = L;
    if (R.match(/\d/g) || (R = ""), o || (R = $j(R)), c && i && (R = np(R, i, c)), R !== L) {
      var E = rp(R, e);
      H({
        formattedValue: E,
        value: R,
        floatValue: parseFloat(R)
      }, {
        event: z,
        source: Kr.event
      });
    }
    s(z);
  }, F = function(z) {
    return z === x ? !0 : Gs(z);
  }, q = function(z) {
    var R = z.currentValue, E = z.lastValue, P = z.formattedValue, D = z.currentValueIndex, V = z.formattedValueIndex, I = R[D], B = P[V], X = Fg(E, R), Q = X.to, re = function(ce) {
      return S(ce).indexOf(".") + d.length;
    };
    return p === 0 && c && i && R[Q.start] === x && re(R) < D && re(P) > V ? !1 : D >= Q.start && D < Q.end && w && w.includes(I) && B === x ? !0 : I === B;
  };
  return Object.assign(Object.assign({}, g), {
    value: M,
    valueIsNumericString: !1,
    isValidInputCharacter: F,
    isCharacterSame: q,
    onValueChange: H,
    format: C,
    removeFormatting: S,
    getCaretBoundary: function(z) {
      return Jj(z, e);
    },
    onKeyDown: O,
    onBlur: _
  });
}
function ek(e) {
  var t = Qj(e);
  return Tr.createElement(Uj, Object.assign({}, t));
}
function sp(e, t) {
  return /\d/.test(e) || e === t;
}
function tk(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) sp(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (sp(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function nk(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function ok(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, b) => (s.has(g) && m.push(b), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, p = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = nk(e, c + 1) === p ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function ap({ direction: e, style: t, ...n }) {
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
var Jc = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const rk = /^(0\.0*|-0(\.0*)?)$/, ip = /^-?0\d+(\.\d+)?\.?$/, sk = /\.\d*0$/, Bg = /^-?\d+\.$/;
function Zc(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function wc(e) {
  return typeof e == "bigint";
}
function xc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Zc(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Vg(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Sc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Vg(e, t);
}
function $s(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ha(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ci(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function ak(e) {
  return e.toString().replace(".", "").length;
}
function ik(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && ak(t) < 14 && t !== "";
}
function lk(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const jc = {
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
}, Hg = Ke((e, { size: t }) => ({ controls: { "--ni-chevron-size": Qe(t, "ni-chevron-size") } }));
function lp(e, t) {
  return t ? `${e}.` : e;
}
function ck(e, t) {
  const n = Bg.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? lp(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : So(r, t.min, t.max);
  return !t.trim && s === r ? e : lp(s, n);
}
function dk(e, t) {
  if (e === "" || e === "-") return e;
  const n = $s(e);
  return n === null ? e : t.clampBehavior === "blur" ? ci(n, t.min, t.max) : n;
}
const Gr = Do((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], jc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: p, min: h, step: m, hideControls: g, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: S, decimalScale: k, onKeyDown: N, onKeyDownCapture: A, handlersRef: $, startValue: T, disabled: L, rightSectionPointerEvents: M, allowNegative: H, readOnly: O, size: _, rightSectionWidth: F, stepHoldInterval: q, stepHoldDelay: z, allowLeadingZeros: R, withKeyboardEvents: E, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: D, selectAllOnFocus: V, onMinReached: I, onMaxReached: B, onFocus: X, attributes: Q, ref: re, ...ce } = t, fe = H ?? !0, Ee = R ?? !0, oe = _e({
    name: "NumberInput",
    classes: Jc,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: Hg
  }), { resolvedClassNames: G, resolvedStyles: ie } = bl({
    classNames: o,
    styles: r,
    props: t
  }), me = v.useRef(wc(d) || wc(u) ? "bigint" : "number");
  wc(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ve = me.current === "bigint", [te, K] = kt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), W = z !== void 0 && q !== void 0, Y = v.useRef(null), se = v.useRef(null), Pe = v.useRef(0), Oe = typeof h == "number" ? h : void 0, xe = typeof p == "number" ? p : void 0, ke = typeof m == "number" ? m : jc.step, lt = typeof T == "number" ? T : jc.startValue, Be = Ha(h), je = Ha(p), Nt = Ha(m) ?? BigInt(1), ze = Ha(T) ?? BigInt(0), tt = (ee) => !Vg(ee, fe) || Ee && ip.test(ee) ? ee : $s(ee) ?? ee, Cn = (ee) => {
    const de = Number(ee);
    return Number.isSafeInteger(de) ? de : void 0;
  }, Ft = (ee, de) => {
    de.source === "event" && K(ve ? tt(ee.value) : ik(ee.floatValue, ee.value) && !rk.test(ee.value) && !(Ee && ip.test(ee.value)) && !sk.test(ee.value) && !Bg.test(ee.value) ? ee.floatValue : ee.value), c?.(ee, de);
  }, un = (ee) => {
    const de = String(ee).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return de ? Math.max(0, (de[1] ? de[1].length : 0) - (de[2] ? +de[2] : 0)) : 0;
  }, _t = (ee) => {
    Y.current && typeof ee < "u" && Y.current.setSelectionRange(ee, ee);
  }, lo = v.useRef(Vc);
  lo.current = () => {
    if (ve) {
      if (!Sc(te, fe)) return;
      let Je;
      const We = te;
      if (typeof We == "bigint") {
        const Ye = We + Nt;
        je !== void 0 && Ye > je && B?.(), Je = je !== void 0 && Ye > je ? je : Ye;
      } else if (typeof We == "string" && We !== "") {
        const Ye = $s(We);
        if (Ye === null) return;
        const Bt = Ye + Nt;
        je !== void 0 && Bt > je && B?.(), Je = je !== void 0 && Bt > je ? je : Bt;
      } else Je = ci(ze, Be, je);
      const Te = Je.toString();
      K(Je), c?.({
        floatValue: Cn(Je),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => _t(Y.current?.value.length), 0);
      return;
    }
    if (!xc(te)) return;
    let ee;
    const de = un(te), vt = un(ke), en = Math.max(de, vt), De = 10 ** en;
    if (!Zc(te) && (typeof te != "number" || Number.isNaN(te))) ee = So(lt, Oe, xe);
    else if (xe !== void 0) {
      const Je = (Math.round(Number(te) * De) + Math.round(ke * De)) / De;
      Je > xe && B?.(), ee = Je <= xe ? Je : xe;
    } else ee = (Math.round(Number(te) * De) + Math.round(ke * De)) / De;
    const qe = ee.toFixed(en);
    K(parseFloat(qe)), c?.({
      floatValue: parseFloat(qe),
      formattedValue: qe,
      value: qe
    }, { source: "increment" }), setTimeout(() => _t(Y.current?.value.length), 0);
  };
  const co = v.useRef(Vc);
  co.current = () => {
    if (ve) {
      if (!Sc(te, fe)) return;
      let We;
      const Te = Be !== void 0 ? Be : fe ? void 0 : BigInt(0), Ye = te;
      if (typeof Ye == "bigint") {
        const fn = Ye - Nt;
        Te !== void 0 && fn < Te && I?.(), We = Te !== void 0 && fn < Te ? Te : fn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const fn = $s(Ye);
        if (fn === null) return;
        const wr = fn - Nt;
        Te !== void 0 && wr < Te && I?.(), We = Te !== void 0 && wr < Te ? Te : wr;
      } else We = ci(ze, Te, je);
      const Bt = We.toString();
      K(We), c?.({
        floatValue: Cn(We),
        formattedValue: Bt,
        value: Bt
      }, { source: "decrement" }), setTimeout(() => _t(Y.current?.value.length), 0);
      return;
    }
    if (!xc(te)) return;
    let ee;
    const de = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, vt = un(te), en = un(ke), De = Math.max(vt, en), qe = 10 ** De;
    if (!Zc(te) && typeof te != "number" || Number.isNaN(te)) ee = So(lt, de, xe);
    else {
      const We = (Math.round(Number(te) * qe) - Math.round(ke * qe)) / qe;
      de !== void 0 && We < de && I?.(), ee = de !== void 0 && We < de ? de : We;
    }
    const Je = ee.toFixed(De);
    K(parseFloat(Je)), c?.({
      floatValue: parseFloat(Je),
      formattedValue: Je,
      value: Je
    }, { source: "decrement" }), setTimeout(() => _t(Y.current?.value.length), 0);
  };
  const ct = (ee) => {
    const de = ee.clipboardData.getData("text"), vt = ce.decimalSeparator || ".", en = ce.thousandSeparator === !0 ? "," : ce.thousandSeparator === !1 ? void 0 : ce.thousandSeparator, De = ok(de, {
      decimalSeparator: vt,
      thousandSeparator: en,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ce.thousandsGroupStyle
    });
    if (De !== de) {
      ee.preventDefault();
      const qe = Y.current;
      if (qe) {
        const Je = qe.selectionStart ?? 0, We = qe.selectionEnd ?? 0, Te = qe.value, Ye = Te.substring(0, Je) + De + Te.substring(We);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(qe, Ye), qe.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Bt = Je + De.length;
        setTimeout(() => _t(tk(Ye, Bt, qe.value, vt)), 0);
      }
    }
    ce.onPaste?.(ee);
  }, Qt = (ee) => {
    N?.(ee), !(O || !E) && (ee.key === "ArrowUp" && (ee.preventDefault(), lo.current?.()), ee.key === "ArrowDown" && (ee.preventDefault(), co.current?.()));
  }, zo = (ee) => {
    if (A?.(ee), ee.key === "Backspace") {
      const de = Y.current;
      de && de.selectionStart === 0 && de.selectionStart === de.selectionEnd && (ee.preventDefault(), window.setTimeout(() => _t(0), 0));
    }
  }, br = (ee) => {
    V && window.setTimeout(() => Y.current?.select(), 0), X?.(ee);
  }, Fo = (ee) => {
    let de = te;
    ve ? (w === "blur" && typeof de == "bigint" && (de = ci(de, Be, je)), P && typeof de == "string" && (de = dk(de, {
      min: Be,
      max: je,
      clampBehavior: w
    }))) : typeof de == "number" ? w === "blur" && (de = So(de, Oe, xe)) : typeof de == "string" && (de = ck(de, {
      min: Oe,
      max: xe,
      trim: !!P && un(de) < 15,
      clamp: w === "blur"
    })), te !== de && K(de), C?.(ee);
  };
  Rh($, {
    increment: lo.current,
    decrement: co.current
  });
  const $n = (ee) => {
    ee ? lo.current?.() : co.current?.(), Pe.current += 1;
  }, U = (ee) => {
    if ($n(ee), W) {
      const de = typeof q == "number" ? q : q(Pe.current);
      se.current = window.setTimeout(() => U(ee), de);
    }
  }, we = (ee, de) => {
    ee.preventDefault(), Y.current?.focus(), $n(de), W && (se.current = window.setTimeout(() => U(de), z));
  }, Fe = () => {
    se.current && window.clearTimeout(se.current), se.current = null, Pe.current = 0;
  }, On = /* @__PURE__ */ l.jsxs("div", {
    ...oe("controls"),
    children: [/* @__PURE__ */ l.jsx(Mn, {
      ...oe("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && xe !== void 0 && te >= xe || typeof te == "bigint" && je !== void 0 && te >= je,
      mod: { direction: "up" },
      onMouseDown: (ee) => ee.preventDefault(),
      onPointerDown: (ee) => {
        we(ee, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(ap, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Mn, {
      ...oe("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && Oe !== void 0 && te <= Oe || typeof te == "bigint" && Be !== void 0 && te <= Be,
      mod: { direction: "down" },
      onMouseDown: (ee) => ee.preventDefault(),
      onPointerDown: (ee) => {
        we(ee, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(ap, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Jt, {
    component: ek,
    allowNegative: H,
    className: Zn(Jc.root, n),
    size: _,
    ...ce,
    inputMode: ve ? "numeric" : "decimal",
    readOnly: O,
    disabled: L,
    value: typeof te == "bigint" ? te.toString() : te,
    getInputRef: it(re, Y),
    onValueChange: Ft,
    rightSection: g || O || !(ve ? Sc(te, fe) : xc(te)) ? b : b || On,
    classNames: G,
    styles: ie,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ve ? 0 : S ? k : 0,
    onPaste: ct,
    onFocus: br,
    onKeyDown: Qt,
    onKeyDownCapture: zo,
    rightSectionPointerEvents: M ?? (L ? "none" : void 0),
    rightSectionWidth: F ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: R,
    allowedDecimalSeparators: D,
    onBlur: Fo,
    attributes: Q,
    isAllowed: (ee) => {
      if (!(!x || x(ee))) return !1;
      if (w !== "strict") return !0;
      if (!ve) return lk(ee.floatValue, Oe, xe);
      if (ee.value === "" || ee.value === "-") return !0;
      const de = $s(ee.value);
      return de === null ? !0 : (Be === void 0 || de >= Be) && (je === void 0 || de <= je);
    }
  });
});
Gr.classes = {
  ...Jt.classes,
  ...Jc
};
Gr.varsResolver = Hg;
Gr.displayName = "@mantine/core/NumberInput";
const Pu = v.createContext(null), Tu = Do(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = le("RadioGroup", null, e), p = ln(i), [h, m] = kt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (b) => !c && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Pu, {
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
      children: /* @__PURE__ */ l.jsx(ig, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Tu.classes = on.Wrapper.classes;
Tu.displayName = "@mantine/core/RadioGroup";
var qg = { card: "m_9dc8ae12" };
const Wg = v.createContext(null), uk = { withBorder: !0 }, Ug = Ke((e, { radius: t }) => ({ card: { "--card-radius": zt(t) } })), Fl = be((e) => {
  const t = le("RadioCard", uk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: p, onClick: h, name: m, onKeyDown: g, attributes: b, ...x } = t, w = _e({
    name: "RadioCard",
    classes: qg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Ug,
    rootSelector: "card"
  }), { dir: C } = cl(), S = v.use(Pu), k = typeof c == "boolean" ? c : S?.value === p || !1, N = m || S?.name, A = ($) => {
    if (g?.($), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes($.nativeEvent.code)) {
      $.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), L = T.findIndex((O) => O === $.target), M = L + 1 >= T.length ? 0 : L + 1, H = L - 1 < 0 ? T.length - 1 : L - 1;
      $.nativeEvent.code === "ArrowDown" && (T[M].focus(), T[M].click()), $.nativeEvent.code === "ArrowUp" && (T[H].focus(), T[H].click()), $.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? H : M].focus(), T[C === "ltr" ? H : M].click()), $.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? M : H].focus(), T[C === "ltr" ? M : H].click());
    }
  };
  return /* @__PURE__ */ l.jsx(Wg, {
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
      onClick: ($) => {
        h?.($), S?.onChange(p || "");
      },
      onKeyDown: A
    })
  });
});
Fl.displayName = "@mantine/core/RadioCard";
Fl.classes = qg;
Fl.varsResolver = Ug;
var Kg = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const fk = { icon: Ih }, Gg = Ke((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = yl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Qe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : zt(t),
    "--radio-color": s === "outline" ? c : bt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Qe(o, "radio-size")} * 0.4)` : Qe(o, "radio-icon-size"),
    "--radio-icon-color": r ? bt(r, e) : ya(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), _l = be((e) => {
  const t = le("RadioIndicator", fk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: p, autoContrast: h, checked: m, mod: g, variant: b, disabled: x, attributes: w, ...C } = t, S = _e({
    name: "RadioIndicator",
    classes: Kg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Gg,
    rootSelector: "indicator"
  }), k = v.use(Wg), N = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
    ...S("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: N,
      disabled: x
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...S("icon") })
  });
});
_l.displayName = "@mantine/core/RadioIndicator";
_l.classes = Kg;
_l.varsResolver = Gg;
var Yg = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const pk = {
  labelPosition: "right",
  withErrorStyles: !0
}, Xg = Ke((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = yl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Qe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : zt(n),
    "--radio-color": s === "outline" ? c : bt(o, e),
    "--radio-icon-color": r ? bt(r, e) : ya(a, e) ? ms({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Qe(t, "radio-icon-size")
  } };
}), Io = be((e) => {
  const t = le("Radio", pk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: p, description: h, error: m, radius: g, color: b, variant: x, disabled: w, wrapperProps: C, icon: S = Ih, rootRef: k, iconColor: N, onChange: A, mod: $, attributes: T, withErrorStyles: L, checked: M, ...H } = t, O = _e({
    name: "Radio",
    classes: Yg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Xg
  }), _ = v.use(Pu), F = _?.size ?? d, q = t.size ? d : F, { styleProps: z, rest: R } = lm(H), E = ln(c), P = [
    h ? `${E}-description` : void 0,
    m && typeof m != "boolean" ? `${E}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = _ ? _.value === R.value : void 0, V = {
    checked: D ?? M,
    name: R.name ?? _?.name,
    onChange: (I) => {
      _?.onChange(I), A?.(I);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(Su, {
    ...O("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: E,
    size: q,
    labelPosition: p,
    label: u,
    description: h,
    error: m,
    disabled: V.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (D ?? M) || void 0,
    variant: x,
    ref: k,
    mod: $,
    attributes: T,
    ...z,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...O("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(ae, {
        ...O("radio", {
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
        ...O("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Io.classes = Yg;
Io.varsResolver = Xg;
Io.displayName = "@mantine/core/Radio";
Io.Group = Tu;
Io.Card = Fl;
Io.Indicator = _l;
function hk({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: p } = Ah({
    placement: t,
    middleware: [Lh({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = v.useCallback(({ clientX: b, clientY: x }) => {
    !Number.isFinite(b) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: b,
        y: x,
        left: b + h,
        top: x + m,
        right: b,
        bottom: x
      };
    } });
  }, [c.reference]);
  return v.useEffect(() => {
    if (d.floating.current) {
      const b = s.current;
      b.addEventListener("mousemove", g);
      const x = aw(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", u);
      }), () => {
        b.removeEventListener("mousemove", g), x.forEach((w) => {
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
var Bl = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const mk = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: ir("popover")
}, Jg = Ke((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : zt(t),
  "--tooltip-bg": n ? bt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Vl = be((e) => {
  const t = le("TooltipFloating", mk, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: p, label: h, offset: m, position: g, multiline: b, zIndex: x, disabled: w, defaultOpened: C, variant: S, vars: k, portalProps: N, attributes: A, ref: $, ...T } = t, L = ur(), M = _e({
    name: "TooltipFloating",
    props: t,
    classes: Bl,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: Jg
  }), { handleMouseMove: H, x: O, y: _, opened: F, boundaryRef: q, floating: z, setOpened: R } = hk({
    offset: m,
    position: g,
    defaultOpened: C
  }), E = dl(n);
  if (!E) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = it(q, Bd(E), $), D = E.props, V = (B) => {
    D.onMouseEnter?.(B), H(B), R(!0);
  }, I = (B) => {
    D.onMouseLeave?.(B), R(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ji, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...T,
      ...M("tooltip", { style: {
        ...Di(s, L),
        zIndex: x,
        display: !w && F ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(O) ? Math.round(O) : ""
      } }),
      variant: S,
      ref: z,
      mod: { multiline: b },
      children: h
    })
  }), v.cloneElement(E, {
    ...D,
    [o]: P,
    onMouseEnter: V,
    onMouseLeave: I
  })] });
});
Vl.classes = Bl;
Vl.varsResolver = Jg;
Vl.displayName = "@mantine/core/TooltipFloating";
const Zg = v.createContext({ withinGroup: !1 }), gk = {
  openDelay: 0,
  closeDelay: 0
};
function Mu(e) {
  const { openDelay: t, closeDelay: n, children: o } = le("TooltipGroup", gk, e);
  return /* @__PURE__ */ l.jsx(Zg, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(iw, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Mu.displayName = "@mantine/core/TooltipGroup";
Mu.extend = (e) => e;
function vk(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function yk(e) {
  const t = vk(e.middlewares), n = [mw(e.offset)];
  return t.shift && n.push(Lh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? xf() : xf(t.flip)), n.push(gw({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? fc() : fc(t.inline)) : e.inline && n.push(fc()), n;
}
function bk(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(Zg).withinGroup, s = ln(), a = v.useCallback((N) => {
    n(N), N && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: p, middlewareData: { arrow: { x: h, y: m } = {} } } = Ah({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: yk(e),
    whileElementsMounted: vw
  }), { delay: g, currentId: b, setCurrentId: x } = lw(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = cw([
    dw(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? uw() : null
    }),
    fw(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    pw(d, { role: "tooltip" }),
    hw(d, { enabled: typeof e.opened > "u" })
  ]), S = v.useRef(p);
  gl(() => {
    S.current !== p && (S.current = p, e.onPositionChange?.(p));
  }, [p]);
  const k = o && b && b !== s;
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
const wk = {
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
  zIndex: ir("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Qg = Ke((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : zt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), pr = be((e) => {
  const t = le("Tooltip", wk, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: p, radius: h, color: m, classNames: g, styles: b, unstyled: x, style: w, className: C, withArrow: S, arrowSize: k, arrowOffset: N, arrowRadius: A, arrowPosition: $, offset: T, transitionProps: L, multiline: M, events: H, interactive: O, zIndex: _, disabled: F, onClick: q, onMouseEnter: z, onMouseLeave: R, inline: E, variant: P, keepMounted: D, vars: V, portalProps: I, mod: B, floatingStrategy: X, middlewares: Q, autoContrast: re, attributes: ce, target: fe, ref: Ee, ...oe } = t, { dir: G } = cl(), ie = v.useRef(null), me = bk({
    position: yw(G, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: H,
    interactive: O,
    arrowRef: ie,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (S ? k / 2 : 0) : T,
    inline: E,
    strategy: X,
    middlewares: Q
  });
  v.useEffect(() => {
    const xe = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    xe && me.reference(xe);
  }, [fe, me]);
  const ve = _e({
    name: "Tooltip",
    props: t,
    classes: Bl,
    className: C,
    style: w,
    classNames: g,
    styles: b,
    unstyled: x,
    attributes: ce,
    rootSelector: "tooltip",
    vars: V,
    varsResolver: Qg
  }), te = dl(n);
  if (!fe && !te) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ve("tooltip"), W = O && !F && !!me.opened, Y = $ === "merge" && S ? bw({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const xe = Ff(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(ji, {
      ...I,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(Mi, {
        ...xe,
        keepMounted: D,
        mounted: !F && !!me.opened,
        duration: me.isGroupPhase ? 10 : xe.duration,
        children: (ke) => /* @__PURE__ */ l.jsxs(ae, {
          ...oe,
          "data-fixed": X === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: M,
            interactive: W
          }, B],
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
          children: [s, /* @__PURE__ */ l.jsx(Sf, {
            ref: ie,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: S,
            position: me.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: A,
            arrowPosition: $,
            ...ve("arrow")
          })]
        })
      })
    }) });
  }
  const se = te.props, Pe = it(me.reference, Bd(te), Ee), Oe = Ff(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ji, {
    ...I,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(Mi, {
      ...Oe,
      keepMounted: D,
      mounted: !F && !!me.opened,
      duration: me.isGroupPhase ? 10 : Oe.duration,
      children: (xe) => /* @__PURE__ */ l.jsxs(ae, {
        ...oe,
        "data-fixed": X === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: M,
          interactive: W
        }, B],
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
        children: [s, /* @__PURE__ */ l.jsx(Sf, {
          ref: ie,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: S,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: A,
          arrowPosition: $,
          ...ve("arrow")
        })]
      })
    })
  }), v.cloneElement(te, me.getReferenceProps({
    onClick: q,
    onMouseEnter: z,
    onMouseLeave: R,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...se,
    className: Zn(C, se.className),
    [r]: Pe
  }))] });
});
pr.classes = Bl;
pr.varsResolver = Qg;
pr.displayName = "@mantine/core/Tooltip";
pr.Floating = Vl;
pr.Group = Mu;
var ev = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const xk = { withItemsBorders: !0 }, tv = Ke((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : zt(t),
  "--sc-color": n ? bt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Qe(r, "sc-padding"),
  "--sc-font-size": Ri(r)
} })), Ao = Do((e) => {
  const t = le("SegmentedControl", xk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: p, size: h, name: m, disabled: g, readOnly: b, fullWidth: x, orientation: w, radius: C, color: S, transitionDuration: k, transitionTimingFunction: N, variant: A, autoContrast: $, withItemsBorders: T, mod: L, attributes: M, ref: H, ...O } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: ev,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: tv
  }), F = ur(), q = c.map((oe) => I0(oe) ? {
    label: `${oe}`,
    value: oe
  } : oe), z = N0(), [R, E] = v.useState(Lf()), [P, D] = v.useState(null), [V, I] = v.useState({}), B = (oe, G) => {
    oe === null || V[G] === oe || (V[G] = oe, I({ ...V }));
  }, [X, Q] = kt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? q.find((oe) => !oe.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), re = ln(m), ce = q.map((oe) => `${oe.value}`), fe = q.map((oe) => /* @__PURE__ */ v.createElement(ae, {
    ..._("control"),
    mod: {
      active: X === oe.value,
      orientation: w
    },
    key: `${oe.value}`
  }, /* @__PURE__ */ v.createElement("input", {
    ..._("input"),
    disabled: g || oe.disabled,
    type: "radio",
    name: re,
    value: `${oe.value}`,
    id: `${re}-${oe.value}`,
    checked: X === oe.value,
    onChange: () => !b && Q(oe.value),
    "data-focus-ring": F.focusRing,
    key: `${oe.value}-input`
  }), /* @__PURE__ */ v.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: X === oe.value && !(g || oe.disabled),
      disabled: g || oe.disabled,
      "read-only": b
    },
    htmlFor: `${re}-${oe.value}`,
    ref: (G) => B(G, `${oe.value}`),
    __vars: { "--sc-label-color": S !== void 0 ? ms({
      color: S,
      theme: F,
      autoContrast: $
    }) : void 0 },
    key: `${oe.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: oe.label
  })))), Ee = it(H, D);
  return $f(() => {
    E(Lf());
  }, [c.length]), $f(() => {
    I((oe) => {
      const G = {};
      return ce.forEach((ie) => {
        ie in oe && (G[ie] = oe[ie]);
      }), Object.keys(G).length === Object.keys(oe).length ? oe : G;
    });
  }, [ce]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(ae, {
    ..._("root"),
    variant: A,
    size: h,
    ref: Ee,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: z,
      "with-items-borders": T
    }, L],
    ...O,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(kl, {
      target: V[`${X}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, R), fe]
  });
});
Ao.classes = ev;
Ao.varsResolver = tv;
Ao.displayName = "@mantine/core/SegmentedControl";
const Sk = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Fr = Do((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "Select"
  ], Sk, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: p, onClick: h, onChange: m, data: g, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: S, comboboxProps: k, readOnly: N, disabled: A, filter: $, limit: T, withScrollArea: L, maxDropdownHeight: M, floatingHeight: H, size: O, searchable: _, rightSection: F, checkIconPosition: q, withCheckIcon: z, withAlignedLabels: R, nothingFoundMessage: E, name: P, form: D, searchValue: V, defaultSearchValue: I, onSearchChange: B, allowDeselect: X, error: Q, rightSectionPointerEvents: re, id: ce, clearable: fe, clearSectionMode: Ee, clearButtonProps: oe, hiddenInputProps: G, renderOption: ie, onClear: me, autoComplete: ve, scrollAreaProps: te, __defaultRightSection: K, __clearSection: W, __clearable: Y, chevronColor: se, autoSelectOnBlur: Pe, openOnFocus: Oe, attributes: xe, ...ke } = t, lt = v.useMemo(() => Zm(g), [g]), Be = v.useRef({}), je = v.useMemo(() => Qm(lt), [lt]), Nt = ln(ce), [ze, tt, Cn] = kt({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Ft = ze != null ? `${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`] : void 0, un = j0(Ft), [_t, lo, co] = kt({
    value: V,
    defaultValue: I,
    finalValue: Ft ? Ft.label : "",
    onChange: B
  }), ct = bu({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? ct.selectFirstOption() : ct.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(ct.resetSelectedOption, 0);
    }
  }), Qt = (U) => {
    lo(U), ct.resetSelectedOption();
  }, { resolvedClassNames: zo, resolvedStyles: br } = bl({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    w && ct.selectFirstOption();
  }, [w, _t]), v.useEffect(() => {
    b === null && Qt(""), b != null && Ft && (un?.value !== Ft.value || un?.label !== Ft.label) && Qt(Ft.label);
  }, [b, Ft]), v.useEffect(() => {
    !Cn && !co && Qt(ze != null ? `${ze}` in je ? je[`${ze}`]?.label : Be.current[`${ze}`]?.label || "" : "");
  }, [je, ze]), v.useEffect(() => {
    ze && `${ze}` in je && (Be.current[`${ze}`] = je[`${ze}`]);
  }, [je, ze]);
  const Fo = /* @__PURE__ */ l.jsx(Ie.ClearButton, {
    ...oe,
    onClear: () => {
      tt(null, null), Qt(""), me?.();
    }
  }), $n = fe && ze != null && !A && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ie, {
    store: ct,
    __staticSelector: "Select",
    classNames: zo,
    styles: br,
    unstyled: r,
    readOnly: N,
    size: O,
    attributes: xe,
    floatingHeight: H,
    keepMounted: Pe,
    onOptionSubmit: (U) => {
      S?.(U);
      const we = X && `${je[U].value}` == `${ze}` ? null : je[U], Fe = we ? we.value : null;
      Fe !== ze && tt(Fe, we), !Cn && Qt(Fe != null && we?.label || ""), ct.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Ie.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ve,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Jt, {
        id: Nt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Ie.Chevron, {
          size: O,
          error: Q,
          unstyled: r,
          color: se
        }),
        __clearSection: Fo,
        __clearable: $n,
        __clearSectionMode: Ee,
        rightSection: F,
        rightSectionPointerEvents: re || "none",
        ...ke,
        size: O,
        __staticSelector: "Select",
        disabled: A,
        readOnly: N || !_,
        value: _t,
        onChange: (U) => {
          if (aj(U)) {
            if (!N) {
              const we = Tj(je, U.currentTarget.value);
              we && `${we.value}` != `${ze}` && (tt(we.value, we), !Cn && Qt(we.label));
            }
            return;
          }
          Qt(U.currentTarget.value), ct.openDropdown(), w && ct.selectFirstOption();
        },
        onFocus: (U) => {
          Oe && _ && ct.openDropdown(), u?.(U);
        },
        onBlur: (U) => {
          Pe && ct.clickSelectedOption(), ct.closeDropdown();
          const we = ze != null && (`${ze}` in je ? je[`${ze}`] : Be.current[`${ze}`]);
          Qt(we && we.label || ""), p?.(U);
        },
        onClick: (U) => {
          _ ? ct.openDropdown() : ct.toggleDropdown(), h?.(U);
        },
        classNames: zo,
        styles: br,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: xe
      })
    }), /* @__PURE__ */ l.jsx(sj, {
      data: lt,
      hidden: N || A,
      filter: $,
      search: _t,
      limit: T,
      hiddenWhenEmpty: !E,
      withScrollArea: L,
      maxDropdownHeight: M,
      filterOptions: !!_ && Ft?.label !== _t,
      value: ze,
      checkIconPosition: q,
      withCheckIcon: z,
      withAlignedLabels: R,
      nothingFoundMessage: E,
      unstyled: r,
      labelId: ke.label ? `${Nt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ie,
      scrollAreaProps: te
    })]
  }), /* @__PURE__ */ l.jsx(Ie.HiddenInput, {
    value: ze,
    name: P,
    form: D,
    disabled: A,
    ...G
  })] });
});
Fr.classes = {
  ...Jt.classes,
  ...Ie.classes
};
Fr.displayName = "@mantine/core/Select";
function nv(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ze(e) : e;
}
function jk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = ur(), i = t === void 0 ? e : t, c = o !== void 0, d = nu({
    "--sg-spacing-x": Wt(Or(e)),
    "--sg-spacing-y": Wt(Or(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": nv(o) } : { "--sg-cols": Or(n)?.toString() }
  }), u = ri(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = Wt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = Wt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = h0(ri(u), a.breakpoints).filter((h) => ri(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(tu, {
    styles: d,
    media: p,
    selector: s
  });
}
function kc(e) {
  return typeof e == "object" && e !== null ? ri(e) : [];
}
function kk(e) {
  return e.sort((t, n) => Ti(t) - Ti(n));
}
function Ck({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return kk(Array.from(/* @__PURE__ */ new Set([
    ...kc(e),
    ...kc(t),
    ...o !== void 0 ? [] : kc(n)
  ])));
}
function Ek({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = nu({
    "--sg-spacing-x": Wt(Or(e)),
    "--sg-spacing-y": Wt(Or(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": nv(o) } : { "--sg-cols": Or(n)?.toString() }
  }), d = Ck({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = Wt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = Wt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), p = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(tu, {
    styles: c,
    container: p,
    selector: s
  });
}
var ov = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Nk = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Un = be((e) => {
  const t = le("SimpleGrid", Nk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: p, minColWidth: h, autoFlow: m, autoRows: g, attributes: b, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: ov,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), C = im(), S = h !== void 0 ? m || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ek, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": S
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(jk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": S
  })] });
});
Un.classes = ov;
Un.displayName = "@mantine/core/SimpleGrid";
const [Pk, Tk] = so("Table component was not found in the tree");
var ka = {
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
function Mk(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function hr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = le(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, p = Tk();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...Mk(p, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = ka, o;
}
const Qc = hr("th", { columnBorder: !0 }), rv = hr("td", { columnBorder: !0 }), di = hr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), sv = hr("thead", { stickyHeader: !0 }), av = hr("tbody"), iv = hr("tfoot"), lv = hr("caption", { captionSide: !0 }), Rk = { type: "scrollarea" }, cv = Ke((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ze(t),
  "--table-max-height": Ze(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Hl = be((e) => {
  const t = le("TableScrollContainer", Rk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: p, scrollAreaProps: h, attributes: m, ...g } = t, b = _e({
    name: "TableScrollContainer",
    classes: ka,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: cv,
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
    ...b("scrollContainer"),
    ...g,
    children: /* @__PURE__ */ l.jsx("div", {
      ...b("scrollContainerInner"),
      children: c
    })
  });
});
Hl.classes = ka;
Hl.varsResolver = cv;
Hl.displayName = "@mantine/core/TableScrollContainer";
function Ru({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(lv, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(sv, { children: /* @__PURE__ */ l.jsx(di, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Qc, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(av, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(di, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(rv, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(iv, { children: /* @__PURE__ */ l.jsx(di, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Qc, { children: t }, n)) }) })
  ] });
}
Ru.displayName = "@mantine/core/TableDataRenderer";
const Ik = {
  withRowBorders: !0,
  verticalSpacing: 7
}, dv = Ke((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Wt(o),
  "--table-vertical-spacing": Wt(r),
  "--table-border-color": s ? bt(s, e) : void 0,
  "--table-striped-color": c && a ? bt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? bt(i, e) : void 0,
  "--table-sticky-header-offset": p ? Ze(u) : void 0
} })), St = be((e) => {
  const t = le("Table", Ik, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: p, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: C, layout: S, data: k, children: N, stickyHeader: A, stickyHeaderOffset: $, mod: T, tabularNums: L, attributes: M, ...H } = t, O = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: ka,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "table",
    vars: i,
    varsResolver: dv,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, F = u || "bottom", q = v.useMemo(() => ({
    getStyles: O,
    stickyHeader: A,
    striped: _,
    highlightOnHover: g,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: F
  }), [
    O,
    A,
    _,
    g,
    b,
    x,
    F
  ]);
  return /* @__PURE__ */ l.jsx(Pk, {
    value: q,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: L
      }, T],
      ...O("table"),
      ...H,
      children: N || !!k && /* @__PURE__ */ l.jsx(Ru, { data: k })
    })
  });
});
St.classes = ka;
St.varsResolver = dv;
St.displayName = "@mantine/core/Table";
St.Td = rv;
St.Th = Qc;
St.Tr = di;
St.Thead = sv;
St.Tbody = av;
St.Tfoot = iv;
St.Caption = lv;
St.ScrollContainer = Hl;
St.DataRenderer = Ru;
const [Ak, Iu] = so("Tabs component was not found in the tree");
var Ca = {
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
const Au = be((e) => {
  const t = le("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, p = Iu();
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
Au.classes = Ca;
Au.displayName = "@mantine/core/TabsList";
const Lu = be((e) => {
  const t = le("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, p = sm(), h = Iu();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, b = h.keepMountedMode !== "display-none", x = g && b && p !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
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
Lu.classes = Ca;
Lu.displayName = "@mantine/core/TabsPanel";
const Du = be((e) => {
  const t = le("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: p, classNames: h, styles: m, vars: g, mod: b, tabIndex: x, ...w } = t, C = ur(), { dir: S } = cl(), k = Iu(), N = a === k.value, A = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, $ = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Mn, {
    ...k.getStyles("tab", {
      className: n,
      style: p,
      variant: k.variant,
      ...$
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
    }, b],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": N,
    tabIndex: x !== void 0 ? x : N || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: A,
    __vars: { "--tabs-color": u ? bt(u, C) : void 0 },
    onKeyDown: Nh({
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
        ...k.getStyles("tabSection", $),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", $),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", $),
        "data-position": "right",
        children: r
      })
    ]
  });
});
Du.classes = Ca;
Du.displayName = "@mantine/core/TabsTab";
const cp = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", Lk = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, uv = Ke((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": zt(t),
  "--tabs-color": bt(n, e),
  "--tabs-text-color": ya(o, e) ? ms({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), xt = be((e) => {
  const t = le("Tabs", Lk, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: p, color: h, radius: m, inverted: g, placement: b, keepMounted: x, keepMountedMode: w, classNames: C, styles: S, unstyled: k, className: N, style: A, vars: $, autoContrast: T, mod: L, attributes: M, ...H } = t, O = ln(c), _ = v.useRef(/* @__PURE__ */ new Set()), F = y0(), q = v.useCallback((P, D) => {
    const V = _.current;
    D && !V.has(P) ? (V.add(P), F()) : !D && V.has(P) && (V.delete(P), F());
  }, []), [z, R] = kt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), E = _e({
    name: "Tabs",
    props: t,
    classes: Ca,
    className: N,
    style: A,
    classNames: C,
    styles: S,
    unstyled: k,
    attributes: M,
    vars: $,
    varsResolver: uv
  });
  return /* @__PURE__ */ l.jsx(Ak, {
    value: {
      placement: b,
      value: z,
      orientation: s,
      id: O,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: Ai(`${O}-tab`, cp),
      getPanelId: Ai(`${O}-panel`, cp),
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
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(ae, {
      id: O,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && b
      }, L],
      ...E("root"),
      ...H,
      children: a
    })
  });
});
xt.classes = Ca;
xt.varsResolver = uv;
xt.displayName = "@mantine/core/Tabs";
xt.Tab = Du;
xt.Panel = Lu;
xt.List = Au;
const et = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(Jt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
et.classes = Jt.classes;
et.displayName = "@mantine/core/TextInput";
function Ys(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = Ys(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function $i(e, t, n = []) {
  const o = Ys(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? $i(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function fv(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...fv(n.children)) : t.push(n.value), t), []);
}
function ql(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = ql(r.children, t, n);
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
function Dk(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : ql(t, n).result.some((o) => o.value === e && o.checked);
}
const $k = hm(Dk);
function Ok(e, t, n) {
  return n.length === 0 ? !1 : ql(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const zk = hm(Ok);
function pv(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && pv(e, r.children, n, o);
  }), o;
}
function Fk(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...$i(r, t))), Array.from(new Set(o));
}
function hv(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...hv(n.children));
  return t;
}
function mv({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: p, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, b] = v.useState([]), [x, w] = kt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [C, S] = kt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = kt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, $] = v.useState(null), T = v.useRef(/* @__PURE__ */ new Set()), L = v.useRef(/* @__PURE__ */ new Set()), [M, H] = v.useState([]), [O, _] = v.useState({}), F = v.useCallback((K) => {
    w(pv(x, K, C)), N(Fk(k, K, m)), b(K);
  }, [
    C,
    k,
    x,
    m
  ]), q = v.useCallback(async (K) => {
    if (h && !(T.current.has(K) || L.current.has(K))) {
      T.current.add(K), H(Array.from(T.current)), _((W) => {
        if (!(K in W)) return W;
        const Y = { ...W };
        return delete Y[K], Y;
      });
      try {
        await h(K), L.current.add(K);
      } catch (W) {
        const Y = W instanceof Error ? W : new Error(String(W));
        _((se) => ({
          ...se,
          [K]: Y
        }));
      } finally {
        T.current.delete(K), H(Array.from(T.current));
      }
    }
  }, [h]), z = v.useCallback((K) => {
    if (!h) return;
    const W = Ys(K, g);
    W && W.hasChildren && !Array.isArray(W.children) && q(K);
  }, [
    h,
    g,
    q
  ]), R = v.useCallback((K) => {
    const W = {
      ...x,
      [K]: !x[K]
    };
    W[K] ? c?.(K) : i?.(K), W[K] && z(K), w(W);
  }, [
    i,
    c,
    x,
    z
  ]), E = v.useCallback((K) => {
    x[K] !== !1 && i?.(K), w({
      ...x,
      [K]: !1
    });
  }, [i, x]), P = v.useCallback((K) => {
    x[K] !== !0 && c?.(K), z(K), w({
      ...x,
      [K]: !0
    });
  }, [
    c,
    x,
    z
  ]), D = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((W) => {
      K[W] = !0, z(W);
    }), w(K);
  }, [x, z]), V = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((W) => {
      K[W] = !1;
    }), w(K);
  }, [x]), I = v.useCallback((K) => {
    if (!a)
      return C.includes(K) ? ($(null), []) : ($(K), [K]);
    if (C.includes(K))
      return $(null), C.filter((W) => W !== K);
    $(K), S([...C, K]);
  }, [C]), B = v.useCallback((K) => {
    $(K), S(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = v.useCallback((K) => {
    A === K && $(null), S(C.filter((W) => W !== K));
  }, [C]), Q = v.useCallback(() => {
    S([]), $(null);
  }, []), re = v.useCallback((K) => {
    if (m)
      k.includes(K) || N([...k, K]);
    else {
      const W = $i(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...W])));
    }
  }, [
    g,
    k,
    m
  ]), ce = v.useCallback((K) => {
    if (m) N(k.filter((W) => W !== K));
    else {
      const W = $i(K, g);
      N(k.filter((Y) => !W.includes(Y)));
    }
  }, [
    g,
    k,
    m
  ]), fe = v.useCallback(() => {
    N(m ? hv(g) : fv(g));
  }, [g, m]), Ee = v.useCallback(() => {
    N([]);
  }, []), oe = v.useCallback(() => m ? k.map((K) => {
    const W = Ys(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: W ? Array.isArray(W.children) && W.children.length > 0 || !!W.hasChildren : !1
    };
  }) : ql(g, k).result, [
    m,
    k,
    g
  ]), G = v.useCallback((K) => m ? k.includes(K) : $k(K, g, k), [
    m,
    k,
    g
  ]), ie = v.useCallback((K) => m ? !1 : zk(K, g, k), [
    m,
    k,
    g
  ]), me = v.useCallback((K) => M.includes(K), [M]), ve = v.useCallback((K) => O[K] || null, [O]), te = v.useCallback((K) => {
    L.current.delete(K), _((W) => {
      if (!(K in W)) return W;
      const Y = { ...W };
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
    initialize: F,
    toggleExpanded: R,
    collapse: E,
    expand: P,
    expandAllNodes: D,
    collapseAllNodes: V,
    setExpandedState: w,
    checkNode: re,
    uncheckNode: ce,
    checkAllNodes: fe,
    uncheckAllNodes: Ee,
    setCheckedState: N,
    toggleSelected: I,
    select: B,
    deselect: X,
    clearSelected: Q,
    setSelectedState: S,
    getCheckedNodes: oe,
    isNodeChecked: G,
    isNodeIndeterminate: ie,
    isNodeLoading: me,
    getNodeLoadError: ve,
    loadNode: q,
    invalidateNode: te
  }), [
    m,
    a,
    x,
    C,
    k,
    A,
    F,
    R,
    E,
    P,
    D,
    V,
    w,
    re,
    ce,
    fe,
    Ee,
    N,
    I,
    B,
    X,
    Q,
    S,
    oe,
    G,
    ie,
    me,
    ve,
    q,
    te
  ]);
}
function _k(e, t, n) {
  const o = Ys(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function Bk(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const Vk = {
  elementProps: {},
  dragHandleProps: void 0
};
function Hk({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = v.useState(!1);
  return v.useEffect(() => {
    if (!i || !c) return;
    const b = () => d(!1);
    return window.addEventListener("mouseup", b), () => window.removeEventListener("mouseup", b);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (b) => {
        if (i && !c) return;
        b.stopPropagation(), b.dataTransfer.effectAllowed = "move", b.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = b.currentTarget, w = x.closest("[role=treeitem]");
        w && w.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (b) => {
        const x = s.current.draggedValue;
        if (!x || x === e || _k(o, x, e)) return;
        const w = b.currentTarget, C = Bk(b, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: C
        })) {
          const k = s.current.currentDropTarget;
          k && k !== w && k.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const S = s.current.currentDropTarget;
        S && S !== w && S.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
      },
      onDragLeave: (b) => {
        const x = b.currentTarget, w = b.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const x = b.currentTarget, w = x.getAttribute("data-drag-over");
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
      onDragEnd: (b) => {
        const x = b.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const C = s.current.currentDropTarget;
        C && C.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : Vk;
}
function dp(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function qk(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function $u({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: p, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: b, withDragHandle: x, dragStateRef: w, data: C }) {
  const S = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, A = k || N, $ = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, M = (e.children || []).map((E) => /* @__PURE__ */ l.jsx($u, {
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
    allowDrop: b,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, E.value)), { elementProps: H, dragHandleProps: O } = Hk({
    nodeValue: e.value,
    hasChildren: A,
    isExpanded: L,
    data: C,
    onDragDrop: g,
    dragStateRef: w,
    allowDrop: b,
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
        const P = jf(E.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (E.nativeEvent.code === "ArrowDown" || E.nativeEvent.code === "ArrowUp") {
      const P = jf(E.currentTarget, "[data-tree-root]");
      if (!P) return;
      E.stopPropagation(), E.preventDefault();
      const D = Array.from(P.querySelectorAll("[role=treeitem]")).filter((X) => qk(X, P)), V = D.indexOf(E.currentTarget);
      if (V === -1) return;
      const I = E.nativeEvent.code === "ArrowDown" ? V + 1 : V - 1, B = D[I];
      if (B?.setAttribute("data-focus-ring", "true"), B?.focus(), E.shiftKey) {
        const X = D[I];
        X && o.setSelectedState(dp(o.anchorNode, X.dataset.value, d));
      }
    }
    E.nativeEvent.code === "Space" && (p && (E.stopPropagation(), E.preventDefault(), o.toggleExpanded(e.value)), h && (E.stopPropagation(), E.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, F = (E) => {
    E.stopPropagation(), u && E.shiftKey && o.anchorNode ? (o.setSelectedState(dp(o.anchorNode, e.value, d)), S.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), S.current?.focus());
  }, q = o.selectedState.includes(e.value), z = {
    ...t("label"),
    onClick: F,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...H
  }, R = L && $ && M.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": q,
    "data-value": e.value,
    "data-selected": q || void 0,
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
        selected: q,
        isRoot: i === 1,
        tree: o,
        expanded: L,
        hasChildren: A,
        isLoading: $,
        loadError: T,
        elementProps: z,
        dragHandleProps: O
      }) : /* @__PURE__ */ l.jsx("div", {
        ...z,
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
            children: /* @__PURE__ */ l.jsx(cm, {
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
$u.displayName = "@mantine/core/TreeNode";
var gv = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function vv(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...vv(n.children)), t), []);
}
const Wk = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, yv = Ke((e, { levelOffset: t }) => ({ root: { "--level-offset": Wt(t) } })), Wl = be((e) => {
  const t = le("Tree", Wk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: p, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: S, allowDrop: k, withDragHandle: N, withLines: A, attributes: $, ref: T, ...L } = t, M = mv(), H = u || M, O = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: gv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: yv
  }), F = ww(() => m && H.clearSelected()), q = it(T, F), z = v.useMemo(() => vv(c), [c]);
  v.useEffect(() => {
    H.initialize(c);
  }, [c]);
  const R = c.map((E, P) => /* @__PURE__ */ l.jsx($u, {
    node: E,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: H,
    renderNode: p,
    flatValues: z,
    allowRangeSelection: g,
    expandOnSpace: b,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: S,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: O,
    data: c
  }, E.value));
  return /* @__PURE__ */ l.jsx(ae, {
    component: "ul",
    ref: q,
    ..._("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": H.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: R
  });
});
Wl.displayName = "@mantine/core/Tree";
Wl.classes = gv;
Wl.varsResolver = yv;
function Uk(e) {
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
function bv(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function wv(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, p = Uk(u);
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
    ...bv(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function Kk(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function Gk(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function Yk(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = wv(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function Xk(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => wv(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: p, position: h, actor: m, kind: g, recordedAt: b, operation: x, outcome: w } = u, C = a.get(p), S = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: p,
        version: h,
        actor: m,
        kind: g,
        recordedAt: b,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...bv(w ?? C, r),
        canUndo: S && o.sequence === void 0 ? void 0 : S && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function Jk(e) {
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
function up(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function xv(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${up(e.executable)}`,
    `args = [${t.map(up).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Sv(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function Zk({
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
  const i = n === null ? [] : xv(n);
  return /* @__PURE__ */ l.jsxs(
    ut,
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
        /* @__PURE__ */ l.jsx(jo, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Df, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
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
          /* @__PURE__ */ l.jsxs(jo, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Df, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ne,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Sv(c.text).then(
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
        /* @__PURE__ */ l.jsx(jo, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ne, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function Qk(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  He("agents", t, /* @__PURE__ */ l.jsx(Zk, { host: e, controller: n }));
  async function o() {
    try {
      const s = await ki();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ne ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = xv(await ki()).find((i) => i.id === "json");
      await Sv(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const jv = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function kv(e) {
  return e === "jpeg" ? "jpg" : e;
}
const fp = "original", qa = 90, ui = "raster", fi = "canvas", pp = 25.4 / 72, Wa = 0.1, eC = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], tC = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], nC = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Cc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * pp, x = o * pp;
    return {
      pageSize: t,
      pageWidthMm: b,
      pageHeightMm: x,
      artworkWidthMm: b,
      artworkHeightMm: x,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  }
  const [s, a] = nC[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, p = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - p) / 2), g = h >= Wa || m >= Wa;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: p,
    padXMm: g && h >= Wa ? h : 0,
    padYMm: g && m >= Wa ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function oC(e) {
  return Math.round(e * 10) / 10;
}
const rC = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function sC(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = rC.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function hp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function aC(e, t) {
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
        pdfMode: e.pdfMode ?? ui,
        pageSize: e.pageSize ?? fi
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function iC(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: xw(t, Re(n)),
      filename: `${o}.svg`
    };
  const s = kv(e);
  return { url: Ci(t, o, s), filename: `${o}.${s}` };
}
const Ec = [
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
], lC = 60;
function cC(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Sw(e),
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
function dC(e, t) {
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
function Ua(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function mp(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function uC(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function fC(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function pC(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function gp(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Ka(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function hC(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Cv(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, lC - 1 - n);
}
function mC(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Cv(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function gC(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const vC = 144;
function yC(e, t) {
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
function bC({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(wa, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ne, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function wC(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(Se, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      tn,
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
          et,
          {
            id: "export-range",
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? yC(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ge("export.selectedCount", o.size, { total: ge(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: ge(r.number) }), a = Math.min(1, vC / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Jo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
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
const xC = {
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
function vp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function uo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function yp(e) {
  return typeof e == "number" ? ge(e) : "?";
}
function Ev(e) {
  const t = xC[e.code];
  if (t) return f(t);
  const n = vp(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: uo(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: uo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => uo(vp(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: uo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => uo(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: uo(n.set),
        project: uo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: uo(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: yp(n.pages), limit: yp(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const SC = 4294967295, jC = 65535, kC = 33, ed = 30, td = 46, CC = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function EC(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = CC[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function NC(e) {
  return e.reduce(
    (t, n) => t + ed + td + 2 * n.name.length + n.data.size,
    22
  );
}
async function PC(e) {
  if (NC(e) > SC || e.length > jC)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = EC(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, kC, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(ed));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(td));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += ed + i.length + a.data.size, r += td + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const TC = 0.5;
function Es(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? TC : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function MC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Nc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function RC(e) {
  return e < 1024 ? f("export.bytes", { count: ge(e) }) : e < 1024 * 1024 ? `${ge(Math.round(e / 102.4) / 10)} KB` : `${ge(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ns(e) {
  return jv.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function bp(e) {
  return e instanceof Ne ? Ev(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function Lt(e) {
  return ge(oC(e));
}
function IC(e) {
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
function Ps(e) {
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
const wp = 3;
function AC({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, p = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, b = (44 - m) / 2, x = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: Lt(e.pageWidthMm),
    height: Lt(e.pageHeightMm),
    ptWidth: ge(t.width),
    ptHeight: ge(t.height)
  }) : f("export.pagePreviewSize", {
    width: Lt(e.pageWidthMm),
    height: Lt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: Lt(e.artworkWidthMm),
    height: Lt(e.artworkHeightMm),
    pad: Lt(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: Lt(e.artworkWidthMm),
    height: Lt(e.artworkHeightMm),
    pad: Lt(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(tn, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(Se, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y: b, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(J, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function LC({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(fp), [a, i] = v.useState(qa), [c, d] = v.useState(!1), [u, p] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, b] = v.useState(null), [x, w] = v.useState(/* @__PURE__ */ new Set()), [C, S] = v.useState(""), [k, N] = v.useState(null), [A, $] = v.useState(ui), [T, L] = v.useState(fi), [M, H] = v.useState("assemblash-export"), [O, _] = v.useState(null), [F, q] = v.useState([]), [z, R] = v.useState(null), [E, P] = v.useState(!1), [D, V] = v.useState(!1), [I, B] = v.useState(null), [X, Q] = v.useState(null);
  Ae();
  const re = v.useRef(null), ce = v.useRef(0), fe = v.useRef(0), Ee = e.document(), oe = e.pageSet(), G = n === "pdf", ie = n === "svg" || G && A === "vector", me = Ec.find((U) => U.id === r) ?? Ec[0], ve = h.status === "ready" ? h.list : null, te = ve !== null && ve.pages.length > 1, K = uC(u, G, oe !== null), W = K === "set" && oe !== null, Y = W || !ve ? null : te ? fC(ve.pages, K === "set" ? "all" : K, g, x) : [...ve.pages], se = Y?.[0] ?? (Ee ? { width: Ee.canvas.width, height: Ee.canvas.height } : null), Pe = se ? { canvas: { width: se.width, height: se.height } } : null, Oe = Y !== null && hC(Y), xe = Y ? Y.some((U) => U.bleed) || !te && Ee !== null && hp(Ee) : Ee !== null && hp(Ee), ke = !G && Y !== null && Y.length > 1, lt = G && Pe ? Cc(Pe, T) : null, Be = te && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, je = h.status !== "ready" || Be !== null || Y !== null && Y.length === 0;
  function Nt(U) {
    const we = Y?.length ? Y : se ? [se] : [];
    return ie ? 1 : gp(we, U);
  }
  function ze() {
    re.current && URL.revokeObjectURL(re.current), re.current = null, Q(null), R(null), _(null), q([]);
  }
  function tt() {
    ce.current += 1, P(!1), ze();
  }
  async function Cn(U, we, Fe) {
    fe.current += 1;
    const On = fe.current;
    m({ status: "loading" });
    try {
      const ee = cC(await Vd(U));
      if (On !== fe.current) return;
      const de = ee?.pages ?? [], vt = e.document()?.id, en = de.find((qe) => qe.id === we) ?? de.find((qe) => qe.id === vt) ?? de[0] ?? null, De = pC(de, Fe);
      b(en?.id ?? null), w(De), S(Ua(mp(de, De))), N(null), m({ status: "ready", list: ee });
    } catch (ee) {
      On === fe.current && m({ status: "failed", text: bp(ee) });
    }
  }
  function Ft(U) {
    U !== K && (tt(), p(U), U === "selected" && ve && x.size === 0 && g && un(/* @__PURE__ */ new Set([g])));
  }
  function un(U) {
    w(U), S(ve ? Ua(mp(ve.pages, U)) : ""), N(null);
  }
  function _t(U, we) {
    tt();
    const Fe = new Set(x);
    we ? Fe.add(U) : Fe.delete(U), un(Fe);
  }
  function lo(U) {
    if (tt(), S(U), !ve) return;
    const we = dC(U, ve.pages.length);
    N(we.ok ? null : we.problem), we.ok ? w(new Set(we.numbers.map((Fe) => ve.pages[Fe - 1].id))) : we.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function co() {
    if (!se || !Pe) return f("export.noProject");
    if (h.status === "loading") return f("export.pagesLoading");
    if (h.status === "failed") return "";
    if (W && oe)
      return A === "vector" ? f("export.pageSetVectorSummary", { count: ge(oe.count), set: oe.set }) : f("export.pageSetSummary", { count: ge(oe.count), set: oe.set });
    if (Be || Y && Y.length === 0) return f("export.noPages");
    if (ke && Y) {
      const De = mC(Nc(M), Y, kv(n)), qe = De.length > wp ? `${De.slice(0, wp - 1).join(", ")} … ${De.at(-1)}` : De.join(", ");
      return `${Ge("export.batchSummary", De.length, { format: Ns(n), pages: Ua(Y.map((Je) => Je.number)) })} ${qe}`;
    }
    const U = Ka(se, Nt(me.longEdge)), we = `${ge(U.width)} × ${ge(U.height)}`;
    if (n === "svg") return `${we} · ${f("export.svgSummary")}`;
    if (!G) return `${we} · ${f("export.imageSummary", { format: Ns(n) })}`;
    const Fe = Cc(Pe, T), On = Lt(Fe.pageWidthMm), ee = Lt(Fe.pageHeightMm), de = A === "vector" ? f("export.vectorPdfSummary", { width: On, height: ee }) : f("export.rasterPdfSummary", { pixels: we, width: On, height: ee }), vt = Y ?? null;
    return vt ? `${te ? Ge("export.pdfPagesNumbered", vt.length, { pages: Ua(vt.map((De) => De.number)) }) : Ge("export.pdfPages", vt.length)} · ${de}` : de;
  }
  v.useEffect(() => {
    const U = () => {
      const we = e.document(), Fe = e.project();
      if (!we || !Fe) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      tt(), H(Nc(we.name ?? Fe)), o("png"), s(fp), i(qa), d(!1), p("auto"), $(ui), L(fi), B(Fe), V(!0), Cn(Fe, we.id, /* @__PURE__ */ new Set());
    };
    return t.current = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), t.current = null, re.current && URL.revokeObjectURL(re.current);
    };
  }, [t, e]);
  function ct(U) {
    U !== n && (tt(), o(U), U === "pdf" && s("original"));
  }
  async function Qt(U) {
    if (U.preventDefault(), E || je || !U.currentTarget.reportValidity()) return;
    const we = e.document();
    if (!I || !we || !se) return;
    if (e.project() !== I) {
      $n();
      return;
    }
    const Fe = Nt(me.longEdge), On = Ka(se, Fe), ee = Ns(n), de = Nc(M);
    H(de);
    const vt = ke && Y ? Cv(de, Y) : de, en = {
      ...aC({
        format: n,
        quality: a,
        pageSet: W && oe ? oe.set : null,
        pdfMode: A,
        pageSize: T
      }),
      ...G && c && xe ? { print: !0 } : {},
      ...ve && Y ? gC(ve, Y, G) : {}
    }, De = n === "svg" && !ve?.named;
    n === "svg" && (en.format = "svg");
    const qe = iC(n, I, we, vt, !De);
    tt();
    const Je = ce.current, We = () => Je !== ce.current;
    P(!0), await e.guard(f("export.openButton"), async () => {
      if (!We())
        try {
          const Te = De ? { path: "", ...On, bytes: 0 } : await jw(I, vt, Fe, en), Ye = Te.files && Te.files.length > 1 ? Te.files : null, Bt = Ye ? Ye.length : G && Te.pages !== void 0 ? Te.pages : null;
          if (Bt !== null ? e.say(Ge("export.exportedCount", Bt, { format: ee })) : De || e.say(f("export.exported", { width: ge(Te.width), height: ge(Te.height), format: ee })), We()) return;
          let fn, wr = qe.filename;
          if (Ye) {
            const xr = [];
            for (const uc of Ye) {
              const _a = uc.path.slice(uc.path.lastIndexOf("/") + 1), wf = _a.lastIndexOf(".");
              if (xr.push({ name: _a, data: await Ei(Ci(I, _a.slice(0, wf), _a.slice(wf + 1)), uc) }), We()) return;
            }
            fn = await PC(xr), wr = `${vt}.zip`;
          } else
            fn = De ? await ul(qe.url) : await Ei(qe.url, Te);
          if (We()) return;
          re.current = URL.createObjectURL(fn), Q({ url: re.current, filename: wr }), q(sC(Te.warnings).map((xr) => (
            // Only a page set has pages of more than one project.
            W || xr.project !== I ? xr : { ...xr, project: null }
          )));
          const dc = RC(De || Ye ? fn.size : Te.bytes);
          R(Ye ? Ge("export.readyFiles", Ye.length, { format: ee, size: dc }) : Bt !== null ? Ge("export.readyCount", Bt, { format: ee, size: dc }) : `${ge(Te.width)} × ${ge(Te.height)} ${f("export.ready", { format: ee, size: dc })}`), De && e.say(f("export.exported", { width: ge(Te.width), height: ge(Te.height), format: ee }));
        } catch (Te) {
          throw We() || (_({ code: Te instanceof Ne ? Te.code : "unexpected", text: bp(Te) }), Te instanceof Ne && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await Cn(I, g, x)), Te;
        }
    }), We() || P(!1);
  }
  const zo = W && oe ? oe.count : Y?.length ?? 1, br = E ? zo > 1 ? f("export.renderingPages", { count: ge(zo) }) : f("export.renderingSize", (() => {
    const U = se ? Ka(se, Nt(me.longEdge)) : { width: 0, height: 0 };
    return { width: ge(U.width), height: ge(U.height) };
  })()) : z ?? co(), Fo = te && ve ? [
    { id: "this", icon: "ph-file", label: f("export.pagesCurrent", { page: ge(ve.pages.find((U) => U.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ge("export.pagesAll", ve.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: f("export.pagesThis") }];
  G && oe && Fo.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: ge(oe.count), set: oe.set }) });
  const $n = () => {
    fe.current += 1, V(!1), tt();
  };
  return /* @__PURE__ */ l.jsx(ut, { id: "export-dialog", "data-state": D ? "open" : "closed", opened: D, onClose: $n, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    Qt(U);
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
        ].map(([U, we, Fe]) => /* @__PURE__ */ l.jsxs(
          ne,
          {
            "data-preset": U + "-" + we,
            type: "button",
            size: "compact-xs",
            disabled: E,
            variant: "light",
            onClick: () => {
              ct(U), s(we), i(qa), d(!1), u === "set" && p("auto"), $(ui), L(fi), tt();
            },
            children: [
              Ns(U),
              " · ",
              Fe
            ]
          },
          U + we
        ))
      ] }),
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Ps, children: jv.map((U) => /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: Es(n === U.id), onClick: () => ct(U.id), children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: f(U.detail) })
      ] }) }, U.id)) })
    ] }),
    D && h.status === "failed" && I ? /* @__PURE__ */ l.jsx(bC, { text: h.text, retry: () => {
      tt(), Cn(I, g ?? Ee?.id ?? null, x);
    } }) : null,
    D && I && Fo.length > 1 ? /* @__PURE__ */ l.jsx(
      wC,
      {
        project: I,
        pages: ve?.pages ?? [],
        options: Fo,
        scope: te || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: Be,
        choiceStyle: Es,
        onKeyDown: Ps,
        onScope: Ft,
        onToggle: _t,
        onRange: lo
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Ps, children: eC.map((U) => /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": A === U.id, withBorder: !0, p: "xs", style: Es(A === U.id), onClick: () => {
        tt(), $(U.id);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(U.label) })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: f(U.detail) })
      ] }) }, U.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Un, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Ps, children: tC.map((U) => {
        const we = Pe ? Cc(Pe, U.id) : null;
        return /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": T === U.id, withBorder: !0, p: "xs", style: Es(T === U.id), onClick: () => {
          tt(), L(U.id);
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "xs", children: we ? f("export.pageSizeMm", { width: Lt(we.pageWidthMm), height: Lt(we.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      lt && se ? /* @__PURE__ */ l.jsx(
        AC,
        {
          layout: lt,
          page: se,
          note: Oe && Y ? f("export.pagesMixed", { page: ge(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(pe, { id: "export-resolution-row", "aria-disabled": ie, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(Se, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": ie, grow: !0, onKeyDown: Ps, children: Ec.map((U) => {
        const we = se ? Ka(se, gp(Y?.length ? Y : [se], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(tn, { component: "button", type: "button", "data-resolution": U.id, disabled: ie, role: "radio", "aria-checked": r === U.id && !ie, withBorder: !0, p: "xs", style: Es(r === U.id && !ie, ie), onClick: () => {
          s(U.id), tt();
        }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: U.id === "original" ? f("export.original") : U.id === "8k" ? f("export.resolution8k") : U.label })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", children: we ? `${ge(we.width)} × ${ge(we.height)}` : f(U.id === "original" ? "export.documentSize" : `export.longEdge${U.id}`) })
        ] }) }, U.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Gr, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      tt(), i(typeof U == "number" ? U : Number(U) || qa);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ l.jsx(jn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (U) => {
      tt(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(et, { id: "export-name", label: f("export.fileName"), value: M, onChange: (U) => {
      tt(), H(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    F.length > 0 ? /* @__PURE__ */ l.jsx(tn, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(pe, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: Ge("export.vectorFallbackHeading", F.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: F.map((U, we) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": U.page ?? "",
          "data-warning-layer": U.layerId ?? "",
          "data-warning-project": U.project ?? "",
          children: IC(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${we}`
      )) })
    ] }) }) : null,
    O ? /* @__PURE__ */ l.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": O.code, children: O.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: br }),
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
          E ? f("export.rendering") : f("export.confirm", { format: Ns(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function DC(e) {
  const t = MC("export-dialog-mount"), n = { current: null };
  return He("export", t, /* @__PURE__ */ l.jsx(LC, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function xp(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Ou(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Ul(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Ou), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function $C(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Nv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function Pc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function OC(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = xp(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, m = 1 + p / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), b = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let x, w;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(T, g, b);
  } else
    x = i ? Math.max(h, g) : 1, w = c ? Math.max(m, b) : 1;
  for (let T = 0; T < 4; T += 1) {
    const L = a.some((H) => H.width * x < Math.min(1, H.width)), M = a.some((H) => H.height * w < Math.min(1, H.height));
    if (!L && !M) break;
    s.ratio ? x = w = Pc(x) : (L && (x = Pc(x)), M && (w = Pc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, S = e.height * w, k = xp(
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
  const A = N.width / e.width, $ = N.height / e.height;
  return a.some((T) => {
    const L = T.width * A, M = T.height * $;
    return !Number.isFinite(L) || !Number.isFinite(M) || L < Math.min(1, T.width) || M < Math.min(1, T.height);
  }) ? null : N;
}
function zC(e, t) {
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
function FC(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, A = e.type === "group" && (a < 0 || i < 0), $ = [1, 0, 0, 1, u + (A ? 0 : c) - k, p + (A ? 0 : d) - N];
    return $.every(Number.isFinite) ? $ : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, b = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, S = [g, b, b, x, n.x + n.width / 2 - g * w - b * C, n.y + n.height / 2 - b * w - x * C];
  return S.every(Number.isFinite) ? S : null;
}
class Pv {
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
function _C(e, t, n, o) {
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
    const g = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, b = (x) => {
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
      const w = b(x);
      h.style.left = `${100 * (w.left - c.left) / c.width}%`, h.style.top = `${100 * (w.top - c.top) / c.height}%`, h.style.width = `${100 * (w.right - w.left) / c.width}%`, h.style.height = `${100 * (w.bottom - w.top) / c.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = b(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((S) => {
        const k = S.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((S) => S.dataset.id).filter((S) => !!S);
      o(C, a.shiftKey);
    }, p), window.addEventListener("pointercancel", m, p), window.addEventListener("blur", m, p), window.addEventListener("wheel", m, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...p, capture: !0 });
  }), () => r?.();
}
const Tc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function BC({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx(pr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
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
function VC(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), p = n(), h = u.left + p.left, m = u.left + t.clientWidth - p.right, g = u.top + p.top, b = u.top + t.clientHeight - p.bottom, { width: x, height: w } = d.getBoundingClientRect(), C = c.top - w - 46, S = c.bottom + 14, k = C >= g ? C : S;
    if (c.right <= h || c.left >= m || c.bottom <= g || c.top >= b || x > m - h || k + w > b) {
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
      const u = c.filter((p) => p.kind === "item" && Tc.includes(p.key));
      u.sort((p, h) => Tc.indexOf(p.key) - Tc.indexOf(h.key)), i = He("selection-tools", e, /* @__PURE__ */ l.jsx(BC, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function HC(e, t, n) {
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
  }), u = (m, g, b) => {
    g.up = !0, b || requestAnimationFrame(() => {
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
    const b = e(m.target), x = o.get(g);
    b ? s(g) : r = null, x && x.button === b ? u(g, x, !1) : c(g);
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
      const b = p(m);
      b === "Enter" && s(b), b && !m.repeat && h(b, g);
    },
    click(m) {
      const g = e(m.target);
      if (!g) return;
      if (!m.isTrusted) {
        t(g)?.run();
        return;
      }
      const b = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = b === null && m.detail > 0 ? [...o].filter(([S, k]) => typeof S == "number" && k.button === g).at(-1)?.[0] : void 0, w = b ?? x ?? r;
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
const qC = 0.1, WC = 8, UC = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], KC = 2048, GC = 4096, YC = 32;
function Oi(e) {
  return Number.isFinite(e) ? Math.min(WC, Math.max(qC, e)) : 1;
}
function Tv(e, t, n = KC) {
  const o = Math.max(e.width, e.height), r = UC, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Mv(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Rv(e, t, n) {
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
function Iv(e, t, n, o = 0, r = GC) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, YC));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (b, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const S = Math.min(C, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (k <= S) return null;
    const N = Math.max(0, Math.floor((r - (k - S)) / 2)), A = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, S - A), to: Math.min(C, k + A) };
  }, u = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!u || !p) return null;
  const h = (b, x, w) => {
    const C = b / s;
    let S = (x - b) / s;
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
function Av(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function zu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Lv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, p, h) => {
    const m = Math.max(0, u - p - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), b = d + p;
    return { before: Math.max(0, s(b + g) - b), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function XC(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function JC(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function ZC(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Sp(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const QC = "Aa Bb 0123", kr = /* @__PURE__ */ new Map(), nd = /* @__PURE__ */ new WeakMap(), od = /* @__PURE__ */ new WeakSet();
function eE(e) {
  let t = kr.get(e);
  if (!t && (t = ul(e).catch((n) => {
    throw kr.delete(e), n;
  }), kr.set(e, t), kr.size > 64)) {
    const n = kr.keys().next().value;
    n && kr.delete(n);
  }
  return t;
}
function rd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = nd.get(t);
    n && URL.revokeObjectURL(n), nd.delete(t), od.add(t), t.removeAttribute("src");
  }
}
function tE(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), eE(t).then((a) => {
    if (!r.isConnected || od.has(r)) return;
    const i = URL.createObjectURL(a);
    nd.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || od.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function nE(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Dv(e, t, n = QC) {
  tE(e, Hc(t, n), "fonts.previewUnavailable");
}
function $v(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let oE = 0;
function rE({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Ov, { host: e, actions: s, onCommit: r }) });
}
let sE = 0;
function aE(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function iE({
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
      return t && Dv(i, t), () => rd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ie.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function Ov({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, u] = v.useState(-1), p = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++sE}`, []), g = bu({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), b = e.store(), x = o.trim().toLowerCase(), w = x ? b.families.filter((T) => T.toLowerCase().includes(x)) : b.families, C = v.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), S = v.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), p.current?.blur(), t(T);
  }, [C, t]), k = v.useCallback(() => {
    C();
    const T = p.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const L = aE(T, e.store());
    if (!L) {
      a(!0);
      return;
    }
    h.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), N = v.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), A = v.useCallback((T) => {
    p.current = T, T && (T.onfocus = () => Wn.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      Wn.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = (L) => Wn.flushSync(() => $(L)));
  }, [n, k, N, $]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function $(T) {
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
            et,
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
                    const M = $v(T, b.faces);
                    return /* @__PURE__ */ l.jsx(
                      iE,
                      {
                        id: `${m}-${L}`,
                        family: T,
                        face: nE(M),
                        active: L === d,
                        selected: L === d,
                        onMouseDown: (H) => {
                          H.preventDefault(), S(T);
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
function lE(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = He(
    `font-selector-${++oE}`,
    n,
    /* @__PURE__ */ l.jsx(Ov, { host: e, onCommit: t, actions: o })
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
const jp = "Aa Bb 0123";
function Ts(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = To();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function kp(e) {
  const t = e / 1048576;
  return t >= 10 ? `${ge(Math.round(t))} MB` : `${ge(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Cr = /* @__PURE__ */ new Map();
function cE(e) {
  let t = Cr.get(e);
  if (!t && (t = ul(e).catch((n) => {
    throw Cr.delete(e), n;
  }), Cr.set(e, t), Cr.size > 64)) {
    const n = Cr.keys().next().value;
    n && Cr.delete(n);
  }
  return t;
}
function Cp({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), cE(e).then((d) => {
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
function dE({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(jp), [c, d] = v.useState(jp), [u, p] = v.useState([]), [h, m] = v.useState(null), [g, b] = v.useState(null), [x, w] = v.useState(!1), [C, S] = v.useState(""), [k, N] = v.useState(!1), [A, $] = v.useState(0), [T, L] = v.useState(null), M = Ae(), [H, O] = v.useState(!1), _ = v.useRef(n), F = v.useRef(null), q = v.useRef(null), z = v.useRef(void 0);
  _.current = n;
  const R = v.useCallback((G, ie) => {
    _.current = G, o(G), s(ie), e.fontsChanged({ families: G, faces: ie });
  }, [e]), E = v.useCallback(async () => {
    const G = await kw();
    R([...G.families], [...G.faces]);
  }, [R]);
  v.useLayoutEffect(() => (t.reload = E, t.focusInstall = () => F.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = O, () => {
    window.clearTimeout(z.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, E]);
  const P = v.useRef(null), D = v.useCallback(() => (P.current ??= Dh().then((G) => (m(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  v.useEffect(() => {
    D().catch(() => m(null));
  }, [D]);
  const V = v.useCallback(async () => {
    try {
      const G = await D(), ie = G.packs.default ?? [], me = G.families.filter((ve) => ie.includes(ve.family)).reduce((ve, te) => ve + te.bytes, 0);
      S(ie.length ? f("fonts.defaultPackDescription", { names: Ts(ie), bytes: kp(me) }) : f("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      S(G instanceof Ne ? f("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : f("fonts.packDescribeError")), N(!0);
    }
  }, [D]);
  v.useEffect(() => {
    n.length || V();
  }, [n.length, V, M]), v.useEffect(() => {
    if (!H || g) return;
    let G = !0;
    return Cw().then((ie) => {
      G && b(ie);
    }).catch(() => {
      G && b({});
    }), () => {
      G = !1;
    };
  }, [H, g]);
  const I = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), B = v.useCallback(async () => {
    await e.guard(f("fonts.installFonts"), async () => {
      w(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const G = await kf("default");
        await E(), await I(), e.say(f("fonts.installedFamilies", { names: Ts(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, I, E]), X = x || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    Ew({
      description: C,
      error: k,
      disabled: X,
      installing: x,
      install: B
    });
  }, [C, k, X, x, B]), !H) return null;
  const Q = (G) => {
    e.guard(f("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await kf(G), await E(), await I(), e.say(f("fonts.installedNamedPack", { pack: G }));
      } finally {
        $((ie) => ie + 1);
      }
    });
  }, re = (G) => {
    const ie = [...G ?? []];
    q.current && (q.current.value = ""), ie.length && e.guard(f("fonts.importFont"), async () => {
      p([]);
      let me = 0;
      const ve = [];
      for (const K of ie)
        try {
          const W = await Pw(K);
          me += 1;
          const Y = [...new Set(W.imported.map((se) => se.family))];
          ve.push(Y.length ? `${K.name} → ${Ts(Y)}` : f("fonts.importedFile", { file: K.name }));
        } catch (W) {
          ve.push(W instanceof Ne ? `${K.name}: ${W.message} (${W.code})` : `${K.name}: ${String(W)}`);
        }
      p(ve), await E(), me && await I();
      const te = ie.length - me;
      me ? e.say(Ge("fonts.importResult", me, {
        refused: te ? Ge("fonts.refusedCount", te) : ""
      })) : e.say(f("fonts.noneImported", { refused: Ge("fonts.refusedCount", te) }), "error");
    });
  }, ce = (G) => {
    window.confirm(f("fonts.confirmRemove", { family: G })) && e.guard(f("fonts.removeAction", { family: G }), async () => {
      p([]);
      const ie = await Nw(G);
      p([Ge("fonts.removedFiles", ie.removed, { family: G })]), await E(), await I(), e.say(f("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(z.current), z.current = window.setTimeout(() => {
      const ie = G.trim();
      !ie || [...ie].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(ie);
    }, 180);
  }, Ee = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], oe = n.length === 0;
  return /* @__PURE__ */ l.jsxs(pe, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !oe, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        ne,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: F,
          disabled: X,
          onClick: () => {
            B();
          },
          children: /* @__PURE__ */ l.jsxs(pe, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(J, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      et,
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
        hidden: oe,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: oe, children: n.map((G) => {
      const ie = r.filter((te) => te.family === G), me = ie.map(
        (te) => `${te.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${ge(te.weight)}`
      ).join(", "), ve = ie.find((te) => te.weight === 400 && te.style === "normal") ?? ie.find((te) => te.style === "normal") ?? ie[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ l.jsxs(Se, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: G }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Ge("fonts.faceCount", ie.length, { described: me }) })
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
          Cp,
          {
            url: Hc(ve, a),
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
            const ie = h?.packs[G] ?? [], me = ie.filter((te) => !n.includes(te)), ve = h?.families.filter((te) => me.includes(te.family)).reduce((te, K) => te + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              ne,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: me.length === 0,
                onClick: () => Q(G),
                children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: f("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", children: me.length ? f("fonts.namedPackDownload", { names: Ts(ie), bytes: kp(ve) }) : f("fonts.namedPackInstalled", { names: Ts(ie) }) }),
                  /* @__PURE__ */ l.jsx(Se, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ie.map((te) => {
                    const K = r.filter((se) => se.family === te).find((se) => se.weight === 400 && se.style === "normal") ?? r.find((se) => se.family === te), W = g?.[te], Y = K ? Hc(K) : W ? `/catalogue-specimens/${W.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: te }),
                      Y ? /* @__PURE__ */ l.jsx(
                        Cp,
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
        onClick: () => q.current?.click(),
        children: f("fonts.importFile")
      }
    ),
    /* @__PURE__ */ l.jsx(
      "input",
      {
        id: "font-file",
        ref: q,
        type: "file",
        accept: ".ttf,.otf,.ttc,.otc,.woff,.woff2",
        multiple: !0,
        hidden: !0,
        onChange: (G) => re(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((G, ie) => /* @__PURE__ */ l.jsx("p", { children: G }, `${ie}-${G}`)) })
  ] });
}
function uE(e, t) {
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
  return He("font-manager", t, /* @__PURE__ */ l.jsx(dE, { host: e, controller: n })), n;
}
class fE {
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
const zv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Fv = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, _v = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Bv = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, pE = [
  { id: "square", label: "home.instagram", preset: zv },
  { id: "slide", label: "home.slide", preset: Fv },
  { id: "a4", label: "home.a4", preset: _v },
  { id: "poster", label: "home.poster", preset: Bv },
  { id: "custom", label: "home.custom", preset: null }
], Ep = [
  zv,
  Fv,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  _v,
  Bv
];
function hE({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [u, p] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, b] = v.useState(!1);
  Ae(), v.useEffect(() => (t.current = (w = Ep[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), p("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), S = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(S) || !Number.isFinite(k)) && !(S <= 0 || k <= 0 || g)) {
      b(!0);
      try {
        await e.create(C, S, k, u) && o(!1);
      } finally {
        b(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    ut,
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
          et,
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
          /* @__PURE__ */ l.jsx(Un, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Ep.map((w) => /* @__PURE__ */ l.jsx(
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
            Gr,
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
            Gr,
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
            Sa,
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
function mE(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return He("project-create", t, /* @__PURE__ */ l.jsx(hE, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const Xs = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Np = {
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
function Fu({ kind: e, operation: t }) {
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(Np, t) ? f(Np[t]) : f("activity.changed");
}
function gE(e) {
  const t = Fu({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== Vv ? `${t}: ${e.label}` : t;
}
function vE({ actor: e }) {
  if (e.kind === "human" && e.detail === Vv) return f("steps.studio");
  const t = e.kind === "human" ? f("steps.person") : _u(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const Vv = "reference UI";
function _u(e) {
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
function yE() {
  Ae();
  const e = $h("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ge("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Xs(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function Hv(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const bE = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = _u(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && f("activity.focus", { layer: u });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Fu(t) }),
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
            leftSection: Xs("crosshair"),
            onClick: () => {
              r?.(), Cf().focus(t);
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
              leftSection: Xs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Cf().undo(t);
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
function qv({ scope: e, onAction: t }) {
  Ae();
  const n = $h(e), o = To(), r = v.useMemo(() => Hv(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(yE, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Xs("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      bE,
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
function wE() {
  Ae();
  const [e, t] = v.useState(!1), n = v.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Xs("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: f("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ut,
      {
        opened: e,
        onClose: n,
        title: f("activity.workspace"),
        closeButtonProps: { "aria-label": f("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(qv, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function xE({ controller: e }) {
  const [t, n] = v.useState(null), [o, r] = v.useState(!1);
  Ae();
  const [s, a] = v.useState(""), i = v.useRef(null), c = v.useRef(null), d = v.useRef(null), u = v.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = v.useCallback((m) => {
    m.preventDefault();
    const g = i.current;
    if (!g?.reportValidity()) return;
    const b = g.value.trim();
    if (!b) return;
    const x = t?.submit;
    u(), x?.(b);
  }, [u, t]), h = v.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ut,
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
                et,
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
              /* @__PURE__ */ l.jsxs(jo, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function SE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  He("name-prompt", e, /* @__PURE__ */ l.jsx(xE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
function jE({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), s = v.useRef(null), a = v.useCallback(() => {
    e.closed?.(), r(!1);
  }, [e]);
  e.show = (d) => {
    d && n(d), r(d !== null);
  };
  const i = t?.direction !== "redo", c = t?.text();
  return /* @__PURE__ */ l.jsx(
    ut,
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
            /* @__PURE__ */ l.jsxs(jo, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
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
function kE() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  He("step-question", e, /* @__PURE__ */ l.jsx(jE, { controller: t }));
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
function CE(e) {
  const t = /^txn_([0-9A-HJKMNP-TV-Z]{10})[0-9A-HJKMNP-TV-Z]{16}$/.exec(e)?.[1];
  return t ? [...t].reduce((n, o) => n * 32 + "0123456789ABCDEFGHJKMNPQRSTVWXYZ".indexOf(o), 0) : null;
}
class EE {
  /**
   * `state` is what the server had before the page showed the project, and
   * `openedAt` is the time of the server then. Without it, only `state` counts.
   */
  constructor(t, n = null) {
    this.openedAt = n, this.undo = t.undoStep ?? null, this.redo = t.redoStep ?? null;
    for (const o of [this.undo, this.redo]) o && this.opening.add(o.transaction);
  }
  openedAt;
  undo;
  redo;
  known = /* @__PURE__ */ new Set();
  opening = /* @__PURE__ */ new Set();
  /** Request ids of writes without an answer. The server can have made them. */
  lostWrites = /* @__PURE__ */ new Set();
  /** The steps of an undo and a redo without an answer. Both can be open: a second one can go out before the first is found. */
  lostSteps = {};
  trusts(t) {
    return this.known.has(t.transaction) || this.isLostWrite(t) || t.actor.kind === "human" && (this.opening.has(t.transaction) || this.isOlder(t));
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
  /** Whether the step was made before the project opened. */
  isOlder(t) {
    const n = CE(t.transaction);
    return n !== null && this.openedAt !== null && n < this.openedAt;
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
    this.knows(n, this[t], o.undoStep, o.redoStep), this.undo = o.undoStep ?? null, this.redo = o.redoStep ?? null, this.lostSteps = {}, t === "undo" && this.undo && this.opening.has(n) && this.opening.add(this.undo.transaction);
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
    return n && this.isLostWrite(n) && this.undo?.transaction !== n.transaction ? (this.knows(n.transaction, n), this.wrote(n.transaction), !0) : !1;
  }
  /** The server has no such step. */
  none(t) {
    this[t] = null;
  }
}
const sd = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
function Js(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const o of t) {
        const r = o.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (r) return r;
      }
  return null;
}
function Pp(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Tp(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function Mp(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e, r = Tp(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : Tp(e, s)[r] ?? null;
  };
}
class NE {
  control = null;
  constructor(t) {
    const n = (o) => Js(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(sd) && n(r) || (this.control = r.matches(sd) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
    }, !0);
    for (const o of ["pointerdown", "click"]) window.addEventListener(o, (r) => {
      r.target instanceof Node && this.control?.contains(r.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (o) => {
      const { control: r } = this;
      if (!r || !["Tab", "Enter", "Escape"].includes(o.key)) return;
      const s = Js(r, t()) !== r;
      if (o.key === "Tab" || !r.isConnected || o.key === "Escape" && s || !n(r)) {
        this.control = null;
        return;
      }
      window.setTimeout(() => {
        this.control === r && !r.isConnected && (this.control = null);
      }, 0);
    }, !0);
  }
  /** Whether the control with the keyboard went away and the person did not leave it. */
  isGone() {
    const { control: t } = this;
    return !t || t === document.activeElement ? !1 : !t.isConnected || t.matches(":disabled") || t.getClientRects().length === 0;
  }
}
function PE(e, t, n) {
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
const TE = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Wv = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Rp(e) {
  return e === "qr" ? "data" : "csv";
}
function ME({ controller: e }) {
  Ae();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, u] = v.useState("bar"), [p, h] = v.useState(""), [m, g] = v.useState(null), [b, x] = v.useState(""), [w, C] = v.useState(""), [S, k] = v.useState(null), [N, A] = v.useState(!1), $ = v.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (O) => {
    n(O), a(O.kind), c(O.mode === "replace" ? "json" : Rp(O.kind)), u("bar"), h(""), g(null), x(O.spec), C(""), k(null), A(!1), r(!0);
  };
  const T = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(b);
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
    const O = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: O, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: O } };
  }, L = async (O) => {
    if (O.preventDefault(), !t || N) return;
    k(null);
    let _;
    try {
      _ = await T();
    } catch (F) {
      k(F instanceof Error ? F.message : String(F));
      return;
    }
    A(!0);
    try {
      await t.submit(_), $();
    } catch (F) {
      A(!1), k(F instanceof Error ? F.message : String(F));
    }
  }, M = t?.mode === "replace", H = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ut,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: $,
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
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (O) => {
        L(O);
      }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        M ? null : /* @__PURE__ */ l.jsx(
          Ao,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (O) => {
              const _ = O;
              a(_), c(Rp(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((O) => ({ value: O, label: f(TE[O]) }))
          }
        ),
        M ? null : /* @__PURE__ */ l.jsx(
          Ao,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (O) => {
              c(O), k(null);
            },
            data: H
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Rl,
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
              Ro,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (O) => u(O.currentTarget.value),
                data: Oh.map((O) => ({ value: O, label: f(Wv[O]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              et,
              {
                id: "generated-title",
                label: f("generated.chartTitle"),
                value: p,
                onChange: (O) => h(O.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          et,
          {
            id: "generated-qr-data",
            label: f("generated.qrData"),
            description: f("generated.qrDataHint"),
            value: w,
            onChange: (O) => C(O.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          Qo,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: b,
            onChange: (O) => x(O.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        S ? /* @__PURE__ */ l.jsx(wa, { id: "generated-error", color: "red", variant: "light", children: S }) : null,
        /* @__PURE__ */ l.jsxs(jo, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: $, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "generated-confirm", type: "submit", loading: N, children: f(M ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function RE() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  He("generated-dialog", e, /* @__PURE__ */ l.jsx(ME, { controller: t }));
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
let Bo, Yr = { phase: "idle" };
const ad = /* @__PURE__ */ new Set();
let pi = null;
const Pn = {
  configure(e) {
    Bo = e;
  },
  subscribe(e) {
    return ad.add(e), () => {
      ad.delete(e);
    };
  },
  snapshot: () => Yr,
  busy: () => Yr.phase !== "idle",
  status(e) {
    hn({ status: e });
  },
  cancel() {
    pi?.abort();
  }
};
function hn(e) {
  Yr = { ...Yr, ...e };
  for (const t of ad) t();
}
function Uv(e) {
  switch (e instanceof Ne ? e.code : "") {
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
async function IE() {
  if (!Pn.busy()) {
    hn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await oi("check");
      Bo.status(e), hn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      hn({ phase: "idle", error: Uv(e) });
    }
  }
}
function Kv(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function AE(e) {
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
      if (Kv(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function LE() {
  const e = Yr.status;
  if (Pn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Bo.canSave && !Bo.canSave()) {
    hn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Bo.failedWrites();
  pi = n, hn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await ki(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await oi("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), pi = null, hn({ phase: "saving" }), await Bo.save(s, o), hn({ phase: "restarting" });
    try {
      await oi("restart", t);
    } catch (i) {
      if (i instanceof Ne) throw i;
    }
    if (hn({ phase: "reconnecting" }), await AE(s)) {
      window.location.reload();
      return;
    }
    hn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await oi("cancel", t).catch(() => {
    }), Bo.discard();
    const s = n.signal.aborted;
    hn({
      phase: "idle",
      error: s ? void 0 : Yr.phase === "saving" ? "updates.saveFailed" : Uv(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    pi = null;
  }
}
function DE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function $E({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(Pn.subscribe, Pn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = A0(), [d, u] = v.useState(!1), [p, h] = v.useState("settings-agents");
  Ae();
  const m = v.useRef(null), g = v.useRef(null), b = v.useRef(null);
  function x(S = "settings-agents", k) {
    h(S), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function w() {
    Pn.busy() || u(!1);
  }
  v.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), v.useLayoutEffect(() => {
    const S = b.current;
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
  return /* @__PURE__ */ l.jsx(ut, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(pe, { gap: "md", children: [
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
          /* @__PURE__ */ l.jsx(Ro, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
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
                Ao,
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
                  IE();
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
                  LE();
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
            a && /* @__PURE__ */ l.jsx(cm, { size: "xs" }),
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
function OE() {
  const e = DE("settings-dialog-mount"), t = { current: null };
  return He("settings", e, /* @__PURE__ */ l.jsx($E, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Mr = ["margins", "bleed"], zi = [
  "width",
  "height",
  ...Mr.flatMap((e) => mn.map((t) => `${e}.${t}`))
], id = () => ({ texts: {} }), Gv = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Xr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Tw(e[n])[o];
}
function Jr(e, t, n) {
  return e.texts[n]?.text ?? Xr(t, n);
}
function Yv(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Ip(e, t, n, o, r) {
  const s = Xr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Yv(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function ld(e, t, n, o) {
  const r = t.background ?? null;
  Gv(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function Xv(e, t) {
  for (const n of zi) {
    const o = e.texts[n];
    o && Yv(o, Xr(t, n)) && delete e.texts[n];
  }
  e.background && ld(e, t, e.background.color, e.background.transparent);
}
function Mc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Fi(e) {
  return !!(e.texts.width || e.texts.height);
}
function zE(e, t, n) {
  const o = mn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Jr(e, t, r).trim() === "")
  };
}
function FE(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Jr(e, t, n).trim() === "") {
    const a = zE(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function _E(e, t) {
  const n = zi.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Xr(t, o);
  });
  return e.background && !Gv(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ga(e, t, n) {
  const o = mn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Jr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Jv(e, t) {
  const n = (s) => {
    if (!mn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(mn.map((c) => [c, Jr(e, t, `${s}.${c}`)])), i = Mw(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Fi(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function BE(e, t) {
  const n = Jv(e, t);
  if (!("margins" in n) && !Fi(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function VE(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function HE(e, t) {
  const n = e ? structuredClone(e) : id();
  return Xv(n, t), n;
}
function Ap(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Zs = "assemblash-restart-v1";
function qE(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Zs, t), sessionStorage.getItem(Zs) !== t) throw new Error("could not save the view");
}
function WE() {
  const e = `${Zs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Zv() {
  try {
    sessionStorage.removeItem(Zs);
  } catch {
  }
}
async function UE() {
  try {
    const e = sessionStorage.getItem(Zs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([zh(), ki()]);
    if (!Kv(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Ap(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Ap(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function KE(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Zr = 64;
class GE {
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
    if (this.entries.length >= Zr) throw new RangeError(`at most ${Zr} tabs`);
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
function Bu(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === Zr))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function YE(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function XE(e, t, n = Zr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: KE(t, e) };
}
const Rc = {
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
function JE({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(f("projects.searchPlaceholder")), [u, p] = v.useState(!1), [h, m] = v.useState(-1), [g, b] = v.useState(t.pageSets), x = Ae(), w = v.useRef(null), C = v.useRef(!1), S = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (R) => {
    if (k.current = R, r(R), m(-1), !R.query) {
      const E = R.currentProject ? R.projects.find((P) => P.id === R.currentProject) : void 0;
      d(E?.name ?? E?.id ?? (R.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (R) => {
    const E = k.current, P = { ...E, currentProject: R };
    k.current = P, r(P);
    const D = R ? E.projects.find((V) => V.id === R) : void 0;
    d(D?.name ?? D?.id ?? (E.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, t.setPageSets = (R) => b(R), b(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (R) => {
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
  function $(R) {
    i.current = R, a(R), window.clearTimeout(S.current), S.current = window.setTimeout(() => e.search(R.trim()), 150);
  }
  function T(R) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openPageSet(R);
  }
  const L = YE(g, s), M = o.projects.length + L.length, H = (R) => R < o.projects.length ? `project-option-${R}` : `page-set-option-${R - o.projects.length}`;
  function O(R) {
    if (u || N(!0), M === 0) return;
    const E = R > 0 ? 0 : M - 1, P = h < 0 ? E : Math.max(0, Math.min(M - 1, h + R));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(H(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), F = o.unreadable.filter((R) => !_ || R.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && L.length === 0 && F.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", z = u && h >= 0 && h < M ? H(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      et,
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
        "aria-activedescendant": z,
        role: "combobox",
        onChange: (R) => $(R.currentTarget.value),
        onFocus: () => N(!0),
        onKeyDown: (R) => {
          if (R.key === "ArrowDown" || R.key === "ArrowUp") {
            R.preventDefault(), O(R.key === "ArrowDown" ? 1 : -1);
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
          const D = o.projects[h], V = E.trim().toLocaleLowerCase(), B = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === V || (X.name ?? X.id).toLocaleLowerCase() === V
          ) ?? D;
          B && (R.preventDefault(), A(B));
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
              styles: Rc,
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
          u && F.map((R) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              className: "project-option project-option-unreadable",
              styles: Rc,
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
              styles: Rc,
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
          u && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function ZE(e, t) {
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
      JE,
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
function QE(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Lp(e) {
  return e.kind ?? "text";
}
const e1 = 384;
function t1({ host: e, projectController: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState(() => /* @__PURE__ */ new Map()), [a, i] = v.useState([]), [c, d] = v.useState(""), [u, p] = v.useState([]), [h, m] = v.useState(!1), [g, b] = v.useState(!1);
  Ae();
  const [x, w] = v.useState(null), C = v.useRef([]), S = v.useRef(h);
  S.current = h;
  const k = v.useRef(null), N = v.useRef(null), A = v.useRef(null);
  function $() {
    for (const E of C.current) URL.revokeObjectURL(E);
    C.current = [];
  }
  function T() {
    const E = {};
    for (const P of n) {
      const D = r.get(P.name);
      D && (E[P.name] = D);
    }
    return E;
  }
  function L(E, P) {
    s((D) => new Map(D).set(E, P));
  }
  async function M(E, P) {
    $(), p([]);
    const D = P.previews;
    if (D && D.length === P.variants.length) {
      p(P.variants.map((I, B) => ({ variant: I, url: D[B] ?? "" })));
      return;
    }
    const V = await Promise.all(P.variants.map(async (I) => {
      const B = URL.createObjectURL(await Ei(Ci(E, I.name), I));
      return C.current.push(B), { variant: I, url: B };
    }));
    p(V);
  }
  async function H(E) {
    await e.guard(f("templates.downloadButton"), async (P) => {
      const D = URL.createObjectURL(await Ei(Ci(P, E.name), E)), V = document.createElement("a");
      V.href = D, V.download = `${E.name}.png`, V.click(), setTimeout(() => URL.revokeObjectURL(D), 1e3);
    });
  }
  async function O(E, P) {
    await e.guard(E, async (D) => {
      const V = await Iw(D, P, 1, e1);
      await M(D, V), e.say(Ge("templates.renderedCount", V.variants.length, {
        what: E,
        version: ge(V.templateVersion)
      }));
    });
  }
  async function _(E = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), $(), p([]), !P) {
      o([]), S.current = !1, m(!1);
      return;
    }
    const D = await Rw(P), V = D.isTemplate ? D.slots : [];
    o(V), S.current = V.length > 0, m(V.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const B of V)
      Lp(B) === "color" && I.set(B.name, "#000000");
    if (E) {
      for (const [B, X] of E.values)
        V.some((Q) => Q.name === B) && I.set(B, X);
      i([...E.batch]), d(E.variantName);
    }
    s(I);
  }
  v.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: b,
      isVisible: () => S.current
    };
  }), v.useEffect(() => () => {
    t.current = null, $();
  }, [t]);
  function F(E) {
    return E === null || E === e.project() ? !0 : (e.say(f("status.editNotSent"), "error"), !1);
  }
  async function q(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const D = N.current;
    N.current = null, !(!P || !F(D)) && await e.guard(f("templates.loadValues"), async (V) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const X = await Aw(V, await P.text());
        i(X), e.say(Ge("templates.loadedVariants", X.length, { file: P.name }));
        return;
      }
      const I = JSON.parse(await P.text());
      if (!Array.isArray(I)) throw new Error(f("templates.expectedArray"));
      const B = [];
      for (const X of I) {
        const Q = X;
        if (typeof Q.name != "string") throw new Error(f("templates.missingName"));
        const re = {};
        for (const [ce, fe] of Object.entries(Q.values ?? {})) re[ce] = String(fe);
        B.push({ name: Q.name, values: re });
      }
      i(B), e.say(Ge("templates.loadedVariants", B.length, { file: P.name }));
    });
  }
  async function z(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const D = x;
    w(null);
    const V = N.current;
    N.current = null, !(!P || !D || !F(V)) && await e.guard(f("templates.importImage"), async (I) => {
      const B = await Hd(I, null, P);
      L(D, B.asset.id), await e.refresh(), s((X) => new Map(X)), e.say(f("templates.importedImage", { file: P.name, slot: D }));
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
          const P = Lp(E), D = r.get(E.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(pe, { gap: 4, "data-slot": E.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Fr, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: r.get(E.name) ?? "", onChange: (V) => L(E.name, V ?? ""), data: [{ value: "", label: f(R.length ? "templates.leaveAsIs" : "templates.noImages") }, ...R.map((V) => ({ value: V.id, label: V.path }))] }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(E.name), N.current = e.project(), k.current?.click();
              }, children: f("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(et, { type: "color", label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: D, onChange: (V) => L(E.name, V.currentTarget.value) }) : /* @__PURE__ */ l.jsx(et, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: D, onChange: (V) => L(E.name, V.currentTarget.value) }),
            E.description && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: E.description })
          ] }, E.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (E) => {
          z(E);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "preview-variant", type: "button", onClick: () => {
            O(f("templates.preview"), [{ name: "preview", values: T() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ l.jsx(et, { id: "variant-name", label: f("templates.variantName"), value: c, onChange: (E) => d(E.currentTarget.value) }),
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
        /* @__PURE__ */ l.jsx(pe, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((E, P) => /* @__PURE__ */ l.jsx(tn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(pe, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(J, { fw: 600, children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(E.values).map(([D, V]) => `${D}=${V}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((V, I) => I !== P)), children: f("templates.removeButton") })
        ] }) }, `${P}-${E.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: A, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (E) => {
          q(E);
        } }),
        /* @__PURE__ */ l.jsxs(Se, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "load-values", type: "button", variant: "default", onClick: () => {
            N.current = e.project(), A.current?.click();
          }, children: f("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(ne, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            O(f("templates.renderBatch"), a);
          }, children: a.length ? Ge("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(ne, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: E, url: P }) => /* @__PURE__ */ l.jsxs(tn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: f("templates.variantAlt", { name: E.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(pe, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(J, { component: "strong", children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", children: f("templates.bytesSize", { width: ge(E.width), height: ge(E.height), bytes: ge(E.bytes) }) }),
            /* @__PURE__ */ l.jsx(J, { component: "code", size: "xs", title: E.hash, children: E.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", size: "xs", onClick: () => {
              H(E);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${E.name}-${E.hash}`)) })
      ] })
    ] })
  ] });
}
function n1(e) {
  const t = QE("templates-mantine-mount"), n = { current: null };
  return He("templates", t, /* @__PURE__ */ l.jsx(t1, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Dp(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Ic = "application/x-assemblash-tab";
function o1({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${Lw(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function r1({ host: e, bind: t }) {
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
    const b = n[(g + n.length) % n.length];
    b && i.current?.querySelector(`[data-tab-id="${CSS.escape(b.id)}"]`)?.focus();
  }, p = (g, b, x) => {
    const w = g.key === "ArrowLeft" ? -1 : g.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(g.key)) && g.stopPropagation(), w !== 0 && g.altKey && g.shiftKey) {
      g.preventDefault(), a.current = x.id, e.move(x.id, b + w);
      return;
    }
    w !== 0 ? (g.preventDefault(), u(b + w)) : g.key === "Home" || g.key === "End" ? (g.preventDefault(), u(g.key === "Home" ? 0 : n.length - 1)) : g.key === "Delete" && (g.preventDefault(), e.close(x.id));
  }, h = (g, b) => {
    g.button === 1 && (g.preventDefault(), e.close(b));
  }, m = (g, b) => {
    const x = g.currentTarget.getBoundingClientRect();
    return g.clientX > x.left + x.width / 2 ? b + 1 : b;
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
      children: n.map((g, b) => {
        const x = g.group, w = !!x && !Dp(n[b - 1], g), C = !!x && !Dp(g, n[b + 1]), S = x ? f("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, S, g.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
            "data-drop": r === b ? "before" : r === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (N) => {
              N.dataTransfer.setData(Ic, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(Ic) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(m(N, b)));
            },
            onDrop: (N) => {
              const A = N.dataTransfer.getData(Ic);
              if (s(null), !A) return;
              N.preventDefault();
              const $ = n.findIndex((L) => L.id === A);
              let T = m(N, b);
              $ >= 0 && $ < T && (T -= 1), e.move(A, T);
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
                  tabIndex: g.active || !d && b === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(g.id),
                  onAuxClick: (N) => h(N, g.id),
                  onMouseDown: (N) => {
                    N.button === 1 && N.preventDefault();
                  },
                  onKeyDown: (N) => p(N, b, g),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(o1, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    S ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${S}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": f("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                vl,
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
function s1(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return He("project-tabs", t, /* @__PURE__ */ l.jsx(r1, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const a1 = 3;
class i1 {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= a1) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : Dw(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
let Qv = null;
const cd = /* @__PURE__ */ new Set();
function $p(e) {
  Qv = e;
  for (const t of cd) t();
}
function l1(e) {
  return cd.add(e), () => {
    cd.delete(e);
  };
}
function ey(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: ge(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: ge($w) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
  }
}
const Ac = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function c1({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = u0(e.position), [i, c] = v.useState(a), [d, u] = v.useState(null), p = v.useRef(!1), h = (g, b) => {
    if (p.current) return;
    if (g === a) return u(null);
    const x = dm(g);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (b) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    p.current = !0, b && s({ ...e, position: x });
  }, m = f("guides.position", { axis: Ac(e.axis) });
  return /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: Ac(e.axis) }),
    /* @__PURE__ */ l.jsx(
      et,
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
        "aria-label": f("guides.removeOne", { axis: Ac(e.axis), position: ge(e.position) }),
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
function d1({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = dm(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Ao,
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
      et,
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
function u1({ edit: e, refused: t }) {
  Ae();
  const n = v.useSyncExternalStore(l1, () => Qv), { rulers: o } = v.useSyncExternalStore(Fh, lr), r = v.useRef(null), s = v.useRef(null);
  if (v.useEffect(() => {
    const p = s.current;
    if (!p || !r.current) return;
    s.current = null;
    const h = [...r.current.querySelectorAll(".guide-row")];
    (("row" in p ? h.find((b) => b.dataset.guide === p.row) : h[Math.min(p.index, h.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? r.current.querySelector("#guide-new-position"))?.focus();
  }), !n) return null;
  const { canvas: a } = n, i = qd(a), c = /* @__PURE__ */ new Map(), d = [...i].sort((p, h) => p.axis === h.axis ? p.position - h.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const h = `${p.axis}:${p.position}`, m = c.get(h) ?? 0;
    return c.set(h, m + 1), { guide: p, name: `${h}:${m}` };
  }), u = Ow(a);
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
        onClick: () => fl("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ l.jsx(J, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsx(d1, { edit: e }, To()),
    d.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: d.map(({ guide: p, name: h }, m) => /* @__PURE__ */ l.jsx(
      c1,
      {
        name: h,
        guide: p,
        outside: !Wd(a, p),
        edit: e,
        refused: t,
        after: (g) => {
          s.current = g ? { row: `${g.axis}:${g.position}:0` } : { index: m };
        }
      },
      `${To()}:${h}`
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
function f1(e, t, n) {
  return He("guide-panel", e, /* @__PURE__ */ l.jsx(u1, { edit: t, refused: n }));
}
const Op = 6, p1 = 3, Rn = 1e-6, Os = { guide: 0, margin: 1, page: 2, layer: 3 };
function ty(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Ou({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && ty(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function zp(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Rn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Fp(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Os.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: zp([...e, ...n.map(r), ...o.map(r)]),
    centres: zp([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function ny({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: Os.page })), d = c(a), u = c(i);
  if (o)
    for (const w of qd(e))
      Wd(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: Os.guide });
  const p = r ? zw(e) : null;
  if (p) {
    for (const w of [p.left, a - p.right]) d.push({ at: w, rank: Os.margin });
    for (const w of [p.top, i - p.bottom]) u.push({ at: w, rank: Os.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), b = Math.min(i, s ? s.y + s.height : i), x = ty(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < b && w.y + w.height > g);
  return {
    x: Fp(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Fp(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function _i(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const _p = (e) => e;
function oy(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = _i(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Rn || c <= n.distance + Rn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function dd(e, t) {
  const n = e[_i(e, t - Rn, (o) => o.at)];
  return n && n.at <= t + Rn ? n.at : void 0;
}
function h1(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return dd(o, n) !== void 0 || dd(r, n) !== void 0;
}
function Bp(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = oy(s.map((p, h) => ({ value: e + p + n, lines: a[h] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => dd(a[g], e + m + p) ?? []);
    return { delta: p, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[_i(o.ends, c + r + Rn, _p) - 1], u = o.starts[_i(o.starts, c + t - r - Rn, _p)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const p = d + (u - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const ud = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function m1(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Bp(e.x, e.width, t, o.x, r), a = Bp(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: ud(s.at, a.at) };
}
function g1(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, b, x) => {
    if (g === 0 || m <= 0) return null;
    const w = g > 0 ? h + m : h, C = g > 0 ? h : h + m, S = oy((s ? [w + b, C - b] : [w + b]).map((A) => ({ value: A, lines: x.edges })), i);
    if (!S) return null;
    const k = S.edge === 0 ? S.at - w : C - S.at, N = 1 + g * k * (s ? 2 : 1) / m;
    return N * m < Math.min(1, m) ? null : { delta: k, at: S.at, distance: S.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, b = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, x = (k, N, A) => k * (A - 1) * N / h, w = c(e.x, e.width, d.x, x(d.x, e.width, b), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, b), a.y), S = w && (!C || w.distance <= C.distance + Rn) ? w : C;
    return S ? {
      dx: x(d.x, e.width, S.factor),
      dy: x(d.y, e.height, S.factor),
      marks: ud(S === w ? [S.at] : [], S === w ? [] : [S.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: p?.delta ?? o, marks: ud(u ? [u.at] : [], p ? [p.at] : []) };
}
function v1(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Rn || Math.abs(r + s - o) <= Rn;
  });
}
const fd = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function y1(e) {
  return e.map((t) => ({
    item: t,
    text: fd(t.label),
    extra: fd(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Vp(e, t) {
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
function b1(e, t, n = 60) {
  const o = fd(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Vp(a, d), 4 + Vp(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function w1(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function x1() {
  return /* @__PURE__ */ l.jsxs(pe, { gap: "sm", id: "shortcut-list", children: [
    _h.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(Se, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        w1(r),
        " ",
        /* @__PURE__ */ l.jsx(_s, { size: "sm", children: Ef(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(_s, { size: "sm", children: [
        Ef("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function S1({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => y1(e), [e]), c = v.useMemo(() => b1(i, n), [i, n]);
  return v.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(pe, { gap: "sm", children: [
    /* @__PURE__ */ l.jsx(
      et,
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
          d.hint && /* @__PURE__ */ l.jsx(_s, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(J, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(Se, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(_s, { children: "↵" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx(_s, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function j1(e) {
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
      ut,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(x1, {}) : r && /* @__PURE__ */ l.jsx(S1, { commands: r, choose: (i) => {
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
const ko = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Qs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function k1(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Ud(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function C1({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && Fw(e) ? _w(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? Nf(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((p) => i(p.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = Nf(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const p = n.project;
    return Bw(p, s, () => {
      const h = r.current;
      return h && h.project === p ? Vw(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    ko(k1(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Ya({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: ko(e) });
}
function E1({ layer: e, finish: t }) {
  const n = v.useRef(null), o = v.useRef(!1);
  v.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    et,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Qs(e),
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
function N1({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: p, hasChildren: h, toggleExpanded: m }) {
  const [g, b] = v.useState(!1), [x, w] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const S = s.selectedIds.includes(e.id), k = !r && Us(e), N = r || !!Ni(e), A = !r && !e.protected && !e.readOnly, $ = (L, M) => {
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
        L.preventDefault(), $(L.clientX, L.clientY);
      },
      onPointerDown: (L) => {
        if (L.pointerType !== "touch" || !a.contextMenu) return;
        T();
        const M = L.clientX, H = L.clientY;
        C.current = { x: M, y: H, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), $(M, H);
        }, 450) };
      },
      onPointerMove: (L) => {
        C.current && Math.hypot(L.clientX - C.current.x, L.clientY - C.current.y) > 8 && T();
      },
      onPointerUp: T,
      onPointerCancel: T,
      onDragStart: (L) => {
        L.dataTransfer.setData("text/plain", e.id), b(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        b(!1), w(!1), a.dragEnds?.();
      },
      onDragOver: (L) => {
        L.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: (L) => {
        L.preventDefault(), w(!1);
        const M = L.dataTransfer.getData("text/plain");
        if (!M || M === e.id || !s.document) return;
        const H = Le(Me(s.document)), O = n ? H.find((q) => q.layer.id === n)?.layer : null, F = (O?.type === "group" ? O.children ?? [] : Me(s.document)).filter((q) => q.id !== M).findIndex((q) => q.id === e.id) + 1;
        a.reorder(M, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: F } : { at: "root", index: F });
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
            children: ko(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(C1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(E1, { layer: e, finish: (L) => {
          u(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ l.jsx(
          J,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Ni(e) ?? f("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), k && d();
            },
            children: Qs(e)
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
            children: ko(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Ya, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Ya, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Ya, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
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
            children: ko(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Ya, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function P1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Me(e.document) : [], i = v.useMemo(() => {
    const p = e.query.trim().toLowerCase(), h = (b) => Qs(b).toLowerCase().includes(p) || b.type === "group" && (b.children ?? []).some(h), m = (b, x) => {
      const w = b.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (b, x, w, C) => [...b].reverse().filter((S) => !p || h(S)).map((S) => ({
      value: S.id,
      label: Qs(S),
      layer: S,
      parent: x,
      guarded: w,
      offset: C,
      ...S.type === "group" ? { children: g(S.children ?? [], S.id, w || !Us(S), m(S, C)) } : {}
    }));
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const p = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        p.set(g.value, g), g.children && h(g.children);
    };
    return h(i), p;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((p) => [p, r[p] ?? !0])), [c, r]), u = mv({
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
    Wl,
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
        if (m && (p.key === "F2" && (p.preventDefault(), p.stopPropagation(), !m.guarded && Us(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (p.key === "Enter" || p.key === " ") && (p.preventDefault(), p.stopPropagation(), t.select(m.value, p.shiftKey || p.ctrlKey || p.metaKey)), p.key === "F10" && p.shiftKey)) {
          p.preventDefault(), p.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: p, level: h, elementProps: m, expanded: g, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: C, offset: S } = p;
        return /* @__PURE__ */ l.jsx(
          N1,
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
            hasChildren: b,
            toggleExpanded: () => u.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: ko(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function T1({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = To(), s = v.useMemo(() => Hv(r), [r]), a = new Map(e.document ? Le(Me(e.document)).map(({ layer: i }) => [i.id, Qs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, p = Fu({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, b = g ? `${p} · ${g}` : p, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [_u(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: b, children: p }),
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
function M1({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Le(Me(e.document)) : [], s = r.filter((p) => e.selectedIds.includes(p.layer.id)), a = s.length > 0 && s.every((p) => {
    if (!Us(p.layer)) return !1;
    let h = p.parent;
    for (; h; ) {
      const m = r.find((g) => g.layer.id === h);
      if (!m || !Us(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = v.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, u = (p) => {
    (p === "properties" || p === "layers" || p === "history" || p === "activity") && (o(p), t.showDock(p));
  };
  return /* @__PURE__ */ l.jsxs(
    xt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(xt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(pe, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: Hp(e.document),
              placeholder: f(Hp(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (p) => t.setQuery(p.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(P1, { snapshot: e, commands: t }),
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
                    leftSection: ko("ph-stack"),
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
                    leftSection: ko("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (p) => t.presses.click(p.nativeEvent),
                    children: f("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(T1, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(qv, { scope: "project" }) })
      ]
    }
  );
}
function Hp(e) {
  return !e || Me(e).length === 0;
}
function R1(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(M1, { snapshot: a, commands: n });
  }
  const s = He("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function ry(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function I1(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = ry(r);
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
function A1(e, t) {
  const n = ry(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let pd = [], Bi = null, sy = null;
function ay(e) {
  Bi !== e && (Bi = e, sy = null);
}
function L1({ choose: e }) {
  const t = sy ??= Bi ? I1(Bi) : [];
  return /* @__PURE__ */ l.jsx(Ln.Autosize, { mah: 144, children: [["recent", pd], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(pe, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(Se, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      fr,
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
let iy = null;
function qp(e) {
  iy = e;
}
let ly = null;
function Wp(e) {
  ly = e;
}
const _n = /* @__PURE__ */ new Map(), hi = /* @__PURE__ */ new Set();
function D1() {
  _n.clear(), hi.clear();
}
function $1(e, t) {
  try {
    return cy(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function O1(e, t) {
  const n = _n.get(e);
  return n?.sent && (Rr(t) !== n.from || $1(n.json, t)) && _n.delete(e), _n.get(e) ?? null;
}
const Up = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Rr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Vi(e) {
  return Array.isArray(e) ? `[${e.map(Vi).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Vi(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function cy(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Vi(e) === Vi(t);
}
function dy({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const u = typeof n == "string" ? n : "#000000", [p] = v.useState(() => c ? null : O1(e, n)), [h, m] = v.useState(!p && !(hi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [g, b] = v.useState(i ?? u), [x, w] = v.useState(p?.json ?? Rr(n)), [C, S] = v.useState(i !== void 0 || p !== null), [k, N] = v.useState(p && !p.sent && p.from !== Rr(n) ? f("paint.jsonOlder") : ""), [A, $] = v.useState(r && ly === e), [T, L] = v.useState(!1), [M, H] = v.useState(iy !== `${e}-solid`), O = v.useRef(!1), _ = v.useRef(!1);
  v.useEffect(() => {
    const E = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", E, !0), () => window.removeEventListener("pointerdown", E, !0);
  }, []), v.useEffect(() => {
    c?.(h === "solid" && !Up.test(g.trim()) ? g : void 0);
  }, [h, g]);
  function F(E) {
    let P = E.trim();
    if (!Up.test(P)) {
      S(!0);
      return;
    }
    S(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), N(""), O.current && (O.current = !1, pd = A1(pd, P), a(P));
  }
  function q() {
    let E;
    try {
      E = JSON.parse(x);
    } catch {
      N(f("paint.jsonSyntaxError"));
      return;
    }
    if (!E || typeof E != "object" || Array.isArray(E) || !("kind" in E)) {
      N(f("paint.jsonObjectError"));
      return;
    }
    N("");
    const P = E;
    S(!1);
    const D = _n.get(e);
    D && Object.assign(D, { sent: !0, from: Rr(n) }), a(P);
  }
  const z = /* @__PURE__ */ l.jsxs(pe, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": C || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ao,
      {
        "aria-label": t,
        value: h,
        onChange: (E) => {
          E === "solid" && _n.delete(e), E === "json" ? hi.add(e) : hi.delete(e), m(E);
        },
        data: [
          { value: "solid", label: f("paint.solid") },
          { value: "json", label: f("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    h === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(Se, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          Sa,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: g,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: M,
            onPointerDown: () => H(!0),
            disabled: s,
            onChange: (E) => {
              O.current = !0, b(E);
            },
            onChangeEnd: (E) => {
              _.current || F(E);
            },
            onKeyDown: (E) => {
              _.current = E.key !== "Enter", E.key === "Enter" && !E.nativeEvent.isComposing && F(E.currentTarget.value);
            },
            onPaste: () => {
              _.current = !0;
            },
            onBlur: (E) => F(E.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              bn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": T,
                "data-swatches-trigger": e,
                "aria-label": f("paint.swatches"),
                title: f("paint.swatches"),
                onClick: () => L(!T),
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
      T && !s && /* @__PURE__ */ l.jsx(L1, { choose: (E) => {
        O.current = !0, b(E), F(E), L(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Qo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (E) => {
            w(E.currentTarget.value);
            const P = E.currentTarget.value, D = P !== Rr(n);
            S(D), D && !c ? _n.set(e, { json: P, from: _n.get(e)?.from ?? Rr(n), sent: !1 }) : _n.delete(e);
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: k || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ne, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: q, children: f("paint.applyJson") }),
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
    k ? /* @__PURE__ */ l.jsx(J, { size: "xs", c: "red", role: "alert", children: k }) : null
  ] });
  if (!r) return z;
  const R = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Kt,
    {
      id: e,
      opened: A,
      onChange: $,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ l.jsx(Kt.Target, { children: /* @__PURE__ */ l.jsx(
          bn,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": A,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": C || void 0,
            onClick: () => $((E) => !E),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: R })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Kt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: z })
      ]
    }
  );
}
let z1 = 0;
function uy(e, t) {
  return He(`paint-${++z1}`, e, /* @__PURE__ */ l.jsx(dy, { ...t }));
}
let fy = 0;
function Kl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function py(e) {
  const t = e.runs.every(md) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++fy, raw: structuredClone(n), legacy: !t || !md(n) })), error: "", pending: !1 };
}
function hd(e = "") {
  return { key: ++fy, raw: { text: e } };
}
function mi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function md(e) {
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
  return !(n != null && !F1(n));
}
function F1(e) {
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
function _1(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Lc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Kp(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Ir(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function B1(e, t) {
  if (!Ir(e) || !Ir(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Lc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = Kp(e.stops), s = Kp(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Ir(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Lc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Ir(e.center)) {
    const r = Lc(e.center, ["x", "y"]);
    Ir(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function gd(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function V1(e) {
  if (!gd(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(mi) && t.every(md)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
function H1(e) {
  Ae();
  const [, t] = v.useState(0), n = v.useRef(null), o = Kl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => t((g) => g + 1), i = (g) => requestAnimationFrame(() => {
    (n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((x) => x.dataset.runsIdentity === o))?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(py(e.capture)), i("#runs-add");
  }, u = (g, b, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    mi(w) && (w.raw = _1(w.raw, b, x), r.error = "", c(r));
  };
  async function p() {
    if (!r || s || !gd(r)) return;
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
  function m(g, b, x, w, C) {
    const S = g[x], k = S != null, N = `run-${r.rows[b].key}-${x}`, A = `${f("runs.row", { number: b + 1 })}: ${f(w)}`;
    return /* @__PURE__ */ l.jsxs(pe, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Fr,
        {
          "aria-label": `${A}: ${f("runs.mode")}`,
          label: f(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: ($) => u(b, x, $ === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(rE, { host: e.fonts, label: A, value: String(k ? S : C), disabled: s || !k, onCommit: ($) => u(b, x, $) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Fr,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          value: String(k ? S : C),
          disabled: s || !k,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: ($) => u(b, x, $)
        }
      ) : /* @__PURE__ */ l.jsx(
        et,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? S : C),
          disabled: s || !k,
          onChange: ($) => {
            const T = $.currentTarget.value;
            u(b, x, T === "" ? "" : Number(T));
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
      /* @__PURE__ */ l.jsx(St, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(St.Tbody, { children: r.rows.map((g, b) => /* @__PURE__ */ l.jsx(St.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(St.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(pe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(Se, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: f("runs.row", { number: b + 1 }) }),
          /* @__PURE__ */ l.jsxs(Se, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              ne,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(w)}: ${b + 1}`,
                "data-run-move": x,
                disabled: s || b + x < 0 || b + x >= r.rows.length,
                onClick: () => {
                  [r.rows[b], r.rows[b + x]] = [r.rows[b + x], r.rows[b]], c(r), i(`[data-run-row="${g.key}"] textarea`);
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
                "aria-label": `${f("runs.delete")}: ${b + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(b, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(b, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: f("runs.delete")
              }
            )
          ] })
        ] }),
        mi(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Qo,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${b + 1}`,
              label: f("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => u(b, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Un, { cols: 2, spacing: "xs", children: [
            m(g.raw, b, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, b, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, b, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, b, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, b, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Fr,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${b + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (x) => u(b, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            dy,
            {
              id: `run-${g.key}-paint`,
              label: `${f("properties.colour")}: ${b + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => u(b, "color", B1(r.rows[b].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Qo, { "aria-label": `${f("runs.raw")}: ${b + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = hd(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((g) => !mi(g)) && /* @__PURE__ */ l.jsx(ne, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = hd(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ne, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(Se, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-apply", size: "xs", disabled: s || !gd(r), loading: r.pending, onClick: () => {
          p();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ne, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: f("runs.edit") })
  ] }) });
}
let q1 = 0;
function W1(e, t) {
  return He(`text-runs-${++q1}`, e, /* @__PURE__ */ l.jsx(H1, { ...t }));
}
function U1({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
      Ro,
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
      Ro,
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
        Rl,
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
let K1 = 0;
function G1(e, t) {
  return He(
    `canvas-image-${++K1}`,
    e,
    /* @__PURE__ */ l.jsx(U1, { ...t })
  );
}
const Y1 = [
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
function X1({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    Io.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Un, { cols: 3, className: "canvas-size-anchor-grid", children: Y1.map((o) => /* @__PURE__ */ l.jsx(
        Io,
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
function J1(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, u] = v.useState(n);
    return v.useEffect(() => (r = (p, h) => {
      c(p), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(X1, { value: i, disabled: d, onChange: o });
  }
  const a = He("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function Z1(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function Q1(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), p = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(Z1(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (p(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const _r = (e) => typeof e == "function" ? e() : e;
function eN(e) {
  Ae();
  const t = _r(e.label), n = e.title === void 0 ? void 0 : _r(e.title), o = v.useRef(!1), r = v.useRef(null), s = v.useRef(null);
  v.useEffect(() => () => s.current?.(), []);
  const a = (u) => {
    o.current = !1, e.onCommit(u);
  }, i = (u) => {
    o.current && a(u);
  }, c = (u) => {
    o.current = !0, u.nativeEvent.type === "change" && i(u.currentTarget.value);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Ro,
      {
        ref: (u) => {
          u && e.onMount?.(u);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((u) => ({ value: u.value, label: _r(u.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (u) => a(u.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      Qo,
      {
        ref: (u) => {
          u && e.onMount?.(u);
        },
        id: e.id,
        "data-inspector-field": !0,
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
        onChange: c,
        onBlur: (u) => i(u.currentTarget.value),
        onKeyDown: (u) => {
          u.key !== "Enter" || !(u.ctrlKey || u.metaKey) || (u.preventDefault(), i(u.currentTarget.value));
        }
      }
    );
  const d = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: f("properties.scrub"),
      onPointerDown: (u) => {
        !r.current || !e.scrub || (s.current?.(), s.current = Q1(u.nativeEvent, u.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    et,
    {
      ref: (u) => {
        r.current = u, u && e.onMount?.(u);
      },
      id: e.id,
      "data-inspector-field": !0,
      label: d,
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
      onChange: c,
      onBlur: (u) => i(u.currentTarget.value),
      onKeyDown: (u) => {
        u.key === "Enter" && (u.preventDefault(), i(u.currentTarget.value));
      }
    }
  );
}
function tN(e) {
  Ae();
  const t = _r(e.label), n = e.title === void 0 ? void 0 : _r(e.title), o = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(pr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Vu = 0;
function nN(e) {
  Ae();
  const [t, n] = v.useState(e.checked);
  return v.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    jn,
    {
      id: e.id,
      label: _r(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function Vs(e, t) {
  return He(`inspector-checkbox-${++Vu}`, e, /* @__PURE__ */ l.jsx(nN, { ...t }));
}
function Dt(e, t) {
  return He(`inspector-field-${++Vu}`, e, /* @__PURE__ */ l.jsx(eN, { ...t }));
}
function pt(e, t) {
  return He(`inspector-button-${++Vu}`, e, /* @__PURE__ */ l.jsx(tN, { ...t }));
}
const Gp = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Yp({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Gp[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Gp.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function oN(e) {
  Ae();
  const [t, n] = v.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    Kt,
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
        /* @__PURE__ */ l.jsx(Kt.Target, { children: /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx(Kt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(Ln.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Un, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Bh : Bs).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              tn,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(Yp, { blend: r }) : /* @__PURE__ */ l.jsx(Yp, { effect: r }),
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
let rN = 0;
function hy(e, t) {
  const n = document.createElement("div");
  return e.append(n), He(`appearance-${++rN}`, n, /* @__PURE__ */ l.jsx(oN, { ...t }));
}
function sN({ state: e, onClose: t }) {
  Ae(), v.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = v.useRef(null);
  return v.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    tn,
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
      children: /* @__PURE__ */ l.jsx(pe, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(Ml, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
function aN(e) {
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
    }), []), /* @__PURE__ */ l.jsx(sN, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const mo = 200, my = "assemblash-home-v1";
function iN() {
  try {
    const e = JSON.parse(localStorage.getItem(my) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Hu(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class lN {
  state = {
    visible: !1,
    ...iN(),
    query: "",
    limit: mo,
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
    const n = t?.projects.some((o) => qc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: mo }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(my, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + mo }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === mo || t.projects.length < mo + 1);
    try {
      const d = c ? t : await pl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Hu(d), p = d.projects.length > i;
      if (u === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => qc(m) === null) : this.state.legacy;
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
class gy {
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
        const o = Pi(t.source, n.signal).then((r) => {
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
const rt = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function cN(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function dN({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = Hw(), a = (i) => i === null ? f("home.unavailable") : ge(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: f("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          rt("robot"),
          f("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          rt("text-aa"),
          f("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          rt("arrows-clockwise"),
          f("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: cN(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-copy", type: "button", variant: "default", leftSection: rt("copy"), onClick: e.copyConfig, children: f("home.copy") }),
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
            leftSection: rt("download-simple"),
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
function uN({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: pE.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Mn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : rt("sliders-horizontal") }),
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
const fN = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: p, documentId: h } = t, m = t.name || a, g = u == null ? null : new Date(u), b = s && m !== a ? `${m} (${a})` : m, x = v.useRef(null), [w, C] = v.useState(!1), [S, k] = v.useState(!1);
  v.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [N, A] = v.useState(!1), $ = f("home.actions", { name: b }), T = qc(t);
  v.useLayoutEffect(() => {
    if (x.current && T) return o.watch(x.current, a, T);
  }, [o, T, a, h, p, u, i, c]);
  const L = () => n.duplicate(a, t.name ?? null), M = () => n.export(a), H = () => n.open(a), O = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    bn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: $,
      "aria-label": $,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => C(!0),
      onKeyDown: (F) => {
        F.key === "ArrowDown" && !S && (F.preventDefault(), F.currentTarget.click());
      },
      children: rt("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (F) => A(F.pointerType === "mouse"),
      onPointerLeave: () => A(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Mn, { type: "button", className: "home-open", title: b, "aria-label": f("home.open", { name: b }), onClick: H, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            rt("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: b }),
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
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(bn.Group, { "aria-label": $, children: [
          ["open", "folder-open", f("projects.openLabel"), H],
          ["duplicate", "copy", f("home.duplicate"), L],
          ["export", "export", f("export.openButton"), M],
          ["delete", "trash", f("common.delete"), O]
        ].map(([F, q, z, R]) => /* @__PURE__ */ l.jsx(
          bn,
          {
            "data-home-quick": F,
            type: "button",
            tabIndex: -1,
            title: z,
            "aria-label": z,
            variant: "default",
            size: 32,
            onClick: R,
            children: rt(q)
          },
          F
        )) }) }),
        t.isTemplate && /* @__PURE__ */ l.jsx(
          ne,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: L,
            leftSection: rt("copy"),
            children: f("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(zn, { position: "bottom-end", shadow: "md", opened: S, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(zn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(zn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "open", leftSection: rt("folder-open"), onClick: H, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "duplicate", leftSection: rt("copy"), onClick: L, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "rename", leftSection: rt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "export", leftSection: rt("export"), onClick: M, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(zn.Divider, {}),
            /* @__PURE__ */ l.jsx(zn.Item, { "data-home-action": "delete", leftSection: rt("trash"), color: "red", onClick: O, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function pN({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: p, error: h, legacy: m } = r, g = v.useRef(!0), b = To(), x = v.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), w = v.useMemo(() => {
    const N = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const $ of d?.projects ?? []) {
      const T = $.name || $.id;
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
        /* @__PURE__ */ l.jsx(wE, {}),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: rt("plus"),
            onClick: () => t.create(null),
            children: f("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(uN, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: f("home.projects") }),
          /* @__PURE__ */ l.jsx(
            et,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: rt("magnifying-glass"),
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
                leftSection: rt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: f("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Ro,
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
          rt(k ? "magnifying-glass" : "folder-open"),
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
            rt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: A })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            fN,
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
      /* @__PURE__ */ l.jsx(dN, { host: t, first: S })
    ] })
  ] });
}
function hN(e) {
  He("studio-home", e.root, /* @__PURE__ */ l.jsx(pN, { ...e }));
}
function Xp(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function mN(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = Xp(e, n, o), s = (p) => {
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
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = Xp(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function vy(e, t, n) {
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
function gN(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, p) => p !== null && u.index >= p.first && u.index <= p.last, c = [...e.pages].sort((u, p) => a(u) - a(p) || u.slot.index - p.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: p, shown: h } = u, m = i(p, n.visible);
    if (!m && !i(p, n.near)) continue;
    const g = Tv(u, r), b = { pageId: u.pageId, scale: g, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(b);
      continue;
    }
    if (!m) {
      (!x || h.scale !== g) && d[3].push(b);
      continue;
    }
    if (x || d[0].push(b), e.regions && Mv(g, r)) {
      const w = vy(u, p, t), C = w && Iv(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(b);
  }
  return d.flat();
}
const vN = 2;
class yN {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= vN) break;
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
const ea = [500, 1e3, 2e3, 4e3, 8e3], bN = 100;
class wN {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (ea[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= bN) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > ea.length ? null : n.at : 0;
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
const xN = 64 * 1024 * 1024;
class SN {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? xN, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const jN = 132, kN = 96;
function Xa(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Ms(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Ja(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class gn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new yN({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Xa("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new SN();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new wN();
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
    Ms(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Ja(this.add, (t.width - a) / 2, t.stack.addY, a);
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
    const r = mN(o, t.rect);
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
    return t.name === null || t.slot.width >= jN;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Xa("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Xa("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const p = t.index < s - 1 ? Xa("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== a && (t.name.textContent = a), Ja(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Ms(t.duplicate, this.host.text("duplicate", s)), Ms(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Ms(t.insert, this.host.text("insert", s)), Ja(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Ms(t.ghost, this.host.text("show", s)), Ja(t.ghost, n.x, n.y, n.width, n.height));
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
      const m = this.store.content(h), g = (b) => b !== null && b.content === m;
      s.push({
        pageId: u.pageId,
        width: p.width,
        height: p.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: g(u.base),
          sharp: (b, x) => g(u.region) && Math.abs(u.region.scale - b.scale) <= b.scale * 1e-9 && Av(u.region.region, x, p, 0.5 / b.scale)
        }
      }), u.region && !n.moving && !vy(p, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = gN({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: kN
    }), c = [], d = Date.now();
    for (const u of i) {
      const p = a.get(u.pageId), h = gn.key(r, u.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: g, scale: b } = u, x = [h, m, b, ...g ? [g.x, g.y, g.w, g.h] : []].join(`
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
              S = await this.host.fetch(r, p, b, g, C);
            } catch (N) {
              if (C.aborted) return;
              const A = this.retries.failed(x, h, Date.now(), this.host.refused(N));
              A !== null && this.lookAgain(A);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, S.revision);
            S.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(u.pageId, h, k, g, S.blob, C) : this.store.put(h, k, b, S.blob) !== null && this.arrived(u.pageId, h));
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
const CN = {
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
}, EN = {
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
function NN({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = Ls(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = CN[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    $e,
    {
      value: r,
      onChange: (c) => {
        s(c), hs(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs($e.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(Se, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${EN[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(J, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let PN = 0;
function TN(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++PN}`, a = He(
    s,
    o,
    /* @__PURE__ */ l.jsx(NN, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const MN = il().catch((e) => ({ error: e })), RN = Vh().catch(() => null), IN = qw();
function qu(e) {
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
let y = qu(null);
function Wu(e) {
  return {
    state: qu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ue = new GE(), Rt = new fE(), Qr = /* @__PURE__ */ new Map(), Kn = [];
let vd = 0;
Rt.onSettled = (e) => {
  !e.ok && !e.superseded && vd++, Kn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Kn.length > 50 && Kn.shift(), xy();
};
function yd(e, t) {
  Jw(e, t);
}
let bd = !1, ta = !1, yy = 0, by = 0;
function wy() {
  ta = !0, by = yy;
}
let Za = null;
Rt.onActiveChange = (e, t) => {
  e && !bd && (ta = !1, t || (Za = Pf() === "error" ? Tf() : null)), bd = e, !t && (e ? (ta || Ww("info"), yd("ph-circle-notch", "save.working")) : Pf() !== "error" && (Za !== null && Tf() === Za && he(""), Za = null, yd("ph-check-circle", "save.allChangesSaved")));
};
function AN() {
  for (let e = Kn.length - 1; e >= 0; e--) {
    const t = Kn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  xy();
}
const LN = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Kn;
function xy() {
  if (!LN) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Kn[Kn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Rt.size}, records ${Kn.length}` : "no interactions yet";
}
const Uu = "#3366cc";
function DN(e) {
  return typeof e == "string" ? e : null;
}
const Sy = "#111111", jy = 2, $N = ["rect", "ellipse"];
function ON(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Jp(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Zp(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function zN(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Vt = null, Ku = 0, jt = null, Wo = [], wn = null, na = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Qp(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const ht = OE(), Uo = j1(Z("command-palette-root"));
let oa = "", yn = null, es = "layers", Er = null;
const FN = R1(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: oa,
  history: yn,
  dock: es
}, {
  setQuery(e) {
    oa = e, At();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], At(), dt(), ot(), window.matchMedia("(max-width: 720px)").matches && Yu()?.type !== "text" && Dn(!1);
  },
  toggleVisibility(e) {
    const t = y.document && Le(Me(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && Le(Me(y.document)).find((n) => n.layer.id === e)?.layer;
    t && ye(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    to("rename", [e]);
  },
  rename(e, t) {
    no(Ot.get("rename") ?? null, () => {
      ye("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = y.document;
    Er = e && to("drag", Le(Me(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Er && rn.delete(Er), Er = null;
  },
  reorder(e, t, n) {
    const o = Er;
    if (Er = null, !o) return;
    rn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    no(r, () => {
      ye("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => ts.down(e),
    click: (e) => ts.click(e)
  },
  undo() {
    j.undo.click();
  },
  redo() {
    j.redo.click();
  },
  showDock(e) {
    Oo(e);
  },
  contextMenu(e, t, n) {
    dt(), ot(), fa(t, n);
  }
});
function ky() {
  return j.canvas.dataset.view !== "moving" && j.canvas.dataset.view !== "loading" && !y.drag && !jt && !y.editingText && !j.overlay.querySelector(".selection-marquee");
}
jx(ky);
kx(() => Rt.active);
const $t = aN(Z("context-menu-root")), j = {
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
}, ts = HC(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  jP,
  () => {
    Jl(), At();
  }
), Hi = VC(Z("selection-tools-root"), j.stageViewport, Ss, ts);
Uw(
  j.statusChromeRoot,
  (e) => {
    Ay(e);
  },
  (e) => {
    Hh(Ry, e), Yh(null);
  }
);
Kw(Z("agents-indicator-root"));
const $o = ZE({
  openProject: (e) => sl(e),
  search: () => {
    Ve("search", async () => {
      await lc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Xt(), Ve("open page set", () => qP(e), "read");
  },
  openChanged: (e) => {
    const t = j.projectMenu.parentElement, n = j.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), j.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && j.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
j.projectAdd.addEventListener("click", () => $o.setOpen());
j.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !j.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), $o.setOpen(!1), j.projectAdd.focus());
});
j.projectMenu.addEventListener("focusout", (e) => {
  if (!j.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || j.projectMenu.contains(t) || j.projectAdd.contains(t) || $o.setOpen(!1);
});
const _N = SE(), yo = kE(), Cy = RE();
function Ea(e, t, n, o) {
  _N.request(e, t, n, o);
}
function he(e, t = "info") {
  Gw(e, t);
}
const bo = { families: [], faces: [] };
let gi = null;
const fo = /* @__PURE__ */ new Map();
let eh = "";
async function Ve(e, t, n = "write") {
  await Rt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    run: async () => {
      const o = at();
      try {
        await t();
      } catch (r) {
        const s = r instanceof hl;
        throw o && Ue(o) && (s || r instanceof Ne && r.code === "versionConflict") && await wt().then(() => {
          s && (r.pageRead = !0);
        }, () => {
        }), r;
      }
    },
    onError: (o) => It(e, o)
  });
}
function at() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function Ue(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function nt(e) {
  const t = st.get(e.project);
  return t ? lx(t, e.document) : dr(e.project) === e.document ? e.document : null;
}
function Ey(e) {
  if (y.project !== e) throw new Ne("editNotSent", "edit not sent", null);
}
function BN(e) {
  if (Ey(e.project), y.document && Ue(e)) return y.document;
  throw new Ne("editNotSentPage", "edit not sent", null);
}
function er(e, t, n = at(), o) {
  return n ? Ia(e, ls(n, []), t, { done: o }) : Promise.resolve(!1);
}
const VN = {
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
function ys(e) {
  const t = Ev(e);
  if (t) return t;
  const n = VN[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function Ny(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function It(e, t) {
  wy(), yd("ph-warning-circle", "save.needsAttention"), t instanceof Ne ? he(ys(t), "error") : t instanceof hf ? he(f("fonts.noneInstalled"), "error") : t instanceof Gh ? he(ey(t), "error") : t instanceof hl ? he(Ny(t), "error") : he(f("errors.unexpected", { message: String(t) }), "error");
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const Qn = n1({
  project: () => y.project,
  document: () => y.document,
  say: he,
  guard: xs,
  refresh: () => wt()
}), xn = new lN(), Hs = new gy(j.canvasEmpty), ns = uE({
  project: () => y.project,
  document: () => y.document,
  say: he,
  guard: Ve,
  refresh: () => wt(),
  fontsChanged: (e) => {
    Zw(e.families.length);
    const t = JSON.stringify(e);
    gi !== null && gi !== t && (Hs.invalidate(), Yo.invalidate()), gi = t, bo.families = [...e.families], bo.faces = [...e.faces], ot();
  }
}, Z("fonts-mantine-mount")), HN = ns.reload().catch(() => {
  gi = "";
}), Py = DC({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = ue.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: he,
  // An export writes a file and does not change the project.
  guard: (e, t) => Ve(e, t, "read")
}), Ty = mE({
  create: async (e, t, n, o) => {
    let r = !1;
    return await Ve("create", async () => {
      gf() && (await ex(e, t, n, o, e), r = !0, await Ub(e) && he(f("projects.created", { id: e })));
    }), r;
  }
}), wd = Qk({ say: he });
hN({
  root: j.canvasEmpty,
  model: xn,
  thumbnails: Hs,
  host: {
    create: (e) => Ty.open(e),
    open: sl,
    duplicate: vf,
    rename: Gb,
    remove: Yb,
    export: (e) => {
      Ve("export project", async () => {
        await Oa(e), ue.active?.id === e && y.project === e && y.document && Py.open();
      }, "read");
    },
    fonts: () => {
      Ve("fonts", () => ar(), "read");
    },
    agents: () => {
      wd.open();
    },
    copyConfig: () => {
      wd.copyConfig();
    }
  }
});
j.agents.addEventListener("click", () => {
  ht.isOpen() && ht.close();
}, { capture: !0 });
const My = "assemblash-follow-v1";
function ra() {
  return Uh(My) !== "off";
}
function qN(e = "settings-agents") {
  j.settingFollow.checked = ra();
  const t = To(), n = t === "pseudo" ? "en" : t;
  j.settingLanguage.value = n, ht.open(e, { follow: ra(), language: n });
}
j.settings.addEventListener("click", () => qN());
j.settingLanguage.value = To();
j.settingLanguage.addEventListener("change", () => {
  f0(j.settingLanguage.value);
});
c0(() => {
  yr();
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
  e && (j.canvasImage.alt = f("canvas.previewAlt", { name: e })), y.document && (j.version.textContent = ge(Re(y.document)), Yd(
    `${ge(Math.round(y.document.canvas.width))} × ${ge(Math.round(y.document.canvas.height))}`
  ), us());
});
j.settingFollow.addEventListener("change", () => {
  Hh(My, j.settingFollow.checked ? "on" : "off"), j.settingFollow.checked && qn(!0);
});
j.settingsFontsOpen.addEventListener("click", () => {
  ht.close(), Ve("fonts", () => ar(!0), "read");
});
const Ry = "assemblash-update-banner-v1";
async function Iy() {
  let e;
  try {
    e = await zh();
  } catch {
    return;
  }
  Gu(e);
}
function Gu(e) {
  Pn.status(e), ox(e), j.settingUpdateCheck.checked = e.consent === "notify", rx(e.consent === null);
  const t = Uh(Ry), n = e.newer && !!e.latest && t !== e.latest;
  Yh(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Ay(e) {
  try {
    const t = await Qw(e);
    Gu(t), he(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    It(f("updates.saveChoiceFailed"), t), Iy();
  }
}
j.settingUpdateCheck.addEventListener("change", () => {
  Ay(j.settingUpdateCheck.checked ? "notify" : "off");
});
j.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ht.close();
});
function Sn() {
  return No?.ids ?? y.selection;
}
function Yu() {
  if (!y.document || Sn().length !== 1) return null;
  const e = Sn()[0];
  return Le(Me(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function mt() {
  if (!y.document) return [];
  const e = new Set(Sn());
  return Le(Me(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function os(e, t = !1) {
  const n = Ni(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = Le(Me(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Ni(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function yt(e) {
  return os(e) === null;
}
function xd() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Le(Me(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !yt(o.layer) || !of(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function WN(e, t) {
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
      i(), fa(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let th = null, Sd;
const Ly = "assemblash-pan-hint-v1";
function UN() {
  try {
    return window.sessionStorage.getItem(Ly) !== null;
  } catch {
    return !1;
  }
}
function KN() {
  window.clearTimeout(Sd), j.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Ly, "panned");
  } catch {
  }
}
function GN() {
  !y.project || th === y.project || UN() || (th = y.project, j.canvasHints.hidden = !1, window.clearTimeout(Sd), Sd = window.setTimeout(() => {
    j.canvasHints.hidden = !0;
  }, 5e3));
}
let vi = 0;
async function wt(e = null, t = !1) {
  const n = y.project;
  if (!n) return;
  const o = ++vi, r = await Gl(n, e);
  if (o !== vi || y.project !== n) return;
  const s = await (t ? ga : Qd)(n, r);
  o !== vi || y.project !== n || XN(n, s);
}
const st = /* @__PURE__ */ new Map(), Ht = /* @__PURE__ */ new Map();
Cx({
  wrote(e, t) {
    Ht.get(e)?.wrote(t), yo.close(e);
  },
  took: (e, t, n, o) => Ht.get(e)?.took(t, n, o),
  lostWrite: (e, t) => Ht.get(e)?.lostWrite(t),
  looksFor: (e) => Ht.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Ht.get(e)?.lost(t, n)
});
const Dy = new sx();
let sa = !1;
function nh(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Gl(e, t = null) {
  const n = Dy.start(e);
  let o;
  try {
    o = await Vd(e);
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = nh(st.get(e), r);
  n(!0) && (st.set(e, o), o?.undoStep !== void 0 && !Ht.has(e) && Ht.set(e, new EE(o, o.readAt)), Kd(e, o?.root ?? null), o && r && Mt.note(e, o.pages, r, !0));
  const a = st.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = ax(a, i ? t : dr(e) ?? Gd(e));
  return e === y.project && (r && va(e, nt({ project: e, document: r })), Wi(), qi(), r && !j.canvas.hidden && !Ct && nh(a, r) !== s && us()), c;
}
function bs(e, t = 0) {
  Gl(e).then((n) => {
    e !== y.project || !y.document || (n !== dr(e) ? Ve("follow pages", () => wt(), "background") : za && YN(e, y.document.id));
  }).catch((n) => {
    t === 0 && It("pages", n);
    const o = Zo(n) ? void 0 : ea[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && bs(e, t + 1);
    }, o);
  });
}
let oh = null;
function YN(e, t) {
  const n = st.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || oh === o || (oh = o, qn(!1, { project: e, documentId: t }));
}
function qs() {
  Mt.doubt(), y.project && st.get(y.project) && bs(y.project);
}
function Xu(e) {
  Mt.forget(e), st.delete(e), Ht.delete(e), yo.close(e), Dy.release(e), Kd(e, null), va(e, null);
}
function XN(e, t) {
  y.document && y.document.id !== t.id && (ZN(t.id), Ut?.keep(), y.drag && ua(y.drag), y.drag = null, y.selection = [], Gt());
  const n = nt({ project: e, document: t.id });
  va(e, n), Gd(e) !== n && ml(e, n), mr(t, !0), Wi();
}
const yi = /* @__PURE__ */ new Set();
function qi() {
  if (!y.project) return;
  const e = st.get(y.project), t = (n) => [...yi].some((o) => o.project === y.project && o.direction === n);
  e ? (Lr(j.undo, e.canUndo || t("redo")), Lr(j.redo, e.canRedo || t("undo"))) : yn && (Lr(j.undo, yn.position !== 0), Lr(j.redo, yn.position < yn.head));
}
function Lr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function JN(e, t) {
  const n = st.get(e) ?? null;
  st.set(t, n);
  const o = Ht.get(e);
  o && Ht.set(t, o), Kd(t, n?.root ?? null), va(t, dr(e)), ml(t, Gd(e));
}
function Co() {
  const e = y.project ? st.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function tr() {
  return y.project ? dr(y.project) ?? st.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Wi() {
  const e = y.project ? st.get(y.project) ?? null : null, t = y.project ? dr(y.project) : null;
  dx({
    index: ux(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: sa,
    open: !!(y.project && y.document)
  });
}
function Yl() {
  const e = y.project ? st.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function $y(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Zd(Yl(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Oy(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function ZN(e) {
  const t = tr();
  if (!y.document || !t || t === e || j.canvas.hidden) return;
  if (In(), Aa(), y.zoom === null || !y.pan || !Ko) {
    y.pan = null;
    return;
  }
  const n = Zd(Yl(), t, Ko, Ko.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const Mt = new gn(j.pageStack, {
  fetch: (e, t, n, o, r) => qh(
    Jo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => bs(e),
  refused: Zo,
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
    xs("show page", () => Zu(e), !1);
  },
  duplicate: (e) => {
    sa || Uy(e);
  },
  addAt: (e) => {
    sa || Wy(e > 0 ? Co()[e - 1] ?? null : null);
  },
  regions: () => rs,
  loading: () => Pa.pendingKey !== null || Bn.pendingKey !== null
});
function zy(e) {
  const t = y.document;
  if (!y.project || !t) {
    Mt.layout(null);
    return;
  }
  const n = Yl(), o = Zd(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === st.get(y.project)?.pages, s = lr().bleed ? (xx(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Mt.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ws(e = Ct !== null || Eo !== 0) {
  if (!y.document || j.canvas.hidden || !Vn) return;
  const t = Ct, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Vn.left - nr.x, y: Vn.top - nr.y, width: Cd.width, height: Cd.height };
  Fy.draw(y.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Ki * n,
    width: o.width * n,
    height: o.height * n
  }), Mt.look({ rect: o, zoom: Ki * n, density: window.devicePixelRatio || 1, moving: e }), eo.viewChanged(), y.drag?.moved && cs(y.drag);
}
const Fy = new Yw(Z("rulers"), Z("page-marks"));
function _y() {
  j.workspace.classList.toggle("show-rulers", lr().rulers);
}
_y();
Fh(() => {
  _y(), Ko && zy(Ko), ws(), aa();
});
let jd = null, Ho = null;
const wo = document.createElement("div");
wo.id = "guide-readout";
wo.setAttribute("aria-hidden", "true");
wo.hidden = !0;
document.body.append(wo);
function Ju(e) {
  return Ho && Ue(Ho.target) ? { ...e.canvas, guides: Ho.list } : e.canvas;
}
function By(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const eo = new i1({
  target: at,
  isShown: (e) => Ue(e) && !j.canvas.hidden,
  page(e) {
    const t = j.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: o } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!lr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Rf : n < o.top + Rf;
  },
  capture(e, t) {
    try {
      t ? j.canvas.setPointerCapture(e) : j.canvas.hasPointerCapture(e) && j.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    jd = e, aa();
  },
  commit(e, t) {
    const n = Vy(e, t);
    n && It("edit guides", n);
  },
  click(e) {
    const t = By(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], At(), ot(), dt());
  }
});
function Vy(e, t) {
  if (y.document && Ue(t))
    try {
      const o = Ex(e, Ju(y.document));
      Ho = { target: t, list: o };
    } catch (o) {
      if (o instanceof Gh) return o;
      throw o;
    }
  const n = Ho;
  return e.kind === "add" && !lr().guides && fl("guides"), aa(), ye("edit guides", (o) => ix(e, o.canvas), void 0, t).finally(() => {
    Ho === n && (Ho = null, aa());
  }), null;
}
function aa() {
  j.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = y.document, t = at();
  if (wo.hidden = !jd, !e || !t) return $p(null);
  const n = Ju(e), o = qd(n), r = jd, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Fy.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (wo.textContent = r.position !== null ? f("guides.readout", { position: ge(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), wo.style.left = `${r.pointer.x + 14}px`, wo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = lr();
  if (a && i) {
    const c = j.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => Wd(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", em(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (p) => eo.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        u.addEventListener(p, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          By(m, g)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      j.overlay.insertBefore(u, c);
    }
  }
  $p({ page: `${t.project}:${t.document}`, canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && eo.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function xs(e, t, n = !0) {
  const o = y.project;
  o && await Ve(e, async () => {
    Ey(o), await t(o);
  }, n ? "write" : "read");
}
const ia = /* @__PURE__ */ new Set();
function Hy(e, t, n) {
  for (const o of ia)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function qy() {
  return y.project ? { project: y.project, pages: Co() } : null;
}
let Pt = null, Ui = null;
function Na(e, t, n = qy()) {
  if (n) {
    if (ia.add(n), n.project !== y.project) return It(e, new Ne("editNotSent", "edit not sent", null));
    xs(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        sa = !0, Wi();
        const s = n.pages, a = await Nx(o, await r.change, s);
        Hy(o, s, a.pages), await wt(r.show(a)), he(r.message(a));
      } finally {
        ia.delete(n), sa = !1, Wi();
      }
    });
  }
}
function Wy(e) {
  Na("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: Ky(n, n.pageIds[0]) })
  }));
}
function Uy(e, t) {
  Na("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: Ky(n, n.pageIds[0]) })
  }), t);
}
async function Zu(e) {
  if (!y.project) return;
  await wt(e, !0);
  const n = Co();
  he(f("pages.shown", { index: n.indexOf(tr() ?? "") + 1, count: n.length }));
}
function Ky(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Gn = document.createElement("input");
Gn.type = "file";
Gn.multiple = !0;
Gn.accept = "image/png,image/jpeg,image/webp,image/gif";
Gn.hidden = !0;
document.body.append(Gn);
Gn.addEventListener("change", () => {
  const e = [...Gn.files ?? []];
  Gn.value = "";
  const t = Ui ?? Pt;
  if (Ui = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Na("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Hd(s, nt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Ge("pages.imagesAdded", a.pageIds.length)
  }), o);
});
Px({
  previous: () => sh(-1),
  next: () => sh(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Wy(tr()),
  menuOpens: () => {
    Pt && (Pt !== Ui && ia.delete(Pt.basis), Pt.content && rn.delete(Pt.content));
    const e = tr(), t = qy(), n = vr(at());
    Pt = e && t ? { page: e, basis: t, content: n } : null, t && ia.add(t), n && rn.add(n);
  },
  duplicate: () => {
    Pt && Uy(Pt.page, Pt.basis);
  },
  addImages: () => {
    Ui = Pt, Gn.click();
  },
  moveUp: () => rh(-1),
  moveDown: () => rh(1),
  remove: () => {
    Pt && QN(Pt);
  }
});
function QN({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && rn.add(o), Na("remove page", (r, s) => {
    o && rn.delete(o);
    const a = r.indexOf(e), i = st.get(s);
    if (!i || a < 0) throw new Ne("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === tr() ? Xx(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ne("versionConflict", "the page is not known", null);
    return { change: (async () => (await Jx([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => f("pages.removed") };
  }, t);
}
function rh(e) {
  if (!Pt) return;
  const { page: t, basis: n } = Pt;
  Na("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function sh(e) {
  xs("show page", async () => {
    const t = Co()[Co().indexOf(tr() ?? "") + e];
    t && await Zu(t);
  }, !1);
}
function mr(e, t = !1) {
  y.document && e.id !== y.document.id && (or(), nl?.());
  const n = Dr !== null && Re(e) === Dr.version && (Dr.revision ?? gt(e)) === gt(e), o = document.activeElement, r = la.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = ob(e);
  if (!(s && n) && !r && y.selection.length && o instanceof HTMLElement && Js(o, ca())) {
    const h = Xe === o && Xl(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && ib(Dr.from, Et(e)), e !== ah && (ah = e, Tn += 1, nm());
  const a = y.document;
  y.document = e, rf(e), eo.pageChanged(), ay(e);
  const i = a !== e && (!a || Re(a) !== Re(e) || JSON.stringify(a) !== JSON.stringify(e));
  y.project && st.get(y.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Mt.store.note(gn.key(y.project, e.id), { version: Re(e) }, i && a?.id === e.id), ue.active && i && (ue.active.record.thumbnailRevision++, dn()), Xh(y.project, e);
  const c = new Set(Le(Me(e)).map(({ layer: h }) => h.id));
  y.selection.every((h) => c.has(h)) || (y.selection = y.selection.filter((h) => c.has(h))), j.version.textContent = ge(Re(e)), j.canvasEmpty.hidden = !0, j.canvas.hidden = !1, j.canvasControlsRoot.hidden = !1, Ad && (Ad = !1, Lo(!0, !1)), GN(), Yd(
    `${ge(Math.round(e.canvas.width))} × ${ge(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [];
  const { drag: d } = y;
  (wn !== null || d && i) && Re(e) !== wn && (Gt(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const u = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, p = u !== Ed;
  Ed = u, oP(e), us(), ef(), p ? oo() : tf(), At(), dt(), gb(), Ut?.form.isConnected && !y.selection.length && Ut.target.project === y.project && Ut.target.document === e.id ? Ut.follow(e) : ot(s), Gy(t);
}
function Gy(e = !1) {
  !e && y.project && st.get(y.project) && bs(y.project), eP().catch((t) => It("presets", t)), xP().catch((t) => It("history", t));
}
let kd = 0;
async function eP() {
  if (!y.project) return;
  const e = ++kd, t = await hx(y.project);
  e === kd && (y.presets = t);
}
const tP = 110, Yy = 96, nP = 96;
let Ct = null, Yn = 0, Eo = 0, Ki = 1, nr = { x: 0, y: 0 }, Qu = null, Cd = { width: 0, height: 0 }, Ko = null, Vn = null, Ed = null;
function vn() {
  j.canvas.dataset.view = Ct !== null || Eo !== 0 ? "moving" : Pa.pendingKey !== null || Bn.pendingKey !== null ? "loading" : "settled";
}
function Xy() {
  vn(), Mt.pump();
}
const Pa = new Pv({ onIdle: Xy }), Bn = new Pv({ onIdle: Xy });
let Rs = 0, Gi = null, Tn = 0, ah = null, rs = !1, ih = null, zs = null, Xn = null, Go = null, bi = null;
async function Jy() {
  await Promise.all([Pa.idle(), Bn.idle(), Mt.idle()]);
}
function oP(e) {
  if (!y.project) return;
  const t = gn.key(y.project, e.id);
  if (bi === t) return;
  const n = bi !== null;
  if (bi = t, !n) return;
  ss(), Yi(null), Xn = null;
  const o = Mt.held(y.project, e.id, gr());
  o && (Yi(o.url), Xn = { project: y.project, revision: Tn, scale: o.scale });
}
function Yi(e) {
  const t = j.canvasImage.src;
  e === null ? j.canvasImage.removeAttribute("src") : j.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Mt.store.owns(t) && URL.revokeObjectURL(t);
}
function ef(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Re(y.document), o = Tn, r = gr(), s = Yl().length > 1 ? gn.key(t, y.document.id) : null, a = s === null ? null : Mt.store.content(s);
  Gi = r, Rs += 1;
  const i = Rs;
  Pa.request(`${t}
${n}
${r}
${Rs}`, async (c) => {
    let d;
    try {
      d = await qh(Jo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || Jh(g)) return;
      e === 0 && It("preview", g);
      const b = Zo(g) ? void 0 : ea[e];
      if (b === void 0) {
        Rs === i && !Zo(g) && (Gi = null);
        return;
      }
      window.setTimeout(() => {
        Rs === i && y.project === t && Tn === o && ef(e + 1);
      }, b);
      return;
    }
    const u = y.document;
    if (c.aborted || y.project !== t || !u || Tn !== o)
      return;
    const { blob: p, revision: h } = d, m = s !== null && a !== null ? Mt.store.answered(s, a, h) : null;
    Yi((s !== null && m !== null ? Mt.store.put(s, m, r, p) : null) ?? URL.createObjectURL(p)), Xn = { project: t, revision: o, scale: r }, !y.drag && (wn === null || n >= wn) && Gt(), j.canvasImage.dataset.previewName = u.name ?? t, j.canvasImage.alt = f("canvas.previewAlt", { name: u.name ?? t }), Go && !Qy() && ss(), eb(), AN();
  }), vn();
}
function rP() {
  !y.document || gr() === Gi || ef();
}
function Ss() {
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
function Ta(e = Ss()) {
  if (!y.document) return 1;
  const t = Math.max(1, j.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, j.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Ma() {
  return y.zoom ?? Ta();
}
function gr() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Tv(y.document.canvas, Ma() * e);
}
function Zy() {
  return Ki * (window.devicePixelRatio || 1);
}
function Qy() {
  return !rs || !y.document || j.canvas.hidden ? !1 : Mv(gr(), Zy());
}
function ss() {
  const e = Go;
  Go = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function eb() {
  const e = Go;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Tn, n = Xn !== null && Xn.project === e.project && Xn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function lh() {
  rs && (rs = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ss());
}
function tf() {
  if (!y.project || !y.document || j.canvas.hidden || !Qy()) {
    Bn.cancel();
    const u = y.document ? gr() : 0;
    (!rs || !y.document || j.canvas.hidden || Xn !== null && Xn.scale >= u) && ss(), vn();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Re(y.document), o = Tn, r = window.devicePixelRatio || 1, s = Zy(), a = Rv(t, df(j.canvas), rr()), i = a && Iv(t, a, s, Math.round(nP * r));
  if (!a || !i) {
    Bn.cancel(), ss(), vn();
    return;
  }
  const c = Go;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Av(c.region, a, t, 0.5 / i.scale)) {
    Bn.cancel(), vn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === ih) {
    Bn.cancel(), vn();
    return;
  }
  Bn.request(d, async (u) => {
    let p;
    try {
      const w = await ul(
        Jo(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = ZC(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !Sp(C, i.pixels)) {
        lh();
        return;
      }
      p = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || Jh(w)) return;
      w instanceof Ne && w.code === "previewTooLarge" ? ih = d : Zo(w) ? It("preview", w) : sP(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = p;
    const m = await h.decode().then(() => !0, () => !1), g = u.aborted || y.project !== e || !y.document || Tn !== o, b = m && Sp({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !b && lh(), g || !b) {
      URL.revokeObjectURL(p);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = Go;
    Go = { project: e, revision: o, region: i, url: p, image: h }, zs = null, eb(), j.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), vn();
}
function sP(e, t) {
  const n = { key: e, count: zs?.key === e ? zs.count + 1 : 1 };
  n.count === 1 && It("preview", t);
  const o = ea[n.count - 1];
  zs = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    zs === n && Eo === 0 && tf();
  }, o);
}
function aP() {
  y.document && Rv(y.document.canvas, df(j.canvas), rr()) && rP(), tf();
}
function At() {
  FN.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    pressed: ts.held(),
    query: oa,
    history: yn,
    dock: es,
    thumbnails: iP()
  });
}
let ch = null, dh = null;
function iP() {
  return y.project !== ch && (ch = y.project, Tx(y.project)), !y.project || !y.document || (y.document !== dh && (dh = y.document, nm()), Le(Me(y.document)).length > Mx) ? null : {
    project: y.project,
    version: Re(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function nf(e, t) {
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
function of(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return nf(e, t);
}
function dt() {
  Hi.reposition();
  for (const c of [...j.overlay.children])
    (!y.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (aa(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Le(Me(y.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = of(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? y.selection = y.selection.includes(c.layer.id) ? y.selection.filter((p) => p !== c.layer.id) : [...y.selection, c.layer.id] : y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), At(), ot(), dt();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), sr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), At(), ot(), dt(), fa(u.clientX, u.clientY);
    }), WN(d), j.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => y.selection.includes(c.id));
  if (r.length === 0) return;
  af(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Ul(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), fa(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => yt(c))) {
    a.addEventListener("pointerdown", (d) => zc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && sr(u.id);
    }), xd() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of xd() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), u.title = f("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), zc(p, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), zc(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => os(c)).filter(Boolean).join("; ");
  j.overlay.append(a);
}
j.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== j.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let Ut = null, Qa = null;
const lP = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, ei = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function cP(e) {
  const t = at();
  if (!y.document || !t) return;
  let n = y.document.canvas, o = y.document.assets ?? [];
  const r = ue.active?.record.canvasDrafts;
  let s = HE(r?.get(t.document), n);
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
    ...Mr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${ei[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${ei[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${mn.map((D) => `<div class="field" id="canvas-${P}-${D}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let D = P();
    return Ce.push(() => D()), () => Ii(() => {
      D(), D = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let p = null, h = null;
  const m = (P, D) => {
    P.disabled = !D, D ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of zi) {
    const D = `canvas-${P.replace(".", "-")}`;
    Ce.push(Dt(i(`${D}-mount`), {
      id: D,
      label: () => g(P),
      value: Jr(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(V) {
        if (d.get(P) === V) return;
        const I = V;
        d.set(P, I), u.set(I, P), F();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: Ga(s, n, "margins"), bleed: Ga(s, n, "bleed") }, x = {}, w = Object.fromEntries(Mr.map((P) => [P, c(() => Vs(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: b[P],
    onChange(D) {
      if (b[P] = D, !D || Ga(s, n, P)) return;
      const V = mn.filter((X) => !s.texts[`${P}.${X}`]?.bad), I = [x[P], ...V].find((X) => X && V.includes(X));
      if (!I) return;
      const B = Jr(s, n, `${P}.${I}`);
      for (const X of mn) C(`${P}.${X}`, B);
      q();
    }
  }))]));
  for (const P of Mr)
    Ce.push(pt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(ei[P].clear),
      variant: "subtle",
      onClick() {
        for (const D of mn) C(`${P}.${D}`, "");
        q();
      }
    }));
  function C(P, D) {
    const V = d.get(P);
    V && (V.value = D), Ip(s, n, P, D, !1);
  }
  let S = "#ffffff", k = !1;
  const N = () => {
    S = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const A = c(() => uy(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: S,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, F();
    },
    onCommit(P) {
      S = P, k && (k = !1, $()), ld(s, n, S, k), F();
    }
  })), $ = c(() => Vs(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, A()), ld(s, n, S, k), F();
    }
  }));
  let T = n.backgroundImage ?? null;
  const L = c(() => G1(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ye(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const D = T?.fit ?? "fill";
      er("upload canvas background image", async (V, I) => {
        const { asset: B, revision: X } = await Fb(V, I, P);
        return cr(V.project, nt(V), { op: "updateCanvas", backgroundImage: { asset: B.id, fit: D } }, Re(I), !1, X);
      }, t);
    }
  })), M = J1(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, F();
  });
  Ce.push(M.destroy);
  const H = a.querySelector(".canvas-anchor-fieldset"), O = i("canvas-overtaken"), _ = i("canvas-error");
  Qa?.document === t.document && (_.textContent = Qa.message, _.hidden = !1), Qa = null, Ce.push(pt(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => f("canvas.reset"),
    title: () => f("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, F();
    },
    onClick: () => {
    }
  })), Ce.push(pt(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => f("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      p = P, F();
    },
    onClick: () => {
    }
  }));
  function F() {
    if (!p || !h || d.size < zi.length) return;
    for (const [V, I] of d) {
      const B = FE(s, n, V);
      I.setCustomValidity(B ? f(lP[B]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), H.disabled = !Fi(s), M.setState(s.anchor ?? "top-left", !Fi(s));
    const P = _E(s, n).map((V) => {
      if (V === "background") {
        const B = n.background ?? null, X = B === null ? f("canvas.transparentBackground") : typeof B == "string" ? B : f("paint.gradient");
        return `${f("common.background")}: ${X}`;
      }
      return `${V.includes(".") ? `${f(ei[V.split(".")[0]].label)} ` : ""}${g(V)}: ${Xr(n, V) || "–"}`;
    }), D = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    O.textContent !== D && (O.textContent = D), O.hidden = !D, m(p, !Mc(s)), m(h, !Mc(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", F();
  }
  const z = (P) => {
    const D = P.target, V = D instanceof HTMLInputElement ? u.get(D) : void 0;
    if (V && D instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[V]?.bad) && Ip(s, n, V, D.value, D.validity.badInput);
      const I = Mr.find((B) => V.startsWith(`${B}.`));
      if (I && P.type === "input" && (x[I] = V.split(".")[1]), I && b[I] && P.type === "input" && !D.validity.badInput)
        for (const B of mn) `${I}.${B}` !== V && C(`${I}.${B}`, D.value);
    }
    q();
  };
  a.addEventListener("input", z), a.addEventListener("change", z), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const D = s.badColor !== void 0;
    s = id(), _.hidden = !0, D && A(), y.document?.id === t.document && E(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), F(), !p || p.disabled || !a.reportValidity()) return;
    const D = BE(s, n);
    if (D) {
      _.textContent = f(
        D.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: ge(D.total), size: ge(D.size) }
      ), _.hidden = !1;
      return;
    }
    const V = s, I = Object.keys(V.texts).length > 0;
    s = id(), q(), R(), ye("update canvas", (B) => Jv(V, B.canvas), (B) => {
      const Q = Ue(t) && Ut?.target.document === t.document;
      Q && Ut.keep(), r?.set(t.document, VE(V, r.get(t.document))), Q && (I && B instanceof Ne && Zo(B) && (Qa = { document: t.document, message: ys(B) }), Ut = null, ot());
    }, t);
  });
  function R() {
    Mc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function E(P) {
    const D = { color: S, transparent: k }, V = n;
    n = P.canvas, Xv(s, n);
    for (const [B, X] of d) {
      const Q = Xr(n, B);
      !s.texts[B] && (X.value !== Q || X.validity.badInput) && (X.value = Q);
    }
    for (const B of Mr) {
      const X = Ga(s, n, B), Q = mn.some((re) => s.texts[`${B}.${re}`]);
      X === b[B] || X && (Q || JSON.stringify(V[B]) === JSON.stringify(n[B])) || (b[B] = X, w[B]());
    }
    N(), !$c(D.color, S) && !a.querySelector("[data-unapplied-paint]") && A(), D.transparent !== k && $();
    const I = n.backgroundImage ?? null;
    (!$c(I, T) || !$c(o, P.assets ?? [])) && (T = I, o = P.assets ?? [], L()), F();
  }
  Ut = { target: t, form: a, follow: E, keep: R }, F(), e.append(a);
}
function Br(e, t) {
  const n = TN(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return nb.push(n.destroy), n.body;
}
const tb = [], Ce = [], nb = [];
let xo = 0;
function Dc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(uy(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function $c(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function uh(e, t) {
  const n = lE({ store: () => bo }, (o) => {
    ye("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return tb.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let fh = "";
function dP(e) {
  const t = e.map((n) => n.id).join(",");
  t !== fh && e.length === 1 && e[0]?.type === "text" && (Oo("properties"), window.matchMedia("(max-width: 720px)").matches && !Vr() && Dn(!0)), fh = t;
}
let Xi = !1;
const la = PE(
  (e) => e instanceof Element && [j.inspector, j.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = vr(at());
    return e && y.document ? { basis: e, doc: Et(y.document) } : null;
  },
  () => {
    Xi && (Xi = !1, ot());
  }
);
function uP(e, t) {
  const n = la.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return vr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = y.document && Ue(e) ? as(Et(y.document)) : /* @__PURE__ */ new Map(), s = as(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [u, p] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!u || !p))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(u[h]) !== JSON.stringify(p[h]) && (o.broken = !0);
  }
  return o;
}
function as(e) {
  return new Map(Le(Me(e)).map(({ layer: t }) => [t.id, t]));
}
let Ji = "", Zi = null;
const Qi = (e = y.document) => `${y.project}
${e?.id}
${y.selection.join()}`, fP = "[data-inspector-field], [data-paint-solid]", Xl = (e) => e instanceof HTMLElement && e.matches(fP) && !e.closest("form, .slot-row"), ca = () => [j.inspector, j.advancedInspector, j.positionFields], pP = new NE(ca);
function ob(e = y.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !y.selection.length || Ji !== Qi(e)) return null;
  const n = Js(t, ca());
  if (!n || n === t && !t.matches(sd)) return null;
  const o = Xe === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = Mp(n, ca()), c = n === t ? null : Pp(n), d = c && Mp(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const u = i(), p = d && u ? Pp(u) : null;
      return d ? p && d(p) : u;
    }
  };
}
const hP = ["text", "search", "url", "tel", "password", "textarea"];
function rb(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const u = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(u)) {
      (!u || u === document.body || u.matches("[data-paint-trigger]")) && requestAnimationFrame(() => rb(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !hP.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function ot(e = ob()) {
  Zi = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      Zi = t, Jl(), j.positionFields.contains(t) || La(mt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && qp(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && Wp(e.home.dataset.paintTrigger ?? null), mP(), qp(null), Wp(null), !e || Ji !== Qi()) return;
  rb(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === Zi && window.setTimeout(() => {
    Zi && ot();
  }, 0);
});
function mP() {
  const e = la.held();
  if (e && Ue(e.basis.target)) {
    Xi = !0, Jl(), La(mt());
    return;
  }
  la.drop(), Xi = !1, Ii(gP);
}
function gP() {
  Ji !== Qi() && D1(), Ji = Qi(), Ut?.keep(), Ut = null;
  for (const M of tb.splice(0)) M.destroy();
  for (const M of Ce.splice(0)) M();
  for (const M of nb.splice(0)) M();
  rd(j.inspector), rd(j.advancedInspector), j.inspector.replaceChildren(), j.advancedInspector.replaceChildren();
  let e = j.advancedInspector;
  const t = (M) => (e = Br(j.advancedInspector, M), e), n = mt(), o = n.length === 1 ? n[0] ?? null : null;
  dP(n);
  const r = n.map((M) => M.id).join(",");
  if (r !== eh && (fo.clear(), eh = r), La(n), j.inspector.hidden = n.length === 0, Jl(), n.length === 0) {
    const M = document.createElement("p");
    if (M.className = "empty-panel-copy", M.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", M.textContent = f(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(M), y.document) {
      const H = Br(j.advancedInspector, "Canvas");
      cP(H);
      const O = at();
      O && Ce.push(f1(Br(j.advancedInspector, "Guides"), (_) => {
        const F = Vy(_, O);
        return F && ey(F);
      }, (_) => he(_, "error")));
    }
    return;
  }
  const s = n.some((M) => !yt(M));
  let a = 0;
  const i = (M, H, O, _ = s, F = "toolbar-action", q, z = !1) => {
    const R = document.createElement("span");
    return R.className = "inspector-button-host", R.style.display = "contents", Ce.push(pt(R, {
      id: `inspector-action-${++a}`,
      label: () => f(M),
      icon: H,
      className: F,
      iconOnly: z,
      tooltip: !0,
      disabled: _,
      onMount(E) {
        q?.(E);
      },
      onClick: O
    })), R;
  };
  if (o?.type === "text") {
    const M = document.createElement("label");
    M.className = "toolbar-field toolbar-font", M.append(Qp("editor.fontFamily")), M.firstElementChild?.classList.add("sr-only");
    const H = uh(o, s);
    M.append(H.root), j.inspector.append(M);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", Ce.push(Dt(O, {
      id: "toolbar-font-size",
      label: () => f("editor.fontSize"),
      title: () => f("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (q) => {
        ye("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(q)
        });
      }
    })), j.inspector.append(O);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Dc(
      _,
      "text-color",
      f("editor.textColour"),
      o.color ?? "#000000",
      s,
      (q) => {
        ye("change colour", { op: "update", id: o.id, color: q });
      },
      "toolbar-colour",
      void 0,
      !0
    ), j.inspector.append(_);
    for (const [q, z] of [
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
      }[q], E = i(R, z, () => {
        ye(`align text ${q}`, { op: "update", id: o.id, align: q });
      }, s, "icon-button toolbar-icon", (P) => {
        const D = (o.align ?? "left") === q;
        P.dataset.textAlign = q, P.classList.toggle("selected", D), P.setAttribute("aria-pressed", String(D));
      }, !0);
      j.inspector.append(E);
    }
    const F = document.createElement("span");
    F.className = "toolbar-divider", j.inspector.append(F);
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
    i("position.title", "ph-bounding-box", () => ro(), !1, "toolbar-action position-button")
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
    const H = n.filter((_) => _.type === "text"), O = H.length > 1 && new Set(H.map((_) => _.fontFamily)).size > 1;
    M.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", M.textContent = O ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(M);
    return;
  }
  const d = os(o);
  if (d) {
    const M = document.createElement("p");
    M.className = "guarded-note", M.textContent = d, e.append(M);
  }
  const u = (M, H, O, _ = "number", F, q, z = !1) => {
    const R = document.createElement("div");
    R.className = "field", Ce.push(Dt(R, {
      id: q ?? `field-${M.replaceAll(".", "-")}`,
      label: () => f(M),
      value: H,
      type: _,
      className: q,
      disabled: d !== null || z,
      list: F,
      scrub: M === "properties.fontSize" ? { min: 1 } : M === "properties.cornerRadius" || M === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(E) {
        const P = O(E);
        P && ye(`change ${f(M)}`, P);
      }
    })), e.append(R);
  }, p = (M, H, O, _, F, q = !1) => {
    const z = document.createElement("div");
    z.className = "field", Ce.push(Dt(z, {
      id: H,
      label: () => f(M),
      value: O,
      className: H,
      disabled: d !== null || q,
      options: _,
      onCommit: F
    })), e.append(z);
  }, h = (M, H, O, _, F) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Dc(
      q,
      H,
      f(M),
      O,
      d !== null,
      (z) => {
        const R = _(z);
        R && ye(`change ${f(M)}`, R);
      },
      H,
      F ? {
        label: f("canvas.none"),
        className: F.className,
        title: f("canvas.removeColor", { label: f(M).toLowerCase() }),
        disabled: F.disabled,
        onClear: F.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const M = document.createElement("span");
    M.style.display = "contents", Ce.push(pt(M, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => sr(o.id)
    })), e.append(M);
    const H = bo.families.includes(o.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const F = document.createElement("span");
    if (F.className = "current-font-face", F.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, O.append(_, F), H) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const B = bo.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (B)
        Dv(I, B);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = f("fonts.previewUnavailable"), I.append(X);
      }
      O.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = f("properties.fontMissing");
      const B = document.createElement("span");
      B.style.display = "contents", Ce.push(pt(B, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          Ve("fonts", () => ar(!0), "read");
        }
      })), O.append(I, B);
    }
    e.append(O);
    const q = document.createElement("label");
    q.className = "field", q.append(Qp("properties.font"));
    const z = uh(o, d !== null);
    q.append(z.root), e.append(q), u("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const R = $v(o.fontFamily, bo.faces);
    if (R.length) {
      const I = o.fontWeight ?? 400, B = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...R.filter((Q) => Q.style === B).map((Q) => Q.weight),
        I
      ])].sort((Q, re) => Q - re);
      p(
        "properties.weight",
        "font-weight",
        String(I),
        X.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          ye("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const E = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, D = R.filter((I) => I.weight === P).map((I) => I.style === "oblique" ? "italic" : I.style), V = R.length ? [.../* @__PURE__ */ new Set([...D, E])] : [E];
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
      (I) => po(`change ${f("properties.strokeColour")}`, o.id, (B) => ({ stroke: { width: 1, ...Nr(B), color: I } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ye("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => po(`change ${f("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: "#000000", ...Nr(B), width: Number(I) } }))), y.project && y.document) {
      const I = mh(y.project, y.document, o), B = document.createElement("div");
      e.append(B), Ce.push(W1(B, {
        capture: I,
        layer: o,
        drafts: Qr,
        disabled: d !== null,
        fonts: { store: () => bo },
        submit: PP,
        reload: async () => {
          const X = await Rt.outcome("reload runs", async () => {
            if (y.project !== I.project || y.document?.id !== I.document) throw new Error(f("runs.notSent"));
            const Q = await ga(I.project, nt(I));
            if (y.project !== I.project || y.document?.id !== I.document) throw new Error(f("runs.notSent"));
            const re = Le(Me(Q)).find((ce) => ce.layer.id === I.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(f("runs.notSent"));
            Qr.set(Kl(I), py(mh(I.project, Q, re))), mr(Q);
          }, { reads: !0 });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (M, H, O) => {
    const _ = `transform-${M.split(".").at(-1)}`, F = document.createElement("div");
    F.className = "field", Ce.push(Dt(F, {
      id: _,
      label: () => f(M),
      value: H,
      type: "number",
      scrub: M === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : M === "properties.width" || M === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const z = O(q);
        z && ye(`change ${f(M)}`, z);
      }
    })), m.append(F);
  }, b = o.transform;
  if (g("properties.x", String(b.x), (M) => ph(o, { x: Number(M) })), g("properties.y", String(b.y), (M) => ph(o, { y: Number(M) })), g("properties.width", String(b.width), (M) => hh(o, { width: Number(M) })), g("properties.height", String(b.height), (M) => hh(o, { height: Number(M) })), g("properties.rotation", String(b.rotation ?? 0), (M) => ({ op: "rotate", id: o.id, degrees: Number(M) })), g("properties.opacity", String(o.opacity ?? 1), (M) => ({ op: "update", id: o.id, opacity: Number(M) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Rx.map((M) => ({ value: M, label: M })),
    (M) => {
      ye("change fit", { op: "update", id: o.id, fit: M });
    }
  ), o.type === "image")) {
    const M = Zp(o), H = zN(o), O = H?.width ?? null, _ = H?.height ?? null, F = typeof O == "number" && O > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const z = F ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = z, q.textContent = f(z), e.append(q);
    const R = M ?? { x: 0, y: 0, width: O ?? 0, height: _ ?? 0 }, E = (I, B, X, Q) => {
      u(I, String(X), (re) => Q(Number(re)), "number", void 0, B, !F);
    }, P = (I) => (B) => {
      !Number.isFinite(B) || (I === "width" || I === "height") && B <= 0 || ye(`change ${f("canvas.cropX")}`, (X) => {
        const Q = as(X).get(o.id);
        if (Q?.type !== "image") return null;
        const re = { ...R, ...Zp(Q) ?? {}, [I]: B };
        return re.width > 0 && re.height > 0 ? { op: "update", id: o.id, crop: re } : null;
      });
    };
    E("canvas.cropX", "crop-x", R.x, P("x")), E("canvas.cropY", "crop-y", R.y, P("y")), E("canvas.cropWidth", "crop-width", R.width, P("width")), E("canvas.cropHeight", "crop-height", R.height, P("height"));
    const D = document.createElement("div");
    D.className = "field";
    const V = document.createElement("span");
    V.style.display = "contents", Ce.push(pt(V, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || M === null,
      onClick: () => {
        ye("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), D.append(V), e.append(D);
  }
  const x = fx(o);
  if (x) {
    e = t("Generated");
    const M = document.createElement("p");
    if (M.className = "hint", M.dataset.i18n = "generated.inspectorHint", M.textContent = f("generated.inspectorHint"), e.append(M), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Oh.map((F) => ({ value: F, label: f(Wv[F]) })),
        (F) => {
          F !== _ && er(
            "change chart type",
            (q, z) => Af(
              q.project,
              nt(q),
              o.id,
              { chartType: F },
              Re(z),
              gt(z)
            ),
            void 0,
            (q) => he(f("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const H = document.createElement("div");
    H.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Ce.push(pt(O, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = at(), F = to("dialog", [o.id]);
        !_ || !F || Cy.replace(x.kind, x.spec, (q) => "spec" in q ? _b(
          "replace generated spec",
          _,
          F,
          (z, R) => Af(
            z.project,
            nt(z),
            o.id,
            { spec: q.spec },
            Re(R),
            gt(R)
          ),
          (z) => he(f("generated.regeneratedVersion", { version: z.version }))
        ) : Promise.resolve());
      }
    })), H.append(O), e.append(H);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const M = Ud(o), H = o.stroke?.color ?? Sy, O = o.stroke?.width ?? jy, _ = (I, B, X, Q, re, ce) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ee = document.createElement("span");
      Ee.dataset.i18n = I, Ee.textContent = f(I);
      const oe = document.createElement("span");
      oe.className = "shape-paint", Dc(
        oe,
        B,
        f(I),
        X,
        d !== null,
        (G) => {
          const ie = re(G);
          ie && ye(`change ${f(I)}`, ie);
        },
        B,
        {
          label: f("canvas.none"),
          className: `small ${B}-none`,
          title: f("canvas.removeColor", { label: f(I).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            ye(`clear ${f(I)}`, ce());
          }
        }
      ), Q || (oe.title = f("canvas.noColor", { label: f(I).toLowerCase() })), fe.append(Ee, oe), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? Uu,
      !!o.fill,
      (I) => ({ op: "update", id: o.id, fill: I }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      H,
      !!o.stroke,
      (I) => po(`change ${f("properties.stroke")}`, o.id, (B) => ({ stroke: { width: O, ...Nr(B), color: I } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(O),
      (I) => po(`change ${f("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: H, ...Nr(B), width: Number(I) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), M === "rect" && u(
      "properties.cornerRadius",
      String(px(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const F = (I, B) => {
      const X = fo.get(B);
      if (!X) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${B}-note`, Q.textContent = X, I.append(Q);
    }, q = (I) => (B) => {
      fo.set(
        I,
        B instanceof Ne ? ys(B) : String(B)
      ), ot();
    }, z = document.createElement("div");
    z.className = "field shape-field shape-path";
    const R = o.shape, E = M === "path" && typeof R.d == "string" ? R.d : "";
    Ce.push(Dt(z, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
      type: "textarea",
      value: E,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (I) => {
        const B = I.trim();
        B && (fo.delete("path-d"), ye("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: B }
        }, q("path-d")));
      }
    })), F(z, "path-d"), e.append(z);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const D = (o.stroke?.dashArray ?? []).join(", ");
    Ce.push(Dt(P, {
      id: "shape-dash",
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: D,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (I) => {
        const B = I.trim();
        fo.delete("dash");
        const X = B ? B.split(",").map((Q) => Number(Q.trim())) : [];
        if (X.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          fo.set("dash", f("canvas.dashPositiveError")), ot();
          return;
        }
        if (X.length > If) {
          fo.set("dash", f("canvas.dashMaxError", { count: If })), ot();
          return;
        }
        po("change dash pattern", o.id, (Q) => ({
          stroke: { color: H, width: O, ...Nr(Q), dashArray: X.length ? X : null }
        }), q("dash"));
      }
    })), F(P, "dash"), e.append(P);
    const V = (I, B, X, Q) => {
      const re = o.stroke?.[X], ce = typeof re == "string" ? re : null, fe = ce && !Q.includes(ce) ? [...Q, ce] : [...Q];
      p(I, B, ce ?? Q[0] ?? "", fe.map((Ee) => ({ value: Ee, label: Ee })), (Ee) => {
        po(`change ${f(I).toLowerCase()}`, o.id, (oe) => ({
          stroke: { color: H, width: O, ...Nr(oe), [X]: Ee }
        }));
      });
    };
    if (V("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), V("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), M === "line") {
      const I = (B, X, Q) => {
        const re = R[Q], ce = typeof re == "string" && re !== "none" && !["arrow", "circle"].includes(re) ? ["none", "arrow", "circle", re] : ["none", "arrow", "circle"];
        p(
          B,
          X,
          typeof re == "string" ? re : "none",
          ce.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ye(`change ${f(B).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [Q]: fe
            });
          }
        );
      };
      I("properties.markerStart", "shape-marker-start", "markerStart"), I("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = ON(o), C = [...$N];
  w && !C.includes(w) && C.push(w), p("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((M) => ({ value: M, label: M })), (M) => {
    if (M === (w ?? "none")) return;
    const H = M === "none" ? null : M === "rect" ? { shape: "rect", cornerRadius: Jp(o) } : { shape: M };
    ye("change clip", { op: "update", id: o.id, clip: H });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(Jp(o)),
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
  const k = (M, H, O, _) => {
    const F = document.createElement("div");
    F.className = "field checkbox", Ce.push(Vs(F, {
      id: H,
      label: () => f(M),
      checked: _,
      disabled: d !== null,
      className: H,
      onChange: (q) => {
        ye(f(M).toLowerCase(), { op: "update", id: o.id, [O]: q });
      }
    })), S.append(F);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(S), e = t("Appearance");
  const N = o.blendMode ?? "normal", A = (M) => {
    ye("change blend mode", { op: "update", id: o.id, blendMode: M });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    N,
    Bh.map((M) => ({ value: M, label: () => f(`blend.${M}`) })),
    A
  ), Ce.push(hy(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: A
  })), vP(j.advancedInspector, o, d !== null), yP(j.advancedInspector, o, d !== null), bP(j.advancedInspector, o);
  const $ = document.createElement("div");
  $.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(Vs(T, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (M) => {
      ye("show/hide", { op: "setVisible", id: o.id, visible: M });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ce.push(Vs(L, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: os(o, !0) !== null,
    onChange: (M) => {
      ye(M ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: M });
    }
  })), $.append(T, L), e.append($);
}
function Oc(e) {
  const t = Bs.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Nr(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function po(e, t, n, o) {
  ye(e, (r) => {
    const s = as(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function vP(e, t, n) {
  const o = t.effects ?? [], r = Br(e, "Effects"), s = (p) => {
    po("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: g }) => g).join() !== o.map(({ type: g }) => g).join()) throw new Ne("versionConflict", "edit not made", null);
      return { effects: p(m) };
    });
  };
  for (const [p, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Oc(h.type), Bs.some((S) => S === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const b = bx(h);
    b.length > 1 && m.classList.add("multi");
    const x = (S) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${p}-${S.name}`;
      return Ce.push(Dt(k, {
        id: N,
        label: () => `${Oc(h.type)} ${S.name === "degrees" ? f("effects.degrees") : h.type === "invert" && S.name === "amount" ? f("effects.amount") : S.name}`,
        value: String(S.value),
        type: S.kind === "color" ? "text" : "number",
        step: S.kind === "number" ? S.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = S.name;
        },
        onCommit: (A) => {
          const $ = S.kind === "color" ? A.trim() : Number(A);
          typeof $ == "number" && !Number.isFinite($) || s((T) => T.map((L, M) => M === p ? { ...L, [S.name]: $ } : L));
        }
      })), k;
    };
    if (b.length === 1 && b[0])
      m.append(x(b[0]));
    else if (b.length > 1) {
      const S = document.createElement("span");
      S.className = "effect-fields";
      for (const k of b) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, N.append(A, x(k)), S.append(N);
      }
      m.append(S);
    }
    const w = (S) => {
      s((k) => {
        const N = [...k], A = N[p], $ = N[S];
        return !A || !$ || (N[p] = $, N[S] = A), N;
      });
    }, C = (S, k, N, A, $) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ce.push(pt(T, {
        id: `effect-action-${t.id}-${p}-${S}`,
        className: S,
        label: k,
        title: k,
        icon: N,
        disabled: A,
        onClick: $
      })), T;
    };
    m.append(
      C("small effect-up", f("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || p === 0, () => w(p - 1)),
      C("small effect-down", f("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || p === o.length - 1, () => w(p + 1)),
      C("small effect-remove", f("effects.remove"), "ph-trash", n, () => s((S) => S.filter((k, N) => N !== p)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => po("effects", t.id, (h) => ({ effects: [...h.effects ?? [], wx(p)] }));
  let c = Bs[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push(Dt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: Bs.map((p) => ({ value: p, label: () => Oc(p) })),
    onCommit: (p) => {
      c = p;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(pt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const p = j.advancedInspector.querySelector(".effect-chooser");
      p && (c = p.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ce.push(hy(r, { kind: "effects", disabled: n, choose: i }));
}
function yP(e, t, n) {
  const o = Br(e, "Presets");
  if (y.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = f("presets.none"), o.append(a);
  }
  for (const a of y.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ce.push(pt(d, {
      id: `preset-apply-${++xo}`,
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
    u.style.display = "contents", Ce.push(pt(u, {
      id: `preset-remove-${++xo}`,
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
  s.style.display = "contents", Ce.push(pt(s, {
    id: `preset-save-${++xo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = to("dialog", [t.id]);
      Ea("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        no(a, () => {
          ye(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Zx(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function bP(e, t) {
  const n = Br(e, "Slots");
  for (const i of y.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(pt(u, {
      id: `slot-edit-${++xo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => wP(c, i)
    })), c.append(u);
    const p = document.createElement("span");
    p.style.display = "contents", Ce.push(pt(p, {
      id: `slot-remove-${++xo}`,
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
  s.style.display = "contents", Ce.push(Dt(s, {
    id: `slot-kind-${++xo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ce.push(pt(a, {
    id: `slot-offer-${++xo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const i = to("dialog", [t.id]), c = r;
      Ea("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        no(i, () => {
          ye(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function wP(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++xo;
  Ce.push(Dt(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push(Dt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push(Dt(r, {
    id: `slot-edit-layer-${i}`,
    label: () => f("slots.layerId"),
    title: () => f("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    const u = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    if (!(d && !u)) {
      if (delete e.dataset.draft, Xe = null, !d) {
        ot();
        return;
      }
      ye(`update slot ${t.name}`, {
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
    }
  };
  Ce.push(pt(s, {
    id: `slot-edit-save-${i}`,
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(pt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Nd = 0;
async function xP() {
  if (!y.project) return;
  const e = ++Nd, t = await mx(y.project);
  e === Nd && (yn = t, yr(), At(), qi());
}
function sb(e) {
  return y.document ? as(y.document).get(e.id) ?? e : e;
}
function ph(e, t) {
  const { x: n, y: o } = sb(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function hh(e, t) {
  const n = sb(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function SP(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const kn = /* @__PURE__ */ new Set(), rn = /* @__PURE__ */ new Set(), wi = /* @__PURE__ */ new WeakMap();
function Et(e) {
  let t = wi.get(e);
  return t || (t = structuredClone(e), Kh(t, gt(e)), wi.set(e, t), wi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Rt.writing && e.preventDefault();
});
function is(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", gt(e) ?? String(Re(e))]]);
  const o = new Map(Le(Me(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: p, visible: h, locked: m, protected: g, readOnly: b } = d.layer;
      if (i.push([u, p, h, m, g, b]), d === c) continue;
      const { clip: x, opacity: w, blendMode: C, effects: S } = d.layer;
      i.push(n ? [x, w, C, S] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function vr(e, t = null, n = !1) {
  if (!e || !y.document || !Ue(e)) return null;
  const o = Et(y.document);
  return { target: e, ids: t, content: n, seen: is(o, { ids: t, content: n }), broken: !1, checked: o };
}
function js(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = is(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function ab() {
  return [...[...kn].map(({ basis: e }) => e), ...rn, ...ts.commands().map(({ basis: e }) => e), la.held()?.basis, y.drag?.basis, jt?.basis].filter((e) => e != null);
}
function ib(e, t) {
  if (e.id === t.id)
    for (const n of ab()) {
      if (n.broken || n.target.project !== y.project || n.target.document !== t.id) continue;
      const o = is(e, n), r = is(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Ot = /* @__PURE__ */ new Map();
let No = null;
function to(e, t = y.selection) {
  const n = Ot.get(e);
  n && rn.delete(n), Ot.delete(e);
  const o = vr(at(), [...t], !0);
  return o && (Ot.set(e, o), rn.add(o)), o;
}
function no(e, t, n = "content") {
  if (!e) return !1;
  const o = y.document && Ue(e.target) ? Et(y.document) : null, r = o && is(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : js(e, o)))))
    return el(e), It("command", new Ne(o ? "versionConflict" : y.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = No;
  No = e;
  try {
    t();
  } finally {
    No = a;
  }
  return !0;
}
function el(e) {
  if (e === Ot.get("dialog") || e === Ot.get("rename") || !y.document || !Ue(e.target)) return;
  Object.assign(e, { seen: is(Et(y.document), e), broken: !1, checked: null });
  const t = Ot.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && el(t);
}
function Jl() {
  const e = mt(), t = ts.held();
  t || (j.deleteLayer.disabled = e.length === 0 || e.some((s) => !yt(s)), j.groupLayers.disabled = e.length < 2 || e.some((s) => !yt(s)));
  const n = Ot.get("tools");
  if (!e.length) {
    n && rn.delete(n), Ot.delete("tools"), t || Hi.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === y.selection.join() && Ue(n.target) ? n : to("tools");
  t || Hi.set(oc(e, r), e.some((s) => !!s.protected));
}
function jP(e) {
  const t = Ot.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = oc(mt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Dr = null;
async function Pd(e, t, n) {
  Dr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Dr = null;
  }
}
function Ra(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Td(e) {
  if (kn.delete(e), e.dropped = !0, !Ra(e) || !e.basis) return;
  const t = new Map(y.document && Ue(e.target) ? Le(Me(y.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...kn];
  for (const r of ab()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && Td(s));
  }
}
function rf(e) {
  const t = [...kn].filter((o) => o.target.project === y.project && o.target.document === e.id && Ra(o));
  if (!t.length && !wi.has(e)) return !1;
  const n = new Map(Le(Me(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Le(Me(Et(e)))) {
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
function ls(e, t, n = uP(e, t)) {
  const o = { target: e, operations: t, layers: kP(t), basis: n, dropped: !1, started: ++yy, selection: y.selection, opened: No };
  return kn.add(o), y.document && Ue(e) && Ra(o) && rf(y.document) && dt(), o;
}
function kP(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function CP(e, t) {
  const n = kn.has(e) && Ra(e);
  if (Td(e), !y.document || !Ue(e.target) || (n && (Gt(), rf(y.document), At(), dt(), y.drag && (y.drag.previewActive = !1), gb()), ot(), Zo(t) && !(t instanceof Ne && ["versionConflict", "saveUncertain"].includes(t.code)))) return;
  let o;
  try {
    o = await lb(e.target);
  } catch {
    return;
  }
  if (t instanceof hl) {
    t.pageRead = !0;
    for (const r of [...kn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !js(r.basis, o) && Td(r);
  }
}
async function lb(e) {
  const t = await ga(e.project, nt(e));
  return Ue(e) && mr(t), Et(t);
}
async function EP(e, t, n = () => !0) {
  if (e.dropped) throw new Ne("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Et(BN(o));
    const c = (d) => {
      if (!r) throw new Ne("editNotSentPage", "edit not sent", null);
      if (!js(r, d) || !n(d)) throw new Ne(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Ne && u.code === "versionConflict")) throw u;
        i = await lb(o), c(i);
      }
  } catch (c) {
    throw await CP(e, c), c;
  }
  if (kn.delete(e), a.created?.length && Ue(o) && NP(e) && (y.selection = cb = a.created), !a.document) await Pd(i, a, () => wt());
  else if (Ue(o)) {
    const { document: c } = a;
    await Pd(i, a, async () => mr(c));
  }
  return a;
}
let cb = null;
function NP(e) {
  if ($t.isOpen() || ma() || Uo.isOpen() || y.editingText) return !1;
  if (y.selection === cb) return !0;
  const t = new Set(Le(y.document ? Me(y.document) : []).map(({ layer: n }) => n.id));
  return y.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Ia(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Rt.enqueue({
    label: e,
    coalesceKey: o,
    run: async () => {
      const d = await EP(t, n, r);
      c = !0, (s || !ta || t.started > by) && (ta = !1, s ? s(d) : he(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ne && d.code === "editDropped") && !i && It(e, d), t.opened && el(t.opened);
      const p = Ot.get("tools");
      p && t.layers.some((h) => p.ids?.includes(h)) && el(p), a?.(d);
    },
    onSuperseded: () => {
      kn.delete(t);
    }
  }), c;
}
function mh(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: gt(Et(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function PP(e) {
  const t = V1(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Rt.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = Le(Me(y.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || os(s)) throw new Error(f("runs.notSent"));
    const a = Et(y.document), i = await cr(r.project, nt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await ga(r.project, nt(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(f("runs.notSent"));
    Qr.delete(Kl(r)), ib(a, c), mr(c), he(f("status.editDone", { version: i.version }));
  });
  return o.status === "applied" ? { status: "applied" } : (It("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ne ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof Ne ? ys(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
function TP(e, t) {
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = as(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? cy(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function ye(e, t, n, o = at(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await Ia(
    e,
    ls(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || TP(i, c) ? { version: Re(i), revision: gt(i) ?? void 0 } : cr(a.project, nt(a), c, Re(i), !1, gt(i));
    },
    { key: s || r ? null : SP(t), onRefusal: n }
  );
}
async function MP(e, t) {
  await sn(e, t);
}
async function sn(e, t, n = at(), o, r) {
  !n || t.length === 0 || await Ia(
    e,
    ls(n, t, o),
    (s, a) => om(s.project, nt(s), e, t, Re(a), gt(a)),
    { needs: r }
  );
}
function db(e) {
  const t = Ul(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function zc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !y.document || j.canvas.getBoundingClientRect().width === 0) || y.drag && y.drag.pointerId !== e.pointerId || n === "resize" && !xd()) return;
  or();
  const r = j.canvas, s = j.canvas.getBoundingClientRect();
  if (y.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: n,
    handle: o,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: r,
    project: y.project,
    document: y.document.id,
    version: Re(y.document),
    basis: vr(at(), t.map(({ layer: a }) => a.id)),
    generation: ++Ku,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: lf() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...db(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !RP(y.drag)) {
    wn !== null && Gt(), Md(y.drag);
    const a = Vt;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && Vt === a && Md(y.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Xt();
  }
}
function RP(e) {
  return e.mode !== "move" || !y.document || na === null || wn !== Re(y.document) ? !1 : (e.adoptedDelta = na, e.previewActive = !0, ec(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function sf(e) {
  return !y.project || !y.document ? null : `${y.project}:${Tn}:${[...e].sort().join(",")}`;
}
function ub() {
  const e = Vt;
  if (Vt = null, !!e) {
    e.baseUrl && !Wo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Wo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Wo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function af(e) {
  const t = sf(e);
  if (!t || !y.project || !y.document) return;
  if (Vt?.key === t) return Vt.pending;
  ub();
  const n = y.project, o = Re(y.document), r = gr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Vt = s, s.pending = Promise.all([
    Pi(Jo(n, o, r, { exclude: e, encode: "fast" })),
    Pi(Jo(n, o, r, { only: e, encode: "fast" }))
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
function Md(e) {
  if (e.mode === "resize") {
    tl(e);
    return;
  }
  const t = Vt;
  if (e.previewActive || t?.key !== sf(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, j.overlay.before(n, o), j.canvasImage.classList.add("drag-preview-hidden"), Wo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, ec(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Gt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), j.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Wo) URL.revokeObjectURL(e);
  Wo = [], wn = null, na = null, ub();
}
function da(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Zl(e) {
  return !e.cancelled && e.generation === Ku && Ue(e) && y.document !== null && e.basis !== null && js(e.basis, Et(y.document));
}
function ua(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function or() {
  const e = y.drag?.mode === "resize" ? y.drag : jt;
  e && (e.cancelled = !0, Ku += 1, y.drag === e && (y.drag = null), jt = null, ua(e), Gt(), delete j.canvas.dataset.resizePreview, dt());
}
function Xt() {
  const e = y.drag;
  if (!e || e.mode === "resize") return or();
  e.cancelled = !0, y.drag = null, ua(e), e.adoptedDelta ? ec(e, 0, 0) : Gt(), dt();
}
function fb(e, t, n) {
  const o = OC(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: da(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !da(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function pb(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Nv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function IP(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || da(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = tm(e.project, n.id, t.width).then((r) => {
    if (!Zl(e) || e.measurement !== o || e.epoch !== o.epoch || da(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && Ql(e));
  }).catch(() => {
  });
}
function Fs(e) {
  (e.previewActive || wn !== null || document.querySelector(".drag-preview-image")) && Gt(), e.previewActive = !1, j.canvas.dataset.resizePreview = "handles-only";
}
function tl(e) {
  if (!y.document || e.cancelled || !Zl(e)) return;
  const t = e.next, n = zC(y.document, e.ids), o = t ? pb(e, t) : [], r = o.some(({ origin: u, next: p }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    p
  ].some((h) => {
    const m = Ou({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > y.document.canvas.width || m.y + m.height > y.document.canvas.height;
  })), s = j.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height, i = [...kn].some((u) => Ue(u.target) && Ra(u));
  if (!t || !n || r || !a || i) {
    Fs(e);
    return;
  }
  const c = Vt;
  if (!c || c.key !== sf(e.ids) || !c.baseUrl) {
    Fs(e), af(e.ids).then(() => {
      y.drag === e && tl(e);
    });
    return;
  }
  if (!c.items) {
    Fs(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const p of n) u.push({ id: p.id, url: await Pi(Jo(e.project, e.version, gr(), { only: [p.id], encode: "fast" })) });
        if (Vt !== c) {
          for (const p of u) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = u, y.drag === e && tl(e);
      } catch {
        for (const p of u) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const p = o.find(({ origin: h }) => h.id === u.id);
    return FC(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((u) => !u)) {
    Fs(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", j.overlay.before(u);
    for (const p of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = p.id, h.alt = "", h.src = p.url, h.style.objectFit = "contain", j.overlay.before(h);
    }
    j.canvasImage.classList.add("drag-preview-hidden"), Wo = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / y.document.canvas.width},${h[5] * s.height / y.document.canvas.height})`;
  }
  j.canvas.dataset.resizePreview = "items";
}
function Ql(e) {
  if (!Zl(e)) {
    cf(e);
    return;
  }
  const t = fb(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Fs(e);
    return;
  }
  IP(e, t);
  const n = j.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), tl(e);
}
function ec(e, t, n) {
  if (e.mode === "resize") {
    Ql(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = y.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function lf() {
  const e = j.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function hb(e) {
  const t = y.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Xt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, cs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (mb(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), cs(t), !0);
}
function mb(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function AP() {
  const e = rr(), t = Ss(), n = j.canvas.getBoundingClientRect(), o = lf(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function gh(e) {
  const { snap: t, guides: n, margins: o } = lr();
  if (!y.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = Ju(y.document), s = AP(), a = `${Tn}:${n}:${o}:${Object.values(s).join()}:${r === y.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: ny({ canvas: r, layers: Me(y.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function vh({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = ny({ canvas: n.canvas, layers: Me(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => h1(o, r));
  };
}
function LP(e) {
  if (!y.document || !Ue(e)) return !1;
  const t = Le(Me(y.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? of(t, r.parent) : null;
    if (!r || !s || !yt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, db(n)), !0);
}
function cf(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  y.drag ? Xt() : or(), !t && (wy(), he(f("status.layersChanged"), "error"));
}
function gb() {
  const e = y.drag ?? jt;
  if (!(!e || !y.document)) {
    if (!e.basis || !js(e.basis, Et(y.document)) || !LP(e)) {
      cf(e);
      return;
    }
    if (e.version = Re(y.document), e.snap = void 0, y.drag !== e) return Ql(e);
    !e.previewActive && e.mode !== "resize" && af(e.ids).then(() => {
      y.drag === e && Md(e);
    }), e.moved && cs(e);
  }
}
let Is = { key: "", nodes: [] };
function vb(e) {
  if (!y.document) return;
  const { canvas: t } = y.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Is.key && Is.nodes.every((o) => o.isConnected))) {
    for (const o of Is.nodes) o.remove();
    Is = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = Sx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = em(t, { axis: o, position: r }), s;
    }) }, j.overlay.append(...Is.nodes);
  }
}
function cs(e, t) {
  if (!y.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && mb(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= p1)) return;
  const n = j.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = lf(), { start: r } = e, s = (d, u, p, h) => o === r.scale ? (d - u - (p - h)) * o : (d - p) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = m1(e.box, a, i, gh(e), Op * o));
  else if (e.mode === "resize") {
    const d = gh(e);
    d && ({ dx: a, dy: i, marks: e.marks } = g1(e.box, e.handle ?? "se", a, i, { ratio: da(e), centre: e.alt }, d, Op * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, ec(e, a, i), e.mode === "resize") {
    if (y.drag !== e) return;
    e.marks = e.next ? v1(e.next, e.marks) : [];
  }
  vb(e.marks);
  const c = j.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / y.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / y.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function yb(e) {
  if (!y.document || e.length < 2) return [...e];
  const t = new Map(Le(Me(y.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  y.drag && e.pointerId === y.drag.pointerId && cs(y.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId || (cs(t, e), y.drag !== t)) return;
  if (vb([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Ql(t), y.drag = null, jt = t, ua(t), await t.measurement?.pending, jt !== t) return;
    if (!Zl(t)) {
      cf(t);
      return;
    }
    if (t.invalid) {
      or();
      return;
    }
    const s = fb(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      or();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      jt = null, Gt(), dt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of pb(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (jt = null, !a.length) {
      Gt(), dt();
      return;
    }
    wn = t.previewActive ? t.version + 1 : null, na = null, await sn("resize selection", a, t, t.basis, vh(t)), delete j.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, ua(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : yb(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    wn === null && Gt();
    return;
  }
  wn = Re(y.document) + 1, na = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, sn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, vh(t));
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && Xt();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && Xt();
}, !0);
window.addEventListener("blur", Xt);
function ds() {
  if (!y.document) return [];
  const e = Le(Me(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Sn().includes(t.id)) return [];
    const o = nf(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function yh(e = ds()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Ul(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function bb(e = ds()) {
  return e.length === 0 ? null : Ul(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function df(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function rr() {
  const e = j.stageViewport.getBoundingClientRect();
  return {
    left: e.left + j.stageViewport.clientLeft,
    top: e.top + j.stageViewport.clientTop,
    width: j.stageViewport.clientWidth,
    height: j.stageViewport.clientHeight
  };
}
function DP() {
  const e = rr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function wb() {
  if (!y.document) return;
  Hi.reposition(), j.stageViewport.classList.add("has-canvas"), j.stageViewport.classList.toggle("at-fit", y.zoom === null), j.stage.classList.add("has-canvas");
  const e = Ss(), t = zu(y.document.canvas, y.zoom ?? Ta(e)), n = rr();
  Cd = { width: n.width, height: n.height };
  const o = Lv(n, e, Yy, window.devicePixelRatio || 1), r = Oy(o, $y(t));
  Qu = { insets: e, margins: r, pasteboard: o }, Ki = t.scale, Ko = t, nr = { x: e.left + r.left, y: e.top + r.top }, j.canvas.style.width = `${t.width}px`, j.canvas.style.height = `${t.height}px`, j.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, j.canvas.style.setProperty("--canvas-scale", String(t.scale)), j.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, j.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, zy(t);
}
function $P() {
  j.stageViewport.classList.remove("has-canvas", "at-fit"), j.stage.classList.remove("has-canvas"), j.stage.style.width = "", j.stage.style.height = "", j.canvas.style.margin = "";
}
let Fc = null;
function OP() {
  const e = window.devicePixelRatio || 1;
  if (Fc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Fc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Fc;
}
function zP() {
  if (!y.document) return { x: 0, y: 0 };
  const e = Ss(), t = zu(y.document.canvas, y.zoom ?? Ta(e));
  return {
    x: e.left + (j.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (j.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function uf(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  j.stageViewport.scrollLeft = n(nr.x - e.x), j.stageViewport.scrollTop = n(nr.y - e.y), Vn = { left: j.stageViewport.scrollLeft, top: j.stageViewport.scrollTop }, ws(!0);
}
function Aa() {
  if (!y.document || !Vn) return !1;
  const e = j.stageViewport.scrollLeft, t = j.stageViewport.scrollTop;
  return Math.abs(e - Vn.left) < 0.75 && Math.abs(t - Vn.top) < 0.75 ? !1 : (Vn = { left: e, top: t }, y.pan = { x: nr.x - e, y: nr.y - t }, !0);
}
function ff(e) {
  const t = e === null ? f("canvas.zoomFit") : `${ge(Math.round(e * 100))}%`;
  j.zoomValue.textContent !== t && (j.zoomValue.textContent = t);
}
function us() {
  y.document && (In(), Aa(), wb(), uf(y.pan ?? zP()), ff(y.zoom), j.zoomValue.title = y.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(Ta() * 100)) }) : f("canvas.zoomResetFit"), ws());
}
function tc() {
  !y.document || j.canvas.hidden || (y.zoom === null && (y.pan = null), us(), oo());
}
function xb() {
  Yn !== 0 && window.cancelAnimationFrame(Yn), Yn = 0, Ct = null, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), window.clearTimeout(Eo), Eo = 0, Pa.clearWaiting(), Bn.clearWaiting(), Ed = null, Vn = null, Qu = null, Ko = null, Mt.layout(null), vn();
}
function oo() {
  window.clearTimeout(Eo), Eo = window.setTimeout(() => {
    Eo = 0, In(), aP(), ws(), vn();
  }, tP), vn();
}
function nc() {
  if (!y.document || j.canvas.hidden) return null;
  const e = Ct;
  if (e) {
    if (e.stale) {
      const o = j.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = rr(), e.stale = !1;
    }
    return e;
  }
  const t = df(j.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ma();
  return Ct = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: rr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, j.canvas.classList.add("camera-moving"), Ct;
}
function Sb(e) {
  const t = Qu;
  if (!t || !y.document) return;
  const n = e.zoomed ? zu(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const i = OP();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Lv(o, t.insets, Yy, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Oy(r, $y(n)));
  const s = XC(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function jb() {
  Yn === 0 && (Yn = window.requestAnimationFrame(() => {
    Yn = 0, FP();
  }));
}
function FP() {
  const e = Ct;
  e && (j.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && ff(e.zoom), ws(!0));
}
function _P(e, t, n) {
  const o = nc();
  o && (kb(o, o.zoom * e, t, n), jb(), oo());
}
function kb(e, t, n, o) {
  const r = Oi(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Sb(e);
}
function BP(e, t) {
  const n = nc();
  if (!n) {
    j.stageViewport.scrollLeft -= e, j.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && KN(), n.x += e, n.y += t, Sb(n), jb(), oo();
}
function In() {
  const e = Ct;
  e && (e.stale && nc(), Ct = null, Yn !== 0 && window.cancelAnimationFrame(Yn), Yn = 0, j.canvas.style.transform = "", j.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, wb(), uf(y.pan), ff(y.zoom), j.zoomValue.title = y.zoom === null ? f("canvas.zoomFitPercent", { percent: ge(Math.round(Ta() * 100)) }) : f("canvas.zoomResetFit"), vn()));
}
function ks(e, t = DP()) {
  if (!y.document) return;
  if (In(), e === null) {
    y.zoom = null, y.pan = null, us(), oo();
    return;
  }
  const n = nc();
  n ? (kb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Oi(n.zoom), In()) : (y.zoom = Oi(e), us()), oo();
}
function sr(e) {
  const t = at();
  if (!y.document || !t) return;
  const n = Le(Me(y.document)), o = n.find(({ layer: b }) => b.id === e), r = o?.layer;
  if (r?.type !== "text" || !yt(r)) return;
  const s = nf(n, o?.parent ?? null), a = vr(t);
  if (!s || !a) return;
  j.overlay.querySelector(".inline-text-editor")?.remove();
  const i = VP(t, r.id), c = ti.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / y.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / y.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / y.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / y.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = DN(r.color) ?? "#000000", j.overlay.append(u);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), j.overlay.append(p));
  const h = y;
  h.editingText = { id: r.id, original: r.text }, rn.add(a), u.focus(), u.select();
  let m = !1;
  const g = (b) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), p.remove(), h.editingText = null, nl = null, rn.delete(a), b === "leave" && d && x !== r.text) {
      ti.set(i, { text: x, from: c.from }), he(f("status.textKept"), "error"), dt();
      return;
    }
    if (ti.delete(i), b === "discard" || x === r.text) return dt();
    ye("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = y.document && Ue(t) ? y.document : null, S = C && Le(Me(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(S?.type === "text" && S.text === x)) {
        if (C && !S) {
          he(f("status.textLayerGone", { text: x }), "error");
          return;
        }
        ti.set(i, { text: x, from: r.text }), S?.type === "text" && !y.drag && !jt && !y.editingText && !Rt.size && sr(S.id), y.editingText?.id !== r.id ? he(f("status.textKept"), "error") : w instanceof Ne && w.code === "versionConflict" && he(f("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  nl = () => g("leave"), u.addEventListener("keydown", (b) => {
    b.key === "Escape" ? (b.preventDefault(), g("discard")) : b.key === "Enter" && (b.ctrlKey || b.metaKey) && (b.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let nl = null;
const ti = /* @__PURE__ */ new Map(), VP = (e, t) => `${e.project}
${e.document}
${t}`;
function La(e) {
  let t = ma() ? Ot.get("popover") : void 0;
  const n = y.document;
  if (t && !(n && Ue(t.target) && Le(Me(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (rm(!1), t = void 0), !t) return Ii(() => bh(e, null));
  const o = No;
  No = t;
  try {
    Ii(() => bh(mt(), t));
  } finally {
    No = o;
  }
}
function bh(e, t) {
  for (const s of _c) s();
  _c = [];
  const n = ds(), o = yh(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Dt(j.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !yt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const p = Number(u);
        Number.isFinite(p) && !no(t, () => d(p)) && ot();
      }
    }), d = (u) => {
      const p = ds(), h = yh(p), m = mt();
      if (!h) return;
      const g = i === "rotation" ? m[0]?.transform.rotation ?? 0 : h[i];
      if (Math.round(g * 10) / 10 !== u)
        if (i === "x" || i === "y") {
          const b = i === "x" ? u - h.x : 0, x = i === "y" ? u - h.y : 0;
          sn("position selection", m.map((w) => ({ op: "move", id: w.id, dx: b, dy: x })));
        } else if (i === "rotation" && m[0])
          ye("rotate layer", { op: "rotate", id: m[0].id, degrees: u });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: C } } = m[0], S = Math.max(1, u);
            er("resize text box", async (k, N) => {
              const A = await tm(k.project, w, u).then(($) => Math.max(1, Math.ceil($.height)), () => C);
              return om(
                k.project,
                nt(k),
                "resize text box",
                [{ op: "resize", id: w, width: S, height: A }],
                Re(N),
                gt(N)
              );
            });
            return;
          }
          const b = {
            ...h,
            width: i === "width" ? Math.max(1, u) : h.width,
            height: i === "height" ? Math.max(1, u) : h.height
          }, x = [];
          for (const w of p) {
            const C = p.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? b.width : w.width,
              height: i === "height" ? b.height : w.height
            } : Nv(w, h, b), S = C.x - w.x, k = C.y - w.y;
            (S || k) && x.push({ op: "move", id: w.layer.id, dx: S, dy: k }), x.push({
              op: "resize",
              id: w.layer.id,
              width: C.width,
              height: C.height
            });
          }
          sn("resize selection", x);
        }
    };
    _c.push(c);
  }
}
let _c = [];
function ro(e) {
  const t = e ?? !ma();
  if (rm(t), !t) return;
  to("popover"), La(mt());
  const o = j.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = j.inspector.getBoundingClientRect().left + 8, s = j.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  j.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, j.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, j.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Cb = "assemblash-layer-clipboard-v1";
function ol() {
  if (!y.project || !y.document || Sn().length === 0) return !1;
  const e = Le(Me(y.document)), t = new Set(Sn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Cb, JSON.stringify({ project: y.project, layers: n })), he(Ge("editor.copiedLayers", n.length)), n.length > 0;
}
function Eb() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Cb) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Nb() {
  const e = Eb();
  if (!e || !y.project) {
    he(f("editor.nothingToPaste"), "error");
    return;
  }
  sn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function rl(e = "delete selection") {
  const t = mt();
  t.length === 0 || t.some((n) => !yt(n)) || sn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function ni(e) {
  const t = Sn()[0];
  if (!y.document || !t || Sn().length !== 1) return;
  const n = (o) => {
    const r = Le(Me(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !yt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Me(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !kn.size && !n(y.document) || ye(`send ${e}`, n);
}
function fa(e, t) {
  $t.open(oc(mt(), to("menu")), e, t);
}
function oc(e, t) {
  const n = e.length > 0 && e.every(yt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, p = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: p, run: () => {
      no(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => sr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    ol() && rl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    ol();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Nb, !Eb(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    sn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => rl(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => ni("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => ni("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => ni("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => ni("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ye("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ye("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ye(i ? "unlock layer" : "lock layer", c[0]) : c.length && sn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => os(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ye(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Oo("layers");
    const c = j.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Pr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Pr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Pr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Pr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Pr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Pr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ye("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ye("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Pr(e) {
  if (!y.document) return;
  const t = mt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ye("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = bb(ds());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ye("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function sl(e) {
  Xt(), Ve("open", () => Oa(e), "read");
}
const Da = /* @__PURE__ */ new Map();
let Pb = [];
function rc(e) {
  return e.record.state.document?.name ?? Da.get(e.id) ?? e.id;
}
const Tb = Z("project-tabs-root"), Yo = new gy(Tb, () => !Rt.active && ky()), HP = s1({
  images: Yo,
  activate: (e) => {
    ue.active?.id !== e && (Xt(), Ve("switch tab", () => Oa(e), "read"));
  },
  close: (e) => {
    Xt(), Ve("close tab", () => WP(e));
  },
  move: (e, t) => {
    ue.move(e, t) && (dn(), Jn());
  }
}, Tb);
function dn() {
  HP.setTabs(ue.all.map((e) => ({
    id: e.id,
    name: rc(e),
    active: e === ue.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), j.home.setAttribute("aria-pressed", String(ue.active === null));
}
async function qP(e) {
  const n = (await Ix(e)).pages.map((s) => s.project), o = XE(n, ue.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await Qd(s, dr(s))]);
  } catch (s) {
    for (const [a] of r) await Qh(a).catch(() => !1);
    throw s;
  }
  $a();
  for (const [s, a] of r) {
    const { entry: i } = ue.open(s, () => Wu(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ue.arrange(o.order), ue.setGroup(e, o.pages), await fs(ue.find(o.pages[0])), Jn(), he(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let Rd = Promise.resolve();
function Mb(e) {
  e.layerQuery = oa, e.historySnapshot = yn, e.activeDock = es, e.addSection = j.addPanel.classList.contains("collapsed") ? null : ha, e.templateDraft = Qn.draft(), e.templateOpen = e.addSection === "add-template-section" && j.openTemplates.hidden, Ut?.keep();
}
Pn.configure({
  status: Gu,
  discard: Zv,
  canSave: WE,
  failedWrites: () => vd,
  async save(e, t) {
    const n = await Rt.outcome("save tabs", async () => {
      if (vd !== t || y.drag || jt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Qr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      In(), Aa(), ue.active && Mb(ue.active.record);
      const o = Rb();
      await Rd, await Zh(o);
      const r = Bu(await Vh());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      qE({
        identity: e,
        active: o.active,
        home: !ue.active,
        runs: [...Qr.values()],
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
function Rb() {
  const e = ue.serialize();
  return e.active === null && Yt !== null && ue.has(Yt) && (e.active = Yt), e;
}
function Jn() {
  const e = Rb();
  Rd = Rd.then(() => Zh(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function $a() {
  iT(), nl?.();
  const e = ue.active;
  if (!e) return;
  const t = e.record;
  Xt(), eo.cancel(), In(), Aa(), xb(), Mb(t), y.drag = null, $t.close(), ro(!1), Gt(), Ib(), vi++, kd++, Nd++, fo.clear();
}
function Ib() {
  Yi(null), bi = null, delete j.canvasImage.dataset.previewName, Gi = null, Xn = null, ss();
}
function Xo(e) {
  e?.id !== y.project && yo.close(), ue.activate(e?.id ?? null), e && (Xd(e.id), xn.snapshot().visible && (xn.hide(), ha === "add-fonts-section" && An()), j.canvasEmpty.hidden = !0), Yt = null;
  const t = e?.record;
  if (y = t?.state ?? qu(null), ay(y.document), Xh(y.project, y.document), oa = t?.layerQuery ?? "", yn = t?.historySnapshot ?? null, es = t?.activeDock ?? "layers", t && !wh) {
    wh = !0;
    const n = Ls("view");
    if ((n === "history" || n === "activity" || n === "properties") && (es = n), !an()) {
      const o = Ls("drawer");
      o === "closed" ? t.addSection = null : o && pa.some(([r]) => r === o) && (t.addSection = o);
    }
    j.structure.classList.toggle("dock-closed", Ls("dock") === "closed"), j.dockToggle.setAttribute("aria-expanded", String(ac())), Ad = Ls("panels") === "hidden";
  }
  if (yr(), $o.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) An();
    else if (t.addSection !== ha || j.addPanel.classList.contains("collapsed")) {
      const n = pa.find(([o]) => o === t.addSection);
      n && Cs(n[0], n[2]);
    }
  }
  dn();
}
async function Oa(e) {
  const t = ue.active, n = Yt;
  if (e && !ue.has(e) && !gf()) return;
  if (t && t.id === e) {
    y.selection = [], Gt(), await Id();
    return;
  }
  if ($a(), e === null) {
    Xo(null), qr(), Jn();
    return;
  }
  const o = ue.find(e);
  if (o) {
    await fs(o), Jn();
    return;
  }
  const { entry: r } = ue.open(e, () => Wu(e));
  try {
    Xo(r), await Id();
  } catch (s) {
    throw ue.close(r.id), Xo(null), Yt = n, t && ue.has(t.id) ? await fs(t).catch(() => qr()) : qr(), s;
  }
  dn(), Jn();
}
async function fs(e) {
  Xo(e);
  const t = e.record;
  if (!y.document) {
    await Id(t.templateDraft);
    return;
  }
  try {
    await wt();
  } catch (n) {
    throw mr(y.document), n;
  }
  await Qn.projectChanged(t.templateDraft), t.addSection === "add-template-section" && ic(t.templateOpen), sc(), dn(), he(f("projects.opened", { name: rc(e) }));
}
async function WP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = rc(t), o = ue.active === t;
  o && $a();
  const { next: r } = ue.close(e);
  Yt === e && (Yt = ue.all[0]?.id ?? null), Yo.forget(e), dn();
  const s = Jd(e);
  o && await Jy(), await s, Xu(e), await Qh(e), o && (r ? await fs(r) : (Xo(null), qr())), Jn(), he(f("tabs.closed", { name: n }));
}
async function UP(e) {
  const t = ue.find(e);
  if (!t) return;
  const n = ue.active === t;
  n && $a();
  const { next: o } = ue.close(e);
  Yt === e && (Yt = ue.all[0]?.id ?? null), Yo.forget(e), Jd(e), Xu(e), ml(e, null), n && (o ? await fs(o) : (Xo(null), qr())), dn(), Jn();
}
async function KP(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Bu(t);
  for (const s of o.projects)
    if (!(ue.has(s) || e && e.size <= mo && !e.has(s)))
      try {
        const a = await Qd(s, await Gl(s));
        va(s, nt({ project: s, document: a.id }));
        const { entry: i } = ue.open(s, () => Wu(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : Oi(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: hd().key })), Qr.set(Kl(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ue.size === 0) return;
  const r = ue.find(o.active) ?? ue.all[0];
  try {
    await fs(r);
  } catch (s) {
    It("open", s);
  }
  dn(), Jn();
}
function sc() {
  j.renameProject.disabled = !y.project, j.duplicateProject.disabled = !y.project, j.deleteProject.disabled = !y.project, j.reload.disabled = !y.project;
}
async function Id(e = null) {
  try {
    await wt();
  } catch (t) {
    const n = t instanceof Ne ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ne) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = Da.get(y.project) ?? y.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await gx(y.project, o), await wt(), he(f("projects.recovered"));
  }
  if (await Qn.projectChanged(e), sc(), dn(), he(f("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await vx(y.project);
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
    await wt(), he(f("projects.refreshed"));
  }, "read");
});
j.newProject.addEventListener("click", () => {
  $o.setOpen(!1), Ty.open();
});
let Yt = null;
async function Ab() {
  const e = ue.active;
  e && ($a(), Xo(null), Yt = e.id, qr());
}
function pf() {
  if (!ue.active) {
    j.canvasEmpty.scrollTop = 0;
    return;
  }
  Xt(), Ve("home", Ab, "read");
}
j.home.addEventListener("click", pf);
Z("home-logo").addEventListener("click", pf);
j.agents.addEventListener("click", () => {
  wd.open();
});
const pa = [
  ["add-text-section", "toolbar.textButton", j.addText],
  ["add-shape-section", "toolbar.elementsButton", j.addShape],
  ["add-upload-section", "toolbar.uploadsButton", j.addImage],
  ["add-template-section", "toolbar.templatesButton", j.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", j.addFonts]
];
function Lb(e) {
  for (const t of [j.selectTool, j.addText, j.addShape, j.addImage, j.templatesToggle, j.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ha = "add-text-section", wh = !1, Ad = !1;
function an() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function ac() {
  return an() ? j.structure.classList.contains("mobile-open") : !j.structure.classList.contains("dock-closed");
}
function Dn(e) {
  e && Lo(!1, !1), an() ? j.structure.classList.toggle("mobile-open", e) : (j.structure.classList.toggle("dock-closed", !e), y.project && hs("dock", e ? "open" : "closed")), j.dockToggle.setAttribute("aria-expanded", String(ac()));
}
function Vr() {
  return j.workspace.classList.contains("panels-hidden");
}
function Lo(e, t = !0) {
  if (e === Vr() || e && j.canvas.hidden) return;
  const n = document.activeElement, o = j.templatesPanel, r = n instanceof HTMLElement && [j.addPanel, j.structure, j.inspector, document.getElementById("selection-tools-root"), j.selectTool.closest(".toolrail"), j.positionPopover, o].some((s) => s?.contains(n));
  j.workspace.classList.toggle("panels-hidden", e), y.project && hs("panels", e ? "hidden" : "shown"), tx(e), e && (ro(!1), o.classList.contains("open") && (Qn.setOpen(!1), j.openTemplates.hidden = !1), r && (j.canvas.hidden ? j.panelsToggle.getClientRects().length > 0 ? j.panelsToggle : j.home : j.canvas).focus()), t && he(e ? f("panels.hiddenStatus", { keys: Wh("panels.toggle") }) : f("panels.shownStatus"));
}
let Ws = null;
function Cs(e = "add-text-section", t = j.addText) {
  Lo(!1, !1), ha = e, y.project && !an() && hs("drawer", e), ns.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !j.addPanel.contains(n) ? Ws = n : (j.addPanel.classList.contains("collapsed") || !Ws) && (Ws = t), j.addPanel.classList.remove("collapsed"), an() && Dn(!1);
  const o = pa.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  j.addPanelTitle.dataset.i18n = o, j.addPanelTitle.textContent = f(o);
  for (const [r] of pa) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  ic(e === "add-template-section"), j.addPanel.scrollTop = 0, Lb(t);
}
function ic(e = !0) {
  const t = e && Qn.isVisible();
  Qn.setOpen(t), j.openTemplates.hidden = t;
}
function An() {
  y.project && !an() && hs("drawer", "closed"), ns.setVisible(!1), j.addPanel.classList.add("collapsed"), Lb(j.selectTool);
}
function GP() {
  const e = Ws;
  An(), Ws = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : j.canvas.hidden || j.canvas.focus();
}
j.addPanelClose.addEventListener("click", An);
j.addText.addEventListener("click", () => Cs("add-text-section", j.addText));
j.addShape.addEventListener("click", () => Cs("add-shape-section", j.addShape));
j.addImage.addEventListener("click", () => Cs("add-upload-section", j.addImage));
j.templatesToggle.addEventListener("click", () => Cs("add-template-section", j.templatesToggle));
j.addFonts.addEventListener("click", () => {
  Ve("fonts", () => ar(), "read");
});
async function ar(e = !1) {
  Cs("add-fonts-section", j.addFonts), await ns.reload(), e && ns.focusInstall();
}
async function YP(e) {
  try {
    return ((await Dh()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class hf extends Error {
}
async function XP(e) {
  const t = at();
  t && await Ia(`add ${e}`, ls(t, []), (n, o) => JP(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      he(f("editor.addedText", { preset: f(o) }));
      const [r] = n ?? [];
      r && y.selection.join() === r && sr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof hf && ar(!0).catch((o) => It("fonts", o));
    }
  });
}
async function JP(e, t, n) {
  const o = await Ax(), r = (e === "caption" ? await YP(o) : void 0) ?? o[0];
  if (!r) throw new hf();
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
  return cr(
    t.project,
    nt(t),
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
    gt(n)
  );
}
async function ZP(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Sy, width: jy } } : { fill: Uu }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return cr(
    t.project,
    nt(t),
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
    gt(n)
  );
}
async function QP(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return cr(
    t.project,
    nt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Uu
    },
    Re(n),
    !1,
    gt(n)
  );
}
j.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = at();
  o && XP(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    er(
      `add ${s}`,
      (i, c) => ZP(s, i, c),
      r,
      () => he(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && Ea("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    er("add path", (i, c) => QP(a, i, c), r, () => he(f("editor.addedPath")));
  });
});
j.undo.addEventListener("click", () => Db("undo"));
j.redo.addEventListener("click", () => Db("redo"));
let xh = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? xh = t : (t || xh) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Db(e) {
  if (yo.isOpen() || !y.project) return;
  const t = Rt.lastWrite, n = yo.count(), o = [...yi].filter((a) => a.project === y.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: y.project, direction: e, done: !1 };
  yi.add(s), qi(), xs(e, async (a) => {
    t?.failed || yo.count() !== n || r && !r.done || (await eT(a, e), s.done = yo.count() === n);
  }).finally(() => {
    yi.delete(s), qi();
  });
}
async function eT(e, t) {
  const n = Ht.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await Ob(e, t, r.take);
      } catch (a) {
        if (!$b(a)) throw a;
      }
    const s = await Ld(e);
    if (!n?.find(s)) return Dd(e, t, s);
  }
  Dd(e, t, await Ld(e));
}
function $b(e) {
  return e instanceof Ne && e.code === "historyStepChanged";
}
async function Ld(e) {
  const t = await Vd(e);
  if (!t || t.undoStep === void 0) throw new Ne("editorTooOld", "no steps", null);
  return t;
}
function Dd(e, t, n, o = !1) {
  if (y.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    Ht.get(e)?.none(t), he(f(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  yo.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: gE(r),
      page: r.pageId === void 0 ? f("steps.pageList") : s < 0 ? f("steps.otherPage") : f("pages.pageName", { index: s + 1 }),
      by: Ht.get(e)?.isOwn(r.transaction) ? f("activity.you") : vE(r)
    }),
    confirm: () => {
      xs(t, async (a) => {
        if (a === e)
          try {
            await Ob(e, t, r.transaction);
          } catch (i) {
            if (!$b(i)) throw i;
            Dd(e, t, await Ld(e), !0);
          }
      });
    }
  }), Ve("follow", () => wt(), "background");
}
async function Ob(e, t, n) {
  const o = Co(), r = tr(), s = y.document && Et(y.document), a = await Lx(e, t, n);
  if (await Gl(e), y.project !== e) return;
  const i = st.get(e)?.root, c = i && r ? Dx(i, o, Co(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Hy(e, o, Co()), await wt(c.page), he(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (he(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Zu(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await Pd(d ? s : null, a, () => wt());
  }
}
j.exportButton.addEventListener("click", () => Py.open());
$x((e, t) => $d(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), at);
Ox(tT);
function tT(e) {
  er(
    "add asset",
    (t, n) => zb(t, n, e, gt(n)),
    void 0,
    (t) => he(f("uploads.addedVersion", { name: Qx(e), version: t.version }))
  );
}
function zb(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = $C(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return cr(e.project, nt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Re(t), !1, o);
}
async function Fb(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Hd(e.project, nt(e), n);
  if (!s || !a) throw new Ne("editorTooOld", "no revision", null);
  if (r !== Re(t) || s !== gt(t)) throw new Ne("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function _b(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && y.document && Ue(t) && !js(n, Et(y.document)));
    let c = n ? null : ls(t, []);
    if (n && !no(n, () => {
      c = ls(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : y.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Ia(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof Ne ? d.code === "malformedRequest" ? d.message : ys(d) : d instanceof hl ? Ny(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = at();
  if (!e) {
    he(f("generated.needsProject"), "error");
    return;
  }
  Cy.insert((t) => _b("insert generated layer", e, null, async (n, o) => {
    const r = await zx(n.project, nt(n), t, Re(o), gt(o));
    return { ...r, created: [r.layer] };
  }, (n) => he(f("generated.addedVersion", { version: n.version }))));
});
function $d(e, t, n, o = at()) {
  e && er(t === "svg" ? "add vector" : "add image", async (r, s) => {
    j.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Fb(r, s, e);
    return zb(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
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
  if (!t || !y.document) return;
  const n = j.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    $d(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  $d(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Oo(e) {
  es = e, y.project && hs("view", e), At();
}
j.historyShortcut.addEventListener("click", () => Oo("history"));
j.dockToggle.addEventListener("click", () => {
  const e = !ac();
  Dn(e), e && (an() && An(), j.layersTab.focus());
});
j.selectTool.addEventListener("click", () => {
  y.document && (An(), Qn.setOpen(!1), an() && Dn(!1), j.canvas.focus());
});
j.positionClose.addEventListener("click", () => ro(!1));
j.positionPopover.addEventListener("click", (e) => {
  const t = Ot.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || no(t, () => nT(e)) || La(mt());
});
function nT(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Sn().length > 0 && y.document) {
    const a = ds(), i = bb(a);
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
    const u = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? y.document.canvas.width - i.width : (y.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? y.document.canvas.height - i.height : (y.document.canvas.height - i.height) / 2;
    for (const m of mt())
      u.push({ op: "move", id: m.id, dx: p - i.x, dy: h - i.y });
    ro(!1), MP(`place layer ${t.title.toLowerCase()}`, u);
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
  s && (ro(!1), ye("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  ma() && !j.positionPopover.contains(t) && !j.inspector.contains(t) && ro(!1), $t.isOpen() && !j.contextMenu.contains(t) && $t.close();
});
j.openTemplates.addEventListener("click", () => {
  if (!Qn.isVisible()) {
    he(f("editor.noSlotsHint")), An(), Oo("properties"), Dn(!0);
    return;
  }
  ic(!0), j.templatesPanel.scrollIntoView({ block: "nearest" });
});
j.templatesClose.addEventListener("click", () => ic(!1));
j.zoomOut.addEventListener("click", () => ks(Ma() / 1.2));
j.zoomIn.addEventListener("click", () => ks(Ma() * 1.2));
j.zoomValue.addEventListener("click", () => ks(null));
j.zoom100.addEventListener("click", () => ks(1));
j.zoomFit.addEventListener("click", () => ks(null));
j.panelsToggle.addEventListener("click", () => Lo(!Vr()));
j.editCanvas.addEventListener("click", () => {
  $t.close(), y.selection = [], At(), dt(), ot(), Oo("properties"), Lo(!1, !1), Dn(!0);
});
function Bb(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || eo.active || j.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * j.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  _P(n, e.clientX, e.clientY);
}
j.stageViewport.addEventListener("wheel", Bb, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Bb(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? j.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    j.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
j.stageViewport.addEventListener("scroll", () => {
  !y.document || j.canvas.hidden || !Aa() || (Ct && (Ct.stale = !0), oo(), Ct || ws(!0));
}, { passive: !0 });
function Vb() {
  j.structure.classList.remove("mobile-open"), an() && (ns.setVisible(!1), j.addPanel.classList.add("collapsed")), j.dockToggle.setAttribute("aria-expanded", String(ac()));
}
const oT = new MutationObserver(tc);
for (const e of [j.workspace, j.addPanel, j.structure])
  oT.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Bc = j.statusChromeRoot.querySelector(".notice-stack");
Bc && new ResizeObserver(() => {
  const e = Bc.offsetHeight;
  j.workspace.style.setProperty("--notice-height", `${e}px`), j.workspace.toggleAttribute("data-notice", e > 0), tc();
}).observe(Bc);
window.addEventListener("resize", () => {
  tc(), Vb();
});
const rT = new ResizeObserver(tc);
rT.observe(j.stageViewport);
Vb();
let ps = !1, $r = null, mf = !1, Hb = !1, Hr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (mf = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  mf = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Hb = mf;
}, { capture: !0 });
j.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Hr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
j.stageViewport.addEventListener("pointerleave", () => {
  Hr = null;
});
j.canvas.addEventListener("blur", () => {
  delete j.canvas.dataset.pointerFocus;
});
function sT() {
  if (!Hr) return !1;
  const e = document.elementFromPoint(Hr.x, Hr.y);
  return e !== null && j.stageViewport.contains(e);
}
function aT(e) {
  e.pointerType !== "touch" && (Hr = { x: e.clientX, y: e.clientY }), !(!y.document || j.canvas.hidden) && (al(e.target) || (j.canvas.dataset.pointerFocus = "", document.activeElement !== j.canvas && j.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  hb(e) || e.code === "Space" && (ps && e.preventDefault(), ps = !1, j.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  ps = !1, j.stageViewport.classList.remove("pan-ready"), $r?.();
});
j.stageViewport.addEventListener("pointerdown", (e) => {
  if (aT(e), e.button !== 1 && !(ps && e.button === 0)) {
    In();
    return;
  }
  e.preventDefault(), e.stopPropagation(), $r?.();
  let t = { x: e.clientX, y: e.clientY };
  j.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (BP(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), j.stageViewport.classList.remove("panning"), $r === o && ($r = null), Ct && (In(), oo());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  $r = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const iT = _C(
  j.stage,
  j.overlay,
  () => !!(y.document && !y.drag && !jt && !eo.active && !y.editingText && !ps && !$r && !$t.isOpen() && !ma()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, At(), ot(), dt());
  }
), lT = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', qb = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function cT(e) {
  if (!y.document || j.canvas.hidden || y.editingText || ht.isOpen() || $t.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : al(t) || t.closest(qb) ? !1 : t === j.canvas || !Hb && sT() ? !0 : j.stageViewport.contains(t) && !t.closest(lT);
}
function al(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Wb() {
  if (y.drag || jt || y.editingText || ht.isOpen() || Uo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const p = _h.find((h) => h.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: u,
      hint: p ? Wh(p.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => j.newProject.click()), t("settings.openButton", "ph-gear-six", () => j.settings.click()), t("shortcuts.title", "ph-keyboard", Uo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => j.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    Ve("fonts", () => ar(), "read");
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", pf), t("export.openButton", "ph-export", () => j.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => j.reload.click()), j.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => j.undo.click()), j.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => j.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => j.panelsToggle.click());
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => j.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      j.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a);
    for (const { name: i, label: c, icon: d } of Fx)
      t(c, d, () => fl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        an() && An(), Dn(!0), Oo(i);
      });
    for (const [, i, c] of pa)
      c !== j.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of oc(mt(), to("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => j.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: f("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => ks(i / 100)
      });
  }
  for (const a of ue.all)
    e.push({
      id: `tab-${a.id}`,
      group: f("commands.open"),
      label: rc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ue.active && sl(a.id);
      }
    });
  for (const a of Pb) {
    const i = a.name || a.id;
    ue.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => sl(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => vf(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Le(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: Jb(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && Zb(i.id);
        }
      });
  const o = Yu(), r = o?.type === "text" && yt(o), s = Ot.get("palette") ?? null;
  for (const a of bo.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && no(s, () => {
          ye("change font", { op: "update", id: o.id, fontFamily: a });
        }) : Ve("fonts", async () => {
          await ar();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  $t.close(), ro(!1), Uo.open(e);
}
Z("command-palette").addEventListener("click", Wb);
window.addEventListener("keydown", (e) => {
  if (Uo.isOpen() || Pn.busy() || e.isComposing || e.defaultPrevented) return;
  if (eo.active) {
    e.preventDefault(), e.key === "Escape" && eo.cancel();
    return;
  }
  if (y.drag) {
    hb(e) || e.preventDefault();
    return;
  }
  const t = (h) => Mf(h, e).length > 0, n = e.target instanceof Element && e.target.closest(qb);
  if (!n && !ht.isOpen() && !y.editingText && !y.drag && !jt && (t("commands") || t("shortcuts") && !al(e.target))) {
    e.preventDefault(), t("commands") ? Wb() : Uo.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !ht.isOpen() && !$t.isOpen()) return;
  if (e.key === "Escape" && jt) {
    e.preventDefault(), or();
    return;
  }
  const o = Mf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Lo(!Vr());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && Js(e.target, ca()) !== null && !e.target.closest("form, .slot-row") || Xl(e.target) && e.target !== Xe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && j.structure.contains(e.target) && !j.canvas.hidden) {
    e.preventDefault(), j.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (al(e.target) && !a || pP.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === j.canvas && !j.canvas.hidden && !y.editingText && !ht.isOpen() && !$t.isOpen() && !j.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Lo(!Vr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!cT(e.target)) return;
    ps = !0, j.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (j.canvas.hidden) return;
    e.preventDefault(), fl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? j.redo : j.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), ol();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), mt().every(yt) && ol() && rl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Nb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = mt();
    h.length && h.every(yt) && sn("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = mt();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && ye("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(yt) && ye("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = j.canvas.getBoundingClientRect();
    fa(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if ($t.isOpen()) {
      $t.close(), j.canvas.focus();
      return;
    }
    if (ht.isOpen()) {
      ht.close();
      return;
    }
    if (!j.addPanel.classList.contains("collapsed") && !Vr()) {
      e.preventDefault(), GP();
      return;
    }
    y.selection = [], $t.close(), ro(!1), At(), dt(), ot();
    return;
  }
  const i = Yu(), c = mt();
  if (t("edit") && i?.type === "text" && yt(i)) {
    e.preventDefault(), sr(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !yt(h))) return;
  if (t("delete")) {
    e.preventDefault(), rl();
    return;
  }
  const d = e.shiftKey ? 10 : 1, p = {
    ArrowLeft: [-d, 0],
    ArrowRight: [d, 0],
    ArrowUp: [0, -d],
    ArrowDown: [0, d]
  }[e.key];
  if (p && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const h = yb(c.map((g) => g.id)), m = at();
    sn("nudge selection", h.map((g) => ({ op: "move", id: g, dx: p[0], dy: p[1] })), m, vr(m, h));
  }
});
function qr() {
  Xt(), Lo(!1, !1), Yd(null), j.canvas.hidden = !0, j.canvasControlsRoot.hidden = !0, j.canvasHints.hidden = !0, xb(), $P(), Ib(), ha === "add-fonts-section" && An(), Qn.setOpen(!1), j.canvasEmpty.hidden = !1, xn.show(), sc(), Lr(j.undo, !1), Lr(j.redo, !1), j.version.textContent = "–", At(), dt(), ot();
}
function gf() {
  return ue.size < Zr ? !0 : (he(f("home.tabLimit", { max: Zr }), "error"), !1);
}
async function Ub(e) {
  try {
    return await lc(e), !0;
  } catch (t) {
    const n = t instanceof Ne ? ys(t) : String(t);
    return he(f("home.createdClosed", { id: e, error: n }), "error"), xn.refresh(), !1;
  }
}
async function Kb(e, t) {
  try {
    await Promise.all([Hs.pause(e), Yo.pause(e), Jd(e), Jy()]);
    const n = await t();
    return Hs.forget(e), Yo.forget(e), xn.forget(e), Da.delete(e), n;
  } catch (n) {
    throw Xd(e), Hs.resume(e), Yo.resume(e), n;
  }
}
function Gb(e, t) {
  Ea("projects.renameTitle", "common.name", "projects.rename", (n) => {
    Ve("rename project", async () => {
      const o = await Kb(e, () => _x(e, n));
      he(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ue.find(e);
      r && ue.rename(e, o.project) && (r.record.state.project = o.project, JN(e, o.project), Xu(e), ml(e, null), Yt === e && (Yt = o.project), Xd(o.project), Jn()), await lc(), r && ue.active === r && ($o.setCurrentProject(o.project), await wt()), dn();
    });
  });
}
function vf(e, t) {
  Ea("projects.duplicateTitle", "common.name", "projects.duplicate", (n) => {
    Ve("copy project", async () => {
      if (!gf()) return;
      const o = await Bx(e, n);
      await Ub(o.id) && he(f("projects.duplicated", { name: t ?? e, newName: o.id }));
    });
  });
}
function Yb(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && Ve("delete project", async () => {
    await Kb(e, () => Vx(e)), await UP(e), he(f("projects.deleted", { name: n })), await lc();
  });
}
j.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (ht.isOpen() && ht.close(), Gb(e, y.document?.name ?? null));
});
j.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (ht.isOpen() && ht.close(), vf(e, y.document?.name ?? null));
});
j.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (ht.isOpen() && ht.close(), Yb(e, y.document?.name ?? null));
});
function il(e = mo + 1) {
  return pl("", e, { sort: "modified" });
}
async function Xb() {
  try {
    $o.setPageSets(await yx());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function lc(e, t = !1) {
  e && (j.search.value = "");
  const n = j.search.value.trim(), o = await (n ? pl(n) : il());
  yf(o.projects, n, o.unreadable), t || (Xb(), e ? await Oa(e) : await xn.refresh(n ? void 0 : o));
}
function yf(e, t, n = []) {
  Qb = Hu({ projects: [...e], unreadable: [...n] }), t || (Pb = e);
  for (const o of e) o.name && Da.set(o.id, o.name);
  $o.setProjects(e, t, y.project, n);
}
let ll = [], Hn = [], za = !1, xi = 0, Si = !1;
function Jb(e, t) {
  if (e.name) return e.name;
  const n = Ud(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${ge(t + 1)}`;
}
function Sh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Le(Me(e)).entries())
    t.set(o.id, Jb(o, n));
  return t;
}
function yr() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ue.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Sh(r)), t.get(r);
  }
  cx({
    agents: ll,
    polling: za,
    workspace: Yk(Hn, Da, e ? void 0 : n),
    project: e && y.project ? Xk(Hn, y.project, e.id, yn, Sh(e)) : []
  });
}
function Od(e) {
  ll = e, Wc(e.length);
}
async function jh(e) {
  return y.project !== e.project && await Oa(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (he(f("activity.layerMissing"), "error"), !1) : !0;
}
function Zb(e) {
  const t = y.document && Hx(y.document, e);
  if (!t) {
    he(f("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], dt(), ot(), At(), an() && Dn(!1), In();
  const n = Ma(), o = Ss();
  y.pan = {
    x: (j.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (j.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, uf(y.pan), oo(), j.canvas.focus({ preventScroll: !0 });
}
Xw({
  open() {
    if (!y.project) {
      Wx();
      return;
    }
    an() && An(), Dn(!0), Oo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    Ve("focus layer", async () => {
      !e.canFocus || !e.layerId || !await jh(e) || Zb(e.layerId);
    }, "read");
  },
  undo(e) {
    Ve("undo agent step", async () => {
      if (!(!e.canUndo || !await jh(e))) {
        try {
          const t = await qx(e.project, e.transaction, e.version);
          he(f("status.undoDone", { version: t.version }));
        } catch (t) {
          if (t instanceof Ne && (t.code === "agentStepChanged" || t.code === "versionConflict")) {
            await wt(), bf(), he(f("activity.agentStepChanged"), "error");
            return;
          }
          throw t;
        }
        await wt();
      }
    });
  }
});
async function bf() {
  const e = ++xi, t = Hn, n = ll;
  try {
    const o = await Ux();
    if (e !== xi || o.type !== "snapshot") return;
    n === ll && Od(o.agents);
    const r = Hn;
    Hn = Gk(o.activity, t, r);
    for (const { id: s, record: a } of ue.all) {
      const i = Hn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && qn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    yr();
  } catch {
    e === xi && za && ew();
  }
}
function dT(e) {
  switch (e.type) {
    case "agents":
      Od(e.agents), Yx(e.agents);
      return;
    case "snapshot":
      xi++, Od(e.agents), Hn = e.activity.slice().reverse(), qn(Si), Si && qs(), Si = !0;
      break;
    case "project": {
      const t = e.activity;
      Hn = Kk(Hn, t);
      const n = y.project === t.project && Po();
      if (qn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && qs(), n) return;
      break;
    }
    case "assets":
      qn(!1, e);
      break;
    case "workspace":
      qs(), bf(), qn(!0);
      return;
  }
  yr();
}
let Qb = "", kh = !0;
async function ew() {
  if (kh)
    try {
      const { count: e } = await Kx();
      (!Si || za) && Wc(e);
    } catch (e) {
      e instanceof Ne && e.code.startsWith("http4") && (kh = !1, Wc(null));
    }
}
let Xe = null;
function uT(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === j.search || e.target instanceof Node && j.canvasEmpty.contains(e.target) || uT(e.target) && (Xe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Xe && !(Xl(Xe) && Xe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Xe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Xe && (Xe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Xe || !Xl(Xe) || Xe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Xe = null);
}, !0);
function fT() {
  return Xe !== document.activeElement && (Xe = null), document.activeElement?.closest("[data-draft]") ? !0 : Xe instanceof HTMLInputElement && Xe.type === "number" && Ut?.form.contains(Xe) || Xe instanceof Element && Xe.closest("#guides-panel") ? !1 : Xe !== null;
}
function tw() {
  return document.visibilityState === "visible" && !Pn.busy() && !Uo.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !jt && !Ct && !y.editingText && !fT() && ra() && !document.body.classList.contains("stopped");
}
function Po() {
  return !bd && tw();
}
const qt = /* @__PURE__ */ new Map();
let Fa = !1, zd = 0, Fd, _d = !1, As = 0;
function qn(e, t) {
  if (ra()) {
    if (e)
      for (const { id: n, record: o } of ue.all) {
        const r = o.state.document;
        r && !qt.has(n) && qt.set(n, { project: n, documentId: r.id });
      }
    t && ue.has(t.project) && qt.set(t.project, t), (!t || t.project !== y.project) && (Fa = !0, zd++), cc();
  }
}
function cc(e = 0) {
  _d || document.visibilityState !== "visible" || !ra() || !Fa && !qt.size || (window.clearTimeout(Fd), !e && Po() ? mT() : Fd = window.setTimeout(() => cc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? qn(!1) : cc(), y.project && document.visibilityState === "visible" && qs();
});
async function pT(e) {
  const { project: t, documentId: n, edit: o } = e, r = ue.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ue.active, i = a ? yn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const c = await Rt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await ga(t, nt({ project: t, document: n }));
    if (ue.find(t) !== r || d.id !== n) return;
    if (!tw() || Rt.size) {
      qt.get(t) === e && qt.set(t, { ...e });
      return;
    }
    const u = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const p of [s, Et(s)]) Kh(p, gt(d));
    if (r === ue.active)
      u ? Gy() : mr(d), o?.actor.kind === "agent" && o.version === Re(d) && nx([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const h = new Set(Le(Me(d)).map(({ layer: m }) => m.id));
      p.state.selection = p.state.selection.filter((m) => h.has(m)), p.historySnapshot = null, ue.markChanged(t), y.project || yr(), dn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ne && d.code === "noSuchProject") {
      Fa = !0;
      return;
    }
    if (d instanceof Ne && d.code === "noSuchPage") {
      r === ue.active && bs(t);
      return;
    }
    throw d;
  }
}
async function hT() {
  const e = zd, t = j.search.value.trim(), n = await il();
  if (!Po()) return;
  if (xn.refresh(n, !0), !j.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await pl(t) : n;
    if (!Po() || t !== j.search.value.trim()) return;
    Hu(s) !== Qb && yf(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = mo + 1;
  for (; o.length === r && ue.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await il(r)).projects, !Po()) return;
  for (const { id: s, record: a } of ue.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !qt.has(s) && qt.set(s, { project: s, documentId: i.id });
  }
  e === zd && (Fa = !1);
}
async function mT() {
  _d = !0;
  try {
    const e = y.project && qt.get(y.project), t = [...qt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Po()) break;
      qt.get(n.project) === n && (await pT(n), qt.get(n.project) === n && Po() && qt.delete(n.project));
    }
    Fa && Po() && await hT(), As = 0;
  } catch {
    As = Math.min(5e3, As ? As * 2 : 300);
  } finally {
    _d = !1, cc(As);
  }
}
const gT = Jk({
  receive: dT,
  polling(e) {
    za = e, yr(), qs();
  },
  poll() {
    document.visibilityState === "visible" && (bf(), qn(!1), y.project && st.get(y.project) && bs(y.project));
  }
});
j.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && Ve("stop", async () => {
    await Gx(), gT(), window.clearTimeout(Fd), j.shutdown.disabled = !0, document.body.classList.add("stopped"), he(f("app.stopped"));
  });
});
Ve("start", async () => {
  const [e, t] = await Promise.all([IN, RN]), n = Bu(t).projects.length === 0 ? requestAnimationFrame(() => xn.showLoading()) : null, o = await MN;
  n !== null && cancelAnimationFrame(n), j.shutdown.hidden = !e.canShutdown, rs = JC(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Xb();
  ew(), Iy();
  const s = "error" in o ? null : o;
  s && yf(s.projects, "", s.unreadable);
  const a = await UE();
  if (await KP(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ue.active && await Ab(), ue.active || (dn(), sc(), "error" in o ? xn.showError(o.error) : xn.show(o)), await Promise.all([r, HN]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ue.find(c.id)?.record.state.document?.id !== c.document) ? he(`${f("updates.partial")}${i}`, "error") : (Zv(), he(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else he(f("status.ready", { version: e.version }));
}, "read");
