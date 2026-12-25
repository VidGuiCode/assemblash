import { m as Am, n as Rd, c as Sr, u as ut, a as Bl, b as Lm, d as Tx, O as Qi, g as Co, F as Rx, e as Ix, f as $m, A as Dm, P as cn, i as Mx, h as Vl, j as $u, C as Om, k as zm, l as Fm, R as _m, o as Bm, s as Vm, p as Ax, q as Lx, r as $x, t as Dx, v as Ox, w as zx, x as Fx, y as _x, z as Bx, B as Vx, D as kp, E as Hx, G as Gc, H as qx, I as Wx, J as Ux, K as Cp, L as Ep, M as Kx, N as el, Q as ke, S as Gx, T as Re, U as tl, V as Yx, W as ho, X as Np, Y as Hm, Z as $a, _ as Id, $ as qm, a0 as Yr, a1 as Xx, a2 as nl, a3 as Hl, a4 as Md, a5 as Jx, a6 as Wm, a7 as Zx, a8 as Pp, a9 as Qx, aa as e0, ab as t0, ac as Tp, ad as Um, ae as Rp, af as Km, ag as Eo, ah as Da, ai as Gm, aj as ql, ak as Oa, al as n0, am as Du, an as Ou, ao as Ip, ap as Ym, aq as Ii, ar as Tn, as as r0, at as o0, au as Xm, av as s0, aw as zu, ax as a0, ay as i0, az as l0, aA as c0, aB as Jm, aC as aa, aD as Mp, aE as Oe, aF as Ne, aG as fa, aH as rl, aI as d0, aJ as u0, aK as Ap, aL as f0, aM as Fu, aN as p0, aO as Zm, aP as ia, aQ as Ad, aR as Wl, aS as ol, aT as tr, aU as h0, aV as Qs, aW as Is, aX as Qm, aY as m0, aZ as g0, a_ as Ld, a$ as $d, b0 as v0, b1 as y0, b2 as b0, b3 as eg, b4 as mo, b5 as tg, b6 as w0, b7 as Lp, b8 as x0, b9 as j0, ba as S0, bb as k0, bc as $p, bd as C0, be as E0, bf as za, bg as N0, bh as ng, bi as dt, bj as No, bk as rg, bl as Fa, bm as og, bn as P0, bo as T0, bp as R0, bq as sg, br as I0, bs as M0, bt as _u, bu as A0, bv as Bu, bw as L0, bx as $0, by as ag, bz as D0, bA as ig, bB as Vu, bC as O0, bD as Hu, bE as z0, bF as F0, bG as Dp, bH as _0, bI as B0, bJ as lg, bK as V0, bL as H0, bM as cg, bN as q0, bO as dg, bP as W0, bQ as qu, bR as ug, bS as U0, bT as Wu, bU as K0, bV as _a, bW as G0, bX as fg, bY as pg, bZ as Y0, b_ as X0, b$ as Uu, c0 as J0, c1 as Ul, c2 as Z0, c3 as Q0, c4 as ej, c5 as hg, c6 as tj, c7 as nj, c8 as rj, c9 as Op, ca as mg, cb as gg, cc as oj, cd as sj, ce as aj, cf as ij, cg as lj, ch as cj, ci as dj, cj as uj, ck as fj, cl as pj, cm as hj, cn as mj, co as gj, cp as vj, cq as yj, cr as Dd, cs as bj, ct as wj, cu as xj, cv as jj, cw as Sj, cx as kj } from "./chunk-main.js";
import { K as sl, r as g, M as Cj, z as Kl, p as ds, t as Un, N as Ej, O as Nj, f as we, u as ce, C as vg, F as Po, Q as Ku, j as l, B as oe, a as _e, c as qe, x as et, b as jn, S as ln, E as Pj, i as gr, V as Gl, D as al, P as Xt, v as Gu, W as yg, X as Tj, Y as Rj, Z as Ij, _ as Yu, $ as Xu, U as Gn, a0 as Xr, d as $t, w as Ut, g as Ct, k as We, I as vn, a1 as il, l as Mj, H as Yl, a2 as Ms, h as bg, a3 as Aj, e as Xl, A as An, R as Go, a4 as zp, a5 as Mi, L as Ju, m as Be, n as Ae, T as G, o as te, G as je, a6 as Lj, J as ll } from "./chunk-mantine-root.js";
import { u as $j, I as pn, T as Fp, S as me } from "./chunk-Title.js";
import { t as u, formatNumber as le, formatCount as Fe, formatTime as Dj, getLocale as Hr, readNumber as wg, numberText as Oj, setLocale as zj } from "./i18n.js";
function cl(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Fj(e, t) {
  return e in t ? sl(t[e]) : sl(e);
}
function _j(e, t) {
  const n = e.map((r) => ({
    value: r,
    px: Fj(r, t)
  }));
  return n.sort((r, o) => r.px - o.px), n;
}
function ns(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Or(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Bj(e, t) {
  if (e === t || Number.isNaN(e) && Number.isNaN(t)) return !0;
  if (!(e instanceof Object) || !(t instanceof Object)) return !1;
  const n = Object.keys(e), { length: r } = n;
  if (r !== Object.keys(t).length) return !1;
  for (let o = 0; o < r; o += 1) {
    const s = n[o];
    if (!(s in t) || e[s] !== t[s] && !(Number.isNaN(e[s]) && Number.isNaN(t[s]))) return !1;
  }
  return !0;
}
function Zo(e) {
  const t = g.useRef(e);
  return g.useEffect(() => {
    t.current = e;
  }), g.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Jl(e, t) {
  const { delay: n, flushOnUnmount: r, leading: o, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Zo(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), p = g.useMemo(() => {
    const f = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = f._isFirstCall;
      f._isFirstCall = !1;
      function v() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, f._isFirstCall = !0, f._hasPendingCallback = !1;
      }
      function b() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const E = d.current;
            v(), a(...E);
          }
        }, s));
      }
      if (o && m) {
        a(...h);
        const E = () => {
          v();
        }, j = () => {
          i.current !== 0 && (v(), a(...h));
        }, S = () => {
          v();
        };
        f.flush = j, f.cancel = S, i.current = window.setTimeout(E, n), b();
        return;
      }
      if (o && !m) {
        f._hasPendingCallback = !0;
        const E = () => {
          i.current !== 0 && (v(), a(...h));
        }, j = () => {
          v();
        };
        f.flush = E, f.cancel = j;
        const S = () => {
          v();
        };
        i.current = window.setTimeout(S, n), b();
        return;
      }
      f._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (v(), a(...h));
      }, w = () => {
        v();
      };
      f.flush = x, f.cancel = w, i.current = window.setTimeout(x, n), b();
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
    o,
    s
  ]);
  return g.useEffect(() => () => {
    r ? p.flush() : p.cancel();
  }, [p, r]), p;
}
function Vj(e, t) {
  return Cj("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Hj = (e) => (e + 1) % 1e6;
function qj() {
  const [, e] = g.useReducer(Hj, 0);
  return e;
}
function Wj(e, t, n) {
  const r = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, r, n), () => window.removeEventListener(e, r, n)), [e]);
}
function xg(e) {
  return {
    x: Or(e.x, 0, 1),
    y: Or(e.y, 0, 1)
  };
}
function jg(e, t, n = "ltr") {
  const r = g.useRef(!1), o = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (r.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const p = ({ x: j, y: S }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (r.current && d) {
            d.style.userSelect = "none";
            const C = d.getBoundingClientRect();
            if (C.width && C.height) {
              const I = Or((j - C.left) / C.width, 0, 1);
              e({
                x: n === "ltr" ? I : 1 - I,
                y: Or((S - C.top) / C.height, 0, 1)
              });
            }
          }
        });
      }, f = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", E, { passive: !1 }), document.addEventListener("touchend", v);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", E), document.removeEventListener("touchend", v);
      }, m = () => {
        !o.current && r.current && (o.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), f());
      }, v = () => {
        o.current && r.current && (o.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (j) => {
        m(), j.preventDefault(), x(j);
      }, x = (j) => p({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), m(), E(j);
      }, E = (j) => {
        j.cancelable && j.preventDefault(), p({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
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
function Uj(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Bj(e[n], t[n])) return !1;
  return !0;
}
function Kj(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return Uj(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function _p(e, t) {
  g.useEffect(e, Kj(t));
}
function Gj(e, t, n = { autoInvoke: !1 }) {
  const r = g.useRef(null), o = Zo(e), s = g.useCallback((...i) => {
    r.current || (r.current = window.setTimeout(() => {
      o(...i), r.current = null;
    }, t));
  }, [t]), a = g.useCallback(() => {
    r.current && (window.clearTimeout(r.current), r.current = null);
  }, []);
  return g.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function Yj(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Xj() {
  const [e, t] = g.useState(!1);
  return Kl(() => {
    t(typeof window < "u" && !Jj() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Jj() {
  return navigator.userAgent.includes("OPR");
}
function Zj(e, t, n) {
  const r = g.useRef(null);
  g.useEffect(() => {
    r.current && (r.current.disconnect(), r.current = null);
    const o = typeof n == "function" ? n() : n;
    return o && (r.current = new MutationObserver(e), r.current.observe(o, t)), () => {
      r.current && (r.current.disconnect(), r.current = null);
    };
  }, [
    e,
    t,
    n
  ]);
}
function Qj() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function eS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Yc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function dl(e) {
  return typeof e == "number" && e > 0;
}
function tS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: r, expanded: o, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => r?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [p, f] = g.useState(o ? {} : a), [h, m] = g.useState(o ? "entered" : "exited"), v = (j) => {
    Un.flushSync(() => f(j));
  }, b = (j) => {
    v((S) => ({
      ...S,
      ...j
    }));
  }, x = (j) => {
    const S = e ?? eS(j);
    return { transition: `height ${S}ms ${t}, opacity ${S}ms ${t}` };
  }, w = g.useRef(0);
  ds(() => {
    w.current += 1;
    const j = w.current, S = () => w.current === j;
    e !== 0 && i(), o ? window.requestAnimationFrame(() => {
      !S() || !d.current || (Un.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!S() || !d.current) return;
        const C = Yc(d);
        if (!dl(C)) {
          v({}), m("entered"), c();
          return;
        }
        b({
          ...x(C),
          height: C
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!S() || !d.current) return;
      Un.flushSync(() => m("exiting"));
      const C = Yc(d);
      if (!dl(C)) {
        v(a), m("exited"), c();
        return;
      }
      b({
        ...x(C),
        willChange: "height",
        height: C
      }), window.requestAnimationFrame(() => {
        !S() || !d.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [o]);
  const E = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (o) {
        const S = Yc(d);
        S === p.height ? v({}) : b({ height: S }), m("entered"), c();
      } else p.height === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !o,
      inert: !o,
      ref: Am(d, j?.ref),
      onTransitionEnd: E,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function nS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Xc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function rS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: r, expanded: o, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => r?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [p, f] = g.useState(o ? {} : a), [h, m] = g.useState(o ? "entered" : "exited"), v = (j) => {
    Un.flushSync(() => f(j));
  }, b = (j) => {
    v((S) => ({
      ...S,
      ...j
    }));
  }, x = (j) => {
    const S = e ?? nS(j);
    return { transition: `width ${S}ms ${t}, opacity ${S}ms ${t}` };
  }, w = g.useRef(0);
  ds(() => {
    w.current += 1;
    const j = w.current, S = () => w.current === j;
    e !== 0 && i(), o ? window.requestAnimationFrame(() => {
      !S() || !d.current || (Un.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!S() || !d.current) return;
        const C = Xc(d);
        if (!dl(C)) {
          v({}), m("entered"), c();
          return;
        }
        b({
          ...x(C),
          width: C
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!S() || !d.current) return;
      Un.flushSync(() => m("exiting"));
      const C = Xc(d);
      if (!dl(C)) {
        v(a), m("exited"), c();
        return;
      }
      b({
        ...x(C),
        willChange: "width",
        width: C
      }), window.requestAnimationFrame(() => {
        !S() || !d.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [o]);
  const E = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (o) {
        const S = Xc(d);
        S === p.width ? v({}) : b({ width: S }), m("entered"), c();
      } else p.width === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !o,
      inert: !o,
      ref: Am(d, j?.ref),
      onTransitionEnd: E,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function Sg() {
  return typeof process < "u" && process.env, "development";
}
function kg(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const r = JSON.stringify(n);
    if (t.has(r)) return t.get(r);
    const o = e(...n);
    return t.set(r, o), o;
  };
}
function oS(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ai(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const r = t.querySelectorAll("*");
  for (let o = 0; o < r.length; o += 1) {
    const s = r[o];
    if (s.shadowRoot) {
      const a = Ai(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function nr(e, t = document) {
  const n = [], r = t.querySelectorAll(e);
  n.push(...Array.from(r));
  const o = t.querySelectorAll("*");
  for (let s = 0; s < o.length; s += 1) {
    const a = o[s];
    if (a.shadowRoot) {
      const i = nr(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Bn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Ba(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Bp(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((r) => r.remove());
}
function sS({ keepTransitions: e } = {}) {
  const t = g.useRef(Rd), n = g.useRef(-1), r = g.use(Ej), o = Nj(), s = g.useRef(o?.());
  if (!r) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    r.setColorScheme(f), t.current = e ? () => {
    } : Bp(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    r.clearColorScheme(), t.current = e ? () => {
    } : Bp(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = Vj("light", { getInitialValueInEffect: !1 }), d = r.colorScheme === "auto" ? c : r.colorScheme, p = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: r.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: p
  };
}
function ul(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, r) => ({
    ...n,
    ...ul(r, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const aS = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Cg = we((e) => {
  const { children: t, expanded: n, transitionDuration: r, transitionTimingFunction: o, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: p, ref: f, orientation: h, ...m } = ce("Collapse", aS, e), v = vg(), b = Po(), x = Ku(), w = b.respectReducedMotion && x ? 0 : r, E = (h === "horizontal" ? rS : tS)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: o,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (p === "display-none" || v !== "test") ? p === "display-none" ? /* @__PURE__ */ l.jsx(oe, {
      ...m,
      style: {
        ...ul(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: f,
      children: t
    }) : /* @__PURE__ */ l.jsx(g.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(oe, {
        ...m,
        style: s,
        ref: f,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(oe, {
      ...m,
      style: s,
      ref: f,
      children: t
    }) : null;
  const j = E.state === "exited";
  let S;
  return d === !1 ? S = j ? null : t : d === !0 ? S = p === "display-none" ? t : /* @__PURE__ */ l.jsx(g.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : S = t, /* @__PURE__ */ l.jsx(oe, {
    ...m,
    ...E.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${o}` : "none",
        ...ul(s, b),
        ...d && p === "display-none" && j ? { display: "none" } : {}
      },
      ref: f
    }),
    children: S
  });
});
Cg.displayName = "@mantine/core/Collapse";
const [iS, Sn] = Sr("ScrollArea.Root component was not found in tree");
function qr(e, t) {
  const n = g.useEffectEvent(t);
  Kl(() => {
    let r = 0;
    if (e) {
      const o = new ResizeObserver(() => {
        cancelAnimationFrame(r), r = window.requestAnimationFrame(n);
      });
      return o.observe(e), () => {
        window.cancelAnimationFrame(r), o.unobserve(e);
      };
    }
  }, [e]);
}
function lS(e) {
  const { style: t, ...n } = e, r = Sn(), [o, s] = g.useState(0), [a, i] = g.useState(0), c = !!(o && a);
  return qr(r.scrollbarX, () => {
    const d = r.scrollbarX?.offsetHeight || 0;
    r.onCornerHeightChange(d), i(d);
  }), qr(r.scrollbarY, () => {
    const d = r.scrollbarY?.offsetWidth || 0;
    r.onCornerWidthChange(d), s(d);
  }), c ? /* @__PURE__ */ l.jsx("div", {
    ...n,
    style: {
      ...t,
      width: o,
      height: a
    }
  }) : null;
}
function cS(e) {
  const t = Sn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(lS, { ...e }) : null;
}
const dS = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Eg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: r, getStyles: o, ref: s, ...a } = ce("ScrollAreaRoot", dS, e), [i, c] = g.useState(null), [d, p] = g.useState(null), [f, h] = g.useState(null), [m, v] = g.useState(null), [b, x] = g.useState(null), [w, E] = g.useState(0), [j, S] = g.useState(0), [C, I] = g.useState(!1), [A, P] = g.useState(!1), $ = ut(s, c);
  return /* @__PURE__ */ l.jsx(iS, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: p,
      content: f,
      onContentChange: h,
      scrollbarX: m,
      onScrollbarXChange: v,
      scrollbarXEnabled: C,
      onScrollbarXEnabledChange: I,
      scrollbarY: b,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: P,
      onCornerWidthChange: E,
      onCornerHeightChange: S,
      getStyles: o
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...a,
      ref: $,
      __vars: {
        "--sa-corner-width": r !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": r !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Eg.displayName = "@mantine/core/ScrollAreaRoot";
function Ng(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Zl(e) {
  const t = Ng(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
  return Math.max(r, 18);
}
function Pg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function uS(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Vp(e, t, n = "ltr") {
  const r = Zl(t), o = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - o, a = t.content - t.viewport, i = s - r, c = uS(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Pg([0, a], [0, i])(c);
}
function fS(e, t, n, r = "ltr") {
  const o = Zl(n), s = o / 2, a = t || s, i = o - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, p = n.content - n.viewport, f = r === "ltr" ? [0, p] : [p * -1, 0];
  return Pg([c, d], f)(e);
}
function Tg(e, t) {
  return e > 0 && e < t;
}
function Mr(e) {
  return e ? parseInt(e, 10) : 0;
}
function ao(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (r) => {
    e?.(r), (n === !1 || !r.defaultPrevented) && t?.(r);
  };
}
const [pS, Rg] = Sr("ScrollAreaScrollbar was not found in tree");
function Ig(e) {
  const { sizes: t, hasThumb: n, onThumbChange: r, onThumbPointerUp: o, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: p, ...f } = e, h = Sn(), [m, v] = g.useState(null), b = ut(p, v), x = g.useRef(null), w = g.useRef(""), { viewport: E } = h, j = t.content - t.viewport, S = g.useEffectEvent(c), C = Zo(a), I = Jl(d, 10), A = (P) => {
    if (x.current) {
      const $ = P.clientX - x.current.left, R = P.clientY - x.current.top;
      i({
        x: $,
        y: R
      });
    }
  };
  return g.useEffect(() => {
    const P = ($) => {
      const R = $.target;
      m?.contains(R) && S($, j);
    };
    return document.addEventListener("wheel", P, { passive: !1 }), () => document.removeEventListener("wheel", P, { passive: !1 });
  }, [
    E,
    m,
    j
  ]), g.useEffect(C, [t, C]), qr(m, I), qr(h.content, I), /* @__PURE__ */ l.jsx(pS, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Zo(r),
      onThumbPointerUp: Zo(o),
      onThumbPositionChange: C,
      onThumbPointerDown: Zo(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...f,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...f.style
      },
      onPointerDown: ao(e.onPointerDown, (P) => {
        P.preventDefault(), P.button === 0 && (P.target.setPointerCapture(P.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(P));
      }),
      onPointerMove: ao(e.onPointerMove, A),
      onPointerUp: ao(e.onPointerUp, (P) => {
        const $ = P.target;
        $.hasPointerCapture(P.pointerId) && (P.preventDefault(), $.releasePointerCapture(P.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const Mg = (e) => {
  const { sizes: t, onSizesChange: n, style: r, ref: o, ...s } = e, a = Sn(), [i, c] = g.useState(), d = g.useRef(null), p = ut(o, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Ig, {
    "data-orientation": "horizontal",
    ...s,
    ref: p,
    sizes: t,
    style: {
      ...r,
      "--sa-thumb-width": `${Zl(t)}px`
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.x),
    onDragScroll: (f) => e.onDragScroll(f.x),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + f.deltaX;
        e.onWheelScroll(m), Tg(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: Mr(i.paddingLeft),
          paddingEnd: Mr(i.paddingRight)
        }
      });
    }
  });
};
Mg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Ag(e) {
  const { sizes: t, onSizesChange: n, style: r, ref: o, ...s } = e, a = Sn(), [i, c] = g.useState(), d = g.useRef(null), p = ut(o, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Ig, {
    ...s,
    "data-orientation": "vertical",
    ref: p,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Zl(t)}px`,
      ...r
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.y),
    onDragScroll: (f) => e.onDragScroll(f.y),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + f.deltaY;
        e.onWheelScroll(m), Tg(m, h) && f.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: Mr(i.paddingTop),
          paddingEnd: Mr(i.paddingBottom)
        }
      });
    }
  });
}
Ag.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Ql(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: r } = Bl(), o = Sn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Ng(i.viewport, i.content), p = {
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
  }, f = (h, m) => fS(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Mg, {
    ...p,
    onThumbPositionChange: () => {
      if (o.viewport && s.current) {
        const h = o.viewport.scrollLeft, m = Vp(h, i, r);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      o.viewport && (o.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      o.viewport && (o.viewport.scrollLeft = f(h, r));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Ag, {
    ...p,
    onThumbPositionChange: () => {
      if (o.viewport && s.current) {
        const h = o.viewport.scrollTop, m = Vp(h, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${m}px, 0)`;
      }
    },
    onWheelScroll: (h) => {
      o.viewport && (o.viewport.scrollTop = h);
    },
    onDragScroll: (h) => {
      o.viewport && (o.viewport.scrollTop = f(h));
    }
  }) : null;
}
Ql.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Zu(e) {
  const t = Sn(), { forceMount: n, ...r } = e, [o, s] = g.useState(!1), a = e.orientation === "horizontal", i = Jl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return qr(t.viewport, i), qr(t.content, i), n || o ? /* @__PURE__ */ l.jsx(Ql, {
    "data-state": o ? "visible" : "hidden",
    ...r
  }) : null;
}
Zu.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Lg(e) {
  const { forceMount: t, ...n } = e, r = Sn(), [o, s] = g.useState(!1);
  return g.useEffect(() => {
    const { scrollArea: a } = r;
    let i = 0;
    if (a) {
      const c = () => {
        window.clearTimeout(i), s(!0);
      }, d = () => {
        i = window.setTimeout(() => s(!1), r.scrollHideDelay);
      };
      return a.addEventListener("pointerenter", c), a.addEventListener("pointerleave", d), () => {
        window.clearTimeout(i), a.removeEventListener("pointerenter", c), a.removeEventListener("pointerleave", d);
      };
    }
  }, [r.scrollArea, r.scrollHideDelay]), t || o ? /* @__PURE__ */ l.jsx(Zu, {
    "data-state": o ? "visible" : "hidden",
    ...n
  }) : null;
}
Lg.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function hS(e) {
  const { forceMount: t, ...n } = e, r = Sn(), o = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = Jl(() => a("idle"), 100);
  return g.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), r.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, r.scrollHideDelay]), g.useEffect(() => {
    const { viewport: c } = r, d = o ? "scrollLeft" : "scrollTop";
    if (c) {
      let p = c[d];
      const f = () => {
        const h = c[d];
        p !== h && (a("scrolling"), i()), p = h;
      };
      return c.addEventListener("scroll", f), () => c.removeEventListener("scroll", f);
    }
  }, [
    r.viewport,
    o,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Ql, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: ao(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: ao(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Od(e) {
  const { forceMount: t, ...n } = e, r = Sn(), { onScrollbarXEnabledChange: o, onScrollbarYEnabledChange: s } = r, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? o(!0) : s(!0), () => {
    a ? o(!1) : s(!1);
  }), [
    a,
    o,
    s
  ]), r.type === "hover" ? /* @__PURE__ */ l.jsx(Lg, {
    ...n,
    forceMount: t
  }) : r.type === "scroll" ? /* @__PURE__ */ l.jsx(hS, {
    ...n,
    forceMount: t
  }) : r.type === "auto" ? /* @__PURE__ */ l.jsx(Zu, {
    ...n,
    forceMount: t
  }) : r.type === "always" ? /* @__PURE__ */ l.jsx(Ql, { ...n }) : null;
}
Od.displayName = "@mantine/core/ScrollAreaScrollbar";
function mS(e, t = () => {
}) {
  let n = {
    left: e.scrollLeft,
    top: e.scrollTop
  }, r = 0;
  return (function o() {
    const s = {
      left: e.scrollLeft,
      top: e.scrollTop
    }, a = n.left !== s.left, i = n.top !== s.top;
    (a || i) && t(), n = s, r = window.requestAnimationFrame(o);
  })(), () => window.cancelAnimationFrame(r);
}
function $g(e) {
  const { style: t, ref: n, ...r } = e, o = Sn(), s = Rg(), { onThumbPositionChange: a } = s, i = ut(n, s.onThumbChange), c = g.useRef(void 0), d = Jl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: p } = o;
    if (p) {
      const f = () => {
        if (d(), !c.current) {
          const h = mS(p, a);
          c.current = h, a();
        }
      };
      return a(), p.addEventListener("scroll", f), () => p.removeEventListener("scroll", f);
    }
  }, [
    o.viewport,
    d,
    a
  ]), /* @__PURE__ */ l.jsx("div", {
    "data-state": s.hasThumb ? "visible" : "hidden",
    ...r,
    ref: i,
    style: {
      width: "var(--sa-thumb-width)",
      height: "var(--sa-thumb-height)",
      ...t
    },
    onPointerDownCapture: ao(e.onPointerDownCapture, (p) => {
      const f = p.target.getBoundingClientRect(), h = p.clientX - f.left, m = p.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: ao(e.onPointerUp, s.onThumbPointerUp)
  });
}
$g.displayName = "@mantine/core/ScrollAreaThumb";
function zd(e) {
  const { forceMount: t, ...n } = e, r = Rg();
  return t || r.hasThumb ? /* @__PURE__ */ l.jsx($g, { ...n }) : null;
}
zd.displayName = "@mantine/core/ScrollAreaThumb";
function Dg({ children: e, style: t, ref: n, onWheel: r, ...o }) {
  const s = Sn(), a = ut(n, s.onViewportChange), i = (c) => {
    if (r?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: p, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, v = d < 1, b = d >= p - f - 1;
      h > m && (v || b) && c.stopPropagation();
    }
  };
  return /* @__PURE__ */ l.jsx(oe, {
    ...o,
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
Dg.displayName = "@mantine/core/ScrollAreaViewport";
var Qu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Og = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, zg = qe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: r }) => {
  let o = n;
  return n && r && (r === "x" ? o = `${n} auto` : r === "y" && (o = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": et(t),
    "--scrollarea-over-scroll-behavior": o
  } };
}), Zn = we((e) => {
  const t = ce("ScrollArea", Og, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: p, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: v, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: E, onLeftReached: j, onRightReached: S, overscrollBehavior: C, startScrollPosition: I, verticalScrollbarPosition: A, attributes: P, ...$ } = t, [R, B] = g.useState(!1), [O, F] = g.useState(!1), [D, q] = g.useState(!1), _ = g.useRef(!0), M = g.useRef(!1), N = g.useRef(!0), T = g.useRef(!1), z = _e({
    name: "ScrollArea",
    props: t,
    classes: Qu,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: c,
    varsResolver: zg
  }), H = g.useRef(null), [L, V] = g.useState(null), W = g.useCallback((ee) => {
    V((ue) => ue === ee ? ue : ee);
  }, []), Q = Lm([
    h,
    H,
    W
  ]);
  return qr(b === "present" ? L : null, () => {
    const ee = H.current;
    ee && (F(ee.scrollHeight > ee.clientHeight), q(ee.scrollWidth > ee.clientWidth));
  }), Kl(() => {
    I && H.current && H.current.scrollTo({
      left: I.x ?? 0,
      top: I.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Eg, {
    getStyles: z,
    type: d === "never" ? "always" : d,
    scrollHideDelay: p,
    scrollbars: x,
    ...z("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(Dg, {
        ...f,
        ...z("viewport", { style: f?.style }),
        ref: Q,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": b === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !O ? "true" : void 0,
        onScroll: (ee) => {
          f?.onScroll?.(ee), m?.({
            x: ee.currentTarget.scrollLeft,
            y: ee.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: pe, clientHeight: Le, scrollLeft: se, scrollWidth: X, clientWidth: ae } = ee.currentTarget, he = ue - (pe - Le) >= -0.8, Ce = ue === 0;
          he && !M.current && w?.(), Ce && !_.current && E?.(), M.current = he, _.current = Ce;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !T.current && S?.(), Y && !N.current && j?.(), T.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Od, {
        ...z("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || b === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(zd, { ...z("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Od, {
        ...z("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || b === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(zd, { ...z("thumb") })
      }),
      /* @__PURE__ */ l.jsx(cS, {
        ...z("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Zn.displayName = "@mantine/core/ScrollArea";
const ef = we((e) => {
  const { children: t, classNames: n, styles: r, scrollbarSize: o, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: p, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: v, scrollbars: b, style: x, vars: w, onBottomReached: E, onTopReached: j, startScrollPosition: S, verticalScrollbarPosition: C, onOverflowChange: I, ...A } = ce("ScrollAreaAutosize", Og, e), P = g.useRef(null), [$, R] = g.useState(null), B = g.useCallback((_) => {
    R((M) => M === _ ? M : _);
  }, []), O = Lm([
    p,
    P,
    B
  ]), F = g.useRef(!1), D = g.useRef(!1), q = g.useEffectEvent(() => {
    const _ = P.current;
    if (!_ || !I) return;
    const M = _.scrollHeight > _.clientHeight;
    M !== F.current && (D.current ? I(M) : (D.current = !0, M && I(!0)), F.current = M);
  });
  return qr(I ? $ : null, q), /* @__PURE__ */ l.jsx(oe, {
    ...A,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ l.jsx(oe, {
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
      children: /* @__PURE__ */ l.jsx(Zn, {
        classNames: n,
        styles: r,
        scrollHideDelay: s,
        scrollbarSize: o,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: O,
        onScrollPositionChange: f,
        unstyled: h,
        variant: m,
        viewportProps: v,
        vars: w,
        scrollbars: b,
        onBottomReached: E,
        onTopReached: j,
        startScrollPosition: S,
        verticalScrollbarPosition: C,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Zn.classes = Qu;
Zn.varsResolver = zg;
ef.displayName = "@mantine/core/ScrollAreaAutosize";
ef.classes = Qu;
Zn.Autosize = ef;
const gS = {
  duration: 100,
  transition: "fade"
};
function Hp(e, t) {
  return {
    ...gS,
    ...t,
    ...e
  };
}
const [vS, kr] = Sr("ModalBase component was not found in tree");
function yS({ opened: e, transitionDuration: t }) {
  const [n, r] = g.useState(e), o = g.useRef(-1), s = Ku() ? 0 : t;
  return g.useEffect(() => (e ? (r(!0), window.clearTimeout(o.current)) : s === 0 ? r(!1) : o.current = window.setTimeout(() => r(!1), s), () => window.clearTimeout(o.current)), [e, s]), n;
}
function bS({ id: e, transitionProps: t, opened: n, trapFocus: r, closeOnEscape: o, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = jn(e), [d, p] = g.useState(!1), [f, h] = g.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, v = yS({
    opened: n,
    transitionDuration: m
  });
  return Wj("keydown", (b) => {
    b.key === "Escape" && o && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), Tx({
    opened: n,
    shouldReturnFocus: r && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: f,
    shouldLockScroll: v,
    setTitleMounted: p,
    setBodyMounted: h
  };
}
var Hn = function() {
  return Hn = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Hn.apply(this, arguments);
};
function Fg(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function wS(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, s; r < o; r++)
    (s || !(r in t)) && (s || (s = Array.prototype.slice.call(t, 0, r)), s[r] = t[r]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Li = "right-scroll-bar-position", $i = "width-before-scroll-bar", xS = "with-scroll-bars-hidden", jS = "--removed-body-scroll-bar-size";
function Jc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function SS(e, t) {
  var n = g.useState(function() {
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
        set current(r) {
          var o = n.value;
          o !== r && (n.value = r, n.callback(r, o));
        }
      }
    };
  })[0];
  return n.callback = t, n.facade;
}
var kS = typeof window < "u" ? g.useLayoutEffect : g.useEffect, qp = /* @__PURE__ */ new WeakMap();
function CS(e, t) {
  var n = SS(null, function(r) {
    return e.forEach(function(o) {
      return Jc(o, r);
    });
  });
  return kS(function() {
    var r = qp.get(n);
    if (r) {
      var o = new Set(r), s = new Set(e), a = n.current;
      o.forEach(function(i) {
        s.has(i) || Jc(i, null);
      }), s.forEach(function(i) {
        o.has(i) || Jc(i, a);
      });
    }
    qp.set(n, e);
  }, [e]), n;
}
function ES(e) {
  return e;
}
function NS(e, t) {
  t === void 0 && (t = ES);
  var n = [], r = !1, o = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return n.length ? n[n.length - 1] : e;
    },
    useMedium: function(s) {
      var a = t(s, r);
      return n.push(a), function() {
        n = n.filter(function(i) {
          return i !== a;
        });
      };
    },
    assignSyncMedium: function(s) {
      for (r = !0; n.length; ) {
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
      r = !0;
      var a = [];
      if (n.length) {
        var i = n;
        n = [], i.forEach(s), a = n;
      }
      var c = function() {
        var p = a;
        a = [], p.forEach(s);
      }, d = function() {
        return Promise.resolve().then(c);
      };
      d(), n = {
        push: function(p) {
          a.push(p), d();
        },
        filter: function(p) {
          return a = a.filter(p), n;
        }
      };
    }
  };
  return o;
}
function PS(e) {
  e === void 0 && (e = {});
  var t = NS(null);
  return t.options = Hn({ async: !0, ssr: !1 }, e), t;
}
var _g = function(e) {
  var t = e.sideCar, n = Fg(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return g.createElement(r, Hn({}, n));
};
_g.isSideCarExport = !0;
function TS(e, t) {
  return e.useMedium(t), _g;
}
var Bg = PS(), Zc = function() {
}, ec = g.forwardRef(function(e, t) {
  var n = g.useRef(null), r = g.useState({
    onScrollCapture: Zc,
    onWheelCapture: Zc,
    onTouchMoveCapture: Zc
  }), o = r[0], s = r[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, p = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, v = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, E = w === void 0 ? "div" : w, j = e.gapMode, S = Fg(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), C = h, I = CS([n, t]), A = Hn(Hn({}, S), o);
  return g.createElement(
    g.Fragment,
    null,
    p && g.createElement(C, { sideCar: Bg, removeScrollBar: d, shards: f, noRelative: m, noIsolation: v, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), Hn(Hn({}, A), { ref: I })) : g.createElement(E, Hn({}, A, { className: c, ref: I }), i)
  );
});
ec.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
ec.classNames = {
  fullWidth: $i,
  zeroRight: Li
};
var RS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function IS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = RS();
  return t && e.setAttribute("nonce", t), e;
}
function MS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function AS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var LS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = IS()) && (MS(t, n), AS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, $S = function() {
  var e = LS();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Vg = function() {
  var e = $S(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, DS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Qc = function(e) {
  return parseInt(e || "", 10) || 0;
}, OS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Qc(n), Qc(r), Qc(o)];
}, zS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return DS;
  var t = OS(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, FS = Vg(), rs = "data-scroll-locked", _S = function(e, t, n, r) {
  var o = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(xS, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(i, "px ").concat(r, `;
  }
  body[`).concat(rs, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    t && "position: relative ".concat(r, ";"),
    n === "margin" && `
    padding-left: `.concat(o, `px;
    padding-top: `).concat(s, `px;
    padding-right: `).concat(a, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(i, "px ").concat(r, `;
    `),
    n === "padding" && "padding-right: ".concat(i, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Li, ` {
    right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat($i, ` {
    margin-right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Li, " .").concat(Li, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat($i, " .").concat($i, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(rs, `] {
    `).concat(jS, ": ").concat(i, `px;
  }
`);
}, Wp = function() {
  var e = parseInt(document.body.getAttribute(rs) || "0", 10);
  return isFinite(e) ? e : 0;
}, BS = function() {
  g.useEffect(function() {
    return document.body.setAttribute(rs, (Wp() + 1).toString()), function() {
      var e = Wp() - 1;
      e <= 0 ? document.body.removeAttribute(rs) : document.body.setAttribute(rs, e.toString());
    };
  }, []);
}, VS = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  BS();
  var s = g.useMemo(function() {
    return zS(o);
  }, [o]);
  return g.createElement(FS, { styles: _S(s, !t, o, n ? "" : "!important") });
}, Fd = !1;
if (typeof window < "u")
  try {
    var pi = Object.defineProperty({}, "passive", {
      get: function() {
        return Fd = !0, !0;
      }
    });
    window.addEventListener("test", pi, pi), window.removeEventListener("test", pi, pi);
  } catch {
    Fd = !1;
  }
var Bo = Fd ? { passive: !1 } : !1, HS = function(e) {
  return e.tagName === "TEXTAREA";
}, Hg = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !HS(e) && n[t] === "visible")
  );
}, qS = function(e) {
  return Hg(e, "overflowY");
}, WS = function(e) {
  return Hg(e, "overflowX");
}, Up = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = qg(e, r);
    if (o) {
      var s = Wg(e, r), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, US = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, KS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, qg = function(e, t) {
  return e === "v" ? qS(t) : WS(t);
}, Wg = function(e, t) {
  return e === "v" ? US(t) : KS(t);
}, GS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, YS = function(e, t, n, r, o) {
  var s = GS(e, window.getComputedStyle(t).direction), a = s * r, i = n.target, c = t.contains(i), d = !1, p = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Wg(e, i), v = m[0], b = m[1], x = m[2], w = b - x - s * v;
    (v || w) && qg(e, i) && (f += w, h += v);
    var E = i.parentNode;
    i = E && E.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? E.host : E;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (p && Math.abs(f) < 1 || !p && Math.abs(h) < 1) && (d = !0), d;
}, hi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Kp = function(e) {
  return [e.deltaX, e.deltaY];
}, Gp = function(e) {
  return e && "current" in e ? e.current : e;
}, XS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, JS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, ZS = 0, Vo = [];
function QS(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), r = g.useRef(), o = g.useState(ZS++)[0], s = g.useState(Vg)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var b = wS([e.lockRef.current], (e.shards || []).map(Gp), !0).filter(Boolean);
      return b.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), b.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = g.useCallback(function(b, x) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = hi(b), E = n.current, j = "deltaX" in b ? b.deltaX : E[0] - w[0], S = "deltaY" in b ? b.deltaY : E[1] - w[1], C, I = b.target, A = Math.abs(j) > Math.abs(S) ? "h" : "v";
    if ("touches" in b && A === "h" && I.type === "range")
      return !1;
    var P = window.getSelection(), $ = P && P.anchorNode, R = $ ? $ === I || $.contains(I) : !1;
    if (R)
      return !1;
    var B = Up(A, I);
    if (!B)
      return !0;
    if (B ? C = A : (C = A === "v" ? "h" : "v", B = Up(A, I)), !B)
      return !1;
    if (!r.current && "changedTouches" in b && (j || S) && (r.current = C), !C)
      return !0;
    var O = r.current || C;
    return YS(O, x, b, O === "h" ? j : S);
  }, []), c = g.useCallback(function(b) {
    var x = b;
    if (!(!Vo.length || Vo[Vo.length - 1] !== s)) {
      var w = "deltaY" in x ? Kp(x) : hi(x), E = t.current.filter(function(C) {
        return C.name === x.type && (C.target === x.target || x.target === C.shadowParent) && XS(C.delta, w);
      })[0];
      if (E && E.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!E) {
        var j = (a.current.shards || []).map(Gp).filter(Boolean).filter(function(C) {
          return C.contains(x.target);
        }), S = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        S && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(b, x, w, E) {
    var j = { name: b, delta: x, target: w, should: E, shadowParent: ek(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(S) {
        return S !== j;
      });
    }, 1);
  }, []), p = g.useCallback(function(b) {
    n.current = hi(b), r.current = void 0;
  }, []), f = g.useCallback(function(b) {
    d(b.type, Kp(b), b.target, i(b, e.lockRef.current));
  }, []), h = g.useCallback(function(b) {
    d(b.type, hi(b), b.target, i(b, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Vo.push(s), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Bo), document.addEventListener("touchmove", c, Bo), document.addEventListener("touchstart", p, Bo), function() {
      Vo = Vo.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", c, Bo), document.removeEventListener("touchmove", c, Bo), document.removeEventListener("touchstart", p, Bo);
    };
  }, []);
  var m = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: JS(o) }) : null,
    m ? g.createElement(VS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function ek(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const tk = TS(Bg, QS);
var Ug = g.forwardRef(function(e, t) {
  return g.createElement(ec, Hn({}, e, { ref: t, sideCar: tk }));
});
Ug.classNames = ec.classNames;
function Kg({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: r, id: o, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: p, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: v, children: b, zIndex: x, shadow: w, padding: E, __vars: j, unstyled: S, removeScrollProps: C, __handledEscapeEvents: I, ...A }) {
  const { _id: P, titleMounted: $, bodyMounted: R, shouldLockScroll: B, setTitleMounted: O, setBodyMounted: F } = bS({
    id: o,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: r,
    returnFocus: p,
    handledEscapeEvents: I
  }), { key: D, ...q } = C || {};
  return /* @__PURE__ */ l.jsx(Qi, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(vS, {
      value: {
        opened: n,
        onClose: r,
        closeOnClickOutside: f,
        onExitTransitionEnd: a,
        onEnterTransitionEnd: i,
        transitionProps: {
          ...s,
          keepMounted: e,
          keepMountedMode: t
        },
        getTitleId: () => `${P}-title`,
        getBodyId: () => `${P}-body`,
        titleMounted: $,
        bodyMounted: R,
        setTitleMounted: O,
        setBodyMounted: F,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: S
      },
      children: /* @__PURE__ */ l.jsx(Ug, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(oe, {
          ...A,
          id: P,
          __vars: {
            ...j,
            "--mb-z-index": (x || Co("modal")).toString(),
            "--mb-shadow": Pj(w),
            "--mb-padding": ln(E)
          },
          children: b
        })
      }, D)
    })
  });
}
Kg.displayName = "@mantine/core/ModalBase";
function nk() {
  const e = kr();
  return g.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var us = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Gg({ className: e, ...t }) {
  const n = nk(), r = kr();
  return /* @__PURE__ */ l.jsx(oe, {
    id: n,
    className: gr({ [us.body]: !r.unstyled }, e),
    ...t
  });
}
Gg.displayName = "@mantine/core/ModalBaseBody";
function Yg({ className: e, onClick: t, ...n }) {
  const r = kr();
  return /* @__PURE__ */ l.jsx(Gl, {
    ...n,
    onClick: (o) => {
      r.onClose(), t?.(o);
    },
    className: gr({ [us.close]: !r.unstyled }, e),
    unstyled: r.unstyled
  });
}
Yg.displayName = "@mantine/core/ModalBaseCloseButton";
function Xg({ transitionProps: e, className: t, innerProps: n, onKeyDown: r, style: o, ref: s, ...a }) {
  const i = kr();
  return /* @__PURE__ */ l.jsx(al, {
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
      className: gr({ [us.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Rx, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Xt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [o, c],
          className: gr({ [us.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Xg.displayName = "@mantine/core/ModalBaseContent";
function Jg({ className: e, ...t }) {
  const n = kr();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "header",
    className: gr({ [us.header]: !n.unstyled }, e),
    ...t
  });
}
Jg.displayName = "@mantine/core/ModalBaseHeader";
const rk = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function ok(e) {
  const t = kr();
  return {
    ...rk,
    ...t.transitionProps,
    ...e
  };
}
function Zg({ onClick: e, transitionProps: t, style: n, visible: r, ...o }) {
  const s = kr(), a = ok(t);
  return /* @__PURE__ */ l.jsx(al, {
    mounted: r !== void 0 ? r : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Ix, {
      fixed: !0,
      style: [n, i],
      zIndex: s.zIndex,
      unstyled: s.unstyled,
      onClick: (c) => {
        e?.(c), s.closeOnClickOutside && s.onClose();
      },
      ...o
    })
  });
}
Zg.displayName = "@mantine/core/ModalBaseOverlay";
function sk() {
  const e = kr();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Qg({ className: e, ...t }) {
  const n = sk(), r = kr();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "h2",
    className: gr({ [us.title]: !r.unstyled }, e),
    id: n,
    ...t
  });
}
Qg.displayName = "@mantine/core/ModalBaseTitle";
function ak({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const ik = {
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
var ev = { root: "m_8bffd616" };
const Ln = Gu((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: p, align: f, justify: h, wrap: m, direction: v, attributes: b, ...x } = t, w = _e({
    name: "Flex",
    classes: ev,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), E = Po(), j = yg(), S = Tj({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: p,
      align: f,
      justify: h,
      wrap: m,
      direction: v
    },
    theme: E,
    data: ik
  }), C = Rj(), I = C && S.hasResponsiveStyles ? Ij(S.styles, S.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [S.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Yu, {
    selector: `.${I}`,
    styles: S.styles,
    media: S.media,
    deduplicate: C
  }), /* @__PURE__ */ l.jsx(oe, {
    ...w("root", {
      className: I,
      style: Xu(S.inlineStyles)
    }),
    ...x
  })] });
});
Ln.classes = ev;
Ln.displayName = "@mantine/core/Flex";
function lk(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function ck({ target: e, parent: t, ref: n, displayAfterTransitionEnd: r, onTransitionStart: o, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [p, f] = g.useState(typeof r == "boolean" ? r : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), E = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, S = window.getComputedStyle(e), C = window.getComputedStyle(t), I = Mr(S.borderTopWidth) + Mr(C.borderTopWidth), A = Mr(S.borderLeftWidth) + Mr(C.borderLeftWidth), P = {
      top: (x.top - w.top) / j - I,
      left: (x.left - w.left) / E - A,
      width: x.width / E,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${P.top}px) translateX(${P.left}px)`, n.current.style.width = `${P.width}px`, n.current.style.height = `${P.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), b = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && o && o(), i.current = e, h(), e)
      return v.current = new ResizeObserver(m), v.current.observe(e), t && (b.current = new ResizeObserver(m), b.current.observe(t)), () => {
        v.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (w) => {
        lk(w.target, t) && (m(), f(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), g.useEffect(() => {
    if (n.current && s) {
      const x = (w) => {
        w.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), Gj(() => {
    Sg() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Zj((x) => {
    x.forEach((w) => {
      w.type === "attributes" && w.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: p
  };
}
var tv = { root: "m_96b553a6" };
const nv = qe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), tc = we((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: p, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: v, attributes: b, ref: x, ...w } = t, E = Ku(), j = _e({
    name: "FloatingIndicator",
    classes: tv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: nv,
    stylesCtx: { shouldReduceMotion: E }
  }), S = g.useRef(null), { initialized: C, hidden: I } = ck({
    target: c,
    parent: d,
    ref: S,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: v
  }), A = ut(x, S);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(oe, {
    ref: A,
    mod: [{
      initialized: C,
      hidden: I
    }, f],
    ...j("root"),
    ...w
  });
});
tc.displayName = "@mantine/core/FloatingIndicator";
tc.classes = tv;
tc.varsResolver = nv;
const [dk, tf] = Sr("Accordion component was not found in the tree"), [uk, rv] = Sr("Accordion.Item component was not found in the tree");
var Va = {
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
const nf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: p, disabled: f, mod: h, ...m } = ce("AccordionControl", null, e), { value: v } = rv(), b = tf(), x = b.isItemActive(v), w = typeof b.order == "number", E = `h${b.order}`, j = /* @__PURE__ */ l.jsxs(Gn, {
    ...b.getStyles("control", {
      className: n,
      classNames: t,
      style: r,
      styles: o,
      variant: b.variant
    }),
    unstyled: b.unstyled,
    mod: [
      "accordion-control",
      {
        active: x,
        "chevron-position": b.chevronPosition,
        disabled: f
      },
      h
    ],
    onClick: (S) => {
      c?.(S), b.onChange(v);
    },
    type: "button",
    disabled: f,
    "aria-expanded": x,
    "aria-controls": b.getRegionId(v),
    id: b.getControlId(v),
    onKeyDown: $m({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: b.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: {
          rotate: !b.disableChevronRotation && x,
          position: b.chevronPosition
        },
        ...b.getStyles("chevron", {
          classNames: t,
          styles: o
        }),
        children: a || b.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...b.getStyles("label", {
          classNames: t,
          styles: o
        }),
        children: p
      }),
      i && /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: { "chevron-position": b.chevronPosition },
        ...b.getStyles("icon", {
          classNames: t,
          styles: o
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ l.jsx(E, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: o
    }),
    children: j
  }) : j;
});
nf.displayName = "@mantine/core/AccordionControl";
nf.classes = Va;
const rf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, value: a, mod: i, ...c } = ce("AccordionItem", null, e), d = tf();
  return /* @__PURE__ */ l.jsx(uk, {
    value: { value: a },
    children: /* @__PURE__ */ l.jsx(oe, {
      mod: [{ active: d.isItemActive(a) }, i],
      ...d.getStyles("item", {
        className: n,
        classNames: t,
        styles: o,
        style: r,
        variant: d.variant
      }),
      ...c
    })
  });
});
rf.displayName = "@mantine/core/AccordionItem";
rf.classes = Va;
const of = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ce("AccordionPanel", null, e), { value: p } = rv(), f = tf();
  return /* @__PURE__ */ l.jsx(Cg, {
    ...f.getStyles("panel", {
      className: n,
      classNames: t,
      style: r,
      styles: o
    }),
    expanded: f.isItemActive(p),
    transitionDuration: f.transitionDuration ?? 200,
    role: "region",
    id: f.getRegionId(p),
    "aria-labelledby": f.getControlId(p),
    keepMounted: i ?? f.keepMounted,
    keepMountedMode: c ?? f.keepMountedMode,
    ...d,
    children: /* @__PURE__ */ l.jsx("div", {
      ...f.getStyles("content", {
        classNames: t,
        styles: o
      }),
      children: a
    })
  });
});
of.displayName = "@mantine/core/AccordionPanel";
of.classes = Va;
const fk = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, ov = qe((e, { transitionDuration: t, chevronSize: n, radius: r }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : et(n),
  "--accordion-radius": r === void 0 ? void 0 : Ut(r)
} })), ze = Xr((e) => {
  const t = ce("Accordion", fk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: p, defaultValue: f, onChange: h, id: m, loop: v, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: E, chevronSize: j, order: S, chevron: C, variant: I, radius: A, chevronIconSize: P, attributes: $, keepMounted: R, keepMountedMode: B, ...O } = t, F = jn(m), [D, q] = $t({
    value: p,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), _ = (T) => Array.isArray(D) ? D.includes(T) : T === D, M = (T) => {
    if (!Array.isArray(D) && w && T === D) return;
    const z = Array.isArray(D) ? D.includes(T) ? D.filter((H) => H !== T) : [...D, T] : T === D ? null : T;
    q(z);
  }, N = _e({
    name: "Accordion",
    classes: Va,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: ov
  });
  return /* @__PURE__ */ l.jsx(dk, {
    value: {
      isItemActive: _,
      onChange: M,
      getControlId: cl(`${F}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: cl(`${F}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: C === null ? null : C || /* @__PURE__ */ l.jsx(Dm, { size: P }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: E,
      order: S,
      loop: v,
      getStyles: N,
      variant: I,
      unstyled: a,
      keepMounted: R,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...N("root"),
      id: F,
      ...O,
      variant: I,
      "data-accordion": !0,
      children: c
    })
  });
});
ze.classes = Va;
ze.varsResolver = ov;
ze.displayName = "@mantine/core/Accordion";
ze.Item = rf;
ze.Panel = of;
ze.Control = nf;
ze.Chevron = Dm;
var sv = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const av = qe((e, { radius: t, color: n, variant: r, autoContrast: o }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: r || "light",
    autoContrast: o
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Ut(t),
    "--alert-bg": n || r ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || r ? s.border : void 0
  } };
}), Ha = we((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, radius: c, color: d, title: p, children: f, id: h, icon: m, withCloseButton: v, onClose: b, closeButtonLabel: x, variant: w, autoContrast: E, role: j, attributes: S, ...C } = t, I = _e({
    name: "Alert",
    classes: sv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: S,
    vars: i,
    varsResolver: av
  }), A = jn(h), P = p && `${A}-title` || void 0, $ = `${A}-body`;
  return /* @__PURE__ */ l.jsx(oe, {
    id: A,
    ...I("root", { variant: w }),
    variant: w,
    ...C,
    role: j || "alert",
    "aria-describedby": f ? $ : void 0,
    "aria-labelledby": p ? P : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...I("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...I("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...I("body"),
          children: [p && /* @__PURE__ */ l.jsx("div", {
            ...I("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: P,
              ...I("label"),
              children: p
            })
          }), f && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...I("message"),
            "data-variant": w,
            children: f
          })]
        }),
        v && /* @__PURE__ */ l.jsx(Gl, {
          ...I("closeButton"),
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
Ha.classes = sv;
Ha.varsResolver = av;
Ha.displayName = "@mantine/core/Alert";
function iv(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => iv(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function lv(e) {
  return e ? e.map((t) => iv(t)) : [];
}
function cv(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...cv(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Vt = {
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
const pk = { error: null }, dv = qe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Ct(n, e) : void 0
} })), qa = we((e) => {
  const t = ce("ComboboxChevron", pk, e), { size: n, error: r, style: o, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: p, mod: f, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Vt,
    props: t,
    style: o,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: dv,
    attributes: p,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: "svg",
    ...h,
    ...m("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: r },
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
qa.classes = Vt;
qa.varsResolver = dv;
qa.displayName = "@mantine/core/ComboboxChevron";
const [hk, hn] = Sr("Combobox component was not found in tree");
function uv({ onMouseDown: e, onClick: t, onClear: n, ...r }) {
  return /* @__PURE__ */ l.jsx(vn.ClearButton, {
    tabIndex: -1,
    "aria-hidden": !0,
    ...r,
    onMouseDown: (o) => {
      o.preventDefault(), e?.(o);
    },
    onClick: (o) => {
      n(), t?.(o);
    }
  });
}
uv.displayName = "@mantine/core/ComboboxClearButton";
const sf = we((e) => {
  const { classNames: t, styles: n, className: r, style: o, hidden: s, ...a } = ce("ComboboxDropdown", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(cn.Dropdown, {
    ...a,
    role: "presentation",
    "data-hidden": s || void 0,
    "data-floating-height": i.floatingHeight || void 0,
    ...i.getStyles("dropdown", {
      className: r,
      style: o,
      classNames: t,
      styles: n
    })
  });
});
sf.classes = Vt;
sf.displayName = "@mantine/core/ComboboxDropdown";
const mk = { refProp: "ref" }, fv = we((e) => {
  const { children: t, refProp: n, ref: r } = ce("ComboboxDropdownTarget", mk, e);
  if (hn(), !Mx(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(cn.Target, {
    ref: r,
    refProp: n,
    children: t
  });
});
fv.displayName = "@mantine/core/ComboboxDropdownTarget";
const af = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ComboboxEmpty", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(oe, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: o,
      style: r
    }),
    ...a
  });
});
af.classes = Vt;
af.displayName = "@mantine/core/ComboboxEmpty";
function lf({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: r, withExpandedAttribute: o, targetType: s, autoComplete: a }) {
  const i = hn(), [c, d] = g.useState(null), p = (m) => {
    if (e?.(m), !i.readOnly && n) {
      if (m.nativeEvent.isComposing) return;
      if (m.nativeEvent.code === "ArrowDown" && (m.preventDefault(), i.store.dropdownOpened ? d(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), m.nativeEvent.code === "ArrowUp" && (m.preventDefault(), i.store.dropdownOpened ? d(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), m.nativeEvent.code === "Enter" || m.nativeEvent.code === "NumpadEnter") {
        if (m.nativeEvent.keyCode === 229) return;
        const v = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && v !== -1 ? (m.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (m.preventDefault(), i.store.openDropdown("keyboard"));
      }
      m.key === "Escape" && i.store.closeDropdown("keyboard"), m.nativeEvent.code === "Space" && s === "button" && (m.preventDefault(), i.store.toggleDropdown("keyboard"));
    }
  };
  return {
    ...r ? {
      ...o ? { role: "combobox" } : {},
      "aria-haspopup": "listbox",
      "aria-expanded": o ? !!(i.store.listId && i.store.dropdownOpened) : void 0,
      "aria-controls": i.store.dropdownOpened && i.store.listId ? i.store.listId : void 0,
      "aria-activedescendant": i.store.dropdownOpened && c || void 0,
      autoComplete: a,
      "data-expanded": i.store.dropdownOpened || void 0,
      "data-mantine-stop-propagation": i.store.dropdownOpened || void 0
    } : {},
    onKeyDown: p,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const gk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, pv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: r, withAriaAttributes: o, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxEventsTarget", gk, e), p = Vl(t);
  if (!p) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = hn(), h = lf({
    targetType: a,
    withAriaAttributes: o,
    withKeyboardNavigation: r,
    withExpandedAttribute: s,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: i
  });
  return g.cloneElement(p, {
    ...h,
    ...d,
    [n]: ut(c, f.store.targetRef, $u(p))
  });
});
pv.displayName = "@mantine/core/ComboboxEventsTarget";
const cf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ComboboxFooter", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(oe, {
    ...i.getStyles("footer", {
      className: n,
      classNames: t,
      style: r,
      styles: o
    }),
    ...a,
    onMouseDown: (c) => {
      c.preventDefault();
    }
  });
});
cf.classes = Vt;
cf.displayName = "@mantine/core/ComboboxFooter";
const df = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, label: i, id: c, ...d } = ce("ComboboxGroup", null, e), p = hn(), f = jn(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(oe, {
    role: "group",
    "aria-labelledby": h ? f : void 0,
    ...p.getStyles("group", {
      className: n,
      classNames: t,
      style: r,
      styles: o
    }),
    ...d,
    children: [h && /* @__PURE__ */ l.jsx("div", {
      id: f,
      ...p.getStyles("groupLabel", {
        classNames: t,
        styles: o
      }),
      children: i
    }), a]
  });
});
df.classes = Vt;
df.displayName = "@mantine/core/ComboboxGroup";
const uf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ComboboxHeader", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(oe, {
    ...i.getStyles("header", {
      className: n,
      classNames: t,
      style: r,
      styles: o
    }),
    ...a,
    onMouseDown: (c) => {
      c.preventDefault();
    }
  });
});
uf.classes = Vt;
uf.displayName = "@mantine/core/ComboboxHeader";
function hv({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
hv.displayName = "@mantine/core/ComboboxHiddenInput";
const ff = we((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: r, style: o, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: p, onMouseOver: f, disabled: h, selected: m, mod: v, ...b } = t, x = hn(), w = g.useId(), E = c || w;
  return /* @__PURE__ */ l.jsx(oe, {
    ...x.getStyles("option", {
      className: r,
      classNames: n,
      styles: s,
      style: o
    }),
    ...b,
    id: E,
    mod: [
      "combobox-option",
      {
        "combobox-active": d,
        "combobox-disabled": h,
        "combobox-selected": m
      },
      v
    ],
    role: "option",
    onClick: (j) => {
      h ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), p?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), f?.(j);
    }
  });
});
ff.classes = Vt;
ff.displayName = "@mantine/core/ComboboxOption";
const pf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, id: s, onMouseDown: a, labelledBy: i, ...c } = ce("ComboboxOptions", null, e), d = hn(), p = jn(s);
  return g.useEffect(() => {
    d.store.setListId(p);
  }, [p]), /* @__PURE__ */ l.jsx(oe, {
    ...d.getStyles("options", {
      className: n,
      style: r,
      classNames: t,
      styles: o
    }),
    ...c,
    id: p,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (f) => {
      f.preventDefault(), a?.(f);
    }
  });
});
pf.classes = Vt;
pf.displayName = "@mantine/core/ComboboxOptions";
const vk = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, hf = we((e) => {
  const { classNames: t, styles: n, unstyled: r, vars: o, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: p, ...f } = ce("ComboboxSearch", vk, e), h = hn(), m = h.getStyles("search"), v = lf({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(vn, {
    ref: ut(p, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...v,
    ...f,
    __staticSelector: "Combobox"
  });
});
hf.classes = Vt;
hf.displayName = "@mantine/core/ComboboxSearch";
const yk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, mv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: r, withAriaAttributes: o, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxTarget", yk, e), p = Vl(t);
  if (!p) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = hn(), h = lf({
    targetType: a,
    withAriaAttributes: o,
    withKeyboardNavigation: r,
    withExpandedAttribute: s,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: i
  }), m = g.cloneElement(p, {
    ...h,
    ...d
  });
  return /* @__PURE__ */ l.jsx(cn.Target, {
    refProp: n,
    ref: ut(c, f.store.targetRef),
    children: m
  });
});
mv.displayName = "@mantine/core/ComboboxTarget";
function bk(e, t, n) {
  for (let r = e - 1; r >= 0; r -= 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  if (n) {
    for (let r = t.length - 1; r > -1; r -= 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  }
  return e;
}
function wk(e, t, n) {
  for (let r = e + 1; r < t.length; r += 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  if (n) {
    for (let r = 0; r < t.length; r += 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  }
  return e;
}
function xk(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function mf({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: r, onDropdownOpen: o, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = $t({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), p = g.useRef(-1), f = g.useRef(null), h = g.useRef(null), m = g.useRef(-1), v = g.useRef(-1), b = g.useRef(-1), x = g.useCallback((_ = "unknown") => {
    i || (c(!0), o?.(_));
  }, [
    c,
    o,
    i
  ]), w = g.useCallback((_ = "unknown") => {
    i && (c(!1), r?.(_));
  }, [
    c,
    r,
    i
  ]), E = g.useCallback((_ = "unknown") => {
    i ? w(_) : x(_);
  }, [
    w,
    x,
    i
  ]), j = g.useCallback(() => {
    const _ = Bn(h.current);
    Ai(`#${d.current} [data-combobox-selected]`, _)?.removeAttribute("data-combobox-selected");
  }, []), S = g.useCallback((_) => {
    const M = Bn(h.current), N = Ai(`#${d.current}`, M), T = N ? nr("[data-combobox-option]", N) : null;
    if (!T) return null;
    const z = _ >= T.length ? 0 : _ < 0 ? T.length - 1 : _;
    return p.current = z, T?.[z] && !T[z].hasAttribute("data-combobox-disabled") ? (j(), T[z].setAttribute("data-combobox-selected", "true"), T[z].scrollIntoView({
      block: "nearest",
      behavior: a
    }), T[z].id) : null;
  }, [a, j]), C = g.useCallback(() => {
    const _ = Bn(h.current), M = Ai(`#${d.current} [data-combobox-active]`, _);
    if (M) {
      const N = nr(`#${d.current} [data-combobox-option]`, _).findIndex((T) => T === M);
      return S(N);
    }
    return S(0);
  }, [S]), I = g.useCallback(() => {
    const _ = Bn(h.current), M = nr(`#${d.current} [data-combobox-option]`, _);
    return S(wk(p.current, M, s));
  }, [S, s]), A = g.useCallback(() => {
    const _ = Bn(h.current), M = nr(`#${d.current} [data-combobox-option]`, _);
    return S(bk(p.current, M, s));
  }, [S, s]), P = g.useCallback(() => {
    const _ = Bn(h.current), M = nr(`#${d.current} [data-combobox-option]`, _);
    return S(xk(M));
  }, [S]), $ = g.useCallback((_ = "selected", M) => {
    if (typeof _ == "number") {
      p.current = _;
      const N = Bn(h.current), T = nr(`#${d.current} [data-combobox-option]`, N);
      M?.scrollIntoView && T[_]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const N = Bn(h.current), T = nr(`#${d.current} [data-combobox-option]`, N), z = T.findIndex((H) => H.hasAttribute(`data-combobox-${_}`));
      p.current = z, M?.scrollIntoView && T[z]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = g.useCallback(() => {
    p.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const _ = Bn(h.current);
    nr(`#${d.current} [data-combobox-option]`, _)?.[p.current]?.click();
  }, []), O = g.useCallback((_) => {
    d.current = _;
  }, []), F = g.useCallback(() => {
    m.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), D = g.useCallback(() => {
    v.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = g.useCallback(() => p.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(v.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: E,
    selectedOptionIndex: p.current,
    getSelectedOptionIndex: q,
    selectOption: S,
    selectFirstOption: P,
    selectActiveOption: C,
    selectNextOption: I,
    selectPreviousOption: A,
    resetSelectedOption: R,
    updateSelectedOptionIndex: $,
    listId: d.current,
    setListId: O,
    clickSelectedOption: B,
    searchRef: f,
    focusSearchInput: F,
    targetRef: h,
    focusTarget: D
  };
}
const jk = {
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
}, gv = qe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": il(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : et(n),
    "--combobox-option-fz": il(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), $e = (e) => {
  const t = ce("Combobox", jk, e), { classNames: n, styles: r, unstyled: o, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: p, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: v, attributes: b, floatingHeight: x, middlewares: w, ...E } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: P, availableWidth: $, elements: R, ...B }) => {
        R.floating.style.setProperty("--combobox-floating-max-height", `${P}px`);
        const O = w?.size;
        typeof O == "object" && O.apply ? O.apply({
          availableHeight: P,
          availableWidth: $,
          elements: R,
          ...B
        }) : O && Object.assign(R.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${P}px`
        });
      }
    }
  } : w, S = mf(), C = a || S, I = _e({
    name: m || "Combobox",
    classes: Vt,
    props: t,
    classNames: n,
    styles: r,
    unstyled: o,
    attributes: b,
    vars: i,
    varsResolver: gv
  }), A = () => {
    d?.(), C.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(hk, {
    value: {
      getStyles: I,
      store: C,
      onOptionSubmit: c,
      size: p,
      resetSelectionOnOptionHover: h,
      readOnly: v,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(cn, {
      opened: C.dropdownOpened,
      ...E,
      middlewares: j,
      onChange: (P) => !P && A(),
      withRoles: !1,
      unstyled: o,
      children: s
    })
  });
}, Sk = (e) => e;
$e.extend = Sk;
$e.classes = Vt;
$e.varsResolver = gv;
$e.displayName = "@mantine/core/Combobox";
$e.Target = mv;
$e.Dropdown = sf;
$e.Options = pf;
$e.Option = ff;
$e.Search = hf;
$e.Empty = af;
$e.Chevron = qa;
$e.Footer = cf;
$e.Header = uf;
$e.EventsTarget = pv;
$e.DropdownTarget = fv;
$e.Group = df;
$e.ClearButton = uv;
$e.HiddenInput = hv;
function vv({ children: e, role: t }) {
  const n = g.use(Mj);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const gf = g.createContext(null), kk = { hiddenInputValuesSeparator: "," }, vf = Xr(((e) => {
  const { value: t, defaultValue: n, onChange: r, size: o, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: p, maxSelectedValues: f, disabled: h, ...m } = ce("CheckboxGroup", kk, e), [v, b] = $t({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: r
  }), x = (j) => {
    const S = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const C = v.includes(S);
    !C && f && v.length >= f || b(C ? v.filter((I) => I !== S) : [...v, S]);
  }, w = (j) => {
    if (h) return !0;
    if (!f) return !1;
    const S = v.includes(j), C = v.length >= f;
    return !S && C;
  }, E = v.join(d);
  return /* @__PURE__ */ l.jsx(gf, {
    value: {
      value: v,
      onChange: x,
      size: o,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(vn.Wrapper, {
      size: o,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(vv, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: E,
        ...p
      })]
    })
  });
}));
vf.classes = vn.Wrapper.classes;
vf.displayName = "@mantine/core/CheckboxGroup";
var yv = { card: "m_26775b0a" };
const bv = g.createContext(null), Ck = { withBorder: !0 }, wv = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), nc = we((e) => {
  const t = ce("CheckboxCard", Ck, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, defaultChecked: m, onChange: v, indeterminate: b, attributes: x, ...w } = t, E = _e({
    name: "CheckboxCard",
    classes: yv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: wv,
    rootSelector: "card"
  }), j = g.use(gf), S = typeof c == "boolean" ? c : j ? j.value.includes(f || "") : void 0, [C, I] = $t({
    value: S,
    defaultValue: m,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(bv, {
    value: {
      checked: C,
      indeterminate: b
    },
    children: /* @__PURE__ */ l.jsx(Gn, {
      mod: [{
        "with-border": p,
        checked: C,
        indeterminate: b
      }, d],
      ...E("card"),
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : C,
      onClick: (A) => {
        h?.(A), j?.onChange(f || ""), I(!C);
      }
    })
  });
});
nc.displayName = "@mantine/core/CheckboxCard";
nc.classes = yv;
nc.varsResolver = wv;
var xv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Ek = {
  icon: Om,
  variant: "filled",
  radius: "sm"
}, jv = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Yl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(r, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : Ct(n, e),
    "--checkbox-icon-color": o ? Ct(o, e) : Ba(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), rc = we((e) => {
  const t = ce("CheckboxIndicator", Ek, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: p, color: f, iconColor: h, autoContrast: m, checked: v, mod: b, variant: x, disabled: w, attributes: E, ...j } = t, S = _e({
    name: "CheckboxIndicator",
    classes: xv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: E,
    vars: i,
    varsResolver: jv,
    rootSelector: "indicator"
  }), C = g.use(bv), I = typeof d == "boolean" ? d : C?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : C?.checked || C?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...S("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: w
    }, b],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: I,
      ...S("icon")
    })
  });
});
rc.displayName = "@mantine/core/CheckboxIndicator";
rc.classes = xv;
rc.varsResolver = jv;
var Sv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Nk = Sv;
function yf({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: r, styles: o, unstyled: s, children: a, label: i, description: c, id: d, disabled: p, error: f, size: h, labelPosition: m = "left", bodyElement: v = "div", labelElement: b = "label", variant: x, style: w, vars: E, mod: j, attributes: S, ...C }) {
  const I = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Sv,
    classNames: r,
    styles: o,
    unstyled: s,
    attributes: S
  }), A = c ? `${d}-description` : void 0, P = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(oe, {
    ...I("root"),
    __vars: {
      "--label-fz": il(h),
      "--label-lh": We(h, "label-lh")
    },
    mod: [{ "label-position": m }, j],
    variant: x,
    size: h,
    ...C,
    children: /* @__PURE__ */ l.jsxs(oe, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...I("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...I("labelWrapper"),
        "data-disabled": p || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(oe, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...I("label"),
            "data-disabled": p || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(vn.Description, {
            id: A,
            size: h,
            __inheritStyles: !1,
            ...I("description"),
            children: c
          }),
          f && typeof f != "boolean" && /* @__PURE__ */ l.jsx(vn.Error, {
            id: P,
            size: h,
            __inheritStyles: !1,
            ...I("error"),
            children: f
          })
        ]
      })]
    })
  });
}
yf.displayName = "@mantine/core/InlineInput";
var kv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Pk = {
  labelPosition: "right",
  icon: Om,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Cv = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Yl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(r, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : Ct(n, e),
    "--checkbox-icon-color": o ? Ct(o, e) : Ba(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), zn = we((e) => {
  const t = ce("Checkbox", Pk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, label: d, id: p, size: f, radius: h, wrapperProps: m, checked: v, labelPosition: b, description: x, error: w, disabled: E, variant: j, indeterminate: S, icon: C, rootRef: I, iconColor: A, onChange: P, autoContrast: $, mod: R, attributes: B, readOnly: O, onClick: F, withErrorStyles: D, ref: q, ..._ } = t, M = g.useRef(null), N = g.use(gf), T = f || N?.size, z = _e({
    name: "Checkbox",
    props: t,
    classes: kv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Cv
  }), { styleProps: H, rest: L } = bg(_), V = jn(p), W = [
    x ? `${V}-description` : void 0,
    w && typeof w != "boolean" ? `${V}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(L.value) ?? v,
    onChange: (pe) => {
      O || (N?.onChange(pe), P?.(pe));
    }
  }, ee = N?.isDisabled?.(L.value) ?? !1, ue = E || ee;
  return g.useEffect(() => {
    M.current && (M.current.indeterminate = S || !1, S ? M.current.setAttribute("data-indeterminate", "true") : M.current.removeAttribute("data-indeterminate"));
  }, [S]), /* @__PURE__ */ l.jsx(yf, {
    ...z("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: V,
    size: T,
    labelPosition: b,
    label: d,
    description: x,
    error: w,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || v || void 0,
    variant: j,
    ref: I,
    mod: R,
    attributes: B,
    inert: L.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...z("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ l.jsx(oe, {
        component: "input",
        id: V,
        ref: ut(M, q),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...z("input", {
          focusable: !0,
          variant: j
        }),
        ...L,
        ...Q,
        "aria-describedby": W,
        disabled: ue,
        inert: L.inert,
        type: "checkbox",
        onClick: (pe) => {
          O && Q.checked === void 0 && pe.preventDefault(), F?.(pe);
        }
      }), /* @__PURE__ */ l.jsx(C, {
        indeterminate: S,
        ...z("icon")
      })]
    })
  });
});
zn.classes = {
  ...kv,
  ...Nk
};
zn.varsResolver = Cv;
zn.displayName = "@mantine/core/Checkbox";
zn.Group = vf;
zn.Indicator = rc;
zn.Card = nc;
function pa(e) {
  return "group" in e;
}
function Ev({ options: e, search: t, limit: n }) {
  const r = t.trim().toLowerCase(), o = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (o.length === n) return o;
    pa(a) && o.push({
      group: a.group,
      items: Ev({
        options: a.items,
        search: t,
        limit: n - o.length
      })
    }), pa(a) || a.label.toLowerCase().includes(r) && o.push(a);
  }
  return o;
}
function Tk(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Nv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (pa(n)) Nv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Rk(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Pv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: r, checkIconPosition: o, unstyled: s, renderOption: a }) {
  if (!pa(e)) {
    const c = Rk(r, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(zm, { className: Vt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Vt.optionsDropdownCheckPlaceholder }) : null), p = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      o === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      o === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx($e.Option, {
      value: e.value,
      disabled: e.disabled,
      className: gr({ [Vt.optionsDropdownOption]: !s }),
      "data-reverse": o === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : p
    });
  }
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Pv, {
    data: c,
    value: r,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: o,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx($e.Group, {
    label: e.group,
    children: i
  });
}
function Ik({ data: e, hidden: t, hiddenWhenEmpty: n, filter: r, search: o, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: p = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: v, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: E, "aria-label": j }) {
  const S = hn();
  Nv(e);
  const C = typeof o == "string" ? (r || Ev)({
    options: e,
    search: d ? o : "",
    limit: s ?? 1 / 0
  }) : e, I = Tk(C), A = C.map((P, $) => /* @__PURE__ */ l.jsx(Pv, {
    data: P,
    withCheckIcon: p,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: b,
    renderOption: w
  }, pa(P) ? `group-${typeof P.group == "string" ? P.group : $}` : `${P.value}`));
  return /* @__PURE__ */ l.jsx($e.Dropdown, {
    hidden: t || n && I,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs($e.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(Zn.Autosize, {
        mah: (i ?? S.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...E,
        children: A
      }) : A, I && v && /* @__PURE__ */ l.jsx($e.Empty, { children: v })]
    })
  });
}
var Tv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const Rv = qe((e, { radius: t, color: n, gradient: r, variant: o, size: s, autoContrast: a, circle: i }) => {
  const c = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    gradient: r,
    variant: o || "filled",
    autoContrast: a
  });
  return { root: {
    "--badge-height": We(s, "badge-height"),
    "--badge-padding-x": We(s, "badge-padding-x"),
    "--badge-fz": We(s, "badge-fz"),
    "--badge-radius": i || t === void 0 ? void 0 : Ut(t),
    "--badge-bg": n || o ? c.background : void 0,
    "--badge-color": n || o ? c.color : void 0,
    "--badge-bd": n || o ? c.border : void 0,
    "--badge-dot-color": o === "dot" ? Ct(n, e) : void 0
  } };
}), oc = Gu((e) => {
  const t = ce("Badge", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: p, leftSection: f, rightSection: h, children: m, variant: v, fullWidth: b, autoContrast: x, circle: w, mod: E, attributes: j, ...S } = t, C = _e({
    name: "Badge",
    props: t,
    classes: Tv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Rv
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    variant: v,
    mod: [{
      block: b,
      circle: w,
      "with-right-section": !!h,
      "with-left-section": !!f
    }, E],
    ...C("root", { variant: v }),
    ...S,
    children: [
      f && /* @__PURE__ */ l.jsx("span", {
        ...C("section"),
        "data-position": "left",
        children: f
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...C("label"),
        children: m
      }),
      h && /* @__PURE__ */ l.jsx("span", {
        ...C("section"),
        "data-position": "right",
        children: h
      })
    ]
  });
});
oc.classes = Tv;
oc.varsResolver = Rv;
oc.displayName = "@mantine/core/Badge";
function Mk(e) {
  const t = e.currentTarget;
  return Bn(t).activeElement !== t;
}
var Iv = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Yp = { withShadow: !0 }, Mv = qe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ut(t),
  "--cs-size": et(n)
} })), To = Gu((e) => {
  const t = ce("ColorSwatch", Yp, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: p, children: f, attributes: h, ...m } = ce("ColorSwatch", Yp, t), v = _e({
    name: "ColorSwatch",
    props: t,
    classes: Iv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Mv
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    ...v("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...v("alphaOverlay") }),
      p && /* @__PURE__ */ l.jsx("span", { ...v("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...v("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...v("childrenOverlay"),
        children: f
      })
    ]
  });
});
To.classes = Iv;
To.varsResolver = Mv;
To.displayName = "@mantine/core/ColorSwatch";
function gn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function Ak({ h: e, s: t, l: n, a: r }) {
  const o = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: o > 0 ? 2 * o / (n + o) * 100 : 0,
    v: n + o,
    a: r
  };
}
const Lk = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function $k(e, t = "deg") {
  return Number(e) * (Lk[t] || 1);
}
const Dk = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Xp(e) {
  const t = Dk.exec(e);
  return t ? Ak({
    h: $k(t[1], t[2]),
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
function _d({ r: e, g: t, b: n, a: r }) {
  const o = Math.max(e, t, n), s = o - Math.min(e, t, n), a = s ? o === e ? (t - n) / s : o === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: gn(60 * (a < 0 ? a + 6 : a), 3),
    s: gn(o ? s / o * 100 : 0, 3),
    v: gn(o / 255 * 100, 3),
    a: r
  };
}
function Bd(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? _d({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : _d({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function Ok(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => gn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Bd(s),
      a
    };
  }
  const r = t.slice(0, 6), o = n(t.slice(6, 8));
  return {
    ...Bd(r),
    a: o
  };
}
const zk = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Jp(e) {
  const t = zk.exec(e);
  return t ? _d({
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
const Av = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Fk = {
  hex: Bd,
  hexa: Ok,
  rgb: Jp,
  rgba: Jp,
  hsl: Xp,
  hsla: Xp
};
function ea(e) {
  for (const [, t] of Object.entries(Av)) if (t.test(e)) return !0;
  return !1;
}
function oo(e) {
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
  for (const [n, r] of Object.entries(Av)) if (r.test(t)) return Fk[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const sc = g.createContext(null);
function bf({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
bf.displayName = "@mantine/core/ColorPickerThumb";
var ac = {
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
const As = we((e) => {
  const t = ce("ColorSlider", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: p, round: f, size: h = "md", focusable: m = !0, value: v, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: E, __staticSelector: j = "ColorPicker", attributes: S, ref: C, ...I } = t, A = _e({
    name: j,
    classes: ac,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: S,
    rootSelector: "slider"
  }), P = g.use(sc)?.getStyles || A, $ = Po(), [R, B] = g.useState({
    y: 0,
    x: v / p
  }), O = g.useRef(R), F = (N) => f ? Math.round(N * p) : N * p, { ref: D } = jg(({ x: N, y: T }) => {
    O.current = {
      x: N,
      y: T
    }, c?.(F(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = O.current;
      d?.(F(N)), E?.();
    },
    onScrubStart: w
  });
  ds(() => {
    B({
      y: 0,
      x: v / p
    });
  }, [v]);
  const q = (N, T) => {
    N.preventDefault();
    const z = xg(T);
    c?.(F(z.x)), d?.(F(z.x));
  }, _ = (N) => {
    switch (N.key) {
      case "ArrowRight":
        q(N, {
          x: R.x + 0.05,
          y: R.y
        });
        break;
      case "ArrowLeft":
        q(N, {
          x: R.x - 0.05,
          y: R.y
        });
    }
  }, M = b.map((N, T) => /* @__PURE__ */ g.createElement("div", {
    ...P("sliderOverlay"),
    style: N,
    key: T
  }));
  return /* @__PURE__ */ l.jsxs(oe, {
    ...I,
    ref: ut(D, C),
    ...P("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": p,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: _,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [M, /* @__PURE__ */ l.jsx(bf, {
      position: R,
      ...P("thumb", { style: {
        top: et(1),
        background: x
      } })
    })]
  });
});
As.displayName = "@mantine/core/ColorSlider";
As.classes = ac;
const _k = { __staticSelector: "AlphaSlider" }, wf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: r, color: o, ...s } = ce("AlphaSlider", _k, e);
  return /* @__PURE__ */ l.jsx(As, {
    ...s,
    value: t,
    onChange: (a) => n?.(gn(a, 2)),
    onChangeEnd: (a) => r?.(gn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${et(8)} ${et(8)}`,
        backgroundPosition: `0 0, 0 ${et(4)}, ${et(4)} ${et(-4)}, ${et(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${o})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${et(1)} inset, rgb(0, 0, 0, .15) 0 0 ${et(4)} inset` }
    ]
  });
});
wf.displayName = "@mantine/core/AlphaSlider";
wf.classes = As.classes;
function Lv({ h: e, s: t, v: n, a: r }) {
  const o = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(o), c = a * (1 - s), d = a * (1 - (o - i) * s), p = a * (1 - (1 - o + i) * s), f = i % 6;
  return {
    r: gn([
      a,
      d,
      c,
      c,
      p,
      a
    ][f] * 255),
    g: gn([
      p,
      a,
      a,
      d,
      c,
      c
    ][f] * 255),
    b: gn([
      c,
      c,
      p,
      a,
      a,
      d
    ][f] * 255),
    a: gn(r, 2)
  };
}
function Zp(e, t) {
  const { r: n, g: r, b: o, a: s } = Lv(e);
  return t ? `rgba(${n}, ${r}, ${o}, ${gn(s, 2)})` : `rgb(${n}, ${r}, ${o})`;
}
function Qp({ h: e, s: t, v: n, a: r }, o) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return o ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${gn(r, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Di(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function $v(e) {
  const { r: t, g: n, b: r } = Lv(e);
  return `#${Di(t)}${Di(n)}${Di(r)}`;
}
function Bk(e) {
  const t = Math.round(e.a * 255);
  return `${$v(e)}${Di(t)}`;
}
const ed = {
  hex: $v,
  hexa: (e) => Bk(e),
  rgb: (e) => Zp(e, !1),
  rgba: (e) => Zp(e, !0),
  hsl: (e) => Qp(e, !1),
  hsla: (e) => Qp(e, !0)
};
function Nn(e, t) {
  return t ? e in ed ? ed[e](t) : ed.hex(t) : "#000000";
}
const Vk = { __staticSelector: "HueSlider" }, xf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: r, color: o, ...s } = ce("HueSlider", Vk, e);
  return /* @__PURE__ */ l.jsx(As, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: r,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${et(1)} inset, rgb(0, 0, 0, .15) 0 0 ${et(4)} inset` }]
  });
});
xf.displayName = "@mantine/core/HueSlider";
xf.classes = As.classes;
function Dv({ className: e, onChange: t, onChangeEnd: n, value: r, saturationLabel: o, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...p }) {
  const { getStyles: f } = g.use(sc), [h, m] = g.useState({
    x: r.s / 100,
    y: 1 - r.v / 100
  }), v = g.useRef(h), { ref: b } = jg(({ x: E, y: j }) => {
    v.current = {
      x: E,
      y: j
    }, t({
      s: Math.round(E * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: E, y: j } = v.current;
      n({
        s: Math.round(E * 100),
        v: Math.round((1 - j) * 100)
      }), d?.();
    },
    onScrubStart: c
  });
  g.useEffect(() => {
    m({
      x: r.s / 100,
      y: 1 - r.v / 100
    });
  }, [r.s, r.v]);
  const x = (E, j) => {
    E.preventDefault();
    const S = xg(j);
    t({
      s: Math.round(S.x * 100),
      v: Math.round((1 - S.y) * 100)
    }), n({
      s: Math.round(S.x * 100),
      v: Math.round((1 - S.y) * 100)
    });
  }, w = (E) => {
    switch (E.key) {
      case "ArrowUp":
        x(E, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        x(E, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        x(E, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        x(E, {
          x: h.x - 0.05,
          y: h.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(oe, {
    ...f("saturation"),
    ref: b,
    ...p,
    role: "slider",
    "aria-label": o,
    "aria-valuenow": h.x,
    "aria-valuetext": Nn("rgba", r),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundColor: `hsl(${r.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(bf, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Dv.displayName = "@mantine/core/Saturation";
function Ov({ className: e, datatype: t, setValue: n, onChangeEnd: r, size: o, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const p = g.use(sc), f = a.map((h, m) => /* @__PURE__ */ g.createElement(To, {
    ...p.getStyles("swatch"),
    unstyled: p.unstyled,
    component: "button",
    type: "button",
    color: h,
    key: m,
    radius: "sm",
    onClick: () => {
      n(h), r?.(h);
    },
    "aria-label": h,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === h && /* @__PURE__ */ l.jsx(zm, {
    size: "35%",
    color: Aj(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(oe, {
    ...p.getStyles("swatches"),
    ...d,
    children: f
  });
}
Ov.displayName = "@mantine/core/Swatches";
const Hk = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, zv = qe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": We(t, "cp-preview-size"),
  "--cp-width": We(t, "cp-width"),
  "--cp-body-spacing": ln(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": We(t, "cp-thumb-size"),
  "--cp-saturation-height": We(t, "cp-saturation-height")
} })), ic = we((e) => {
  const t = ce("ColorPicker", Hk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: p, onChange: f, onChangeEnd: h, withPicker: m, size: v, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: E, swatches: j, swatchesPerRow: S, fullWidth: C, onColorSwatchClick: I, __staticSelector: A, mod: P, attributes: $, name: R, hiddenInputProps: B, ...O } = t, F = _e({
    name: A,
    props: t,
    classes: ac,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: zv
  }), D = g.useRef(c || "hex"), q = g.useRef(""), _ = g.useRef(-1), M = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [T, z, H] = $t({
    value: d,
    defaultValue: p,
    finalValue: "#FFFFFF",
    onChange: f
  }), [L, V] = g.useState(oo(T)), W = () => {
    window.clearTimeout(_.current), M.current = !0;
  }, Q = () => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      M.current = !1;
    }, 200);
  }, ee = (ue) => {
    V((pe) => {
      const Le = {
        ...pe,
        ...ue
      };
      return q.current = Nn(D.current, Le), Le;
    }), z(q.current);
  };
  return ds(() => {
    typeof d == "string" && ea(d) && !M.current && V(oo(d));
  }, [d]), ds(() => {
    D.current = c || "hex", z(Nn(D.current, L));
  }, [c]), /* @__PURE__ */ l.jsx(sc, {
    value: {
      getStyles: F,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...F("wrapper"),
      size: v,
      mod: [{ "full-width": C }, P],
      ...O,
      children: [
        R && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: R,
          value: T,
          ...B
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Dv, {
          value: L,
          onChange: ee,
          onChangeEnd: ({ s: ue, v: pe }) => h?.(Nn(D.current, {
            ...L,
            s: ue,
            v: pe
          })),
          color: T,
          size: v,
          focusable: E,
          saturationLabel: b,
          onScrubStart: W,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ...F("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ...F("sliders"),
            children: [/* @__PURE__ */ l.jsx(xf, {
              value: L.h,
              onChange: (ue) => ee({ h: ue }),
              onChangeEnd: (ue) => h?.(Nn(D.current, {
                ...L,
                h: ue
              })),
              size: v,
              focusable: E,
              "aria-label": x,
              onScrubStart: W,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(wf, {
              value: L.a,
              onChange: (ue) => ee({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(Nn(D.current, {
                  ...L,
                  a: ue
                }));
              },
              size: v,
              color: Nn("hex", L),
              focusable: E,
              "aria-label": w,
              onScrubStart: W,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(To, {
            color: T,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ...F("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Ov, {
          data: j,
          swatchesPerRow: S,
          focusable: E,
          setValue: z,
          value: T,
          onChangeEnd: (ue) => {
            const pe = Nn(c, oo(ue));
            I?.(pe), h?.(pe), H || V(oo(ue));
          }
        })
      ]
    })
  });
});
ic.classes = ac;
ic.varsResolver = zv;
ic.displayName = "@mantine/core/ColorPicker";
function qk({ style: e, ...t }) {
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
var eh = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const th = {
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
}, Fv = qe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": We(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": We(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": We(t, "ci-preview-size") }
})), Wa = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], th, e), { classNames: n, styles: r, unstyled: o, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: p, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: v, onChange: b, onChangeEnd: x, onClick: w, onFocus: E, onBlur: j, inputProps: S, format: C = "hex", wrapperProps: I, readOnly: A, withPicker: P, swatches: $, disabled: R, leftSection: B, rightSection: O, swatchesPerRow: F, fullWidth: D, ...q } = $j("ColorInput", th, e), _ = _e({
    name: "ColorInput",
    props: t,
    classes: eh,
    classNames: n,
    styles: r,
    unstyled: o,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Fv
  }), { resolvedClassNames: M, resolvedStyles: N } = Xl({
    classNames: n,
    styles: r,
    props: t
  }), [T, z] = g.useState(!1), [H, L] = g.useState(""), [V, W] = $t({
    value: m,
    defaultValue: v,
    finalValue: "",
    onChange: b
  }), { supported: Q, open: ee } = Xj(), ue = /* @__PURE__ */ l.jsx(An, {
    ...h,
    ..._("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: o,
    onClick: () => ee().then((X) => {
      if (X?.sRGBHex) {
        const ae = Nn(C, oo(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: p || /* @__PURE__ */ l.jsx(qk, { ..._("eyeDropperIcon") })
  }), pe = (X) => {
    E?.(X), z(!0);
  }, Le = (X) => {
    a && W(H), j?.(X), z(!1);
  }, se = (X) => {
    w?.(X), z(!0);
  };
  return g.useEffect(() => {
    (ea(V) || V.trim() === "") && L(V);
  }, [V]), ds(() => {
    ea(V) && W(Nn(C, oo(V)));
  }, [C]), /* @__PURE__ */ l.jsx(vn.Wrapper, {
    ...I,
    classNames: M,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(cn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: T,
      width: D ? "target" : void 0,
      ...i,
      classNames: M,
      styles: N,
      unstyled: o,
      withRoles: !1,
      disabled: A || P === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(cn.Target, { children: /* @__PURE__ */ l.jsx(vn, {
        autoComplete: "off",
        ...q,
        ...S,
        classNames: M,
        styles: N,
        disabled: R,
        __staticSelector: "ColorInput",
        onFocus: pe,
        onBlur: Le,
        onClick: se,
        spellCheck: !1,
        value: V,
        onChange: (X) => {
          const ae = X.currentTarget.value;
          W(ae), ea(ae) && x?.(Nn(C, oo(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(To, {
          color: ea(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ..._("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: o,
        rightSection: O || (d && !R && !A && Q ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(cn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: eh.dropdown,
        children: /* @__PURE__ */ l.jsx(ic, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: W,
          onChangeEnd: x,
          format: C,
          swatches: $,
          swatchesPerRow: F,
          withPicker: P,
          size: S.size,
          focusable: !1,
          unstyled: o,
          styles: N,
          classNames: M,
          onColorSwatchClick: () => f && z(!1),
          attributes: I.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
Wa.classes = pn.classes;
Wa.varsResolver = Fv;
Wa.displayName = "@mantine/core/ColorInput";
var _v = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Wk = { orientation: "horizontal" }, Bv = qe((e, { color: t, variant: n, size: r }) => ({ root: {
  "--divider-color": t ? Ct(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(r, "divider-size")
} })), lc = we((e) => {
  const t = ce("Divider", Wk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: p, labelPosition: f, mod: h, attributes: m, ...v } = t, b = _e({
    name: "Divider",
    classes: _v,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Bv
  });
  return /* @__PURE__ */ l.jsx(oe, {
    mod: [{
      orientation: d,
      withLabel: !!p
    }, h],
    role: "separator",
    ...b("root"),
    ...v,
    children: p && /* @__PURE__ */ l.jsx(oe, {
      component: "span",
      mod: { position: f },
      ...b("label"),
      children: p
    })
  });
});
lc.classes = _v;
lc.varsResolver = Bv;
lc.displayName = "@mantine/core/Divider";
const Vv = Xr((e) => {
  const { onChange: t, children: n, multiple: r, accept: o, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: p, ref: f, ...h } = ce("FileButton", null, e), m = g.useRef(null), v = () => {
    !c && m.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(r ? [] : null);
    t(r ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Fm(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: o,
    multiple: r,
    onChange: b,
    ref: ut(f, m),
    name: s,
    form: a,
    capture: d,
    ...p
  }), n({
    onClick: v,
    ...h
  })] });
});
Vv.displayName = "@mantine/core/FileButton";
const Uk = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Kk = {
  valueComponent: Uk,
  size: "sm"
}, cc = Xr((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Kk, e), { unstyled: n, vars: r, onChange: o, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: p, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: v, readOnly: b, capture: x, fileInputProps: w, rightSection: E, size: j, placeholder: S, component: C, resetRef: I, classNames: A, styles: P, attributes: $, ...R } = t, B = g.useRef(null), { resolvedClassNames: O, resolvedStyles: F } = Xl({
    classNames: A,
    styles: P,
    props: t
  }), [D, q] = $t({
    value: s,
    defaultValue: a,
    onChange: o,
    finalValue: i ? [] : null
  }), _ = Array.isArray(D) ? D.length !== 0 : D !== null, M = /* @__PURE__ */ l.jsx(Gl, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = h && _ && !b;
  return g.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Vv, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: p,
    resetRef: ut(B, I),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (T) => /* @__PURE__ */ l.jsx(pn, {
      component: C || "button",
      rightSection: E,
      __clearSection: M,
      __clearable: N,
      __clearSectionMode: m,
      ...T,
      ...R,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: A,
      styles: P,
      attributes: $,
      children: _ ? /* @__PURE__ */ l.jsx(f, { value: D }) : /* @__PURE__ */ l.jsx(vn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: O,
        styles: F,
        attributes: $,
        children: S
      })
    })
  });
});
cc.classes = pn.classes;
cc.displayName = "@mantine/core/FileInput";
const Gk = [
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
], nh = {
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
function rh(e) {
  Object.keys(nh).forEach((t) => {
    e.style.setProperty(t, nh[t], "important");
  });
}
function Yk(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const r of Gk) n[r] = t[r];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let xt = null;
function Xk(e, t, n = 1, r = 1 / 0) {
  xt || (xt = document.createElement("textarea"), xt.setAttribute("tabindex", "-1"), xt.setAttribute("aria-hidden", "true"), xt.setAttribute("aria-label", "autosize measurement"), rh(xt)), xt.parentNode === null && document.body.appendChild(xt);
  const { paddingSize: o, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    xt.style[h] = a[h];
  }), rh(xt), xt.value = t;
  let c = i === "border-box" ? xt.scrollHeight + s : xt.scrollHeight - o;
  xt.value = t, c = i === "border-box" ? xt.scrollHeight + s : xt.scrollHeight - o, xt.value = "x";
  const d = xt.scrollHeight - o;
  let p = d * n;
  i === "border-box" && (p = p + o + s), c = Math.max(p, c);
  let f = d * r;
  return i === "border-box" && (f = f + o + s), c = Math.min(f, c), [c, d];
}
function Jk({ maxRows: e, minRows: t, onChange: n, ref: r, ...o }) {
  const s = o.value !== void 0, a = g.useRef(null), i = ut(a, r), c = g.useRef(0), d = g.useRef(0), p = () => {
    const m = a.current;
    if (!m) return;
    const v = Yk(m);
    if (!v) return;
    const [b] = Xk(v, m.value || m.placeholder || "x", t, e);
    c.current !== b && (c.current = b, m.style.setProperty("height", `${b}px`, "important"));
  }, f = g.useEffectEvent(p), h = (m) => {
    s || p(), n?.(m);
  };
  return g.useLayoutEffect(p), g.useEffect(() => {
    const m = () => p();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), g.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    d.current = m.offsetWidth;
    let v = 0;
    const b = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(v), v = requestAnimationFrame(f));
    });
    return b.observe(m), () => {
      cancelAnimationFrame(v), b.disconnect();
    };
  }, []), g.useEffect(() => {
    const m = () => p();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), g.useEffect(() => {
    const m = (v) => {
      if (a.current?.form === v.target && !s) {
        const b = a.current.value;
        requestAnimationFrame(() => {
          a.current && b !== a.current.value && p();
        });
      }
    };
    return document.body.addEventListener("reset", m), () => document.body.removeEventListener("reset", m);
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...o,
    onChange: h,
    ref: i
  });
}
const go = we((e) => {
  const { autosize: t, maxRows: n, minRows: r, __staticSelector: o, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Sg() !== "test", p = d ? {
    maxRows: n,
    minRows: r
  } : {};
  return /* @__PURE__ */ l.jsx(pn, {
    component: d ? Jk : "textarea",
    ...c,
    __staticSelector: o || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...p
  });
});
go.classes = pn.classes;
go.displayName = "@mantine/core/Textarea";
const [Zk, Ls] = Sr("Modal component was not found in tree");
var Cr = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const dc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalBody", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Gg, {
    ...i.getStyles("body", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
dc.classes = Cr;
dc.displayName = "@mantine/core/ModalBody";
const uc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalCloseButton", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Yg, {
    ...i.getStyles("close", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
uc.classes = Cr;
uc.displayName = "@mantine/core/ModalCloseButton";
const fc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, __hidden: i, ...c } = ce("ModalContent", null, e), d = Ls(), p = d.scrollAreaComponent || ak;
  return /* @__PURE__ */ l.jsx(Xg, {
    ...d.getStyles("content", {
      className: n,
      style: r,
      styles: o,
      classNames: t
    }),
    innerProps: d.getStyles("inner", {
      className: n,
      style: r,
      styles: o,
      classNames: t
    }),
    "data-full-screen": d.fullScreen || void 0,
    "data-modal-content": !0,
    "data-hidden": i || void 0,
    ...c,
    children: /* @__PURE__ */ l.jsx(p, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${et(d.yOffset)} * 2))` },
      children: a
    })
  });
});
fc.classes = Cr;
fc.displayName = "@mantine/core/ModalContent";
const pc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalHeader", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Jg, {
    ...i.getStyles("header", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
pc.classes = Cr;
pc.displayName = "@mantine/core/ModalHeader";
const hc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalOverlay", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Zg, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
hc.classes = Cr;
hc.displayName = "@mantine/core/ModalOverlay";
const Qk = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Co("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Hv = qe((e, { radius: t, size: n, yOffset: r, xOffset: o }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ut(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": et(r),
  "--modal-x-offset": et(o)
} })), Ua = we((e) => {
  const t = ce("ModalRoot", Qk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: p, fullScreen: f, centered: h, xOffset: m, __staticSelector: v, attributes: b, ...x } = t, w = _e({
    name: v,
    classes: Cr,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Hv
  });
  return /* @__PURE__ */ l.jsx(Zk, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: f
    },
    children: /* @__PURE__ */ l.jsx(Kg, {
      ...w("root"),
      "data-full-screen": f || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Zn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ua.classes = Cr;
Ua.varsResolver = Hv;
Ua.displayName = "@mantine/core/ModalRoot";
const qv = g.createContext(null);
function Wv({ children: e }) {
  const [t, n] = g.useState([]), [r, o] = g.useState(Co("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(qv, {
    value: {
      stack: t,
      addModal: (a, i) => {
        n((c) => [.../* @__PURE__ */ new Set([...c, a])]), o((c) => typeof i == "number" && typeof c == "number" ? Math.max(c, i) : c);
      },
      removeModal: (a) => n((i) => i.filter((c) => c !== a)),
      getZIndex: (a) => `calc(${r} + ${t.indexOf(a)} + 1)`,
      currentId: t[t.length - 1],
      maxZIndex: r,
      handledEscapeEvents: s
    },
    children: e
  });
}
Wv.displayName = "@mantine/core/ModalStack";
const mc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalTitle", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Qg, {
    ...i.getStyles("title", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
mc.classes = Cr;
mc.displayName = "@mantine/core/ModalTitle";
const eC = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Co("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ft = we((e) => {
  const { title: t, withOverlay: n, overlayProps: r, withCloseButton: o, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: p, ...f } = ce("Modal", eC, e), h = g.use(qv), m = !!t || o, v = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return g.useEffect(() => {
    h && d && (c ? h.addModal(d, p || Co("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    p
  ]), /* @__PURE__ */ l.jsxs(Ua, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : p,
    ...f,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(hc, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...r
    }), /* @__PURE__ */ l.jsxs(fc, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(pc, { children: [t && /* @__PURE__ */ l.jsx(mc, { children: t }), o && /* @__PURE__ */ l.jsx(uc, { ...s })] }), /* @__PURE__ */ l.jsx(dc, { children: a })]
    })]
  });
});
ft.classes = Cr;
ft.displayName = "@mantine/core/Modal";
ft.Root = Ua;
ft.Overlay = hc;
ft.Content = fc;
ft.Body = dc;
ft.Header = pc;
ft.Title = mc;
ft.CloseButton = uc;
ft.Stack = Wv;
function tC(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const r = Object.values(e).filter((o) => !o.disabled && o.label.trim().toLowerCase() === n);
  return r.length === 1 ? r[0] : void 0;
}
function nC(e) {
  return "group" in e;
}
function jf({ data: e }) {
  if (nC(e)) {
    const o = e.items.map((s) => /* @__PURE__ */ l.jsx(jf, { data: s }, s.value));
    return /* @__PURE__ */ l.jsx("optgroup", {
      label: e.group,
      children: o
    });
  }
  const { value: t, label: n, ...r } = e;
  return /* @__PURE__ */ l.jsx("option", {
    value: e.value,
    ...r,
    children: e.label
  });
}
jf.displayName = "@mantine/core/NativeSelectOption";
const rC = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Wr = we((e) => {
  const { data: t, children: n, size: r, error: o, rightSection: s, unstyled: a, ...i } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], rC, e), c = lv(t).map((d, p) => /* @__PURE__ */ l.jsx(jf, { data: d }, p));
  return /* @__PURE__ */ l.jsx(pn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: r,
    pointer: !0,
    error: o,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(qa, {
      size: r,
      error: o,
      unstyled: a
    }),
    children: n || c
  });
});
Wr.classes = pn.classes;
Wr.displayName = "@mantine/core/NativeSelect";
function Uv(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
var fs;
(function(e) {
  e.event = "event", e.props = "prop";
})(fs || (fs = {}));
function Rr() {
}
function oC(e) {
  var t, n = void 0;
  return function() {
    for (var r = [], o = arguments.length; o--; ) r[o] = arguments[o];
    return t && r.length === t.length && r.every(function(s, a) {
      return s === t[a];
    }) || (t = r, n = e.apply(void 0, r)), n;
  };
}
function ha(e) {
  return !!(e || "").match(/\d/);
}
function Ar(e) {
  return e == null;
}
function sC(e) {
  return typeof e == "number" && isNaN(e);
}
function Kv(e) {
  return Ar(e) || sC(e) || typeof e == "number" && !isFinite(e);
}
function Gv(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function aC(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function iC(e, t, n) {
  var r = aC(n), o = e.search(/[1-9]/);
  return o = o === -1 ? e.length : o, e.substring(0, o) + e.substring(o, e.length).replace(r, "$1" + t);
}
function oh(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var r = [], o = arguments.length; o--; ) r[o] = arguments[o];
    return t.current.apply(t, r);
  });
  return n.current;
}
function Sf(e, t) {
  t === void 0 && (t = !0);
  var n = e[0] === "-", r = n && t;
  e = e.replace("-", "");
  var o = e.split("."), s = o[0], a = o[1] || "";
  return {
    beforeDecimal: s,
    afterDecimal: a,
    hasNegation: n,
    addNegation: r
  };
}
function lC(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), r = n[0].replace(/^0+/, "") || "0", o = n[1] || "";
  return (t ? "-" : "") + r + (o ? "." + o : "");
}
function Yv(e, t, n) {
  for (var r = "", o = n ? "0" : "", s = 0; s <= t - 1; s++)
    r += e[s] || o;
  return r;
}
function sh(e, t) {
  return Array(t + 1).join(e);
}
function Xv(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var r = t.split(/[eE]/g), o = r[0], s = r[1];
  if (s = Number(s), !s)
    return n + o;
  o = o.replace(".", "");
  var a = 1 + s, i = o.length;
  return a < 0 ? o = "0." + sh("0", Math.abs(a)) + o : a >= i ? o = o + sh("0", a - i) : o = (o.substring(0, a) || "0") + "." + o.substring(a), n + o;
}
function ah(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var r = (e.indexOf(".") !== -1 || n) && t, o = Sf(e), s = o.beforeDecimal, a = o.afterDecimal, i = o.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), p = d.split("."), f = s;
  s && Number(p[0]) && (f = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, p[0]));
  var h = Yv(p[1] || "", t, n), m = i ? "-" : "", v = r ? "." : "";
  return "" + m + f + v + h;
}
function no(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Jv = oC(function(e, t) {
  for (var n = 0, r = 0, o = e.length, s = t.length; e[n] === t[n] && n < o; )
    n++;
  for (; e[o - 1 - r] === t[s - 1 - r] && s - r > n && o - r > n; )
    r++;
  return {
    from: { start: n, end: o - r },
    to: { start: n, end: s - r }
  };
}), cC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function dC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function td(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function uC() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function fC(e) {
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
function pC(e) {
  var t = e.currentValue, n = e.formattedValue, r = e.currentValueIndex, o = e.formattedValueIndex;
  return t[r] === n[o];
}
function hC(e, t, n, r, o, s, a) {
  a === void 0 && (a = pC);
  var i = o.findIndex(function(S) {
    return S;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, r = r + c.length);
  for (var d = n.length, p = e.length, f = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var v = 0, b = p; v < b; v++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: v
      });
      if (x && f[v] !== !0) {
        h[m] = v, f[v] = !0;
        break;
      }
    }
  }
  for (var w = r; w < d && (h[w] === -1 || !s(n[w])); )
    w++;
  var E = w === d || h[w] === -1 ? p : h[w];
  for (w = r - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > E ? E : r - j < E - r ? j : E;
}
function ih(e, t, n, r) {
  var o = e.length;
  if (t = dC(t, 0, o), r === "left") {
    for (; t >= 0 && !n[t]; )
      t--;
    t === -1 && (t = n.indexOf(!0));
  } else {
    for (; t <= o && !n[t]; )
      t++;
    t > o && (t = n.lastIndexOf(!0));
  }
  return t === -1 && (t = o), t;
}
function mC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, r = t.length; n < r; n++)
    t[n] = !!(ha(e[n]) || ha(e[n - 1]));
  return t;
}
function Zv(e, t, n, r, o, s) {
  s === void 0 && (s = Rr);
  var a = oh(function(v, b) {
    var x, w;
    return Kv(v) ? (w = "", x = "") : typeof v == "number" || b ? (w = typeof v == "number" ? Xv(v) : v, x = r(w)) : (w = o(v, void 0), x = r(w)), { formattedValue: x, numAsString: w };
  }), i = g.useState(function() {
    return a(Ar(e) ? t : e, n);
  }), c = i[0], d = i[1], p = oh(function(v, b) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, b);
  }), f = e, h = n;
  Ar(e) && (f = c.numAsString, h = !0);
  var m = a(f, h);
  return g.useMemo(function() {
    d(m);
  }, [m.formattedValue]), g.useEffect(function() {
    if (!Ar(t) && Ar(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      p({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: fs.props });
    }
  }, []), [c, p];
}
function gC(e) {
  return e.replace(/[^0-9]/g, "");
}
function vC(e) {
  return e;
}
function yC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var r = e.customInput, o = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = vC);
  var i = e.removeFormatting;
  i === void 0 && (i = gC);
  var c = e.defaultValue, d = e.valueIsNumericString, p = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Rr);
  var m = e.onKeyDown;
  m === void 0 && (m = Rr);
  var v = e.onMouseUp;
  v === void 0 && (v = Rr);
  var b = e.onFocus;
  b === void 0 && (b = Rr);
  var x = e.onBlur;
  x === void 0 && (x = Rr);
  var w = e.value, E = e.getCaretBoundary;
  E === void 0 && (E = mC);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = ha);
  var S = e.isCharacterSame, C = Uv(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), I = Zv(w, c, !!d, a, i, p), A = I[0], P = A.formattedValue, $ = A.numAsString, R = I[1], B = g.useRef(), O = g.useRef({ formattedValue: P, numAsString: $ }), F = function(K, J) {
    O.current = { formattedValue: K.formattedValue, numAsString: K.value }, R(K, J);
  }, D = g.useState(!1), q = D[0], _ = D[1], M = g.useRef(null), N = g.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  g.useEffect(function() {
    return _(!0), function() {
      clearTimeout(N.current.setCaretTimeout), clearTimeout(N.current.focusTimeout);
    };
  }, []);
  var T = a, z = function(K, J) {
    var fe = parseFloat(J);
    return {
      formattedValue: K,
      value: J,
      floatValue: isNaN(fe) ? void 0 : fe
    };
  }, H = function(K, J, fe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (no(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && no(K, J);
    }, 0));
  }, L = function(K, J, fe) {
    return ih(K, J, E(K), fe);
  }, V = function(K, J, fe) {
    var Ie = E(J), De = hC(J, P, K, fe, Ie, j, S);
    return De = ih(J, De, Ie), De;
  }, W = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Ie = K.source, De = K.event, ge = K.numAsString, xe;
    if (fe) {
      var Ke = K.inputValue || fe.value, Ve = td(fe);
      fe.value = J, xe = V(Ke, J, Ve), xe !== void 0 && H(fe, xe, J);
    }
    J !== P && F(z(J, ge), { event: De, source: Ie });
  };
  g.useEffect(function() {
    var K = O.current, J = K.formattedValue, fe = K.numAsString;
    (P !== J || $ !== fe) && F(z(P, $), {
      event: void 0,
      source: fs.props
    });
  }, [P, $]);
  var Q = M.current ? td(M.current) : void 0, ee = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  ee(function() {
    var K = M.current;
    if (P !== O.current.formattedValue && K) {
      var J = V(O.current.formattedValue, P, Q);
      K.value = P, H(K, J, P);
    }
  }, [P]);
  var ue = function(K, J, fe) {
    var Ie = J.target, De = B.current ? cC(B.current, Ie.selectionEnd) : Jv(P, K), ge = Object.assign(Object.assign({}, De), { lastValue: P }), xe = i(K, ge), Ke = T(xe);
    if (xe = i(Ke, void 0), f && !f(z(Ke, xe))) {
      var Ve = J.target, ie = td(Ve), zt = V(K, P, ie);
      return Ve.value = P, H(Ve, zt, P), !1;
    }
    return W({
      formattedValue: Ke,
      numAsString: xe,
      inputValue: K,
      event: J,
      source: fe,
      input: J.target
    }), !0;
  }, pe = function(K, J) {
    J === void 0 && (J = 0);
    var fe = K.selectionStart, Ie = K.selectionEnd;
    B.current = { selectionStart: fe, selectionEnd: Ie + J };
  }, Le = function(K) {
    var J = K.target, fe = J.value, Ie = ue(fe, K, fs.event);
    Ie && h(K), B.current = void 0;
  }, se = function(K) {
    var J = K.target, fe = K.key, Ie = J.selectionStart, De = J.selectionEnd, ge = J.value;
    ge === void 0 && (ge = "");
    var xe;
    fe === "ArrowLeft" || fe === "Backspace" ? xe = Math.max(Ie - 1, 0) : fe === "ArrowRight" ? xe = Math.min(Ie + 1, ge.length) : fe === "Delete" && (xe = Ie);
    var Ke = 0;
    fe === "Delete" && Ie === De && (Ke = 1);
    var Ve = fe === "ArrowLeft" || fe === "ArrowRight";
    if (xe === void 0 || Ie !== De && !Ve) {
      m(K), pe(J, Ke);
      return;
    }
    var ie = xe;
    if (Ve) {
      var zt = fe === "ArrowLeft" ? "left" : "right";
      ie = L(ge, xe, zt), ie !== xe && K.preventDefault();
    } else fe === "Delete" && !j(ge[xe]) ? ie = L(ge, xe, "right") : fe === "Backspace" && !j(ge[xe]) && (ie = L(ge, xe, "left"));
    ie !== xe && H(J, ie, ge), m(K), pe(J, Ke);
  }, X = function(K) {
    var J = K.target, fe = function() {
      var Ie = J.selectionStart, De = J.selectionEnd, ge = J.value;
      if (ge === void 0 && (ge = ""), Ie === De) {
        var xe = L(ge, Ie);
        xe !== Ie && H(J, xe, ge);
      }
    };
    fe(), requestAnimationFrame(function() {
      fe();
    }), v(K), pe(J);
  }, ae = function(K) {
    K.persist && K.persist();
    var J = K.target, fe = K.currentTarget;
    M.current = J, N.current.focusTimeout = setTimeout(function() {
      var Ie = J.selectionStart, De = J.selectionEnd, ge = J.value;
      ge === void 0 && (ge = "");
      var xe = L(ge, Ie);
      xe !== Ie && !(Ie === 0 && De === ge.length) && H(J, xe, ge), b(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, he = function(K) {
    M.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ce = q && uC() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ce }, C, {
    type: t,
    value: P,
    onChange: Le,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: he
  });
  if (n === "text")
    return o ? Go.createElement(Go.Fragment, null, o(P, C) || null) : Go.createElement("span", Object.assign({}, C, { ref: s }), P);
  if (r) {
    var Y = r;
    return Go.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Go.createElement("input", Object.assign({}, ne, { ref: s }));
}
function lh(e, t) {
  var n = t.decimalScale, r = t.fixedDecimalScale, o = t.prefix;
  o === void 0 && (o = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = gc(t), d = c.thousandSeparator, p = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && r, h = Sf(e, a), m = h.beforeDecimal, v = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (v = Yv(v, n, !!r)), d && (m = iC(m, d, i)), o && (m = o + m), s && (v = v + s), b && (m = "-" + m), e = m + (f && p || "") + v, e;
}
function gc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, r = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), r || (r = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: r
  };
}
function bC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), r = new RegExp("(-)(.)*(-)"), o = n.test(e), s = r.test(e);
  return e = e.replace(/-/g, ""), o && !s && t && (e = "-" + e), e;
}
function wC(e, t) {
  return new RegExp("(^-)|[0-9]|" + Gv(e), "g");
}
function xC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function jC(e, t, n) {
  var r;
  t === void 0 && (t = fC(e));
  var o = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, p = d.start, f = d.end, h = gc(n), m = h.allowedDecimalSeparators, v = h.decimalSeparator, b = e[f] === v;
  if (ha(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - p === 1 && m.indexOf(e[p]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, p) + x + e.substring(p + 1, e.length);
  }
  var w = function(M, N, T) {
    var z = !1, H = !1;
    s.startsWith("-") ? z = !1 : M.startsWith("--") ? (z = !1, H = !0) : a.startsWith("-") && M.length === a.length ? z = !1 : M[0] === "-" && (z = !0);
    var L = z ? 1 : 0;
    return H && (L = 2), L && (M = M.substring(L), N -= L, T -= L), { value: M, start: N, end: T, hasNegation: z };
  }, E = w(e, p, f), j = E.hasNegation;
  r = E, e = r.value, p = r.start, f = r.end;
  var S = w(t.lastValue, c.start, c.end), C = S.start, I = S.end, A = S.value, P = e.substring(p, f);
  e.length && A.length && (C > A.length - a.length || I < s.length) && !(P && a.startsWith(P)) && (e = A);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : p < s.length && ($ = p), e = e.substring($), f -= $;
  var R = e.length, B = e.length - a.length;
  e.endsWith(a) ? R = B : (f > B || f > e.length - a.length) && (R = f), e = e.substring(0, R), e = bC(j ? "-" + e : e, o), e = (e.match(wC(v)) || []).join("");
  var O = e.indexOf(v);
  e = e.replace(new RegExp(Gv(v), "g"), function(M, N) {
    return N === O ? "." : "";
  });
  var F = Sf(e, o), D = F.beforeDecimal, q = F.afterDecimal, _ = F.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && b && !parseFloat(q) && (e = _ ? "-" : ""), e;
}
function SC(e, t) {
  var n = t.prefix;
  n === void 0 && (n = "");
  var r = t.suffix;
  r === void 0 && (r = "");
  var o = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), s = e[0] === "-";
  o.fill(!1, 0, Math.min(n.length + (s ? 1 : 0), e.length));
  var a = e.length;
  return o.fill(!1, a - r.length + 1, a + 1), o;
}
function kC(e) {
  var t = gc(e), n = t.thousandSeparator, r = t.decimalSeparator, o = e.prefix;
  o === void 0 && (o = "");
  var s = e.allowNegative;
  if (s === void 0 && (s = !0), n === r)
    throw new Error(`
        Decimal separator can't be same as thousand separator.
        thousandSeparator: ` + n + ` (thousandSeparator = {true} is same as thousandSeparator = ",")
        decimalSeparator: ` + r + ` (default value for decimalSeparator is .)
     `);
  return o.startsWith("-") && s && (console.error(`
      Prefix can't start with '-' when allowNegative is true.
      prefix: ` + o + `
      allowNegative: ` + s + `
    `), s = !1), Object.assign(Object.assign({}, e), { allowNegative: s });
}
function CC(e) {
  e = kC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, r = e.allowLeadingZeros, o = e.onKeyDown;
  o === void 0 && (o = Rr);
  var s = e.onBlur;
  s === void 0 && (s = Rr);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var p = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, v = Uv(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = gc(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, E = function(_) {
    return lh(_, e);
  }, j = function(_, M) {
    return jC(_, M, e);
  }, S = Ar(f) ? p : f, C = h ?? xC(S, d, t);
  Ar(f) ? Ar(p) || (C = C || typeof p == "number") : C = C || typeof f == "number";
  var I = function(_) {
    return Kv(_) ? _ : (typeof _ == "number" && (_ = Xv(_)), C && typeof i == "number" ? ah(_, i, !!c) : _);
  }, A = Zv(I(f), I(p), !!C, E, j, m), P = A[0], $ = P.numAsString, R = P.formattedValue, B = A[1], O = function(_) {
    var M = _.target, N = _.key, T = M.selectionStart, z = M.selectionEnd, H = M.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && z < d.length && H !== "-") {
      _.preventDefault();
      return;
    }
    if (T !== z) {
      o(_);
      return;
    }
    N === "Backspace" && H[0] === "-" && T === d.length + 1 && n && no(M, 1), i && c && (N === "Backspace" && H[T - 1] === x ? (no(M, T - 1), _.preventDefault()) : N === "Delete" && H[T] === x && _.preventDefault()), w?.includes(N) && H[T] === x && no(M, T + 1);
    var L = a === !0 ? "," : a;
    N === "Backspace" && H[T - 1] === L && no(M, T - 1), N === "Delete" && H[T] === L && no(M, T + 1), o(_);
  }, F = function(_) {
    var M = $;
    if (M.match(/\d/g) || (M = ""), r || (M = lC(M)), c && i && (M = ah(M, i, c)), M !== $) {
      var N = lh(M, e);
      B({
        formattedValue: N,
        value: M,
        floatValue: parseFloat(M)
      }, {
        event: _,
        source: fs.event
      });
    }
    s(_);
  }, D = function(_) {
    return _ === x ? !0 : ha(_);
  }, q = function(_) {
    var M = _.currentValue, N = _.lastValue, T = _.formattedValue, z = _.currentValueIndex, H = _.formattedValueIndex, L = M[z], V = T[H], W = Jv(N, M), Q = W.to, ee = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return f === 0 && c && i && M[Q.start] === x && ee(M) < z && ee(T) > H ? !1 : z >= Q.start && z < Q.end && w && w.includes(L) && V === x ? !0 : L === V;
  };
  return Object.assign(Object.assign({}, v), {
    value: R,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: q,
    onValueChange: B,
    format: E,
    removeFormatting: j,
    getCaretBoundary: function(_) {
      return SC(_, e);
    },
    onKeyDown: O,
    onBlur: F
  });
}
function EC(e) {
  var t = CC(e);
  return Go.createElement(yC, Object.assign({}, t));
}
function ch(e, t) {
  return /\d/.test(e) || e === t;
}
function NC(e, t, n, r) {
  let o = 0;
  for (let s = 0; s < t && s < e.length; s += 1) ch(e[s], r) && (o += 1);
  if (o === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (ch(n[s], r) && (o -= 1, o === 0))
    return s + 1;
  return n.length;
}
function PC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function TC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: r, thousandsGroupStyle: o }) {
  const s = new Set([...r, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, v, b) => (s.has(v) && m.push(b), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], p = i.filter((m) => a[m] === d).length, f = o === "wan" ? 4 : 3;
  let h = -1;
  return p === 1 && (d === t ? h = c : d === n ? h = PC(e, c + 1) === f ? -1 : c : h = c), a.map((m, v) => v === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function dh({ direction: e, style: t, ...n }) {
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
var Vd = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const RC = /^(0\.0*|-0(\.0*)?)$/, uh = /^-?0\d+(\.\d+)?\.?$/, IC = /\.\d*0$/, Qv = /^-?\d+\.$/;
function Hd(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function nd(e) {
  return typeof e == "bigint";
}
function rd(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Hd(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function ey(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function od(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || ey(e, t);
}
function ta(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function mi(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Oi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function MC(e) {
  return e.toString().replace(".", "").length;
}
function AC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && MC(t) < 14 && t !== "";
}
function LC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const sd = {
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
}, ty = qe((e, { size: t }) => ({ controls: { "--ni-chevron-size": We(t, "ni-chevron-size") } }));
function fh(e, t) {
  return t ? `${e}.` : e;
}
function $C(e, t) {
  const n = Qv.test(e), r = t.trim ? e.replace(/^0+(?=\d)/, "") : e, o = parseFloat(r);
  if (Number.isNaN(o)) return r;
  if (!t.clamp) return t.trim ? fh(o, n) : e;
  const s = o > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Or(o, t.min, t.max);
  return !t.trim && s === o ? e : fh(s, n);
}
function DC(e, t) {
  if (e === "" || e === "-") return e;
  const n = ta(e);
  return n === null ? e : t.clampBehavior === "blur" ? Oi(n, t.min, t.max) : n;
}
const ps = Xr((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], sd, e), { className: n, classNames: r, styles: o, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: p, max: f, min: h, step: m, hideControls: v, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: E, allowDecimal: j, decimalScale: S, onKeyDown: C, onKeyDownCapture: I, handlersRef: A, startValue: P, disabled: $, rightSectionPointerEvents: R, allowNegative: B, readOnly: O, size: F, rightSectionWidth: D, stepHoldInterval: q, stepHoldDelay: _, allowLeadingZeros: M, withKeyboardEvents: N, trimLeadingZeroesOnBlur: T, allowedDecimalSeparators: z, selectAllOnFocus: H, onMinReached: L, onMaxReached: V, onFocus: W, attributes: Q, ref: ee, ...ue } = t, pe = B ?? !0, Le = M ?? !0, se = _e({
    name: "NumberInput",
    classes: Vd,
    props: t,
    classNames: r,
    styles: o,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: ty
  }), { resolvedClassNames: X, resolvedStyles: ae } = Xl({
    classNames: r,
    styles: o,
    props: t
  }), he = g.useRef(nd(d) || nd(p) ? "bigint" : "number");
  nd(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const Ce = he.current === "bigint", [ne, Y] = $t({
    value: d,
    defaultValue: p,
    finalValue: "",
    onChange: i
  }), K = _ !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(0), De = typeof h == "number" ? h : void 0, ge = typeof f == "number" ? f : void 0, xe = typeof m == "number" ? m : sd.step, Ke = typeof P == "number" ? P : sd.startValue, Ve = mi(h), ie = mi(f), zt = mi(m) ?? BigInt(1), Pe = mi(P) ?? BigInt(0), It = (re) => !ey(re, pe) || Le && uh.test(re) ? re : ta(re) ?? re, Fn = (re) => {
    const ye = Number(re);
    return Number.isSafeInteger(ye) ? ye : void 0;
  }, Nt = (re, ye) => {
    ye.source === "event" && Y(Ce ? It(re.value) : AC(re.floatValue, re.value) && !RC.test(re.value) && !(Le && uh.test(re.value)) && !IC.test(re.value) && !Qv.test(re.value) ? re.floatValue : re.value), c?.(re, ye);
  }, mn = (re) => {
    const ye = String(re).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ye ? Math.max(0, (ye[1] ? ye[1].length : 0) - (ye[2] ? +ye[2] : 0)) : 0;
  }, Te = (re) => {
    J.current && typeof re < "u" && J.current.setSelectionRange(re, re);
  }, Ye = g.useRef(Rd);
  Ye.current = () => {
    if (Ce) {
      if (!od(ne, pe)) return;
      let nt;
      const rt = ne;
      if (typeof rt == "bigint") {
        const Pt = rt + zt;
        ie !== void 0 && Pt > ie && V?.(), nt = ie !== void 0 && Pt > ie ? ie : Pt;
      } else if (typeof rt == "string" && rt !== "") {
        const Pt = ta(rt);
        if (Pt === null) return;
        const Cn = Pt + zt;
        ie !== void 0 && Cn > ie && V?.(), nt = ie !== void 0 && Cn > ie ? ie : Cn;
      } else nt = Oi(Pe, Ve, ie);
      const ht = nt.toString();
      Y(nt), c?.({
        floatValue: Fn(nt),
        formattedValue: ht,
        value: ht
      }, { source: "increment" }), setTimeout(() => Te(J.current?.value.length), 0);
      return;
    }
    if (!rd(ne)) return;
    let re;
    const ye = mn(ne), Je = mn(xe), er = Math.max(ye, Je), bt = 10 ** er;
    if (!Hd(ne) && (typeof ne != "number" || Number.isNaN(ne))) re = Or(Ke, De, ge);
    else if (ge !== void 0) {
      const nt = (Math.round(Number(ne) * bt) + Math.round(xe * bt)) / bt;
      nt > ge && V?.(), re = nt <= ge ? nt : ge;
    } else re = (Math.round(Number(ne) * bt) + Math.round(xe * bt)) / bt;
    const pt = re.toFixed(er);
    Y(parseFloat(pt)), c?.({
      floatValue: parseFloat(pt),
      formattedValue: pt,
      value: pt
    }, { source: "increment" }), setTimeout(() => Te(J.current?.value.length), 0);
  };
  const tn = g.useRef(Rd);
  tn.current = () => {
    if (Ce) {
      if (!od(ne, pe)) return;
      let rt;
      const ht = Ve !== void 0 ? Ve : pe ? void 0 : BigInt(0), Pt = ne;
      if (typeof Pt == "bigint") {
        const Nr = Pt - zt;
        ht !== void 0 && Nr < ht && L?.(), rt = ht !== void 0 && Nr < ht ? ht : Nr;
      } else if (typeof Pt == "string" && Pt !== "") {
        const Nr = ta(Pt);
        if (Nr === null) return;
        const Vs = Nr - zt;
        ht !== void 0 && Vs < ht && L?.(), rt = ht !== void 0 && Vs < ht ? ht : Vs;
      } else rt = Oi(Pe, ht, ie);
      const Cn = rt.toString();
      Y(rt), c?.({
        floatValue: Fn(rt),
        formattedValue: Cn,
        value: Cn
      }, { source: "decrement" }), setTimeout(() => Te(J.current?.value.length), 0);
      return;
    }
    if (!rd(ne)) return;
    let re;
    const ye = De !== void 0 ? De : pe ? Number.MIN_SAFE_INTEGER : 0, Je = mn(ne), er = mn(xe), bt = Math.max(Je, er), pt = 10 ** bt;
    if (!Hd(ne) && typeof ne != "number" || Number.isNaN(ne)) re = Or(Ke, ye, ge);
    else {
      const rt = (Math.round(Number(ne) * pt) - Math.round(xe * pt)) / pt;
      ye !== void 0 && rt < ye && L?.(), re = ye !== void 0 && rt < ye ? ye : rt;
    }
    const nt = re.toFixed(bt);
    Y(parseFloat(nt)), c?.({
      floatValue: parseFloat(nt),
      formattedValue: nt,
      value: nt
    }, { source: "decrement" }), setTimeout(() => Te(J.current?.value.length), 0);
  };
  const vt = (re) => {
    const ye = re.clipboardData.getData("text"), Je = ue.decimalSeparator || ".", er = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, bt = TC(ye, {
      decimalSeparator: Je,
      thousandSeparator: er,
      allowedDecimalSeparators: z || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (bt !== ye) {
      re.preventDefault();
      const pt = J.current;
      if (pt) {
        const nt = pt.selectionStart ?? 0, rt = pt.selectionEnd ?? 0, ht = pt.value, Pt = ht.substring(0, nt) + bt + ht.substring(rt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(pt, Pt), pt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Cn = nt + bt.length;
        setTimeout(() => Te(NC(Pt, Cn, pt.value, Je)), 0);
      }
    }
    ue.onPaste?.(re);
  }, nn = (re) => {
    C?.(re), !(O || !N) && (re.key === "ArrowUp" && (re.preventDefault(), Ye.current?.()), re.key === "ArrowDown" && (re.preventDefault(), tn.current?.()));
  }, Qr = (re) => {
    if (I?.(re), re.key === "Backspace") {
      const ye = J.current;
      ye && ye.selectionStart === 0 && ye.selectionStart === ye.selectionEnd && (re.preventDefault(), window.setTimeout(() => Te(0), 0));
    }
  }, eo = (re) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(re);
  }, Oo = (re) => {
    let ye = ne;
    Ce ? (w === "blur" && typeof ye == "bigint" && (ye = Oi(ye, Ve, ie)), T && typeof ye == "string" && (ye = DC(ye, {
      min: Ve,
      max: ie,
      clampBehavior: w
    }))) : typeof ye == "number" ? w === "blur" && (ye = Or(ye, De, ge)) : typeof ye == "string" && (ye = $C(ye, {
      min: De,
      max: ge,
      trim: !!T && mn(ye) < 15,
      clamp: w === "blur"
    })), ne !== ye && Y(ye), E?.(re);
  };
  Fm(A, {
    increment: Ye.current,
    decrement: tn.current
  });
  const Er = (re) => {
    re ? Ye.current?.() : tn.current?.(), Ie.current += 1;
  }, Xe = (re) => {
    if (Er(re), K) {
      const ye = typeof q == "number" ? q : q(Ie.current);
      fe.current = window.setTimeout(() => Xe(re), ye);
    }
  }, yt = (re, ye) => {
    re.preventDefault(), J.current?.focus(), Er(ye), K && (fe.current = window.setTimeout(() => Xe(ye), _));
  }, Kt = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Ie.current = 0;
  }, zo = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(Gn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && ge !== void 0 && ne >= ge || typeof ne == "bigint" && ie !== void 0 && ne >= ie,
      mod: { direction: "up" },
      onMouseDown: (re) => re.preventDefault(),
      onPointerDown: (re) => {
        yt(re, !0);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(dh, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Gn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && De !== void 0 && ne <= De || typeof ne == "bigint" && Ve !== void 0 && ne <= Ve,
      mod: { direction: "down" },
      onMouseDown: (re) => re.preventDefault(),
      onPointerDown: (re) => {
        yt(re, !1);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(dh, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(pn, {
    component: EC,
    allowNegative: B,
    className: gr(Vd.root, n),
    size: F,
    ...ue,
    inputMode: Ce ? "numeric" : "decimal",
    readOnly: O,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: ut(ee, J),
    onValueChange: Nt,
    rightSection: v || O || !(Ce ? od(ne, pe) : rd(ne)) ? b : b || zo,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ce ? 0 : j ? S : 0,
    onPaste: vt,
    onFocus: eo,
    onKeyDown: nn,
    onKeyDownCapture: Qr,
    rightSectionPointerEvents: R ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${F || "sm"})`,
    allowLeadingZeros: M,
    allowedDecimalSeparators: z,
    onBlur: Oo,
    attributes: Q,
    isAllowed: (re) => {
      if (!(!x || x(re))) return !1;
      if (w !== "strict") return !0;
      if (!Ce) return LC(re.floatValue, De, ge);
      if (re.value === "" || re.value === "-") return !0;
      const ye = ta(re.value);
      return ye === null ? !0 : (Ve === void 0 || ye >= Ve) && (ie === void 0 || ye <= ie);
    }
  });
});
ps.classes = {
  ...pn.classes,
  ...Vd
};
ps.varsResolver = ty;
ps.displayName = "@mantine/core/NumberInput";
const kf = g.createContext(null), Cf = Xr(((e) => {
  const { value: t, defaultValue: n, onChange: r, size: o, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...p } = ce("RadioGroup", null, e), f = jn(i), [h, m] = $t({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: r
  }), v = (b) => !c && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ l.jsx(kf, {
    value: {
      value: h,
      onChange: v,
      size: o,
      name: f,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(vn.Wrapper, {
      size: o,
      ...s,
      ...p,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(vv, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Cf.classes = vn.Wrapper.classes;
Cf.displayName = "@mantine/core/RadioGroup";
var ny = { card: "m_9dc8ae12" };
const ry = g.createContext(null), OC = { withBorder: !0 }, oy = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), vc = we((e) => {
  const t = ce("RadioCard", OC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, name: m, onKeyDown: v, attributes: b, ...x } = t, w = _e({
    name: "RadioCard",
    classes: ny,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: oy,
    rootSelector: "card"
  }), { dir: E } = Bl(), j = g.use(kf), S = typeof c == "boolean" ? c : j?.value === f || !1, C = m || j?.name, I = (A) => {
    if (v?.(A), !!C && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const P = Array.from(document.querySelectorAll(`[role="radio"][name="${C}"]`)), $ = P.findIndex((O) => O === A.target), R = $ + 1 >= P.length ? 0 : $ + 1, B = $ - 1 < 0 ? P.length - 1 : $ - 1;
      A.nativeEvent.code === "ArrowDown" && (P[R].focus(), P[R].click()), A.nativeEvent.code === "ArrowUp" && (P[B].focus(), P[B].click()), A.nativeEvent.code === "ArrowLeft" && (P[E === "ltr" ? B : R].focus(), P[E === "ltr" ? B : R].click()), A.nativeEvent.code === "ArrowRight" && (P[E === "ltr" ? R : B].focus(), P[E === "ltr" ? R : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(ry, {
    value: { checked: S },
    children: /* @__PURE__ */ l.jsx(Gn, {
      mod: [{
        "with-border": p,
        checked: S
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": S,
      name: C,
      onClick: (A) => {
        h?.(A), j?.onChange(f || "");
      },
      onKeyDown: I
    })
  });
});
vc.displayName = "@mantine/core/RadioCard";
vc.classes = ny;
vc.varsResolver = oy;
var sy = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const zC = { icon: _m }, ay = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Yl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(r, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ut(t),
    "--radio-color": s === "outline" ? c : Ct(n, e),
    "--radio-icon-size": typeof r == "number" ? `calc(${We(r, "radio-size")} * 0.4)` : We(r, "radio-icon-size"),
    "--radio-icon-color": o ? Ct(o, e) : Ba(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), yc = we((e) => {
  const t = ce("RadioIndicator", zC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: p, iconColor: f, autoContrast: h, checked: m, mod: v, variant: b, disabled: x, attributes: w, ...E } = t, j = _e({
    name: "RadioIndicator",
    classes: sy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: ay,
    rootSelector: "indicator"
  }), S = g.use(ry), C = typeof m == "boolean" ? m : S?.checked || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: C,
      disabled: x
    }, v],
    ...E,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
yc.displayName = "@mantine/core/RadioIndicator";
yc.classes = sy;
yc.varsResolver = ay;
var iy = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const FC = {
  labelPosition: "right",
  withErrorStyles: !0
}, ly = qe((e, { size: t, radius: n, color: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Yl({
    color: r || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ut(n),
    "--radio-color": s === "outline" ? c : Ct(r, e),
    "--radio-icon-color": o ? Ct(o, e) : Ba(a, e) ? Ms({
      color: r,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), sn = we((e) => {
  const t = ce("Radio", FC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, id: c, size: d, label: p, labelPosition: f, description: h, error: m, radius: v, color: b, variant: x, disabled: w, wrapperProps: E, icon: j = _m, rootRef: S, iconColor: C, onChange: I, mod: A, attributes: P, withErrorStyles: $, checked: R, ...B } = t, O = _e({
    name: "Radio",
    classes: iy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: ly
  }), F = g.use(kf), D = F?.size ?? d, q = t.size ? d : D, { styleProps: _, rest: M } = bg(B), N = jn(c), T = [
    h ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    M["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, z = F ? F.value === M.value : void 0, H = {
    checked: z ?? R,
    name: M.name ?? F?.name,
    onChange: (L) => {
      F?.onChange(L), I?.(L);
    },
    disabled: F?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(yf, {
    ...O("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: q,
    labelPosition: f,
    label: p,
    description: h,
    error: m,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (z ?? R) || void 0,
    variant: x,
    ref: S,
    mod: A,
    attributes: P,
    ..._,
    ...E,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...O("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(oe, {
        ...O("radio", {
          focusable: !0,
          variant: x
        }),
        ...M,
        ...H,
        component: "input",
        mod: {
          error: !!m,
          "with-error-styles": $
        },
        id: N,
        type: "radio",
        "aria-describedby": T
      }), /* @__PURE__ */ l.jsx(j, {
        ...O("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
sn.classes = iy;
sn.varsResolver = ly;
sn.displayName = "@mantine/core/Radio";
sn.Group = Cf;
sn.Card = vc;
sn.Indicator = yc;
function _C({ offset: e, position: t, defaultOpened: n }) {
  const [r, o] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: p, placement: f } = Bm({
    placement: t,
    middleware: [Vm({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = f.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = f.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, v = g.useCallback(({ clientX: b, clientY: x }) => {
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
  return g.useEffect(() => {
    if (d.floating.current) {
      const b = s.current;
      b.addEventListener("mousemove", v);
      const x = Ax(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", p);
      }), () => {
        b.removeEventListener("mousemove", v), x.forEach((w) => {
          w.removeEventListener("scroll", p);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    p,
    v,
    r
  ]), {
    handleMouseMove: v,
    x: a,
    y: i,
    opened: r,
    setOpened: o,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var bc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const BC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Co("popover")
}, cy = qe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Ut(t),
  "--tooltip-bg": n ? Ct(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), wc = we((e) => {
  const t = ce("TooltipFloating", BC, e), { children: n, refProp: r, withinPortal: o, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: p, color: f, label: h, offset: m, position: v, multiline: b, zIndex: x, disabled: w, defaultOpened: E, variant: j, vars: S, portalProps: C, attributes: I, ref: A, ...P } = t, $ = Po(), R = _e({
    name: "TooltipFloating",
    props: t,
    classes: bc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: I,
    rootSelector: "tooltip",
    vars: S,
    varsResolver: cy
  }), { handleMouseMove: B, x: O, y: F, opened: D, boundaryRef: q, floating: _, setOpened: M } = _C({
    offset: m,
    position: v,
    defaultOpened: E
  }), N = Vl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const T = ut(q, $u(N), A), z = N.props, H = (V) => {
    z.onMouseEnter?.(V), B(V), M(!0);
  }, L = (V) => {
    z.onMouseLeave?.(V), M(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Qi, {
    ...C,
    withinPortal: o,
    children: /* @__PURE__ */ l.jsx(oe, {
      ...P,
      ...R("tooltip", { style: {
        ...ul(s, $),
        zIndex: x,
        display: !w && D ? "block" : "none",
        top: Number.isFinite(F) ? Math.round(F) : "",
        left: Number.isFinite(O) ? Math.round(O) : ""
      } }),
      variant: j,
      ref: _,
      mod: { multiline: b },
      children: h
    })
  }), g.cloneElement(N, {
    ...z,
    [r]: T,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
wc.classes = bc;
wc.varsResolver = cy;
wc.displayName = "@mantine/core/TooltipFloating";
const dy = g.createContext({ withinGroup: !1 }), VC = {
  openDelay: 0,
  closeDelay: 0
};
function Ef(e) {
  const { openDelay: t, closeDelay: n, children: r } = ce("TooltipGroup", VC, e);
  return /* @__PURE__ */ l.jsx(dy, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Lx, {
      delay: {
        open: t,
        close: n
      },
      children: r
    })
  });
}
Ef.displayName = "@mantine/core/TooltipGroup";
Ef.extend = (e) => e;
function HC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function qC(e) {
  const t = HC(e.middlewares), n = [Vx(e.offset)];
  return t.shift && n.push(Vm(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? kp() : kp(t.flip)), n.push(Hx({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Gc() : Gc(t.inline)) : e.inline && n.push(Gc()), n;
}
function WC(e) {
  const [t, n] = g.useState(e.defaultOpened), r = typeof e.opened == "boolean" ? e.opened : t, o = g.use(dy).withinGroup, s = jn(), a = g.useCallback((C) => {
    n(C), C && x(s);
  }, [s]), { x: i, y: c, context: d, refs: p, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Bm({
    strategy: e.strategy,
    placement: e.position,
    open: r,
    onOpenChange: a,
    middleware: qC(e),
    whileElementsMounted: qx
  }), { delay: v, currentId: b, setCurrentId: x } = $x(d, { id: s }), { getReferenceProps: w, getFloatingProps: E } = Dx([
    Ox(d, {
      enabled: e.events?.hover,
      delay: o ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? zx() : null
    }),
    Fx(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    _x(d, { role: "tooltip" }),
    Bx(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(f);
  Kl(() => {
    j.current !== f && (j.current = f, e.onPositionChange?.(f));
  }, [f]);
  const S = r && b && b !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: p.setReference,
    floating: p.setFloating,
    getFloatingProps: E,
    getReferenceProps: w,
    isGroupPhase: S,
    opened: r,
    placement: f
  };
}
const UC = {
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
  zIndex: Co("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, uy = qe((e, { radius: t, color: n, variant: r, autoContrast: o }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: o,
    variant: r || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Ut(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Ro = we((e) => {
  const t = ce("Tooltip", UC, e), { children: n, position: r, refProp: o, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: p, withinPortal: f, radius: h, color: m, classNames: v, styles: b, unstyled: x, style: w, className: E, withArrow: j, arrowSize: S, arrowOffset: C, arrowRadius: I, arrowPosition: A, offset: P, transitionProps: $, multiline: R, events: B, interactive: O, zIndex: F, disabled: D, onClick: q, onMouseEnter: _, onMouseLeave: M, inline: N, variant: T, keepMounted: z, vars: H, portalProps: L, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: ee, attributes: ue, target: pe, ref: Le, ...se } = t, { dir: X } = Bl(), ae = g.useRef(null), he = WC({
    position: Wx(X, r),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: p,
    events: B,
    interactive: O,
    arrowRef: ae,
    arrowOffset: C,
    offset: typeof P == "number" ? P + (j ? S / 2 : 0) : P,
    inline: N,
    strategy: W,
    middlewares: Q
  });
  g.useEffect(() => {
    const ge = pe instanceof HTMLElement ? pe : typeof pe == "string" ? document.querySelector(pe) : pe?.current || null;
    ge && he.reference(ge);
  }, [pe, he]);
  const Ce = _e({
    name: "Tooltip",
    props: t,
    classes: bc,
    className: E,
    style: w,
    classNames: v,
    styles: b,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: uy
  }), ne = Vl(n);
  if (!pe && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ce("tooltip"), K = O && !D && !!he.opened, J = A === "merge" && j ? Ux({
    position: he.placement,
    dir: X
  }) : void 0;
  if (pe) {
    const ge = Hp($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Qi, {
      ...L,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(al, {
        ...ge,
        keepMounted: z,
        mounted: !D && !!he.opened,
        duration: he.isGroupPhase ? 10 : ge.duration,
        children: (xe) => /* @__PURE__ */ l.jsxs(oe, {
          ...se,
          "data-fixed": W === "fixed" || void 0,
          variant: T,
          mod: [{
            multiline: R,
            interactive: K
          }, V],
          ...Y,
          ...he.getFloatingProps({
            ref: he.floating,
            className: Y.className,
            style: {
              ...Y.style,
              ...xe,
              ...J,
              zIndex: F,
              top: he.y ?? 0,
              left: he.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(Cp, {
            ref: ae,
            arrowX: he.arrowX,
            arrowY: he.arrowY,
            visible: j,
            position: he.placement,
            arrowSize: S,
            arrowOffset: C,
            arrowRadius: I,
            arrowPosition: A,
            ...Ce("arrow")
          })]
        })
      })
    }) });
  }
  const fe = ne.props, Ie = ut(he.reference, $u(ne), Le), De = Hp($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Qi, {
    ...L,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(al, {
      ...De,
      keepMounted: z,
      mounted: !D && !!he.opened,
      duration: he.isGroupPhase ? 10 : De.duration,
      children: (ge) => /* @__PURE__ */ l.jsxs(oe, {
        ...se,
        "data-fixed": W === "fixed" || void 0,
        variant: T,
        mod: [{
          multiline: R,
          interactive: K
        }, V],
        ...he.getFloatingProps({
          ref: he.floating,
          className: Ce("tooltip").className,
          style: {
            ...Ce("tooltip").style,
            ...ge,
            ...J,
            zIndex: F,
            top: he.y ?? 0,
            left: he.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(Cp, {
          ref: ae,
          arrowX: he.arrowX,
          arrowY: he.arrowY,
          visible: j,
          position: he.placement,
          arrowSize: S,
          arrowOffset: C,
          arrowRadius: I,
          arrowPosition: A,
          ...Ce("arrow")
        })]
      })
    })
  }), g.cloneElement(ne, he.getReferenceProps({
    onClick: q,
    onMouseEnter: _,
    onMouseLeave: M,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: gr(E, fe.className),
    [o]: Ie
  }))] });
});
Ro.classes = bc;
Ro.varsResolver = uy;
Ro.displayName = "@mantine/core/Tooltip";
Ro.Floating = wc;
Ro.Group = Ef;
var fy = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const KC = { withItemsBorders: !0 }, py = qe((e, { radius: t, color: n, transitionDuration: r, size: o, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ut(t),
  "--sc-color": n ? Ct(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": r === void 0 ? void 0 : `${r}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(o, "sc-padding"),
  "--sc-font-size": il(o)
} })), Ur = Xr((e) => {
  const t = ce("SegmentedControl", KC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: p, onChange: f, size: h, name: m, disabled: v, readOnly: b, fullWidth: x, orientation: w, radius: E, color: j, transitionDuration: S, transitionTimingFunction: C, variant: I, autoContrast: A, withItemsBorders: P, mod: $, attributes: R, ref: B, ...O } = t, F = _e({
    name: "SegmentedControl",
    props: t,
    classes: fy,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: py
  }), D = Po(), q = c.map((se) => oS(se) ? {
    label: `${se}`,
    value: se
  } : se), _ = Qj(), [M, N] = g.useState(zp()), [T, z] = g.useState(null), [H, L] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, L({ ...H }));
  }, [W, Q] = $t({
    value: d,
    defaultValue: p,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), ee = jn(m), ue = q.map((se) => `${se.value}`), pe = q.map((se) => /* @__PURE__ */ g.createElement(oe, {
    ...F("control"),
    mod: {
      active: W === se.value,
      orientation: w
    },
    key: `${se.value}`
  }, /* @__PURE__ */ g.createElement("input", {
    ...F("input"),
    disabled: v || se.disabled,
    type: "radio",
    name: ee,
    value: `${se.value}`,
    id: `${ee}-${se.value}`,
    checked: W === se.value,
    onChange: () => !b && Q(se.value),
    "data-focus-ring": D.focusRing,
    key: `${se.value}-input`
  }), /* @__PURE__ */ g.createElement(oe, {
    component: "label",
    ...F("label"),
    mod: {
      active: W === se.value && !(v || se.disabled),
      disabled: v || se.disabled,
      "read-only": b
    },
    htmlFor: `${ee}-${se.value}`,
    ref: (X) => V(X, `${se.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Ms({
      color: j,
      theme: D,
      autoContrast: A
    }) : void 0 },
    key: `${se.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ...F("innerLabel"),
    children: se.label
  })))), Le = ut(B, z);
  return _p(() => {
    N(zp());
  }, [c.length]), _p(() => {
    L((se) => {
      const X = {};
      return ue.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(oe, {
    ...F("root"),
    variant: I,
    size: h,
    ref: Le,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: _,
      "with-items-borders": P
    }, $],
    ...O,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof W < "u" && /* @__PURE__ */ l.jsx(tc, {
      target: H[`${W}`],
      parent: T,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ...F("indicator")
    }, M), pe]
  });
});
Ur.classes = fy;
Ur.varsResolver = py;
Ur.displayName = "@mantine/core/SegmentedControl";
const GC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, os = Xr((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], GC, e), { classNames: n, styles: r, unstyled: o, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: p, onBlur: f, onClick: h, onChange: m, data: v, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: E, onOptionSubmit: j, comboboxProps: S, readOnly: C, disabled: I, filter: A, limit: P, withScrollArea: $, maxDropdownHeight: R, floatingHeight: B, size: O, searchable: F, rightSection: D, checkIconPosition: q, withCheckIcon: _, withAlignedLabels: M, nothingFoundMessage: N, name: T, form: z, searchValue: H, defaultSearchValue: L, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: ee, id: ue, clearable: pe, clearSectionMode: Le, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: he, autoComplete: Ce, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Ie, openOnFocus: De, attributes: ge, ...xe } = t, Ke = g.useMemo(() => lv(v), [v]), Ve = g.useRef({}), ie = g.useMemo(() => cv(Ke), [Ke]), zt = jn(ue), [Pe, It, Fn] = $t({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Nt = Pe != null ? `${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`] : void 0, mn = Yj(Nt), [Te, Ye, tn] = $t({
    value: H,
    defaultValue: L,
    finalValue: Nt ? Nt.label : "",
    onChange: V
  }), vt = mf({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), E ? vt.selectFirstOption() : vt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(vt.resetSelectedOption, 0);
    }
  }), nn = (Xe) => {
    Ye(Xe), vt.resetSelectedOption();
  }, { resolvedClassNames: Qr, resolvedStyles: eo } = Xl({
    props: t,
    styles: r,
    classNames: n
  });
  g.useEffect(() => {
    w && vt.selectFirstOption();
  }, [w, Te]), g.useEffect(() => {
    b === null && nn(""), b != null && Nt && (mn?.value !== Nt.value || mn?.label !== Nt.label) && nn(Nt.label);
  }, [b, Nt]), g.useEffect(() => {
    !Fn && !tn && nn(Pe != null ? `${Pe}` in ie ? ie[`${Pe}`]?.label : Ve.current[`${Pe}`]?.label || "" : "");
  }, [ie, Pe]), g.useEffect(() => {
    Pe && `${Pe}` in ie && (Ve.current[`${Pe}`] = ie[`${Pe}`]);
  }, [ie, Pe]);
  const Oo = /* @__PURE__ */ l.jsx($e.ClearButton, {
    ...se,
    onClear: () => {
      It(null, null), nn(""), he?.();
    }
  }), Er = pe && Pe != null && !I && !C;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs($e, {
    store: vt,
    __staticSelector: "Select",
    classNames: Qr,
    styles: eo,
    unstyled: o,
    readOnly: C,
    size: O,
    attributes: ge,
    floatingHeight: B,
    keepMounted: Ie,
    onOptionSubmit: (Xe) => {
      j?.(Xe);
      const yt = W && `${ie[Xe].value}` == `${Pe}` ? null : ie[Xe], Kt = yt ? yt.value : null;
      Kt !== Pe && It(Kt, yt), !Fn && nn(Kt != null && yt?.label || ""), vt.closeDropdown();
    },
    ...S,
    children: [/* @__PURE__ */ l.jsx($e.Target, {
      targetType: F ? "input" : "button",
      autoComplete: Ce,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(pn, {
        id: zt,
        __defaultRightSection: /* @__PURE__ */ l.jsx($e.Chevron, {
          size: O,
          error: Q,
          unstyled: o,
          color: fe
        }),
        __clearSection: Oo,
        __clearable: Er,
        __clearSectionMode: Le,
        rightSection: D,
        rightSectionPointerEvents: ee || "none",
        ...xe,
        size: O,
        __staticSelector: "Select",
        disabled: I,
        readOnly: C || !F,
        value: Te,
        onChange: (Xe) => {
          if (Mk(Xe)) {
            if (!C) {
              const yt = tC(ie, Xe.currentTarget.value);
              yt && `${yt.value}` != `${Pe}` && (It(yt.value, yt), !Fn && nn(yt.label));
            }
            return;
          }
          nn(Xe.currentTarget.value), vt.openDropdown(), w && vt.selectFirstOption();
        },
        onFocus: (Xe) => {
          De && F && vt.openDropdown(), p?.(Xe);
        },
        onBlur: (Xe) => {
          Ie && vt.clickSelectedOption(), vt.closeDropdown();
          const yt = Pe != null && (`${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`]);
          nn(yt && yt.label || ""), f?.(Xe);
        },
        onClick: (Xe) => {
          F ? vt.openDropdown() : vt.toggleDropdown(), h?.(Xe);
        },
        classNames: Qr,
        styles: eo,
        unstyled: o,
        pointer: !F,
        error: Q,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(Ik, {
      data: Ke,
      hidden: C || I,
      filter: A,
      search: Te,
      limit: P,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: R,
      filterOptions: !!F && Nt?.label !== Te,
      value: Pe,
      checkIconPosition: q,
      withCheckIcon: _,
      withAlignedLabels: M,
      nothingFoundMessage: N,
      unstyled: o,
      labelId: xe.label ? `${zt}-label` : void 0,
      "aria-label": xe.label ? void 0 : xe["aria-label"],
      renderOption: ae,
      scrollAreaProps: ne
    })]
  }), /* @__PURE__ */ l.jsx($e.HiddenInput, {
    value: Pe,
    name: T,
    form: z,
    disabled: I,
    ...X
  })] });
});
os.classes = {
  ...pn.classes,
  ...$e.classes
};
os.displayName = "@mantine/core/Select";
function hy(e) {
  if (e !== void 0)
    return typeof e == "number" ? et(e) : e;
}
function YC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r, autoRows: o, selector: s }) {
  const a = Po(), i = t === void 0 ? e : t, c = r !== void 0, d = Xu({
    "--sg-spacing-x": ln(ns(e)),
    "--sg-spacing-y": ln(ns(i)),
    "--sg-auto-rows": o,
    ...c ? { "--sg-min-col-width": hy(r) } : { "--sg-cols": ns(n)?.toString() }
  }), p = Mi(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = ln(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = ln(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = _j(Mi(p), a.breakpoints).filter((h) => Mi(p[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: p[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Yu, {
    styles: d,
    media: f,
    selector: s
  });
}
function ad(e) {
  return typeof e == "object" && e !== null ? Mi(e) : [];
}
function XC(e) {
  return e.sort((t, n) => sl(t) - sl(n));
}
function JC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r }) {
  return XC(Array.from(/* @__PURE__ */ new Set([
    ...ad(e),
    ...ad(t),
    ...r !== void 0 ? [] : ad(n)
  ])));
}
function ZC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r, autoRows: o, selector: s }) {
  const a = t === void 0 ? e : t, i = r !== void 0, c = Xu({
    "--sg-spacing-x": ln(ns(e)),
    "--sg-spacing-y": ln(ns(a)),
    "--sg-auto-rows": o,
    ...i ? { "--sg-min-col-width": hy(r) } : { "--sg-cols": ns(n)?.toString() }
  }), d = JC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: r
  }), p = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = ln(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = ln(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: p[h]
  }));
  return /* @__PURE__ */ l.jsx(Yu, {
    styles: c,
    container: f,
    selector: s
  });
}
var my = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const QC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, dr = we((e) => {
  const t = ce("SimpleGrid", QC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: p, type: f, minColWidth: h, autoFlow: m, autoRows: v, attributes: b, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: my,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), E = yg(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ZC, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(oe, {
      ...w("root", { className: E }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(YC, {
    ...t,
    selector: `.${E}`
  }), /* @__PURE__ */ l.jsx(oe, {
    ...w("root", { className: E }),
    ...x,
    "data-auto-cols": j
  })] });
});
dr.classes = my;
dr.displayName = "@mantine/core/SimpleGrid";
const [eE, tE] = Sr("Table component was not found in the tree");
var Ka = {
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
function nE(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Io(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, r = we((o) => {
    const s = ce(n, {}, o), { classNames: a, className: i, style: c, styles: d, ...p } = s, f = tE();
    return /* @__PURE__ */ l.jsx(oe, {
      component: e,
      ...nE(f, t),
      ...f.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...p
    });
  });
  return r.displayName = `@mantine/core/${n}`, r.classes = Ka, r;
}
const qd = Io("th", { columnBorder: !0 }), gy = Io("td", { columnBorder: !0 }), zi = Io("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), vy = Io("thead", { stickyHeader: !0 }), yy = Io("tbody"), by = Io("tfoot"), wy = Io("caption", { captionSide: !0 }), rE = { type: "scrollarea" }, xy = qe((e, { minWidth: t, maxHeight: n, type: r }) => ({ scrollContainer: {
  "--table-min-width": et(t),
  "--table-max-height": et(n),
  "--table-overflow": r === "native" ? "auto" : void 0
} })), xc = we((e) => {
  const t = ce("TableScrollContainer", rE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: p, type: f, scrollAreaProps: h, attributes: m, ...v } = t, b = _e({
    name: "TableScrollContainer",
    classes: Ka,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: xy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: f === "scrollarea" ? Zn : "div",
    ...f === "scrollarea" ? p ? {
      offsetScrollbars: "xy",
      ...h
    } : {
      offsetScrollbars: "x",
      ...h
    } : {},
    ...b("scrollContainer"),
    ...v,
    children: /* @__PURE__ */ l.jsx("div", {
      ...b("scrollContainerInner"),
      children: c
    })
  });
});
xc.classes = Ka;
xc.varsResolver = xy;
xc.displayName = "@mantine/core/TableScrollContainer";
function Nf({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(wy, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(vy, { children: /* @__PURE__ */ l.jsx(zi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(qd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(yy, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(zi, { children: t.map((r, o) => /* @__PURE__ */ l.jsx(gy, { children: r }, o)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(by, { children: /* @__PURE__ */ l.jsx(zi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(qd, { children: t }, n)) }) })
  ] });
}
Nf.displayName = "@mantine/core/TableDataRenderer";
const oE = {
  withRowBorders: !0,
  verticalSpacing: 7
}, jy = qe((e, { layout: t, captionSide: n, horizontalSpacing: r, verticalSpacing: o, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: p, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": ln(r),
  "--table-vertical-spacing": ln(o),
  "--table-border-color": s ? Ct(s, e) : void 0,
  "--table-striped-color": c && a ? Ct(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? Ct(i, e) : void 0,
  "--table-sticky-header-offset": f ? et(p) : void 0
} })), At = we((e) => {
  const t = ce("Table", oE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: p, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: v, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: E, layout: j, data: S, children: C, stickyHeader: I, stickyHeaderOffset: A, mod: P, tabularNums: $, attributes: R, ...B } = t, O = _e({
    name: "Table",
    props: t,
    className: r,
    style: o,
    classes: Ka,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: i,
    varsResolver: jy,
    stable: !0
  }), F = m === !0 ? "odd" : m || void 0, D = p || "bottom", q = g.useMemo(() => ({
    getStyles: O,
    stickyHeader: I,
    striped: F,
    highlightOnHover: v,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: D
  }), [
    O,
    I,
    F,
    v,
    b,
    x,
    D
  ]);
  return /* @__PURE__ */ l.jsx(eE, {
    value: q,
    children: /* @__PURE__ */ l.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: $
      }, P],
      ...O("table"),
      ...B,
      children: C || !!S && /* @__PURE__ */ l.jsx(Nf, { data: S })
    })
  });
});
At.classes = Ka;
At.varsResolver = jy;
At.displayName = "@mantine/core/Table";
At.Td = gy;
At.Th = qd;
At.Tr = zi;
At.Thead = vy;
At.Tbody = yy;
At.Tfoot = by;
At.Caption = wy;
At.ScrollContainer = xc;
At.DataRenderer = Nf;
const [sE, Pf] = Sr("Tabs component was not found in the tree");
var Ga = {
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
const Tf = we((e) => {
  const t = ce("TabsList", null, e), { children: n, className: r, grow: o, justify: s, classNames: a, styles: i, style: c, mod: d, ...p } = t, f = Pf();
  return /* @__PURE__ */ l.jsx(oe, {
    ...f.getStyles("list", {
      className: r,
      style: c,
      classNames: a,
      styles: i,
      props: t,
      variant: f.variant
    }),
    role: "tablist",
    variant: f.variant,
    mod: [{
      grow: o,
      orientation: f.orientation,
      placement: f.orientation === "vertical" && f.placement,
      inverted: f.inverted
    }, d],
    "aria-orientation": f.orientation,
    __vars: { "--tabs-justify": s },
    ...p,
    children: n
  });
});
Tf.classes = Ga;
Tf.displayName = "@mantine/core/TabsList";
const Rf = we((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: r, value: o, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...p } = t, f = vg(), h = Pf();
  g.useEffect(() => (h.setMountedPanel(o, !0), () => {
    h.setMountedPanel(o, !1);
  }), [o]);
  const m = h.value === o, v = h.keepMounted || d, b = h.keepMountedMode !== "display-none", x = v && b && f !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : v || m ? n : null;
  return /* @__PURE__ */ l.jsx(oe, {
    ...h.getStyles("panel", {
      className: r,
      classNames: s,
      styles: a,
      style: [i, m ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: h.orientation }, c],
    role: "tabpanel",
    id: h.getPanelId(o),
    "aria-labelledby": h.getTabId(o),
    ...p,
    children: x
  });
});
Rf.classes = Ga;
Rf.displayName = "@mantine/core/TabsPanel";
const If = we((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: r, rightSection: o, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: p, style: f, classNames: h, styles: m, vars: v, mod: b, tabIndex: x, ...w } = t, E = Po(), { dir: j } = Bl(), S = Pf(), C = a === S.value, I = (P) => {
    S.onChange(S.allowTabDeactivation && a === S.value ? null : a), i?.(P);
  }, A = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Gn, {
    ...S.getStyles("tab", {
      className: n,
      style: f,
      variant: S.variant,
      ...A
    }),
    disabled: d,
    unstyled: S.unstyled,
    variant: S.variant,
    mod: [{
      active: C,
      disabled: d,
      orientation: S.orientation,
      inverted: S.inverted,
      placement: S.orientation === "vertical" && S.placement
    }, b],
    role: "tab",
    id: S.getTabId(a),
    "aria-selected": C,
    tabIndex: x !== void 0 ? x : C || S.value === null ? 0 : -1,
    "aria-controls": S.mountedPanels.current.has(a) ? S.getPanelId(a) : void 0,
    onClick: I,
    __vars: { "--tabs-color": p ? Ct(p, E) : void 0 },
    onKeyDown: $m({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: S.activateTabWithKeyboard,
      loop: S.loop,
      orientation: S.orientation || "horizontal",
      dir: j,
      onKeyDown: c
    }),
    ...w,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...S.getStyles("tabSection", A),
        "data-position": "left",
        children: s
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...S.getStyles("tabLabel", A),
        children: r
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...S.getStyles("tabSection", A),
        "data-position": "right",
        children: o
      })
    ]
  });
});
If.classes = Ga;
If.displayName = "@mantine/core/TabsTab";
const ph = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", aE = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Sy = qe((e, { radius: t, color: n, autoContrast: r }) => ({ root: {
  "--tabs-radius": Ut(t),
  "--tabs-color": Ct(n, e),
  "--tabs-text-color": Ba(r, e) ? Ms({
    color: n,
    theme: e,
    autoContrast: r
  }) : void 0
} })), Mt = we((e) => {
  const t = ce("Tabs", aE, e), { defaultValue: n, value: r, onChange: o, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: p, variant: f, color: h, radius: m, inverted: v, placement: b, keepMounted: x, keepMountedMode: w, classNames: E, styles: j, unstyled: S, className: C, style: I, vars: A, autoContrast: P, mod: $, attributes: R, ...B } = t, O = jn(c), F = g.useRef(/* @__PURE__ */ new Set()), D = qj(), q = g.useCallback((T, z) => {
    const H = F.current;
    z && !H.has(T) ? (H.add(T), D()) : !z && H.has(T) && (H.delete(T), D());
  }, []), [_, M] = $t({
    value: r,
    defaultValue: n,
    finalValue: null,
    onChange: o
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: Ga,
    className: C,
    style: I,
    classNames: E,
    styles: j,
    unstyled: S,
    attributes: R,
    vars: A,
    varsResolver: Sy
  });
  return /* @__PURE__ */ l.jsx(sE, {
    value: {
      placement: b,
      value: _,
      orientation: s,
      id: O,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: cl(`${O}-tab`, ph),
      getPanelId: cl(`${O}-panel`, ph),
      onChange: M,
      allowTabDeactivation: p,
      variant: f,
      color: h,
      radius: m,
      inverted: v,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: S,
      getStyles: N,
      mountedPanels: F,
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      id: O,
      variant: f,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && v,
        placement: s === "vertical" && b
      }, $],
      ...N("root"),
      ...B,
      children: a
    })
  });
});
Mt.classes = Ga;
Mt.varsResolver = Sy;
Mt.displayName = "@mantine/core/Tabs";
Mt.Tab = If;
Mt.Panel = Rf;
Mt.List = Tf;
const tt = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(pn, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
tt.classes = pn.classes;
tt.displayName = "@mantine/core/TextInput";
function ma(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const r = ma(e, n.children);
      if (r) return r;
    }
  }
  return null;
}
function fl(e, t, n = []) {
  const r = ma(e, t);
  return r ? !Array.isArray(r.children) || r.children.length === 0 ? [r.value] : (r.children.forEach((o) => {
    Array.isArray(o.children) && o.children.length > 0 ? fl(o.value, t, n) : n.push(o.value);
  }), n) : n;
}
function ky(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...ky(n.children)) : t.push(n.value), t), []);
}
function jc(e, t, n = []) {
  const r = [];
  for (const o of e) if (Array.isArray(o.children) && o.children.length > 0) {
    const s = jc(o.children, t, n);
    if (s.currentTreeChecked.length === o.children.length) {
      const a = s.currentTreeChecked.every((c) => c.checked), i = {
        checked: a,
        indeterminate: !a,
        value: o.value,
        hasChildren: !0
      };
      r.push(i), n.push(i);
    } else if (s.currentTreeChecked.length > 0) {
      const a = {
        checked: !1,
        indeterminate: !0,
        value: o.value,
        hasChildren: !0
      };
      r.push(a), n.push(a);
    }
  } else if (t.includes(o.value)) {
    const s = {
      checked: !0,
      indeterminate: !1,
      value: o.value,
      hasChildren: !1
    };
    r.push(s), n.push(s);
  }
  return {
    result: n,
    currentTreeChecked: r
  };
}
function iE(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : jc(t, n).result.some((r) => r.value === e && r.checked);
}
const lE = kg(iE);
function cE(e, t, n) {
  return n.length === 0 ? !1 : jc(t, n).result.some((r) => r.value === e && r.indeterminate);
}
const dE = kg(cE);
function Cy(e, t, n, r = {}) {
  return t.forEach((o) => {
    r[o.value] = o.value in e ? e[o.value] : o.value === n, Array.isArray(o.children) && Cy(e, o.children, n, r);
  }), r;
}
function uE(e, t, n) {
  if (n) return e;
  const r = [];
  return e.forEach((o) => r.push(...fl(o, t))), Array.from(new Set(r));
}
function Ey(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Ey(n.children));
  return t;
}
function Ny({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: r, initialExpandedState: o = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: p, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [v, b] = g.useState([]), [x, w] = $t({
    value: t,
    defaultValue: o,
    finalValue: {},
    onChange: f
  }), [E, j] = $t({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: p
  }), [S, C] = $t({
    value: r,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [I, A] = g.useState(null), P = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [R, B] = g.useState([]), [O, F] = g.useState({}), D = g.useCallback((Y) => {
    w(Cy(x, Y, E)), C(uE(S, Y, m)), b(Y);
  }, [
    E,
    S,
    x,
    m
  ]), q = g.useCallback(async (Y) => {
    if (h && !(P.current.has(Y) || $.current.has(Y))) {
      P.current.add(Y), B(Array.from(P.current)), F((K) => {
        if (!(Y in K)) return K;
        const J = { ...K };
        return delete J[Y], J;
      });
      try {
        await h(Y), $.current.add(Y);
      } catch (K) {
        const J = K instanceof Error ? K : new Error(String(K));
        F((fe) => ({
          ...fe,
          [Y]: J
        }));
      } finally {
        P.current.delete(Y), B(Array.from(P.current));
      }
    }
  }, [h]), _ = g.useCallback((Y) => {
    if (!h) return;
    const K = ma(Y, v);
    K && K.hasChildren && !Array.isArray(K.children) && q(Y);
  }, [
    h,
    v,
    q
  ]), M = g.useCallback((Y) => {
    const K = {
      ...x,
      [Y]: !x[Y]
    };
    K[Y] ? c?.(Y) : i?.(Y), K[Y] && _(Y), w(K);
  }, [
    i,
    c,
    x,
    _
  ]), N = g.useCallback((Y) => {
    x[Y] !== !1 && i?.(Y), w({
      ...x,
      [Y]: !1
    });
  }, [i, x]), T = g.useCallback((Y) => {
    x[Y] !== !0 && c?.(Y), _(Y), w({
      ...x,
      [Y]: !0
    });
  }, [
    c,
    x,
    _
  ]), z = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !0, _(K);
    }), w(Y);
  }, [x, _]), H = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !1;
    }), w(Y);
  }, [x]), L = g.useCallback((Y) => {
    if (!a)
      return E.includes(Y) ? (A(null), []) : (A(Y), [Y]);
    if (E.includes(Y))
      return A(null), E.filter((K) => K !== Y);
    A(Y), j([...E, Y]);
  }, [E]), V = g.useCallback((Y) => {
    A(Y), j(a ? E.includes(Y) ? E : [...E, Y] : [Y]);
  }, [E]), W = g.useCallback((Y) => {
    I === Y && A(null), j(E.filter((K) => K !== Y));
  }, [E]), Q = g.useCallback(() => {
    j([]), A(null);
  }, []), ee = g.useCallback((Y) => {
    if (m)
      S.includes(Y) || C([...S, Y]);
    else {
      const K = fl(Y, v);
      C(Array.from(/* @__PURE__ */ new Set([...S, ...K])));
    }
  }, [
    v,
    S,
    m
  ]), ue = g.useCallback((Y) => {
    if (m) C(S.filter((K) => K !== Y));
    else {
      const K = fl(Y, v);
      C(S.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    S,
    m
  ]), pe = g.useCallback(() => {
    C(m ? Ey(v) : ky(v));
  }, [v, m]), Le = g.useCallback(() => {
    C([]);
  }, []), se = g.useCallback(() => m ? S.map((Y) => {
    const K = ma(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : jc(v, S).result, [
    m,
    S,
    v
  ]), X = g.useCallback((Y) => m ? S.includes(Y) : lE(Y, v, S), [
    m,
    S,
    v
  ]), ae = g.useCallback((Y) => m ? !1 : dE(Y, v, S), [
    m,
    S,
    v
  ]), he = g.useCallback((Y) => R.includes(Y), [R]), Ce = g.useCallback((Y) => O[Y] || null, [O]), ne = g.useCallback((Y) => {
    $.current.delete(Y), F((K) => {
      if (!(Y in K)) return K;
      const J = { ...K };
      return delete J[Y], J;
    });
  }, []);
  return g.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: E,
    checkedState: S,
    anchorNode: I,
    initialize: D,
    toggleExpanded: M,
    collapse: N,
    expand: T,
    expandAllNodes: z,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: ee,
    uncheckNode: ue,
    checkAllNodes: pe,
    uncheckAllNodes: Le,
    setCheckedState: C,
    toggleSelected: L,
    select: V,
    deselect: W,
    clearSelected: Q,
    setSelectedState: j,
    getCheckedNodes: se,
    isNodeChecked: X,
    isNodeIndeterminate: ae,
    isNodeLoading: he,
    getNodeLoadError: Ce,
    loadNode: q,
    invalidateNode: ne
  }), [
    m,
    a,
    x,
    E,
    S,
    I,
    D,
    M,
    N,
    T,
    z,
    H,
    w,
    ee,
    ue,
    pe,
    Le,
    C,
    L,
    V,
    W,
    Q,
    j,
    se,
    X,
    ae,
    he,
    Ce,
    q,
    ne
  ]);
}
function fE(e, t, n) {
  const r = ma(t, e);
  if (!r || !r.children) return !1;
  function o(s) {
    for (const a of s)
      if (a.value === n || a.children && o(a.children)) return !0;
    return !1;
  }
  return o(r.children);
}
function pE(e, t, n, r) {
  const o = t.getBoundingClientRect(), s = e.clientY - o.top, a = o.height;
  return n ? r ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const hE = {
  elementProps: {},
  dragHandleProps: void 0
};
function mE({ nodeValue: e, hasChildren: t, isExpanded: n, data: r, onDragDrop: o, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = g.useState(!1);
  return g.useEffect(() => {
    if (!i || !c) return;
    const b = () => d(!1);
    return window.addEventListener("mouseup", b), () => window.removeEventListener("mouseup", b);
  }, [i, c]), o ? {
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
        if (!x || x === e || fE(r, x, e)) return;
        const w = b.currentTarget, E = pE(b, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: E
        })) {
          const S = s.current.currentDropTarget;
          S && S !== w && S.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== w && j.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", E), s.current.currentDropTarget = w;
      },
      onDragLeave: (b) => {
        const x = b.currentTarget, w = b.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const x = b.currentTarget, w = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const E = s.current.draggedValue;
        if (E && w && E !== e) {
          const j = {
            draggedNode: E,
            targetNode: e,
            position: w
          };
          (!a || a(j)) && o(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (b) => {
        const x = b.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const E = s.current.currentDropTarget;
        E && E.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : hE;
}
function hh(e, t, n) {
  if (!e || !t) return [];
  const r = n.indexOf(e), o = n.indexOf(t), s = Math.min(r, o), a = Math.max(r, o);
  return n.slice(s, a + 1);
}
function gE(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Mf({ node: e, getStyles: t, rootIndex: n, controller: r, expandOnClick: o, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: p, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: v, allowDrop: b, withDragHandle: x, dragStateRef: w, data: E }) {
  const j = g.useRef(null), S = Array.isArray(e.children) && e.children.length > 0, C = !!e.hasChildren && !S, I = S || C, A = r.isNodeLoading(e.value), P = r.getNodeLoadError(e.value), $ = r.expandedState[e.value] || !1, R = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Mf, {
    node: N,
    flatValues: d,
    getStyles: t,
    rootIndex: void 0,
    level: i + 1,
    controller: r,
    expandOnClick: o,
    isSubtree: !0,
    renderNode: c,
    selectOnClick: s,
    allowRangeSelection: p,
    expandOnSpace: f,
    checkOnSpace: h,
    keepMounted: m,
    onDragDrop: v,
    allowDrop: b,
    withDragHandle: x,
    dragStateRef: w,
    data: E
  }, N.value)), { elementProps: B, dragHandleProps: O } = mE({
    nodeValue: e.value,
    hasChildren: I,
    isExpanded: $,
    data: E,
    onDragDrop: v,
    dragStateRef: w,
    allowDrop: b,
    withDragHandle: x
  }), F = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), $) {
        const T = N.currentTarget.querySelector("[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      } else r.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && I) r.collapse(e.value);
      else if (a) {
        const T = Ep(N.currentTarget, "[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const T = Ep(N.currentTarget, "[data-tree-root]");
      if (!T) return;
      N.stopPropagation(), N.preventDefault();
      const z = Array.from(T.querySelectorAll("[role=treeitem]")).filter((W) => gE(W, T)), H = z.indexOf(N.currentTarget);
      if (H === -1) return;
      const L = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = z[L];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = z[L];
        W && r.setSelectedState(hh(r.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (f && (N.stopPropagation(), N.preventDefault(), r.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), r.isNodeChecked(e.value) ? r.uncheckNode(e.value) : r.checkNode(e.value)));
  }, D = (N) => {
    N.stopPropagation(), p && N.shiftKey && r.anchorNode ? (r.setSelectedState(hh(r.anchorNode, e.value, d)), j.current?.focus()) : (o && r.toggleExpanded(e.value), s && r.select(e.value), j.current?.focus());
  }, q = r.selectedState.includes(e.value), _ = {
    ...t("label"),
    onClick: D,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...B
  }, M = $ && A && R.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": q,
    "data-value": e.value,
    "data-selected": q || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: F,
    onBlur: (N) => {
      N.currentTarget.contains(N.relatedTarget) || N.currentTarget.removeAttribute("data-focus-ring");
    },
    ref: j,
    children: [
      typeof c == "function" ? c({
        node: e,
        level: i,
        selected: q,
        isRoot: i === 1,
        tree: r,
        expanded: $,
        hasChildren: I,
        isLoading: A,
        loadError: P,
        elementProps: _,
        dragHandleProps: O
      }) : /* @__PURE__ */ l.jsx("div", {
        ..._,
        children: e.label
      }),
      M && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Ju, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && R.length > 0 ? /* @__PURE__ */ l.jsx(g.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: R
        })
      }) : $ && R.length > 0 && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: R
      })
    ]
  });
}
Mf.displayName = "@mantine/core/TreeNode";
var Py = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Ty(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Ty(n.children)), t), []);
}
const vE = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Ry = qe((e, { levelOffset: t }) => ({ root: { "--level-offset": ln(t) } })), Sc = we((e) => {
  const t = ce("Tree", vE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: p, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: v, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: E, onDragDrop: j, allowDrop: S, withDragHandle: C, withLines: I, attributes: A, ref: P, ...$ } = t, R = Ny(), B = p || R, O = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), F = _e({
    name: "Tree",
    classes: Py,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Ry
  }), D = Kx(() => m && B.clearSelected()), q = ut(P, D), _ = g.useMemo(() => Ty(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const M = c.map((N, T) => /* @__PURE__ */ l.jsx(Mf, {
    node: N,
    getStyles: F,
    rootIndex: T,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: f,
    flatValues: _,
    allowRangeSelection: v,
    expandOnSpace: b,
    checkOnSpace: w,
    keepMounted: E,
    onDragDrop: j,
    allowDrop: S,
    withDragHandle: C,
    dragStateRef: O,
    data: c
  }, N.value));
  return /* @__PURE__ */ l.jsx(oe, {
    component: "ul",
    ref: q,
    ...F("root"),
    ...$,
    role: "tree",
    "aria-multiselectable": B.multiple,
    "data-tree-root": !0,
    "data-with-lines": I || void 0,
    children: M
  });
});
Sc.displayName = "@mantine/core/Tree";
Sc.classes = Py;
Sc.varsResolver = Ry;
function yE(e) {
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
function Iy(e, t) {
  const { created: n = [], changed: r = [], removed: o = [] } = e ?? {}, s = (c) => t ? t.has(c) : !o.includes(c), a = n.find(s) ?? r.find(s), i = a ?? o[0] ?? n[0] ?? r[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function My(e, t, n) {
  const { project: r, documentId: o, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: p } = e, f = yE(p);
  return {
    project: r,
    documentId: o,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: p,
    kind: f,
    ...Iy(e, n),
    canUndo: t && i.kind === "agent" && (f === "applied" || f === "batchApplied")
  };
}
function bE(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function wE(e, t, n) {
  const r = e.slice().reverse();
  if (t === n) return r;
  const o = [];
  for (const s of n) {
    if (t.includes(s) || r.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    o.push(s);
  }
  return o.concat(r).slice(0, 50);
}
function xE(e, t, n) {
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = My(a, !r.has(a.project), n?.(a));
    i.projectName = t.get(a.project), r.add(a.project);
    const c = o.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return o.set(a.project, c), i;
  });
}
function jE(e, t, n, r, o) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = r?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, p) => My(d, p === 0, o));
  if (r)
    for (let d = r.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const p = r.entries[d], { transaction: f, position: h, actor: m, kind: v, recordedAt: b, operation: x, outcome: w } = p, E = a.get(f), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: f,
        version: h,
        actor: m,
        kind: v,
        recordedAt: b,
        operation: E?.operation ?? x?.op,
        source: E?.source,
        ...Iy(w ?? E, o),
        canUndo: j && r.sequence === void 0 ? void 0 : j && m.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function SE(e) {
  let t = null, n, r, o, s = 0, a = !1;
  function i() {
    window.clearTimeout(o), s = 0, r !== void 0 && (window.clearInterval(r), r = void 0, e.polling(!1));
  }
  function c() {
    window.clearTimeout(o), s++, s >= 3 && r === void 0 && (e.polling(!0), r = window.setInterval(e.poll, 1500), e.poll()), (!t || t.readyState === EventSource.CLOSED) && (window.clearTimeout(n), n = window.setTimeout(d, r === void 0 ? 1e3 : 5e3));
  }
  function d() {
    if (a) return;
    try {
      t = new EventSource("/api/events");
    } catch {
      c();
      return;
    }
    const p = t;
    p.onopen = () => {
      p === t && (window.clearTimeout(o), o = window.setTimeout(i, 3e3));
    }, p.onerror = () => {
      p === t && c();
    }, p.onmessage = ({ data: f }) => {
      if (p !== t) return;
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
    a = !0, window.clearTimeout(n), window.clearTimeout(o), window.clearInterval(r), t?.close(), t = null;
  };
}
function mh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Ay(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), r = [
    "[mcp_servers.assemblash]",
    `command = ${mh(e.executable)}`,
    `args = [${t.map(mh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: r },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Ly(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function kE({
  host: e,
  controller: t
}) {
  Ae();
  const [n, r] = g.useState(null), [o, s] = g.useState(!1), a = g.useRef(e);
  a.current = e, g.useEffect(() => (t.current = (c) => {
    r(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Ay(n);
  return /* @__PURE__ */ l.jsxs(
    ft,
    {
      id: "agents-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: () => s(!1),
      title: u("agents.dialogTitle"),
      centered: !0,
      size: "min(720px, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      returnFocus: !0,
      children: [
        /* @__PURE__ */ l.jsx(Ln, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ l.jsx(Fp, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: u("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", c: "dimmed", mb: "md", children: u("agents.introConfig") }),
        /* @__PURE__ */ l.jsxs("p", { id: "agents-token", hidden: n?.tokenRequired !== !0, children: [
          u("agents.tokenBeforeCommand"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "assemblash token show" }),
          " ",
          u("agents.tokenBetweenCommands"),
          " ",
          /* @__PURE__ */ l.jsx("code", { children: "Authorization: Bearer <token>" }),
          u("agents.tokenAfterCommand")
        ] }),
        /* @__PURE__ */ l.jsx(me, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(me, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs(Ln, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(Fp, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Ly(c.text).then(
                    () => a.current.say(u("agents.copied", { title: c.title })),
                    (d) => a.current.say(
                      u("agents.copyError", { error: String(d) }),
                      "error"
                    )
                  );
                },
                children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }),
                  " ",
                  u("agents.copyButton")
                ]
              }
            )
          ] }),
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx(Ln, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(te, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function CE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(kE, { host: e, controller: n }));
  async function r() {
    try {
      const s = await el();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof ke ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function o() {
    try {
      const a = Ay(await el()).find((i) => i.id === "json");
      await Ly(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: r, copyConfig: o };
}
const $y = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Dy(e) {
  return e === "jpeg" ? "jpg" : e;
}
const gh = "original", gi = 90, Fi = "raster", _i = "canvas", vh = 25.4 / 72, vi = 0.1, EE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], NE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], PE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function id(e, t) {
  const n = e.canvas.width, r = e.canvas.height, o = n > r;
  if (t === "canvas") {
    const b = n * vh, x = r * vh;
    return {
      pageSize: t,
      pageWidthMm: b,
      pageHeightMm: x,
      artworkWidthMm: b,
      artworkHeightMm: x,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: o
    };
  }
  const [s, a] = PE[t], i = o ? a : s, c = o ? s : a;
  if (n <= 0 || r <= 0)
    return {
      pageSize: t,
      pageWidthMm: i,
      pageHeightMm: c,
      artworkWidthMm: i,
      artworkHeightMm: c,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: o
    };
  const d = Math.min(i / n, c / r), p = n * d, f = r * d, h = Math.max(0, (i - p) / 2), m = Math.max(0, (c - f) / 2), v = h >= vi || m >= vi;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: p,
    artworkHeightMm: f,
    padXMm: v && h >= vi ? h : 0,
    padYMm: v && m >= vi ? m : 0,
    hasPadding: v,
    landscape: o
  };
}
function TE(e) {
  return Math.round(e * 10) / 10;
}
const RE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function IE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const r = RE.exec(n.message.trim()), o = r ? Number(r[1]) : null, s = r?.[2]?.trim() || null, a = n.layerId ?? s, i = r?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: o, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function yh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function ME(e, t) {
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
        pdfMode: e.pdfMode ?? Fi,
        pageSize: e.pageSize ?? _i
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function AE(e, t, n, r, o = !1, s = null) {
  if (e === "svg" && !o)
    return {
      url: Gx(t, Re(n), s),
      filename: `${r}.svg`
    };
  const a = Dy(e);
  return { url: tl(t, r, a), filename: `${r}.${a}` };
}
const ld = [
  {
    id: "original",
    label: u("export.original"),
    detail: u("export.documentSize"),
    longEdge: null,
    icon: "ph-frame-corners"
  },
  { id: "2k", label: "2K", detail: u("export.longEdge2k"), longEdge: 2048, icon: "ph-image" },
  { id: "4k", label: "4K", detail: u("export.longEdge4k"), longEdge: 3840, icon: "ph-image-square" },
  { id: "8k", label: u("export.resolution8k"), detail: u("export.longEdge8k"), longEdge: 7680, icon: "ph-sparkle" }
], LE = 60;
function bh(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Yx(e),
    pages: e.pages.map((t, n) => ({
      id: t.pageId,
      number: n + 1,
      width: t.width,
      height: t.height,
      version: t.version,
      revision: t.revision ?? null,
      bleed: t.bleed === !0
    }))
  };
}
function $E(e, t) {
  return e.length === t.length && e.every((n, r) => n.id === t[r].id);
}
function DE(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const r = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, p] = c.map((f) => /^[0-9]+$/.test(f.trim()) ? Number(f.trim()) : 0);
    if (d < 1 || p < 1) return n("notANumber", a.trim());
    if (d > p) return n("reversed", a.trim());
    r.push([d, p]);
  }
  const o = r.find(([, a]) => a > t);
  if (o) return n("outOfRange", String(o[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, i] of r)
    for (let c = a; c <= i; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, i) => a - i) };
}
function yi(e) {
  const t = [...new Set(e)].sort((r, o) => r - o), n = [];
  for (let r = 0; r < t.length; r += 1) {
    const o = t[r];
    for (; t[r + 1] === t[r] + 1; ) r += 1;
    const s = t[r];
    n.push(o === s ? `${o}` : `${o}-${s}`);
  }
  return n.join(",");
}
function wh(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function OE(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function zE(e, t, n, r) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((o) => r.has(o.id)) : e.filter((o) => o.id === n);
}
function FE(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function xh(e, t, n, r, o) {
  return n && e === "quiet" && !$E(n, o) || n && e === "refusal" && t === "all" && o.some((a) => !n.some((i) => i.id === a.id)) ? "ask" : { current: o.some((a) => a.id === r.current) ? r.current : null, selected: FE(o, r.selected) };
}
function _E(e, t) {
  return t?.where === "this" ? { choice: { current: t.current, selected: t.selected }, reason: "person" } : { choice: { current: e, selected: t?.selected ?? /* @__PURE__ */ new Set() }, reason: "opening" };
}
function jh(e, t) {
  return e.length === t.length && e.every((n, r) => n === t[r]);
}
function Sh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function bi(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function BE(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Oy(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, LE - 1 - n);
}
function VE(e, t, n) {
  const r = String(t.at(-1)?.number ?? 0).length, o = Oy(e, t);
  return t.map((s) => `${o}-${String(s.number).padStart(r, "0")}.${n}`);
}
function HE(e, t, n) {
  const r = e.pages.map((o) => o.id);
  return e.named ? {
    pageIds: t.map((o) => o.id),
    expectedPages: r,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: r };
}
const qE = 144;
function zy(e, t) {
  switch (e.kind) {
    case "empty":
      return u("export.rangeEmpty");
    case "notANumber":
      return u("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return u("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return u("export.rangeOutOfRange", { value: e.value, count: le(t) });
  }
}
function WE({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(Ha, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function UE(e) {
  const { pages: t, scope: n, selected: r } = e;
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((o) => /* @__PURE__ */ l.jsx(
      Xt,
      {
        component: "button",
        type: "button",
        "data-pages": o.id,
        role: "radio",
        "aria-checked": n === o.id,
        withBorder: !0,
        p: "xs",
        style: e.choiceStyle(n === o.id),
        onClick: () => e.onScope(o.id),
        children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${o.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: o.label })
        ] })
      },
      o.id
    )) }),
    e.note ? /* @__PURE__ */ l.jsx(G, { id: "export-pages-note", role: "status", size: "sm", children: e.note }) : null,
    n === "selected" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { align: "flex-end", justify: "space-between", gap: "sm", children: [
        /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? zy(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (o) => e.onRange(o.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": r.size, children: Fe("export.selectedCount", r.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((o) => {
        const s = u("pages.pageName", { index: le(o.number) }), a = Math.min(1, qE / Math.max(o.width, o.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": o.id, "data-checked": r.has(o.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: ho(e.project, o.version, a, { pageId: o.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            zn,
            {
              size: "xs",
              checked: r.has(o.id),
              label: le(o.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(o.id, i.currentTarget.checked)
            }
          )
        ] }, o.id);
      }) })
    ] }) : null
  ] });
}
const KE = {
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
  noSuchProject: "errors.noSuchProject",
  exportReplaced: "refusals.exportReplaced",
  exportOutsideProject: "refusals.exportOutsideProject",
  exportOverProjectFile: "refusals.exportOverProjectFile",
  exportOverSpecialFile: "refusals.exportOverSpecialFile",
  invalidPageSetName: "refusals.invalidPageSetName",
  pageSetUnreadable: "refusals.pageSetUnreadable"
};
function Wd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function rr(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function kh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const GE = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function YE(e) {
  const t = Wd(e.details);
  if (e.code === "missingFont") {
    const r = typeof t.weight == "number" ? ` ${t.weight}` : "", o = t.style === "italic" ? ` ${u("runs.italic")}` : "";
    return { text: u("review.missingFont", { font: `${rr(t.family)}${r}${o}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: u("review.missingGlyph"), engine: e.message };
  if (GE.has(e.code)) return { text: u("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: u("review.pictureFails"), engine: e.message };
  const n = kc(e);
  return n ? { text: n, engine: null } : { text: u("review.pageFails"), engine: e.message };
}
function kc(e) {
  const t = KE[e.code];
  if (t) return u(t);
  const n = Wd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: rr(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: rr(n.set) });
    case "pageSetMemberMissing": {
      const o = (Array.isArray(n.missing) ? n.missing : []).map((s) => rr(Wd(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: rr(n.set), names: o || "?" });
    }
    case "pageSetLoop": {
      const r = Array.isArray(n.chain) ? n.chain.map((o) => rr(o)) : [];
      return u("refusals.pageSetLoop", { set: r[0] ?? "?", chain: r.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const r = (o) => typeof o == "number" ? String(o + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: rr(n.set),
        project: rr(n.project),
        first: r(n.first),
        second: r(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: rr(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: kh(n.pages), limit: kh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function XE(e, t, n) {
  const { quality: r, pageSize: o, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function cd(e, t, n) {
  return e.pages.every((r) => {
    if (r.project !== t) return !0;
    const o = n?.pages.find((s) => s.id === r.pageId);
    return !o || o.revision === null || o.revision === r.revision;
  });
}
function JE(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function dd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Vn(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function ZE(e) {
  const t = Number(e);
  return Vn(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function Ud(e) {
  return typeof e == "string" && e !== "" ? u("review.layer", { name: e }) : u("review.layerWithoutName");
}
const Ch = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, QE = {
  brightness: "effects.brightness",
  contrast: "effects.contrast",
  saturation: "effects.saturation",
  hueRotate: "effects.hueRotate",
  invert: "effects.invert",
  blur: "effects.blur",
  grain: "effects.grain",
  dropShadow: "effects.dropShadow",
  svgFilter: "review.svgFilter"
};
function ud(e, t) {
  return (Array.isArray(e) ? e : []).map((r) => {
    const o = t[String(r)];
    return o ? u(o) : String(r);
  }).join(", ") || "?";
}
function e1(e, t, n, r) {
  const o = dd(r), s = Ud(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(u("review.contentOutsideMargins", { layer: s, sides: ud(o.sides, Ch) }));
    case "contentInsideBleed":
      return a(u("review.contentInsideBleed", { layer: s, sides: ud(o.sides, Ch) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [u(d, {
        margins: Vn(dd(c).margins),
        canvas: Vn(dd(c).canvas)
      })];
      return a([
        u("review.marginsLeaveNoSafeArea"),
        ...i(o.across, "review.marginsAcross"),
        ...i(o.down, "review.marginsDown")
      ].join(" "));
    }
    case "textMissingGlyph":
      return a(u("review.textMissingGlyph", {
        layer: s,
        family: String(o.family ?? "?"),
        character: String(o.character ?? "?"),
        code: String(o.codePoint ?? "?")
      }));
    case "wordBrokenMidWord":
      return a(u("review.wordBrokenMidWord", { layer: s, width: Vn(o.width) }));
    case "textOverflowsBox":
      return a(u("review.textOverflowsBox", {
        layer: s,
        needed: ZE(o.needed),
        height: Vn(o.height)
      }));
    case "textCoveredByLayer":
      return a(u("review.textCoveredByLayer", {
        layer: s,
        above: Ud(o.coveredByName),
        percent: Vn(o.percent)
      }));
    case "assetBelowTargetResolution":
      return a(u("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Vn(o.sourceWidth)} × ${Vn(o.sourceHeight)}`,
        output: `${Vn(o.outputWidth)} × ${Vn(o.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(u("review.pdfVectorFallback", { layer: s, effects: ud(o.effects, QE) }));
    case "cannotMeasureText":
      return { text: u("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function t1(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, o = (s, a, i, c) => r({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? u("review.refusedLayer", { layer: Ud(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = kc(e.refusal);
    o(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = YE(s.refusal);
      o(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      r({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...e1(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const n1 = 500, r1 = 3e3, o1 = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class Fy {
  constructor(t, n = o1) {
    this.job = t, this.clock = n;
  }
  job;
  clock;
  running = !1;
  due = null;
  firstHint = null;
  notBefore = 0;
  timer = null;
  get active() {
    return this.running;
  }
  /** The person asked. */
  now() {
    this.due = this.clock.now(), this.firstHint = null, this.plan();
  }
  /** Something can have changed. */
  hint(t = n1) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + r1)), this.plan());
  }
  /** Forgets each reason. A job that runs goes to its end. */
  cancel() {
    this.due = null, this.firstHint = null, this.plan();
  }
  plan() {
    if (this.timer !== null && this.clock.stop(this.timer), this.timer = null, this.due === null || this.running) return;
    const t = this.due - this.clock.now();
    t > 0 ? this.timer = this.clock.start(() => {
      this.timer = null, this.run();
    }, t) : this.run();
  }
  async run() {
    this.running = !0, this.due = null, this.firstHint = null;
    const t = this.clock.now();
    try {
      await this.job();
    } catch {
    }
    const n = this.clock.now();
    this.notBefore = n + (n - t), this.running = !1, this.due !== null && this.firstHint !== null && (this.due = Math.max(this.due, this.notBefore)), this.plan();
  }
}
function s1(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, r] = g.useState(!1), [o, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [p, f] = g.useState(0), h = g.useRef(0), [m, v] = g.useState(0), b = g.useRef(0), x = g.useRef(null), w = g.useRef(null), E = g.useRef(!1), j = g.useRef(!1), S = g.useRef(null);
  S.current ??= new Fy(async () => {
    const B = b.current, O = () => B !== b.current;
    s(!0);
    try {
      await t.current.settled();
      const F = t.current.request;
      if (O() || !F) return;
      x.current = F.key;
      const D = h.current;
      try {
        if (w.current = await Np(), O()) return;
        const q = await Hm(F.project, F.scale, F.options);
        if (O()) return;
        if (E.current = !1, j.current = !1, q === null) {
          i(null), d(u("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: q, key: F.key, doubts: D, at: /* @__PURE__ */ new Date() });
        const _ = t.current;
        _.project && !cd(q, _.project, _.list) && _.readList();
      } catch (q) {
        if (O()) return;
        if (j.current = !(q instanceof ke), q instanceof ke && (q.code === "pageListChanged" || q.code === "noSuchPage")) {
          E.current = !0, t.current.readList();
          return;
        }
        q instanceof ke && i(null), d(q instanceof $a ? u("export.reviewNoConnection") : t.current.explain(q));
      }
    } finally {
      O() || s(!1);
    }
  });
  const C = S.current, I = (B) => {
    h.current += 1, f(h.current), C.hint(B);
  }, { request: A, project: P, list: $ } = e, R = A?.key ?? null;
  return g.useEffect(() => {
    !n || R === null || R === x.current || (x.current = R, C.now());
  }, [n, R, C]), g.useEffect(() => {
    !n || R === null || !P || C.active || (E.current ? (E.current = !1, C.hint()) : a && a.key === R && !cd(a.answer, P, $) && C.hint(0));
  }, [n, R, P, $, a, C]), g.useEffect(() => () => {
    b.current += 1, C.cancel();
  }, [C]), {
    on: n,
    checking: o,
    held: a,
    failure: c,
    asks: m,
    current: a !== null && c === null && a.key === R && a.doubts === p && P !== null && cd(a.answer, P, $),
    press() {
      o || R === null || (x.current = R, v(m + 1), r(!0), C.now());
    },
    reset(B) {
      b.current += 1, x.current = null, E.current = !1, j.current = !1, w.current = null, C.cancel(), B && v(m + 1), r(B), s(!1), i(null), d(null);
    },
    changed(B, O) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((q) => q.project === B)) || O && B === t.current.project) && I();
    },
    async recheckFonts() {
      if (n && j.current) return I(0);
      const B = w.current, O = b.current;
      if (!n || B === null) return;
      const F = await Np().catch(() => null);
      O === b.current && w.current === B && F !== B && I(0);
    },
    unread() {
      n && I();
    }
  };
}
const Eh = 200;
function a1({ review: e, project: t, set: n, missing: r, onShow: o }) {
  const [s, a] = g.useState(Eh), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), p = g.useRef(0), f = g.useRef(null), h = g.useRef(null), m = g.useRef(null), v = e.held ? t1(e.held.answer) : [], b = v.slice(0, s);
  g.useEffect(() => {
    if (h.current !== null) {
      const I = [...c.current?.querySelectorAll("[data-review-row]") ?? []].find((A) => A.dataset.reviewRow === h.current);
      h.current = null, (I?.querySelector("button") ?? I)?.focus();
      return;
    }
    !f.current || f.current.isConnected || (f.current = null, (!document.activeElement || document.activeElement === document.body) && i.current?.focus());
  });
  const x = !e.checking && (e.held !== null || e.failure !== null);
  g.useEffect(() => {
    p.current !== e.asks && (x && (p.current = e.asks), d.current?.scrollIntoView({ block: "nearest" }));
  }, [e.asks, x]);
  const w = e.held?.answer.pages.length ?? 0, E = e.held ? v.length === 0 ? Fe("export.reviewNone", w) : Fe("export.reviewCount", v.length) : "", j = e.checking ? u("export.reviewChecking") : r ? e.held ? u("export.reviewOldBecause", { reason: r }) : r : e.held && !e.current ? u("export.reviewOld") : e.held && n ? u("export.reviewAt", { time: Dj(e.held.at) }) : "", S = [];
  for (const I of b) {
    const A = I.page ? `${I.page.project}
${I.page.pageId}` : "";
    if (S.at(-1)?.key !== A) {
      const P = I.page && le(I.page.number);
      S.push({
        key: A,
        heading: !I.page || !P ? u("export.reviewAllPages") : n ? u("export.reviewPageOf", { page: P, project: I.page.project }) : u("pages.pageName", { index: P }),
        rows: []
      });
    }
    S.at(-1).rows.push(I);
  }
  function C(I) {
    const A = JE(I, t);
    return A === null ? null : A === "other" ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.reviewOther", { project: I.page.project }) }) : /* @__PURE__ */ l.jsx(
      te,
      {
        type: "button",
        size: "compact-xs",
        variant: "default",
        "aria-describedby": `review-${v.indexOf(I)}`,
        onClick: (P) => {
          P.detail < 2 && o(I);
        },
        onKeyDown: (P) => {
          P.key === "Enter" && (P.preventDefault(), P.repeat || (m.current = I.key));
        },
        onKeyUp: (P) => {
          P.key !== "Enter" || m.current !== I.key || (m.current = null, o(I));
        },
        children: u(A === "layer" ? "export.reviewShowLayer" : A === "canvas" ? "export.reviewCanvas" : "export.reviewShowPage")
      }
    );
  }
  return /* @__PURE__ */ l.jsx(
    Xt,
    {
      id: "export-review",
      ref: d,
      component: "section",
      "aria-labelledby": "export-review-title",
      withBorder: !0,
      p: "sm",
      "data-current": e.current,
      "data-checking": e.checking,
      children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
          /* @__PURE__ */ l.jsx(G, { id: "export-review-title", component: "h3", ref: i, tabIndex: -1, size: "sm", fw: 600, children: u("export.reviewTitle") }),
          /* @__PURE__ */ l.jsx(G, { id: "export-review-state", size: "xs", children: j })
        ] }),
        /* @__PURE__ */ l.jsx(G, { id: "export-review-count", size: "sm", "aria-live": "polite", "data-count": v.length, children: E }),
        e.failure ? /* @__PURE__ */ l.jsx(G, { id: "export-review-error", role: "alert", size: "sm", c: "red", children: e.failure }) : null,
        v.length > 0 ? /* @__PURE__ */ l.jsxs(
          "div",
          {
            id: "export-review-list",
            ref: c,
            onFocus: (I) => {
              f.current = I.target;
            },
            onBlur: (I) => {
              I.relatedTarget && (f.current = null);
            },
            children: [
              S.map((I) => /* @__PURE__ */ l.jsxs("section", { children: [
                /* @__PURE__ */ l.jsx(G, { component: "h4", size: "xs", fw: 600, c: "dimmed", children: I.heading }),
                /* @__PURE__ */ l.jsx("ul", { children: I.rows.map((A) => /* @__PURE__ */ l.jsxs(
                  "li",
                  {
                    tabIndex: -1,
                    "data-review-row": A.key,
                    "data-code": A.code,
                    "data-page": A.page?.number ?? "",
                    "data-project": A.page?.project ?? "",
                    "data-layer": A.layerId ?? "",
                    children: [
                      /* @__PURE__ */ l.jsxs("div", { id: `review-${v.indexOf(A)}`, children: [
                        A.refused ? /* @__PURE__ */ l.jsx(oc, { size: "xs", color: "red", variant: "light", children: u("export.reviewRefused") }) : null,
                        /* @__PURE__ */ l.jsx(G, { size: "sm", children: A.text }),
                        A.engine ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", lang: "en", children: A.engine }) : null
                      ] }),
                      C(A)
                    ]
                  },
                  A.key
                )) })
              ] }, I.key)),
              v.length > b.length ? /* @__PURE__ */ l.jsx(te, { id: "export-review-more", type: "button", size: "compact-sm", variant: "default", onClick: () => {
                h.current = v[s]?.key ?? null, a(s + Eh);
              }, children: u("export.reviewMore", { count: le(v.length - b.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const i1 = 4294967295, l1 = 65535, c1 = 33, Kd = 30, Gd = 46, d1 = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let r = 0; r < 8; r += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function u1(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = d1[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function f1(e) {
  return e.reduce(
    (t, n) => t + Kd + Gd + 2 * n.name.length + n.data.size,
    22
  );
}
async function p1(e) {
  if (f1(e) > i1 || e.length > l1)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let r = 0, o = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = u1(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, c1, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, p = new DataView(new ArrayBuffer(Kd));
    p.setUint32(0, 67324752, !0), d(p, 4), t.push(p.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(Gd));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, r, !0), n.push(f.buffer, i), r += Kd + i.length + a.data.size, o += Gd + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, o, !0), s.setUint32(16, r, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const h1 = 0.5;
function qs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? h1 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function m1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function wi(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function g1(e) {
  return e < 1024 ? u("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ws(e) {
  return $y.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function fd(e) {
  return e instanceof ke ? kc(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Yt(e) {
  return le(TE(e));
}
function v1(e) {
  if (e.page !== null && e.reason !== null) {
    const t = le(e.page);
    return e.project && e.layerId ? u("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? u("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? u("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : u("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Us(e) {
  const t = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
  if (t === 0) return;
  const n = Array.from(
    e.currentTarget.querySelectorAll('[role="radio"]:not(:disabled)')
  );
  if (n.length < 2) return;
  const r = n.indexOf(e.target);
  if (r < 0) return;
  e.preventDefault();
  const o = n[(r + t + n.length) % n.length];
  o.focus(), o.click();
}
const Nh = 3;
function y1({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), p = (52 - c) / 2, f = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), v = (52 - h) / 2, b = (44 - m) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Yt(e.pageWidthMm),
    height: Yt(e.pageHeightMm),
    ptWidth: le(t.width),
    ptHeight: le(t.height)
  }) : u("export.pagePreviewSize", {
    width: Yt(e.pageWidthMm),
    height: Yt(e.pageHeightMm)
  }), w = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Yt(e.artworkWidthMm),
    height: Yt(e.artworkHeightMm),
    pad: Yt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Yt(e.artworkWidthMm),
    height: Yt(e.artworkHeightMm),
    pad: Yt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Xt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: p, y: f, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: v, y: b, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(G, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(G, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function b1({ host: e, controller: t }) {
  const [n, r] = g.useState("png"), [o, s] = g.useState(gh), [a, i] = g.useState(gi), [c, d] = g.useState(!1), [p, f] = g.useState("auto"), [h, m] = g.useState({ status: "loading" }), [v, b] = g.useState(null), [x, w] = g.useState(/* @__PURE__ */ new Set()), [E, j] = g.useState(""), [S, C] = g.useState(null), [I, A] = g.useState(Fi), [P, $] = g.useState(_i), [R, B] = g.useState("assemblash-export"), [O, F] = g.useState(null), [D, q] = g.useState([]), [_, M] = g.useState(0), [N, T] = g.useState(null), [z, H] = g.useState(!1), [L, V] = g.useState(!1), [W, Q] = g.useState(null), [ee, ue] = g.useState(null), [pe, Le] = g.useState(null);
  Ae();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), he = g.useRef(0), [Ce, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(ee), De = g.useRef(null);
  De.current ??= new Fy(() => rt.current());
  const ge = e.document(), xe = n === "pdf", Ke = n === "svg" || xe && I === "vector", Ve = ld.find((U) => U.id === o) ?? ld[0], ie = h.status === "ready" ? h.list : null, zt = ie !== null && ie.pages.length > 1, Pe = OE(p, xe, ee !== null), It = Pe === "set" && ee !== null;
  ie && (fe.current = ie), Ie.current = ee;
  const Fn = zt || ie !== null && (p === "selected" || p === "all"), Nt = ie !== null && v === null, mn = Nt && Pe === "this", Te = It || !ie ? null : mn ? [] : zE(ie.pages, Pe === "set" ? "all" : Pe, v, x), Ye = Te?.[0] ?? (ge ? { width: ge.canvas.width, height: ge.canvas.height } : null), tn = Ye ? { canvas: { width: Ye.width, height: Ye.height } } : null, vt = Te !== null && BE(Te), nn = Te ? Te.some((U) => U.bleed) || !zt && ge !== null && yh(ge) : ge !== null && yh(ge), Qr = !xe && Te !== null && Te.length > 1, eo = xe && tn ? id(tn, P) : null, Oo = (U) => ie?.pages.find((Se) => Se.id === U)?.number, Er = Oo(v), Xe = Oo(ge?.id), yt = Pe === "this" && Er && Xe && Er !== Xe ? u("export.pagesNotOnScreen", { page: le(Er), shown: le(Xe) }) : null, Kt = Fn && Pe === "selected" ? S ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, zo = h.status !== "ready" || Kt !== null || Te !== null && Te.length === 0 || It && ee.projects === null;
  function re(U) {
    const Se = Te?.length ? Te : Ye ? [Ye] : [];
    return Ke ? 1 : Sh(Se, U);
  }
  function ye() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, Le(null), T(null), F(null), q([]), M(0);
  }
  function Je() {
    X.current += 1, H(!1), ye();
  }
  async function er(U) {
    return U === void 0 ? null : qm(U).then((Se) => Se.pages.map((Me) => Me.project), () => []);
  }
  async function bt(U, Se, Me) {
    he.current += 1;
    const Ge = he.current, Ft = fe.current, wt = Ie.current;
    m({ status: "loading", again: Me !== "opening" }), ne(!1);
    try {
      const [ot, Gt] = await Promise.all([Id(U), er(wt?.set)]);
      if (Ge !== he.current) return;
      const _t = bh(ot), _n = xh(Me, Pe, Ft?.pages ?? null, Se, _t?.pages ?? []);
      if (_n === "ask" || Me === "refusal" && It && wt?.projects && Gt && !jh(wt.projects, Gt)) {
        m({ status: "ready", list: Ft }), ne(!0);
        return;
      }
      b(_n.current), w(_n.selected), j(yi(wh(_t?.pages ?? [], _n.selected))), C(null), wt && Gt && ue({ ...wt, projects: Gt, count: Gt.length || wt.count }), m({ status: "ready", list: _t });
    } catch (ot) {
      Ge === he.current && m({ status: "failed", text: fd(ot), next: Me === "opening" ? "person" : Me });
    }
  }
  const pt = g.useRef(async () => {
  }), nt = g.useRef(() => {
  }), rt = g.useRef(async () => {
  });
  rt.current = async () => {
    const U = ae.current, Se = he.current;
    if (U === null) return;
    const Me = Ie.current, [Ge, Ft] = await Promise.all([Id(U).then(bh, () => null), er(Me?.set)]), wt = fe.current;
    if (Se !== he.current || !wt) return;
    if (!Ge) {
      nt.current();
      return;
    }
    const ot = xh("quiet", Pe, wt.pages, { current: v, selected: x }, Ge.pages) !== "ask" && !(It && Me?.projects && Ft && !jh(Me.projects, Ft));
    ot && m({ status: "ready", list: Ge }), ne(!ot), ot && await pt.current();
  };
  function ht() {
    W && (Je(), bt(W, { current: v, selected: x }, "person"), window.document.getElementById("export-confirm")?.focus());
  }
  function Pt(U) {
    U !== Pe && (Je(), f(U), U === "selected" && ie && x.size === 0 && v && Cn(/* @__PURE__ */ new Set([v])));
  }
  function Cn(U) {
    w(U), j(ie ? yi(wh(ie.pages, U)) : ""), C(null);
  }
  function Nr(U, Se) {
    Je();
    const Me = new Set(x);
    Se ? Me.add(U) : Me.delete(U), Cn(Me);
  }
  function Vs(U) {
    if (Je(), j(U), !ie) return;
    const Se = DE(U, ie.pages.length);
    C(Se.ok ? null : Se.problem), Se.ok ? w(new Set(Se.numbers.map((Me) => ie.pages[Me - 1].id))) : Se.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function jx() {
    if (!Ye || !tn) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (It && ee)
      return I === "vector" ? u("export.pageSetVectorSummary", { count: le(ee.count), set: ee.set }) : u("export.pageSetSummary", { count: le(ee.count), set: ee.set });
    if (mn) return u("export.pageRemoved");
    if (Kt || Te && Te.length === 0) return u("export.noPages");
    if (Qr && Te) {
      const _t = VE(wi(R), Te, Dy(n)), _n = _t.length > Nh ? `${_t.slice(0, Nh - 1).join(", ")} … ${_t.at(-1)}` : _t.join(", ");
      return `${Fe("export.batchSummary", _t.length, { format: Ws(n), pages: yi(Te.map((Uc) => Uc.number)) })} ${_n}`;
    }
    const U = bi(Ye, re(Ve.longEdge)), Se = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${Se} · ${u("export.svgSummary")}`;
    if (!xe) return `${Se} · ${u("export.imageSummary", { format: Ws(n) })}`;
    const Me = id(tn, P), Ge = Yt(Me.pageWidthMm), Ft = Yt(Me.pageHeightMm), wt = I === "vector" ? u("export.vectorPdfSummary", { width: Ge, height: Ft }) : u("export.rasterPdfSummary", { pixels: Se, width: Ge, height: Ft }), ot = Te ?? null;
    return ot ? `${zt ? Fe("export.pdfPagesNumbered", ot.length, { pages: yi(ot.map((_t) => _t.number)) }) : Fe("export.pdfPages", ot.length)} · ${wt}` : wt;
  }
  g.useEffect(() => {
    const U = () => {
      const Se = e.document(), Me = e.project();
      if (!Se || !Me) {
        e.say(u("export.projectRequired"), "error");
        return;
      }
      Je();
      const Ge = J.current?.project === Me ? J.current : null;
      J.current = null, B(Ge?.name ?? wi(Se.name ?? Me)), r(Ge?.format ?? "png"), s(Ge?.resolution ?? gh), i(Ge?.quality ?? gi), d(Ge?.print ?? !1), f(Ge?.scope ?? "auto"), A(Ge?.pdfMode ?? Fi), $(Ge?.pageSize ?? _i), Q(Me);
      const Ft = e.pageSet();
      fe.current = null, Ie.current = Ft && { ...Ft, projects: null }, ue(Ie.current);
      const { choice: wt, reason: ot } = _E(Se.id, Ge);
      b(wt.current), w(wt.selected), ae.current = Me, De.current.cancel(), rn.reset(Ge !== null), K(!1), V(!0), bt(Me, wt, ot);
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function bp(U) {
    U !== n && (Je(), r(U), U === "pdf" && s("original"));
  }
  function wp(U) {
    const Se = wi(R), Me = {
      ...ME({
        format: n,
        quality: a,
        pageSet: It && ee ? ee.set : null,
        pdfMode: I,
        pageSize: P
      }),
      ...It && ee?.projects ? { expectedPages: [...ee.projects] } : {},
      ...xe && c && nn ? { print: !0 } : {},
      ...ie && Te ? HE(ie, Te, xe) : {}
    };
    return n === "svg" && (Me.format = "svg"), {
      scale: re(Ve.longEdge),
      name: Qr && Te ? Oy(Se, Te) : Se,
      options: Me
    };
  }
  async function Sx(U) {
    if (U.preventDefault(), z || zo || !U.currentTarget.reportValidity()) return;
    const Se = e.document();
    if (!W || !Se || !Ye) return;
    if (e.project() !== W) {
      Fo();
      return;
    }
    const { scale: Me, name: Ge, options: Ft } = wp(), wt = bi(Ye, Me), ot = Ws(n);
    B(wi(R));
    const Gt = n === "svg" && !ie?.named, _t = Te?.[0]?.id ?? Yr(W), _n = AE(n, W, Se, Ge, !Gt, _t);
    Je();
    const Uc = X.current, _o = () => Uc !== X.current;
    H(!0), await e.guard(u("export.openButton"), async () => {
      if (!_o())
        try {
          const Ze = Gt ? { path: "", ...wt, bytes: 0 } : await Xx(W, Ge, Me, Ft), to = Ze.files && Ze.files.length > 1 ? Ze.files : null, di = to ? to.length : xe && Ze.pages !== void 0 ? Ze.pages : null;
          if (di !== null ? e.say(Fe("export.exportedCount", di, { format: ot })) : Gt || e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: ot })), _o()) return;
          let ui, jp = _n.filename;
          if (to) {
            const En = [];
            for (const Hs of to) {
              const fi = Hs.path.slice(Hs.path.lastIndexOf("/") + 1), Sp = fi.lastIndexOf(".");
              if (En.push({ name: fi, data: await nl(tl(W, fi.slice(0, Sp), fi.slice(Sp + 1)), Hs) }), _o()) return;
            }
            ui = await p1(En), jp = `${Ge}.zip`;
          } else
            ui = Gt ? await Hl(_n.url) : await nl(_n.url, Ze);
          const { expectedPages: pI, ...Nx } = Ft, Px = Gt ? await Hm(W, Me, _t ? { ...Nx, pageIds: [_t] } : Ft).then((En) => En?.pages.flatMap((Hs) => Hs.warnings) ?? [], () => []) : Ze.warnings ?? [];
          if (_o()) return;
          se.current = URL.createObjectURL(ui), Le({ url: se.current, filename: jp }), q(IE(Ze.warnings).map((En) => (
            // Only a page set has pages of more than one project.
            It || En.project !== W ? En : { ...En, project: null }
          ))), M(Px.filter((En) => En.code !== "pdfVectorFallback" && En.code !== "lockReclaimed").length);
          const Kc = g1(Gt || to ? ui.size : Ze.bytes);
          T(to ? Fe("export.readyFiles", to.length, { format: ot, size: Kc }) : di !== null ? Fe("export.readyCount", di, { format: ot, size: Kc }) : `${le(Ze.width)} × ${le(Ze.height)} ${u("export.ready", { format: ot, size: Kc })}`), Gt && e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: ot }));
        } catch (Ze) {
          throw _o() || (F({ code: Ze instanceof ke ? Ze.code : "unexpected", text: fd(Ze) }), Ze instanceof ke && (Ze.code === "pageListChanged" || Ze.code === "noSuchPage") && await bt(W, { current: v, selected: x }, "refusal")), Ze;
        }
    }), _o() || H(!1);
  }
  const xp = It && ee ? ee.count : Te?.length ?? 1, kx = z ? xp > 1 ? u("export.renderingPages", { count: le(xp) }) : u("export.renderingSize", (() => {
    const U = Ye ? bi(Ye, re(Ve.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? jx(), qc = Fn && ie ? [
    { id: "this", icon: "ph-file", label: Nt ? u("export.pagesCurrentRemoved") : u("export.pagesCurrent", { page: le(ie.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: u(Nt ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...Nt && ie ? [{ id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }] : []
  ];
  xe && ee && qc.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: le(ee.count), set: ee.set }) });
  const ci = L && W && ge && !zo && !Ce ? wp() : null, Wc = ci && W ? { project: W, ...ci, key: XE(W, ci.scale, ci.options) } : null, Cx = Ce ? u("export.pagesChanged") : mn ? u("export.pageRemoved") : Kt && ie ? zy(Kt, ie.pages.length) : Te?.length === 0 ? u("export.noPages") : null, rn = s1({
    request: Wc,
    project: W,
    list: ie,
    settled: e.settled,
    explain: fd,
    readList: () => De.current.now()
  });
  pt.current = rn.recheckFonts, nt.current = rn.unread;
  const Fo = () => {
    he.current += 1, ae.current = null, J.current = null, De.current.cancel(), rn.reset(!1), V(!1), Je();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && Fo();
  }, t.changed = (U, Se = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && De.current.hint(), rn.changed(U, Se));
  };
  function Ex(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const Se = { project: W, format: n, resolution: o, quality: a, print: c, scope: p, where: Pe, current: v, selected: x, pdfMode: I, pageSize: P, name: R };
    K(!0), Fo(), J.current = Se, e.show({
      project: W,
      pageId: U.page.pageId,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": L ? "open" : "closed", opened: L, onClose: Fo, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    Sx(U);
  }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: Fo, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", role: "group", "aria-label": u("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.presets") }),
        [
          ["png", "original", u("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", u("export.original")]
        ].map(([U, Se, Me]) => /* @__PURE__ */ l.jsxs(
          te,
          {
            "data-preset": U + "-" + Se,
            type: "button",
            size: "compact-xs",
            disabled: z,
            variant: "light",
            onClick: () => {
              bp(U), s(Se), i(gi), d(!1), p === "set" && f("auto"), A(Fi), $(_i), Je();
            },
            children: [
              Ws(U),
              " · ",
              Me
            ]
          },
          U + Se
        ))
      ] }),
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ l.jsx(dr, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Us, children: $y.map((U) => /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: qs(n === U.id), onClick: () => bp(U.id), children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: u(U.detail) })
      ] }) }, U.id)) })
    ] }),
    L && h.status === "failed" && W ? /* @__PURE__ */ l.jsx(WE, { text: h.text, retry: () => {
      Je(), bt(W, { current: v, selected: x }, h.next);
    } }) : null,
    L && W && qc.length > 1 ? /* @__PURE__ */ l.jsx(
      UE,
      {
        project: W,
        pages: ie?.pages ?? [],
        options: qc,
        scope: Fn || Nt || Pe === "set" ? Pe : "this",
        selected: x,
        range: E,
        problem: Kt,
        note: yt,
        choiceStyle: qs,
        onKeyDown: Us,
        onScope: Pt,
        onToggle: Nr,
        onRange: Vs
      }
    ) : null,
    L && Ce ? /* @__PURE__ */ l.jsx(Xt, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(te, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: z, onClick: ht, children: u("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(dr, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Us, children: EE.map((U) => /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": I === U.id, withBorder: !0, p: "xs", style: qs(I === U.id), onClick: () => {
        Je(), A(U.id);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: u(U.label) })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: u(U.detail) })
      ] }) }, U.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pageSize") }),
      /* @__PURE__ */ l.jsx(dr, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Us, children: NE.map((U) => {
        const Se = tn ? id(tn, U.id) : null;
        return /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": P === U.id, withBorder: !0, p: "xs", style: qs(P === U.id), onClick: () => {
          Je(), $(U.id);
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: u(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: Se ? u("export.pageSizeMm", { width: Yt(Se.pageWidthMm), height: Yt(Se.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      eo && Ye ? /* @__PURE__ */ l.jsx(
        y1,
        {
          layout: eo,
          page: Ye,
          note: vt && Te ? u("export.pagesMixed", { page: le(Te[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(me, { id: "export-resolution-row", "aria-disabled": Ke, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": Ke, grow: !0, onKeyDown: Us, children: ld.map((U) => {
        const Se = Ye ? bi(Ye, Sh(Te?.length ? Te : [Ye], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-resolution": U.id, disabled: Ke, role: "radio", "aria-checked": o === U.id && !Ke, withBorder: !0, p: "xs", style: qs(o === U.id && !Ke, Ke), onClick: () => {
          s(U.id), Je();
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: U.id === "original" ? u("export.original") : U.id === "8k" ? u("export.resolution8k") : U.label })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", children: Se ? `${le(Se.width)} × ${le(Se.height)}` : u(U.id === "original" ? "export.documentSize" : `export.longEdge${U.id}`) })
        ] }) }, U.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(ps, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      Je(), i(typeof U == "number" ? U : Number(U) || gi);
    } }) : null,
    n === "pdf" && nn ? /* @__PURE__ */ l.jsx(zn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (U) => {
      Je(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(tt, { id: "export-name", label: u("export.fileName"), value: R, onChange: (U) => {
      Je(), B(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    D.length > 0 && !rn.current ? /* @__PURE__ */ l.jsx(Xt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(me, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: Fe("export.vectorFallbackHeading", D.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: D.map((U, Se) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": U.page ?? "",
          "data-warning-layer": U.layerId ?? "",
          "data-warning-project": U.project ?? "",
          children: v1(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${Se}`
      )) })
    ] }) }) : null,
    _ > 0 && !rn.current ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Fe("export.otherWarnings", _) }) : null,
    rn.on && W ? /* @__PURE__ */ l.jsx(a1, { review: rn, project: W, set: It, missing: Cx, onShow: Ex }) : null,
    O ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": O.code, children: O.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: kx }),
      /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(te, { id: "export-download", component: "a", href: pe?.url ?? "#", download: pe?.filename, hidden: !pe, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          u("common.download")
        ] }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-review-run",
            type: "button",
            variant: "default",
            "aria-disabled": Wc === null || rn.checking,
            "data-disabled": Wc === null && h.status !== "loading" || void 0,
            "aria-busy": rn.checking,
            onClick: () => {
              if (!Ce) return rn.press();
              const U = window.document.getElementById("export-pages-show");
              U?.scrollIntoView({ block: "center" }), U?.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ l.jsx("i", { className: "ph ph-list-checks", "aria-hidden": "true" }),
              " ",
              u(rn.on ? "export.reviewAgain" : "export.review")
            ]
          }
        ),
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: Fo, children: u("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": z,
            "aria-disabled": z || zo,
            disabled: zo && !(h.status === "loading" && h.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${z ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              z ? u("export.rendering") : u("export.confirm", { format: Ws(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function w1(e) {
  const t = m1("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(b1, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (r) => n.close?.(r),
    changed: (r, o) => n.changed?.(r, o)
  };
}
function Ph(e, t, n) {
  const r = n * Math.PI / 180, o = Math.sin(r), s = Math.cos(r);
  return { x: e * s - t * o, y: e * o + t * s };
}
function Af(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), r = Math.abs(Math.cos(t)), o = e.width * r + e.height * n, s = e.width * n + e.height * r, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - o / 2,
    y: i - s / 2,
    width: o,
    height: s
  };
}
function Cc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Af), n = Math.min(...t.map((a) => a.x)), r = Math.min(...t.map((a) => a.y)), o = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: r, width: o - n, height: s - r };
}
function x1(e, t) {
  const n = e.width ?? 0, r = e.height ?? 0;
  if (!(n > 0) || !(r > 0)) return { width: 300, height: 200 };
  const o = Math.min(t.width / n, t.height / r, 1);
  return {
    width: Math.max(1, Math.round(n * o)),
    height: Math.max(1, Math.round(r * o))
  };
}
function _y(e, t, n, r = !1) {
  const o = n.width / (r ? t.width : Math.max(1, t.width)), s = n.height / (r ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * o, i = n.y + (e.y + e.height / 2 - t.y) * s, c = r ? e.width * o : Math.max(1, e.width * o), d = r ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function pd(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function j1(e, t, n, r, o, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, r, o].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Ph(r, o, -t), p = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
  if (p === 0 && f === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((P) => !Number.isFinite(P.width) || !Number.isFinite(P.height) || P.width <= 0 || P.height <= 0)) return null;
  const h = 1 + p / e.width, m = 1 + f / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const v = Math.max(...a.map((P) => Math.min(1, P.width) / P.width)), b = Math.max(...a.map((P) => Math.min(1, P.height) / P.height));
  let x, w;
  if (s.ratio) {
    const P = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(P, v, b);
  } else
    x = i ? Math.max(h, v) : 1, w = c ? Math.max(m, b) : 1;
  for (let P = 0; P < 4; P += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), R = a.some((B) => B.height * w < Math.min(1, B.height));
    if (!$ && !R) break;
    s.ratio ? x = w = pd(x) : ($ && (x = pd(x)), R && (w = pd(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const E = e.width * x, j = e.height * w, S = Ph(
    s.centre ? 0 : i * (E - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), C = {
    x: e.x + e.width / 2 + S.x - E / 2,
    y: e.y + e.height / 2 + S.y - j / 2,
    width: E,
    height: j
  };
  if (t === 0 && (C.x = s.centre || i === 0 ? e.x + (e.width - E) / 2 : i > 0 ? e.x : e.x + e.width - E, C.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(C).every(Number.isFinite) || E <= 0 || j <= 0) return null;
  const I = C.width / e.width, A = C.height / e.height;
  return a.some((P) => {
    const $ = P.width * I, R = P.height * A;
    return !Number.isFinite($) || !Number.isFinite(R) || $ < Math.min(1, P.width) || R < Math.min(1, P.height);
  }) ? null : C;
}
function S1(e, t) {
  const n = new Set(t), r = (e.layers ?? []).filter((a) => a.visible !== !1), o = r.findIndex((a) => n.has(a.id));
  if (o < 0 || r.slice(o).some((a) => !n.has(a.id))) return null;
  const s = r.slice(o);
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
function k1(e, t, n) {
  const r = (e.transform.rotation ?? 0) * Math.PI / 180, o = Math.cos(r), s = Math.sin(r), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, p = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const S = o * a * c - s * i * d, C = s * a * c + o * i * d, I = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, p + (I ? 0 : c) - S, f + (I ? 0 : d) - C];
    return A.every(Number.isFinite) ? A : null;
  }
  const h = n.width / t.width, m = n.height / t.height, v = o * o * h + s * s * m, b = o * s * (h - m), x = s * s * h + o * o * m, w = t.x + t.width / 2, E = t.y + t.height / 2, j = [v, b, b, x, n.x + n.width / 2 - v * w - b * E, n.y + n.height / 2 - b * w - x * E];
  return j.every(Number.isFinite) ? j : null;
}
class By {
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
      const o = Math.min(this.maxSpacing, this.lastDuration / 2);
      this.notBefore = Math.max(this.notBefore, this.job.startedAt + o), this.job.controller.abort(), this.job = null;
    }
    const r = this.notBefore - this.now();
    if (r > 4) {
      const o = setTimeout(() => {
        const s = this.waiting;
        this.waiting = null, s && this.start(s.key, s.run);
      }, r);
      this.waiting = { key: t, run: n, timer: o };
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
    const r = new AbortController(), o = { key: t, controller: r, startedAt: this.now(), done: Promise.resolve() };
    this.job = o;
    let s;
    try {
      s = n(r.signal);
    } catch (a) {
      s = Promise.reject(a);
    }
    o.done = s.then(
      () => {
        r.signal.aborted || (this.lastDuration = Math.max(0, this.now() - o.startedAt), this.notBefore = 0);
      },
      () => {
      }
    ).finally(() => {
      this.job === o && (this.job = null, this.waiting || this.onIdle?.());
    });
  }
}
function C1(e, t, n, r) {
  let o = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (o) {
      o();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, p = new AbortController(), f = { signal: p.signal };
    let h;
    const m = () => {
      p.abort(), h?.remove(), o = null;
    };
    o = m;
    const v = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, b = (x) => {
      const w = Math.min(c.right, Math.max(c.left, x.clientX)), E = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, E),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, E)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !h && !v(x)) return;
      if (!i || !n()) return m();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const w = b(x);
      h.style.left = `${100 * (w.left - c.left) / c.width}%`, h.style.top = `${100 * (w.top - c.top) / c.height}%`, h.style.width = `${100 * (w.right - w.left) / c.width}%`, h.style.height = `${100 * (w.bottom - w.top) / c.height}%`;
    }, f), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !v(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && r([], !1);
        return;
      }
      if (!i) return;
      const w = b(x), E = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const S = j.getBoundingClientRect();
        return S.right >= w.left && S.left <= w.right && S.bottom >= w.top && S.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      r(E, a.shiftKey);
    }, f), window.addEventListener("pointercancel", m, f), window.addEventListener("blur", m, f), window.addEventListener("wheel", m, { ...f, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...f, capture: !0 });
  }), () => o?.();
}
const hd = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function E1({ commands: e, protectedLayer: t, presses: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": u("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (r) => n.down(r.nativeEvent),
      onKeyDown: (r) => n.down(r.nativeEvent),
      children: e.map((r) => {
        const o = t && (r.key === "context.lock" || r.key === "context.unlock"), s = u(o ? "layers.protectedMark" : r.key);
        return /* @__PURE__ */ l.jsx(Ro, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          An,
          {
            size: 30,
            variant: "subtle",
            color: r.key === "context.delete" ? "red" : "gray",
            "aria-label": s,
            "data-selection-action": r.key,
            "data-once": r.key === "context.delete" ? "" : void 0,
            disabled: r.disabled,
            onClick: (a) => n.click(a.nativeEvent),
            children: /* @__PURE__ */ l.jsx("i", { className: `ph ${o ? "ph-shield-check" : r.icon}`, "aria-hidden": "true" })
          }
        ) }, r.key);
      })
    }
  );
}
function N1(e, t, n, r) {
  let o = 0;
  const s = () => {
    o = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const p = t.getBoundingClientRect(), f = n(), h = p.left + f.left, m = p.left + t.clientWidth - f.right, v = p.top + f.top, b = p.top + t.clientHeight - f.bottom, { width: x, height: w } = d.getBoundingClientRect(), E = c.top - w - 46, j = c.bottom + 14, S = E >= v ? E : j;
    if (c.right <= h || c.left >= m || c.bottom <= v || c.top >= b || x > m - h || S + w > b) {
      e.hidden = !0;
      return;
    }
    const C = Math.max(h, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(C - p.left)}px`, e.style.top = `${Math.round(S - p.top)}px`;
  }, a = () => {
    r.held() || o || !e.firstElementChild || (e.style.pointerEvents = "none", o = requestAnimationFrame(s));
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
      const p = c.filter((f) => f.kind === "item" && hd.includes(f.key));
      p.sort((f, h) => hd.indexOf(f.key) - hd.indexOf(h.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(E1, { commands: p, protectedLayer: d, presses: r })), a();
    }
  };
}
function P1(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let o = null;
  const s = (m) => {
    o = m, requestAnimationFrame(() => {
      o = null;
    });
  }, a = () => [...r.values()].some((m) => m.held), i = (m) => {
    const v = a();
    m(), v && !a() && n();
  }, c = (m) => i(() => r.delete(m)), d = () => i(() => {
    for (const [m, v] of r) v.up && r.delete(m);
  }), p = (m, v, b) => {
    v.up = !0, b || requestAnimationFrame(() => {
      r.get(m) === v && c(m);
    });
  }, f = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, v) => {
    r.set(m, { button: v, command: t(v), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (m) => {
    o = null, d(), c(m.pointerId);
  }, !0), window.addEventListener("pointerup", (m) => {
    const v = r.get(m.pointerId);
    v && (v.button.contains(document.elementFromPoint(m.clientX, m.clientY)) ? p(m.pointerId, v, m.pointerType !== "mouse") : c(m.pointerId));
  }, !0), window.addEventListener("pointercancel", (m) => c(m.pointerId), !0), window.addEventListener("pointermove", (m) => {
    m.pointerType === "mouse" && m.buttons === 0 && c(m.pointerId);
  }, !0), window.addEventListener("keydown", (m) => {
    const v = f(m);
    o = null, !m.repeat && (d(), v && c(v));
  }, !0), window.addEventListener("keyup", (m) => {
    const v = f(m);
    if (v === "Enter" && c(v), v !== "Space") return;
    const b = e(m.target), x = r.get(v);
    b ? s(v) : o = null, x && x.button === b ? p(v, x, !1) : c(v);
  }, !0), window.addEventListener("blur", () => i(() => {
    for (const m of r.values()) m.held = !1;
  })), {
    /** For `pointerdown` and `keydown` on the buttons. */
    down(m) {
      const v = e(m.target);
      if (!v) return;
      if (m instanceof PointerEvent) {
        m.button === 0 && h(m.pointerId, v);
        return;
      }
      const b = f(m);
      b === "Enter" && s(b), b && !m.repeat && h(b, v);
    },
    click(m) {
      const v = e(m.target);
      if (!v) return;
      if (!m.isTrusted) {
        t(v)?.run();
        return;
      }
      const b = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = b === null && m.detail > 0 ? [...r].filter(([j, S]) => typeof j == "number" && S.button === v).at(-1)?.[0] : void 0, w = b ?? x ?? o;
      if (o = null, w === null) {
        t(v)?.run();
        return;
      }
      const E = r.get(w);
      if (E)
        try {
          E.button === v && E.command?.run();
        } finally {
          c(w);
        }
    },
    held: a,
    commands: () => [...r.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const T1 = 0.1, R1 = 8, I1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], M1 = 2048, A1 = 4096, L1 = 32;
function pl(e) {
  return Number.isFinite(e) ? Math.min(R1, Math.max(T1, e)) : 1;
}
function Vy(e, t, n = M1) {
  const r = Math.max(e.width, e.height), o = I1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = o.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(r) && r > 0 && r * a > n) {
    const i = o.filter((c) => r * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / r * 1e4) / 1e4);
  }
  return a;
}
function Hy(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function qy(e, t, n) {
  if (t.width <= 0 || t.height <= 0) return null;
  const r = Math.max(t.left, n.left), o = Math.max(t.top, n.top), s = Math.min(t.left + t.width, n.left + n.width), a = Math.min(t.top + t.height, n.top + n.height);
  if (s <= r || a <= o) return null;
  const i = e.width / t.width, c = e.height / t.height;
  return {
    x: (r - t.left) * i,
    y: (o - t.top) * c,
    width: (s - r) * i,
    height: (a - o) * c
  };
}
function Wy(e, t, n, r = 0, o = A1) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, L1));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > o - 2 && (s = Math.fround(s * ((o - 2) / c))), !(s > 0)) return null;
  const d = (b, x, w) => {
    const E = Math.floor(w * s + 1e-9);
    if (E < 1) return null;
    const j = Math.min(E, Math.max(0, Math.floor(b * s + 1e-9))), S = Math.min(E, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (S <= j) return null;
    const C = Math.max(0, Math.floor((o - (S - j)) / 2)), I = Math.max(0, Math.min(Math.round(r), C));
    return { from: Math.max(0, j - I), to: Math.min(E, S + I) };
  }, p = d(t.x, t.width, e.width), f = d(t.y, t.height, e.height);
  if (!p || !f) return null;
  const h = (b, x, w) => {
    const E = b / s;
    let j = (x - b) / s;
    for (let S = 0; S < 8 && E + j > w; S += 1) j *= 1 - 2 ** -52;
    return E + j > w && (j = Math.max(0, w - E) * (1 - 2 ** -40)), { start: E, length: j };
  }, m = h(p.from, p.to, e.width), v = h(f.from, f.to, e.height);
  return m.length <= 0 || v.length <= 0 ? null : {
    x: m.start,
    y: v.start,
    w: m.length,
    h: v.length,
    scale: s,
    pixels: {
      x: p.from,
      y: f.from,
      width: p.to - p.from,
      height: f.to - f.from
    }
  };
}
function Uy(e, t, n, r = 0) {
  const o = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= o + r && e.y <= s + r && e.x + e.w >= a - r && e.y + e.h >= i - r;
}
function Lf(e, t) {
  const n = e.width >= e.height, r = n ? e.width : e.height, o = Math.max(1, Math.round(r * t)), s = o / r;
  return {
    width: n ? o : e.width * s,
    height: n ? e.height * s : o,
    scale: s
  };
}
function Ky(e, t, n, r) {
  const o = Number.isFinite(r) && r > 0 ? r : 1, s = (d) => Math.floor(d * o + 1e-6) / o, a = (d, p, f, h) => {
    const m = Math.max(0, p - f - h), v = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), b = d + f;
    return { before: Math.max(0, s(b + v) - b), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function $1(e, t, n, r) {
  const o = (s, a, i, c, d) => {
    const p = s + c;
    return { min: Math.min(p, s + a - d - i), max: p };
  };
  return {
    left: o(e.left, e.width, t.width, n.left + r.left, n.right + r.right),
    top: o(e.top, e.height, t.height, n.top + r.top, n.bottom + r.bottom)
  };
}
function D1(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, r, o] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : r !== 16 ? r > 16 : o >= 1;
}
function O1(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((r, o) => e[o] !== r)) return null;
  const n = (r) => (e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Th(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const z1 = "Aa Bb 0123", Ho = /* @__PURE__ */ new Map(), Yd = /* @__PURE__ */ new WeakMap(), Xd = /* @__PURE__ */ new WeakSet();
function F1(e) {
  let t = Ho.get(e);
  if (!t && (t = Hl(e).catch((n) => {
    throw Ho.delete(e), n;
  }), Ho.set(e, t), Ho.size > 64)) {
    const n = Ho.keys().next().value;
    n && Ho.delete(n);
  }
  return t;
}
function Jd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Yd.get(t);
    n && URL.revokeObjectURL(n), Yd.delete(t), Xd.add(t), t.removeAttribute("src");
  }
}
function _1(e, t, n) {
  const r = window.document.createElement("span");
  r.className = "font-specimen";
  const o = window.document.createElement("img");
  o.className = "font-specimen-image", o.dataset.fontSpecimen = "", o.alt = "", o.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, r.append(o, s), e.append(r), F1(t).then((a) => {
    if (!o.isConnected || Xd.has(o)) return;
    const i = URL.createObjectURL(a);
    Yd.set(o, i), o.src = i, s.hidden = !0;
  }).catch(() => {
    !o.isConnected || Xd.has(o) || (s.textContent = u(n), s.hidden = !1);
  });
}
function B1(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Gy(e, t, n = z1) {
  _1(e, Md(t, n), "fonts.previewUnavailable");
}
function Yy(e, t) {
  return t.filter((n) => n.family === e).sort((n, r) => n.weight - r.weight);
}
let V1 = 0;
function H1({ host: e, value: t, disabled: n, label: r, onCommit: o }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = r, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Xy, { host: e, actions: s, onCommit: o }) });
}
let q1 = 0;
function W1(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((r) => r.toLowerCase() === n) ?? null : null;
}
function U1({
  family: e,
  face: t,
  active: n,
  selected: r,
  id: o,
  onMouseDown: s
}) {
  const a = g.useRef(null);
  return g.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && Gy(i, t), () => Jd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: o, "data-family": e, className: n ? "active" : void 0, "aria-selected": r, onMouseDown: s, children: /* @__PURE__ */ l.jsxs($e.Option, { value: e, active: n, selected: r, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${le(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Xy({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [r, o] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, p] = g.useState(-1), f = g.useRef(null), h = g.useRef(""), m = g.useMemo(() => `font-selector-options-${++q1}`, []), v = mf({
    loop: !0,
    onDropdownClose: () => p(-1)
  }), b = e.store(), x = r.trim().toLowerCase(), w = x ? b.families.filter((P) => P.toLowerCase().includes(x)) : b.families, E = g.useCallback(() => {
    v.closeDropdown(), p(-1);
  }, [v]), j = g.useCallback((P) => {
    h.current = P, o(P), a(!1), E(), f.current?.blur(), t(P);
  }, [E, t]), S = g.useCallback(() => {
    E();
    const P = f.current?.value.trim() ?? "";
    if (!P || P.toLowerCase() === h.current.toLowerCase()) return;
    const $ = W1(P, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, o($), a(!1), t($);
  }, [E, e, t]), C = g.useCallback(() => {
    o(f.current?.value ?? ""), a(!1), p(-1), v.openDropdown();
  }, [v]), I = g.useCallback((P) => {
    f.current = P, P && (P.onfocus = () => Un.flushSync(() => C()), P.onblur = S, P.oninput = () => {
      Un.flushSync(() => {
        o(P.value), a(!1), p(-1), v.openDropdown();
      });
    }, P.onkeydown = ($) => Un.flushSync(() => A($)));
  }, [n, S, C, A]);
  n.setFamily = (P) => {
    h.current = P, o(P), a(!1);
  }, n.setDisabled = (P) => {
    c(P), P && E();
  };
  function A(P) {
    if (P.key === "ArrowDown" || P.key === "ArrowUp") {
      P.preventDefault(), v.dropdownOpened || v.openDropdown(), w.length && p(($) => {
        const R = P.key === "ArrowDown" ? 1 : -1;
        return ($ + R + w.length) % w.length;
      });
      return;
    }
    if (P.key === "Enter" && v.dropdownOpened && d >= 0) {
      const $ = w[d];
      $ && (P.preventDefault(), j($));
      return;
    }
    P.key === "Escape" && v.dropdownOpened && (P.preventDefault(), P.stopPropagation(), E());
  }
  return g.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${m}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, m]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs(
      $e,
      {
        store: v,
        onOptionSubmit: j,
        position: "bottom-start",
        offset: 4,
        withinPortal: !1,
        floatingStrategy: "fixed",
        shadow: "md",
        onDismiss: () => E(),
        children: [
          /* @__PURE__ */ l.jsx($e.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            tt,
            {
              ref: I,
              value: r,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (P) => {
                o(P.currentTarget.value), a(!1), p(-1), v.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            $e.Dropdown,
            {
              className: "font-selector-list",
              hidden: !v.dropdownOpened,
              "aria-labelledby": `${m}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs($e.Options, { id: m, role: "listbox", children: [
                  w.map((P, $) => {
                    const R = Yy(P, b.faces);
                    return /* @__PURE__ */ l.jsx(
                      U1,
                      {
                        id: `${m}-${$}`,
                        family: P,
                        face: B1(R),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(P);
                        }
                      },
                      P
                    );
                  }),
                  w.length === 0 && /* @__PURE__ */ l.jsx($e.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: u("fonts.notInstalled") })
  ] });
}
function K1(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const r = {
    initialFamily: "",
    initialDisabled: !1
  }, o = Be(
    `font-selector-${++V1}`,
    n,
    /* @__PURE__ */ l.jsx(Xy, { host: e, onCommit: t, actions: r })
  );
  return {
    root: n,
    setFamily: (s) => {
      r.initialFamily = s, r.setFamily?.(s);
    },
    setDisabled: (s) => {
      r.initialDisabled = s, r.setDisabled?.(s);
    },
    destroy: o
  };
}
const Rh = "Aa Bb 0123";
function Ks(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Hr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Ih(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const qo = /* @__PURE__ */ new Map();
function G1(e) {
  let t = qo.get(e);
  if (!t && (t = Hl(e).catch((n) => {
    throw qo.delete(e), n;
  }), qo.set(e, t), qo.size > 64)) {
    const n = qo.keys().next().value;
    n && qo.delete(n);
  }
  return t;
}
function Mh({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [r, o] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return o(""), a(!1), G1(e).then((d) => {
      i && (c = URL.createObjectURL(d), o(c));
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
        src: r || void 0,
        alt: "",
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", hidden: !s, children: u(t) })
  ] });
}
function Y1({ host: e, controller: t }) {
  const [n, r] = g.useState([]), [o, s] = g.useState([]), [a, i] = g.useState(Rh), [c, d] = g.useState(Rh), [p, f] = g.useState([]), [h, m] = g.useState(null), [v, b] = g.useState(null), [x, w] = g.useState(!1), [E, j] = g.useState(""), [S, C] = g.useState(!1), [I, A] = g.useState(0), [P, $] = g.useState(null), R = Ae(), [B, O] = g.useState(!1), F = g.useRef(n), D = g.useRef(null), q = g.useRef(null), _ = g.useRef(void 0);
  F.current = n;
  const M = g.useCallback((X, ae) => {
    F.current = X, r(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await Jx();
    M([...X.families], [...X.faces]);
  }, [M]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => F.current.length > 0, t.setVisible = O, () => {
    window.clearTimeout(_.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const T = g.useRef(null), z = g.useCallback(() => (T.current ??= Wm().then((X) => (m(X), X)).catch((X) => {
    throw T.current = null, X;
  }), T.current), []);
  g.useEffect(() => {
    z().catch(() => m(null));
  }, [z]);
  const H = g.useCallback(async () => {
    try {
      const X = await z(), ae = X.packs.default ?? [], he = X.families.filter((Ce) => ae.includes(Ce.family)).reduce((Ce, ne) => Ce + ne.bytes, 0);
      j(ae.length ? u("fonts.defaultPackDescription", { names: Ks(ae), bytes: Ih(he) }) : u("fonts.noDefaultPack")), C(!1);
    } catch (X) {
      j(X instanceof ke ? u("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : u("fonts.packDescribeError")), C(!0);
    }
  }, [z]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return Zx().then((ae) => {
      X && b(ae);
    }).catch(() => {
      X && b({});
    }), () => {
      X = !1;
    };
  }, [B, v]);
  const L = g.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), V = g.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      w(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const X = await Pp("default");
        await N(), await L(), e.say(u("fonts.installedFamilies", { names: Ks(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, L, N]), W = x || h !== null && (h.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    Qx({
      description: E,
      error: S,
      disabled: W,
      installing: x,
      install: V
    });
  }, [E, S, W, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(u("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await Pp(X), await N(), await L(), e.say(u("fonts.installedNamedPack", { pack: X }));
      } finally {
        A((ae) => ae + 1);
      }
    });
  }, ee = (X) => {
    const ae = [...X ?? []];
    q.current && (q.current.value = ""), ae.length && e.guard(u("fonts.importFont"), async () => {
      f([]);
      let he = 0;
      const Ce = [];
      for (const Y of ae)
        try {
          const K = await t0(Y);
          he += 1;
          const J = [...new Set(K.imported.map((fe) => fe.family))];
          Ce.push(J.length ? `${Y.name} → ${Ks(J)}` : u("fonts.importedFile", { file: Y.name }));
        } catch (K) {
          Ce.push(K instanceof ke ? `${Y.name}: ${K.message} (${K.code})` : `${Y.name}: ${String(K)}`);
        }
      f(Ce), await N(), he && await L();
      const ne = ae.length - he;
      he ? e.say(Fe("fonts.importResult", he, {
        refused: ne ? Fe("fonts.refusedCount", ne) : ""
      })) : e.say(u("fonts.noneImported", { refused: Fe("fonts.refusedCount", ne) }), "error");
    });
  }, ue = (X) => {
    window.confirm(u("fonts.confirmRemove", { family: X })) && e.guard(u("fonts.removeAction", { family: X }), async () => {
      f([]);
      const ae = await e0(X);
      f([Fe("fonts.removedFiles", ae.removed, { family: X })]), await N(), await L(), e.say(u("fonts.removedFromStore", { family: X }));
    });
  }, pe = (X) => {
    d(X), window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      const ae = X.trim();
      !ae || [...ae].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || i(ae);
    }, 180);
  }, Le = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], se = n.length === 0;
  return /* @__PURE__ */ l.jsxs(me, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !se, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(G, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        te,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: D,
          disabled: W,
          onClick: () => {
            V();
          },
          children: /* @__PURE__ */ l.jsxs(me, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(G, { id: "install-default-detail", component: "span", size: "xs", c: S ? "red" : void 0, children: E })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        className: "font-sample-field",
        ref: (X) => {
          X && (X.oninput = () => pe(X.value));
        },
        "data-testid": "font-sample",
        label: u("fonts.customSample"),
        "aria-label": u("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: se,
        onChange: (X) => pe(X.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: se, children: n.map((X) => {
      const ae = o.filter((ne) => ne.family === X), he = ae.map(
        (ne) => `${ne.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${le(ne.weight)}`
      ).join(", "), Ce = ae.find((ne) => ne.weight === 400 && ne.style === "normal") ?? ae.find((ne) => ne.style === "normal") ?? ae[0];
      return /* @__PURE__ */ l.jsxs("li", { className: "font-family", "data-family": X, children: [
        /* @__PURE__ */ l.jsxs(je, { className: "font-family-head", justify: "space-between", align: "flex-start", gap: "sm", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "font-family-text", children: [
            /* @__PURE__ */ l.jsx("strong", { children: X }),
            /* @__PURE__ */ l.jsx("span", { className: "font-faces", children: Fe("fonts.faceCount", ae.length, { described: he }) })
          ] }),
          /* @__PURE__ */ l.jsx(
            te,
            {
              size: "xs",
              color: "red",
              variant: "subtle",
              className: "small danger-action",
              "data-remove-family": X,
              "data-testid": `remove-font-${X}`,
              "aria-label": u("fonts.removeFamily", { family: X }),
              onClick: () => ue(X),
              children: u("fonts.removeButton")
            }
          )
        ] }),
        Ce ? /* @__PURE__ */ l.jsx(
          Mh,
          {
            url: Md(Ce, a),
            unavailable: "fonts.previewUnavailable",
            generation: I + R
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
      ] }, X);
    }) }),
    /* @__PURE__ */ l.jsx(
      ze,
      {
        id: "font-pack-section",
        "data-testid": "font-pack-section",
        className: "font-pack-section",
        hidden: Le.length === 0,
        value: P,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(ze.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(ze.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx(me, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Le.map((X) => {
            const ae = h?.packs[X] ?? [], he = ae.filter((ne) => !n.includes(ne)), Ce = h?.families.filter((ne) => he.includes(ne.family)).reduce((ne, Y) => ne + Y.bytes, 0) ?? 0;
            return /* @__PURE__ */ l.jsx(
              te,
              {
                "data-pack": X,
                "data-testid": `font-pack-${X}`,
                className: "font-pack-button",
                variant: "default",
                disabled: he.length === 0,
                onClick: () => Q(X),
                children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", align: "stretch", children: [
                  /* @__PURE__ */ l.jsx("strong", { children: u("fonts.namedPackTitle", { pack: X }) }),
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: he.length ? u("fonts.namedPackDownload", { names: Ks(ae), bytes: Ih(Ce) }) : u("fonts.namedPackInstalled", { names: Ks(ae) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = o.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? o.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? Md(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        Mh,
                        {
                          url: J,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: I + R
                        }
                      ) : v ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.cataloguePreviewUnavailable") }) : null
                    ] }, ne);
                  }) })
                ] })
              },
              X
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
        children: u("fonts.importFile")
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
        onChange: (X) => ee(X.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: p.map((X, ae) => /* @__PURE__ */ l.jsx("p", { children: X }, `${ae}-${X}`)) })
  ] });
}
function X1(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(Y1, { host: e, controller: n })), n;
}
class J1 {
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
  async outcome(t, n, r = {}) {
    let o;
    return await this.enqueue({
      label: t,
      coalesceKey: null,
      background: r.background ?? !1,
      reads: r.reads ?? r.background ?? !1,
      edits: r.edits,
      run: async () => {
        o = { status: "applied", value: await n() };
      },
      onError: (s) => {
        o = { status: "refused", error: s };
      }
    }), o;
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
      const r = { resolve: n };
      if (t.coalesceKey !== null) {
        const o = this.pending.length - 1, s = this.pending[o];
        if (s && s.action.coalesceKey === t.coalesceKey) {
          this.pending.splice(o, 1);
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
        settled: r,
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
        } catch (r) {
          t.fate.failed = !0;
          for (const o of this.watches) o.project === t.action.edits && (o.refused ??= { error: r });
          try {
            t.action.onError?.(r);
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
  emitSettled(t, n, r, o, s) {
    try {
      this.onSettled?.({
        label: t,
        ok: n,
        superseded: r,
        waitedMs: Math.round(performance.now() - o),
        ranMs: s === null ? null : Math.round(performance.now() - s)
      });
    } catch {
    }
  }
}
const Jy = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Zy = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Qy = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, eb = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, Z1 = [
  { id: "square", label: "home.instagram", preset: Jy },
  { id: "slide", label: "home.slide", preset: Zy },
  { id: "a4", label: "home.a4", preset: Qy },
  { id: "poster", label: "home.poster", preset: eb },
  { id: "custom", label: "home.custom", preset: null }
], Ah = [
  Jy,
  Zy,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Qy,
  eb
];
function Q1({
  host: e,
  controller: t
}) {
  const [n, r] = g.useState(!1), [o, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [p, f] = g.useState("#ffffff"), [h, m] = g.useState("1080x1080"), [v, b] = g.useState(!1);
  Ae(), g.useEffect(() => (t.current = (w = Ah[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), f("#ffffff"), m(w?.size ?? ""), r(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const E = o.trim(), j = Number(a), S = Number(c);
    if (!(!E || !Number.isFinite(j) || !Number.isFinite(S)) && !(j <= 0 || S <= 0 || v)) {
      b(!0);
      try {
        await e.create(E, j, S, p) && r(!1);
      } finally {
        b(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => r(!1),
      title: u("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (w) => {
        x(w);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "new-project-name",
            label: u("common.name"),
            placeholder: u("dialogs.projectNamePlaceholder"),
            value: o,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ l.jsx(dr, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Ah.map((w) => /* @__PURE__ */ l.jsx(
            te,
            {
              type: "button",
              "data-size": w.size,
              variant: h === w.size ? "light" : "default",
              onClick: () => {
                i(w.width), d(w.height), m(w.size);
              },
              children: u(w.label)
            },
            w.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            ps,
            {
              id: "new-project-width",
              label: u("common.width"),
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
            ps,
            {
              id: "new-project-height",
              label: u("common.height"),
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
            Wa,
            {
              id: "new-project-background",
              label: u("common.background"),
              value: p,
              onChange: f,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => r(!1), children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "create-project-confirm", type: "submit", loading: v, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function eN(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(Q1, { host: e, controller: n })), { open: (r) => n.current?.(r) };
}
const ga = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Lh = {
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
function $f({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Lh, t) ? u(Lh[t]) : u("activity.changed");
}
function tN(e) {
  const t = $f({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== tb ? `${t}: ${e.label}` : t;
}
function nN({ actor: e }) {
  if (e.kind === "human" && e.detail === tb) return u("steps.studio");
  const t = e.kind === "human" ? u("steps.person") : Df(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const tb = "reference UI";
function Df(e) {
  switch (e) {
    case "agent":
      return u("activity.agent");
    case "human":
      return u("activity.you");
    case "cli":
      return u("activity.cli");
    case "script":
      return u("activity.script");
    case "adapter":
      return u("activity.adapter");
    default:
      return u("activity.otherClient");
  }
}
function rN() {
  Ae();
  const e = Um("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Fe("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, r) => /* @__PURE__ */ l.jsxs("li", { children: [
      ga(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, r)) })
  ] });
}
function nb(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const oN = g.memo(function({ entry: t, workspace: n, dates: r, onAction: o }) {
  Ae();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Df(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, p = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = p && u("activity.focus", { layer: p });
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
          a === "cli" && t.actor.kind === "agent" && /* @__PURE__ */ l.jsx("span", { className: "activity-badge", children: u("activity.agent") }),
          c && c !== i && /* @__PURE__ */ l.jsx("bdi", { className: "activity-name", title: c, children: c }),
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: d.toISOString(), title: r.full.format(d), children: r.short.format(d) })
        ] }),
        n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: $f(t) }),
        t.layerId && h && /* @__PURE__ */ l.jsx(
          te,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? h : u("activity.layerMissing"),
            "aria-label": h,
            disabled: !t.canFocus,
            leftSection: ga("crosshair"),
            onClick: () => {
              o?.(), Tp().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: p })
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
              leftSection: ga("arrow-counter-clockwise"),
              onClick: () => {
                o?.(), Tp().undo(t);
              },
              children: u("activity.undo")
            }
          ),
          !t.canUndo && /* @__PURE__ */ l.jsx("small", { id: s, children: u(t.canUndo === void 0 ? "activity.unsupported" : "activity.laterChanges") })
        ] })
      ]
    }
  );
});
function rb({ scope: e, onAction: t }) {
  Ae();
  const n = Um(e), r = Hr(), o = g.useMemo(() => nb(r), [r]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(rN, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      ga("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      oN,
      {
        entry: s,
        workspace: e === "workspace",
        dates: o,
        onAction: t
      },
      `${s.project}/${s.transaction}`
    )) })
  ] });
}
function sN() {
  Ae();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ga("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ft,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(rb, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function aN({ controller: e }) {
  const [t, n] = g.useState(null), [r, o] = g.useState(!1);
  Ae();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), p = g.useCallback(() => {
    o(!1), n(null), a("");
  }, []), f = g.useCallback((m) => {
    m.preventDefault();
    const v = i.current;
    if (!v?.reportValidity()) return;
    const b = v.value.trim();
    if (!b) return;
    const x = t?.submit;
    p(), x?.(b);
  }, [p, t]), h = g.useCallback((m) => {
    n(m), a(""), o(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ft,
    {
      id: "name-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: p,
      title: t ? u(t.titleKey) : u("dialogs.nameItem"),
      centered: !0,
      size: "min(32rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": u("common.close") },
      onEnterTransitionEnd: () => i.current?.focus(),
      ref: (m) => {
        m && Object.defineProperty(m, "open", {
          configurable: !0,
          get: () => r
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: u("dialogs.documentSetup") }),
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
                tt,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? u(t.labelKey) : u("common.name") }),
                  value: s,
                  onChange: (m) => a(m.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(Ln, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: p, children: u("common.cancel") }),
                /* @__PURE__ */ l.jsx(te, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function iN() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(aN, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(r, o, s, a) {
      n({ titleKey: r, labelKey: o, confirmKey: s, submit: a });
    }
  };
}
let ob = null;
const Zd = /* @__PURE__ */ new Set();
function Qd(e) {
  ob = e;
  for (const t of Zd) t();
}
function lN(e) {
  return Zd.add(e), () => {
    Zd.delete(e);
  };
}
function sb() {
  return g.useSyncExternalStore(lN, () => ob);
}
function hl(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: le(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: le(Rp) });
    case "gone":
      return u("guides.gone");
    case "unreadable":
      return u("guides.unreadable");
    case "number":
      return u("guides.number");
    case "changed":
      return u("layouts.refused");
    case "noArea":
      return u("layouts.marginsGone");
    case "tooSmall":
      return u("layouts.tooSmall");
    case "same":
      return u("layouts.same");
    case "noRoom":
      return u("layouts.noRoom", { count: le(e.count), limit: le(Rp) });
  }
}
const md = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function cN({ guide: e, outside: t, name: n, edit: r, refused: o, after: s }) {
  const a = Oj(e.position), [i, c] = g.useState(a), [d, p] = g.useState(null), f = g.useRef(!1), h = (v, b) => {
    if (f.current) return;
    if (v === a) return p(null);
    const x = wg(v);
    if (x === e.position)
      return c(a), p(null);
    const w = x === null ? u("guides.notANumber") : r({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (b) return p(w);
      c(a), p(null), w && o(w);
      return;
    }
    f.current = !0, b && s({ ...e, position: x });
  }, m = u("guides.position", { axis: md(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: md(e.axis) }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: i,
        "data-untouched": i === a ? "" : void 0,
        "aria-label": m,
        error: d,
        description: t ? u("guides.outsidePage") : void 0,
        onChange: (v) => {
          c(v.currentTarget.value), p(null);
        },
        onBlur: (v) => h(v.currentTarget.value, !1),
        onKeyDown: (v) => {
          v.key === "Enter" ? (v.preventDefault(), h(v.currentTarget.value, !0)) : v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), c(a), p(null));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      An,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: md(e.axis), position: le(e.position) }),
        onClick: () => {
          f.current = !0;
          const v = r({ kind: "remove", guide: e });
          v ? (f.current = !1, p(v)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function dN({ edit: e }) {
  const [t, n] = g.useState("vertical"), [r, o] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = wg(r), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || o("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Ur,
      {
        id: "guide-axis",
        size: "xs",
        fullWidth: !0,
        value: t,
        "aria-label": u("guides.direction"),
        onChange: (i) => {
          n(i === "horizontal" ? "horizontal" : "vertical"), a(null);
        },
        data: [{ value: "vertical", label: u("guides.vertical") }, { value: "horizontal", label: u("guides.horizontal") }]
      }
    ),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        id: "guide-new-position",
        size: "xs",
        inputMode: "decimal",
        autoComplete: "off",
        "aria-label": u("guides.newPosition"),
        placeholder: u(t === "vertical" ? "guides.fromLeft" : "guides.fromTop"),
        "data-untouched": r === "" ? "" : void 0,
        value: r,
        error: s,
        onChange: (i) => {
          o(i.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(te, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: u("guides.add") })
  ] });
}
function uN({ edit: e, refused: t, layout: n }) {
  Ae();
  const r = sb(), { rulers: o } = g.useSyncExternalStore(Km, Eo), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const h = a.current;
    if (!h || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in h ? m.find((x) => x.dataset.guide === h.row) : m[Math.min(h.index, m.length - 1)])?.querySelector("row" in h ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !r) return null;
  const { canvas: i } = r, c = Da(i), d = /* @__PURE__ */ new Map(), p = [...c].sort((h, m) => h.axis === m.axis ? h.position - m.position : h.axis === "vertical" ? -1 : 1).map((h) => {
    const m = `${h.axis}:${h.position}`, v = d.get(m) ?? 0;
    return d.set(m, v + 1), { guide: h, name: `${m}:${v}` };
  }), f = Gm(i);
  return /* @__PURE__ */ l.jsxs(me, { ref: s, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("guides.hint") }),
    !o && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => ql("rulers"),
        children: u("view.rulers")
      }
    ),
    f ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(dN, { edit: e }, Hr()),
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
          children: u("layouts.open")
        }
      )
    ] }),
    p.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": u("guides.section"), className: "guide-list", children: p.map(({ guide: h, name: m }, v) => /* @__PURE__ */ l.jsx(
      cN,
      {
        name: m,
        guide: h,
        outside: !Oa(i, h),
        edit: e,
        refused: t,
        after: (b) => {
          a.current = b ? { row: `${b.axis}:${b.position}:0` } : { index: v };
        }
      },
      `${Hr()}:${m}`
    )) }),
    (p.length > 0 || f) && /* @__PURE__ */ l.jsx(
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
        children: u("guides.clear")
      }
    )
  ] }, r.page);
}
function fN(e, t, n, r) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(uN, { edit: t, refused: n, layout: r }));
}
const $h = 1e3;
function pN(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let r = -1 / 0, o = !1, s = 0, a = null;
  const i = (f, h = !1) => {
    const m = a = { began: f };
    h || e.later(() => {
      a === m && (a = null);
    });
  }, c = (f) => r !== -1 / 0 && (o || f <= r), d = ({ timeStamp: f }) => {
    const h = e.now();
    return f > 0 && f <= h ? f : h;
  }, p = (f) => {
    let h;
    for (const m of t.values())
      m.ended !== null && f - m.ended <= $h && (!h || m.ended >= h.ended) && (h = m);
    return h;
  };
  return {
    get size() {
      return t.size + n.size;
    },
    changed(f = !1) {
      const h = ++s;
      r = e.now(), !(f && !o) && (o = !0, e.shown(() => {
        h === s && (o = !1, r = e.now());
      }));
    },
    counts(f) {
      if (f.isTrusted === !1) return !0;
      const h = d(f), m = f.pointerId ?? -1, v = f.code || f.key || "";
      switch (f.type) {
        case "pointerdown":
          a = null;
          for (const [b, x] of t)
            (x.ended === null && f.isPrimary === !0 && x.pointerType === f.pointerType || x.ended !== null && h - x.ended > $h) && t.delete(b);
          return t.set(m, { began: h, pointerType: f.pointerType, ended: null }), !0;
        case "pointerup": {
          const b = t.get(m);
          return b && (b.ended = h), !0;
        }
        case "pointercancel":
          return t.delete(m), !0;
        case "blur":
          return n.clear(), a = null, !0;
        case "keydown": {
          f.repeat || n.set(v, h);
          const b = n.get(v) ?? -1 / 0;
          return i(b, (f.key ?? f.code) === "Enter" && !f.ctrlKey && !f.metaKey), !(f.repeat && c(b));
        }
        case "keyup":
          return i(n.get(v) ?? -1 / 0), n.delete(v), !0;
        case "click": {
          if ((f.detail ?? 0) > 0) {
            const x = f.pointerId === void 0 ? p(h) : t.get(f.pointerId);
            x ? i(x.began) : a = null;
          }
          const b = a;
          return e.later(() => {
            a === b && (a = null);
          }), b === null || !c(b.began);
        }
        default:
          return !0;
      }
    }
  };
}
const hN = 250, Bi = pN({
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
    }), window.setTimeout(n, hN);
  }
});
let Dh = !1;
function ab() {
  if (!Dh) {
    Dh = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Bi.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function ib(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Bi.changed(), () => Bi.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Bi.changed(!0);
  }, [n]);
}
const lb = () => ({ "aria-label": u("common.close"), "data-once": "" }), mN = "guides-layout", gN = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, vN = 'dialog, [role="dialog"], [role="alertdialog"]', ml = (e) => e !== null && e.isConnected && e.closest(vN) !== null && !e.matches(":disabled");
function yN(e, t) {
  const n = () => {
    ml(document.activeElement) || e();
  }, r = () => {
    window.setTimeout(() => {
      o && n();
    }, 0);
  };
  let o = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    o && (i.target instanceof Element && ml(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", r, !0), document.addEventListener("focusout", r, !0), () => {
    o = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", r, !0), document.removeEventListener("focusout", r, !0);
  };
}
function bN({ canvas: e, lines: t }) {
  const { width: n, height: r } = e, o = Du(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: r }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${r}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: r }),
    o && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: o.left, y: o.top, width: n - o.left - o.right, height: r - o.top - o.bottom }),
    Da(e).filter((a) => Oa(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function wN({ view: e, opening: t, closing: n, waits: r, apply: o, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => n0(i), [i]), { key: d } = c, p = Du(i), [f, h] = g.useState("columns3"), [m, v] = g.useState("page"), [b, x] = g.useState(d), [w, E] = g.useState(null), j = g.useRef(null), S = g.useRef(null);
  ib(JSON.stringify([t, e.page, r, d]), n, `${f} ${m}`);
  const C = Da(i), I = C.filter((D) => !Oa(i, D)).length, { layout: A, result: P } = c.of(f, m), $ = Gm(i), R = P instanceof Ou ? hl(P) : null, B = b !== d, O = (D) => (q) => {
    D(q), x(d), E(null);
  };
  a.current = () => {
    (S.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    ml(document.activeElement) || a.current();
  });
  const F = (D, q, _) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": D, children: _ })
  ] });
  return /* @__PURE__ */ l.jsxs(me, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (D) => {
    D.repeat && (D.key === "Enter" || D.key === " ") && D.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(sn.Group, { name: "layout-name", value: f, onChange: O(h), label: u("layouts.layout"), children: /* @__PURE__ */ l.jsx(Ln, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Ip).map((D) => /* @__PURE__ */ l.jsx(sn, { value: D, label: u(gN[D]), "data-autofocus": D === f ? "" : void 0 }, D)) }) }),
    /* @__PURE__ */ l.jsx(sn.Group, { name: "layout-area", value: m, onChange: O(v), label: u("layouts.area"), children: /* @__PURE__ */ l.jsxs(Ln, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(sn, { value: "page", label: u("layouts.page") }),
      /* @__PURE__ */ l.jsx(sn, { value: "safe", label: u("layouts.safe"), disabled: !p, description: p ? void 0 : u("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(bN, { canvas: i, lines: A?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      F("size", u("layouts.pageSize"), u("layouts.size", { width: le(i.width), height: le(i.height) })),
      A && F("lines", u("layouts.newLines"), le(A.lines.length)),
      A && (Ip[f].y > 1 ? F("cell", u("layouts.cell"), u("layouts.size", { width: le(A.cell.width), height: le(A.cell.height) })) : F("cell", u("layouts.column"), u("guides.readout", { position: le(A.cell.width) })))
    ] }),
    C.length > 0 && R === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Fe("layouts.replaces", C.length), I ? Fe("layouts.outside", I) : "", u("layouts.undo")].filter(Boolean).join(" ") }),
    r && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: u("layouts.waits") }),
    (B || w) && /* @__PURE__ */ l.jsx(G, { ref: S, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? hl(w) : u("layouts.changed") }, `alert ${d}`),
    R && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: R }),
    /* @__PURE__ */ l.jsxs(Ln, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: u("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: R !== null, onClick: () => {
        const D = o({ kind: "layout", name: f, area: m, seen: d });
        D ? E(D) : s();
      }, children: u(C.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function xN({ host: e, controller: t }) {
  Ae();
  const n = sb(), [r, o] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const f = e.target();
    a.current = !1, f && o((h) => ({ ...f, count: (h?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, o(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, Un.flushSync(() => o(null)), c.current = !1;
  };
  const d = r && n?.page === r.page ? n : null, p = r !== null && d !== null;
  return g.useEffect(() => {
    r && !d && o(null);
  }), g.useLayoutEffect(() => {
    if (!p) return;
    const f = yN(() => s.current(), i);
    return () => {
      if (f(), ml(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(mN);
      c.current || h?.focus({ preventScroll: !0 }), (!h || document.activeElement !== h) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [p]), /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "layout-guides",
      "data-state": p ? "open" : "closed",
      opened: p,
      onClose: i,
      title: u("layouts.title"),
      centered: !0,
      size: "min(34rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: lb(),
      children: r && d && /* @__PURE__ */ l.jsx(wN, { opening: r.count, closing: a, view: d, waits: e.waits(r.target), apply: (f) => e.apply(f, r.target), close: i, focus: s }, r.count)
    }
  );
}
function jN(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return ab(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(xN, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function SN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [r, o] = g.useState(!1), s = g.useRef(null), a = g.useRef(!1), i = g.useCallback(() => {
    e.closed?.(), a.current = !0, o(!1);
  }, [e]), c = g.useRef(null);
  g.useLayoutEffect(() => {
    if (r)
      return () => {
        const f = document.activeElement;
        if (!(f && f !== document.body && !f.closest("#step-question"))) {
          for (const h of [c.current, document.getElementById("canvas")])
            if (!(!(h instanceof HTMLElement) || h === document.body) && (h.focus({ preventScroll: !0 }), document.activeElement === h))
              return;
        }
      };
  }, [r]), e.show = (f, h = !1) => {
    a.current = h, f && !r && (c.current = document.activeElement), f && n(f), o(f !== null);
  }, ib(r && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", p = t?.text();
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "step-question",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: i,
      title: u(d ? "steps.undoTitle" : "steps.redoTitle"),
      centered: !0,
      size: "min(30rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: lb(),
      children: t && p && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        me,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (f) => {
            f.repeat && (f.key === "Enter" || f.key === " ") && f.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(G, { size: "sm", role: t.changed ? "alert" : void 0, children: u(t.changed ? "steps.changed" : d ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: p.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: p.page }),
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: p.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(Ln, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(te, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, "data-once": !0, onClick: i, children: u("common.cancel") }),
              /* @__PURE__ */ l.jsx(te, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
                i(), t.confirm();
              }, children: u(d ? "steps.undoThis" : "steps.redoThis") })
            ] })
          ]
        },
        t.transaction
      )
    }
  );
}
let cb = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !cb() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function kN() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(SN, { controller: t }));
  let n = 0, r = null;
  return t.closed = () => {
    r = null;
  }, ab(), cb = () => r ? (r = null, t.show?.(null, !0), !0) : !1, {
    ask(o) {
      n++;
      const s = { ...o, changed: o.changed ?? !1, number: n };
      r = s, t.show?.(s);
    },
    isOpen: () => r !== null,
    count: () => n,
    close(o) {
      !r || o !== void 0 && r.project !== o || (r = null, t.show?.(null));
    }
  };
}
const db = "button[data-keeps-keyboard]", eu = `input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton], ${db}`;
function va(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const r of t) {
        const o = r.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (o) return o;
      }
  return null;
}
function Oh(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function zh(e, t) {
  const n = (o) => [
    o.tagName,
    o.getAttribute("aria-label"),
    o.getAttribute("type"),
    o.getAttribute("type") === "radio" ? o.getAttribute("value") : ""
  ].join(`
`), r = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((o) => n(o) === r);
}
function Fh(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: r } = e;
  if (e.matches(db)) return (s = n) => s.querySelector(`#${CSS.escape(r)}`);
  const o = zh(e, n).indexOf(e);
  return (s = n) => {
    const a = r ? document.getElementById(r) : null;
    return a && s.contains(a) ? a : zh(e, s)[o] ?? null;
  };
}
class CN {
  control = null;
  constructor(t) {
    const n = (r) => va(r, t()) !== null;
    document.addEventListener("focusin", (r) => {
      const { target: o } = r;
      o instanceof HTMLElement && (this.control && !o.matches(eu) && n(o) || (this.control = o.matches(eu) && (n(o) || !o.closest("[role=dialog]")) ? o : null));
    }, !0);
    for (const r of ["pointerdown", "click"]) window.addEventListener(r, (o) => {
      o.target instanceof Node && this.control?.contains(o.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (r) => {
      const { control: o } = this;
      if (!o || !["Tab", "Enter", "Escape"].includes(r.key)) return;
      const s = va(o, t()) !== o;
      if (r.key === "Tab" || !o.isConnected || r.key === "Escape" && s || !n(o)) {
        this.control = null;
        return;
      }
      window.setTimeout(() => {
        this.control === o && !o.isConnected && (this.control = null);
      }, 0);
    }, !0);
  }
  /** Whether the control with the keyboard went away and the person did not leave it. */
  isGone() {
    const { control: t } = this;
    return !t || t === document.activeElement ? !1 : !t.isConnected || t.matches(":disabled") || t.getClientRects().length === 0;
  }
}
function EN(e, t, n) {
  let r = null, o = null;
  const s = (c = r) => {
    !c || r !== c || (r = null, n());
  }, a = (c, d) => {
    s();
    const p = d && t();
    d && p && (r = { by: c, control: d, value: p });
  }, i = (c, d) => {
    const p = r;
    p?.by === c && (d ? window.setTimeout(() => s(p), 400) : requestAnimationFrame(() => s(p)));
  };
  return window.addEventListener("pointerdown", (c) => {
    c.button === 0 ? a(c.pointerId, e(c.target)) : s();
  }, !0), window.addEventListener("pointerup", (c) => i(c.pointerId, c.pointerType !== "mouse"), !0), window.addEventListener("pointercancel", (c) => {
    r?.by === c.pointerId && s();
  }, !0), window.addEventListener("pointermove", (c) => {
    c.pointerType === "mouse" && c.buttons === 0 && r?.by === c.pointerId && s();
  }, !0), window.addEventListener("keydown", (c) => {
    c.code === "Space" && !c.repeat && a("Space", e(c.target));
  }, !0), window.addEventListener("keyup", (c) => {
    c.code === "Space" && i("Space", !1);
  }, !0), window.addEventListener("blur", () => s()), window.addEventListener("click", (c) => {
    const d = r;
    !c.isTrusted || !d || e(c.target) !== d.control || (o = d.value, window.setTimeout(() => {
      o = null, s(d);
    }, 0));
  }, !0), {
    /** The state at the press that goes on. */
    held: () => r?.value ?? null,
    /** The state at the press of the click that runs now. */
    clicking: () => o,
    /** What the press belongs to is gone. */
    drop: () => {
      r = null;
    }
  };
}
const NN = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, ub = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function _h(e) {
  return e === "qr" ? "data" : "csv";
}
function PN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [r, o] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, p] = g.useState("bar"), [f, h] = g.useState(""), [m, v] = g.useState(null), [b, x] = g.useState(""), [w, E] = g.useState(""), [j, S] = g.useState(null), [C, I] = g.useState(!1), A = g.useCallback(() => {
    o(!1), n(null), S(null), I(!1);
  }, []);
  e.open = (O) => {
    n(O), a(O.kind), c(O.mode === "replace" ? "json" : _h(O.kind)), p("bar"), h(""), v(null), x(O.spec), E(""), S(null), I(!1), o(!0);
  };
  const P = async () => {
    if (i === "json") {
      let F;
      try {
        F = JSON.parse(b);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!F || typeof F != "object" || Array.isArray(F))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ...F, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(u("generated.fileRequired"));
    const O = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: O, ...f.trim() ? { title: f.trim() } : {} } } : { csv: { kind: "table", text: O } };
  }, $ = async (O) => {
    if (O.preventDefault(), !t || C) return;
    S(null);
    let F;
    try {
      F = await P();
    } catch (D) {
      S(D instanceof Error ? D.message : String(D));
      return;
    }
    I(!0);
    try {
      await t.submit(F), A();
    } catch (D) {
      I(!1), S(D instanceof Error ? D.message : String(D));
    }
  }, R = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
      onClose: A,
      title: u(R ? "generated.replaceTitle" : "generated.insertTitle"),
      centered: !0,
      size: "min(36rem, calc(100vw - 2rem))",
      padding: "lg",
      trapFocus: !0,
      closeOnEscape: !0,
      closeOnClickOutside: !1,
      returnFocus: !0,
      keepMounted: !0,
      keepMountedMode: "display-none",
      closeButtonProps: { "aria-label": u("common.close") },
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (O) => {
        $(O);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ l.jsx(
          Ur,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (O) => {
              const F = O;
              a(F), c(_h(F)), S(null);
            },
            data: ["chart", "table", "qr"].map((O) => ({ value: O, label: u(NN[O]) }))
          }
        ),
        R ? null : /* @__PURE__ */ l.jsx(
          Ur,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (O) => {
              c(O), S(null);
            },
            data: B
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            cc,
            {
              id: "generated-csv",
              label: u("generated.csvFile"),
              description: u(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: v,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Wr,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (O) => p(O.currentTarget.value),
                data: Ym.map((O) => ({ value: O, label: u(ub[O]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              tt,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: f,
                onChange: (O) => h(O.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: w,
            onChange: (O) => E(O.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          go,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: b,
            onChange: (O) => x(O.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(Ha, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(Ln, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: A, children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: C, children: u(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function TN() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(PN, { controller: t }));
  const n = (r) => {
    if (!t.open) throw new Error("Mantine generated-layer dialog failed to mount");
    t.open(r);
  };
  return {
    insert(r) {
      n({ mode: "insert", kind: "chart", spec: "", submit: r });
    },
    replace(r, o, s) {
      n({ mode: "replace", kind: r, spec: JSON.stringify(o, null, 2), submit: s });
    }
  };
}
let ro, hs = { phase: "idle" };
const tu = /* @__PURE__ */ new Set();
let Vi = null;
const qn = {
  configure(e) {
    ro = e;
  },
  subscribe(e) {
    return tu.add(e), () => {
      tu.delete(e);
    };
  },
  snapshot: () => hs,
  busy: () => hs.phase !== "idle",
  status(e) {
    Pn({ status: e });
  },
  cancel() {
    Vi?.abort();
  }
};
function Pn(e) {
  hs = { ...hs, ...e };
  for (const t of tu) t();
}
function fb(e) {
  switch (e instanceof ke ? e.code : "") {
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
async function RN() {
  if (!qn.busy()) {
    Pn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ii("check");
      ro.status(e), Pn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Pn({ phase: "idle", error: fb(e) });
    }
  }
}
function pb(e, t, n) {
  const r = t.studio?.restart;
  return !!r && e.requestId === r.requestId && t.current === (r.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function IN(e) {
  const t = Date.now() + 75e3;
  for (; Date.now() < t; ) {
    await new Promise((n) => window.setTimeout(n, 400));
    try {
      const n = async (s) => {
        const a = await fetch(s, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(2500) });
        if (!a.ok) throw new Error();
        return a.json();
      }, r = await n("/api/update-status");
      if (r.studio?.restart?.requestId !== e.requestId) continue;
      const o = await n("/api/agent-access");
      if (pb(e, r, o)) return !0;
    } catch {
    }
  }
  return !1;
}
async function MN() {
  const e = hs.status;
  if (qn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (ro.canSave && !ro.canSave()) {
    Pn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((o) => o.toString(16).padStart(2, "0")).join(""), n = new AbortController(), r = ro.failedWrites();
  Vi = n, Pn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const o = await el(), s = { requestId: t, current: e.current, target: e.latest, workspace: o.workspace, executable: o.executable };
    if ((await Ii("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Vi = null, Pn({ phase: "saving" }), await ro.save(s, r), Pn({ phase: "restarting" });
    try {
      await Ii("restart", t);
    } catch (i) {
      if (i instanceof ke) throw i;
    }
    if (Pn({ phase: "reconnecting" }), await IN(s)) {
      window.location.reload();
      return;
    }
    Pn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (o) {
    await Ii("cancel", t).catch(() => {
    }), ro.discard();
    const s = n.signal.aborted;
    Pn({
      phase: "idle",
      error: s ? void 0 : hs.phase === "saving" ? "updates.saveFailed" : fb(o),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Vi = null;
  }
}
function AN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
const na = { current: null }, Gs = /* @__PURE__ */ new Set();
let hb = !1;
if (typeof window < "u") {
  const e = (t) => t.code || t.key;
  window.addEventListener("keydown", (t) => {
    t.repeat || Gs.delete(e(t)), na.current?.isOpen() && Gs.add(e(t)), hb = Gs.has(e(t));
  }, !0), window.addEventListener("keyup", (t) => Gs.delete(e(t)), !0), window.addEventListener("blur", () => Gs.clear());
}
function LN({ controller: e }) {
  const { status: t, phase: n, error: r, note: o } = g.useSyncExternalStore(qn.subscribe, qn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = sS(), [d, p] = g.useState(!1), [f, h] = g.useState("settings-agents");
  Ae();
  const m = g.useRef(null), v = g.useRef(null), b = g.useRef(null);
  function x(j = "settings-agents", S) {
    h(j), S && (m.current && (m.current.checked = S.follow), v.current && (v.current.value = S.language)), p(!0);
  }
  function w() {
    qn.busy() || p(!1);
  }
  g.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), g.useLayoutEffect(() => {
    const j = b.current;
    if (j)
      return Object.defineProperty(j, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(j, "close", {
        configurable: !0,
        value: (S) => w()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), g.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function E(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ l.jsx(ft, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: E, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(ze, { value: f, onChange: (j) => {
      a || h(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-agents-heading", fw: 600, children: u("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: u("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(zn, { id: "setting-follow", ref: m, defaultChecked: !0, label: u("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("settings.project") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-document-heading", fw: 600, children: u("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: u("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: u("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: u("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: u("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("settings.workspace") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-fonts-heading", fw: 600, children: u("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(G, { className: "hint", size: "sm", c: "dimmed", children: u("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(te, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: u("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("settings.application") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-application-heading", fw: 600, children: u("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Wr, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            vn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Ur,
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
                    { value: "system", label: u("settings.appearanceSystem") },
                    { value: "light", label: u("settings.appearanceLight") },
                    { value: "dark", label: u("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(me, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(G, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: u("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(G, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: u("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(te, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: u("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("updates.installed") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("updates.available") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-available", children: t?.latest ?? u("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("updates.installation") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-owner", children: s ? u(`updates.owner.${s.owner}`) : u("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("updates.explain") }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              te,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  RN();
                },
                children: u("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              te,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  MN();
                },
                children: u("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              te,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: qn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !r && !o, children: [
            a && /* @__PURE__ */ l.jsx(Ju, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: r ? "alert" : "status", c: r ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : r ? u(r) : o ? u(o) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            zn,
            {
              id: "setting-update-check",
              disabled: a,
              label: u("updates.dailyCheckSetting"),
              description: u("updates.schedule")
            }
          )
        ] }) })
      ] })
    ] })
  ] }) }) });
}
function $N() {
  const e = AN("settings-dialog-mount");
  return Be("settings", e, /* @__PURE__ */ l.jsx(LN, { controller: na })), {
    open: (t, n) => na.current?.open(t, n),
    close: () => na.current?.close(),
    isOpen: () => na.current?.isOpen() ?? !1,
    ownedKey: () => hb
  };
}
const Yo = ["margins", "bleed"], gl = [
  "width",
  "height",
  ...Yo.flatMap((e) => Tn.map((t) => `${e}.${t}`))
], nu = () => ({ texts: {} }), mb = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function ms(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, r] = t.split(".");
  return r0(e[n])[r];
}
function gs(e, t, n) {
  return e.texts[n]?.text ?? ms(t, n);
}
function gb(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Bh(e, t, n, r, o) {
  const s = ms(t, n), a = { text: r, base: e.texts[n]?.base ?? s, ...o ? { bad: o } : {} };
  gb(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function ru(e, t, n, r) {
  const o = t.background ?? null;
  mb(r ? null : n, o) ? delete e.background : e.background = { color: n, transparent: r, base: e.background ? e.background.base : o };
}
function vb(e, t) {
  for (const n of gl) {
    const r = e.texts[n];
    r && gb(r, ms(t, n)) && delete e.texts[n];
  }
  e.background && ru(e, t, e.background.color, e.background.transparent);
}
function gd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function vl(e) {
  return !!(e.texts.width || e.texts.height);
}
function DN(e, t, n) {
  const r = Tn.map((o) => `${n}.${o}`);
  return {
    changed: r.some((o) => e.texts[o]),
    allEmpty: r.every((o) => !e.texts[o]?.bad && gs(e, t, o).trim() === "")
  };
}
function ON(e, t, n) {
  const r = e.texts[n];
  if (n !== "width" && n !== "height" && !r?.bad && gs(e, t, n).trim() === "") {
    const a = DN(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!r) return null;
  const o = r.text.trim(), s = Number(o);
  return n === "width" || n === "height" ? r.bad || o === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : r.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function yb(e, t) {
  return t.reduce((n, r) => {
    const { op: o, anchor: s, ...a } = Of(r, n);
    return { ...n, ...a };
  }, e);
}
function zN(e, t) {
  const n = gl.filter((r) => {
    const o = e.texts[r];
    return o && o.base !== ms(t, r);
  });
  return e.background && !mb(e.background.base, t.background ?? null) && n.push("background"), n;
}
function xi(e, t, n) {
  const r = Tn.filter((o) => !e.texts[`${n}.${o}`]?.bad).map((o) => gs(e, t, `${n}.${o}`).trim());
  return r.every((o) => o === r[0]);
}
function Of(e, t) {
  const n = (s) => {
    if (!Tn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(Tn.map((c) => [c, gs(e, t, `${s}.${c}`)])), i = o0(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: r, height: o } = e.texts;
  return {
    op: "updateCanvas",
    ...r ? { width: Number(r.text) } : {},
    ...o ? { height: Number(o.text) } : {},
    ...vl(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function FN(e, t) {
  const n = Of(e, t);
  if (!("margins" in n) && !vl(e)) return null;
  const r = "margins" in n ? n.margins : t.margins;
  if (!r) return null;
  const o = n.width ?? t.width, s = n.height ?? t.height, a = (r.left ?? 0) + (r.right ?? 0), i = (r.top ?? 0) + (r.bottom ?? 0);
  return a >= o ? { axis: "width", total: a, size: o } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function _N(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function BN(e, t) {
  const n = e ? structuredClone(e) : nu();
  return vb(n, t), n;
}
function Vh(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ya = "assemblash-restart-v1";
function VN(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ya, t), sessionStorage.getItem(ya) !== t) throw new Error("could not save the view");
}
function HN() {
  const e = `${ya}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function bb() {
  try {
    sessionStorage.removeItem(ya);
  } catch {
  }
}
async function qN() {
  try {
    const e = sessionStorage.getItem(ya);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, r] = await Promise.all([Xm(), el()]);
    if (!pb(t.identity, n, r)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let o = !1;
    for (const s of t.tabs) {
      s.canvas && !Vh(s.canvas) && (delete s.canvas, o = !0);
      const a = s.pageCanvases?.filter(([, i]) => Vh(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, o = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: o };
  } catch {
    return null;
  }
}
function WN(e, t) {
  const n = new Set(t), r = e.filter((a) => !n.has(a)), o = e.findIndex((a) => n.has(a)), s = o < 0 ? r.length : e.slice(0, o).filter((a) => !n.has(a)).length;
  return [...r.slice(0, s), ...t, ...r.slice(s)];
}
const vs = 64;
class UN {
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
    const r = this.find(t);
    if (r) return { entry: r, added: !1 };
    if (this.entries.length >= vs) throw new RangeError(`at most ${vs} tabs`);
    const o = { id: t, record: n(), changed: !1, group: null };
    return this.entries.push(o), { entry: o, added: !0 };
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
    const [r] = this.entries.splice(n, 1);
    if (this.activeId !== t) return { removed: r ?? null, next: this.active };
    const o = this.entries[n] ?? this.entries[n - 1] ?? null;
    return this.activeId = null, { removed: r ?? null, next: o };
  }
  /** Moves a tab to a new index in the strip. Out-of-range indexes clamp. */
  move(t, n) {
    const r = this.entries.findIndex((a) => a.id === t);
    if (r < 0) return !1;
    const o = Math.max(0, Math.min(this.entries.length - 1, Math.trunc(n)));
    if (o === r) return !1;
    const [s] = this.entries.splice(r, 1);
    return this.entries.splice(o, 0, s), !0;
  }
  /**
   * Puts the tabs in this order. Ids that are not open are ignored. Open tabs
   * that the order leaves out stay after the others, in their old order.
   */
  arrange(t) {
    const n = t.map((o) => this.find(o)).filter((o, s, a) => o !== null && a.indexOf(o) === s), r = this.entries.filter((o) => !n.includes(o));
    this.entries = [...n, ...r];
  }
  /**
   * Marks the tabs of a page set with their page numbers, in manifest order.
   * Tabs that had this set before and are not in `pages` lose the mark. A tab
   * is in one set at most: the set opened last marks it.
   */
  setGroup(t, n) {
    for (const r of this.entries)
      r.group?.set === t && (r.group = null);
    n.forEach((r, o) => {
      const s = this.find(r);
      s && (s.group = { set: t, page: o + 1, count: n.length });
    });
  }
  /** Gives a tab a new project id, for a project renamed while open. */
  rename(t, n) {
    const r = this.find(t);
    return !r || t !== n && this.has(n) ? null : (this.activeId === t && (this.activeId = n), r.id = n, r);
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
function zf(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const r = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || r.includes(s)) && (r.push(s), r.length === vs))
      break;
  const o = e.active;
  return {
    projects: r,
    active: typeof o == "string" && r.includes(o) ? o : r[0] ?? null
  };
}
function KN(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((r) => !n || r.toLocaleLowerCase().includes(n));
}
function GN(e, t, n = vs) {
  if (e.length === 0) return { kind: "empty" };
  const r = e.filter((o) => !t.includes(o));
  return t.length + r.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: r, order: WN(t, e) };
}
const vd = {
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
function YN({ host: e, controller: t, boundary: n }) {
  const [r, o] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(u("projects.searchPlaceholder")), [p, f] = g.useState(!1), [h, m] = g.useState(-1), [v, b] = g.useState(t.pageSets), x = Ae(), w = g.useRef(null), E = g.useRef(!1), j = g.useRef(void 0), S = g.useRef(r);
  S.current = r, g.useEffect(() => (t.setProjects = (M) => {
    if (S.current = M, o(M), m(-1), !M.query) {
      const N = M.currentProject ? M.projects.find((T) => T.id === M.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (M.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (M) => {
    const N = S.current, T = { ...N, currentProject: M };
    S.current = T, o(T);
    const z = M ? N.projects.find((H) => H.id === M) : void 0;
    d(z?.name ?? z?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (M) => b(M), b(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (M) => {
    f((N) => {
      const T = M ?? !N;
      return T && !N && (E.current = !0), T;
    }), M === !1 && m(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), g.useEffect(() => {
    e.openChanged?.(p), p && E.current && w.current?.focus(), E.current = !1;
  }, [p]), g.useEffect(() => {
    if (s) return;
    const M = r.currentProject ? r.projects.find((N) => N.id === r.currentProject) : void 0;
    d(M?.name ?? M?.id ?? (r.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), g.useEffect(() => {
    const M = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (f(!1), m(-1));
    };
    return document.addEventListener("pointerdown", M), () => document.removeEventListener("pointerdown", M);
  }, [n]);
  function C(M) {
    f(M), M || m(-1);
  }
  function I(M) {
    const N = { ...S.current, currentProject: M.id };
    S.current = N, o(N), d(M.name ?? M.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), C(!1), e.openProject(M.id);
  }
  function A(M) {
    i.current = M, a(M), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(M.trim()), 150);
  }
  function P(M) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), C(!1), e.openPageSet(M);
  }
  const $ = KN(v, s), R = r.projects.length + $.length, B = (M) => M < r.projects.length ? `project-option-${M}` : `page-set-option-${M - r.projects.length}`;
  function O(M) {
    if (p || C(!0), R === 0) return;
    const N = M > 0 ? 0 : R - 1, T = h < 0 ? N : Math.max(0, Math.min(R - 1, h + M));
    m(T), window.requestAnimationFrame(() => {
      document.getElementById(B(T))?.scrollIntoView({ block: "nearest" });
    });
  }
  const F = s.trim().toLocaleLowerCase(), D = r.unreadable.filter((M) => !F || M.id.toLocaleLowerCase().includes(F)), q = r.projects.length === 0 && $.length === 0 && D.length === 0 ? r.query ? u("projects.noMatching") : u("projects.none") : "", _ = p && h >= 0 && h < R ? B(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        id: "project-search",
        "data-current-project": r.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": u("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": p,
        "aria-autocomplete": "list",
        "aria-activedescendant": _,
        role: "combobox",
        onChange: (M) => A(M.currentTarget.value),
        onFocus: () => C(!0),
        onKeyDown: (M) => {
          if (M.key === "ArrowDown" || M.key === "ArrowUp") {
            M.preventDefault(), O(M.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (M.key === "Escape") {
            C(!1);
            return;
          }
          if (M.key !== "Enter") return;
          const N = w.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const T = h >= r.projects.length ? $[h - r.projects.length] : void 0;
          if (T) {
            M.preventDefault(), P(T);
            return;
          }
          const z = r.projects[h], H = N.trim().toLocaleLowerCase(), V = r.projects.find(
            (W) => W.id.toLocaleLowerCase() === H || (W.name ?? W.id).toLocaleLowerCase() === H
          ) ?? z;
          V && (M.preventDefault(), I(V));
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
        "aria-label": u("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": p,
        onClick: () => {
          const M = !p;
          M && (E.current = !0), C(M);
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
        "aria-label": u("projects.optionsLabel"),
        hidden: !p,
        children: [
          p && r.projects.map((M, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${N}`,
              className: `project-option${N === h ? " active" : ""}`,
              styles: vd,
              type: "button",
              variant: "subtle",
              title: M.name ?? M.id,
              "data-project-id": M.id,
              role: "option",
              "aria-selected": M.id === r.currentProject,
              onClick: () => I(M),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: M.name ?? M.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(M.layers),
                    children: Fe("projects.layerCount", M.layers)
                  }
                )
              ]
            },
            M.id
          )),
          p && D.map((M) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: vd,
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${M.id}`
          )),
          p && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          p && $.map((M, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${r.projects.length + N === h ? " active" : ""}`,
              styles: vd,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: M }),
              "data-page-set": M,
              role: "option",
              "aria-selected": !1,
              onClick: () => P(M),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  M
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${M}`
          )),
          p && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function XN(e, t) {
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
  }, r = Be(
    "project-picker",
    t,
    /* @__PURE__ */ l.jsx(
      YN,
      {
        host: e,
        controller: n,
        boundary: t.closest(".project-control") ?? t
      }
    )
  );
  function o(s, a, i, c = []) {
    n.setProjects({ projects: s, query: a, currentProject: i, unreadable: c });
  }
  return {
    setProjects: o,
    setCurrentProject(s) {
      n.setCurrentProject(s);
    },
    setPageSets(s) {
      n.pageSets = s, n.setPageSets(s);
    },
    focus: () => n.focus(),
    setOpen: (s) => n.setOpen(s),
    destroy: r
  };
}
function JN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Hh(e) {
  return e.kind ?? "text";
}
const ZN = 384;
function QN({ host: e, projectController: t }) {
  const [n, r] = g.useState([]), [o, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [p, f] = g.useState([]), [h, m] = g.useState(!1), [v, b] = g.useState(!1);
  Ae();
  const [x, w] = g.useState(null), E = g.useRef([]), j = g.useRef(h);
  j.current = h;
  const S = g.useRef(null), C = g.useRef(null), I = g.useRef(null);
  function A() {
    for (const N of E.current) URL.revokeObjectURL(N);
    E.current = [];
  }
  function P() {
    const N = {};
    for (const T of n) {
      const z = o.get(T.name);
      z && (N[T.name] = z);
    }
    return N;
  }
  function $(N, T) {
    s((z) => new Map(z).set(N, T));
  }
  async function R(N, T) {
    A(), f([]);
    const z = T.previews;
    if (z && z.length === T.variants.length) {
      f(T.variants.map((L, V) => ({ variant: L, url: z[V] ?? "" })));
      return;
    }
    const H = await Promise.all(T.variants.map(async (L) => {
      const V = URL.createObjectURL(await nl(tl(N, L.name), L));
      return E.current.push(V), { variant: L, url: V };
    }));
    f(H);
  }
  async function B(N) {
    await e.guard(u("templates.downloadButton"), async (T) => {
      const z = URL.createObjectURL(await nl(tl(T, N.name), N)), H = document.createElement("a");
      H.href = z, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(z), 1e3);
    });
  }
  async function O(N, T) {
    await e.guard(N, async (z) => {
      const H = await a0(z, T, 1, ZN);
      await R(z, H), e.say(Fe("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function F(N = null) {
    const T = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), A(), f([]), !T) {
      r([]), j.current = !1, m(!1);
      return;
    }
    const z = await s0(T), H = z.isTemplate ? z.slots : [];
    r(H), j.current = H.length > 0, m(H.length > 0);
    const L = /* @__PURE__ */ new Map();
    for (const V of H)
      Hh(V) === "color" && L.set(V.name, "#000000");
    if (N) {
      for (const [V, W] of N.values)
        H.some((Q) => Q.name === V) && L.set(V, W);
      i([...N.batch]), d(N.variantName);
    }
    s(L);
  }
  g.useLayoutEffect(() => {
    t.current = {
      projectChanged: F,
      draft: () => ({ values: new Map(o), batch: [...a], variantName: c }),
      setOpen: b,
      isVisible: () => j.current
    };
  }), g.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  function D(N) {
    return N === null || N === e.project() ? !0 : (e.say(u("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const T = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const z = C.current;
    C.current = null, !(!T || !D(z)) && await e.guard(u("templates.loadValues"), async (H) => {
      if (T.name.toLowerCase().endsWith(".csv")) {
        const W = await i0(H, await T.text());
        i(W), e.say(Fe("templates.loadedVariants", W.length, { file: T.name }));
        return;
      }
      const L = JSON.parse(await T.text());
      if (!Array.isArray(L)) throw new Error(u("templates.expectedArray"));
      const V = [];
      for (const W of L) {
        const Q = W;
        if (typeof Q.name != "string") throw new Error(u("templates.missingName"));
        const ee = {};
        for (const [ue, pe] of Object.entries(Q.values ?? {})) ee[ue] = String(pe);
        V.push({ name: Q.name, values: ee });
      }
      i(V), e.say(Fe("templates.loadedVariants", V.length, { file: T.name }));
    });
  }
  async function _(N) {
    const T = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const z = x;
    w(null);
    const H = C.current;
    C.current = null, !(!T || !z || !D(H)) && await e.guard(u("templates.importImage"), async (L) => {
      const V = await zu(L, null, T);
      $(z, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(u("templates.importedImage", { file: T.name, slot: z }));
    });
  }
  const M = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(me, { component: "section", id: "templates", className: v ? "templates open" : "templates", hidden: !h, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("templates.workspace") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: u("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "templates-close", type: "button", variant: "subtle", title: u("templates.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(me, { id: "slot-form", gap: "sm", children: n.map((N) => {
          const T = Hh(N), z = o.get(N.name) ?? (T === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(me, { gap: 4, "data-slot": N.name, children: [
            T === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(os, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: o.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: u(M.length ? "templates.leaveAsIs" : "templates.noImages") }, ...M.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(N.name), C.current = e.project(), S.current?.click();
              }, children: u("templates.importButton") })
            ] }) : T === "color" ? /* @__PURE__ */ l.jsx(tt, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: z, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(tt, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: z, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: S, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          _(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            O(u("templates.preview"), [{ name: "preview", values: P() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ l.jsx(tt, { id: "variant-name", label: u("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            i((T) => [...T, { name: N, values: P() }]), d(""), e.say(u("templates.addedToBatch", { name: N }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ l.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, T) => /* @__PURE__ */ l.jsx(Xt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([z, H]) => `${z}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i((z) => z.filter((H, L) => L !== T)), children: u("templates.removeButton") })
        ] }) }, `${T}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: I, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          q(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => {
            C.current = e.project(), I.current?.click();
          }, children: u("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(te, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            O(u("templates.renderBatch"), a);
          }, children: a.length ? Fe("templates.renderVariants", a.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(te, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: p.map(({ variant: N, url: T }) => /* @__PURE__ */ l.jsxs(Xt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: T, alt: u("templates.variantAlt", { name: N.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(me, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(G, { component: "strong", children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", children: u("templates.bytesSize", { width: le(N.width), height: le(N.height), bytes: le(N.bytes) }) }),
            /* @__PURE__ */ l.jsx(G, { component: "code", size: "xs", title: N.hash, children: N.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", size: "xs", onClick: () => {
              B(N);
            }, children: u("templates.downloadButton") })
          ] })
        ] }, `${N.name}-${N.hash}`)) })
      ] })
    ] })
  ] });
}
function eP(e) {
  const t = JN("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(QN, { host: e, projectController: n })), {
    projectChanged: async (r) => {
      await n.current?.projectChanged(r);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (r) => n.current?.setOpen(r),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
let wb = () => !1;
function tP(e) {
  wb = e;
}
function xb() {
  return wb();
}
function qh(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const yd = "application/x-assemblash-tab";
function nP({ images: e, id: t, revision: n }) {
  const r = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && r.current)
      return e.watch(r.current, t, `${l0(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: r, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function rP({ host: e, bind: t }) {
  Ae();
  const [n, r] = g.useState([]), [o, s] = g.useState(null), a = g.useRef(null), i = g.useRef(null);
  g.useEffect(() => {
    t(r);
  }, [t]), g.useEffect(() => {
    const v = a.current;
    v && (a.current = null, i.current?.querySelector(`[data-tab-id="${CSS.escape(v)}"]`)?.focus());
  }, [n]);
  const c = n.find((v) => v.active)?.id ?? null;
  if (g.useEffect(() => {
    c !== null && i.current?.querySelector(`[data-tab-id="${CSS.escape(c)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [c, n.length]), n.length === 0) return null;
  const d = n.some((v) => v.active), p = (v) => {
    const b = n[(v + n.length) % n.length];
    b && i.current?.querySelector(`[data-tab-id="${CSS.escape(b.id)}"]`)?.focus();
  }, f = (v, b, x) => {
    const w = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), w !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), a.current = x.id, e.move(x.id, b + w);
      return;
    }
    w !== 0 ? (v.preventDefault(), p(b + w)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), p(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
  }, h = (v, b) => {
    v.button === 1 && (v.preventDefault(), e.close(b));
  }, m = (v, b) => {
    const x = v.currentTarget.getBoundingClientRect();
    return v.clientX > x.left + x.width / 2 ? b + 1 : b;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": u("tabs.label"),
      title: u("tabs.reorderHint"),
      onDragLeave: (v) => {
        v.currentTarget.contains(v.relatedTarget) || s(null);
      },
      children: n.map((v, b) => {
        const x = v.group, w = !!x && !qh(n[b - 1], v), E = !!x && !qh(v, n[b + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", S = [v.name, j, v.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": v.active || void 0,
            "data-changed": v.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": E || void 0,
            "data-drop": o === b ? "before" : o === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (C) => {
              C.dataTransfer.setData(yd, v.id), C.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (C) => {
              C.dataTransfer.types.includes(yd) && (C.preventDefault(), C.dataTransfer.dropEffect = "move", s(m(C, b)));
            },
            onDrop: (C) => {
              const I = C.dataTransfer.getData(yd);
              if (s(null), !I) return;
              C.preventDefault();
              const A = n.findIndex(($) => $.id === I);
              let P = m(C, b);
              A >= 0 && A < P && (P -= 1), e.move(I, P);
            },
            onDragEnd: () => s(null),
            children: [
              w && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: u("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Gn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${v.id}`,
                  "data-tab-id": v.id,
                  "aria-selected": v.active,
                  tabIndex: v.active || !d && b === 0 ? 0 : -1,
                  title: S,
                  onClick: () => e.activate(v.id),
                  onAuxClick: (C) => h(C, v.id),
                  onMouseDown: (C) => {
                    C.button === 1 && C.preventDefault();
                  },
                  onKeyDown: (C) => f(C, b, v),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(nP, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Gl,
                {
                  size: "sm",
                  className: "project-tab-close",
                  "data-tab-close": v.id,
                  tabIndex: -1,
                  "aria-label": u("tabs.close", { name: v.name }),
                  title: u("tabs.close", { name: v.name }),
                  onClick: () => e.close(v.id)
                }
              )
            ]
          },
          v.id
        );
      })
    }
  );
}
function oP(e, t) {
  let n = [], r = null;
  const o = (s) => {
    r = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(rP, { host: e, bind: o })), {
    setTabs(s) {
      n = s, r?.(s);
    }
  };
}
const sP = 3;
class aP {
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
  begin(t, n, r) {
    if (this.drag || t.button !== 0 || !t.isPrimary) return;
    const o = this.stage.target();
    if (!o) return;
    t.preventDefault(), t.stopPropagation(), this.pointerId = t.pointerId, this.start = { x: t.clientX, y: t.clientY }, this.saidRemoval = !1, this.drag = { target: o, axis: n, guide: r, position: r?.position ?? null, moved: !1, pointer: { ...this.start } }, this.listeners = new AbortController();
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
  place(t, n, r) {
    const o = this.drag;
    if (!o) return;
    if (!this.stage.isShown(o.target)) return this.cancel();
    if (!o.moved && Math.hypot(t - this.start.x, n - this.start.y) <= sP) return;
    const s = this.stage.page(o.axis);
    if (!s) return this.cancel();
    o.moved = !0, o.pointer = { x: t, y: n }, o.position = this.stage.overRuler(o.axis, t, n) ? null : c0(o.axis === "vertical" ? t : n, s.from, s.scale, s.size), r && (this.saidRemoval = o.position === null, this.stage.draw(o));
  }
  release(t) {
    this.place(t.clientX, t.clientY, !1);
    const n = this.end();
    if (!n) return;
    if (!n.moved) {
      this.stage.draw(null), n.guide && this.stage.click(t);
      return;
    }
    const { guide: r, position: o } = n, s = r ? o === null ? this.saidRemoval ? { kind: "remove", guide: r } : null : o === r.position ? null : { kind: "move", guide: r, position: o } : o === null ? null : { kind: "add", axis: n.axis, position: o };
    s && this.stage.commit(s, n.target), this.stage.draw(null);
  }
}
const Wh = 6, iP = 3, Yn = 1e-6, ra = { guide: 0, margin: 1, page: 2, layer: 3 };
function jb(e, t, n, r, o) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    o.push(Af({ x: a.x + n, y: a.y + r, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && jb(s.children ?? [], t, n + a.x, r + a.y, o);
  }
  return o;
}
function Uh(e) {
  const t = [];
  for (const n of e.filter(({ at: r }) => Number.isFinite(r)).sort((r, o) => r.at - o.at || r.rank - o.rank)) {
    const r = t[t.length - 1];
    !r || n.at - r.at > Yn ? t.push(n) : n.rank < r.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Kh(e, t) {
  const n = t.map(({ start: a }) => a), r = t.map(({ start: a, size: i }) => a + i), o = (a) => ({ at: a, rank: ra.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Uh([...e, ...n.map(o), ...r.map(o)]),
    centres: Uh([...e, ...t.map(({ start: a, size: i }) => o(a + i / 2))]),
    starts: s(n),
    ends: s(r)
  };
}
function Sb({ canvas: e, layers: t, moving: n, guides: r, margins: o, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((E) => ({ at: E, rank: ra.page })), d = c(a), p = c(i);
  if (r)
    for (const w of Da(e))
      Oa(e, w) && (w.axis === "vertical" ? d : p).push({ at: w.position, rank: ra.guide });
  const f = o ? Du(e) : null;
  if (f) {
    for (const w of [f.left, a - f.right]) d.push({ at: w, rank: ra.margin });
    for (const w of [f.top, i - f.bottom]) p.push({ at: w, rank: ra.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), b = Math.min(i, s ? s.y + s.height : i), x = jb(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < b && w.y + w.height > v);
  return {
    x: Kh(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Kh(p, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function yl(e, t, n) {
  let r = 0, o = e.length;
  for (; r < o; ) {
    const s = r + o >> 1;
    n(e[s]) < t ? r = s + 1 : o = s;
  }
  return r;
}
const Gh = (e) => e;
function kb(e, t) {
  let n = null;
  for (const [r, { value: o, lines: s }] of e.entries()) {
    const a = yl(s, o, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - o);
      c > t || (!n || c < n.distance - Yn || c <= n.distance + Yn && i.rank < n.rank) && (n = { edge: r, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function ou(e, t) {
  const n = e[yl(e, t - Yn, (r) => r.at)];
  return n && n.at <= t + Yn ? n.at : void 0;
}
function lP(e, { axis: t, at: n }) {
  const { edges: r, centres: o } = t === "vertical" ? e.x : e.y;
  return ou(r, n) !== void 0 || ou(o, n) !== void 0;
}
function Yh(e, t, n, r, o) {
  const s = [0, t / 2, t], a = [r.edges, r.centres, r.edges], i = kb(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), o);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, v) => ou(a[v], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = r.ends[yl(r.ends, c + o + Yn, Gh) - 1], p = r.starts[yl(r.starts, c + t - o - Yn, Gh)];
  if (d !== void 0 && p !== void 0 && p - d >= t) {
    const f = d + (p - d - t) / 2;
    if (Math.abs(f - c) <= o) return { delta: f - e, at: [d, p] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const su = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function cP(e, t, n, r, o) {
  if (!r) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Yh(e.x, e.width, t, r.x, o), a = Yh(e.y, e.height, n, r.y, o);
  return { dx: s.delta, dy: a.delta, marks: su(s.at, a.at) };
}
function dP(e, t, n, r, { ratio: o, centre: s }, a, i) {
  const c = (h, m, v, b, x) => {
    if (v === 0 || m <= 0) return null;
    const w = v > 0 ? h + m : h, E = v > 0 ? h : h + m, j = kb((s ? [w + b, E - b] : [w + b]).map((I) => ({ value: I, lines: x.edges })), i);
    if (!j) return null;
    const S = j.edge === 0 ? j.at - w : E - j.at, C = 1 + v * S * (s ? 2 : 1) / m;
    return C * m < Math.min(1, m) ? null : { delta: S, at: j.at, distance: j.distance, factor: C };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (o && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, v = 1 + d.y * r * h / e.height, b = Math.abs(m - 1) >= Math.abs(v - 1) ? m : v, x = (S, C, I) => S * (I - 1) * C / h, w = c(e.x, e.width, d.x, x(d.x, e.width, b), a.x), E = c(e.y, e.height, d.y, x(d.y, e.height, b), a.y), j = w && (!E || w.distance <= E.distance + Yn) ? w : E;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: su(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: r, marks: [] };
  }
  const p = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, r, a.y);
  return { dx: p?.delta ?? n, dy: f?.delta ?? r, marks: su(p ? [p.at] : [], f ? [f.at] : []) };
}
function uP(e, t) {
  return t.filter(({ axis: n, at: r }) => {
    const [o, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(o - r) <= Yn || Math.abs(o + s - r) <= Yn;
  });
}
const au = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function fP(e) {
  return e.map((t) => ({
    item: t,
    text: au(t.label),
    extra: au(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Xh(e, t) {
  const n = e.indexOf(t);
  if (n === 0) return e.length === t.length ? 0 : 1;
  if (n > 0) return (e[n - 1] === " " ? 2 : 3) + n / (e.length + 1);
  let r = -1, o = -1;
  for (const s of t) {
    if (o = e.indexOf(s, o + 1), o < 0) return 1 / 0;
    r < 0 && (r = o);
  }
  return 5 + (o - r + 1 - t.length) * 0.1 + r * 0.01;
}
function pP(e, t, n = 60) {
  const r = au(t.trim()).split(/\s+/).filter(Boolean);
  if (!r.length) return e.slice(0, n).map((s) => s.item);
  const o = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of r)
      if (c += Math.min(Xh(a, d), 4 + Xh(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && o.push({ item: s, rank: c });
  }
  return o.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function hP(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function mP() {
  return /* @__PURE__ */ l.jsxs(me, { gap: "sm", id: "shortcut-list", children: [
    Jm.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: r, scope: o }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        hP(o),
        " ",
        /* @__PURE__ */ l.jsx(aa, { size: "sm", children: Mp(r) })
      ] }, r)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(aa, { size: "sm", children: [
        Mp("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function gP({ commands: e, choose: t }) {
  const [n, r] = g.useState(""), [o, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => fP(e), [e]), c = g.useMemo(() => pP(i, n), [i, n]);
  return g.useLayoutEffect(() => {
    a.current?.children[o]?.scrollIntoView({ block: "nearest" });
  }, [o, c]), /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsx(
      tt,
      {
        id: "command-search",
        "data-autofocus": !0,
        value: n,
        autoComplete: "off",
        role: "combobox",
        "aria-controls": "command-results",
        "aria-expanded": "true",
        "aria-autocomplete": "list",
        "aria-activedescendant": c[o] ? `command-option-${o}` : void 0,
        "aria-label": u("commands.title"),
        placeholder: u("commands.placeholder"),
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          r(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !c.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((o + (d.key === "ArrowUp" ? -1 : 1) + c.length) % c.length)) : d.key === "Enter" && c[o] && (d.preventDefault(), t(c[o])));
        }
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": u("commands.title"), children: c.map((d, p) => /* @__PURE__ */ l.jsxs(
      Gn,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": o === p,
        id: `command-option-${p}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => s(p),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(aa, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(aa, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ l.jsx(aa, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function vP(e) {
  let t = !1, n = () => {
  };
  function r() {
    Ae();
    const [o, s] = g.useState(null);
    g.useLayoutEffect(() => {
      n = (i) => {
        t = i !== null, s(i);
      };
    }, []);
    const a = () => n(null);
    return /* @__PURE__ */ l.jsx(
      ft,
      {
        opened: o !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(o === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: o === "shortcuts" ? /* @__PURE__ */ l.jsx(mP, {}) : o && /* @__PURE__ */ l.jsx(gP, { commands: o, choose: (i) => {
          a(), requestAnimationFrame(() => i.run());
        } })
      }
    );
  }
  return Be("command-palette", e, /* @__PURE__ */ l.jsx(r, {})), {
    isOpen: () => t,
    open: (o) => n(o),
    shortcuts: () => n("shortcuts")
  };
}
const zr = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ba(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function yP(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Fu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function bP({ layer: e, offset: t, source: n }) {
  const r = g.useRef(null), o = g.useRef(n);
  o.current = n;
  const s = n && d0(e) ? u0(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? Ap(s) : null);
  return g.useEffect(() => {
    if (!r.current || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return p.observe(r.current), () => p.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const p = Ap(s);
    if (p) {
      d(p);
      return;
    }
    if (!a) return;
    const f = n.project;
    return f0(f, s, () => {
      const h = o.current;
      return h && h.project === f ? p0(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(oe, { ref: r, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    zr(yP(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function ji({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: zr(e) });
}
function wP({ layer: e, finish: t }) {
  const n = g.useRef(null), r = g.useRef(!1), o = g.useRef(!1);
  g.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const s = (a) => {
    r.current || (r.current = !0, t(a && o.current ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    tt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ba(e),
      classNames: { input: "layer-rename" },
      "aria-label": u("layers.renameHint"),
      onClick: (a) => a.stopPropagation(),
      onInput: () => {
        o.current = !0;
      },
      onBlur: () => s(!0),
      onKeyDown: (a) => {
        a.stopPropagation(), (a.key === "Enter" || a.key === "Escape") && (a.preventDefault(), s(a.key === "Enter"));
      }
    }
  );
}
function xP({ layer: e, depth: t, parent: n, offset: r, inheritedGuard: o, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: p, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [v, b] = g.useState(!1), [x, w] = g.useState(!1), E = g.useRef(null);
  g.useEffect(() => () => {
    E.current && clearTimeout(E.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), S = !o && fa(e), C = o || !!rl(e), I = !o && !e.protected && !e.readOnly, A = ($, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, R);
  }, P = () => {
    E.current && clearTimeout(E.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    oe,
    {
      ...i,
      className: `${i.className} layer${j ? " selected" : ""}${C ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${v ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: S,
      onClick: ($) => {
        if (E.current?.fired) {
          E.current = null;
          return;
        }
        i.onClick($), a.select(e.id, $.shiftKey || $.ctrlKey || $.metaKey);
      },
      onContextMenu: ($) => {
        $.preventDefault(), A($.clientX, $.clientY);
      },
      onPointerDown: ($) => {
        if ($.pointerType !== "touch" || !a.contextMenu) return;
        P();
        const R = $.clientX, B = $.clientY;
        E.current = { x: R, y: B, fired: !1, timer: setTimeout(() => {
          E.current && (E.current.fired = !0), A(R, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        E.current && Math.hypot($.clientX - E.current.x, $.clientY - E.current.y) > 8 && P();
      },
      onPointerUp: P,
      onPointerCancel: P,
      onDragStart: ($) => {
        $.dataTransfer.setData("text/plain", e.id), b(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        b(!1), w(!1), a.dragEnds?.();
      },
      onDragOver: ($) => {
        $.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: ($) => {
        $.preventDefault(), w(!1);
        const R = $.dataTransfer.getData("text/plain");
        if (!R || R === e.id || !s.document) return;
        const B = Oe(Ne(s.document)), O = n ? B.find((q) => q.layer.id === n)?.layer : null, D = (O?.type === "group" ? O.children ?? [] : Ne(s.document)).filter((q) => q.id !== R).findIndex((q) => q.id === e.id) + 1;
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          An,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(f ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": f,
            onClick: ($) => {
              $.stopPropagation(), m();
            },
            children: zr(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(bP, { layer: e, offset: r, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(wP, { layer: e, finish: ($) => {
          p(), $ !== null && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: rl(e) ?? u("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), S && d();
            },
            children: ba(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: I ? /* @__PURE__ */ l.jsx(
          An,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": u(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: ($) => {
              $.stopPropagation(), a.toggleLocked(e.id);
            },
            children: zr(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(ji, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(ji, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(ji, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: S ? /* @__PURE__ */ l.jsx(
          An,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: u(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": u(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: ($) => {
              $.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: zr(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(ji, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function jP({ snapshot: e, commands: t }) {
  Ae();
  const [n, r] = g.useState(null), [o, s] = g.useState({}), a = e.document ? Ne(e.document) : [], i = g.useMemo(() => {
    const f = e.query.trim().toLowerCase(), h = (b) => ba(b).toLowerCase().includes(f) || b.type === "group" && (b.children ?? []).some(h), m = (b, x) => {
      const w = b.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, v = (b, x, w, E) => [...b].reverse().filter((j) => !f || h(j)).map((j) => ({
      value: j.id,
      label: ba(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: E,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, w || !fa(j), m(j, E)) } : {}
    }));
    return v(e.document ? Ne(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const v of m)
        f.set(v.value, v), v.children && h(v.children);
    };
    return h(i), f;
  }, [i]), d = g.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, o[f] ?? !0])), [c, o]), p = Ny({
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
    Sc,
    {
      id: "layers",
      "aria-label": u("layers.tab"),
      data: i,
      tree: p,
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
        if (m && (f.key === "F2" && (f.preventDefault(), f.stopPropagation(), !m.guarded && fa(m.layer) && (t.renameStarts?.(m.value), r(m.value))), (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), t.select(m.value, f.shiftKey || f.ctrlKey || f.metaKey)), f.key === "F10" && f.shiftKey)) {
          f.preventDefault(), f.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const v = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: f, level: h, elementProps: m, expanded: v, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: E, offset: j } = f;
        return /* @__PURE__ */ l.jsx(
          xP,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: j,
            inheritedGuard: E,
            snapshot: e,
            commands: t,
            elementProps: m,
            renaming: n === x.id,
            startRename: () => {
              t.renameStarts?.(x.id), r(x.id);
            },
            finishRename: () => r(null),
            expanded: v,
            hasChildren: b,
            toggleExpanded: () => p.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(oe, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(oe, { children: zr(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function SP({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, r = t.find((i) => i.position === n), o = Hr(), s = g.useMemo(() => nb(o), [o]), a = new Map(e.document ? Oe(Ne(e.document)).map(({ layer: i }) => [i.id, ba(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === r, p = i.recordedAt ? new Date(i.recordedAt) : null, f = $f({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], v = m.length === 1 ? a.get(m[0]) : null, b = v ? `${f} · ${v}` : f, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Df(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        oe,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(G, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: b, children: f }),
              v && /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", truncate: !0, title: v, children: v }),
              /* @__PURE__ */ l.jsxs(G, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: w, children: [
                w,
                p && Number.isFinite(p.getTime()) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ l.jsx(
                    "time",
                    {
                      title: s.full.format(p),
                      dateTime: p.toISOString(),
                      children: s.short.format(p)
                    }
                  )
                ] }) : null
              ] })
            ] }),
            d ? /* @__PURE__ */ l.jsx("span", { className: "history-now", children: u("history.current") }) : null
          ]
        },
        i.transaction
      );
    })
  ] });
}
function kP({ snapshot: e, commands: t }) {
  Ae();
  const [n, r] = g.useState(e.dock ?? "properties");
  g.useEffect(() => {
    e.dock && r(e.dock);
  }, [e.dock]);
  const o = e.document ? Oe(Ne(e.document)) : [], s = o.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
    if (!fa(f.layer)) return !1;
    let h = f.parent;
    for (; h; ) {
      const m = o.find((v) => v.layer.id === h);
      if (!m || !fa(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = g.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, p = (f) => {
    (f === "properties" || f === "layers" || f === "history" || f === "activity") && (r(f), t.showDock(f));
  };
  return /* @__PURE__ */ l.jsxs(
    Mt,
    {
      value: n,
      onChange: p,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(Mt.List, { "aria-label": u("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "properties-tab", value: "properties", children: u("properties.tab") }),
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "layers-tab", value: "layers", children: u("layers.tab") }),
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "history-tab", value: "history", children: u("history.tab") }),
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: u("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(me, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            tt,
            {
              id: "layer-search",
              value: e.query,
              disabled: Jh(e.document),
              placeholder: u(Jh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(jP, { snapshot: e, commands: t }),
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
                  te,
                  {
                    id: "group-layers",
                    "data-once": !0,
                    variant: "default",
                    size: "xs",
                    hidden: !d,
                    disabled: !d,
                    leftSection: zr("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: u("layers.groupButton")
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
                    leftSection: zr("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: u("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(SP, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(rb, { scope: "project" }) })
      ]
    }
  );
}
function Jh(e) {
  return !e || Ne(e).length === 0;
}
function CP(e, t, n) {
  let r = (a) => {
  };
  function o() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (r = (c) => i({ ...c }), () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(kP, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(o, {}));
  return { setSnapshot: (a) => r(a), destroy: s };
}
function Cb(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function EP(e) {
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    const s = Cb(o);
    s && t.add(s);
  }, r = (o) => {
    if (typeof o == "string" && n(o), o && typeof o == "object" && "stops" in o && Array.isArray(o.stops))
      for (const s of o.stops) n(s?.color);
  };
  r(e.canvas.background);
  for (const { layer: o } of Oe(Ne(e))) {
    if (o.type === "shape" && r(o.fill), o.type === "text") {
      r(o.color);
      for (const s of o.runs ?? [])
        s && typeof s == "object" && "color" in s && r(s.color);
    }
    (o.type === "text" || o.type === "shape") && r(o.stroke?.color);
    for (const s of o.effects ?? [])
      s && typeof s == "object" && "color" in s && r(s.color);
  }
  for (const { properties: o } of e.presets ?? [])
    r(o.color), r(o.fill), r(o.stroke?.color);
  return [...t];
}
function NP(e, t) {
  const n = Cb(t);
  return n ? [n, ...e.filter((r) => r !== n)].slice(0, 8) : e;
}
let iu = [], bl = null, Eb = null;
function Nb(e) {
  bl !== e && (bl = e, Eb = null);
}
function PP({ choose: e }) {
  const t = Eb ??= bl ? EP(bl) : [];
  return /* @__PURE__ */ l.jsx(Zn.Autosize, { mah: 144, children: [["recent", iu], ["document", t]].map(([n, r]) => r.length > 0 && /* @__PURE__ */ l.jsxs(me, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: r.map((o) => /* @__PURE__ */ l.jsx(
      To,
      {
        component: "button",
        type: "button",
        color: o,
        size: 24,
        title: o,
        "aria-label": o,
        style: { cursor: "pointer" },
        onClick: () => e(o)
      },
      o
    )) })
  ] }, n)) });
}
let Pb = null;
function Zh(e) {
  Pb = e;
}
let Tb = null;
function Qh(e) {
  Tb = e;
}
const or = /* @__PURE__ */ new Map(), Hi = /* @__PURE__ */ new Set();
function TP() {
  or.clear(), Hi.clear();
}
function RP(e, t) {
  try {
    return Rb(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function IP(e, t) {
  const n = or.get(e);
  return n?.sent && (Xo(t) !== n.from || RP(n.json, t)) && or.delete(e), or.get(e) ?? null;
}
const em = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Xo(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function wl(e) {
  return Array.isArray(e) ? `[${e.map(wl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${wl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Rb(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (r) => {
      const o = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(r);
      return o ? `${o[1].toLowerCase()}${(o[2] ?? "ff").toLowerCase()}` : r;
    };
    return n(e) === n(t);
  }
  return wl(e) === wl(t);
}
function Ib({ id: e, label: t, value: n, className: r, compact: o = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const p = typeof n == "string" ? n : "#000000", [f] = g.useState(() => c ? null : IP(e, n)), [h, m] = g.useState(!f && !(Hi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, b] = g.useState(i ?? p), [x, w] = g.useState(f?.json ?? Xo(n)), [E, j] = g.useState(i !== void 0 || f !== null), [S, C] = g.useState(f && !f.sent && f.from !== Xo(n) ? u("paint.jsonOlder") : ""), [I, A] = g.useState(o && Tb === e), [P, $] = g.useState(!1), [R, B] = g.useState(Pb !== `${e}-solid`), O = g.useRef(!1), F = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      F.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(h === "solid" && !em.test(v.trim()) ? v : void 0);
  }, [h, v]);
  function D(N) {
    let T = N.trim();
    if (!em.test(T)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(T) && (T = T.slice(0, 7)), C(""), O.current && (O.current = !1, iu = NP(iu, T), a(T));
  }
  function q() {
    let N;
    try {
      N = JSON.parse(x);
    } catch {
      C(u("paint.jsonSyntaxError"));
      return;
    }
    if (!N || typeof N != "object" || Array.isArray(N) || !("kind" in N)) {
      C(u("paint.jsonObjectError"));
      return;
    }
    C("");
    const T = N;
    j(!1);
    const z = or.get(e);
    z && Object.assign(z, { sent: !0, from: Xo(n) }), a(T);
  }
  const _ = /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": E || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ur,
      {
        "aria-label": t,
        value: h,
        onChange: (N) => {
          N === "solid" && or.delete(e), N === "json" ? Hi.add(e) : Hi.delete(e), m(N);
        },
        data: [
          { value: "solid", label: u("paint.solid") },
          { value: "json", label: u("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    h === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          Wa,
          {
            id: `${e}-solid`,
            classNames: r ? { input: r } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: R,
            onPointerDown: () => B(!0),
            disabled: s,
            onInput: () => {
              xb() && (O.current = !0);
            },
            onChange: (N) => {
              O.current = !0, b(N);
            },
            onChangeEnd: (N) => {
              F.current || D(N);
            },
            onKeyDown: (N) => {
              F.current = N.key !== "Enter", N.key === "Enter" && !N.nativeEvent.isComposing && D(N.currentTarget.value);
            },
            onPaste: () => {
              F.current = !0;
            },
            onBlur: (N) => D(N.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              An,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": P,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => $(!P),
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
      P && !s && /* @__PURE__ */ l.jsx(PP, { choose: (N) => {
        O.current = !0, b(N), D(N), $(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        go,
        {
          id: `${e}-json`,
          classNames: { input: r ? `${r} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (N) => {
            w(N.currentTarget.value);
            const T = N.currentTarget.value, z = T !== Xo(n);
            j(z), z && !c ? or.set(e, { json: T, from: or.get(e)?.from ?? Xo(n), sent: !1 }) : or.delete(e);
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: S || void 0,
          "aria-label": t,
          "data-paint-json": e
        }
      ),
      /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "center", children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(te, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: q, children: u("paint.applyJson") }),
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
    S ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "red", role: "alert", children: S }) : null
  ] });
  if (!o) return _;
  const M = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    cn,
    {
      id: e,
      opened: I,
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
        /* @__PURE__ */ l.jsx(cn.Target, { children: /* @__PURE__ */ l.jsx(
          An,
          {
            className: "paint-swatch-trigger",
            type: "button",
            variant: "default",
            "aria-label": t,
            title: t,
            "aria-haspopup": "dialog",
            "aria-expanded": I,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": E || void 0,
            onClick: () => A((N) => !N),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: M })
          }
        ) }),
        /* @__PURE__ */ l.jsx(cn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: _ })
      ]
    }
  );
}
let MP = 0;
function Mb(e, t) {
  return Be(`paint-${++MP}`, e, /* @__PURE__ */ l.jsx(Ib, { ...t }));
}
let Ab = 0;
function Ec(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Lb(e) {
  const t = e.runs.every(cu) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Ab, raw: structuredClone(n), legacy: !t || !cu(n) })), error: "", pending: !1 };
}
function lu(e = "") {
  return { key: ++Ab, raw: { text: e } };
}
function qi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function cu(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return !1;
  const t = e;
  if (typeof t.text != "string") return !1;
  for (const r of ["fontFamily", "fontStyle"])
    if (t[r] != null && typeof t[r] != "string") return !1;
  if (t.fontStyle != null && !["normal", "italic"].includes(String(t.fontStyle))) return !1;
  for (const r of ["fontSize", "fontWeight", "letterSpacing"]) {
    const o = t[r];
    if (o != null && (typeof o != "number" || !Number.isFinite(o))) return !1;
  }
  if (typeof t.fontSize == "number" && t.fontSize <= 0 || typeof t.fontWeight == "number" && (!Number.isInteger(t.fontWeight) || t.fontWeight < 100 || t.fontWeight > 900)) return !1;
  const n = t.color;
  return !(n != null && !AP(n));
}
function AP(e) {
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
  const r = t.stops;
  if (!Array.isArray(r) || r.length === 0 || r.length > 16) return !1;
  let o = -1;
  return r.every((s) => !s || typeof s != "object" || Array.isArray(s) || !n(s.offset) || s.offset < 0 || s.offset > 1 || s.offset <= o || typeof s.color != "string" || !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(s.color) || Object.hasOwn(s, "alpha") && (!n(s.alpha) || s.alpha < 0 || s.alpha > 1) ? !1 : (o = s.offset, !0));
}
function LP(e, t, n) {
  const r = structuredClone(e);
  return n === void 0 ? delete r[t] : r[t] = structuredClone(n), r;
}
function Jo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function bd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function tm(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (!Jo(r) || typeof r.offset != "number" || !Number.isFinite(r.offset)) continue;
    const o = r.offset;
    t.has(o) && n.add(o), t.set(o, r);
  }
  for (const r of n) t.delete(r);
  return t;
}
function $P(e, t) {
  if (!Jo(e) || !Jo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", r = {
    ...bd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const o = tm(e.stops), s = tm(t.stops);
    r.stops = t.stops.map((a) => {
      if (!Jo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = o.get(a.offset);
      return { ...i ? bd(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Jo(e.center)) {
    const o = bd(e.center, ["x", "y"]);
    Jo(t.center) ? r.center = { ...o, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(o).length && (r.center = { ...o, x: 0.5, y: 0.5 });
  }
  return r;
}
function du(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function DP(e) {
  if (!du(e)) return null;
  const t = e.rows.map((r) => structuredClone(r.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(qi) && t.every(cu)) {
    const r = t.map((o) => o.text).join("");
    r !== e.capture.text && Object.assign(n, { text: r });
  }
  return n;
}
const wd = /* @__PURE__ */ new Set();
function OP(e) {
  Ae();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const S = () => t((C) => C + 1);
    return wd.add(S), S(), () => {
      wd.delete(S);
    };
  }, []);
  const n = g.useRef(null), r = Ec(e.capture), o = e.drafts.get(r), s = e.disabled || !!o?.reconcile || !!o?.pending, a = e.now(), i = !!o && (o.capture.version !== a.version || (o.capture.revision ?? a.revision) !== (a.revision ?? o.capture.revision)), c = o?.pending || o?.error ? { "data-keeps-keyboard": !0 } : {}, d = { "aria-disabled": !0, "data-disabled": !0 }, p = o?.pending ? d : {}, f = o?.pending ? { ...d, "aria-busy": !0, "data-loading": !0, leftSection: /* @__PURE__ */ l.jsx(Ju, { size: 12, color: "currentColor" }) } : o?.reconcile ? d : {}, h = () => {
    for (const S of wd) S();
  }, m = (S, C = !1) => requestAnimationFrame(() => {
    const I = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((P) => P.dataset.runsIdentity === r), A = document.activeElement;
    C && A && A !== document.body || I?.querySelector(S)?.focus();
  }), v = (S) => {
    e.drafts.set(r, S), h();
  }, b = () => {
    v(Lb(e.capture)), m("#runs-add");
  }, x = (S, C, I) => {
    if (!o || s) return;
    const A = o.rows[S];
    qi(A) && (A.raw = LP(A.raw, C, I), o.error = "", v(o));
  };
  async function w() {
    if (!o || e.disabled || o.pending || o.reconcile || !du(o)) return;
    o.pending = !0, o.error = "", v(o);
    const S = await e.submit(o);
    o.pending = !1, S.status === "applied" ? e.drafts.delete(r) : (o.error = S.error, o.reconcile = S.status === "committed" || S.status === "unknown"), h(), m(S.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function E() {
    if (!o || o.pending) return;
    o.pending = !0, v(o);
    const S = await e.reload();
    S ? (o.pending = !1, o.error = S, v(o), m("#runs-error", !0)) : m("textarea[data-run-text], #runs-add", !0);
  }
  function j(S, C, I, A, P) {
    const $ = S[I], R = $ != null, B = `run-${o.rows[C].key}-${I}`, O = `${u("runs.row", { number: C + 1 })}: ${u(A)}`;
    return /* @__PURE__ */ l.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        os,
        {
          "aria-label": `${O}: ${u("runs.mode")}`,
          label: u(A),
          size: "xs",
          value: R ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (F) => x(C, I, F === "inherit" ? void 0 : P)
        }
      ),
      I === "fontFamily" ? /* @__PURE__ */ l.jsx(H1, { host: e.fonts, label: O, value: String(R ? $ : P), disabled: s || !R, onCommit: (F) => x(C, I, F) }) : I === "fontStyle" ? /* @__PURE__ */ l.jsx(
        os,
        {
          id: B,
          "aria-label": O,
          size: "xs",
          value: String(R ? $ : P),
          disabled: s || !R,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (F) => x(C, I, F)
        }
      ) : /* @__PURE__ */ l.jsx(
        tt,
        {
          id: B,
          "aria-label": O,
          size: "xs",
          type: "number",
          value: String(R ? $ : P),
          disabled: s || !R,
          onChange: (F) => {
            const D = F.currentTarget.value;
            x(C, I, D === "" ? "" : Number(D));
          }
        }
      )
    ] }, I);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": r, onKeyDown: (S) => S.stopPropagation(), children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("runs.help") }),
    o ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      i && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ l.jsx(At, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(At.Tbody, { children: o.rows.map((S, C) => /* @__PURE__ */ l.jsx(At.Tr, { "data-run-row": S.key, children: /* @__PURE__ */ l.jsx(At.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: u("runs.row", { number: C + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([I, A]) => /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(A)}: ${C + 1}`,
                "data-run-move": I,
                disabled: s || C + I < 0 || C + I >= o.rows.length,
                onClick: () => {
                  [o.rows[C], o.rows[C + I]] = [o.rows[C + I], o.rows[C]], v(o), m(`[data-run-row="${S.key}"] textarea`);
                },
                children: u(A)
              },
              I
            )),
            /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${C + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  o.rows.splice(C, 1), v(o), m(o.rows.length ? `[data-run-row="${o.rows[Math.min(C, o.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        qi(S) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            go,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${C + 1}`,
              label: u("runs.text"),
              value: S.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (I) => x(C, "text", I.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(dr, { cols: 2, spacing: "xs", children: [
            j(S.raw, C, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            j(S.raw, C, "fontSize", "properties.fontSize", e.layer.fontSize),
            j(S.raw, C, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            j(S.raw, C, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            j(S.raw, C, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            os,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${C + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(S.raw, "color") ? S.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (I) => x(C, "color", I === "inherit" ? void 0 : I === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(S.raw, "color") && S.raw.color !== null && /* @__PURE__ */ l.jsx(
            Ib,
            {
              id: `run-${S.key}-paint`,
              label: `${u("properties.colour")}: ${C + 1}`,
              value: S.raw.color,
              disabled: s,
              onCommit: (I) => x(C, "color", $P(o.rows[C].raw.color, I))
            },
            `${S.key}-${typeof S.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(go, { "aria-label": `${u("runs.raw")}: ${C + 1}`, value: JSON.stringify(S.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, S.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const S = lu(o.rows.length === 0 && o.capture.runs.length === 0 ? o.capture.text : "");
          o.rows.push(S), v(o), m(`[data-run-row="${S.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !o.rows.length, onClick: () => {
          o.rows = [], v(o), m("#runs-add");
        }, children: u("runs.clear") }),
        o.rows.some((S) => !qi(S)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const S = lu(o.capture.text);
          o.rows = [S], v(o), m(`[data-run-row="${S.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      o.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: o.error }),
      (o.error || i) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", ...c, ...p, onClick: () => {
        E();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", disabled: e.disabled || !du(o), ...c, ...f, onClick: () => {
          w();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: o.pending, onClick: () => {
          e.drafts.delete(r), h(), m("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: b, children: u("runs.edit") })
  ] }) });
}
let zP = 0;
function FP(e, t) {
  return Be(`text-runs-${++zP}`, e, /* @__PURE__ */ l.jsx(OP, { ...t }));
}
function _P({ assets: e, value: t, disabled: n = !1, onChange: r, onUpload: o }) {
  Ae();
  const [s, a] = g.useState(null), [i, c] = g.useState(t);
  g.useEffect(() => c(t), [t]);
  const d = e.filter((f) => f.mediaType.startsWith("image/")), p = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((f) => ({
      value: f.id,
      label: `${f.path.split("/").at(-1) ?? f.path} (${f.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Wr,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: p,
        disabled: n,
        onChange: (f) => {
          const h = f.currentTarget.value, m = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(m), r(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Wr,
      {
        id: "canvas-background-image-fit",
        label: u("canvas.backgroundImageFit"),
        value: i?.fit ?? "fill",
        disabled: n || !i,
        data: [
          { value: "fill", label: u("canvas.imageFitFill") },
          { value: "contain", label: u("canvas.imageFitContain") },
          { value: "cover", label: u("canvas.imageFitCover") }
        ],
        onChange: (f) => {
          if (!i) return;
          const h = { ...i, fit: f.currentTarget.value };
          c(h), r(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        cc,
        {
          id: "canvas-background-upload",
          label: u("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (f) => {
            a(f), f && o(f);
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
            c(null), r(null);
          },
          children: u("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let BP = 0;
function VP(e, t) {
  return Be(
    `canvas-image-${++BP}`,
    e,
    /* @__PURE__ */ l.jsx(_P, { ...t })
  );
}
const HP = [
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
function qP({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    sn.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (r) => n(r),
      children: /* @__PURE__ */ l.jsx(dr, { cols: 3, className: "canvas-size-anchor-grid", children: HP.map((r) => /* @__PURE__ */ l.jsx(
        sn,
        {
          value: r.value,
          label: /* @__PURE__ */ l.jsx("span", { title: u(r.key), children: r.glyph }),
          "aria-label": u(r.key),
          disabled: t,
          className: "canvas-anchor"
        },
        r.value
      )) })
    }
  );
}
function WP(e, t, n, r) {
  let o = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, p] = g.useState(n);
    return g.useEffect(() => (o = (f, h) => {
      c(f), p(h);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(qP, { value: i, disabled: d, onChange: r });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => o(i, c), destroy: a };
}
function UP(e, t, n, r) {
  const o = r.altKey ? 0.1 : r.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * o;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function KP(e, t, n, r, o) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : o(n.value));
  }, p = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(UP(a, m, r, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", p, c), t.addEventListener("pointercancel", p, c), window.addEventListener("blur", p, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), p());
  }, { ...c, capture: !0 }), p;
}
const ss = (e) => typeof e == "function" ? e() : e, nm = "form, .slot-row";
function GP(e) {
  Ae();
  const t = ss(e.label), n = e.title === void 0 ? void 0 : ss(e.title), r = g.useRef(!1), o = () => {
    xb() && (r.current = !0);
  }, s = g.useRef(null), a = g.useRef(null);
  g.useEffect(() => () => a.current?.(), []);
  const i = g.useRef(e.value), c = (m) => {
    r.current = !1, i.current = m, e.onCommit(m);
  }, d = (m) => {
    if (r.current) {
      if (e.type !== "number" || m.value !== "" || m.closest(nm)) return c(m.value);
      r.current = !1, m.value = i.current;
    }
  }, p = (m) => {
    m.key !== "Escape" || !r.current || m.nativeEvent.isComposing || m.currentTarget.closest(nm) || (r.current = !1, m.currentTarget.value = i.current);
  }, f = (m) => {
    r.current = !0, m.nativeEvent.type === "change" && d(m.currentTarget);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Wr,
      {
        ref: (m) => {
          m && e.onMount?.(m);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((m) => ({ value: m.value, label: ss(m.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (m) => c(m.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      go,
      {
        ref: (m) => {
          m && e.onMount?.(m);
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
        onInput: o,
        onChange: f,
        onBlur: (m) => d(m.currentTarget),
        onKeyDown: (m) => {
          p(m), !(m.key !== "Enter" || !(m.ctrlKey || m.metaKey)) && (m.preventDefault(), d(m.currentTarget));
        }
      }
    );
  const h = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (m) => {
        !s.current || !e.scrub || (a.current?.(), a.current = KP(m.nativeEvent, m.currentTarget, s.current, e.scrub, c));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    tt,
    {
      ref: (m) => {
        s.current = m, m && e.onMount?.(m);
      },
      id: e.id,
      "data-inspector-field": !0,
      label: h,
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
      onInput: o,
      onChange: f,
      onBlur: (m) => d(m.currentTarget),
      onKeyDown: (m) => {
        p(m), m.key === "Enter" && (m.preventDefault(), d(m.currentTarget));
      }
    }
  );
}
function YP(e) {
  Ae();
  const t = ss(e.label), n = e.title === void 0 ? void 0 : ss(e.title), r = /* @__PURE__ */ l.jsx(
    te,
    {
      ref: (o) => {
        o && e.onMount?.(o);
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(Ro, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: r }) : r;
}
let Ff = 0;
function XP(e) {
  Ae();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    zn,
    {
      id: e.id,
      label: ss(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (r) => {
        n(r.currentTarget.checked), e.onChange(r.currentTarget.checked);
      }
    }
  );
}
function la(e, t) {
  return Be(`inspector-checkbox-${++Ff}`, e, /* @__PURE__ */ l.jsx(XP, { ...t }));
}
function Jt(e, t) {
  return Be(`inspector-field-${++Ff}`, e, /* @__PURE__ */ l.jsx(GP, { ...t }));
}
function St(e, t) {
  return Be(`inspector-button-${++Ff}`, e, /* @__PURE__ */ l.jsx(YP, { ...t }));
}
const rm = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function om({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? rm[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? rm.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function JP(e) {
  Ae();
  const [t, n] = g.useState(!1), r = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    cn,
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
        /* @__PURE__ */ l.jsx(cn.Target, { children: /* @__PURE__ */ l.jsx(
          te,
          {
            type: "button",
            size: "compact-xs",
            variant: "subtle",
            disabled: e.disabled,
            "data-picker": e.kind,
            leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-squares-four", "aria-hidden": "true" }),
            onClick: () => n(!t),
            children: r
          }
        ) }),
        /* @__PURE__ */ l.jsx(cn.Dropdown, { "aria-label": r, children: /* @__PURE__ */ l.jsxs(Zn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(dr, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Zm : ia).map((o) => {
            const s = e.kind === "blend" ? u(`blend.${o}`) : u(`effects.${o}`);
            return /* @__PURE__ */ l.jsx(
              Xt,
              {
                component: "button",
                type: "button",
                "data-choice": o,
                withBorder: !0,
                p: 6,
                "aria-pressed": e.kind === "blend" ? o === e.current : void 0,
                style: { cursor: "pointer", borderColor: o === e.current ? "var(--color-accent)" : void 0 },
                onClick: () => {
                  n(!1), o !== e.current && e.choose(o);
                },
                children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(om, { blend: o }) : /* @__PURE__ */ l.jsx(om, { effect: o }),
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
                ] })
              },
              o
            );
          }) })
        ] }) })
      ]
    }
  );
}
let ZP = 0;
function $b(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++ZP}`, n, /* @__PURE__ */ l.jsx(JP, { ...t }));
}
function QP({ state: e, onClose: t }) {
  Ae(), g.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = g.useRef(null);
  return g.useLayoutEffect(() => {
    const r = n.current;
    r && (r.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - r.offsetHeight - 8))}px`, r.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - r.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    Xt,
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
      onKeyDown: (r) => {
        const o = [...r.currentTarget.querySelectorAll('button[role="menuitem"]:not(:disabled)')];
        if (!o.length) return;
        const s = o.indexOf(document.activeElement);
        let a = s;
        if (r.key === "ArrowDown") a = (s + 1 + o.length) % o.length;
        else if (r.key === "ArrowUp") a = (s - 1 + o.length) % o.length;
        else if (r.key === "Home") a = 0;
        else if (r.key === "End") a = o.length - 1;
        else if (r.key === "Escape") {
          r.preventDefault(), r.stopPropagation(), t();
          return;
        } else return;
        r.preventDefault(), o[a]?.focus();
      },
      children: /* @__PURE__ */ l.jsx(me, { gap: 4, children: e.items.map((r, o) => r.kind === "separator" ? /* @__PURE__ */ l.jsx(lc, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ l.jsx(
        te,
        {
          type: "button",
          role: "menuitem",
          className: "context-menu-item",
          variant: "subtle",
          disabled: r.disabled,
          leftSection: /* @__PURE__ */ l.jsx("i", { className: `ph ${r.icon}`, "aria-hidden": "true" }),
          onClick: () => {
            t(), r.run();
          },
          children: u(r.key)
        },
        `${r.key}-${o}`
      )) })
    }
  );
}
function eT(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, r = (a) => {
  };
  function o() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (r = (c) => {
      n = c, i(c);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(QP, { state: a, onClose: () => r({ ...n, open: !1 }) });
  }
  const s = Be("context-menu", e, /* @__PURE__ */ l.jsx(o, {}));
  return {
    open(a, i, c) {
      const d = { open: !0, items: a, x: i, y: c };
      n = d, r(d);
    },
    close() {
      r({ ...n, open: !1 });
    },
    isOpen() {
      return n.open;
    },
    destroy: s
  };
}
const Ir = 200, Db = "assemblash-home-v1";
function tT() {
  try {
    const e = JSON.parse(localStorage.getItem(Db) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function _f(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class nT {
  state = {
    visible: !1,
    ...tT(),
    query: "",
    limit: Ir,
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
    const n = t?.projects.some((r) => Ad(r) === null);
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
        projects: n.projects.filter((r) => r.id !== t),
        unreadable: n.unreadable.filter((r) => r.id !== t)
      }
    });
  }
  setQuery(t) {
    if (this.scrollTop = 0, this.update({ ...t, limit: Ir }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: r } = this.state;
      try {
        localStorage.setItem(Db, JSON.stringify({ sort: n, templatesOnly: r }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Ir }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const r = new AbortController();
    this.request = r, n || this.update({ loading: !0, error: null });
    const { query: o, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !o.trim() && s === "modified" && !a && (i === Ir || t.projects.length < Ir + 1);
    try {
      const d = c ? t : await Wl(o.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: r.signal
      });
      if (r.signal.aborted) return;
      const p = _f(d), f = d.projects.length > i;
      if (p === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = p;
      const h = d.projects.length > 0 ? d.projects.some((m) => Ad(m) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, i), unreadable: d.unreadable },
        more: f,
        legacy: h,
        loading: !1,
        error: null
      });
    } catch (d) {
      r.signal.aborted || this.update({ loading: !1, error: d instanceof Error ? d.message : String(d) });
    } finally {
      this.request === r && (this.request = null);
    }
  }
}
class Ob {
  constructor(t, n) {
    this.ready = n, this.observer = new IntersectionObserver((r) => {
      for (const o of r) {
        const s = this.cards.get(o.target);
        s && (s.visible = o.isIntersecting && o.intersectionRatio > 0, !s.visible && !(this.ready && s.url) && this.release(s));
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
  watch(t, n, r) {
    const o = { id: n, image: t, source: r, visible: !1 };
    return this.cards.set(t, o), this.observer.observe(t), () => this.unwatch(o);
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
        const r = ol(t.source, n.signal).then((o) => {
          if (n.signal.aborted || this.paused.has(t.id)) {
            URL.revokeObjectURL(o);
            return;
          }
          t.url = o, t.image.src = o;
        }).catch(() => {
          n.signal.aborted || (t.failed = !0);
        }).finally(() => {
          this.pending.delete(t), t.request = void 0, this.pump();
        });
        if (this.pending.set(t, r), this.pending.size >= 2) break;
      }
  }
  /** Let reads in progress finish before a rename or a deletion. */
  async pause(t) {
    this.paused.add(t);
    for (const [n, r] of this.pending)
      n.id === t && await r;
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
const ct = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function rT(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function oT({ host: e, first: t }) {
  Ae();
  const { agents: n, update: r, fontCount: o, defaultPack: s } = h0(), a = (i) => i === null ? u("home.unavailable") : le(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(o) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: rT(r) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: ct("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      o === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: u("fonts.noneInstalled") }),
        /* @__PURE__ */ l.jsx(
          te,
          {
            id: "home-install-default",
            type: "button",
            variant: "default",
            disabled: s.disabled,
            leftSection: ct("download-simple"),
            onClick: () => {
              s.install();
            },
            children: s.installing ? u("fonts.installingDefault") : u("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: u("home.manageFonts") })
    ] })
  ] });
}
function sT({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: Z1.map(({ id: t, preset: n, label: r }) => /* @__PURE__ */ l.jsxs(
      Gn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : ct("sliders-horizontal") }),
          /* @__PURE__ */ l.jsxs("span", { children: [
            /* @__PURE__ */ l.jsx("strong", { children: u(r) }),
            /* @__PURE__ */ l.jsx("small", { children: n ? `${n.width} × ${n.height} px` : u("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const aT = g.memo(function({ project: t, host: n, thumbnails: r, date: o, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: p, version: f, documentId: h } = t, m = t.name || a, v = p == null ? null : new Date(p), b = s && m !== a ? `${m} (${a})` : m, x = g.useRef(null), [w, E] = g.useState(!1), [j, S] = g.useState(!1);
  g.useEffect(() => {
    w && S(!0);
  }, [w]);
  const [C, I] = g.useState(!1), A = u("home.actions", { name: b }), P = Ad(t);
  g.useLayoutEffect(() => {
    if (x.current && P) return r.watch(x.current, a, P);
  }, [r, P, a, h, f, p, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), B = () => n.open(a), O = () => n.remove(a, t.name ?? null), F = /* @__PURE__ */ l.jsx(
    An,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: A,
      "aria-label": A,
      "aria-haspopup": "menu",
      autoFocus: w,
      "aria-expanded": w ? void 0 : !1,
      onClick: w ? void 0 : () => E(!0),
      onKeyDown: (D) => {
        D.key === "ArrowDown" && !j && (D.preventDefault(), D.currentTarget.click());
      },
      children: ct("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (D) => I(D.pointerType === "mouse"),
      onPointerLeave: () => I(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Gn, { type: "button", className: "home-open", title: b, "aria-label": u("home.open", { name: b }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            ct("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: b }),
            /* @__PURE__ */ l.jsxs("span", { className: "home-meta", children: [
              i !== void 0 && c !== void 0 && /* @__PURE__ */ l.jsxs("span", { children: [
                le(i),
                " × ",
                le(c),
                " px"
              ] }),
              /* @__PURE__ */ l.jsx("span", { children: Fe("projects.layerCount", d) })
            ] }),
            v && Number.isFinite(v.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: v.toISOString(), children: o.format(v) })
          ] })
        ] }),
        C && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(An.Group, { "aria-label": A, children: [
          ["open", "folder-open", u("projects.openLabel"), B],
          ["duplicate", "copy", u("home.duplicate"), $],
          ["export", "export", u("export.openButton"), R],
          ["delete", "trash", u("common.delete"), O]
        ].map(([D, q, _, M]) => /* @__PURE__ */ l.jsx(
          An,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: _,
            "aria-label": _,
            variant: "default",
            size: 32,
            onClick: M,
            children: ct(q)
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
            onClick: $,
            leftSection: ct("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(tr, { position: "bottom-end", shadow: "md", opened: j, onChange: S, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(tr.Target, { children: F }),
          /* @__PURE__ */ l.jsxs(tr.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "open", leftSection: ct("folder-open"), onClick: B, children: u("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "duplicate", leftSection: ct("copy"), onClick: $, children: u("home.duplicate") }),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "rename", leftSection: ct("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "export", leftSection: ct("export"), onClick: R, children: u("export.openButton") }),
            /* @__PURE__ */ l.jsx(tr.Divider, {}),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "delete", leftSection: ct("trash"), color: "red", onClick: O, children: u("common.delete") })
          ] })
        ] }) : F })
      ]
    }
  );
});
function iT({ model: e, host: t, thumbnails: n, root: r }) {
  Ae();
  const o = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: p, loading: f, error: h, legacy: m } = o, v = g.useRef(!0), b = Hr(), x = g.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), w = g.useMemo(() => {
    const C = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const P = A.name || A.id;
      C.has(P) && I.add(P), C.add(P);
    }
    return I;
  }, [d]);
  if (g.useLayoutEffect(() => {
    if (!s) return;
    v.current || (r.scrollTop = e.scrollTop), v.current = !1;
    const C = () => {
      e.scrollTop = r.scrollTop;
    };
    return r.addEventListener("scroll", C), () => r.removeEventListener("scroll", C);
  }, [s, e, r, a, i, c]), !s) return null;
  const E = !!a.trim() || c, j = d !== null && !d.projects.length && !d.unreadable.length && !h && (E || !f), S = j && !E;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": S || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: S ? u("home.welcome") : u("home.title") }),
        S && /* @__PURE__ */ l.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(sN, {}),
        /* @__PURE__ */ l.jsx(
          te,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: ct("plus"),
            onClick: () => t.create(null),
            children: u("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(sT, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": f, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ l.jsx(
            tt,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: ct("magnifying-glass"),
              placeholder: u("home.search"),
              "aria-label": u("home.search"),
              value: a,
              onChange: (C) => e.setQuery({ query: C.currentTarget.value })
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
                leftSection: ct(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Wr,
              {
                id: "home-sort",
                "aria-label": u("home.sort"),
                value: i,
                data: [{ value: "modified", label: u("home.modified") }, { value: "name", label: u("home.name") }],
                onChange: (C) => e.setQuery({ sort: C.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        f && !j && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: u("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        j && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          ct(E ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: E ? u("home.noResults") : u("home.empty") }),
          E && /* @__PURE__ */ l.jsx(
            te,
            {
              id: "home-clear",
              type: "button",
              variant: "default",
              onClick: () => e.setQuery({ query: "", templatesOnly: !1 }),
              children: u("home.clear")
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
          d?.unreadable.map(({ id: C, reason: I }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": C, "aria-disabled": "true", children: [
            ct("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: C }),
            /* @__PURE__ */ l.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: I })
          ] }, C)),
          d?.projects.map((C) => /* @__PURE__ */ l.jsx(
            aT,
            {
              project: C,
              disambiguate: w.has(C.name || C.id),
              host: t,
              thumbnails: n,
              date: x
            },
            C.id
          ))
        ] }),
        p && /* @__PURE__ */ l.jsx(
          te,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: f,
            onClick: () => e.showMore(),
            children: u("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(oT, { host: t, first: S })
    ] })
  ] });
}
function lT(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(iT, { ...e }));
}
function sm(e, t, n) {
  let r = -1, o = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (r < 0 && (r = s.index), o = s.index);
  }
  return r < 0 ? null : { first: r, last: o };
}
function cT(e, t) {
  if (!e.length) return null;
  const n = t.y, r = t.y + t.height, o = sm(e, n, r), s = (f) => {
    const h = e[f];
    return h.x >= t.x + t.width || h.x + h.width <= t.x;
  };
  let a = o;
  if (o) {
    let { first: f, last: h } = o;
    for (; f <= h && s(f); ) f += 1;
    for (; h > f && s(h); ) h -= 1;
    a = f <= h ? { first: f, last: h } : null;
  }
  const i = e.length - 1, c = e.findIndex((f) => f.y >= r), d = o ? { first: Math.max(0, o.first - 1), last: Math.min(i, o.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, p = sm(e, n - t.height, r + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, p.first), last: Math.max(d.last, p.last) }
  };
}
function zb(e, t, n) {
  const r = Math.max(t.x, n.x), o = Math.max(t.y, n.y), s = Math.min(t.x + t.width, n.x + n.width), a = Math.min(t.y + t.height, n.y + n.height);
  if (s <= r || a <= o) return null;
  const i = e.width / t.width, c = e.height / t.height;
  return {
    x: (r - t.x) * i,
    y: (o - t.y) * c,
    width: (s - r) * i,
    height: (a - o) * c
  };
}
function dT(e) {
  const { view: t, window: n, density: r } = e, o = e.zoom * r, s = t.y + t.height / 2, a = ({ slot: p }) => Math.max(0, p.y - s, s - p.y - p.height), i = (p, f) => f !== null && p.index >= f.first && p.index <= f.last, c = [...e.pages].sort((p, f) => a(p) - a(f) || p.slot.index - f.slot.index), d = [[], [], [], []];
  for (const p of c) {
    const { slot: f, shown: h } = p, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const v = Vy(p, o), b = { pageId: p.pageId, scale: v, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(b);
      continue;
    }
    if (!m) {
      (!x || h.scale !== v) && d[3].push(b);
      continue;
    }
    if (x || d[0].push(b), e.regions && Hy(v, o)) {
      const w = zb(p, f, t), E = w && Wy(p, w, o, Math.round(e.margin * r));
      w && E && !h.sharp(E, w) && d[1].push({ pageId: p.pageId, scale: E.scale, region: E, idle: !1 });
    }
    x && h.scale !== v && d[h.scale < v ? 1 : 2].push(b);
  }
  return d.flat();
}
const uT = 2;
class fT {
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
    if (this.waiting = t.filter((r) => !this.running.has(r.key)), !n) {
      const r = new Set(t.map((o) => o.key));
      for (const o of this.running.values()) r.has(o.key) || this.cancel(o);
    }
    this.pump();
  }
  /** Starts what can start. Call it when `quiet` can have changed. */
  pump() {
    for (; this.waiting.length > 0; ) {
      const t = this.waiting[0];
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= uT) break;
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
    const n = new AbortController(), r = { key: t.key, idle: t.idle, controller: n, done: Promise.resolve() };
    this.running.set(t.key, r);
    let o;
    try {
      o = t.run(n.signal);
    } catch (s) {
      o = Promise.reject(s);
    }
    r.done = o.catch(() => {
    }).then(() => {
      this.running.get(t.key) === r && (this.running.delete(t.key), this.pump());
    });
  }
}
const wa = [500, 1e3, 2e3, 4e3, 8e3], pT = 100;
class hT {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, r, o) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: r + (wa[s - 1] ?? 0), final: o });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= pT) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > wa.length ? null : n.at : 0;
  }
  /** The page came into view: its failed requests can be sent now. A refused one stays refused. */
  seen(t) {
    for (const [n, r] of this.failures) r.page === t && !r.final && this.failures.delete(n);
  }
  /** Forgets the records of each page that `matches`: its content changed, or it is gone. */
  forget(t) {
    for (const [n, r] of this.failures) t(r.page) && this.failures.delete(n);
  }
  clear() {
    this.failures.clear();
  }
  get size() {
    return this.failures.size;
  }
}
const mT = 64 * 1024 * 1024;
class gT {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? mT, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
  note(t, { version: n, revision: r }, o = !1) {
    const s = this.pages.get(t);
    if (s && (r === void 0 ? !s.named && s.version === n && !o : s.current === r)) return s.current;
    const i = r ?? this.newName();
    return this.pages.set(t, { version: n, named: r !== void 0, current: i, known: [i] }), this.drop((c) => c.page === t && c.content !== i), i;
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
    for (const [n, r] of this.pages)
      r.named || !t(n) || (r.current = this.newName(), r.known = [...r.known, r.current].slice(-8));
  }
  /**
   * The content that an answer shows, or null when it is of no use any more.
   *
   * `asked` is the content of the page when the request was sent, `said` the
   * revision that came with the answer. The page can change between the two.
   * The answer is then newer than the page list: it can show, under its own
   * name, and it is current when the page list has that name.
   */
  answered(t, n, r) {
    const o = this.pages.get(t);
    if (!o) return null;
    const s = r ?? n;
    return o.known.includes(s) ? s : r === null || o.current !== n ? null : (o.known.push(s), s);
  }
  /** Keeps an image, unless its page certainly has other content now. Returns its URL, or null. */
  put(t, n, r, o) {
    if (!this.usable(t, n)) return null;
    const s = `${t}
${r}`, a = this.entries.get(s);
    if (a && this.rank(t, a.content) > this.rank(t, n)) return null;
    a && this.remove(s, a);
    const i = { page: t, content: n, scale: r, url: this.createUrl(o), bytes: o.size, image: null };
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
    let r = null;
    for (const o of this.entries.values()) {
      if (o.page !== t) continue;
      const s = r ? this.rank(t, o.content) - this.rank(t, r.content) : 1;
      if (!r || s > 0) r = o;
      else {
        if (s < 0) continue;
        (r.scale < n ? o.scale > r.scale : o.scale >= n && o.scale < r.scale) && (r = o);
      }
    }
    if (r) {
      const o = `${r.page}
${r.scale}`;
      this.entries.delete(o), this.entries.set(o, r);
    }
    return r;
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
    for (const [n, r] of [...this.entries]) t(r) && this.remove(n, r);
  }
  remove(t, n) {
    this.entries.delete(t), this.total -= n.bytes, this.revokeUrl(n.url);
  }
}
const vT = 132, yT = 96;
function Si(e, t, n, r) {
  const o = document.createElement("button");
  o.type = "button", o.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), o.append(s), r && o.append(r), o.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), o;
}
function Ys(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function ki(e, t, n, r, o) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, r !== void 0 && (e.style.width = `${r}px`), o !== void 0 && (e.style.height = `${o}px`);
}
class Rn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new fT({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Si("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new gT();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new hT();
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
    const r = new Map(t.stack.slots.map((i) => [i.pageId, i]));
    for (const i of [...this.mounted.values()]) {
      const c = r.get(i.pageId);
      !c || i.ghost === null != (i.pageId === t.active) || i.name === null != (t.stack.slots.length === 1) || i.insert === null != (c.index === t.stack.slots.length - 1) ? this.unmount(i) : this.position(i, c);
    }
    Ys(this.add, this.host.text("addTitle", 0));
    const o = this.host.text("add", 0);
    this.add.lastChild.textContent !== o && (this.add.lastChild.textContent = o);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    ki(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, r, o) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = Rn.key(t, i.pageId);
      if (s.add(c), i.pageId === r && i.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, i) !== d && this.retries.forget((p) => p === c);
    }
    if (!o) return;
    const a = (i) => i.startsWith(`${t}
`) && !s.has(i);
    this.store.forget(a), this.retries.forget(a);
  }
  /** Shows the pages for one position of the view, and asks for the pixels they need. */
  look(t) {
    const n = this.layoutNow;
    if (!n) return;
    this.viewNow = t;
    const { slots: r } = n.stack;
    if (r.length === 1 && this.mounted.has(r[0].pageId) && this.add.parentElement === this.root) {
      this.drawState();
      return;
    }
    const o = cT(r, t.rect);
    if (!o) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const c of r) {
      const d = this.mounted.get(c.pageId);
      (c.index >= o.mounted.first && c.index <= o.mounted.last || d && s !== null && this.nodes(d).some((f) => f.contains(s))) && a.add(c.pageId);
    }
    let i = this.add.parentElement !== this.root;
    for (const c of [...this.mounted.values()])
      a.has(c.pageId) || this.unmount(c);
    for (const c of r)
      !a.has(c.pageId) || this.mounted.has(c.pageId) || (this.mount(c, n), i = !0);
    for (const c of this.mounted.values()) {
      const d = o.visible !== null && c.slot.index >= o.visible.first && c.slot.index <= o.visible.last;
      d && !c.inView && this.retries.seen(Rn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, o);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, r) {
    const o = Rn.key(t, n), s = this.store.best(o, r), a = this.store.content(o);
    return s && a !== null && this.store.rank(o, s.content) >= this.store.rank(o, a) ? { url: s.url, scale: s.scale } : null;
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
    const n = (r) => r.startsWith(`${t}
`);
    this.store.forget(n), this.retries.forget(n);
  }
  // --- elements ---------------------------------------------------------------
  nodes(t) {
    return [t.name, this.hasActions(t) ? t.actions : null, t.insert, t.ghost].filter((n) => n !== null);
  }
  /** A page too narrow for its label and its buttons shows the label only. */
  hasActions(t) {
    return t.name === null || t.slot.width >= vT;
  }
  mount(t, n) {
    const { pageId: r } = t, o = () => this.mounted.get(r)?.slot.index ?? t.index, s = n.stack.slots.length, a = r === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Si("page-duplicate", "ph-copy", () => this.host.duplicate(r)), p = Si("page-add-after", "ph-plus", () => this.host.addAt(o() + 1));
    c.append(d, p);
    const f = t.index < s - 1 ? Si("page-insert", "ph-plus", () => this.host.addAt(o() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = r, h.addEventListener("click", (v) => {
      v.stopPropagation(), this.host.show(r);
    }));
    const m = { pageId: r, name: i, actions: c, duplicate: d, addAfter: p, insert: f, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(r, m), this.position(m, t);
  }
  position(t, n) {
    const r = this.layoutNow, o = n.y - 34 - (n.pageId === r.active ? r.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), ki(t.name, n.x, o);
    }
    this.hasActions(t) || t.actions.remove(), Ys(t.duplicate, this.host.text("duplicate", s)), Ys(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${o}px`, t.actions.style.right = `${r.width - n.x - n.width}px`, t.insert && (Ys(t.insert, this.host.text("insert", s)), ki(t.insert, r.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Ys(t.ghost, this.host.text("show", s)), ki(t.ghost, n.x, n.y, n.width, n.height));
  }
  unmount(t) {
    this.dropRegion(t), t.base = null, t.loading = null;
    for (const n of this.nodes(t)) n.remove();
    this.mounted.delete(t.pageId);
  }
  /** Puts the elements in page order. An element in its place does not move, so it keeps the focus. */
  order() {
    const t = [...this.mounted.values()].sort((r, o) => r.slot.index - o.slot.index);
    let n = this.root.firstChild;
    for (const r of [...t.flatMap((o) => this.nodes(o)), this.add])
      r === n ? n = n.nextSibling : this.root.insertBefore(r, n);
  }
  // --- pixels -----------------------------------------------------------------
  request(t, n, r) {
    const { project: o } = t, s = [], a = new Map(t.pages.map((p) => [p.pageId, p]));
    for (const p of this.mounted.values()) {
      const f = a.get(p.pageId);
      if (!p.ghost || !f) continue;
      const h = Rn.key(o, p.pageId);
      this.showStored(p, h, n);
      const m = this.store.content(h), v = (b) => b !== null && b.content === m;
      s.push({
        pageId: p.pageId,
        width: f.width,
        height: f.height,
        slot: p.slot,
        shown: {
          scale: p.base?.scale ?? null,
          current: v(p.base),
          sharp: (b, x) => v(p.region) && Math.abs(p.region.scale - b.scale) <= b.scale * 1e-9 && Uy(p.region.region, x, f, 0.5 / b.scale)
        }
      }), p.region && !n.moving && !zb(f, p.slot, n.rect) && this.dropRegion(p);
    }
    const i = dT({
      pages: s,
      window: r,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: yT
    }), c = [], d = Date.now();
    for (const p of i) {
      const f = a.get(p.pageId), h = Rn.key(o, p.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: v, scale: b } = p, x = [h, m, b, ...v ? [v.x, v.y, v.w, v.h] : []].join(`
`), w = this.retries.next(x);
      if (w !== null) {
        if (w > d) {
          this.lookAgain(w);
          continue;
        }
        c.push({
          key: x,
          idle: p.idle,
          run: async (E) => {
            let j;
            try {
              j = await this.host.fetch(o, f, b, v, E);
            } catch (C) {
              if (E.aborted) return;
              const I = this.retries.failed(x, h, Date.now(), this.host.refused(C));
              I !== null && this.lookAgain(I);
              return;
            }
            if (E.aborted) return;
            const S = this.store.answered(h, m, j.revision);
            j.revision !== null && S !== null && S !== this.store.content(h) && this.host.outdated(o), S !== null && (v ? await this.showRegion(p.pageId, h, S, v, j.blob, E) : this.store.put(h, S, b, j.blob) !== null && this.arrived(p.pageId, h));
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
    const r = this.mounted.get(t);
    r?.ghost && this.viewNow && this.layoutNow && n === Rn.key(this.layoutNow.project, t) && this.showStored(r, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, r) {
    if (!this.layoutNow.pages.find((f) => f.pageId === t.pageId) || !t.ghost) return;
    const s = r.zoom * r.density, a = this.store.best(n, Math.min(1, s));
    if (!a) return;
    const i = t.base;
    if (i && (i.content === a.content ? i.scale === a.scale : this.store.rank(n, i.content) > this.store.rank(n, a.content)) || i && i.content === a.content && r.moving && i.scale > a.scale || t.loading === a.url) return;
    t.loading = a.url;
    const c = a.image ?? document.createElement("img");
    a.image || (c.alt = "", c.draggable = !1, c.decoding = "async", c.src = a.url, a.image = c);
    const d = { image: c, content: a.content, scale: a.scale }, p = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(c), this.matchRegion(t);
    };
    if (!i || c.complete) {
      p();
      return;
    }
    c.decode().then(() => !0, () => !1).then((f) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (f ? p() : t.loading = null);
    });
  }
  async showRegion(t, n, r, o, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), p = this.mounted.get(t), f = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !p?.ghost || !f || !this.store.usable(n, r)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${o.x / f.width * 100}%`, c.style.top = `${o.y / f.height * 100}%`, c.style.width = `${o.w / f.width * 100}%`, c.style.height = `${o.h / f.height * 100}%`, c.dataset.scale = String(o.scale), this.dropRegion(p), p.region = { image: c, content: r, scale: o.scale, region: o, url: i }, p.ghost.append(c), this.matchRegion(p);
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
const bT = {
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
}, wT = {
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
function xT({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const r = `section-${e}`, [o, s] = g.useState(() => {
    const c = Qs(r);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = bT[e], i = a ? u(a) : e;
  return /* @__PURE__ */ l.jsx(
    ze,
    {
      value: o,
      onChange: (c) => {
        s(c), Is(r, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(ze.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${wT[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let jT = 0;
function ST(e, t, n) {
  const r = document.createElement("div");
  r.className = "dock-section-host", e.append(r);
  const o = document.createElement("div");
  o.className = "dock-section-body";
  const s = `inspector-section-${++jT}`, a = Be(
    s,
    r,
    /* @__PURE__ */ l.jsx(xT, { title: t, initiallyOpen: n, bodyElement: o })
  );
  return {
    body: o,
    destroy() {
      a(), r.remove();
    }
  };
}
const kT = Fl().catch((e) => ({ error: e })), CT = Qm().catch(() => null), ET = m0();
function Bf(e) {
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
let y = Bf(null);
function Vf(e) {
  return {
    state: Bf(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new UN(), Et = new J1();
tP(() => Et.writing);
const vo = /* @__PURE__ */ new Map(), ur = [];
let uu = 0;
Et.onSettled = (e) => {
  !e.ok && !e.superseded && uu++, ur.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), ur.length > 50 && ur.shift(), Vb();
};
function fu(e, t) {
  j0(e, t);
}
let pu = !1, xa = !1, Fb = 0, _b = 0;
function Bb() {
  xa = !0, _b = Fb;
}
let Ci = null;
Et.onActiveChange = (e, t) => {
  e && !pu && (xa = !1, t || (Ci = Ld() === "error" ? $d() : null)), pu = e, !t && (e ? (xa || g0("info"), fu("ph-circle-notch", "save.working")) : Ld() !== "error" && (Ci !== null && $d() === Ci && ve(""), Ci = null, fu("ph-check-circle", "save.allChangesSaved")));
};
function NT() {
  for (let e = ur.length - 1; e >= 0; e--) {
    const t = ur[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Vb();
}
const PT = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = ur;
function Vb() {
  if (!PT) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = ur[ur.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Et.size}, records ${ur.length}` : "no interactions yet";
}
const Hf = "#3366cc";
function TT(e) {
  return typeof e == "string" ? e : null;
}
const Hb = "#111111", qb = 2, RT = ["rect", "ellipse"];
function IT(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function am(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function im(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, r = n.x, o = n.y, s = n.width, a = n.height;
    if (typeof r == "number" && typeof o == "number" && typeof s == "number" && typeof a == "number")
      return { x: r, y: o, width: s, height: a };
  }
  return null;
}
function MT(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let on = null, qf = 0, Lt = null, io = [], $n = null, ja = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function lm(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const mt = $N(), lo = vP(Z("command-palette-root"));
let Sa = "", Mn = null, ys = "layers", Wo = null;
const AT = CP(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: Sa,
  history: Mn,
  dock: ys
}, {
  setQuery(e) {
    Sa = e, Wt();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], Wt(), gt(), it(), window.matchMedia("(max-width: 720px)").matches && Gf()?.type !== "text" && Qn(!1);
  },
  toggleVisibility(e) {
    const t = y.document && Oe(Ne(y.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && Oe(Ne(y.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    br("rename", [e]);
  },
  rename(e, t) {
    wr(en.get("rename") ?? null, () => {
      be("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = y.document;
    Wo = e && br("drag", Oe(Ne(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Wo && bn.delete(Wo), Wo = null;
  },
  reorder(e, t, n) {
    const r = Wo;
    if (Wo = null, !r) return;
    bn.delete(r);
    const o = { ...r, ids: [e, t], seen: new Map([e, t].map((f) => [f, r.seen.get(f) ?? ""])), checked: null }, s = n.at === "in" && n.parent === t, a = { op: "reorder", id: e, to: n }, i = (f) => {
      const h = Oe(Ne(f));
      return (m) => h.find(({ layer: v }) => v.id === m);
    }, c = (f) => {
      const h = i(f);
      let m = h(t);
      if (!m || !h(e)) return !0;
      for (; m && m.layer.id !== e; ) m = h(m.parent);
      return !!m;
    };
    let d = !1;
    const p = (f) => {
      if (c(f)) {
        if (d) return a;
        throw new ke("versionConflict", "edit not made", null);
      }
      const h = i(f), m = s ? t : h(t)?.parent ?? null, v = m === null ? null : h(m)?.layer, b = v ? v.type === "group" ? v.children ?? [] : [] : Ne(f), x = b.filter(({ id: E }) => E !== e), w = s ? x.length : x.findIndex(({ id: E }) => E === t) + 1;
      return b[w]?.id === e ? null : s ? a : { op: "reorder", id: e, to: m === null ? { at: "root", index: w } : { at: "in", parent: m, index: w } };
    };
    wr(o, () => {
      d = y.document !== null && c(y.document), !(!yn.size && y.document && !p(y.document)) && be("reorder layer", p);
    });
  },
  presses: {
    down: (e) => bs.down(e),
    click: (e) => bs.click(e)
  },
  undo() {
    k.undo.click();
  },
  redo() {
    k.redo.click();
  },
  showDock(e) {
    Zr(e);
  },
  contextMenu(e, t, n) {
    gt(), it(), Ma(t, n);
  }
});
function Wb() {
  return k.canvas.dataset.view !== "moving" && k.canvas.dataset.view !== "loading" && !y.drag && !Lt && !y.editingText && !k.overlay.querySelector(".selection-marquee");
}
Y0(Wb);
X0(() => Et.active);
const Zt = eT(Z("context-menu-root")), k = {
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
}, bs = P1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  vR,
  () => {
    Ic(), Wt();
  }
), xl = N1(Z("selection-tools-root"), k.stageViewport, zs, bs);
v0(
  k.statusChromeRoot,
  (e) => {
    ew(e);
  },
  (e) => {
    eg(Zb, e), sg(null);
  }
);
y0(Z("agents-indicator-root"));
const Jr = XN({
  openProject: (e) => Ol(e),
  search: () => {
    He("search", async () => {
      await Vc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    fn(), He("open page set", () => zR(e), "read");
  },
  openChanged: (e) => {
    const t = k.projectMenu.parentElement, n = k.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), k.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && k.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
k.projectAdd.addEventListener("click", () => Jr.setOpen());
k.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !k.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Jr.setOpen(!1), k.projectAdd.focus());
});
k.projectMenu.addEventListener("focusout", (e) => {
  if (!k.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || k.projectMenu.contains(t) || k.projectAdd.contains(t) || Jr.setOpen(!1);
});
const LT = iN(), ar = kN(), Ub = TN(), Wf = jN({
  target() {
    if (ar.isOpen()) return null;
    const e = lt();
    return e && { target: e, page: cw(e) };
  },
  apply: Jf,
  waits(e) {
    jt?.form.isConnected && jt.keep();
    const t = de.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: k.canvas
});
function Ya(e, t, n, r) {
  LT.request(e, t, n, r);
}
function ve(e, t = "info") {
  b0(e, t);
}
const Lr = { families: [], faces: [] };
let Wi = null;
const Pr = /* @__PURE__ */ new Map();
let cm = "";
async function He(e, t, n = "write", r) {
  await Et.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: r,
    run: async () => {
      const o = lt();
      try {
        await t();
      } catch (s) {
        const a = s instanceof $a;
        throw o && Ue(o) && (a || s instanceof ke && s.code === "versionConflict") && await Rt().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (o) => qt(e, o)
  });
}
function lt() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function Ue(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function at(e) {
  const t = st.get(e.project);
  return t ? D0(t, e.document) : Yr(e.project) === e.document ? e.document : null;
}
function Kb(e) {
  if (y.project !== e) throw new ke("editNotSent", "edit not sent", null);
}
function $T(e) {
  if (Kb(e.project), y.document && Ue(e)) return y.document;
  throw new ke("editNotSentPage", "edit not sent", null);
}
function yo(e, t, n = lt(), r) {
  return n ? ti(e, Cs(n, []), t, { done: r }) : Promise.resolve(!1);
}
const DT = {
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
function $s(e) {
  const t = kc(e);
  if (t) return t;
  const n = DT[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Gb(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function qt(e, t) {
  Bb(), fu("ph-warning-circle", "save.needsAttention"), ve(Yb(t), "error");
}
class Uf extends Error {
}
function Yb(e) {
  return e instanceof Uf ? e.message : e instanceof ke ? $s(e) : e instanceof fp ? u("fonts.noneInstalled") : e instanceof Ou ? hl(e) : e instanceof $a ? Gb(e) : u("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const vr = eP({
  project: () => y.project,
  document: () => y.document,
  say: ve,
  guard: Mo,
  refresh: () => Rt()
}), Dn = new nT(), ca = new Ob(k.canvasEmpty), ws = X1({
  project: () => y.project,
  document: () => y.document,
  say: ve,
  guard: He,
  refresh: () => Rt(),
  fontsChanged: (e) => {
    S0(e.families.length);
    const t = JSON.stringify(e);
    Wi !== null && Wi !== t && (ca.invalidate(), fo.invalidate()), Wi = t, Lr.families = [...e.families], Lr.faces = [...e.faces], it();
  }
}, Z("fonts-mantine-mount")), OT = ws.reload().catch(() => {
  Wi = "";
}), Wn = w1({
  project: () => y.project,
  document: () => y.document,
  pageSet: () => {
    const e = de.active?.group;
    return e ? { set: e.set, count: e.count } : null;
  },
  say: ve,
  // An export writes a file and does not change the project.
  guard: (e, t) => He(e, t, "read"),
  async settled() {
    await Et.outcome("review", async () => {
    }, { background: !0, reads: !0 });
  },
  show: sI
}), Xb = eN({
  create: async (e, t, n, r) => {
    let o = !1;
    return await He("create", async () => {
      hp() && (await E0(e, t, n, r, e), o = !0, await px(e) && ve(u("projects.created", { id: e })));
    }), o;
  }
}), hu = CE({ say: ve });
lT({
  root: k.canvasEmpty,
  model: Dn,
  thumbnails: ca,
  host: {
    create: (e) => Xb.open(e),
    open: Ol,
    duplicate: mp,
    rename: mx,
    remove: gx,
    export: (e) => {
      He("export project", async () => {
        await ai(e), de.active?.id === e && y.project === e && y.document && Wn.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => ko(), "read");
    },
    agents: () => {
      hu.open();
    },
    copyConfig: () => {
      hu.copyConfig();
    }
  }
});
k.agents.addEventListener("click", () => {
  mt.isOpen() && mt.close();
}, { capture: !0 });
const Jb = "assemblash-follow-v1";
function ka() {
  return rg(Jb) !== "off";
}
function zT(e = "settings-agents") {
  k.settingFollow.checked = ka();
  const t = Hr(), n = t === "pseudo" ? "en" : t;
  k.settingLanguage.value = n, mt.open(e, { follow: ka(), language: n });
}
k.settings.addEventListener("click", () => zT());
k.settingLanguage.value = Hr();
k.settingLanguage.addEventListener("change", () => {
  zj(k.settingLanguage.value);
});
Lj(() => {
  Do();
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, r = u(n, { effect: t.dataset.effectType ?? "" });
    t.title = r;
    const o = t.querySelector(".sr-only");
    o && (o.textContent = r);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = u(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? u("canvas.noColor", { label: n }) : u("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", u("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = u("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = k.canvasImage.dataset.previewName;
  e && (k.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (k.version.textContent = le(Re(y.document)), Vu(
    `${le(Math.round(y.document.canvas.width))} × ${le(Math.round(y.document.canvas.height))}`
  ), Ps());
});
k.settingFollow.addEventListener("change", () => {
  eg(Jb, k.settingFollow.checked ? "on" : "off"), k.settingFollow.checked && cr(!0);
});
k.settingsFontsOpen.addEventListener("click", () => {
  mt.close(), He("fonts", () => ko(!0), "read");
});
const Zb = "assemblash-update-banner-v1";
async function Qb() {
  let e;
  try {
    e = await Xm();
  } catch {
    return;
  }
  Kf(e);
}
function Kf(e) {
  qn.status(e), T0(e), k.settingUpdateCheck.checked = e.consent === "notify", R0(e.consent === null);
  const t = rg(Zb), n = e.newer && !!e.latest && t !== e.latest;
  sg(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function ew(e) {
  try {
    const t = await k0(e);
    Kf(t), ve(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    qt(u("updates.saveChoiceFailed"), t), Qb();
  }
}
k.settingUpdateCheck.addEventListener("change", () => {
  ew(k.settingUpdateCheck.checked ? "notify" : "off");
});
k.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && mt.close();
});
function On() {
  return Br?.ids ?? y.selection;
}
function Gf() {
  if (!y.document || On().length !== 1) return null;
  const e = On()[0];
  return Oe(Ne(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function kt() {
  if (!y.document) return [];
  const e = new Set(On());
  return Oe(Ne(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function xs(e, t = !1) {
  const n = rl(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const r = Oe(Ne(y.document));
  let o = r.find((s) => s.layer.id === e.id)?.parent;
  for (; o; ) {
    const s = r.find((i) => i.layer.id === o);
    if (!s) break;
    const a = rl(s.layer);
    if (a) return a;
    o = s.parent;
  }
  return null;
}
function Tt(e) {
  return xs(e) === null;
}
function mu() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = Oe(Ne(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const r = e.find((s) => s.layer.id === n);
    if (!r || !Tt(r.layer) || !np(e, r.parent) || r.layer.transform.width <= 0 || r.layer.transform.height <= 0) return !1;
    let o = r.parent;
    for (; o; ) {
      if (t.has(o)) return !1;
      o = e.find((s) => s.layer.id === o)?.parent ?? null;
    }
    return !0;
  });
}
function FT(e, t) {
  let n = 0, r = { x: 0, y: 0 }, o = -1;
  const s = (c) => {
    c.pointerId === o && Math.hypot(c.clientX - r.x, c.clientY - r.y) > 8 && i();
  }, a = (c) => {
    c.pointerId === o && i();
  }, i = () => {
    window.clearTimeout(n), n = 0, window.removeEventListener("pointermove", s, !0), window.removeEventListener("pointerup", a, !0), window.removeEventListener("pointercancel", a, !0);
  };
  e.addEventListener("pointerdown", (c) => {
    c.pointerType !== "touch" && c.pointerType !== "pen" || (i(), o = c.pointerId, r = { x: c.clientX, y: c.clientY }, window.addEventListener("pointermove", s, !0), window.addEventListener("pointerup", a, !0), window.addEventListener("pointercancel", a, !0), n = window.setTimeout(() => {
      i(), Ma(r.x, r.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let dm = null, gu;
const tw = "assemblash-pan-hint-v1";
function _T() {
  try {
    return window.sessionStorage.getItem(tw) !== null;
  } catch {
    return !1;
  }
}
function BT() {
  window.clearTimeout(gu), k.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(tw, "panned");
  } catch {
  }
}
function VT() {
  !y.project || dm === y.project || _T() || (dm = y.project, k.canvasHints.hidden = !1, window.clearTimeout(gu), gu = window.setTimeout(() => {
    k.canvasHints.hidden = !0;
  }, 5e3));
}
let Ui = 0;
async function Rt(e = null, t = !1) {
  const n = y.project;
  if (!n) return;
  const r = ++Ui, o = await Nc(n, e);
  if (r !== Ui || y.project !== n) return;
  const s = await (t ? Fa : Uu)(n, o);
  r !== Ui || y.project !== n || qT(n, s);
}
const st = /* @__PURE__ */ new Map(), Qt = /* @__PURE__ */ new Map();
J0({
  wrote(e, t) {
    Qt.get(e)?.wrote(t), ar.close(e);
  },
  took: (e, t, n, r) => Qt.get(e)?.took(t, n, r),
  lostWrite: (e, t) => Qt.get(e)?.lostWrite(t),
  looksFor: (e) => Qt.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Qt.get(e)?.lost(t, n)
});
const nw = new I0();
let Ca = !1;
function Ei(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Nc(e, t = null) {
  const n = nw.start(e);
  let r;
  try {
    r = await Id(e, !Qt.has(e));
  } catch (p) {
    throw n(!1), p;
  }
  const o = e === y.project ? y.document?.id ?? null : null, s = Ei(st.get(e), o), a = Ei(st.get(e), null);
  n(!0) && (st.set(e, r), r?.allSteps && !Qt.has(e) && Qt.set(e, new M0(r, r.allSteps)), _u(e, r?.root ?? null), r && o && Ht.note(e, r.pages, o, !0));
  const i = st.get(e) ?? null, c = t !== null && i?.pages.some((p) => p.pageId === t), d = A0(i, c ? t : Yr(e) ?? Bu(e));
  return e === y.project && (o && _a(e, at({ project: e, document: o })), Sl(), jl(), o && !k.canvas.hidden && !Dt && Ei(i, o) !== s && Ps(), Ei(i, null) !== a && Wn.changed(e)), d;
}
function Ds(e, t = 0) {
  Nc(e).then((n) => {
    e !== y.project || !y.document || (n !== Yr(e) ? He("follow pages", () => Rt(), "background") : ii && HT(e, y.document.id));
  }).catch((n) => {
    t === 0 && qt("pages", n);
    const r = mo(n) ? void 0 : wa[t];
    r !== void 0 && window.setTimeout(() => {
      e === y.project && Ds(e, t + 1);
    }, r);
  });
}
let um = null;
function HT(e, t) {
  const n = st.get(e)?.pages.find((o) => o.pageId === t)?.revision, r = `${e}
${t}
${n}`;
  n === void 0 || um === r || (um = r, cr(!1, { project: e, documentId: t }));
}
function da() {
  Ht.doubt(), y.project && st.get(y.project) && Ds(y.project);
}
function Yf(e) {
  Wn.close(e), Ht.forget(e), st.delete(e), Qt.delete(e), ar.close(e), nw.release(e), _u(e, null), _a(e, null);
}
function qT(e, t) {
  y.document && y.document.id !== t.id && (UT(t.id), jt?.keep(), y.drag && Ia(y.drag), y.drag = null, y.selection = [], dn());
  const n = at({ project: e, document: t.id });
  _a(e, n), Bu(e) !== n && Ul(e, n), Ao(t, !0), Sl();
}
const Ki = /* @__PURE__ */ new Set();
function jl() {
  if (!y.project) return;
  const e = st.get(y.project), t = document.activeElement, n = (r) => [...Ki].some((o) => o.project === y.project && o.direction === r);
  if (e ? (Qo(k.undo, e.canUndo || n("redo")), Qo(k.redo, e.canRedo || n("undo"))) : Mn && (Qo(k.undo, Mn.position !== 0), Qo(k.redo, Mn.position < Mn.head)), t && (t === k.undo || t === k.redo) && t.disabled) {
    const r = k.undo.parentElement;
    r.tabIndex = -1, r.addEventListener("blur", () => r.removeAttribute("tabindex"), { once: !0 }), r.focus({ preventScroll: !0 });
  }
}
function Qo(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function WT(e, t) {
  const n = st.get(e) ?? null;
  st.set(t, n);
  const r = Qt.get(e);
  r && Qt.set(t, r), _u(t, n?.root ?? null), _a(t, Yr(e)), Ul(t, Bu(e));
}
function Fr() {
  const e = y.project ? st.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function bo() {
  return y.project ? Yr(y.project) ?? st.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Sl() {
  const e = y.project ? st.get(y.project) ?? null : null, t = y.project ? Yr(y.project) : null;
  $0({
    index: Z0(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Ca,
    open: !!(y.project && y.document)
  });
}
function Pc() {
  const e = y.project ? st.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function rw(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Wu(Pc(), y.document.id, e, e.scale, t), r = (o) => Math.ceil(o * t - 1e-6) / t;
  return { left: r(n.side), right: r(n.side), top: r(n.top), bottom: r(n.bottom) };
}
function ow(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function UT(e) {
  const t = bo();
  if (!y.document || !t || t === e || k.canvas.hidden) return;
  if (Xn(), ni(), y.zoom === null || !y.pan || !co) {
    y.pan = null;
    return;
  }
  const n = Wu(Pc(), t, co, co.scale, window.devicePixelRatio || 1).slots.find((r) => r.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const Ht = new Rn(k.pageStack, {
  fetch: (e, t, n, r, o) => tg(
    ho(e, t.version, n, { pageId: t.pageId, encode: "fast", ...r ? { region: r } : {} }),
    o
  ),
  outdated: (e) => Ds(e),
  refused: mo,
  text: (e, t) => {
    switch (e) {
      case "name":
        return u("pages.pageName", { index: t });
      case "duplicate":
        return u("pages.duplicateNumbered", { index: t });
      case "addAfter":
        return u("pages.addAfter", { index: t });
      case "insert":
        return u("pages.insertHere");
      case "show":
        return u("pages.showPage", { index: t });
      case "addTitle":
        return u("pages.addTitle");
      case "add":
        return u("pages.add");
    }
  },
  show: (e) => {
    Mo("show page", () => Tc(e), !1);
  },
  duplicate: (e) => {
    Ca || pw(e);
  },
  addAt: (e) => {
    Ca || fw(e > 0 ? Fr()[e - 1] ?? null : null);
  },
  regions: () => js,
  loading: () => Ja.pendingKey !== null || sr.pendingKey !== null
});
function sw(e) {
  const t = y.document;
  if (!y.project || !t) {
    Ht.layout(null);
    return;
  }
  const n = Pc(), r = Wu(n, t.id, e, e.scale, window.devicePixelRatio || 1), o = n === st.get(y.project)?.pages, s = Eo().bleed ? (K0(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Ht.layout({ project: y.project, pages: n, listed: o, active: t.id, stack: r, width: e.width, labelRise: a });
}
function Os(e = Dt !== null || _r !== 0) {
  if (!y.document || k.canvas.hidden || !ir) return;
  const t = Dt, n = t ? t.zoom / t.from : 1, r = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: ir.left - wo.x, y: ir.top - wo.y, width: bu.width, height: bu.height };
  aw.draw(y.document.canvas, {
    x: -r.x * n,
    y: -r.y * n,
    scale: Cl * n,
    width: r.width * n,
    height: r.height * n
  }), Ht.look({ rect: r, zoom: Cl * n, density: window.devicePixelRatio || 1, moving: e }), yr.viewChanged(), y.drag?.moved && Es(y.drag);
}
const aw = new w0(Z("rulers"), Z("page-marks"));
function iw() {
  k.workspace.classList.toggle("show-rulers", Eo().rulers);
}
iw();
Km(() => {
  iw(), co && sw(co), Os(), Ea();
});
let vu = null, so = null;
const $r = document.createElement("div");
$r.id = "guide-readout";
$r.setAttribute("aria-hidden", "true");
$r.hidden = !0;
document.body.append($r);
function Xf(e) {
  return so && Ue(so.target) ? { ...e.canvas, guides: so.list } : e.canvas;
}
function lw(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const yr = new aP({
  target: lt,
  isShown: (e) => Ue(e) && !k.canvas.hidden,
  page(e) {
    const t = k.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: r } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / r, size: r };
  },
  overRuler(e, t, n) {
    if (!Eo().rulers) return !1;
    const r = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < r.left + $p : n < r.top + $p;
  },
  capture(e, t) {
    try {
      t ? k.canvas.setPointerCapture(e) : k.canvas.hasPointerCapture(e) && k.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    vu = e, Ea();
  },
  commit(e, t) {
    const n = Jf(e, t);
    n && qt("edit guides", n);
  },
  click(e) {
    const t = lw(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: r, shiftKey: o, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: r, shiftKey: o, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], Wt(), it(), gt());
  }
});
function Jf(e, t) {
  if (y.document && Ue(t))
    try {
      const r = Q0(e, Xf(y.document));
      so = { target: t, list: r };
    } catch (r) {
      if (r instanceof Ou) return r;
      throw r;
    }
  const n = so;
  return (e.kind === "add" || e.kind === "layout") && !Eo().guides && ql("guides"), Ea(), be("edit guides", (r) => L0(e, r.canvas), void 0, t).finally(() => {
    so === n && (so = null, Ea());
  }), null;
}
function cw({ project: e, document: t }) {
  return `${e}:${t}`;
}
function Ea() {
  k.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = y.document, t = lt();
  if ($r.hidden = !vu, !e || !t) return Qd(null);
  const n = Xf(e), r = Da(n), o = vu, s = o?.guide ? r.filter((c) => JSON.stringify(c) !== JSON.stringify(o.guide)) : r;
  aw.drawGuides(n, s, o && o.position !== null ? { axis: o.axis, position: o.position } : null), o && ($r.textContent = o.position !== null ? u("guides.readout", { position: le(o.position) }) : u(o.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), $r.style.left = `${o.pointer.x + 14}px`, $r.style.top = `${o.pointer.y + 14}px`);
  const { rulers: a, guides: i } = Eo();
  if (a && i) {
    const c = k.overlay.querySelector(".handle-box");
    for (const d of s.filter((p) => Oa(n, p))) {
      const p = document.createElement("div");
      p.className = `guide-grip guide-grip-${d.axis}`, p.dataset.position = String(d.position), p.style.setProperty("--at", fg(n, d)), p.append(document.createElement("span")), p.addEventListener("pointerdown", (f) => yr.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        p.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: v } = h;
          lw(m, v)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: v }));
        });
      k.overlay.insertBefore(p, c);
    }
  }
  Qd({ page: cw(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && yr.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Mo(e, t, n = !0, r = !1) {
  const o = y.project;
  o && await He(e, async () => {
    Kb(o), await t(o);
  }, n ? "write" : "read", r ? o : void 0);
}
const Na = /* @__PURE__ */ new Set();
function dw(e, t, n) {
  for (const r of Na)
    r.project === e && r.pages.join() === t.join() && (r.pages = n);
}
function uw() {
  return y.project ? { project: y.project, pages: Fr() } : null;
}
let Bt = null, kl = null;
function Xa(e, t, n = uw()) {
  if (n) {
    if (Na.add(n), n.project !== y.project) return qt(e, new ke("editNotSent", "edit not sent", null));
    Mo(e, async (r) => {
      try {
        const o = t(n.pages, r);
        if (!o) return;
        Ca = !0, Sl();
        const s = n.pages, a = await C0(r, await o.change, s);
        dw(r, s, a.pages), await Rt(o.show(a)), ve(o.message(a));
      } finally {
        Na.delete(n), Ca = !1, Sl();
      }
    }, !0, !0);
  }
}
function fw(e) {
  Xa("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: hw(n, n.pageIds[0]) })
  }));
}
function pw(e, t) {
  Xa("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.duplicated", { index: hw(n, n.pageIds[0]) })
  }), t);
}
async function Tc(e) {
  if (!y.project) return;
  await Rt(e, !0);
  const n = Fr();
  ve(u("pages.shown", { index: n.indexOf(bo() ?? "") + 1, count: n.length }));
}
function hw(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const fr = document.createElement("input");
fr.type = "file";
fr.multiple = !0;
fr.accept = "image/png,image/jpeg,image/webp,image/gif";
fr.hidden = !0;
document.body.append(fr);
fr.addEventListener("change", () => {
  const e = [...fr.files ?? []];
  fr.value = "";
  const t = kl ?? Bt;
  if (kl = null, !e.length || !t) return;
  const { page: n, basis: r } = t;
  Xa("add images as pages", (o, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await zu(s, at({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: o.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Fe("pages.imagesAdded", a.pageIds.length)
  }), r);
});
ej({
  previous: () => pm(-1),
  next: () => pm(1),
  // These name the page that the person saw, also when the action waits.
  add: () => fw(bo()),
  menuOpens: () => {
    Bt && (Bt !== kl && Na.delete(Bt.basis), Bt.content && bn.delete(Bt.content));
    const e = bo(), t = uw(), n = $o(lt());
    Bt = e && t ? { page: e, basis: t, content: n } : null, t && Na.add(t), n && bn.add(n);
  },
  duplicate: () => {
    Bt && pw(Bt.page, Bt.basis);
  },
  addImages: () => {
    kl = Bt, fr.click();
  },
  moveUp: () => fm(-1),
  moveDown: () => fm(1),
  remove: () => {
    Bt && KT(Bt);
  }
});
function KT({ page: e, basis: t, content: n }) {
  const r = n && { ...n, seen: new Map(n.seen) };
  r && bn.add(r), Xa("remove page", (o, s) => {
    r && bn.delete(r);
    const a = o.indexOf(e), i = st.get(s);
    if (!i || a < 0) throw new ke("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === bo() ? xj(i, e) : null, d = r && !r.broken ? r.seen.get("page") : void 0;
    if (!d) throw new ke("versionConflict", "the page is not known", null);
    return { change: (async () => (await jj([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => u("pages.removed") };
  }, t);
}
function fm(e) {
  if (!Bt) return;
  const { page: t, basis: n } = Bt;
  Xa("move page", (r) => {
    const o = r.indexOf(t), s = o + e;
    return o < 0 || s < 0 || s >= r.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => u("pages.moved", { index: s + 1 }) };
  }, n);
}
function pm(e) {
  Mo("show page", async () => {
    const t = Fr()[Fr().indexOf(bo() ?? "") + e];
    t && await Tc(t);
  }, !1);
}
function Ao(e, t = !1) {
  y.document && e.id !== y.document.id && (xo(), Ll?.());
  const n = es !== null && Re(e) === es.version && (es.revision ?? dt(e)) === dt(e), r = document.activeElement, o = Pa.held() !== null && r instanceof Element && r.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = kw(e);
  if (!(s && n) && !o && y.selection.length && r instanceof HTMLElement && va(r, Ta())) {
    const h = Qe === r && Rc(r);
    r.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && Pw(es.from, Ot(e)), e !== hm && (hm = e, Kn += 1, hg());
  const a = y.document;
  y.document = e, rp(e), yr.pageChanged(), Nb(e);
  const i = a !== e && (!a || Re(a) !== Re(e) || JSON.stringify(a) !== JSON.stringify(e));
  y.project && st.get(y.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Ht.store.note(Rn.key(y.project, e.id), { version: Re(e) }, i && a?.id === e.id), de.active && i && (de.active.record.thumbnailRevision++, kn()), ig(y.project, e);
  const c = new Set(Oe(Ne(e)).map(({ layer: h }) => h.id));
  y.selection.every((h) => c.has(h)) || (y.selection = y.selection.filter((h) => c.has(h))), k.version.textContent = le(Re(e)), k.canvasEmpty.hidden = !0, k.canvas.hidden = !1, k.canvasControlsRoot.hidden = !1, Nu && (Nu = !1, Gr(!0, !1)), VT(), Vu(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [];
  const { drag: d } = y;
  ($n !== null || d && i) && Re(e) !== $n && (dn(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const p = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, f = p !== wu;
  wu = p, JT(e), Ps(), Qf(), f ? xr() : ep(), Wt(), gt(), Ow(), jt?.form.isConnected && !y.selection.length && jt.target.project === y.project && jt.target.document === e.id ? jt.follow(e) : it(s), mw(t);
}
function mw(e = !1) {
  !e && y.project && st.get(y.project) && Ds(y.project), GT().catch((t) => qt("presets", t)), mR().catch((t) => qt("history", t));
}
let yu = 0;
async function GT() {
  if (!y.project) return;
  const e = ++yu, t = await _0(y.project);
  e === yu && (y.presets = t);
}
const YT = 110, gw = 96, XT = 96;
let Dt = null, pr = 0, _r = 0, Cl = 1, wo = { x: 0, y: 0 }, Zf = null, bu = { width: 0, height: 0 }, co = null, ir = null, wu = null;
function In() {
  k.canvas.dataset.view = Dt !== null || _r !== 0 ? "moving" : Ja.pendingKey !== null || sr.pendingKey !== null ? "loading" : "settled";
}
function vw() {
  In(), Ht.pump();
}
const Ja = new By({ onIdle: vw }), sr = new By({ onIdle: vw });
let Xs = 0, El = null, Kn = 0, hm = null, js = !1, mm = null, oa = null, hr = null, uo = null, Gi = null;
async function yw() {
  await Promise.all([Ja.idle(), sr.idle(), Ht.idle()]);
}
function JT(e) {
  if (!y.project) return;
  const t = Rn.key(y.project, e.id);
  if (Gi === t) return;
  const n = Gi !== null;
  if (Gi = t, !n) return;
  Ss(), Nl(null), hr = null;
  const r = Ht.held(y.project, e.id, Lo());
  r && (Nl(r.url), hr = { project: y.project, revision: Kn, scale: r.scale });
}
function Nl(e) {
  const t = k.canvasImage.src;
  e === null ? k.canvasImage.removeAttribute("src") : k.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Ht.store.owns(t) && URL.revokeObjectURL(t);
}
function Qf(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Re(y.document), r = Kn, o = Lo(), s = Pc().length > 1 ? Rn.key(t, y.document.id) : null, a = s === null ? null : Ht.store.content(s);
  El = o, Xs += 1;
  const i = Xs;
  Ja.request(`${t}
${n}
${o}
${Xs}`, async (c) => {
    let d;
    try {
      d = await tg(ho(t, n, o, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || lg(v)) return;
      e === 0 && qt("preview", v);
      const b = mo(v) ? void 0 : wa[e];
      if (b === void 0) {
        Xs === i && !mo(v) && (El = null);
        return;
      }
      window.setTimeout(() => {
        Xs === i && y.project === t && Kn === r && Qf(e + 1);
      }, b);
      return;
    }
    const p = y.document;
    if (c.aborted || y.project !== t || !p || Kn !== r)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? Ht.store.answered(s, a, h) : null;
    Nl((s !== null && m !== null ? Ht.store.put(s, m, o, f) : null) ?? URL.createObjectURL(f)), hr = { project: t, revision: r, scale: o }, !y.drag && ($n === null || n >= $n) && dn(), k.canvasImage.dataset.previewName = p.name ?? t, k.canvasImage.alt = u("canvas.previewAlt", { name: p.name ?? t }), uo && !ww() && Ss(), xw(), NT();
  }), In();
}
function ZT() {
  !y.document || Lo() === El || Qf();
}
function zs() {
  const e = window.getComputedStyle(k.stage), t = (n) => {
    const r = Number.parseFloat(n);
    return Number.isFinite(r) ? Math.max(0, r) : 0;
  };
  return {
    left: t(e.paddingLeft),
    right: t(e.paddingRight),
    top: t(e.paddingTop),
    bottom: t(e.paddingBottom)
  };
}
function Za(e = zs()) {
  if (!y.document) return 1;
  const t = Math.max(1, k.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, k.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Qa() {
  return y.zoom ?? Za();
}
function Lo() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Vy(y.document.canvas, Qa() * e);
}
function bw() {
  return Cl * (window.devicePixelRatio || 1);
}
function ww() {
  return !js || !y.document || k.canvas.hidden ? !1 : Hy(Lo(), bw());
}
function Ss() {
  const e = uo;
  uo = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function xw() {
  const e = uo;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Kn, n = hr !== null && hr.project === e.project && hr.revision === e.revision;
  e.image.hidden = !(t || n);
}
function gm() {
  js && (js = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Ss());
}
function ep() {
  if (!y.project || !y.document || k.canvas.hidden || !ww()) {
    sr.cancel();
    const p = y.document ? Lo() : 0;
    (!js || !y.document || k.canvas.hidden || hr !== null && hr.scale >= p) && Ss(), In();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Re(y.document), r = Kn, o = window.devicePixelRatio || 1, s = bw(), a = qy(t, lp(k.canvas), jo()), i = a && Wy(t, a, s, Math.round(XT * o));
  if (!a || !i) {
    sr.cancel(), Ss(), In();
    return;
  }
  const c = uo;
  if (c && c.project === e && c.revision === r && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Uy(c.region, a, t, 0.5 / i.scale)) {
    sr.cancel(), In();
    return;
  }
  const d = [e, r, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === mm) {
    sr.cancel(), In();
    return;
  }
  sr.request(d, async (p) => {
    let f;
    try {
      const w = await Hl(
        ho(e, n, i.scale, { region: i, encode: "fast" }),
        p
      ), E = O1(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (E && !Th(E, i.pixels)) {
        gm();
        return;
      }
      f = URL.createObjectURL(w);
    } catch (w) {
      if (p.aborted || lg(w)) return;
      w instanceof ke && w.code === "previewTooLarge" ? mm = d : mo(w) ? qt("preview", w) : QT(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), v = p.aborted || y.project !== e || !y.document || Kn !== r, b = m && Th({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !b && gm(), v || !b) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = uo;
    uo = { project: e, revision: r, region: i, url: f, image: h }, oa = null, xw(), k.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), In();
}
function QT(e, t) {
  const n = { key: e, count: oa?.key === e ? oa.count + 1 : 1 };
  n.count === 1 && qt("preview", t);
  const r = wa[n.count - 1];
  oa = r === void 0 ? null : n, r !== void 0 && window.setTimeout(() => {
    oa === n && _r === 0 && ep();
  }, r);
}
function eR() {
  y.document && qy(y.document.canvas, lp(k.canvas), jo()) && ZT(), ep();
}
function Wt() {
  AT.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    pressed: bs.held(),
    query: Sa,
    history: Mn,
    dock: ys,
    thumbnails: tR()
  });
}
let vm = null, ym = null;
function tR() {
  return y.project !== vm && (vm = y.project, tj(y.project)), !y.project || !y.document || (y.document !== ym && (ym = y.document, hg()), Oe(Ne(y.document)).length > nj) ? null : {
    project: y.project,
    version: Re(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function tp(e, t) {
  let n = { x: 0, y: 0 }, r = t;
  for (; r !== null; ) {
    const o = e.find(({ layer: s }) => s.id === r);
    if (!o || (o.layer.transform.rotation ?? 0) !== 0) return null;
    n = {
      x: n.x + o.layer.transform.x,
      y: n.y + o.layer.transform.y
    }, r = o.parent;
  }
  return n;
}
function np(e, t) {
  let n = t;
  for (; n; ) {
    const r = e.find((o) => o.layer.id === n);
    if (!r || r.layer.transform.flipHorizontal || r.layer.transform.flipVertical) return null;
    n = r.parent;
  }
  return tp(e, t);
}
function gt() {
  xl.reposition();
  for (const c of [...k.overlay.children])
    (!y.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ea(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = Oe(Ne(y.document)), r = n.flatMap(({ layer: c, parent: d }) => {
    const p = np(n, d);
    return p ? [{
      layer: c,
      x: c.transform.x + p.x,
      y: c.transform.y + p.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of r) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (p) => {
      p.shiftKey || p.ctrlKey || p.metaKey ? y.selection = y.selection.includes(c.layer.id) ? y.selection.filter((f) => f !== c.layer.id) : [...y.selection, c.layer.id] : y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Wt(), it(), gt();
    }), d.addEventListener("dblclick", (p) => {
      p.stopPropagation(), So(c.layer.id);
    }), d.addEventListener("contextmenu", (p) => {
      p.preventDefault(), y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Wt(), it(), gt(), Ma(p.clientX, p.clientY);
    }), FT(d), k.overlay.append(d);
  }
  const o = r.filter(({ layer: c }) => y.selection.includes(c.id));
  if (o.length === 0) return;
  sp(o.map(({ layer: c }) => c.id));
  const s = o.length === 1 ? {
    x: o[0].x,
    y: o[0].y,
    width: o[0].width,
    height: o[0].height
  } : Cc(o.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", o.length === 1 && (a.style.transform = `rotate(${o[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Ma(c.clientX, c.clientY);
  }), o.every(({ layer: c }) => Tt(c))) {
    a.addEventListener("pointerdown", (d) => Cd(d, o, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const p = o.length === 1 && o[0]?.layer.type === "text" ? o[0].layer : null;
      p && So(p.id);
    }), mu() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of mu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const p = document.createElement("button");
      p.type = "button", p.className = `resize-handle handle-${d}`, p.dataset.handle = d, p.dataset.resizeHandle = d, p.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), p.title = u("canvas.resizeHelp"), p.setAttribute("aria-description", p.title), p.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", p.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), Cd(f, o, "resize", d);
      }), a.append(p);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Cd(d, o, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = o.map(({ layer: c }) => xs(c)).filter(Boolean).join("; ");
  k.overlay.append(a);
}
k.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== k.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((r) => r.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let jt = null;
const Yi = /* @__PURE__ */ new Map();
function bm(e) {
  return yb(e.canvas, [...Yi].filter(([, t]) => t === e.id).map(([t]) => t));
}
let Ni = null;
const nR = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Pi = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function rR(e) {
  const t = lt();
  if (!y.document || !t) return;
  let n = bm(y.document), r = y.document.assets ?? [];
  const o = de.active?.record.canvasDrafts;
  let s = BN(o?.get(t.document), n);
  const a = document.createElement("form");
  a.id = "canvas-settings", a.className = "canvas-settings", a.setAttribute("aria-label", u("canvas.settingsLabel")), a.innerHTML = [
    '<h2 data-i18n="common.canvas">Canvas</h2>',
    '<div class="property-grid"><div class="field" id="canvas-width-mount"></div><div class="field" id="canvas-height-mount"></div></div>',
    '<div class="canvas-background-field"><span data-i18n="common.background">Background</span><div id="canvas-background-paint"></div></div>',
    '<div id="canvas-background-image-mount"></div>',
    '<div class="canvas-transparent" id="canvas-transparent-mount"></div>',
    '<fieldset class="canvas-anchor-fieldset" aria-describedby="canvas-anchor-hint">',
    '<legend data-i18n="canvas.anchor">Anchor</legend><div class="canvas-size-anchor-grid" id="canvas-size-anchor-grid"></div>',
    '<p id="canvas-anchor-hint" class="hint" data-i18n="canvas.anchorHint">Keep this point fixed when resizing. Layers keep their size.</p></fieldset>',
    ...Yo.map((T) => `<fieldset class="canvas-insets" id="canvas-${T}" aria-describedby="canvas-${T}-hint"><legend data-i18n="${Pi[T].label}"></legend><p id="canvas-${T}-hint" class="hint" data-i18n="${Pi[T].hint}"></p><div id="canvas-${T}-linked-mount"></div><div class="property-grid">${Tn.map((z) => `<div class="field" id="canvas-${T}-${z}-mount"></div>`).join("")}</div><div id="canvas-${T}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const T of a.querySelectorAll(".canvas-insets [data-i18n]"))
    T.textContent = u(T.dataset.i18n);
  const i = (T) => a.querySelector(`#${T}`), c = (T) => {
    let z = T();
    return Ee.push(() => z()), () => ll(() => {
      z(), z = T();
    });
  }, d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (T, z) => {
    T.disabled = !z, z ? T.removeAttribute("data-disabled") : T.setAttribute("data-disabled", "true");
  }, v = (T) => T === "width" ? u("canvas.widthPx") : T === "height" ? u("canvas.heightPx") : u(`canvas.side.${T.split(".")[1]}`);
  for (const T of gl) {
    const z = `canvas-${T.replace(".", "-")}`;
    Ee.push(Jt(i(`${z}-mount`), {
      id: z,
      label: () => v(T),
      value: gs(s, n, T),
      type: "number",
      step: "any",
      ...T.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(T) === H) return;
        const L = H;
        d.set(T, L), p.set(L, T), D();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: xi(s, n, "margins"), bleed: xi(s, n, "bleed") }, x = {}, w = Object.fromEntries(Yo.map((T) => [T, c(() => la(i(`canvas-${T}-linked-mount`), {
    id: `canvas-${T}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: b[T],
    onChange(z) {
      if (b[T] = z, !z || xi(s, n, T)) return;
      const H = Tn.filter((W) => !s.texts[`${T}.${W}`]?.bad), L = [x[T], ...H].find((W) => W && H.includes(W));
      if (!L) return;
      const V = gs(s, n, `${T}.${L}`);
      for (const W of Tn) E(`${T}.${W}`, V);
      q();
    }
  }))]));
  for (const T of Yo)
    Ee.push(St(i(`canvas-${T}-clear-mount`), {
      id: `canvas-${T}-clear`,
      label: () => u(Pi[T].clear),
      variant: "subtle",
      onClick() {
        for (const z of Tn) E(`${T}.${z}`, "");
        q();
      }
    }));
  function E(T, z) {
    const H = d.get(T);
    H && (H.value = z), Bh(s, n, T, z, !1);
  }
  let j = "#ffffff", S = !1;
  const C = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", S = s.background?.transparent ?? n.background == null;
  };
  C();
  const I = c(() => Mb(i("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(T) {
      T === void 0 ? delete s.badColor : s.badColor = T, D();
    },
    onCommit(T) {
      j = T, S && (S = !1, A()), ru(s, n, j, S), D();
    }
  })), A = c(() => la(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: S,
    onChange(T) {
      S = T, T && s.badColor !== void 0 && (delete s.badColor, I()), ru(s, n, j, S), D();
    }
  }));
  let P = n.backgroundImage ?? null;
  const $ = c(() => VP(i("canvas-background-image-mount"), {
    assets: r,
    value: P,
    onChange(T) {
      P = T, be(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(T) {
      const z = P?.fit ?? "fill";
      yo("upload canvas background image", async (H, L) => {
        const { asset: V, revision: W } = await ax(H, L, T);
        return No(H.project, at(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: z } }, Re(L), !1, W);
      }, t);
    }
  })), R = WP(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (T) => {
    s.anchor = T, D();
  });
  Ee.push(R.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), O = i("canvas-overtaken"), F = i("canvas-error");
  Ni?.document === t.document && (F.textContent = Ni.message, F.hidden = !1), Ni = null, Ee.push(St(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (T) => {
      h = T, D();
    },
    onClick: () => {
    }
  })), Ee.push(St(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (T) => {
      f = T, D();
    },
    onClick: () => {
    }
  }));
  function D() {
    if (!f || !h || d.size < gl.length) return;
    for (const [H, L] of d) {
      const V = ON(s, n, H);
      L.setCustomValidity(V ? u(nR[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), B.disabled = !vl(s), R.setState(s.anchor ?? "top-left", !vl(s));
    const T = zN(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? u("canvas.transparentBackground") : typeof V == "string" ? V : u("paint.gradient");
        return `${u("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${u(Pi[H.split(".")[0]].label)} ` : ""}${v(H)}: ${ms(n, H) || "–"}`;
    }), z = T.length ? u("canvas.overtaken", { fields: T.join(", ") }) : "";
    O.textContent !== z && (O.textContent = z), O.hidden = !z, m(f, !gd(s)), m(h, !gd(s));
  }
  function q() {
    F.hidden = !0, F.textContent = "", D();
  }
  const _ = (T) => {
    const z = T.target, H = z instanceof HTMLInputElement ? p.get(z) : void 0;
    if (H && z instanceof HTMLInputElement) {
      (T.type === "input" || !s.texts[H]?.bad) && Bh(s, n, H, z.value, z.validity.badInput);
      const L = Yo.find((V) => H.startsWith(`${V}.`));
      if (L && T.type === "input" && (x[L] = H.split(".")[1]), L && b[L] && T.type === "input" && !z.validity.badInput)
        for (const V of Tn) `${L}.${V}` !== H && E(`${L}.${V}`, z.value);
    }
    q();
  };
  a.addEventListener("input", _), a.addEventListener("change", _), a.addEventListener("reset", (T) => {
    T.preventDefault();
    const z = s.badColor !== void 0;
    s = nu(), F.hidden = !0, z && I(), y.document?.id === t.document && N(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (T) => {
    if (T.preventDefault(), D(), !f || f.disabled || !a.reportValidity()) return;
    const z = FN(s, n);
    if (z) {
      F.textContent = u(
        z.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(z.total), size: le(z.size) }
      ), F.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = nu(), Yi.set(H, t.document), n = yb(n, [H]), q(), M(), be("update canvas", (V) => Of(H, V.canvas), (V) => {
      Yi.delete(H);
      const Q = Ue(t) && jt?.target.document === t.document;
      Q && jt.keep(), o?.set(t.document, _N(H, o.get(t.document))), Q && (L && V instanceof ke && mo(V) && (Ni = { document: t.document, message: $s(V) }), jt = null, it());
    }, t).finally(() => {
      Yi.delete(H) && y.document?.id === t.document && jt?.form.isConnected && jt.target.document === t.document && jt.follow(y.document);
    });
  });
  function M() {
    gd(s) ? o?.delete(t.document) : o?.set(t.document, structuredClone(s));
  }
  function N(T) {
    const z = { color: j, transparent: S }, H = n;
    n = bm(T), vb(s, n);
    for (const [V, W] of d) {
      const Q = ms(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of Yo) {
      const W = xi(s, n, V), Q = Tn.some((ee) => s.texts[`${V}.${ee}`]);
      W === b[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (b[V] = W, w[V]());
    }
    C(), !jd(z.color, j) && !a.querySelector("[data-unapplied-paint]") && I(), z.transparent !== S && A();
    const L = n.backgroundImage ?? null;
    (!jd(L, P) || !jd(r, T.assets ?? [])) && (P = L, r = T.assets ?? [], $()), D();
  }
  jt = { target: t, form: a, follow: N, keep: M }, D(), e.append(a);
}
function as(e, t) {
  const n = ST(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Sw.push(n.destroy), n.body;
}
const jw = [], Ee = [], Sw = [];
let Dr = 0;
function xd(e, t, n, r, o, s, a, i, c = !1) {
  Ee.push(Mb(e, { id: t, label: n, value: r, disabled: o, onCommit: s, className: a, clear: i, compact: c }));
}
function jd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function wm(e, t) {
  const n = K1({ store: () => Lr }, (r) => {
    be("change font", { op: "update", id: e.id, fontFamily: r });
  });
  return jw.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let xm = "";
function oR(e) {
  const t = e.map((n) => n.id).join(",");
  t !== xm && e.length === 1 && e[0]?.type === "text" && (Zr("properties"), window.matchMedia("(max-width: 720px)").matches && !is() && Qn(!0)), xm = t;
}
let Pl = !1;
const Pa = EN(
  (e) => e instanceof Element && [k.inspector, k.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = $o(lt());
    return e && y.document ? { basis: e, doc: Ot(y.document) } : null;
  },
  () => {
    Pl && (Pl = !1, it());
  }
);
function sR(e, t) {
  const n = Pa.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return $o(e);
  const r = { ...n.basis, seen: new Map(n.basis.seen) }, o = y.document && Ue(e) ? Kr(Ot(y.document)) : /* @__PURE__ */ new Map(), s = Kr(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [p, f] = [s.get(i ?? ""), o.get(i ?? "")];
    if (!(!p || !f))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(p[h]) !== JSON.stringify(f[h]) && (r.broken = !0);
  }
  return r;
}
function Kr(e) {
  return new Map(Oe(Ne(e)).map(({ layer: t }) => [t.id, t]));
}
let Tl = "", Rl = null;
const Il = (e = y.document) => `${y.project}
${e?.id}
${y.selection.join()}`, aR = "[data-inspector-field], [data-paint-solid]", Rc = (e) => e instanceof HTMLElement && e.matches(aR) && !e.closest("form, .slot-row"), Ta = () => [k.inspector, k.advancedInspector, k.positionFields], iR = new CN(Ta);
function kw(e = y.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !y.selection.length || Tl !== Il(e)) return null;
  const n = va(t, Ta());
  if (!n || n === t && !t.matches(eu)) return null;
  const r = Qe === t || n !== t || t.closest("[data-draft]") !== null, o = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!o?.value && document.getSelection()?.toString() === o.value, a = o && o.type !== "checkbox" && o.type !== "radio" ? o : null, i = Fh(n, Ta()), c = n === t ? null : Oh(n), d = c && Fh(t, [c]);
  return {
    field: t,
    home: n,
    waits: r,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const p = i(), f = d && p ? Oh(p) : null;
      return d ? f && d(f) : p;
    }
  };
}
const lR = ["text", "search", "url", "tel", "password", "textarea"];
function Cw(e, t = 20) {
  const { all: n, start: r, end: o, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const p = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(p)) {
      (!p || p === document.body || p.matches("[data-paint-trigger]")) && requestAnimationFrame(() => Cw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !lR.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(r ?? i.value.length, o ?? i.value.length), d && (i.type = c);
  }
}
function it(e = kw()) {
  Rl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      Rl = t, Ic(), k.positionFields.contains(t) || ri(kt());
      return;
    }
    t.addEventListener("focusout", (o) => o.stopPropagation()), t.matches("[data-paint-solid]") && Zh(t.id);
  }
  const n = [];
  for (let o = t?.parentElement; o; o = o.parentElement) o.scrollHeight > o.clientHeight && n.push([o, o.scrollTop]);
  if (e && e.home !== t && Qh(e.home.dataset.paintTrigger ?? null), cR(), Zh(null), Qh(null), !e || Tl !== Il()) return;
  Cw(e);
  const r = () => {
    for (const [o, s] of n) o.scrollTop !== s && (o.scrollTop = s);
  };
  r(), requestAnimationFrame(r);
}
document.addEventListener("focusout", (e) => {
  e.target === Rl && window.setTimeout(() => {
    Rl && it();
  }, 0);
});
function cR() {
  const e = Pa.held();
  if (e && Ue(e.basis.target)) {
    Pl = !0, Ic(), ri(kt());
    return;
  }
  Pa.drop(), Pl = !1, ll(dR);
}
function dR() {
  Tl !== Il() && TP(), Tl = Il(), jt?.keep(), jt = null;
  for (const R of jw.splice(0)) R.destroy();
  for (const R of Ee.splice(0)) R();
  for (const R of Sw.splice(0)) R();
  Jd(k.inspector), Jd(k.advancedInspector), k.inspector.replaceChildren(), k.advancedInspector.replaceChildren();
  let e = k.advancedInspector;
  const t = (R) => (e = as(k.advancedInspector, R), e), n = kt(), r = n.length === 1 ? n[0] ?? null : null;
  oR(n);
  const o = n.map((R) => R.id).join(",");
  if (o !== cm && (Pr.clear(), cm = o), ri(n), k.inspector.hidden = n.length === 0, Ic(), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), y.document) {
      const B = as(k.advancedInspector, "Canvas");
      rR(B);
      const O = lt();
      O && Ee.push(fN(as(k.advancedInspector, "Guides"), (F) => {
        const D = Jf(F, O);
        return D && hl(D);
      }, (F) => ve(F, "error"), Wf.open));
    }
    return;
  }
  const s = n.some((R) => !Tt(R));
  let a = 0;
  const i = (R, B, O, F = s, D = "toolbar-action", q, _ = !1) => {
    const M = document.createElement("span");
    return M.className = "inspector-button-host", M.style.display = "contents", Ee.push(St(M, {
      id: `inspector-action-${++a}`,
      label: () => u(R),
      icon: B,
      className: D,
      iconOnly: _,
      tooltip: !0,
      disabled: F,
      onMount(N) {
        q?.(N);
      },
      onClick: O
    })), M;
  };
  if (r?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(lm("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const B = wm(r, s);
    R.append(B.root), k.inspector.append(R);
    const O = document.createElement("span");
    O.className = "toolbar-field toolbar-number", Ee.push(Jt(O, {
      id: "toolbar-font-size",
      label: () => u("editor.fontSize"),
      title: () => u("editor.fontSize"),
      value: String(r.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (q) => {
        be("change font size", {
          op: "update",
          id: r.id,
          fontSize: Number(q)
        });
      }
    })), k.inspector.append(O);
    const F = document.createElement("div");
    F.className = "toolbar-paint", xd(
      F,
      "text-color",
      u("editor.textColour"),
      r.color ?? "#000000",
      s,
      (q) => {
        be("change colour", { op: "update", id: r.id, color: q });
      },
      "toolbar-colour",
      void 0,
      !0
    ), k.inspector.append(F);
    for (const [q, _] of [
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
      }[q], N = i(M, _, () => {
        be(`align text ${q}`, { op: "update", id: r.id, align: q });
      }, s, "icon-button toolbar-icon", (T) => {
        const z = (r.align ?? "left") === q;
        T.dataset.textAlign = q, T.classList.toggle("selected", z), T.setAttribute("aria-pressed", String(z));
      }, !0);
      k.inspector.append(N);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", k.inspector.append(D);
  } else {
    const R = document.createElement("span");
    R.className = "selection-label", n.length === 1 ? R.textContent = r?.type ?? u("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = Fe("editor.layerCount", n.length)), k.inspector.append(R);
  }
  const c = n.map((R) => R.id);
  if (k.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      be("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      be("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => jr(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const R = i("layers.groupButton", "ph-stack", () => {
      be("group", { op: "group", ids: c });
    });
    R.toggleAttribute("data-once", !0), k.inspector.append(R);
  }
  if (k.inspector.append(i("editor.duplicate", "ph-copy", () => {
    wn("duplicate", c.map((R) => ({ op: "duplicate", id: R })));
  })), !r) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const B = n.filter((F) => F.type === "text"), O = B.length > 1 && new Set(B.map((F) => F.fontFamily)).size > 1;
    R.dataset.i18n = O ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = O ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = xs(r);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const p = (R, B, O, F = "number", D, q, _ = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ee.push(Jt(M, {
      id: q ?? `field-${R.replaceAll(".", "-")}`,
      label: () => u(R),
      value: B,
      type: F,
      className: q,
      disabled: d !== null || _,
      list: D,
      scrub: R === "properties.fontSize" ? { min: 1 } : R === "properties.cornerRadius" || R === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const T = O(N);
        T && be(`change ${u(R)}`, T);
      }
    })), e.append(M);
  }, f = (R, B, O, F, D, q = !1) => {
    const _ = document.createElement("div");
    _.className = "field", Ee.push(Jt(_, {
      id: B,
      label: () => u(R),
      value: O,
      className: B,
      disabled: d !== null || q,
      options: F,
      onCommit: D
    })), e.append(_);
  }, h = (R, B, O, F, D) => {
    const q = document.createElement("div");
    q.className = "field paint-field", xd(
      q,
      B,
      u(R),
      O,
      d !== null,
      (_) => {
        const M = F(_);
        M && be(`change ${u(R)}`, M);
      },
      B,
      D ? {
        label: u("canvas.none"),
        className: D.className,
        title: u("canvas.removeColor", { label: u(R).toLowerCase() }),
        disabled: D.disabled,
        onClear: D.onClear
      } : void 0
    ), e.append(q);
  };
  if (r.type === "text") {
    e = t("Typography");
    const R = document.createElement("span");
    R.style.display = "contents", Ee.push(St(R, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => So(r.id)
    })), e.append(R);
    const B = Lr.families.includes(r.fontFamily), O = document.createElement("div");
    O.className = "current-font-summary";
    const F = document.createElement("strong");
    F.className = "current-font-family", F.textContent = r.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${r.fontWeight ?? 400} · ${r.fontStyle ?? "normal"} · ${r.fontSize} px`, O.append(F, D), B) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const V = Lr.faces.find(
        (W) => W.family === r.fontFamily && W.weight === (r.fontWeight ?? 400) && W.style === (r.fontStyle ?? "normal")
      );
      if (V)
        Gy(L, V);
      else {
        const W = document.createElement("span");
        W.className = "font-specimen-status", W.textContent = u("fonts.previewUnavailable"), L.append(W);
      }
      O.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = u("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(St(V, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => ko(!0), "read");
        }
      })), O.append(L, V);
    }
    e.append(O);
    const q = document.createElement("label");
    q.className = "field", q.append(lm("properties.font"));
    const _ = wm(r, d !== null);
    q.append(_.root), e.append(q), p("properties.fontSize", String(r.fontSize), (L) => ({ op: "update", id: r.id, fontSize: Number(L) })), p("properties.lineHeight", String(r.lineHeight ?? 1.2), (L) => ({ op: "update", id: r.id, lineHeight: Number(L) })), p("properties.paragraphSpacing", String(r.paragraphSpacing ?? 0), (L) => ({ op: "update", id: r.id, paragraphSpacing: Number(L) }));
    const M = Yy(r.fontFamily, Lr.faces);
    if (M.length) {
      const L = r.fontWeight ?? 400, V = r.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...M.filter((Q) => Q.style === V).map((Q) => Q.weight),
        L
      ])].sort((Q, ee) => Q - ee);
      f(
        "properties.weight",
        "font-weight",
        String(L),
        W.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          be("change Weight", { op: "update", id: r.id, fontWeight: Number(Q) });
        }
      );
    } else
      p("properties.weight", String(r.fontWeight ?? 400), (L) => ({ op: "update", id: r.id, fontWeight: Number(L) }));
    p("properties.letterSpacing", String(r.letterSpacing ?? 0), (L) => ({ op: "update", id: r.id, letterSpacing: Number(L) }));
    const N = r.fontStyle ?? "normal", T = r.fontWeight ?? 400, z = M.filter((L) => L.weight === T).map((L) => L.style === "oblique" ? "italic" : L.style), H = M.length ? [.../* @__PURE__ */ new Set([...z, N])] : [N];
    if (f(
      "properties.style",
      "font-style",
      r.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        be("change font style", { op: "update", id: r.id, fontStyle: L });
      }
    ), f(
      "properties.verticalAlign",
      "vertical-align",
      r.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        be("change vertical align", { op: "update", id: r.id, verticalAlign: L });
      }
    ), h(
      "properties.colour",
      "text-fill",
      r.color ?? "#000000",
      (L) => ({ op: "update", id: r.id, color: L })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      r.stroke?.color ?? "#000000",
      (L) => Tr(`change ${u("properties.strokeColour")}`, r.id, (V) => ({ stroke: { width: 1, ...Uo(V), color: L } })),
      { className: "text-stroke-none", disabled: !r.stroke, onClear: () => {
        be("clear text stroke", { op: "update", id: r.id, stroke: null });
      } }
    ), p("properties.strokeWidth", String(r.stroke?.width ?? 1), (L) => Tr(`change ${u("properties.strokeWidth")}`, r.id, (V) => ({ stroke: { color: "#000000", ...Uo(V), width: Number(L) } }))), y.project && y.document) {
      const L = kd(y.project, y.document, r), V = document.createElement("div");
      e.append(V), Ee.push(FP(V, {
        capture: L,
        layer: r,
        drafts: vo,
        disabled: d !== null,
        now: () => y.document?.id === L.document ? kd(L.project, y.document, r) : L,
        fonts: { store: () => Lr },
        submit: jR,
        reload: async () => {
          const W = await Et.outcome("reload runs", async () => {
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const Q = await Fa(L.project, at(L));
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ee = Oe(Ne(Q)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(u("runs.notSent"));
            vo.set(Ec(L), Lb(kd(L.project, Q, ee))), Ao(Q);
          }, { reads: !0 });
          return W.status === "refused" ? String(W.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const v = (R, B, O) => {
    const F = `transform-${R.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ee.push(Jt(D, {
      id: F,
      label: () => u(R),
      value: B,
      type: "number",
      scrub: R === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : R === "properties.width" || R === "properties.height" ? { min: 1 } : {},
      className: F,
      disabled: d !== null,
      onCommit(q) {
        const _ = O(q);
        _ && be(`change ${u(R)}`, _);
      }
    })), m.append(D);
  }, b = r.transform;
  if (v("properties.x", String(b.x), (R) => jm(r, { x: Number(R) })), v("properties.y", String(b.y), (R) => jm(r, { y: Number(R) })), v("properties.width", String(b.width), (R) => Sm(r, { width: Number(R) })), v("properties.height", String(b.height), (R) => Sm(r, { height: Number(R) })), v("properties.rotation", String(b.rotation ?? 0), (R) => ({ op: "rotate", id: r.id, degrees: Number(R) })), v("properties.opacity", String(r.opacity ?? 1), (R) => ({ op: "update", id: r.id, opacity: Number(R) })), e.append(m), (r.type === "image" || r.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    r.fit ?? "fill",
    rj.map((R) => ({ value: R, label: R })),
    (R) => {
      be("change fit", { op: "update", id: r.id, fit: R });
    }
  ), r.type === "image")) {
    const R = im(r), B = MT(r), O = B?.width ?? null, F = B?.height ?? null, D = typeof O == "number" && O > 0 && typeof F == "number" && F > 0, q = document.createElement("p");
    q.className = "hint";
    const _ = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = _, q.textContent = u(_), e.append(q);
    const M = R ?? { x: 0, y: 0, width: O ?? 0, height: F ?? 0 }, N = (L, V, W, Q) => {
      p(L, String(W), (ee) => Q(Number(ee)), "number", void 0, V, !D);
    }, T = (L) => (V) => {
      !Number.isFinite(V) || (L === "width" || L === "height") && V <= 0 || be(`change ${u("canvas.cropX")}`, (W) => {
        const Q = Kr(W).get(r.id);
        if (Q?.type !== "image") return null;
        const ee = { ...M, ...im(Q) ?? {}, [L]: V };
        return ee.width > 0 && ee.height > 0 ? { op: "update", id: r.id, crop: ee } : null;
      });
    };
    N("canvas.cropX", "crop-x", M.x, T("x")), N("canvas.cropY", "crop-y", M.y, T("y")), N("canvas.cropWidth", "crop-width", M.width, T("width")), N("canvas.cropHeight", "crop-height", M.height, T("height"));
    const z = document.createElement("div");
    z.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(St(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        be("clear crop", { op: "update", id: r.id, crop: null });
      }
    })), z.append(H), e.append(z);
  }
  const x = z0(r);
  if (x) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = u("generated.inspectorHint"), e.append(R), x.kind === "chart") {
      const F = typeof x.spec.type == "string" ? x.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        F,
        Ym.map((D) => ({ value: D, label: u(ub[D]) })),
        (D) => {
          D !== F && yo(
            "change chart type",
            (q, _) => Op(
              q.project,
              at(q),
              r.id,
              { chartType: D },
              Re(_),
              dt(_)
            ),
            void 0,
            (q) => ve(u("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const O = document.createElement("span");
    O.style.display = "contents", Ee.push(St(O, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const F = lt(), D = br("dialog", [r.id]);
        !F || !D || Ub.replace(x.kind, x.spec, (q) => "spec" in q ? ix(
          "replace generated spec",
          F,
          D,
          (_, M) => Op(
            _.project,
            at(_),
            r.id,
            { spec: q.spec },
            Re(M),
            dt(M)
          ),
          (_) => ve(u("generated.regeneratedVersion", { version: _.version }))
        ) : Promise.resolve());
      }
    })), B.append(O), e.append(B);
  }
  if (r.type === "shape") {
    e = t("Shape");
    const R = Fu(r), B = r.stroke?.color ?? Hb, O = r.stroke?.width ?? qb, F = (L, V, W, Q, ee, ue) => {
      const pe = document.createElement("div");
      pe.className = "field shape-field";
      const Le = document.createElement("span");
      Le.dataset.i18n = L, Le.textContent = u(L);
      const se = document.createElement("span");
      se.className = "shape-paint", xd(
        se,
        V,
        u(L),
        W,
        d !== null,
        (X) => {
          const ae = ee(X);
          ae && be(`change ${u(L)}`, ae);
        },
        V,
        {
          label: u("canvas.none"),
          className: `small ${V}-none`,
          title: u("canvas.removeColor", { label: u(L).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            be(`clear ${u(L)}`, ue());
          }
        }
      ), Q || (se.title = u("canvas.noColor", { label: u(L).toLowerCase() })), pe.append(Le, se), e.append(pe);
    };
    F(
      "properties.fill",
      "shape-fill",
      r.fill ?? Hf,
      !!r.fill,
      (L) => ({ op: "update", id: r.id, fill: L }),
      () => ({ op: "update", id: r.id, fill: null })
    ), F(
      "properties.stroke",
      "shape-stroke",
      B,
      !!r.stroke,
      (L) => Tr(`change ${u("properties.stroke")}`, r.id, (V) => ({ stroke: { width: O, ...Uo(V), color: L } })),
      () => ({ op: "update", id: r.id, stroke: null })
    ), p(
      "properties.strokeWidth",
      String(O),
      (L) => Tr(`change ${u("properties.strokeWidth")}`, r.id, (V) => ({ stroke: { color: B, ...Uo(V), width: Number(L) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), R === "rect" && p(
      "properties.cornerRadius",
      String(F0(r)),
      (L) => ({ op: "update", id: r.id, cornerRadius: Number(L) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const D = (L, V) => {
      const W = Pr.get(V);
      if (!W) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${V}-note`, Q.textContent = W, L.append(Q);
    }, q = (L) => (V) => {
      Pr.set(
        L,
        V instanceof ke ? $s(V) : String(V)
      ), it();
    }, _ = document.createElement("div");
    _.className = "field shape-field shape-path";
    const M = r.shape, N = R === "path" && typeof M.d == "string" ? M.d : "";
    Ee.push(Jt(_, {
      id: "shape-path-d",
      label: () => u("canvas.pathData"),
      type: "textarea",
      value: N,
      className: "shape-path-d",
      rows: 3,
      maxLength: 2048,
      disabled: d !== null,
      onCommit: (L) => {
        const V = L.trim();
        V && (Pr.delete("path-d"), be("set path data", {
          op: "update",
          id: r.id,
          shape: { kind: "path", d: V }
        }, q("path-d")));
      }
    })), D(_, "path-d"), e.append(_);
    const T = document.createElement("div");
    T.className = "field shape-field shape-dash-row";
    const z = (r.stroke?.dashArray ?? []).join(", ");
    Ee.push(Jt(T, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: z,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const V = L.trim();
        Pr.delete("dash");
        const W = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (W.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          Pr.set("dash", u("canvas.dashPositiveError")), it();
          return;
        }
        if (W.length > Dp) {
          Pr.set("dash", u("canvas.dashMaxError", { count: Dp })), it();
          return;
        }
        Tr("change dash pattern", r.id, (Q) => ({
          stroke: { color: B, width: O, ...Uo(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), D(T, "dash"), e.append(T);
    const H = (L, V, W, Q) => {
      const ee = r.stroke?.[W], ue = typeof ee == "string" ? ee : null, pe = ue && !Q.includes(ue) ? [...Q, ue] : [...Q];
      f(L, V, ue ?? Q[0] ?? "", pe.map((Le) => ({ value: Le, label: Le })), (Le) => {
        Tr(`change ${u(L).toLowerCase()}`, r.id, (se) => ({
          stroke: { color: B, width: O, ...Uo(se), [W]: Le }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), R === "line") {
      const L = (V, W, Q) => {
        const ee = M[Q], ue = typeof ee == "string" && ee !== "none" && !["arrow", "circle"].includes(ee) ? ["none", "arrow", "circle", ee] : ["none", "arrow", "circle"];
        f(
          V,
          W,
          typeof ee == "string" ? ee : "none",
          ue.map((pe) => ({ value: pe, label: pe })),
          (pe) => {
            be(`change ${u(V).toLowerCase()}`, {
              op: "update",
              id: r.id,
              [Q]: pe
            });
          }
        );
      };
      L("properties.markerStart", "shape-marker-start", "markerStart"), L("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = IT(r), E = [...RT];
  w && !E.includes(w) && E.push(w), f("properties.clip", "clip-shape", w ?? "none", ["none", ...E].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (w ?? "none")) return;
    const B = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: am(r) } : { shape: R };
    be("change clip", { op: "update", id: r.id, clip: B });
  }), w === "rect" && p(
    "properties.clipRadius",
    String(am(r)),
    (R) => ({
      op: "update",
      id: r.id,
      clip: { shape: "rect", cornerRadius: Number(R) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const S = (R, B, O, F) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ee.push(la(D, {
      id: B,
      label: () => u(R),
      checked: F,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        be(u(R).toLowerCase(), { op: "update", id: r.id, [O]: q });
      }
    })), j.append(D);
  };
  S("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", r.transform.flipHorizontal ?? !1), S("properties.flipVertical", "flip-vertical", "flipVertical", r.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const C = r.blendMode ?? "normal", I = (R) => {
    be("change blend mode", { op: "update", id: r.id, blendMode: R });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    C,
    Zm.map((R) => ({ value: R, label: () => u(`blend.${R}`) })),
    I
  ), Ee.push($b(e, {
    kind: "blend",
    current: C,
    disabled: d !== null,
    choose: I
  })), uR(k.advancedInspector, r, d !== null), fR(k.advancedInspector, r, d !== null), pR(k.advancedInspector, r);
  const A = document.createElement("div");
  A.className = "property-flags";
  const P = document.createElement("div");
  P.className = "field checkbox", Ee.push(la(P, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: r.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      be("show/hide", { op: "setVisible", id: r.id, visible: R });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(la($, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: r.locked ?? !1,
    disabled: xs(r, !0) !== null,
    onChange: (R) => {
      be(R ? "lock layer" : "unlock layer", { op: "setLocked", id: r.id, locked: R });
    }
  })), A.append(P, $), e.append(A);
}
function Sd(e) {
  const t = ia.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Uo(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Tr(e, t, n, r) {
  be(e, (o) => {
    const s = Kr(o).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, r);
}
function uR(e, t, n) {
  const r = t.effects ?? [], o = as(e, "Effects"), s = (f) => {
    Tr("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: v }) => v).join() !== r.map(({ type: v }) => v).join()) throw new ke("versionConflict", "edit not made", null);
      return { effects: f(m) };
    });
  };
  for (const [f, h] of r.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = Sd(h.type), ia.some((j) => j === h.type) && (v.dataset.i18n = `effects.${h.type}`), m.append(v);
    const b = W0(h);
    b.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const S = document.createElement("span");
      S.className = "effect-input-host";
      const C = `effect-${t.id}-${f}-${j.name}`;
      return Ee.push(Jt(S, {
        id: C,
        label: () => `${Sd(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (I) => {
          I.dataset.field = j.name;
        },
        onCommit: (I) => {
          const A = j.kind === "color" ? I.trim() : Number(I);
          typeof A == "number" && !Number.isFinite(A) || s((P) => P.map(($, R) => R === f ? { ...$, [j.name]: A } : $));
        }
      })), S;
    };
    if (b.length === 1 && b[0])
      m.append(x(b[0]));
    else if (b.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const S of b) {
        const C = document.createElement("label");
        C.className = "effect-field";
        const I = document.createElement("span");
        I.textContent = S.name, C.append(I, x(S)), j.append(C);
      }
      m.append(j);
    }
    const w = (j) => {
      s((S) => {
        const C = [...S], I = C[f], A = C[j];
        return !I || !A || (C[f] = A, C[j] = I), C;
      });
    }, E = (j, S, C, I, A) => {
      const P = document.createElement("span");
      return P.style.display = "contents", Ee.push(St(P, {
        id: `effect-action-${t.id}-${f}-${j}`,
        className: j,
        label: S,
        title: S,
        icon: C,
        disabled: I,
        onClick: A
      })), P;
    };
    m.append(
      E("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => w(f - 1)),
      E("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === r.length - 1, () => w(f + 1)),
      E("small effect-remove", u("effects.remove"), "ph-trash", n, () => s((j) => j.filter((S, C) => C !== f)))
    ), o.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (f) => Tr("effects", t.id, (h) => ({ effects: [...h.effects ?? [], U0(f)] }));
  let c = ia[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Jt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: ia.map((f) => ({ value: f, label: () => Sd(f) })),
    onCommit: (f) => {
      c = f;
    }
  }));
  const p = document.createElement("span");
  p.style.display = "contents", Ee.push(St(p, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const f = k.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, p), o.append(a), Ee.push($b(o, { kind: "effects", disabled: n, choose: i }));
}
function fR(e, t, n) {
  const r = as(e, "Presets");
  if (y.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = u("presets.none"), r.append(a);
  }
  for (const a of y.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ee.push(St(d, {
      id: `preset-apply-${++Dr}`,
      label: () => u("common.apply"),
      className: "small",
      disabled: n,
      onClick: () => {
        be(`apply ${a.name}`, {
          op: "applyPreset",
          id: t.id,
          preset: a.name
        });
      }
    })), i.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(St(p, {
      id: `preset-remove-${++Dr}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        be(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(p), r.append(i);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(St(s, {
    id: `preset-save-${++Dr}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = br("dialog", [t.id]);
      Ya("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        wr(a, () => {
          be(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Sj(t) }
          });
        });
      });
    }
  })), o.append(s), r.append(o);
}
function pR(e, t) {
  const n = as(e, "Slots");
  for (const i of y.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(St(p, {
      id: `slot-edit-${++Dr}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => hR(c, i)
    })), c.append(p);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(St(f, {
      id: `slot-remove-${++Dr}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        be(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), c.append(f), n.append(c);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  let o = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(Jt(s, {
    id: `slot-kind-${++Dr}`,
    label: () => u("slots.kind"),
    value: o,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      o = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(St(a, {
    id: `slot-offer-${++Dr}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const i = br("dialog", [t.id]), c = o;
      Ya("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        wr(i, () => {
          be(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), r.append(s, a), n.append(r);
}
function hR(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), r = document.createElement("span"), o = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, r, o, s, a]) d.style.display = "contents";
  e.append(n, r, o, s, a);
  const i = ++Dr;
  Ee.push(Jt(n, {
    id: `slot-edit-name-${i}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(Jt(r, {
    id: `slot-edit-kind-${i}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(Jt(o, {
    id: `slot-edit-layer-${i}`,
    label: () => u("slots.layerId"),
    title: () => u("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    const p = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    if (!(d && !p)) {
      if (delete e.dataset.draft, Qe = null, !d) {
        it();
        return;
      }
      be(`update slot ${t.name}`, {
        op: "updateSlot",
        name: t.name,
        slot: {
          name: p,
          layer: e.querySelector(".slot-edit-layer")?.value.trim() || t.layer,
          kind: e.querySelector(".slot-edit-kind")?.value ?? t.kind ?? "text",
          description: t.description,
          required: t.required ?? !1
        }
      });
    }
  };
  Ee.push(St(s, {
    id: `slot-edit-save-${i}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(St(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let xu = 0;
async function mR() {
  if (!y.project) return;
  const e = ++xu, t = await B0(y.project);
  e === xu && (Mn = t, Do(), Wt(), jl());
}
function Ew(e) {
  return y.document ? Kr(y.document).get(e.id) ?? e : e;
}
function jm(e, t) {
  const { x: n, y: r } = Ew(e).transform, o = (t.x ?? n) - n, s = (t.y ?? r) - r;
  return o === 0 && s === 0 ? null : { op: "move", id: e.id, dx: o, dy: s };
}
function Sm(e, t) {
  const n = Ew(e).transform, { width: r, height: o } = { width: n.width, height: n.height, ...t };
  return r === n.width && o === n.height ? null : { op: "resize", id: e.id, width: r, height: o };
}
function gR(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((r) => r !== "op" && r !== "id" && r !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const yn = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), Xi = /* @__PURE__ */ new WeakMap();
function Ot(e) {
  let t = Xi.get(e);
  return t || (t = structuredClone(e), og(t, dt(e)), Xi.set(e, t), Xi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Et.writing && e.preventDefault();
});
function ks(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", dt(e) ?? String(Re(e))]]);
  const r = new Map(Oe(Ne(e)).map((a) => [a.layer.id, a])), o = /* @__PURE__ */ new Map(), s = (a) => (o.has(a) || o.set(a, [...r.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), o.get(a));
  return new Map(t.map((a) => {
    const i = [], c = r.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = r.get(d.parent ?? "")) {
      const { id: p, transform: f, visible: h, locked: m, protected: v, readOnly: b } = d.layer;
      if (i.push([p, f, h, m, v, b]), d === c) continue;
      const { clip: x, opacity: w, blendMode: E, effects: j } = d.layer;
      i.push(n ? [x, w, E, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function $o(e, t = null, n = !1) {
  if (!e || !y.document || !Ue(e)) return null;
  const r = Ot(y.document);
  return { target: e, ids: t, content: n, seen: ks(r, { ids: t, content: n }), broken: !1, checked: r };
}
function Fs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = ks(t, e);
  return [...e.seen].every(([r, o]) => o && n.get(r) === o) ? (e.checked = t, !0) : !1;
}
function Nw() {
  return [...[...yn].map(({ basis: e }) => e), ...bn, ...bs.commands().map(({ basis: e }) => e), Pa.held()?.basis, y.drag?.basis, Lt?.basis].filter((e) => e != null);
}
function Pw(e, t) {
  if (e.id === t.id) {
    for (const n of Nw()) {
      if (n.broken || n.target.project !== y.project || n.target.document !== t.id) continue;
      const r = ks(e, n), o = ks(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === r.get(s) && n.seen.set(s, o.get(s));
      n.checked = null;
    }
    for (const { capture: n } of vo.values()) {
      if (n.project !== y.project || n.document !== t.id || n.version !== Re(e) || (n.revision ?? null) !== dt(e)) continue;
      const r = (s) => {
        const a = Kr(s).get(n.layer);
        return a?.type === "text" ? JSON.stringify([a.text, a.runs ?? []]) : null;
      }, o = r(t);
      o !== null && o === r(e) && Object.assign(n, { version: Re(t), revision: dt(t) ?? void 0 });
    }
  }
}
const en = /* @__PURE__ */ new Map();
let Br = null;
function br(e, t = y.selection) {
  const n = en.get(e);
  n && bn.delete(n), en.delete(e);
  const r = $o(lt(), [...t], !0);
  return r && (en.set(e, r), bn.add(r)), r;
}
function wr(e, t, n = "content") {
  if (!e) return !1;
  const r = y.document && Ue(e.target) ? Ot(y.document) : null, o = r && ks(r, e);
  if (!(r && o && (n === "page" || (n === "layers" ? [...o.values()].every(Boolean) : Fs(e, r)))))
    return Ml(e), qt("command", new ke(r ? "versionConflict" : y.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Br;
  Br = e;
  try {
    t();
  } finally {
    Br = a;
  }
  return !0;
}
function Ml(e) {
  if (e === en.get("dialog") || e === en.get("rename") || !y.document || !Ue(e.target)) return;
  Object.assign(e, { seen: ks(Ot(y.document), e), broken: !1, checked: null });
  const t = en.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Ml(t);
}
function Ic() {
  const e = kt(), t = bs.held();
  t || (k.deleteLayer.disabled = e.length === 0 || e.some((s) => !Tt(s)), k.groupLayers.disabled = e.length < 2 || e.some((s) => !Tt(s)));
  const n = en.get("tools");
  if (!e.length) {
    n && bn.delete(n), en.delete("tools"), t || xl.set([], !1);
    return;
  }
  const o = n && n.ids?.join() === y.selection.join() && Ue(n.target) ? n : br("tools");
  t || xl.set(Oc(e, o), e.some((s) => !!s.protected));
}
function vR(e) {
  const t = en.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, r = Oc(kt(), n).find((o) => o.kind === "item" && o.key === e.dataset.selectionAction);
  return r?.kind === "item" && !r.disabled ? { basis: n, run: r.run } : null;
}
let es = null;
async function ju(e, t, n) {
  es = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    es = null;
  }
}
function ei(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Su(e) {
  if (yn.delete(e), e.dropped = !0, !ei(e) || !e.basis) return;
  const t = new Map(y.document && Ue(e.target) ? Oe(Ne(y.document)).map(({ layer: o, parent: s }) => [o.id, s]) : []), n = (o, s) => {
    for (let a = o; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, r = [...yn];
  for (const o of Nw()) {
    if (o.broken || o.target.project !== e.target.project || o.target.document !== e.target.document) continue;
    const s = r.find((a) => a.basis === o);
    (s?.layers ?? o.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (o.broken = !0, s && Su(s));
  }
}
function rp(e) {
  const t = [...yn].filter((r) => r.target.project === y.project && r.target.document === e.id && ei(r));
  if (!t.length && !Xi.has(e)) return !1;
  const n = new Map(Oe(Ne(e)).map(({ layer: r }) => [r.id, r]));
  for (const { layer: r } of Oe(Ne(Ot(e)))) {
    const o = n.get(r.id);
    o && (o.transform = { ...r.transform });
  }
  for (const r of t.flatMap(({ operations: o }) => o)) {
    if (r.op !== "move" && r.op !== "resize" && r.op !== "rotate") continue;
    const o = n.get(r.id);
    o && (r.op === "move" ? (o.transform.x += r.dx, o.transform.y += r.dy) : r.op === "resize" ? (o.transform.width = r.width, o.transform.height = r.height) : o.transform.rotation = r.degrees);
  }
  return t.length > 0;
}
function Cs(e, t, n = sR(e, t)) {
  const r = { target: e, operations: t, layers: yR(t), basis: n, dropped: !1, started: ++Fb, selection: y.selection, opened: Br };
  return yn.add(r), y.document && Ue(e) && ei(r) && rp(y.document) && gt(), r;
}
function yR(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: r } = t;
    return [n, ...Array.isArray(r) ? r : []].filter((o) => typeof o == "string");
  }))];
}
async function bR(e, t) {
  const n = yn.has(e) && ei(e);
  if (Su(e), !y.document || !Ue(e.target) || (n && (dn(), rp(y.document), Wt(), gt(), y.drag && (y.drag.previewActive = !1), Ow()), it(), mo(t) && !dg(t) && !(t instanceof ke && t.code === "versionConflict"))) return;
  let r;
  try {
    r = await Tw(e.target);
  } catch {
    return;
  }
  if (t instanceof $a) {
    t.pageRead = !0;
    for (const o of [...yn])
      o.target.project === e.target.project && o.target.document === e.target.document && o.basis && !Fs(o.basis, r) && Su(o);
  }
}
async function Tw(e) {
  const t = await Fa(e.project, at(e));
  return Ue(e) && Ao(t), Ot(t);
}
async function wR(e, t, n = () => !0) {
  if (e.dropped) throw new ke("editDropped", "an edit before this one was not saved", null);
  const { target: r, basis: o } = e, s = !!o?.ids;
  let a, i;
  try {
    i = Ot($T(r));
    const c = (d) => {
      if (!o) throw new ke("editNotSentPage", "edit not sent", null);
      if (!Fs(o, d) || !n(d)) throw new ke(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(r, i);
        break;
      } catch (p) {
        if (!s || d === 0 || !(p instanceof ke && p.code === "versionConflict")) throw p;
        i = await Tw(r), c(i);
      }
  } catch (c) {
    throw await bR(e, c), c;
  }
  if (yn.delete(e), a.created?.length && Ue(r) && xR(e) && (y.selection = Rw = a.created), !a.document) await ju(i, a, () => Rt());
  else if (Ue(r)) {
    const { document: c } = a;
    await ju(i, a, async () => Ao(c));
  }
  return a;
}
let Rw = null;
function xR(e) {
  if (Zt.isOpen() || za() || lo.isOpen() || y.editingText) return !1;
  if (y.selection === Rw) return !0;
  const t = new Set(Oe(y.document ? Ne(y.document) : []).map(({ layer: n }) => n.id));
  return y.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function ti(e, t, n, { key: r = null, needs: o, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Et.enqueue({
    label: e,
    coalesceKey: r,
    edits: t.target.project,
    run: async () => {
      const d = await wR(t, n, o);
      c = !0, (s || !xa || t.started > _b) && (xa = !1, s ? s(d) : ve(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof ke && d.code === "editDropped") && !i && qt(e, d), t.opened && Ml(t.opened);
      const f = en.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && Ml(f), a?.(d);
    },
    onSuperseded: () => {
      yn.delete(t);
    }
  }), c;
}
function kd(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: dt(Ot(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function jR(e) {
  const t = DP(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const r = await Et.outcome("apply runs", async () => {
    const o = e.capture;
    if (y.project !== o.project || y.document?.id !== o.document) throw new Error(u("runs.notSent"));
    const s = Oe(Ne(y.document)).find((d) => d.layer.id === o.layer)?.layer;
    if (!s || xs(s)) throw new Error(u("runs.notSent"));
    const a = Ot(y.document), i = await No(o.project, at(o), t, o.version, !1, o.revision ?? null);
    n = !0;
    const c = i.document ?? await Fa(o.project, at(o));
    if (y.project !== o.project || y.document?.id !== o.document) throw new Error(u("runs.notSent"));
    vo.delete(Ec(o)), Pw(a, c), Ao(c), ve(u("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return r.status === "applied" ? { status: "applied" } : (qt("apply runs", r.error), { status: n ? "committed" : r.error instanceof ke && !dg(r.error) ? "refused" : "unknown", error: n ? u("runs.committed") : r.error instanceof ke ? $s(r.error) : `${u("runs.failed")} ${String(r.error)}` });
}
function SR(e, t) {
  if (t.op === "rename") return (Kr(e).get(t.id)?.name ?? "") === (t.name ?? "");
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = Kr(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([r, o]) => r === "op" || (r === "fill" || r === "color" ? Rb(n[r], o) : JSON.stringify(n[r]) === JSON.stringify(o))) : !1;
}
async function be(e, t, n, r = lt(), o) {
  if (!r) return;
  const s = typeof t == "function";
  await ti(
    e,
    Cs(r, s ? [] : [t], o),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || SR(i, c) ? { version: Re(i), revision: dt(i) ?? void 0 } : No(a.project, at(a), c, Re(i), !1, dt(i));
    },
    { key: s || o ? null : gR(t), onRefusal: n }
  );
}
async function kR(e, t) {
  await wn(e, t);
}
async function wn(e, t, n = lt(), r, o) {
  !n || t.length === 0 || await ti(
    e,
    Cs(n, t, r),
    (s, a) => mg(s.project, at(s), e, t, Re(a), dt(a)),
    { needs: o }
  );
}
function Iw(e) {
  const t = Cc(e.map(({ layer: r, x: o, y: s, width: a, height: i }) => ({ x: o, y: s, width: a, height: i, rotation: r.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
  return {
    // The handles of one layer turn with it, so they use its own box.
    bounds: n ? { x: n.x, y: n.y, width: n.width, height: n.height } : t,
    box: t,
    origins: e.map(({ layer: r, x: o, y: s, width: a, height: i }) => ({
      id: r.id,
      x: r.transform.x,
      y: r.transform.y,
      absoluteX: o,
      absoluteY: s,
      width: a,
      height: i,
      rotation: r.transform.rotation ?? 0,
      layer: structuredClone(r)
    }))
  };
}
function Cd(e, t, n, r) {
  if (e.button !== 0 || (e.preventDefault(), !y.document || k.canvas.getBoundingClientRect().width === 0) || y.drag && y.drag.pointerId !== e.pointerId || n === "resize" && !mu()) return;
  xo();
  const o = k.canvas, s = k.canvas.getBoundingClientRect();
  if (y.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: n,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: o,
    project: y.project,
    document: y.document.id,
    version: Re(y.document),
    basis: $o(lt(), t.map(({ layer: a }) => a.id)),
    generation: ++qf,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: ap() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Iw(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !CR(y.drag)) {
    $n !== null && dn(), ku(y.drag);
    const a = on;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && on === a && ku(y.drag);
    });
  }
  try {
    o.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && fn();
  }
}
function CR(e) {
  return e.mode !== "move" || !y.document || ja === null || $n !== Re(y.document) ? !1 : (e.adoptedDelta = ja, e.previewActive = !0, Lc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function op(e) {
  return !y.project || !y.document ? null : `${y.project}:${Kn}:${[...e].sort().join(",")}`;
}
function Mw() {
  const e = on;
  if (on = null, !!e) {
    e.baseUrl && !io.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !io.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) io.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function sp(e) {
  const t = op(e);
  if (!t || !y.project || !y.document) return;
  if (on?.key === t) return on.pending;
  Mw();
  const n = y.project, r = Re(y.document), o = Lo(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return on = s, s.pending = Promise.all([
    ol(ho(n, r, o, { exclude: e, encode: "fast" })),
    ol(ho(n, r, o, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (on !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    on === s && (on = null);
  }), s.pending;
}
function ku(e) {
  if (e.mode === "resize") {
    Al(e);
    return;
  }
  const t = on;
  if (e.previewActive || t?.key !== op(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const r = document.createElement("img");
  r.id = "drag-preview-selection", r.className = "drag-preview-image drag-preview-selection", r.alt = "", r.src = t.selectionUrl, k.overlay.before(n, r), k.canvasImage.classList.add("drag-preview-hidden"), io = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Lc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function dn() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), k.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of io) URL.revokeObjectURL(e);
  io = [], $n = null, ja = null, Mw();
}
function Ra(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Mc(e) {
  return !e.cancelled && e.generation === qf && Ue(e) && y.document !== null && e.basis !== null && Fs(e.basis, Ot(y.document));
}
function Ia(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function xo() {
  const e = y.drag?.mode === "resize" ? y.drag : Lt;
  e && (e.cancelled = !0, qf += 1, y.drag === e && (y.drag = null), Lt = null, Ia(e), dn(), delete k.canvas.dataset.resizePreview, gt());
}
function fn() {
  const e = y.drag;
  if (!e || e.mode === "resize") return xo();
  e.cancelled = !0, y.drag = null, Ia(e), e.adoptedDelta ? Lc(e, 0, 0) : dn(), gt();
}
function Aw(e, t, n) {
  const r = j1(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Ra(e), centre: e.alt },
    e.origins
  ), o = e.measurement;
  return r && o?.height !== void 0 && o.width === r.width && o.epoch === e.epoch && !Ra(e) && (r.y += (r.height - o.height) / 2, r.height = o.height), r && Object.values(r).every(Number.isFinite) ? r : null;
}
function Lw(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : _y(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function ER(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ra(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const r = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = r, r.pending = pg(e.project, n.id, t.width).then((o) => {
    if (!Mc(e) || e.measurement !== r || e.epoch !== r.epoch || Ra(e)) return;
    const s = Math.max(1, Math.ceil(o.height));
    Number.isFinite(s) && (r.height = s, y.drag === e && Ac(e));
  }).catch(() => {
  });
}
function sa(e) {
  (e.previewActive || $n !== null || document.querySelector(".drag-preview-image")) && dn(), e.previewActive = !1, k.canvas.dataset.resizePreview = "handles-only";
}
function Al(e) {
  if (!y.document || e.cancelled || !Mc(e)) return;
  const t = e.next, n = S1(y.document, e.ids), r = t ? Lw(e, t) : [], o = r.some(({ origin: p, next: f }) => [
    { x: p.absoluteX, y: p.absoluteY, width: p.width, height: p.height },
    f
  ].some((h) => {
    const m = Af({ ...h, rotation: p.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > y.document.canvas.width || m.y + m.height > y.document.canvas.height;
  })), s = k.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height, i = [...yn].some((p) => Ue(p.target) && ei(p));
  if (!t || !n || o || !a || i) {
    sa(e);
    return;
  }
  const c = on;
  if (!c || c.key !== op(e.ids) || !c.baseUrl) {
    sa(e), sp(e.ids).then(() => {
      y.drag === e && Al(e);
    });
    return;
  }
  if (!c.items) {
    sa(e), c.itemsPending ??= (async () => {
      const p = [];
      try {
        for (const f of n) p.push({ id: f.id, url: await ol(ho(e.project, e.version, Lo(), { only: [f.id], encode: "fast" })) });
        if (on !== c) {
          for (const f of p) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = p, y.drag === e && Al(e);
      } catch {
        for (const f of p) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((p) => {
    const f = r.find(({ origin: h }) => h.id === p.id);
    return k1(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (d.some((p) => !p)) {
    sa(e);
    return;
  }
  if (!e.previewActive) {
    const p = document.createElement("img");
    p.id = "drag-preview-base", p.className = "drag-preview-image", p.alt = "", p.src = c.baseUrl, p.style.objectFit = "contain", k.overlay.before(p);
    for (const f of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", k.overlay.before(h);
    }
    k.canvasImage.classList.add("drag-preview-hidden"), io = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let p = 0; p < c.items.length; p += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[p].id)}"]`), h = d[p];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / y.document.canvas.width},${h[5] * s.height / y.document.canvas.height})`;
  }
  k.canvas.dataset.resizePreview = "items";
}
function Ac(e) {
  if (!Mc(e)) {
    ip(e);
    return;
  }
  const t = Aw(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    sa(e);
    return;
  }
  ER(e, t);
  const n = k.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Al(e);
}
function Lc(e, t, n) {
  if (e.mode === "resize") {
    Ac(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const r = document.getElementById("drag-preview-selection");
  if (!r) return;
  const o = y.document.canvas;
  r.style.transformOrigin = "0 0", e.mode === "move" ? r.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / o.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / o.height * 100}%)` : (r.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / o.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / o.height * 100}%`, r.style.transform = `rotate(${e.turn}deg)`);
}
function ap() {
  const e = k.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function $w(e) {
  const t = y.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), fn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const r = n || e.ctrlKey || e.metaKey;
    return r !== t.free && (t.free = r, Es(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Dw(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Es(t), !0);
}
function Dw(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function NR() {
  const e = jo(), t = zs(), n = k.canvas.getBoundingClientRect(), r = ap(), o = Math.floor((e.left + t.left - n.left) * r), s = Math.floor((e.top + t.top - n.top) * r);
  return {
    x: o,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * r) - o,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * r) - s
  };
}
function km(e) {
  const { snap: t, guides: n, margins: r } = Eo();
  if (!y.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const o = Xf(y.document), s = NR(), a = `${Kn}:${n}:${r}:${Object.values(s).join()}:${o === y.document.canvas ? "" : JSON.stringify(o.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: Sb({ canvas: o, layers: Ne(y.document), moving: new Set(e.ids), guides: n, margins: r, view: s }) }), e.snap.lines;
}
function Cm({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const r = Sb({ canvas: n.canvas, layers: Ne(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((o) => lP(r, o));
  };
}
function PR(e) {
  if (!y.document || !Ue(e)) return !1;
  const t = Oe(Ne(y.document)), n = e.ids.flatMap((r) => {
    const o = t.find(({ layer: p }) => p.id === r), s = o ? np(t, o.parent) : null;
    if (!o || !s || !Tt(o.layer)) return [];
    const { x: a, y: i, width: c, height: d } = o.layer.transform;
    return [{ layer: o.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Iw(n)), !0);
}
function ip(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  y.drag ? fn() : xo(), !t && (Bb(), ve(u("status.layersChanged"), "error"));
}
function Ow() {
  const e = y.drag ?? Lt;
  if (!(!e || !y.document)) {
    if (!e.basis || !Fs(e.basis, Ot(y.document)) || !PR(e)) {
      ip(e);
      return;
    }
    if (e.version = Re(y.document), e.snap = void 0, y.drag !== e) return Ac(e);
    !e.previewActive && e.mode !== "resize" && sp(e.ids).then(() => {
      y.drag === e && ku(e);
    }), e.moved && Es(e);
  }
}
let Js = { key: "", nodes: [] };
function zw(e) {
  if (!y.document) return;
  const { canvas: t } = y.document, n = e.map(({ axis: r, at: o }) => `${r}${o}`).join();
  if (!(n === Js.key && Js.nodes.every((r) => r.isConnected))) {
    for (const r of Js.nodes) r.remove();
    Js = { key: n, nodes: e.map(({ axis: r, at: o }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${r}`, s.dataset.position = String(o), s.dataset.paper = G0(t.background) ? "dark" : "light", s.style[r === "vertical" ? "left" : "top"] = fg(t, { axis: r, position: o }), s;
    }) }, k.overlay.append(...Js.nodes);
  }
}
function Es(e, t) {
  if (!y.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Dw(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= iP)) return;
  const n = k.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const r = ap(), { start: o } = e, s = (d, p, f, h) => r === o.scale ? (d - p - (f - h)) * r : (d - f) * r - (p - h) * o.scale;
  let a = s(e.pointer.x, e.startX, n.left, o.left), i = s(e.pointer.y, e.startY, n.top, o.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = cP(e.box, a, i, km(e), Wh * r));
  else if (e.mode === "resize") {
    const d = km(e);
    d && ({ dx: a, dy: i, marks: e.marks } = dP(e.box, e.handle ?? "se", a, i, { ratio: Ra(e), centre: e.alt }, d, Wh * r));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, p = { x: (e.startX - o.left) * o.scale - d.x, y: (e.startY - o.top) * o.scale - d.y };
    e.turn = (Math.atan2(p.y + i, p.x + a) - Math.atan2(p.y, p.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Lc(e, a, i), e.mode === "resize") {
    if (y.drag !== e) return;
    e.marks = e.next ? uP(e.next, e.marks) : [];
  }
  zw(e.marks);
  const c = k.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / y.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / y.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Fw(e) {
  if (!y.document || e.length < 2) return [...e];
  const t = new Map(Oe(Ne(y.document)).map(({ layer: n, parent: r }) => [n.id, r]));
  return e.filter((n) => {
    for (let r = t.get(n); r; r = t.get(r)) if (e.includes(r)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  y.drag && e.pointerId === y.drag.pointerId && Es(y.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId || (Es(t, e), y.drag !== t)) return;
  if (zw([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Ac(t), y.drag = null, Lt = t, Ia(t), await t.measurement?.pending, Lt !== t) return;
    if (!Mc(t)) {
      ip(t);
      return;
    }
    if (t.invalid) {
      xo();
      return;
    }
    const s = Aw(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      xo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Lt = null, dn(), gt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Lw(t, s)) {
      const d = c.x - i.absoluteX, p = c.y - i.absoluteY;
      (d !== 0 || p !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: p }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Lt = null, !a.length) {
      dn(), gt();
      return;
    }
    $n = t.previewActive ? t.version + 1 : null, ja = null, await wn("resize selection", a, t, t.basis, Cm(t)), delete k.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, Ia(t);
  const { x: n, y: r } = t.lastDelta ?? { x: 0, y: 0 }, o = t.mode === "move" ? n === 0 && r === 0 ? [] : Fw(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: r })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!o.length) {
    $n === null && dn();
    return;
  }
  $n = Re(y.document) + 1, ja = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + r } : null, wn(t.mode === "move" ? "move selection" : "rotate selection", o, t, t.basis, Cm(t));
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && fn();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && fn();
}, !0);
window.addEventListener("blur", fn);
function Ns() {
  if (!y.document) return [];
  const e = Oe(Ne(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!On().includes(t.id)) return [];
    const r = tp(e, n);
    return r ? [{
      layer: t,
      x: t.transform.x + r.x,
      y: t.transform.y + r.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Em(e = Ns()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Cc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function _w(e = Ns()) {
  return e.length === 0 ? null : Cc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function lp(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function jo() {
  const e = k.stageViewport.getBoundingClientRect();
  return {
    left: e.left + k.stageViewport.clientLeft,
    top: e.top + k.stageViewport.clientTop,
    width: k.stageViewport.clientWidth,
    height: k.stageViewport.clientHeight
  };
}
function TR() {
  const e = jo();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Bw() {
  if (!y.document) return;
  xl.reposition(), k.stageViewport.classList.add("has-canvas"), k.stageViewport.classList.toggle("at-fit", y.zoom === null), k.stage.classList.add("has-canvas");
  const e = zs(), t = Lf(y.document.canvas, y.zoom ?? Za(e)), n = jo();
  bu = { width: n.width, height: n.height };
  const r = Ky(n, e, gw, window.devicePixelRatio || 1), o = ow(r, rw(t));
  Zf = { insets: e, margins: o, pasteboard: r }, Cl = t.scale, co = t, wo = { x: e.left + o.left, y: e.top + o.top }, k.canvas.style.width = `${t.width}px`, k.canvas.style.height = `${t.height}px`, k.canvas.style.margin = `${o.top}px ${o.right}px ${o.bottom}px ${o.left}px`, k.canvas.style.setProperty("--canvas-scale", String(t.scale)), k.stage.style.width = `${e.left + o.left + t.width + o.right + e.right}px`, k.stage.style.height = `${e.top + o.top + t.height + o.bottom + e.bottom}px`, sw(t);
}
function RR() {
  k.stageViewport.classList.remove("has-canvas", "at-fit"), k.stage.classList.remove("has-canvas"), k.stage.style.width = "", k.stage.style.height = "", k.canvas.style.margin = "";
}
let Ed = null;
function IR() {
  const e = window.devicePixelRatio || 1;
  if (Ed?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Ed = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Ed;
}
function MR() {
  if (!y.document) return { x: 0, y: 0 };
  const e = zs(), t = Lf(y.document.canvas, y.zoom ?? Za(e));
  return {
    x: e.left + (k.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (k.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function cp(e) {
  const t = window.devicePixelRatio || 1, n = (r) => Math.round(r * t) / t;
  k.stageViewport.scrollLeft = n(wo.x - e.x), k.stageViewport.scrollTop = n(wo.y - e.y), ir = { left: k.stageViewport.scrollLeft, top: k.stageViewport.scrollTop }, Os(!0);
}
function ni() {
  if (!y.document || !ir) return !1;
  const e = k.stageViewport.scrollLeft, t = k.stageViewport.scrollTop;
  return Math.abs(e - ir.left) < 0.75 && Math.abs(t - ir.top) < 0.75 ? !1 : (ir = { left: e, top: t }, y.pan = { x: wo.x - e, y: wo.y - t }, !0);
}
function dp(e) {
  const t = e === null ? u("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  k.zoomValue.textContent !== t && (k.zoomValue.textContent = t);
}
function Ps() {
  y.document && (Xn(), ni(), Bw(), cp(y.pan ?? MR()), dp(y.zoom), k.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(Za() * 100)) }) : u("canvas.zoomResetFit"), Os());
}
function $c() {
  !y.document || k.canvas.hidden || (y.zoom === null && (y.pan = null), Ps(), xr());
}
function Vw() {
  pr !== 0 && window.cancelAnimationFrame(pr), pr = 0, Dt = null, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), window.clearTimeout(_r), _r = 0, Ja.clearWaiting(), sr.clearWaiting(), wu = null, ir = null, Zf = null, co = null, Ht.layout(null), In();
}
function xr() {
  window.clearTimeout(_r), _r = window.setTimeout(() => {
    _r = 0, Xn(), eR(), Os(), In();
  }, YT), In();
}
function Dc() {
  if (!y.document || k.canvas.hidden) return null;
  const e = Dt;
  if (e) {
    if (e.stale) {
      const r = k.canvas.getBoundingClientRect();
      e.left = r.left - e.painted.x, e.top = r.top - e.painted.y, e.view = jo(), e.stale = !1;
    }
    return e;
  }
  const t = lp(k.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Qa();
  return Dt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: jo(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, k.canvas.classList.add("camera-moving"), Dt;
}
function Hw(e) {
  const t = Zf;
  if (!t || !y.document) return;
  const n = e.zoomed ? Lf(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let r = e.view, o = t.margins;
  if (e.zoomed && y.zoom === null) {
    const i = IR();
    r = { ...r, width: Math.max(1, r.width - i.x), height: Math.max(1, r.height - i.y) }, o = Ky(r, t.insets, gw, window.devicePixelRatio || 1);
  } else e.zoomed && (o = t.pasteboard);
  e.zoomed && "scale" in n && (o = ow(o, rw(n)));
  const s = $1(r, n, t.insets, o), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function qw() {
  pr === 0 && (pr = window.requestAnimationFrame(() => {
    pr = 0, AR();
  }));
}
function AR() {
  const e = Dt;
  e && (k.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && dp(e.zoom), Os(!0));
}
function LR(e, t, n) {
  const r = Dc();
  r && (Ww(r, r.zoom * e, t, n), qw(), xr());
}
function Ww(e, t, n, r) {
  const o = pl(t), s = o / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = r - e.top - (r - e.top - e.y) * s, e.zoom = o, e.zoomed = !0), Hw(e);
}
function $R(e, t) {
  const n = Dc();
  if (!n) {
    k.stageViewport.scrollLeft -= e, k.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && BT(), n.x += e, n.y += t, Hw(n), qw(), xr();
}
function Xn() {
  const e = Dt;
  e && (e.stale && Dc(), Dt = null, pr !== 0 && window.cancelAnimationFrame(pr), pr = 0, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Bw(), cp(y.pan), dp(y.zoom), k.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(Za() * 100)) }) : u("canvas.zoomResetFit"), In()));
}
function _s(e, t = TR()) {
  if (!y.document) return;
  if (Xn(), e === null) {
    y.zoom = null, y.pan = null, Ps(), xr();
    return;
  }
  const n = Dc();
  n ? (Ww(n, e, t.x, t.y), n.zoomed = !0, n.zoom = pl(n.zoom), Xn()) : (y.zoom = pl(e), Ps()), xr();
}
function So(e) {
  const t = lt();
  if (!y.document || !t) return;
  const n = Oe(Ne(y.document)), r = n.find(({ layer: x }) => x.id === e), o = r?.layer;
  if (o?.type !== "text" || !Tt(o)) return;
  const s = tp(n, r?.parent ?? null), a = $o(t);
  if (!s || !a) return;
  k.overlay.querySelector(".inline-text-editor")?.remove();
  const i = DR(t, o.id), c = Ti.get(i), d = c !== void 0 && c.from !== o.text, p = document.createElement("textarea");
  p.className = "inline-text-editor", p.value = c?.text ?? o.text, p.setAttribute("aria-label", u("canvas.editText")), p.dataset.i18nAttr = "aria-label:canvas.editText", p.style.left = `${(o.transform.x + s.x) / y.document.canvas.width * 100}%`, p.style.top = `${(o.transform.y + s.y) / y.document.canvas.height * 100}%`, p.style.width = `${o.transform.width / y.document.canvas.width * 100}%`, p.style.height = `${o.transform.height / y.document.canvas.height * 100}%`, p.style.transformOrigin = "center", p.style.transform = `rotate(${o.transform.rotation ?? 0}deg)`, p.style.fontFamily = o.fontFamily, p.style.fontSize = `max(12px, calc(${o.fontSize}px * var(--canvas-scale, 1)))`, p.style.lineHeight = String(o.lineHeight ?? 1.2), p.style.textAlign = o.align ?? "left", p.style.color = TT(o.color) ?? "#000000", k.overlay.append(p);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = u("status.textDraftOld"), f.style.left = p.style.left, f.style.top = p.style.top, p.setAttribute("aria-describedby", f.id), k.overlay.append(f));
  const h = y;
  h.editingText = { id: o.id, original: o.text }, bn.add(a), p.focus(), p.select();
  let m = !1, v = c !== void 0;
  p.addEventListener("input", () => {
    v = !0;
  });
  const b = (x) => {
    if (m) return;
    m = !0;
    const w = p.value;
    if (p.remove(), f.remove(), h.editingText = null, Ll = null, bn.delete(a), x === "leave" && d && w !== o.text) {
      Ti.set(i, { text: w, from: c.from }), ve(u("status.textKept"), "error"), gt();
      return;
    }
    if (Ti.delete(i), x === "discard" || !v) return gt();
    be("edit text", { op: "update", id: o.id, text: w }, (E) => {
      const j = y.document && Ue(t) ? y.document : null, S = j && Oe(Ne(j)).find((C) => C.layer.id === o.id)?.layer;
      if (!(S?.type === "text" && S.text === w)) {
        if (j && !S) {
          ve(u("status.textLayerGone", { text: w }), "error");
          return;
        }
        Ti.set(i, { text: w, from: o.text }), S?.type === "text" && !y.drag && !Lt && !y.editingText && !Et.size && So(S.id), y.editingText?.id !== o.id ? ve(u("status.textKept"), "error") : E instanceof ke && E.code === "versionConflict" && ve(u("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Ll = () => b("leave"), p.addEventListener("keydown", (x) => {
    x.key === "Escape" ? (x.preventDefault(), b("discard")) : x.key === "Enter" && (x.ctrlKey || x.metaKey) && (x.preventDefault(), b("save"));
  }), p.addEventListener("blur", () => b("leave"));
}
let Ll = null;
const Ti = /* @__PURE__ */ new Map(), DR = (e, t) => `${e.project}
${e.document}
${t}`;
function ri(e) {
  let t = za() ? en.get("popover") : void 0;
  const n = y.document;
  if (t && !(n && Ue(t.target) && Oe(Ne(n)).some(({ layer: o }) => t.ids.includes(o.id))) && (gg(!1), t = void 0), !t) return ll(() => Nm(e, null));
  const r = Br;
  Br = t;
  try {
    ll(() => Nm(kt(), t));
  } finally {
    Br = r;
  }
}
function Nm(e, t) {
  for (const s of Nd) s();
  Nd = [];
  const n = Ns(), r = Em(n);
  if (!r || e.length === 0) return;
  const o = [
    ["X", r.x, "x"],
    ["Y", r.y, "y"],
    ["W", r.width, "width"],
    ["H", r.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of o) {
    const c = Jt(k.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((p) => !Tt(p)) || i === "rotation" && e.length > 1,
      onCommit: (p) => {
        const f = Number(p);
        Number.isFinite(f) && !wr(t, () => d(f)) && it();
      }
    }), d = (p) => {
      const f = Ns(), h = Em(f), m = kt();
      if (!h) return;
      const v = i === "rotation" ? m[0]?.transform.rotation ?? 0 : h[i];
      if (Math.round(v * 10) / 10 !== p)
        if (i === "x" || i === "y") {
          const b = i === "x" ? p - h.x : 0, x = i === "y" ? p - h.y : 0;
          wn("position selection", m.map((w) => ({ op: "move", id: w.id, dx: b, dy: x })));
        } else if (i === "rotation" && m[0])
          be("rotate layer", { op: "rotate", id: m[0].id, degrees: p });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: E } } = m[0], j = Math.max(1, p);
            yo("resize text box", async (S, C) => {
              const I = await pg(S.project, w, p).then((A) => Math.max(1, Math.ceil(A.height)), () => E);
              return mg(
                S.project,
                at(S),
                "resize text box",
                [{ op: "resize", id: w, width: j, height: I }],
                Re(C),
                dt(C)
              );
            });
            return;
          }
          const b = {
            ...h,
            width: i === "width" ? Math.max(1, p) : h.width,
            height: i === "height" ? Math.max(1, p) : h.height
          }, x = [];
          for (const w of f) {
            const E = f.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? b.width : w.width,
              height: i === "height" ? b.height : w.height
            } : _y(w, h, b), j = E.x - w.x, S = E.y - w.y;
            (j || S) && x.push({ op: "move", id: w.layer.id, dx: j, dy: S }), x.push({
              op: "resize",
              id: w.layer.id,
              width: E.width,
              height: E.height
            });
          }
          wn("resize selection", x);
        }
    };
    Nd.push(c);
  }
}
let Nd = [];
function jr(e) {
  const t = e ?? !za();
  if (gg(t), !t) return;
  br("popover"), ri(kt());
  const r = k.inspector.querySelector(".position-button")?.getBoundingClientRect(), o = k.inspector.getBoundingClientRect().left + 8, s = k.structure.getBoundingClientRect().left, a = (r?.right ?? o + 320) - 320;
  k.positionPopover.style.left = `${Math.max(o, Math.min(s - 332, a))}px`, k.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (r?.bottom ?? 100) + 8)}px`, k.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Uw = "assemblash-layer-clipboard-v1";
function $l() {
  if (!y.project || !y.document || On().length === 0) return !1;
  const e = Oe(Ne(y.document)), t = new Set(On()), n = e.filter(({ layer: r, parent: o }) => t.has(r.id) && (!o || !t.has(o))).map(({ layer: r }) => structuredClone(r));
  return sessionStorage.setItem(Uw, JSON.stringify({ project: y.project, layers: n })), ve(Fe("editor.copiedLayers", n.length)), n.length > 0;
}
function Kw() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Uw) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Gw() {
  const e = Kw();
  if (!e || !y.project) {
    ve(u("editor.nothingToPaste"), "error");
    return;
  }
  wn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Dl(e = "delete selection") {
  const t = kt();
  t.length === 0 || t.some((n) => !Tt(n)) || wn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ri(e) {
  const t = On()[0];
  if (!y.document || !t || On().length !== 1) return;
  const n = (r) => {
    const o = Oe(Ne(r)), s = o.find(({ layer: f }) => f.id === t);
    if (!s || !Tt(s.layer)) return null;
    const a = s.parent ? o.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Ne(r), c = i.findIndex((f) => f.id === t), d = i.length - 1, p = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return p === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: p } : { at: "root", index: p } };
  };
  !yn.size && !n(y.document) || be(`send ${e}`, n);
}
function Ma(e, t) {
  Zt.open(Oc(kt(), br("menu")), e, t);
}
function Oc(e, t) {
  const n = e.length > 0 && e.every(Tt), r = e.length === 1 ? e[0] : null, o = [], s = (c, d, p, f = !1, h) => {
    o.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      wr(t, p, h);
    } });
  }, a = () => {
    o.push({ kind: "separator" });
  };
  r?.type === "text" && (s("context.editText", "ph-pencil-simple", () => So(r.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    $l() && Dl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    $l();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Gw, !Kw(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    wn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Dl(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Ri("front"), !r || !n), s("context.bringForward", "ph-arrow-up", () => Ri("forward"), !r || !n), s("context.sendBackward", "ph-arrow-down", () => Ri("backward"), !r || !n), s("context.sendBack", "ph-arrow-line-down", () => Ri("back"), !r || !n), a(), s("context.group", "ph-stack", () => {
    be("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    r && be("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    r && c[0] ? be(i ? "unlock layer" : "lock layer", c[0]) : c.length && wn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => xs(c, !0) !== null)), s(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && be(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    Zr("layers");
    const c = k.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Ko("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Ko("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Ko("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Ko("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Ko("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Ko("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    be("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    be("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), o;
}
function Ko(e) {
  if (!y.document) return;
  const t = kt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    be("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const r = _w(Ns());
  if (!r) return;
  let o = 0, s = 0;
  e === "left" && (o = -r.x), e === "centerHorizontal" && (o = y.document.canvas.width / 2 - (r.x + r.width / 2)), e === "right" && (o = y.document.canvas.width - (r.x + r.width)), e === "top" && (s = -r.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (r.y + r.height / 2)), e === "bottom" && (s = y.document.canvas.height - (r.y + r.height)), (o !== 0 || s !== 0) && be("align layer to canvas", { op: "move", id: t[0].id, dx: o, dy: s });
}
function Ol(e) {
  fn(), He("open", () => ai(e), "read");
}
const oi = /* @__PURE__ */ new Map();
let Yw = [];
function zc(e) {
  return e.record.state.document?.name ?? oi.get(e.id) ?? e.id;
}
const Xw = Z("project-tabs-root"), fo = new Ob(Xw, () => !Et.active && Wb()), OR = oP({
  images: fo,
  activate: (e) => {
    de.active?.id !== e && (fn(), He("switch tab", () => ai(e), "read"));
  },
  close: (e) => {
    fn(), He("close tab", () => FR(e));
  },
  move: (e, t) => {
    de.move(e, t) && (kn(), mr());
  }
}, Xw);
function kn() {
  OR.setTabs(de.all.map((e) => ({
    id: e.id,
    name: zc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), k.home.setAttribute("aria-pressed", String(de.active === null));
}
async function zR(e) {
  const n = (await qm(e)).pages.map((s) => s.project), r = GN(n, de.all.map((s) => s.id));
  if (r.kind === "empty") {
    ve(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (r.kind === "tooMany") {
    ve(u("pageSets.tooMany", { set: e, count: r.count, max: r.max }), "error");
    return;
  }
  const o = [];
  try {
    for (const s of r.toOpen) o.push([s, await Uu(s, Yr(s))]);
  } catch (s) {
    for (const [a] of o) await ug(a).catch(() => !1);
    throw s;
  }
  si();
  for (const [s, a] of o) {
    const { entry: i } = de.open(s, () => Vf(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(r.order), de.setGroup(e, r.pages), await Ts(de.find(r.pages[0])), mr(), ve(u("pageSets.opened", { set: e, count: r.pages.length }));
}
let Cu = Promise.resolve();
function Jw(e) {
  e.layerQuery = Sa, e.historySnapshot = Mn, e.activeDock = ys, e.addSection = k.addPanel.classList.contains("collapsed") ? null : La, e.templateDraft = vr.draft(), e.templateOpen = e.addSection === "add-template-section" && k.openTemplates.hidden, jt?.keep();
}
qn.configure({
  status: Kf,
  discard: bb,
  canSave: HN,
  failedWrites: () => uu,
  async save(e, t) {
    const n = await Et.outcome("save tabs", async () => {
      if (uu !== t || y.drag || Lt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...vo.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Xn(), ni(), de.active && Jw(de.active.record);
      const r = Zw();
      await Cu, await cg(r);
      const o = zf(await Qm());
      if (o.active !== r.active || JSON.stringify(o.projects) !== JSON.stringify(r.projects))
        throw new Error("the workspace did not confirm the open tabs");
      VN({
        identity: e,
        active: r.active,
        home: !de.active,
        runs: [...vo.values()],
        tabs: de.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: p, pan: f } = c.state, h = c.templateDraft, m = c.state.document.id;
          return {
            id: s,
            document: m,
            changed: a,
            group: i,
            selection: d,
            zoom: p,
            pan: f,
            layerQuery: c.layerQuery,
            activeDock: c.activeDock,
            addSection: c.addSection,
            templateOpen: c.templateOpen,
            canvas: c.canvasDrafts.get(m),
            pageCanvases: [...c.canvasDrafts].filter(([v]) => v !== m),
            template: h ? { ...h, values: [...h.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function Zw() {
  const e = de.serialize();
  return e.active === null && un !== null && de.has(un) && (e.active = un), e;
}
function mr() {
  const e = Zw();
  Cu = Cu.then(() => cg(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function si() {
  Wn.close(), tI(), Ll?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  fn(), yr.cancel(), Xn(), ni(), Vw(), Jw(t), y.drag = null, Zt.close(), jr(!1), dn(), Qw(), Ui++, yu++, xu++, Pr.clear();
}
function Qw() {
  Nl(null), Gi = null, delete k.canvasImage.dataset.previewName, El = null, hr = null, Ss();
}
function po(e) {
  e?.id !== y.project && ar.close(), de.activate(e?.id ?? null), e && (Hu(e.id), Dn.snapshot().visible && (Dn.hide(), La === "add-fonts-section" && Jn()), k.canvasEmpty.hidden = !0), un = null;
  const t = e?.record;
  if (y = t?.state ?? Bf(null), Qd(null), Nb(y.document), ig(y.project, y.document), Sa = t?.layerQuery ?? "", Mn = t?.historySnapshot ?? null, ys = t?.activeDock ?? "layers", t && !Pm) {
    Pm = !0;
    const n = Qs("view");
    if ((n === "history" || n === "activity" || n === "properties") && (ys = n), !xn()) {
      const r = Qs("drawer");
      r === "closed" ? t.addSection = null : r && Aa.some(([o]) => o === r) && (t.addSection = r);
    }
    k.structure.classList.toggle("dock-closed", Qs("dock") === "closed"), k.dockToggle.setAttribute("aria-expanded", String(_c())), Nu = Qs("panels") === "hidden";
  }
  if (Do(), Jr.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Jn();
    else if (t.addSection !== La || k.addPanel.classList.contains("collapsed")) {
      const n = Aa.find(([r]) => r === t.addSection);
      n && Bs(n[0], n[2]);
    }
  }
  kn();
}
async function ai(e) {
  const t = de.active, n = un;
  if (e && !de.has(e) && !hp()) return;
  if (t && t.id === e) {
    y.selection = [], dn(), await Eu();
    return;
  }
  if (si(), e === null) {
    po(null), cs(), mr();
    return;
  }
  const r = de.find(e);
  if (r) {
    await Ts(r), mr();
    return;
  }
  const { entry: o } = de.open(e, () => Vf(e));
  try {
    po(o), await Eu();
  } catch (s) {
    throw de.close(o.id), po(null), un = n, t && de.has(t.id) ? await Ts(t).catch(() => cs()) : cs(), s;
  }
  kn(), mr();
}
async function Ts(e) {
  po(e);
  const t = e.record;
  if (!y.document) {
    await Eu(t.templateDraft);
    return;
  }
  try {
    await Rt();
  } catch (n) {
    throw Ao(y.document), n;
  }
  await vr.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Bc(t.templateOpen), Fc(), kn(), ve(u("projects.opened", { name: zc(e) }));
}
async function FR(e) {
  const t = de.find(e);
  if (!t) return;
  const n = zc(t), r = de.active === t;
  r && si();
  const { next: o } = de.close(e);
  un === e && (un = de.all[0]?.id ?? null), fo.forget(e), kn();
  const s = qu(e);
  r && await yw(), await s, Yf(e), await ug(e), r && (o ? await Ts(o) : (po(null), cs())), mr(), ve(u("tabs.closed", { name: n }));
}
async function _R(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && si();
  const { next: r } = de.close(e);
  un === e && (un = de.all[0]?.id ?? null), fo.forget(e), qu(e), Yf(e), Ul(e, null), n && (r ? await Ts(r) : (po(null), cs())), kn(), mr();
}
async function BR(e, t, n) {
  const r = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : zf(t);
  for (const s of r.projects)
    if (!(de.has(s) || e && e.size <= Ir && !e.has(s)))
      try {
        const a = await Uu(s, await Nc(s));
        _a(s, at({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => Vf(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : pl(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((p) => ({ ...p, key: lu().key })), vo.set(Ec(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const o = de.find(r.active) ?? de.all[0];
  try {
    await Ts(o);
  } catch (s) {
    qt("open", s);
  }
  kn(), mr();
}
function Fc() {
  k.renameProject.disabled = !y.project, k.duplicateProject.disabled = !y.project, k.deleteProject.disabled = !y.project, k.reload.disabled = !y.project;
}
async function Eu(e = null) {
  try {
    await Rt();
  } catch (t) {
    const n = t instanceof ke ? t.details : null, r = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof ke) || t.code !== "projectLocked" || r === null || !y.project)
      throw t;
    const o = oi.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: r, tab: o }))) throw t;
    await V0(y.project, r), await Rt(), ve(u("projects.recovered"));
  }
  if (await vr.projectChanged(e), Fc(), kn(), ve(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await H0(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: r } = t.reclaimedLock;
        ve(
          u("projects.reclaimedLock", { pid: n, host: r })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
k.reload.addEventListener("click", () => {
  He("reload", async () => {
    await Rt(), ve(u("projects.refreshed"));
  }, "read");
});
k.newProject.addEventListener("click", () => {
  Jr.setOpen(!1), Xb.open();
});
let un = null;
async function ex() {
  const e = de.active;
  e && (si(), po(null), un = e.id, cs());
}
function up() {
  if (!de.active) {
    k.canvasEmpty.scrollTop = 0;
    return;
  }
  fn(), He("home", ex, "read");
}
k.home.addEventListener("click", up);
Z("home-logo").addEventListener("click", up);
k.agents.addEventListener("click", () => {
  hu.open();
});
const Aa = [
  ["add-text-section", "toolbar.textButton", k.addText],
  ["add-shape-section", "toolbar.elementsButton", k.addShape],
  ["add-upload-section", "toolbar.uploadsButton", k.addImage],
  ["add-template-section", "toolbar.templatesButton", k.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", k.addFonts]
];
function tx(e) {
  for (const t of [k.selectTool, k.addText, k.addShape, k.addImage, k.templatesToggle, k.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let La = "add-text-section", Pm = !1, Nu = !1;
function xn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function _c() {
  return xn() ? k.structure.classList.contains("mobile-open") : !k.structure.classList.contains("dock-closed");
}
function Qn(e) {
  e && Gr(!1, !1), xn() ? k.structure.classList.toggle("mobile-open", e) : (k.structure.classList.toggle("dock-closed", !e), y.project && Is("dock", e ? "open" : "closed")), k.dockToggle.setAttribute("aria-expanded", String(_c()));
}
function is() {
  return k.workspace.classList.contains("panels-hidden");
}
function Gr(e, t = !0) {
  if (e === is() || e && k.canvas.hidden) return;
  const n = document.activeElement, r = k.templatesPanel, o = n instanceof HTMLElement && [k.addPanel, k.structure, k.inspector, document.getElementById("selection-tools-root"), k.selectTool.closest(".toolrail"), k.positionPopover, r].some((s) => s?.contains(n));
  k.workspace.classList.toggle("panels-hidden", e), y.project && Is("panels", e ? "hidden" : "shown"), N0(e), e && (jr(!1), r.classList.contains("open") && (vr.setOpen(!1), k.openTemplates.hidden = !1), o && (k.canvas.hidden ? k.panelsToggle.getClientRects().length > 0 ? k.panelsToggle : k.home : k.canvas).focus()), t && ve(e ? u("panels.hiddenStatus", { keys: ng("panels.toggle") }) : u("panels.shownStatus"));
}
let ua = null;
function Bs(e = "add-text-section", t = k.addText) {
  Gr(!1, !1), La = e, y.project && !xn() && Is("drawer", e), ws.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !k.addPanel.contains(n) ? ua = n : (k.addPanel.classList.contains("collapsed") || !ua) && (ua = t), k.addPanel.classList.remove("collapsed"), xn() && Qn(!1);
  const r = Aa.find(([o]) => o === e)?.[1] ?? "toolbar.textButton";
  k.addPanelTitle.dataset.i18n = r, k.addPanelTitle.textContent = u(r);
  for (const [o] of Aa) {
    const s = document.getElementById(o);
    s && (s.hidden = o !== e);
  }
  Bc(e === "add-template-section"), k.addPanel.scrollTop = 0, tx(t);
}
function Bc(e = !0) {
  const t = e && vr.isVisible();
  vr.setOpen(t), k.openTemplates.hidden = t;
}
function Jn() {
  y.project && !xn() && Is("drawer", "closed"), ws.setVisible(!1), k.addPanel.classList.add("collapsed"), tx(k.selectTool);
}
function VR() {
  const e = ua;
  Jn(), ua = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : k.canvas.hidden || k.canvas.focus();
}
k.addPanelClose.addEventListener("click", Jn);
k.addText.addEventListener("click", () => Bs("add-text-section", k.addText));
k.addShape.addEventListener("click", () => Bs("add-shape-section", k.addShape));
k.addImage.addEventListener("click", () => Bs("add-upload-section", k.addImage));
k.templatesToggle.addEventListener("click", () => Bs("add-template-section", k.templatesToggle));
k.addFonts.addEventListener("click", () => {
  He("fonts", () => ko(), "read");
});
async function ko(e = !1) {
  Bs("add-fonts-section", k.addFonts), await ws.reload(), e && ws.focusInstall();
}
async function HR(e) {
  try {
    return ((await Wm()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class fp extends Error {
}
async function qR(e) {
  const t = lt();
  t && await ti(`add ${e}`, Cs(t, []), (n, r) => WR(e, n, r), {
    done: ({ created: n }) => {
      const r = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ve(u("editor.addedText", { preset: u(r) }));
      const [o] = n ?? [];
      o && y.selection.join() === o && So(o);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof fp && ko(!0).catch((r) => qt("fonts", r));
    }
  });
}
async function WR(e, t, n) {
  const r = await oj(), o = (e === "caption" ? await HR(r) : void 0) ?? r[0];
  if (!o) throw new fp();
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
  return No(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: a,
      type: "text",
      text: s.text,
      fontFamily: o,
      fontSize: s.fontSize,
      lineHeight: 1.15,
      color: "#101820"
    },
    Re(n),
    !1,
    dt(n)
  );
}
async function UR(e, t, n) {
  const r = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], o = {
    x: Math.round((n.canvas.width - r.width) / 2),
    y: Math.round((n.canvas.height - r.height) / 2),
    width: r.width,
    height: r.height
  }, s = e === "line" ? { stroke: { color: Hb, width: qb } } : { fill: Hf }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return No(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: a,
      ...s
    },
    Re(n),
    !1,
    dt(n)
  );
}
async function KR(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return No(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Hf
    },
    Re(n),
    !1,
    dt(n)
  );
}
k.addPanel.addEventListener("click", (e) => {
  const t = e.target, r = t.closest("[data-text-preset]")?.dataset.textPreset, o = lt();
  r && qR(r);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    yo(
      `add ${s}`,
      (i, c) => UR(s, i, c),
      o,
      () => ve(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && o && Ya("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    yo("add path", (i, c) => KR(a, i, c), o, () => ve(u("editor.addedPath")));
  });
});
k.undo.addEventListener("click", () => nx("undo"));
k.redo.addEventListener("click", () => nx("redo"));
let Tm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Tm = t : (t || Tm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function nx(e) {
  if (ar.isOpen() || !y.project) return;
  const t = Et.lastWrite, n = ar.count(), r = [...Ki].filter((a) => a.project === y.project).at(-1), o = r && r.direction !== e ? r : null, s = { project: y.project, direction: e, done: !1 };
  Ki.add(s), jl(), Mo(e, async (a) => {
    t?.failed || ar.count() !== n || o && !o.done || (await GR(a, e), s.done = ar.count() === n);
  }, !0, !0).finally(() => {
    Ki.delete(s), jl();
  });
}
async function GR(e, t) {
  const n = Qt.get(e);
  for (let r = 0; r < 2; r++) {
    const o = n?.next(t);
    if (o && "take" in o)
      try {
        return await ox(e, t, o.take);
      } catch (a) {
        if (!rx(a)) throw a;
      }
    const s = await Pu(e);
    if (!n?.find(s)) return Tu(e, t, s);
  }
  Tu(e, t, await Pu(e));
}
function rx(e) {
  return e instanceof ke && e.code === "historyStepChanged";
}
async function Pu(e) {
  const t = await sj(e);
  if (!t || t.undoStep === void 0) throw new ke("editorTooOld", "no steps", null);
  return t;
}
function Tu(e, t, n, r = !1) {
  if (y.project !== e) return;
  const o = t === "undo" ? n.undoStep : n.redoStep;
  if (!o) {
    Qt.get(e)?.none(t), ve(u(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === o.pageId);
  Wf.close(), ar.ask({
    direction: t,
    project: e,
    changed: r,
    transaction: o.transaction,
    text: () => ({
      change: tN(o),
      page: o.pageId === void 0 ? u("steps.pageList") : s < 0 ? u("steps.otherPage") : u("pages.pageName", { index: s + 1 }),
      by: Qt.get(e)?.isOwn(o.transaction) ? u("activity.you") : nN(o)
    }),
    confirm: () => {
      Mo(t, async (a) => {
        if (a === e)
          try {
            await ox(e, t, o.transaction);
          } catch (i) {
            if (!rx(i)) throw i;
            Tu(e, t, await Pu(e), !0);
          }
      }, !0, !0);
    }
  }), He("follow", () => Rt(), "background");
}
async function ox(e, t, n) {
  const r = Fr(), o = bo(), s = y.document && Ot(y.document), a = await aj(e, t, n);
  if (await Nc(e), y.project !== e) return;
  const i = st.get(e)?.root, c = i && o ? ij(i, r, Fr(), o, a.pageId ?? null) : null;
  if (c?.list) {
    dw(e, r, Fr()), await Rt(c.page), ve(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ve(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== o) await Tc(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await ju(d ? s : null, a, () => Rt());
  }
}
k.exportButton.addEventListener("click", () => Wn.open());
lj((e, t) => Ru(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), lt);
cj(YR);
function YR(e) {
  yo(
    "add asset",
    (t, n) => sx(t, n, e, dt(n)),
    void 0,
    (t) => ve(u("uploads.addedVersion", { name: kj(e), version: t.version }))
  );
}
function sx(e, t, n, r, o = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = x1(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return No(e.project, at(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...o ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Re(t), !1, r);
}
async function ax(e, t, n) {
  const { asset: r, version: o, previousRevision: s, revision: a } = await zu(e.project, at(e), n);
  if (!s || !a) throw new ke("editorTooOld", "no revision", null);
  if (o !== Re(t) || s !== dt(t)) throw new ke("versionConflict", "edit not made", null);
  return { asset: r, revision: a };
}
function ix(e, t, n, r, o) {
  return new Promise((s, a) => {
    const i = () => !!(n && y.document && Ue(t) && !Fs(n, Ot(y.document)));
    let c = n ? null : Cs(t, []);
    if (n && !wr(n, () => {
      c = Cs(t, []);
    })) return a(new Error(u(i() ? "status.dialogOld" : y.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    ti(e, c, r, {
      done: o,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? u("status.dialogOld") : d instanceof ke ? d.code === "malformedRequest" ? d.message : $s(d) : d instanceof $a ? Gb(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = lt();
  if (!e) {
    ve(u("generated.needsProject"), "error");
    return;
  }
  Ub.insert((t) => ix("insert generated layer", e, null, async (n, r) => {
    const o = await dj(n.project, at(n), t, Re(r), dt(r));
    return { ...o, created: [o.layer] };
  }, (n) => ve(u("generated.addedVersion", { version: n.version }))));
});
function Ru(e, t, n, r = lt()) {
  e && yo(t === "svg" ? "add vector" : "add image", async (o, s) => {
    k.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await ax(o, s, e);
    return sx(o, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, r, (o) => {
    ve(u("uploads.addedVersion", { name: e.name, version: o.version }));
  }).then((o) => {
    k.uploadFeedback.textContent = u(o ? "uploads.added" : "uploads.failed", { name: e.name });
  });
}
for (const e of ["dragenter", "dragover"])
  k.stageViewport.addEventListener(e, (t) => t.preventDefault());
k.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !y.document) return;
  const n = k.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Ru(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const r = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  Ru(t, t.type === "image/svg+xml" ? "svg" : "image", r);
});
function Zr(e) {
  ys = e, y.project && Is("view", e), Wt();
}
k.historyShortcut.addEventListener("click", () => Zr("history"));
k.dockToggle.addEventListener("click", () => {
  const e = !_c();
  Qn(e), e && (xn() && Jn(), k.layersTab.focus());
});
k.selectTool.addEventListener("click", () => {
  y.document && (Jn(), vr.setOpen(!1), xn() && Qn(!1), k.canvas.focus());
});
k.positionClose.addEventListener("click", () => jr(!1));
k.positionPopover.addEventListener("click", (e) => {
  const t = en.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || wr(t, () => XR(e)) || ri(kt());
});
function XR(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && On().length > 0 && y.document) {
    const a = Ns(), i = _w(a);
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
    const p = [], f = d.horizontal === "left" ? 0 : d.horizontal === "right" ? y.document.canvas.width - i.width : (y.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? y.document.canvas.height - i.height : (y.document.canvas.height - i.height) / 2;
    for (const m of kt())
      p.push({ op: "move", id: m.id, dx: f - i.x, dy: h - i.y });
    jr(!1), kR(`place layer ${t.title.toLowerCase()}`, p);
    return;
  }
  const r = t?.dataset.layout;
  if (!r || t.disabled || On().length === 0) return;
  const o = [...On()];
  let s = null;
  switch (r) {
    case "center-horizontal":
      s = { op: "centerOnCanvas", ids: o, axis: "horizontal" };
      break;
    case "center-vertical":
      s = { op: "centerOnCanvas", ids: o, axis: "vertical" };
      break;
    case "align-left":
      s = { op: "align", ids: o, edge: "left" };
      break;
    case "align-center-horizontal":
      s = { op: "align", ids: o, edge: "centerHorizontal" };
      break;
    case "align-right":
      s = { op: "align", ids: o, edge: "right" };
      break;
    case "align-top":
      s = { op: "align", ids: o, edge: "top" };
      break;
    case "align-center-vertical":
      s = { op: "align", ids: o, edge: "centerVertical" };
      break;
    case "align-bottom":
      s = { op: "align", ids: o, edge: "bottom" };
      break;
    case "distribute-horizontal":
      s = { op: "distribute", ids: o, axis: "horizontal" };
      break;
    case "distribute-vertical":
      s = { op: "distribute", ids: o, axis: "vertical" };
      break;
  }
  s && (jr(!1), be("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  za() && !k.positionPopover.contains(t) && !k.inspector.contains(t) && jr(!1), Zt.isOpen() && !k.contextMenu.contains(t) && Zt.close();
});
k.openTemplates.addEventListener("click", () => {
  if (!vr.isVisible()) {
    ve(u("editor.noSlotsHint")), Jn(), Zr("properties"), Qn(!0);
    return;
  }
  Bc(!0), k.templatesPanel.scrollIntoView({ block: "nearest" });
});
k.templatesClose.addEventListener("click", () => Bc(!1));
k.zoomOut.addEventListener("click", () => _s(Qa() / 1.2));
k.zoomIn.addEventListener("click", () => _s(Qa() * 1.2));
k.zoomValue.addEventListener("click", () => _s(null));
k.zoom100.addEventListener("click", () => _s(1));
k.zoomFit.addEventListener("click", () => _s(null));
k.panelsToggle.addEventListener("click", () => Gr(!is()));
k.editCanvas.addEventListener("click", () => {
  Zt.close(), y.selection = [], Wt(), gt(), it(), Zr("properties"), Gr(!1, !1), Qn(!0);
});
function lx(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || yr.active || k.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * k.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  LR(n, e.clientX, e.clientY);
}
k.stageViewport.addEventListener("wheel", lx, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) lx(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? k.stageViewport.clientHeight : 1, [n, r] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    k.stageViewport.scrollBy(n * t, r * t);
  }
}, { passive: !1 });
k.stageViewport.addEventListener("scroll", () => {
  !y.document || k.canvas.hidden || !ni() || (Dt && (Dt.stale = !0), xr(), Dt || Os(!0));
}, { passive: !0 });
function cx() {
  k.structure.classList.remove("mobile-open"), xn() && (ws.setVisible(!1), k.addPanel.classList.add("collapsed")), k.dockToggle.setAttribute("aria-expanded", String(_c()));
}
const JR = new MutationObserver($c);
for (const e of [k.workspace, k.addPanel, k.structure])
  JR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Pd = k.statusChromeRoot.querySelector(".notice-stack");
Pd && new ResizeObserver(() => {
  const e = Pd.offsetHeight;
  k.workspace.style.setProperty("--notice-height", `${e}px`), k.workspace.toggleAttribute("data-notice", e > 0), $c();
}).observe(Pd);
window.addEventListener("resize", () => {
  $c(), cx();
});
const ZR = new ResizeObserver($c);
ZR.observe(k.stageViewport);
cx();
let Rs = !1, ts = null, pp = !1, dx = !1, ls = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (pp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  pp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  dx = pp;
}, { capture: !0 });
k.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (ls = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
k.stageViewport.addEventListener("pointerleave", () => {
  ls = null;
});
k.canvas.addEventListener("blur", () => {
  delete k.canvas.dataset.pointerFocus;
});
function QR() {
  if (!ls) return !1;
  const e = document.elementFromPoint(ls.x, ls.y);
  return e !== null && k.stageViewport.contains(e);
}
function eI(e) {
  e.pointerType !== "touch" && (ls = { x: e.clientX, y: e.clientY }), !(!y.document || k.canvas.hidden) && (zl(e.target) || (k.canvas.dataset.pointerFocus = "", document.activeElement !== k.canvas && k.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  $w(e) || e.code === "Space" && (Rs && e.preventDefault(), Rs = !1, k.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Rs = !1, k.stageViewport.classList.remove("pan-ready"), ts?.();
});
k.stageViewport.addEventListener("pointerdown", (e) => {
  if (eI(e), e.button !== 1 && !(Rs && e.button === 0)) {
    Xn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), ts?.();
  let t = { x: e.clientX, y: e.clientY };
  k.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && ($R(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, r = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", o), window.removeEventListener("blur", r), k.stageViewport.classList.remove("panning"), ts === r && (ts = null), Dt && (Xn(), xr());
  }, o = (s) => {
    if (s.pointerId !== e.pointerId || (r(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  ts = r, window.addEventListener("pointermove", n), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", o), window.addEventListener("blur", r, { once: !0 });
}, { capture: !0 });
const tI = C1(
  k.stage,
  k.overlay,
  () => !!(y.document && !y.drag && !Lt && !yr.active && !y.editingText && !Rs && !ts && !Zt.isOpen() && !za()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, Wt(), it(), gt());
  }
), nI = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', ux = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function rI() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function oI(e) {
  if (!y.document || k.canvas.hidden || y.editingText || mt.isOpen() || Zt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : zl(t) || t.closest(ux) ? !1 : t === k.canvas || !dx && QR() ? !0 : k.stageViewport.contains(t) && !t.closest(nI);
}
function zl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function fx() {
  if (y.drag || Lt || y.editingText || mt.isOpen() || lo.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", p) => {
    const f = Jm.find((h) => h.label === a);
    e.push({
      id: a,
      label: u(a),
      group: u(d),
      icon: i,
      run: c,
      keywords: p,
      hint: f ? ng(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => k.newProject.click()), t("settings.openButton", "ph-gear-six", () => k.settings.click()), t("shortcuts.title", "ph-keyboard", lo.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => k.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => ko(), "read");
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", up), t("export.openButton", "ph-export", () => k.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => k.reload.click()), k.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => k.undo.click()), k.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => k.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => k.panelsToggle.click());
    const a = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => k.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      k.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", Wf.open, void 0, `${a} grid columns layout ${u("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of uj)
      t(c, d, () => ql(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        xn() && Jn(), Qn(!0), Zr(i);
      });
    for (const [, i, c] of Aa)
      c !== k.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Oc(kt(), br("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => k.zoomFit.click(), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: u("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => _s(i / 100)
      });
  }
  for (const a of de.all)
    e.push({
      id: `tab-${a.id}`,
      group: u("commands.open"),
      label: zc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Ol(a.id);
      }
    });
  for (const a of Yw) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Ol(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => mp(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Oe(Ne(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: yx(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && vp(i.id);
        }
      });
  const r = Gf(), o = r?.type === "text" && Tt(r), s = en.get("palette") ?? null;
  for (const a of Lr.families)
    e.push({
      id: `font-${a}`,
      group: u(o ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        o ? r.fontFamily !== a && wr(s, () => {
          be("change font", { op: "update", id: r.id, fontFamily: a });
        }) : He("fonts", async () => {
          await ko();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Zt.close(), jr(!1), lo.open(e);
}
Z("command-palette").addEventListener("click", fx);
window.addEventListener("keydown", (e) => {
  if (lo.isOpen() || qn.busy() || e.isComposing || e.defaultPrevented || mt.ownedKey()) return;
  if (yr.active) {
    e.preventDefault(), e.key === "Escape" && yr.cancel();
    return;
  }
  if (y.drag) {
    $w(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && rI()) return;
  const t = (h) => Lp(h, e).length > 0, n = e.target instanceof Element && e.target.closest(ux);
  if (!n && !mt.isOpen() && !y.editingText && !y.drag && !Lt && (t("commands") || t("shortcuts") && !zl(e.target))) {
    e.preventDefault(), t("commands") ? fx() : lo.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !mt.isOpen() && !Zt.isOpen()) return;
  if (e.key === "Escape" && Lt) {
    e.preventDefault(), xo();
    return;
  }
  const r = Lp("panels.toggle", e);
  if (r.includes("global")) {
    e.preventDefault(), Gr(!is());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && va(e.target, Ta()) !== null && !e.target.closest("form, .slot-row") || Rc(e.target) && e.target !== Qe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && k.structure.contains(e.target) && !k.canvas.hidden) {
    e.preventDefault(), k.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (zl(e.target) && !a || iR.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (r.includes("canvas") && e.target === k.canvas && !k.canvas.hidden && !y.editingText && !mt.isOpen() && !Zt.isOpen() && !k.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Gr(!is());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!oI(e.target)) return;
    Rs = !0, k.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (k.canvas.hidden) return;
    e.preventDefault(), ql("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? k.redo : k.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), $l();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), kt().every(Tt) && $l() && Dl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Gw();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = kt();
    h.length && h.every(Tt) && wn("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = kt();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && be("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(Tt) && be("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = k.canvas.getBoundingClientRect();
    Ma(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Zt.isOpen()) {
      Zt.close(), k.canvas.focus();
      return;
    }
    if (mt.isOpen()) {
      mt.close();
      return;
    }
    if (!k.addPanel.classList.contains("collapsed") && !is()) {
      e.preventDefault(), VR();
      return;
    }
    y.selection = [], Zt.close(), jr(!1), Wt(), gt(), it();
    return;
  }
  const i = Gf(), c = kt();
  if (t("edit") && i?.type === "text" && Tt(i)) {
    e.preventDefault(), So(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !Tt(h))) return;
  if (t("delete")) {
    e.preventDefault(), Dl();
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
    const h = Fw(c.map((v) => v.id)), m = lt();
    wn("nudge selection", h.map((v) => ({ op: "move", id: v, dx: f[0], dy: f[1] })), m, $o(m, h));
  }
});
function cs() {
  fn(), Gr(!1, !1), Vu(null), k.canvas.hidden = !0, k.canvasControlsRoot.hidden = !0, k.canvasHints.hidden = !0, Vw(), RR(), Qw(), La === "add-fonts-section" && Jn(), vr.setOpen(!1), k.canvasEmpty.hidden = !1, Dn.show(), Fc(), Qo(k.undo, !1), Qo(k.redo, !1), k.version.textContent = "–", Wt(), gt(), it();
}
function hp() {
  return de.size < vs ? !0 : (ve(u("home.tabLimit", { max: vs }), "error"), !1);
}
async function px(e) {
  try {
    return await Vc(e), !0;
  } catch (t) {
    const n = t instanceof ke ? $s(t) : String(t);
    return ve(u("home.createdClosed", { id: e, error: n }), "error"), Dn.refresh(), !1;
  }
}
async function hx(e, t) {
  try {
    await Promise.all([ca.pause(e), fo.pause(e), qu(e), yw()]);
    const n = await t();
    return ca.forget(e), fo.forget(e), Dn.forget(e), oi.delete(e), n;
  } catch (n) {
    throw Hu(e), ca.resume(e), fo.resume(e), n;
  }
}
function mx(e, t) {
  Ya("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const r = await hx(e, () => fj(e, n));
      ve(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const o = de.find(e);
      o && de.rename(e, r.project) && (o.record.state.project = r.project, WT(e, r.project), Yf(e), Ul(e, null), un === e && (un = r.project), Hu(r.project), mr()), await Vc(), o && de.active === o && (Jr.setCurrentProject(r.project), await Rt()), kn();
    });
  });
}
let Td = null;
function mp(e, t) {
  Td?.stop();
  const n = Td = Et.watchEdits(e);
  Ya("projects.duplicateTitle", "common.name", "projects.duplicate", (r) => {
    Td = null, He("copy project", async () => {
      if (n.refused) throw new Uf(u("projects.notDuplicated", { reason: Yb(n.refused.error) }));
      if (!hp()) return;
      const o = await pj(e, r);
      await px(o.id) && ve(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    }).finally(n.stop);
  });
}
function gx(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, r = u("projects.deleteConfirm", { name: n });
  window.confirm(r) && He("delete project", async () => {
    await hx(e, () => hj(e)), await _R(e), ve(u("projects.deleted", { name: n })), await Vc();
  });
}
k.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), mx(e, y.document?.name ?? null));
});
k.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), mp(e, y.document?.name ?? null));
});
k.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), gx(e, y.document?.name ?? null));
});
function Fl(e = Ir + 1) {
  return Wl("", e, { sort: "modified" });
}
async function vx() {
  try {
    Jr.setPageSets(await q0());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Vc(e, t = !1) {
  e && (k.search.value = "");
  const n = k.search.value.trim(), r = await (n ? Wl(n) : Fl());
  gp(r.projects, n, r.unreadable), t || (vx(), e ? await ai(e) : await Dn.refresh(n ? void 0 : r));
}
function gp(e, t, n = []) {
  bx = _f({ projects: [...e], unreadable: [...n] }), t || (Yw = e);
  for (const r of e) r.name && oi.set(r.id, r.name);
  Jr.setProjects(e, t, y.project, n);
}
let _l = [], lr = [], ii = !1, Ji = 0, Zi = !1;
function yx(e, t) {
  if (e.name) return e.name;
  const n = Fu(e), r = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(r)} ${le(t + 1)}`;
}
function Rm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: r }] of Oe(Ne(e)).entries())
    t.set(r.id, yx(r, n));
  return t;
}
function Do() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(r) {
    const o = de.find(r.project)?.record.state.document;
    if (!(!o || o.id !== r.documentId))
      return t.has(o) || t.set(o, Rm(o)), t.get(o);
  }
  O0({
    agents: _l,
    polling: ii,
    workspace: xE(lr, oi, e ? void 0 : n),
    project: e && y.project ? jE(lr, y.project, e.id, Mn, Rm(e)) : []
  });
}
function Iu(e) {
  _l = e, Dd(e.length);
}
async function Im(e) {
  return y.project !== e.project && await ai(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (ve(u("activity.layerMissing"), "error"), !1) : !0;
}
function vp(e) {
  const t = y.document && ag(y.document, e);
  if (!t) {
    ve(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], gt(), it(), Wt(), xn() && Qn(!1), Xn();
  const n = Qa(), r = zs();
  y.pan = {
    x: (k.stageViewport.clientWidth + r.left - r.right) / 2 - (t.x + t.width / 2) * n,
    y: (k.stageViewport.clientHeight + r.top - r.bottom) / 2 - (t.y + t.height / 2) * n
  }, cp(y.pan), xr(), k.canvas.focus({ preventScroll: !0 });
}
function sI(e) {
  Mo("show page", async (t) => {
    if (await Tc(e.pageId), t !== e.project || y.project !== e.project || y.document?.id !== e.pageId || e.layerId !== null && !ag(y.document, e.layerId)) {
      ve(u("activity.layerMissing"), "error");
      return;
    }
    if (e.layerId !== null) vp(e.layerId);
    else if (e.canvas) {
      k.editCanvas.click();
      const n = () => document.querySelector("#canvas-margins-top");
      for (let r = 0; r < 60 && !n()?.getClientRects().length; r += 1)
        await new Promise((o) => requestAnimationFrame(o));
      n()?.focus(), n()?.scrollIntoView({ block: "center" });
    } else k.canvas.focus({ preventScroll: !0 });
    ve(u("export.reviewReturn"));
  }, !1);
}
x0({
  open() {
    if (!y.project) {
      gj();
      return;
    }
    xn() && Jn(), Qn(!0), Zr("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Im(e) || vp(e.layerId);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Im(e)) throw new Uf(Ld() === "error" ? $d() : u("activity.layerMissing"));
        try {
          const t = await mj(e.project, e.transaction, e.version);
          ve(u("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof ke && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Rt(), yp(), new ke("agentStepChanged", "step not undone", null)) : t;
        }
        await Rt();
      }
    }, "write", e.project);
  }
});
async function yp() {
  const e = ++Ji, t = lr, n = _l;
  try {
    const r = await vj();
    if (e !== Ji || r.type !== "snapshot") return;
    n === _l && Iu(r.agents);
    const o = lr;
    lr = wE(r.activity, t, o);
    for (const { id: s, record: a } of de.all) {
      const i = lr.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !o.some((c) => c.transaction === i.transaction && c.project === s) && cr(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Do();
  } catch {
    e === Ji && ii && wx();
  }
}
function aI(e) {
  switch (e.type) {
    case "agents":
      Iu(e.agents), wj(e.agents);
      return;
    case "snapshot":
      Ji++, Iu(e.agents), lr = e.activity.slice().reverse(), cr(Zi), Zi && (da(), Wn.changed(null)), Zi = !0;
      break;
    case "project": {
      const t = e.activity;
      lr = bE(lr, t), Wn.changed(t.project);
      const n = y.project === t.project && Vr();
      if (cr(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && da(), n) return;
      break;
    }
    case "assets":
      cr(!1, e), Wn.changed(e.project, !0);
      break;
    case "workspace":
      da(), Wn.changed(null), yp(), cr(!0);
      return;
  }
  Do();
}
let bx = "", Mm = !0;
async function wx() {
  if (Mm)
    try {
      const { count: e } = await yj();
      (!Zi || ii) && Dd(e);
    } catch (e) {
      e instanceof ke && e.code.startsWith("http4") && (Mm = !1, Dd(null));
    }
}
let Qe = null;
function iI(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === k.search || e.target instanceof Node && k.canvasEmpty.contains(e.target) || iI(e.target) && (Qe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Qe && !(Rc(Qe) && Qe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Qe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Qe && (Qe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Qe || !Rc(Qe) || Qe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Qe = null);
}, !0);
function lI() {
  return Qe !== document.activeElement && (Qe = null), document.activeElement?.closest("[data-draft]") ? !0 : Qe instanceof HTMLInputElement && Qe.type === "number" && jt?.form.contains(Qe) || Qe instanceof Element && Qe.closest("#guides-panel") ? !1 : Qe !== null;
}
function xx() {
  return document.visibilityState === "visible" && !qn.busy() && !lo.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Lt && !Dt && !y.editingText && !lI() && ka() && !document.body.classList.contains("stopped");
}
function Vr() {
  return !pu && xx();
}
const an = /* @__PURE__ */ new Map();
let li = !1, Mu = 0, Au, Lu = !1, Zs = 0;
function cr(e, t) {
  if (ka()) {
    if (e)
      for (const { id: n, record: r } of de.all) {
        const o = r.state.document;
        o && !an.has(n) && an.set(n, { project: n, documentId: o.id });
      }
    t && de.has(t.project) && an.set(t.project, t), (!t || t.project !== y.project) && (li = !0, Mu++), Hc();
  }
}
function Hc(e = 0) {
  Lu || document.visibilityState !== "visible" || !ka() || !li && !an.size || (window.clearTimeout(Au), !e && Vr() ? uI() : Au = window.setTimeout(() => Hc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? cr(!1) : Hc(), y.project && document.visibilityState === "visible" && da();
});
async function cI(e) {
  const { project: t, documentId: n, edit: r } = e, o = de.find(t), s = o?.record.state.document;
  if (!o || !s || n !== s.id) return;
  const a = o === de.active, i = a ? Mn : o.record.historySnapshot;
  if (r && r.transaction === i?.entries.at(-1)?.transaction && r.version === Re(s)) return;
  const c = await Et.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Fa(t, at({ project: t, document: n }));
    if (de.find(t) !== o || d.id !== n) return;
    if (!xx() || Et.size) {
      an.get(t) === e && an.set(t, { ...e });
      return;
    }
    const p = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (p) for (const f of [s, Ot(s)]) og(f, dt(d));
    if (o === de.active)
      p ? mw() : Ao(d), r?.actor.kind === "agent" && r.version === Re(d) && P0([...r.created, ...r.changed], r.actor.detail ?? null, p ? s : d);
    else {
      if (p) return;
      const f = o.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set(Oe(Ne(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, de.markChanged(t), y.project || Do(), kn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof ke && d.code === "noSuchProject") {
      li = !0;
      return;
    }
    if (d instanceof ke && d.code === "noSuchPage") {
      o === de.active && Ds(t);
      return;
    }
    throw d;
  }
}
async function dI() {
  const e = Mu, t = k.search.value.trim(), n = await Fl();
  if (!Vr()) return;
  if (Dn.refresh(n, !0), !k.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Wl(t) : n;
    if (!Vr() || t !== k.search.value.trim()) return;
    _f(s) !== bx && gp(s.projects, t, s.unreadable);
  }
  let r = n.projects, o = Ir + 1;
  for (; r.length === o && de.all.some((s) => !r.some((a) => a.id === s.id)); )
    if (o *= 2, r = (await Fl(o)).projects, !Vr()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = r.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !an.has(s) && an.set(s, { project: s, documentId: i.id });
  }
  e === Mu && (li = !1);
}
async function uI() {
  Lu = !0;
  try {
    const e = y.project && an.get(y.project), t = [...an.values()];
    e && t.sort((n, r) => +(r === e) - +(n === e));
    for (const n of t) {
      if (!Vr()) break;
      an.get(n.project) === n && (await cI(n), an.get(n.project) === n && Vr() && an.delete(n.project));
    }
    li && Vr() && await dI(), Zs = 0;
  } catch {
    Zs = Math.min(5e3, Zs ? Zs * 2 : 300);
  } finally {
    Lu = !1, Hc(Zs);
  }
}
const fI = SE({
  receive: aI,
  polling(e) {
    ii = e, Do(), da(), Wn.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (yp(), cr(!1), y.project && st.get(y.project) && Ds(y.project));
  }
});
k.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && He("stop", async () => {
    await bj(), fI(), window.clearTimeout(Au), k.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(u("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([ET, CT]), n = zf(t).projects.length === 0 ? requestAnimationFrame(() => Dn.showLoading()) : null, r = await kT;
  n !== null && cancelAnimationFrame(n), k.shutdown.hidden = !e.canShutdown, js = D1(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const o = vx();
  wx(), Qb();
  const s = "error" in r ? null : r;
  s && gp(s.projects, "", s.unreadable);
  const a = await qN();
  if (await BR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await ex(), de.active || (kn(), Fc(), "error" in r ? Dn.showError(r.error) : Dn.show(r)), await Promise.all([o, OT]), a) {
    const i = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? ve(`${u("updates.partial")}${i}`, "error") : (bb(), ve(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ve(u("status.ready", { version: e.version }));
}, "read");
