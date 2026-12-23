import { m as zh, n as Yc, c as lo, u as it, a as hl, b as Fh, d as jw, O as Ei, g as ir, F as Sw, e as kw, f as _h, A as Bh, P as Gt, i as Cw, h as ml, j as Jd, C as Vh, k as Hh, l as qh, R as Uh, o as Wh, s as Kh, p as Ew, q as Nw, r as Pw, t as Tw, v as Mw, w as Rw, x as Iw, y as Aw, z as Lw, B as Dw, D as Af, E as $w, G as vc, H as Ow, I as zw, J as Fw, K as Lf, L as Df, M as _w, N as Ni, Q as Ee, S as Bw, T as Re, U as Pi, V as Vw, W as Jo, X as Gh, Y as Hw, Z as Ti, _ as gl, $ as Xc, a0 as qw, a1 as Yh, a2 as Uw, a3 as $f, a4 as Ww, a5 as Kw, a6 as Gw, a7 as Of, a8 as Xh, a9 as zf, aa as Jh, ab as lr, ac as ma, ad as Zh, ae as vl, af as ga, ag as Yw, ah as Zd, ai as Qd, aj as Ff, ak as Qh, al as si, am as gn, an as Xw, ao as Jw, ap as em, aq as Zw, ar as eu, as as Qw, at as ex, au as tx, av as nx, aw as tm, ax as _s, ay as _f, az as Le, aA as Me, aB as Ws, aC as Mi, aD as ox, aE as rx, aF as Bf, aG as sx, aH as tu, aI as ax, aJ as nm, aK as Bs, aL as Jc, aM as yl, aN as Ri, aO as Bn, aP as ix, aQ as Ls, aR as hs, aS as om, aT as lx, aU as cx, aV as Zc, aW as Qc, aX as dx, aY as ux, aZ as fx, a_ as rm, a$ as Zo, b0 as sm, b1 as px, b2 as Vf, b3 as hx, b4 as mx, b5 as gx, b6 as vx, b7 as Hf, b8 as yx, b9 as bx, ba as va, bb as wx, bc as am, bd as gt, be as cr, bf as im, bg as ya, bh as lm, bi as xx, bj as jx, bk as Sx, bl as cm, bm as kx, bn as Cx, bo as nu, bp as Ex, bq as dr, br as ou, bs as Nx, bt as Px, bu as Tx, bv as dm, bw as ru, bx as Mx, by as bl, bz as su, bA as Rx, bB as Ix, bC as qf, bD as Ax, bE as Lx, bF as um, bG as Dx, bH as $x, bI as fm, bJ as Ox, bK as pm, bL as zx, bM as au, bN as hm, bO as Fx, bP as iu, bQ as _x, bR as ba, bS as Bx, bT as mm, bU as gm, bV as Vx, bW as Hx, bX as lu, bY as qx, bZ as wl, b_ as Ux, b$ as Wx, c0 as Kx, c1 as vm, c2 as Gx, c3 as Yx, c4 as Xx, c5 as Uf, c6 as ym, c7 as bm, c8 as Jx, c9 as Zx, ca as Qx, cb as e0, cc as t0, cd as n0, ce as o0, cf as r0, cg as s0, ch as a0, ci as i0, cj as l0, ck as c0, cl as d0, cm as u0, cn as f0, co as p0, cp as ed, cq as h0, cr as m0, cs as g0, ct as v0, cu as y0, cv as b0 } from "./chunk-main.js";
import { K as Ii, r as v, M as w0, z as xl, p as Ur, t as Rn, N as x0, O as j0, f as be, u as le, C as wm, F as ur, Q as cu, j as l, B as ae, a as _e, c as Ge, x as Ze, b as cn, S as Kt, E as S0, i as to, V as jl, D as Ai, P as nn, v as xm, W as jm, X as k0, Y as C0, Z as E0, _ as du, $ as uu, U as An, a0 as Do, d as kt, w as _t, g as bt, k as Qe, I as rn, a1 as Li, l as N0, H as Sl, a2 as ms, h as Sm, a3 as P0, e as kl, A as wn, R as Tr, a4 as Wf, a5 as ai, L as km, m as Be, n as Ie, T as J, o as ne, G as je, a6 as T0, J as Di } from "./chunk-mantine-root.js";
import { u as M0, I as Zt, T as Kf, S as he } from "./chunk-Title.js";
import { t as p, formatCount as Ue, formatNumber as pe, getLocale as Mo, readNumber as Cm, numberText as R0, setLocale as I0 } from "./i18n.js";
function $i(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function A0(e, t) {
  return e in t ? Ii(t[e]) : Ii(e);
}
function L0(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: A0(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function Or(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function ko(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function D0(e, t) {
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
function Cl(e, t) {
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
function $0(e, t) {
  return w0("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const O0 = (e) => (e + 1) % 1e6;
function z0() {
  const [, e] = v.useReducer(O0, 0);
  return e;
}
function F0(e, t, n) {
  const o = v.useEffectEvent(t);
  v.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Em(e) {
  return {
    x: ko(e.x, 0, 1),
    y: ko(e.y, 0, 1)
  };
}
function Nm(e, t, n = "ltr") {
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
function _0(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!D0(e[n], t[n])) return !1;
  return !0;
}
function B0(e) {
  const t = v.useRef([]), n = v.useRef(0);
  return _0(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Gf(e, t) {
  v.useEffect(e, B0(t));
}
function V0(e, t, n = { autoInvoke: !1 }) {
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
function H0(e) {
  const t = v.useRef(void 0);
  return v.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function q0() {
  const [e, t] = v.useState(!1);
  return xl(() => {
    t(typeof window < "u" && !U0() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: v.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function U0() {
  return navigator.userAgent.includes("OPR");
}
function W0(e, t, n) {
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
function K0() {
  const [e, t] = v.useState(!1);
  return v.useEffect(() => t(!0), []), e;
}
function G0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function yc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function Oi(e) {
  return typeof e == "number" && e > 0;
}
function Y0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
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
    const k = e ?? G0(j);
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
        const N = yc(d);
        if (!Oi(N)) {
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
      const N = yc(d);
      if (!Oi(N)) {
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
        const k = yc(d);
        k === u.height ? g({}) : y({ height: k }), m("entered"), c();
      } else u.height === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: zh(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function X0(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function bc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function J0({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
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
    const k = e ?? X0(j);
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
        const N = bc(d);
        if (!Oi(N)) {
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
      const N = bc(d);
      if (!Oi(N)) {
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
        const k = bc(d);
        k === u.width ? g({}) : y({ width: k }), m("entered"), c();
      } else u.width === 0 && (g(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: zh(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...u
      }
    })
  };
}
function Pm() {
  return typeof process < "u" && process.env, "development";
}
function Tm(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function Z0(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function ii(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = ii(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function Vn(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = Vn(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Pn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function wa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Yf(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function Q0({ keepTransitions: e } = {}) {
  const t = v.useRef(Yc), n = v.useRef(-1), o = v.use(x0), r = j0(), s = v.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    o.setColorScheme(f), t.current = e ? () => {
    } : Yf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : Yf(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = $0("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, u = v.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return v.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: u
  };
}
function zi(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...zi(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const ej = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Mm = be((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: u, ref: f, orientation: h, ...m } = le("Collapse", ej, e), g = wm(), y = ur(), x = cu(), w = y.respectReducedMotion && x ? 0 : o, C = (h === "horizontal" ? J0 : Y0)({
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
        ...zi(s, y),
        ...n ? {} : { display: "none" }
      },
      ref: f,
      children: t
    }) : /* @__PURE__ */ l.jsx(v.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(ae, {
        ...m,
        style: s,
        ref: f,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(ae, {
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
  }) : k = t, /* @__PURE__ */ l.jsx(ae, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...zi(s, y),
        ...d && u === "display-none" && j ? { display: "none" } : {}
      },
      ref: f
    }),
    children: k
  });
});
Mm.displayName = "@mantine/core/Collapse";
const [tj, dn] = lo("ScrollArea.Root component was not found in tree");
function Ro(e, t) {
  const n = v.useEffectEvent(t);
  xl(() => {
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
function nj(e) {
  const { style: t, ...n } = e, o = dn(), [r, s] = v.useState(0), [a, i] = v.useState(0), c = !!(r && a);
  return Ro(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), Ro(o.scrollbarY, () => {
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
function oj(e) {
  const t = dn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(nj, { ...e }) : null;
}
const rj = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Rm(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = le("ScrollAreaRoot", rj, e), [i, c] = v.useState(null), [d, u] = v.useState(null), [f, h] = v.useState(null), [m, g] = v.useState(null), [y, x] = v.useState(null), [w, C] = v.useState(0), [j, k] = v.useState(0), [N, A] = v.useState(!1), [O, T] = v.useState(!1), L = it(s, c);
  return /* @__PURE__ */ l.jsx(tj, {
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
    children: /* @__PURE__ */ l.jsx(ae, {
      ...a,
      ref: L,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Rm.displayName = "@mantine/core/ScrollAreaRoot";
function Im(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function El(e) {
  const t = Im(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Am(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function sj(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Xf(e, t, n = "ltr") {
  const o = El(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = sj(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Am([0, a], [0, i])(c);
}
function aj(e, t, n, o = "ltr") {
  const r = El(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, u = n.content - n.viewport, f = o === "ltr" ? [0, u] : [u * -1, 0];
  return Am([c, d], f)(e);
}
function Lm(e, t) {
  return e > 0 && e < t;
}
function bo(e) {
  return e ? parseInt(e, 10) : 0;
}
function qo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [ij, Dm] = lo("ScrollAreaScrollbar was not found in tree");
function $m(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: u, ...f } = e, h = dn(), [m, g] = v.useState(null), y = it(u, g), x = v.useRef(null), w = v.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = v.useEffectEvent(c), N = Ar(a), A = Cl(d, 10), O = (T) => {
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
      m?.contains(M) && k(L, j);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    m,
    j
  ]), v.useEffect(N, [t, N]), Ro(m, A), Ro(h.content, A), /* @__PURE__ */ l.jsx(ij, {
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
      onPointerDown: qo(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", O(T));
      }),
      onPointerMove: qo(e.onPointerMove, O),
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
const Om = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = dn(), [i, c] = v.useState(), d = v.useRef(null), u = it(r, d, a.onScrollbarXChange);
  return v.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx($m, {
    "data-orientation": "horizontal",
    ...s,
    ref: u,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${El(t)}px`
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.x),
    onDragScroll: (f) => e.onDragScroll(f.x),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + f.deltaX;
        e.onWheelScroll(m), Lm(m, h) && f.preventDefault();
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
Om.displayName = "@mantine/core/ScrollAreaScrollbarX";
function zm(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = dn(), [i, c] = v.useState(), d = v.useRef(null), u = it(r, d, a.onScrollbarYChange);
  return v.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx($m, {
    ...s,
    "data-orientation": "vertical",
    ref: u,
    sizes: t,
    style: {
      "--sa-thumb-height": `${El(t)}px`,
      ...o
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.y),
    onDragScroll: (f) => e.onDragScroll(f.y),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + f.deltaY;
        e.onWheelScroll(m), Lm(m, h) && f.preventDefault();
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
zm.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Nl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = hl(), r = dn(), s = v.useRef(null), a = v.useRef(0), [i, c] = v.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Im(i.viewport, i.content), u = {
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
  }, f = (h, m) => aj(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Om, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Xf(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = f(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(zm, {
    ...u,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Xf(h, i);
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
Nl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function fu(e) {
  const t = dn(), { forceMount: n, ...o } = e, [r, s] = v.useState(!1), a = e.orientation === "horizontal", i = Cl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Ro(t.viewport, i), Ro(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Nl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
fu.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Fm(e) {
  const { forceMount: t, ...n } = e, o = dn(), [r, s] = v.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(fu, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Fm.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function lj(e) {
  const { forceMount: t, ...n } = e, o = dn(), r = e.orientation === "horizontal", [s, a] = v.useState("hidden"), i = Cl(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Nl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: qo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: qo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function td(e) {
  const { forceMount: t, ...n } = e, o = dn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return v.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Fm, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(lj, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(fu, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Nl, { ...n }) : null;
}
td.displayName = "@mantine/core/ScrollAreaScrollbar";
function cj(e, t = () => {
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
function _m(e) {
  const { style: t, ref: n, ...o } = e, r = dn(), s = Dm(), { onThumbPositionChange: a } = s, i = it(n, s.onThumbChange), c = v.useRef(void 0), d = Cl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return v.useEffect(() => {
    const { viewport: u } = r;
    if (u) {
      const f = () => {
        if (d(), !c.current) {
          const h = cj(u, a);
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
    onPointerDownCapture: qo(e.onPointerDownCapture, (u) => {
      const f = u.target.getBoundingClientRect(), h = u.clientX - f.left, m = u.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: qo(e.onPointerUp, s.onThumbPointerUp)
  });
}
_m.displayName = "@mantine/core/ScrollAreaThumb";
function nd(e) {
  const { forceMount: t, ...n } = e, o = Dm();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(_m, { ...n }) : null;
}
nd.displayName = "@mantine/core/ScrollAreaThumb";
function Bm({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = dn(), a = it(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: u, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, g = d < 1, y = d >= u - f - 1;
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
Bm.displayName = "@mantine/core/ScrollAreaViewport";
var pu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Vm = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, Hm = Ge((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": Ze(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), On = be((e) => {
  const t = le("ScrollArea", Vm, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: u, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: g, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: N, startScrollPosition: A, verticalScrollbarPosition: O, attributes: T, ...L } = t, [M, V] = v.useState(!1), [z, _] = v.useState(!1), [D, q] = v.useState(!1), F = v.useRef(!0), R = v.useRef(!1), E = v.useRef(!0), P = v.useRef(!1), $ = _e({
    name: "ScrollArea",
    props: t,
    classes: pu,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: Hm
  }), H = v.useRef(null), [I, B] = v.useState(null), X = v.useCallback((re) => {
    B((de) => de === re ? de : re);
  }, []), Q = Fh([
    h,
    H,
    X
  ]);
  return Ro(y === "present" ? I : null, () => {
    const re = H.current;
    re && (_(re.scrollHeight > re.clientHeight), q(re.scrollWidth > re.clientWidth));
  }), xl(() => {
    A && H.current && H.current.scrollTo({
      left: A.x ?? 0,
      top: A.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Rm, {
    getStyles: $,
    type: d === "never" ? "always" : d,
    scrollHideDelay: u,
    scrollbars: x,
    ...$("root"),
    ...L,
    children: [
      /* @__PURE__ */ l.jsx(Bm, {
        ...f,
        ...$("viewport", { style: f?.style }),
        ref: Q,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": O || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (re) => {
          f?.onScroll?.(re), m?.({
            x: re.currentTarget.scrollLeft,
            y: re.currentTarget.scrollTop
          });
          const { scrollTop: de, scrollHeight: fe, clientHeight: Ne, scrollLeft: oe, scrollWidth: G, clientWidth: ie } = re.currentTarget, me = de - (fe - Ne) >= -0.8, ge = de === 0;
          me && !R.current && w?.(), ge && !F.current && C?.(), R.current = me, F.current = ge;
          const te = oe - (G - ie) >= -0.8, K = oe === 0;
          te && !P.current && k?.(), K && !E.current && j?.(), P.current = te, E.current = K;
        },
        children: g
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(td, {
        ...$("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => V(!0),
        onMouseLeave: () => V(!1),
        children: /* @__PURE__ */ l.jsx(nd, { ...$("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(td, {
        ...$("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": O || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => V(!0),
        onMouseLeave: () => V(!1),
        children: /* @__PURE__ */ l.jsx(nd, { ...$("thumb") })
      }),
      /* @__PURE__ */ l.jsx(oj, {
        ...$("corner"),
        "data-vertical-scrollbar-position": O || void 0,
        "data-hovered": M || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
On.displayName = "@mantine/core/ScrollArea";
const hu = be((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: u, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: g, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: N, onOverflowChange: A, ...O } = le("ScrollAreaAutosize", Vm, e), T = v.useRef(null), [L, M] = v.useState(null), V = v.useCallback((F) => {
    M((R) => R === F ? R : F);
  }, []), z = Fh([
    u,
    T,
    V
  ]), _ = v.useRef(!1), D = v.useRef(!1), q = v.useEffectEvent(() => {
    const F = T.current;
    if (!F || !A) return;
    const R = F.scrollHeight > F.clientHeight;
    R !== _.current && (D.current ? A(R) : (D.current = !0, R && A(!0)), _.current = R);
  });
  return Ro(A ? L : null, q), /* @__PURE__ */ l.jsx(ae, {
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
      children: /* @__PURE__ */ l.jsx(On, {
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
On.classes = pu;
On.varsResolver = Hm;
hu.displayName = "@mantine/core/ScrollAreaAutosize";
hu.classes = pu;
On.Autosize = hu;
const dj = {
  duration: 100,
  transition: "fade"
};
function Jf(e, t) {
  return {
    ...dj,
    ...t,
    ...e
  };
}
const [uj, co] = lo("ModalBase component was not found in tree");
function fj({ opened: e, transitionDuration: t }) {
  const [n, o] = v.useState(e), r = v.useRef(-1), s = cu() ? 0 : t;
  return v.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function pj({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = cn(e), [d, u] = v.useState(!1), [f, h] = v.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, g = fj({
    opened: n,
    transitionDuration: m
  });
  return F0("keydown", (y) => {
    y.key === "Escape" && r && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), jw({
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
var Tn = function() {
  return Tn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Tn.apply(this, arguments);
};
function qm(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function hj(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var li = "right-scroll-bar-position", ci = "width-before-scroll-bar", mj = "with-scroll-bars-hidden", gj = "--removed-body-scroll-bar-size";
function wc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function vj(e, t) {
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
var yj = typeof window < "u" ? v.useLayoutEffect : v.useEffect, Zf = /* @__PURE__ */ new WeakMap();
function bj(e, t) {
  var n = vj(null, function(o) {
    return e.forEach(function(r) {
      return wc(r, o);
    });
  });
  return yj(function() {
    var o = Zf.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || wc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || wc(i, a);
      });
    }
    Zf.set(n, e);
  }, [e]), n;
}
function wj(e) {
  return e;
}
function xj(e, t) {
  t === void 0 && (t = wj);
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
function jj(e) {
  e === void 0 && (e = {});
  var t = xj(null);
  return t.options = Tn({ async: !0, ssr: !1 }, e), t;
}
var Um = function(e) {
  var t = e.sideCar, n = qm(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return v.createElement(o, Tn({}, n));
};
Um.isSideCarExport = !0;
function Sj(e, t) {
  return e.useMedium(t), Um;
}
var Wm = jj(), xc = function() {
}, Pl = v.forwardRef(function(e, t) {
  var n = v.useRef(null), o = v.useState({
    onScrollCapture: xc,
    onWheelCapture: xc,
    onTouchMoveCapture: xc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, u = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, g = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = qm(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = h, A = bj([n, t]), O = Tn(Tn({}, k), r);
  return v.createElement(
    v.Fragment,
    null,
    u && v.createElement(N, { sideCar: Wm, removeScrollBar: d, shards: f, noRelative: m, noIsolation: g, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? v.cloneElement(v.Children.only(i), Tn(Tn({}, O), { ref: A })) : v.createElement(C, Tn({}, O, { className: c, ref: A }), i)
  );
});
Pl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Pl.classNames = {
  fullWidth: ci,
  zeroRight: li
};
var kj = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Cj() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = kj();
  return t && e.setAttribute("nonce", t), e;
}
function Ej(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Nj(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Pj = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = Cj()) && (Ej(t, n), Nj(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Tj = function() {
  var e = Pj();
  return function(t, n) {
    v.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Km = function() {
  var e = Tj(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, Mj = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, jc = function(e) {
  return parseInt(e || "", 10) || 0;
}, Rj = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [jc(n), jc(o), jc(r)];
}, Ij = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Mj;
  var t = Rj(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, Aj = Km(), zr = "data-scroll-locked", Lj = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(mj, ` {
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
  
  .`).concat(li, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(ci, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(li, " .").concat(li, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ci, " .").concat(ci, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(zr, `] {
    `).concat(gj, ": ").concat(i, `px;
  }
`);
}, Qf = function() {
  var e = parseInt(document.body.getAttribute(zr) || "0", 10);
  return isFinite(e) ? e : 0;
}, Dj = function() {
  v.useEffect(function() {
    return document.body.setAttribute(zr, (Qf() + 1).toString()), function() {
      var e = Qf() - 1;
      e <= 0 ? document.body.removeAttribute(zr) : document.body.setAttribute(zr, e.toString());
    };
  }, []);
}, $j = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  Dj();
  var s = v.useMemo(function() {
    return Ij(r);
  }, [r]);
  return v.createElement(Aj, { styles: Lj(s, !t, r, n ? "" : "!important") });
}, od = !1;
if (typeof window < "u")
  try {
    var Ha = Object.defineProperty({}, "passive", {
      get: function() {
        return od = !0, !0;
      }
    });
    window.addEventListener("test", Ha, Ha), window.removeEventListener("test", Ha, Ha);
  } catch {
    od = !1;
  }
var jr = od ? { passive: !1 } : !1, Oj = function(e) {
  return e.tagName === "TEXTAREA";
}, Gm = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !Oj(e) && n[t] === "visible")
  );
}, zj = function(e) {
  return Gm(e, "overflowY");
}, Fj = function(e) {
  return Gm(e, "overflowX");
}, ep = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = Ym(e, o);
    if (r) {
      var s = Xm(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, _j = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, Bj = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, Ym = function(e, t) {
  return e === "v" ? zj(t) : Fj(t);
}, Xm = function(e, t) {
  return e === "v" ? _j(t) : Bj(t);
}, Vj = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Hj = function(e, t, n, o, r) {
  var s = Vj(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, u = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Xm(e, i), g = m[0], y = m[1], x = m[2], w = y - x - s * g;
    (g || w) && Ym(e, i) && (f += w, h += g);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (u && Math.abs(f) < 1 || !u && Math.abs(h) < 1) && (d = !0), d;
}, qa = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, tp = function(e) {
  return [e.deltaX, e.deltaY];
}, np = function(e) {
  return e && "current" in e ? e.current : e;
}, qj = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Uj = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Wj = 0, Sr = [];
function Kj(e) {
  var t = v.useRef([]), n = v.useRef([0, 0]), o = v.useRef(), r = v.useState(Wj++)[0], s = v.useState(Km)[0], a = v.useRef(e);
  v.useEffect(function() {
    a.current = e;
  }, [e]), v.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var y = hj([e.lockRef.current], (e.shards || []).map(np), !0).filter(Boolean);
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
    var w = qa(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], N, A = y.target, O = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && O === "h" && A.type === "range")
      return !1;
    var T = window.getSelection(), L = T && T.anchorNode, M = L ? L === A || L.contains(A) : !1;
    if (M)
      return !1;
    var V = ep(O, A);
    if (!V)
      return !0;
    if (V ? N = O : (N = O === "v" ? "h" : "v", V = ep(O, A)), !V)
      return !1;
    if (!o.current && "changedTouches" in y && (j || k) && (o.current = N), !N)
      return !0;
    var z = o.current || N;
    return Hj(z, x, y, z === "h" ? j : k);
  }, []), c = v.useCallback(function(y) {
    var x = y;
    if (!(!Sr.length || Sr[Sr.length - 1] !== s)) {
      var w = "deltaY" in x ? tp(x) : qa(x), C = t.current.filter(function(N) {
        return N.name === x.type && (N.target === x.target || x.target === N.shadowParent) && qj(N.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(np).filter(Boolean).filter(function(N) {
          return N.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = v.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: Gj(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), u = v.useCallback(function(y) {
    n.current = qa(y), o.current = void 0;
  }, []), f = v.useCallback(function(y) {
    d(y.type, tp(y), y.target, i(y, e.lockRef.current));
  }, []), h = v.useCallback(function(y) {
    d(y.type, qa(y), y.target, i(y, e.lockRef.current));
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
    g ? v.createElement(s, { styles: Uj(r) }) : null,
    m ? v.createElement($j, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Gj(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Yj = Sj(Wm, Kj);
var Jm = v.forwardRef(function(e, t) {
  return v.createElement(Pl, Tn({}, e, { ref: t, sideCar: Yj }));
});
Jm.classNames = Pl.classNames;
function Zm({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: u, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: g, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: N, __handledEscapeEvents: A, ...O }) {
  const { _id: T, titleMounted: L, bodyMounted: M, shouldLockScroll: V, setTitleMounted: z, setBodyMounted: _ } = pj({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: u,
    handledEscapeEvents: A
  }), { key: D, ...q } = N || {};
  return /* @__PURE__ */ l.jsx(Ei, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(uj, {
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
        bodyMounted: M,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Jm, {
        enabled: V && g,
        ...q,
        children: /* @__PURE__ */ l.jsx(ae, {
          ...O,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (x || ir("modal")).toString(),
            "--mb-shadow": S0(w),
            "--mb-padding": Kt(C)
          },
          children: y
        })
      }, D)
    })
  });
}
Zm.displayName = "@mantine/core/ModalBase";
function Xj() {
  const e = co();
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
function Qm({ className: e, ...t }) {
  const n = Xj(), o = co();
  return /* @__PURE__ */ l.jsx(ae, {
    id: n,
    className: to({ [Wr.body]: !o.unstyled }, e),
    ...t
  });
}
Qm.displayName = "@mantine/core/ModalBaseBody";
function eg({ className: e, onClick: t, ...n }) {
  const o = co();
  return /* @__PURE__ */ l.jsx(jl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: to({ [Wr.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
eg.displayName = "@mantine/core/ModalBaseCloseButton";
function tg({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = co();
  return /* @__PURE__ */ l.jsx(Ai, {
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
      className: to({ [Wr.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Sw, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(nn, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: to({ [Wr.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
tg.displayName = "@mantine/core/ModalBaseContent";
function ng({ className: e, ...t }) {
  const n = co();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "header",
    className: to({ [Wr.header]: !n.unstyled }, e),
    ...t
  });
}
ng.displayName = "@mantine/core/ModalBaseHeader";
const Jj = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Zj(e) {
  const t = co();
  return {
    ...Jj,
    ...t.transitionProps,
    ...e
  };
}
function og({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = co(), a = Zj(t);
  return /* @__PURE__ */ l.jsx(Ai, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(kw, {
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
og.displayName = "@mantine/core/ModalBaseOverlay";
function Qj() {
  const e = co();
  return v.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function rg({ className: e, ...t }) {
  const n = Qj(), o = co();
  return /* @__PURE__ */ l.jsx(ae, {
    component: "h2",
    className: to({ [Wr.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
rg.displayName = "@mantine/core/ModalBaseTitle";
function eS({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const tS = {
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
var sg = { root: "m_8bffd616" };
const xn = xm((e) => {
  const t = le("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: u, align: f, justify: h, wrap: m, direction: g, attributes: y, ...x } = t, w = _e({
    name: "Flex",
    classes: sg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = ur(), j = jm(), k = k0({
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
    data: tS
  }), N = C0(), A = N && k.hasResponsiveStyles ? E0(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(du, {
    selector: `.${A}`,
    styles: k.styles,
    media: k.media,
    deduplicate: N
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", {
      className: A,
      style: uu(k.inlineStyles)
    }),
    ...x
  })] });
});
xn.classes = sg;
xn.displayName = "@mantine/core/Flex";
function nS(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function oS({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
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
        nS(w.target, t) && (m(), f(!1));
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
  }, [s]), V0(() => {
    Pm() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), W0((x) => {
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
var ag = { root: "m_96b553a6" };
const ig = Ge((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Tl = be((e) => {
  const t = le("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: u, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: g, attributes: y, ref: x, ...w } = t, C = cu(), j = _e({
    name: "FloatingIndicator",
    classes: ag,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: ig,
    stylesCtx: { shouldReduceMotion: C }
  }), k = v.useRef(null), { initialized: N, hidden: A } = oS({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: g
  }), O = it(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(ae, {
    ref: O,
    mod: [{
      initialized: N,
      hidden: A
    }, f],
    ...j("root"),
    ...w
  });
});
Tl.displayName = "@mantine/core/FloatingIndicator";
Tl.classes = ag;
Tl.varsResolver = ig;
const [rS, mu] = lo("Accordion component was not found in the tree"), [sS, lg] = lo("Accordion.Item component was not found in the tree");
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
const gu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: u, disabled: f, mod: h, ...m } = le("AccordionControl", null, e), { value: g } = lg(), y = mu(), x = y.isItemActive(g), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(An, {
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
    onKeyDown: _h({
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
    children: j
  }) : j;
});
gu.displayName = "@mantine/core/AccordionControl";
gu.classes = xa;
const vu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = le("AccordionItem", null, e), d = mu();
  return /* @__PURE__ */ l.jsx(sS, {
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
vu.displayName = "@mantine/core/AccordionItem";
vu.classes = xa;
const yu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = le("AccordionPanel", null, e), { value: u } = lg(), f = mu();
  return /* @__PURE__ */ l.jsx(Mm, {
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
yu.displayName = "@mantine/core/AccordionPanel";
yu.classes = xa;
const aS = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, cg = Ge((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : Ze(n),
  "--accordion-radius": o === void 0 ? void 0 : _t(o)
} })), $e = Do((e) => {
  const t = le("Accordion", aS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: u, defaultValue: f, onChange: h, id: m, loop: g, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: N, variant: A, radius: O, chevronIconSize: T, attributes: L, keepMounted: M, keepMountedMode: V, ...z } = t, _ = cn(m), [D, q] = kt({
    value: u,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (P) => Array.isArray(D) ? D.includes(P) : P === D, R = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const $ = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    q($);
  }, E = _e({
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
    varsResolver: cg
  });
  return /* @__PURE__ */ l.jsx(rS, {
    value: {
      isItemActive: F,
      onChange: R,
      getControlId: $i(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: $i(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: N === null ? null : N || /* @__PURE__ */ l.jsx(Bh, { size: T }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: g,
      getStyles: E,
      variant: A,
      unstyled: a,
      keepMounted: M,
      keepMountedMode: V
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
$e.classes = xa;
$e.varsResolver = cg;
$e.displayName = "@mantine/core/Accordion";
$e.Item = vu;
$e.Panel = yu;
$e.Control = gu;
$e.Chevron = Bh;
var dg = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const ug = Ge((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : _t(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), ja = be((e) => {
  const t = le("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: u, children: f, id: h, icon: m, withCloseButton: g, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...N } = t, A = _e({
    name: "Alert",
    classes: dg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: ug
  }), O = cn(h), T = u && `${O}-title` || void 0, L = `${O}-body`;
  return /* @__PURE__ */ l.jsx(ae, {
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
        g && /* @__PURE__ */ l.jsx(jl, {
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
ja.classes = dg;
ja.varsResolver = ug;
ja.displayName = "@mantine/core/Alert";
function fg(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => fg(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function pg(e) {
  return e ? e.map((t) => fg(t)) : [];
}
function hg(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...hg(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Rt = {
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
const iS = { error: null }, mg = Ge((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": Qe(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? bt(n, e) : void 0
} })), Sa = be((e) => {
  const t = le("ComboboxChevron", iS, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: u, mod: f, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Rt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: mg,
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
Sa.classes = Rt;
Sa.varsResolver = mg;
Sa.displayName = "@mantine/core/ComboboxChevron";
const [lS, Qt] = lo("Combobox component was not found in tree");
function gg({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(rn.ClearButton, {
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
gg.displayName = "@mantine/core/ComboboxClearButton";
const bu = be((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = le("ComboboxDropdown", null, e), i = Qt();
  return /* @__PURE__ */ l.jsx(Gt.Dropdown, {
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
bu.classes = Rt;
bu.displayName = "@mantine/core/ComboboxDropdown";
const cS = { refProp: "ref" }, vg = be((e) => {
  const { children: t, refProp: n, ref: o } = le("ComboboxDropdownTarget", cS, e);
  if (Qt(), !Cw(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(Gt.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
vg.displayName = "@mantine/core/ComboboxDropdownTarget";
const wu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxEmpty", null, e), i = Qt();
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
wu.classes = Rt;
wu.displayName = "@mantine/core/ComboboxEmpty";
function xu({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = Qt(), [c, d] = v.useState(null), u = (m) => {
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
const dS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, yg = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxEventsTarget", dS, e), u = ml(t);
  if (!u) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = Qt(), h = xu({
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
    [n]: it(c, f.store.targetRef, Jd(u))
  });
});
yg.displayName = "@mantine/core/ComboboxEventsTarget";
const ju = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxFooter", null, e), i = Qt();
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
ju.classes = Rt;
ju.displayName = "@mantine/core/ComboboxFooter";
const Su = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = le("ComboboxGroup", null, e), u = Qt(), f = cn(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(ae, {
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
Su.classes = Rt;
Su.displayName = "@mantine/core/ComboboxGroup";
const ku = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ComboboxHeader", null, e), i = Qt();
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
ku.classes = Rt;
ku.displayName = "@mantine/core/ComboboxHeader";
function bg({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
bg.displayName = "@mantine/core/ComboboxHiddenInput";
const Cu = be((e) => {
  const t = le("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: u, onMouseOver: f, disabled: h, selected: m, mod: g, ...y } = t, x = Qt(), w = v.useId(), C = c || w;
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
Cu.classes = Rt;
Cu.displayName = "@mantine/core/ComboboxOption";
const Eu = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = le("ComboboxOptions", null, e), d = Qt(), u = cn(s);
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
    onMouseDown: (f) => {
      f.preventDefault(), a?.(f);
    }
  });
});
Eu.classes = Rt;
Eu.displayName = "@mantine/core/ComboboxOptions";
const uS = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Nu = be((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: u, ...f } = le("ComboboxSearch", uS, e), h = Qt(), m = h.getStyles("search"), g = xu({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(rn, {
    ref: it(u, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...g,
    ...f,
    __staticSelector: "Combobox"
  });
});
Nu.classes = Rt;
Nu.displayName = "@mantine/core/ComboboxSearch";
const fS = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, wg = be((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = le("ComboboxTarget", fS, e), u = ml(t);
  if (!u) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = Qt(), h = xu({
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
  return /* @__PURE__ */ l.jsx(Gt.Target, {
    refProp: n,
    ref: it(c, f.store.targetRef),
    children: m
  });
});
wg.displayName = "@mantine/core/ComboboxTarget";
function pS(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function hS(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function mS(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Pu({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = kt({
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
    const F = Pn(h.current);
    ii(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = v.useCallback((F) => {
    const R = Pn(h.current), E = ii(`#${d.current}`, R), P = E ? Vn("[data-combobox-option]", E) : null;
    if (!P) return null;
    const $ = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return u.current = $, P?.[$] && !P[$].hasAttribute("data-combobox-disabled") ? (j(), P[$].setAttribute("data-combobox-selected", "true"), P[$].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[$].id) : null;
  }, [a, j]), N = v.useCallback(() => {
    const F = Pn(h.current), R = ii(`#${d.current} [data-combobox-active]`, F);
    if (R) {
      const E = Vn(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === R);
      return k(E);
    }
    return k(0);
  }, [k]), A = v.useCallback(() => {
    const F = Pn(h.current), R = Vn(`#${d.current} [data-combobox-option]`, F);
    return k(hS(u.current, R, s));
  }, [k, s]), O = v.useCallback(() => {
    const F = Pn(h.current), R = Vn(`#${d.current} [data-combobox-option]`, F);
    return k(pS(u.current, R, s));
  }, [k, s]), T = v.useCallback(() => {
    const F = Pn(h.current), R = Vn(`#${d.current} [data-combobox-option]`, F);
    return k(mS(R));
  }, [k]), L = v.useCallback((F = "selected", R) => {
    if (typeof F == "number") {
      u.current = F;
      const E = Pn(h.current), P = Vn(`#${d.current} [data-combobox-option]`, E);
      R?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const E = Pn(h.current), P = Vn(`#${d.current} [data-combobox-option]`, E), $ = P.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      u.current = $, R?.scrollIntoView && P[$]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), M = v.useCallback(() => {
    u.current = -1, j();
  }, [j]), V = v.useCallback(() => {
    const F = Pn(h.current);
    Vn(`#${d.current} [data-combobox-option]`, F)?.[u.current]?.click();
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
    resetSelectedOption: M,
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
const gS = {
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
}, xg = Ge((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": Li(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : Ze(n),
    "--combobox-option-fz": Li(t),
    "--combobox-option-padding": Qe(t, "combobox-option-padding")
  }
})), Ae = (e) => {
  const t = le("Combobox", gS, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: u, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: g, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: L, elements: M, ...V }) => {
        M.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: L,
          elements: M,
          ...V
        }) : z && Object.assign(M.floating.style, {
          maxWidth: `${L}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = Pu(), N = a || k, A = _e({
    name: m || "Combobox",
    classes: Rt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: y,
    vars: i,
    varsResolver: xg
  }), O = () => {
    d?.(), N.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(lS, {
    value: {
      getStyles: A,
      store: N,
      onOptionSubmit: c,
      size: u,
      resetSelectionOnOptionHover: h,
      readOnly: g,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(Gt, {
      opened: N.dropdownOpened,
      ...C,
      middlewares: j,
      onChange: (T) => !T && O(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, vS = (e) => e;
Ae.extend = vS;
Ae.classes = Rt;
Ae.varsResolver = xg;
Ae.displayName = "@mantine/core/Combobox";
Ae.Target = wg;
Ae.Dropdown = bu;
Ae.Options = Eu;
Ae.Option = Cu;
Ae.Search = Nu;
Ae.Empty = wu;
Ae.Chevron = Sa;
Ae.Footer = ju;
Ae.Header = ku;
Ae.EventsTarget = yg;
Ae.DropdownTarget = vg;
Ae.Group = Su;
Ae.ClearButton = gg;
Ae.HiddenInput = bg;
function jg({ children: e, role: t }) {
  const n = v.use(N0);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Tu = v.createContext(null), yS = { hiddenInputValuesSeparator: "," }, Mu = Do(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: u, maxSelectedValues: f, disabled: h, ...m } = le("CheckboxGroup", yS, e), [g, y] = kt({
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
  return /* @__PURE__ */ l.jsx(Tu, {
    value: {
      value: g,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(rn.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(jg, {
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
Mu.classes = rn.Wrapper.classes;
Mu.displayName = "@mantine/core/CheckboxGroup";
var Sg = { card: "m_26775b0a" };
const kg = v.createContext(null), bS = { withBorder: !0 }, Cg = Ge((e, { radius: t }) => ({ card: { "--card-radius": _t(t) } })), Ml = be((e) => {
  const t = le("CheckboxCard", bS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: f, onClick: h, defaultChecked: m, onChange: g, indeterminate: y, attributes: x, ...w } = t, C = _e({
    name: "CheckboxCard",
    classes: Sg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Cg,
    rootSelector: "card"
  }), j = v.use(Tu), k = typeof c == "boolean" ? c : j ? j.value.includes(f || "") : void 0, [N, A] = kt({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: g
  });
  return /* @__PURE__ */ l.jsx(kg, {
    value: {
      checked: N,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(An, {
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
Ml.classes = Sg;
Ml.varsResolver = Cg;
var Eg = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const wS = {
  icon: Vh,
  variant: "filled",
  radius: "sm"
}, Ng = Ge((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Sl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : _t(t),
    "--checkbox-color": s === "outline" ? c : bt(n, e),
    "--checkbox-icon-color": r ? bt(r, e) : wa(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Rl = be((e) => {
  const t = le("CheckboxIndicator", wS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: u, color: f, iconColor: h, autoContrast: m, checked: g, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = _e({
    name: "CheckboxIndicator",
    classes: Eg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Ng,
    rootSelector: "indicator"
  }), N = v.use(kg), A = typeof d == "boolean" ? d : N?.indeterminate, O = typeof g == "boolean" || typeof d == "boolean" ? g || d : N?.checked || N?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(ae, {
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
Rl.displayName = "@mantine/core/CheckboxIndicator";
Rl.classes = Eg;
Rl.varsResolver = Ng;
var Pg = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const xS = Pg;
function Ru({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: u, error: f, size: h, labelPosition: m = "left", bodyElement: g = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...N }) {
  const A = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Pg,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), O = c ? `${d}-description` : void 0, T = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(ae, {
    ...A("root"),
    __vars: {
      "--label-fz": Li(h),
      "--label-lh": Qe(h, "label-lh")
    },
    mod: [{ "label-position": m }, j],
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
          c && /* @__PURE__ */ l.jsx(rn.Description, {
            id: O,
            size: h,
            __inheritStyles: !1,
            ...A("description"),
            children: c
          }),
          f && typeof f != "boolean" && /* @__PURE__ */ l.jsx(rn.Error, {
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
Ru.displayName = "@mantine/core/InlineInput";
var Tg = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const jS = {
  labelPosition: "right",
  icon: Vh,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Mg = Ge((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Sl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": Qe(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : _t(t),
    "--checkbox-color": s === "outline" ? c : bt(n, e),
    "--checkbox-icon-color": r ? bt(r, e) : wa(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Cn = be((e) => {
  const t = le("Checkbox", jS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: u, size: f, radius: h, wrapperProps: m, checked: g, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: N, rootRef: A, iconColor: O, onChange: T, autoContrast: L, mod: M, attributes: V, readOnly: z, onClick: _, withErrorStyles: D, ref: q, ...F } = t, R = v.useRef(null), E = v.use(Tu), P = f || E?.size, $ = _e({
    name: "Checkbox",
    props: t,
    classes: Tg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: V,
    vars: i,
    varsResolver: Mg
  }), { styleProps: H, rest: I } = Sm(F), B = cn(u), X = [
    x ? `${B}-description` : void 0,
    w && typeof w != "boolean" ? `${B}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: E?.value.includes(I.value) ?? g,
    onChange: (fe) => {
      z || (E?.onChange(fe), T?.(fe));
    }
  }, re = E?.isDisabled?.(I.value) ?? !1, de = C || re;
  return v.useEffect(() => {
    R.current && (R.current.indeterminate = k || !1, k ? R.current.setAttribute("data-indeterminate", "true") : R.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(Ru, {
    ...$("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: B,
    size: P,
    labelPosition: y,
    label: d,
    description: x,
    error: w,
    disabled: de,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || g || void 0,
    variant: j,
    ref: A,
    mod: M,
    attributes: V,
    inert: I.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...$("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(ae, {
        component: "input",
        id: B,
        ref: it(R, q),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...$("input", {
          focusable: !0,
          variant: j
        }),
        ...I,
        ...Q,
        "aria-describedby": X,
        disabled: de,
        inert: I.inert,
        type: "checkbox",
        onClick: (fe) => {
          z && Q.checked === void 0 && fe.preventDefault(), _?.(fe);
        }
      }), /* @__PURE__ */ l.jsx(N, {
        indeterminate: k,
        ...$("icon")
      })]
    })
  });
});
Cn.classes = {
  ...Tg,
  ...xS
};
Cn.varsResolver = Mg;
Cn.displayName = "@mantine/core/Checkbox";
Cn.Group = Mu;
Cn.Indicator = Rl;
Cn.Card = Ml;
function Ks(e) {
  return "group" in e;
}
function Rg({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    Ks(a) && r.push({
      group: a.group,
      items: Rg({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), Ks(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function SS(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Ig(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (Ks(n)) Ig(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function kS(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Ag({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!Ks(e)) {
    const c = kS(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Hh, { className: Rt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Rt.optionsDropdownCheckPlaceholder }) : null), u = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx(Ae.Option, {
      value: e.value,
      disabled: e.disabled,
      className: to({ [Rt.optionsDropdownOption]: !s }),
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Ag, {
    data: c,
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx(Ae.Group, {
    label: e.group,
    children: i
  });
}
function CS({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: u = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: g, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = Qt();
  Ig(e);
  const N = typeof r == "string" ? (o || Rg)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, A = SS(N), O = N.map((T, L) => /* @__PURE__ */ l.jsx(Ag, {
    data: T,
    withCheckIcon: u,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, Ks(T) ? `group-${typeof T.group == "string" ? T.group : L}` : `${T.value}`));
  return /* @__PURE__ */ l.jsx(Ae.Dropdown, {
    hidden: t || n && A,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs(Ae.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(On.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...C,
        children: O
      }) : O, A && g && /* @__PURE__ */ l.jsx(Ae.Empty, { children: g })]
    })
  });
}
function ES(e) {
  const t = e.currentTarget;
  return Pn(t).activeElement !== t;
}
var Lg = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const op = { withShadow: !0 }, Dg = Ge((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : _t(t),
  "--cs-size": Ze(n)
} })), fr = xm((e) => {
  const t = le("ColorSwatch", op, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: u, children: f, attributes: h, ...m } = le("ColorSwatch", op, t), g = _e({
    name: "ColorSwatch",
    props: t,
    classes: Lg,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Dg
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
        children: f
      })
    ]
  });
});
fr.classes = Lg;
fr.varsResolver = Dg;
fr.displayName = "@mantine/core/ColorSwatch";
function on(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function NS({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const PS = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function TS(e, t = "deg") {
  return Number(e) * (PS[t] || 1);
}
const MS = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function rp(e) {
  const t = MS.exec(e);
  return t ? NS({
    h: TS(t[1], t[2]),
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
function rd({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: on(60 * (a < 0 ? a + 6 : a), 3),
    s: on(r ? s / r * 100 : 0, 3),
    v: on(r / 255 * 100, 3),
    a: o
  };
}
function sd(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? rd({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : rd({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function RS(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => on(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...sd(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...sd(o),
    a: r
  };
}
const IS = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function sp(e) {
  const t = IS.exec(e);
  return t ? rd({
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
const $g = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, AS = {
  hex: sd,
  hexa: RS,
  rgb: sp,
  rgba: sp,
  hsl: rp,
  hsla: rp
};
function Ds(e) {
  for (const [, t] of Object.entries($g)) if (t.test(e)) return !0;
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
  for (const [n, o] of Object.entries($g)) if (o.test(t)) return AS[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const Il = v.createContext(null);
function Iu({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(ae, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Iu.displayName = "@mantine/core/ColorPickerThumb";
var Al = {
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
  const t = le("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: u, round: f, size: h = "md", focusable: m = !0, value: g, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: N, ...A } = t, O = _e({
    name: j,
    classes: Al,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = v.use(Il)?.getStyles || O, L = ur(), [M, V] = v.useState({
    y: 0,
    x: g / u
  }), z = v.useRef(M), _ = (E) => f ? Math.round(E * u) : E * u, { ref: D } = Nm(({ x: E, y: P }) => {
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
    const $ = Em(P);
    c?.(_($.x)), d?.(_($.x));
  }, F = (E) => {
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
  }, R = y.map((E, P) => /* @__PURE__ */ v.createElement("div", {
    ...T("sliderOverlay"),
    style: E,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(ae, {
    ...A,
    ref: it(D, N),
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
    children: [R, /* @__PURE__ */ l.jsx(Iu, {
      position: M,
      ...T("thumb", { style: {
        top: Ze(1),
        background: x
      } })
    })]
  });
});
gs.displayName = "@mantine/core/ColorSlider";
gs.classes = Al;
const LS = { __staticSelector: "AlphaSlider" }, Au = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("AlphaSlider", LS, e);
  return /* @__PURE__ */ l.jsx(gs, {
    ...s,
    value: t,
    onChange: (a) => n?.(on(a, 2)),
    onChangeEnd: (a) => o?.(on(a, 2)),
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
Au.displayName = "@mantine/core/AlphaSlider";
Au.classes = gs.classes;
function Og({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), u = a * (1 - (1 - r + i) * s), f = i % 6;
  return {
    r: on([
      a,
      d,
      c,
      c,
      u,
      a
    ][f] * 255),
    g: on([
      u,
      a,
      a,
      d,
      c,
      c
    ][f] * 255),
    b: on([
      c,
      c,
      u,
      a,
      a,
      d
    ][f] * 255),
    a: on(o, 2)
  };
}
function ap(e, t) {
  const { r: n, g: o, b: r, a: s } = Og(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${on(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function ip({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${on(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function di(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function zg(e) {
  const { r: t, g: n, b: o } = Og(e);
  return `#${di(t)}${di(n)}${di(o)}`;
}
function DS(e) {
  const t = Math.round(e.a * 255);
  return `${zg(e)}${di(t)}`;
}
const Sc = {
  hex: zg,
  hexa: (e) => DS(e),
  rgb: (e) => ap(e, !1),
  rgba: (e) => ap(e, !0),
  hsl: (e) => ip(e, !1),
  hsla: (e) => ip(e, !0)
};
function hn(e, t) {
  return t ? e in Sc ? Sc[e](t) : Sc.hex(t) : "#000000";
}
const $S = { __staticSelector: "HueSlider" }, Lu = be((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = le("HueSlider", $S, e);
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
Lu.displayName = "@mantine/core/HueSlider";
Lu.classes = gs.classes;
function Fg({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...u }) {
  const { getStyles: f } = v.use(Il), [h, m] = v.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), g = v.useRef(h), { ref: y } = Nm(({ x: C, y: j }) => {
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
    const k = Em(j);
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
      /* @__PURE__ */ l.jsx(Iu, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Fg.displayName = "@mantine/core/Saturation";
function _g({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const u = v.use(Il), f = a.map((h, m) => /* @__PURE__ */ v.createElement(fr, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Hh, {
    size: "35%",
    color: P0(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(ae, {
    ...u.getStyles("swatches"),
    ...d,
    children: f
  });
}
_g.displayName = "@mantine/core/Swatches";
const OS = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, Bg = Ge((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": Qe(t, "cp-preview-size"),
  "--cp-width": Qe(t, "cp-width"),
  "--cp-body-spacing": Kt(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": Qe(t, "cp-thumb-size"),
  "--cp-saturation-height": Qe(t, "cp-saturation-height")
} })), Ll = be((e) => {
  const t = le("ColorPicker", OS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: u, onChange: f, onChangeEnd: h, withPicker: m, size: g, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: N, onColorSwatchClick: A, __staticSelector: O, mod: T, attributes: L, name: M, hiddenInputProps: V, ...z } = t, _ = _e({
    name: O,
    props: t,
    classes: Al,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: L,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: Bg
  }), D = v.useRef(c || "hex"), q = v.useRef(""), F = v.useRef(-1), R = v.useRef(!1), E = c === "hexa" || c === "rgba" || c === "hsla", [P, $, H] = kt({
    value: d,
    defaultValue: u,
    finalValue: "#FFFFFF",
    onChange: f
  }), [I, B] = v.useState(Vo(P)), X = () => {
    window.clearTimeout(F.current), R.current = !0;
  }, Q = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      R.current = !1;
    }, 200);
  }, re = (de) => {
    B((fe) => {
      const Ne = {
        ...fe,
        ...de
      };
      return q.current = hn(D.current, Ne), Ne;
    }), $(q.current);
  };
  return Ur(() => {
    typeof d == "string" && Ds(d) && !R.current && B(Vo(d));
  }, [d]), Ur(() => {
    D.current = c || "hex", $(hn(D.current, I));
  }, [c]), /* @__PURE__ */ l.jsx(Il, {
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
          ...V
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Fg, {
          value: I,
          onChange: re,
          onChangeEnd: ({ s: de, v: fe }) => h?.(hn(D.current, {
            ...I,
            s: de,
            v: fe
          })),
          color: P,
          size: g,
          focusable: C,
          saturationLabel: y,
          onScrubStart: X,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(Lu, {
              value: I.h,
              onChange: (de) => re({ h: de }),
              onChangeEnd: (de) => h?.(hn(D.current, {
                ...I,
                h: de
              })),
              size: g,
              focusable: C,
              "aria-label": x,
              onScrubStart: X,
              onScrubEnd: Q
            }), E && /* @__PURE__ */ l.jsx(Au, {
              value: I.a,
              onChange: (de) => re({ a: de }),
              onChangeEnd: (de) => {
                h?.(hn(D.current, {
                  ...I,
                  a: de
                }));
              },
              size: g,
              color: hn("hex", I),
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
        Array.isArray(j) && /* @__PURE__ */ l.jsx(_g, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: $,
          value: P,
          onChangeEnd: (de) => {
            const fe = hn(c, Vo(de));
            A?.(fe), h?.(fe), H || B(Vo(de));
          }
        })
      ]
    })
  });
});
Ll.classes = Al;
Ll.varsResolver = Bg;
Ll.displayName = "@mantine/core/ColorPicker";
function zS({ style: e, ...t }) {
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
var lp = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const cp = {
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
}, Vg = Ge((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": Qe(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": Qe(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": Qe(t, "ci-preview-size") }
})), ka = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], cp, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: u, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: g, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: N = "hex", wrapperProps: A, readOnly: O, withPicker: T, swatches: L, disabled: M, leftSection: V, rightSection: z, swatchesPerRow: _, fullWidth: D, ...q } = M0("ColorInput", cp, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: lp,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Vg
  }), { resolvedClassNames: R, resolvedStyles: E } = kl({
    classNames: n,
    styles: o,
    props: t
  }), [P, $] = v.useState(!1), [H, I] = v.useState(""), [B, X] = kt({
    value: m,
    defaultValue: g,
    finalValue: "",
    onChange: y
  }), { supported: Q, open: re } = q0(), de = /* @__PURE__ */ l.jsx(wn, {
    ...h,
    ...F("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => re().then((G) => {
      if (G?.sRGBHex) {
        const ie = hn(N, Vo(G.sRGBHex));
        X(ie), x?.(ie);
      }
    }).catch(() => {
    }),
    children: u || /* @__PURE__ */ l.jsx(zS, { ...F("eyeDropperIcon") })
  }), fe = (G) => {
    C?.(G), $(!0);
  }, Ne = (G) => {
    a && X(H), j?.(G), $(!1);
  }, oe = (G) => {
    w?.(G), $(!0);
  };
  return v.useEffect(() => {
    (Ds(B) || B.trim() === "") && I(B);
  }, [B]), Ur(() => {
    Ds(B) && X(hn(N, Vo(B)));
  }, [N]), /* @__PURE__ */ l.jsx(rn.Wrapper, {
    ...A,
    classNames: R,
    styles: E,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(Gt, {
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
      children: [/* @__PURE__ */ l.jsx(Gt.Target, { children: /* @__PURE__ */ l.jsx(rn, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: R,
        styles: E,
        disabled: M,
        __staticSelector: "ColorInput",
        onFocus: fe,
        onBlur: Ne,
        onClick: oe,
        spellCheck: !1,
        value: B,
        onChange: (G) => {
          const ie = G.currentTarget.value;
          X(ie), Ds(ie) && x?.(hn(N, Vo(ie)));
        },
        leftSection: V || (c ? /* @__PURE__ */ l.jsx(fr, {
          color: Ds(B) ? B : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || O,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !M && !O && Q ? de : null)
      }) }), /* @__PURE__ */ l.jsx(Gt.Dropdown, {
        onMouseDown: (G) => G.preventDefault(),
        className: lp.dropdown,
        children: /* @__PURE__ */ l.jsx(Ll, {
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
          onColorSwatchClick: () => f && $(!1),
          attributes: A.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
ka.classes = Zt.classes;
ka.varsResolver = Vg;
ka.displayName = "@mantine/core/ColorInput";
var Hg = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const FS = { orientation: "horizontal" }, qg = Ge((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? bt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": Qe(o, "divider-size")
} })), Dl = be((e) => {
  const t = le("Divider", FS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: u, labelPosition: f, mod: h, attributes: m, ...g } = t, y = _e({
    name: "Divider",
    classes: Hg,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: qg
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
      mod: { position: f },
      ...y("label"),
      children: u
    })
  });
});
Dl.classes = Hg;
Dl.varsResolver = qg;
Dl.displayName = "@mantine/core/Divider";
const Ug = Do((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: u, ref: f, ...h } = le("FileButton", null, e), m = v.useRef(null), g = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return qh(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: y,
    ref: it(f, m),
    name: s,
    form: a,
    capture: d,
    ...u
  }), n({
    onClick: g,
    ...h
  })] });
});
Ug.displayName = "@mantine/core/FileButton";
const _S = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), BS = {
  valueComponent: _S,
  size: "sm"
}, $l = Do((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "FileInput"
  ], BS, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: u, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: g, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: N, resetRef: A, classNames: O, styles: T, attributes: L, ...M } = t, V = v.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = kl({
    classNames: O,
    styles: T,
    props: t
  }), [D, q] = kt({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(D) ? D.length !== 0 : D !== null, R = /* @__PURE__ */ l.jsx(jl, {
    ...g,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), E = h && F && !y;
  return v.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && V.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Ug, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: u,
    resetRef: it(V, A),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(Zt, {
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
      size: j,
      classNames: O,
      styles: T,
      attributes: L,
      children: F ? /* @__PURE__ */ l.jsx(f, { value: D }) : /* @__PURE__ */ l.jsx(rn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: L,
        children: k
      })
    })
  });
});
$l.classes = Zt.classes;
$l.displayName = "@mantine/core/FileInput";
const VS = [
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
], dp = {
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
function up(e) {
  Object.keys(dp).forEach((t) => {
    e.style.setProperty(t, dp[t], "important");
  });
}
function HS(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of VS) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let ft = null;
function qS(e, t, n = 1, o = 1 / 0) {
  ft || (ft = document.createElement("textarea"), ft.setAttribute("tabindex", "-1"), ft.setAttribute("aria-hidden", "true"), ft.setAttribute("aria-label", "autosize measurement"), up(ft)), ft.parentNode === null && document.body.appendChild(ft);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    ft.style[h] = a[h];
  }), up(ft), ft.value = t;
  let c = i === "border-box" ? ft.scrollHeight + s : ft.scrollHeight - r;
  ft.value = t, c = i === "border-box" ? ft.scrollHeight + s : ft.scrollHeight - r, ft.value = "x";
  const d = ft.scrollHeight - r;
  let u = d * n;
  i === "border-box" && (u = u + r + s), c = Math.max(u, c);
  let f = d * o;
  return i === "border-box" && (f = f + r + s), c = Math.min(f, c), [c, d];
}
function US({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = v.useRef(null), i = it(a, o), c = v.useRef(0), d = v.useRef(0), u = () => {
    const m = a.current;
    if (!m) return;
    const g = HS(m);
    if (!g) return;
    const [y] = qS(g, m.value || m.placeholder || "x", t, e);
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
const Qo = be((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = le([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Pm() !== "test", u = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(Zt, {
    component: d ? US : "textarea",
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
Qo.classes = Zt.classes;
Qo.displayName = "@mantine/core/Textarea";
const [WS, vs] = lo("Modal component was not found in tree");
var uo = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const Ol = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalBody", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(Qm, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Ol.classes = uo;
Ol.displayName = "@mantine/core/ModalBody";
const zl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalCloseButton", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(eg, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
zl.classes = uo;
zl.displayName = "@mantine/core/ModalCloseButton";
const Fl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = le("ModalContent", null, e), d = vs(), u = d.scrollAreaComponent || eS;
  return /* @__PURE__ */ l.jsx(tg, {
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
Fl.classes = uo;
Fl.displayName = "@mantine/core/ModalContent";
const _l = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalHeader", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(ng, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
_l.classes = uo;
_l.displayName = "@mantine/core/ModalHeader";
const Bl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalOverlay", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(og, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Bl.classes = uo;
Bl.displayName = "@mantine/core/ModalOverlay";
const KS = {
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
}, Wg = Ge((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : _t(t),
  "--modal-size": Qe(n, "modal-size"),
  "--modal-y-offset": Ze(o),
  "--modal-x-offset": Ze(r)
} })), Ca = be((e) => {
  const t = le("ModalRoot", KS, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: u, fullScreen: f, centered: h, xOffset: m, __staticSelector: g, attributes: y, ...x } = t, w = _e({
    name: g,
    classes: uo,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Wg
  });
  return /* @__PURE__ */ l.jsx(WS, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: f
    },
    children: /* @__PURE__ */ l.jsx(Zm, {
      ...w("root"),
      "data-full-screen": f || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === On.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ca.classes = uo;
Ca.varsResolver = Wg;
Ca.displayName = "@mantine/core/ModalRoot";
const Kg = v.createContext(null);
function Gg({ children: e }) {
  const [t, n] = v.useState([]), [o, r] = v.useState(ir("modal")), [s] = v.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Kg, {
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
Gg.displayName = "@mantine/core/ModalStack";
const Vl = be((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = le("ModalTitle", null, e), i = vs();
  return /* @__PURE__ */ l.jsx(rg, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
Vl.classes = uo;
Vl.displayName = "@mantine/core/ModalTitle";
const GS = {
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
}, lt = be((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: u, ...f } = le("Modal", GS, e), h = v.use(Kg), m = !!t || r, g = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return v.useEffect(() => {
    h && d && (c ? h.addModal(d, u || ir("modal")) : h.removeModal(d));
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
    children: [n && /* @__PURE__ */ l.jsx(Bl, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(Fl, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(_l, { children: [t && /* @__PURE__ */ l.jsx(Vl, { children: t }), r && /* @__PURE__ */ l.jsx(zl, { ...s })] }), /* @__PURE__ */ l.jsx(Ol, { children: a })]
    })]
  });
});
lt.classes = uo;
lt.displayName = "@mantine/core/Modal";
lt.Root = Ca;
lt.Overlay = Bl;
lt.Content = Fl;
lt.Body = Ol;
lt.Header = _l;
lt.Title = Vl;
lt.CloseButton = zl;
lt.Stack = Gg;
function YS(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function XS(e) {
  return "group" in e;
}
function Du({ data: e }) {
  if (XS(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(Du, { data: s }, s.value));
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
Du.displayName = "@mantine/core/NativeSelectOption";
const JS = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Io = be((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = le([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], JS, e), c = pg(t).map((d, u) => /* @__PURE__ */ l.jsx(Du, { data: d }, u));
  return /* @__PURE__ */ l.jsx(Zt, {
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
Io.classes = Zt.classes;
Io.displayName = "@mantine/core/NativeSelect";
function Yg(e, t) {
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
function ZS(e) {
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
function QS(e) {
  return typeof e == "number" && isNaN(e);
}
function Xg(e) {
  return wo(e) || QS(e) || typeof e == "number" && !isFinite(e);
}
function Jg(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function ek(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function tk(e, t, n) {
  var o = ek(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function fp(e) {
  var t = v.useRef(e);
  t.current = e;
  var n = v.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function $u(e, t) {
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
function nk(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Zg(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function pp(e, t) {
  return Array(t + 1).join(e);
}
function Qg(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + pp("0", Math.abs(a)) + r : a >= i ? r = r + pp("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function hp(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = $u(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), u = d.split("."), f = s;
  s && Number(u[0]) && (f = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, u[0]));
  var h = Zg(u[1] || "", t, n), m = i ? "-" : "", g = o ? "." : "";
  return "" + m + f + g + h;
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
var ev = ZS(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), ok = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function rk(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function kc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function sk() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function ak(e) {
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
function ik(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function lk(e, t, n, o, r, s, a) {
  a === void 0 && (a = ik);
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
function mp(e, t, n, o) {
  var r = e.length;
  if (t = rk(t, 0, r), o === "left") {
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
function ck(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(Gs(e[n]) || Gs(e[n - 1]));
  return t;
}
function tv(e, t, n, o, r, s) {
  s === void 0 && (s = vo);
  var a = fp(function(g, y) {
    var x, w;
    return Xg(g) ? (w = "", x = "") : typeof g == "number" || y ? (w = typeof g == "number" ? Qg(g) : g, x = o(w)) : (w = r(g, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = v.useState(function() {
    return a(wo(e) ? t : e, n);
  }), c = i[0], d = i[1], u = fp(function(g, y) {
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
function dk(e) {
  return e.replace(/[^0-9]/g, "");
}
function uk(e) {
  return e;
}
function fk(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = uk);
  var i = e.removeFormatting;
  i === void 0 && (i = dk);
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
  C === void 0 && (C = ck);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = Gs);
  var k = e.isCharacterSame, N = Yg(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), A = tv(w, c, !!d, a, i, u), O = A[0], T = O.formattedValue, L = O.numAsString, M = A[1], V = v.useRef(), z = v.useRef({ formattedValue: T, numAsString: L }), _ = function(U, Y) {
    z.current = { formattedValue: U.formattedValue, numAsString: U.value }, M(U, Y);
  }, D = v.useState(!1), q = D[0], F = D[1], R = v.useRef(null), E = v.useRef({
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
  }, H = function(U, Y, se) {
    U.selectionStart === 0 && U.selectionEnd === U.value.length || (_o(U, Y), E.current.setCaretTimeout = setTimeout(function() {
      U.value === se && U.selectionStart !== Y && _o(U, Y);
    }, 0));
  }, I = function(U, Y, se) {
    return mp(U, Y, C(U), se);
  }, B = function(U, Y, se) {
    var Pe = C(Y), Oe = lk(Y, T, U, se, Pe, j, k);
    return Oe = mp(Y, Oe, Pe), Oe;
  }, X = function(U) {
    var Y = U.formattedValue;
    Y === void 0 && (Y = "");
    var se = U.input, Pe = U.source, Oe = U.event, xe = U.numAsString, ke;
    if (se) {
      var ct = U.inputValue || se.value, Ve = kc(se);
      se.value = Y, ke = B(ct, Y, Ve), ke !== void 0 && H(se, ke, Y);
    }
    Y !== T && _($(Y, xe), { event: Oe, source: Pe });
  };
  v.useEffect(function() {
    var U = z.current, Y = U.formattedValue, se = U.numAsString;
    (T !== Y || L !== se) && _($(T, L), {
      event: void 0,
      source: Kr.props
    });
  }, [T, L]);
  var Q = R.current ? kc(R.current) : void 0, re = typeof window < "u" ? v.useLayoutEffect : v.useEffect;
  re(function() {
    var U = R.current;
    if (T !== z.current.formattedValue && U) {
      var Y = B(z.current.formattedValue, T, Q);
      U.value = T, H(U, Y, T);
    }
  }, [T]);
  var de = function(U, Y, se) {
    var Pe = Y.target, Oe = V.current ? ok(V.current, Pe.selectionEnd) : ev(T, U), xe = Object.assign(Object.assign({}, Oe), { lastValue: T }), ke = i(U, xe), ct = P(ke);
    if (ke = i(ct, void 0), f && !f($(ct, ke))) {
      var Ve = Y.target, Se = kc(Ve), Pt = B(U, T, Se);
      return Ve.value = T, H(Ve, Pt, T), !1;
    }
    return X({
      formattedValue: ct,
      numAsString: ke,
      inputValue: U,
      event: Y,
      source: se,
      input: Y.target
    }), !0;
  }, fe = function(U, Y) {
    Y === void 0 && (Y = 0);
    var se = U.selectionStart, Pe = U.selectionEnd;
    V.current = { selectionStart: se, selectionEnd: Pe + Y };
  }, Ne = function(U) {
    var Y = U.target, se = Y.value, Pe = de(se, U, Kr.event);
    Pe && h(U), V.current = void 0;
  }, oe = function(U) {
    var Y = U.target, se = U.key, Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
    xe === void 0 && (xe = "");
    var ke;
    se === "ArrowLeft" || se === "Backspace" ? ke = Math.max(Pe - 1, 0) : se === "ArrowRight" ? ke = Math.min(Pe + 1, xe.length) : se === "Delete" && (ke = Pe);
    var ct = 0;
    se === "Delete" && Pe === Oe && (ct = 1);
    var Ve = se === "ArrowLeft" || se === "ArrowRight";
    if (ke === void 0 || Pe !== Oe && !Ve) {
      m(U), fe(Y, ct);
      return;
    }
    var Se = ke;
    if (Ve) {
      var Pt = se === "ArrowLeft" ? "left" : "right";
      Se = I(xe, ke, Pt), Se !== ke && U.preventDefault();
    } else se === "Delete" && !j(xe[ke]) ? Se = I(xe, ke, "right") : se === "Backspace" && !j(xe[ke]) && (Se = I(xe, ke, "left"));
    Se !== ke && H(Y, Se, xe), m(U), fe(Y, ct);
  }, G = function(U) {
    var Y = U.target, se = function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      if (xe === void 0 && (xe = ""), Pe === Oe) {
        var ke = I(xe, Pe);
        ke !== Pe && H(Y, ke, xe);
      }
    };
    se(), requestAnimationFrame(function() {
      se();
    }), g(U), fe(Y);
  }, ie = function(U) {
    U.persist && U.persist();
    var Y = U.target, se = U.currentTarget;
    R.current = Y, E.current.focusTimeout = setTimeout(function() {
      var Pe = Y.selectionStart, Oe = Y.selectionEnd, xe = Y.value;
      xe === void 0 && (xe = "");
      var ke = I(xe, Pe);
      ke !== Pe && !(Pe === 0 && Oe === xe.length) && H(Y, ke, xe), y(Object.assign(Object.assign({}, U), { currentTarget: se }));
    }, 0);
  }, me = function(U) {
    R.current = null, clearTimeout(E.current.focusTimeout), clearTimeout(E.current.setCaretTimeout), x(U);
  }, ge = q && sk() ? "numeric" : void 0, te = Object.assign({ inputMode: ge }, N, {
    type: t,
    value: T,
    onChange: Ne,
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
function gp(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = Hl(t), d = c.thousandSeparator, u = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && o, h = $u(e, a), m = h.beforeDecimal, g = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (g = Zg(g, n, !!o)), d && (m = tk(m, d, i)), r && (m = r + m), s && (g = g + s), y && (m = "-" + m), e = m + (f && u || "") + g, e;
}
function Hl(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function pk(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function hk(e, t) {
  return new RegExp("(^-)|[0-9]|" + Jg(e), "g");
}
function mk(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function gk(e, t, n) {
  var o;
  t === void 0 && (t = ak(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, u = d.start, f = d.end, h = Hl(n), m = h.allowedDecimalSeparators, g = h.decimalSeparator, y = e[f] === g;
  if (Gs(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - u === 1 && m.indexOf(e[u]) !== -1) {
    var x = i === 0 ? "" : g;
    e = e.substring(0, u) + x + e.substring(u + 1, e.length);
  }
  var w = function(R, E, P) {
    var $ = !1, H = !1;
    s.startsWith("-") ? $ = !1 : R.startsWith("--") ? ($ = !1, H = !0) : a.startsWith("-") && R.length === a.length ? $ = !1 : R[0] === "-" && ($ = !0);
    var I = $ ? 1 : 0;
    return H && (I = 2), I && (R = R.substring(I), E -= I, P -= I), { value: R, start: E, end: P, hasNegation: $ };
  }, C = w(e, u, f), j = C.hasNegation;
  o = C, e = o.value, u = o.start, f = o.end;
  var k = w(t.lastValue, c.start, c.end), N = k.start, A = k.end, O = k.value, T = e.substring(u, f);
  e.length && O.length && (N > O.length - a.length || A < s.length) && !(T && a.startsWith(T)) && (e = O);
  var L = 0;
  e.startsWith(s) ? L += s.length : u < s.length && (L = u), e = e.substring(L), f -= L;
  var M = e.length, V = e.length - a.length;
  e.endsWith(a) ? M = V : (f > V || f > e.length - a.length) && (M = f), e = e.substring(0, M), e = pk(j ? "-" + e : e, r), e = (e.match(hk(g)) || []).join("");
  var z = e.indexOf(g);
  e = e.replace(new RegExp(Jg(g), "g"), function(R, E) {
    return E === z ? "." : "";
  });
  var _ = $u(e, r), D = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function vk(e, t) {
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
function yk(e) {
  var t = Hl(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function bk(e) {
  e = yk(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = vo);
  var s = e.onBlur;
  s === void 0 && (s = vo);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, g = Yg(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = Hl(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(F) {
    return gp(F, e);
  }, j = function(F, R) {
    return gk(F, R, e);
  }, k = wo(f) ? u : f, N = h ?? mk(k, d, t);
  wo(f) ? wo(u) || (N = N || typeof u == "number") : N = N || typeof f == "number";
  var A = function(F) {
    return Xg(F) ? F : (typeof F == "number" && (F = Qg(F)), N && typeof i == "number" ? hp(F, i, !!c) : F);
  }, O = tv(A(f), A(u), !!N, C, j, m), T = O[0], L = T.numAsString, M = T.formattedValue, V = O[1], z = function(F) {
    var R = F.target, E = F.key, P = R.selectionStart, $ = R.selectionEnd, H = R.value;
    if (H === void 0 && (H = ""), (E === "Backspace" || E === "Delete") && $ < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== $) {
      r(F);
      return;
    }
    E === "Backspace" && H[0] === "-" && P === d.length + 1 && n && _o(R, 1), i && c && (E === "Backspace" && H[P - 1] === x ? (_o(R, P - 1), F.preventDefault()) : E === "Delete" && H[P] === x && F.preventDefault()), w?.includes(E) && H[P] === x && _o(R, P + 1);
    var I = a === !0 ? "," : a;
    E === "Backspace" && H[P - 1] === I && _o(R, P - 1), E === "Delete" && H[P] === I && _o(R, P + 1), r(F);
  }, _ = function(F) {
    var R = L;
    if (R.match(/\d/g) || (R = ""), o || (R = nk(R)), c && i && (R = hp(R, i, c)), R !== L) {
      var E = gp(R, e);
      V({
        formattedValue: E,
        value: R,
        floatValue: parseFloat(R)
      }, {
        event: F,
        source: Kr.event
      });
    }
    s(F);
  }, D = function(F) {
    return F === x ? !0 : Gs(F);
  }, q = function(F) {
    var R = F.currentValue, E = F.lastValue, P = F.formattedValue, $ = F.currentValueIndex, H = F.formattedValueIndex, I = R[$], B = P[H], X = ev(E, R), Q = X.to, re = function(de) {
      return j(de).indexOf(".") + d.length;
    };
    return f === 0 && c && i && R[Q.start] === x && re(R) < $ && re(P) > H ? !1 : $ >= Q.start && $ < Q.end && w && w.includes(I) && B === x ? !0 : I === B;
  };
  return Object.assign(Object.assign({}, g), {
    value: M,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: q,
    onValueChange: V,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(F) {
      return vk(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function wk(e) {
  var t = bk(e);
  return Tr.createElement(fk, Object.assign({}, t));
}
function vp(e, t) {
  return /\d/.test(e) || e === t;
}
function xk(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) vp(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (vp(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function jk(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function Sk(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, g, y) => (s.has(g) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], u = i.filter((m) => a[m] === d).length, f = r === "wan" ? 4 : 3;
  let h = -1;
  return u === 1 && (d === t ? h = c : d === n ? h = jk(e, c + 1) === f ? -1 : c : h = c), a.map((m, g) => g === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function yp({ direction: e, style: t, ...n }) {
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
var ad = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const kk = /^(0\.0*|-0(\.0*)?)$/, bp = /^-?0\d+(\.\d+)?\.?$/, Ck = /\.\d*0$/, nv = /^-?\d+\.$/;
function id(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function Cc(e) {
  return typeof e == "bigint";
}
function Ec(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || id(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function ov(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function Nc(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || ov(e, t);
}
function $s(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function Ua(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function ui(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function Ek(e) {
  return e.toString().replace(".", "").length;
}
function Nk(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && Ek(t) < 14 && t !== "";
}
function Pk(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const Pc = {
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
}, rv = Ge((e, { size: t }) => ({ controls: { "--ni-chevron-size": Qe(t, "ni-chevron-size") } }));
function wp(e, t) {
  return t ? `${e}.` : e;
}
function Tk(e, t) {
  const n = nv.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? wp(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : ko(r, t.min, t.max);
  return !t.trim && s === r ? e : wp(s, n);
}
function Mk(e, t) {
  if (e === "" || e === "-") return e;
  const n = $s(e);
  return n === null ? e : t.clampBehavior === "blur" ? ui(n, t.min, t.max) : n;
}
const Gr = Do((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], Pc, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: u, max: f, min: h, step: m, hideControls: g, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: N, onKeyDownCapture: A, handlersRef: O, startValue: T, disabled: L, rightSectionPointerEvents: M, allowNegative: V, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: R, withKeyboardEvents: E, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: $, selectAllOnFocus: H, onMinReached: I, onMaxReached: B, onFocus: X, attributes: Q, ref: re, ...de } = t, fe = V ?? !0, Ne = R ?? !0, oe = _e({
    name: "NumberInput",
    classes: ad,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: rv
  }), { resolvedClassNames: G, resolvedStyles: ie } = kl({
    classNames: o,
    styles: r,
    props: t
  }), me = v.useRef(Cc(d) || Cc(u) ? "bigint" : "number");
  Cc(d) ? me.current = "bigint" : typeof d == "number" && (me.current = "number");
  const ge = me.current === "bigint", [te, K] = kt({
    value: d,
    defaultValue: u,
    finalValue: "",
    onChange: i
  }), U = F !== void 0 && q !== void 0, Y = v.useRef(null), se = v.useRef(null), Pe = v.useRef(0), Oe = typeof h == "number" ? h : void 0, xe = typeof f == "number" ? f : void 0, ke = typeof m == "number" ? m : Pc.step, ct = typeof T == "number" ? T : Pc.startValue, Ve = Ua(h), Se = Ua(f), Pt = Ua(m) ?? BigInt(1), ze = Ua(T) ?? BigInt(0), tt = (ee) => !ov(ee, fe) || Ne && bp.test(ee) ? ee : $s(ee) ?? ee, Nn = (ee) => {
    const ue = Number(ee);
    return Number.isSafeInteger(ue) ? ue : void 0;
  }, Bt = (ee, ue) => {
    ue.source === "event" && K(ge ? tt(ee.value) : Nk(ee.floatValue, ee.value) && !kk.test(ee.value) && !(Ne && bp.test(ee.value)) && !Ck.test(ee.value) && !nv.test(ee.value) ? ee.floatValue : ee.value), c?.(ee, ue);
  }, fn = (ee) => {
    const ue = String(ee).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ue ? Math.max(0, (ue[1] ? ue[1].length : 0) - (ue[2] ? +ue[2] : 0)) : 0;
  }, Vt = (ee) => {
    Y.current && typeof ee < "u" && Y.current.setSelectionRange(ee, ee);
  }, fo = v.useRef(Yc);
  fo.current = () => {
    if (ge) {
      if (!Nc(te, fe)) return;
      let Je;
      const We = te;
      if (typeof We == "bigint") {
        const Ye = We + Pt;
        Se !== void 0 && Ye > Se && B?.(), Je = Se !== void 0 && Ye > Se ? Se : Ye;
      } else if (typeof We == "string" && We !== "") {
        const Ye = $s(We);
        if (Ye === null) return;
        const Ht = Ye + Pt;
        Se !== void 0 && Ht > Se && B?.(), Je = Se !== void 0 && Ht > Se ? Se : Ht;
      } else Je = ui(ze, Ve, Se);
      const Te = Je.toString();
      K(Je), c?.({
        floatValue: Nn(Je),
        formattedValue: Te,
        value: Te
      }, { source: "increment" }), setTimeout(() => Vt(Y.current?.value.length), 0);
      return;
    }
    if (!Ec(te)) return;
    let ee;
    const ue = fn(te), vt = fn(ke), tn = Math.max(ue, vt), De = 10 ** tn;
    if (!id(te) && (typeof te != "number" || Number.isNaN(te))) ee = ko(ct, Oe, xe);
    else if (xe !== void 0) {
      const Je = (Math.round(Number(te) * De) + Math.round(ke * De)) / De;
      Je > xe && B?.(), ee = Je <= xe ? Je : xe;
    } else ee = (Math.round(Number(te) * De) + Math.round(ke * De)) / De;
    const qe = ee.toFixed(tn);
    K(parseFloat(qe)), c?.({
      floatValue: parseFloat(qe),
      formattedValue: qe,
      value: qe
    }, { source: "increment" }), setTimeout(() => Vt(Y.current?.value.length), 0);
  };
  const po = v.useRef(Yc);
  po.current = () => {
    if (ge) {
      if (!Nc(te, fe)) return;
      let We;
      const Te = Ve !== void 0 ? Ve : fe ? void 0 : BigInt(0), Ye = te;
      if (typeof Ye == "bigint") {
        const pn = Ye - Pt;
        Te !== void 0 && pn < Te && I?.(), We = Te !== void 0 && pn < Te ? Te : pn;
      } else if (typeof Ye == "string" && Ye !== "") {
        const pn = $s(Ye);
        if (pn === null) return;
        const wr = pn - Pt;
        Te !== void 0 && wr < Te && I?.(), We = Te !== void 0 && wr < Te ? Te : wr;
      } else We = ui(ze, Te, Se);
      const Ht = We.toString();
      K(We), c?.({
        floatValue: Nn(We),
        formattedValue: Ht,
        value: Ht
      }, { source: "decrement" }), setTimeout(() => Vt(Y.current?.value.length), 0);
      return;
    }
    if (!Ec(te)) return;
    let ee;
    const ue = Oe !== void 0 ? Oe : fe ? Number.MIN_SAFE_INTEGER : 0, vt = fn(te), tn = fn(ke), De = Math.max(vt, tn), qe = 10 ** De;
    if (!id(te) && typeof te != "number" || Number.isNaN(te)) ee = ko(ct, ue, xe);
    else {
      const We = (Math.round(Number(te) * qe) - Math.round(ke * qe)) / qe;
      ue !== void 0 && We < ue && I?.(), ee = ue !== void 0 && We < ue ? ue : We;
    }
    const Je = ee.toFixed(De);
    K(parseFloat(Je)), c?.({
      floatValue: parseFloat(Je),
      formattedValue: Je,
      value: Je
    }, { source: "decrement" }), setTimeout(() => Vt(Y.current?.value.length), 0);
  };
  const dt = (ee) => {
    const ue = ee.clipboardData.getData("text"), vt = de.decimalSeparator || ".", tn = de.thousandSeparator === !0 ? "," : de.thousandSeparator === !1 ? void 0 : de.thousandSeparator, De = Sk(ue, {
      decimalSeparator: vt,
      thousandSeparator: tn,
      allowedDecimalSeparators: $ || [".", ","],
      thousandsGroupStyle: de.thousandsGroupStyle
    });
    if (De !== ue) {
      ee.preventDefault();
      const qe = Y.current;
      if (qe) {
        const Je = qe.selectionStart ?? 0, We = qe.selectionEnd ?? 0, Te = qe.value, Ye = Te.substring(0, Je) + De + Te.substring(We);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(qe, Ye), qe.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Ht = Je + De.length;
        setTimeout(() => Vt(xk(Ye, Ht, qe.value, vt)), 0);
      }
    }
    de.onPaste?.(ee);
  }, en = (ee) => {
    N?.(ee), !(z || !E) && (ee.key === "ArrowUp" && (ee.preventDefault(), fo.current?.()), ee.key === "ArrowDown" && (ee.preventDefault(), po.current?.()));
  }, zo = (ee) => {
    if (A?.(ee), ee.key === "Backspace") {
      const ue = Y.current;
      ue && ue.selectionStart === 0 && ue.selectionStart === ue.selectionEnd && (ee.preventDefault(), window.setTimeout(() => Vt(0), 0));
    }
  }, br = (ee) => {
    H && window.setTimeout(() => Y.current?.select(), 0), X?.(ee);
  }, Fo = (ee) => {
    let ue = te;
    ge ? (w === "blur" && typeof ue == "bigint" && (ue = ui(ue, Ve, Se)), P && typeof ue == "string" && (ue = Mk(ue, {
      min: Ve,
      max: Se,
      clampBehavior: w
    }))) : typeof ue == "number" ? w === "blur" && (ue = ko(ue, Oe, xe)) : typeof ue == "string" && (ue = Tk(ue, {
      min: Oe,
      max: xe,
      trim: !!P && fn(ue) < 15,
      clamp: w === "blur"
    })), te !== ue && K(ue), C?.(ee);
  };
  qh(O, {
    increment: fo.current,
    decrement: po.current
  });
  const Fn = (ee) => {
    ee ? fo.current?.() : po.current?.(), Pe.current += 1;
  }, W = (ee) => {
    if (Fn(ee), U) {
      const ue = typeof q == "number" ? q : q(Pe.current);
      se.current = window.setTimeout(() => W(ee), ue);
    }
  }, we = (ee, ue) => {
    ee.preventDefault(), Y.current?.focus(), Fn(ue), U && (se.current = window.setTimeout(() => W(ue), F));
  }, Fe = () => {
    se.current && window.clearTimeout(se.current), se.current = null, Pe.current = 0;
  }, _n = /* @__PURE__ */ l.jsxs("div", {
    ...oe("controls"),
    children: [/* @__PURE__ */ l.jsx(An, {
      ...oe("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && xe !== void 0 && te >= xe || typeof te == "bigint" && Se !== void 0 && te >= Se,
      mod: { direction: "up" },
      onMouseDown: (ee) => ee.preventDefault(),
      onPointerDown: (ee) => {
        we(ee, !0);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(yp, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(An, {
      ...oe("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: L || typeof te == "number" && Oe !== void 0 && te <= Oe || typeof te == "bigint" && Ve !== void 0 && te <= Ve,
      mod: { direction: "down" },
      onMouseDown: (ee) => ee.preventDefault(),
      onPointerDown: (ee) => {
        we(ee, !1);
      },
      onPointerUp: Fe,
      onPointerLeave: Fe,
      children: /* @__PURE__ */ l.jsx(yp, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(Zt, {
    component: wk,
    allowNegative: V,
    className: to(ad.root, n),
    size: _,
    ...de,
    inputMode: ge ? "numeric" : "decimal",
    readOnly: z,
    disabled: L,
    value: typeof te == "bigint" ? te.toString() : te,
    getInputRef: it(re, Y),
    onValueChange: Bt,
    rightSection: g || z || !(ge ? Nc(te, fe) : Ec(te)) ? y : y || _n,
    classNames: G,
    styles: ie,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: ge ? 0 : j ? k : 0,
    onPaste: dt,
    onFocus: br,
    onKeyDown: en,
    onKeyDownCapture: zo,
    rightSectionPointerEvents: M ?? (L ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: R,
    allowedDecimalSeparators: $,
    onBlur: Fo,
    attributes: Q,
    isAllowed: (ee) => {
      if (!(!x || x(ee))) return !1;
      if (w !== "strict") return !0;
      if (!ge) return Pk(ee.floatValue, Oe, xe);
      if (ee.value === "" || ee.value === "-") return !0;
      const ue = $s(ee.value);
      return ue === null ? !0 : (Ve === void 0 || ue >= Ve) && (Se === void 0 || ue <= Se);
    }
  });
});
Gr.classes = {
  ...Zt.classes,
  ...ad
};
Gr.varsResolver = rv;
Gr.displayName = "@mantine/core/NumberInput";
const Ou = v.createContext(null), zu = Do(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...u } = le("RadioGroup", null, e), f = cn(i), [h, m] = kt({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), g = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Ou, {
    value: {
      value: h,
      onChange: g,
      size: r,
      name: f,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(rn.Wrapper, {
      size: r,
      ...s,
      ...u,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(jg, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
zu.classes = rn.Wrapper.classes;
zu.displayName = "@mantine/core/RadioGroup";
var sv = { card: "m_9dc8ae12" };
const av = v.createContext(null), Rk = { withBorder: !0 }, iv = Ge((e, { radius: t }) => ({ card: { "--card-radius": _t(t) } })), ql = be((e) => {
  const t = le("RadioCard", Rk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: u, value: f, onClick: h, name: m, onKeyDown: g, attributes: y, ...x } = t, w = _e({
    name: "RadioCard",
    classes: sv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: iv,
    rootSelector: "card"
  }), { dir: C } = hl(), j = v.use(Ou), k = typeof c == "boolean" ? c : j?.value === f || !1, N = m || j?.name, A = (O) => {
    if (g?.(O), !!N && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(O.nativeEvent.code)) {
      O.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${N}"]`)), L = T.findIndex((z) => z === O.target), M = L + 1 >= T.length ? 0 : L + 1, V = L - 1 < 0 ? T.length - 1 : L - 1;
      O.nativeEvent.code === "ArrowDown" && (T[M].focus(), T[M].click()), O.nativeEvent.code === "ArrowUp" && (T[V].focus(), T[V].click()), O.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? V : M].focus(), T[C === "ltr" ? V : M].click()), O.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? M : V].focus(), T[C === "ltr" ? M : V].click());
    }
  };
  return /* @__PURE__ */ l.jsx(av, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(An, {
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
ql.displayName = "@mantine/core/RadioCard";
ql.classes = sv;
ql.varsResolver = iv;
var lv = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const Ik = { icon: Uh }, cv = Ge((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Sl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": Qe(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : _t(t),
    "--radio-color": s === "outline" ? c : bt(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${Qe(o, "radio-size")} * 0.4)` : Qe(o, "radio-icon-size"),
    "--radio-icon-color": r ? bt(r, e) : wa(a, e) ? ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ul = be((e) => {
  const t = le("RadioIndicator", Ik, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: u, iconColor: f, autoContrast: h, checked: m, mod: g, variant: y, disabled: x, attributes: w, ...C } = t, j = _e({
    name: "RadioIndicator",
    classes: lv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: cv,
    rootSelector: "indicator"
  }), k = v.use(av), N = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(ae, {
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
Ul.displayName = "@mantine/core/RadioIndicator";
Ul.classes = lv;
Ul.varsResolver = cv;
var dv = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const Ak = {
  labelPosition: "right",
  withErrorStyles: !0
}, uv = Ge((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Sl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": Qe(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : _t(n),
    "--radio-color": s === "outline" ? c : bt(o, e),
    "--radio-icon-color": r ? bt(r, e) : wa(a, e) ? ms({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": Qe(t, "radio-icon-size")
  } };
}), Ut = be((e) => {
  const t = le("Radio", Ak, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: u, labelPosition: f, description: h, error: m, radius: g, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = Uh, rootRef: k, iconColor: N, onChange: A, mod: O, attributes: T, withErrorStyles: L, checked: M, ...V } = t, z = _e({
    name: "Radio",
    classes: dv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: uv
  }), _ = v.use(Ou), D = _?.size ?? d, q = t.size ? d : D, { styleProps: F, rest: R } = Sm(V), E = cn(c), P = [
    h ? `${E}-description` : void 0,
    m && typeof m != "boolean" ? `${E}-error` : void 0,
    R["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, $ = _ ? _.value === R.value : void 0, H = {
    checked: $ ?? M,
    name: R.name ?? _?.name,
    onChange: (I) => {
      _?.onChange(I), A?.(I);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(Ru, {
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
    "data-checked": ($ ?? M) || void 0,
    variant: x,
    ref: k,
    mod: O,
    attributes: T,
    ...F,
    ...C,
    children: /* @__PURE__ */ l.jsxs(ae, {
      ...z("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(ae, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...R,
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
Ut.classes = dv;
Ut.varsResolver = uv;
Ut.displayName = "@mantine/core/Radio";
Ut.Group = zu;
Ut.Card = ql;
Ut.Indicator = Ul;
function Lk({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = v.useState(n), s = v.useRef(null), { x: a, y: i, elements: c, refs: d, update: u, placement: f } = Wh({
    placement: t,
    middleware: [Kh({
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
      const x = Ew(d.floating.current);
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
var Wl = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const Dk = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: ir("popover")
}, fv = Ge((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : _t(t),
  "--tooltip-bg": n ? bt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Kl = be((e) => {
  const t = le("TooltipFloating", Dk, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: u, color: f, label: h, offset: m, position: g, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: N, attributes: A, ref: O, ...T } = t, L = ur(), M = _e({
    name: "TooltipFloating",
    props: t,
    classes: Wl,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: A,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: fv
  }), { handleMouseMove: V, x: z, y: _, opened: D, boundaryRef: q, floating: F, setOpened: R } = Lk({
    offset: m,
    position: g,
    defaultOpened: C
  }), E = ml(n);
  if (!E) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = it(q, Jd(E), O), $ = E.props, H = (B) => {
    $.onMouseEnter?.(B), V(B), R(!0);
  }, I = (B) => {
    $.onMouseLeave?.(B), R(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ei, {
    ...N,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(ae, {
      ...T,
      ...M("tooltip", { style: {
        ...zi(s, L),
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
Kl.classes = Wl;
Kl.varsResolver = fv;
Kl.displayName = "@mantine/core/TooltipFloating";
const pv = v.createContext({ withinGroup: !1 }), $k = {
  openDelay: 0,
  closeDelay: 0
};
function Fu(e) {
  const { openDelay: t, closeDelay: n, children: o } = le("TooltipGroup", $k, e);
  return /* @__PURE__ */ l.jsx(pv, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Nw, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Fu.displayName = "@mantine/core/TooltipGroup";
Fu.extend = (e) => e;
function Ok(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function zk(e) {
  const t = Ok(e.middlewares), n = [Dw(e.offset)];
  return t.shift && n.push(Kh(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Af() : Af(t.flip)), n.push($w({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? vc() : vc(t.inline)) : e.inline && n.push(vc()), n;
}
function Fk(e) {
  const [t, n] = v.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = v.use(pv).withinGroup, s = cn(), a = v.useCallback((N) => {
    n(N), N && x(s);
  }, [s]), { x: i, y: c, context: d, refs: u, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Wh({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: zk(e),
    whileElementsMounted: Ow
  }), { delay: g, currentId: y, setCurrentId: x } = Pw(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Tw([
    Mw(d, {
      enabled: e.events?.hover,
      delay: r ? g : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Rw() : null
    }),
    Iw(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    Aw(d, { role: "tooltip" }),
    Lw(d, { enabled: typeof e.opened > "u" })
  ]), j = v.useRef(f);
  xl(() => {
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
const _k = {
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
}, hv = Ge((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : _t(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), pr = be((e) => {
  const t = le("Tooltip", _k, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: u, withinPortal: f, radius: h, color: m, classNames: g, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: N, arrowRadius: A, arrowPosition: O, offset: T, transitionProps: L, multiline: M, events: V, interactive: z, zIndex: _, disabled: D, onClick: q, onMouseEnter: F, onMouseLeave: R, inline: E, variant: P, keepMounted: $, vars: H, portalProps: I, mod: B, floatingStrategy: X, middlewares: Q, autoContrast: re, attributes: de, target: fe, ref: Ne, ...oe } = t, { dir: G } = hl(), ie = v.useRef(null), me = Fk({
    position: zw(G, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: u,
    events: V,
    interactive: z,
    arrowRef: ie,
    arrowOffset: N,
    offset: typeof T == "number" ? T + (j ? k / 2 : 0) : T,
    inline: E,
    strategy: X,
    middlewares: Q
  });
  v.useEffect(() => {
    const xe = fe instanceof HTMLElement ? fe : typeof fe == "string" ? document.querySelector(fe) : fe?.current || null;
    xe && me.reference(xe);
  }, [fe, me]);
  const ge = _e({
    name: "Tooltip",
    props: t,
    classes: Wl,
    className: C,
    style: w,
    classNames: g,
    styles: y,
    unstyled: x,
    attributes: de,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: hv
  }), te = ml(n);
  if (!fe && !te) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const K = ge("tooltip"), U = z && !D && !!me.opened, Y = O === "merge" && j ? Fw({
    position: me.placement,
    dir: G
  }) : void 0;
  if (fe) {
    const xe = Jf(L, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Ei, {
      ...I,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(Ai, {
        ...xe,
        keepMounted: $,
        mounted: !D && !!me.opened,
        duration: me.isGroupPhase ? 10 : xe.duration,
        children: (ke) => /* @__PURE__ */ l.jsxs(ae, {
          ...oe,
          "data-fixed": X === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: M,
            interactive: U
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
          children: [s, /* @__PURE__ */ l.jsx(Lf, {
            ref: ie,
            arrowX: me.arrowX,
            arrowY: me.arrowY,
            visible: j,
            position: me.placement,
            arrowSize: k,
            arrowOffset: N,
            arrowRadius: A,
            arrowPosition: O,
            ...ge("arrow")
          })]
        })
      })
    }) });
  }
  const se = te.props, Pe = it(me.reference, Jd(te), Ne), Oe = Jf(L, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ei, {
    ...I,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(Ai, {
      ...Oe,
      keepMounted: $,
      mounted: !D && !!me.opened,
      duration: me.isGroupPhase ? 10 : Oe.duration,
      children: (xe) => /* @__PURE__ */ l.jsxs(ae, {
        ...oe,
        "data-fixed": X === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: M,
          interactive: U
        }, B],
        ...me.getFloatingProps({
          ref: me.floating,
          className: ge("tooltip").className,
          style: {
            ...ge("tooltip").style,
            ...xe,
            ...Y,
            zIndex: _,
            top: me.y ?? 0,
            left: me.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(Lf, {
          ref: ie,
          arrowX: me.arrowX,
          arrowY: me.arrowY,
          visible: j,
          position: me.placement,
          arrowSize: k,
          arrowOffset: N,
          arrowRadius: A,
          arrowPosition: O,
          ...ge("arrow")
        })]
      })
    })
  }), v.cloneElement(te, me.getReferenceProps({
    onClick: q,
    onMouseEnter: F,
    onMouseLeave: R,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...se,
    className: to(C, se.className),
    [r]: Pe
  }))] });
});
pr.classes = Wl;
pr.varsResolver = hv;
pr.displayName = "@mantine/core/Tooltip";
pr.Floating = Kl;
pr.Group = Fu;
var mv = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const Bk = { withItemsBorders: !0 }, gv = Ge((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : _t(t),
  "--sc-color": n ? bt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": Qe(r, "sc-padding"),
  "--sc-font-size": Li(r)
} })), Ao = Do((e) => {
  const t = le("SegmentedControl", Bk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: u, onChange: f, size: h, name: m, disabled: g, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: N, variant: A, autoContrast: O, withItemsBorders: T, mod: L, attributes: M, ref: V, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: mv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    vars: i,
    varsResolver: gv
  }), D = ur(), q = c.map((oe) => Z0(oe) ? {
    label: `${oe}`,
    value: oe
  } : oe), F = K0(), [R, E] = v.useState(Wf()), [P, $] = v.useState(null), [H, I] = v.useState({}), B = (oe, G) => {
    oe === null || H[G] === oe || (H[G] = oe, I({ ...H }));
  }, [X, Q] = kt({
    value: d,
    defaultValue: u,
    finalValue: Array.isArray(c) ? q.find((oe) => !oe.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), re = cn(m), de = q.map((oe) => `${oe.value}`), fe = q.map((oe) => /* @__PURE__ */ v.createElement(ae, {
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
    onChange: () => !y && Q(oe.value),
    "data-focus-ring": D.focusRing,
    key: `${oe.value}-input`
  }), /* @__PURE__ */ v.createElement(ae, {
    component: "label",
    ..._("label"),
    mod: {
      active: X === oe.value && !(g || oe.disabled),
      disabled: g || oe.disabled,
      "read-only": y
    },
    htmlFor: `${re}-${oe.value}`,
    ref: (G) => B(G, `${oe.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? ms({
      color: j,
      theme: D,
      autoContrast: O
    }) : void 0 },
    key: `${oe.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: oe.label
  })))), Ne = it(V, $);
  return Gf(() => {
    E(Wf());
  }, [c.length]), Gf(() => {
    I((oe) => {
      const G = {};
      return de.forEach((ie) => {
        ie in oe && (G[ie] = oe[ie]);
      }), Object.keys(G).length === Object.keys(oe).length ? oe : G;
    });
  }, [de]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(ae, {
    ..._("root"),
    variant: A,
    size: h,
    ref: Ne,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: F,
      "with-items-borders": T
    }, L],
    ...z,
    role: "radiogroup",
    "data-disabled": g,
    children: [typeof X < "u" && /* @__PURE__ */ l.jsx(Tl, {
      target: H[`${X}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, R), fe]
  });
});
Ao.classes = mv;
Ao.varsResolver = gv;
Ao.displayName = "@mantine/core/SegmentedControl";
const Vk = {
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
  ], Vk, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: u, onBlur: f, onClick: h, onChange: m, data: g, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: N, disabled: A, filter: O, limit: T, withScrollArea: L, maxDropdownHeight: M, floatingHeight: V, size: z, searchable: _, rightSection: D, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: R, nothingFoundMessage: E, name: P, form: $, searchValue: H, defaultSearchValue: I, onSearchChange: B, allowDeselect: X, error: Q, rightSectionPointerEvents: re, id: de, clearable: fe, clearSectionMode: Ne, clearButtonProps: oe, hiddenInputProps: G, renderOption: ie, onClear: me, autoComplete: ge, scrollAreaProps: te, __defaultRightSection: K, __clearSection: U, __clearable: Y, chevronColor: se, autoSelectOnBlur: Pe, openOnFocus: Oe, attributes: xe, ...ke } = t, ct = v.useMemo(() => pg(g), [g]), Ve = v.useRef({}), Se = v.useMemo(() => hg(ct), [ct]), Pt = cn(de), [ze, tt, Nn] = kt({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Bt = ze != null ? `${ze}` in Se ? Se[`${ze}`] : Ve.current[`${ze}`] : void 0, fn = H0(Bt), [Vt, fo, po] = kt({
    value: H,
    defaultValue: I,
    finalValue: Bt ? Bt.label : "",
    onChange: B
  }), dt = Pu({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? dt.selectFirstOption() : dt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(dt.resetSelectedOption, 0);
    }
  }), en = (W) => {
    fo(W), dt.resetSelectedOption();
  }, { resolvedClassNames: zo, resolvedStyles: br } = kl({
    props: t,
    styles: o,
    classNames: n
  });
  v.useEffect(() => {
    w && dt.selectFirstOption();
  }, [w, Vt]), v.useEffect(() => {
    y === null && en(""), y != null && Bt && (fn?.value !== Bt.value || fn?.label !== Bt.label) && en(Bt.label);
  }, [y, Bt]), v.useEffect(() => {
    !Nn && !po && en(ze != null ? `${ze}` in Se ? Se[`${ze}`]?.label : Ve.current[`${ze}`]?.label || "" : "");
  }, [Se, ze]), v.useEffect(() => {
    ze && `${ze}` in Se && (Ve.current[`${ze}`] = Se[`${ze}`]);
  }, [Se, ze]);
  const Fo = /* @__PURE__ */ l.jsx(Ae.ClearButton, {
    ...oe,
    onClear: () => {
      tt(null, null), en(""), me?.();
    }
  }), Fn = fe && ze != null && !A && !N;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs(Ae, {
    store: dt,
    __staticSelector: "Select",
    classNames: zo,
    styles: br,
    unstyled: r,
    readOnly: N,
    size: z,
    attributes: xe,
    floatingHeight: V,
    keepMounted: Pe,
    onOptionSubmit: (W) => {
      j?.(W);
      const we = X && `${Se[W].value}` == `${ze}` ? null : Se[W], Fe = we ? we.value : null;
      Fe !== ze && tt(Fe, we), !Nn && en(Fe != null && we?.label || ""), dt.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx(Ae.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: ge,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(Zt, {
        id: Pt,
        __defaultRightSection: /* @__PURE__ */ l.jsx(Ae.Chevron, {
          size: z,
          error: Q,
          unstyled: r,
          color: se
        }),
        __clearSection: Fo,
        __clearable: Fn,
        __clearSectionMode: Ne,
        rightSection: D,
        rightSectionPointerEvents: re || "none",
        ...ke,
        size: z,
        __staticSelector: "Select",
        disabled: A,
        readOnly: N || !_,
        value: Vt,
        onChange: (W) => {
          if (ES(W)) {
            if (!N) {
              const we = YS(Se, W.currentTarget.value);
              we && `${we.value}` != `${ze}` && (tt(we.value, we), !Nn && en(we.label));
            }
            return;
          }
          en(W.currentTarget.value), dt.openDropdown(), w && dt.selectFirstOption();
        },
        onFocus: (W) => {
          Oe && _ && dt.openDropdown(), u?.(W);
        },
        onBlur: (W) => {
          Pe && dt.clickSelectedOption(), dt.closeDropdown();
          const we = ze != null && (`${ze}` in Se ? Se[`${ze}`] : Ve.current[`${ze}`]);
          en(we && we.label || ""), f?.(W);
        },
        onClick: (W) => {
          _ ? dt.openDropdown() : dt.toggleDropdown(), h?.(W);
        },
        classNames: zo,
        styles: br,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: xe
      })
    }), /* @__PURE__ */ l.jsx(CS, {
      data: ct,
      hidden: N || A,
      filter: O,
      search: Vt,
      limit: T,
      hiddenWhenEmpty: !E,
      withScrollArea: L,
      maxDropdownHeight: M,
      filterOptions: !!_ && Bt?.label !== Vt,
      value: ze,
      checkIconPosition: q,
      withCheckIcon: F,
      withAlignedLabels: R,
      nothingFoundMessage: E,
      unstyled: r,
      labelId: ke.label ? `${Pt}-label` : void 0,
      "aria-label": ke.label ? void 0 : ke["aria-label"],
      renderOption: ie,
      scrollAreaProps: te
    })]
  }), /* @__PURE__ */ l.jsx(Ae.HiddenInput, {
    value: ze,
    name: P,
    form: $,
    disabled: A,
    ...G
  })] });
});
Fr.classes = {
  ...Zt.classes,
  ...Ae.classes
};
Fr.displayName = "@mantine/core/Select";
function vv(e) {
  if (e !== void 0)
    return typeof e == "number" ? Ze(e) : e;
}
function Hk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = ur(), i = t === void 0 ? e : t, c = o !== void 0, d = uu({
    "--sg-spacing-x": Kt(Or(e)),
    "--sg-spacing-y": Kt(Or(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": vv(o) } : { "--sg-cols": Or(n)?.toString() }
  }), u = ai(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = Kt(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = Kt(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = L0(ai(u), a.breakpoints).filter((h) => ai(u[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: u[h.value]
  }));
  return /* @__PURE__ */ l.jsx(du, {
    styles: d,
    media: f,
    selector: s
  });
}
function Tc(e) {
  return typeof e == "object" && e !== null ? ai(e) : [];
}
function qk(e) {
  return e.sort((t, n) => Ii(t) - Ii(n));
}
function Uk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return qk(Array.from(/* @__PURE__ */ new Set([
    ...Tc(e),
    ...Tc(t),
    ...o !== void 0 ? [] : Tc(n)
  ])));
}
function Wk({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = uu({
    "--sg-spacing-x": Kt(Or(e)),
    "--sg-spacing-y": Kt(Or(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": vv(o) } : { "--sg-cols": Or(n)?.toString() }
  }), d = Uk({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), u = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = Kt(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = Kt(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: u[h]
  }));
  return /* @__PURE__ */ l.jsx(du, {
    styles: c,
    container: f,
    selector: s
  });
}
var yv = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const Kk = {
  cols: 1,
  spacing: "md",
  type: "media"
}, Yn = be((e) => {
  const t = le("SimpleGrid", Kk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: u, type: f, minColWidth: h, autoFlow: m, autoRows: g, attributes: y, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: yv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = jm(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Wk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(ae, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Hk, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(ae, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
Yn.classes = yv;
Yn.displayName = "@mantine/core/SimpleGrid";
const [Gk, Yk] = lo("Table component was not found in the tree");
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
function Xk(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function hr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = be((r) => {
    const s = le(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...u } = s, f = Yk();
    return /* @__PURE__ */ l.jsx(ae, {
      component: e,
      ...Xk(f, t),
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
const ld = hr("th", { columnBorder: !0 }), bv = hr("td", { columnBorder: !0 }), fi = hr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), wv = hr("thead", { stickyHeader: !0 }), xv = hr("tbody"), jv = hr("tfoot"), Sv = hr("caption", { captionSide: !0 }), Jk = { type: "scrollarea" }, kv = Ge((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": Ze(t),
  "--table-max-height": Ze(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Gl = be((e) => {
  const t = le("TableScrollContainer", Jk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: u, type: f, scrollAreaProps: h, attributes: m, ...g } = t, y = _e({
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
    varsResolver: kv,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(ae, {
    component: f === "scrollarea" ? On : "div",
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
Gl.classes = Ea;
Gl.varsResolver = kv;
Gl.displayName = "@mantine/core/TableScrollContainer";
function _u({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Sv, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(wv, { children: /* @__PURE__ */ l.jsx(fi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(ld, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(xv, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(fi, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(bv, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(jv, { children: /* @__PURE__ */ l.jsx(fi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(ld, { children: t }, n)) }) })
  ] });
}
_u.displayName = "@mantine/core/TableDataRenderer";
const Zk = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Cv = Ge((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: u, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": Kt(o),
  "--table-vertical-spacing": Kt(r),
  "--table-border-color": s ? bt(s, e) : void 0,
  "--table-striped-color": c && a ? bt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? bt(i, e) : void 0,
  "--table-sticky-header-offset": f ? Ze(u) : void 0
} })), jt = be((e) => {
  const t = le("Table", Zk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: u, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: g, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: N, stickyHeader: A, stickyHeaderOffset: O, mod: T, tabularNums: L, attributes: M, ...V } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ea,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: M,
    rootSelector: "table",
    vars: i,
    varsResolver: Cv,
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
  return /* @__PURE__ */ l.jsx(Gk, {
    value: q,
    children: /* @__PURE__ */ l.jsx(ae, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: L
      }, T],
      ...z("table"),
      ...V,
      children: N || !!k && /* @__PURE__ */ l.jsx(_u, { data: k })
    })
  });
});
jt.classes = Ea;
jt.varsResolver = Cv;
jt.displayName = "@mantine/core/Table";
jt.Td = bv;
jt.Th = ld;
jt.Tr = fi;
jt.Thead = wv;
jt.Tbody = xv;
jt.Tfoot = jv;
jt.Caption = Sv;
jt.ScrollContainer = Gl;
jt.DataRenderer = _u;
const [Qk, Bu] = lo("Tabs component was not found in the tree");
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
const Vu = be((e) => {
  const t = le("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...u } = t, f = Bu();
  return /* @__PURE__ */ l.jsx(ae, {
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
Vu.classes = Na;
Vu.displayName = "@mantine/core/TabsList";
const Hu = be((e) => {
  const t = le("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...u } = t, f = wm(), h = Bu();
  v.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, g = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = g && y && f !== "test" ? /* @__PURE__ */ l.jsx(v.Activity, {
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
Hu.classes = Na;
Hu.displayName = "@mantine/core/TabsPanel";
const qu = be((e) => {
  const t = le("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: u, style: f, classNames: h, styles: m, vars: g, mod: y, tabIndex: x, ...w } = t, C = ur(), { dir: j } = hl(), k = Bu(), N = a === k.value, A = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
  }, O = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(An, {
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
    __vars: { "--tabs-color": u ? bt(u, C) : void 0 },
    onKeyDown: _h({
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
qu.classes = Na;
qu.displayName = "@mantine/core/TabsTab";
const xp = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", eC = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Ev = Ge((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": _t(t),
  "--tabs-color": bt(n, e),
  "--tabs-text-color": wa(o, e) ? ms({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), xt = be((e) => {
  const t = le("Tabs", eC, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: u, variant: f, color: h, radius: m, inverted: g, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: N, style: A, vars: O, autoContrast: T, mod: L, attributes: M, ...V } = t, z = cn(c), _ = v.useRef(/* @__PURE__ */ new Set()), D = z0(), q = v.useCallback((P, $) => {
    const H = _.current;
    $ && !H.has(P) ? (H.add(P), D()) : !$ && H.has(P) && (H.delete(P), D());
  }, []), [F, R] = kt({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), E = _e({
    name: "Tabs",
    props: t,
    classes: Na,
    className: N,
    style: A,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: M,
    vars: O,
    varsResolver: Ev
  });
  return /* @__PURE__ */ l.jsx(Qk, {
    value: {
      placement: y,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: $i(`${z}-tab`, xp),
      getPanelId: $i(`${z}-panel`, xp),
      onChange: R,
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
    children: /* @__PURE__ */ l.jsx(ae, {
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
xt.classes = Na;
xt.varsResolver = Ev;
xt.displayName = "@mantine/core/Tabs";
xt.Tab = qu;
xt.Panel = Hu;
xt.List = Vu;
const et = be((e) => {
  const t = le([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(Zt, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
et.classes = Zt.classes;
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
function Fi(e, t, n = []) {
  const o = Ys(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? Fi(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Nv(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Nv(n.children)) : t.push(n.value), t), []);
}
function Yl(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Yl(r.children, t, n);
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
function tC(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Yl(t, n).result.some((o) => o.value === e && o.checked);
}
const nC = Tm(tC);
function oC(e, t, n) {
  return n.length === 0 ? !1 : Yl(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const rC = Tm(oC);
function Pv(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Pv(e, r.children, n, o);
  }), o;
}
function sC(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...Fi(r, t))), Array.from(new Set(o));
}
function Tv(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Tv(n.children));
  return t;
}
function Mv({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: u, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [g, y] = v.useState([]), [x, w] = kt({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: f
  }), [C, j] = kt({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: u
  }), [k, N] = kt({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [A, O] = v.useState(null), T = v.useRef(/* @__PURE__ */ new Set()), L = v.useRef(/* @__PURE__ */ new Set()), [M, V] = v.useState([]), [z, _] = v.useState({}), D = v.useCallback((K) => {
    w(Pv(x, K, C)), N(sC(k, K, m)), y(K);
  }, [
    C,
    k,
    x,
    m
  ]), q = v.useCallback(async (K) => {
    if (h && !(T.current.has(K) || L.current.has(K))) {
      T.current.add(K), V(Array.from(T.current)), _((U) => {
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
        T.current.delete(K), V(Array.from(T.current));
      }
    }
  }, [h]), F = v.useCallback((K) => {
    if (!h) return;
    const U = Ys(K, g);
    U && U.hasChildren && !Array.isArray(U.children) && q(K);
  }, [
    h,
    g,
    q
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
  }, [x, F]), H = v.useCallback(() => {
    const K = { ...x };
    Object.keys(K).forEach((U) => {
      K[U] = !1;
    }), w(K);
  }, [x]), I = v.useCallback((K) => {
    if (!a)
      return C.includes(K) ? (O(null), []) : (O(K), [K]);
    if (C.includes(K))
      return O(null), C.filter((U) => U !== K);
    O(K), j([...C, K]);
  }, [C]), B = v.useCallback((K) => {
    O(K), j(a ? C.includes(K) ? C : [...C, K] : [K]);
  }, [C]), X = v.useCallback((K) => {
    A === K && O(null), j(C.filter((U) => U !== K));
  }, [C]), Q = v.useCallback(() => {
    j([]), O(null);
  }, []), re = v.useCallback((K) => {
    if (m)
      k.includes(K) || N([...k, K]);
    else {
      const U = Fi(K, g);
      N(Array.from(/* @__PURE__ */ new Set([...k, ...U])));
    }
  }, [
    g,
    k,
    m
  ]), de = v.useCallback((K) => {
    if (m) N(k.filter((U) => U !== K));
    else {
      const U = Fi(K, g);
      N(k.filter((Y) => !U.includes(Y)));
    }
  }, [
    g,
    k,
    m
  ]), fe = v.useCallback(() => {
    N(m ? Tv(g) : Nv(g));
  }, [g, m]), Ne = v.useCallback(() => {
    N([]);
  }, []), oe = v.useCallback(() => m ? k.map((K) => {
    const U = Ys(K, g);
    return {
      checked: !0,
      indeterminate: !1,
      value: K,
      hasChildren: U ? Array.isArray(U.children) && U.children.length > 0 || !!U.hasChildren : !1
    };
  }) : Yl(g, k).result, [
    m,
    k,
    g
  ]), G = v.useCallback((K) => m ? k.includes(K) : nC(K, g, k), [
    m,
    k,
    g
  ]), ie = v.useCallback((K) => m ? !1 : rC(K, g, k), [
    m,
    k,
    g
  ]), me = v.useCallback((K) => M.includes(K), [M]), ge = v.useCallback((K) => z[K] || null, [z]), te = v.useCallback((K) => {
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
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: re,
    uncheckNode: de,
    checkAllNodes: fe,
    uncheckAllNodes: Ne,
    setCheckedState: N,
    toggleSelected: I,
    select: B,
    deselect: X,
    clearSelected: Q,
    setSelectedState: j,
    getCheckedNodes: oe,
    isNodeChecked: G,
    isNodeIndeterminate: ie,
    isNodeLoading: me,
    getNodeLoadError: ge,
    loadNode: q,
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
    H,
    w,
    re,
    de,
    fe,
    Ne,
    N,
    I,
    B,
    X,
    Q,
    j,
    oe,
    G,
    ie,
    me,
    ge,
    q,
    te
  ]);
}
function aC(e, t, n) {
  const o = Ys(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function iC(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const lC = {
  elementProps: {},
  dragHandleProps: void 0
};
function cC({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!x || x === e || aC(o, x, e)) return;
        const w = y.currentTarget, C = iC(y, w, t, n);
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
  } : lC;
}
function jp(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function dC(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Uu({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: u, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: g, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = v.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, N = !!e.hasChildren && !k, A = k || N, O = o.isNodeLoading(e.value), T = o.getNodeLoadError(e.value), L = o.expandedState[e.value] || !1, M = (e.children || []).map((E) => /* @__PURE__ */ l.jsx(Uu, {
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
  }, E.value)), { elementProps: V, dragHandleProps: z } = cC({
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
        const P = Df(E.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (E.nativeEvent.code === "ArrowDown" || E.nativeEvent.code === "ArrowUp") {
      const P = Df(E.currentTarget, "[data-tree-root]");
      if (!P) return;
      E.stopPropagation(), E.preventDefault();
      const $ = Array.from(P.querySelectorAll("[role=treeitem]")).filter((X) => dC(X, P)), H = $.indexOf(E.currentTarget);
      if (H === -1) return;
      const I = E.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, B = $[I];
      if (B?.setAttribute("data-focus-ring", "true"), B?.focus(), E.shiftKey) {
        const X = $[I];
        X && o.setSelectedState(jp(o.anchorNode, X.dataset.value, d));
      }
    }
    E.nativeEvent.code === "Space" && (f && (E.stopPropagation(), E.preventDefault(), o.toggleExpanded(e.value)), h && (E.stopPropagation(), E.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, D = (E) => {
    E.stopPropagation(), u && E.shiftKey && o.anchorNode ? (o.setSelectedState(jp(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: D,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...V
  }, R = L && O && M.length === 0;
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
      R && /* @__PURE__ */ l.jsx(ae, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(km, {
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
Uu.displayName = "@mantine/core/TreeNode";
var Rv = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Iv(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Iv(n.children)), t), []);
}
const uC = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Av = Ge((e, { levelOffset: t }) => ({ root: { "--level-offset": Kt(t) } })), Xl = be((e) => {
  const t = le("Tree", uC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: u, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: g, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: N, withLines: A, attributes: O, ref: T, ...L } = t, M = Mv(), V = u || M, z = v.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Rv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: O,
    vars: i,
    varsResolver: Av
  }), D = _w(() => m && V.clearSelected()), q = it(T, D), F = v.useMemo(() => Iv(c), [c]);
  v.useEffect(() => {
    V.initialize(c);
  }, [c]);
  const R = c.map((E, P) => /* @__PURE__ */ l.jsx(Uu, {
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
  return /* @__PURE__ */ l.jsx(ae, {
    component: "ul",
    ref: q,
    ..._("root"),
    ...L,
    role: "tree",
    "aria-multiselectable": V.multiple,
    "data-tree-root": !0,
    "data-with-lines": A || void 0,
    children: R
  });
});
Xl.displayName = "@mantine/core/Tree";
Xl.classes = Rv;
Xl.varsResolver = Av;
function fC(e) {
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
function Lv(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Dv(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: u } = e, f = fC(u);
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
    ...Lv(e, n),
    canUndo: t && i.kind === "agent" && (f === "applied" || f === "batchApplied")
  };
}
function pC(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function hC(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function mC(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Dv(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function gC(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, u) => Dv(d, u === 0, r));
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
        ...Lv(w ?? C, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (g === "applied" || g === "batchApplied")
      });
    }
  return c;
}
function vC(e) {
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
function Sp(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function $v(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Sp(e.executable)}`,
    `args = [${t.map(Sp).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: p("agents.jsonTitle"), hint: p("agents.jsonHint"), text: n },
    { id: "codex", title: p("agents.codexTitle"), hint: p("agents.codexHint"), text: o },
    { id: "url", title: p("agents.urlTitle"), hint: p("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Ov(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(p("agents.copyRefused"));
}
function yC({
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
  const i = n === null ? [] : $v(n);
  return /* @__PURE__ */ l.jsxs(
    lt,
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
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: p("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Kf, { order: 2, size: "h2", m: 0, children: p("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: p("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", c: "dimmed", mb: "md", children: p("agents.introConfig") }),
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
            /* @__PURE__ */ l.jsx(Kf, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              ne,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Ov(c.text).then(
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
          /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(xn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(ne, { id: "agents-done", onClick: () => s(!1), children: p("common.done") }) })
      ]
    }
  );
}
function bC(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(yC, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Ni();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof Ee ? s.message : String(s);
      e.say(p("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = $v(await Ni()).find((i) => i.id === "json");
      await Ov(a.text), e.say(p("agents.copied", { title: p("home.mcpConfig") }));
    } catch (s) {
      e.say(p("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const zv = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Fv(e) {
  return e === "jpeg" ? "jpg" : e;
}
const kp = "original", Wa = 90, pi = "raster", hi = "canvas", Cp = 25.4 / 72, Ka = 0.1, wC = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], xC = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], jC = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function Mc(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const y = n * Cp, x = o * Cp;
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
  const [s, a] = jC[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), u = n * d, f = o * d, h = Math.max(0, (i - u) / 2), m = Math.max(0, (c - f) / 2), g = h >= Ka || m >= Ka;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: u,
    artworkHeightMm: f,
    padXMm: g && h >= Ka ? h : 0,
    padYMm: g && m >= Ka ? m : 0,
    hasPadding: g,
    landscape: r
  };
}
function SC(e) {
  return Math.round(e * 10) / 10;
}
const kC = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function CC(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = kC.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function Ep(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function EC(e, t) {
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
        pdfMode: e.pdfMode ?? pi,
        pageSize: e.pageSize ?? hi
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function NC(e, t, n, o, r = !1) {
  if (e === "svg" && !r)
    return {
      url: Bw(t, Re(n)),
      filename: `${o}.svg`
    };
  const s = Fv(e);
  return { url: Pi(t, o, s), filename: `${o}.${s}` };
}
const Rc = [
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
], PC = 60;
function TC(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Vw(e),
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
function MC(e, t) {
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
function Ga(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Np(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function RC(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function IC(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function AC(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Pp(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Ya(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function LC(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function _v(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, PC - 1 - n);
}
function DC(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = _v(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function $C(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const OC = 144;
function zC(e, t) {
  switch (e.kind) {
    case "empty":
      return p("export.rangeEmpty");
    case "notANumber":
      return p("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return p("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return p("export.rangeOutOfRange", { value: e.value, count: pe(t) });
  }
}
function FC({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(ja, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(ne, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: p("export.pagesRetry") })
  ] }) });
}
function _C(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": p("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      nn,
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
        children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: r.label })
        ] })
      },
      r.id
    )) }),
    n === "selected" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          et,
          {
            id: "export-range",
            label: p("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? zC(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(J, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Ue("export.selectedCount", o.size, { total: pe(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": p("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = p("pages.pageName", { index: pe(r.number) }), a = Math.min(1, OC / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: Jo(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            Cn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: pe(r.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(r.id, i.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const BC = {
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
function Tp(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function ho(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Mp(e) {
  return typeof e == "number" ? pe(e) : "?";
}
function Bv(e) {
  const t = BC[e.code];
  if (t) return p(t);
  const n = Tp(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return p("refusals.pageSetNotFound", { set: ho(n.name) });
    case "pageSetMalformed":
      return p("refusals.pageSetMalformed", { set: ho(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => ho(Tp(s).name)).join(", ");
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
      return p("refusals.exportPageLimit", { count: Mp(n.pages), limit: Mp(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return p("refusals.exportPixelLimit");
    default:
      return null;
  }
}
const VC = 4294967295, HC = 65535, qC = 33, cd = 30, dd = 46, UC = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function WC(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = UC[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function KC(e) {
  return e.reduce(
    (t, n) => t + cd + dd + 2 * n.name.length + n.data.size,
    22
  );
}
async function GC(e) {
  if (KC(e) > VC || e.length > HC)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = WC(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, qC, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, u = new DataView(new ArrayBuffer(cd));
    u.setUint32(0, 67324752, !0), d(u, 4), t.push(u.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(dd));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, o, !0), n.push(f.buffer, i), o += cd + i.length + a.data.size, r += dd + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const YC = 0.5;
function Es(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? YC : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function XC(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ic(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function JC(e) {
  return e < 1024 ? p("export.bytes", { count: pe(e) }) : e < 1024 * 1024 ? `${pe(Math.round(e / 102.4) / 10)} KB` : `${pe(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ns(e) {
  return zv.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function Rp(e) {
  return e instanceof Ee ? Bv(e) ?? `${e.message} (${e.code})` : p("errors.unexpected", { message: String(e) });
}
function Dt(e) {
  return pe(SC(e));
}
function ZC(e) {
  if (e.page !== null && e.reason !== null) {
    const t = pe(e.page);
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
const Ip = 3;
function QC({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), u = (52 - c) / 2, f = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), g = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? p("export.pagePreviewCanvasSize", {
    width: Dt(e.pageWidthMm),
    height: Dt(e.pageHeightMm),
    ptWidth: pe(t.width),
    ptHeight: pe(t.height)
  }) : p("export.pagePreviewSize", {
    width: Dt(e.pageWidthMm),
    height: Dt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? p("export.pagePreviewPadVertical", {
    width: Dt(e.artworkWidthMm),
    height: Dt(e.artworkHeightMm),
    pad: Dt(e.padYMm)
  }) : p("export.pagePreviewPadHorizontal", {
    width: Dt(e.artworkWidthMm),
    height: Dt(e.artworkHeightMm),
    pad: Dt(e.padXMm)
  }) : p("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(nn, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": p("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: u, y: f, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: g, y, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(J, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(J, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function eE({ host: e, controller: t }) {
  const [n, o] = v.useState("png"), [r, s] = v.useState(kp), [a, i] = v.useState(Wa), [c, d] = v.useState(!1), [u, f] = v.useState("auto"), [h, m] = v.useState({ status: "loading" }), [g, y] = v.useState(null), [x, w] = v.useState(/* @__PURE__ */ new Set()), [C, j] = v.useState(""), [k, N] = v.useState(null), [A, O] = v.useState(pi), [T, L] = v.useState(hi), [M, V] = v.useState("assemblash-export"), [z, _] = v.useState(null), [D, q] = v.useState([]), [F, R] = v.useState(null), [E, P] = v.useState(!1), [$, H] = v.useState(!1), [I, B] = v.useState(null), [X, Q] = v.useState(null);
  Ie();
  const re = v.useRef(null), de = v.useRef(0), fe = v.useRef(0), Ne = e.document(), oe = e.pageSet(), G = n === "pdf", ie = n === "svg" || G && A === "vector", me = Rc.find((W) => W.id === r) ?? Rc[0], ge = h.status === "ready" ? h.list : null, te = ge !== null && ge.pages.length > 1, K = RC(u, G, oe !== null), U = K === "set" && oe !== null, Y = U || !ge ? null : te ? IC(ge.pages, K === "set" ? "all" : K, g, x) : [...ge.pages], se = Y?.[0] ?? (Ne ? { width: Ne.canvas.width, height: Ne.canvas.height } : null), Pe = se ? { canvas: { width: se.width, height: se.height } } : null, Oe = Y !== null && LC(Y), xe = Y ? Y.some((W) => W.bleed) || !te && Ne !== null && Ep(Ne) : Ne !== null && Ep(Ne), ke = !G && Y !== null && Y.length > 1, ct = G && Pe ? Mc(Pe, T) : null, Ve = te && K === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Se = h.status !== "ready" || Ve !== null || Y !== null && Y.length === 0;
  function Pt(W) {
    const we = Y?.length ? Y : se ? [se] : [];
    return ie ? 1 : Pp(we, W);
  }
  function ze() {
    re.current && URL.revokeObjectURL(re.current), re.current = null, Q(null), R(null), _(null), q([]);
  }
  function tt() {
    de.current += 1, P(!1), ze();
  }
  async function Nn(W, we, Fe) {
    fe.current += 1;
    const _n = fe.current;
    m({ status: "loading" });
    try {
      const ee = TC(await Gh(W));
      if (_n !== fe.current) return;
      const ue = ee?.pages ?? [], vt = e.document()?.id, tn = ue.find((qe) => qe.id === we) ?? ue.find((qe) => qe.id === vt) ?? ue[0] ?? null, De = AC(ue, Fe);
      y(tn?.id ?? null), w(De), j(Ga(Np(ue, De))), N(null), m({ status: "ready", list: ee });
    } catch (ee) {
      _n === fe.current && m({ status: "failed", text: Rp(ee) });
    }
  }
  function Bt(W) {
    W !== K && (tt(), f(W), W === "selected" && ge && x.size === 0 && g && fn(/* @__PURE__ */ new Set([g])));
  }
  function fn(W) {
    w(W), j(ge ? Ga(Np(ge.pages, W)) : ""), N(null);
  }
  function Vt(W, we) {
    tt();
    const Fe = new Set(x);
    we ? Fe.add(W) : Fe.delete(W), fn(Fe);
  }
  function fo(W) {
    if (tt(), j(W), !ge) return;
    const we = MC(W, ge.pages.length);
    N(we.ok ? null : we.problem), we.ok ? w(new Set(we.numbers.map((Fe) => ge.pages[Fe - 1].id))) : we.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function po() {
    if (!se || !Pe) return p("export.noProject");
    if (h.status === "loading") return p("export.pagesLoading");
    if (h.status === "failed") return "";
    if (U && oe)
      return A === "vector" ? p("export.pageSetVectorSummary", { count: pe(oe.count), set: oe.set }) : p("export.pageSetSummary", { count: pe(oe.count), set: oe.set });
    if (Ve || Y && Y.length === 0) return p("export.noPages");
    if (ke && Y) {
      const De = DC(Ic(M), Y, Fv(n)), qe = De.length > Ip ? `${De.slice(0, Ip - 1).join(", ")} … ${De.at(-1)}` : De.join(", ");
      return `${Ue("export.batchSummary", De.length, { format: Ns(n), pages: Ga(Y.map((Je) => Je.number)) })} ${qe}`;
    }
    const W = Ya(se, Pt(me.longEdge)), we = `${pe(W.width)} × ${pe(W.height)}`;
    if (n === "svg") return `${we} · ${p("export.svgSummary")}`;
    if (!G) return `${we} · ${p("export.imageSummary", { format: Ns(n) })}`;
    const Fe = Mc(Pe, T), _n = Dt(Fe.pageWidthMm), ee = Dt(Fe.pageHeightMm), ue = A === "vector" ? p("export.vectorPdfSummary", { width: _n, height: ee }) : p("export.rasterPdfSummary", { pixels: we, width: _n, height: ee }), vt = Y ?? null;
    return vt ? `${te ? Ue("export.pdfPagesNumbered", vt.length, { pages: Ga(vt.map((De) => De.number)) }) : Ue("export.pdfPages", vt.length)} · ${ue}` : ue;
  }
  v.useEffect(() => {
    const W = () => {
      const we = e.document(), Fe = e.project();
      if (!we || !Fe) {
        e.say(p("export.projectRequired"), "error");
        return;
      }
      tt(), V(Ic(we.name ?? Fe)), o("png"), s(kp), i(Wa), d(!1), f("auto"), O(pi), L(hi), B(Fe), H(!0), Nn(Fe, we.id, /* @__PURE__ */ new Set());
    };
    return t.current = W, window.addEventListener("assemblash:export-open", W), () => {
      window.removeEventListener("assemblash:export-open", W), t.current = null, re.current && URL.revokeObjectURL(re.current);
    };
  }, [t, e]);
  function dt(W) {
    W !== n && (tt(), o(W), W === "pdf" && s("original"));
  }
  async function en(W) {
    if (W.preventDefault(), E || Se || !W.currentTarget.reportValidity()) return;
    const we = e.document();
    if (!I || !we || !se) return;
    if (e.project() !== I) {
      Fn();
      return;
    }
    const Fe = Pt(me.longEdge), _n = Ya(se, Fe), ee = Ns(n), ue = Ic(M);
    V(ue);
    const vt = ke && Y ? _v(ue, Y) : ue, tn = {
      ...EC({
        format: n,
        quality: a,
        pageSet: U && oe ? oe.set : null,
        pdfMode: A,
        pageSize: T
      }),
      ...G && c && xe ? { print: !0 } : {},
      ...ge && Y ? $C(ge, Y, G) : {}
    }, De = n === "svg" && !ge?.named;
    n === "svg" && (tn.format = "svg");
    const qe = NC(n, I, we, vt, !De);
    tt();
    const Je = de.current, We = () => Je !== de.current;
    P(!0), await e.guard(p("export.openButton"), async () => {
      if (!We())
        try {
          const Te = De ? { path: "", ..._n, bytes: 0 } : await Hw(I, vt, Fe, tn), Ye = Te.files && Te.files.length > 1 ? Te.files : null, Ht = Ye ? Ye.length : G && Te.pages !== void 0 ? Te.pages : null;
          if (Ht !== null ? e.say(Ue("export.exportedCount", Ht, { format: ee })) : De || e.say(p("export.exported", { width: pe(Te.width), height: pe(Te.height), format: ee })), We()) return;
          let pn, wr = qe.filename;
          if (Ye) {
            const xr = [];
            for (const gc of Ye) {
              const Va = gc.path.slice(gc.path.lastIndexOf("/") + 1), If = Va.lastIndexOf(".");
              if (xr.push({ name: Va, data: await Ti(Pi(I, Va.slice(0, If), Va.slice(If + 1)), gc) }), We()) return;
            }
            pn = await GC(xr), wr = `${vt}.zip`;
          } else
            pn = De ? await gl(qe.url) : await Ti(qe.url, Te);
          if (We()) return;
          re.current = URL.createObjectURL(pn), Q({ url: re.current, filename: wr }), q(CC(Te.warnings).map((xr) => (
            // Only a page set has pages of more than one project.
            U || xr.project !== I ? xr : { ...xr, project: null }
          )));
          const mc = JC(De || Ye ? pn.size : Te.bytes);
          R(Ye ? Ue("export.readyFiles", Ye.length, { format: ee, size: mc }) : Ht !== null ? Ue("export.readyCount", Ht, { format: ee, size: mc }) : `${pe(Te.width)} × ${pe(Te.height)} ${p("export.ready", { format: ee, size: mc })}`), De && e.say(p("export.exported", { width: pe(Te.width), height: pe(Te.height), format: ee }));
        } catch (Te) {
          throw We() || (_({ code: Te instanceof Ee ? Te.code : "unexpected", text: Rp(Te) }), Te instanceof Ee && (Te.code === "pageListChanged" || Te.code === "noSuchPage") && await Nn(I, g, x)), Te;
        }
    }), We() || P(!1);
  }
  const zo = U && oe ? oe.count : Y?.length ?? 1, br = E ? zo > 1 ? p("export.renderingPages", { count: pe(zo) }) : p("export.renderingSize", (() => {
    const W = se ? Ya(se, Pt(me.longEdge)) : { width: 0, height: 0 };
    return { width: pe(W.width), height: pe(W.height) };
  })()) : F ?? po(), Fo = te && ge ? [
    { id: "this", icon: "ph-file", label: p("export.pagesCurrent", { page: pe(ge.pages.find((W) => W.id === g)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: p("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Ue("export.pagesAll", ge.pages.length) }
  ] : [{ id: "this", icon: "ph-file", label: p("export.pagesThis") }];
  G && oe && Fo.push({ id: "set", icon: "ph-stack", label: p("export.pagesSet", { count: pe(oe.count), set: oe.set }) });
  const Fn = () => {
    fe.current += 1, H(!1), tt();
  };
  return /* @__PURE__ */ l.jsx(lt, { id: "export-dialog", "data-state": $ ? "open" : "closed", opened: $, onClose: Fn, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (W) => {
    en(W);
  }, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, size: "lg", children: p("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "subtle", "aria-label": p("common.close"), onClick: Fn, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", role: "group", "aria-label": p("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("export.presets") }),
        [
          ["png", "original", p("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", p("export.original")]
        ].map(([W, we, Fe]) => /* @__PURE__ */ l.jsxs(
          ne,
          {
            "data-preset": W + "-" + we,
            type: "button",
            size: "compact-xs",
            disabled: E,
            variant: "light",
            onClick: () => {
              dt(W), s(we), i(Wa), d(!1), u === "set" && f("auto"), O(pi), L(hi), tt();
            },
            children: [
              Ns(W),
              " · ",
              Fe
            ]
          },
          W + we
        ))
      ] }),
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("export.format") }),
      /* @__PURE__ */ l.jsx(Yn, { id: "export-formats", role: "radiogroup", "aria-label": p("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Ps, children: zv.map((W) => /* @__PURE__ */ l.jsx(nn, { component: "button", type: "button", "data-format": W.id, role: "radio", "aria-checked": n === W.id, withBorder: !0, p: "xs", style: Es(n === W.id), onClick: () => dt(W.id), children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: W.label })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: p(W.detail) })
      ] }) }, W.id)) })
    ] }),
    $ && h.status === "failed" && I ? /* @__PURE__ */ l.jsx(FC, { text: h.text, retry: () => {
      tt(), Nn(I, g ?? Ne?.id ?? null, x);
    } }) : null,
    $ && I && Fo.length > 1 ? /* @__PURE__ */ l.jsx(
      _C,
      {
        project: I,
        pages: ge?.pages ?? [],
        options: Fo,
        scope: te || K === "set" ? K : "this",
        selected: x,
        range: C,
        problem: Ve,
        choiceStyle: Es,
        onKeyDown: Ps,
        onScope: Bt,
        onToggle: Vt,
        onRange: fo
      }
    ) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(Yn, { id: "export-pdf-mode", role: "radiogroup", "aria-label": p("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Ps, children: wC.map((W) => /* @__PURE__ */ l.jsx(nn, { component: "button", type: "button", "data-pdf-mode": W.id, role: "radio", "aria-checked": A === W.id, withBorder: !0, p: "xs", style: Es(A === W.id), onClick: () => {
        tt(), O(W.id);
      }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: p(W.label) })
        ] }),
        /* @__PURE__ */ l.jsx(J, { size: "xs", children: p(W.detail) })
      ] }) }, W.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("export.pageSize") }),
      /* @__PURE__ */ l.jsx(Yn, { id: "export-page-size", role: "radiogroup", "aria-label": p("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Ps, children: xC.map((W) => {
        const we = Pe ? Mc(Pe, W.id) : null;
        return /* @__PURE__ */ l.jsx(nn, { component: "button", type: "button", "data-page-size": W.id, role: "radio", "aria-checked": T === W.id, withBorder: !0, p: "xs", style: Es(T === W.id), onClick: () => {
          tt(), L(W.id);
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: p(W.label) })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "xs", children: we ? p("export.pageSizeMm", { width: Dt(we.pageWidthMm), height: Dt(we.pageHeightMm) }) : "" })
        ] }) }, W.id);
      }) }),
      ct && se ? /* @__PURE__ */ l.jsx(
        QC,
        {
          layout: ct,
          page: se,
          note: Oe && Y ? p("export.pagesMixed", { page: pe(Y[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(he, { id: "export-resolution-row", "aria-disabled": ie, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": p("export.resolution"), "aria-disabled": ie, grow: !0, onKeyDown: Ps, children: Rc.map((W) => {
        const we = se ? Ya(se, Pp(Y?.length ? Y : [se], W.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(nn, { component: "button", type: "button", "data-resolution": W.id, disabled: ie, role: "radio", "aria-checked": r === W.id && !ie, withBorder: !0, p: "xs", style: Es(r === W.id && !ie, ie), onClick: () => {
          s(W.id), tt();
        }, children: /* @__PURE__ */ l.jsxs(he, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${W.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: W.id === "original" ? p("export.original") : W.id === "8k" ? p("export.resolution8k") : W.label })
          ] }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", children: we ? `${pe(we.width)} × ${pe(we.height)}` : p(W.id === "original" ? "export.documentSize" : `export.longEdge${W.id}`) })
        ] }) }, W.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(Gr, { id: "export-quality", label: p("export.quality"), description: p("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (W) => {
      tt(), i(typeof W == "number" ? W : Number(W) || Wa);
    } }) : null,
    n === "pdf" && xe ? /* @__PURE__ */ l.jsx(Cn, { id: "export-print", label: p("export.print"), description: p("export.printHint"), checked: c, onChange: (W) => {
      tt(), d(W.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(et, { id: "export-name", label: p("export.fileName"), value: M, onChange: (W) => {
      tt(), V(W.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 ? /* @__PURE__ */ l.jsx(nn, { id: "export-warnings", role: "status", "aria-label": p("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(he, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: Ue("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((W, we) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": W.page ?? "",
          "data-warning-layer": W.layerId ?? "",
          "data-warning-project": W.project ?? "",
          children: ZC(W)
        },
        `${W.page ?? ""}-${W.project ?? ""}-${W.layerId ?? ""}-${we}`
      )) })
    ] }) }) : null,
    z ? /* @__PURE__ */ l.jsx(J, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(J, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: br }),
      /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(ne, { id: "export-download", component: "a", href: X?.url ?? "#", download: X?.filename, hidden: !X, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          p("common.download")
        ] }),
        /* @__PURE__ */ l.jsx(ne, { id: "export-cancel", type: "button", variant: "default", onClick: Fn, children: p("common.cancel") }),
        /* @__PURE__ */ l.jsxs(ne, { id: "export-confirm", type: "submit", loading: E, disabled: Se, value: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${E ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
          " ",
          E ? p("export.rendering") : p("export.confirm", { format: Ns(n) })
        ] })
      ] })
    ] })
  ] }) }) }) });
}
function tE(e) {
  const t = XC("export-dialog-mount"), n = { current: null };
  return Be("export", t, /* @__PURE__ */ l.jsx(eE, { host: e, controller: n })), { open: () => {
    n.current ? n.current() : queueMicrotask(() => n.current?.());
  } };
}
function Ap(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Wu(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Jl(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Wu), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function nE(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function Vv(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function Ac(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function oE(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Ap(o, r, -t), u = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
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
    const L = a.some((V) => V.width * x < Math.min(1, V.width)), M = a.some((V) => V.height * w < Math.min(1, V.height));
    if (!L && !M) break;
    s.ratio ? x = w = Ac(x) : (L && (x = Ac(x)), M && (w = Ac(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = Ap(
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
    const L = T.width * A, M = T.height * O;
    return !Number.isFinite(L) || !Number.isFinite(M) || L < Math.min(1, T.width) || M < Math.min(1, T.height);
  }) ? null : N;
}
function rE(e, t) {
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
function sE(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, u = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, N = s * a * c + r * i * d, A = e.type === "group" && (a < 0 || i < 0), O = [1, 0, 0, 1, u + (A ? 0 : c) - k, f + (A ? 0 : d) - N];
    return O.every(Number.isFinite) ? O : null;
  }
  const h = n.width / t.width, m = n.height / t.height, g = r * r * h + s * s * m, y = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [g, y, y, x, n.x + n.width / 2 - g * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class Hv {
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
function aE(e, t, n, o) {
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
const Lc = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function iE({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx(pr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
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
function lE(e, t, n, o) {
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
      const u = c.filter((f) => f.kind === "item" && Lc.includes(f.key));
      u.sort((f, h) => Lc.indexOf(f.key) - Lc.indexOf(h.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(iE, { commands: u, protectedLayer: d, presses: o })), a();
    }
  };
}
function cE(e, t, n) {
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
const dE = 0.1, uE = 8, fE = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], pE = 2048, hE = 4096, mE = 32;
function _i(e) {
  return Number.isFinite(e) ? Math.min(uE, Math.max(dE, e)) : 1;
}
function qv(e, t, n = pE) {
  const o = Math.max(e.width, e.height), r = fE, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Uv(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function Wv(e, t, n) {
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
function Kv(e, t, n, o = 0, r = hE) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, mE));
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
function Gv(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Ku(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Yv(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, u, f, h) => {
    const m = Math.max(0, u - f - h), g = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + f;
    return { before: Math.max(0, s(y + g) - y), after: s(g) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function gE(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const u = s + c;
    return { min: Math.min(u, s + a - d - i), max: u };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function vE(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function yE(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Lp(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const bE = "Aa Bb 0123", kr = /* @__PURE__ */ new Map(), ud = /* @__PURE__ */ new WeakMap(), fd = /* @__PURE__ */ new WeakSet();
function wE(e) {
  let t = kr.get(e);
  if (!t && (t = gl(e).catch((n) => {
    throw kr.delete(e), n;
  }), kr.set(e, t), kr.size > 64)) {
    const n = kr.keys().next().value;
    n && kr.delete(n);
  }
  return t;
}
function pd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = ud.get(t);
    n && URL.revokeObjectURL(n), ud.delete(t), fd.add(t), t.removeAttribute("src");
  }
}
function xE(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), wE(t).then((a) => {
    if (!r.isConnected || fd.has(r)) return;
    const i = URL.createObjectURL(a);
    ud.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || fd.has(r) || (s.textContent = p(n), s.hidden = !1);
  });
}
function jE(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Xv(e, t, n = bE) {
  xE(e, Xc(t, n), "fonts.previewUnavailable");
}
function Jv(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let SE = 0;
function kE({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = v.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return v.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Zv, { host: e, actions: s, onCommit: r }) });
}
let CE = 0;
function EE(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function NE({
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
      return t && Xv(i, t), () => pd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs(Ae.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? p("fonts.styleItalic") : p("fonts.styleNormal")} ${pe(t.weight)}` : p("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.previewUnavailable") })
  ] }) });
}
function Zv({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ie();
  const [o, r] = v.useState(n.initialFamily), [s, a] = v.useState(!1), [i, c] = v.useState(n.initialDisabled), [d, u] = v.useState(-1), f = v.useRef(null), h = v.useRef(""), m = v.useMemo(() => `font-selector-options-${++CE}`, []), g = Pu({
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
    const L = EE(T, e.store());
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
        const M = T.key === "ArrowDown" ? 1 : -1;
        return (L + M + w.length) % w.length;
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
      Ae,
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
          /* @__PURE__ */ l.jsx(Ae.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            et,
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
            Ae.Dropdown,
            {
              className: "font-selector-list",
              hidden: !g.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: p("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs(Ae.Options, { id: m, role: "listbox", children: [
                  w.map((T, L) => {
                    const M = Jv(T, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      NE,
                      {
                        id: `${m}-${L}`,
                        family: T,
                        face: jE(M),
                        active: L === d,
                        selected: L === d,
                        onMouseDown: (V) => {
                          V.preventDefault(), j(T);
                        }
                      },
                      T
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx(Ae.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: p("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: p("fonts.notInstalled") })
  ] });
}
function PE(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Be(
    `font-selector-${++SE}`,
    n,
    /* @__PURE__ */ l.jsx(Zv, { host: e, onCommit: t, actions: o })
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
const Dp = "Aa Bb 0123";
function Ts(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Mo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function $p(e) {
  const t = e / 1048576;
  return t >= 10 ? `${pe(Math.round(t))} MB` : `${pe(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Cr = /* @__PURE__ */ new Map();
function TE(e) {
  let t = Cr.get(e);
  if (!t && (t = gl(e).catch((n) => {
    throw Cr.delete(e), n;
  }), Cr.set(e, t), Cr.size > 64)) {
    const n = Cr.keys().next().value;
    n && Cr.delete(n);
  }
  return t;
}
function Op({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = v.useState(""), [s, a] = v.useState(!1);
  return v.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), TE(e).then((d) => {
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
function ME({ host: e, controller: t }) {
  const [n, o] = v.useState([]), [r, s] = v.useState([]), [a, i] = v.useState(Dp), [c, d] = v.useState(Dp), [u, f] = v.useState([]), [h, m] = v.useState(null), [g, y] = v.useState(null), [x, w] = v.useState(!1), [C, j] = v.useState(""), [k, N] = v.useState(!1), [A, O] = v.useState(0), [T, L] = v.useState(null), M = Ie(), [V, z] = v.useState(!1), _ = v.useRef(n), D = v.useRef(null), q = v.useRef(null), F = v.useRef(void 0);
  _.current = n;
  const R = v.useCallback((G, ie) => {
    _.current = G, o(G), s(ie), e.fontsChanged({ families: G, faces: ie });
  }, [e]), E = v.useCallback(async () => {
    const G = await qw();
    R([...G.families], [...G.faces]);
  }, [R]);
  v.useLayoutEffect(() => (t.reload = E, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, E]);
  const P = v.useRef(null), $ = v.useCallback(() => (P.current ??= Yh().then((G) => (m(G), G)).catch((G) => {
    throw P.current = null, G;
  }), P.current), []);
  v.useEffect(() => {
    $().catch(() => m(null));
  }, [$]);
  const H = v.useCallback(async () => {
    try {
      const G = await $(), ie = G.packs.default ?? [], me = G.families.filter((ge) => ie.includes(ge.family)).reduce((ge, te) => ge + te.bytes, 0);
      j(ie.length ? p("fonts.defaultPackDescription", { names: Ts(ie), bytes: $p(me) }) : p("fonts.noDefaultPack")), N(!1);
    } catch (G) {
      j(G instanceof Ee ? p("fonts.packDescribeErrorCode", { error: G.message, code: G.code }) : p("fonts.packDescribeError")), N(!0);
    }
  }, [$]);
  v.useEffect(() => {
    n.length || H();
  }, [n.length, H, M]), v.useEffect(() => {
    if (!V || g) return;
    let G = !0;
    return Uw().then((ie) => {
      G && y(ie);
    }).catch(() => {
      G && y({});
    }), () => {
      G = !1;
    };
  }, [V, g]);
  const I = v.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), B = v.useCallback(async () => {
    await e.guard(p("fonts.installFonts"), async () => {
      w(!0), e.say(p("fonts.downloadingDefault"));
      try {
        const G = await $f("default");
        await E(), await I(), e.say(p("fonts.installedFamilies", { names: Ts(G.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, I, E]), X = x || h !== null && (h.packs.default ?? []).length === 0;
  if (v.useEffect(() => {
    Ww({
      description: C,
      error: k,
      disabled: X,
      installing: x,
      install: B
    });
  }, [C, k, X, x, B]), !V) return null;
  const Q = (G) => {
    e.guard(p("fonts.installNamedPack", { pack: G }), async () => {
      try {
        await $f(G), await E(), await I(), e.say(p("fonts.installedNamedPack", { pack: G }));
      } finally {
        O((ie) => ie + 1);
      }
    });
  }, re = (G) => {
    const ie = [...G ?? []];
    q.current && (q.current.value = ""), ie.length && e.guard(p("fonts.importFont"), async () => {
      f([]);
      let me = 0;
      const ge = [];
      for (const K of ie)
        try {
          const U = await Gw(K);
          me += 1;
          const Y = [...new Set(U.imported.map((se) => se.family))];
          ge.push(Y.length ? `${K.name} → ${Ts(Y)}` : p("fonts.importedFile", { file: K.name }));
        } catch (U) {
          ge.push(U instanceof Ee ? `${K.name}: ${U.message} (${U.code})` : `${K.name}: ${String(U)}`);
        }
      f(ge), await E(), me && await I();
      const te = ie.length - me;
      me ? e.say(Ue("fonts.importResult", me, {
        refused: te ? Ue("fonts.refusedCount", te) : ""
      })) : e.say(p("fonts.noneImported", { refused: Ue("fonts.refusedCount", te) }), "error");
    });
  }, de = (G) => {
    window.confirm(p("fonts.confirmRemove", { family: G })) && e.guard(p("fonts.removeAction", { family: G }), async () => {
      f([]);
      const ie = await Kw(G);
      f([Ue("fonts.removedFiles", ie.removed, { family: G })]), await E(), await I(), e.say(p("fonts.removedFromStore", { family: G }));
    });
  }, fe = (G) => {
    d(G), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ie = G.trim();
      !ie || [...ie].some((me) => /[\u0000-\u001f\u007f]/u.test(me)) || i(ie);
    }, 180);
  }, Ne = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((G) => !["default", "text", "display", "mono"].includes(G)).sort()] : [], oe = n.length === 0;
  return /* @__PURE__ */ l.jsxs(he, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(ae, { id: "font-empty", "data-testid": "font-empty", hidden: !oe, children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(J, { component: "p", size: "sm", children: p("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(J, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: p("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        ne,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: X,
          onClick: () => {
            B();
          },
          children: /* @__PURE__ */ l.jsxs(he, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? p("fonts.installingDefault") : p("fonts.installDefaultPack") }),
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
        label: p("fonts.customSample"),
        "aria-label": p("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: oe,
        onChange: (G) => fe(G.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: oe, children: n.map((G) => {
      const ie = r.filter((te) => te.family === G), me = ie.map(
        (te) => `${te.style === "italic" ? p("fonts.styleItalic") : p("fonts.styleNormal")} ${pe(te.weight)}`
      ).join(", "), ge = ie.find((te) => te.weight === 400 && te.style === "normal") ?? ie.find((te) => te.style === "normal") ?? ie[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": G, children: [
        /* @__PURE__ */ l.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: G }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Ue("fonts.faceCount", ie.length, { described: me }) })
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
              "aria-label": p("fonts.removeFamily", { family: G }),
              onClick: () => de(G),
              children: p("fonts.removeButton")
            }
          )
        ] }),
        ge ? /* @__PURE__ */ l.jsx(
          Op,
          {
            url: Xc(ge, a),
            unavailable: "fonts.previewUnavailable",
            generation: A + M
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.previewUnavailable") })
      ] }, G);
    }) }),
    /* @__PURE__ */ l.jsx(
      $e,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Ne.length === 0,
        value: T,
        onChange: L,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs($e.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx($e.Control, { children: p("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx(he, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Ne.map((G) => {
            const ie = h?.packs[G] ?? [], me = ie.filter((te) => !n.includes(te)), ge = h?.families.filter((te) => me.includes(te.family)).reduce((te, K) => te + K.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              ne,
              {
                "data-pack": G,
                "data-testid": `font-pack-${G}`,
                className: "font-pack-button",
                variant: "default",
                disabled: me.length === 0,
                onClick: () => Q(G),
                children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: p("fonts.namedPackTitle", { pack: G }) }),
                  /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", c: "dimmed", children: me.length ? p("fonts.namedPackDownload", { names: Ts(ie), bytes: $p(ge) }) : p("fonts.namedPackInstalled", { names: Ts(ie) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ie.map((te) => {
                    const K = r.filter((se) => se.family === te).find((se) => se.weight === 400 && se.style === "normal") ?? r.find((se) => se.family === te), U = g?.[te], Y = K ? Xc(K) : U ? `/catalogue-specimens/${U.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: te }),
                      Y ? /* @__PURE__ */ l.jsx(
                        Op,
                        {
                          url: Y,
                          unavailable: K ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: A + M
                        }
                      ) : g ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: p("fonts.cataloguePreviewUnavailable") }) : null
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
        onChange: (G) => re(G.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: u.map((G, ie) => /* @__PURE__ */ l.jsx("p", { children: G }, `${ie}-${G}`)) })
  ] });
}
function RE(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(ME, { host: e, controller: n })), n;
}
class IE {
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
const Qv = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, ey = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, ty = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, ny = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, AE = [
  { id: "square", label: "home.instagram", preset: Qv },
  { id: "slide", label: "home.slide", preset: ey },
  { id: "a4", label: "home.a4", preset: ty },
  { id: "poster", label: "home.poster", preset: ny },
  { id: "custom", label: "home.custom", preset: null }
], zp = [
  Qv,
  ey,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  ty,
  ny
];
function LE({
  host: e,
  controller: t
}) {
  const [n, o] = v.useState(!1), [r, s] = v.useState(""), [a, i] = v.useState(1080), [c, d] = v.useState(1080), [u, f] = v.useState("#ffffff"), [h, m] = v.useState("1080x1080"), [g, y] = v.useState(!1);
  Ie(), v.useEffect(() => (t.current = (w = zp[0]) => {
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
    lt,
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
          et,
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
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("canvas.label") }),
          /* @__PURE__ */ l.jsx(Yn, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: zp.map((w) => /* @__PURE__ */ l.jsx(
            ne,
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
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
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
        /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: p("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "create-project-confirm", type: "submit", loading: g, children: p("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function DE(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(LE, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const Xs = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Fp = {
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
function Gu({ kind: e, operation: t }) {
  return e === "undone" ? p("activity.undone") : e === "redone" ? p("activity.redone") : e === "batchApplied" ? p("activity.batch") : t && Object.hasOwn(Fp, t) ? p(Fp[t]) : p("activity.changed");
}
function $E(e) {
  const t = Gu({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== oy ? `${t}: ${e.label}` : t;
}
function OE({ actor: e }) {
  if (e.kind === "human" && e.detail === oy) return p("steps.studio");
  const t = e.kind === "human" ? p("steps.person") : Yu(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const oy = "reference UI";
function Yu(e) {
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
function zE() {
  Ie();
  const e = Xh("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Ue("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      Xs(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || p("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function ry(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const FE = v.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ie();
  const s = v.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Yu(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, u = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = u && p("activity.focus", { layer: u });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Gu(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          ne,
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
              r?.(), Of().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: u })
          }
        ),
        f && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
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
                r?.(), Of().undo(t);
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
function sy({ scope: e, onAction: t }) {
  Ie();
  const n = Xh(e), o = Mo(), r = v.useMemo(() => ry(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(zE, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Xs("pulse"),
      p(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": p(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      FE,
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
function _E() {
  Ie();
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
        children: p("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      lt,
      {
        opened: e,
        onClose: n,
        title: p("activity.workspace"),
        closeButtonProps: { "aria-label": p("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(sy, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function BE({ controller: e }) {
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
    lt,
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
        /* @__PURE__ */ l.jsx(J, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: p("dialogs.documentSetup") }),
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
                et,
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
                /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: u, children: p("common.cancel") }),
                /* @__PURE__ */ l.jsx(ne, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? p(t.confirmKey) : p("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function VE() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(BE, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let ay = null;
const hd = /* @__PURE__ */ new Set();
function md(e) {
  ay = e;
  for (const t of hd) t();
}
function HE(e) {
  return hd.add(e), () => {
    hd.delete(e);
  };
}
function iy() {
  return v.useSyncExternalStore(HE, () => ay);
}
function Bi(e) {
  switch (e.fault) {
    case "duplicate":
      return p("guides.duplicate");
    case "outside":
      return p("guides.outside", { size: pe(e.size) });
    case "tooMany":
      return p("guides.tooMany", { limit: pe(zf) });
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
      return p("layouts.noRoom", { count: pe(e.count), limit: pe(zf) });
  }
}
const Dc = (e) => p(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function qE({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = R0(e.position), [i, c] = v.useState(a), [d, u] = v.useState(null), f = v.useRef(!1), h = (g, y) => {
    if (f.current) return;
    if (g === a) return u(null);
    const x = Cm(g);
    if (x === e.position)
      return c(a), u(null);
    const w = x === null ? p("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return u(w);
      c(a), u(null), w && r(w);
      return;
    }
    f.current = !0, y && s({ ...e, position: x });
  }, m = p("guides.position", { axis: Dc(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(J, { component: "span", size: "xs", className: "guide-axis", children: Dc(e.axis) }),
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
        "aria-label": p("guides.removeOne", { axis: Dc(e.axis), position: pe(e.position) }),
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
function UE({ edit: e }) {
  const [t, n] = v.useState("vertical"), [o, r] = v.useState(""), [s, a] = v.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Cm(o), d = c === null ? p("guides.notANumber") : e({ kind: "add", axis: t, position: c });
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
      et,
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
    /* @__PURE__ */ l.jsx(ne, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: p("guides.add") })
  ] });
}
function WE({ edit: e, refused: t, layout: n }) {
  Ie();
  const o = iy(), { rulers: r } = v.useSyncExternalStore(Jh, lr), s = v.useRef(null), a = v.useRef(null);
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
  }), f = Zh(i);
  return /* @__PURE__ */ l.jsxs(he, { ref: s, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("guides.hint") }),
    !r && /* @__PURE__ */ l.jsx(
      ne,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => vl("rulers"),
        children: p("view.rulers")
      }
    ),
    f ? /* @__PURE__ */ l.jsx(J, { size: "xs", role: "status", children: p("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(UE, { edit: e }, Mo()),
      /* @__PURE__ */ l.jsx(
        ne,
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
      qE,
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
      `${Mo()}:${m}`
    )) }),
    (u.length > 0 || f) && /* @__PURE__ */ l.jsx(
      ne,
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
function KE(e, t, n, o) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(WE, { edit: t, refused: n, layout: o }));
}
const _p = 1e3;
function GE(e) {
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
      m.ended !== null && f - m.ended <= _p && (!h || m.ended >= h.ended) && (h = m);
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
            (x.ended === null && f.isPrimary === !0 && x.pointerType === f.pointerType || x.ended !== null && h - x.ended > _p) && t.delete(y);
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
const YE = 250, mi = GE({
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
    }), window.setTimeout(n, YE);
  }
});
let Bp = !1;
function ly() {
  if (!Bp) {
    Bp = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || mi.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function cy(e, t, n = "") {
  v.useLayoutEffect(() => {
    if (e !== null)
      return mi.changed(), () => mi.changed(t.current);
  }, [e]), v.useLayoutEffect(() => {
    e !== null && mi.changed(!0);
  }, [n]);
}
const dy = () => ({ "aria-label": p("common.close"), "data-once": "" }), XE = "guides-layout", JE = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, ZE = 'dialog, [role="dialog"], [role="alertdialog"]', Vi = (e) => e !== null && e.isConnected && e.closest(ZE) !== null && !e.matches(":disabled");
function QE(e, t) {
  const n = () => {
    Vi(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && Vi(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function e1({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = Zd(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    ma(e).filter((a) => ga(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function t1({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = v.useMemo(() => Yw(i), [i]), { key: d } = c, u = Zd(i), [f, h] = v.useState("columns3"), [m, g] = v.useState("page"), [y, x] = v.useState(d), [w, C] = v.useState(null), j = v.useRef(null), k = v.useRef(null);
  cy(JSON.stringify([t, e.page, o, d]), n, `${f} ${m}`);
  const N = ma(i), A = N.filter((D) => !ga(i, D)).length, { layout: O, result: T } = c.of(f, m), L = Zh(i), M = T instanceof Qd ? Bi(T) : null, V = y !== d, z = (D) => (q) => {
    D(q), x(d), C(null);
  };
  a.current = () => {
    (k.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, v.useLayoutEffect(() => {
    Vi(document.activeElement) || a.current();
  });
  const _ = (D, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": D, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(he, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (D) => {
    D.repeat && (D.key === "Enter" || D.key === " ") && D.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(Ut.Group, { name: "layout-name", value: f, onChange: z(h), label: p("layouts.layout"), children: /* @__PURE__ */ l.jsx(xn, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Ff).map((D) => /* @__PURE__ */ l.jsx(Ut, { value: D, label: p(JE[D]), "data-autofocus": D === f ? "" : void 0 }, D)) }) }),
    /* @__PURE__ */ l.jsx(Ut.Group, { name: "layout-area", value: m, onChange: z(g), label: p("layouts.area"), children: /* @__PURE__ */ l.jsxs(xn, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(Ut, { value: "page", label: p("layouts.page") }),
      /* @__PURE__ */ l.jsx(Ut, { value: "safe", label: p("layouts.safe"), disabled: !u, description: u ? void 0 : p("layouts.noMargins") })
    ] }) }),
    !L && /* @__PURE__ */ l.jsx(e1, { canvas: i, lines: O?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", p("layouts.pageSize"), p("layouts.size", { width: pe(i.width), height: pe(i.height) })),
      O && _("lines", p("layouts.newLines"), pe(O.lines.length)),
      O && (Ff[f].y > 1 ? _("cell", p("layouts.cell"), p("layouts.size", { width: pe(O.cell.width), height: pe(O.cell.height) })) : _("cell", p("layouts.column"), p("guides.readout", { position: pe(O.cell.width) })))
    ] }),
    N.length > 0 && M === null && /* @__PURE__ */ l.jsx(J, { size: "sm", "data-fact": "replaces", children: [Ue("layouts.replaces", N.length), A ? Ue("layouts.outside", A) : "", p("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(J, { size: "sm", role: "status", "data-fact": "waits", children: p("layouts.waits") }),
    (V || w) && /* @__PURE__ */ l.jsx(J, { ref: k, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? Bi(w) : p("layouts.changed") }, `alert ${d}`),
    M && /* @__PURE__ */ l.jsx(J, { size: "sm", role: "status", "data-fact": "problem", children: M }),
    /* @__PURE__ */ l.jsxs(xn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: p("common.cancel") }),
      /* @__PURE__ */ l.jsx(ne, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: M !== null, onClick: () => {
        const D = r({ kind: "layout", name: f, area: m, seen: d });
        D ? C(D) : s();
      }, children: p(N.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function n1({ host: e, controller: t }) {
  Ie();
  const n = iy(), [o, r] = v.useState(null), s = v.useRef(() => {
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
    const f = QE(() => s.current(), i);
    return () => {
      if (f(), Vi(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(XE);
      c.current || h?.focus({ preventScroll: !0 }), (!h || document.activeElement !== h) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [u]), /* @__PURE__ */ l.jsx(
    lt,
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
      closeButtonProps: dy(),
      children: o && d && /* @__PURE__ */ l.jsx(t1, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (f) => e.apply(f, o.target), close: i, focus: s }, o.count)
    }
  );
}
function o1(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return ly(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(n1, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function r1({ controller: e }) {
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
  }, cy(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", u = t?.text();
  return /* @__PURE__ */ l.jsx(
    lt,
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
      closeButtonProps: dy(),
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
            /* @__PURE__ */ l.jsx(J, { size: "sm", role: t.changed ? "alert" : void 0, children: p(t.changed ? "steps.changed" : d ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: p("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: u.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: p("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: u.page }),
              /* @__PURE__ */ l.jsx("dt", { children: p("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: u.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(xn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(ne, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, "data-once": !0, onClick: i, children: p("common.cancel") }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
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
let uy = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !uy() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function s1() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(r1, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, ly(), uy = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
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
const gd = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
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
function Vp(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Hp(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function qp(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e, r = Hp(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : Hp(e, s)[r] ?? null;
  };
}
class a1 {
  control = null;
  constructor(t) {
    const n = (o) => Js(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(gd) && n(r) || (this.control = r.matches(gd) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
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
function i1(e, t, n) {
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
const l1 = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, fy = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Up(e) {
  return e === "qr" ? "data" : "csv";
}
function c1({ controller: e }) {
  Ie();
  const [t, n] = v.useState(null), [o, r] = v.useState(!1), [s, a] = v.useState("chart"), [i, c] = v.useState("csv"), [d, u] = v.useState("bar"), [f, h] = v.useState(""), [m, g] = v.useState(null), [y, x] = v.useState(""), [w, C] = v.useState(""), [j, k] = v.useState(null), [N, A] = v.useState(!1), O = v.useCallback(() => {
    r(!1), n(null), k(null), A(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Up(z.kind)), u("bar"), h(""), g(null), x(z.spec), C(""), k(null), A(!1), r(!0);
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
  }, M = t?.mode === "replace", V = s === "qr" ? [{ value: "data", label: p("generated.sourceData") }, { value: "json", label: p("generated.sourceJson") }] : [{ value: "csv", label: p("generated.sourceCsv") }, { value: "json", label: p("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    lt,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: O,
      title: p(M ? "generated.replaceTitle" : "generated.insertTitle"),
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
        M ? null : /* @__PURE__ */ l.jsx(
          Ao,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Up(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: p(l1[z]) }))
          }
        ),
        M ? null : /* @__PURE__ */ l.jsx(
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
            $l,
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
                data: Qh.map((z) => ({ value: z, label: p(fy[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              et,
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
          et,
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
          Qo,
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
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: O, children: p("common.cancel") }),
          /* @__PURE__ */ l.jsx(ne, { id: "generated-confirm", type: "submit", loading: N, children: p(M ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function d1() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(c1, { controller: t }));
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
const vd = /* @__PURE__ */ new Set();
let gi = null;
const Mn = {
  configure(e) {
    Bo = e;
  },
  subscribe(e) {
    return vd.add(e), () => {
      vd.delete(e);
    };
  },
  snapshot: () => Yr,
  busy: () => Yr.phase !== "idle",
  status(e) {
    mn({ status: e });
  },
  cancel() {
    gi?.abort();
  }
};
function mn(e) {
  Yr = { ...Yr, ...e };
  for (const t of vd) t();
}
function py(e) {
  switch (e instanceof Ee ? e.code : "") {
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
async function u1() {
  if (!Mn.busy()) {
    mn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await si("check");
      Bo.status(e), mn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      mn({ phase: "idle", error: py(e) });
    }
  }
}
function hy(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function f1(e) {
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
      if (hy(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function p1() {
  const e = Yr.status;
  if (Mn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (Bo.canSave && !Bo.canSave()) {
    mn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = Bo.failedWrites();
  gi = n, mn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Ni(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await si("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), gi = null, mn({ phase: "saving" }), await Bo.save(s, o), mn({ phase: "restarting" });
    try {
      await si("restart", t);
    } catch (i) {
      if (i instanceof Ee) throw i;
    }
    if (mn({ phase: "reconnecting" }), await f1(s)) {
      window.location.reload();
      return;
    }
    mn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await si("cancel", t).catch(() => {
    }), Bo.discard();
    const s = n.signal.aborted;
    mn({
      phase: "idle",
      error: s ? void 0 : Yr.phase === "saving" ? "updates.saveFailed" : py(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    gi = null;
  }
}
function h1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function m1({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = v.useSyncExternalStore(Mn.subscribe, Mn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = Q0(), [d, u] = v.useState(!1), [f, h] = v.useState("settings-agents");
  Ie();
  const m = v.useRef(null), g = v.useRef(null), y = v.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (m.current && (m.current.checked = k.follow), g.current && (g.current.value = k.language)), u(!0);
  }
  function w() {
    Mn.busy() || u(!1);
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
  return /* @__PURE__ */ l.jsx(lt, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(he, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("settings.preferences") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: p("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: p("common.close"), "aria-label": p("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs($e, { value: f, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-agents-heading", fw: 600, children: p("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: p("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(Cn, { id: "setting-follow", ref: m, defaultChecked: !0, label: p("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: p("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("settings.project") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-document-heading", fw: 600, children: p("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: p("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: p("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: p("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(ne, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: p("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("settings.workspace") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-fonts-heading", fw: 600, children: p("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(J, { className: "hint", size: "sm", c: "dimmed", children: p("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(ne, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: p("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("settings.application") }),
            /* @__PURE__ */ l.jsx(J, { id: "settings-application-heading", fw: 600, children: p("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Io, { id: "setting-language", ref: g, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: p("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: p("settings.languageEnglish") },
            { value: "fr", label: p("settings.languageFrench") },
            { value: "de", label: p("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            rn.Wrapper,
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
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: p("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(J, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: p("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: p("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs($e.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsxs(he, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("updates.installed") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("updates.available") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-available", children: t?.latest ?? p("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(he, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("updates.installation") }),
              /* @__PURE__ */ l.jsx(J, { fw: 600, id: "update-owner", children: s ? p(`updates.owner.${s.owner}`) : p("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("updates.explain") }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  u1();
                },
                children: p("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              ne,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  p1();
                },
                children: p("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              ne,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Mn.cancel,
                children: p("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(km, { size: "xs" }),
            /* @__PURE__ */ l.jsx(J, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? p(`updates.phase.${n}`) : o ? p(o) : r ? p(r) : "" })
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
function g1() {
  const e = h1("settings-dialog-mount"), t = { current: null };
  return Be("settings", e, /* @__PURE__ */ l.jsx(m1, { controller: t })), {
    open: (n, o) => t.current?.open(n, o),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Mr = ["margins", "bleed"], Hi = [
  "width",
  "height",
  ...Mr.flatMap((e) => gn.map((t) => `${e}.${t}`))
], yd = () => ({ texts: {} }), my = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Xr(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return Xw(e[n])[o];
}
function Jr(e, t, n) {
  return e.texts[n]?.text ?? Xr(t, n);
}
function gy(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Wp(e, t, n, o, r) {
  const s = Xr(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  gy(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function bd(e, t, n, o) {
  const r = t.background ?? null;
  my(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function vy(e, t) {
  for (const n of Hi) {
    const o = e.texts[n];
    o && gy(o, Xr(t, n)) && delete e.texts[n];
  }
  e.background && bd(e, t, e.background.color, e.background.transparent);
}
function $c(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function qi(e) {
  return !!(e.texts.width || e.texts.height);
}
function v1(e, t, n) {
  const o = gn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && Jr(e, t, r).trim() === "")
  };
}
function y1(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && Jr(e, t, n).trim() === "") {
    const a = v1(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function b1(e, t) {
  const n = Hi.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== Xr(t, o);
  });
  return e.background && !my(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Xa(e, t, n) {
  const o = gn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => Jr(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function yy(e, t) {
  const n = (s) => {
    if (!gn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(gn.map((c) => [c, Jr(e, t, `${s}.${c}`)])), i = Jw(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...qi(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function w1(e, t) {
  const n = yy(e, t);
  if (!("margins" in n) && !qi(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function x1(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function j1(e, t) {
  const n = e ? structuredClone(e) : yd();
  return vy(n, t), n;
}
function Kp(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Zs = "assemblash-restart-v1";
function S1(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Zs, t), sessionStorage.getItem(Zs) !== t) throw new Error("could not save the view");
}
function k1() {
  const e = `${Zs}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function by() {
  try {
    sessionStorage.removeItem(Zs);
  } catch {
  }
}
async function C1() {
  try {
    const e = sessionStorage.getItem(Zs);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([em(), Ni()]);
    if (!hy(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Kp(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Kp(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function E1(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const Zr = 64;
class N1 {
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
function Xu(e) {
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
function P1(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function T1(e, t, n = Zr) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: E1(t, e) };
}
const Oc = {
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
function M1({ host: e, controller: t, boundary: n }) {
  const [o, r] = v.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = v.useState(""), i = v.useRef(""), [c, d] = v.useState(p("projects.searchPlaceholder")), [u, f] = v.useState(!1), [h, m] = v.useState(-1), [g, y] = v.useState(t.pageSets), x = Ie(), w = v.useRef(null), C = v.useRef(!1), j = v.useRef(void 0), k = v.useRef(o);
  k.current = o, v.useEffect(() => (t.setProjects = (R) => {
    if (k.current = R, r(R), m(-1), !R.query) {
      const E = R.currentProject ? R.projects.find((P) => P.id === R.currentProject) : void 0;
      d(E?.name ?? E?.id ?? (R.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
    }
  }, t.setCurrentProject = (R) => {
    const E = k.current, P = { ...E, currentProject: R };
    k.current = P, r(P);
    const $ = R ? E.projects.find((H) => H.id === R) : void 0;
    d($?.name ?? $?.id ?? (E.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
  }, t.setPageSets = (R) => y(R), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (R) => {
    f((E) => {
      const P = R ?? !E;
      return P && !E && (C.current = !0), P;
    }), R === !1 && m(-1);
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
    const R = o.currentProject ? o.projects.find((E) => E.id === o.currentProject) : void 0;
    d(R?.name ?? R?.id ?? (o.projects.length ? p("projects.searchPlaceholder") : p("projects.none")));
  }, [x]), v.useEffect(() => {
    const R = (E) => {
      (!(E.target instanceof Node) || !n.contains(E.target)) && (f(!1), m(-1));
    };
    return document.addEventListener("pointerdown", R), () => document.removeEventListener("pointerdown", R);
  }, [n]);
  function N(R) {
    f(R), R || m(-1);
  }
  function A(R) {
    const E = { ...k.current, currentProject: R.id };
    k.current = E, r(E), d(R.name ?? R.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openProject(R.id);
  }
  function O(R) {
    i.current = R, a(R), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(R.trim()), 150);
  }
  function T(R) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), N(!1), e.openPageSet(R);
  }
  const L = P1(g, s), M = o.projects.length + L.length, V = (R) => R < o.projects.length ? `project-option-${R}` : `page-set-option-${R - o.projects.length}`;
  function z(R) {
    if (u || N(!0), M === 0) return;
    const E = R > 0 ? 0 : M - 1, P = h < 0 ? E : Math.max(0, Math.min(M - 1, h + R));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(V(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = o.unreadable.filter((R) => !_ || R.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && L.length === 0 && D.length === 0 ? o.query ? p("projects.noMatching") : p("projects.none") : "", F = u && h >= 0 && h < M ? V(h) : void 0;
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
        "aria-label": p("projects.searchPlaceholder"),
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
          const $ = o.projects[h], H = E.trim().toLocaleLowerCase(), B = o.projects.find(
            (X) => X.id.toLocaleLowerCase() === H || (X.name ?? X.id).toLocaleLowerCase() === H
          ) ?? $;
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
        "aria-label": p("projects.showButton"),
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
        "aria-label": p("projects.optionsLabel"),
        hidden: !u,
        children: [
          u && o.projects.map((R, E) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `project-option-${E}`,
              className: `project-option${E === h ? " active" : ""}`,
              styles: Oc,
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
                    children: Ue("projects.layerCount", R.layers)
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
              styles: Oc,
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: p("projects.unreadable") })
              ]
            },
            `unreadable:${R.id}`
          )),
          u && L.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: p("pageSets.heading") }) : null,
          u && L.map((R, E) => /* @__PURE__ */ l.jsxs(
            ne,
            {
              id: `page-set-option-${E}`,
              className: `project-option page-set-option${o.projects.length + E === h ? " active" : ""}`,
              styles: Oc,
              type: "button",
              variant: "subtle",
              title: p("pageSets.openLabel", { set: R }),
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: p("pageSets.option") })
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
function R1(e, t) {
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
      M1,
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
function I1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Gp(e) {
  return e.kind ?? "text";
}
const A1 = 384;
function L1({ host: e, projectController: t }) {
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
  async function M(E, P) {
    O(), f([]);
    const $ = P.previews;
    if ($ && $.length === P.variants.length) {
      f(P.variants.map((I, B) => ({ variant: I, url: $[B] ?? "" })));
      return;
    }
    const H = await Promise.all(P.variants.map(async (I) => {
      const B = URL.createObjectURL(await Ti(Pi(E, I.name), I));
      return C.current.push(B), { variant: I, url: B };
    }));
    f(H);
  }
  async function V(E) {
    await e.guard(p("templates.downloadButton"), async (P) => {
      const $ = URL.createObjectURL(await Ti(Pi(P, E.name), E)), H = document.createElement("a");
      H.href = $, H.download = `${E.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL($), 1e3);
    });
  }
  async function z(E, P) {
    await e.guard(E, async ($) => {
      const H = await Qw($, P, 1, A1);
      await M($, H), e.say(Ue("templates.renderedCount", H.variants.length, {
        what: E,
        version: pe(H.templateVersion)
      }));
    });
  }
  async function _(E = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), O(), f([]), !P) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const $ = await Zw(P), H = $.isTemplate ? $.slots : [];
    o(H), j.current = H.length > 0, m(H.length > 0);
    const I = /* @__PURE__ */ new Map();
    for (const B of H)
      Gp(B) === "color" && I.set(B.name, "#000000");
    if (E) {
      for (const [B, X] of E.values)
        H.some((Q) => Q.name === B) && I.set(B, X);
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
        const X = await ex(H, await P.text());
        i(X), e.say(Ue("templates.loadedVariants", X.length, { file: P.name }));
        return;
      }
      const I = JSON.parse(await P.text());
      if (!Array.isArray(I)) throw new Error(p("templates.expectedArray"));
      const B = [];
      for (const X of I) {
        const Q = X;
        if (typeof Q.name != "string") throw new Error(p("templates.missingName"));
        const re = {};
        for (const [de, fe] of Object.entries(Q.values ?? {})) re[de] = String(fe);
        B.push({ name: Q.name, values: re });
      }
      i(B), e.say(Ue("templates.loadedVariants", B.length, { file: P.name }));
    });
  }
  async function F(E) {
    const P = E.currentTarget.files?.[0];
    E.currentTarget.value = "";
    const $ = x;
    w(null);
    const H = N.current;
    N.current = null, !(!P || !$ || !D(H)) && await e.guard(p("templates.importImage"), async (I) => {
      const B = await eu(I, null, P);
      L($, B.asset.id), await e.refresh(), s((X) => new Map(X)), e.say(p("templates.importedImage", { file: P.name, slot: $ }));
    });
  }
  const R = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(he, { component: "section", id: "templates", className: g ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": p("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("templates.workspace") }),
        /* @__PURE__ */ l.jsx(J, { component: "h2", fw: 700, children: p("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "templates-close", type: "button", variant: "subtle", title: p("templates.close"), "aria-label": p("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: p("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(he, { id: "slot-form", gap: "sm", children: n.map((E) => {
          const P = Gp(E), $ = r.get(E.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(he, { gap: 4, "data-slot": E.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(Fr, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: r.get(E.name) ?? "", onChange: (H) => L(E.name, H ?? ""), data: [{ value: "", label: p(R.length ? "templates.leaveAsIs" : "templates.noImages") }, ...R.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(E.name), N.current = e.project(), k.current?.click();
              }, children: p("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(et, { type: "color", label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (H) => L(E.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(et, { label: `${E.name}${E.required ? " *" : ""}`, title: E.description ?? void 0, "data-slot": E.name, value: $, onChange: (H) => L(E.name, H.currentTarget.value) }),
            E.description && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: E.description })
          ] }, E.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (E) => {
          F(E);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "preview-variant", type: "button", onClick: () => {
            z(p("templates.preview"), [{ name: "preview", values: T() }]);
          }, children: p("templates.preview") }),
          /* @__PURE__ */ l.jsx(et, { id: "variant-name", label: p("templates.variantName"), value: c, onChange: (E) => d(E.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(ne, { id: "add-variant", type: "button", variant: "default", onClick: () => {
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
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: p("templates.batch") }),
        /* @__PURE__ */ l.jsx(he, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((E, P) => /* @__PURE__ */ l.jsx(nn, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(he, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(J, { fw: 600, children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: Object.entries(E.values).map(([$, H]) => `${$}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(ne, { type: "button", size: "xs", variant: "subtle", onClick: () => i(($) => $.filter((H, I) => I !== P)), children: p("templates.removeButton") })
        ] }) }, `${P}-${E.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: A, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (E) => {
          q(E);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(ne, { id: "load-values", type: "button", variant: "default", onClick: () => {
            N.current = e.project(), A.current?.click();
          }, children: p("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(ne, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(p("templates.renderBatch"), a);
          }, children: a.length ? Ue("templates.renderVariants", a.length) : p("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(ne, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: p("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(J, { component: "h3", fw: 600, children: p("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: u.map(({ variant: E, url: P }) => /* @__PURE__ */ l.jsxs(nn, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: p("templates.variantAlt", { name: E.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(he, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(J, { component: "strong", children: E.name }),
            /* @__PURE__ */ l.jsx(J, { size: "xs", children: p("templates.bytesSize", { width: pe(E.width), height: pe(E.height), bytes: pe(E.bytes) }) }),
            /* @__PURE__ */ l.jsx(J, { component: "code", size: "xs", title: E.hash, children: E.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", size: "xs", onClick: () => {
              V(E);
            }, children: p("templates.downloadButton") })
          ] })
        ] }, `${E.name}-${E.hash}`)) })
      ] })
    ] })
  ] });
}
function D1(e) {
  const t = I1("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(L1, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
function Yp(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const zc = "application/x-assemblash-tab";
function $1({ images: e, id: t, revision: n }) {
  const o = v.useRef(null);
  return v.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${tx(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function O1({ host: e, bind: t }) {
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
        const x = g.group, w = !!x && !Yp(n[y - 1], g), C = !!x && !Yp(g, n[y + 1]), j = x ? p("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [g.name, j, g.changed ? p("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              N.dataTransfer.setData(zc, g.id), N.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (N) => {
              N.dataTransfer.types.includes(zc) && (N.preventDefault(), N.dataTransfer.dropEffect = "move", s(m(N, y)));
            },
            onDrop: (N) => {
              const A = N.dataTransfer.getData(zc);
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
                An,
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
                    /* @__PURE__ */ l.jsx($1, { id: g.id, revision: g.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: g.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    g.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": g.id, role: "img", "aria-label": p("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                jl,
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
function z1(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(O1, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const F1 = 3;
class _1 {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= F1) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : nx(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const Xp = 6, B1 = 3, Ln = 1e-6, Os = { guide: 0, margin: 1, page: 2, layer: 3 };
function wy(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Wu({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && wy(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Jp(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Ln ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Zp(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: Os.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Jp([...e, ...n.map(r), ...o.map(r)]),
    centres: Jp([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function xy({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: Os.page })), d = c(a), u = c(i);
  if (o)
    for (const w of ma(e))
      ga(e, w) && (w.axis === "vertical" ? d : u).push({ at: w.position, rank: Os.guide });
  const f = r ? Zd(e) : null;
  if (f) {
    for (const w of [f.left, a - f.right]) d.push({ at: w, rank: Os.margin });
    for (const w of [f.top, i - f.bottom]) u.push({ at: w, rank: Os.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), g = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = wy(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > g);
  return {
    x: Zp(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Zp(u, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function Ui(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Qp = (e) => e;
function jy(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Ui(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Ln || c <= n.distance + Ln && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function wd(e, t) {
  const n = e[Ui(e, t - Ln, (o) => o.at)];
  return n && n.at <= t + Ln ? n.at : void 0;
}
function V1(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return wd(o, n) !== void 0 || wd(r, n) !== void 0;
}
function eh(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = jy(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), r);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, g) => wd(a[g], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[Ui(o.ends, c + r + Ln, Qp) - 1], u = o.starts[Ui(o.starts, c + t - r - Ln, Qp)];
  if (d !== void 0 && u !== void 0 && u - d >= t) {
    const f = d + (u - d - t) / 2;
    if (Math.abs(f - c) <= r) return { delta: f - e, at: [d, u] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const xd = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function H1(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = eh(e.x, e.width, t, o.x, r), a = eh(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: xd(s.at, a.at) };
}
function q1(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, g, y, x) => {
    if (g === 0 || m <= 0) return null;
    const w = g > 0 ? h + m : h, C = g > 0 ? h : h + m, j = jy((s ? [w + y, C - y] : [w + y]).map((A) => ({ value: A, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, N = 1 + g * k * (s ? 2 : 1) / m;
    return N * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: N };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, g = 1 + d.y * o * h / e.height, y = Math.abs(m - 1) >= Math.abs(g - 1) ? m : g, x = (k, N, A) => k * (A - 1) * N / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + Ln) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: xd(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const u = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, o, a.y);
  return { dx: u?.delta ?? n, dy: f?.delta ?? o, marks: xd(u ? [u.at] : [], f ? [f.at] : []) };
}
function U1(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Ln || Math.abs(r + s - o) <= Ln;
  });
}
const jd = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function W1(e) {
  return e.map((t) => ({
    item: t,
    text: jd(t.label),
    extra: jd(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function th(e, t) {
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
function K1(e, t, n = 60) {
  const o = jd(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(th(a, d), 4 + th(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function G1(e) {
  return e === "canvas" ? p("shortcuts.canvasOnly") : e === "tabs" ? p("shortcuts.inTabs") : e === "tree" ? p("shortcuts.inTree") : e === "text" ? p("shortcuts.inText") : "";
}
function Y1() {
  return /* @__PURE__ */ l.jsxs(he, { gap: "sm", id: "shortcut-list", children: [
    tm.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: p(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        G1(r),
        " ",
        /* @__PURE__ */ l.jsx(_s, { size: "sm", children: _f(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(J, { size: "sm", children: p("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(_s, { size: "sm", children: [
        _f("Mod"),
        " + ",
        p("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function X1({ commands: e, choose: t }) {
  const [n, o] = v.useState(""), [r, s] = v.useState(0), a = v.useRef(null), i = v.useMemo(() => W1(e), [e]), c = v.useMemo(() => K1(i, n), [i, n]);
  return v.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(he, { gap: "sm", children: [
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
      An,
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
    !c.length && /* @__PURE__ */ l.jsx(J, { role: "status", size: "sm", c: "dimmed", children: p("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(_s, { children: "↵" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("commands.choose") }),
      /* @__PURE__ */ l.jsx(_s, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("common.close") })
    ] })
  ] });
}
function J1(e) {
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
      lt,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: p(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": p("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(Y1, {}) : r && /* @__PURE__ */ l.jsx(X1, { commands: r, choose: (i) => {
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
function Z1(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[tu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function Q1({ layer: e, offset: t, source: n }) {
  const o = v.useRef(null), r = v.useRef(n);
  r.current = n;
  const s = n && ox(e) ? rx(e, n, t) : null, [a, i] = v.useState(!1), [c, d] = v.useState(() => s ? Bf(s) : null);
  return v.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const u = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return u.observe(o.current), () => u.disconnect();
  }, []), v.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const u = Bf(s);
    if (u) {
      d(u);
      return;
    }
    if (!a) return;
    const f = n.project;
    return sx(f, s, () => {
      const h = r.current;
      return h && h.project === f ? ax(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(ae, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Co(Z1(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Ja({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: p(t), "aria-label": p(t), children: Co(e) });
}
function eN({ layer: e, finish: t }) {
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
      "aria-label": p("layers.renameHint"),
      onClick: (s) => s.stopPropagation(),
      onBlur: () => r(!0),
      onKeyDown: (s) => {
        s.stopPropagation(), (s.key === "Enter" || s.key === "Escape") && (s.preventDefault(), r(s.key === "Enter"));
      }
    }
  );
}
function tN({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: u, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [g, y] = v.useState(!1), [x, w] = v.useState(!1), C = v.useRef(null);
  v.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && Ws(e), N = r || !!Mi(e), A = !r && !e.protected && !e.readOnly, O = (L, M) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, L, M);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    ae,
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
        const M = L.clientX, V = L.clientY;
        C.current = { x: M, y: V, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), O(M, V);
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
        const V = Le(Me(s.document)), z = n ? V.find((q) => q.layer.id === n)?.layer : null, D = (z?.type === "group" ? z.children ?? [] : Me(s.document)).filter((q) => q.id !== M).findIndex((q) => q.id === e.id) + 1;
        a.reorder(M, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(je, { gap: 6, wrap: "nowrap", children: [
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
        /* @__PURE__ */ l.jsx(Q1, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(ae, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(eN, { layer: e, finish: (L) => {
          u(), L !== null && L !== (e.name ?? "") && a.rename(e.id, L);
        } }) : /* @__PURE__ */ l.jsx(
          J,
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
        ) : e.protected ? /* @__PURE__ */ l.jsx(Ja, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Ja, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Ja, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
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
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Ja, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function nN({ snapshot: e, commands: t }) {
  Ie();
  const [n, o] = v.useState(null), [r, s] = v.useState({}), a = e.document ? Me(e.document) : [], i = v.useMemo(() => {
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
    return g(e.document ? Me(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = v.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const g of m)
        f.set(g.value, g), g.children && h(g.children);
    };
    return h(i), f;
  }, [i]), d = v.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, r[f] ?? !0])), [c, r]), u = Mv({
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
    Xl,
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
          tN,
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
  ) : /* @__PURE__ */ l.jsx(ae, { component: "ul", id: "layers", role: "tree", "aria-label": p("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(ae, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(ae, { children: Co(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: p(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: p(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function oN({ snapshot: e }) {
  Ie();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Mo(), s = v.useMemo(() => ry(r), [r]), a = new Map(e.document ? Le(Me(e.document)).map(({ layer: i }) => [i.id, Qs(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(ae, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(ae, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(J, { size: "sm", c: "dimmed", children: p("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, u = i.recordedAt ? new Date(i.recordedAt) : null, f = Gu({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], g = m.length === 1 ? a.get(m[0]) : null, y = g ? `${f} · ${g}` : f, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Yu(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        ae,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(J, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: f }),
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
            d ? /* @__PURE__ */ l.jsx("span", { className: "history-now", children: p("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function rN({ snapshot: e, commands: t }) {
  Ie();
  const [n, o] = v.useState(e.dock ?? "properties");
  v.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? Le(Me(e.document)) : [], s = r.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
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
    xt,
    {
      value: n,
      onChange: u,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(xt.List, { "aria-label": p("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "properties-tab", value: "properties", children: p("properties.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "layers-tab", value: "layers", children: p("layers.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "history-tab", value: "history", children: p("history.tab") }),
          /* @__PURE__ */ l.jsx(xt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: p("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(he, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            et,
            {
              id: "layer-search",
              value: e.query,
              disabled: nh(e.document),
              placeholder: p(nh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": p("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(nN, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            je,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (f) => t.presses.down(f.nativeEvent),
              onKeyDown: (f) => t.presses.down(f.nativeEvent),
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
                    leftSection: Co("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: p("layers.groupButton")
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
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(oN, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(xt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(sy, { scope: "project" }) })
      ]
    }
  );
}
function nh(e) {
  return !e || Me(e).length === 0;
}
function sN(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = v.useState(t);
    return v.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(rN, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Sy(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function aN(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Sy(r);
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
function iN(e, t) {
  const n = Sy(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let Sd = [], Wi = null, ky = null;
function Cy(e) {
  Wi !== e && (Wi = e, ky = null);
}
function lN({ choose: e }) {
  const t = ky ??= Wi ? aN(Wi) : [];
  return /* @__PURE__ */ l.jsx(On.Autosize, { mah: 144, children: [["recent", Sd], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(he, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": p(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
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
let Ey = null;
function oh(e) {
  Ey = e;
}
let Ny = null;
function rh(e) {
  Ny = e;
}
const Hn = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Set();
function cN() {
  Hn.clear(), vi.clear();
}
function dN(e, t) {
  try {
    return Py(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function uN(e, t) {
  const n = Hn.get(e);
  return n?.sent && (Rr(t) !== n.from || dN(n.json, t)) && Hn.delete(e), Hn.get(e) ?? null;
}
const sh = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Rr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Ki(e) {
  return Array.isArray(e) ? `[${e.map(Ki).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Ki(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Py(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Ki(e) === Ki(t);
}
function Ty({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ie();
  const u = typeof n == "string" ? n : "#000000", [f] = v.useState(() => c ? null : uN(e, n)), [h, m] = v.useState(!f && !(vi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [g, y] = v.useState(i ?? u), [x, w] = v.useState(f?.json ?? Rr(n)), [C, j] = v.useState(i !== void 0 || f !== null), [k, N] = v.useState(f && !f.sent && f.from !== Rr(n) ? p("paint.jsonOlder") : ""), [A, O] = v.useState(r && Ny === e), [T, L] = v.useState(!1), [M, V] = v.useState(Ey !== `${e}-solid`), z = v.useRef(!1), _ = v.useRef(!1);
  v.useEffect(() => {
    const E = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", E, !0), () => window.removeEventListener("pointerdown", E, !0);
  }, []), v.useEffect(() => {
    c?.(h === "solid" && !sh.test(g.trim()) ? g : void 0);
  }, [h, g]);
  function D(E) {
    let P = E.trim();
    if (!sh.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), N(""), z.current && (z.current = !1, Sd = iN(Sd, P), a(P));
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
    const $ = Hn.get(e);
    $ && Object.assign($, { sent: !0, from: Rr(n) }), a(P);
  }
  const F = /* @__PURE__ */ l.jsxs(he, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": C || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ao,
      {
        "aria-label": t,
        value: h,
        onChange: (E) => {
          E === "solid" && Hn.delete(e), E === "json" ? vi.add(e) : vi.delete(e), m(E);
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
      /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          ka,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: g,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: M,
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
      T && !s && /* @__PURE__ */ l.jsx(lN, { choose: (E) => {
        z.current = !0, y(E), D(E), L(!1);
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
            const P = E.currentTarget.value, $ = P !== Rr(n);
            j($), $ && !c ? Hn.set(e, { json: P, from: Hn.get(e)?.from ?? Rr(n), sent: !1 }) : Hn.delete(e);
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: k || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(ne, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: q, children: p("paint.applyJson") }),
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
  if (!r) return F;
  const R = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    Gt,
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
        /* @__PURE__ */ l.jsx(Gt.Target, { children: /* @__PURE__ */ l.jsx(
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
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: R })
          }
        ) }),
        /* @__PURE__ */ l.jsx(Gt.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let fN = 0;
function My(e, t) {
  return Be(`paint-${++fN}`, e, /* @__PURE__ */ l.jsx(Ty, { ...t }));
}
let Ry = 0;
function Zl(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Iy(e) {
  const t = e.runs.every(Cd) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Ry, raw: structuredClone(n), legacy: !t || !Cd(n) })), error: "", pending: !1 };
}
function kd(e = "") {
  return { key: ++Ry, raw: { text: e } };
}
function yi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Cd(e) {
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
  return !(n != null && !pN(n));
}
function pN(e) {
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
function hN(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Ir(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Fc(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function ah(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Ir(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function mN(e, t) {
  if (!Ir(e) || !Ir(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Fc(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = ah(e.stops), s = ah(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Ir(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Fc(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Ir(e.center)) {
    const r = Fc(e.center, ["x", "y"]);
    Ir(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Ed(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function gN(e) {
  if (!Ed(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(yi) && t.every(Cd)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const _c = /* @__PURE__ */ new Set();
function vN(e) {
  Ie();
  const [, t] = v.useState(0);
  v.useEffect(() => {
    const g = () => t((y) => y + 1);
    return _c.add(g), g(), () => {
      _c.delete(g);
    };
  }, []);
  const n = v.useRef(null), o = Zl(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.pending || !!r?.reconcile, a = () => {
    for (const g of _c) g();
  }, i = (g, y = !1, x = 20) => requestAnimationFrame(() => {
    const w = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((k) => k.dataset.runsIdentity === o), C = document.activeElement;
    if (y && C && C !== document.body && !w?.contains(C)) return;
    const j = w?.querySelector(g);
    j ? j.focus() : y && x > 0 && i(g, y, x - 1);
  }), c = (g) => {
    e.drafts.set(o, g), a();
  }, d = () => {
    c(Iy(e.capture)), i("#runs-add");
  }, u = (g, y, x) => {
    if (!r || s) return;
    const w = r.rows[g];
    yi(w) && (w.raw = hN(w.raw, y, x), r.error = "", c(r));
  };
  async function f() {
    if (!r || s || !Ed(r)) return;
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
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(kE, { host: e.fonts, label: A, value: String(k ? j : C), disabled: s || !k, onCommit: (O) => u(y, x, O) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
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
        et,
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
    /* @__PURE__ */ l.jsx(J, { fw: 600, children: p("runs.title") }),
    /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", children: p("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", role: "status", children: p("runs.conflict") }),
      /* @__PURE__ */ l.jsx(jt, { "aria-label": p("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(jt.Tbody, { children: r.rows.map((g, y) => /* @__PURE__ */ l.jsx(jt.Tr, { "data-run-row": g.key, children: /* @__PURE__ */ l.jsx(jt.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(he, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(J, { size: "sm", fw: 600, children: p("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              ne,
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
              ne,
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
        yi(g) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            Qo,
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
          /* @__PURE__ */ l.jsxs(Yn, { cols: 2, spacing: "xs", children: [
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
            Ty,
            {
              id: `run-${g.key}-paint`,
              label: `${p("properties.colour")}: ${y + 1}`,
              value: g.raw.color,
              disabled: s,
              onCommit: (x) => u(y, "color", mN(r.rows[y].raw.color, x))
            },
            `${g.key}-${typeof g.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(J, { size: "xs", c: "orange", children: p("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(Qo, { "aria-label": `${p("runs.raw")}: ${y + 1}`, value: JSON.stringify(g.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, g.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = kd(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(g), c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: p("runs.add") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], c(r), i("#runs-add");
        }, children: p("runs.clear") }),
        r.rows.some((g) => !yi(g)) && /* @__PURE__ */ l.jsx(ne, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const g = kd(r.capture.text);
          r.rows = [g], c(r), i(`[data-run-row="${g.key}"] textarea`);
        }, children: p("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(J, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || r.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(ne, { id: "runs-reload", size: "xs", variant: "light", disabled: r.pending, onClick: () => {
        h();
      }, children: p("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(ne, { id: "runs-apply", size: "xs", disabled: s || !Ed(r), loading: r.pending, onClick: () => {
          f();
        }, children: p("runs.apply") }),
        /* @__PURE__ */ l.jsx(ne, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), a(), i("#runs-edit");
        }, children: p("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(ne, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: p("runs.edit") })
  ] }) });
}
let yN = 0;
function bN(e, t) {
  return Be(`text-runs-${++yN}`, e, /* @__PURE__ */ l.jsx(vN, { ...t }));
}
function wN({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        $l,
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
          children: p("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let xN = 0;
function jN(e, t) {
  return Be(
    `canvas-image-${++xN}`,
    e,
    /* @__PURE__ */ l.jsx(wN, { ...t })
  );
}
const SN = [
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
function kN({ value: e, disabled: t, onChange: n }) {
  return Ie(), /* @__PURE__ */ l.jsx(
    Ut.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(Yn, { cols: 3, className: "canvas-size-anchor-grid", children: SN.map((o) => /* @__PURE__ */ l.jsx(
        Ut,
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
function CN(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = v.useState(t), [d, u] = v.useState(n);
    return v.useEffect(() => (r = (f, h) => {
      c(f), u(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(kN, { value: i, disabled: d, onChange: o });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function EN(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function NN(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, u = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(EN(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", u, c), t.addEventListener("pointercancel", u, c), window.addEventListener("blur", u, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), u());
  }, { ...c, capture: !0 }), u;
}
const _r = (e) => typeof e == "function" ? e() : e;
function PN(e) {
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
      title: p("properties.scrub"),
      onPointerDown: (u) => {
        !r.current || !e.scrub || (s.current?.(), s.current = NN(u.nativeEvent, u.currentTarget, r.current, e.scrub, a));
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
function TN(e) {
  Ie();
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
let Ju = 0;
function MN(e) {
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
  return Be(`inspector-checkbox-${++Ju}`, e, /* @__PURE__ */ l.jsx(MN, { ...t }));
}
function $t(e, t) {
  return Be(`inspector-field-${++Ju}`, e, /* @__PURE__ */ l.jsx(PN, { ...t }));
}
function pt(e, t) {
  return Be(`inspector-button-${++Ju}`, e, /* @__PURE__ */ l.jsx(TN, { ...t }));
}
const ih = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function lh({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? ih[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? ih.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function RN(e) {
  Ie();
  const [t, n] = v.useState(!1), o = p(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    Gt,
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
        /* @__PURE__ */ l.jsx(Gt.Target, { children: /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx(Gt.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(On.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(J, { size: "xs", c: "dimmed", mb: "xs", children: p("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(Yn, { cols: 3, spacing: 4, children: (e.kind === "blend" ? nm : Bs).map((r) => {
            const s = e.kind === "blend" ? p(`blend.${r}`) : p(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              nn,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(lh, { blend: r }) : /* @__PURE__ */ l.jsx(lh, { effect: r }),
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
let IN = 0;
function Ay(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++IN}`, n, /* @__PURE__ */ l.jsx(RN, { ...t }));
}
function AN({ state: e, onClose: t }) {
  Ie(), v.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = v.useRef(null);
  return v.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    nn,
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
      children: /* @__PURE__ */ l.jsx(he, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(Dl, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
          children: p(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function LN(e) {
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
    }), []), /* @__PURE__ */ l.jsx(AN, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const yo = 200, Ly = "assemblash-home-v1";
function DN() {
  try {
    const e = JSON.parse(localStorage.getItem(Ly) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Zu(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class $N {
  state = {
    visible: !1,
    ...DN(),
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
    const n = t?.projects.some((o) => Jc(o) === null);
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
        localStorage.setItem(Ly, JSON.stringify({ sort: n, templatesOnly: o }));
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
      const d = c ? t : await yl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const u = Zu(d), f = d.projects.length > i;
      if (u === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = u;
      const h = d.projects.length > 0 ? d.projects.some((m) => Jc(m) === null) : this.state.legacy;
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
class Dy {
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
        const o = Ri(t.source, n.signal).then((r) => {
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
const st = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function ON(e) {
  return e ? e.consent === null ? p("home.ask") : e.consent === "off" ? p("home.off") : e.latest ? e.newer ? p("home.newer", { version: e.latest }) : p("home.current") : p("home.unchecked") : p("home.unavailable");
}
function zN({ host: e, first: t }) {
  Ie();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = ix(), a = (i) => i === null ? p("home.unavailable") : pe(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: p("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          st("robot"),
          p("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          st("text-aa"),
          p("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          st("arrows-clockwise"),
          p("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: ON(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: p("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-copy", type: "button", variant: "default", leftSection: st("copy"), onClick: e.copyConfig, children: p("home.copy") }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: p("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: p("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: st("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? p("fonts.installingDefault") : p("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(ne, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: p("home.manageFonts") })
    ] })
  ] });
}
function FN({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: p("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: AE.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      An,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : st("sliders-horizontal") }),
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
const _N = v.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ie();
  const { id: a, width: i, height: c, layers: d, modifiedMs: u, version: f, documentId: h } = t, m = t.name || a, g = u == null ? null : new Date(u), y = s && m !== a ? `${m} (${a})` : m, x = v.useRef(null), [w, C] = v.useState(!1), [j, k] = v.useState(!1);
  v.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [N, A] = v.useState(!1), O = p("home.actions", { name: y }), T = Jc(t);
  v.useLayoutEffect(() => {
    if (x.current && T) return o.watch(x.current, a, T);
  }, [o, T, a, h, f, u, i, c]);
  const L = () => n.duplicate(a, t.name ?? null), M = () => n.export(a), V = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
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
      children: st("dots-three")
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
        /* @__PURE__ */ l.jsxs(An, { type: "button", className: "home-open", title: y, "aria-label": p("home.open", { name: y }), onClick: V, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            st("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: y }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                pe(i),
                " × ",
                pe(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Ue("projects.layerCount", d) })
            ] }),
            g && Number.isFinite(g.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: g.toISOString(), children: r.format(g) })
          ] })
        ] }),
        N && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(wn.Group, { "aria-label": O, children: [
          ["open", "folder-open", p("projects.openLabel"), V],
          ["duplicate", "copy", p("home.duplicate"), L],
          ["export", "export", p("export.openButton"), M],
          ["delete", "trash", p("common.delete"), z]
        ].map(([D, q, F, R]) => /* @__PURE__ */ l.jsx(
          wn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: R,
            children: st(q)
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
            leftSection: st("copy"),
            children: p("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(Bn, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(Bn.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(Bn.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(Bn.Item, { "data-home-action": "open", leftSection: st("folder-open"), onClick: V, children: p("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(Bn.Item, { "data-home-action": "duplicate", leftSection: st("copy"), onClick: L, children: p("home.duplicate") }),
            /* @__PURE__ */ l.jsx(Bn.Item, { "data-home-action": "rename", leftSection: st("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: p("projects.rename") }),
            /* @__PURE__ */ l.jsx(Bn.Item, { "data-home-action": "export", leftSection: st("export"), onClick: M, children: p("export.openButton") }),
            /* @__PURE__ */ l.jsx(Bn.Divider, {}),
            /* @__PURE__ */ l.jsx(Bn.Item, { "data-home-action": "delete", leftSection: st("trash"), color: "red", onClick: z, children: p("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function BN({ model: e, host: t, thumbnails: n, root: o }) {
  Ie();
  const r = v.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: u, loading: f, error: h, legacy: m } = r, g = v.useRef(!0), y = Mo(), x = v.useMemo(() => new Intl.DateTimeFormat(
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
        /* @__PURE__ */ l.jsx(_E, {}),
        /* @__PURE__ */ l.jsx(
          ne,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: st("plus"),
            onClick: () => t.create(null),
            children: p("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(FN, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": f, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: p("home.projects") }),
          /* @__PURE__ */ l.jsx(
            et,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: st("magnifying-glass"),
              placeholder: p("home.search"),
              "aria-label": p("home.search"),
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
                leftSection: st(c ? "check" : "squares-four"),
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
          /* @__PURE__ */ l.jsx(ne, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: p("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          st(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? p("home.noResults") : p("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
            ne,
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
            st("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: N }),
            /* @__PURE__ */ l.jsx("span", { children: p("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: A })
          ] }, N)),
          d?.projects.map((N) => /* @__PURE__ */ l.jsx(
            _N,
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
            disabled: f,
            onClick: () => e.showMore(),
            children: p("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(zN, { host: t, first: j })
    ] })
  ] });
}
function VN(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(BN, { ...e }));
}
function ch(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function HN(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = ch(e, n, o), s = (f) => {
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
  const i = e.length - 1, c = e.findIndex((f) => f.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, u = ch(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, u.first), last: Math.max(d.last, u.last) }
  };
}
function $y(e, t, n) {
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
function qN(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: u }) => Math.max(0, u.y - s, s - u.y - u.height), i = (u, f) => f !== null && u.index >= f.first && u.index <= f.last, c = [...e.pages].sort((u, f) => a(u) - a(f) || u.slot.index - f.slot.index), d = [[], [], [], []];
  for (const u of c) {
    const { slot: f, shown: h } = u, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const g = qv(u, r), y = { pageId: u.pageId, scale: g, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== g) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && Uv(g, r)) {
      const w = $y(u, f, t), C = w && Kv(u, w, r, Math.round(e.margin * o));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: u.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== g && d[h.scale < g ? 1 : 2].push(y);
  }
  return d.flat();
}
const UN = 2;
class WN {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= UN) break;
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
const ea = [500, 1e3, 2e3, 4e3, 8e3], KN = 100;
class GN {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (ea[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= KN) break;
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
const YN = 64 * 1024 * 1024;
class XN {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? YN, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const JN = 132, ZN = 96;
function Za(e, t, n, o) {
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
function Qa(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class vn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new WN({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Za("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new XN();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new GN();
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
    Qa(this.add, (t.width - a) / 2, t.stack.addY, a);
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
    const r = HN(o, t.rect);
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
    return t.name === null || t.slot.width >= JN;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Za("page-duplicate", "ph-copy", () => this.host.duplicate(o)), u = Za("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, u);
    const f = t.index < s - 1 ? Za("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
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
      t.name.textContent !== a && (t.name.textContent = a), Qa(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Ms(t.duplicate, this.host.text("duplicate", s)), Ms(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Ms(t.insert, this.host.text("insert", s)), Qa(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Ms(t.ghost, this.host.text("show", s)), Qa(t.ghost, n.x, n.y, n.width, n.height));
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
          sharp: (y, x) => g(u.region) && Math.abs(u.region.scale - y.scale) <= y.scale * 1e-9 && Gv(u.region.region, x, f, 0.5 / y.scale)
        }
      }), u.region && !n.moving && !$y(f, u.slot, n.rect) && this.dropRegion(u);
    }
    const i = qN({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: ZN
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
const QN = {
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
}, eP = {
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
function tP({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ie();
  const o = `section-${e}`, [r, s] = v.useState(() => {
    const c = Ls(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = QN[e], i = a ? p(a) : e;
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
        /* @__PURE__ */ l.jsx($e.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${eP[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(J, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx($e.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let nP = 0;
function oP(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++nP}`, a = Be(
    s,
    o,
    /* @__PURE__ */ l.jsx(tP, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const rP = fl().catch((e) => ({ error: e })), sP = om().catch(() => null), aP = lx();
function Qu(e) {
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
let b = Qu(null);
function ef(e) {
  return {
    state: Qu(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const ce = new N1(), Et = new IE(), Qr = /* @__PURE__ */ new Map(), Xn = [];
let Nd = 0;
Et.onSettled = (e) => {
  !e.ok && !e.superseded && Nd++, Xn.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), Xn.length > 50 && Xn.shift(), _y();
};
function Pd(e, t) {
  mx(e, t);
}
let Td = !1, ta = !1, Oy = 0, zy = 0;
function Fy() {
  ta = !0, zy = Oy;
}
let ei = null;
Et.onActiveChange = (e, t) => {
  e && !Td && (ta = !1, t || (ei = Zc() === "error" ? Qc() : null)), Td = e, !t && (e ? (ta || cx("info"), Pd("ph-circle-notch", "save.working")) : Zc() !== "error" && (ei !== null && Qc() === ei && ye(""), ei = null, Pd("ph-check-circle", "save.allChangesSaved")));
};
function iP() {
  for (let e = Xn.length - 1; e >= 0; e--) {
    const t = Xn[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  _y();
}
const lP = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = Xn;
function _y() {
  if (!lP) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = Xn[Xn.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Et.size}, records ${Xn.length}` : "no interactions yet";
}
const tf = "#3366cc";
function cP(e) {
  return typeof e == "string" ? e : null;
}
const By = "#111111", Vy = 2, dP = ["rect", "ellipse"];
function uP(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function dh(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function uh(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function fP(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let qt = null, nf = 0, St = null, Uo = [], jn = null, na = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function fh(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = p(e), t;
}
const ht = g1(), Wo = J1(Z("command-palette-root"));
let oa = "", bn = null, es = "layers", Er = null;
const pP = sN(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: oa,
  history: bn,
  dock: es
}, {
  setQuery(e) {
    oa = e, Lt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Lt(), ut(), ot(), window.matchMedia("(max-width: 720px)").matches && af()?.type !== "text" && zn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && Le(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ve(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && Le(Me(b.document)).find((n) => n.layer.id === e)?.layer;
    t && ve(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    ro("rename", [e]);
  },
  rename(e, t) {
    so(Ft.get("rename") ?? null, () => {
      ve("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    Er = e && ro("drag", Le(Me(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Er && sn.delete(Er), Er = null;
  },
  reorder(e, t, n) {
    const o = Er;
    if (Er = null, !o) return;
    sn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((a) => [a, o.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    so(r, () => {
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
    ut(), ot(), fa(t, n);
  }
});
function Hy() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !St && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
Vx(Hy);
Hx(() => Et.active);
const Ot = LN(Z("context-menu-root")), S = {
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
}, ts = cE(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  JP,
  () => {
    nc(), Lt();
  }
), Gi = lE(Z("selection-tools-root"), S.stageViewport, js, ts);
dx(
  S.statusChromeRoot,
  (e) => {
    Qy(e);
  },
  (e) => {
    rm(Jy, e), cm(null);
  }
);
ux(Z("agents-indicator-root"));
const $o = R1({
  openProject: (e) => dl(e),
  search: () => {
    He("search", async () => {
      await pc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    Jt(), He("open page set", () => yT(e), "read");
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
const hP = VE(), Un = s1(), qy = d1(), of = o1({
  target() {
    if (Un.isOpen()) return null;
    const e = rt();
    return e && { target: e, page: lb(e) };
  },
  apply: df,
  waits(e) {
    Mt?.form.isConnected && Mt.keep();
    const t = ce.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: S.canvas
});
function Pa(e, t, n, o) {
  hP.request(e, t, n, o);
}
function ye(e, t = "info") {
  fx(e, t);
}
const xo = { families: [], faces: [] };
let bi = null;
const mo = /* @__PURE__ */ new Map();
let ph = "";
async function He(e, t, n = "write", o) {
  await Et.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: o,
    run: async () => {
      const r = rt();
      try {
        await t();
      } catch (s) {
        const a = s instanceof bl;
        throw r && Ke(r) && (a || s instanceof Ee && s.code === "versionConflict") && await wt().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (r) => At(e, r)
  });
}
function rt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ke(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function nt(e) {
  const t = at.get(e.project);
  return t ? Tx(t, e.document) : dr(e.project) === e.document ? e.document : null;
}
function Uy(e) {
  if (b.project !== e) throw new Ee("editNotSent", "edit not sent", null);
}
function mP(e) {
  if (Uy(e.project), b.document && Ke(e)) return b.document;
  throw new Ee("editNotSentPage", "edit not sent", null);
}
function er(e, t, n = rt(), o) {
  return n ? La(e, ls(n, []), t, { done: o }) : Promise.resolve(!1);
}
const gP = {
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
  const t = Bv(e);
  if (t) return t;
  const n = gP[e.code];
  return n ? p(n) : `${e.message} (${e.code})`;
}
function Wy(e) {
  return p(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function At(e, t) {
  Fy(), Pd("ph-warning-circle", "save.needsAttention"), ye(Ky(t), "error");
}
class rf extends Error {
}
function Ky(e) {
  return e instanceof rf ? e.message : e instanceof Ee ? ys(e) : e instanceof Ef ? p("fonts.noneInstalled") : e instanceof Qd ? Bi(e) : e instanceof bl ? Wy(e) : p("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const no = D1({
  project: () => b.project,
  document: () => b.document,
  say: ye,
  guard: xs,
  refresh: () => wt()
}), Sn = new $N(), Hs = new Dy(S.canvasEmpty), ns = RE({
  project: () => b.project,
  document: () => b.document,
  say: ye,
  guard: He,
  refresh: () => wt(),
  fontsChanged: (e) => {
    gx(e.families.length);
    const t = JSON.stringify(e);
    bi !== null && bi !== t && (Hs.invalidate(), Yo.invalidate()), bi = t, xo.families = [...e.families], xo.faces = [...e.faces], ot();
  }
}, Z("fonts-mantine-mount")), vP = ns.reload().catch(() => {
  bi = "";
}), Gy = tE({
  project: () => b.project,
  document: () => b.document,
  pageSet: () => {
    const e = ce.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ye,
  // An export writes a file and does not change the project.
  guard: (e, t) => He(e, t, "read")
}), Yy = DE({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      Pf() && (await bx(e, t, n, o, e), r = !0, await fw(e) && ye(p("projects.created", { id: e })));
    }), r;
  }
}), Md = bC({ say: ye });
VN({
  root: S.canvasEmpty,
  model: Sn,
  thumbnails: Hs,
  host: {
    create: (e) => Yy.open(e),
    open: dl,
    duplicate: Tf,
    rename: hw,
    remove: mw,
    export: (e) => {
      He("export project", async () => {
        await Fa(e), ce.active?.id === e && b.project === e && b.document && Gy.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => ar(), "read");
    },
    agents: () => {
      Md.open();
    },
    copyConfig: () => {
      Md.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  ht.isOpen() && ht.close();
}, { capture: !0 });
const Xy = "assemblash-follow-v1";
function ra() {
  return im(Xy) !== "off";
}
function yP(e = "settings-agents") {
  S.settingFollow.checked = ra();
  const t = Mo(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, ht.open(e, { follow: ra(), language: n });
}
S.settings.addEventListener("click", () => yP());
S.settingLanguage.value = Mo();
S.settingLanguage.addEventListener("change", () => {
  I0(S.settingLanguage.value);
});
T0(() => {
  yr();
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
  e && (S.canvasImage.alt = p("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = pe(Re(b.document)), ru(
    `${pe(Math.round(b.document.canvas.width))} × ${pe(Math.round(b.document.canvas.height))}`
  ), us());
});
S.settingFollow.addEventListener("change", () => {
  rm(Xy, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && Gn(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  ht.close(), He("fonts", () => ar(!0), "read");
});
const Jy = "assemblash-update-banner-v1";
async function Zy() {
  let e;
  try {
    e = await em();
  } catch {
    return;
  }
  sf(e);
}
function sf(e) {
  Mn.status(e), jx(e), S.settingUpdateCheck.checked = e.consent === "notify", Sx(e.consent === null);
  const t = im(Jy), n = e.newer && !!e.latest && t !== e.latest;
  cm(n && e.latest ? {
    version: e.latest,
    text: p("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Qy(e) {
  try {
    const t = await vx(e);
    sf(t), ye(t.consent === "notify" ? p("updates.checkOn") : p("updates.checkOff"));
  } catch (t) {
    At(p("updates.saveChoiceFailed"), t), Zy();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Qy(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && ht.close();
});
function kn() {
  return Po?.ids ?? b.selection;
}
function af() {
  if (!b.document || kn().length !== 1) return null;
  const e = kn()[0];
  return Le(Me(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function mt() {
  if (!b.document) return [];
  const e = new Set(kn());
  return Le(Me(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function os(e, t = !1) {
  const n = Mi(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = Le(Me(b.document));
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
function yt(e) {
  return os(e) === null;
}
function Rd() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Le(Me(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !yt(o.layer) || !gf(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function bP(e, t) {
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
let hh = null, Id;
const eb = "assemblash-pan-hint-v1";
function wP() {
  try {
    return window.sessionStorage.getItem(eb) !== null;
  } catch {
    return !1;
  }
}
function xP() {
  window.clearTimeout(Id), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(eb, "panned");
  } catch {
  }
}
function jP() {
  !b.project || hh === b.project || wP() || (hh = b.project, S.canvasHints.hidden = !1, window.clearTimeout(Id), Id = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let wi = 0;
async function wt(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++wi, r = await Ql(n, e);
  if (o !== wi || b.project !== n) return;
  const s = await (t ? ya : lu)(n, r);
  o !== wi || b.project !== n || kP(n, s);
}
const at = /* @__PURE__ */ new Map(), zt = /* @__PURE__ */ new Map();
qx({
  wrote(e, t) {
    zt.get(e)?.wrote(t), Un.close(e);
  },
  took: (e, t, n, o) => zt.get(e)?.took(t, n, o),
  lostWrite: (e, t) => zt.get(e)?.lostWrite(t),
  looksFor: (e) => zt.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => zt.get(e)?.lost(t, n)
});
const tb = new kx();
let sa = !1;
function mh(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Ql(e, t = null) {
  const n = tb.start(e);
  let o;
  try {
    o = await Gh(e, !zt.has(e));
  } catch (d) {
    throw n(!1), d;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = mh(at.get(e), r);
  n(!0) && (at.set(e, o), o?.allSteps && !zt.has(e) && zt.set(e, new Cx(o, o.allSteps)), nu(e, o?.root ?? null), o && r && It.note(e, o.pages, r, !0));
  const a = at.get(e) ?? null, i = t !== null && a?.pages.some((d) => d.pageId === t), c = Ex(a, i ? t : dr(e) ?? ou(e));
  return e === b.project && (r && ba(e, nt({ project: e, document: r })), Xi(), Yi(), r && !S.canvas.hidden && !Ct && mh(a, r) !== s && us()), c;
}
function bs(e, t = 0) {
  Ql(e).then((n) => {
    e !== b.project || !b.document || (n !== dr(e) ? He("follow pages", () => wt(), "background") : _a && SP(e, b.document.id));
  }).catch((n) => {
    t === 0 && At("pages", n);
    const o = Zo(n) ? void 0 : ea[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && bs(e, t + 1);
    }, o);
  });
}
let gh = null;
function SP(e, t) {
  const n = at.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || gh === o || (gh = o, Gn(!1, { project: e, documentId: t }));
}
function qs() {
  It.doubt(), b.project && at.get(b.project) && bs(b.project);
}
function lf(e) {
  It.forget(e), at.delete(e), zt.delete(e), Un.close(e), tb.release(e), nu(e, null), ba(e, null);
}
function kP(e, t) {
  b.document && b.document.id !== t.id && (EP(t.id), Mt?.keep(), b.drag && ua(b.drag), b.drag = null, b.selection = [], Yt());
  const n = nt({ project: e, document: t.id });
  ba(e, n), ou(e) !== n && wl(e, n), mr(t, !0), Xi();
}
const xi = /* @__PURE__ */ new Set();
function Yi() {
  if (!b.project) return;
  const e = at.get(b.project), t = document.activeElement, n = (o) => [...xi].some((r) => r.project === b.project && r.direction === o);
  if (e ? (Lr(S.undo, e.canUndo || n("redo")), Lr(S.redo, e.canRedo || n("undo"))) : bn && (Lr(S.undo, bn.position !== 0), Lr(S.redo, bn.position < bn.head)), t && (t === S.undo || t === S.redo) && t.disabled) {
    const o = S.undo.parentElement;
    o.tabIndex = -1, o.addEventListener("blur", () => o.removeAttribute("tabindex"), { once: !0 }), o.focus({ preventScroll: !0 });
  }
}
function Lr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function CP(e, t) {
  const n = at.get(e) ?? null;
  at.set(t, n);
  const o = zt.get(e);
  o && zt.set(t, o), nu(t, n?.root ?? null), ba(t, dr(e)), wl(t, ou(e));
}
function Eo() {
  const e = b.project ? at.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function tr() {
  return b.project ? dr(b.project) ?? at.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Xi() {
  const e = b.project ? at.get(b.project) ?? null : null, t = b.project ? dr(b.project) : null;
  Px({
    index: Ux(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: sa,
    open: !!(b.project && b.document)
  });
}
function ec() {
  const e = b.project ? at.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function nb(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = iu(ec(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function ob(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function EP(e) {
  const t = tr();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Dn(), Da(), b.zoom === null || !b.pan || !Ko) {
    b.pan = null;
    return;
  }
  const n = iu(ec(), t, Ko, Ko.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const It = new vn(S.pageStack, {
  fetch: (e, t, n, o, r) => sm(
    Jo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => bs(e),
  refused: Zo,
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
    xs("show page", () => uf(e), !1);
  },
  duplicate: (e) => {
    sa || fb(e);
  },
  addAt: (e) => {
    sa || ub(e > 0 ? Eo()[e - 1] ?? null : null);
  },
  regions: () => rs,
  loading: () => Ma.pendingKey !== null || qn.pendingKey !== null
});
function rb(e) {
  const t = b.document;
  if (!b.project || !t) {
    It.layout(null);
    return;
  }
  const n = ec(), o = iu(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === at.get(b.project)?.pages, s = lr().bleed ? (_x(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  It.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function ws(e = Ct !== null || No !== 0) {
  if (!b.document || S.canvas.hidden || !Wn) return;
  const t = Ct, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: Wn.left - nr.x, y: Wn.top - nr.y, width: Dd.width, height: Dd.height };
  sb.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Zi * n,
    width: o.width * n,
    height: o.height * n
  }), It.look({ rect: o, zoom: Zi * n, density: window.devicePixelRatio || 1, moving: e }), oo.viewChanged(), b.drag?.moved && cs(b.drag);
}
const sb = new px(Z("rulers"), Z("page-marks"));
function ab() {
  S.workspace.classList.toggle("show-rulers", lr().rulers);
}
ab();
Jh(() => {
  ab(), Ko && rb(Ko), ws(), aa();
});
let Ad = null, Ho = null;
const jo = document.createElement("div");
jo.id = "guide-readout";
jo.setAttribute("aria-hidden", "true");
jo.hidden = !0;
document.body.append(jo);
function cf(e) {
  return Ho && Ke(Ho.target) ? { ...e.canvas, guides: Ho.list } : e.canvas;
}
function ib(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const oo = new _1({
  target: rt,
  isShown: (e) => Ke(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!lr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Hf : n < o.top + Hf;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Ad = e, aa();
  },
  commit(e, t) {
    const n = df(e, t);
    n && At("edit guides", n);
  },
  click(e) {
    const t = ib(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Lt(), ot(), ut());
  }
});
function df(e, t) {
  if (b.document && Ke(t))
    try {
      const o = Wx(e, cf(b.document));
      Ho = { target: t, list: o };
    } catch (o) {
      if (o instanceof Qd) return o;
      throw o;
    }
  const n = Ho;
  return (e.kind === "add" || e.kind === "layout") && !lr().guides && vl("guides"), aa(), ve("edit guides", (o) => Nx(e, o.canvas), void 0, t).finally(() => {
    Ho === n && (Ho = null, aa());
  }), null;
}
function lb({ project: e, document: t }) {
  return `${e}:${t}`;
}
function aa() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = rt();
  if (jo.hidden = !Ad, !e || !t) return md(null);
  const n = cf(e), o = ma(n), r = Ad, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  sb.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (jo.textContent = r.position !== null ? p("guides.readout", { position: pe(r.position) }) : p(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), jo.style.left = `${r.pointer.x + 14}px`, jo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = lr();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((u) => ga(n, u))) {
      const u = document.createElement("div");
      u.className = `guide-grip guide-grip-${d.axis}`, u.dataset.position = String(d.position), u.style.setProperty("--at", mm(n, d)), u.append(document.createElement("span")), u.addEventListener("pointerdown", (f) => oo.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        u.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: g } = h;
          ib(m, g)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: g }));
        });
      S.overlay.insertBefore(u, c);
    }
  }
  md({ page: lb(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && oo.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function xs(e, t, n = !0, o = !1) {
  const r = b.project;
  r && await He(e, async () => {
    Uy(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0);
}
const ia = /* @__PURE__ */ new Set();
function cb(e, t, n) {
  for (const o of ia)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function db() {
  return b.project ? { project: b.project, pages: Eo() } : null;
}
let Tt = null, Ji = null;
function Ta(e, t, n = db()) {
  if (n) {
    if (ia.add(n), n.project !== b.project) return At(e, new Ee("editNotSent", "edit not sent", null));
    xs(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        sa = !0, Xi();
        const s = n.pages, a = await yx(o, await r.change, s);
        cb(o, s, a.pages), await wt(r.show(a)), ye(r.message(a));
      } finally {
        ia.delete(n), sa = !1, Xi();
      }
    }, !0, !0);
  }
}
function ub(e) {
  Ta("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => p("pages.added", { index: pb(n, n.pageIds[0]) })
  }));
}
function fb(e, t) {
  Ta("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => p("pages.duplicated", { index: pb(n, n.pageIds[0]) })
  }), t);
}
async function uf(e) {
  if (!b.project) return;
  await wt(e, !0);
  const n = Eo();
  ye(p("pages.shown", { index: n.indexOf(tr() ?? "") + 1, count: n.length }));
}
function pb(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const Jn = document.createElement("input");
Jn.type = "file";
Jn.multiple = !0;
Jn.accept = "image/png,image/jpeg,image/webp,image/gif";
Jn.hidden = !0;
document.body.append(Jn);
Jn.addEventListener("change", () => {
  const e = [...Jn.files ?? []];
  Jn.value = "";
  const t = Ji ?? Tt;
  if (Ji = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Ta("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await eu(s, nt({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Ue("pages.imagesAdded", a.pageIds.length)
  }), o);
});
Kx({
  previous: () => yh(-1),
  next: () => yh(1),
  // These name the page that the person saw, also when the action waits.
  add: () => ub(tr()),
  menuOpens: () => {
    Tt && (Tt !== Ji && ia.delete(Tt.basis), Tt.content && sn.delete(Tt.content));
    const e = tr(), t = db(), n = vr(rt());
    Tt = e && t ? { page: e, basis: t, content: n } : null, t && ia.add(t), n && sn.add(n);
  },
  duplicate: () => {
    Tt && fb(Tt.page, Tt.basis);
  },
  addImages: () => {
    Ji = Tt, Jn.click();
  },
  moveUp: () => vh(-1),
  moveDown: () => vh(1),
  remove: () => {
    Tt && NP(Tt);
  }
});
function NP({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && sn.add(o), Ta("remove page", (r, s) => {
    o && sn.delete(o);
    const a = r.indexOf(e), i = at.get(s);
    if (!i || a < 0) throw new Ee("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(p("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === tr() ? g0(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new Ee("versionConflict", "the page is not known", null);
    return { change: (async () => (await v0([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => p("pages.removed") };
  }, t);
}
function vh(e) {
  if (!Tt) return;
  const { page: t, basis: n } = Tt;
  Ta("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => p("pages.moved", { index: s + 1 }) };
  }, n);
}
function yh(e) {
  xs("show page", async () => {
    const t = Eo()[Eo().indexOf(tr() ?? "") + e];
    t && await uf(t);
  }, !1);
}
function mr(e, t = !1) {
  b.document && e.id !== b.document.id && (or(), il?.());
  const n = Dr !== null && Re(e) === Dr.version && (Dr.revision ?? gt(e)) === gt(e), o = document.activeElement, r = la.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Sb(e);
  if (!(s && n) && !r && b.selection.length && o instanceof HTMLElement && Js(o, ca())) {
    const h = Xe === o && tc(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && Nb(Dr.from, Nt(e)), e !== bh && (bh = e, In += 1, vm());
  const a = b.document;
  b.document = e, vf(e), oo.pageChanged(), Cy(e);
  const i = a !== e && (!a || Re(a) !== Re(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && at.get(b.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && It.store.note(vn.key(b.project, e.id), { version: Re(e) }, i && a?.id === e.id), ce.active && i && (ce.active.record.thumbnailRevision++, un()), dm(b.project, e);
  const c = new Set(Le(Me(e)).map(({ layer: h }) => h.id));
  b.selection.every((h) => c.has(h)) || (b.selection = b.selection.filter((h) => c.has(h))), S.version.textContent = pe(Re(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, Hd && (Hd = !1, Lo(!0, !1)), jP(), ru(
    `${pe(Math.round(e.canvas.width))} × ${pe(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (jn !== null || d && i) && Re(e) !== jn && (Yt(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const u = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, f = u !== $d;
  $d = u, RP(e), us(), pf(), f ? ao() : hf(), Lt(), ut(), $b(), Mt?.form.isConnected && !b.selection.length && Mt.target.project === b.project && Mt.target.document === e.id ? Mt.follow(e) : ot(s), hb(t);
}
function hb(e = !1) {
  !e && b.project && at.get(b.project) && bs(b.project), PP().catch((t) => At("presets", t)), YP().catch((t) => At("history", t));
}
let Ld = 0;
async function PP() {
  if (!b.project) return;
  const e = ++Ld, t = await Ax(b.project);
  e === Ld && (b.presets = t);
}
const TP = 110, mb = 96, MP = 96;
let Ct = null, Zn = 0, No = 0, Zi = 1, nr = { x: 0, y: 0 }, ff = null, Dd = { width: 0, height: 0 }, Ko = null, Wn = null, $d = null;
function yn() {
  S.canvas.dataset.view = Ct !== null || No !== 0 ? "moving" : Ma.pendingKey !== null || qn.pendingKey !== null ? "loading" : "settled";
}
function gb() {
  yn(), It.pump();
}
const Ma = new Hv({ onIdle: gb }), qn = new Hv({ onIdle: gb });
let Rs = 0, Qi = null, In = 0, bh = null, rs = !1, wh = null, zs = null, Qn = null, Go = null, ji = null;
async function vb() {
  await Promise.all([Ma.idle(), qn.idle(), It.idle()]);
}
function RP(e) {
  if (!b.project) return;
  const t = vn.key(b.project, e.id);
  if (ji === t) return;
  const n = ji !== null;
  if (ji = t, !n) return;
  ss(), el(null), Qn = null;
  const o = It.held(b.project, e.id, gr());
  o && (el(o.url), Qn = { project: b.project, revision: In, scale: o.scale });
}
function el(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !It.store.owns(t) && URL.revokeObjectURL(t);
}
function pf(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Re(b.document), o = In, r = gr(), s = ec().length > 1 ? vn.key(t, b.document.id) : null, a = s === null ? null : It.store.content(s);
  Qi = r, Rs += 1;
  const i = Rs;
  Ma.request(`${t}
${n}
${r}
${Rs}`, async (c) => {
    let d;
    try {
      d = await sm(Jo(t, n, r, { encode: "fast" }), c);
    } catch (g) {
      if (c.aborted || um(g)) return;
      e === 0 && At("preview", g);
      const y = Zo(g) ? void 0 : ea[e];
      if (y === void 0) {
        Rs === i && !Zo(g) && (Qi = null);
        return;
      }
      window.setTimeout(() => {
        Rs === i && b.project === t && In === o && pf(e + 1);
      }, y);
      return;
    }
    const u = b.document;
    if (c.aborted || b.project !== t || !u || In !== o)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? It.store.answered(s, a, h) : null;
    el((s !== null && m !== null ? It.store.put(s, m, r, f) : null) ?? URL.createObjectURL(f)), Qn = { project: t, revision: o, scale: r }, !b.drag && (jn === null || n >= jn) && Yt(), S.canvasImage.dataset.previewName = u.name ?? t, S.canvasImage.alt = p("canvas.previewAlt", { name: u.name ?? t }), Go && !bb() && ss(), wb(), iP();
  }), yn();
}
function IP() {
  !b.document || gr() === Qi || pf();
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
function Ra(e = js()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function Ia() {
  return b.zoom ?? Ra();
}
function gr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return qv(b.document.canvas, Ia() * e);
}
function yb() {
  return Zi * (window.devicePixelRatio || 1);
}
function bb() {
  return !rs || !b.document || S.canvas.hidden ? !1 : Uv(gr(), yb());
}
function ss() {
  const e = Go;
  Go = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function wb() {
  const e = Go;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === In, n = Qn !== null && Qn.project === e.project && Qn.revision === e.revision;
  e.image.hidden = !(t || n);
}
function xh() {
  rs && (rs = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), ss());
}
function hf() {
  if (!b.project || !b.document || S.canvas.hidden || !bb()) {
    qn.cancel();
    const u = b.document ? gr() : 0;
    (!rs || !b.document || S.canvas.hidden || Qn !== null && Qn.scale >= u) && ss(), yn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Re(b.document), o = In, r = window.devicePixelRatio || 1, s = yb(), a = Wv(t, jf(S.canvas), rr()), i = a && Kv(t, a, s, Math.round(MP * r));
  if (!a || !i) {
    qn.cancel(), ss(), yn();
    return;
  }
  const c = Go;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Gv(c.region, a, t, 0.5 / i.scale)) {
    qn.cancel(), yn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === wh) {
    qn.cancel(), yn();
    return;
  }
  qn.request(d, async (u) => {
    let f;
    try {
      const w = await gl(
        Jo(e, n, i.scale, { region: i, encode: "fast" }),
        u
      ), C = yE(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !Lp(C, i.pixels)) {
        xh();
        return;
      }
      f = URL.createObjectURL(w);
    } catch (w) {
      if (u.aborted || um(w)) return;
      w instanceof Ee && w.code === "previewTooLarge" ? wh = d : Zo(w) ? At("preview", w) : AP(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), g = u.aborted || b.project !== e || !b.document || In !== o, y = m && Lp({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && xh(), g || !y) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = Go;
    Go = { project: e, revision: o, region: i, url: f, image: h }, zs = null, wb(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), yn();
}
function AP(e, t) {
  const n = { key: e, count: zs?.key === e ? zs.count + 1 : 1 };
  n.count === 1 && At("preview", t);
  const o = ea[n.count - 1];
  zs = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    zs === n && No === 0 && hf();
  }, o);
}
function LP() {
  b.document && Wv(b.document.canvas, jf(S.canvas), rr()) && IP(), hf();
}
function Lt() {
  pP.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: ts.held(),
    query: oa,
    history: bn,
    dock: es,
    thumbnails: DP()
  });
}
let jh = null, Sh = null;
function DP() {
  return b.project !== jh && (jh = b.project, Gx(b.project)), !b.project || !b.document || (b.document !== Sh && (Sh = b.document, vm()), Le(Me(b.document)).length > Yx) ? null : {
    project: b.project,
    version: Re(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function mf(e, t) {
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
function gf(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return mf(e, t);
}
function ut() {
  Gi.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (aa(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Le(Me(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const u = gf(n, d);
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
      u.shiftKey || u.ctrlKey || u.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((f) => f !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Lt(), ot(), ut();
    }), d.addEventListener("dblclick", (u) => {
      u.stopPropagation(), sr(c.layer.id);
    }), d.addEventListener("contextmenu", (u) => {
      u.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Lt(), ot(), ut(), fa(u.clientX, u.clientY);
    }), bP(d), S.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  bf(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Jl(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), fa(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => yt(c))) {
    a.addEventListener("pointerdown", (d) => qc(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const u = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      u && sr(u.id);
    }), Rd() || (a.title = p("canvas.resizeUnavailable"));
    for (const d of Rd() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const u = document.createElement("button");
      u.type = "button", u.className = `resize-handle handle-${d}`, u.dataset.handle = d, u.dataset.resizeHandle = d, u.setAttribute("aria-label", p("canvas.resizeHandle", { handle: d })), u.title = p("canvas.resizeHelp"), u.setAttribute("aria-description", u.title), u.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", u.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), qc(f, r, "resize", d);
      }), a.append(u);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", p("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), qc(d, r, "rotate");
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
let Mt = null, ti = null;
const $P = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, ni = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function OP(e) {
  const t = rt();
  if (!b.document || !t) return;
  let n = b.document.canvas, o = b.document.assets ?? [];
  const r = ce.active?.record.canvasDrafts;
  let s = j1(r?.get(t.document), n);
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
    ...Mr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${ni[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${ni[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${gn.map(($) => `<div class="field" id="canvas-${P}-${$}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = p(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let $ = P();
    return Ce.push(() => $()), () => Di(() => {
      $(), $ = P();
    });
  }, d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (P, $) => {
    P.disabled = !$, $ ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, g = (P) => P === "width" ? p("canvas.widthPx") : P === "height" ? p("canvas.heightPx") : p(`canvas.side.${P.split(".")[1]}`);
  for (const P of Hi) {
    const $ = `canvas-${P.replace(".", "-")}`;
    Ce.push($t(i(`${$}-mount`), {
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
  const y = { margins: Xa(s, n, "margins"), bleed: Xa(s, n, "bleed") }, x = {}, w = Object.fromEntries(Mr.map((P) => [P, c(() => Vs(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => p("canvas.sidesLinked"),
    checked: y[P],
    onChange($) {
      if (y[P] = $, !$ || Xa(s, n, P)) return;
      const H = gn.filter((X) => !s.texts[`${P}.${X}`]?.bad), I = [x[P], ...H].find((X) => X && H.includes(X));
      if (!I) return;
      const B = Jr(s, n, `${P}.${I}`);
      for (const X of gn) C(`${P}.${X}`, B);
      q();
    }
  }))]));
  for (const P of Mr)
    Ce.push(pt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => p(ni[P].clear),
      variant: "subtle",
      onClick() {
        for (const $ of gn) C(`${P}.${$}`, "");
        q();
      }
    }));
  function C(P, $) {
    const H = d.get(P);
    H && (H.value = $), Wp(s, n, P, $, !1);
  }
  let j = "#ffffff", k = !1;
  const N = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  N();
  const A = c(() => My(i("canvas-background-paint"), {
    id: "canvas-background",
    label: p("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, O()), bd(s, n, j, k), D();
    }
  })), O = c(() => Vs(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => p("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, A()), bd(s, n, j, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const L = c(() => jN(i("canvas-background-image-mount"), {
    assets: o,
    value: T,
    onChange(P) {
      T = P, ve(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const $ = T?.fit ?? "fill";
      er("upload canvas background image", async (H, I) => {
        const { asset: B, revision: X } = await sw(H, I, P);
        return cr(H.project, nt(H), { op: "updateCanvas", backgroundImage: { asset: B.id, fit: $ } }, Re(I), !1, X);
      }, t);
    }
  })), M = CN(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ce.push(M.destroy);
  const V = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  ti?.document === t.document && (_.textContent = ti.message, _.hidden = !1), ti = null, Ce.push(pt(i("canvas-reset-mount"), {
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
  })), Ce.push(pt(i("canvas-apply-mount"), {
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
    if (!f || !h || d.size < Hi.length) return;
    for (const [H, I] of d) {
      const B = y1(s, n, H);
      I.setCustomValidity(B ? p($P[B]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : p("canvas.invalidColor")), V.disabled = !qi(s), M.setState(s.anchor ?? "top-left", !qi(s));
    const P = b1(s, n).map((H) => {
      if (H === "background") {
        const B = n.background ?? null, X = B === null ? p("canvas.transparentBackground") : typeof B == "string" ? B : p("paint.gradient");
        return `${p("common.background")}: ${X}`;
      }
      return `${H.includes(".") ? `${p(ni[H.split(".")[0]].label)} ` : ""}${g(H)}: ${Xr(n, H) || "–"}`;
    }), $ = P.length ? p("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== $ && (z.textContent = $), z.hidden = !$, m(f, !$c(s)), m(h, !$c(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", D();
  }
  const F = (P) => {
    const $ = P.target, H = $ instanceof HTMLInputElement ? u.get($) : void 0;
    if (H && $ instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Wp(s, n, H, $.value, $.validity.badInput);
      const I = Mr.find((B) => H.startsWith(`${B}.`));
      if (I && P.type === "input" && (x[I] = H.split(".")[1]), I && y[I] && P.type === "input" && !$.validity.badInput)
        for (const B of gn) `${I}.${B}` !== H && C(`${I}.${B}`, $.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const $ = s.badColor !== void 0;
    s = yd(), _.hidden = !0, $ && A(), b.document?.id === t.document && E(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !f || f.disabled || !a.reportValidity()) return;
    const $ = w1(s, n);
    if ($) {
      _.textContent = p(
        $.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: pe($.total), size: pe($.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, I = Object.keys(H.texts).length > 0;
    s = yd(), q(), R(), ve("update canvas", (B) => yy(H, B.canvas), (B) => {
      const Q = Ke(t) && Mt?.target.document === t.document;
      Q && Mt.keep(), r?.set(t.document, x1(H, r.get(t.document))), Q && (I && B instanceof Ee && Zo(B) && (ti = { document: t.document, message: ys(B) }), Mt = null, ot());
    }, t);
  });
  function R() {
    $c(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function E(P) {
    const $ = { color: j, transparent: k }, H = n;
    n = P.canvas, vy(s, n);
    for (const [B, X] of d) {
      const Q = Xr(n, B);
      !s.texts[B] && (X.value !== Q || X.validity.badInput) && (X.value = Q);
    }
    for (const B of Mr) {
      const X = Xa(s, n, B), Q = gn.some((re) => s.texts[`${B}.${re}`]);
      X === y[B] || X && (Q || JSON.stringify(H[B]) === JSON.stringify(n[B])) || (y[B] = X, w[B]());
    }
    N(), !Vc($.color, j) && !a.querySelector("[data-unapplied-paint]") && A(), $.transparent !== k && O();
    const I = n.backgroundImage ?? null;
    (!Vc(I, T) || !Vc(o, P.assets ?? [])) && (T = I, o = P.assets ?? [], L()), D();
  }
  Mt = { target: t, form: a, follow: E, keep: R }, D(), e.append(a);
}
function Br(e, t) {
  const n = oP(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return jb.push(n.destroy), n.body;
}
const xb = [], Ce = [], jb = [];
let So = 0;
function Bc(e, t, n, o, r, s, a, i, c = !1) {
  Ce.push(My(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function Vc(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function kh(e, t) {
  const n = PE({ store: () => xo }, (o) => {
    ve("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return xb.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Ch = "";
function zP(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Ch && e.length === 1 && e[0]?.type === "text" && (Oo("properties"), window.matchMedia("(max-width: 720px)").matches && !Vr() && zn(!0)), Ch = t;
}
let tl = !1;
const la = i1(
  (e) => e instanceof Element && [S.inspector, S.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = vr(rt());
    return e && b.document ? { basis: e, doc: Nt(b.document) } : null;
  },
  () => {
    tl && (tl = !1, ot());
  }
);
function FP(e, t) {
  const n = la.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return vr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && Ke(e) ? as(Nt(b.document)) : /* @__PURE__ */ new Map(), s = as(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [u, f] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!u || !f))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(u[h]) !== JSON.stringify(f[h]) && (o.broken = !0);
  }
  return o;
}
function as(e) {
  return new Map(Le(Me(e)).map(({ layer: t }) => [t.id, t]));
}
let nl = "", ol = null;
const rl = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, _P = "[data-inspector-field], [data-paint-solid]", tc = (e) => e instanceof HTMLElement && e.matches(_P) && !e.closest("form, .slot-row"), ca = () => [S.inspector, S.advancedInspector, S.positionFields], BP = new a1(ca);
function Sb(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || nl !== rl(e)) return null;
  const n = Js(t, ca());
  if (!n || n === t && !t.matches(gd)) return null;
  const o = Xe === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = qp(n, ca()), c = n === t ? null : Vp(n), d = c && qp(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const u = i(), f = d && u ? Vp(u) : null;
      return d ? f && d(f) : u;
    }
  };
}
const VP = ["text", "search", "url", "tel", "password", "textarea"];
function kb(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const u = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(u)) {
      (!u || u === document.body || u.matches("[data-paint-trigger]")) && requestAnimationFrame(() => kb(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !VP.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function ot(e = Sb()) {
  ol = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      ol = t, nc(), S.positionFields.contains(t) || $a(mt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && oh(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && rh(e.home.dataset.paintTrigger ?? null), HP(), oh(null), rh(null), !e || nl !== rl()) return;
  kb(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === ol && window.setTimeout(() => {
    ol && ot();
  }, 0);
});
function HP() {
  const e = la.held();
  if (e && Ke(e.basis.target)) {
    tl = !0, nc(), $a(mt());
    return;
  }
  la.drop(), tl = !1, Di(qP);
}
function qP() {
  nl !== rl() && cN(), nl = rl(), Mt?.keep(), Mt = null;
  for (const M of xb.splice(0)) M.destroy();
  for (const M of Ce.splice(0)) M();
  for (const M of jb.splice(0)) M();
  pd(S.inspector), pd(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (M) => (e = Br(S.advancedInspector, M), e), n = mt(), o = n.length === 1 ? n[0] ?? null : null;
  zP(n);
  const r = n.map((M) => M.id).join(",");
  if (r !== ph && (mo.clear(), ph = r), $a(n), S.inspector.hidden = n.length === 0, nc(), n.length === 0) {
    const M = document.createElement("p");
    if (M.className = "empty-panel-copy", M.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", M.textContent = p(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(M), b.document) {
      const V = Br(S.advancedInspector, "Canvas");
      OP(V);
      const z = rt();
      z && Ce.push(KE(Br(S.advancedInspector, "Guides"), (_) => {
        const D = df(_, z);
        return D && Bi(D);
      }, (_) => ye(_, "error"), of.open));
    }
    return;
  }
  const s = n.some((M) => !yt(M));
  let a = 0;
  const i = (M, V, z, _ = s, D = "toolbar-action", q, F = !1) => {
    const R = document.createElement("span");
    return R.className = "inspector-button-host", R.style.display = "contents", Ce.push(pt(R, {
      id: `inspector-action-${++a}`,
      label: () => p(M),
      icon: V,
      className: D,
      iconOnly: F,
      tooltip: !0,
      disabled: _,
      onMount(E) {
        q?.(E);
      },
      onClick: z
    })), R;
  };
  if (o?.type === "text") {
    const M = document.createElement("label");
    M.className = "toolbar-field toolbar-font", M.append(fh("editor.fontFamily")), M.firstElementChild?.classList.add("sr-only");
    const V = kh(o, s);
    M.append(V.root), S.inspector.append(M);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ce.push($t(z, {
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
    _.className = "toolbar-paint", Bc(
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
      const R = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[q], E = i(R, F, () => {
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
    const M = document.createElement("span");
    M.className = "selection-label", n.length === 1 ? M.textContent = o?.type ?? p("editor.layerGeneric") : (M.dataset.i18nCount = "editor.layerCount", M.dataset.count = String(n.length), M.textContent = Ue("editor.layerCount", n.length)), S.inspector.append(M);
  }
  const c = n.map((M) => M.id);
  if (S.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      ve("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      ve("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => io(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const M = i("layers.groupButton", "ph-stack", () => {
      ve("group", { op: "group", ids: c });
    });
    M.toggleAttribute("data-once", !0), S.inspector.append(M);
  }
  if (S.inspector.append(i("editor.duplicate", "ph-copy", () => {
    an("duplicate", c.map((M) => ({ op: "duplicate", id: M })));
  })), !o) {
    const M = document.createElement("p");
    M.className = "empty-panel-copy";
    const V = n.filter((_) => _.type === "text"), z = V.length > 1 && new Set(V.map((_) => _.fontFamily)).size > 1;
    M.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", M.textContent = z ? p("properties.mixedFonts") : p("editor.selectionCountHint", { count: n.length }), e.append(M);
    return;
  }
  const d = os(o);
  if (d) {
    const M = document.createElement("p");
    M.className = "guarded-note", M.textContent = d, e.append(M);
  }
  const u = (M, V, z, _ = "number", D, q, F = !1) => {
    const R = document.createElement("div");
    R.className = "field", Ce.push($t(R, {
      id: q ?? `field-${M.replaceAll(".", "-")}`,
      label: () => p(M),
      value: V,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: D,
      scrub: M === "properties.fontSize" ? { min: 1 } : M === "properties.cornerRadius" || M === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(E) {
        const P = z(E);
        P && ve(`change ${p(M)}`, P);
      }
    })), e.append(R);
  }, f = (M, V, z, _, D, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ce.push($t(F, {
      id: V,
      label: () => p(M),
      value: z,
      className: V,
      disabled: d !== null || q,
      options: _,
      onCommit: D
    })), e.append(F);
  }, h = (M, V, z, _, D) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Bc(
      q,
      V,
      p(M),
      z,
      d !== null,
      (F) => {
        const R = _(F);
        R && ve(`change ${p(M)}`, R);
      },
      V,
      D ? {
        label: p("canvas.none"),
        className: D.className,
        title: p("canvas.removeColor", { label: p(M).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const M = document.createElement("span");
    M.style.display = "contents", Ce.push(pt(M, {
      id: "edit-layer-text",
      label: () => p("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => sr(o.id)
    })), e.append(M);
    const V = xo.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, D), V) {
      const I = document.createElement("span");
      I.className = "current-font-specimen";
      const B = xo.faces.find(
        (X) => X.family === o.fontFamily && X.weight === (o.fontWeight ?? 400) && X.style === (o.fontStyle ?? "normal")
      );
      if (B)
        Xv(I, B);
      else {
        const X = document.createElement("span");
        X.className = "font-specimen-status", X.textContent = p("fonts.previewUnavailable"), I.append(X);
      }
      z.append(I);
    } else {
      const I = document.createElement("p");
      I.className = "current-font-status", I.dataset.i18n = "properties.fontMissing", I.textContent = p("properties.fontMissing");
      const B = document.createElement("span");
      B.style.display = "contents", Ce.push(pt(B, {
        id: "install-fonts",
        label: () => p("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => ar(!0), "read");
        }
      })), z.append(I, B);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(fh("properties.font"));
    const F = kh(o, d !== null);
    q.append(F.root), e.append(q), u("properties.fontSize", String(o.fontSize), (I) => ({ op: "update", id: o.id, fontSize: Number(I) })), u("properties.lineHeight", String(o.lineHeight ?? 1.2), (I) => ({ op: "update", id: o.id, lineHeight: Number(I) })), u("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (I) => ({ op: "update", id: o.id, paragraphSpacing: Number(I) }));
    const R = Jv(o.fontFamily, xo.faces);
    if (R.length) {
      const I = o.fontWeight ?? 400, B = o.fontStyle ?? "normal", X = [.../* @__PURE__ */ new Set([
        ...R.filter((Q) => Q.style === B).map((Q) => Q.weight),
        I
      ])].sort((Q, re) => Q - re);
      f(
        "properties.weight",
        "font-weight",
        String(I),
        X.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          ve("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      u("properties.weight", String(o.fontWeight ?? 400), (I) => ({ op: "update", id: o.id, fontWeight: Number(I) }));
    u("properties.letterSpacing", String(o.letterSpacing ?? 0), (I) => ({ op: "update", id: o.id, letterSpacing: Number(I) }));
    const E = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, $ = R.filter((I) => I.weight === P).map((I) => I.style === "oblique" ? "italic" : I.style), H = R.length ? [.../* @__PURE__ */ new Set([...$, E])] : [E];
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
      const I = Ph(b.project, b.document, o), B = document.createElement("div");
      e.append(B), Ce.push(bN(B, {
        capture: I,
        layer: o,
        drafts: Qr,
        disabled: d !== null,
        fonts: { store: () => xo },
        submit: nT,
        reload: async () => {
          const X = await Et.outcome("reload runs", async () => {
            if (b.project !== I.project || b.document?.id !== I.document) throw new Error(p("runs.notSent"));
            const Q = await ya(I.project, nt(I));
            if (b.project !== I.project || b.document?.id !== I.document) throw new Error(p("runs.notSent"));
            const re = Le(Me(Q)).find((de) => de.layer.id === I.layer)?.layer;
            if (!re || re.type !== "text") throw new Error(p("runs.notSent"));
            Qr.set(Zl(I), Iy(Ph(I.project, Q, re))), mr(Q);
          }, { reads: !0 });
          return X.status === "refused" ? String(X.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const g = (M, V, z) => {
    const _ = `transform-${M.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ce.push($t(D, {
      id: _,
      label: () => p(M),
      value: V,
      type: "number",
      scrub: M === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : M === "properties.width" || M === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && ve(`change ${p(M)}`, F);
      }
    })), m.append(D);
  }, y = o.transform;
  if (g("properties.x", String(y.x), (M) => Eh(o, { x: Number(M) })), g("properties.y", String(y.y), (M) => Eh(o, { y: Number(M) })), g("properties.width", String(y.width), (M) => Nh(o, { width: Number(M) })), g("properties.height", String(y.height), (M) => Nh(o, { height: Number(M) })), g("properties.rotation", String(y.rotation ?? 0), (M) => ({ op: "rotate", id: o.id, degrees: Number(M) })), g("properties.opacity", String(o.opacity ?? 1), (M) => ({ op: "update", id: o.id, opacity: Number(M) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Xx.map((M) => ({ value: M, label: M })),
    (M) => {
      ve("change fit", { op: "update", id: o.id, fit: M });
    }
  ), o.type === "image")) {
    const M = uh(o), V = fP(o), z = V?.width ?? null, _ = V?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = p(F), e.append(q);
    const R = M ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, E = (I, B, X, Q) => {
      u(I, String(X), (re) => Q(Number(re)), "number", void 0, B, !D);
    }, P = (I) => (B) => {
      !Number.isFinite(B) || (I === "width" || I === "height") && B <= 0 || ve(`change ${p("canvas.cropX")}`, (X) => {
        const Q = as(X).get(o.id);
        if (Q?.type !== "image") return null;
        const re = { ...R, ...uh(Q) ?? {}, [I]: B };
        return re.width > 0 && re.height > 0 ? { op: "update", id: o.id, crop: re } : null;
      });
    };
    E("canvas.cropX", "crop-x", R.x, P("x")), E("canvas.cropY", "crop-y", R.y, P("y")), E("canvas.cropWidth", "crop-width", R.width, P("width")), E("canvas.cropHeight", "crop-height", R.height, P("height"));
    const $ = document.createElement("div");
    $.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ce.push(pt(H, {
      id: "clear-image-crop",
      label: () => p("canvas.clearCrop"),
      title: () => p("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || M === null,
      onClick: () => {
        ve("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), $.append(H), e.append($);
  }
  const x = Rx(o);
  if (x) {
    e = t("Generated");
    const M = document.createElement("p");
    if (M.className = "hint", M.dataset.i18n = "generated.inspectorHint", M.textContent = p("generated.inspectorHint"), e.append(M), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Qh.map((D) => ({ value: D, label: p(fy[D]) })),
        (D) => {
          D !== _ && er(
            "change chart type",
            (q, F) => Uf(
              q.project,
              nt(q),
              o.id,
              { chartType: D },
              Re(F),
              gt(F)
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
    z.style.display = "contents", Ce.push(pt(z, {
      id: "generated-layer-replace-spec",
      label: () => p("generated.replaceSpec"),
      title: () => p("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = rt(), D = ro("dialog", [o.id]);
        !_ || !D || qy.replace(x.kind, x.spec, (q) => "spec" in q ? aw(
          "replace generated spec",
          _,
          D,
          (F, R) => Uf(
            F.project,
            nt(F),
            o.id,
            { spec: q.spec },
            Re(R),
            gt(R)
          ),
          (F) => ye(p("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), V.append(z), e.append(V);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const M = tu(o), V = o.stroke?.color ?? By, z = o.stroke?.width ?? Vy, _ = (I, B, X, Q, re, de) => {
      const fe = document.createElement("div");
      fe.className = "field shape-field";
      const Ne = document.createElement("span");
      Ne.dataset.i18n = I, Ne.textContent = p(I);
      const oe = document.createElement("span");
      oe.className = "shape-paint", Bc(
        oe,
        B,
        p(I),
        X,
        d !== null,
        (G) => {
          const ie = re(G);
          ie && ve(`change ${p(I)}`, ie);
        },
        B,
        {
          label: p("canvas.none"),
          className: `small ${B}-none`,
          title: p("canvas.removeColor", { label: p(I).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            ve(`clear ${p(I)}`, de());
          }
        }
      ), Q || (oe.title = p("canvas.noColor", { label: p(I).toLowerCase() })), fe.append(Ne, oe), e.append(fe);
    };
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? tf,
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
    ), M === "rect" && u(
      "properties.cornerRadius",
      String(Ix(o)),
      (I) => ({ op: "update", id: o.id, cornerRadius: Number(I) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (I, B) => {
      const X = mo.get(B);
      if (!X) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${B}-note`, Q.textContent = X, I.append(Q);
    }, q = (I) => (B) => {
      mo.set(
        I,
        B instanceof Ee ? ys(B) : String(B)
      ), ot();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const R = o.shape, E = M === "path" && typeof R.d == "string" ? R.d : "";
    Ce.push($t(F, {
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
    Ce.push($t(P, {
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
        const X = B ? B.split(",").map((Q) => Number(Q.trim())) : [];
        if (X.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          mo.set("dash", p("canvas.dashPositiveError")), ot();
          return;
        }
        if (X.length > qf) {
          mo.set("dash", p("canvas.dashMaxError", { count: qf })), ot();
          return;
        }
        go("change dash pattern", o.id, (Q) => ({
          stroke: { color: V, width: z, ...Nr(Q), dashArray: X.length ? X : null }
        }), q("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const H = (I, B, X, Q) => {
      const re = o.stroke?.[X], de = typeof re == "string" ? re : null, fe = de && !Q.includes(de) ? [...Q, de] : [...Q];
      f(I, B, de ?? Q[0] ?? "", fe.map((Ne) => ({ value: Ne, label: Ne })), (Ne) => {
        go(`change ${p(I).toLowerCase()}`, o.id, (oe) => ({
          stroke: { color: V, width: z, ...Nr(oe), [X]: Ne }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), M === "line") {
      const I = (B, X, Q) => {
        const re = R[Q], de = typeof re == "string" && re !== "none" && !["arrow", "circle"].includes(re) ? ["none", "arrow", "circle", re] : ["none", "arrow", "circle"];
        f(
          B,
          X,
          typeof re == "string" ? re : "none",
          de.map((fe) => ({ value: fe, label: fe })),
          (fe) => {
            ve(`change ${p(B).toLowerCase()}`, {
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
  const w = uP(o), C = [...dP];
  w && !C.includes(w) && C.push(w), f("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((M) => ({ value: M, label: M })), (M) => {
    if (M === (w ?? "none")) return;
    const V = M === "none" ? null : M === "rect" ? { shape: "rect", cornerRadius: dh(o) } : { shape: M };
    ve("change clip", { op: "update", id: o.id, clip: V });
  }), w === "rect" && u(
    "properties.clipRadius",
    String(dh(o)),
    (M) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(M) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const k = (M, V, z, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ce.push(Vs(D, {
      id: V,
      label: () => p(M),
      checked: _,
      disabled: d !== null,
      className: V,
      onChange: (q) => {
        ve(p(M).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const N = o.blendMode ?? "normal", A = (M) => {
    ve("change blend mode", { op: "update", id: o.id, blendMode: M });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    N,
    nm.map((M) => ({ value: M, label: () => p(`blend.${M}`) })),
    A
  ), Ce.push(Ay(e, {
    kind: "blend",
    current: N,
    disabled: d !== null,
    choose: A
  })), UP(S.advancedInspector, o, d !== null), WP(S.advancedInspector, o, d !== null), KP(S.advancedInspector, o);
  const O = document.createElement("div");
  O.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ce.push(Vs(T, {
    id: "layer-visible",
    label: () => p("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (M) => {
      ve("show/hide", { op: "setVisible", id: o.id, visible: M });
    }
  }));
  const L = document.createElement("div");
  L.className = "field checkbox", Ce.push(Vs(L, {
    id: "layer-locked",
    label: () => p("properties.locked"),
    checked: o.locked ?? !1,
    disabled: os(o, !0) !== null,
    onChange: (M) => {
      ve(M ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: M });
    }
  })), O.append(T, L), e.append(O);
}
function Hc(e) {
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
function UP(e, t, n) {
  const o = t.effects ?? [], r = Br(e, "Effects"), s = (f) => {
    go("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: g }) => g).join() !== o.map(({ type: g }) => g).join()) throw new Ee("versionConflict", "edit not made", null);
      return { effects: f(m) };
    });
  };
  for (const [f, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const g = document.createElement("span");
    g.className = "effect-name", g.textContent = Hc(h.type), Bs.some((j) => j === h.type) && (g.dataset.i18n = `effects.${h.type}`), m.append(g);
    const y = zx(h);
    y.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const N = `effect-${t.id}-${f}-${j.name}`;
      return Ce.push($t(k, {
        id: N,
        label: () => `${Hc(h.type)} ${j.name === "degrees" ? p("effects.degrees") : h.type === "invert" && j.name === "amount" ? p("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (A) => {
          A.dataset.field = j.name;
        },
        onCommit: (A) => {
          const O = j.kind === "color" ? A.trim() : Number(A);
          typeof O == "number" && !Number.isFinite(O) || s((T) => T.map((L, M) => M === f ? { ...L, [j.name]: O } : L));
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
      return T.style.display = "contents", Ce.push(pt(T, {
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
  const i = (f) => go("effects", t.id, (h) => ({ effects: [...h.effects ?? [], Fx(f)] }));
  let c = Bs[0] ?? "brightness";
  const d = document.createElement("span");
  Ce.push($t(d, {
    id: `effect-chooser-${t.id}`,
    label: () => p("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: Bs.map((f) => ({ value: f, label: () => Hc(f) })),
    onCommit: (f) => {
      c = f;
    }
  }));
  const u = document.createElement("span");
  u.style.display = "contents", Ce.push(pt(u, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => p("effects.add"),
    disabled: n,
    onClick: () => {
      const f = S.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, u), r.append(a), Ce.push(Ay(r, { kind: "effects", disabled: n, choose: i }));
}
function WP(e, t, n) {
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
    d.style.display = "contents", Ce.push(pt(d, {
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
    u.style.display = "contents", Ce.push(pt(u, {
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
  s.style.display = "contents", Ce.push(pt(s, {
    id: `preset-save-${++So}`,
    label: () => p("presets.saveStyle"),
    onClick: () => {
      const a = ro("dialog", [t.id]);
      Pa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        so(a, () => {
          ve(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: y0(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function KP(e, t) {
  const n = Br(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const u = document.createElement("span");
    u.style.display = "contents", Ce.push(pt(u, {
      id: `slot-edit-${++So}`,
      label: () => p("common.edit"),
      className: "small slot-edit",
      title: () => p("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => GP(c, i)
    })), c.append(u);
    const f = document.createElement("span");
    f.style.display = "contents", Ce.push(pt(f, {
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
  s.style.display = "contents", Ce.push($t(s, {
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
  a.style.display = "contents", Ce.push(pt(a, {
    id: `slot-offer-${++So}`,
    label: () => p("slots.offer"),
    onClick: () => {
      const i = ro("dialog", [t.id]), c = r;
      Pa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        so(i, () => {
          ve(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function GP(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++So;
  Ce.push($t(n, {
    id: `slot-edit-name-${i}`,
    label: () => p("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ce.push($t(o, {
    id: `slot-edit-kind-${i}`,
    label: () => p("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ce.push($t(r, {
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
      if (delete e.dataset.draft, Xe = null, !d) {
        ot();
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
  Ce.push(pt(s, {
    id: `slot-edit-save-${i}`,
    label: () => p("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ce.push(pt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => p("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Od = 0;
async function YP() {
  if (!b.project) return;
  const e = ++Od, t = await Lx(b.project);
  e === Od && (bn = t, yr(), Lt(), Yi());
}
function Cb(e) {
  return b.document ? as(b.document).get(e.id) ?? e : e;
}
function Eh(e, t) {
  const { x: n, y: o } = Cb(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function Nh(e, t) {
  const n = Cb(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function XP(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const En = /* @__PURE__ */ new Set(), sn = /* @__PURE__ */ new Set(), Si = /* @__PURE__ */ new WeakMap();
function Nt(e) {
  let t = Si.get(e);
  return t || (t = structuredClone(e), lm(t, gt(e)), Si.set(e, t), Si.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Et.writing && e.preventDefault();
});
function is(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", gt(e) ?? String(Re(e))]]);
  const o = new Map(Le(Me(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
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
function vr(e, t = null, n = !1) {
  if (!e || !b.document || !Ke(e)) return null;
  const o = Nt(b.document);
  return { target: e, ids: t, content: n, seen: is(o, { ids: t, content: n }), broken: !1, checked: o };
}
function Ss(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = is(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Eb() {
  return [...[...En].map(({ basis: e }) => e), ...sn, ...ts.commands().map(({ basis: e }) => e), la.held()?.basis, b.drag?.basis, St?.basis].filter((e) => e != null);
}
function Nb(e, t) {
  if (e.id === t.id)
    for (const n of Eb()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = is(e, n), r = is(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
}
const Ft = /* @__PURE__ */ new Map();
let Po = null;
function ro(e, t = b.selection) {
  const n = Ft.get(e);
  n && sn.delete(n), Ft.delete(e);
  const o = vr(rt(), [...t], !0);
  return o && (Ft.set(e, o), sn.add(o)), o;
}
function so(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ke(e.target) ? Nt(b.document) : null, r = o && is(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : Ss(e, o)))))
    return sl(e), At("command", new Ee(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Po;
  Po = e;
  try {
    t();
  } finally {
    Po = a;
  }
  return !0;
}
function sl(e) {
  if (e === Ft.get("dialog") || e === Ft.get("rename") || !b.document || !Ke(e.target)) return;
  Object.assign(e, { seen: is(Nt(b.document), e), broken: !1, checked: null });
  const t = Ft.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && sl(t);
}
function nc() {
  const e = mt(), t = ts.held();
  t || (S.deleteLayer.disabled = e.length === 0 || e.some((s) => !yt(s)), S.groupLayers.disabled = e.length < 2 || e.some((s) => !yt(s)));
  const n = Ft.get("tools");
  if (!e.length) {
    n && sn.delete(n), Ft.delete("tools"), t || Gi.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Ke(n.target) ? n : ro("tools");
  t || Gi.set(lc(e, r), e.some((s) => !!s.protected));
}
function JP(e) {
  const t = Ft.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = lc(mt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let Dr = null;
async function zd(e, t, n) {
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
function Fd(e) {
  if (En.delete(e), e.dropped = !0, !Aa(e) || !e.basis) return;
  const t = new Map(b.document && Ke(e.target) ? Le(Me(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...En];
  for (const r of Eb()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && Fd(s));
  }
}
function vf(e) {
  const t = [...En].filter((o) => o.target.project === b.project && o.target.document === e.id && Aa(o));
  if (!t.length && !Si.has(e)) return !1;
  const n = new Map(Le(Me(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of Le(Me(Nt(e)))) {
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
function ls(e, t, n = FP(e, t)) {
  const o = { target: e, operations: t, layers: ZP(t), basis: n, dropped: !1, started: ++Oy, selection: b.selection, opened: Po };
  return En.add(o), b.document && Ke(e) && Aa(o) && vf(b.document) && ut(), o;
}
function ZP(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function QP(e, t) {
  const n = En.has(e) && Aa(e);
  if (Fd(e), !b.document || !Ke(e.target) || (n && (Yt(), vf(b.document), Lt(), ut(), b.drag && (b.drag.previewActive = !1), $b()), ot(), Zo(t) && !pm(t) && !(t instanceof Ee && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await Pb(e.target);
  } catch {
    return;
  }
  if (t instanceof bl) {
    t.pageRead = !0;
    for (const r of [...En])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !Ss(r.basis, o) && Fd(r);
  }
}
async function Pb(e) {
  const t = await ya(e.project, nt(e));
  return Ke(e) && mr(t), Nt(t);
}
async function eT(e, t, n = () => !0) {
  if (e.dropped) throw new Ee("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Nt(mP(o));
    const c = (d) => {
      if (!r) throw new Ee("editNotSentPage", "edit not sent", null);
      if (!Ss(r, d) || !n(d)) throw new Ee(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (u) {
        if (!s || d === 0 || !(u instanceof Ee && u.code === "versionConflict")) throw u;
        i = await Pb(o), c(i);
      }
  } catch (c) {
    throw await QP(e, c), c;
  }
  if (En.delete(e), a.created?.length && Ke(o) && tT(e) && (b.selection = Tb = a.created), !a.document) await zd(i, a, () => wt());
  else if (Ke(o)) {
    const { document: c } = a;
    await zd(i, a, async () => mr(c));
  }
  return a;
}
let Tb = null;
function tT(e) {
  if (Ot.isOpen() || va() || Wo.isOpen() || b.editingText) return !1;
  if (b.selection === Tb) return !0;
  const t = new Set(Le(b.document ? Me(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function La(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Et.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await eT(t, n, r);
      c = !0, (s || !ta || t.started > zy) && (ta = !1, s ? s(d) : ye(p("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof Ee && d.code === "editDropped") && !i && At(e, d), t.opened && sl(t.opened);
      const f = Ft.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && sl(f), a?.(d);
    },
    onSuperseded: () => {
      En.delete(t);
    }
  }), c;
}
function Ph(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: gt(Nt(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function nT(e) {
  const t = gN(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Et.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(p("runs.notSent"));
    const s = Le(Me(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || os(s)) throw new Error(p("runs.notSent"));
    const a = Nt(b.document), i = await cr(r.project, nt(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await ya(r.project, nt(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(p("runs.notSent"));
    Qr.delete(Zl(r)), Nb(a, c), mr(c), ye(p("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : (At("apply runs", o.error), { status: n ? "committed" : o.error instanceof Ee && !pm(o.error) ? "refused" : "unknown", error: n ? p("runs.committed") : o.error instanceof Ee ? ys(o.error) : `${p("runs.failed")} ${String(o.error)}` });
}
function oT(e, t) {
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = as(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? Py(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function ve(e, t, n, o = rt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await La(
    e,
    ls(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || oT(i, c) ? { version: Re(i), revision: gt(i) ?? void 0 } : cr(a.project, nt(a), c, Re(i), !1, gt(i));
    },
    { key: s || r ? null : XP(t), onRefusal: n }
  );
}
async function rT(e, t) {
  await an(e, t);
}
async function an(e, t, n = rt(), o, r) {
  !n || t.length === 0 || await La(
    e,
    ls(n, t, o),
    (s, a) => ym(s.project, nt(s), e, t, Re(a), gt(a)),
    { needs: r }
  );
}
function Mb(e) {
  const t = Jl(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function qc(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Rd()) return;
  or();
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
    basis: vr(rt(), t.map(({ layer: a }) => a.id)),
    generation: ++nf,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: wf() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Mb(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !sT(b.drag)) {
    jn !== null && Yt(), _d(b.drag);
    const a = qt;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && qt === a && _d(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && Jt();
  }
}
function sT(e) {
  return e.mode !== "move" || !b.document || na === null || jn !== Re(b.document) ? !1 : (e.adoptedDelta = na, e.previewActive = !0, sc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function yf(e) {
  return !b.project || !b.document ? null : `${b.project}:${In}:${[...e].sort().join(",")}`;
}
function Rb() {
  const e = qt;
  if (qt = null, !!e) {
    e.baseUrl && !Uo.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !Uo.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) Uo.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function bf(e) {
  const t = yf(e);
  if (!t || !b.project || !b.document) return;
  if (qt?.key === t) return qt.pending;
  Rb();
  const n = b.project, o = Re(b.document), r = gr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return qt = s, s.pending = Promise.all([
    Ri(Jo(n, o, r, { exclude: e, encode: "fast" })),
    Ri(Jo(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (qt !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    qt === s && (qt = null);
  }), s.pending;
}
function _d(e) {
  if (e.mode === "resize") {
    al(e);
    return;
  }
  const t = qt;
  if (e.previewActive || t?.key !== yf(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, S.overlay.before(n, o), S.canvasImage.classList.add("drag-preview-hidden"), Uo = [t.baseUrl, t.selectionUrl], e.previewActive = !0, sc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function Yt() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of Uo) URL.revokeObjectURL(e);
  Uo = [], jn = null, na = null, Rb();
}
function da(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function oc(e) {
  return !e.cancelled && e.generation === nf && Ke(e) && b.document !== null && e.basis !== null && Ss(e.basis, Nt(b.document));
}
function ua(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function or() {
  const e = b.drag?.mode === "resize" ? b.drag : St;
  e && (e.cancelled = !0, nf += 1, b.drag === e && (b.drag = null), St = null, ua(e), Yt(), delete S.canvas.dataset.resizePreview, ut());
}
function Jt() {
  const e = b.drag;
  if (!e || e.mode === "resize") return or();
  e.cancelled = !0, b.drag = null, ua(e), e.adoptedDelta ? sc(e, 0, 0) : Yt(), ut();
}
function Ib(e, t, n) {
  const o = oE(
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
function Ab(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Vv(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function aT(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || da(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = gm(e.project, n.id, t.width).then((r) => {
    if (!oc(e) || e.measurement !== o || e.epoch !== o.epoch || da(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && rc(e));
  }).catch(() => {
  });
}
function Fs(e) {
  (e.previewActive || jn !== null || document.querySelector(".drag-preview-image")) && Yt(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function al(e) {
  if (!b.document || e.cancelled || !oc(e)) return;
  const t = e.next, n = rE(b.document, e.ids), o = t ? Ab(e, t) : [], r = o.some(({ origin: u, next: f }) => [
    { x: u.absoluteX, y: u.absoluteY, width: u.width, height: u.height },
    f
  ].some((h) => {
    const m = Wu({ ...h, rotation: u.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...En].some((u) => Ke(u.target) && Aa(u));
  if (!t || !n || r || !a || i) {
    Fs(e);
    return;
  }
  const c = qt;
  if (!c || c.key !== yf(e.ids) || !c.baseUrl) {
    Fs(e), bf(e.ids).then(() => {
      b.drag === e && al(e);
    });
    return;
  }
  if (!c.items) {
    Fs(e), c.itemsPending ??= (async () => {
      const u = [];
      try {
        for (const f of n) u.push({ id: f.id, url: await Ri(Jo(e.project, e.version, gr(), { only: [f.id], encode: "fast" })) });
        if (qt !== c) {
          for (const f of u) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = u, b.drag === e && al(e);
      } catch {
        for (const f of u) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((u) => {
    const f = o.find(({ origin: h }) => h.id === u.id);
    return sE(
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
    S.canvasImage.classList.add("drag-preview-hidden"), Uo = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let u = 0; u < c.items.length; u += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[u].id)}"]`), h = d[u];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function rc(e) {
  if (!oc(e)) {
    xf(e);
    return;
  }
  const t = Ib(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    Fs(e);
    return;
  }
  aT(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), al(e);
}
function sc(e, t, n) {
  if (e.mode === "resize") {
    rc(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function wf() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Lb(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), Jt()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, cs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Db(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), cs(t), !0);
}
function Db(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function iT() {
  const e = rr(), t = js(), n = S.canvas.getBoundingClientRect(), o = wf(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function Th(e) {
  const { snap: t, guides: n, margins: o } = lr();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = cf(b.document), s = iT(), a = `${In}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: xy({ canvas: r, layers: Me(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function Mh({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = xy({ canvas: n.canvas, layers: Me(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => V1(o, r));
  };
}
function lT(e) {
  if (!b.document || !Ke(e)) return !1;
  const t = Le(Me(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: u }) => u.id === o), s = r ? gf(t, r.parent) : null;
    if (!r || !s || !yt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Mb(n)), !0);
}
function xf(e) {
  const t = e.cancelled || e.basis?.broken || !Ke(e);
  b.drag ? Jt() : or(), !t && (Fy(), ye(p("status.layersChanged"), "error"));
}
function $b() {
  const e = b.drag ?? St;
  if (!(!e || !b.document)) {
    if (!e.basis || !Ss(e.basis, Nt(b.document)) || !lT(e)) {
      xf(e);
      return;
    }
    if (e.version = Re(b.document), e.snap = void 0, b.drag !== e) return rc(e);
    !e.previewActive && e.mode !== "resize" && bf(e.ids).then(() => {
      b.drag === e && _d(e);
    }), e.moved && cs(e);
  }
}
let Is = { key: "", nodes: [] };
function Ob(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Is.key && Is.nodes.every((o) => o.isConnected))) {
    for (const o of Is.nodes) o.remove();
    Is = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = Bx(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = mm(t, { axis: o, position: r }), s;
    }) }, S.overlay.append(...Is.nodes);
  }
}
function cs(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Db(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= B1)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = wf(), { start: r } = e, s = (d, u, f, h) => o === r.scale ? (d - u - (f - h)) * o : (d - f) * o - (u - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = H1(e.box, a, i, Th(e), Xp * o));
  else if (e.mode === "resize") {
    const d = Th(e);
    d && ({ dx: a, dy: i, marks: e.marks } = q1(e.box, e.handle ?? "se", a, i, { ratio: da(e), centre: e.alt }, d, Xp * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, u = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(u.y + i, u.x + a) - Math.atan2(u.y, u.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, sc(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? U1(e.next, e.marks) : [];
  }
  Ob(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function zb(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(Le(Me(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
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
  if (Ob([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, rc(t), b.drag = null, St = t, ua(t), await t.measurement?.pending, St !== t) return;
    if (!oc(t)) {
      xf(t);
      return;
    }
    if (t.invalid) {
      or();
      return;
    }
    const s = Ib(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      or();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      St = null, Yt(), ut();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Ab(t, s)) {
      const d = c.x - i.absoluteX, u = c.y - i.absoluteY;
      (d !== 0 || u !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: u }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (St = null, !a.length) {
      Yt(), ut();
      return;
    }
    jn = t.previewActive ? t.version + 1 : null, na = null, await an("resize selection", a, t, t.basis, Mh(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, ua(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : zb(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    jn === null && Yt();
    return;
  }
  jn = Re(b.document) + 1, na = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, an(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, Mh(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && Jt();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && Jt();
}, !0);
window.addEventListener("blur", Jt);
function ds() {
  if (!b.document) return [];
  const e = Le(Me(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!kn().includes(t.id)) return [];
    const o = mf(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Rh(e = ds()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Jl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Fb(e = ds()) {
  return e.length === 0 ? null : Jl(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function jf(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function rr() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function cT() {
  const e = rr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function _b() {
  if (!b.document) return;
  Gi.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = js(), t = Ku(b.document.canvas, b.zoom ?? Ra(e)), n = rr();
  Dd = { width: n.width, height: n.height };
  const o = Yv(n, e, mb, window.devicePixelRatio || 1), r = ob(o, nb(t));
  ff = { insets: e, margins: r, pasteboard: o }, Zi = t.scale, Ko = t, nr = { x: e.left + r.left, y: e.top + r.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, S.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, rb(t);
}
function dT() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Uc = null;
function uT() {
  const e = window.devicePixelRatio || 1;
  if (Uc?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Uc = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Uc;
}
function fT() {
  if (!b.document) return { x: 0, y: 0 };
  const e = js(), t = Ku(b.document.canvas, b.zoom ?? Ra(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Sf(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  S.stageViewport.scrollLeft = n(nr.x - e.x), S.stageViewport.scrollTop = n(nr.y - e.y), Wn = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, ws(!0);
}
function Da() {
  if (!b.document || !Wn) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - Wn.left) < 0.75 && Math.abs(t - Wn.top) < 0.75 ? !1 : (Wn = { left: e, top: t }, b.pan = { x: nr.x - e, y: nr.y - t }, !0);
}
function kf(e) {
  const t = e === null ? p("canvas.zoomFit") : `${pe(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function us() {
  b.document && (Dn(), Da(), _b(), Sf(b.pan ?? fT()), kf(b.zoom), S.zoomValue.title = b.zoom === null ? p("canvas.zoomFitPercent", { percent: pe(Math.round(Ra() * 100)) }) : p("canvas.zoomResetFit"), ws());
}
function ac() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), us(), ao());
}
function Bb() {
  Zn !== 0 && window.cancelAnimationFrame(Zn), Zn = 0, Ct = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(No), No = 0, Ma.clearWaiting(), qn.clearWaiting(), $d = null, Wn = null, ff = null, Ko = null, It.layout(null), yn();
}
function ao() {
  window.clearTimeout(No), No = window.setTimeout(() => {
    No = 0, Dn(), LP(), ws(), yn();
  }, TP), yn();
}
function ic() {
  if (!b.document || S.canvas.hidden) return null;
  const e = Ct;
  if (e) {
    if (e.stale) {
      const o = S.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = rr(), e.stale = !1;
    }
    return e;
  }
  const t = jf(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ia();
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
  }, S.canvas.classList.add("camera-moving"), Ct;
}
function Vb(e) {
  const t = ff;
  if (!t || !b.document) return;
  const n = e.zoomed ? Ku(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = uT();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Yv(o, t.insets, mb, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = ob(r, nb(n)));
  const s = gE(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Hb() {
  Zn === 0 && (Zn = window.requestAnimationFrame(() => {
    Zn = 0, pT();
  }));
}
function pT() {
  const e = Ct;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && kf(e.zoom), ws(!0));
}
function hT(e, t, n) {
  const o = ic();
  o && (qb(o, o.zoom * e, t, n), Hb(), ao());
}
function qb(e, t, n, o) {
  const r = _i(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Vb(e);
}
function mT(e, t) {
  const n = ic();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && xP(), n.x += e, n.y += t, Vb(n), Hb(), ao();
}
function Dn() {
  const e = Ct;
  e && (e.stale && ic(), Ct = null, Zn !== 0 && window.cancelAnimationFrame(Zn), Zn = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, _b(), Sf(b.pan), kf(b.zoom), S.zoomValue.title = b.zoom === null ? p("canvas.zoomFitPercent", { percent: pe(Math.round(Ra() * 100)) }) : p("canvas.zoomResetFit"), yn()));
}
function ks(e, t = cT()) {
  if (!b.document) return;
  if (Dn(), e === null) {
    b.zoom = null, b.pan = null, us(), ao();
    return;
  }
  const n = ic();
  n ? (qb(n, e, t.x, t.y), n.zoomed = !0, n.zoom = _i(n.zoom), Dn()) : (b.zoom = _i(e), us()), ao();
}
function sr(e) {
  const t = rt();
  if (!b.document || !t) return;
  const n = Le(Me(b.document)), o = n.find(({ layer: y }) => y.id === e), r = o?.layer;
  if (r?.type !== "text" || !yt(r)) return;
  const s = mf(n, o?.parent ?? null), a = vr(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = gT(t, r.id), c = oi.get(i), d = c !== void 0 && c.from !== r.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = c?.text ?? r.text, u.setAttribute("aria-label", p("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(r.transform.x + s.x) / b.document.canvas.width * 100}%`, u.style.top = `${(r.transform.y + s.y) / b.document.canvas.height * 100}%`, u.style.width = `${r.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${r.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, u.style.fontFamily = r.fontFamily, u.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(r.lineHeight ?? 1.2), u.style.textAlign = r.align ?? "left", u.style.color = cP(r.color) ?? "#000000", S.overlay.append(u);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = p("status.textDraftOld"), f.style.left = u.style.left, f.style.top = u.style.top, u.setAttribute("aria-describedby", f.id), S.overlay.append(f));
  const h = b;
  h.editingText = { id: r.id, original: r.text }, sn.add(a), u.focus(), u.select();
  let m = !1;
  const g = (y) => {
    if (m) return;
    m = !0;
    const x = u.value;
    if (u.remove(), f.remove(), h.editingText = null, il = null, sn.delete(a), y === "leave" && d && x !== r.text) {
      oi.set(i, { text: x, from: c.from }), ye(p("status.textKept"), "error"), ut();
      return;
    }
    if (oi.delete(i), y === "discard" || x === r.text) return ut();
    ve("edit text", { op: "update", id: r.id, text: x }, (w) => {
      const C = b.document && Ke(t) ? b.document : null, j = C && Le(Me(C)).find((k) => k.layer.id === r.id)?.layer;
      if (!(j?.type === "text" && j.text === x)) {
        if (C && !j) {
          ye(p("status.textLayerGone", { text: x }), "error");
          return;
        }
        oi.set(i, { text: x, from: r.text }), j?.type === "text" && !b.drag && !St && !b.editingText && !Et.size && sr(j.id), b.editingText?.id !== r.id ? ye(p("status.textKept"), "error") : w instanceof Ee && w.code === "versionConflict" && ye(p("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  il = () => g("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), g("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), g("save"));
  }), u.addEventListener("blur", () => g("leave"));
}
let il = null;
const oi = /* @__PURE__ */ new Map(), gT = (e, t) => `${e.project}
${e.document}
${t}`;
function $a(e) {
  let t = va() ? Ft.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ke(t.target) && Le(Me(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (bm(!1), t = void 0), !t) return Di(() => Ih(e, null));
  const o = Po;
  Po = t;
  try {
    Di(() => Ih(mt(), t));
  } finally {
    Po = o;
  }
}
function Ih(e, t) {
  for (const s of Wc) s();
  Wc = [];
  const n = ds(), o = Rh(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = $t(S.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((u) => !yt(u)) || i === "rotation" && e.length > 1,
      onCommit: (u) => {
        const f = Number(u);
        Number.isFinite(f) && !so(t, () => d(f)) && ot();
      }
    }), d = (u) => {
      const f = ds(), h = Rh(f), m = mt();
      if (!h) return;
      const g = i === "rotation" ? m[0]?.transform.rotation ?? 0 : h[i];
      if (Math.round(g * 10) / 10 !== u)
        if (i === "x" || i === "y") {
          const y = i === "x" ? u - h.x : 0, x = i === "y" ? u - h.y : 0;
          an("position selection", m.map((w) => ({ op: "move", id: w.id, dx: y, dy: x })));
        } else if (i === "rotation" && m[0])
          ve("rotate layer", { op: "rotate", id: m[0].id, degrees: u });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: C } } = m[0], j = Math.max(1, u);
            er("resize text box", async (k, N) => {
              const A = await gm(k.project, w, u).then((O) => Math.max(1, Math.ceil(O.height)), () => C);
              return ym(
                k.project,
                nt(k),
                "resize text box",
                [{ op: "resize", id: w, width: j, height: A }],
                Re(N),
                gt(N)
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
            } : Vv(w, h, y), j = C.x - w.x, k = C.y - w.y;
            (j || k) && x.push({ op: "move", id: w.layer.id, dx: j, dy: k }), x.push({
              op: "resize",
              id: w.layer.id,
              width: C.width,
              height: C.height
            });
          }
          an("resize selection", x);
        }
    };
    Wc.push(c);
  }
}
let Wc = [];
function io(e) {
  const t = e ?? !va();
  if (bm(t), !t) return;
  ro("popover"), $a(mt());
  const o = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  S.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Ub = "assemblash-layer-clipboard-v1";
function ll() {
  if (!b.project || !b.document || kn().length === 0) return !1;
  const e = Le(Me(b.document)), t = new Set(kn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(Ub, JSON.stringify({ project: b.project, layers: n })), ye(Ue("editor.copiedLayers", n.length)), n.length > 0;
}
function Wb() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Ub) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Kb() {
  const e = Wb();
  if (!e || !b.project) {
    ye(p("editor.nothingToPaste"), "error");
    return;
  }
  an("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function cl(e = "delete selection") {
  const t = mt();
  t.length === 0 || t.some((n) => !yt(n)) || an(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function ri(e) {
  const t = kn()[0];
  if (!b.document || !t || kn().length !== 1) return;
  const n = (o) => {
    const r = Le(Me(o)), s = r.find(({ layer: f }) => f.id === t);
    if (!s || !yt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Me(o), c = i.findIndex((f) => f.id === t), d = i.length - 1, u = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return u === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: u } : { at: "root", index: u } };
  };
  !En.size && !n(b.document) || ve(`send ${e}`, n);
}
function fa(e, t) {
  Ot.open(lc(mt(), ro("menu")), e, t);
}
function lc(e, t) {
  const n = e.length > 0 && e.every(yt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, u, f = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      so(t, u, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => sr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    ll() && cl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    ll();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Kb, !Wb(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    an("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => cl(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => ri("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => ri("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => ri("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => ri("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    ve("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && ve("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? ve(i ? "unlock layer" : "lock layer", c[0]) : c.length && an(i ? "unlock layers" : "lock layers", c);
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
  const t = mt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    ve("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = Fb(ds());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && ve("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function dl(e) {
  Jt(), He("open", () => Fa(e), "read");
}
const Oa = /* @__PURE__ */ new Map();
let Gb = [];
function cc(e) {
  return e.record.state.document?.name ?? Oa.get(e.id) ?? e.id;
}
const Yb = Z("project-tabs-root"), Yo = new Dy(Yb, () => !Et.active && Hy()), vT = z1({
  images: Yo,
  activate: (e) => {
    ce.active?.id !== e && (Jt(), He("switch tab", () => Fa(e), "read"));
  },
  close: (e) => {
    Jt(), He("close tab", () => bT(e));
  },
  move: (e, t) => {
    ce.move(e, t) && (un(), eo());
  }
}, Yb);
function un() {
  vT.setTabs(ce.all.map((e) => ({
    id: e.id,
    name: cc(e),
    active: e === ce.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(ce.active === null));
}
async function yT(e) {
  const n = (await Jx(e)).pages.map((s) => s.project), o = T1(n, ce.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await lu(s, dr(s))]);
  } catch (s) {
    for (const [a] of r) await hm(a).catch(() => !1);
    throw s;
  }
  za();
  for (const [s, a] of r) {
    const { entry: i } = ce.open(s, () => ef(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  ce.arrange(o.order), ce.setGroup(e, o.pages), await fs(ce.find(o.pages[0])), eo(), ye(p("pageSets.opened", { set: e, count: o.pages.length }));
}
let Bd = Promise.resolve();
function Xb(e) {
  e.layerQuery = oa, e.historySnapshot = bn, e.activeDock = es, e.addSection = S.addPanel.classList.contains("collapsed") ? null : ha, e.templateDraft = no.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, Mt?.keep();
}
Mn.configure({
  status: sf,
  discard: by,
  canSave: k1,
  failedWrites: () => Nd,
  async save(e, t) {
    const n = await Et.outcome("save tabs", async () => {
      if (Nd !== t || b.drag || St || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...Qr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Dn(), Da(), ce.active && Xb(ce.active.record);
      const o = Jb();
      await Bd, await fm(o);
      const r = Xu(await om());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      S1({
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
function Jb() {
  const e = ce.serialize();
  return e.active === null && Xt !== null && ce.has(Xt) && (e.active = Xt), e;
}
function eo() {
  const e = Jb();
  Bd = Bd.then(() => fm(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function za() {
  DT(), il?.();
  const e = ce.active;
  if (!e) return;
  const t = e.record;
  Jt(), oo.cancel(), Dn(), Da(), Bb(), Xb(t), b.drag = null, Ot.close(), io(!1), Yt(), Zb(), wi++, Ld++, Od++, mo.clear();
}
function Zb() {
  el(null), ji = null, delete S.canvasImage.dataset.previewName, Qi = null, Qn = null, ss();
}
function Xo(e) {
  e?.id !== b.project && Un.close(), ce.activate(e?.id ?? null), e && (su(e.id), Sn.snapshot().visible && (Sn.hide(), ha === "add-fonts-section" && $n()), S.canvasEmpty.hidden = !0), Xt = null;
  const t = e?.record;
  if (b = t?.state ?? Qu(null), md(null), Cy(b.document), dm(b.project, b.document), oa = t?.layerQuery ?? "", bn = t?.historySnapshot ?? null, es = t?.activeDock ?? "layers", t && !Ah) {
    Ah = !0;
    const n = Ls("view");
    if ((n === "history" || n === "activity" || n === "properties") && (es = n), !ln()) {
      const o = Ls("drawer");
      o === "closed" ? t.addSection = null : o && pa.some(([r]) => r === o) && (t.addSection = o);
    }
    S.structure.classList.toggle("dock-closed", Ls("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(uc())), Hd = Ls("panels") === "hidden";
  }
  if (yr(), $o.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) $n();
    else if (t.addSection !== ha || S.addPanel.classList.contains("collapsed")) {
      const n = pa.find(([o]) => o === t.addSection);
      n && Cs(n[0], n[2]);
    }
  }
  un();
}
async function Fa(e) {
  const t = ce.active, n = Xt;
  if (e && !ce.has(e) && !Pf()) return;
  if (t && t.id === e) {
    b.selection = [], Yt(), await Vd();
    return;
  }
  if (za(), e === null) {
    Xo(null), qr(), eo();
    return;
  }
  const o = ce.find(e);
  if (o) {
    await fs(o), eo();
    return;
  }
  const { entry: r } = ce.open(e, () => ef(e));
  try {
    Xo(r), await Vd();
  } catch (s) {
    throw ce.close(r.id), Xo(null), Xt = n, t && ce.has(t.id) ? await fs(t).catch(() => qr()) : qr(), s;
  }
  un(), eo();
}
async function fs(e) {
  Xo(e);
  const t = e.record;
  if (!b.document) {
    await Vd(t.templateDraft);
    return;
  }
  try {
    await wt();
  } catch (n) {
    throw mr(b.document), n;
  }
  await no.projectChanged(t.templateDraft), t.addSection === "add-template-section" && fc(t.templateOpen), dc(), un(), ye(p("projects.opened", { name: cc(e) }));
}
async function bT(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = cc(t), o = ce.active === t;
  o && za();
  const { next: r } = ce.close(e);
  Xt === e && (Xt = ce.all[0]?.id ?? null), Yo.forget(e), un();
  const s = au(e);
  o && await vb(), await s, lf(e), await hm(e), o && (r ? await fs(r) : (Xo(null), qr())), eo(), ye(p("tabs.closed", { name: n }));
}
async function wT(e) {
  const t = ce.find(e);
  if (!t) return;
  const n = ce.active === t;
  n && za();
  const { next: o } = ce.close(e);
  Xt === e && (Xt = ce.all[0]?.id ?? null), Yo.forget(e), au(e), lf(e), wl(e, null), n && (o ? await fs(o) : (Xo(null), qr())), un(), eo();
}
async function xT(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Xu(t);
  for (const s of o.projects)
    if (!(ce.has(s) || e && e.size <= yo && !e.has(s)))
      try {
        const a = await lu(s, await Ql(s));
        ba(s, nt({ project: s, document: a.id }));
        const { entry: i } = ce.open(s, () => ef(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : _i(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((u) => ({ ...u, key: kd().key })), Qr.set(Zl(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (ce.size === 0) return;
  const r = ce.find(o.active) ?? ce.all[0];
  try {
    await fs(r);
  } catch (s) {
    At("open", s);
  }
  un(), eo();
}
function dc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function Vd(e = null) {
  try {
    await wt();
  } catch (t) {
    const n = t instanceof Ee ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof Ee) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = Oa.get(b.project) ?? b.project;
    if (!window.confirm(p("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await Dx(b.project, o), await wt(), ye(p("projects.recovered"));
  }
  if (await no.projectChanged(e), dc(), un(), ye(p("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await $x(b.project);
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
  He("reload", async () => {
    await wt(), ye(p("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  $o.setOpen(!1), Yy.open();
});
let Xt = null;
async function Qb() {
  const e = ce.active;
  e && (za(), Xo(null), Xt = e.id, qr());
}
function Cf() {
  if (!ce.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  Jt(), He("home", Qb, "read");
}
S.home.addEventListener("click", Cf);
Z("home-logo").addEventListener("click", Cf);
S.agents.addEventListener("click", () => {
  Md.open();
});
const pa = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function ew(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let ha = "add-text-section", Ah = !1, Hd = !1;
function ln() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function uc() {
  return ln() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function zn(e) {
  e && Lo(!1, !1), ln() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && hs("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(uc()));
}
function Vr() {
  return S.workspace.classList.contains("panels-hidden");
}
function Lo(e, t = !0) {
  if (e === Vr() || e && S.canvas.hidden) return;
  const n = document.activeElement, o = S.templatesPanel, r = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, o].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && hs("panels", e ? "hidden" : "shown"), wx(e), e && (io(!1), o.classList.contains("open") && (no.setOpen(!1), S.openTemplates.hidden = !1), r && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ye(e ? p("panels.hiddenStatus", { keys: am("panels.toggle") }) : p("panels.shownStatus"));
}
let Us = null;
function Cs(e = "add-text-section", t = S.addText) {
  Lo(!1, !1), ha = e, b.project && !ln() && hs("drawer", e), ns.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? Us = n : (S.addPanel.classList.contains("collapsed") || !Us) && (Us = t), S.addPanel.classList.remove("collapsed"), ln() && zn(!1);
  const o = pa.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = o, S.addPanelTitle.textContent = p(o);
  for (const [r] of pa) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  fc(e === "add-template-section"), S.addPanel.scrollTop = 0, ew(t);
}
function fc(e = !0) {
  const t = e && no.isVisible();
  no.setOpen(t), S.openTemplates.hidden = t;
}
function $n() {
  b.project && !ln() && hs("drawer", "closed"), ns.setVisible(!1), S.addPanel.classList.add("collapsed"), ew(S.selectTool);
}
function jT() {
  const e = Us;
  $n(), Us = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", $n);
S.addText.addEventListener("click", () => Cs("add-text-section", S.addText));
S.addShape.addEventListener("click", () => Cs("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => Cs("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => Cs("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  He("fonts", () => ar(), "read");
});
async function ar(e = !1) {
  Cs("add-fonts-section", S.addFonts), await ns.reload(), e && ns.focusInstall();
}
async function ST(e) {
  try {
    return ((await Yh()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Ef extends Error {
}
async function kT(e) {
  const t = rt();
  t && await La(`add ${e}`, ls(t, []), (n, o) => CT(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ye(p("editor.addedText", { preset: p(o) }));
      const [r] = n ?? [];
      r && b.selection.join() === r && sr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof Ef && ar(!0).catch((o) => At("fonts", o));
    }
  });
}
async function CT(e, t, n) {
  const o = await Zx(), r = (e === "caption" ? await ST(o) : void 0) ?? o[0];
  if (!r) throw new Ef();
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
async function ET(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: By, width: Vy } } : { fill: tf }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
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
async function NT(e, t, n) {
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
      fill: tf
    },
    Re(n),
    !1,
    gt(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = rt();
  o && kT(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    er(
      `add ${s}`,
      (i, c) => ET(s, i, c),
      r,
      () => ye(p("editor.addedShape", { kind: p(a) }))
    );
  }
  s === "path" && r && Pa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    er("add path", (i, c) => NT(a, i, c), r, () => ye(p("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => tw("undo"));
S.redo.addEventListener("click", () => tw("redo"));
let Lh = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Lh = t : (t || Lh) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function tw(e) {
  if (Un.isOpen() || !b.project) return;
  const t = Et.lastWrite, n = Un.count(), o = [...xi].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  xi.add(s), Yi(), xs(e, async (a) => {
    t?.failed || Un.count() !== n || r && !r.done || (await PT(a, e), s.done = Un.count() === n);
  }, !0, !0).finally(() => {
    xi.delete(s), Yi();
  });
}
async function PT(e, t) {
  const n = zt.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await ow(e, t, r.take);
      } catch (a) {
        if (!nw(a)) throw a;
      }
    const s = await qd(e);
    if (!n?.find(s)) return Ud(e, t, s);
  }
  Ud(e, t, await qd(e));
}
function nw(e) {
  return e instanceof Ee && e.code === "historyStepChanged";
}
async function qd(e) {
  const t = await Qx(e);
  if (!t || t.undoStep === void 0) throw new Ee("editorTooOld", "no steps", null);
  return t;
}
function Ud(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    zt.get(e)?.none(t), ye(p(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  of.close(), Un.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: $E(r),
      page: r.pageId === void 0 ? p("steps.pageList") : s < 0 ? p("steps.otherPage") : p("pages.pageName", { index: s + 1 }),
      by: zt.get(e)?.isOwn(r.transaction) ? p("activity.you") : OE(r)
    }),
    confirm: () => {
      xs(t, async (a) => {
        if (a === e)
          try {
            await ow(e, t, r.transaction);
          } catch (i) {
            if (!nw(i)) throw i;
            Ud(e, t, await qd(e), !0);
          }
      }, !0, !0);
    }
  }), He("follow", () => wt(), "background");
}
async function ow(e, t, n) {
  const o = Eo(), r = tr(), s = b.document && Nt(b.document), a = await e0(e, t, n);
  if (await Ql(e), b.project !== e) return;
  const i = at.get(e)?.root, c = i && r ? t0(i, o, Eo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    cb(e, o, Eo()), await wt(c.page), ye(p(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ye(p(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await uf(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await zd(d ? s : null, a, () => wt());
  }
}
S.exportButton.addEventListener("click", () => Gy.open());
n0((e, t) => Wd(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), rt);
o0(TT);
function TT(e) {
  er(
    "add asset",
    (t, n) => rw(t, n, e, gt(n)),
    void 0,
    (t) => ye(p("uploads.addedVersion", { name: b0(e), version: t.version }))
  );
}
function rw(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = nE(n, t.canvas), c = {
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
async function sw(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await eu(e.project, nt(e), n);
  if (!s || !a) throw new Ee("editorTooOld", "no revision", null);
  if (r !== Re(t) || s !== gt(t)) throw new Ee("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function aw(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ke(t) && !Ss(n, Nt(b.document)));
    let c = n ? null : ls(t, []);
    if (n && !so(n, () => {
      c = ls(t, []);
    })) return a(new Error(p(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    La(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? p("status.dialogOld") : d instanceof Ee ? d.code === "malformedRequest" ? d.message : ys(d) : d instanceof bl ? Wy(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = rt();
  if (!e) {
    ye(p("generated.needsProject"), "error");
    return;
  }
  qy.insert((t) => aw("insert generated layer", e, null, async (n, o) => {
    const r = await r0(n.project, nt(n), t, Re(o), gt(o));
    return { ...r, created: [r.layer] };
  }, (n) => ye(p("generated.addedVersion", { version: n.version }))));
});
function Wd(e, t, n, o = rt()) {
  e && er(t === "svg" ? "add vector" : "add image", async (r, s) => {
    S.uploadFeedback.textContent = p("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await sw(r, s, e);
    return rw(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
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
    Wd(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Wd(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Oo(e) {
  es = e, b.project && hs("view", e), Lt();
}
S.historyShortcut.addEventListener("click", () => Oo("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !uc();
  zn(e), e && (ln() && $n(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && ($n(), no.setOpen(!1), ln() && zn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => io(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = Ft.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || so(t, () => MT(e)) || $a(mt());
});
function MT(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && kn().length > 0 && b.document) {
    const a = ds(), i = Fb(a);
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
    for (const m of mt())
      u.push({ op: "move", id: m.id, dx: f - i.x, dy: h - i.y });
    io(!1), rT(`place layer ${t.title.toLowerCase()}`, u);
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
  s && (io(!1), ve("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  va() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && io(!1), Ot.isOpen() && !S.contextMenu.contains(t) && Ot.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!no.isVisible()) {
    ye(p("editor.noSlotsHint")), $n(), Oo("properties"), zn(!0);
    return;
  }
  fc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => fc(!1));
S.zoomOut.addEventListener("click", () => ks(Ia() / 1.2));
S.zoomIn.addEventListener("click", () => ks(Ia() * 1.2));
S.zoomValue.addEventListener("click", () => ks(null));
S.zoom100.addEventListener("click", () => ks(1));
S.zoomFit.addEventListener("click", () => ks(null));
S.panelsToggle.addEventListener("click", () => Lo(!Vr()));
S.editCanvas.addEventListener("click", () => {
  Ot.close(), b.selection = [], Lt(), ut(), ot(), Oo("properties"), Lo(!1, !1), zn(!0);
});
function iw(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || oo.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  hT(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", iw, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) iw(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !Da() || (Ct && (Ct.stale = !0), ao(), Ct || ws(!0));
}, { passive: !0 });
function lw() {
  S.structure.classList.remove("mobile-open"), ln() && (ns.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(uc()));
}
const RT = new MutationObserver(ac);
for (const e of [S.workspace, S.addPanel, S.structure])
  RT.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Kc = S.statusChromeRoot.querySelector(".notice-stack");
Kc && new ResizeObserver(() => {
  const e = Kc.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), ac();
}).observe(Kc);
window.addEventListener("resize", () => {
  ac(), lw();
});
const IT = new ResizeObserver(ac);
IT.observe(S.stageViewport);
lw();
let ps = !1, $r = null, Nf = !1, cw = !1, Hr = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Nf = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Nf = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  cw = Nf;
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
function AT() {
  if (!Hr) return !1;
  const e = document.elementFromPoint(Hr.x, Hr.y);
  return e !== null && S.stageViewport.contains(e);
}
function LT(e) {
  e.pointerType !== "touch" && (Hr = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (ul(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Lb(e) || e.code === "Space" && (ps && e.preventDefault(), ps = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  ps = !1, S.stageViewport.classList.remove("pan-ready"), $r?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (LT(e), e.button !== 1 && !(ps && e.button === 0)) {
    Dn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), $r?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (mT(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), S.stageViewport.classList.remove("panning"), $r === o && ($r = null), Ct && (Dn(), ao());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  $r = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const DT = aE(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !St && !oo.active && !b.editingText && !ps && !$r && !Ot.isOpen() && !va()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Lt(), ot(), ut());
  }
), $T = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', dw = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function OT(e) {
  if (!b.document || S.canvas.hidden || b.editingText || ht.isOpen() || Ot.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : ul(t) || t.closest(dw) ? !1 : t === S.canvas || !cw && AT() ? !0 : S.stageViewport.contains(t) && !t.closest($T);
}
function ul(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function uw() {
  if (b.drag || St || b.editingText || ht.isOpen() || Wo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", u) => {
    const f = tm.find((h) => h.label === a);
    e.push({
      id: a,
      label: p(a),
      group: p(d),
      icon: i,
      run: c,
      keywords: u,
      hint: f ? am(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", Wo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => ar(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Cf), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${p("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", of.open, void 0, `${a} grid columns layout ${p("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of s0)
      t(c, d, () => vl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        ln() && $n(), zn(!0), Oo(i);
      });
    for (const [, i, c] of pa)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of lc(mt(), ro("palette")))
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
      label: cc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== ce.active && dl(a.id);
      }
    });
  for (const a of Gb) {
    const i = a.name || a.id;
    ce.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: p("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => dl(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: p("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Tf(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Le(Me(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: p("layers.tab"),
        icon: "ph-stack",
        label: vw(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && yw(i.id);
        }
      });
  const o = af(), r = o?.type === "text" && yt(o), s = Ft.get("palette") ?? null;
  for (const a of xo.families)
    e.push({
      id: `font-${a}`,
      group: p(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && so(s, () => {
          ve("change font", { op: "update", id: o.id, fontFamily: a });
        }) : He("fonts", async () => {
          await ar();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Ot.close(), io(!1), Wo.open(e);
}
Z("command-palette").addEventListener("click", uw);
window.addEventListener("keydown", (e) => {
  if (Wo.isOpen() || Mn.busy() || e.isComposing || e.defaultPrevented) return;
  if (oo.active) {
    e.preventDefault(), e.key === "Escape" && oo.cancel();
    return;
  }
  if (b.drag) {
    Lb(e) || e.preventDefault();
    return;
  }
  const t = (h) => Vf(h, e).length > 0, n = e.target instanceof Element && e.target.closest(dw);
  if (!n && !ht.isOpen() && !b.editingText && !b.drag && !St && (t("commands") || t("shortcuts") && !ul(e.target))) {
    e.preventDefault(), t("commands") ? uw() : Wo.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !ht.isOpen() && !Ot.isOpen()) return;
  if (e.key === "Escape" && St) {
    e.preventDefault(), or();
    return;
  }
  const o = Vf("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Lo(!Vr());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && Js(e.target, ca()) !== null && !e.target.closest("form, .slot-row") || tc(e.target) && e.target !== Xe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && S.structure.contains(e.target) && !S.canvas.hidden) {
    e.preventDefault(), S.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (ul(e.target) && !a || BP.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !ht.isOpen() && !Ot.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Lo(!Vr());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!OT(e.target)) return;
    ps = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), vl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), ll();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), mt().every(yt) && ll() && cl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Kb();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = mt();
    h.length && h.every(yt) && an("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = mt();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && ve("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(yt) && ve("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = S.canvas.getBoundingClientRect();
    fa(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Ot.isOpen()) {
      Ot.close(), S.canvas.focus();
      return;
    }
    if (ht.isOpen()) {
      ht.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !Vr()) {
      e.preventDefault(), jT();
      return;
    }
    b.selection = [], Ot.close(), io(!1), Lt(), ut(), ot();
    return;
  }
  const i = af(), c = mt();
  if (t("edit") && i?.type === "text" && yt(i)) {
    e.preventDefault(), sr(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !yt(h))) return;
  if (t("delete")) {
    e.preventDefault(), cl();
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
    const h = zb(c.map((g) => g.id)), m = rt();
    an("nudge selection", h.map((g) => ({ op: "move", id: g, dx: f[0], dy: f[1] })), m, vr(m, h));
  }
});
function qr() {
  Jt(), Lo(!1, !1), ru(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Bb(), dT(), Zb(), ha === "add-fonts-section" && $n(), no.setOpen(!1), S.canvasEmpty.hidden = !1, Sn.show(), dc(), Lr(S.undo, !1), Lr(S.redo, !1), S.version.textContent = "–", Lt(), ut(), ot();
}
function Pf() {
  return ce.size < Zr ? !0 : (ye(p("home.tabLimit", { max: Zr }), "error"), !1);
}
async function fw(e) {
  try {
    return await pc(e), !0;
  } catch (t) {
    const n = t instanceof Ee ? ys(t) : String(t);
    return ye(p("home.createdClosed", { id: e, error: n }), "error"), Sn.refresh(), !1;
  }
}
async function pw(e, t) {
  try {
    await Promise.all([Hs.pause(e), Yo.pause(e), au(e), vb()]);
    const n = await t();
    return Hs.forget(e), Yo.forget(e), Sn.forget(e), Oa.delete(e), n;
  } catch (n) {
    throw su(e), Hs.resume(e), Yo.resume(e), n;
  }
}
function hw(e, t) {
  Pa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await pw(e, () => a0(e, n));
      ye(p("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = ce.find(e);
      r && ce.rename(e, o.project) && (r.record.state.project = o.project, CP(e, o.project), lf(e), wl(e, null), Xt === e && (Xt = o.project), su(o.project), eo()), await pc(), r && ce.active === r && ($o.setCurrentProject(o.project), await wt()), un();
    });
  });
}
let Gc = null;
function Tf(e, t) {
  Gc?.stop();
  const n = Gc = Et.watchEdits(e);
  Pa("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    Gc = null, He("copy project", async () => {
      if (n.refused) throw new rf(p("projects.notDuplicated", { reason: Ky(n.refused.error) }));
      if (!Pf()) return;
      const r = await i0(e, o);
      await fw(r.id) && ye(p("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function mw(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = p("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await pw(e, () => l0(e)), await wT(e), ye(p("projects.deleted", { name: n })), await pc();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (ht.isOpen() && ht.close(), hw(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (ht.isOpen() && ht.close(), Tf(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (ht.isOpen() && ht.close(), mw(e, b.document?.name ?? null));
});
function fl(e = yo + 1) {
  return yl("", e, { sort: "modified" });
}
async function gw() {
  try {
    $o.setPageSets(await Ox());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function pc(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), o = await (n ? yl(n) : fl());
  Mf(o.projects, n, o.unreadable), t || (gw(), e ? await Fa(e) : await Sn.refresh(n ? void 0 : o));
}
function Mf(e, t, n = []) {
  bw = Zu({ projects: [...e], unreadable: [...n] }), t || (Gb = e);
  for (const o of e) o.name && Oa.set(o.id, o.name);
  $o.setProjects(e, t, b.project, n);
}
let pl = [], Kn = [], _a = !1, ki = 0, Ci = !1;
function vw(e, t) {
  if (e.name) return e.name;
  const n = tu(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${p(o)} ${pe(t + 1)}`;
}
function Dh(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of Le(Me(e)).entries())
    t.set(o.id, vw(o, n));
  return t;
}
function yr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = ce.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Dh(r)), t.get(r);
  }
  Mx({
    agents: pl,
    polling: _a,
    workspace: mC(Kn, Oa, e ? void 0 : n),
    project: e && b.project ? gC(Kn, b.project, e.id, bn, Dh(e)) : []
  });
}
function Kd(e) {
  pl = e, ed(e.length);
}
async function $h(e) {
  return b.project !== e.project && await Fa(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ye(p("activity.layerMissing"), "error"), !1) : !0;
}
function yw(e) {
  const t = b.document && c0(b.document, e);
  if (!t) {
    ye(p("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], ut(), ot(), Lt(), ln() && zn(!1), Dn();
  const n = Ia(), o = js();
  b.pan = {
    x: (S.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, Sf(b.pan), ao(), S.canvas.focus({ preventScroll: !0 });
}
hx({
  open() {
    if (!b.project) {
      u0();
      return;
    }
    ln() && $n(), zn(!0), Oo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await $h(e) || yw(e.layerId);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await $h(e)) throw new rf(Zc() === "error" ? Qc() : p("activity.layerMissing"));
        try {
          const t = await d0(e.project, e.transaction, e.version);
          ye(p("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof Ee && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await wt(), Rf(), new Ee("agentStepChanged", "step not undone", null)) : t;
        }
        await wt();
      }
    }, "write", e.project);
  }
});
async function Rf() {
  const e = ++ki, t = Kn, n = pl;
  try {
    const o = await f0();
    if (e !== ki || o.type !== "snapshot") return;
    n === pl && Kd(o.agents);
    const r = Kn;
    Kn = hC(o.activity, t, r);
    for (const { id: s, record: a } of ce.all) {
      const i = Kn.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && Gn(!1, { project: s, documentId: i.documentId, edit: i });
    }
    yr();
  } catch {
    e === ki && _a && ww();
  }
}
function zT(e) {
  switch (e.type) {
    case "agents":
      Kd(e.agents), m0(e.agents);
      return;
    case "snapshot":
      ki++, Kd(e.agents), Kn = e.activity.slice().reverse(), Gn(Ci), Ci && qs(), Ci = !0;
      break;
    case "project": {
      const t = e.activity;
      Kn = pC(Kn, t);
      const n = b.project === t.project && To();
      if (Gn(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && qs(), n) return;
      break;
    }
    case "assets":
      Gn(!1, e);
      break;
    case "workspace":
      qs(), Rf(), Gn(!0);
      return;
  }
  yr();
}
let bw = "", Oh = !0;
async function ww() {
  if (Oh)
    try {
      const { count: e } = await p0();
      (!Ci || _a) && ed(e);
    } catch (e) {
      e instanceof Ee && e.code.startsWith("http4") && (Oh = !1, ed(null));
    }
}
let Xe = null;
function FT(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || FT(e.target) && (Xe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Xe && !(tc(Xe) && Xe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Xe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Xe && (Xe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Xe || !tc(Xe) || Xe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Xe = null);
}, !0);
function _T() {
  return Xe !== document.activeElement && (Xe = null), document.activeElement?.closest("[data-draft]") ? !0 : Xe instanceof HTMLInputElement && Xe.type === "number" && Mt?.form.contains(Xe) || Xe instanceof Element && Xe.closest("#guides-panel") ? !1 : Xe !== null;
}
function xw() {
  return document.visibilityState === "visible" && !Mn.busy() && !Wo.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !St && !Ct && !b.editingText && !_T() && ra() && !document.body.classList.contains("stopped");
}
function To() {
  return !Td && xw();
}
const Wt = /* @__PURE__ */ new Map();
let Ba = !1, Gd = 0, Yd, Xd = !1, As = 0;
function Gn(e, t) {
  if (ra()) {
    if (e)
      for (const { id: n, record: o } of ce.all) {
        const r = o.state.document;
        r && !Wt.has(n) && Wt.set(n, { project: n, documentId: r.id });
      }
    t && ce.has(t.project) && Wt.set(t.project, t), (!t || t.project !== b.project) && (Ba = !0, Gd++), hc();
  }
}
function hc(e = 0) {
  Xd || document.visibilityState !== "visible" || !ra() || !Ba && !Wt.size || (window.clearTimeout(Yd), !e && To() ? HT() : Yd = window.setTimeout(() => hc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? Gn(!1) : hc(), b.project && document.visibilityState === "visible" && qs();
});
async function BT(e) {
  const { project: t, documentId: n, edit: o } = e, r = ce.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === ce.active, i = a ? bn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const c = await Et.outcome(a ? "follow" : "follow tab", async () => {
    const d = await ya(t, nt({ project: t, document: n }));
    if (ce.find(t) !== r || d.id !== n) return;
    if (!xw() || Et.size) {
      Wt.get(t) === e && Wt.set(t, { ...e });
      return;
    }
    const u = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (u) for (const f of [s, Nt(s)]) lm(f, gt(d));
    if (r === ce.active)
      u ? hb() : mr(d), o?.actor.kind === "agent" && o.version === Re(d) && xx([...o.created, ...o.changed], o.actor.detail ?? null, u ? s : d);
    else {
      if (u) return;
      const f = r.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set(Le(Me(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, ce.markChanged(t), b.project || yr(), un();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof Ee && d.code === "noSuchProject") {
      Ba = !0;
      return;
    }
    if (d instanceof Ee && d.code === "noSuchPage") {
      r === ce.active && bs(t);
      return;
    }
    throw d;
  }
}
async function VT() {
  const e = Gd, t = S.search.value.trim(), n = await fl();
  if (!To()) return;
  if (Sn.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await yl(t) : n;
    if (!To() || t !== S.search.value.trim()) return;
    Zu(s) !== bw && Mf(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = yo + 1;
  for (; o.length === r && ce.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await fl(r)).projects, !To()) return;
  for (const { id: s, record: a } of ce.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !Wt.has(s) && Wt.set(s, { project: s, documentId: i.id });
  }
  e === Gd && (Ba = !1);
}
async function HT() {
  Xd = !0;
  try {
    const e = b.project && Wt.get(b.project), t = [...Wt.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!To()) break;
      Wt.get(n.project) === n && (await BT(n), Wt.get(n.project) === n && To() && Wt.delete(n.project));
    }
    Ba && To() && await VT(), As = 0;
  } catch {
    As = Math.min(5e3, As ? As * 2 : 300);
  } finally {
    Xd = !1, hc(As);
  }
}
const qT = vC({
  receive: zT,
  polling(e) {
    _a = e, yr(), qs();
  },
  poll() {
    document.visibilityState === "visible" && (Rf(), Gn(!1), b.project && at.get(b.project) && bs(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(p("projects.stopConfirm")) && He("stop", async () => {
    await h0(), qT(), window.clearTimeout(Yd), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ye(p("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([aP, sP]), n = Xu(t).projects.length === 0 ? requestAnimationFrame(() => Sn.showLoading()) : null, o = await rP;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, rs = vE(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = gw();
  ww(), Zy();
  const s = "error" in o ? null : o;
  s && Mf(s.projects, "", s.unreadable);
  const a = await C1();
  if (await xT(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && ce.active && await Qb(), ce.active || (un(), dc(), "error" in o ? Sn.showError(o.error) : Sn.show(o)), await Promise.all([r, vP]), a) {
    const i = a.canvasDropped ? ` ${p("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => ce.find(c.id)?.record.state.document?.id !== c.document) ? ye(`${p("updates.partial")}${i}`, "error") : (by(), ye(
      `${p(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ye(p("status.ready", { version: e.version }));
}, "read");
