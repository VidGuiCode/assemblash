import { m as Bh, n as Jc, c as io, u as ct, a as ml, b as Vh, d as kw, O as Ni, g as ar, F as Cw, e as Ew, f as Hh, A as qh, P as Xt, i as Nw, h as gl, j as Qd, C as Uh, k as Wh, l as Kh, R as Gh, o as Yh, s as Xh, p as Pw, q as Tw, r as Rw, t as Mw, v as Iw, w as Aw, x as Lw, y as Dw, z as $w, B as Ow, D as $f, E as zw, G as bc, H as Fw, I as _w, J as Bw, K as Of, L as zf, M as Vw, N as Pi, Q as Ne, S as Hw, T as Re, U as Ti, V as qw, W as Xo, X as Jh, Y as Uw, Z as Ri, _ as vl, $ as Zc, a0 as Ww, a1 as Zh, a2 as Kw, a3 as Ff, a4 as Gw, a5 as Yw, a6 as Xw, a7 as _f, a8 as Qh, a9 as Bf, aa as em, ab as ir, ac as ma, ad as tm, ae as yl, af as ga, ag as Jw, ah as eu, ai as tu, aj as Vf, ak as nm, al as ai, am as gn, an as Zw, ao as Qw, ap as om, aq as ex, ar as nu, as as tx, at as nx, au as ox, av as rx, aw as rm, ax as _s, ay as Hf, az as De, aA as Pe, aB as Ws, aC as Mi, aD as sx, aE as ax, aF as qf, aG as ix, aH as ou, aI as lx, aJ as sm, aK as Bs, aL as Qc, aM as bl, aN as Ii, aO as _n, aP as cx, aQ as Ls, aR as hs, aS as am, aT as dx, aU as ux, aV as ed, aW as td, aX as fx, aY as px, aZ as hx, a_ as im, a$ as Jo, b0 as lm, b1 as mx, b2 as Uf, b3 as gx, b4 as vx, b5 as yx, b6 as bx, b7 as Wf, b8 as wx, b9 as xx, ba as va, bb as jx, bc as cm, bd as wt, be as lr, bf as dm, bg as ya, bh as um, bi as Sx, bj as kx, bk as Cx, bl as fm, bm as Ex, bn as Nx, bo as ru, bp as Px, bq as cr, br as su, bs as Tx, bt as Rx, bu as Mx, bv as pm, bw as au, bx as Ix, by as wl, bz as iu, bA as Ax, bB as Lx, bC as Kf, bD as Dx, bE as $x, bF as hm, bG as Ox, bH as zx, bI as mm, bJ as Fx, bK as gm, bL as _x, bM as lu, bN as vm, bO as Bx, bP as cu, bQ as Vx, bR as ba, bS as Hx, bT as ym, bU as bm, bV as qx, bW as Ux, bX as du, bY as Wx, bZ as xl, b_ as Kx, b$ as Gx, c0 as Yx, c1 as wm, c2 as Xx, c3 as Jx, c4 as Zx, c5 as Gf, c6 as xm, c7 as jm, c8 as Qx, c9 as e0, ca as t0, cb as n0, cc as o0, cd as r0, ce as s0, cf as a0, cg as i0, ch as l0, ci as c0, cj as d0, ck as u0, cl as f0, cm as p0, cn as h0, co as m0, cp as nd, cq as g0, cr as v0, cs as y0, ct as b0, cu as w0, cv as x0 } from "./chunk-main.js";
import { K as Ai, r as v, M as j0, z as jl, p as Ur, t as Rn, N as S0, O as k0, f as we, u as ie, C as Sm, F as dr, Q as uu, j as l, B as se, a as Fe, c as Ye, x as tt, b as un, S as Yt, E as C0, i as eo, V as Sl, D as Li, P as rn, v as km, W as Cm, X as E0, Y as N0, Z as P0, _ as fu, $ as pu, U as In, a0 as Do, d as Nt, w as qt, g as jt, k as nt, I as an, a1 as Di, l as T0, H as kl, a2 as ms, h as Em, a3 as R0, e as Cl, A as wn, R as Tr, a4 as Yf, a5 as ii, L as Nm, m as Be, n as Ie, T as X, o as te, G as xe, a6 as M0, J as $i } from "./chunk-mantine-root.js";
import { u as I0, I as en, T as Xf, S as he } from "./chunk-Title.js";
import { t as p, formatCount as We, formatNumber as fe, getLocale as Ro, readNumber as Pm, numberText as A0, setLocale as L0 } from "./i18n.js";
function Oi(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function D0(e, t) {
  return e in t ? Ai(t[e]) : Ai(e);
}
function $0(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: D0(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Or(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function ko(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function O0(e, t) {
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
function El(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Ar(e), i = v.useRef(0), c = v.useRef(0), d = v.useRef(null), u = v.useMemo(() => {
    const f = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = f._isFirstCall;
      f._isFirstCall = !1;
      function g() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, f._isFirstCall = !0, f._hasPendingCallback = !1;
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
        }, j = () => {
          i.current !== 0 && (g(), a(...h));
        }, k = () => {
          g();
        };
        f.flush = j, f.cancel = k, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (r && !m) {
        f._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (g(), a(...h));
        }, j = () => {
          g();
        };
        f.flush = C, f.cancel = j;
        const k = () => {
          g();
        };
        i.current = window.setTimeout(k, n), y();
        return;
      }
      f._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (g(), a(...h));
      }, w = () => {
        g();
      };
      f.flush = x, f.cancel = w, i.current = window.setTimeout(x, n), y();
    }, {
      flush: () => {
      },
      cancel: () => {
      },
      isPending: () => f._hasPendingCallback,
      _isFirstCall: !0,
      _hasPendingCallback: !1
    });
    return f;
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
function z0(e, t) {
  return j0("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const F0 = (e) => (e + 1) % 1e6;
function _0() {
  const [, e] = v.useReducer(F0, 0);
  return e;
}
function B0(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Tm(e) {
  return {
    x: ko(e.x, 0, 1),
    y: ko(e.y, 0, 1)
  };
}
function Rm(e, t, n = "ltr") {
  const o = v.useRef(!1), r = v.useRef(!1), s = v.useRef(0), a = v.useRef(null), [i, c] = v.useState(!1);
  return v.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: v.useCallback((d) => {
      const u = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const N = d.getBoundingClientRect();
            if (N.width && N.height) {
              const A = ko((j - N.left) / N.width, 0, 1);
              e({
                x: n === "ltr" ? A : 1 - A,
                y: ko((k - N.top) / N.height, 0, 1)
              });
            }
          }
        });
      }, f = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", g), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", g);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", g), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", g);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), f());
      }, g = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (j) => {
        m(), j.preventDefault(), x(j);
      }, x = (j) => u({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), m(), C(j);
      }, C = (j) => {
        j.cancelable && j.preventDefault(), u({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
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
function V0(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!O0(e[n], t[n])) return !1;
  return !0;
}
function H0(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return V0(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Jf(e, t) {
  v.useEffect(e, H0(t));
}
function q0(e, t, n = { autoInvoke: !1 }) {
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
function U0(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function W0() {
  const [e, t] = v.useState(!1);
  return jl(() => {
    t(typeof window < "u" && !K0() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function K0() {
  return navigator.userAgent.includes("OPR");
}
function G0(e, t, n) {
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
function Y0() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function X0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function wc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function zi(e) {
  return typeof e == "number" && e > 0;
}
function J0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, f] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (j) => {
    Rn.flushSync(() => f(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? X0(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Ur(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Rn.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = wc(d);
        if (!zi(N)) {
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
      Rn.flushSync(() => m("exiting"));
      const N = wc(d);
      if (!zi(N)) {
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
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const k = wc(d);
        k === u.height ? g({}) : y({ height: k }), m("entered"), c();
      } else u.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Bh(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Z0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function xc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Q0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = v.useEffectEvent(() => o?.()), c = v.useEffectEvent(() => n?.()), d = v.useRef(null), [u, f] = v.useState(r ? {} : a), [h, m] = v.useState(r ? "entered" : "exited"), g = (j) => {
    Rn.flushSync(() => f(j));
  }, y = (j) => {
    g((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Z0(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = v.useRef(0);
  Ur(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Rn.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const N = xc(d);
        if (!zi(N)) {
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
      Rn.flushSync(() => m("exiting"));
      const N = xc(d);
      if (!zi(N)) {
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
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const k = xc(d);
        k === u.width ? g({}) : y({ width: k }), m("entered"), c();
      } else u.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Bh(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Mm() {
  return typeof process < "u" && process.env, "development";
}
function Im(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function ej(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function li(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = li(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Bn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Bn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Nn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function wa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Zf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function tj({ keepTransitions: e } = {}) {
  const t = v.useRef(Jc), n = v.useRef(-1), o = v.use(S0), r = k0(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    o.setColorScheme(f), t.current = e ? () => {
    } : Zf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Zf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = z0("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function Fi(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...Fi(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const nj = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Am = we((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: f, orientation: h, ...m } = ie("Collapse", nj, e), g = Sm(), y = dr(), x = uu(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? Q0 : J0)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (u === "display-none" || g !== "test") ? u === "display-none" ? /* @__PURE__ */ l.jsx(se, {
      ...m,
      style: {
        ...Fi(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: f,
      children: t
    }) : /* @__PURE__ */ l.jsx(v.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(se, {
        ...m,
        style: s,
        ref: f,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(se, {
      ...m,
      style: s,
      ref: f,
      children: t
    }) : null;
  const j = C.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = u === "display-none" ? t : /* @__PURE__ */ l.jsx(v.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(se, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...Fi(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: f
    }),
    children: k
  });
});
Am.displayName = "@mantine/core/Collapse";
const [oj, fn] = io("ScrollArea.Root component was not found in tree");
function Mo(e, t) {
  const n = v.useEffectEvent(t);
  jl(() => {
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
function rj(e) {
  const { style: t, ...n } = e, o = fn(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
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
function sj(e) {
  const t = fn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(rj, { ...e }) : null;
}
const aj = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Lm(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ie("ScrollAreaRoot", aj, e), [i, c] = v.useState(null), [d, u] = v.useState(null), [f, h] = v.useState(null), [m, g] = v.useState(null), [y, x] = v.useState(null), [w, C] = v.useState(0), [j, k] = v.useState(0), [N, A] = v.useState(!1), [O, T] = v.useState(!1), L = ct(s, c);
  return /* @__PURE__ */ l.jsx(oj, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: u,
      content: f,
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
    children: /* @__PURE__ */ l.jsx(se, {
      ...a,
      ref: L,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Lm.displayName = "@mantine/core/ScrollAreaRoot";
function Dm(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Nl(e) {
  const t = Dm(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function $m(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function ij(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Qf(e, t, n = "ltr") {
  const o = Nl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = ij(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return $m([0, a], [0, i])(c);
}
function lj(e, t, n, o = "ltr") {
  const r = Nl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, f = o === "ltr" ? [0, u] : [u * -1, 0];
  return $m([c, d], f)(e);
}
function Om(e, t) {
  return e > 0 && e < t;
}
function bo(e) {
  return e ? parseInt(e, 10) : 0;
}
function Ho(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [cj, zm] = io("ScrollAreaScrollbar was not found in tree");
function Fm(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...f } = e, h = fn(), [m, g] = v.useState(null), y = ct(u, g), x = v.useRef(null), w = v.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = v.useEffectEvent(c), N = Ar(a), A = El(d, 10), O = (T) => {
    if (x.current) {
      const L = T.clientX - x.current.left, R = T.clientY - x.current.top;
      i({
        x: L,
        y: R
      });
    }
  };
  return v.useEffect(() => {
    const T = (L) => {
      const R = L.target;
      m?.contains(R) && k(L, j);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    m,
    j
  ]), v.useEffect(N, [t, N]), Mo(m, A), Mo(h.content, A), /* @__PURE__ */ l.jsx(cj, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Ar(o),
      onThumbPointerUp: Ar(r),
      onThumbPositionChange: N,
      onThumbPointerDown: Ar(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...f,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...f.style
      },
      onPointerDown: Ho(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: Ho(e.onPointerMove, O),
      onPointerUp: Ho(e.onPointerUp, (T) => {
        const L = T.target;
        L.hasPointerCapture(T.pointerId) && (T.preventDefault(), L.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const _m = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = fn(), [i, c] = v.useState(), d = v.useRef(null), u = ct(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Fm, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Nl(t)}px`
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.x),
    onDragScroll: (f) => e.onDragScroll(f.x),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + f.deltaX;
        e.onWheelScroll(m), Om(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: bo(i.paddingLeft),
          paddingEnd: bo(i.paddingRight)
        }
      });
    }
  });
};
_m.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Bm(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = fn(), [i, c] = v.useState(), d = v.useRef(null), u = ct(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Fm, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Nl(t)}px`,
      ...o
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.y),
    onDragScroll: (f) => e.onDragScroll(f.y),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + f.deltaY;
        e.onWheelScroll(m), Om(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: bo(i.paddingTop),
          paddingEnd: bo(i.paddingBottom)
        }
      });
    }
  });
}
Bm.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Pl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = ml(), r = fn(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Dm(i.viewport, i.content), u = {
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
  }, f = (h, m) => lj(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(_m, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Qf(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = f(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Bm, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Qf(h, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${m}px, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollTop = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollTop = f(h));
    }
  }) : null;
}
Pl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function hu(e) {
  const t = fn(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = El(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Mo(t.viewport, i), Mo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Pl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
hu.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Vm(e) {
  const { forceMount: t, ...n } = e, o = fn(), [r, s] = v.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(hu, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Vm.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function dj(e) {
  const { forceMount: t, ...n } = e, o = fn(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = El(() => a("idle"), 100);
  return v.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), v.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let u = c[d];
      const f = () => {
        const h = c[d];
        u !== h && (a("scrolling"), i()), u = h;
      };
      return c.addEventListener("scroll", f), () => c.removeEventListener("scroll", f);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Pl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: Ho(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: Ho(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function od(e) {
  const { forceMount: t, ...n } = e, o = fn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Vm, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(dj, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(hu, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Pl, { ...n }) : null;
}
od.displayName = "@mantine/core/ScrollAreaScrollbar";
function uj(e, t = () => {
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
function Hm(e) {
  const { style: t, ref: n, ...o } = e, r = fn(), s = zm(), { onThumbPositionChange: a } = s, i = ct(n, s.onThumbChange), c = v.useRef(void 0), d = El(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const f = () => {
        if (d(), !c.current) {
          const h = uj(u, a);
          c.current = h, a();
        }
      };
      return a(), u.addEventListener("scroll", f), () => u.removeEventListener("scroll", f);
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
    onPointerDownCapture: Ho(e.onPointerDownCapture, (u) => {
      const f = u.target.getBoundingClientRect(), h = u.clientX - f.left, m = u.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: Ho(e.onPointerUp, s.onThumbPointerUp)
  });
}
Hm.displayName = "@mantine/core/ScrollAreaThumb";
function rd(e) {
  const { forceMount: t, ...n } = e, o = zm();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(Hm, { ...n }) : null;
}
rd.displayName = "@mantine/core/ScrollAreaThumb";
function qm({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = fn(), a = ct(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, y = d >= u - f - 1;
      h > m && (g || y) && c.stopPropagation();
    }
  };
  return /* @__PURE__ */ l.jsx(se, {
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
qm.displayName = "@mantine/core/ScrollAreaViewport";
var mu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Um = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Wm = Ye((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": tt(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), $n = we((e) => {
  const t = ie("ScrollArea", Um, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: A, verticalScrollbarPosition: O, attributes: T, ...L } = t, [R, V] = v.useState(!1), [z, _] = v.useState(!1), [D, q] = v.useState(!1), F = v.useRef(!0), M = v.useRef(!1), E = v.useRef(!0), P = v.useRef(!1), $ = Fe({
    name: "ScrollArea",
    props: t,
    classes: mu,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Wm
  }), H = v.useRef(null), [I, B] = v.useState(null), K = v.useCallback((oe) => {
    B((ue) => ue === oe ? ue : oe);
  }, []), ee = Vh([
    h,
    H,
    K
  ]);
  return Mo(y === "present" ? I : null, () => {
    const oe = H.current;
    oe && (_(oe.scrollHeight > oe.clientHeight), q(oe.scrollWidth > oe.clientWidth));
  }), jl(() => {
    A && H.current && H.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Lm, {
    getStyles: $,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...$("root"),
    ...L,
    children: [
      /* @__PURE__ */ l.jsx(qm, {
        ...f,
        ...$("viewport", { style: f?.style }),
        ref: ee,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (oe) => {
          f?.onScroll?.(oe), m?.({
            x: oe.currentTarget.scrollLeft,
            y: oe.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: le, clientHeight: Me, scrollLeft: ae, scrollWidth: Y, clientWidth: re } = oe.currentTarget, pe = ue - (le - Me) >= -0.8, je = ue === 0;
          pe && !M.current && w?.(), je && !F.current && C?.(), M.current = pe, F.current = je;
          const ne = ae - (Y - re) >= -0.8, U = ae === 0;
          ne && !P.current && k?.(), U && !E.current && j?.(), P.current = ne, E.current = U;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(od, {
        ...$("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => V(!0),
        onMouseLeave: () => V(!1),
        children: /* @__PURE__ */ l.jsx(rd, { ...$("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(od, {
        ...$("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => V(!0),
        onMouseLeave: () => V(!1),
        children: /* @__PURE__ */ l.jsx(rd, { ...$("thumb") })
      }),
      /* @__PURE__ */ l.jsx(sj, {
        ...$("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
$n.displayName = "@mantine/core/ScrollArea";
const gu = we((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: g, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: A, ...O } = ie("ScrollAreaAutosize", Um, e), T = v.useRef(null), [L, R] = v.useState(null), V = v.useCallback((F) => {
    R((M) => M === F ? M : F);
  }, []), z = Vh([
    u,
    T,
    V
  ]), _ = v.useRef(!1), D = v.useRef(!1), q = v.useEffectEvent(() => {
    const F = T.current;
    if (!F || !A) return;
    const M = F.scrollHeight > F.clientHeight;
    M !== _.current && (D.current ? A(M) : (D.current = !0, M && A(!0)), _.current = M);
  });
  return Mo(A ? L : null, q), /* @__PURE__ */ l.jsx(se, {
    ...O,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ l.jsx(se, {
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
      children: /* @__PURE__ */ l.jsx($n, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: z,
        onScrollPositionChange: f,
        unstyled: h,
        variant: m,
        viewportProps: g,
        vars: w,
        scrollbars: y,
        onBottomReached: C,
        onTopReached: j,
        startScrollPosition: k,
        verticalScrollbarPosition: N,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
$n.classes = mu;
$n.varsResolver = Wm;
gu.displayName = "@mantine/core/ScrollAreaAutosize";
gu.classes = mu;
$n.Autosize = gu;
const fj = {
  duration: 100,
  transition: "fade"
};
function ep(e, t) {
  return {
    ...fj,
    ...t,
    ...e
  };
}
const [pj, lo] = io("ModalBase component was not found in tree");
function hj({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = uu() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function mj({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = un(e), [d, u] = v.useState(!1), [f, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = hj({
    opened: n,
    transitionDuration: m
  });
  return B0("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), kw({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: f,
    shouldLockScroll: g,
    setTitleMounted: u,
    setBodyMounted: h
  };
}
var Pn = function() {
  return Pn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Pn.apply(this, arguments);
};
function Km(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function gj(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var ci = "right-scroll-bar-position", di = "width-before-scroll-bar", vj = "with-scroll-bars-hidden", yj = "--removed-body-scroll-bar-size";
function jc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function bj(e, t) {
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
var wj = typeof window < "u" ? v.useLayoutEffect : v.useEffect, tp = /* @__PURE__ */ new WeakMap();
function xj(e, t) {
  var n = bj(null, function(o) {
    return e.forEach(function(r) {
      return jc(r, o);
    });
  });
  return wj(function() {
    var o = tp.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || jc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || jc(i, a);
      });
    }
    tp.set(n, e);
  }, [e]), n;
}
function jj(e) {
  return e;
}
function Sj(e, t) {
  t === void 0 && (t = jj);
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
function kj(e) {
  e === void 0 && (e = {});
  var t = Sj(null);
  return t.options = Pn({ async: !0, ssr: !1 }, e), t;
}
var Gm = function(e) {
  var t = e.sideCar, n = Km(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Pn({}, n));
};
Gm.isSideCarExport = !0;
function Cj(e, t) {
  return e.useMedium(t), Gm;
}
var Ym = kj(), Sc = function() {
}, Tl = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: Sc,
    onWheelCapture: Sc,
    onTouchMoveCapture: Sc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = Km(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, A = xj([n, t]), O = Pn(Pn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    u && v.createElement(N, { sideCar: Ym, removeScrollBar: d, shards: f, noRelative: m, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? v.cloneElement(v.Children.only(i), Pn(Pn({}, O), { ref: A })) : v.createElement(C, Pn({}, O, { className: c, ref: A }), i)
  );
});
Tl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Tl.classNames = {
  fullWidth: di,
  zeroRight: ci
};
var Ej = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Nj() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Ej();
  return t && e.setAttribute("nonce", t), e;
}
function Pj(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Tj(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Rj = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Nj()) && (Pj(t, n), Tj(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Mj = function() {
  var e = Rj();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Xm = function() {
  var e = Mj(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, Ij = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, kc = function(e) {
  return parseInt(e || "", 10) || 0;
}, Aj = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [kc(n), kc(o), kc(r)];
}, Lj = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Ij;
  var t = Aj(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Dj = Xm(), zr = "data-scroll-locked", $j = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(vj, ` {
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
  
  .`).concat(ci, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(di, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ci, " .").concat(ci, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(di, " .").concat(di, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(zr, `] {
    `).concat(yj, ": ").concat(i, `px;
  }
`);
}, np = function() {
  var e = parseInt(document.body.getAttribute(zr) || "0", 10);
  return isFinite(e) ? e : 0;
}, Oj = function() {
  v.useEffect(function() {
    return document.body.setAttribute(zr, (np() + 1).toString()), function() {
      var e = np() - 1;
      e <= 0 ? document.body.removeAttribute(zr) : document.body.setAttribute(zr, e.toString());
    };
  }, []);
}, zj = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  Oj();
  var s = v.useMemo(function() {
    return Lj(r);
  }, [r]);
  return v.createElement(Dj, { styles: $j(s, !t, r, n ? "" : "!important") });
}, sd = !1;
if (typeof window < "u")
  try {
    var qa = Object.defineProperty({}, "passive", {
      get: function() {
        return sd = !0, !0;
      }
    });
    window.addEventListener("test", qa, qa), window.removeEventListener("test", qa, qa);
  } catch {
    sd = !1;
  }
var jr = sd ? { passive: !1 } : !1, Fj = function(e) {
  return e.tagName === "TEXTAREA";
}, Jm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Fj(e) && n[t] === "visible")
  );
}, _j = function(e) {
  return Jm(e, "overflowY");
}, Bj = function(e) {
  return Jm(e, "overflowX");
}, op = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Zm(e, o);
    if (r) {
      var s = Qm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, Vj = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Hj = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Zm = function(e, t) {
  return e === "v" ? _j(t) : Bj(t);
}, Qm = function(e, t) {
  return e === "v" ? Vj(t) : Hj(t);
}, qj = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Uj = function(e, t, n, o, r) {
  var s = qj(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Qm(e, i), g = m[0], y = m[1], x = m[2], w = y - x - s * g;
    (g || w) && Zm(e, i) && (f += w, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(f) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, Ua = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, rp = function(e) {
  return [e.deltaX, e.deltaY];
}, sp = function(e) {
  return e && "current" in e ? e.current : e;
}, Wj = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Kj = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Gj = 0, Sr = [];
function Yj(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(Gj++)[0], s = v.useState(Xm)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = gj([e.lockRef.current], (e.shards || []).map(sp), !0).filter(Boolean);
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
    var w = Ua(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], N, A = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && A.type === "range")
      return !1;
    var T = window.getSelection(), L = T && T.anchorNode, R = L ? L === A || L.contains(A) : !1;
    if (R)
      return !1;
    var V = op(O, A);
    if (!V)
      return !0;
    if (V ? N = O : (N = O === "v" ? "h" : "v", V = op(O, A)), !V)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return Uj(z, x, y, z === "h" ? j : k);
  }, []), c = v.useCallback(function(y) {
    var x = y;
    if (!(!Sr.length || Sr[Sr.length - 1] !== s)) {
      var w = "deltaY" in x ? rp(x) : Ua(x), C = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && Wj(N.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(sp).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: Xj(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = v.useCallback(function(y) {
    n.current = Ua(y), o.current = void 0;
  }, []), f = v.useCallback(function(y) {
    d(y.type, rp(y), y.target, i(y, e.lockRef.current));
  }, []), h = v.useCallback(function(y) {
    d(y.type, Ua(y), y.target, i(y, e.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Sr.push(s), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, jr), document.addEventListener("touchmove", c, jr), document.addEventListener("touchstart", u, jr), function() {
      Sr = Sr.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, jr), document.removeEventListener("touchmove", c, jr), document.removeEventListener("touchstart", u, jr);
    };
  }, []);
  var m = e.removeScrollBar, g = e.inert;
  return v.createElement(
    v.Fragment,
    null,
    g ? v.createElement(s, { styles: Kj(r) }) : null,
    m ? v.createElement(zj, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Xj(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Jj = Cj(Ym, Yj);
var eg = v.forwardRef(function(e, t) {
  return v.createElement(Tl, Pn({}, e, { ref: t, sideCar: Jj }));
});
eg.classNames = Tl.classNames;
function tg({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: g, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: A, ...O }) {
  const { _id: T, titleMounted: L, bodyMounted: R, shouldLockScroll: V, setTitleMounted: z, setBodyMounted: _ } = mj({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: A
  }), { key: D, ...q } = N || {};
  return /* @__PURE__ */ l.jsx(Ni, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(pj, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: f,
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
        bodyMounted: R,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(eg, {
        enabled: V && g,
        ...q,
        children: /* @__PURE__ */ l.jsx(se, {
          ...O,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (x || ar("modal")).toString(),
            "--mb-shadow": C0(w),
            "--mb-padding": Yt(C)
          },
          children: y
        })
      }, D)
    })
  });
}
tg.displayName = "@mantine/core/ModalBase";
function Zj() {
  const e = lo();
  return v.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var Wr = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function ng({ className: e, ...t }) {
  const n = Zj(), o = lo();
  return /* @__PURE__ */ l.jsx(se, {
    id: n,
    className: eo({ [Wr.body]: !o.unstyled }, e),
    ...t
  });
}
ng.displayName = "@mantine/core/ModalBaseBody";
function og({ className: e, onClick: t, ...n }) {
  const o = lo();
  return /* @__PURE__ */ l.jsx(Sl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: eo({ [Wr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
og.displayName = "@mantine/core/ModalBaseCloseButton";
function rg({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = lo();
  return /* @__PURE__ */ l.jsx(Li, {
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
      className: eo({ [Wr.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Cw, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(rn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: eo({ [Wr.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
rg.displayName = "@mantine/core/ModalBaseContent";
function sg({ className: e, ...t }) {
  const n = lo();
  return /* @__PURE__ */ l.jsx(se, {
    component: "header",
    className: eo({ [Wr.header]: !n.unstyled }, e),
    ...t
  });
}
sg.displayName = "@mantine/core/ModalBaseHeader";
const Qj = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function eS(e) {
  const t = lo();
  return {
    ...Qj,
    ...t.transitionProps,
    ...e
  };
}
function ag({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = lo(), a = eS(t);
  return /* @__PURE__ */ l.jsx(Li, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Ew, {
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
ag.displayName = "@mantine/core/ModalBaseOverlay";
function tS() {
  const e = lo();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function ig({ className: e, ...t }) {
  const n = tS(), o = lo();
  return /* @__PURE__ */ l.jsx(se, {
    component: "h2",
    className: eo({ [Wr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
ig.displayName = "@mantine/core/ModalBaseTitle";
function nS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const oS = {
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
var lg = { root: "m_8bffd616" };
const xn = km((e) => {
  const t = ie("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: f, justify: h, wrap: m, direction: g, attributes: y, ...x } = t, w = Fe({
    name: "Flex",
    classes: lg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = dr(), j = Cm(), k = E0({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: u,
      align: f,
      justify: h,
      wrap: m,
      direction: g
    },
    theme: C,
    data: oS
  }), N = N0(), A = N && k.hasResponsiveStyles ? P0(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(fu, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(se, {
    ...w("root", {
      className: A,
      style: pu(k.inlineStyles)
    }),
    ...x
  })] });
});
xn.classes = lg;
xn.displayName = "@mantine/core/Flex";
function rS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function sS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = v.useRef(-1), i = v.useRef(e), [c, d] = v.useState(!1), [u, f] = v.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), N = window.getComputedStyle(t), A = bo(k.borderTopWidth) + bo(N.borderTopWidth), O = bo(k.borderLeftWidth) + bo(N.borderLeftWidth), T = {
      top: (x.top - w.top) / j - A,
      left: (x.left - w.left) / C - O,
      width: x.width / C,
      height: x.height / j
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
        rS(w.target, t) && (m(), f(!1));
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
  }, [s]), q0(() => {
    Mm() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), G0((x) => {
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
var cg = { root: "m_96b553a6" };
const dg = Ye((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Rl = we((e) => {
  const t = ie("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: y, ref: x, ...w } = t, C = uu(), j = Fe({
    name: "FloatingIndicator",
    classes: cg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: dg,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: N, hidden: A } = sS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), O = ct(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(se, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: A
    }, f],
    ...j("root"),
    ...w
  });
});
Rl.displayName = "@mantine/core/FloatingIndicator";
Rl.classes = cg;
Rl.varsResolver = dg;
const [aS, vu] = io("Accordion component was not found in the tree"), [iS, ug] = io("Accordion.Item component was not found in the tree");
var xa = {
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
const yu = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: f, mod: h, ...m } = ie("AccordionControl", null, e), { value: g } = ug(), y = vu(), x = y.isItemActive(g), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(In, {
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
        disabled: f
      },
      h
    ],
    onClick: (k) => {
      c?.(k), y.onChange(g);
    },
    type: "button",
    disabled: f,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(g),
    id: y.getControlId(g),
    onKeyDown: Hh({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(se, {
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
      i && /* @__PURE__ */ l.jsx(se, {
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
    children: j
  }) : j;
});
yu.displayName = "@mantine/core/AccordionControl";
yu.classes = xa;
const bu = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ie("AccordionItem", null, e), d = vu();
  return /* @__PURE__ */ l.jsx(iS, {
    value: { value: a },
    children: /* @__PURE__ */ l.jsx(se, {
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
bu.displayName = "@mantine/core/AccordionItem";
bu.classes = xa;
const wu = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ie("AccordionPanel", null, e), { value: u } = ug(), f = vu();
  return /* @__PURE__ */ l.jsx(Am, {
    ...f.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: f.isItemActive(u),
    transitionDuration: f.transitionDuration ?? 200,
    role: "region",
    id: f.getRegionId(u),
    "aria-labelledby": f.getControlId(u),
    keepMounted: i ?? f.keepMounted,
    keepMountedMode: c ?? f.keepMountedMode,
    ...d,
    children: /* @__PURE__ */ l.jsx("div", {
      ...f.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
wu.displayName = "@mantine/core/AccordionPanel";
wu.classes = xa;
const lS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, fg = Ye((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : tt(n),
  "--accordion-radius": o === void 0 ? void 0 : qt(o)
} })), ze = Do((e) => {
  const t = ie("Accordion", lS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: f, onChange: h, id: m, loop: g, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: A, radius: O, chevronIconSize: T, attributes: L, keepMounted: R, keepMountedMode: V, ...z } = t, _ = un(m), [D, q] = Nt({
    value: u,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (P) => Array.isArray(D) ? D.includes(P) : P === D, M = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const $ = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    q($);
  }, E = Fe({
    name: "Accordion",
    classes: xa,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    vars: i,
    varsResolver: fg
  });
  return /* @__PURE__ */ l.jsx(aS, {
    value: {
      isItemActive: F,
      onChange: M,
      getControlId: Oi(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: Oi(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(qh, { size: T }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: E,
      variant: A,
      unstyled: a,
      keepMounted: R,
      keepMountedMode: V
    },
    children: /* @__PURE__ */ l.jsx(se, {
      ...E("root"),
      id: _,
      ...z,
      variant: A,
      "data-accordion": !0,
      children: c
    })
  });
});
ze.classes = xa;
ze.varsResolver = fg;
ze.displayName = "@mantine/core/Accordion";
ze.Item = bu;
ze.Panel = wu;
ze.Control = yu;
ze.Chevron = qh;
var pg = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const hg = Ye((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : qt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ja = we((e) => {
  const t = ie("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: f, id: h, icon: m, withCloseButton: g, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...N } = t, A = Fe({
    name: "Alert",
    classes: pg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: hg
  }), O = un(h), T = u && `${O}-title` || void 0, L = `${O}-body`;
  return /* @__PURE__ */ l.jsx(se, {
    id: O,
    ...A("root", { variant: w }),
    variant: w,
    ...N,
    role: j || "alert",
    "aria-describedby": f ? L : void 0,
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
          }), f && /* @__PURE__ */ l.jsx("div", {
            id: L,
            ...A("message"),
            "data-variant": w,
            children: f
          })]
        }),
        g && /* @__PURE__ */ l.jsx(Sl, {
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
ja.classes = pg;
ja.varsResolver = hg;
ja.displayName = "@mantine/core/Alert";
function mg(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => mg(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function gg(e) {
  return e ? e.map((t) => mg(t)) : [];
}
function vg(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...vg(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Lt = {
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
const cS = { error: null }, yg = Ye((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": nt(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? jt(n, e) : void 0
} })), Sa = we((e) => {
  const t = ie("ComboboxChevron", cS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: f, ...h } = t, m = Fe({
    name: "ComboboxChevron",
    classes: Lt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: yg,
    attributes: u,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(se, {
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
      f
    ],
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
Sa.classes = Lt;
Sa.varsResolver = yg;
Sa.displayName = "@mantine/core/ComboboxChevron";
const [dS, tn] = io("Combobox component was not found in tree");
function bg({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(an.ClearButton, {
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
bg.displayName = "@mantine/core/ComboboxClearButton";
const xu = we((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ie("ComboboxDropdown", null, e), i = tn();
  return /* @__PURE__ */ l.jsx(Xt.Dropdown, {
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
xu.classes = Lt;
xu.displayName = "@mantine/core/ComboboxDropdown";
const uS = { refProp: "ref" }, wg = we((e) => {
  const { children: t, refProp: n, ref: o } = ie("ComboboxDropdownTarget", uS, e);
  if (tn(), !Nw(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Xt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
wg.displayName = "@mantine/core/ComboboxDropdownTarget";
const ju = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxEmpty", null, e), i = tn();
  return /* @__PURE__ */ l.jsx(se, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
ju.classes = Lt;
ju.displayName = "@mantine/core/ComboboxEmpty";
function Su({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = tn(), [c, d] = v.useState(null), u = (m) => {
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
const fS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, xg = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxEventsTarget", fS, e), u = gl(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = tn(), h = Su({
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
    [n]: ct(c, f.store.targetRef, Qd(u))
  });
});
xg.displayName = "@mantine/core/ComboboxEventsTarget";
const ku = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxFooter", null, e), i = tn();
  return /* @__PURE__ */ l.jsx(se, {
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
ku.classes = Lt;
ku.displayName = "@mantine/core/ComboboxFooter";
const Cu = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ie("ComboboxGroup", null, e), u = tn(), f = un(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(se, {
    role: "group",
    "aria-labelledby": h ? f : void 0,
    ...u.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ l.jsx("div", {
      id: f,
      ...u.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Cu.classes = Lt;
Cu.displayName = "@mantine/core/ComboboxGroup";
const Eu = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ComboboxHeader", null, e), i = tn();
  return /* @__PURE__ */ l.jsx(se, {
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
Eu.classes = Lt;
Eu.displayName = "@mantine/core/ComboboxHeader";
function jg({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
jg.displayName = "@mantine/core/ComboboxHiddenInput";
const Nu = we((e) => {
  const t = ie("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: f, disabled: h, selected: m, mod: g, ...y } = t, x = tn(), w = v.useId(), C = c || w;
  return /* @__PURE__ */ l.jsx(se, {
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
    onClick: (j) => {
      h ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), u?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), f?.(j);
    }
  });
});
Nu.classes = Lt;
Nu.displayName = "@mantine/core/ComboboxOption";
const Pu = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ie("ComboboxOptions", null, e), d = tn(), u = un(s);
  return v.useEffect(() => {
    d.store.setListId(u);
  }, [u]), /* @__PURE__ */ l.jsx(se, {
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
    onMouseDown: (f) => {
      f.preventDefault(), a?.(f);
    }
  });
});
Pu.classes = Lt;
Pu.displayName = "@mantine/core/ComboboxOptions";
const pS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Tu = we((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...f } = ie("ComboboxSearch", pS, e), h = tn(), m = h.getStyles("search"), g = Su({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(an, {
    ref: ct(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...f,
    __staticSelector: "Combobox"
  });
});
Tu.classes = Lt;
Tu.displayName = "@mantine/core/ComboboxSearch";
const hS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Sg = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ie("ComboboxTarget", hS, e), u = gl(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = tn(), h = Su({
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
  return /* @__PURE__ */ l.jsx(Xt.Target, {
    refProp: n,
    ref: ct(c, f.store.targetRef),
    children: m
  });
});
Sg.displayName = "@mantine/core/ComboboxTarget";
function mS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function gS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function vS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Ru({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = Nt({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = v.useRef(null), u = v.useRef(-1), f = v.useRef(null), h = v.useRef(null), m = v.useRef(-1), g = v.useRef(-1), y = v.useRef(-1), x = v.useCallback((F = "unknown") => {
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
  ]), j = v.useCallback(() => {
    const F = Nn(h.current);
    li(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((F) => {
    const M = Nn(h.current), E = li(`#${d.current}`, M), P = E ? Bn("[data-combobox-option]", E) : null;
    if (!P) return null;
    const $ = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return u.current = $, P?.[$] && !P[$].hasAttribute("data-combobox-disabled") ? (j(), P[$].setAttribute("data-combobox-selected", "true"), P[$].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[$].id) : null;
  }, [a, j]), N = v.useCallback(() => {
    const F = Nn(h.current), M = li(`#${d.current} [data-combobox-active]`, F);
    if (M) {
      const E = Bn(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === M);
      return k(E);
    }
    return k(0);
  }, [k]), A = v.useCallback(() => {
    const F = Nn(h.current), M = Bn(`#${d.current} [data-combobox-option]`, F);
    return k(gS(u.current, M, s));
  }, [k, s]), O = v.useCallback(() => {
    const F = Nn(h.current), M = Bn(`#${d.current} [data-combobox-option]`, F);
    return k(mS(u.current, M, s));
  }, [k, s]), T = v.useCallback(() => {
    const F = Nn(h.current), M = Bn(`#${d.current} [data-combobox-option]`, F);
    return k(vS(M));
  }, [k]), L = v.useCallback((F = "selected", M) => {
    if (typeof F == "number") {
      u.current = F;
      const E = Nn(h.current), P = Bn(`#${d.current} [data-combobox-option]`, E);
      M?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const E = Nn(h.current), P = Bn(`#${d.current} [data-combobox-option]`, E), $ = P.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      u.current = $, M?.scrollIntoView && P[$]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = v.useCallback(() => {
    u.current = -1, j();
  }, [j]), V = v.useCallback(() => {
    const F = Nn(h.current);
    Bn(`#${d.current} [data-combobox-option]`, F)?.[u.current]?.click();
  }, []), z = v.useCallback((F) => {
    d.current = F;
  }, []), _ = v.useCallback(() => {
    m.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), D = v.useCallback(() => {
    g.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = v.useCallback(() => u.current, []);
  return v.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(g.current), window.clearTimeout(y.current);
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
    selectPreviousOption: O,
    resetSelectedOption: R,
    updateSelectedOptionIndex: L,
    listId: d.current,
    setListId: z,
    clickSelectedOption: V,
    searchRef: f,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: D
  };
}
const yS = {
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
}, kg = Ye((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Di(t),
    "--combobox-option-padding": nt(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : tt(n),
    "--combobox-option-fz": Di(t),
    "--combobox-option-padding": nt(t, "combobox-option-padding")
  }
})), Le = (e) => {
  const t = ie("Combobox", yS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: L, elements: R, ...V }) => {
        R.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: L,
          elements: R,
          ...V
        }) : z && Object.assign(R.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = Ru(), N = a || k, A = Fe({
    name: m || "Combobox",
    classes: Lt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: kg
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(dS, {
    value: {
      getStyles: A,
      store: N,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(Xt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, bS = (e) => e;
Le.extend = bS;
Le.classes = Lt;
Le.varsResolver = kg;
Le.displayName = "@mantine/core/Combobox";
Le.Target = Sg;
Le.Dropdown = xu;
Le.Options = Pu;
Le.Option = Nu;
Le.Search = Tu;
Le.Empty = ju;
Le.Chevron = Sa;
Le.Footer = ku;
Le.Header = Eu;
Le.EventsTarget = xg;
Le.DropdownTarget = wg;
Le.Group = Cu;
Le.ClearButton = bg;
Le.HiddenInput = jg;
function Cg({ children: e, role: t }) {
  const n = v.use(T0);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Mu = v.createContext(null), wS = { hiddenInputValuesSeparator: "," }, Iu = Do(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: f, disabled: h, ...m } = ie("CheckboxGroup", wS, e), [g, y] = Nt({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const N = g.includes(k);
    !N && f && g.length >= f || y(N ? g.filter((A) => A !== k) : [...g, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!f) return !1;
    const k = g.includes(j), N = g.length >= f;
    return !k && N;
  }, C = g.join(d);
  return /* @__PURE__ */ l.jsx(Mu, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(an.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Cg, {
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
Iu.classes = an.Wrapper.classes;
Iu.displayName = "@mantine/core/CheckboxGroup";
var Eg = { card: "m_26775b0a" };
const Ng = v.createContext(null), xS = { withBorder: !0 }, Pg = Ye((e, { radius: t }) => ({ card: { "--card-radius": qt(t) } })), Ml = we((e) => {
  const t = ie("CheckboxCard", xS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: f, onClick: h, defaultChecked: m, onChange: g, indeterminate: y, attributes: x, ...w } = t, C = Fe({
    name: "CheckboxCard",
    classes: Eg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Pg,
    rootSelector: "card"
  }), j = v.use(Mu), k = typeof c == "boolean" ? c : j ? j.value.includes(f || "") : void 0, [N, A] = Nt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(Ng, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(In, {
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
        h?.(O), j?.onChange(f || ""), A(!N);
      }
    })
  });
});
Ml.displayName = "@mantine/core/CheckboxCard";
Ml.classes = Eg;
Ml.varsResolver = Pg;
var Tg = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const jS = {
  icon: Uh,
  variant: "filled",
  radius: "sm"
}, Rg = Ye((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = kl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": nt(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : qt(t),
    "--checkbox-color": s === "outline" ? c : jt(n, e),
    "--checkbox-icon-color": r ? jt(r, e) : wa(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Il = we((e) => {
  const t = ie("CheckboxIndicator", jS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: f, iconColor: h, autoContrast: m, checked: g, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = Fe({
    name: "CheckboxIndicator",
    classes: Tg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Rg,
    rootSelector: "indicator"
  }), N = v.use(Ng), A = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(se, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: O,
      disabled: w
    }, y],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: A,
      ...k("icon")
    })
  });
});
Il.displayName = "@mantine/core/CheckboxIndicator";
Il.classes = Tg;
Il.varsResolver = Rg;
var Mg = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const SS = Mg;
function Au({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: f, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...N }) {
  const A = Fe({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Mg,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(se, {
    ...A("root"),
    __vars: {
      "--label-fz": Di(h),
      "--label-lh": nt(h, "label-lh")
    },
    mod: [{ "label-position": m }, j],
    variant: x,
    size: h,
    ...N,
    children: /* @__PURE__ */ l.jsxs(se, {
      component: g,
      htmlFor: g === "label" ? d : void 0,
      ...A("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...A("labelWrapper"),
        "data-disabled": u || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(se, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
            ...A("label"),
            "data-disabled": u || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(an.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: c
          }),
          f && typeof f != "boolean" && /* @__PURE__ */ l.jsx(an.Error, {
            id: T,
            size: h,
            __inheritStyles: !1,
            ...A("error"),
            children: f
          })
        ]
      })]
    })
  });
}
Au.displayName = "@mantine/core/InlineInput";
var Ig = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const kS = {
  labelPosition: "right",
  icon: Uh,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Ag = Ye((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = kl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": nt(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : qt(t),
    "--checkbox-color": s === "outline" ? c : jt(n, e),
    "--checkbox-icon-color": r ? jt(r, e) : wa(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Cn = we((e) => {
  const t = ie("Checkbox", kS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: f, radius: h, wrapperProps: m, checked: g, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: A, iconColor: O, onChange: T, autoContrast: L, mod: R, attributes: V, readOnly: z, onClick: _, withErrorStyles: D, ref: q, ...F } = t, M = v.useRef(null), E = v.use(Mu), P = f || E?.size, $ = Fe({
    name: "Checkbox",
    props: t,
    classes: Ig,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: V,
    vars: i,
    varsResolver: Ag
  }), { styleProps: H, rest: I } = Em(F), B = un(u), K = [
    x ? `${B}-description` : void 0,
    w && typeof w != "boolean" ? `${B}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, ee = {
    checked: E?.value.includes(I.value) ?? g,
    onChange: (le) => {
      z || (E?.onChange(le), T?.(le));
    }
  }, oe = E?.isDisabled?.(I.value) ?? !1, ue = C || oe;
  return v.useEffect(() => {
    M.current && (M.current.indeterminate = k || !1, k ? M.current.setAttribute("data-indeterminate", "true") : M.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(Au, {
    ...$("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: B,
    size: P,
    labelPosition: y,
    label: d,
    description: x,
    error: w,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ee.checked || g || void 0,
    variant: j,
    ref: A,
    mod: R,
    attributes: V,
    inert: I.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(se, {
      ...$("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(se, {
        component: "input",
        id: B,
        ref: ct(M, q),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...$("input", {
          focusable: !0,
          variant: j
        }),
        ...I,
        ...ee,
        "aria-describedby": K,
        disabled: ue,
        inert: I.inert,
        type: "checkbox",
        onClick: (le) => {
          z && ee.checked === void 0 && le.preventDefault(), _?.(le);
        }
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...$("icon")
      })]
    })
  });
});
Cn.classes = {
  ...Ig,
  ...SS
};
Cn.varsResolver = Ag;
Cn.displayName = "@mantine/core/Checkbox";
Cn.Group = Iu;
Cn.Indicator = Il;
Cn.Card = Ml;
function Ks(e) {
  return "group" in e;
}
function Lg({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Ks(a) && r.push({
      group: a.group,
      items: Lg({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Ks(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function CS(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Dg(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Ks(n)) Dg(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function ES(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function $g({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Ks(e)) {
    const c = ES(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Wh, { className: Lt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Lt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Le.Option, {
      value: e.value,
      disabled: e.disabled,
      className: eo({ [Lt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx($g, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(Le.Group, {
    label: e.group,
    children: i
  });
}
function NS({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = tn();
  Dg(e);
  const N = typeof r == "string" ? (o || Lg)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = CS(N), O = N.map((T, L) => /* @__PURE__ */ l.jsx($g, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, Ks(T) ? `group-${typeof T.group == "string" ? T.group : L}` : `${T.value}`));
  return /* @__PURE__ */ l.jsx(Le.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Le.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx($n.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, A && g && /* @__PURE__ */ l.jsx(Le.Empty, { children: g })]
    })
  });
}
function PS(e) {
  const t = e.currentTarget;
  return Nn(t).activeElement !== t;
}
var Og = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const ap = { withShadow: !0 }, zg = Ye((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : qt(t),
  "--cs-size": tt(n)
} })), ur = km((e) => {
  const t = ie("ColorSwatch", ap, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: f, attributes: h, ...m } = ie("ColorSwatch", ap, t), g = Fe({
    name: "ColorSwatch",
    props: t,
    classes: Og,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: zg
  });
  return /* @__PURE__ */ l.jsxs(se, {
    ...g("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...g("alphaOverlay") }),
      u && /* @__PURE__ */ l.jsx("span", { ...g("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...g("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...g("childrenOverlay"),
        children: f
      })
    ]
  });
});
ur.classes = Og;
ur.varsResolver = zg;
ur.displayName = "@mantine/core/ColorSwatch";
function sn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function TS({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const RS = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function MS(e, t = "deg") {
  return Number(e) * (RS[t] || 1);
}
const IS = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function ip(e) {
  const t = IS.exec(e);
  return t ? TS({
    h: MS(t[1], t[2]),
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
function ad({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: sn(60 * (a < 0 ? a + 6 : a), 3),
    s: sn(r ? s / r * 100 : 0, 3),
    v: sn(r / 255 * 100, 3),
    a: o
  };
}
function id(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? ad({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : ad({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function AS(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => sn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...id(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...id(o),
    a: r
  };
}
const LS = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function lp(e) {
  const t = LS.exec(e);
  return t ? ad({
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
const Fg = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, DS = {
  hex: id,
  hexa: AS,
  rgb: lp,
  rgba: lp,
  hsl: ip,
  hsla: ip
};
function Ds(e) {
  for (const [, t] of Object.entries(Fg)) if (t.test(e)) return !0;
  return !1;
}
function Bo(e) {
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
  for (const [n, o] of Object.entries(Fg)) if (o.test(t)) return DS[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Al = v.createContext(null);
function Lu({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(se, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Lu.displayName = "@mantine/core/ColorPickerThumb";
var Ll = {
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
const gs = we((e) => {
  const t = ie("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: f, size: h = "md", focusable: m = !0, value: g, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...A } = t, O = Fe({
    name: j,
    classes: Ll,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = v.use(Al)?.getStyles || O, L = dr(), [R, V] = v.useState({
    y: 0,
    x: g / u
  }), z = v.useRef(R), _ = (E) => f ? Math.round(E * u) : E * u, { ref: D } = Rm(({ x: E, y: P }) => {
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
  Ur(() => {
    V({
      y: 0,
      x: g / u
    });
  }, [g]);
  const q = (E, P) => {
    E.preventDefault();
    const $ = Tm(P);
    c?.(_($.x)), d?.(_($.x));
  }, F = (E) => {
    switch (E.key) {
      case "ArrowRight":
        q(E, {
          x: R.x + 0.05,
          y: R.y
        });
        break;
      case "ArrowLeft":
        q(E, {
          x: R.x - 0.05,
          y: R.y
        });
    }
  }, M = y.map((E, P) => /* @__PURE__ */ v.createElement("div", {
    ...T("sliderOverlay"),
    style: E,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(se, {
    ...A,
    ref: ct(D, N),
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
    children: [M, /* @__PURE__ */ l.jsx(Lu, {
      position: R,
      ...T("thumb", { style: {
        top: tt(1),
        background: x
      } })
    })]
  });
});
gs.displayName = "@mantine/core/ColorSlider";
gs.classes = Ll;
const $S = { __staticSelector: "AlphaSlider" }, Du = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("AlphaSlider", $S, e);
  return /* @__PURE__ */ l.jsx(gs, {
    ...s,
    value: t,
    onChange: (a) => n?.(sn(a, 2)),
    onChangeEnd: (a) => o?.(sn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${tt(8)} ${tt(8)}`,
        backgroundPosition: `0 0, 0 ${tt(4)}, ${tt(4)} ${tt(-4)}, ${tt(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${tt(1)} inset, rgb(0, 0, 0, .15) 0 0 ${tt(4)} inset` }
    ]
  });
});
Du.displayName = "@mantine/core/AlphaSlider";
Du.classes = gs.classes;
function _g({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), f = i % 6;
  return {
    r: sn([
      a,
      d,
      c,
      c,
      u,
      a
    ][f] * 255),
    g: sn([
      u,
      a,
      a,
      d,
      c,
      c
    ][f] * 255),
    b: sn([
      c,
      c,
      u,
      a,
      a,
      d
    ][f] * 255),
    a: sn(o, 2)
  };
}
function cp(e, t) {
  const { r: n, g: o, b: r, a: s } = _g(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${sn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function dp({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${sn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function ui(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Bg(e) {
  const { r: t, g: n, b: o } = _g(e);
  return `#${ui(t)}${ui(n)}${ui(o)}`;
}
function OS(e) {
  const t = Math.round(e.a * 255);
  return `${Bg(e)}${ui(t)}`;
}
const Cc = {
  hex: Bg,
  hexa: (e) => OS(e),
  rgb: (e) => cp(e, !1),
  rgba: (e) => cp(e, !0),
  hsl: (e) => dp(e, !1),
  hsla: (e) => dp(e, !0)
};
function hn(e, t) {
  return t ? e in Cc ? Cc[e](t) : Cc.hex(t) : "#000000";
}
const zS = { __staticSelector: "HueSlider" }, $u = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ie("HueSlider", zS, e);
  return /* @__PURE__ */ l.jsx(gs, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${tt(1)} inset, rgb(0, 0, 0, .15) 0 0 ${tt(4)} inset` }]
  });
});
$u.displayName = "@mantine/core/HueSlider";
$u.classes = gs.classes;
function Vg({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: f } = v.use(Al), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: y } = Rm(({ x: C, y: j }) => {
    g.current = {
      x: C,
      y: j
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: j } = g.current;
      n({
        s: Math.round(C * 100),
        v: Math.round((1 - j) * 100)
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
  const x = (C, j) => {
    C.preventDefault();
    const k = Tm(j);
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
  return /* @__PURE__ */ l.jsxs(se, {
    ...f("saturation"),
    ref: y,
    ...u,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": hn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Lu, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Vg.displayName = "@mantine/core/Saturation";
function Hg({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = v.use(Al), f = a.map((h, m) => /* @__PURE__ */ v.createElement(ur, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Wh, {
    size: "35%",
    color: R0(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(se, {
    ...u.getStyles("swatches"),
    ...d,
    children: f
  });
}
Hg.displayName = "@mantine/core/Swatches";
const FS = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, qg = Ye((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": nt(t, "cp-preview-size"),
  "--cp-width": nt(t, "cp-width"),
  "--cp-body-spacing": Yt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": nt(t, "cp-thumb-size"),
  "--cp-saturation-height": nt(t, "cp-saturation-height")
} })), Dl = we((e) => {
  const t = ie("ColorPicker", FS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: f, onChangeEnd: h, withPicker: m, size: g, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: A, __staticSelector: O, mod: T, attributes: L, name: R, hiddenInputProps: V, ...z } = t, _ = Fe({
    name: O,
    props: t,
    classes: Ll,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: qg
  }), D = v.useRef(c || "hex"), q = v.useRef(""), F = v.useRef(-1), M = v.useRef(!1), E = c === "hexa" || c === "rgba" || c === "hsla", [P, $, H] = Nt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: f
  }), [I, B] = v.useState(Bo(P)), K = () => {
    window.clearTimeout(F.current), M.current = !0;
  }, ee = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      M.current = !1;
    }, 200);
  }, oe = (ue) => {
    B((le) => {
      const Me = {
        ...le,
        ...ue
      };
      return q.current = hn(D.current, Me), Me;
    }), $(q.current);
  };
  return Ur(() => {
    typeof d == "string" && Ds(d) && !M.current && B(Bo(d));
  }, [d]), Ur(() => {
    D.current = c || "hex", $(hn(D.current, I));
  }, [c]), /* @__PURE__ */ l.jsx(Al, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(se, {
      ..._("wrapper"),
      size: g,
      mod: [{ "full-width": N }, T],
      ...z,
      children: [
        R && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: R,
          value: P,
          ...V
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Vg, {
          value: I,
          onChange: oe,
          onChangeEnd: ({ s: ue, v: le }) => h?.(hn(D.current, {
            ...I,
            s: ue,
            v: le
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: y,
          onScrubStart: K,
          onScrubEnd: ee
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx($u, {
              value: I.h,
              onChange: (ue) => oe({ h: ue }),
              onChangeEnd: (ue) => h?.(hn(D.current, {
                ...I,
                h: ue
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: K,
              onScrubEnd: ee
            }), E && /* @__PURE__ */ l.jsx(Du, {
              value: I.a,
              onChange: (ue) => oe({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(hn(D.current, {
                  ...I,
                  a: ue
                }));
              },
              size: g,
              color: hn("hex", I),
              focusable: C,
              "aria-label": w,
              onScrubStart: K,
              onScrubEnd: ee
            })]
          }), E && /* @__PURE__ */ l.jsx(ur, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Hg, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: $,
          value: P,
          onChangeEnd: (ue) => {
            const le = hn(c, Bo(ue));
            A?.(le), h?.(le), H || B(Bo(ue));
          }
        })
      ]
    })
  });
});
Dl.classes = Ll;
Dl.varsResolver = qg;
Dl.displayName = "@mantine/core/ColorPicker";
function _S({ style: e, ...t }) {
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
var up = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const fp = {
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
}, Ug = Ye((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": nt(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": nt(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": nt(t, "ci-preview-size") }
})), ka = we((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], fp, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: A, readOnly: O, withPicker: T, swatches: L, disabled: R, leftSection: V, rightSection: z, swatchesPerRow: _, fullWidth: D, ...q } = I0("ColorInput", fp, e), F = Fe({
    name: "ColorInput",
    props: t,
    classes: up,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Ug
  }), { resolvedClassNames: M, resolvedStyles: E } = Cl({
    classNames: n,
    styles: o,
    props: t
  }), [P, $] = v.useState(!1), [H, I] = v.useState(""), [B, K] = Nt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: ee, open: oe } = W0(), ue = /* @__PURE__ */ l.jsx(wn, {
    ...h,
    ...F("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => oe().then((Y) => {
      if (Y?.sRGBHex) {
        const re = hn(N, Bo(Y.sRGBHex));
        K(re), x?.(re);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(_S, { ...F("eyeDropperIcon") })
  }), le = (Y) => {
    C?.(Y), $(!0);
  }, Me = (Y) => {
    a && K(H), j?.(Y), $(!1);
  }, ae = (Y) => {
    w?.(Y), $(!0);
  };
  return v.useEffect(() => {
    (Ds(B) || B.trim() === "") && I(B);
  }, [B]), Ur(() => {
    Ds(B) && K(hn(N, Bo(B)));
  }, [N]), /* @__PURE__ */ l.jsx(an.Wrapper, {
    ...A,
    classNames: M,
    styles: E,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Xt, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...i,
      classNames: M,
      styles: E,
      unstyled: r,
      withRoles: !1,
      disabled: O || T === !1 && (!Array.isArray(L) || L.length === 0),
      children: [/* @__PURE__ */ l.jsx(Xt.Target, { children: /* @__PURE__ */ l.jsx(an, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: M,
        styles: E,
        disabled: R,
        __staticSelector: "ColorInput",
        onFocus: le,
        onBlur: Me,
        onClick: ae,
        spellCheck: !1,
        value: B,
        onChange: (Y) => {
          const re = Y.currentTarget.value;
          K(re), Ds(re) && x?.(hn(N, Bo(re)));
        },
        leftSection: V || (c ? /* @__PURE__ */ l.jsx(ur, {
          color: Ds(B) ? B : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !R && !O && ee ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(Xt.Dropdown, {
        onMouseDown: (Y) => Y.preventDefault(),
        className: up.dropdown,
        children: /* @__PURE__ */ l.jsx(Dl, {
          __staticSelector: "ColorInput",
          value: B,
          onChange: K,
          onChangeEnd: x,
          format: N,
          swatches: L,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: E,
          classNames: M,
          onColorSwatchClick: () => f && $(!1),
          attributes: A.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
ka.classes = en.classes;
ka.varsResolver = Ug;
ka.displayName = "@mantine/core/ColorInput";
var Wg = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const BS = { orientation: "horizontal" }, Kg = Ye((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? jt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": nt(o, "divider-size")
} })), $l = we((e) => {
  const t = ie("Divider", BS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: f, mod: h, attributes: m, ...g } = t, y = Fe({
    name: "Divider",
    classes: Wg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Kg
  });
  return /* @__PURE__ */ l.jsx(se, {
    mod: [{
      orientation: d,
      withLabel: !!u
    }, h],
    role: "separator",
    ...y("root"),
    ...g,
    children: u && /* @__PURE__ */ l.jsx(se, {
      component: "span",
      mod: { position: f },
      ...y("label"),
      children: u
    })
  });
});
$l.classes = Wg;
$l.varsResolver = Kg;
$l.displayName = "@mantine/core/Divider";
const Gg = Do((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: f, ...h } = ie("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Kh(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: ct(f, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
Gg.displayName = "@mantine/core/FileButton";
const VS = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), HS = {
  valueComponent: VS,
  size: "sm"
}, Ol = Do((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "FileInput"
  ], HS, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: N, resetRef: A, classNames: O, styles: T, attributes: L, ...R } = t, V = v.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Cl({
    classNames: O,
    styles: T,
    props: t
  }), [D, q] = Nt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(D) ? D.length !== 0 : D !== null, M = /* @__PURE__ */ l.jsx(Sl, {
    ...g,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), E = h && F && !y;
  return v.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && V.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Gg, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: ct(V, A),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(en, {
      component: N || "button",
      rightSection: C,
      __clearSection: M,
      __clearable: E,
      __clearSectionMode: m,
      ...P,
      ...R,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: O,
      styles: T,
      attributes: L,
      children: F ? /* @__PURE__ */ l.jsx(f, { value: D }) : /* @__PURE__ */ l.jsx(an.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: L,
        children: k
      })
    })
  });
});
Ol.classes = en.classes;
Ol.displayName = "@mantine/core/FileInput";
const qS = [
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
], pp = {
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
function hp(e) {
  Object.keys(pp).forEach((t) => {
    e.style.setProperty(t, pp[t], "important");
  });
}
function US(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of qS) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let gt = null;
function WS(e, t, n = 1, o = 1 / 0) {
  gt || (gt = document.createElement("textarea"), gt.setAttribute("tabindex", "-1"), gt.setAttribute("aria-hidden", "true"), gt.setAttribute("aria-label", "autosize measurement"), hp(gt)), gt.parentNode === null && document.body.appendChild(gt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    gt.style[h] = a[h];
  }), hp(gt), gt.value = t;
  let c = i === "border-box" ? gt.scrollHeight + s : gt.scrollHeight - r;
  gt.value = t, c = i === "border-box" ? gt.scrollHeight + s : gt.scrollHeight - r, gt.value = "x";
  const d = gt.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let f = d * o;
  return i === "border-box" && (f = f + r + s), c = Math.min(f, c), [c, d];
}
function KS({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = ct(a, o), c = v.useRef(0), d = v.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const g = US(m);
    if (!g) return;
    const [y] = WS(g, m.value || m.placeholder || "x", t, e);
    c.current !== y && (c.current = y, m.style.setProperty("height", `${y}px`, "important"));
  }, f = v.useEffectEvent(u), h = (m) => {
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
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(g), g = requestAnimationFrame(f));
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
const Zo = we((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ie([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Mm() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(en, {
    component: d ? KS : "textarea",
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
Zo.classes = en.classes;
Zo.displayName = "@mantine/core/Textarea";
const [GS, vs] = io("Modal component was not found in tree");
var co = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const zl = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalBody", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(ng, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
zl.classes = co;
zl.displayName = "@mantine/core/ModalBody";
const Fl = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalCloseButton", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(og, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Fl.classes = co;
Fl.displayName = "@mantine/core/ModalCloseButton";
const _l = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ie("ModalContent", null, e), d = vs(), u = d.scrollAreaComponent || nS;
  return /* @__PURE__ */ l.jsx(rg, {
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
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${tt(d.yOffset)} * 2))` },
      children: a
    })
  });
});
_l.classes = co;
_l.displayName = "@mantine/core/ModalContent";
const Bl = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalHeader", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(sg, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Bl.classes = co;
Bl.displayName = "@mantine/core/ModalHeader";
const Vl = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalOverlay", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(ag, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Vl.classes = co;
Vl.displayName = "@mantine/core/ModalOverlay";
const YS = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ar("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Yg = Ye((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : qt(t),
  "--modal-size": nt(n, "modal-size"),
  "--modal-y-offset": tt(o),
  "--modal-x-offset": tt(r)
} })), Ca = we((e) => {
  const t = ie("ModalRoot", YS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: f, centered: h, xOffset: m, __staticSelector: g, attributes: y, ...x } = t, w = Fe({
    name: g,
    classes: co,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Yg
  });
  return /* @__PURE__ */ l.jsx(GS, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: f
    },
    children: /* @__PURE__ */ l.jsx(tg, {
      ...w("root"),
      "data-full-screen": f || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === $n.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ca.classes = co;
Ca.varsResolver = Yg;
Ca.displayName = "@mantine/core/ModalRoot";
const Xg = v.createContext(null);
function Jg({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(ar("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Xg, {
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
Jg.displayName = "@mantine/core/ModalStack";
const Hl = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ie("ModalTitle", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(ig, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Hl.classes = co;
Hl.displayName = "@mantine/core/ModalTitle";
const XS = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ar("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, dt = we((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...f } = ie("Modal", XS, e), h = v.use(Xg), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, u || ar("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    u
  ]), /* @__PURE__ */ l.jsxs(Ca, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : u,
    ...f,
    ...g,
    children: [n && /* @__PURE__ */ l.jsx(Vl, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(_l, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(Bl, { children: [t && /* @__PURE__ */ l.jsx(Hl, { children: t }), r && /* @__PURE__ */ l.jsx(Fl, { ...s })] }), /* @__PURE__ */ l.jsx(zl, { children: a })]
    })]
  });
});
dt.classes = co;
dt.displayName = "@mantine/core/Modal";
dt.Root = Ca;
dt.Overlay = Vl;
dt.Content = _l;
dt.Body = zl;
dt.Header = Bl;
dt.Title = Hl;
dt.CloseButton = Fl;
dt.Stack = Jg;
function JS(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function ZS(e) {
  return "group" in e;
}
function Ou({ data: e }) {
  if (ZS(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(Ou, { data: s }, s.value));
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
Ou.displayName = "@mantine/core/NativeSelectOption";
const QS = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Io = we((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ie([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], QS, e), c = gg(t).map((d, u) => /* @__PURE__ */ l.jsx(Ou, { data: d }, u));
  return /* @__PURE__ */ l.jsx(en, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Sa, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Io.classes = en.classes;
Io.displayName = "@mantine/core/NativeSelect";
function Zg(e, t) {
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
function vo() {
}
function ek(e) {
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
function wo(e) {
  return e == null;
}
function tk(e) {
  return typeof e == "number" && isNaN(e);
}
function Qg(e) {
  return wo(e) || tk(e) || typeof e == "number" && !isFinite(e);
}
function ev(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function nk(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function ok(e, t, n) {
  var o = nk(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function mp(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function zu(e, t) {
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
function rk(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function tv(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function gp(e, t) {
  return Array(t + 1).join(e);
}
function nv(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + gp("0", Math.abs(a)) + r : a >= i ? r = r + gp("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function vp(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = zu(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), f = s;
  s && Number(u[0]) && (f = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = tv(u[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + f + g + h;
}
function Fo(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var ov = ek(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), sk = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function ak(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ec(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function ik() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function lk(e) {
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
function ck(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function dk(e, t, n, o, r, s, a) {
  a === void 0 && (a = ck);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, u = e.length, f = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var g = 0, y = u; g < y; g++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: g
      });
      if (x && f[g] !== !0) {
        h[m] = g, f[g] = !0;
        break;
      }
    }
  }
  for (var w = o; w < d && (h[w] === -1 || !s(n[w])); )
    w++;
  var C = w === d || h[w] === -1 ? u : h[w];
  for (w = o - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > C ? C : o - j < C - o ? j : C;
}
function yp(e, t, n, o) {
  var r = e.length;
  if (t = ak(t, 0, r), o === "left") {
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
function uk(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Gs(e[n]) || Gs(e[n - 1]));
  return t;
}
function rv(e, t, n, o, r, s) {
  s === void 0 && (s = vo);
  var a = mp(function(g, y) {
    var x, w;
    return Qg(g) ? (w = "", x = "") : typeof g == "number" || y ? (w = typeof g == "number" ? nv(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = v.useState(function() {
    return a(wo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = mp(function(g, y) {
    g.formattedValue !== c.formattedValue && d({
      formattedValue: g.formattedValue,
      numAsString: g.value
    }), s(g, y);
  }), f = e, h = n;
  wo(e) && (f = c.numAsString, h = !0);
  var m = a(f, h);
  return v.useMemo(function() {
    d(m);
  }, [m.formattedValue]), v.useEffect(function() {
    if (!wo(t) && wo(e) && c.formattedValue !== "") {
      var g = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(g) ? void 0 : g
      }, { event: void 0, source: Kr.props });
    }
  }, []), [c, u];
}
function fk(e) {
  return e.replace(/[^0-9]/g, "");
}
function pk(e) {
  return e;
}
function hk(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = pk);
  var i = e.removeFormatting;
  i === void 0 && (i = fk);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = vo);
  var m = e.onKeyDown;
  m === void 0 && (m = vo);
  var g = e.onMouseUp;
  g === void 0 && (g = vo);
  var y = e.onFocus;
  y === void 0 && (y = vo);
  var x = e.onBlur;
  x === void 0 && (x = vo);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = uk);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = Gs);
  var k = e.isCharacterSame, N = Zg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = rv(w, c, !!d, a, i, u), O = A[0], T = O.formattedValue, L = O.numAsString, R = A[1], V = v.useRef(), z = v.useRef({ formattedValue: T, numAsString: L }), _ = function(W, J) {
    z.current = { formattedValue: W.formattedValue, numAsString: W.value }, R(W, J);
  }, D = v.useState(!1), q = D[0], F = D[1], M = v.useRef(null), E = v.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  v.useEffect(function() {
    return F(!0), function() {
      clearTimeout(E.current.setCaretTimeout), clearTimeout(E.current.focusTimeout);
    };
  }, []);
  var P = a, $ = function(W, J) {
    var de = parseFloat(J);
    return {
      formattedValue: W,
      value: J,
      floatValue: isNaN(de) ? void 0 : de
    };
  }, H = function(W, J, de) {
    W.selectionStart === 0 && W.selectionEnd === W.value.length || (Fo(W, J), E.current.setCaretTimeout = setTimeout(function() {
      W.value === de && W.selectionStart !== J && Fo(W, J);
    }, 0));
  }, I = function(W, J, de) {
    return yp(W, J, C(W), de);
  }, B = function(W, J, de) {
    var me = C(J), Se = dk(J, T, W, de, me, j, k);
    return Se = yp(J, Se, me), Se;
  }, K = function(W) {
    var J = W.formattedValue;
    J === void 0 && (J = "");
    var de = W.input, me = W.source, Se = W.event, be = W.numAsString, Ce;
    if (de) {
      var ut = W.inputValue || de.value, Ue = Ec(de);
      de.value = J, Ce = B(ut, J, Ue), Ce !== void 0 && H(de, Ce, J);
    }
    J !== T && _($(J, be), { event: Se, source: me });
  };
  v.useEffect(function() {
    var W = z.current, J = W.formattedValue, de = W.numAsString;
    (T !== J || L !== de) && _($(T, L), {
      event: void 0,
      source: Kr.props
    });
  }, [T, L]);
  var ee = M.current ? Ec(M.current) : void 0, oe = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  oe(function() {
    var W = M.current;
    if (T !== z.current.formattedValue && W) {
      var J = B(z.current.formattedValue, T, ee);
      W.value = T, H(W, J, T);
    }
  }, [T]);
  var ue = function(W, J, de) {
    var me = J.target, Se = V.current ? sk(V.current, me.selectionEnd) : ov(T, W), be = Object.assign(Object.assign({}, Se), { lastValue: T }), Ce = i(W, be), ut = P(Ce);
    if (Ce = i(ut, void 0), f && !f($(ut, Ce))) {
      var Ue = J.target, ke = Ec(Ue), Mt = B(W, T, ke);
      return Ue.value = T, H(Ue, Mt, T), !1;
    }
    return K({
      formattedValue: ut,
      numAsString: Ce,
      inputValue: W,
      event: J,
      source: de,
      input: J.target
    }), !0;
  }, le = function(W, J) {
    J === void 0 && (J = 0);
    var de = W.selectionStart, me = W.selectionEnd;
    V.current = { selectionStart: de, selectionEnd: me + J };
  }, Me = function(W) {
    var J = W.target, de = J.value, me = ue(de, W, Kr.event);
    me && h(W), V.current = void 0;
  }, ae = function(W) {
    var J = W.target, de = W.key, me = J.selectionStart, Se = J.selectionEnd, be = J.value;
    be === void 0 && (be = "");
    var Ce;
    de === "ArrowLeft" || de === "Backspace" ? Ce = Math.max(me - 1, 0) : de === "ArrowRight" ? Ce = Math.min(me + 1, be.length) : de === "Delete" && (Ce = me);
    var ut = 0;
    de === "Delete" && me === Se && (ut = 1);
    var Ue = de === "ArrowLeft" || de === "ArrowRight";
    if (Ce === void 0 || me !== Se && !Ue) {
      m(W), le(J, ut);
      return;
    }
    var ke = Ce;
    if (Ue) {
      var Mt = de === "ArrowLeft" ? "left" : "right";
      ke = I(be, Ce, Mt), ke !== Ce && W.preventDefault();
    } else de === "Delete" && !j(be[Ce]) ? ke = I(be, Ce, "right") : de === "Backspace" && !j(be[Ce]) && (ke = I(be, Ce, "left"));
    ke !== Ce && H(J, ke, be), m(W), le(J, ut);
  }, Y = function(W) {
    var J = W.target, de = function() {
      var me = J.selectionStart, Se = J.selectionEnd, be = J.value;
      if (be === void 0 && (be = ""), me === Se) {
        var Ce = I(be, me);
        Ce !== me && H(J, Ce, be);
      }
    };
    de(), requestAnimationFrame(function() {
      de();
    }), g(W), le(J);
  }, re = function(W) {
    W.persist && W.persist();
    var J = W.target, de = W.currentTarget;
    M.current = J, E.current.focusTimeout = setTimeout(function() {
      var me = J.selectionStart, Se = J.selectionEnd, be = J.value;
      be === void 0 && (be = "");
      var Ce = I(be, me);
      Ce !== me && !(me === 0 && Se === be.length) && H(J, Ce, be), y(Object.assign(Object.assign({}, W), { currentTarget: de }));
    }, 0);
  }, pe = function(W) {
    M.current = null, clearTimeout(E.current.focusTimeout), clearTimeout(E.current.setCaretTimeout), x(W);
  }, je = q && ik() ? "numeric" : void 0, ne = Object.assign({ inputMode: je }, N, {
    type: t,
    value: T,
    onChange: Me,
    onKeyDown: ae,
    onMouseUp: Y,
    onFocus: re,
    onBlur: pe
  });
  if (n === "text")
    return r ? Tr.createElement(Tr.Fragment, null, r(T, N) || null) : Tr.createElement("span", Object.assign({}, N, { ref: s }), T);
  if (o) {
    var U = o;
    return Tr.createElement(U, Object.assign({}, ne, { ref: s }));
  }
  return Tr.createElement("input", Object.assign({}, ne, { ref: s }));
}
function bp(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = ql(t), d = c.thousandSeparator, u = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && o, h = zu(e, a), m = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = tv(g, n, !!o)), d && (m = ok(m, d, i)), r && (m = r + m), s && (g = g + s), y && (m = "-" + m), e = m + (f && u || "") + g, e;
}
function ql(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function mk(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function gk(e, t) {
  return new RegExp("(^-)|[0-9]|" + ev(e), "g");
}
function vk(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function yk(e, t, n) {
  var o;
  t === void 0 && (t = lk(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, f = d.end, h = ql(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[f] === g;
  if (Gs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(M, E, P) {
    var $ = !1, H = !1;
    s.startsWith("-") ? $ = !1 : M.startsWith("--") ? ($ = !1, H = !0) : a.startsWith("-") && M.length === a.length ? $ = !1 : M[0] === "-" && ($ = !0);
    var I = $ ? 1 : 0;
    return H && (I = 2), I && (M = M.substring(I), E -= I, P -= I), { value: M, start: E, end: P, hasNegation: $ };
  }, C = w(e, u, f), j = C.hasNegation;
  o = C, e = o.value, u = o.start, f = o.end;
  var k = w(t.lastValue, c.start, c.end), N = k.start, A = k.end, O = k.value, T = e.substring(u, f);
  e.length && O.length && (N > O.length - a.length || A < s.length) && !(T && a.startsWith(T)) && (e = O);
  var L = 0;
  e.startsWith(s) ? L += s.length : u < s.length && (L = u), e = e.substring(L), f -= L;
  var R = e.length, V = e.length - a.length;
  e.endsWith(a) ? R = V : (f > V || f > e.length - a.length) && (R = f), e = e.substring(0, R), e = mk(j ? "-" + e : e, r), e = (e.match(gk(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(ev(g), "g"), function(M, E) {
    return E === z ? "." : "";
  });
  var _ = zu(e, r), D = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function bk(e, t) {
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
function wk(e) {
  var t = ql(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function xk(e) {
  e = wk(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = vo);
  var s = e.onBlur;
  s === void 0 && (s = vo);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = Zg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = ql(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(F) {
    return bp(F, e);
  }, j = function(F, M) {
    return yk(F, M, e);
  }, k = wo(f) ? u : f, N = h ?? vk(k, d, t);
  wo(f) ? wo(u) || (N = N || typeof u == "number") : N = N || typeof f == "number";
  var A = function(F) {
    return Qg(F) ? F : (typeof F == "number" && (F = nv(F)), N && typeof i == "number" ? vp(F, i, !!c) : F);
  }, O = rv(A(f), A(u), !!N, C, j, m), T = O[0], L = T.numAsString, R = T.formattedValue, V = O[1], z = function(F) {
    var M = F.target, E = F.key, P = M.selectionStart, $ = M.selectionEnd, H = M.value;
    if (H === void 0 && (H = ""), (E === "Backspace" || E === "Delete") && $ < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== $) {
      r(F);
      return;
    }
    E === "Backspace" && H[0] === "-" && P === d.length + 1 && n && Fo(M, 1), i && c && (E === "Backspace" && H[P - 1] === x ? (Fo(M, P - 1), F.preventDefault()) : E === "Delete" && H[P] === x && F.preventDefault()), w?.includes(E) && H[P] === x && Fo(M, P + 1);
    var I = a === !0 ? "," : a;
    E === "Backspace" && H[P - 1] === I && Fo(M, P - 1), E === "Delete" && H[P] === I && Fo(M, P + 1), r(F);
  }, _ = function(F) {
    var M = L;
    if (M.match(/\d/g) || (M = ""), o || (M = rk(M)), c && i && (M = vp(M, i, c)), M !== L) {
      var E = bp(M, e);
      V({
        formattedValue: E,
        value: M,
        floatValue: parseFloat(M)
      }, {
        event: F,
        source: Kr.event
      });
    }
    s(F);
  }, D = function(F) {
    return F === x ? !0 : Gs(F);
  }, q = function(F) {
    var M = F.currentValue, E = F.lastValue, P = F.formattedValue, $ = F.currentValueIndex, H = F.formattedValueIndex, I = M[$], B = P[H], K = ov(E, M), ee = K.to, oe = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return f === 0 && c && i && M[ee.start] === x && oe(M) < $ && oe(P) > H ? !1 : $ >= ee.start && $ < ee.end && w && w.includes(I) && B === x ? !0 : I === B;
  };
  return Object.assign(Object.assign({}, g), {
    value: R,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: q,
    onValueChange: V,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(F) {
      return bk(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function jk(e) {
  var t = xk(e);
  return Tr.createElement(hk, Object.assign({}, t));
}
function wp(e, t) {
  return /\d/.test(e) || e === t;
}
function Sk(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) wp(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (wp(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function kk(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Ck(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, y) => (s.has(g) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, f = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = kk(e, c + 1) === f ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function xp({ direction: e, style: t, ...n }) {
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
var ld = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const Ek = /^(0\.0*|-0(\.0*)?)$/, jp = /^-?0\d+(\.\d+)?\.?$/, Nk = /\.\d*0$/, sv = /^-?\d+\.$/;
function cd(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Nc(e) {
  return typeof e == "bigint";
}
function Pc(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || cd(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function av(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Tc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || av(e, t);
}
function $s(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Wa(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function fi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Pk(e) {
  return e.toString().replace(".", "").length;
}
function Tk(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Pk(t) < 14 && t !== "";
}
function Rk(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Rc = {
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
}, iv = Ye((e, { size: t }) => ({ controls: { "--ni-chevron-size": nt(t, "ni-chevron-size") } }));
function Sp(e, t) {
  return t ? `${e}.` : e;
}
function Mk(e, t) {
  const n = sv.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Sp(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : ko(r, t.min, t.max);
  return !t.trim && s === r ? e : Sp(s, n);
}
function Ik(e, t) {
  if (e === "" || e === "-") return e;
  const n = $s(e);
  return n === null ? e : t.clampBehavior === "blur" ? fi(n, t.min, t.max) : n;
}
const Gr = Do((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Rc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: f, min: h, step: m, hideControls: g, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: A, handlersRef: O, startValue: T, disabled: L, rightSectionPointerEvents: R, allowNegative: V, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: M, withKeyboardEvents: E, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: $, selectAllOnFocus: H, onMinReached: I, onMaxReached: B, onFocus: K, attributes: ee, ref: oe, ...ue } = t, le = V ?? !0, Me = M ?? !0, ae = Fe({
    name: "NumberInput",
    classes: ld,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: ee,
    vars: a,
    varsResolver: iv
  }), { resolvedClassNames: Y, resolvedStyles: re } = Cl({
    classNames: o,
    styles: r,
    props: t
  }), pe = v.useRef(Nc(d) || Nc(u) ? "bigint" : "number");
  Nc(d) ? pe.current = "bigint" : typeof d == "number" && (pe.current = "number");
  const je = pe.current === "bigint", [ne, U] = Nt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), W = F !== void 0 && q !== void 0, J = v.useRef(null), de = v.useRef(null), me = v.useRef(0), Se = typeof h == "number" ? h : void 0, be = typeof f == "number" ? f : void 0, Ce = typeof m == "number" ? m : Rc.step, ut = typeof T == "number" ? T : Rc.startValue, Ue = Wa(h), ke = Wa(f), Mt = Wa(m) ?? BigInt(1), $e = Wa(T) ?? BigInt(0), zn = (Z) => !av(Z, le) || Me && jp.test(Z) ? Z : $s(Z) ?? Z, uo = (Z) => {
    const ge = Number(Z);
    return Number.isSafeInteger(ge) ? ge : void 0;
  }, Ve = (Z, ge) => {
    ge.source === "event" && U(je ? zn(Z.value) : Tk(Z.floatValue, Z.value) && !Ek.test(Z.value) && !(Me && jp.test(Z.value)) && !Nk.test(Z.value) && !sv.test(Z.value) ? Z.floatValue : Z.value), c?.(Z, ge);
  }, nn = (Z) => {
    const ge = String(Z).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ge ? Math.max(0, (ge[1] ? ge[1].length : 0) - (ge[2] ? +ge[2] : 0)) : 0;
  }, Ut = (Z) => {
    J.current && typeof Z < "u" && J.current.setSelectionRange(Z, Z);
  }, Fn = v.useRef(Jc);
  Fn.current = () => {
    if (je) {
      if (!Tc(ne, le)) return;
      let Ae;
      const He = ne;
      if (typeof He == "bigint") {
        const et = He + Mt;
        ke !== void 0 && et > ke && B?.(), Ae = ke !== void 0 && et > ke ? ke : et;
      } else if (typeof He == "string" && He !== "") {
        const et = $s(He);
        if (et === null) return;
        const Oe = et + Mt;
        ke !== void 0 && Oe > ke && B?.(), Ae = ke !== void 0 && Oe > ke ? ke : Oe;
      } else Ae = fi($e, Ue, ke);
      const Ke = Ae.toString();
      U(Ae), c?.({
        floatValue: uo(Ae),
        formattedValue: Ke,
        value: Ke
      }, { source: "increment" }), setTimeout(() => Ut(J.current?.value.length), 0);
      return;
    }
    if (!Pc(ne)) return;
    let Z;
    const ge = nn(ne), ft = nn(Ce), mt = Math.max(ge, ft), _e = 10 ** mt;
    if (!cd(ne) && (typeof ne != "number" || Number.isNaN(ne))) Z = ko(ut, Se, be);
    else if (be !== void 0) {
      const Ae = (Math.round(Number(ne) * _e) + Math.round(Ce * _e)) / _e;
      Ae > be && B?.(), Z = Ae <= be ? Ae : be;
    } else Z = (Math.round(Number(ne) * _e) + Math.round(Ce * _e)) / _e;
    const Qe = Z.toFixed(mt);
    U(parseFloat(Qe)), c?.({
      floatValue: parseFloat(Qe),
      formattedValue: Qe,
      value: Qe
    }, { source: "increment" }), setTimeout(() => Ut(J.current?.value.length), 0);
  };
  const fo = v.useRef(Jc);
  fo.current = () => {
    if (je) {
      if (!Tc(ne, le)) return;
      let He;
      const Ke = Ue !== void 0 ? Ue : le ? void 0 : BigInt(0), et = ne;
      if (typeof et == "bigint") {
        const zt = et - Mt;
        Ke !== void 0 && zt < Ke && I?.(), He = Ke !== void 0 && zt < Ke ? Ke : zt;
      } else if (typeof et == "string" && et !== "") {
        const zt = $s(et);
        if (zt === null) return;
        const po = zt - Mt;
        Ke !== void 0 && po < Ke && I?.(), He = Ke !== void 0 && po < Ke ? Ke : po;
      } else He = fi($e, Ke, ke);
      const Oe = He.toString();
      U(He), c?.({
        floatValue: uo(He),
        formattedValue: Oe,
        value: Oe
      }, { source: "decrement" }), setTimeout(() => Ut(J.current?.value.length), 0);
      return;
    }
    if (!Pc(ne)) return;
    let Z;
    const ge = Se !== void 0 ? Se : le ? Number.MIN_SAFE_INTEGER : 0, ft = nn(ne), mt = nn(Ce), _e = Math.max(ft, mt), Qe = 10 ** _e;
    if (!cd(ne) && typeof ne != "number" || Number.isNaN(ne)) Z = ko(ut, ge, be);
    else {
      const He = (Math.round(Number(ne) * Qe) - Math.round(Ce * Qe)) / Qe;
      ge !== void 0 && He < ge && I?.(), Z = ge !== void 0 && He < ge ? ge : He;
    }
    const Ae = Z.toFixed(_e);
    U(parseFloat(Ae)), c?.({
      floatValue: parseFloat(Ae),
      formattedValue: Ae,
      value: Ae
    }, { source: "decrement" }), setTimeout(() => Ut(J.current?.value.length), 0);
  };
  const ht = (Z) => {
    const ge = Z.clipboardData.getData("text"), ft = ue.decimalSeparator || ".", mt = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, _e = Ck(ge, {
      decimalSeparator: ft,
      thousandSeparator: mt,
      allowedDecimalSeparators: $ || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (_e !== ge) {
      Z.preventDefault();
      const Qe = J.current;
      if (Qe) {
        const Ae = Qe.selectionStart ?? 0, He = Qe.selectionEnd ?? 0, Ke = Qe.value, et = Ke.substring(0, Ae) + _e + Ke.substring(He);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(Qe, et), Qe.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Oe = Ae + _e.length;
        setTimeout(() => Ut(Sk(et, Oe, Qe.value, ft)), 0);
      }
    }
    ue.onPaste?.(Z);
  }, on = (Z) => {
    N?.(Z), !(z || !E) && (Z.key === "ArrowUp" && (Z.preventDefault(), Fn.current?.()), Z.key === "ArrowDown" && (Z.preventDefault(), fo.current?.()));
  }, zo = (Z) => {
    if (A?.(Z), Z.key === "Backspace") {
      const ge = J.current;
      ge && ge.selectionStart === 0 && ge.selectionStart === ge.selectionEnd && (Z.preventDefault(), window.setTimeout(() => Ut(0), 0));
    }
  }, yr = (Z) => {
    H && window.setTimeout(() => J.current?.select(), 0), K?.(Z);
  }, br = (Z) => {
    let ge = ne;
    je ? (w === "blur" && typeof ge == "bigint" && (ge = fi(ge, Ue, ke)), P && typeof ge == "string" && (ge = Ik(ge, {
      min: Ue,
      max: ke,
      clampBehavior: w
    }))) : typeof ge == "number" ? w === "blur" && (ge = ko(ge, Se, be)) : typeof ge == "string" && (ge = Mk(ge, {
      min: Se,
      max: be,
      trim: !!P && nn(ge) < 15,
      clamp: w === "blur"
    })), ne !== ge && U(ge), C?.(Z);
  };
  Kh(O, {
    increment: Fn.current,
    decrement: fo.current
  });
  const wr = (Z) => {
    Z ? Fn.current?.() : fo.current?.(), me.current += 1;
  }, Xe = (Z) => {
    if (wr(Z), W) {
      const ge = typeof q == "number" ? q : q(me.current);
      de.current = window.setTimeout(() => Xe(Z), ge);
    }
  }, Ze = (Z, ge) => {
    Z.preventDefault(), J.current?.focus(), wr(ge), W && (de.current = window.setTimeout(() => Xe(ge), F));
  }, G = () => {
    de.current && window.clearTimeout(de.current), de.current = null, me.current = 0;
  }, Te = /* @__PURE__ */ l.jsxs("div", {
    ...ae("controls"),
    children: [/* @__PURE__ */ l.jsx(In, {
      ...ae("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof ne == "number" && be !== void 0 && ne >= be || typeof ne == "bigint" && ke !== void 0 && ne >= ke,
      mod: { direction: "up" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        Ze(Z, !0);
      },
      onPointerUp: G,
      onPointerLeave: G,
      children: /* @__PURE__ */ l.jsx(xp, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(In, {
      ...ae("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof ne == "number" && Se !== void 0 && ne <= Se || typeof ne == "bigint" && Ue !== void 0 && ne <= Ue,
      mod: { direction: "down" },
      onMouseDown: (Z) => Z.preventDefault(),
      onPointerDown: (Z) => {
        Ze(Z, !1);
      },
      onPointerUp: G,
      onPointerLeave: G,
      children: /* @__PURE__ */ l.jsx(xp, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(en, {
    component: jk,
    allowNegative: V,
    className: eo(ld.root, n),
    size: _,
    ...ue,
    inputMode: je ? "numeric" : "decimal",
    readOnly: z,
    disabled: L,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: ct(oe, J),
    onValueChange: Ve,
    rightSection: g || z || !(je ? Tc(ne, le) : Pc(ne)) ? y : y || Te,
    classNames: Y,
    styles: re,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: je ? 0 : j ? k : 0,
    onPaste: ht,
    onFocus: yr,
    onKeyDown: on,
    onKeyDownCapture: zo,
    rightSectionPointerEvents: R ?? (L ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: M,
    allowedDecimalSeparators: $,
    onBlur: br,
    attributes: ee,
    isAllowed: (Z) => {
      if (!(!x || x(Z))) return !1;
      if (w !== "strict") return !0;
      if (!je) return Rk(Z.floatValue, Se, be);
      if (Z.value === "" || Z.value === "-") return !0;
      const ge = $s(Z.value);
      return ge === null ? !0 : (Ue === void 0 || ge >= Ue) && (ke === void 0 || ge <= ke);
    }
  });
});
Gr.classes = {
  ...en.classes,
  ...ld
};
Gr.varsResolver = iv;
Gr.displayName = "@mantine/core/NumberInput";
const Fu = v.createContext(null), _u = Do(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = ie("RadioGroup", null, e), f = un(i), [h, m] = Nt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Fu, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: f,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(an.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Cg, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
_u.classes = an.Wrapper.classes;
_u.displayName = "@mantine/core/RadioGroup";
var lv = { card: "m_9dc8ae12" };
const cv = v.createContext(null), Ak = { withBorder: !0 }, dv = Ye((e, { radius: t }) => ({ card: { "--card-radius": qt(t) } })), Ul = we((e) => {
  const t = ie("RadioCard", Ak, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: f, onClick: h, name: m, onKeyDown: g, attributes: y, ...x } = t, w = Fe({
    name: "RadioCard",
    classes: lv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: dv,
    rootSelector: "card"
  }), { dir: C } = ml(), j = v.use(Fu), k = typeof c == "boolean" ? c : j?.value === f || !1, N = m || j?.name, A = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), L = T.findIndex((z) => z === O.target), R = L + 1 >= T.length ? 0 : L + 1, V = L - 1 < 0 ? T.length - 1 : L - 1;
      O.nativeEvent.code === "ArrowDown" && (T[R].focus(), T[R].click()), O.nativeEvent.code === "ArrowUp" && (T[V].focus(), T[V].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? V : R].focus(), T[C === "ltr" ? V : R].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? R : V].focus(), T[C === "ltr" ? R : V].click());
    }
  };
  return /* @__PURE__ */ l.jsx(cv, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(In, {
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
        h?.(O), j?.onChange(f || "");
      },
      onKeyDown: A
    })
  });
});
Ul.displayName = "@mantine/core/RadioCard";
Ul.classes = lv;
Ul.varsResolver = dv;
var uv = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Lk = { icon: Gh }, fv = Ye((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = kl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": nt(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : qt(t),
    "--radio-color": s === "outline" ? c : jt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${nt(o, "radio-size")} * 0.4)` : nt(o, "radio-icon-size"),
    "--radio-icon-color": r ? jt(r, e) : wa(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Wl = we((e) => {
  const t = ie("RadioIndicator", Lk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: f, autoContrast: h, checked: m, mod: g, variant: y, disabled: x, attributes: w, ...C } = t, j = Fe({
    name: "RadioIndicator",
    classes: uv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: fv,
    rootSelector: "indicator"
  }), k = v.use(cv), N = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(se, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: N,
      disabled: x
    }, g],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
Wl.displayName = "@mantine/core/RadioIndicator";
Wl.classes = uv;
Wl.varsResolver = fv;
var pv = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const Dk = {
  labelPosition: "right",
  withErrorStyles: !0
}, hv = Ye((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = kl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": nt(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : qt(n),
    "--radio-color": s === "outline" ? c : jt(o, e),
    "--radio-icon-color": r ? jt(r, e) : wa(a, e) ? ms({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": nt(t, "radio-icon-size")
  } };
}), Kt = we((e) => {
  const t = ie("Radio", Dk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: f, description: h, error: m, radius: g, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = Gh, rootRef: k, iconColor: N, onChange: A, mod: O, attributes: T, withErrorStyles: L, checked: R, ...V } = t, z = Fe({
    name: "Radio",
    classes: pv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: hv
  }), _ = v.use(Fu), D = _?.size ?? d, q = t.size ? d : D, { styleProps: F, rest: M } = Em(V), E = un(c), P = [
    h ? `${E}-description` : void 0,
    m && typeof m != "boolean" ? `${E}-error` : void 0,
    M["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, $ = _ ? _.value === M.value : void 0, H = {
    checked: $ ?? R,
    name: M.name ?? _?.name,
    onChange: (I) => {
      _?.onChange(I), A?.(I);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(Au, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: E,
    size: q,
    labelPosition: f,
    label: u,
    description: h,
    error: m,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": ($ ?? R) || void 0,
    variant: x,
    ref: k,
    mod: O,
    attributes: T,
    ...F,
    ...C,
    children: /* @__PURE__ */ l.jsxs(se, {
      ...z("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(se, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...M,
        ...H,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": L
        },
        id: E,
        type: "radio",
        "aria-describedby": P
      }), /* @__PURE__ */ l.jsx(j, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
Kt.classes = pv;
Kt.varsResolver = hv;
Kt.displayName = "@mantine/core/Radio";
Kt.Group = _u;
Kt.Card = Ul;
Kt.Indicator = Wl;
function $k({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: f } = Yh({
    placement: t,
    middleware: [Xh({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = f.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = f.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, g = v.useCallback(({ clientX: y, clientY: x }) => {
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
      const x = Pw(d.floating.current);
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
var Kl = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const Ok = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: ar("popover")
}, mv = Ye((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : qt(t),
  "--tooltip-bg": n ? jt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Gl = we((e) => {
  const t = ie("TooltipFloating", Ok, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: f, label: h, offset: m, position: g, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: A, ref: O, ...T } = t, L = dr(), R = Fe({
    name: "TooltipFloating",
    props: t,
    classes: Kl,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: mv
  }), { handleMouseMove: V, x: z, y: _, opened: D, boundaryRef: q, floating: F, setOpened: M } = $k({
    offset: m,
    position: g,
    defaultOpened: C
  }), E = gl(n);
  if (!E) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = ct(q, Qd(E), O), $ = E.props, H = (B) => {
    $.onMouseEnter?.(B), V(B), M(!0);
  }, I = (B) => {
    $.onMouseLeave?.(B), M(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ni, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(se, {
      ...T,
      ...R("tooltip", { style: {
        ...Fi(s, L),
        zIndex: x,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: F,
      mod: { multiline: y },
      children: h
    })
  }), v.cloneElement(E, {
    ...$,
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: I
  })] });
});
Gl.classes = Kl;
Gl.varsResolver = mv;
Gl.displayName = "@mantine/core/TooltipFloating";
const gv = v.createContext({ withinGroup: !1 }), zk = {
  openDelay: 0,
  closeDelay: 0
};
function Bu(e) {
  const { openDelay: t, closeDelay: n, children: o } = ie("TooltipGroup", zk, e);
  return /* @__PURE__ */ l.jsx(gv, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Tw, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Bu.displayName = "@mantine/core/TooltipGroup";
Bu.extend = (e) => e;
function Fk(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function _k(e) {
  const t = Fk(e.middlewares), n = [Ow(e.offset)];
  return t.shift && n.push(Xh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? $f() : $f(t.flip)), n.push(zw({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? bc() : bc(t.inline)) : e.inline && n.push(bc()), n;
}
function Bk(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(gv).withinGroup, s = un(), a = v.useCallback((N) => {
    n(N), N && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Yh({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: _k(e),
    whileElementsMounted: Fw
  }), { delay: g, currentId: y, setCurrentId: x } = Rw(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Mw([
    Iw(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Aw() : null
    }),
    Lw(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Dw(d, { role: "tooltip" }),
    $w(d, { enabled: typeof e.opened > "u" })
  ]), j = v.useRef(f);
  jl(() => {
    j.current !== f && (j.current = f, e.onPositionChange?.(f));
  }, [f]);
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
    placement: f
  };
}
const Vk = {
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
  zIndex: ar("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, vv = Ye((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : qt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), fr = we((e) => {
  const t = ie("Tooltip", Vk, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: f, radius: h, color: m, classNames: g, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: A, arrowPosition: O, offset: T, transitionProps: L, multiline: R, events: V, interactive: z, zIndex: _, disabled: D, onClick: q, onMouseEnter: F, onMouseLeave: M, inline: E, variant: P, keepMounted: $, vars: H, portalProps: I, mod: B, floatingStrategy: K, middlewares: ee, autoContrast: oe, attributes: ue, target: le, ref: Me, ...ae } = t, { dir: Y } = ml(), re = v.useRef(null), pe = Bk({
    position: _w(Y, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: V,
    interactive: z,
    arrowRef: re,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (j ? k / 2 : 0) : T,
    inline: E,
    strategy: K,
    middlewares: ee
  });
  v.useEffect(() => {
    const be = le instanceof HTMLElement ? le : typeof le == "string" ? document.querySelector(le) : le?.current || null;
    be && pe.reference(be);
  }, [le, pe]);
  const je = Fe({
    name: "Tooltip",
    props: t,
    classes: Kl,
    className: C,
    style: w,
    classNames: g,
    styles: y,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: vv
  }), ne = gl(n);
  if (!le && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const U = je("tooltip"), W = z && !D && !!pe.opened, J = O === "merge" && j ? Bw({
    position: pe.placement,
    dir: Y
  }) : void 0;
  if (le) {
    const be = ep(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Ni, {
      ...I,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(Li, {
        ...be,
        keepMounted: $,
        mounted: !D && !!pe.opened,
        duration: pe.isGroupPhase ? 10 : be.duration,
        children: (Ce) => /* @__PURE__ */ l.jsxs(se, {
          ...ae,
          "data-fixed": K === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: R,
            interactive: W
          }, B],
          ...U,
          ...pe.getFloatingProps({
            ref: pe.floating,
            className: U.className,
            style: {
              ...U.style,
              ...Ce,
              ...J,
              zIndex: _,
              top: pe.y ?? 0,
              left: pe.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(Of, {
            ref: re,
            arrowX: pe.arrowX,
            arrowY: pe.arrowY,
            visible: j,
            position: pe.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: A,
            arrowPosition: O,
            ...je("arrow")
          })]
        })
      })
    }) });
  }
  const de = ne.props, me = ct(pe.reference, Qd(ne), Me), Se = ep(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ni, {
    ...I,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(Li, {
      ...Se,
      keepMounted: $,
      mounted: !D && !!pe.opened,
      duration: pe.isGroupPhase ? 10 : Se.duration,
      children: (be) => /* @__PURE__ */ l.jsxs(se, {
        ...ae,
        "data-fixed": K === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: R,
          interactive: W
        }, B],
        ...pe.getFloatingProps({
          ref: pe.floating,
          className: je("tooltip").className,
          style: {
            ...je("tooltip").style,
            ...be,
            ...J,
            zIndex: _,
            top: pe.y ?? 0,
            left: pe.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(Of, {
          ref: re,
          arrowX: pe.arrowX,
          arrowY: pe.arrowY,
          visible: j,
          position: pe.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: A,
          arrowPosition: O,
          ...je("arrow")
        })]
      })
    })
  }), v.cloneElement(ne, pe.getReferenceProps({
    onClick: q,
    onMouseEnter: F,
    onMouseLeave: M,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...de,
    className: eo(C, de.className),
    [r]: me
  }))] });
});
fr.classes = Kl;
fr.varsResolver = vv;
fr.displayName = "@mantine/core/Tooltip";
fr.Floating = Gl;
fr.Group = Bu;
var yv = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const Hk = { withItemsBorders: !0 }, bv = Ye((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : qt(t),
  "--sc-color": n ? jt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": nt(r, "sc-padding"),
  "--sc-font-size": Di(r)
} })), Ao = Do((e) => {
  const t = ie("SegmentedControl", Hk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: f, size: h, name: m, disabled: g, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: A, autoContrast: O, withItemsBorders: T, mod: L, attributes: R, ref: V, ...z } = t, _ = Fe({
    name: "SegmentedControl",
    props: t,
    classes: yv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: bv
  }), D = dr(), q = c.map((ae) => ej(ae) ? {
    label: `${ae}`,
    value: ae
  } : ae), F = Y0(), [M, E] = v.useState(Yf()), [P, $] = v.useState(null), [H, I] = v.useState({}), B = (ae, Y) => {
    ae === null || H[Y] === ae || (H[Y] = ae, I({ ...H }));
  }, [K, ee] = Nt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? q.find((ae) => !ae.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), oe = un(m), ue = q.map((ae) => `${ae.value}`), le = q.map((ae) => /* @__PURE__ */ v.createElement(se, {
    ..._("control"),
    mod: {
      active: K === ae.value,
      orientation: w
    },
    key: `${ae.value}`
  }, /* @__PURE__ */ v.createElement("input", {
    ..._("input"),
    disabled: g || ae.disabled,
    type: "radio",
    name: oe,
    value: `${ae.value}`,
    id: `${oe}-${ae.value}`,
    checked: K === ae.value,
    onChange: () => !y && ee(ae.value),
    "data-focus-ring": D.focusRing,
    key: `${ae.value}-input`
  }), /* @__PURE__ */ v.createElement(se, {
    component: "label",
    ..._("label"),
    mod: {
      active: K === ae.value && !(g || ae.disabled),
      disabled: g || ae.disabled,
      "read-only": y
    },
    htmlFor: `${oe}-${ae.value}`,
    ref: (Y) => B(Y, `${ae.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? ms({
      color: j,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${ae.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: ae.label
  })))), Me = ct(V, $);
  return Jf(() => {
    E(Yf());
  }, [c.length]), Jf(() => {
    I((ae) => {
      const Y = {};
      return ue.forEach((re) => {
        re in ae && (Y[re] = ae[re]);
      }), Object.keys(Y).length === Object.keys(ae).length ? ae : Y;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(se, {
    ..._("root"),
    variant: A,
    size: h,
    ref: Me,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: F,
      "with-items-borders": T
    }, L],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof K < "u" && /* @__PURE__ */ l.jsx(Rl, {
      target: H[`${K}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, M), le]
  });
});
Ao.classes = yv;
Ao.varsResolver = bv;
Ao.displayName = "@mantine/core/SegmentedControl";
const qk = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, Fr = Do((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "Select"
  ], qk, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: f, onClick: h, onChange: m, data: g, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: A, filter: O, limit: T, withScrollArea: L, maxDropdownHeight: R, floatingHeight: V, size: z, searchable: _, rightSection: D, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: M, nothingFoundMessage: E, name: P, form: $, searchValue: H, defaultSearchValue: I, onSearchChange: B, allowDeselect: K, error: ee, rightSectionPointerEvents: oe, id: ue, clearable: le, clearSectionMode: Me, clearButtonProps: ae, hiddenInputProps: Y, renderOption: re, onClear: pe, autoComplete: je, scrollAreaProps: ne, __defaultRightSection: U, __clearSection: W, __clearable: J, chevronColor: de, autoSelectOnBlur: me, openOnFocus: Se, attributes: be, ...Ce } = t, ut = v.useMemo(() => gg(g), [g]), Ue = v.useRef({}), ke = v.useMemo(() => vg(ut), [ut]), Mt = un(ue), [$e, zn, uo] = Nt({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Ve = $e != null ? `${$e}` in ke ? ke[`${$e}`] : Ue.current[`${$e}`] : void 0, nn = U0(Ve), [Ut, Fn, fo] = Nt({
    value: H,
    defaultValue: I,
    finalValue: Ve ? Ve.label : "",
    onChange: B
  }), ht = Ru({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? ht.selectFirstOption() : ht.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(ht.resetSelectedOption, 0);
    }
  }), on = (Xe) => {
    Fn(Xe), ht.resetSelectedOption();
  }, { resolvedClassNames: zo, resolvedStyles: yr } = Cl({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    w && ht.selectFirstOption();
  }, [w, Ut]), v.useEffect(() => {
    y === null && on(""), y != null && Ve && (nn?.value !== Ve.value || nn?.label !== Ve.label) && on(Ve.label);
  }, [y, Ve]), v.useEffect(() => {
    !uo && !fo && on($e != null ? `${$e}` in ke ? ke[`${$e}`]?.label : Ue.current[`${$e}`]?.label || "" : "");
  }, [ke, $e]), v.useEffect(() => {
    $e && `${$e}` in ke && (Ue.current[`${$e}`] = ke[`${$e}`]);
  }, [ke, $e]);
  const br = /* @__PURE__ */ l.jsx(Le.ClearButton, {
    ...ae,
    onClear: () => {
      zn(null, null), on(""), pe?.();
    }
  }), wr = le && $e != null && !A && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Le, {
    store: ht,
    __staticSelector: "Select",
    classNames: zo,
    styles: yr,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: be,
    floatingHeight: V,
    keepMounted: me,
    onOptionSubmit: (Xe) => {
      j?.(Xe);
      const Ze = K && `${ke[Xe].value}` == `${$e}` ? null : ke[Xe], G = Ze ? Ze.value : null;
      G !== $e && zn(G, Ze), !uo && on(G != null && Ze?.label || ""), ht.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Le.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: je,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(en, {
        id: Mt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Le.Chevron, {
          size: z,
          error: ee,
          unstyled: r,
          color: de
        }),
        __clearSection: br,
        __clearable: wr,
        __clearSectionMode: Me,
        rightSection: D,
        rightSectionPointerEvents: oe || "none",
        ...Ce,
        size: z,
        __staticSelector: "Select",
        disabled: A,
        readOnly: N || !_,
        value: Ut,
        onChange: (Xe) => {
          if (PS(Xe)) {
            if (!N) {
              const Ze = JS(ke, Xe.currentTarget.value);
              Ze && `${Ze.value}` != `${$e}` && (zn(Ze.value, Ze), !uo && on(Ze.label));
            }
            return;
          }
          on(Xe.currentTarget.value), ht.openDropdown(), w && ht.selectFirstOption();
        },
        onFocus: (Xe) => {
          Se && _ && ht.openDropdown(), u?.(Xe);
        },
        onBlur: (Xe) => {
          me && ht.clickSelectedOption(), ht.closeDropdown();
          const Ze = $e != null && (`${$e}` in ke ? ke[`${$e}`] : Ue.current[`${$e}`]);
          on(Ze && Ze.label || ""), f?.(Xe);
        },
        onClick: (Xe) => {
          _ ? ht.openDropdown() : ht.toggleDropdown(), h?.(Xe);
        },
        classNames: zo,
        styles: yr,
        unstyled: r,
        pointer: !_,
        error: ee,
        attributes: be
      })
    }), /* @__PURE__ */ l.jsx(NS, {
      data: ut,
      hidden: N || A,
      filter: O,
      search: Ut,
      limit: T,
      hiddenWhenEmpty: !E,
      withScrollArea: L,
      maxDropdownHeight: R,
      filterOptions: !!_ && Ve?.label !== Ut,
      value: $e,
      checkIconPosition: q,
      withCheckIcon: F,
      withAlignedLabels: M,
      nothingFoundMessage: E,
      unstyled: r,
      labelId: Ce.label ? `${Mt}-label` : void 0,
      "aria-label": Ce.label ? void 0 : Ce["aria-label"],
      renderOption: re,
      scrollAreaProps: ne
    })]
  }), /* @__PURE__ */ l.jsx(Le.HiddenInput, {
    value: $e,
    name: P,
    form: $,
    disabled: A,
    ...Y
  })] });
});
Fr.classes = {
  ...en.classes,
  ...Le.classes
};
Fr.displayName = "@mantine/core/Select";
function wv(e) {
  if (e !== void 0)
    return typeof e == "number" ? tt(e) : e;
}
function Uk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = dr(), i = t === void 0 ? e : t, c = o !== void 0, d = pu({
    "--sg-spacing-x": Yt(Or(e)),
    "--sg-spacing-y": Yt(Or(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": wv(o) } : { "--sg-cols": Or(n)?.toString() }
  }), u = ii(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = Yt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = Yt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = $0(ii(u), a.breakpoints).filter((h) => ii(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(fu, {
    styles: d,
    media: f,
    selector: s
  });
}
function Mc(e) {
  return typeof e == "object" && e !== null ? ii(e) : [];
}
function Wk(e) {
  return e.sort((t, n) => Ai(t) - Ai(n));
}
function Kk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return Wk(Array.from(/* @__PURE__ */ new Set([
    ...Mc(e),
    ...Mc(t),
    ...o !== void 0 ? [] : Mc(n)
  ])));
}
function Gk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = pu({
    "--sg-spacing-x": Yt(Or(e)),
    "--sg-spacing-y": Yt(Or(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": wv(o) } : { "--sg-cols": Or(n)?.toString() }
  }), d = Kk({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = Yt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = Yt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(fu, {
    styles: c,
    container: f,
    selector: s
  });
}
var xv = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Yk = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Gn = we((e) => {
  const t = ie("SimpleGrid", Yk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: f, minColWidth: h, autoFlow: m, autoRows: g, attributes: y, ...x } = t, w = Fe({
    name: "SimpleGrid",
    classes: xv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = Cm(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Gk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(se, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Uk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(se, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
Gn.classes = xv;
Gn.displayName = "@mantine/core/SimpleGrid";
const [Xk, Jk] = io("Table component was not found in the tree");
var Ea = {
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
function Zk(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function pr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = we((r) => {
    const s = ie(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, f = Jk();
    return /* @__PURE__ */ l.jsx(se, {
      component: e,
      ...Zk(f, t),
      ...f.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...u
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Ea, o;
}
const dd = pr("th", { columnBorder: !0 }), jv = pr("td", { columnBorder: !0 }), pi = pr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Sv = pr("thead", { stickyHeader: !0 }), kv = pr("tbody"), Cv = pr("tfoot"), Ev = pr("caption", { captionSide: !0 }), Qk = { type: "scrollarea" }, Nv = Ye((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": tt(t),
  "--table-max-height": tt(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Yl = we((e) => {
  const t = ie("TableScrollContainer", Qk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: f, scrollAreaProps: h, attributes: m, ...g } = t, y = Fe({
    name: "TableScrollContainer",
    classes: Ea,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Nv,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(se, {
    component: f === "scrollarea" ? $n : "div",
    ...f === "scrollarea" ? u ? {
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
Yl.classes = Ea;
Yl.varsResolver = Nv;
Yl.displayName = "@mantine/core/TableScrollContainer";
function Vu({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Ev, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Sv, { children: /* @__PURE__ */ l.jsx(pi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(dd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(kv, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(pi, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(jv, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Cv, { children: /* @__PURE__ */ l.jsx(pi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(dd, { children: t }, n)) }) })
  ] });
}
Vu.displayName = "@mantine/core/TableDataRenderer";
const eC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Pv = Ye((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Yt(o),
  "--table-vertical-spacing": Yt(r),
  "--table-border-color": s ? jt(s, e) : void 0,
  "--table-striped-color": c && a ? jt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? jt(i, e) : void 0,
  "--table-sticky-header-offset": f ? tt(u) : void 0
} })), Ct = we((e) => {
  const t = ie("Table", eC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: N, stickyHeader: A, stickyHeaderOffset: O, mod: T, tabularNums: L, attributes: R, ...V } = t, z = Fe({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ea,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: i,
    varsResolver: Pv,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, D = u || "bottom", q = v.useMemo(() => ({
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
  return /* @__PURE__ */ l.jsx(Xk, {
    value: q,
    children: /* @__PURE__ */ l.jsx(se, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: L
      }, T],
      ...z("table"),
      ...V,
      children: N || !!k && /* @__PURE__ */ l.jsx(Vu, { data: k })
    })
  });
});
Ct.classes = Ea;
Ct.varsResolver = Pv;
Ct.displayName = "@mantine/core/Table";
Ct.Td = jv;
Ct.Th = dd;
Ct.Tr = pi;
Ct.Thead = Sv;
Ct.Tbody = kv;
Ct.Tfoot = Cv;
Ct.Caption = Ev;
Ct.ScrollContainer = Yl;
Ct.DataRenderer = Vu;
const [tC, Hu] = io("Tabs component was not found in the tree");
var Na = {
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
const qu = we((e) => {
  const t = ie("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, f = Hu();
  return /* @__PURE__ */ l.jsx(se, {
    ...f.getStyles("list", {
      className: o,
      style: c,
      classNames: a,
      styles: i,
      props: t,
      variant: f.variant
    }),
    role: "tablist",
    variant: f.variant,
    mod: [{
      grow: r,
      orientation: f.orientation,
      placement: f.orientation === "vertical" && f.placement,
      inverted: f.inverted
    }, d],
    "aria-orientation": f.orientation,
    __vars: { "--tabs-justify": s },
    ...u,
    children: n
  });
});
qu.classes = Na;
qu.displayName = "@mantine/core/TabsList";
const Uu = we((e) => {
  const t = ie("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, f = Sm(), h = Hu();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = g && y && f !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : g || m ? n : null;
  return /* @__PURE__ */ l.jsx(se, {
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
Uu.classes = Na;
Uu.displayName = "@mantine/core/TabsPanel";
const Wu = we((e) => {
  const t = ie("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: f, classNames: h, styles: m, vars: g, mod: y, tabIndex: x, ...w } = t, C = dr(), { dir: j } = ml(), k = Hu(), N = a === k.value, A = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, O = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(In, {
    ...k.getStyles("tab", {
      className: n,
      style: f,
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
    __vars: { "--tabs-color": u ? jt(u, C) : void 0 },
    onKeyDown: Hh({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: k.activateTabWithKeyboard,
      loop: k.loop,
      orientation: k.orientation || "horizontal",
      dir: j,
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
Wu.classes = Na;
Wu.displayName = "@mantine/core/TabsTab";
const kp = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", nC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Tv = Ye((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": qt(t),
  "--tabs-color": jt(n, e),
  "--tabs-text-color": wa(o, e) ? ms({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), kt = we((e) => {
  const t = ie("Tabs", nC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: f, color: h, radius: m, inverted: g, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: N, style: A, vars: O, autoContrast: T, mod: L, attributes: R, ...V } = t, z = un(c), _ = v.useRef(/* @__PURE__ */ new Set()), D = _0(), q = v.useCallback((P, $) => {
    const H = _.current;
    $ && !H.has(P) ? (H.add(P), D()) : !$ && H.has(P) && (H.delete(P), D());
  }, []), [F, M] = Nt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), E = Fe({
    name: "Tabs",
    props: t,
    classes: Na,
    className: N,
    style: A,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: R,
    vars: O,
    varsResolver: Tv
  });
  return /* @__PURE__ */ l.jsx(tC, {
    value: {
      placement: y,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: Oi(`${z}-tab`, kp),
      getPanelId: Oi(`${z}-panel`, kp),
      onChange: M,
      allowTabDeactivation: u,
      variant: f,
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
    children: /* @__PURE__ */ l.jsx(se, {
      id: z,
      variant: f,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && g,
        placement: s === "vertical" && y
      }, L],
      ...E("root"),
      ...V,
      children: a
    })
  });
});
kt.classes = Na;
kt.varsResolver = Tv;
kt.displayName = "@mantine/core/Tabs";
kt.Tab = Wu;
kt.Panel = Uu;
kt.List = qu;
const ot = we((e) => {
  const t = ie([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(en, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
ot.classes = en.classes;
ot.displayName = "@mantine/core/TextInput";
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
function _i(e, t, n = []) {
  const o = Ys(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? _i(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Rv(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Rv(n.children)) : t.push(n.value), t), []);
}
function Xl(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Xl(r.children, t, n);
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
function oC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Xl(t, n).result.some((o) => o.value === e && o.checked);
}
const rC = Im(oC);
function sC(e, t, n) {
  return n.length === 0 ? !1 : Xl(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const aC = Im(sC);
function Mv(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Mv(e, r.children, n, o);
  }), o;
}
function iC(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(..._i(r, t))), Array.from(new Set(o));
}
function Iv(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Iv(n.children));
  return t;
}
function Av({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, y] = v.useState([]), [x, w] = Nt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: f
  }), [C, j] = Nt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = Nt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, O] = v.useState(null), T = v.useRef(/* @__PURE__ */ new Set()), L = v.useRef(/* @__PURE__ */ new Set()), [R, V] = v.useState([]), [z, _] = v.useState({}), D = v.useCallback((U) => {
    w(Mv(x, U, C)), N(iC(k, U, m)), y(U);
  }, [
    C,
    k,
    x,
    m
  ]), q = v.useCallback(async (U) => {
    if (h && !(T.current.has(U) || L.current.has(U))) {
      T.current.add(U), V(Array.from(T.current)), _((W) => {
        if (!(U in W)) return W;
        const J = { ...W };
        return delete J[U], J;
      });
      try {
        await h(U), L.current.add(U);
      } catch (W) {
        const J = W instanceof Error ? W : new Error(String(W));
        _((de) => ({
          ...de,
          [U]: J
        }));
      } finally {
        T.current.delete(U), V(Array.from(T.current));
      }
    }
  }, [h]), F = v.useCallback((U) => {
    if (!h) return;
    const W = Ys(U, g);
    W && W.hasChildren && !Array.isArray(W.children) && q(U);
  }, [
    h,
    g,
    q
  ]), M = v.useCallback((U) => {
    const W = {
      ...x,
      [U]: !x[U]
    };
    W[U] ? c?.(U) : i?.(U), W[U] && F(U), w(W);
  }, [
    i,
    c,
    x,
    F
  ]), E = v.useCallback((U) => {
    x[U] !== !1 && i?.(U), w({
      ...x,
      [U]: !1
    });
  }, [i, x]), P = v.useCallback((U) => {
    x[U] !== !0 && c?.(U), F(U), w({
      ...x,
      [U]: !0
    });
  }, [
    c,
    x,
    F
  ]), $ = v.useCallback(() => {
    const U = { ...x };
    Object.keys(U).forEach((W) => {
      U[W] = !0, F(W);
    }), w(U);
  }, [x, F]), H = v.useCallback(() => {
    const U = { ...x };
    Object.keys(U).forEach((W) => {
      U[W] = !1;
    }), w(U);
  }, [x]), I = v.useCallback((U) => {
    if (!a)
      return C.includes(U) ? (O(null), []) : (O(U), [U]);
    if (C.includes(U))
      return O(null), C.filter((W) => W !== U);
    O(U), j([...C, U]);
  }, [C]), B = v.useCallback((U) => {
    O(U), j(a ? C.includes(U) ? C : [...C, U] : [U]);
  }, [C]), K = v.useCallback((U) => {
    A === U && O(null), j(C.filter((W) => W !== U));
  }, [C]), ee = v.useCallback(() => {
    j([]), O(null);
  }, []), oe = v.useCallback((U) => {
    if (m)
      k.includes(U) || N([...k, U]);
    else {
      const W = _i(U, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...W])));
    }
  }, [
    g,
    k,
    m
  ]), ue = v.useCallback((U) => {
    if (m) N(k.filter((W) => W !== U));
    else {
      const W = _i(U, g);
      N(k.filter((J) => !W.includes(J)));
    }
  }, [
    g,
    k,
    m
  ]), le = v.useCallback(() => {
    N(m ? Iv(g) : Rv(g));
  }, [g, m]), Me = v.useCallback(() => {
    N([]);
  }, []), ae = v.useCallback(() => m ? k.map((U) => {
    const W = Ys(U, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: U,
      hasChildren: W ? Array.isArray(W.children) && W.children.length > 0 || !!W.hasChildren : !1
    };
  }) : Xl(g, k).result, [
    m,
    k,
    g
  ]), Y = v.useCallback((U) => m ? k.includes(U) : rC(U, g, k), [
    m,
    k,
    g
  ]), re = v.useCallback((U) => m ? !1 : aC(U, g, k), [
    m,
    k,
    g
  ]), pe = v.useCallback((U) => R.includes(U), [R]), je = v.useCallback((U) => z[U] || null, [z]), ne = v.useCallback((U) => {
    L.current.delete(U), _((W) => {
      if (!(U in W)) return W;
      const J = { ...W };
      return delete J[U], J;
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
    toggleExpanded: M,
    collapse: E,
    expand: P,
    expandAllNodes: $,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: oe,
    uncheckNode: ue,
    checkAllNodes: le,
    uncheckAllNodes: Me,
    setCheckedState: N,
    toggleSelected: I,
    select: B,
    deselect: K,
    clearSelected: ee,
    setSelectedState: j,
    getCheckedNodes: ae,
    isNodeChecked: Y,
    isNodeIndeterminate: re,
    isNodeLoading: pe,
    getNodeLoadError: je,
    loadNode: q,
    invalidateNode: ne
  }), [
    m,
    a,
    x,
    C,
    k,
    A,
    D,
    M,
    E,
    P,
    $,
    H,
    w,
    oe,
    ue,
    le,
    Me,
    N,
    I,
    B,
    K,
    ee,
    j,
    ae,
    Y,
    re,
    pe,
    je,
    q,
    ne
  ]);
}
function lC(e, t, n) {
  const o = Ys(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function cC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const dC = {
  elementProps: {},
  dragHandleProps: void 0
};
function uC({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!x || x === e || lC(o, x, e)) return;
        const w = y.currentTarget, C = cC(y, w, t, n);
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
        const j = s.current.currentDropTarget;
        j && j !== w && j.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", C), s.current.currentDropTarget = w;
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
          const j = {
            draggedNode: C,
            targetNode: e,
            position: w
          };
          (!a || a(j)) && r(j);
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
  } : dC;
}
function Cp(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function fC(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Ku({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, A = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, R = (e.children || []).map((E) => /* @__PURE__ */ l.jsx(Ku, {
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
    expandOnSpace: f,
    checkOnSpace: h,
    keepMounted: m,
    onDragDrop: g,
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, E.value)), { elementProps: V, dragHandleProps: z } = uC({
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
        const P = zf(E.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (E.nativeEvent.code === "ArrowDown" || E.nativeEvent.code === "ArrowUp") {
      const P = zf(E.currentTarget, "[data-tree-root]");
      if (!P) return;
      E.stopPropagation(), E.preventDefault();
      const $ = Array.from(P.querySelectorAll("[role=treeitem]")).filter((K) => fC(K, P)), H = $.indexOf(E.currentTarget);
      if (H === -1) return;
      const I = E.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, B = $[I];
      if (B?.setAttribute("data-focus-ring", "true"), B?.focus(), E.shiftKey) {
        const K = $[I];
        K && o.setSelectedState(Cp(o.anchorNode, K.dataset.value, d));
      }
    }
    E.nativeEvent.code === "Space" && (f && (E.stopPropagation(), E.preventDefault(), o.toggleExpanded(e.value)), h && (E.stopPropagation(), E.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (E) => {
    E.stopPropagation(), u && E.shiftKey && o.anchorNode ? (o.setSelectedState(Cp(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: D,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...V
  }, M = L && O && R.length === 0;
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
    ref: j,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: q,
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
      M && /* @__PURE__ */ l.jsx(se, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Nm, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && R.length > 0 ? /* @__PURE__ */ l.jsx(v.Activity, {
        mode: L ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(se, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: R
        })
      }) : L && R.length > 0 && /* @__PURE__ */ l.jsx(se, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: R
      })
    ]
  });
}
Ku.displayName = "@mantine/core/TreeNode";
var Lv = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Dv(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Dv(n.children)), t), []);
}
const pC = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, $v = Ye((e, { levelOffset: t }) => ({ root: { "--level-offset": Yt(t) } })), Jl = we((e) => {
  const t = ie("Tree", pC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: A, attributes: O, ref: T, ...L } = t, R = Av(), V = u || R, z = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = Fe({
    name: "Tree",
    classes: Lv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: $v
  }), D = Vw(() => m && V.clearSelected()), q = ct(T, D), F = v.useMemo(() => Dv(c), [c]);
  v.useEffect(() => {
    V.initialize(c);
  }, [c]);
  const M = c.map((E, P) => /* @__PURE__ */ l.jsx(Ku, {
    node: E,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: V,
    renderNode: f,
    flatValues: F,
    allowRangeSelection: g,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: N,
    dragStateRef: z,
    data: c
  }, E.value));
  return /* @__PURE__ */ l.jsx(se, {
    component: "ul",
    ref: q,
    ..._("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": V.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: M
  });
});
Jl.displayName = "@mantine/core/Tree";
Jl.classes = Lv;
Jl.varsResolver = $v;
function hC(e) {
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
function Ov(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function zv(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, f = hC(u);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: u,
    kind: f,
    ...Ov(e, n),
    canUndo: t && i.kind === "agent" && (f === "applied" || f === "batchApplied")
  };
}
function mC(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function gC(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function vC(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = zv(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function yC(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => zv(d, u === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const u = o.entries[d], { transaction: f, position: h, actor: m, kind: g, recordedAt: y, operation: x, outcome: w } = u, C = a.get(f), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: f,
        version: h,
        actor: m,
        kind: g,
        recordedAt: y,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...Ov(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function bC(e) {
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
    }, u.onmessage = ({ data: f }) => {
      if (u !== t) return;
      let h;
      try {
        h = JSON.parse(f);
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
function Ep(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Fv(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Ep(e.executable)}`,
    `args = [${t.map(Ep).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: p("agents.jsonTitle"), hint: p("agents.jsonHint"), text: n },
    { id: "codex", title: p("agents.codexTitle"), hint: p("agents.codexHint"), text: o },
    { id: "url", title: p("agents.urlTitle"), hint: p("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function _v(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(p("agents.copyRefused"));
}
function wC({
  host: e,
  controller: t
}) {
  Ie();
  const [n, o] = v.useState(null), [r, s] = v.useState(!1), a = v.useRef(e);
  a.current = e, v.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Fv(n);
  return /* @__PURE__ */ l.jsxs(
    dt,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: () => s(!1),
      title: p("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ l.jsx(xn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: p("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Xf, { order: 2, size: "h2", m: 0, children: p("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: p("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", c: "dimmed", mb: "md", children: p("agents.introConfig") }),
        /* @__PURE__ */ l.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          p("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "assemblash token show" }),
          " ",
          p("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "Authorization: Bearer <token>" }),
          p("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ l.jsx(he, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(he, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(xn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Xf, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  _v(c.text).then(
                    () => a.current.say(p("agents.copied", { title: c.title })),
                    (d) => a.current.say(
                      p("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  p("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(xn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(te, { id: "agents-done", onClick: () => s(!1), children: p("common.done") }) })
      ]
    }
  );
}
function xC(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(wC, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Pi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ne ? s.message : String(s);
      e.say(p("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Fv(await Pi()).find((i) => i.id === "json");
      await _v(a.text), e.say(p("agents.copied", { title: p("home.mcpConfig") }));
    } catch (s) {
      e.say(p("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Bv = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Vv(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Np = "original", Ka = 90, hi = "raster", mi = "canvas", Pp = 25.4 / 72, Ga = 0.1, jC = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], SC = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], kC = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Ic(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * Pp, x = o * Pp;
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
  const [s, a] = kC[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, f = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - f) / 2), g = h >= Ga || m >= Ga;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: f,
    padXMm: g && h >= Ga ? h : 0,
    padYMm: g && m >= Ga ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function CC(e) {
  return Math.round(e * 10) / 10;
}
const EC = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function NC(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = EC.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function Tp(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function PC(e, t) {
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
        pdfMode: e.pdfMode ?? hi,
        pageSize: e.pageSize ?? mi
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function TC(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Hw(t, Re(n)),
      filename: `${o}.svg`
    };
  const s = Vv(e);
  return { url: Ti(t, o, s), filename: `${o}.${s}` };
}
const Ac = [
  {
    id: "original",
    label: p("export.original"),
    detail: p("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: p("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: p("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: p("export.resolution8k"), detail: p("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
], RC = 60;
function MC(e) {
  return !e || e.pages.length === 0 ? null : {
    named: qw(e),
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
function IC(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, u] = c.map((f) => /^[0-9]+$/.test(f.trim()) ? Number(f.trim()) : 0);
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
function Ya(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Rp(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function AC(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function LC(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function DC(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Mp(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Xa(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function $C(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Hv(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, RC - 1 - n);
}
function OC(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Hv(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function zC(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const FC = 144;
function _C(e, t) {
  switch (e.kind) {
    case "empty":
      return p("export.rangeEmpty");
    case "notANumber":
      return p("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return p("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return p("export.rangeOutOfRange", { value: e.value, count: fe(t) });
  }
}
function BC({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(ja, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: p("export.pagesRetry") })
  ] }) });
}
function VC(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.pages") }),
    /* @__PURE__ */ l.jsx(xe, { id: "export-pages", role: "radiogroup", "aria-label": p("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      rn,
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
        children: /* @__PURE__ */ l.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(xe, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          ot,
          {
            id: "export-range",
            label: p("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? _C(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(X, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: We("export.selectedCount", o.size, { total: fe(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": p("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = p("pages.pageName", { index: fe(r.number) }), a = Math.min(1, FC / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Xo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            Cn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: fe(r.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(r.id, i.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const HC = {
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
function Ip(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function ho(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Ap(e) {
  return typeof e == "number" ? fe(e) : "?";
}
function qv(e) {
  const t = HC[e.code];
  if (t) return p(t);
  const n = Ip(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return p("refusals.pageSetNotFound", { set: ho(n.name) });
    case "pageSetMalformed":
      return p("refusals.pageSetMalformed", { set: ho(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => ho(Ip(s).name)).join(", ");
      return p("refusals.pageSetMemberMissing", { set: ho(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => ho(r)) : [];
      return p("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return p("refusals.pageSetDuplicatePage", {
        set: ho(n.set),
        project: ho(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return p(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: ho(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return p("refusals.exportPageLimit", { count: Ap(n.pages), limit: Ap(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return p("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const qC = 4294967295, UC = 65535, WC = 33, ud = 30, fd = 46, KC = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function GC(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = KC[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function YC(e) {
  return e.reduce(
    (t, n) => t + ud + fd + 2 * n.name.length + n.data.size,
    22
  );
}
async function XC(e) {
  if (YC(e) > qC || e.length > UC)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = GC(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, WC, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(ud));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(fd));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, o, !0), n.push(f.buffer, i), o += ud + i.length + a.data.size, r += fd + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const JC = 0.5;
function Es(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? JC : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function ZC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Lc(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function QC(e) {
  return e < 1024 ? p("export.bytes", { count: fe(e) }) : e < 1024 * 1024 ? `${fe(Math.round(e / 102.4) / 10)} KB` : `${fe(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ns(e) {
  return Bv.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Lp(e) {
  return e instanceof Ne ? qv(e) ?? `${e.message} (${e.code})` : p("errors.unexpected", { message: String(e) });
}
function Ft(e) {
  return fe(CC(e));
}
function eE(e) {
  if (e.page !== null && e.reason !== null) {
    const t = fe(e.page);
    return e.project && e.layerId ? p("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? p("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? p("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : p("export.vectorFallbackPage", { page: t, reason: e.reason });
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
const Dp = 3;
function tE({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, f = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? p("export.pagePreviewCanvasSize", {
    width: Ft(e.pageWidthMm),
    height: Ft(e.pageHeightMm),
    ptWidth: fe(t.width),
    ptHeight: fe(t.height)
  }) : p("export.pagePreviewSize", {
    width: Ft(e.pageWidthMm),
    height: Ft(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? p("export.pagePreviewPadVertical", {
    width: Ft(e.artworkWidthMm),
    height: Ft(e.artworkHeightMm),
    pad: Ft(e.padYMm)
  }) : p("export.pagePreviewPadHorizontal", {
    width: Ft(e.artworkWidthMm),
    height: Ft(e.artworkHeightMm),
    pad: Ft(e.padXMm)
  }) : p("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(rn, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": p("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: f, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(X, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(X, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(X, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function nE({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(Np), [a, i] = v.useState(Ka), [c, d] = v.useState(!1), [u, f] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, y] = v.useState(null), [x, w] = v.useState(/* @__PURE__ */ new Set()), [C, j] = v.useState(""), [k, N] = v.useState(null), [A, O] = v.useState(hi), [T, L] = v.useState(mi), [R, V] = v.useState("assemblash-export"), [z, _] = v.useState(null), [D, q] = v.useState([]), [F, M] = v.useState(null), [E, P] = v.useState(!1), [$, H] = v.useState(!1), [I, B] = v.useState(null), [K, ee] = v.useState(null), [oe, ue] = v.useState(null);
  Ie();
  const le = v.useRef(null), Me = v.useRef(0), ae = v.useRef(null), Y = v.useRef(0), re = e.document(), pe = n === "pdf", je = n === "svg" || pe && A === "vector", ne = Ac.find((G) => G.id === r) ?? Ac[0], U = h.status === "ready" ? h.list : null, W = U !== null && U.pages.length > 1, J = AC(u, pe, K !== null), de = J === "set" && K !== null, me = de || !U ? null : W ? LC(U.pages, J === "set" ? "all" : J, g, x) : [...U.pages], Se = me?.[0] ?? (re ? { width: re.canvas.width, height: re.canvas.height } : null), be = Se ? { canvas: { width: Se.width, height: Se.height } } : null, Ce = me !== null && $C(me), ut = me ? me.some((G) => G.bleed) || !W && re !== null && Tp(re) : re !== null && Tp(re), Ue = !pe && me !== null && me.length > 1, ke = pe && be ? Ic(be, T) : null, Mt = W && J === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, $e = h.status !== "ready" || Mt !== null || me !== null && me.length === 0;
  function zn(G) {
    const Te = me?.length ? me : Se ? [Se] : [];
    return je ? 1 : Mp(Te, G);
  }
  function uo() {
    le.current && URL.revokeObjectURL(le.current), le.current = null, ue(null), M(null), _(null), q([]);
  }
  function Ve() {
    Me.current += 1, P(!1), uo();
  }
  async function nn(G, Te, Z, ge = !1) {
    Y.current += 1;
    const ft = Y.current;
    m({ status: "loading", again: ge });
    try {
      const mt = MC(await Jh(G));
      if (ft !== Y.current) return;
      const _e = mt?.pages ?? [], Qe = e.document()?.id, Ae = _e.find((Ke) => Ke.id === Te) ?? _e.find((Ke) => Ke.id === Qe) ?? _e[0] ?? null, He = DC(_e, Z);
      y(Ae?.id ?? null), w(He), j(Ya(Rp(_e, He))), N(null), m({ status: "ready", list: mt });
    } catch (mt) {
      ft === Y.current && m({ status: "failed", text: Lp(mt) });
    }
  }
  function Ut(G) {
    G !== J && (Ve(), f(G), G === "selected" && U && x.size === 0 && g && Fn(/* @__PURE__ */ new Set([g])));
  }
  function Fn(G) {
    w(G), j(U ? Ya(Rp(U.pages, G)) : ""), N(null);
  }
  function fo(G, Te) {
    Ve();
    const Z = new Set(x);
    Te ? Z.add(G) : Z.delete(G), Fn(Z);
  }
  function ht(G) {
    if (Ve(), j(G), !U) return;
    const Te = IC(G, U.pages.length);
    N(Te.ok ? null : Te.problem), Te.ok ? w(new Set(Te.numbers.map((Z) => U.pages[Z - 1].id))) : Te.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function on() {
    if (!Se || !be) return p("export.noProject");
    if (h.status === "loading") return p("export.pagesLoading");
    if (h.status === "failed") return "";
    if (de && K)
      return A === "vector" ? p("export.pageSetVectorSummary", { count: fe(K.count), set: K.set }) : p("export.pageSetSummary", { count: fe(K.count), set: K.set });
    if (Mt || me && me.length === 0) return p("export.noPages");
    if (Ue && me) {
      const Ae = OC(Lc(R), me, Vv(n)), He = Ae.length > Dp ? `${Ae.slice(0, Dp - 1).join(", ")} … ${Ae.at(-1)}` : Ae.join(", ");
      return `${We("export.batchSummary", Ae.length, { format: Ns(n), pages: Ya(me.map((Ke) => Ke.number)) })} ${He}`;
    }
    const G = Xa(Se, zn(ne.longEdge)), Te = `${fe(G.width)} × ${fe(G.height)}`;
    if (n === "svg") return `${Te} · ${p("export.svgSummary")}`;
    if (!pe) return `${Te} · ${p("export.imageSummary", { format: Ns(n) })}`;
    const Z = Ic(be, T), ge = Ft(Z.pageWidthMm), ft = Ft(Z.pageHeightMm), mt = A === "vector" ? p("export.vectorPdfSummary", { width: ge, height: ft }) : p("export.rasterPdfSummary", { pixels: Te, width: ge, height: ft }), _e = me ?? null;
    return _e ? `${W ? We("export.pdfPagesNumbered", _e.length, { pages: Ya(_e.map((Ae) => Ae.number)) }) : We("export.pdfPages", _e.length)} · ${mt}` : mt;
  }
  v.useEffect(() => {
    const G = () => {
      const Te = e.document(), Z = e.project();
      if (!Te || !Z) {
        e.say(p("export.projectRequired"), "error");
        return;
      }
      Ve(), V(Lc(Te.name ?? Z)), o("png"), s(Np), i(Ka), d(!1), f("auto"), O(hi), L(mi), B(Z), ee(e.pageSet()), ae.current = Z, H(!0), nn(Z, Te.id, /* @__PURE__ */ new Set());
    };
    return t.open = G, window.addEventListener("assemblash:export-open", G), () => {
      window.removeEventListener("assemblash:export-open", G), delete t.open, le.current && URL.revokeObjectURL(le.current);
    };
  }, [t, e]);
  function zo(G) {
    G !== n && (Ve(), o(G), G === "pdf" && s("original"));
  }
  async function yr(G) {
    if (G.preventDefault(), E || $e || !G.currentTarget.reportValidity()) return;
    const Te = e.document();
    if (!I || !Te || !Se) return;
    if (e.project() !== I) {
      Ze();
      return;
    }
    const Z = zn(ne.longEdge), ge = Xa(Se, Z), ft = Ns(n), mt = Lc(R);
    V(mt);
    const _e = Ue && me ? Hv(mt, me) : mt, Qe = {
      ...PC({
        format: n,
        quality: a,
        pageSet: de && K ? K.set : null,
        pdfMode: A,
        pageSize: T
      }),
      ...pe && c && ut ? { print: !0 } : {},
      ...U && me ? zC(U, me, pe) : {}
    }, Ae = n === "svg" && !U?.named;
    n === "svg" && (Qe.format = "svg");
    const He = TC(n, I, Te, _e, !Ae);
    Ve();
    const Ke = Me.current, et = () => Ke !== Me.current;
    P(!0), await e.guard(p("export.openButton"), async () => {
      if (!et())
        try {
          const Oe = Ae ? { path: "", ...ge, bytes: 0 } : await Uw(I, _e, Z, Qe), zt = Oe.files && Oe.files.length > 1 ? Oe.files : null, po = zt ? zt.length : pe && Oe.pages !== void 0 ? Oe.pages : null;
          if (po !== null ? e.say(We("export.exportedCount", po, { format: ft })) : Ae || e.say(p("export.exported", { width: fe(Oe.width), height: fe(Oe.height), format: ft })), et()) return;
          let Va, Lf = He.filename;
          if (zt) {
            const xr = [];
            for (const yc of zt) {
              const Ha = yc.path.slice(yc.path.lastIndexOf("/") + 1), Df = Ha.lastIndexOf(".");
              if (xr.push({ name: Ha, data: await Ri(Ti(I, Ha.slice(0, Df), Ha.slice(Df + 1)), yc) }), et()) return;
            }
            Va = await XC(xr), Lf = `${_e}.zip`;
          } else
            Va = Ae ? await vl(He.url) : await Ri(He.url, Oe);
          if (et()) return;
          le.current = URL.createObjectURL(Va), ue({ url: le.current, filename: Lf }), q(NC(Oe.warnings).map((xr) => (
            // Only a page set has pages of more than one project.
            de || xr.project !== I ? xr : { ...xr, project: null }
          )));
          const vc = QC(Ae || zt ? Va.size : Oe.bytes);
          M(zt ? We("export.readyFiles", zt.length, { format: ft, size: vc }) : po !== null ? We("export.readyCount", po, { format: ft, size: vc }) : `${fe(Oe.width)} × ${fe(Oe.height)} ${p("export.ready", { format: ft, size: vc })}`), Ae && e.say(p("export.exported", { width: fe(Oe.width), height: fe(Oe.height), format: ft }));
        } catch (Oe) {
          throw et() || (_({ code: Oe instanceof Ne ? Oe.code : "unexpected", text: Lp(Oe) }), Oe instanceof Ne && (Oe.code === "pageListChanged" || Oe.code === "noSuchPage") && await nn(I, g, x, !0)), Oe;
        }
    }), et() || P(!1);
  }
  const br = de && K ? K.count : me?.length ?? 1, wr = E ? br > 1 ? p("export.renderingPages", { count: fe(br) }) : p("export.renderingSize", (() => {
    const G = Se ? Xa(Se, zn(ne.longEdge)) : { width: 0, height: 0 };
    return { width: fe(G.width), height: fe(G.height) };
  })()) : F ?? on(), Xe = W && U ? [
    { id: "this", icon: "ph-file", label: p("export.pagesCurrent", { page: fe(U.pages.find((G) => G.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: p("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: We("export.pagesAll", U.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: p("export.pagesThis") }];
  pe && K && Xe.push({ id: "set", icon: "ph-stack", label: p("export.pagesSet", { count: fe(K.count), set: K.set }) });
  const Ze = () => {
    Y.current += 1, ae.current = null, H(!1), Ve();
  };
  return t.close = (G) => {
    ae.current !== null && (G === void 0 || G === ae.current) && Ze();
  }, /* @__PURE__ */ l.jsx(dt, { id: "export-dialog", "data-state": $ ? "open" : "closed", opened: $, onClose: Ze, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (G) => {
    yr(G);
  }, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, size: "lg", children: p("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": p("common.close"), onClick: Ze, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(xe, { gap: "xs", role: "group", "aria-label": p("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("export.presets") }),
        [
          ["png", "original", p("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", p("export.original")]
        ].map(([G, Te, Z]) => /* @__PURE__ */ l.jsxs(
          te,
          {
            "data-preset": G + "-" + Te,
            type: "button",
            size: "compact-xs",
            disabled: E,
            variant: "light",
            onClick: () => {
              zo(G), s(Te), i(Ka), d(!1), u === "set" && f("auto"), O(hi), L(mi), Ve();
            },
            children: [
              Ns(G),
              " · ",
              Z
            ]
          },
          G + Te
        ))
      ] }),
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.format") }),
      /* @__PURE__ */ l.jsx(Gn, { id: "export-formats", role: "radiogroup", "aria-label": p("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Ps, children: Bv.map((G) => /* @__PURE__ */ l.jsx(rn, { component: "button", type: "button", "data-format": G.id, role: "radio", "aria-checked": n === G.id, withBorder: !0, p: "xs", style: Es(n === G.id), onClick: () => zo(G.id), children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${G.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: G.label })
        ] }),
        /* @__PURE__ */ l.jsx(X, { size: "xs", children: p(G.detail) })
      ] }) }, G.id)) })
    ] }),
    $ && h.status === "failed" && I ? /* @__PURE__ */ l.jsx(BC, { text: h.text, retry: () => {
      Ve(), nn(I, g ?? re?.id ?? null, x);
    } }) : null,
    $ && I && Xe.length > 1 ? /* @__PURE__ */ l.jsx(
      VC,
      {
        project: I,
        pages: U?.pages ?? [],
        options: Xe,
        scope: W || J === "set" ? J : "this",
        selected: x,
        range: C,
        problem: Mt,
        choiceStyle: Es,
        onKeyDown: Ps,
        onScope: Ut,
        onToggle: fo,
        onRange: ht
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Gn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": p("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Ps, children: jC.map((G) => /* @__PURE__ */ l.jsx(rn, { component: "button", type: "button", "data-pdf-mode": G.id, role: "radio", "aria-checked": A === G.id, withBorder: !0, p: "xs", style: Es(A === G.id), onClick: () => {
        Ve(), O(G.id);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${G.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: p(G.label) })
        ] }),
        /* @__PURE__ */ l.jsx(X, { size: "xs", children: p(G.detail) })
      ] }) }, G.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Gn, { id: "export-page-size", role: "radiogroup", "aria-label": p("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Ps, children: SC.map((G) => {
        const Te = be ? Ic(be, G.id) : null;
        return /* @__PURE__ */ l.jsx(rn, { component: "button", type: "button", "data-page-size": G.id, role: "radio", "aria-checked": T === G.id, withBorder: !0, p: "xs", style: Es(T === G.id), onClick: () => {
          Ve(), L(G.id);
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${G.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: p(G.label) })
          ] }),
          /* @__PURE__ */ l.jsx(X, { size: "xs", children: Te ? p("export.pageSizeMm", { width: Ft(Te.pageWidthMm), height: Ft(Te.pageHeightMm) }) : "" })
        ] }) }, G.id);
      }) }),
      ke && Se ? /* @__PURE__ */ l.jsx(
        tE,
        {
          layout: ke,
          page: Se,
          note: Ce && me ? p("export.pagesMixed", { page: fe(me[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(he, { id: "export-resolution-row", "aria-disabled": je, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("export.resolution") }),
      /* @__PURE__ */ l.jsx(xe, { id: "export-options", role: "radiogroup", "aria-label": p("export.resolution"), "aria-disabled": je, grow: !0, onKeyDown: Ps, children: Ac.map((G) => {
        const Te = Se ? Xa(Se, Mp(me?.length ? me : [Se], G.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(rn, { component: "button", type: "button", "data-resolution": G.id, disabled: je, role: "radio", "aria-checked": r === G.id && !je, withBorder: !0, p: "xs", style: Es(r === G.id && !je, je), onClick: () => {
          s(G.id), Ve();
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${G.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: G.id === "original" ? p("export.original") : G.id === "8k" ? p("export.resolution8k") : G.label })
          ] }),
          /* @__PURE__ */ l.jsx(X, { size: "sm", children: Te ? `${fe(Te.width)} × ${fe(Te.height)}` : p(G.id === "original" ? "export.documentSize" : `export.longEdge${G.id}`) })
        ] }) }, G.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Gr, { id: "export-quality", label: p("export.quality"), description: p("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (G) => {
      Ve(), i(typeof G == "number" ? G : Number(G) || Ka);
    } }) : null,
    n === "pdf" && ut ? /* @__PURE__ */ l.jsx(Cn, { id: "export-print", label: p("export.print"), description: p("export.printHint"), checked: c, onChange: (G) => {
      Ve(), d(G.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(ot, { id: "export-name", label: p("export.fileName"), value: R, onChange: (G) => {
      Ve(), V(G.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ l.jsx(rn, { id: "export-warnings", role: "status", "aria-label": p("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(X, { size: "sm", fw: 600, children: We("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((G, Te) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": G.page ?? "",
          "data-warning-layer": G.layerId ?? "",
          "data-warning-project": G.project ?? "",
          children: eE(G)
        },
        `${G.page ?? ""}-${G.project ?? ""}-${G.layerId ?? ""}-${Te}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ l.jsx(X, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(X, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: wr }),
      /* @__PURE__ */ l.jsxs(xe, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(te, { id: "export-download", component: "a", href: oe?.url ?? "#", download: oe?.filename, hidden: !oe, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          p("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: Ze, children: p("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": E,
            "aria-disabled": E || $e,
            disabled: $e && !(h.status === "loading" && h.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${E ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              E ? p("export.rendering") : p("export.confirm", { format: Ns(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function oE(e) {
  const t = ZC("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(nE, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (o) => n.close?.(o)
  };
}
function $p(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Gu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Zl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Gu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function rE(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Uv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function Dc(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function sE(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = $p(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
  if (u === 0 && f === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + u / e.width, m = 1 + f / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const g = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let x, w;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(T, g, y);
  } else
    x = i ? Math.max(h, g) : 1, w = c ? Math.max(m, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const L = a.some((V) => V.width * x < Math.min(1, V.width)), R = a.some((V) => V.height * w < Math.min(1, V.height));
    if (!L && !R) break;
    s.ratio ? x = w = Dc(x) : (L && (x = Dc(x)), R && (w = Dc(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = $p(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), N = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: C,
    height: j
  };
  if (t === 0 && (N.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, N.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(N).every(Number.isFinite) || C <= 0 || j <= 0) return null;
  const A = N.width / e.width, O = N.height / e.height;
  return a.some((T) => {
    const L = T.width * A, R = T.height * O;
    return !Number.isFinite(L) || !Number.isFinite(R) || L < Math.min(1, T.width) || R < Math.min(1, T.height);
  }) ? null : N;
}
function aE(e, t) {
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
function iE(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, A = e.type === "group" && (a < 0 || i < 0), O = [1, 0, 0, 1, u + (A ? 0 : c) - k, f + (A ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, y = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, x, n.x + n.width / 2 - g * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class Wv {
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
function lE(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, u = new AbortController(), f = { signal: u.signal };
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
    }, f), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !g(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = y(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(C, a.shiftKey);
    }, f), window.addEventListener("pointercancel", m, f), window.addEventListener("blur", m, f), window.addEventListener("wheel", m, { ...f, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...f, capture: !0 });
  }), () => r?.();
}
const $c = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function cE({ commands: e, protectedLayer: t, presses: n }) {
  return Ie(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": p("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (o) => n.down(o.nativeEvent),
      onKeyDown: (o) => n.down(o.nativeEvent),
      children: e.map((o) => {
        const r = t && (o.key === "context.lock" || o.key === "context.unlock"), s = p(r ? "layers.protectedMark" : o.key);
        return /* @__PURE__ */ l.jsx(fr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          wn,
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
function dE(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const u = t.getBoundingClientRect(), f = n(), h = u.left + f.left, m = u.left + t.clientWidth - f.right, g = u.top + f.top, y = u.top + t.clientHeight - f.bottom, { width: x, height: w } = d.getBoundingClientRect(), C = c.top - w - 46, j = c.bottom + 14, k = C >= g ? C : j;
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
      const u = c.filter((f) => f.kind === "item" && $c.includes(f.key));
      u.sort((f, h) => $c.indexOf(f.key) - $c.indexOf(h.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(cE, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function uE(e, t, n) {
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
  }, f = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, g) => {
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
    const g = f(m);
    r = null, !m.repeat && (d(), g && c(g));
  }, !0), window.addEventListener("keyup", (m) => {
    const g = f(m);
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
      const y = f(m);
      y === "Enter" && s(y), y && !m.repeat && h(y, g);
    },
    click(m) {
      const g = e(m.target);
      if (!g) return;
      if (!m.isTrusted) {
        t(g)?.run();
        return;
      }
      const y = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = y === null && m.detail > 0 ? [...o].filter(([j, k]) => typeof j == "number" && k.button === g).at(-1)?.[0] : void 0, w = y ?? x ?? r;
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
const fE = 0.1, pE = 8, hE = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], mE = 2048, gE = 4096, vE = 32;
function Bi(e) {
  return Number.isFinite(e) ? Math.min(pE, Math.max(fE, e)) : 1;
}
function Kv(e, t, n = mE) {
  const o = Math.max(e.width, e.height), r = hE, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Gv(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Yv(e, t, n) {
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
function Xv(e, t, n, o = 0, r = gE) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, vE));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (y, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + x) * s - 1e-9)));
    if (k <= j) return null;
    const N = Math.max(0, Math.floor((r - (k - j)) / 2)), A = Math.max(0, Math.min(Math.round(o), N));
    return { from: Math.max(0, j - A), to: Math.min(C, k + A) };
  }, u = d(t.x, t.width, e.width), f = d(t.y, t.height, e.height);
  if (!u || !f) return null;
  const h = (y, x, w) => {
    const C = y / s;
    let j = (x - y) / s;
    for (let k = 0; k < 8 && C + j > w; k += 1) j *= 1 - 2 ** -52;
    return C + j > w && (j = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: j };
  }, m = h(u.from, u.to, e.width), g = h(f.from, f.to, e.height);
  return m.length <= 0 || g.length <= 0 ? null : {
    x: m.start,
    y: g.start,
    w: m.length,
    h: g.length,
    scale: s,
    pixels: {
      x: u.from,
      y: f.from,
      width: u.to - u.from,
      height: f.to - f.from
    }
  };
}
function Jv(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Yu(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Zv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, f, h) => {
    const m = Math.max(0, u - f - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + f;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function yE(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function bE(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function wE(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Op(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const xE = "Aa Bb 0123", kr = /* @__PURE__ */ new Map(), pd = /* @__PURE__ */ new WeakMap(), hd = /* @__PURE__ */ new WeakSet();
function jE(e) {
  let t = kr.get(e);
  if (!t && (t = vl(e).catch((n) => {
    throw kr.delete(e), n;
  }), kr.set(e, t), kr.size > 64)) {
    const n = kr.keys().next().value;
    n && kr.delete(n);
  }
  return t;
}
function md(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = pd.get(t);
    n && URL.revokeObjectURL(n), pd.delete(t), hd.add(t), t.removeAttribute("src");
  }
}
function SE(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), jE(t).then((a) => {
    if (!r.isConnected || hd.has(r)) return;
    const i = URL.createObjectURL(a);
    pd.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || hd.has(r) || (s.textContent = p(n), s.hidden = !1);
  });
}
function kE(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Qv(e, t, n = xE) {
  SE(e, Zc(t, n), "fonts.previewUnavailable");
}
function ey(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let CE = 0;
function EE({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(ty, { host: e, actions: s, onCommit: r }) });
}
let NE = 0;
function PE(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function TE({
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
      return t && Qv(i, t), () => md(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Le.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? p("fonts.styleItalic") : p("fonts.styleNormal")} ${fe(t.weight)}` : p("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.previewUnavailable") })
  ] }) });
}
function ty({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ie();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, u] = v.useState(-1), f = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++NE}`, []), g = Ru({
    loop: !0,
    onDropdownClose: () => u(-1)
  }), y = e.store(), x = o.trim().toLowerCase(), w = x ? y.families.filter((T) => T.toLowerCase().includes(x)) : y.families, C = v.useCallback(() => {
    g.closeDropdown(), u(-1);
  }, [g]), j = v.useCallback((T) => {
    h.current = T, r(T), a(!1), C(), f.current?.blur(), t(T);
  }, [C, t]), k = v.useCallback(() => {
    C();
    const T = f.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const L = PE(T, e.store());
    if (!L) {
      a(!0);
      return;
    }
    h.current = L, r(L), a(!1), t(L);
  }, [C, e, t]), N = v.useCallback(() => {
    r(f.current?.value ?? ""), a(!1), u(-1), g.openDropdown();
  }, [g]), A = v.useCallback((T) => {
    f.current = T, T && (T.onfocus = () => Rn.flushSync(() => N()), T.onblur = k, T.oninput = () => {
      Rn.flushSync(() => {
        r(T.value), a(!1), u(-1), g.openDropdown();
      });
    }, T.onkeydown = (L) => Rn.flushSync(() => O(L)));
  }, [n, k, N, O]);
  n.setFamily = (T) => {
    h.current = T, r(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function O(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), g.dropdownOpened || g.openDropdown(), w.length && u((L) => {
        const R = T.key === "ArrowDown" ? 1 : -1;
        return (L + R + w.length) % w.length;
      });
      return;
    }
    if (T.key === "Enter" && g.dropdownOpened && d >= 0) {
      const L = w[d];
      L && (T.preventDefault(), j(L));
      return;
    }
    T.key === "Escape" && g.dropdownOpened && (T.preventDefault(), T.stopPropagation(), C());
  }
  return v.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${m}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, m]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      Le,
      {
        store: g,
        onOptionSubmit: j,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ l.jsx(Le.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            ot,
            {
              ref: A,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? p("editor.fontFamily"),
              "aria-expanded": g.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (T) => {
                r(T.currentTarget.value), a(!1), u(-1), g.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            Le.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: p("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Le.Options, { id: m, role: "listbox", children: [
                  w.map((T, L) => {
                    const R = ey(T, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      TE,
                      {
                        id: `${m}-${L}`,
                        family: T,
                        face: kE(R),
                        active: L === d,
                        selected: L === d,
                        onMouseDown: (V) => {
                          V.preventDefault(), j(T);
                        }
                      },
                      T
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx(Le.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: p("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: p("fonts.notInstalled") })
  ] });
}
function RE(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Be(
    `font-selector-${++CE}`,
    n,
    /* @__PURE__ */ l.jsx(ty, { host: e, onCommit: t, actions: o })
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
const zp = "Aa Bb 0123";
function Ts(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Ro();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Fp(e) {
  const t = e / 1048576;
  return t >= 10 ? `${fe(Math.round(t))} MB` : `${fe(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Cr = /* @__PURE__ */ new Map();
function ME(e) {
  let t = Cr.get(e);
  if (!t && (t = vl(e).catch((n) => {
    throw Cr.delete(e), n;
  }), Cr.set(e, t), Cr.size > 64)) {
    const n = Cr.keys().next().value;
    n && Cr.delete(n);
  }
  return t;
}
function _p({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), ME(e).then((d) => {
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
    /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", hidden: !s, children: p(t) })
  ] });
}
function IE({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(zp), [c, d] = v.useState(zp), [u, f] = v.useState([]), [h, m] = v.useState(null), [g, y] = v.useState(null), [x, w] = v.useState(!1), [C, j] = v.useState(""), [k, N] = v.useState(!1), [A, O] = v.useState(0), [T, L] = v.useState(null), R = Ie(), [V, z] = v.useState(!1), _ = v.useRef(n), D = v.useRef(null), q = v.useRef(null), F = v.useRef(void 0);
  _.current = n;
  const M = v.useCallback((Y, re) => {
    _.current = Y, o(Y), s(re), e.fontsChanged({ families: Y, faces: re });
  }, [e]), E = v.useCallback(async () => {
    const Y = await Ww();
    M([...Y.families], [...Y.faces]);
  }, [M]);
  v.useLayoutEffect(() => (t.reload = E, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, E]);
  const P = v.useRef(null), $ = v.useCallback(() => (P.current ??= Zh().then((Y) => (m(Y), Y)).catch((Y) => {
    throw P.current = null, Y;
  }), P.current), []);
  v.useEffect(() => {
    $().catch(() => m(null));
  }, [$]);
  const H = v.useCallback(async () => {
    try {
      const Y = await $(), re = Y.packs.default ?? [], pe = Y.families.filter((je) => re.includes(je.family)).reduce((je, ne) => je + ne.bytes, 0);
      j(re.length ? p("fonts.defaultPackDescription", { names: Ts(re), bytes: Fp(pe) }) : p("fonts.noDefaultPack")), N(!1);
    } catch (Y) {
      j(Y instanceof Ne ? p("fonts.packDescribeErrorCode", { error: Y.message, code: Y.code }) : p("fonts.packDescribeError")), N(!0);
    }
  }, [$]);
  v.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), v.useEffect(() => {
    if (!V || g) return;
    let Y = !0;
    return Kw().then((re) => {
      Y && y(re);
    }).catch(() => {
      Y && y({});
    }), () => {
      Y = !1;
    };
  }, [V, g]);
  const I = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), B = v.useCallback(async () => {
    await e.guard(p("fonts.installFonts"), async () => {
      w(!0), e.say(p("fonts.downloadingDefault"));
      try {
        const Y = await Ff("default");
        await E(), await I(), e.say(p("fonts.installedFamilies", { names: Ts(Y.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, I, E]), K = x || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    Gw({
      description: C,
      error: k,
      disabled: K,
      installing: x,
      install: B
    });
  }, [C, k, K, x, B]), !V) return null;
  const ee = (Y) => {
    e.guard(p("fonts.installNamedPack", { pack: Y }), async () => {
      try {
        await Ff(Y), await E(), await I(), e.say(p("fonts.installedNamedPack", { pack: Y }));
      } finally {
        O((re) => re + 1);
      }
    });
  }, oe = (Y) => {
    const re = [...Y ?? []];
    q.current && (q.current.value = ""), re.length && e.guard(p("fonts.importFont"), async () => {
      f([]);
      let pe = 0;
      const je = [];
      for (const U of re)
        try {
          const W = await Xw(U);
          pe += 1;
          const J = [...new Set(W.imported.map((de) => de.family))];
          je.push(J.length ? `${U.name} → ${Ts(J)}` : p("fonts.importedFile", { file: U.name }));
        } catch (W) {
          je.push(W instanceof Ne ? `${U.name}: ${W.message} (${W.code})` : `${U.name}: ${String(W)}`);
        }
      f(je), await E(), pe && await I();
      const ne = re.length - pe;
      pe ? e.say(We("fonts.importResult", pe, {
        refused: ne ? We("fonts.refusedCount", ne) : ""
      })) : e.say(p("fonts.noneImported", { refused: We("fonts.refusedCount", ne) }), "error");
    });
  }, ue = (Y) => {
    window.confirm(p("fonts.confirmRemove", { family: Y })) && e.guard(p("fonts.removeAction", { family: Y }), async () => {
      f([]);
      const re = await Yw(Y);
      f([We("fonts.removedFiles", re.removed, { family: Y })]), await E(), await I(), e.say(p("fonts.removedFromStore", { family: Y }));
    });
  }, le = (Y) => {
    d(Y), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const re = Y.trim();
      !re || [...re].some((pe) => /[\u0000-\u001f\u007f]/u.test(pe)) || i(re);
    }, 180);
  }, Me = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((Y) => !["default", "text", "display", "mono"].includes(Y)).sort()] : [], ae = n.length === 0;
  return /* @__PURE__ */ l.jsxs(he, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(se, { id: "font-empty", "data-testid": "font-empty", hidden: !ae, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(X, { component: "p", size: "sm", children: p("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(X, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: p("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        te,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: K,
          onClick: () => {
            B();
          },
          children: /* @__PURE__ */ l.jsxs(he, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? p("fonts.installingDefault") : p("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(X, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      ot,
      {
        className: "font-sample-field",
        ref: (Y) => {
          Y && (Y.oninput = () => le(Y.value));
        },
        "data-testid": "font-sample",
        label: p("fonts.customSample"),
        "aria-label": p("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: ae,
        onChange: (Y) => le(Y.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: ae, children: n.map((Y) => {
      const re = r.filter((ne) => ne.family === Y), pe = re.map(
        (ne) => `${ne.style === "italic" ? p("fonts.styleItalic") : p("fonts.styleNormal")} ${fe(ne.weight)}`
      ).join(", "), je = re.find((ne) => ne.weight === 400 && ne.style === "normal") ?? re.find((ne) => ne.style === "normal") ?? re[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": Y, children: [
        /* @__PURE__ */ l.jsxs(xe, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: Y }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: We("fonts.faceCount", re.length, { described: pe }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            te,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": Y,
              "data-testid": `remove-font-${Y}`,
              "aria-label": p("fonts.removeFamily", { family: Y }),
              onClick: () => ue(Y),
              children: p("fonts.removeButton")
            }
          )
        ] }),
        je ? /* @__PURE__ */ l.jsx(
          _p,
          {
            url: Zc(je, a),
            unavailable: "fonts.previewUnavailable",
            generation: A + R
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.previewUnavailable") })
      ] }, Y);
    }) }),
    /* @__PURE__ */ l.jsx(
      ze,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Me.length === 0,
        value: T,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(ze.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(ze.Control, { children: p("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Me.map((Y) => {
            const re = h?.packs[Y] ?? [], pe = re.filter((ne) => !n.includes(ne)), je = h?.families.filter((ne) => pe.includes(ne.family)).reduce((ne, U) => ne + U.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              te,
              {
                "data-pack": Y,
                "data-testid": `font-pack-${Y}`,
                className: "font-pack-button",
                variant: "default",
                disabled: pe.length === 0,
                onClick: () => ee(Y),
                children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: p("fonts.namedPackTitle", { pack: Y }) }),
                  /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", children: pe.length ? p("fonts.namedPackDownload", { names: Ts(re), bytes: Fp(je) }) : p("fonts.namedPackInstalled", { names: Ts(re) }) }),
                  /* @__PURE__ */ l.jsx(xe, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: re.map((ne) => {
                    const U = r.filter((de) => de.family === ne).find((de) => de.weight === 400 && de.style === "normal") ?? r.find((de) => de.family === ne), W = g?.[ne], J = U ? Zc(U) : W ? `/catalogue-specimens/${W.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        _p,
                        {
                          url: J,
                          unavailable: U ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + R
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.cataloguePreviewUnavailable") }) : null
                    ] }, ne);
                  }) })
                ] })
              },
              Y
            );
          }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "import-font",
        "data-testid": "import-font",
        variant: "default",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-upload-simple", "aria-hidden": "true" }),
        onClick: () => q.current?.click(),
        children: p("fonts.importFile")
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
        onChange: (Y) => oe(Y.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((Y, re) => /* @__PURE__ */ l.jsx("p", { children: Y }, `${re}-${Y}`)) })
  ] });
}
function AE(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(IE, { host: e, controller: n })), n;
}
class LE {
  pending = [];
  running = null;
  runningFate = { failed: !1 };
  watches = /* @__PURE__ */ new Set();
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
  /**
   * Watches the edits of a project from now on, also those that run or wait
   * now. A copy uses it: without a refused edit, it is not what the page showed.
   */
  watchEdits(t) {
    const n = { project: t, refused: null };
    return this.watches.add(n), { get refused() {
      return n.refused;
    }, stop: () => {
      this.watches.delete(n);
    } };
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
      edits: o.edits,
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
          for (const r of this.watches) r.project === t.action.edits && (r.refused ??= { error: o });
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
const ny = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, oy = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, ry = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, sy = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, DE = [
  { id: "square", label: "home.instagram", preset: ny },
  { id: "slide", label: "home.slide", preset: oy },
  { id: "a4", label: "home.a4", preset: ry },
  { id: "poster", label: "home.poster", preset: sy },
  { id: "custom", label: "home.custom", preset: null }
], Bp = [
  ny,
  oy,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  ry,
  sy
];
function $E({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [u, f] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, y] = v.useState(!1);
  Ie(), v.useEffect(() => (t.current = (w = Bp[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), f("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = r.trim(), j = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || g)) {
      y(!0);
      try {
        await e.create(C, j, k, u) && o(!1);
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
      title: p("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          ot,
          {
            id: "new-project-name",
            label: p("common.name"),
            placeholder: p("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("canvas.label") }),
          /* @__PURE__ */ l.jsx(Gn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Bp.map((w) => /* @__PURE__ */ l.jsx(
            te,
            {
              type: "button",
              "data-size": w.size,
              variant: h === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), d(w.height), m(w.size);
              },
              children: p(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(xe, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            Gr,
            {
              id: "new-project-width",
              label: p("common.width"),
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
              label: p("common.height"),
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
            ka,
            {
              id: "new-project-background",
              label: p("common.background"),
              value: u,
              onChange: f,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(xe, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: p("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "create-project-confirm", type: "submit", loading: g, children: p("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function OE(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx($E, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const Xs = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Vp = {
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
function Xu({ kind: e, operation: t }) {
  return e === "undone" ? p("activity.undone") : e === "redone" ? p("activity.redone") : e === "batchApplied" ? p("activity.batch") : t && Object.hasOwn(Vp, t) ? p(Vp[t]) : p("activity.changed");
}
function zE(e) {
  const t = Xu({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== ay ? `${t}: ${e.label}` : t;
}
function FE({ actor: e }) {
  if (e.kind === "human" && e.detail === ay) return p("steps.studio");
  const t = e.kind === "human" ? p("steps.person") : Ju(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const ay = "reference UI";
function Ju(e) {
  switch (e) {
    case "agent":
      return p("activity.agent");
    case "human":
      return p("activity.you");
    case "cli":
      return p("activity.cli");
    case "script":
      return p("activity.script");
    case "adapter":
      return p("activity.adapter");
    default:
      return p("activity.otherClient");
  }
}
function _E() {
  Ie();
  const e = Qh("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: We("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Xs(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || p("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function iy(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const BE = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ie();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Ju(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && p("activity.focus", { layer: u });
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
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ l.jsx("span", { className: "activity-badge", children: p("activity.agent") }),
          c && c !== i && /* @__PURE__ */ l.jsx("bdi", { className: "activity-name", title: c, children: c }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Xu(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          te,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : p("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: Xs("crosshair"),
            onClick: () => {
              r?.(), _f().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        f && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            te,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: Xs("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), _f().undo(t);
              },
              children: p("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ l.jsx("small", { id: s, children: p(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function ly({ scope: e, onAction: t }) {
  Ie();
  const n = Qh(e), o = Ro(), r = v.useMemo(() => iy(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(_E, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Xs("pulse"),
      p(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": p(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      BE,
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
function VE() {
  Ie();
  const [e, t] = v.useState(!1), n = v.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Xs("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: p("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      dt,
      {
        opened: e,
        onClose: n,
        title: p("activity.workspace"),
        closeButtonProps: { "aria-label": p("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(ly, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function HE({ controller: e }) {
  const [t, n] = v.useState(null), [o, r] = v.useState(!1);
  Ie();
  const [s, a] = v.useState(""), i = v.useRef(null), c = v.useRef(null), d = v.useRef(null), u = v.useCallback(() => {
    r(!1), n(null), a("");
  }, []), f = v.useCallback((m) => {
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
      title: t ? p(t.titleKey) : p("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": p("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (m) => {
        m && Object.defineProperty(m, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(X, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: p("dialogs.documentSetup") }),
        /* @__PURE__ */ l.jsxs(
          "form",
          {
            ref: c,
            onSubmit: f,
            onKeyDown: (m) => {
              m.key === "Enter" && (m.preventDefault(), c.current && d.current && c.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                ot,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? p(t.labelKey) : p("common.name") }),
                  value: s,
                  onChange: (m) => a(m.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(xn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: u, children: p("common.cancel") }),
                /* @__PURE__ */ l.jsx(te, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? p(t.confirmKey) : p("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function qE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(HE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let cy = null;
const gd = /* @__PURE__ */ new Set();
function vd(e) {
  cy = e;
  for (const t of gd) t();
}
function UE(e) {
  return gd.add(e), () => {
    gd.delete(e);
  };
}
function dy() {
  return v.useSyncExternalStore(UE, () => cy);
}
function Vi(e) {
  switch (e.fault) {
    case "duplicate":
      return p("guides.duplicate");
    case "outside":
      return p("guides.outside", { size: fe(e.size) });
    case "tooMany":
      return p("guides.tooMany", { limit: fe(Bf) });
    case "gone":
      return p("guides.gone");
    case "unreadable":
      return p("guides.unreadable");
    case "number":
      return p("guides.number");
    case "changed":
      return p("layouts.refused");
    case "noArea":
      return p("layouts.marginsGone");
    case "tooSmall":
      return p("layouts.tooSmall");
    case "same":
      return p("layouts.same");
    case "noRoom":
      return p("layouts.noRoom", { count: fe(e.count), limit: fe(Bf) });
  }
}
const Oc = (e) => p(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function WE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = A0(e.position), [i, c] = v.useState(a), [d, u] = v.useState(null), f = v.useRef(!1), h = (g, y) => {
    if (f.current) return;
    if (g === a) return u(null);
    const x = Pm(g);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? p("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    f.current = !0, y && s({ ...e, position: x });
  }, m = p("guides.position", { axis: Oc(e.axis) });
  return /* @__PURE__ */ l.jsxs(xe, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", className: "guide-axis", children: Oc(e.axis) }),
    /* @__PURE__ */ l.jsx(
      ot,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: i,
        "data-untouched": i === a ? "" : void 0,
        "aria-label": m,
        error: d,
        description: t ? p("guides.outsidePage") : void 0,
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
      wn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: p("guides.remove"),
        "aria-label": p("guides.removeOne", { axis: Oc(e.axis), position: fe(e.position) }),
        onClick: () => {
          f.current = !0;
          const g = o({ kind: "remove", guide: e });
          g ? (f.current = !1, u(g)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function KE({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Pm(o), d = c === null ? p("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Ao,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": p("guides.direction"),
        onChange: (i) => {
          n(i === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: p("guides.vertical") }, { value: "horizontal", label: p("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ l.jsx(
      ot,
      {
        id: "guide-new-position",
        size: "xs",
        inputMode: "decimal",
        autoComplete: "off",
        "aria-label": p("guides.newPosition"),
        placeholder: p(t === "vertical" ? "guides.fromLeft" : "guides.fromTop"),
        "data-untouched": o === "" ? "" : void 0,
        value: o,
        error: s,
        onChange: (i) => {
          r(i.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(te, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: p("guides.add") })
  ] });
}
function GE({ edit: e, refused: t, layout: n }) {
  Ie();
  const o = dy(), { rulers: r } = v.useSyncExternalStore(em, ir), s = v.useRef(null), a = v.useRef(null);
  if (v.useEffect(() => {
    const h = a.current;
    if (!h || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in h ? m.find((x) => x.dataset.guide === h.row) : m[Math.min(h.index, m.length - 1)])?.querySelector("row" in h ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !o) return null;
  const { canvas: i } = o, c = ma(i), d = /* @__PURE__ */ new Map(), u = [...c].sort((h, m) => h.axis === m.axis ? h.position - m.position : h.axis === "vertical" ? -1 : 1).map((h) => {
    const m = `${h.axis}:${h.position}`, g = d.get(m) ?? 0;
    return d.set(m, g + 1), { guide: h, name: `${m}:${g}` };
  }), f = tm(i);
  return /* @__PURE__ */ l.jsxs(he, { ref: s, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("guides.hint") }),
    !r && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => yl("rulers"),
        children: p("view.rulers")
      }
    ),
    f ? /* @__PURE__ */ l.jsx(X, { size: "xs", role: "status", children: p("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(KE, { edit: e }, Ro()),
      /* @__PURE__ */ l.jsx(
        te,
        {
          id: "guides-layout",
          "data-once": !0,
          type: "button",
          size: "xs",
          variant: "default",
          fullWidth: !0,
          "aria-haspopup": "dialog",
          leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-columns", "aria-hidden": "true" }),
          onClick: n,
          children: p("layouts.open")
        }
      )
    ] }),
    u.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": p("guides.section"), className: "guide-list", children: u.map(({ guide: h, name: m }, g) => /* @__PURE__ */ l.jsx(
      WE,
      {
        name: m,
        guide: h,
        outside: !ga(i, h),
        edit: e,
        refused: t,
        after: (y) => {
          a.current = y ? { row: `${y.axis}:${y.position}:0` } : { index: g };
        }
      },
      `${Ro()}:${m}`
    )) }),
    (u.length > 0 || f) && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          const h = e({ kind: "clear", guides: c });
          h ? t(h) : a.current = { index: 0 };
        },
        children: p("guides.clear")
      }
    )
  ] }, o.page);
}
function YE(e, t, n, o) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(GE, { edit: t, refused: n, layout: o }));
}
const Hp = 1e3;
function XE(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let o = -1 / 0, r = !1, s = 0, a = null;
  const i = (f, h = !1) => {
    const m = a = { began: f };
    h || e.later(() => {
      a === m && (a = null);
    });
  }, c = (f) => o !== -1 / 0 && (r || f <= o), d = ({ timeStamp: f }) => {
    const h = e.now();
    return f > 0 && f <= h ? f : h;
  }, u = (f) => {
    let h;
    for (const m of t.values())
      m.ended !== null && f - m.ended <= Hp && (!h || m.ended >= h.ended) && (h = m);
    return h;
  };
  return {
    get size() {
      return t.size + n.size;
    },
    changed(f = !1) {
      const h = ++s;
      o = e.now(), !(f && !r) && (r = !0, e.shown(() => {
        h === s && (r = !1, o = e.now());
      }));
    },
    counts(f) {
      if (f.isTrusted === !1) return !0;
      const h = d(f), m = f.pointerId ?? -1, g = f.code || f.key || "";
      switch (f.type) {
        case "pointerdown":
          a = null;
          for (const [y, x] of t)
            (x.ended === null && f.isPrimary === !0 && x.pointerType === f.pointerType || x.ended !== null && h - x.ended > Hp) && t.delete(y);
          return t.set(m, { began: h, pointerType: f.pointerType, ended: null }), !0;
        case "pointerup": {
          const y = t.get(m);
          return y && (y.ended = h), !0;
        }
        case "pointercancel":
          return t.delete(m), !0;
        case "blur":
          return n.clear(), a = null, !0;
        case "keydown": {
          f.repeat || n.set(g, h);
          const y = n.get(g) ?? -1 / 0;
          return i(y, (f.key ?? f.code) === "Enter" && !f.ctrlKey && !f.metaKey), !(f.repeat && c(y));
        }
        case "keyup":
          return i(n.get(g) ?? -1 / 0), n.delete(g), !0;
        case "click": {
          if ((f.detail ?? 0) > 0) {
            const x = f.pointerId === void 0 ? u(h) : t.get(f.pointerId);
            x ? i(x.began) : a = null;
          }
          const y = a;
          return e.later(() => {
            a === y && (a = null);
          }), y === null || !c(y.began);
        }
        default:
          return !0;
      }
    }
  };
}
const JE = 250, gi = XE({
  now: () => performance.now(),
  later: (e) => {
    window.setTimeout(e, 0);
  },
  shown(e) {
    let t = !1;
    const n = () => {
      t || (t = !0, e());
    };
    window.requestAnimationFrame(() => {
      window.setTimeout(n, 0);
    }), window.setTimeout(n, JE);
  }
});
let qp = !1;
function uy() {
  if (!qp) {
    qp = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || gi.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function fy(e, t, n = "") {
  v.useLayoutEffect(() => {
    if (e !== null)
      return gi.changed(), () => gi.changed(t.current);
  }, [e]), v.useLayoutEffect(() => {
    e !== null && gi.changed(!0);
  }, [n]);
}
const py = () => ({ "aria-label": p("common.close"), "data-once": "" }), ZE = "guides-layout", QE = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, e1 = 'dialog, [role="dialog"], [role="alertdialog"]', Hi = (e) => e !== null && e.isConnected && e.closest(e1) !== null && !e.matches(":disabled");
function t1(e, t) {
  const n = () => {
    Hi(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && Hi(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function n1({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = eu(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    ma(e).filter((a) => ga(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function o1({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = v.useMemo(() => Jw(i), [i]), { key: d } = c, u = eu(i), [f, h] = v.useState("columns3"), [m, g] = v.useState("page"), [y, x] = v.useState(d), [w, C] = v.useState(null), j = v.useRef(null), k = v.useRef(null);
  fy(JSON.stringify([t, e.page, o, d]), n, `${f} ${m}`);
  const N = ma(i), A = N.filter((D) => !ga(i, D)).length, { layout: O, result: T } = c.of(f, m), L = tm(i), R = T instanceof tu ? Vi(T) : null, V = y !== d, z = (D) => (q) => {
    D(q), x(d), C(null);
  };
  a.current = () => {
    (k.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, v.useLayoutEffect(() => {
    Hi(document.activeElement) || a.current();
  });
  const _ = (D, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": D, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(he, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (D) => {
    D.repeat && (D.key === "Enter" || D.key === " ") && D.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(Kt.Group, { name: "layout-name", value: f, onChange: z(h), label: p("layouts.layout"), children: /* @__PURE__ */ l.jsx(xn, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Vf).map((D) => /* @__PURE__ */ l.jsx(Kt, { value: D, label: p(QE[D]), "data-autofocus": D === f ? "" : void 0 }, D)) }) }),
    /* @__PURE__ */ l.jsx(Kt.Group, { name: "layout-area", value: m, onChange: z(g), label: p("layouts.area"), children: /* @__PURE__ */ l.jsxs(xn, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(Kt, { value: "page", label: p("layouts.page") }),
      /* @__PURE__ */ l.jsx(Kt, { value: "safe", label: p("layouts.safe"), disabled: !u, description: u ? void 0 : p("layouts.noMargins") })
    ] }) }),
    !L && /* @__PURE__ */ l.jsx(n1, { canvas: i, lines: O?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", p("layouts.pageSize"), p("layouts.size", { width: fe(i.width), height: fe(i.height) })),
      O && _("lines", p("layouts.newLines"), fe(O.lines.length)),
      O && (Vf[f].y > 1 ? _("cell", p("layouts.cell"), p("layouts.size", { width: fe(O.cell.width), height: fe(O.cell.height) })) : _("cell", p("layouts.column"), p("guides.readout", { position: fe(O.cell.width) })))
    ] }),
    N.length > 0 && R === null && /* @__PURE__ */ l.jsx(X, { size: "sm", "data-fact": "replaces", children: [We("layouts.replaces", N.length), A ? We("layouts.outside", A) : "", p("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(X, { size: "sm", role: "status", "data-fact": "waits", children: p("layouts.waits") }),
    (V || w) && /* @__PURE__ */ l.jsx(X, { ref: k, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? Vi(w) : p("layouts.changed") }, `alert ${d}`),
    R && /* @__PURE__ */ l.jsx(X, { size: "sm", role: "status", "data-fact": "problem", children: R }),
    /* @__PURE__ */ l.jsxs(xn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: p("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: R !== null, onClick: () => {
        const D = r({ kind: "layout", name: f, area: m, seen: d });
        D ? C(D) : s();
      }, children: p(N.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function r1({ host: e, controller: t }) {
  Ie();
  const n = dy(), [o, r] = v.useState(null), s = v.useRef(() => {
  });
  t.open = () => {
    const f = e.target();
    a.current = !1, f && r((h) => ({ ...f, count: (h?.count ?? 0) + 1 }));
  };
  const a = v.useRef(!1), i = () => {
    a.current = !0, r(null);
  }, c = v.useRef(!1);
  t.close = () => {
    c.current = !0, Rn.flushSync(() => r(null)), c.current = !1;
  };
  const d = o && n?.page === o.page ? n : null, u = o !== null && d !== null;
  return v.useEffect(() => {
    o && !d && r(null);
  }), v.useLayoutEffect(() => {
    if (!u) return;
    const f = t1(() => s.current(), i);
    return () => {
      if (f(), Hi(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(ZE);
      c.current || h?.focus({ preventScroll: !0 }), (!h || document.activeElement !== h) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [u]), /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "layout-guides",
      "data-state": u ? "open" : "closed",
      opened: u,
      onClose: i,
      title: p("layouts.title"),
      centered: !0,
      size: "min(34rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: py(),
      children: o && d && /* @__PURE__ */ l.jsx(o1, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (f) => e.apply(f, o.target), close: i, focus: s }, o.count)
    }
  );
}
function s1(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return uy(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(r1, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function a1({ controller: e }) {
  Ie();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), s = v.useRef(null), a = v.useRef(!1), i = v.useCallback(() => {
    e.closed?.(), a.current = !0, r(!1);
  }, [e]), c = v.useRef(null);
  v.useLayoutEffect(() => {
    if (o)
      return () => {
        const f = document.activeElement;
        if (!(f && f !== document.body && !f.closest("#step-question"))) {
          for (const h of [c.current, document.getElementById("canvas")])
            if (!(!(h instanceof HTMLElement) || h === document.body) && (h.focus({ preventScroll: !0 }), document.activeElement === h))
              return;
        }
      };
  }, [o]), e.show = (f, h = !1) => {
    a.current = h, f && !o && (c.current = document.activeElement), f && n(f), r(f !== null);
  }, fy(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", u = t?.text();
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "step-question",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: i,
      title: p(d ? "steps.undoTitle" : "steps.redoTitle"),
      centered: !0,
      size: "min(30rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: py(),
      children: t && u && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        he,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (f) => {
            f.repeat && (f.key === "Enter" || f.key === " ") && f.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(X, { size: "sm", role: t.changed ? "alert" : void 0, children: p(t.changed ? "steps.changed" : d ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: p("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: u.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: p("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: u.page }),
              /* @__PURE__ */ l.jsx("dt", { children: p("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: u.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(xn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(te, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, "data-once": !0, onClick: i, children: p("common.cancel") }),
              /* @__PURE__ */ l.jsx(te, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
                i(), t.confirm();
              }, children: p(d ? "steps.undoThis" : "steps.redoThis") })
            ] })
          ]
        },
        t.transaction
      )
    }
  );
}
let hy = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !hy() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function i1() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(a1, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, uy(), hy = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
    ask(r) {
      n++;
      const s = { ...r, changed: r.changed ?? !1, number: n };
      o = s, t.show?.(s);
    },
    isOpen: () => o !== null,
    count: () => n,
    close(r) {
      !o || r !== void 0 && o.project !== r || (o = null, t.show?.(null));
    }
  };
}
const yd = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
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
function Up(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Wp(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function Kp(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e, r = Wp(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : Wp(e, s)[r] ?? null;
  };
}
class l1 {
  control = null;
  constructor(t) {
    const n = (o) => Js(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(yd) && n(r) || (this.control = r.matches(yd) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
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
function c1(e, t, n) {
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
const d1 = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, my = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Gp(e) {
  return e === "qr" ? "data" : "csv";
}
function u1({ controller: e }) {
  Ie();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, u] = v.useState("bar"), [f, h] = v.useState(""), [m, g] = v.useState(null), [y, x] = v.useState(""), [w, C] = v.useState(""), [j, k] = v.useState(null), [N, A] = v.useState(!1), O = v.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Gp(z.kind)), u("bar"), h(""), g(null), x(z.spec), C(""), k(null), A(!1), r(!0);
  };
  const T = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(y);
      } catch {
        throw new Error(p("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(p("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(p("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(p("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...f.trim() ? { title: f.trim() } : {} } } : { csv: { kind: "table", text: z } };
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
  }, R = t?.mode === "replace", V = s === "qr" ? [{ value: "data", label: p("generated.sourceData") }, { value: "json", label: p("generated.sourceJson") }] : [{ value: "csv", label: p("generated.sourceCsv") }, { value: "json", label: p("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    dt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: p(R ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": p("common.close") },
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (z) => {
        L(z);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ l.jsx(
          Ao,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Gp(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: p(d1[z]) }))
          }
        ),
        R ? null : /* @__PURE__ */ l.jsx(
          Ao,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (z) => {
              c(z), k(null);
            },
            data: V
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Ol,
            {
              id: "generated-csv",
              label: p("generated.csvFile"),
              description: p(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: g,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Io,
              {
                id: "generated-chart-type",
                label: p("generated.chartType"),
                value: d,
                onChange: (z) => u(z.currentTarget.value),
                data: nm.map((z) => ({ value: z, label: p(my[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              ot,
              {
                id: "generated-title",
                label: p("generated.chartTitle"),
                value: f,
                onChange: (z) => h(z.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          ot,
          {
            id: "generated-qr-data",
            label: p("generated.qrData"),
            description: p("generated.qrDataHint"),
            value: w,
            onChange: (z) => C(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          Zo,
          {
            id: "generated-spec",
            label: p("generated.specJson"),
            description: p("generated.specJsonHint"),
            value: y,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(ja, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(xn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: O, children: p("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: N, children: p(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function f1() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(u1, { controller: t }));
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
let _o, Yr = { phase: "idle" };
const bd = /* @__PURE__ */ new Set();
let vi = null;
const Tn = {
  configure(e) {
    _o = e;
  },
  subscribe(e) {
    return bd.add(e), () => {
      bd.delete(e);
    };
  },
  snapshot: () => Yr,
  busy: () => Yr.phase !== "idle",
  status(e) {
    mn({ status: e });
  },
  cancel() {
    vi?.abort();
  }
};
function mn(e) {
  Yr = { ...Yr, ...e };
  for (const t of bd) t();
}
function gy(e) {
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
async function p1() {
  if (!Tn.busy()) {
    mn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await ai("check");
      _o.status(e), mn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      mn({ phase: "idle", error: gy(e) });
    }
  }
}
function vy(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function h1(e) {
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
      if (vy(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function m1() {
  const e = Yr.status;
  if (Tn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (_o.canSave && !_o.canSave()) {
    mn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = _o.failedWrites();
  vi = n, mn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Pi(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await ai("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), vi = null, mn({ phase: "saving" }), await _o.save(s, o), mn({ phase: "restarting" });
    try {
      await ai("restart", t);
    } catch (i) {
      if (i instanceof Ne) throw i;
    }
    if (mn({ phase: "reconnecting" }), await h1(s)) {
      window.location.reload();
      return;
    }
    mn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await ai("cancel", t).catch(() => {
    }), _o.discard();
    const s = n.signal.aborted;
    mn({
      phase: "idle",
      error: s ? void 0 : Yr.phase === "saving" ? "updates.saveFailed" : gy(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    vi = null;
  }
}
function g1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function v1({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(Tn.subscribe, Tn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = tj(), [d, u] = v.useState(!1), [f, h] = v.useState("settings-agents");
  Ie();
  const m = v.useRef(null), g = v.useRef(null), y = v.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function w() {
    Tn.busy() || u(!1);
  }
  v.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), v.useLayoutEffect(() => {
    const j = y.current;
    if (j)
      return Object.defineProperty(j, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(j, "close", {
        configurable: !0,
        value: (k) => w()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), v.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ l.jsx(dt, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.preferences") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, children: p("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: p("common.close"), "aria-label": p("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(ze, { value: f, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-agents-heading", fw: 600, children: p("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: p("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(Cn, { id: "setting-follow", ref: m, defaultChecked: !0, label: p("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: p("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.project") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-document-heading", fw: 600, children: p("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: p("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: p("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: p("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: p("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.workspace") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-fonts-heading", fw: 600, children: p("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(X, { className: "hint", size: "sm", c: "dimmed", children: p("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(te, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: p("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("settings.application") }),
            /* @__PURE__ */ l.jsx(X, { id: "settings-application-heading", fw: 600, children: p("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Io, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: p("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: p("settings.languageEnglish") },
            { value: "fr", label: p("settings.languageFrench") },
            { value: "de", label: p("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            an.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: p("settings.appearance"),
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
                  onChange: (j) => {
                    j === "system" ? c("auto") : (j === "light" || j === "dark") && c(j);
                  },
                  data: [
                    { value: "system", label: p("settings.appearanceSystem") },
                    { value: "light", label: p("settings.appearanceLight") },
                    { value: "dark", label: p("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(he, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: p("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(X, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: p("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(te, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: p("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(xe, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("updates.installed") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("updates.available") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-available", children: t?.latest ?? p("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("updates.installation") }),
              /* @__PURE__ */ l.jsx(X, { fw: 600, id: "update-owner", children: s ? p(`updates.owner.${s.owner}`) : p("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("updates.explain") }),
          /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              te,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  p1();
                },
                children: p("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              te,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  m1();
                },
                children: p("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              te,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Tn.cancel,
                children: p("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(xe, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Nm, { size: "xs" }),
            /* @__PURE__ */ l.jsx(X, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? p(`updates.phase.${n}`) : o ? p(o) : r ? p(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            Cn,
            {
              id: "setting-update-check",
              disabled: a,
              label: p("updates.dailyCheckSetting"),
              description: p("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function y1() {
  const e = g1("settings-dialog-mount"), t = { current: null };
  return Be("settings", e, /* @__PURE__ */ l.jsx(v1, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Rr = ["margins", "bleed"], qi = [
  "width",
  "height",
  ...Rr.flatMap((e) => gn.map((t) => `${e}.${t}`))
], wd = () => ({ texts: {} }), yy = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Xr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Zw(e[n])[o];
}
function Jr(e, t, n) {
  return e.texts[n]?.text ?? Xr(t, n);
}
function by(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Yp(e, t, n, o, r) {
  const s = Xr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  by(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function xd(e, t, n, o) {
  const r = t.background ?? null;
  yy(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function wy(e, t) {
  for (const n of qi) {
    const o = e.texts[n];
    o && by(o, Xr(t, n)) && delete e.texts[n];
  }
  e.background && xd(e, t, e.background.color, e.background.transparent);
}
function zc(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Ui(e) {
  return !!(e.texts.width || e.texts.height);
}
function b1(e, t, n) {
  const o = gn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Jr(e, t, r).trim() === "")
  };
}
function w1(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Jr(e, t, n).trim() === "") {
    const a = b1(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function x1(e, t) {
  const n = qi.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Xr(t, o);
  });
  return e.background && !yy(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ja(e, t, n) {
  const o = gn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Jr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function xy(e, t) {
  const n = (s) => {
    if (!gn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(gn.map((c) => [c, Jr(e, t, `${s}.${c}`)])), i = Qw(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Ui(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function j1(e, t) {
  const n = xy(e, t);
  if (!("margins" in n) && !Ui(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function S1(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function k1(e, t) {
  const n = e ? structuredClone(e) : wd();
  return wy(n, t), n;
}
function Xp(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Zs = "assemblash-restart-v1";
function C1(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Zs, t), sessionStorage.getItem(Zs) !== t) throw new Error("could not save the view");
}
function E1() {
  const e = `${Zs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function jy() {
  try {
    sessionStorage.removeItem(Zs);
  } catch {
  }
}
async function N1() {
  try {
    const e = sessionStorage.getItem(Zs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([om(), Pi()]);
    if (!vy(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Xp(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Xp(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function P1(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Zr = 64;
class T1 {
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
function Zu(e) {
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
function R1(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function M1(e, t, n = Zr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: P1(t, e) };
}
const Fc = {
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
function I1({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(p("projects.searchPlaceholder")), [u, f] = v.useState(!1), [h, m] = v.useState(-1), [g, y] = v.useState(t.pageSets), x = Ie(), w = v.useRef(null), C = v.useRef(!1), j = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (M) => {
    if (k.current = M, r(M), m(-1), !M.query) {
      const E = M.currentProject ? M.projects.find((P) => P.id === M.currentProject) : void 0;
      d(E?.name ?? E?.id ?? (M.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
    }
  }, t.setCurrentProject = (M) => {
    const E = k.current, P = { ...E, currentProject: M };
    k.current = P, r(P);
    const $ = M ? E.projects.find((H) => H.id === M) : void 0;
    d($?.name ?? $?.id ?? (E.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
  }, t.setPageSets = (M) => y(M), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (M) => {
    f((E) => {
      const P = M ?? !E;
      return P && !E && (C.current = !0), P;
    }), M === !1 && m(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), v.useEffect(() => {
    e.openChanged?.(u), u && C.current && w.current?.focus(), C.current = !1;
  }, [u]), v.useEffect(() => {
    if (s) return;
    const M = o.currentProject ? o.projects.find((E) => E.id === o.currentProject) : void 0;
    d(M?.name ?? M?.id ?? (o.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
  }, [x]), v.useEffect(() => {
    const M = (E) => {
      (!(E.target instanceof Node) || !n.contains(E.target)) && (f(!1), m(-1));
    };
    return document.addEventListener("pointerdown", M), () => document.removeEventListener("pointerdown", M);
  }, [n]);
  function N(M) {
    f(M), M || m(-1);
  }
  function A(M) {
    const E = { ...k.current, currentProject: M.id };
    k.current = E, r(E), d(M.name ?? M.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openProject(M.id);
  }
  function O(M) {
    i.current = M, a(M), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(M.trim()), 150);
  }
  function T(M) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openPageSet(M);
  }
  const L = R1(g, s), R = o.projects.length + L.length, V = (M) => M < o.projects.length ? `project-option-${M}` : `page-set-option-${M - o.projects.length}`;
  function z(M) {
    if (u || N(!0), R === 0) return;
    const E = M > 0 ? 0 : R - 1, P = h < 0 ? E : Math.max(0, Math.min(R - 1, h + M));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(V(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((M) => !_ || M.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && L.length === 0 && D.length === 0 ? o.query ? p("projects.noMatching") : p("projects.none") : "", F = u && h >= 0 && h < R ? V(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      ot,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": p("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        "aria-autocomplete": "list",
        "aria-activedescendant": F,
        role: "combobox",
        onChange: (M) => O(M.currentTarget.value),
        onFocus: () => N(!0),
        onKeyDown: (M) => {
          if (M.key === "ArrowDown" || M.key === "ArrowUp") {
            M.preventDefault(), z(M.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (M.key === "Escape") {
            N(!1);
            return;
          }
          if (M.key !== "Enter") return;
          const E = w.current?.value ?? i.current;
          E !== i.current && (i.current = E, a(E));
          const P = h >= o.projects.length ? L[h - o.projects.length] : void 0;
          if (P) {
            M.preventDefault(), T(P);
            return;
          }
          const $ = o.projects[h], H = E.trim().toLocaleLowerCase(), B = o.projects.find(
            (K) => K.id.toLocaleLowerCase() === H || (K.name ?? K.id).toLocaleLowerCase() === H
          ) ?? $;
          B && (M.preventDefault(), A(B));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "project-picker-toggle",
        className: "project-picker-toggle",
        type: "button",
        variant: "subtle",
        "aria-label": p("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": u,
        onClick: () => {
          const M = !u;
          M && (C.current = !0), N(M);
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
        "aria-label": p("projects.optionsLabel"),
        hidden: !u,
        children: [
          u && o.projects.map((M, E) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${E}`,
              className: `project-option${E === h ? " active" : ""}`,
              styles: Fc,
              type: "button",
              variant: "subtle",
              title: M.name ?? M.id,
              "data-project-id": M.id,
              role: "option",
              "aria-selected": M.id === o.currentProject,
              onClick: () => A(M),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: M.name ?? M.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(M.layers),
                    children: We("projects.layerCount", M.layers)
                  }
                )
              ]
            },
            M.id
          )),
          u && D.map((M) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: Fc,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: M.reason,
              "data-unreadable-project": M.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: M.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: p("projects.unreadable") })
              ]
            },
            `unreadable:${M.id}`
          )),
          u && L.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: p("pageSets.heading") }) : null,
          u && L.map((M, E) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `page-set-option-${E}`,
              className: `project-option page-set-option${o.projects.length + E === h ? " active" : ""}`,
              styles: Fc,
              type: "button",
              variant: "subtle",
              title: p("pageSets.openLabel", { set: M }),
              "data-page-set": M,
              role: "option",
              "aria-selected": !1,
              onClick: () => T(M),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  M
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: p("pageSets.option") })
              ]
            },
            `set:${M}`
          )),
          u && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function A1(e, t) {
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
  }, o = Be(
    "project-picker",
    t,
    /* @__PURE__ */ l.jsx(
      I1,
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
function L1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Jp(e) {
  return e.kind ?? "text";
}
const D1 = 384;
function $1({ host: e, projectController: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState(() => /* @__PURE__ */ new Map()), [a, i] = v.useState([]), [c, d] = v.useState(""), [u, f] = v.useState([]), [h, m] = v.useState(!1), [g, y] = v.useState(!1);
  Ie();
  const [x, w] = v.useState(null), C = v.useRef([]), j = v.useRef(h);
  j.current = h;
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
  async function R(E, P) {
    O(), f([]);
    const $ = P.previews;
    if ($ && $.length === P.variants.length) {
      f(P.variants.map((I, B) => ({ variant: I, url: $[B] ?? "" })));
      return;
    }
    const H = await Promise.all(P.variants.map(async (I) => {
      const B = URL.createObjectURL(await Ri(Ti(E, I.name), I));
      return C.current.push(B), { variant: I, url: B };
    }));
    f(H);
  }
  async function V(E) {
    await e.guard(p("templates.downloadButton"), async (P) => {
      const $ = URL.createObjectURL(await Ri(Ti(P, E.name), E)), H = document.createElement("a");
      H.href = $, H.download = `${E.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL($), 1e3);
    });
  }
  async function z(E, P) {
    await e.guard(E, async ($) => {
      const H = await tx($, P, 1, D1);
      await R($, H), e.say(We("templates.renderedCount", H.variants.length, {
        what: E,
        version: fe(H.templateVersion)
      }));
    });
  }
  async function _(E = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), O(), f([]), !P) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const $ = await ex(P), H = $.isTemplate ? $.slots : [];
    o(H), j.current = H.length > 0, m(H.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const B of H)
      Jp(B) === "color" && I.set(B.name, "#000000");
    if (E) {
      for (const [B, K] of E.values)
        H.some((ee) => ee.name === B) && I.set(B, K);
      i([...E.batch]), d(E.variantName);
    }
    s(I);
  }
  v.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), v.useEffect(() => () => {
    t.current = null, O();
  }, [t]);
  function D(E) {
    return E === null || E === e.project() ? !0 : (e.say(p("status.editNotSent"), "error"), !1);
  }
  async function q(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = N.current;
    N.current = null, !(!P || !D($)) && await e.guard(p("templates.loadValues"), async (H) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const K = await nx(H, await P.text());
        i(K), e.say(We("templates.loadedVariants", K.length, { file: P.name }));
        return;
      }
      const I = JSON.parse(await P.text());
      if (!Array.isArray(I)) throw new Error(p("templates.expectedArray"));
      const B = [];
      for (const K of I) {
        const ee = K;
        if (typeof ee.name != "string") throw new Error(p("templates.missingName"));
        const oe = {};
        for (const [ue, le] of Object.entries(ee.values ?? {})) oe[ue] = String(le);
        B.push({ name: ee.name, values: oe });
      }
      i(B), e.say(We("templates.loadedVariants", B.length, { file: P.name }));
    });
  }
  async function F(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = x;
    w(null);
    const H = N.current;
    N.current = null, !(!P || !$ || !D(H)) && await e.guard(p("templates.importImage"), async (I) => {
      const B = await nu(I, null, P);
      L($, B.asset.id), await e.refresh(), s((K) => new Map(K)), e.say(p("templates.importedImage", { file: P.name, slot: $ }));
    });
  }
  const M = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(he, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": p("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("templates.workspace") }),
        /* @__PURE__ */ l.jsx(X, { component: "h2", fw: 700, children: p("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "templates-close", type: "button", variant: "subtle", title: p("templates.close"), "aria-label": p("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: p("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(he, { id: "slot-form", gap: "sm", children: n.map((E) => {
          const P = Jp(E), $ = r.get(E.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(he, { gap: 4, "data-slot": E.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Fr, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: r.get(E.name) ?? "", onChange: (H) => L(E.name, H ?? ""), data: [{ value: "", label: p(M.length ? "templates.leaveAsIs" : "templates.noImages") }, ...M.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(E.name), N.current = e.project(), k.current?.click();
              }, children: p("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(ot, { type: "color", label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (H) => L(E.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(ot, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (H) => L(E.name, H.currentTarget.value) }),
            E.description && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: E.description })
          ] }, E.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (E) => {
          F(E);
        } }),
        /* @__PURE__ */ l.jsxs(xe, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(p("templates.preview"), [{ name: "preview", values: T() }]);
          }, children: p("templates.preview") }),
          /* @__PURE__ */ l.jsx(ot, { id: "variant-name", label: p("templates.variantName"), value: c, onChange: (E) => d(E.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const E = c.trim();
            if (!E) {
              e.say(p("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: E, values: T() }]), d(""), e.say(p("templates.addedToBatch", { name: E }));
          }, children: p("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: p("templates.batch") }),
        /* @__PURE__ */ l.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((E, P) => /* @__PURE__ */ l.jsx(rn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(X, { fw: 600, children: E.name }),
            /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: Object.entries(E.values).map(([$, H]) => `${$}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i(($) => $.filter((H, I) => I !== P)), children: p("templates.removeButton") })
        ] }) }, `${P}-${E.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: A, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (E) => {
          q(E);
        } }),
        /* @__PURE__ */ l.jsxs(xe, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => {
            N.current = e.project(), A.current?.click();
          }, children: p("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(te, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(p("templates.renderBatch"), a);
          }, children: a.length ? We("templates.renderVariants", a.length) : p("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(te, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: p("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(X, { component: "h3", fw: 600, children: p("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: E, url: P }) => /* @__PURE__ */ l.jsxs(rn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: p("templates.variantAlt", { name: E.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(he, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(X, { component: "strong", children: E.name }),
            /* @__PURE__ */ l.jsx(X, { size: "xs", children: p("templates.bytesSize", { width: fe(E.width), height: fe(E.height), bytes: fe(E.bytes) }) }),
            /* @__PURE__ */ l.jsx(X, { component: "code", size: "xs", title: E.hash, children: E.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", size: "xs", onClick: () => {
              V(E);
            }, children: p("templates.downloadButton") })
          ] })
        ] }, `${E.name}-${E.hash}`)) })
      ] })
    ] })
  ] });
}
function O1(e) {
  const t = L1("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx($1, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Zp(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const _c = "application/x-assemblash-tab";
function z1({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${ox(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function F1({ host: e, bind: t }) {
  Ie();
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
  }, f = (g, y, x) => {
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
      "aria-label": p("tabs.label"),
      title: p("tabs.reorderHint"),
      onDragLeave: (g) => {
        g.currentTarget.contains(g.relatedTarget) || s(null);
      },
      children: n.map((g, y) => {
        const x = g.group, w = !!x && !Zp(n[y - 1], g), C = !!x && !Zp(g, n[y + 1]), j = x ? p("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? p("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              N.dataTransfer.setData(_c, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(_c) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(m(N, y)));
            },
            onDrop: (N) => {
              const A = N.dataTransfer.getData(_c);
              if (s(null), !A) return;
              N.preventDefault();
              const O = n.findIndex((L) => L.id === A);
              let T = m(N, y);
              O >= 0 && O < T && (T -= 1), e.move(A, T);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: p("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                In,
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
                  onKeyDown: (N) => f(N, y, g),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(z1, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": p("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Sl,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": g.id,
                  tabIndex: -1,
                  "aria-label": p("tabs.close", { name: g.name }),
                  title: p("tabs.close", { name: g.name }),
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
function _1(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(F1, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const B1 = 3;
class V1 {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= B1) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : rx(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const Qp = 6, H1 = 3, An = 1e-6, Os = { guide: 0, margin: 1, page: 2, layer: 3 };
function Sy(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Gu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && Sy(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function eh(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > An ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function th(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Os.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: eh([...e, ...n.map(r), ...o.map(r)]),
    centres: eh([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function ky({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: Os.page })), d = c(a), u = c(i);
  if (o)
    for (const w of ma(e))
      ga(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: Os.guide });
  const f = r ? eu(e) : null;
  if (f) {
    for (const w of [f.left, a - f.right]) d.push({ at: w, rank: Os.margin });
    for (const w of [f.top, i - f.bottom]) u.push({ at: w, rank: Os.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = Sy(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > g);
  return {
    x: th(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: th(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function Wi(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const nh = (e) => e;
function Cy(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Wi(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - An || c <= n.distance + An && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function jd(e, t) {
  const n = e[Wi(e, t - An, (o) => o.at)];
  return n && n.at <= t + An ? n.at : void 0;
}
function q1(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return jd(o, n) !== void 0 || jd(r, n) !== void 0;
}
function oh(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = Cy(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), r);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => jd(a[g], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Wi(o.ends, c + r + An, nh) - 1], u = o.starts[Wi(o.starts, c + t - r - An, nh)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const f = d + (u - d - t) / 2;
    if (Math.abs(f - c) <= r) return { delta: f - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const Sd = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function U1(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = oh(e.x, e.width, t, o.x, r), a = oh(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: Sd(s.at, a.at) };
}
function W1(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, y, x) => {
    if (g === 0 || m <= 0) return null;
    const w = g > 0 ? h + m : h, C = g > 0 ? h : h + m, j = Cy((s ? [w + y, C - y] : [w + y]).map((A) => ({ value: A, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, N = 1 + g * k * (s ? 2 : 1) / m;
    return N * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, x = (k, N, A) => k * (A - 1) * N / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + An) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: Sd(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: f?.delta ?? o, marks: Sd(u ? [u.at] : [], f ? [f.at] : []) };
}
function K1(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= An || Math.abs(r + s - o) <= An;
  });
}
const kd = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function G1(e) {
  return e.map((t) => ({
    item: t,
    text: kd(t.label),
    extra: kd(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function rh(e, t) {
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
function Y1(e, t, n = 60) {
  const o = kd(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(rh(a, d), 4 + rh(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function X1(e) {
  return e === "canvas" ? p("shortcuts.canvasOnly") : e === "tabs" ? p("shortcuts.inTabs") : e === "tree" ? p("shortcuts.inTree") : e === "text" ? p("shortcuts.inText") : "";
}
function J1() {
  return /* @__PURE__ */ l.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    rm.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(xe, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(X, { size: "sm", children: p(t) }),
      /* @__PURE__ */ l.jsx(xe, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        X1(r),
        " ",
        /* @__PURE__ */ l.jsx(_s, { size: "sm", children: Hf(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(X, { size: "sm", children: p("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(_s, { size: "sm", children: [
        Hf("Mod"),
        " + ",
        p("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function Z1({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => G1(e), [e]), c = v.useMemo(() => Y1(i, n), [i, n]);
  return v.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ l.jsx(
      ot,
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
        "aria-label": p("commands.title"),
        placeholder: p("commands.placeholder"),
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !c.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + c.length) % c.length)) : d.key === "Enter" && c[r] && (d.preventDefault(), t(c[r])));
        }
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": p("commands.title"), children: c.map((d, u) => /* @__PURE__ */ l.jsxs(
      In,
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
          /* @__PURE__ */ l.jsx(X, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(_s, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(X, { role: "status", size: "sm", c: "dimmed", children: p("commands.empty") }),
    /* @__PURE__ */ l.jsxs(xe, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(_s, { children: "↵" }),
      /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("commands.choose") }),
      /* @__PURE__ */ l.jsx(_s, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("common.close") })
    ] })
  ] });
}
function Q1(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ie();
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
        title: p(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": p("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(J1, {}) : r && /* @__PURE__ */ l.jsx(Z1, { commands: r, choose: (i) => {
          a(), requestAnimationFrame(() => i.run());
        } })
      }
    );
  }
  return Be("command-palette", e, /* @__PURE__ */ l.jsx(o, {})), {
    isOpen: () => t,
    open: (r) => n(r),
    shortcuts: () => n("shortcuts")
  };
}
const Co = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Qs(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function eN(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[ou(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function tN({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && sx(e) ? ax(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? qf(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = qf(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const f = n.project;
    return ix(f, s, () => {
      const h = r.current;
      return h && h.project === f ? lx(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(se, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Co(eN(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Za({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: p(t), "aria-label": p(t), children: Co(e) });
}
function nN({ layer: e, finish: t }) {
  const n = v.useRef(null), o = v.useRef(!1);
  v.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const r = (s) => {
    o.current || (o.current = !0, t(s ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    ot,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Qs(e),
      classNames: { input: "layer-rename" },
      "aria-label": p("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function oN({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [g, y] = v.useState(!1), [x, w] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && Ws(e), N = r || !!Mi(e), A = !r && !e.protected && !e.readOnly, O = (L, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, L, R);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    se,
    {
      ...i,
      className: `${i.className} layer${j ? " selected" : ""}${N ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${g ? " dragging" : ""}${x ? " drop-target" : ""}`,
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
        const R = L.clientX, V = L.clientY;
        C.current = { x: R, y: V, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(R, V);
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
        const R = L.dataTransfer.getData("text/plain");
        if (!R || R === e.id || !s.document) return;
        const V = De(Pe(s.document)), z = n ? V.find((q) => q.layer.id === n)?.layer : null, D = (z?.type === "group" ? z.children ?? [] : Pe(s.document)).filter((q) => q.id !== R).findIndex((q) => q.id === e.id) + 1;
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(xe, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          wn,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: p(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": p(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": f,
            onClick: (L) => {
              L.stopPropagation(), m();
            },
            children: Co(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(tN, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(se, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(nN, { layer: e, finish: (L) => {
          u(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ l.jsx(
          X,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: Mi(e) ?? p("layers.renameHint"),
            onDoubleClick: (L) => {
              L.stopPropagation(), k && d();
            },
            children: Qs(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: A ? /* @__PURE__ */ l.jsx(
          wn,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: p(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": p(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: (L) => {
              L.stopPropagation(), a.toggleLocked(e.id);
            },
            children: Co(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Za, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Za, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Za, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          wn,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: p(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": p(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: (L) => {
              L.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: Co(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Za, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function rN({ snapshot: e, commands: t }) {
  Ie();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Pe(e.document) : [], i = v.useMemo(() => {
    const f = e.query.trim().toLowerCase(), h = (y) => Qs(y).toLowerCase().includes(f) || y.type === "group" && (y.children ?? []).some(h), m = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, g = (y, x, w, C) => [...y].reverse().filter((j) => !f || h(j)).map((j) => ({
      value: j.id,
      label: Qs(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: g(j.children ?? [], j.id, w || !Ws(j), m(j, C)) } : {}
    }));
    return g(e.document ? Pe(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        f.set(g.value, g), g.children && h(g.children);
    };
    return h(i), f;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, r[f] ?? !0])), [c, r]), u = Av({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: d,
    onExpandedStateChange: s,
    onSelectedStateChange(f) {
      if (f.length) {
        t.select(f[0], !1);
        for (const h of f.slice(1)) t.select(h, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    Jl,
    {
      id: "layers",
      "aria-label": p("layers.tab"),
      data: i,
      tree: u,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (f) => {
        const h = f.target;
        if (h.getAttribute("role") !== "treeitem" && !h.classList.contains("layer")) return;
        const m = c.get(h.dataset.value ?? "");
        if (m && (f.key === "F2" && (f.preventDefault(), f.stopPropagation(), !m.guarded && Ws(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), t.select(m.value, f.shiftKey || f.ctrlKey || f.metaKey)), f.key === "F10" && f.shiftKey)) {
          f.preventDefault(), f.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const g = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, g.left + 24, g.top + 24);
        }
      },
      renderNode: ({ node: f, level: h, elementProps: m, expanded: g, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = f;
        return /* @__PURE__ */ l.jsx(
          oN,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: j,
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
  ) : /* @__PURE__ */ l.jsx(se, { component: "ul", id: "layers", role: "tree", "aria-label": p("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(se, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(se, { children: Co(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: p(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: p(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function sN({ snapshot: e }) {
  Ie();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Ro(), s = v.useMemo(() => iy(r), [r]), a = new Map(e.document ? De(Pe(e.document)).map(({ layer: i }) => [i.id, Qs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(se, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(se, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(X, { size: "sm", c: "dimmed", children: p("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, f = Xu({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, y = g ? `${f} · ${g}` : f, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Ju(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        se,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(X, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: f }),
              g && /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", truncate: !0, title: g, children: g }),
              /* @__PURE__ */ l.jsxs(X, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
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
            d ? /* @__PURE__ */ l.jsx("span", { className: "history-now", children: p("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function aN({ snapshot: e, commands: t }) {
  Ie();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? De(Pe(e.document)) : [], s = r.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
    if (!Ws(f.layer)) return !1;
    let h = f.parent;
    for (; h; ) {
      const m = r.find((g) => g.layer.id === h);
      if (!m || !Ws(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = v.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, u = (f) => {
    (f === "properties" || f === "layers" || f === "history" || f === "activity") && (o(f), t.showDock(f));
  };
  return /* @__PURE__ */ l.jsxs(
    kt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(kt.List, { "aria-label": p("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(kt.Tab, { id: "properties-tab", value: "properties", children: p("properties.tab") }),
          /* @__PURE__ */ l.jsx(kt.Tab, { id: "layers-tab", value: "layers", children: p("layers.tab") }),
          /* @__PURE__ */ l.jsx(kt.Tab, { id: "history-tab", value: "history", children: p("history.tab") }),
          /* @__PURE__ */ l.jsx(kt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: p("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(kt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(kt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(he, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            ot,
            {
              id: "layer-search",
              value: e.query,
              disabled: sh(e.document),
              placeholder: p(sh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": p("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(rN, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            xe,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (f) => t.presses.down(f.nativeEvent),
              onKeyDown: (f) => t.presses.down(f.nativeEvent),
              children: [
                /* @__PURE__ */ l.jsx(
                  te,
                  {
                    id: "group-layers",
                    "data-once": !0,
                    variant: "default",
                    size: "xs",
                    hidden: !d,
                    disabled: !d,
                    leftSection: Co("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: p("layers.groupButton")
                  }
                ),
                /* @__PURE__ */ l.jsx(
                  te,
                  {
                    id: "delete-layer",
                    "data-once": !0,
                    variant: "subtle",
                    color: "red",
                    size: "xs",
                    hidden: !c,
                    disabled: !c,
                    leftSection: Co("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: p("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(kt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(sN, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(kt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(ly, { scope: "project" }) })
      ]
    }
  );
}
function sh(e) {
  return !e || Pe(e).length === 0;
}
function iN(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(aN, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Ey(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function lN(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Ey(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of De(Pe(e))) {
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
function cN(e, t) {
  const n = Ey(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Cd = [], Ki = null, Ny = null;
function Py(e) {
  Ki !== e && (Ki = e, Ny = null);
}
function dN({ choose: e }) {
  const t = Ny ??= Ki ? lN(Ki) : [];
  return /* @__PURE__ */ l.jsx($n.Autosize, { mah: 144, children: [["recent", Cd], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(xe, { gap: 4, role: "group", "aria-label": p(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      ur,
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
let Ty = null;
function ah(e) {
  Ty = e;
}
let Ry = null;
function ih(e) {
  Ry = e;
}
const Vn = /* @__PURE__ */ new Map(), yi = /* @__PURE__ */ new Set();
function uN() {
  Vn.clear(), yi.clear();
}
function fN(e, t) {
  try {
    return My(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function pN(e, t) {
  const n = Vn.get(e);
  return n?.sent && (Mr(t) !== n.from || fN(n.json, t)) && Vn.delete(e), Vn.get(e) ?? null;
}
const lh = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Mr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Gi(e) {
  return Array.isArray(e) ? `[${e.map(Gi).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Gi(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function My(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Gi(e) === Gi(t);
}
function Iy({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ie();
  const u = typeof n == "string" ? n : "#000000", [f] = v.useState(() => c ? null : pN(e, n)), [h, m] = v.useState(!f && !(yi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [g, y] = v.useState(i ?? u), [x, w] = v.useState(f?.json ?? Mr(n)), [C, j] = v.useState(i !== void 0 || f !== null), [k, N] = v.useState(f && !f.sent && f.from !== Mr(n) ? p("paint.jsonOlder") : ""), [A, O] = v.useState(r && Ry === e), [T, L] = v.useState(!1), [R, V] = v.useState(Ty !== `${e}-solid`), z = v.useRef(!1), _ = v.useRef(!1);
  v.useEffect(() => {
    const E = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", E, !0), () => window.removeEventListener("pointerdown", E, !0);
  }, []), v.useEffect(() => {
    c?.(h === "solid" && !lh.test(g.trim()) ? g : void 0);
  }, [h, g]);
  function D(E) {
    let P = E.trim();
    if (!lh.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), N(""), z.current && (z.current = !1, Cd = cN(Cd, P), a(P));
  }
  function q() {
    let E;
    try {
      E = JSON.parse(x);
    } catch {
      N(p("paint.jsonSyntaxError"));
      return;
    }
    if (!E || typeof E != "object" || Array.isArray(E) || !("kind" in E)) {
      N(p("paint.jsonObjectError"));
      return;
    }
    N("");
    const P = E;
    j(!1);
    const $ = Vn.get(e);
    $ && Object.assign($, { sent: !0, from: Mr(n) }), a(P);
  }
  const F = /* @__PURE__ */ l.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": C || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ao,
      {
        "aria-label": t,
        value: h,
        onChange: (E) => {
          E === "solid" && Vn.delete(e), E === "json" ? yi.add(e) : yi.delete(e), m(E);
        },
        data: [
          { value: "solid", label: p("paint.solid") },
          { value: "json", label: p("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    h === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(xe, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          ka,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: g,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: R,
            onPointerDown: () => V(!0),
            disabled: s,
            onChange: (E) => {
              z.current = !0, y(E);
            },
            onChangeEnd: (E) => {
              _.current || D(E);
            },
            onKeyDown: (E) => {
              _.current = E.key !== "Enter", E.key === "Enter" && !E.nativeEvent.isComposing && D(E.currentTarget.value);
            },
            onPaste: () => {
              _.current = !0;
            },
            onBlur: (E) => D(E.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              wn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": T,
                "data-swatches-trigger": e,
                "aria-label": p("paint.swatches"),
                title: p("paint.swatches"),
                onClick: () => L(!T),
                children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-swatches", "aria-hidden": "true" })
              }
            ),
            style: { flex: 1 }
          }
        ),
        d ? /* @__PURE__ */ l.jsx(
          te,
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
      T && !s && /* @__PURE__ */ l.jsx(dN, { choose: (E) => {
        z.current = !0, y(E), D(E), L(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        Zo,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (E) => {
            w(E.currentTarget.value);
            const P = E.currentTarget.value, $ = P !== Mr(n);
            j($), $ && !c ? Vn.set(e, { json: P, from: Vn.get(e)?.from ?? Mr(n), sent: !1 }) : Vn.delete(e);
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: k || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(te, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: q, children: p("paint.applyJson") }),
          d ? /* @__PURE__ */ l.jsx(
            te,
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
    k ? /* @__PURE__ */ l.jsx(X, { size: "xs", c: "red", role: "alert", children: k }) : null
  ] });
  if (!r) return F;
  const M = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Xt,
    {
      id: e,
      opened: A,
      onChange: O,
      position: "bottom-start",
      offset: 6,
      width: "min(20rem, calc(100vw - 1rem))",
      withinPortal: !0,
      trapFocus: !0,
      returnFocus: !0,
      zIndex: 400,
      shadow: "md",
      children: [
        /* @__PURE__ */ l.jsx(Xt.Target, { children: /* @__PURE__ */ l.jsx(
          wn,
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
            onClick: () => O((E) => !E),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: M })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Xt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let hN = 0;
function Ay(e, t) {
  return Be(`paint-${++hN}`, e, /* @__PURE__ */ l.jsx(Iy, { ...t }));
}
let Ly = 0;
function Ql(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Dy(e) {
  const t = e.runs.every(Nd) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Ly, raw: structuredClone(n), legacy: !t || !Nd(n) })), error: "", pending: !1 };
}
function Ed(e = "") {
  return { key: ++Ly, raw: { text: e } };
}
function bi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Nd(e) {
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
  return !(n != null && !mN(n));
}
function mN(e) {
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
function gN(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Bc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function ch(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Ir(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function vN(e, t) {
  if (!Ir(e) || !Ir(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Bc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = ch(e.stops), s = ch(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Ir(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Bc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Ir(e.center)) {
    const r = Bc(e.center, ["x", "y"]);
    Ir(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Pd(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function yN(e) {
  if (!Pd(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(bi) && t.every(Nd)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const Vc = /* @__PURE__ */ new Set();
function bN(e) {
  Ie();
  const [, t] = v.useState(0);
  v.useEffect(() => {
    const g = () => t((y) => y + 1);
    return Vc.add(g), g(), () => {
      Vc.delete(g);
    };
  }, []);
  const n = v.useRef(null), o = Ql(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => {
    for (const g of Vc) g();
  }, i = (g, y = !1) => requestAnimationFrame(() => {
    const x = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((C) => C.dataset.runsIdentity === o), w = document.activeElement;
    y && w && w !== document.body && !x?.contains(w) || x?.querySelector(g)?.focus();
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(Dy(e.capture)), i("#runs-add");
  }, u = (g, y, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    bi(w) && (w.raw = gN(w.raw, y, x), r.error = "", c(r));
  };
  async function f() {
    if (!r || s || !Pd(r)) return;
    r.pending = !0, r.error = "", c(r);
    const g = await e.submit(r);
    r.pending = !1, g.status === "applied" ? e.drafts.delete(o) : (r.error = g.error, r.reconcile = g.status === "committed" || g.status === "unknown"), a(), i(g.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function h() {
    if (!r || r.pending) return;
    r.pending = !0, c(r);
    const g = await e.reload();
    g ? (r.pending = !1, r.error = g, c(r), i("#runs-error", !0)) : i("textarea[data-run-text], #runs-add", !0);
  }
  function m(g, y, x, w, C) {
    const j = g[x], k = j != null, N = `run-${r.rows[y].key}-${x}`, A = `${p("runs.row", { number: y + 1 })}: ${p(w)}`;
    return /* @__PURE__ */ l.jsxs(he, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        Fr,
        {
          "aria-label": `${A}: ${p("runs.mode")}`,
          label: p(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: p("runs.inherit") }, { value: "value", label: p("runs.override") }],
          disabled: s,
          onChange: (O) => u(y, x, O === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(EE, { host: e.fonts, label: A, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => u(y, x, O) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
        Fr,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: p("runs.normal") }, { value: "italic", label: p("runs.italic") }],
          onChange: (O) => u(y, x, O)
        }
      ) : /* @__PURE__ */ l.jsx(
        ot,
        {
          id: N,
          "aria-label": A,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (O) => {
            const T = O.currentTarget.value;
            u(y, x, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (g) => g.stopPropagation(), children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(X, { fw: 600, children: p("runs.title") }),
    /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", children: p("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "orange", role: "status", children: p("runs.conflict") }),
      /* @__PURE__ */ l.jsx(Ct, { "aria-label": p("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(Ct.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ l.jsx(Ct.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(Ct.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(xe, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(X, { size: "sm", fw: 600, children: p("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(xe, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${p(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: s || y + x < 0 || y + x >= r.rows.length,
                onClick: () => {
                  [r.rows[y], r.rows[y + x]] = [r.rows[y + x], r.rows[y]], c(r), i(`[data-run-row="${g.key}"] textarea`);
                },
                children: p(w)
              },
              x
            )),
            /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${p("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(y, 1), c(r), i(r.rows.length ? `[data-run-row="${r.rows[Math.min(y, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: p("runs.delete")
              }
            )
          ] })
        ] }),
        bi(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Zo,
            {
              "data-run-text": !0,
              "aria-label": `${p("runs.text")}: ${y + 1}`,
              label: p("runs.text"),
              value: g.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => u(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(Gn, { cols: 2, spacing: "xs", children: [
            m(g.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(g.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(g.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(g.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(g.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            Fr,
            {
              size: "xs",
              label: p("properties.colour"),
              "aria-label": `${p("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(g.raw, "color") ? g.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: p("runs.inherit") }, { value: "none", label: p("runs.noFill") }, { value: "value", label: p("runs.override") }],
              onChange: (x) => u(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(g.raw, "color") && g.raw.color !== null && /* @__PURE__ */ l.jsx(
            Iy,
            {
              id: `run-${g.key}-paint`,
              label: `${p("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", vN(r.rows[y].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(X, { size: "xs", c: "orange", children: p("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Zo, { "aria-label": `${p("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Ed(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: p("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: p("runs.clear") }),
        r.rows.some((g) => !bi(g)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = Ed(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: p("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(X, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: p("runs.reload") }),
      /* @__PURE__ */ l.jsxs(xe, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", disabled: s || !Pd(r), loading: r.pending, onClick: () => {
          f();
        }, children: p("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: p("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: p("runs.edit") })
  ] }) });
}
let wN = 0;
function xN(e, t) {
  return Be(`text-runs-${++wN}`, e, /* @__PURE__ */ l.jsx(bN, { ...t }));
}
function jN({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ie();
  const [s, a] = v.useState(null), [i, c] = v.useState(t);
  v.useEffect(() => c(t), [t]);
  const d = e.filter((f) => f.mediaType.startsWith("image/")), u = [
    { value: "", label: p("canvas.backgroundImageNone") },
    ...d.map((f) => ({
      value: f.id,
      label: `${f.path.split("/").at(-1) ?? f.path} (${f.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(he, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Io,
      {
        id: "canvas-background-image",
        label: p("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: u,
        disabled: n,
        onChange: (f) => {
          const h = f.currentTarget.value, m = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Io,
      {
        id: "canvas-background-image-fit",
        label: p("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: p("canvas.imageFitFill") },
          { value: "contain", label: p("canvas.imageFitContain") },
          { value: "cover", label: p("canvas.imageFitCover") }
        ],
        onChange: (f) => {
          if (!i) return;
          const h = { ...i, fit: f.currentTarget.value };
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(xe, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        Ol,
        {
          id: "canvas-background-upload",
          label: p("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (f) => {
            a(f), f && r(f);
          },
          disabled: n,
          clearable: !0,
          style: { flex: 1 }
        }
      ),
      i ? /* @__PURE__ */ l.jsx(
        te,
        {
          id: "canvas-background-image-clear",
          type: "button",
          variant: "light",
          color: "red",
          disabled: n,
          onClick: () => {
            c(null), o(null);
          },
          children: p("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let SN = 0;
function kN(e, t) {
  return Be(
    `canvas-image-${++SN}`,
    e,
    /* @__PURE__ */ l.jsx(jN, { ...t })
  );
}
const CN = [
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
function EN({ value: e, disabled: t, onChange: n }) {
  return Ie(), /* @__PURE__ */ l.jsx(
    Kt.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Gn, { cols: 3, className: "canvas-size-anchor-grid", children: CN.map((o) => /* @__PURE__ */ l.jsx(
        Kt,
        {
          value: o.value,
          label: /* @__PURE__ */ l.jsx("span", { title: p(o.key), children: o.glyph }),
          "aria-label": p(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function NN(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, u] = v.useState(n);
    return v.useEffect(() => (r = (f, h) => {
      c(f), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(EN, { value: i, disabled: d, onChange: o });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function PN(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function TN(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(PN(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const _r = (e) => typeof e == "function" ? e() : e;
function RN(e) {
  Ie();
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
      Io,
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
      Zo,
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
      title: p("properties.scrub"),
      onPointerDown: (u) => {
        !r.current || !e.scrub || (s.current?.(), s.current = TN(u.nativeEvent, u.currentTarget, r.current, e.scrub, a));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    ot,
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
function MN(e) {
  Ie();
  const t = _r(e.label), n = e.title === void 0 ? void 0 : _r(e.title), o = /* @__PURE__ */ l.jsx(
    te,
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(fr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let Qu = 0;
function IN(e) {
  Ie();
  const [t, n] = v.useState(e.checked);
  return v.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    Cn,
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
  return Be(`inspector-checkbox-${++Qu}`, e, /* @__PURE__ */ l.jsx(IN, { ...t }));
}
function _t(e, t) {
  return Be(`inspector-field-${++Qu}`, e, /* @__PURE__ */ l.jsx(RN, { ...t }));
}
function vt(e, t) {
  return Be(`inspector-button-${++Qu}`, e, /* @__PURE__ */ l.jsx(MN, { ...t }));
}
const dh = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function uh({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? dh[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? dh.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function AN(e) {
  Ie();
  const [t, n] = v.useState(!1), o = p(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    Xt,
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
        /* @__PURE__ */ l.jsx(Xt.Target, { children: /* @__PURE__ */ l.jsx(
          te,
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
        /* @__PURE__ */ l.jsx(Xt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs($n.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(X, { size: "xs", c: "dimmed", mb: "xs", children: p("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Gn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? sm : Bs).map((r) => {
            const s = e.kind === "blend" ? p(`blend.${r}`) : p(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              rn,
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
                children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(uh, { blend: r }) : /* @__PURE__ */ l.jsx(uh, { effect: r }),
                  /* @__PURE__ */ l.jsx(X, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let LN = 0;
function $y(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++LN}`, n, /* @__PURE__ */ l.jsx(AN, { ...t }));
}
function DN({ state: e, onClose: t }) {
  Ie(), v.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = v.useRef(null);
  return v.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    rn,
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
      children: /* @__PURE__ */ l.jsx(he, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx($l, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
        te,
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
          children: p(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function $N(e) {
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
    }), []), /* @__PURE__ */ l.jsx(DN, { state: a, onClose: () => o({ ...n, open: !1 }) });
  }
  const s = Be("context-menu", e, /* @__PURE__ */ l.jsx(r, {}));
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
const yo = 200, Oy = "assemblash-home-v1";
function ON() {
  try {
    const e = JSON.parse(localStorage.getItem(Oy) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function ef(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class zN {
  state = {
    visible: !1,
    ...ON(),
    query: "",
    limit: yo,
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
    const n = t?.projects.some((o) => Qc(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: yo }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Oy, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + yo }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === yo || t.projects.length < yo + 1);
    try {
      const d = c ? t : await bl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = ef(d), f = d.projects.length > i;
      if (u === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => Qc(m) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, i), unreadable: d.unreadable },
        more: f,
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
class zy {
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
        const o = Ii(t.source, n.signal).then((r) => {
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
const it = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function FN(e) {
  return e ? e.consent === null ? p("home.ask") : e.consent === "off" ? p("home.off") : e.latest ? e.newer ? p("home.newer", { version: e.latest }) : p("home.current") : p("home.unchecked") : p("home.unavailable");
}
function _N({ host: e, first: t }) {
  Ie();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = cx(), a = (i) => i === null ? p("home.unavailable") : fe(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: p("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          it("robot"),
          p("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          it("text-aa"),
          p("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          it("arrows-clockwise"),
          p("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: FN(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: p("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: it("copy"), onClick: e.copyConfig, children: p("home.copy") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: p("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: p("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          te,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: it("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? p("fonts.installingDefault") : p("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: p("home.manageFonts") })
    ] })
  ] });
}
function BN({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: p("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: DE.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      In,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : it("sliders-horizontal") }),
          /* @__PURE__ */ l.jsxs("span", { children: [
            /* @__PURE__ */ l.jsx("strong", { children: p(o) }),
            /* @__PURE__ */ l.jsx("small", { children: n ? `${n.width} × ${n.height} px` : p("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const VN = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ie();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: f, documentId: h } = t, m = t.name || a, g = u == null ? null : new Date(u), y = s && m !== a ? `${m} (${a})` : m, x = v.useRef(null), [w, C] = v.useState(!1), [j, k] = v.useState(!1);
  v.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [N, A] = v.useState(!1), O = p("home.actions", { name: y }), T = Qc(t);
  v.useLayoutEffect(() => {
    if (x.current && T) return o.watch(x.current, a, T);
  }, [o, T, a, h, f, u, i, c]);
  const L = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), V = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    wn,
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
        D.key === "ArrowDown" && !j && (D.preventDefault(), D.currentTarget.click());
      },
      children: it("dots-three")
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
        /* @__PURE__ */ l.jsxs(In, { type: "button", className: "home-open", title: y, "aria-label": p("home.open", { name: y }), onClick: V, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            it("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: y }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                fe(i),
                " × ",
                fe(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: We("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(wn.Group, { "aria-label": O, children: [
          ["open", "folder-open", p("projects.openLabel"), V],
          ["duplicate", "copy", p("home.duplicate"), L],
          ["export", "export", p("export.openButton"), R],
          ["delete", "trash", p("common.delete"), z]
        ].map(([D, q, F, M]) => /* @__PURE__ */ l.jsx(
          wn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: M,
            children: it(q)
          },
          D
        )) }) }),
        t.isTemplate && /* @__PURE__ */ l.jsx(
          te,
          {
            className: "home-use-template",
            type: "button",
            size: "compact-xs",
            variant: "default",
            onClick: L,
            leftSection: it("copy"),
            children: p("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(_n, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(_n.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(_n.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(_n.Item, { "data-home-action": "open", leftSection: it("folder-open"), onClick: V, children: p("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(_n.Item, { "data-home-action": "duplicate", leftSection: it("copy"), onClick: L, children: p("home.duplicate") }),
            /* @__PURE__ */ l.jsx(_n.Item, { "data-home-action": "rename", leftSection: it("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: p("projects.rename") }),
            /* @__PURE__ */ l.jsx(_n.Item, { "data-home-action": "export", leftSection: it("export"), onClick: R, children: p("export.openButton") }),
            /* @__PURE__ */ l.jsx(_n.Divider, {}),
            /* @__PURE__ */ l.jsx(_n.Item, { "data-home-action": "delete", leftSection: it("trash"), color: "red", onClick: z, children: p("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function HN({ model: e, host: t, thumbnails: n, root: o }) {
  Ie();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: f, error: h, legacy: m } = r, g = v.useRef(!0), y = Ro(), x = v.useMemo(() => new Intl.DateTimeFormat(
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
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !f, j = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: j ? p("home.welcome") : p("home.title") }),
        j && /* @__PURE__ */ l.jsx("p", { children: p("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(VE, {}),
        /* @__PURE__ */ l.jsx(
          te,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: it("plus"),
            onClick: () => t.create(null),
            children: p("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(BN, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": f, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: p("home.projects") }),
          /* @__PURE__ */ l.jsx(
            ot,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: it("magnifying-glass"),
              placeholder: p("home.search"),
              "aria-label": p("home.search"),
              value: a,
              onChange: (N) => e.setQuery({ query: N.currentTarget.value })
            }
          ),
          !m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              te,
              {
                id: "home-templates",
                type: "button",
                variant: c ? "light" : "default",
                "aria-pressed": c,
                leftSection: it(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: p("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Io,
              {
                id: "home-sort",
                "aria-label": p("home.sort"),
                value: i,
                data: [{ value: "modified", label: p("home.modified") }, { value: "name", label: p("home.name") }],
                onChange: (N) => e.setQuery({ sort: N.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        f && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: p("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: p("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: p("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          it(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? p("home.noResults") : p("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            te,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: p("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: N, reason: A }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": N, "aria-disabled": "true", children: [
            it("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: p("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: A })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            VN,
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
          te,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: f,
            onClick: () => e.showMore(),
            children: p("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(_N, { host: t, first: j })
    ] })
  ] });
}
function qN(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(HN, { ...e }));
}
function fh(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function UN(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = fh(e, n, o), s = (f) => {
    const h = e[f];
    return h.x >= t.x + t.width || h.x + h.width <= t.x;
  };
  let a = r;
  if (r) {
    let { first: f, last: h } = r;
    for (; f <= h && s(f); ) f += 1;
    for (; h > f && s(h); ) h -= 1;
    a = f <= h ? { first: f, last: h } : null;
  }
  const i = e.length - 1, c = e.findIndex((f) => f.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = fh(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function Fy(e, t, n) {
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
function WN(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, f) => f !== null && u.index >= f.first && u.index <= f.last, c = [...e.pages].sort((u, f) => a(u) - a(f) || u.slot.index - f.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: f, shown: h } = u, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const g = Kv(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && Gv(g, r)) {
      const w = Fy(u, f, t), C = w && Xv(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const KN = 2;
class GN {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= KN) break;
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
const ea = [500, 1e3, 2e3, 4e3, 8e3], YN = 100;
class XN {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (ea[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= YN) break;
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
const JN = 64 * 1024 * 1024;
class ZN {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? JN, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const QN = 132, eP = 96;
function Qa(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Rs(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function ei(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class vn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new GN({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Qa("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new ZN();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new XN();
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
    Rs(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    ei(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = vn.key(t, i.pageId);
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
    const r = UN(o, t.rect);
    if (!r) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const c of o) {
      const d = this.mounted.get(c.pageId);
      (c.index >= r.mounted.first && c.index <= r.mounted.last || d && s !== null && this.nodes(d).some((f) => f.contains(s))) && a.add(c.pageId);
    }
    let i = this.add.parentElement !== this.root;
    for (const c of [...this.mounted.values()])
      a.has(c.pageId) || this.unmount(c);
    for (const c of o)
      !a.has(c.pageId) || this.mounted.has(c.pageId) || (this.mount(c, n), i = !0);
    for (const c of this.mounted.values()) {
      const d = r.visible !== null && c.slot.index >= r.visible.first && c.slot.index <= r.visible.last;
      d && !c.inView && this.retries.seen(vn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = vn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= QN;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Qa("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Qa("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const f = t.index < s - 1 ? Qa("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (g) => {
      g.stopPropagation(), this.host.show(o);
    }));
    const m = { pageId: o, name: i, actions: c, duplicate: d, addAfter: u, insert: f, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, m), this.position(m, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), ei(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Rs(t.duplicate, this.host.text("duplicate", s)), Rs(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Rs(t.insert, this.host.text("insert", s)), ei(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Rs(t.ghost, this.host.text("show", s)), ei(t.ghost, n.x, n.y, n.width, n.height));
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
      const f = a.get(u.pageId);
      if (!u.ghost || !f) continue;
      const h = vn.key(r, u.pageId);
      this.showStored(u, h, n);
      const m = this.store.content(h), g = (y) => y !== null && y.content === m;
      s.push({
        pageId: u.pageId,
        width: f.width,
        height: f.height,
        slot: u.slot,
        shown: {
          scale: u.base?.scale ?? null,
          current: g(u.base),
          sharp: (y, x) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && Jv(u.region.region, x, f, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !Fy(f, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = WN({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: eP
    }), c = [], d = Date.now();
    for (const u of i) {
      const f = a.get(u.pageId), h = vn.key(r, u.pageId), m = this.store.content(h);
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
            let j;
            try {
              j = await this.host.fetch(r, f, y, g, C);
            } catch (N) {
              if (C.aborted) return;
              const A = this.retries.failed(x, h, Date.now(), this.host.refused(N));
              A !== null && this.lookAgain(A);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (g ? await this.showRegion(u.pageId, h, k, g, j.blob, C) : this.store.put(h, k, y, j.blob) !== null && this.arrived(u.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === vn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((f) => f.pageId === t.pageId) || !t.ghost) return;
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
    c.decode().then(() => !0, () => !1).then((f) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (f ? u() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), u = this.mounted.get(t), f = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !u?.ghost || !f || !this.store.usable(n, o)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${r.x / f.width * 100}%`, c.style.top = `${r.y / f.height * 100}%`, c.style.width = `${r.w / f.width * 100}%`, c.style.height = `${r.h / f.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(u), u.region = { image: c, content: o, scale: r.scale, region: r, url: i }, u.ghost.append(c), this.matchRegion(u);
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
const tP = {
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
}, nP = {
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
function oP({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ie();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = Ls(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = tP[e], i = a ? p(a) : e;
  return /* @__PURE__ */ l.jsx(
    ze,
    {
      value: r,
      onChange: (c) => {
        s(c), hs(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(ze.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(xe, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${nP[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(X, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let rP = 0;
function sP(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++rP}`, a = Be(
    s,
    o,
    /* @__PURE__ */ l.jsx(oP, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const aP = pl().catch((e) => ({ error: e })), iP = am().catch(() => null), lP = dx();
function tf(e) {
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
let b = tf(null);
function nf(e) {
  return {
    state: tf(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ce = new T1(), Tt = new LE(), Qr = /* @__PURE__ */ new Map(), Yn = [];
let Td = 0;
Tt.onSettled = (e) => {
  !e.ok && !e.superseded && Td++, Yn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Yn.length > 50 && Yn.shift(), Hy();
};
function Rd(e, t) {
  vx(e, t);
}
let Md = !1, ta = !1, _y = 0, By = 0;
function Vy() {
  ta = !0, By = _y;
}
let ti = null;
Tt.onActiveChange = (e, t) => {
  e && !Md && (ta = !1, t || (ti = ed() === "error" ? td() : null)), Md = e, !t && (e ? (ta || ux("info"), Rd("ph-circle-notch", "save.working")) : ed() !== "error" && (ti !== null && td() === ti && ye(""), ti = null, Rd("ph-check-circle", "save.allChangesSaved")));
};
function cP() {
  for (let e = Yn.length - 1; e >= 0; e--) {
    const t = Yn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Hy();
}
const dP = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Yn;
function Hy() {
  if (!dP) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Yn[Yn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Tt.size}, records ${Yn.length}` : "no interactions yet";
}
const of = "#3366cc";
function uP(e) {
  return typeof e == "string" ? e : null;
}
const qy = "#111111", Uy = 2, fP = ["rect", "ellipse"];
function pP(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function ph(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function hh(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function hP(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let Wt = null, rf = 0, Et = null, qo = [], jn = null, na = null;
function Q(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function mh(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = p(e), t;
}
const yt = y1(), Uo = Q1(Q("command-palette-root"));
let oa = "", bn = null, es = "layers", Er = null;
const mP = iN(Q("structure-panel"), {
  document: null,
  selectedIds: [],
  query: oa,
  history: bn,
  dock: es
}, {
  setQuery(e) {
    oa = e, Ot();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Ot(), pt(), st(), window.matchMedia("(max-width: 720px)").matches && cf()?.type !== "text" && On(!1);
  },
  toggleVisibility(e) {
    const t = b.document && De(Pe(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ve(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && De(Pe(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ve(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    oo("rename", [e]);
  },
  rename(e, t) {
    ro(Ht.get("rename") ?? null, () => {
      ve("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    Er = e && oo("drag", De(Pe(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Er && ln.delete(Er), Er = null;
  },
  reorder(e, t, n) {
    const o = Er;
    if (Er = null, !o) return;
    ln.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    ro(r, () => {
      ve("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => ts.down(e),
    click: (e) => ts.click(e)
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Oo(e);
  },
  contextMenu(e, t, n) {
    pt(), st(), fa(t, n);
  }
});
function Wy() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !Et && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
qx(Wy);
Ux(() => Tt.active);
const Bt = $N(Q("context-menu-root")), S = {
  newProject: Q("new-project"),
  home: Q("home-button"),
  projectAdd: Q("project-add"),
  projectMenu: Q("project-menu"),
  workspace: Q("workspace"),
  renameProject: Q("rename-project"),
  duplicateProject: Q("duplicate-project"),
  deleteProject: Q("delete-project"),
  reload: Q("reload"),
  get search() {
    return Q("project-search");
  },
  canvasEmpty: Q("canvas-empty"),
  canvas: Q("canvas"),
  canvasImage: Q("canvas-image"),
  overlay: Q("overlay"),
  pageStack: Q("page-stack"),
  structure: Q("structure-panel"),
  layers: Q("layers"),
  layerSearch: Q("layer-search"),
  inspector: Q("inspector"),
  advancedInspector: Q("advanced-inspector"),
  propertiesPanel: Q("properties-panel"),
  propertiesTab: Q("properties-tab"),
  history: Q("history"),
  layersTab: Q("layers-tab"),
  historyTab: Q("history-tab"),
  layersView: Q("layers-view"),
  historyView: Q("history-view"),
  historyShortcut: Q("history-shortcut"),
  statusChromeRoot: Q("status-chrome-root"),
  version: Q("version"),
  selectTool: Q("select-tool"),
  addPanel: Q("add-panel"),
  addPanelTitle: Q("add-panel-title"),
  addPanelClose: Q("add-panel-close"),
  dockToggle: Q("dock-toggle"),
  addText: Q("add-text"),
  addShape: Q("add-shape"),
  addImage: Q("add-image"),
  addFonts: Q("add-fonts"),
  uploadFeedback: Q("upload-feedback"),
  openTemplates: Q("open-templates"),
  deleteLayer: Q("delete-layer"),
  groupLayers: Q("group-layers"),
  undo: Q("undo"),
  redo: Q("redo"),
  exportButton: Q("export"),
  shutdown: Q("shutdown"),
  agents: Q("agents"),
  positionPopover: Q("position-popover"),
  positionClose: Q("position-close"),
  positionFields: Q("position-fields"),
  contextMenu: Q("context-menu"),
  stageViewport: Q("stage-viewport"),
  canvasControlsRoot: Q("canvas-controls-root"),
  stage: Q("stage"),
  zoomOut: Q("zoom-out"),
  zoomValue: Q("zoom-value"),
  zoomIn: Q("zoom-in"),
  zoom100: Q("zoom-100"),
  zoomFit: Q("zoom-fit"),
  editCanvas: Q("edit-canvas"),
  panelsToggle: Q("panels-toggle"),
  get templatesPanel() {
    return Q("templates");
  },
  templatesToggle: Q("templates-toggle"),
  get templatesClose() {
    return Q("templates-close");
  },
  settings: Q("settings"),
  settingsForm: Q("settings-form"),
  settingFollow: Q("setting-follow"),
  settingLanguage: Q("setting-language"),
  settingsFontsOpen: Q("settings-fonts-open"),
  settingUpdateCheck: Q("setting-update-check"),
  updateNote: Q("update-note"),
  canvasHints: Q("canvas-hints")
}, ts = uE(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  QP,
  () => {
    rc(), Ot();
  }
), Yi = dE(Q("selection-tools-root"), S.stageViewport, js, ts);
fx(
  S.statusChromeRoot,
  (e) => {
    tb(e);
  },
  (e) => {
    im(Qy, e), fm(null);
  }
);
px(Q("agents-indicator-root"));
const $o = A1({
  openProject: (e) => ul(e),
  search: () => {
    qe("search", async () => {
      await mc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Qt(), qe("open page set", () => wT(e), "read");
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => $o.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), $o.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || $o.setOpen(!1);
});
const gP = qE(), qn = i1(), Ky = f1(), sf = s1({
  target() {
    if (qn.isOpen()) return null;
    const e = at();
    return e && { target: e, page: db(e) };
  },
  apply: ff,
  waits(e) {
    At?.form.isConnected && At.keep();
    const t = ce.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: S.canvas
});
function Pa(e, t, n, o) {
  gP.request(e, t, n, o);
}
function ye(e, t = "info") {
  hx(e, t);
}
const xo = { families: [], faces: [] };
let wi = null;
const mo = /* @__PURE__ */ new Map();
let gh = "";
async function qe(e, t, n = "write", o) {
  await Tt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: o,
    run: async () => {
      const r = at();
      try {
        await t();
      } catch (s) {
        const a = s instanceof wl;
        throw r && Ge(r) && (a || s instanceof Ne && s.code === "versionConflict") && await St().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (r) => $t(e, r)
  });
}
function at() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ge(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function rt(e) {
  const t = lt.get(e.project);
  return t ? Mx(t, e.document) : cr(e.project) === e.document ? e.document : null;
}
function Gy(e) {
  if (b.project !== e) throw new Ne("editNotSent", "edit not sent", null);
}
function vP(e) {
  if (Gy(e.project), b.document && Ge(e)) return b.document;
  throw new Ne("editNotSentPage", "edit not sent", null);
}
function Qo(e, t, n = at(), o) {
  return n ? La(e, ls(n, []), t, { done: o }) : Promise.resolve(!1);
}
const yP = {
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
  requestRepeated: "errors.requestRepeated",
  projectFilesChanged: "errors.projectFilesChanged",
  folderReplaced: "errors.folderReplaced",
  projectReplaced: "errors.projectReplaced",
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
  const t = qv(e);
  if (t) return t;
  const n = yP[e.code];
  return n ? p(n) : `${e.message} (${e.code})`;
}
function Yy(e) {
  return p(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function $t(e, t) {
  Vy(), Rd("ph-warning-circle", "save.needsAttention"), ye(Xy(t), "error");
}
class af extends Error {
}
function Xy(e) {
  return e instanceof af ? e.message : e instanceof Ne ? ys(e) : e instanceof Pf ? p("fonts.noneInstalled") : e instanceof tu ? Vi(e) : e instanceof wl ? Yy(e) : p("errors.unexpected", { message: String(e) });
}
Q("add-template-section").append(Q("templates-mantine-mount"));
const to = O1({
  project: () => b.project,
  document: () => b.document,
  say: ye,
  guard: xs,
  refresh: () => St()
}), Sn = new zN(), Hs = new zy(S.canvasEmpty), ns = AE({
  project: () => b.project,
  document: () => b.document,
  say: ye,
  guard: qe,
  refresh: () => St(),
  fontsChanged: (e) => {
    yx(e.families.length);
    const t = JSON.stringify(e);
    wi !== null && wi !== t && (Hs.invalidate(), Go.invalidate()), wi = t, xo.families = [...e.families], xo.faces = [...e.faces], st();
  }
}, Q("fonts-mantine-mount")), bP = ns.reload().catch(() => {
  wi = "";
}), ec = oE({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = ce.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  // An export writes a file and does not change the project.
  guard: (e, t) => qe(e, t, "read")
}), Jy = OE({
  create: async (e, t, n, o) => {
    let r = !1;
    return await qe("create", async () => {
      Rf() && (await xx(e, t, n, o, e), r = !0, await hw(e) && ye(p("projects.created", { id: e })));
    }), r;
  }
}), Id = xC({ say: ye });
qN({
  root: S.canvasEmpty,
  model: Sn,
  thumbnails: Hs,
  host: {
    create: (e) => Jy.open(e),
    open: ul,
    duplicate: Mf,
    rename: gw,
    remove: vw,
    export: (e) => {
      qe("export project", async () => {
        await Fa(e), ce.active?.id === e && b.project === e && b.document && ec.open();
      }, "read");
    },
    fonts: () => {
      qe("fonts", () => sr(), "read");
    },
    agents: () => {
      Id.open();
    },
    copyConfig: () => {
      Id.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  yt.isOpen() && yt.close();
}, { capture: !0 });
const Zy = "assemblash-follow-v1";
function ra() {
  return dm(Zy) !== "off";
}
function wP(e = "settings-agents") {
  S.settingFollow.checked = ra();
  const t = Ro(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, yt.open(e, { follow: ra(), language: n });
}
S.settings.addEventListener("click", () => wP());
S.settingLanguage.value = Ro();
S.settingLanguage.addEventListener("change", () => {
  L0(S.settingLanguage.value);
});
M0(() => {
  vr();
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = p(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = p(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? p("canvas.noColor", { label: n }) : p("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", p("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = p("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = S.canvasImage.dataset.previewName;
  e && (S.canvasImage.alt = p("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = fe(Re(b.document)), au(
    `${fe(Math.round(b.document.canvas.width))} × ${fe(Math.round(b.document.canvas.height))}`
  ), us());
});
S.settingFollow.addEventListener("change", () => {
  im(Zy, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Kn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  yt.close(), qe("fonts", () => sr(!0), "read");
});
const Qy = "assemblash-update-banner-v1";
async function eb() {
  let e;
  try {
    e = await om();
  } catch {
    return;
  }
  lf(e);
}
function lf(e) {
  Tn.status(e), kx(e), S.settingUpdateCheck.checked = e.consent === "notify", Cx(e.consent === null);
  const t = dm(Qy), n = e.newer && !!e.latest && t !== e.latest;
  fm(n && e.latest ? {
    version: e.latest,
    text: p("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function tb(e) {
  try {
    const t = await bx(e);
    lf(t), ye(t.consent === "notify" ? p("updates.checkOn") : p("updates.checkOff"));
  } catch (t) {
    $t(p("updates.saveChoiceFailed"), t), eb();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  tb(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && yt.close();
});
function kn() {
  return Po?.ids ?? b.selection;
}
function cf() {
  if (!b.document || kn().length !== 1) return null;
  const e = kn()[0];
  return De(Pe(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function bt() {
  if (!b.document) return [];
  const e = new Set(kn());
  return De(Pe(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function os(e, t = !1) {
  const n = Mi(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = De(Pe(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = Mi(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function xt(e) {
  return os(e) === null;
}
function Ad() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = De(Pe(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !xt(o.layer) || !yf(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function xP(e, t) {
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
let vh = null, Ld;
const nb = "assemblash-pan-hint-v1";
function jP() {
  try {
    return window.sessionStorage.getItem(nb) !== null;
  } catch {
    return !1;
  }
}
function SP() {
  window.clearTimeout(Ld), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(nb, "panned");
  } catch {
  }
}
function kP() {
  !b.project || vh === b.project || jP() || (vh = b.project, S.canvasHints.hidden = !1, window.clearTimeout(Ld), Ld = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let xi = 0;
async function St(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++xi, r = await tc(n, e);
  if (o !== xi || b.project !== n) return;
  const s = await (t ? ya : du)(n, r);
  o !== xi || b.project !== n || EP(n, s);
}
const lt = /* @__PURE__ */ new Map(), Vt = /* @__PURE__ */ new Map();
Wx({
  wrote(e, t) {
    Vt.get(e)?.wrote(t), qn.close(e);
  },
  took: (e, t, n, o) => Vt.get(e)?.took(t, n, o),
  lostWrite: (e, t) => Vt.get(e)?.lostWrite(t),
  looksFor: (e) => Vt.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Vt.get(e)?.lost(t, n)
});
const ob = new Ex();
let sa = !1;
function yh(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function tc(e, t = null) {
  const n = ob.start(e);
  let o;
  try {
    o = await Jh(e, !Vt.has(e));
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = yh(lt.get(e), r);
  n(!0) && (lt.set(e, o), o?.allSteps && !Vt.has(e) && Vt.set(e, new Nx(o, o.allSteps)), ru(e, o?.root ?? null), o && r && Dt.note(e, o.pages, r, !0));
  const a = lt.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = Px(a, i ? t : cr(e) ?? su(e));
  return e === b.project && (r && ba(e, rt({ project: e, document: r })), Ji(), Xi(), r && !S.canvas.hidden && !Pt && yh(a, r) !== s && us()), c;
}
function bs(e, t = 0) {
  tc(e).then((n) => {
    e !== b.project || !b.document || (n !== cr(e) ? qe("follow pages", () => St(), "background") : _a && CP(e, b.document.id));
  }).catch((n) => {
    t === 0 && $t("pages", n);
    const o = Jo(n) ? void 0 : ea[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && bs(e, t + 1);
    }, o);
  });
}
let bh = null;
function CP(e, t) {
  const n = lt.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || bh === o || (bh = o, Kn(!1, { project: e, documentId: t }));
}
function qs() {
  Dt.doubt(), b.project && lt.get(b.project) && bs(b.project);
}
function df(e) {
  ec.close(e), Dt.forget(e), lt.delete(e), Vt.delete(e), qn.close(e), ob.release(e), ru(e, null), ba(e, null);
}
function EP(e, t) {
  b.document && b.document.id !== t.id && (PP(t.id), At?.keep(), b.drag && ua(b.drag), b.drag = null, b.selection = [], Jt());
  const n = rt({ project: e, document: t.id });
  ba(e, n), su(e) !== n && xl(e, n), hr(t, !0), Ji();
}
const ji = /* @__PURE__ */ new Set();
function Xi() {
  if (!b.project) return;
  const e = lt.get(b.project), t = document.activeElement, n = (o) => [...ji].some((r) => r.project === b.project && r.direction === o);
  if (e ? (Lr(S.undo, e.canUndo || n("redo")), Lr(S.redo, e.canRedo || n("undo"))) : bn && (Lr(S.undo, bn.position !== 0), Lr(S.redo, bn.position < bn.head)), t && (t === S.undo || t === S.redo) && t.disabled) {
    const o = S.undo.parentElement;
    o.tabIndex = -1, o.addEventListener("blur", () => o.removeAttribute("tabindex"), { once: !0 }), o.focus({ preventScroll: !0 });
  }
}
function Lr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function NP(e, t) {
  const n = lt.get(e) ?? null;
  lt.set(t, n);
  const o = Vt.get(e);
  o && Vt.set(t, o), ru(t, n?.root ?? null), ba(t, cr(e)), xl(t, su(e));
}
function Eo() {
  const e = b.project ? lt.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function er() {
  return b.project ? cr(b.project) ?? lt.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Ji() {
  const e = b.project ? lt.get(b.project) ?? null : null, t = b.project ? cr(b.project) : null;
  Rx({
    index: Kx(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: sa,
    open: !!(b.project && b.document)
  });
}
function nc() {
  const e = b.project ? lt.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function rb(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = cu(nc(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function sb(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function PP(e) {
  const t = er();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Ln(), Da(), b.zoom === null || !b.pan || !Wo) {
    b.pan = null;
    return;
  }
  const n = cu(nc(), t, Wo, Wo.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Dt = new vn(S.pageStack, {
  fetch: (e, t, n, o, r) => lm(
    Xo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => bs(e),
  refused: Jo,
  text: (e, t) => {
    switch (e) {
      case "name":
        return p("pages.pageName", { index: t });
      case "duplicate":
        return p("pages.duplicateNumbered", { index: t });
      case "addAfter":
        return p("pages.addAfter", { index: t });
      case "insert":
        return p("pages.insertHere");
      case "show":
        return p("pages.showPage", { index: t });
      case "addTitle":
        return p("pages.addTitle");
      case "add":
        return p("pages.add");
    }
  },
  show: (e) => {
    xs("show page", () => pf(e), !1);
  },
  duplicate: (e) => {
    sa || hb(e);
  },
  addAt: (e) => {
    sa || pb(e > 0 ? Eo()[e - 1] ?? null : null);
  },
  regions: () => rs,
  loading: () => Ra.pendingKey !== null || Hn.pendingKey !== null
});
function ab(e) {
  const t = b.document;
  if (!b.project || !t) {
    Dt.layout(null);
    return;
  }
  const n = nc(), o = cu(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === lt.get(b.project)?.pages, s = ir().bleed ? (Vx(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Dt.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ws(e = Pt !== null || No !== 0) {
  if (!b.document || S.canvas.hidden || !Un) return;
  const t = Pt, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Un.left - tr.x, y: Un.top - tr.y, width: Od.width, height: Od.height };
  ib.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Qi * n,
    width: o.width * n,
    height: o.height * n
  }), Dt.look({ rect: o, zoom: Qi * n, density: window.devicePixelRatio || 1, moving: e }), no.viewChanged(), b.drag?.moved && cs(b.drag);
}
const ib = new mx(Q("rulers"), Q("page-marks"));
function lb() {
  S.workspace.classList.toggle("show-rulers", ir().rulers);
}
lb();
em(() => {
  lb(), Wo && ab(Wo), ws(), aa();
});
let Dd = null, Vo = null;
const jo = document.createElement("div");
jo.id = "guide-readout";
jo.setAttribute("aria-hidden", "true");
jo.hidden = !0;
document.body.append(jo);
function uf(e) {
  return Vo && Ge(Vo.target) ? { ...e.canvas, guides: Vo.list } : e.canvas;
}
function cb(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const no = new V1({
  target: at,
  isShown: (e) => Ge(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!ir().rulers) return !1;
    const o = Q("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Wf : n < o.top + Wf;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Dd = e, aa();
  },
  commit(e, t) {
    const n = ff(e, t);
    n && $t("edit guides", n);
  },
  click(e) {
    const t = cb(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Ot(), st(), pt());
  }
});
function ff(e, t) {
  if (b.document && Ge(t))
    try {
      const o = Gx(e, uf(b.document));
      Vo = { target: t, list: o };
    } catch (o) {
      if (o instanceof tu) return o;
      throw o;
    }
  const n = Vo;
  return (e.kind === "add" || e.kind === "layout") && !ir().guides && yl("guides"), aa(), ve("edit guides", (o) => Tx(e, o.canvas), void 0, t).finally(() => {
    Vo === n && (Vo = null, aa());
  }), null;
}
function db({ project: e, document: t }) {
  return `${e}:${t}`;
}
function aa() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = at();
  if (jo.hidden = !Dd, !e || !t) return vd(null);
  const n = uf(e), o = ma(n), r = Dd, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  ib.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (jo.textContent = r.position !== null ? p("guides.readout", { position: fe(r.position) }) : p(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), jo.style.left = `${r.pointer.x + 14}px`, jo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = ir();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => ga(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", ym(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (f) => no.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        u.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          cb(m, g)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      S.overlay.insertBefore(u, c);
    }
  }
  vd({ page: db(t), canvas: n });
}
Q("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && no.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function xs(e, t, n = !0, o = !1) {
  const r = b.project;
  r && await qe(e, async () => {
    Gy(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0);
}
const ia = /* @__PURE__ */ new Set();
function ub(e, t, n) {
  for (const o of ia)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function fb() {
  return b.project ? { project: b.project, pages: Eo() } : null;
}
let It = null, Zi = null;
function Ta(e, t, n = fb()) {
  if (n) {
    if (ia.add(n), n.project !== b.project) return $t(e, new Ne("editNotSent", "edit not sent", null));
    xs(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        sa = !0, Ji();
        const s = n.pages, a = await wx(o, await r.change, s);
        ub(o, s, a.pages), await St(r.show(a)), ye(r.message(a));
      } finally {
        ia.delete(n), sa = !1, Ji();
      }
    }, !0, !0);
  }
}
function pb(e) {
  Ta("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => p("pages.added", { index: mb(n, n.pageIds[0]) })
  }));
}
function hb(e, t) {
  Ta("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => p("pages.duplicated", { index: mb(n, n.pageIds[0]) })
  }), t);
}
async function pf(e) {
  if (!b.project) return;
  await St(e, !0);
  const n = Eo();
  ye(p("pages.shown", { index: n.indexOf(er() ?? "") + 1, count: n.length }));
}
function mb(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Xn = document.createElement("input");
Xn.type = "file";
Xn.multiple = !0;
Xn.accept = "image/png,image/jpeg,image/webp,image/gif";
Xn.hidden = !0;
document.body.append(Xn);
Xn.addEventListener("change", () => {
  const e = [...Xn.files ?? []];
  Xn.value = "";
  const t = Zi ?? It;
  if (Zi = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Ta("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await nu(s, rt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => We("pages.imagesAdded", a.pageIds.length)
  }), o);
});
Yx({
  previous: () => xh(-1),
  next: () => xh(1),
  // These name the page that the person saw, also when the action waits.
  add: () => pb(er()),
  menuOpens: () => {
    It && (It !== Zi && ia.delete(It.basis), It.content && ln.delete(It.content));
    const e = er(), t = fb(), n = gr(at());
    It = e && t ? { page: e, basis: t, content: n } : null, t && ia.add(t), n && ln.add(n);
  },
  duplicate: () => {
    It && hb(It.page, It.basis);
  },
  addImages: () => {
    Zi = It, Xn.click();
  },
  moveUp: () => wh(-1),
  moveDown: () => wh(1),
  remove: () => {
    It && TP(It);
  }
});
function TP({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && ln.add(o), Ta("remove page", (r, s) => {
    o && ln.delete(o);
    const a = r.indexOf(e), i = lt.get(s);
    if (!i || a < 0) throw new Ne("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(p("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === er() ? y0(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ne("versionConflict", "the page is not known", null);
    return { change: (async () => (await b0([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => p("pages.removed") };
  }, t);
}
function wh(e) {
  if (!It) return;
  const { page: t, basis: n } = It;
  Ta("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => p("pages.moved", { index: s + 1 }) };
  }, n);
}
function xh(e) {
  xs("show page", async () => {
    const t = Eo()[Eo().indexOf(er() ?? "") + e];
    t && await pf(t);
  }, !1);
}
function hr(e, t = !1) {
  b.document && e.id !== b.document.id && (nr(), ll?.());
  const n = Dr !== null && Re(e) === Dr.version && (Dr.revision ?? wt(e)) === wt(e), o = document.activeElement, r = la.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Cb(e);
  if (!(s && n) && !r && b.selection.length && o instanceof HTMLElement && Js(o, ca())) {
    const h = Je === o && oc(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && Tb(Dr.from, Rt(e)), e !== jh && (jh = e, Mn += 1, wm());
  const a = b.document;
  b.document = e, bf(e), no.pageChanged(), Py(e);
  const i = a !== e && (!a || Re(a) !== Re(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && lt.get(b.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Dt.store.note(vn.key(b.project, e.id), { version: Re(e) }, i && a?.id === e.id), ce.active && i && (ce.active.record.thumbnailRevision++, pn()), pm(b.project, e);
  const c = new Set(De(Pe(e)).map(({ layer: h }) => h.id));
  b.selection.every((h) => c.has(h)) || (b.selection = b.selection.filter((h) => c.has(h))), S.version.textContent = fe(Re(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, Ud && (Ud = !1, Lo(!0, !1)), kP(), au(
    `${fe(Math.round(e.canvas.width))} × ${fe(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (jn !== null || d && i) && Re(e) !== jn && (Jt(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const u = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, f = u !== zd;
  zd = u, AP(e), us(), mf(), f ? so() : gf(), Ot(), pt(), zb(), At?.form.isConnected && !b.selection.length && At.target.project === b.project && At.target.document === e.id ? At.follow(e) : st(s), gb(t);
}
function gb(e = !1) {
  !e && b.project && lt.get(b.project) && bs(b.project), RP().catch((t) => $t("presets", t)), JP().catch((t) => $t("history", t));
}
let $d = 0;
async function RP() {
  if (!b.project) return;
  const e = ++$d, t = await Dx(b.project);
  e === $d && (b.presets = t);
}
const MP = 110, vb = 96, IP = 96;
let Pt = null, Jn = 0, No = 0, Qi = 1, tr = { x: 0, y: 0 }, hf = null, Od = { width: 0, height: 0 }, Wo = null, Un = null, zd = null;
function yn() {
  S.canvas.dataset.view = Pt !== null || No !== 0 ? "moving" : Ra.pendingKey !== null || Hn.pendingKey !== null ? "loading" : "settled";
}
function yb() {
  yn(), Dt.pump();
}
const Ra = new Wv({ onIdle: yb }), Hn = new Wv({ onIdle: yb });
let Ms = 0, el = null, Mn = 0, jh = null, rs = !1, Sh = null, zs = null, Zn = null, Ko = null, Si = null;
async function bb() {
  await Promise.all([Ra.idle(), Hn.idle(), Dt.idle()]);
}
function AP(e) {
  if (!b.project) return;
  const t = vn.key(b.project, e.id);
  if (Si === t) return;
  const n = Si !== null;
  if (Si = t, !n) return;
  ss(), tl(null), Zn = null;
  const o = Dt.held(b.project, e.id, mr());
  o && (tl(o.url), Zn = { project: b.project, revision: Mn, scale: o.scale });
}
function tl(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Dt.store.owns(t) && URL.revokeObjectURL(t);
}
function mf(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Re(b.document), o = Mn, r = mr(), s = nc().length > 1 ? vn.key(t, b.document.id) : null, a = s === null ? null : Dt.store.content(s);
  el = r, Ms += 1;
  const i = Ms;
  Ra.request(`${t}
${n}
${r}
${Ms}`, async (c) => {
    let d;
    try {
      d = await lm(Xo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || hm(g)) return;
      e === 0 && $t("preview", g);
      const y = Jo(g) ? void 0 : ea[e];
      if (y === void 0) {
        Ms === i && !Jo(g) && (el = null);
        return;
      }
      window.setTimeout(() => {
        Ms === i && b.project === t && Mn === o && mf(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || Mn !== o)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? Dt.store.answered(s, a, h) : null;
    tl((s !== null && m !== null ? Dt.store.put(s, m, r, f) : null) ?? URL.createObjectURL(f)), Zn = { project: t, revision: o, scale: r }, !b.drag && (jn === null || n >= jn) && Jt(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = p("canvas.previewAlt", { name: u.name ?? t }), Ko && !xb() && ss(), jb(), cP();
  }), yn();
}
function LP() {
  !b.document || mr() === el || mf();
}
function js() {
  const e = window.getComputedStyle(S.stage), t = (n) => {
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
function Ma(e = js()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function Ia() {
  return b.zoom ?? Ma();
}
function mr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Kv(b.document.canvas, Ia() * e);
}
function wb() {
  return Qi * (window.devicePixelRatio || 1);
}
function xb() {
  return !rs || !b.document || S.canvas.hidden ? !1 : Gv(mr(), wb());
}
function ss() {
  const e = Ko;
  Ko = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function jb() {
  const e = Ko;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Mn, n = Zn !== null && Zn.project === e.project && Zn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function kh() {
  rs && (rs = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ss());
}
function gf() {
  if (!b.project || !b.document || S.canvas.hidden || !xb()) {
    Hn.cancel();
    const u = b.document ? mr() : 0;
    (!rs || !b.document || S.canvas.hidden || Zn !== null && Zn.scale >= u) && ss(), yn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Re(b.document), o = Mn, r = window.devicePixelRatio || 1, s = wb(), a = Yv(t, kf(S.canvas), or()), i = a && Xv(t, a, s, Math.round(IP * r));
  if (!a || !i) {
    Hn.cancel(), ss(), yn();
    return;
  }
  const c = Ko;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Jv(c.region, a, t, 0.5 / i.scale)) {
    Hn.cancel(), yn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Sh) {
    Hn.cancel(), yn();
    return;
  }
  Hn.request(d, async (u) => {
    let f;
    try {
      const w = await vl(
        Xo(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = wE(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !Op(C, i.pixels)) {
        kh();
        return;
      }
      f = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || hm(w)) return;
      w instanceof Ne && w.code === "previewTooLarge" ? Sh = d : Jo(w) ? $t("preview", w) : DP(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || Mn !== o, y = m && Op({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && kh(), g || !y) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = Ko;
    Ko = { project: e, revision: o, region: i, url: f, image: h }, zs = null, jb(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), yn();
}
function DP(e, t) {
  const n = { key: e, count: zs?.key === e ? zs.count + 1 : 1 };
  n.count === 1 && $t("preview", t);
  const o = ea[n.count - 1];
  zs = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    zs === n && No === 0 && gf();
  }, o);
}
function $P() {
  b.document && Yv(b.document.canvas, kf(S.canvas), or()) && LP(), gf();
}
function Ot() {
  mP.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: ts.held(),
    query: oa,
    history: bn,
    dock: es,
    thumbnails: OP()
  });
}
let Ch = null, Eh = null;
function OP() {
  return b.project !== Ch && (Ch = b.project, Xx(b.project)), !b.project || !b.document || (b.document !== Eh && (Eh = b.document, wm()), De(Pe(b.document)).length > Jx) ? null : {
    project: b.project,
    version: Re(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function vf(e, t) {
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
function yf(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return vf(e, t);
}
function pt() {
  Yi.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (aa(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = De(Pe(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = yf(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((f) => f !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Ot(), st(), pt();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), rr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Ot(), st(), pt(), fa(u.clientX, u.clientY);
    }), xP(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  xf(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Zl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), fa(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => xt(c))) {
    a.addEventListener("pointerdown", (d) => Wc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && rr(u.id);
    }), Ad() || (a.title = p("canvas.resizeUnavailable"));
    for (const d of Ad() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", p("canvas.resizeHandle", { handle: d })), u.title = p("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), Wc(f, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", p("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Wc(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => os(c)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
S.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== S.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let At = null, ni = null;
const zP = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, oi = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function FP(e) {
  const t = at();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = ce.active?.record.canvasDrafts;
  let s = k1(r?.get(t.document), n);
  const a = document.createElement("form");
  a.id = "canvas-settings", a.className = "canvas-settings", a.setAttribute("aria-label", p("canvas.settingsLabel")), a.innerHTML = [
    '<h2 data-i18n="common.canvas">Canvas</h2>',
    '<div class="property-grid"><div class="field" id="canvas-width-mount"></div><div class="field" id="canvas-height-mount"></div></div>',
    '<div class="canvas-background-field"><span data-i18n="common.background">Background</span><div id="canvas-background-paint"></div></div>',
    '<div id="canvas-background-image-mount"></div>',
    '<div class="canvas-transparent" id="canvas-transparent-mount"></div>',
    '<fieldset class="canvas-anchor-fieldset" aria-describedby="canvas-anchor-hint">',
    '<legend data-i18n="canvas.anchor">Anchor</legend><div class="canvas-size-anchor-grid" id="canvas-size-anchor-grid"></div>',
    '<p id="canvas-anchor-hint" class="hint" data-i18n="canvas.anchorHint">Keep this point fixed when resizing. Layers keep their size.</p></fieldset>',
    ...Rr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${oi[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${oi[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${gn.map(($) => `<div class="field" id="canvas-${P}-${$}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = p(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let $ = P();
    return Ee.push(() => $()), () => $i(() => {
      $(), $ = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (P, $) => {
    P.disabled = !$, $ ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? p("canvas.widthPx") : P === "height" ? p("canvas.heightPx") : p(`canvas.side.${P.split(".")[1]}`);
  for (const P of qi) {
    const $ = `canvas-${P.replace(".", "-")}`;
    Ee.push(_t(i(`${$}-mount`), {
      id: $,
      label: () => g(P),
      value: Jr(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const I = H;
        d.set(P, I), u.set(I, P), D();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: Ja(s, n, "margins"), bleed: Ja(s, n, "bleed") }, x = {}, w = Object.fromEntries(Rr.map((P) => [P, c(() => Vs(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => p("canvas.sidesLinked"),
    checked: y[P],
    onChange($) {
      if (y[P] = $, !$ || Ja(s, n, P)) return;
      const H = gn.filter((K) => !s.texts[`${P}.${K}`]?.bad), I = [x[P], ...H].find((K) => K && H.includes(K));
      if (!I) return;
      const B = Jr(s, n, `${P}.${I}`);
      for (const K of gn) C(`${P}.${K}`, B);
      q();
    }
  }))]));
  for (const P of Rr)
    Ee.push(vt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => p(oi[P].clear),
      variant: "subtle",
      onClick() {
        for (const $ of gn) C(`${P}.${$}`, "");
        q();
      }
    }));
  function C(P, $) {
    const H = d.get(P);
    H && (H.value = $), Yp(s, n, P, $, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const A = c(() => Ay(i("canvas-background-paint"), {
    id: "canvas-background",
    label: p("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), xd(s, n, j, k), D();
    }
  })), O = c(() => Vs(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => p("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, A()), xd(s, n, j, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const L = c(() => kN(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ve(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const $ = T?.fit ?? "fill";
      Qo("upload canvas background image", async (H, I) => {
        const { asset: B, revision: K } = await iw(H, I, P);
        return lr(H.project, rt(H), { op: "updateCanvas", backgroundImage: { asset: B.id, fit: $ } }, Re(I), !1, K);
      }, t);
    }
  })), R = NN(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ee.push(R.destroy);
  const V = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  ni?.document === t.document && (_.textContent = ni.message, _.hidden = !1), ni = null, Ee.push(vt(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => p("canvas.reset"),
    title: () => p("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, D();
    },
    onClick: () => {
    }
  })), Ee.push(vt(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => p("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      f = P, D();
    },
    onClick: () => {
    }
  }));
  function D() {
    if (!f || !h || d.size < qi.length) return;
    for (const [H, I] of d) {
      const B = w1(s, n, H);
      I.setCustomValidity(B ? p(zP[B]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : p("canvas.invalidColor")), V.disabled = !Ui(s), R.setState(s.anchor ?? "top-left", !Ui(s));
    const P = x1(s, n).map((H) => {
      if (H === "background") {
        const B = n.background ?? null, K = B === null ? p("canvas.transparentBackground") : typeof B == "string" ? B : p("paint.gradient");
        return `${p("common.background")}: ${K}`;
      }
      return `${H.includes(".") ? `${p(oi[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Xr(n, H) || "–"}`;
    }), $ = P.length ? p("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== $ && (z.textContent = $), z.hidden = !$, m(f, !zc(s)), m(h, !zc(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", D();
  }
  const F = (P) => {
    const $ = P.target, H = $ instanceof HTMLInputElement ? u.get($) : void 0;
    if (H && $ instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Yp(s, n, H, $.value, $.validity.badInput);
      const I = Rr.find((B) => H.startsWith(`${B}.`));
      if (I && P.type === "input" && (x[I] = H.split(".")[1]), I && y[I] && P.type === "input" && !$.validity.badInput)
        for (const B of gn) `${I}.${B}` !== H && C(`${I}.${B}`, $.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const $ = s.badColor !== void 0;
    s = wd(), _.hidden = !0, $ && A(), b.document?.id === t.document && E(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !f || f.disabled || !a.reportValidity()) return;
    const $ = j1(s, n);
    if ($) {
      _.textContent = p(
        $.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: fe($.total), size: fe($.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, I = Object.keys(H.texts).length > 0;
    s = wd(), q(), M(), ve("update canvas", (B) => xy(H, B.canvas), (B) => {
      const ee = Ge(t) && At?.target.document === t.document;
      ee && At.keep(), r?.set(t.document, S1(H, r.get(t.document))), ee && (I && B instanceof Ne && Jo(B) && (ni = { document: t.document, message: ys(B) }), At = null, st());
    }, t);
  });
  function M() {
    zc(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function E(P) {
    const $ = { color: j, transparent: k }, H = n;
    n = P.canvas, wy(s, n);
    for (const [B, K] of d) {
      const ee = Xr(n, B);
      !s.texts[B] && (K.value !== ee || K.validity.badInput) && (K.value = ee);
    }
    for (const B of Rr) {
      const K = Ja(s, n, B), ee = gn.some((oe) => s.texts[`${B}.${oe}`]);
      K === y[B] || K && (ee || JSON.stringify(H[B]) === JSON.stringify(n[B])) || (y[B] = K, w[B]());
    }
    N(), !qc($.color, j) && !a.querySelector("[data-unapplied-paint]") && A(), $.transparent !== k && O();
    const I = n.backgroundImage ?? null;
    (!qc(I, T) || !qc(o, P.assets ?? [])) && (T = I, o = P.assets ?? [], L()), D();
  }
  At = { target: t, form: a, follow: E, keep: M }, D(), e.append(a);
}
function Br(e, t) {
  const n = sP(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return kb.push(n.destroy), n.body;
}
const Sb = [], Ee = [], kb = [];
let So = 0;
function Hc(e, t, n, o, r, s, a, i, c = !1) {
  Ee.push(Ay(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function qc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Nh(e, t) {
  const n = RE({ store: () => xo }, (o) => {
    ve("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Sb.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Ph = "";
function _P(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Ph && e.length === 1 && e[0]?.type === "text" && (Oo("properties"), window.matchMedia("(max-width: 720px)").matches && !Vr() && On(!0)), Ph = t;
}
let nl = !1;
const la = c1(
  (e) => e instanceof Element && [S.inspector, S.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = gr(at());
    return e && b.document ? { basis: e, doc: Rt(b.document) } : null;
  },
  () => {
    nl && (nl = !1, st());
  }
);
function BP(e, t) {
  const n = la.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return gr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && Ge(e) ? as(Rt(b.document)) : /* @__PURE__ */ new Map(), s = as(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [u, f] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!u || !f))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(u[h]) !== JSON.stringify(f[h]) && (o.broken = !0);
  }
  return o;
}
function as(e) {
  return new Map(De(Pe(e)).map(({ layer: t }) => [t.id, t]));
}
let ol = "", rl = null;
const sl = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, VP = "[data-inspector-field], [data-paint-solid]", oc = (e) => e instanceof HTMLElement && e.matches(VP) && !e.closest("form, .slot-row"), ca = () => [S.inspector, S.advancedInspector, S.positionFields], HP = new l1(ca);
function Cb(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || ol !== sl(e)) return null;
  const n = Js(t, ca());
  if (!n || n === t && !t.matches(yd)) return null;
  const o = Je === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = Kp(n, ca()), c = n === t ? null : Up(n), d = c && Kp(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const u = i(), f = d && u ? Up(u) : null;
      return d ? f && d(f) : u;
    }
  };
}
const qP = ["text", "search", "url", "tel", "password", "textarea"];
function Eb(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const u = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(u)) {
      (!u || u === document.body || u.matches("[data-paint-trigger]")) && requestAnimationFrame(() => Eb(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !qP.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function st(e = Cb()) {
  rl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      rl = t, rc(), S.positionFields.contains(t) || $a(bt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && ah(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && ih(e.home.dataset.paintTrigger ?? null), UP(), ah(null), ih(null), !e || ol !== sl()) return;
  Eb(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === rl && window.setTimeout(() => {
    rl && st();
  }, 0);
});
function UP() {
  const e = la.held();
  if (e && Ge(e.basis.target)) {
    nl = !0, rc(), $a(bt());
    return;
  }
  la.drop(), nl = !1, $i(WP);
}
function WP() {
  ol !== sl() && uN(), ol = sl(), At?.keep(), At = null;
  for (const R of Sb.splice(0)) R.destroy();
  for (const R of Ee.splice(0)) R();
  for (const R of kb.splice(0)) R();
  md(S.inspector), md(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (R) => (e = Br(S.advancedInspector, R), e), n = bt(), o = n.length === 1 ? n[0] ?? null : null;
  _P(n);
  const r = n.map((R) => R.id).join(",");
  if (r !== gh && (mo.clear(), gh = r), $a(n), S.inspector.hidden = n.length === 0, rc(), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = p(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), b.document) {
      const V = Br(S.advancedInspector, "Canvas");
      FP(V);
      const z = at();
      z && Ee.push(YE(Br(S.advancedInspector, "Guides"), (_) => {
        const D = ff(_, z);
        return D && Vi(D);
      }, (_) => ye(_, "error"), sf.open));
    }
    return;
  }
  const s = n.some((R) => !xt(R));
  let a = 0;
  const i = (R, V, z, _ = s, D = "toolbar-action", q, F = !1) => {
    const M = document.createElement("span");
    return M.className = "inspector-button-host", M.style.display = "contents", Ee.push(vt(M, {
      id: `inspector-action-${++a}`,
      label: () => p(R),
      icon: V,
      className: D,
      iconOnly: F,
      tooltip: !0,
      disabled: _,
      onMount(E) {
        q?.(E);
      },
      onClick: z
    })), M;
  };
  if (o?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(mh("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const V = Nh(o, s);
    R.append(V.root), S.inspector.append(R);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(_t(z, {
      id: "toolbar-font-size",
      label: () => p("editor.fontSize"),
      title: () => p("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (q) => {
        ve("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(q)
        });
      }
    })), S.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Hc(
      _,
      "text-color",
      p("editor.textColour"),
      o.color ?? "#000000",
      s,
      (q) => {
        ve("change colour", { op: "update", id: o.id, color: q });
      },
      "toolbar-colour",
      void 0,
      !0
    ), S.inspector.append(_);
    for (const [q, F] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const M = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[q], E = i(M, F, () => {
        ve(`align text ${q}`, { op: "update", id: o.id, align: q });
      }, s, "icon-button toolbar-icon", (P) => {
        const $ = (o.align ?? "left") === q;
        P.dataset.textAlign = q, P.classList.toggle("selected", $), P.setAttribute("aria-pressed", String($));
      }, !0);
      S.inspector.append(E);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", S.inspector.append(D);
  } else {
    const R = document.createElement("span");
    R.className = "selection-label", n.length === 1 ? R.textContent = o?.type ?? p("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = We("editor.layerCount", n.length)), S.inspector.append(R);
  }
  const c = n.map((R) => R.id);
  if (S.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ve("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ve("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => ao(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const R = i("layers.groupButton", "ph-stack", () => {
      ve("group", { op: "group", ids: c });
    });
    R.toggleAttribute("data-once", !0), S.inspector.append(R);
  }
  if (S.inspector.append(i("editor.duplicate", "ph-copy", () => {
    cn("duplicate", c.map((R) => ({ op: "duplicate", id: R })));
  })), !o) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const V = n.filter((_) => _.type === "text"), z = V.length > 1 && new Set(V.map((_) => _.fontFamily)).size > 1;
    R.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = z ? p("properties.mixedFonts") : p("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = os(o);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const u = (R, V, z, _ = "number", D, q, F = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ee.push(_t(M, {
      id: q ?? `field-${R.replaceAll(".", "-")}`,
      label: () => p(R),
      value: V,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: D,
      scrub: R === "properties.fontSize" ? { min: 1 } : R === "properties.cornerRadius" || R === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(E) {
        const P = z(E);
        P && ve(`change ${p(R)}`, P);
      }
    })), e.append(M);
  }, f = (R, V, z, _, D, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(_t(F, {
      id: V,
      label: () => p(R),
      value: z,
      className: V,
      disabled: d !== null || q,
      options: _,
      onCommit: D
    })), e.append(F);
  }, h = (R, V, z, _, D) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Hc(
      q,
      V,
      p(R),
      z,
      d !== null,
      (F) => {
        const M = _(F);
        M && ve(`change ${p(R)}`, M);
      },
      V,
      D ? {
        label: p("canvas.none"),
        className: D.className,
        title: p("canvas.removeColor", { label: p(R).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const R = document.createElement("span");
    R.style.display = "contents", Ee.push(vt(R, {
      id: "edit-layer-text",
      label: () => p("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => rr(o.id)
    })), e.append(R);
    const V = xo.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, D), V) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const B = xo.faces.find(
        (K) => K.family === o.fontFamily && K.weight === (o.fontWeight ?? 400) && K.style === (o.fontStyle ?? "normal")
      );
      if (B)
        Qv(I, B);
      else {
        const K = document.createElement("span");
        K.className = "font-specimen-status", K.textContent = p("fonts.previewUnavailable"), I.append(K);
      }
      z.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = p("properties.fontMissing");
      const B = document.createElement("span");
      B.style.display = "contents", Ee.push(vt(B, {
        id: "install-fonts",
        label: () => p("fonts.installFonts"),
        className: "small",
        onClick: () => {
          qe("fonts", () => sr(!0), "read");
        }
      })), z.append(I, B);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(mh("properties.font"));
    const F = Nh(o, d !== null);
    q.append(F.root), e.append(q), u("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const M = ey(o.fontFamily, xo.faces);
    if (M.length) {
      const I = o.fontWeight ?? 400, B = o.fontStyle ?? "normal", K = [.../* @__PURE__ */ new Set([
        ...M.filter((ee) => ee.style === B).map((ee) => ee.weight),
        I
      ])].sort((ee, oe) => ee - oe);
      f(
        "properties.weight",
        "font-weight",
        String(I),
        K.map((ee) => ({ value: String(ee), label: String(ee) })),
        (ee) => {
          ve("change Weight", { op: "update", id: o.id, fontWeight: Number(ee) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const E = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, $ = M.filter((I) => I.weight === P).map((I) => I.style === "oblique" ? "italic" : I.style), H = M.length ? [.../* @__PURE__ */ new Set([...$, E])] : [E];
    if (f(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((I) => ({ value: I, label: I })),
      (I) => {
        ve("change font style", { op: "update", id: o.id, fontStyle: I });
      }
    ), f(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((I) => ({ value: I, label: I })),
      (I) => {
        ve("change vertical align", { op: "update", id: o.id, verticalAlign: I });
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
      (I) => go(`change ${p("properties.strokeColour")}`, o.id, (B) => ({ stroke: { width: 1, ...Nr(B), color: I } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        ve("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), u("properties.strokeWidth", String(o.stroke?.width ?? 1), (I) => go(`change ${p("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: "#000000", ...Nr(B), width: Number(I) } }))), b.project && b.document) {
      const I = Mh(b.project, b.document, o), B = document.createElement("div");
      e.append(B), Ee.push(xN(B, {
        capture: I,
        layer: o,
        drafts: Qr,
        disabled: d !== null,
        fonts: { store: () => xo },
        submit: rT,
        reload: async () => {
          const K = await Tt.outcome("reload runs", async () => {
            if (b.project !== I.project || b.document?.id !== I.document) throw new Error(p("runs.notSent"));
            const ee = await ya(I.project, rt(I));
            if (b.project !== I.project || b.document?.id !== I.document) throw new Error(p("runs.notSent"));
            const oe = De(Pe(ee)).find((ue) => ue.layer.id === I.layer)?.layer;
            if (!oe || oe.type !== "text") throw new Error(p("runs.notSent"));
            Qr.set(Ql(I), Dy(Mh(I.project, ee, oe))), hr(ee);
          }, { reads: !0 });
          return K.status === "refused" ? String(K.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (R, V, z) => {
    const _ = `transform-${R.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ee.push(_t(D, {
      id: _,
      label: () => p(R),
      value: V,
      type: "number",
      scrub: R === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : R === "properties.width" || R === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && ve(`change ${p(R)}`, F);
      }
    })), m.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (R) => Th(o, { x: Number(R) })), g("properties.y", String(y.y), (R) => Th(o, { y: Number(R) })), g("properties.width", String(y.width), (R) => Rh(o, { width: Number(R) })), g("properties.height", String(y.height), (R) => Rh(o, { height: Number(R) })), g("properties.rotation", String(y.rotation ?? 0), (R) => ({ op: "rotate", id: o.id, degrees: Number(R) })), g("properties.opacity", String(o.opacity ?? 1), (R) => ({ op: "update", id: o.id, opacity: Number(R) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Zx.map((R) => ({ value: R, label: R })),
    (R) => {
      ve("change fit", { op: "update", id: o.id, fit: R });
    }
  ), o.type === "image")) {
    const R = hh(o), V = hP(o), z = V?.width ?? null, _ = V?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = p(F), e.append(q);
    const M = R ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, E = (I, B, K, ee) => {
      u(I, String(K), (oe) => ee(Number(oe)), "number", void 0, B, !D);
    }, P = (I) => (B) => {
      !Number.isFinite(B) || (I === "width" || I === "height") && B <= 0 || ve(`change ${p("canvas.cropX")}`, (K) => {
        const ee = as(K).get(o.id);
        if (ee?.type !== "image") return null;
        const oe = { ...M, ...hh(ee) ?? {}, [I]: B };
        return oe.width > 0 && oe.height > 0 ? { op: "update", id: o.id, crop: oe } : null;
      });
    };
    E("canvas.cropX", "crop-x", M.x, P("x")), E("canvas.cropY", "crop-y", M.y, P("y")), E("canvas.cropWidth", "crop-width", M.width, P("width")), E("canvas.cropHeight", "crop-height", M.height, P("height"));
    const $ = document.createElement("div");
    $.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(vt(H, {
      id: "clear-image-crop",
      label: () => p("canvas.clearCrop"),
      title: () => p("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        ve("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), $.append(H), e.append($);
  }
  const x = Ax(o);
  if (x) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = p("generated.inspectorHint"), e.append(R), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        nm.map((D) => ({ value: D, label: p(my[D]) })),
        (D) => {
          D !== _ && Qo(
            "change chart type",
            (q, F) => Gf(
              q.project,
              rt(q),
              o.id,
              { chartType: D },
              Re(F),
              wt(F)
            ),
            void 0,
            (q) => ye(p("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const V = document.createElement("div");
    V.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ee.push(vt(z, {
      id: "generated-layer-replace-spec",
      label: () => p("generated.replaceSpec"),
      title: () => p("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = at(), D = oo("dialog", [o.id]);
        !_ || !D || Ky.replace(x.kind, x.spec, (q) => "spec" in q ? lw(
          "replace generated spec",
          _,
          D,
          (F, M) => Gf(
            F.project,
            rt(F),
            o.id,
            { spec: q.spec },
            Re(M),
            wt(M)
          ),
          (F) => ye(p("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), V.append(z), e.append(V);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const R = ou(o), V = o.stroke?.color ?? qy, z = o.stroke?.width ?? Uy, _ = (I, B, K, ee, oe, ue) => {
      const le = document.createElement("div");
      le.className = "field shape-field";
      const Me = document.createElement("span");
      Me.dataset.i18n = I, Me.textContent = p(I);
      const ae = document.createElement("span");
      ae.className = "shape-paint", Hc(
        ae,
        B,
        p(I),
        K,
        d !== null,
        (Y) => {
          const re = oe(Y);
          re && ve(`change ${p(I)}`, re);
        },
        B,
        {
          label: p("canvas.none"),
          className: `small ${B}-none`,
          title: p("canvas.removeColor", { label: p(I).toLowerCase() }),
          disabled: !ee,
          onClear: () => {
            ve(`clear ${p(I)}`, ue());
          }
        }
      ), ee || (ae.title = p("canvas.noColor", { label: p(I).toLowerCase() })), le.append(Me, ae), e.append(le);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? of,
      !!o.fill,
      (I) => ({ op: "update", id: o.id, fill: I }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      V,
      !!o.stroke,
      (I) => go(`change ${p("properties.stroke")}`, o.id, (B) => ({ stroke: { width: z, ...Nr(B), color: I } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), u(
      "properties.strokeWidth",
      String(z),
      (I) => go(`change ${p("properties.strokeWidth")}`, o.id, (B) => ({ stroke: { color: V, ...Nr(B), width: Number(I) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), R === "rect" && u(
      "properties.cornerRadius",
      String(Lx(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (I, B) => {
      const K = mo.get(B);
      if (!K) return;
      const ee = document.createElement("span");
      ee.className = `control-error ${B}-note`, ee.textContent = K, I.append(ee);
    }, q = (I) => (B) => {
      mo.set(
        I,
        B instanceof Ne ? ys(B) : String(B)
      ), st();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const M = o.shape, E = R === "path" && typeof M.d == "string" ? M.d : "";
    Ee.push(_t(F, {
      id: "shape-path-d",
      label: () => p("canvas.pathData"),
      type: "textarea",
      value: E,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (I) => {
        const B = I.trim();
        B && (mo.delete("path-d"), ve("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: B }
        }, q("path-d")));
      }
    })), D(F, "path-d"), e.append(F);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const $ = (o.stroke?.dashArray ?? []).join(", ");
    Ee.push(_t(P, {
      id: "shape-dash",
      label: () => p("canvas.dashPattern"),
      type: "text",
      value: $,
      className: "shape-dash",
      placeholder: p("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (I) => {
        const B = I.trim();
        mo.delete("dash");
        const K = B ? B.split(",").map((ee) => Number(ee.trim())) : [];
        if (K.some((ee) => !Number.isFinite(ee) || ee <= 0)) {
          mo.set("dash", p("canvas.dashPositiveError")), st();
          return;
        }
        if (K.length > Kf) {
          mo.set("dash", p("canvas.dashMaxError", { count: Kf })), st();
          return;
        }
        go("change dash pattern", o.id, (ee) => ({
          stroke: { color: V, width: z, ...Nr(ee), dashArray: K.length ? K : null }
        }), q("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const H = (I, B, K, ee) => {
      const oe = o.stroke?.[K], ue = typeof oe == "string" ? oe : null, le = ue && !ee.includes(ue) ? [...ee, ue] : [...ee];
      f(I, B, ue ?? ee[0] ?? "", le.map((Me) => ({ value: Me, label: Me })), (Me) => {
        go(`change ${p(I).toLowerCase()}`, o.id, (ae) => ({
          stroke: { color: V, width: z, ...Nr(ae), [K]: Me }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), R === "line") {
      const I = (B, K, ee) => {
        const oe = M[ee], ue = typeof oe == "string" && oe !== "none" && !["arrow", "circle"].includes(oe) ? ["none", "arrow", "circle", oe] : ["none", "arrow", "circle"];
        f(
          B,
          K,
          typeof oe == "string" ? oe : "none",
          ue.map((le) => ({ value: le, label: le })),
          (le) => {
            ve(`change ${p(B).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [ee]: le
            });
          }
        );
      };
      I("properties.markerStart", "shape-marker-start", "markerStart"), I("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = pP(o), C = [...fP];
  w && !C.includes(w) && C.push(w), f("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (w ?? "none")) return;
    const V = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: ph(o) } : { shape: R };
    ve("change clip", { op: "update", id: o.id, clip: V });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(ph(o)),
    (R) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(R) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const k = (R, V, z, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ee.push(Vs(D, {
      id: V,
      label: () => p(R),
      checked: _,
      disabled: d !== null,
      className: V,
      onChange: (q) => {
        ve(p(R).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const N = o.blendMode ?? "normal", A = (R) => {
    ve("change blend mode", { op: "update", id: o.id, blendMode: R });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    N,
    sm.map((R) => ({ value: R, label: () => p(`blend.${R}`) })),
    A
  ), Ee.push($y(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: A
  })), KP(S.advancedInspector, o, d !== null), GP(S.advancedInspector, o, d !== null), YP(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ee.push(Vs(T, {
    id: "layer-visible",
    label: () => p("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      ve("show/hide", { op: "setVisible", id: o.id, visible: R });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ee.push(Vs(L, {
    id: "layer-locked",
    label: () => p("properties.locked"),
    checked: o.locked ?? !1,
    disabled: os(o, !0) !== null,
    onChange: (R) => {
      ve(R ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: R });
    }
  })), O.append(T, L), e.append(O);
}
function Uc(e) {
  const t = Bs.find((n) => n === e);
  return t ? p(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Nr(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function go(e, t, n, o) {
  ve(e, (r) => {
    const s = as(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function KP(e, t, n) {
  const o = t.effects ?? [], r = Br(e, "Effects"), s = (f) => {
    go("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: g }) => g).join() !== o.map(({ type: g }) => g).join()) throw new Ne("versionConflict", "edit not made", null);
      return { effects: f(m) };
    });
  };
  for (const [f, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Uc(h.type), Bs.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const y = _x(h);
    y.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${f}-${j.name}`;
      return Ee.push(_t(k, {
        id: N,
        label: () => `${Uc(h.type)} ${j.name === "degrees" ? p("effects.degrees") : h.type === "invert" && j.name === "amount" ? p("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = j.name;
        },
        onCommit: (A) => {
          const O = j.kind === "color" ? A.trim() : Number(A);
          typeof O == "number" && !Number.isFinite(O) || s((T) => T.map((L, R) => R === f ? { ...L, [j.name]: O } : L));
        }
      })), k;
    };
    if (y.length === 1 && y[0])
      m.append(x(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of y) {
        const N = document.createElement("label");
        N.className = "effect-field";
        const A = document.createElement("span");
        A.textContent = k.name, N.append(A, x(k)), j.append(N);
      }
      m.append(j);
    }
    const w = (j) => {
      s((k) => {
        const N = [...k], A = N[f], O = N[j];
        return !A || !O || (N[f] = O, N[j] = A), N;
      });
    }, C = (j, k, N, A, O) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ee.push(vt(T, {
        id: `effect-action-${t.id}-${f}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: N,
        disabled: A,
        onClick: O
      })), T;
    };
    m.append(
      C("small effect-up", p("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => w(f - 1)),
      C("small effect-down", p("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === o.length - 1, () => w(f + 1)),
      C("small effect-remove", p("effects.remove"), "ph-trash", n, () => s((j) => j.filter((k, N) => N !== f)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (f) => go("effects", t.id, (h) => ({ effects: [...h.effects ?? [], Bx(f)] }));
  let c = Bs[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(_t(d, {
    id: `effect-chooser-${t.id}`,
    label: () => p("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: Bs.map((f) => ({ value: f, label: () => Uc(f) })),
    onCommit: (f) => {
      c = f;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ee.push(vt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => p("effects.add"),
    disabled: n,
    onClick: () => {
      const f = S.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ee.push($y(r, { kind: "effects", disabled: n, choose: i }));
}
function GP(e, t, n) {
  const o = Br(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = p("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ee.push(vt(d, {
      id: `preset-apply-${++So}`,
      label: () => p("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        ve(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ee.push(vt(u, {
      id: `preset-remove-${++So}`,
      label: () => p("common.delete"),
      className: "small",
      onClick: () => {
        ve(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(u), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(vt(s, {
    id: `preset-save-${++So}`,
    label: () => p("presets.saveStyle"),
    onClick: () => {
      const a = oo("dialog", [t.id]);
      Pa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        ro(a, () => {
          ve(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: w0(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function YP(e, t) {
  const n = Br(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ee.push(vt(u, {
      id: `slot-edit-${++So}`,
      label: () => p("common.edit"),
      className: "small slot-edit",
      title: () => p("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => XP(c, i)
    })), c.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(vt(f, {
      id: `slot-remove-${++So}`,
      label: () => p("common.remove"),
      className: "small",
      onClick: () => {
        ve(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), c.append(f), n.append(c);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(_t(s, {
    id: `slot-kind-${++So}`,
    label: () => p("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(vt(a, {
    id: `slot-offer-${++So}`,
    label: () => p("slots.offer"),
    onClick: () => {
      const i = oo("dialog", [t.id]), c = r;
      Pa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        ro(i, () => {
          ve(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function XP(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++So;
  Ee.push(_t(n, {
    id: `slot-edit-name-${i}`,
    label: () => p("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(_t(o, {
    id: `slot-edit-kind-${i}`,
    label: () => p("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(_t(r, {
    id: `slot-edit-layer-${i}`,
    label: () => p("slots.layerId"),
    title: () => p("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    const u = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    if (!(d && !u)) {
      if (delete e.dataset.draft, Je = null, !d) {
        st();
        return;
      }
      ve(`update slot ${t.name}`, {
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
  Ee.push(vt(s, {
    id: `slot-edit-save-${i}`,
    label: () => p("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(vt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => p("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Fd = 0;
async function JP() {
  if (!b.project) return;
  const e = ++Fd, t = await $x(b.project);
  e === Fd && (bn = t, vr(), Ot(), Xi());
}
function Nb(e) {
  return b.document ? as(b.document).get(e.id) ?? e : e;
}
function Th(e, t) {
  const { x: n, y: o } = Nb(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function Rh(e, t) {
  const n = Nb(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function ZP(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const En = /* @__PURE__ */ new Set(), ln = /* @__PURE__ */ new Set(), ki = /* @__PURE__ */ new WeakMap();
function Rt(e) {
  let t = ki.get(e);
  return t || (t = structuredClone(e), um(t, wt(e)), ki.set(e, t), ki.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Tt.writing && e.preventDefault();
});
function is(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", wt(e) ?? String(Re(e))]]);
  const o = new Map(De(Pe(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: u, transform: f, visible: h, locked: m, protected: g, readOnly: y } = d.layer;
      if (i.push([u, f, h, m, g, y]), d === c) continue;
      const { clip: x, opacity: w, blendMode: C, effects: j } = d.layer;
      i.push(n ? [x, w, C, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function gr(e, t = null, n = !1) {
  if (!e || !b.document || !Ge(e)) return null;
  const o = Rt(b.document);
  return { target: e, ids: t, content: n, seen: is(o, { ids: t, content: n }), broken: !1, checked: o };
}
function Ss(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = is(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Pb() {
  return [...[...En].map(({ basis: e }) => e), ...ln, ...ts.commands().map(({ basis: e }) => e), la.held()?.basis, b.drag?.basis, Et?.basis].filter((e) => e != null);
}
function Tb(e, t) {
  if (e.id === t.id)
    for (const n of Pb()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = is(e, n), r = is(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Ht = /* @__PURE__ */ new Map();
let Po = null;
function oo(e, t = b.selection) {
  const n = Ht.get(e);
  n && ln.delete(n), Ht.delete(e);
  const o = gr(at(), [...t], !0);
  return o && (Ht.set(e, o), ln.add(o)), o;
}
function ro(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ge(e.target) ? Rt(b.document) : null, r = o && is(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : Ss(e, o)))))
    return al(e), $t("command", new Ne(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Po;
  Po = e;
  try {
    t();
  } finally {
    Po = a;
  }
  return !0;
}
function al(e) {
  if (e === Ht.get("dialog") || e === Ht.get("rename") || !b.document || !Ge(e.target)) return;
  Object.assign(e, { seen: is(Rt(b.document), e), broken: !1, checked: null });
  const t = Ht.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && al(t);
}
function rc() {
  const e = bt(), t = ts.held();
  t || (S.deleteLayer.disabled = e.length === 0 || e.some((s) => !xt(s)), S.groupLayers.disabled = e.length < 2 || e.some((s) => !xt(s)));
  const n = Ht.get("tools");
  if (!e.length) {
    n && ln.delete(n), Ht.delete("tools"), t || Yi.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Ge(n.target) ? n : oo("tools");
  t || Yi.set(dc(e, r), e.some((s) => !!s.protected));
}
function QP(e) {
  const t = Ht.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = dc(bt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Dr = null;
async function _d(e, t, n) {
  Dr = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Dr = null;
  }
}
function Aa(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Bd(e) {
  if (En.delete(e), e.dropped = !0, !Aa(e) || !e.basis) return;
  const t = new Map(b.document && Ge(e.target) ? De(Pe(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...En];
  for (const r of Pb()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && Bd(s));
  }
}
function bf(e) {
  const t = [...En].filter((o) => o.target.project === b.project && o.target.document === e.id && Aa(o));
  if (!t.length && !ki.has(e)) return !1;
  const n = new Map(De(Pe(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of De(Pe(Rt(e)))) {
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
function ls(e, t, n = BP(e, t)) {
  const o = { target: e, operations: t, layers: eT(t), basis: n, dropped: !1, started: ++_y, selection: b.selection, opened: Po };
  return En.add(o), b.document && Ge(e) && Aa(o) && bf(b.document) && pt(), o;
}
function eT(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function tT(e, t) {
  const n = En.has(e) && Aa(e);
  if (Bd(e), !b.document || !Ge(e.target) || (n && (Jt(), bf(b.document), Ot(), pt(), b.drag && (b.drag.previewActive = !1), zb()), st(), Jo(t) && !gm(t) && !(t instanceof Ne && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await Rb(e.target);
  } catch {
    return;
  }
  if (t instanceof wl) {
    t.pageRead = !0;
    for (const r of [...En])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !Ss(r.basis, o) && Bd(r);
  }
}
async function Rb(e) {
  const t = await ya(e.project, rt(e));
  return Ge(e) && hr(t), Rt(t);
}
async function nT(e, t, n = () => !0) {
  if (e.dropped) throw new Ne("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Rt(vP(o));
    const c = (d) => {
      if (!r) throw new Ne("editNotSentPage", "edit not sent", null);
      if (!Ss(r, d) || !n(d)) throw new Ne(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Ne && u.code === "versionConflict")) throw u;
        i = await Rb(o), c(i);
      }
  } catch (c) {
    throw await tT(e, c), c;
  }
  if (En.delete(e), a.created?.length && Ge(o) && oT(e) && (b.selection = Mb = a.created), !a.document) await _d(i, a, () => St());
  else if (Ge(o)) {
    const { document: c } = a;
    await _d(i, a, async () => hr(c));
  }
  return a;
}
let Mb = null;
function oT(e) {
  if (Bt.isOpen() || va() || Uo.isOpen() || b.editingText) return !1;
  if (b.selection === Mb) return !0;
  const t = new Set(De(b.document ? Pe(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function La(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Tt.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await nT(t, n, r);
      c = !0, (s || !ta || t.started > By) && (ta = !1, s ? s(d) : ye(p("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ne && d.code === "editDropped") && !i && $t(e, d), t.opened && al(t.opened);
      const f = Ht.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && al(f), a?.(d);
    },
    onSuperseded: () => {
      En.delete(t);
    }
  }), c;
}
function Mh(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: wt(Rt(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function rT(e) {
  const t = yN(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Tt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(p("runs.notSent"));
    const s = De(Pe(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || os(s)) throw new Error(p("runs.notSent"));
    const a = Rt(b.document), i = await lr(r.project, rt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await ya(r.project, rt(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(p("runs.notSent"));
    Qr.delete(Ql(r)), Tb(a, c), hr(c), ye(p("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : ($t("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ne && !gm(o.error) ? "refused" : "unknown", error: n ? p("runs.committed") : o.error instanceof Ne ? ys(o.error) : `${p("runs.failed")} ${String(o.error)}` });
}
function sT(e, t) {
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = as(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? My(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function ve(e, t, n, o = at(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await La(
    e,
    ls(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || sT(i, c) ? { version: Re(i), revision: wt(i) ?? void 0 } : lr(a.project, rt(a), c, Re(i), !1, wt(i));
    },
    { key: s || r ? null : ZP(t), onRefusal: n }
  );
}
async function aT(e, t) {
  await cn(e, t);
}
async function cn(e, t, n = at(), o, r) {
  !n || t.length === 0 || await La(
    e,
    ls(n, t, o),
    (s, a) => xm(s.project, rt(s), e, t, Re(a), wt(a)),
    { needs: r }
  );
}
function Ib(e) {
  const t = Zl(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Wc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Ad()) return;
  nr();
  const r = S.canvas, s = S.canvas.getBoundingClientRect();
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
    basis: gr(at(), t.map(({ layer: a }) => a.id)),
    generation: ++rf,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: jf() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Ib(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !iT(b.drag)) {
    jn !== null && Jt(), Vd(b.drag);
    const a = Wt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && Wt === a && Vd(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Qt();
  }
}
function iT(e) {
  return e.mode !== "move" || !b.document || na === null || jn !== Re(b.document) ? !1 : (e.adoptedDelta = na, e.previewActive = !0, ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function wf(e) {
  return !b.project || !b.document ? null : `${b.project}:${Mn}:${[...e].sort().join(",")}`;
}
function Ab() {
  const e = Wt;
  if (Wt = null, !!e) {
    e.baseUrl && !qo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !qo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) qo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function xf(e) {
  const t = wf(e);
  if (!t || !b.project || !b.document) return;
  if (Wt?.key === t) return Wt.pending;
  Ab();
  const n = b.project, o = Re(b.document), r = mr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return Wt = s, s.pending = Promise.all([
    Ii(Xo(n, o, r, { exclude: e, encode: "fast" })),
    Ii(Xo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (Wt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    Wt === s && (Wt = null);
  }), s.pending;
}
function Vd(e) {
  if (e.mode === "resize") {
    il(e);
    return;
  }
  const t = Wt;
  if (e.previewActive || t?.key !== wf(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), qo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, ic(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Jt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of qo) URL.revokeObjectURL(e);
  qo = [], jn = null, na = null, Ab();
}
function da(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function sc(e) {
  return !e.cancelled && e.generation === rf && Ge(e) && b.document !== null && e.basis !== null && Ss(e.basis, Rt(b.document));
}
function ua(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function nr() {
  const e = b.drag?.mode === "resize" ? b.drag : Et;
  e && (e.cancelled = !0, rf += 1, b.drag === e && (b.drag = null), Et = null, ua(e), Jt(), delete S.canvas.dataset.resizePreview, pt());
}
function Qt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return nr();
  e.cancelled = !0, b.drag = null, ua(e), e.adoptedDelta ? ic(e, 0, 0) : Jt(), pt();
}
function Lb(e, t, n) {
  const o = sE(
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
function Db(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Uv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function lT(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || da(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = bm(e.project, n.id, t.width).then((r) => {
    if (!sc(e) || e.measurement !== o || e.epoch !== o.epoch || da(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && ac(e));
  }).catch(() => {
  });
}
function Fs(e) {
  (e.previewActive || jn !== null || document.querySelector(".drag-preview-image")) && Jt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function il(e) {
  if (!b.document || e.cancelled || !sc(e)) return;
  const t = e.next, n = aE(b.document, e.ids), o = t ? Db(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((h) => {
    const m = Gu({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...En].some((u) => Ge(u.target) && Aa(u));
  if (!t || !n || r || !a || i) {
    Fs(e);
    return;
  }
  const c = Wt;
  if (!c || c.key !== wf(e.ids) || !c.baseUrl) {
    Fs(e), xf(e.ids).then(() => {
      b.drag === e && il(e);
    });
    return;
  }
  if (!c.items) {
    Fs(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await Ii(Xo(e.project, e.version, mr(), { only: [f.id], encode: "fast" })) });
        if (Wt !== c) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = u, b.drag === e && il(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const f = o.find(({ origin: h }) => h.id === u.id);
    return iE(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (d.some((u) => !u)) {
    Fs(e);
    return;
  }
  if (!e.previewActive) {
    const u = document.createElement("img");
    u.id = "drag-preview-base", u.className = "drag-preview-image", u.alt = "", u.src = c.baseUrl, u.style.objectFit = "contain", S.overlay.before(u);
    for (const f of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), qo = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function ac(e) {
  if (!sc(e)) {
    Sf(e);
    return;
  }
  const t = Lb(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Fs(e);
    return;
  }
  lT(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), il(e);
}
function ic(e, t, n) {
  if (e.mode === "resize") {
    ac(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function jf() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function $b(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Qt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, cs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Ob(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), cs(t), !0);
}
function Ob(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function cT() {
  const e = or(), t = js(), n = S.canvas.getBoundingClientRect(), o = jf(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function Ih(e) {
  const { snap: t, guides: n, margins: o } = ir();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = uf(b.document), s = cT(), a = `${Mn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: ky({ canvas: r, layers: Pe(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function Ah({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = ky({ canvas: n.canvas, layers: Pe(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => q1(o, r));
  };
}
function dT(e) {
  if (!b.document || !Ge(e)) return !1;
  const t = De(Pe(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? yf(t, r.parent) : null;
    if (!r || !s || !xt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Ib(n)), !0);
}
function Sf(e) {
  const t = e.cancelled || e.basis?.broken || !Ge(e);
  b.drag ? Qt() : nr(), !t && (Vy(), ye(p("status.layersChanged"), "error"));
}
function zb() {
  const e = b.drag ?? Et;
  if (!(!e || !b.document)) {
    if (!e.basis || !Ss(e.basis, Rt(b.document)) || !dT(e)) {
      Sf(e);
      return;
    }
    if (e.version = Re(b.document), e.snap = void 0, b.drag !== e) return ac(e);
    !e.previewActive && e.mode !== "resize" && xf(e.ids).then(() => {
      b.drag === e && Vd(e);
    }), e.moved && cs(e);
  }
}
let Is = { key: "", nodes: [] };
function Fb(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Is.key && Is.nodes.every((o) => o.isConnected))) {
    for (const o of Is.nodes) o.remove();
    Is = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = Hx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = ym(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...Is.nodes);
  }
}
function cs(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Ob(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= H1)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = jf(), { start: r } = e, s = (d, u, f, h) => o === r.scale ? (d - u - (f - h)) * o : (d - f) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = U1(e.box, a, i, Ih(e), Qp * o));
  else if (e.mode === "resize") {
    const d = Ih(e);
    d && ({ dx: a, dy: i, marks: e.marks } = W1(e.box, e.handle ?? "se", a, i, { ratio: da(e), centre: e.alt }, d, Qp * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, ic(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? K1(e.next, e.marks) : [];
  }
  Fb(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function _b(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(De(Pe(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && cs(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (cs(t, e), b.drag !== t)) return;
  if (Fb([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, ac(t), b.drag = null, Et = t, ua(t), await t.measurement?.pending, Et !== t) return;
    if (!sc(t)) {
      Sf(t);
      return;
    }
    if (t.invalid) {
      nr();
      return;
    }
    const s = Lb(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      nr();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Et = null, Jt(), pt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Db(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Et = null, !a.length) {
      Jt(), pt();
      return;
    }
    jn = t.previewActive ? t.version + 1 : null, na = null, await cn("resize selection", a, t, t.basis, Ah(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, ua(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : _b(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    jn === null && Jt();
    return;
  }
  jn = Re(b.document) + 1, na = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, cn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, Ah(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Qt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Qt();
}, !0);
window.addEventListener("blur", Qt);
function ds() {
  if (!b.document) return [];
  const e = De(Pe(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!kn().includes(t.id)) return [];
    const o = vf(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Lh(e = ds()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Zl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Bb(e = ds()) {
  return e.length === 0 ? null : Zl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function kf(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function or() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function uT() {
  const e = or();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Vb() {
  if (!b.document) return;
  Yi.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = js(), t = Yu(b.document.canvas, b.zoom ?? Ma(e)), n = or();
  Od = { width: n.width, height: n.height };
  const o = Zv(n, e, vb, window.devicePixelRatio || 1), r = sb(o, rb(t));
  hf = { insets: e, margins: r, pasteboard: o }, Qi = t.scale, Wo = t, tr = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, ab(t);
}
function fT() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Kc = null;
function pT() {
  const e = window.devicePixelRatio || 1;
  if (Kc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Kc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Kc;
}
function hT() {
  if (!b.document) return { x: 0, y: 0 };
  const e = js(), t = Yu(b.document.canvas, b.zoom ?? Ma(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Cf(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(tr.x - e.x), S.stageViewport.scrollTop = n(tr.y - e.y), Un = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, ws(!0);
}
function Da() {
  if (!b.document || !Un) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Un.left) < 0.75 && Math.abs(t - Un.top) < 0.75 ? !1 : (Un = { left: e, top: t }, b.pan = { x: tr.x - e, y: tr.y - t }, !0);
}
function Ef(e) {
  const t = e === null ? p("canvas.zoomFit") : `${fe(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function us() {
  b.document && (Ln(), Da(), Vb(), Cf(b.pan ?? hT()), Ef(b.zoom), S.zoomValue.title = b.zoom === null ? p("canvas.zoomFitPercent", { percent: fe(Math.round(Ma() * 100)) }) : p("canvas.zoomResetFit"), ws());
}
function lc() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), us(), so());
}
function Hb() {
  Jn !== 0 && window.cancelAnimationFrame(Jn), Jn = 0, Pt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(No), No = 0, Ra.clearWaiting(), Hn.clearWaiting(), zd = null, Un = null, hf = null, Wo = null, Dt.layout(null), yn();
}
function so() {
  window.clearTimeout(No), No = window.setTimeout(() => {
    No = 0, Ln(), $P(), ws(), yn();
  }, MP), yn();
}
function cc() {
  if (!b.document || S.canvas.hidden) return null;
  const e = Pt;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = or(), e.stale = !1;
    }
    return e;
  }
  const t = kf(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ia();
  return Pt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: or(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), Pt;
}
function qb(e) {
  const t = hf;
  if (!t || !b.document) return;
  const n = e.zoomed ? Yu(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = pT();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Zv(o, t.insets, vb, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = sb(r, rb(n)));
  const s = yE(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Ub() {
  Jn === 0 && (Jn = window.requestAnimationFrame(() => {
    Jn = 0, mT();
  }));
}
function mT() {
  const e = Pt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Ef(e.zoom), ws(!0));
}
function gT(e, t, n) {
  const o = cc();
  o && (Wb(o, o.zoom * e, t, n), Ub(), so());
}
function Wb(e, t, n, o) {
  const r = Bi(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), qb(e);
}
function vT(e, t) {
  const n = cc();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && SP(), n.x += e, n.y += t, qb(n), Ub(), so();
}
function Ln() {
  const e = Pt;
  e && (e.stale && cc(), Pt = null, Jn !== 0 && window.cancelAnimationFrame(Jn), Jn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Vb(), Cf(b.pan), Ef(b.zoom), S.zoomValue.title = b.zoom === null ? p("canvas.zoomFitPercent", { percent: fe(Math.round(Ma() * 100)) }) : p("canvas.zoomResetFit"), yn()));
}
function ks(e, t = uT()) {
  if (!b.document) return;
  if (Ln(), e === null) {
    b.zoom = null, b.pan = null, us(), so();
    return;
  }
  const n = cc();
  n ? (Wb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = Bi(n.zoom), Ln()) : (b.zoom = Bi(e), us()), so();
}
function rr(e) {
  const t = at();
  if (!b.document || !t) return;
  const n = De(Pe(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !xt(r)) return;
  const s = vf(n, o?.parent ?? null), a = gr(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = yT(t, r.id), c = ri.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", p("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = uP(r.color) ?? "#000000", S.overlay.append(u);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = p("status.textDraftOld"), f.style.left = u.style.left, f.style.top = u.style.top, u.setAttribute("aria-describedby", f.id), S.overlay.append(f));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, ln.add(a), u.focus(), u.select();
  let m = !1;
  const g = (y) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), f.remove(), h.editingText = null, ll = null, ln.delete(a), y === "leave" && d && x !== r.text) {
      ri.set(i, { text: x, from: c.from }), ye(p("status.textKept"), "error"), pt();
      return;
    }
    if (ri.delete(i), y === "discard" || x === r.text) return pt();
    ve("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = b.document && Ge(t) ? b.document : null, j = C && De(Pe(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(j?.type === "text" && j.text === x)) {
        if (C && !j) {
          ye(p("status.textLayerGone", { text: x }), "error");
          return;
        }
        ri.set(i, { text: x, from: r.text }), j?.type === "text" && !b.drag && !Et && !b.editingText && !Tt.size && rr(j.id), b.editingText?.id !== r.id ? ye(p("status.textKept"), "error") : w instanceof Ne && w.code === "versionConflict" && ye(p("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  ll = () => g("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), g("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let ll = null;
const ri = /* @__PURE__ */ new Map(), yT = (e, t) => `${e.project}
${e.document}
${t}`;
function $a(e) {
  let t = va() ? Ht.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ge(t.target) && De(Pe(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (jm(!1), t = void 0), !t) return $i(() => Dh(e, null));
  const o = Po;
  Po = t;
  try {
    $i(() => Dh(bt(), t));
  } finally {
    Po = o;
  }
}
function Dh(e, t) {
  for (const s of Gc) s();
  Gc = [];
  const n = ds(), o = Lh(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = _t(S.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !xt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const f = Number(u);
        Number.isFinite(f) && !ro(t, () => d(f)) && st();
      }
    }), d = (u) => {
      const f = ds(), h = Lh(f), m = bt();
      if (!h) return;
      const g = i === "rotation" ? m[0]?.transform.rotation ?? 0 : h[i];
      if (Math.round(g * 10) / 10 !== u)
        if (i === "x" || i === "y") {
          const y = i === "x" ? u - h.x : 0, x = i === "y" ? u - h.y : 0;
          cn("position selection", m.map((w) => ({ op: "move", id: w.id, dx: y, dy: x })));
        } else if (i === "rotation" && m[0])
          ve("rotate layer", { op: "rotate", id: m[0].id, degrees: u });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: C } } = m[0], j = Math.max(1, u);
            Qo("resize text box", async (k, N) => {
              const A = await bm(k.project, w, u).then((O) => Math.max(1, Math.ceil(O.height)), () => C);
              return xm(
                k.project,
                rt(k),
                "resize text box",
                [{ op: "resize", id: w, width: j, height: A }],
                Re(N),
                wt(N)
              );
            });
            return;
          }
          const y = {
            ...h,
            width: i === "width" ? Math.max(1, u) : h.width,
            height: i === "height" ? Math.max(1, u) : h.height
          }, x = [];
          for (const w of f) {
            const C = f.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? y.width : w.width,
              height: i === "height" ? y.height : w.height
            } : Uv(w, h, y), j = C.x - w.x, k = C.y - w.y;
            (j || k) && x.push({ op: "move", id: w.layer.id, dx: j, dy: k }), x.push({
              op: "resize",
              id: w.layer.id,
              width: C.width,
              height: C.height
            });
          }
          cn("resize selection", x);
        }
    };
    Gc.push(c);
  }
}
let Gc = [];
function ao(e) {
  const t = e ?? !va();
  if (jm(t), !t) return;
  oo("popover"), $a(bt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Kb = "assemblash-layer-clipboard-v1";
function cl() {
  if (!b.project || !b.document || kn().length === 0) return !1;
  const e = De(Pe(b.document)), t = new Set(kn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Kb, JSON.stringify({ project: b.project, layers: n })), ye(We("editor.copiedLayers", n.length)), n.length > 0;
}
function Gb() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Kb) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Yb() {
  const e = Gb();
  if (!e || !b.project) {
    ye(p("editor.nothingToPaste"), "error");
    return;
  }
  cn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function dl(e = "delete selection") {
  const t = bt();
  t.length === 0 || t.some((n) => !xt(n)) || cn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function si(e) {
  const t = kn()[0];
  if (!b.document || !t || kn().length !== 1) return;
  const n = (o) => {
    const r = De(Pe(o)), s = r.find(({ layer: f }) => f.id === t);
    if (!s || !xt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Pe(o), c = i.findIndex((f) => f.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !En.size && !n(b.document) || ve(`send ${e}`, n);
}
function fa(e, t) {
  Bt.open(dc(bt(), oo("menu")), e, t);
}
function dc(e, t) {
  const n = e.length > 0 && e.every(xt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, f = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      ro(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => rr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    cl() && dl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    cl();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Yb, !Gb(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    cn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => dl(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => si("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => si("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => si("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => si("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ve("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ve("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ve(i ? "unlock layer" : "lock layer", c[0]) : c.length && cn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => os(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && ve(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Oo("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Pr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Pr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Pr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Pr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Pr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Pr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    ve("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    ve("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Pr(e) {
  if (!b.document) return;
  const t = bt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ve("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Bb(ds());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ve("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function ul(e) {
  Qt(), qe("open", () => Fa(e), "read");
}
const Oa = /* @__PURE__ */ new Map();
let Xb = [];
function uc(e) {
  return e.record.state.document?.name ?? Oa.get(e.id) ?? e.id;
}
const Jb = Q("project-tabs-root"), Go = new zy(Jb, () => !Tt.active && Wy()), bT = _1({
  images: Go,
  activate: (e) => {
    ce.active?.id !== e && (Qt(), qe("switch tab", () => Fa(e), "read"));
  },
  close: (e) => {
    Qt(), qe("close tab", () => xT(e));
  },
  move: (e, t) => {
    ce.move(e, t) && (pn(), Qn());
  }
}, Jb);
function pn() {
  bT.setTabs(ce.all.map((e) => ({
    id: e.id,
    name: uc(e),
    active: e === ce.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ce.active === null));
}
async function wT(e) {
  const n = (await Qx(e)).pages.map((s) => s.project), o = M1(n, ce.all.map((s) => s.id));
  if (o.kind === "empty") {
    ye(p("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ye(p("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await du(s, cr(s))]);
  } catch (s) {
    for (const [a] of r) await vm(a).catch(() => !1);
    throw s;
  }
  za();
  for (const [s, a] of r) {
    const { entry: i } = ce.open(s, () => nf(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ce.arrange(o.order), ce.setGroup(e, o.pages), await fs(ce.find(o.pages[0])), Qn(), ye(p("pageSets.opened", { set: e, count: o.pages.length }));
}
let Hd = Promise.resolve();
function Zb(e) {
  e.layerQuery = oa, e.historySnapshot = bn, e.activeDock = es, e.addSection = S.addPanel.classList.contains("collapsed") ? null : ha, e.templateDraft = to.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, At?.keep();
}
Tn.configure({
  status: lf,
  discard: jy,
  canSave: E1,
  failedWrites: () => Td,
  async save(e, t) {
    const n = await Tt.outcome("save tabs", async () => {
      if (Td !== t || b.drag || Et || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Qr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Ln(), Da(), ce.active && Zb(ce.active.record);
      const o = Qb();
      await Hd, await mm(o);
      const r = Zu(await am());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      C1({
        identity: e,
        active: o.active,
        home: !ce.active,
        runs: [...Qr.values()],
        tabs: ce.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: u, pan: f } = c.state, h = c.templateDraft, m = c.state.document.id;
          return {
            id: s,
            document: m,
            changed: a,
            group: i,
            selection: d,
            zoom: u,
            pan: f,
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
function Qb() {
  const e = ce.serialize();
  return e.active === null && Zt !== null && ce.has(Zt) && (e.active = Zt), e;
}
function Qn() {
  const e = Qb();
  Hd = Hd.then(() => mm(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function za() {
  ec.close(), OT(), ll?.();
  const e = ce.active;
  if (!e) return;
  const t = e.record;
  Qt(), no.cancel(), Ln(), Da(), Hb(), Zb(t), b.drag = null, Bt.close(), ao(!1), Jt(), ew(), xi++, $d++, Fd++, mo.clear();
}
function ew() {
  tl(null), Si = null, delete S.canvasImage.dataset.previewName, el = null, Zn = null, ss();
}
function Yo(e) {
  e?.id !== b.project && qn.close(), ce.activate(e?.id ?? null), e && (iu(e.id), Sn.snapshot().visible && (Sn.hide(), ha === "add-fonts-section" && Dn()), S.canvasEmpty.hidden = !0), Zt = null;
  const t = e?.record;
  if (b = t?.state ?? tf(null), vd(null), Py(b.document), pm(b.project, b.document), oa = t?.layerQuery ?? "", bn = t?.historySnapshot ?? null, es = t?.activeDock ?? "layers", t && !$h) {
    $h = !0;
    const n = Ls("view");
    if ((n === "history" || n === "activity" || n === "properties") && (es = n), !dn()) {
      const o = Ls("drawer");
      o === "closed" ? t.addSection = null : o && pa.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Ls("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(pc())), Ud = Ls("panels") === "hidden";
  }
  if (vr(), $o.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Dn();
    else if (t.addSection !== ha || S.addPanel.classList.contains("collapsed")) {
      const n = pa.find(([o]) => o === t.addSection);
      n && Cs(n[0], n[2]);
    }
  }
  pn();
}
async function Fa(e) {
  const t = ce.active, n = Zt;
  if (e && !ce.has(e) && !Rf()) return;
  if (t && t.id === e) {
    b.selection = [], Jt(), await qd();
    return;
  }
  if (za(), e === null) {
    Yo(null), qr(), Qn();
    return;
  }
  const o = ce.find(e);
  if (o) {
    await fs(o), Qn();
    return;
  }
  const { entry: r } = ce.open(e, () => nf(e));
  try {
    Yo(r), await qd();
  } catch (s) {
    throw ce.close(r.id), Yo(null), Zt = n, t && ce.has(t.id) ? await fs(t).catch(() => qr()) : qr(), s;
  }
  pn(), Qn();
}
async function fs(e) {
  Yo(e);
  const t = e.record;
  if (!b.document) {
    await qd(t.templateDraft);
    return;
  }
  try {
    await St();
  } catch (n) {
    throw hr(b.document), n;
  }
  await to.projectChanged(t.templateDraft), t.addSection === "add-template-section" && hc(t.templateOpen), fc(), pn(), ye(p("projects.opened", { name: uc(e) }));
}
async function xT(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = uc(t), o = ce.active === t;
  o && za();
  const { next: r } = ce.close(e);
  Zt === e && (Zt = ce.all[0]?.id ?? null), Go.forget(e), pn();
  const s = lu(e);
  o && await bb(), await s, df(e), await vm(e), o && (r ? await fs(r) : (Yo(null), qr())), Qn(), ye(p("tabs.closed", { name: n }));
}
async function jT(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = ce.active === t;
  n && za();
  const { next: o } = ce.close(e);
  Zt === e && (Zt = ce.all[0]?.id ?? null), Go.forget(e), lu(e), df(e), xl(e, null), n && (o ? await fs(o) : (Yo(null), qr())), pn(), Qn();
}
async function ST(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Zu(t);
  for (const s of o.projects)
    if (!(ce.has(s) || e && e.size <= yo && !e.has(s)))
      try {
        const a = await du(s, await tc(s));
        ba(s, rt({ project: s, document: a.id }));
        const { entry: i } = ce.open(s, () => nf(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : Bi(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: Ed().key })), Qr.set(Ql(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ce.size === 0) return;
  const r = ce.find(o.active) ?? ce.all[0];
  try {
    await fs(r);
  } catch (s) {
    $t("open", s);
  }
  pn(), Qn();
}
function fc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function qd(e = null) {
  try {
    await St();
  } catch (t) {
    const n = t instanceof Ne ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ne) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = Oa.get(b.project) ?? b.project;
    if (!window.confirm(p("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Ox(b.project, o), await St(), ye(p("projects.recovered"));
  }
  if (await to.projectChanged(e), fc(), pn(), ye(p("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await zx(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ye(
          p("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
S.reload.addEventListener("click", () => {
  qe("reload", async () => {
    await St(), ye(p("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  $o.setOpen(!1), Jy.open();
});
let Zt = null;
async function tw() {
  const e = ce.active;
  e && (za(), Yo(null), Zt = e.id, qr());
}
function Nf() {
  if (!ce.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Qt(), qe("home", tw, "read");
}
S.home.addEventListener("click", Nf);
Q("home-logo").addEventListener("click", Nf);
S.agents.addEventListener("click", () => {
  Id.open();
});
const pa = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function nw(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ha = "add-text-section", $h = !1, Ud = !1;
function dn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function pc() {
  return dn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function On(e) {
  e && Lo(!1, !1), dn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && hs("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(pc()));
}
function Vr() {
  return S.workspace.classList.contains("panels-hidden");
}
function Lo(e, t = !0) {
  if (e === Vr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && hs("panels", e ? "hidden" : "shown"), jx(e), e && (ao(!1), o.classList.contains("open") && (to.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ye(e ? p("panels.hiddenStatus", { keys: cm("panels.toggle") }) : p("panels.shownStatus"));
}
let Us = null;
function Cs(e = "add-text-section", t = S.addText) {
  Lo(!1, !1), ha = e, b.project && !dn() && hs("drawer", e), ns.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? Us = n : (S.addPanel.classList.contains("collapsed") || !Us) && (Us = t), S.addPanel.classList.remove("collapsed"), dn() && On(!1);
  const o = pa.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = p(o);
  for (const [r] of pa) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  hc(e === "add-template-section"), S.addPanel.scrollTop = 0, nw(t);
}
function hc(e = !0) {
  const t = e && to.isVisible();
  to.setOpen(t), S.openTemplates.hidden = t;
}
function Dn() {
  b.project && !dn() && hs("drawer", "closed"), ns.setVisible(!1), S.addPanel.classList.add("collapsed"), nw(S.selectTool);
}
function kT() {
  const e = Us;
  Dn(), Us = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Dn);
S.addText.addEventListener("click", () => Cs("add-text-section", S.addText));
S.addShape.addEventListener("click", () => Cs("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => Cs("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => Cs("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  qe("fonts", () => sr(), "read");
});
async function sr(e = !1) {
  Cs("add-fonts-section", S.addFonts), await ns.reload(), e && ns.focusInstall();
}
async function CT(e) {
  try {
    return ((await Zh()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Pf extends Error {
}
async function ET(e) {
  const t = at();
  t && await La(`add ${e}`, ls(t, []), (n, o) => NT(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ye(p("editor.addedText", { preset: p(o) }));
      const [r] = n ?? [];
      r && b.selection.join() === r && rr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof Pf && sr(!0).catch((o) => $t("fonts", o));
    }
  });
}
async function NT(e, t, n) {
  const o = await e0(), r = (e === "caption" ? await CT(o) : void 0) ?? o[0];
  if (!r) throw new Pf();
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
  return lr(
    t.project,
    rt(t),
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
    wt(n)
  );
}
async function PT(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: qy, width: Uy } } : { fill: of }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return lr(
    t.project,
    rt(t),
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
    wt(n)
  );
}
async function TT(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return lr(
    t.project,
    rt(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: of
    },
    Re(n),
    !1,
    wt(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = at();
  o && ET(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    Qo(
      `add ${s}`,
      (i, c) => PT(s, i, c),
      r,
      () => ye(p("editor.addedShape", { kind: p(a) }))
    );
  }
  s === "path" && r && Pa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    Qo("add path", (i, c) => TT(a, i, c), r, () => ye(p("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => ow("undo"));
S.redo.addEventListener("click", () => ow("redo"));
let Oh = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Oh = t : (t || Oh) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function ow(e) {
  if (qn.isOpen() || !b.project) return;
  const t = Tt.lastWrite, n = qn.count(), o = [...ji].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  ji.add(s), Xi(), xs(e, async (a) => {
    t?.failed || qn.count() !== n || r && !r.done || (await RT(a, e), s.done = qn.count() === n);
  }, !0, !0).finally(() => {
    ji.delete(s), Xi();
  });
}
async function RT(e, t) {
  const n = Vt.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await sw(e, t, r.take);
      } catch (a) {
        if (!rw(a)) throw a;
      }
    const s = await Wd(e);
    if (!n?.find(s)) return Kd(e, t, s);
  }
  Kd(e, t, await Wd(e));
}
function rw(e) {
  return e instanceof Ne && e.code === "historyStepChanged";
}
async function Wd(e) {
  const t = await t0(e);
  if (!t || t.undoStep === void 0) throw new Ne("editorTooOld", "no steps", null);
  return t;
}
function Kd(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    Vt.get(e)?.none(t), ye(p(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  sf.close(), qn.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: zE(r),
      page: r.pageId === void 0 ? p("steps.pageList") : s < 0 ? p("steps.otherPage") : p("pages.pageName", { index: s + 1 }),
      by: Vt.get(e)?.isOwn(r.transaction) ? p("activity.you") : FE(r)
    }),
    confirm: () => {
      xs(t, async (a) => {
        if (a === e)
          try {
            await sw(e, t, r.transaction);
          } catch (i) {
            if (!rw(i)) throw i;
            Kd(e, t, await Wd(e), !0);
          }
      }, !0, !0);
    }
  }), qe("follow", () => St(), "background");
}
async function sw(e, t, n) {
  const o = Eo(), r = er(), s = b.document && Rt(b.document), a = await n0(e, t, n);
  if (await tc(e), b.project !== e) return;
  const i = lt.get(e)?.root, c = i && r ? o0(i, o, Eo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    ub(e, o, Eo()), await St(c.page), ye(p(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ye(p(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await pf(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await _d(d ? s : null, a, () => St());
  }
}
S.exportButton.addEventListener("click", () => ec.open());
r0((e, t) => Gd(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), at);
s0(MT);
function MT(e) {
  Qo(
    "add asset",
    (t, n) => aw(t, n, e, wt(n)),
    void 0,
    (t) => ye(p("uploads.addedVersion", { name: x0(e), version: t.version }))
  );
}
function aw(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = rE(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return lr(e.project, rt(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Re(t), !1, o);
}
async function iw(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await nu(e.project, rt(e), n);
  if (!s || !a) throw new Ne("editorTooOld", "no revision", null);
  if (r !== Re(t) || s !== wt(t)) throw new Ne("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function lw(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ge(t) && !Ss(n, Rt(b.document)));
    let c = n ? null : ls(t, []);
    if (n && !ro(n, () => {
      c = ls(t, []);
    })) return a(new Error(p(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    La(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? p("status.dialogOld") : d instanceof Ne ? d.code === "malformedRequest" ? d.message : ys(d) : d instanceof wl ? Yy(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Q("open-generated").addEventListener("click", () => {
  const e = at();
  if (!e) {
    ye(p("generated.needsProject"), "error");
    return;
  }
  Ky.insert((t) => lw("insert generated layer", e, null, async (n, o) => {
    const r = await a0(n.project, rt(n), t, Re(o), wt(o));
    return { ...r, created: [r.layer] };
  }, (n) => ye(p("generated.addedVersion", { version: n.version }))));
});
function Gd(e, t, n, o = at()) {
  e && Qo(t === "svg" ? "add vector" : "add image", async (r, s) => {
    S.uploadFeedback.textContent = p("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await iw(r, s, e);
    return aw(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    ye(p("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    S.uploadFeedback.textContent = p(r ? "uploads.added" : "uploads.failed", { name: e.name });
  });
}
for (const e of ["dragenter", "dragover"])
  S.stageViewport.addEventListener(e, (t) => t.preventDefault());
S.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !b.document) return;
  const n = S.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Gd(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Gd(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Oo(e) {
  es = e, b.project && hs("view", e), Ot();
}
S.historyShortcut.addEventListener("click", () => Oo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !pc();
  On(e), e && (dn() && Dn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Dn(), to.setOpen(!1), dn() && On(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => ao(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = Ht.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || ro(t, () => IT(e)) || $a(bt());
});
function IT(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && kn().length > 0 && b.document) {
    const a = ds(), i = Bb(a);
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
    const u = [], f = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const m of bt())
      u.push({ op: "move", id: m.id, dx: f - i.x, dy: h - i.y });
    ao(!1), aT(`place layer ${t.title.toLowerCase()}`, u);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || kn().length === 0) return;
  const r = [...kn()];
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
  s && (ao(!1), ve("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  va() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && ao(!1), Bt.isOpen() && !S.contextMenu.contains(t) && Bt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!to.isVisible()) {
    ye(p("editor.noSlotsHint")), Dn(), Oo("properties"), On(!0);
    return;
  }
  hc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => hc(!1));
S.zoomOut.addEventListener("click", () => ks(Ia() / 1.2));
S.zoomIn.addEventListener("click", () => ks(Ia() * 1.2));
S.zoomValue.addEventListener("click", () => ks(null));
S.zoom100.addEventListener("click", () => ks(1));
S.zoomFit.addEventListener("click", () => ks(null));
S.panelsToggle.addEventListener("click", () => Lo(!Vr()));
S.editCanvas.addEventListener("click", () => {
  Bt.close(), b.selection = [], Ot(), pt(), st(), Oo("properties"), Lo(!1, !1), On(!0);
});
function cw(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || no.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  gT(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", cw, { passive: !1 });
Q("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) cw(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !Da() || (Pt && (Pt.stale = !0), so(), Pt || ws(!0));
}, { passive: !0 });
function dw() {
  S.structure.classList.remove("mobile-open"), dn() && (ns.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(pc()));
}
const AT = new MutationObserver(lc);
for (const e of [S.workspace, S.addPanel, S.structure])
  AT.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Yc = S.statusChromeRoot.querySelector(".notice-stack");
Yc && new ResizeObserver(() => {
  const e = Yc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), lc();
}).observe(Yc);
window.addEventListener("resize", () => {
  lc(), dw();
});
const LT = new ResizeObserver(lc);
LT.observe(S.stageViewport);
dw();
let ps = !1, $r = null, Tf = !1, uw = !1, Hr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Tf = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Tf = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  uw = Tf;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (Hr = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  Hr = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function DT() {
  if (!Hr) return !1;
  const e = document.elementFromPoint(Hr.x, Hr.y);
  return e !== null && S.stageViewport.contains(e);
}
function $T(e) {
  e.pointerType !== "touch" && (Hr = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (fl(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  $b(e) || e.code === "Space" && (ps && e.preventDefault(), ps = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  ps = !1, S.stageViewport.classList.remove("pan-ready"), $r?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if ($T(e), e.button !== 1 && !(ps && e.button === 0)) {
    Ln();
    return;
  }
  e.preventDefault(), e.stopPropagation(), $r?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (vT(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), $r === o && ($r = null), Pt && (Ln(), so());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  $r = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const OT = lE(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !Et && !no.active && !b.editingText && !ps && !$r && !Bt.isOpen() && !va()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Ot(), st(), pt());
  }
), zT = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', fw = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function FT() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function _T(e) {
  if (!b.document || S.canvas.hidden || b.editingText || yt.isOpen() || Bt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : fl(t) || t.closest(fw) ? !1 : t === S.canvas || !uw && DT() ? !0 : S.stageViewport.contains(t) && !t.closest(zT);
}
function fl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function pw() {
  if (b.drag || Et || b.editingText || yt.isOpen() || Uo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const f = rm.find((h) => h.label === a);
    e.push({
      id: a,
      label: p(a),
      group: p(d),
      icon: i,
      run: c,
      keywords: u,
      hint: f ? cm(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", Uo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    qe("fonts", () => sr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Nf), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${p("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", sf.open, void 0, `${a} grid columns layout ${p("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of i0)
      t(c, d, () => yl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        dn() && Dn(), On(!0), Oo(i);
      });
    for (const [, i, c] of pa)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of dc(bt(), oo("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: p("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => ks(i / 100)
      });
  }
  for (const a of ce.all)
    e.push({
      id: `tab-${a.id}`,
      group: p("commands.open"),
      label: uc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ce.active && ul(a.id);
      }
    });
  for (const a of Xb) {
    const i = a.name || a.id;
    ce.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: p("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => ul(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: p("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Mf(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of De(Pe(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: p("layers.tab"),
        icon: "ph-stack",
        label: bw(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && ww(i.id);
        }
      });
  const o = cf(), r = o?.type === "text" && xt(o), s = Ht.get("palette") ?? null;
  for (const a of xo.families)
    e.push({
      id: `font-${a}`,
      group: p(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && ro(s, () => {
          ve("change font", { op: "update", id: o.id, fontFamily: a });
        }) : qe("fonts", async () => {
          await sr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Bt.close(), ao(!1), Uo.open(e);
}
Q("command-palette").addEventListener("click", pw);
window.addEventListener("keydown", (e) => {
  if (Uo.isOpen() || Tn.busy() || e.isComposing || e.defaultPrevented) return;
  if (no.active) {
    e.preventDefault(), e.key === "Escape" && no.cancel();
    return;
  }
  if (b.drag) {
    $b(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && FT()) return;
  const t = (h) => Uf(h, e).length > 0, n = e.target instanceof Element && e.target.closest(fw);
  if (!n && !yt.isOpen() && !b.editingText && !b.drag && !Et && (t("commands") || t("shortcuts") && !fl(e.target))) {
    e.preventDefault(), t("commands") ? pw() : Uo.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !yt.isOpen() && !Bt.isOpen()) return;
  if (e.key === "Escape" && Et) {
    e.preventDefault(), nr();
    return;
  }
  const o = Uf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Lo(!Vr());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && Js(e.target, ca()) !== null && !e.target.closest("form, .slot-row") || oc(e.target) && e.target !== Je, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && S.structure.contains(e.target) && !S.canvas.hidden) {
    e.preventDefault(), S.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (fl(e.target) && !a || HP.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !yt.isOpen() && !Bt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Lo(!Vr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!_T(e.target)) return;
    ps = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), yl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), cl();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), bt().every(xt) && cl() && dl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Yb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = bt();
    h.length && h.every(xt) && cn("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = bt();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && ve("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(xt) && ve("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = S.canvas.getBoundingClientRect();
    fa(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Bt.isOpen()) {
      Bt.close(), S.canvas.focus();
      return;
    }
    if (yt.isOpen()) {
      yt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !Vr()) {
      e.preventDefault(), kT();
      return;
    }
    b.selection = [], Bt.close(), ao(!1), Ot(), pt(), st();
    return;
  }
  const i = cf(), c = bt();
  if (t("edit") && i?.type === "text" && xt(i)) {
    e.preventDefault(), rr(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !xt(h))) return;
  if (t("delete")) {
    e.preventDefault(), dl();
    return;
  }
  const d = e.shiftKey ? 10 : 1, f = {
    ArrowLeft: [-d, 0],
    ArrowRight: [d, 0],
    ArrowUp: [0, -d],
    ArrowDown: [0, d]
  }[e.key];
  if (f && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const h = _b(c.map((g) => g.id)), m = at();
    cn("nudge selection", h.map((g) => ({ op: "move", id: g, dx: f[0], dy: f[1] })), m, gr(m, h));
  }
});
function qr() {
  Qt(), Lo(!1, !1), au(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Hb(), fT(), ew(), ha === "add-fonts-section" && Dn(), to.setOpen(!1), S.canvasEmpty.hidden = !1, Sn.show(), fc(), Lr(S.undo, !1), Lr(S.redo, !1), S.version.textContent = "–", Ot(), pt(), st();
}
function Rf() {
  return ce.size < Zr ? !0 : (ye(p("home.tabLimit", { max: Zr }), "error"), !1);
}
async function hw(e) {
  try {
    return await mc(e), !0;
  } catch (t) {
    const n = t instanceof Ne ? ys(t) : String(t);
    return ye(p("home.createdClosed", { id: e, error: n }), "error"), Sn.refresh(), !1;
  }
}
async function mw(e, t) {
  try {
    await Promise.all([Hs.pause(e), Go.pause(e), lu(e), bb()]);
    const n = await t();
    return Hs.forget(e), Go.forget(e), Sn.forget(e), Oa.delete(e), n;
  } catch (n) {
    throw iu(e), Hs.resume(e), Go.resume(e), n;
  }
}
function gw(e, t) {
  Pa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    qe("rename project", async () => {
      const o = await mw(e, () => l0(e, n));
      ye(p("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ce.find(e);
      r && ce.rename(e, o.project) && (r.record.state.project = o.project, NP(e, o.project), df(e), xl(e, null), Zt === e && (Zt = o.project), iu(o.project), Qn()), await mc(), r && ce.active === r && ($o.setCurrentProject(o.project), await St()), pn();
    });
  });
}
let Xc = null;
function Mf(e, t) {
  Xc?.stop();
  const n = Xc = Tt.watchEdits(e);
  Pa("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    Xc = null, qe("copy project", async () => {
      if (n.refused) throw new af(p("projects.notDuplicated", { reason: Xy(n.refused.error) }));
      if (!Rf()) return;
      const r = await c0(e, o);
      await hw(r.id) && ye(p("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function vw(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = p("projects.deleteConfirm", { name: n });
  window.confirm(o) && qe("delete project", async () => {
    await mw(e, () => d0(e)), await jT(e), ye(p("projects.deleted", { name: n })), await mc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (yt.isOpen() && yt.close(), gw(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (yt.isOpen() && yt.close(), Mf(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (yt.isOpen() && yt.close(), vw(e, b.document?.name ?? null));
});
function pl(e = yo + 1) {
  return bl("", e, { sort: "modified" });
}
async function yw() {
  try {
    $o.setPageSets(await Fx());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function mc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? bl(n) : pl());
  If(o.projects, n, o.unreadable), t || (yw(), e ? await Fa(e) : await Sn.refresh(n ? void 0 : o));
}
function If(e, t, n = []) {
  xw = ef({ projects: [...e], unreadable: [...n] }), t || (Xb = e);
  for (const o of e) o.name && Oa.set(o.id, o.name);
  $o.setProjects(e, t, b.project, n);
}
let hl = [], Wn = [], _a = !1, Ci = 0, Ei = !1;
function bw(e, t) {
  if (e.name) return e.name;
  const n = ou(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${p(o)} ${fe(t + 1)}`;
}
function zh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of De(Pe(e)).entries())
    t.set(o.id, bw(o, n));
  return t;
}
function vr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ce.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, zh(r)), t.get(r);
  }
  Ix({
    agents: hl,
    polling: _a,
    workspace: vC(Wn, Oa, e ? void 0 : n),
    project: e && b.project ? yC(Wn, b.project, e.id, bn, zh(e)) : []
  });
}
function Yd(e) {
  hl = e, nd(e.length);
}
async function Fh(e) {
  return b.project !== e.project && await Fa(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ye(p("activity.layerMissing"), "error"), !1) : !0;
}
function ww(e) {
  const t = b.document && u0(b.document, e);
  if (!t) {
    ye(p("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], pt(), st(), Ot(), dn() && On(!1), Ln();
  const n = Ia(), o = js();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Cf(b.pan), so(), S.canvas.focus({ preventScroll: !0 });
}
gx({
  open() {
    if (!b.project) {
      p0();
      return;
    }
    dn() && Dn(), On(!0), Oo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    qe("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Fh(e) || ww(e.layerId);
    }, "read");
  },
  undo(e) {
    qe("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Fh(e)) throw new af(ed() === "error" ? td() : p("activity.layerMissing"));
        try {
          const t = await f0(e.project, e.transaction, e.version);
          ye(p("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof Ne && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await St(), Af(), new Ne("agentStepChanged", "step not undone", null)) : t;
        }
        await St();
      }
    }, "write", e.project);
  }
});
async function Af() {
  const e = ++Ci, t = Wn, n = hl;
  try {
    const o = await h0();
    if (e !== Ci || o.type !== "snapshot") return;
    n === hl && Yd(o.agents);
    const r = Wn;
    Wn = gC(o.activity, t, r);
    for (const { id: s, record: a } of ce.all) {
      const i = Wn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Kn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    vr();
  } catch {
    e === Ci && _a && jw();
  }
}
function BT(e) {
  switch (e.type) {
    case "agents":
      Yd(e.agents), v0(e.agents);
      return;
    case "snapshot":
      Ci++, Yd(e.agents), Wn = e.activity.slice().reverse(), Kn(Ei), Ei && qs(), Ei = !0;
      break;
    case "project": {
      const t = e.activity;
      Wn = mC(Wn, t);
      const n = b.project === t.project && To();
      if (Kn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && qs(), n) return;
      break;
    }
    case "assets":
      Kn(!1, e);
      break;
    case "workspace":
      qs(), Af(), Kn(!0);
      return;
  }
  vr();
}
let xw = "", _h = !0;
async function jw() {
  if (_h)
    try {
      const { count: e } = await m0();
      (!Ei || _a) && nd(e);
    } catch (e) {
      e instanceof Ne && e.code.startsWith("http4") && (_h = !1, nd(null));
    }
}
let Je = null;
function VT(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || VT(e.target) && (Je = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Je && !(oc(Je) && Je.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Je = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Je && (Je = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Je || !oc(Je) || Je instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Je = null);
}, !0);
function HT() {
  return Je !== document.activeElement && (Je = null), document.activeElement?.closest("[data-draft]") ? !0 : Je instanceof HTMLInputElement && Je.type === "number" && At?.form.contains(Je) || Je instanceof Element && Je.closest("#guides-panel") ? !1 : Je !== null;
}
function Sw() {
  return document.visibilityState === "visible" && !Tn.busy() && !Uo.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Et && !Pt && !b.editingText && !HT() && ra() && !document.body.classList.contains("stopped");
}
function To() {
  return !Md && Sw();
}
const Gt = /* @__PURE__ */ new Map();
let Ba = !1, Xd = 0, Jd, Zd = !1, As = 0;
function Kn(e, t) {
  if (ra()) {
    if (e)
      for (const { id: n, record: o } of ce.all) {
        const r = o.state.document;
        r && !Gt.has(n) && Gt.set(n, { project: n, documentId: r.id });
      }
    t && ce.has(t.project) && Gt.set(t.project, t), (!t || t.project !== b.project) && (Ba = !0, Xd++), gc();
  }
}
function gc(e = 0) {
  Zd || document.visibilityState !== "visible" || !ra() || !Ba && !Gt.size || (window.clearTimeout(Jd), !e && To() ? WT() : Jd = window.setTimeout(() => gc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Kn(!1) : gc(), b.project && document.visibilityState === "visible" && qs();
});
async function qT(e) {
  const { project: t, documentId: n, edit: o } = e, r = ce.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ce.active, i = a ? bn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const c = await Tt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await ya(t, rt({ project: t, document: n }));
    if (ce.find(t) !== r || d.id !== n) return;
    if (!Sw() || Tt.size) {
      Gt.get(t) === e && Gt.set(t, { ...e });
      return;
    }
    const u = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const f of [s, Rt(s)]) um(f, wt(d));
    if (r === ce.active)
      u ? gb() : hr(d), o?.actor.kind === "agent" && o.version === Re(d) && Sx([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const f = r.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set(De(Pe(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, ce.markChanged(t), b.project || vr(), pn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ne && d.code === "noSuchProject") {
      Ba = !0;
      return;
    }
    if (d instanceof Ne && d.code === "noSuchPage") {
      r === ce.active && bs(t);
      return;
    }
    throw d;
  }
}
async function UT() {
  const e = Xd, t = S.search.value.trim(), n = await pl();
  if (!To()) return;
  if (Sn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await bl(t) : n;
    if (!To() || t !== S.search.value.trim()) return;
    ef(s) !== xw && If(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = yo + 1;
  for (; o.length === r && ce.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await pl(r)).projects, !To()) return;
  for (const { id: s, record: a } of ce.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !Gt.has(s) && Gt.set(s, { project: s, documentId: i.id });
  }
  e === Xd && (Ba = !1);
}
async function WT() {
  Zd = !0;
  try {
    const e = b.project && Gt.get(b.project), t = [...Gt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!To()) break;
      Gt.get(n.project) === n && (await qT(n), Gt.get(n.project) === n && To() && Gt.delete(n.project));
    }
    Ba && To() && await UT(), As = 0;
  } catch {
    As = Math.min(5e3, As ? As * 2 : 300);
  } finally {
    Zd = !1, gc(As);
  }
}
const KT = bC({
  receive: BT,
  polling(e) {
    _a = e, vr(), qs();
  },
  poll() {
    document.visibilityState === "visible" && (Af(), Kn(!1), b.project && lt.get(b.project) && bs(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(p("projects.stopConfirm")) && qe("stop", async () => {
    await g0(), KT(), window.clearTimeout(Jd), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(p("app.stopped"));
  });
});
qe("start", async () => {
  const [e, t] = await Promise.all([lP, iP]), n = Zu(t).projects.length === 0 ? requestAnimationFrame(() => Sn.showLoading()) : null, o = await aP;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, rs = bE(e.version), Q("setting-version").textContent = e.version, Q("setting-executable").textContent = e.executable ?? "—";
  const r = yw();
  jw(), eb();
  const s = "error" in o ? null : o;
  s && If(s.projects, "", s.unreadable);
  const a = await N1();
  if (await ST(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ce.active && await tw(), ce.active || (pn(), fc(), "error" in o ? Sn.showError(o.error) : Sn.show(o)), await Promise.all([r, bP]), a) {
    const i = a.canvasDropped ? ` ${p("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ce.find(c.id)?.record.state.document?.id !== c.document) ? ye(`${p("updates.partial")}${i}`, "error") : (jy(), ye(
      `${p(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ye(p("status.ready", { version: e.version }));
}, "read");
