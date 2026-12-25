import { m as Am, n as Pd, c as ko, u as ut, a as _l, b as Lm, d as Nx, O as Zi, g as Cr, F as Px, e as Tx, f as $m, A as Om, P as cn, i as Rx, h as Bl, j as Lu, C as Dm, k as zm, l as Fm, R as _m, o as Bm, s as Vm, p as Ix, q as Mx, r as Ax, t as Lx, v as $x, w as Ox, x as Dx, y as zx, z as Fx, B as _x, D as Sp, E as Bx, G as Kc, H as Vx, I as Hx, J as qx, K as kp, L as Cp, M as Wx, N as Qi, Q as ke, S as Ux, T as Pe, U as el, V as Kx, W as hr, X as Ep, Y as Hm, Z as La, _ as Td, $ as qm, a0 as Xo, a1 as Gx, a2 as tl, a3 as Vl, a4 as Rd, a5 as Yx, a6 as Wm, a7 as Xx, a8 as Np, a9 as Jx, aa as Zx, ab as Qx, ac as Pp, ad as Um, ae as Tp, af as Km, ag as Er, ah as $a, ai as Gm, aj as Hl, ak as Oa, al as e0, am as $u, an as Ou, ao as Rp, ap as Ym, aq as Ri, ar as Tn, as as t0, at as n0, au as Xm, av as o0, aw as Du, ax as r0, ay as s0, az as a0, aA as i0, aB as Jm, aC as sa, aD as Ip, aE as De, aF as Ne, aG as ua, aH as nl, aI as l0, aJ as c0, aK as Mp, aL as d0, aM as zu, aN as u0, aO as Zm, aP as aa, aQ as Id, aR as ql, aS as ol, aT as to, aU as f0, aV as Zs, aW as Is, aX as Qm, aY as p0, aZ as h0, a_ as Md, a$ as Ad, b0 as m0, b1 as g0, b2 as v0, b3 as eg, b4 as mr, b5 as tg, b6 as y0, b7 as Ap, b8 as b0, b9 as w0, ba as x0, bb as j0, bc as Lp, bd as S0, be as k0, bf as Da, bg as C0, bh as ng, bi as dt, bj as Nr, bk as og, bl as za, bm as rg, bn as E0, bo as N0, bp as P0, bq as sg, br as T0, bs as R0, bt as Fu, bu as I0, bv as _u, bw as M0, bx as A0, by as ag, bz as L0, bA as ig, bB as Bu, bC as $0, bD as Vu, bE as O0, bF as D0, bG as $p, bH as z0, bI as F0, bJ as lg, bK as _0, bL as B0, bM as cg, bN as V0, bO as dg, bP as H0, bQ as Hu, bR as ug, bS as q0, bT as qu, bU as W0, bV as Fa, bW as U0, bX as fg, bY as pg, bZ as K0, b_ as G0, b$ as Wu, c0 as Y0, c1 as Wl, c2 as X0, c3 as J0, c4 as Z0, c5 as hg, c6 as Q0, c7 as ej, c8 as tj, c9 as Op, ca as mg, cb as gg, cc as nj, cd as oj, ce as rj, cf as sj, cg as aj, ch as ij, ci as lj, cj, ck as dj, cl as uj, cm as fj, cn as pj, co as hj, cp as mj, cq as gj, cr as Ld, cs as vj, ct as yj, cu as bj, cv as wj, cw as xj, cx as jj } from "./chunk-main.js";
import { K as rl, r as g, M as Sj, z as Ul, p as ds, t as Un, N as kj, O as Cj, f as we, u as ce, C as vg, F as Pr, Q as Uu, j as l, B as re, a as _e, c as qe, x as et, b as jn, S as ln, E as Ej, i as vo, V as Kl, D as sl, P as Xt, v as Ku, W as yg, X as Nj, Y as Pj, Z as Tj, _ as Gu, $ as Yu, U as Gn, a0 as Jo, d as $t, w as Ut, g as Ct, k as We, I as vn, a1 as al, l as Rj, H as Gl, a2 as Ms, h as bg, a3 as Ij, e as Yl, A as An, R as Gr, a4 as Dp, a5 as Ii, L as Xu, m as Be, n as Ae, T as G, o as te, G as je, a6 as Mj, J as il } from "./chunk-mantine-root.js";
import { u as Aj, I as pn, T as zp, S as me } from "./chunk-Title.js";
import { t as u, formatNumber as le, formatCount as Fe, formatTime as Lj, getLocale as qo, readNumber as wg, numberText as $j, setLocale as Oj } from "./i18n.js";
function ll(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Dj(e, t) {
  return e in t ? rl(t[e]) : rl(e);
}
function zj(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: Dj(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function ns(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function zo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Fj(e, t) {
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
function Zr(e) {
  const t = g.useRef(e);
  return g.useEffect(() => {
    t.current = e;
  }), g.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Xl(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Zr(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), p = g.useMemo(() => {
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
            const S = d.current;
            v(), a(...S);
          }
        }, s));
      }
      if (r && m) {
        a(...h);
        const S = () => {
          v();
        }, j = () => {
          i.current !== 0 && (v(), a(...h));
        }, k = () => {
          v();
        };
        f.flush = j, f.cancel = k, i.current = window.setTimeout(S, n), b();
        return;
      }
      if (r && !m) {
        f._hasPendingCallback = !0;
        const S = () => {
          i.current !== 0 && (v(), a(...h));
        }, j = () => {
          v();
        };
        f.flush = S, f.cancel = j;
        const k = () => {
          v();
        };
        i.current = window.setTimeout(k, n), b();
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
    r,
    s
  ]);
  return g.useEffect(() => () => {
    o ? p.flush() : p.cancel();
  }, [p, o]), p;
}
function _j(e, t) {
  return Sj("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const Bj = (e) => (e + 1) % 1e6;
function Vj() {
  const [, e] = g.useReducer(Bj, 0);
  return e;
}
function Hj(e, t, n) {
  const o = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function xg(e) {
  return {
    x: zo(e.x, 0, 1),
    y: zo(e.y, 0, 1)
  };
}
function jg(e, t, n = "ltr") {
  const o = g.useRef(!1), r = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const p = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const M = zo((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: zo((k - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, f = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", S, { passive: !1 }), document.addEventListener("touchend", v);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", S), document.removeEventListener("touchend", v);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), f());
      }, v = () => {
        r.current && o.current && (r.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, b = (j) => {
        m(), j.preventDefault(), x(j);
      }, x = (j) => p({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), m(), S(j);
      }, S = (j) => {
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
function qj(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Fj(e[n], t[n])) return !1;
  return !0;
}
function Wj(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return qj(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Fp(e, t) {
  g.useEffect(e, Wj(t));
}
function Uj(e, t, n = { autoInvoke: !1 }) {
  const o = g.useRef(null), r = Zr(e), s = g.useCallback((...i) => {
    o.current || (o.current = window.setTimeout(() => {
      r(...i), o.current = null;
    }, t));
  }, [t]), a = g.useCallback(() => {
    o.current && (window.clearTimeout(o.current), o.current = null);
  }, []);
  return g.useEffect(() => (n.autoInvoke && s(), a), [a, s]), {
    start: s,
    clear: a
  };
}
function Kj(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Gj() {
  const [e, t] = g.useState(!1);
  return Ul(() => {
    t(typeof window < "u" && !Yj() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Yj() {
  return navigator.userAgent.includes("OPR");
}
function Xj(e, t, n) {
  const o = g.useRef(null);
  g.useEffect(() => {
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
function Jj() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function Zj(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Gc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function cl(e) {
  return typeof e == "number" && e > 0;
}
function Qj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [p, f] = g.useState(r ? {} : a), [h, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    Un.flushSync(() => f(j));
  }, b = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Zj(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  ds(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Un.flushSync(() => m("entering")), b({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Gc(d);
        if (!cl(E)) {
          v({}), m("entered"), c();
          return;
        }
        b({
          ...x(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Un.flushSync(() => m("exiting"));
      const E = Gc(d);
      if (!cl(E)) {
        v(a), m("exited"), c();
        return;
      }
      b({
        ...x(E),
        willChange: "height",
        height: E
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const S = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const k = Gc(d);
        k === p.height ? v({}) : b({ height: k }), m("entered"), c();
      } else p.height === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Am(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function eS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Yc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function tS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [p, f] = g.useState(r ? {} : a), [h, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    Un.flushSync(() => f(j));
  }, b = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? eS(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  ds(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Un.flushSync(() => m("entering")), b({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Yc(d);
        if (!cl(E)) {
          v({}), m("entered"), c();
          return;
        }
        b({
          ...x(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Un.flushSync(() => m("exiting"));
      const E = Yc(d);
      if (!cl(E)) {
        v(a), m("exited"), c();
        return;
      }
      b({
        ...x(E),
        willChange: "width",
        width: E
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || b({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const S = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const k = Yc(d);
        k === p.width ? v({}) : b({ width: k }), m("entered"), c();
      } else p.width === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Am(d, j?.ref),
      onTransitionEnd: S,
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
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function nS(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Mi(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Mi(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function no(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = no(e, a.shadowRoot);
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
function _a(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function _p(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function oS({ keepTransitions: e } = {}) {
  const t = g.useRef(Pd), n = g.useRef(-1), o = g.use(kj), r = Cj(), s = g.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    o.setColorScheme(f), t.current = e ? () => {
    } : _p(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : _p(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = _j("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, p = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: p
  };
}
function dl(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...dl(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const rS = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Cg = we((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: p, ref: f, orientation: h, ...m } = ce("Collapse", rS, e), v = vg(), b = Pr(), x = Uu(), w = b.respectReducedMotion && x ? 0 : o, S = (h === "horizontal" ? tS : Qj)({
    expanded: n,
    transitionDuration: w,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (w === 0)
    return d === !0 && (p === "display-none" || v !== "test") ? p === "display-none" ? /* @__PURE__ */ l.jsx(re, {
      ...m,
      style: {
        ...dl(s, b),
        ...n ? {} : { display: "none" }
      },
      ref: f,
      children: t
    }) : /* @__PURE__ */ l.jsx(g.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(re, {
        ...m,
        style: s,
        ref: f,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(re, {
      ...m,
      style: s,
      ref: f,
      children: t
    }) : null;
  const j = S.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = p === "display-none" ? t : /* @__PURE__ */ l.jsx(g.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(re, {
    ...m,
    ...S.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${r}` : "none",
        ...dl(s, b),
        ...d && p === "display-none" && j ? { display: "none" } : {}
      },
      ref: f
    }),
    children: k
  });
});
Cg.displayName = "@mantine/core/Collapse";
const [sS, Sn] = ko("ScrollArea.Root component was not found in tree");
function Wo(e, t) {
  const n = g.useEffectEvent(t);
  Ul(() => {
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
function aS(e) {
  const { style: t, ...n } = e, o = Sn(), [r, s] = g.useState(0), [a, i] = g.useState(0), c = !!(r && a);
  return Wo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), Wo(o.scrollbarY, () => {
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
function iS(e) {
  const t = Sn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(aS, { ...e }) : null;
}
const lS = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Eg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ce("ScrollAreaRoot", lS, e), [i, c] = g.useState(null), [d, p] = g.useState(null), [f, h] = g.useState(null), [m, v] = g.useState(null), [b, x] = g.useState(null), [w, S] = g.useState(0), [j, k] = g.useState(0), [E, M] = g.useState(!1), [A, P] = g.useState(!1), $ = ut(s, c);
  return /* @__PURE__ */ l.jsx(sS, {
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
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: M,
      scrollbarY: b,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: P,
      onCornerWidthChange: S,
      onCornerHeightChange: k,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(re, {
      ...a,
      ref: $,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${w}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Eg.displayName = "@mantine/core/ScrollAreaRoot";
function Ng(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Jl(e) {
  const t = Ng(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Pg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function cS(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function Bp(e, t, n = "ltr") {
  const o = Jl(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = cS(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Pg([0, a], [0, i])(c);
}
function dS(e, t, n, o = "ltr") {
  const r = Jl(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, p = n.content - n.viewport, f = o === "ltr" ? [0, p] : [p * -1, 0];
  return Pg([c, d], f)(e);
}
function Tg(e, t) {
  return e > 0 && e < t;
}
function Ao(e) {
  return e ? parseInt(e, 10) : 0;
}
function ir(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [uS, Rg] = ko("ScrollAreaScrollbar was not found in tree");
function Ig(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: p, ...f } = e, h = Sn(), [m, v] = g.useState(null), b = ut(p, v), x = g.useRef(null), w = g.useRef(""), { viewport: S } = h, j = t.content - t.viewport, k = g.useEffectEvent(c), E = Zr(a), M = Xl(d, 10), A = (P) => {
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
      m?.contains(R) && k($, j);
    };
    return document.addEventListener("wheel", P, { passive: !1 }), () => document.removeEventListener("wheel", P, { passive: !1 });
  }, [
    S,
    m,
    j
  ]), g.useEffect(E, [t, E]), Wo(m, M), Wo(h.content, M), /* @__PURE__ */ l.jsx(uS, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Zr(o),
      onThumbPointerUp: Zr(r),
      onThumbPositionChange: E,
      onThumbPointerDown: Zr(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...f,
      ref: b,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...f.style
      },
      onPointerDown: ir(e.onPointerDown, (P) => {
        P.preventDefault(), P.button === 0 && (P.target.setPointerCapture(P.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(P));
      }),
      onPointerMove: ir(e.onPointerMove, A),
      onPointerUp: ir(e.onPointerUp, (P) => {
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
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Sn(), [i, c] = g.useState(), d = g.useRef(null), p = ut(r, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Ig, {
    "data-orientation": "horizontal",
    ...s,
    ref: p,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${Jl(t)}px`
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
          paddingStart: Ao(i.paddingLeft),
          paddingEnd: Ao(i.paddingRight)
        }
      });
    }
  });
};
Mg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Ag(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Sn(), [i, c] = g.useState(), d = g.useRef(null), p = ut(r, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Ig, {
    ...s,
    "data-orientation": "vertical",
    ref: p,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Jl(t)}px`,
      ...o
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
          paddingStart: Ao(i.paddingTop),
          paddingEnd: Ao(i.paddingBottom)
        }
      });
    }
  });
}
Ag.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Zl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = _l(), r = Sn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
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
  }, f = (h, m) => dS(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Mg, {
    ...p,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollLeft, m = Bp(h, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      r.viewport && (r.viewport.scrollLeft = f(h, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Ag, {
    ...p,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const h = r.viewport.scrollTop, m = Bp(h, i);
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
Zl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Ju(e) {
  const t = Sn(), { forceMount: n, ...o } = e, [r, s] = g.useState(!1), a = e.orientation === "horizontal", i = Xl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Wo(t.viewport, i), Wo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(Zl, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
Ju.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Lg(e) {
  const { forceMount: t, ...n } = e, o = Sn(), [r, s] = g.useState(!1);
  return g.useEffect(() => {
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(Ju, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Lg.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function fS(e) {
  const { forceMount: t, ...n } = e, o = Sn(), r = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = Xl(() => a("idle"), 100);
  return g.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), g.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let p = c[d];
      const f = () => {
        const h = c[d];
        p !== h && (a("scrolling"), i()), p = h;
      };
      return c.addEventListener("scroll", f), () => c.removeEventListener("scroll", f);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Zl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: ir(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: ir(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function $d(e) {
  const { forceMount: t, ...n } = e, o = Sn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Lg, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(fS, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(Ju, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(Zl, { ...n }) : null;
}
$d.displayName = "@mantine/core/ScrollAreaScrollbar";
function pS(e, t = () => {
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
function $g(e) {
  const { style: t, ref: n, ...o } = e, r = Sn(), s = Rg(), { onThumbPositionChange: a } = s, i = ut(n, s.onThumbChange), c = g.useRef(void 0), d = Xl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: p } = r;
    if (p) {
      const f = () => {
        if (d(), !c.current) {
          const h = pS(p, a);
          c.current = h, a();
        }
      };
      return a(), p.addEventListener("scroll", f), () => p.removeEventListener("scroll", f);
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
    onPointerDownCapture: ir(e.onPointerDownCapture, (p) => {
      const f = p.target.getBoundingClientRect(), h = p.clientX - f.left, m = p.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: ir(e.onPointerUp, s.onThumbPointerUp)
  });
}
$g.displayName = "@mantine/core/ScrollAreaThumb";
function Od(e) {
  const { forceMount: t, ...n } = e, o = Rg();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx($g, { ...n }) : null;
}
Od.displayName = "@mantine/core/ScrollAreaThumb";
function Og({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Sn(), a = ut(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: p, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, v = d < 1, b = d >= p - f - 1;
      h > m && (v || b) && c.stopPropagation();
    }
  };
  return /* @__PURE__ */ l.jsx(re, {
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
Og.displayName = "@mantine/core/ScrollAreaViewport";
var Zu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Dg = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, zg = qe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": et(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), Zn = we((e) => {
  const t = ce("ScrollArea", Dg, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: p, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: v, offsetScrollbars: b, scrollbars: x, onBottomReached: w, onTopReached: S, onLeftReached: j, onRightReached: k, overscrollBehavior: E, startScrollPosition: M, verticalScrollbarPosition: A, attributes: P, ...$ } = t, [R, B] = g.useState(!1), [z, _] = g.useState(!1), [O, q] = g.useState(!1), F = g.useRef(!0), I = g.useRef(!1), N = g.useRef(!0), T = g.useRef(!1), D = _e({
    name: "ScrollArea",
    props: t,
    classes: Zu,
    className: o,
    style: r,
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
  return Wo(b === "present" ? L : null, () => {
    const ee = H.current;
    ee && (_(ee.scrollHeight > ee.clientHeight), q(ee.scrollWidth > ee.clientWidth));
  }), Ul(() => {
    M && H.current && H.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Eg, {
    getStyles: D,
    type: d === "never" ? "always" : d,
    scrollHideDelay: p,
    scrollbars: x,
    ...D("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(Og, {
        ...f,
        ...D("viewport", { style: f?.style }),
        ref: Q,
        "data-offset-scrollbars": b === !0 ? "xy" : b || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": b === "present" && !O ? "true" : void 0,
        "data-vertical-hidden": b === "present" && !z ? "true" : void 0,
        onScroll: (ee) => {
          f?.onScroll?.(ee), m?.({
            x: ee.currentTarget.scrollLeft,
            y: ee.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: pe, clientHeight: Le, scrollLeft: se, scrollWidth: X, clientWidth: ae } = ee.currentTarget, he = ue - (pe - Le) >= -0.8, Ce = ue === 0;
          he && !I.current && w?.(), Ce && !F.current && S?.(), I.current = he, F.current = Ce;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !T.current && k?.(), Y && !N.current && j?.(), T.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx($d, {
        ...D("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || b === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Od, { ...D("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx($d, {
        ...D("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || b === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Od, { ...D("thumb") })
      }),
      /* @__PURE__ */ l.jsx(iS, {
        ...D("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Zn.displayName = "@mantine/core/ScrollArea";
const Qu = we((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: p, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: v, scrollbars: b, style: x, vars: w, onBottomReached: S, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: E, onOverflowChange: M, ...A } = ce("ScrollAreaAutosize", Dg, e), P = g.useRef(null), [$, R] = g.useState(null), B = g.useCallback((F) => {
    R((I) => I === F ? I : F);
  }, []), z = Lm([
    p,
    P,
    B
  ]), _ = g.useRef(!1), O = g.useRef(!1), q = g.useEffectEvent(() => {
    const F = P.current;
    if (!F || !M) return;
    const I = F.scrollHeight > F.clientHeight;
    I !== _.current && (O.current ? M(I) : (O.current = !0, I && M(!0)), _.current = I);
  });
  return Wo(M ? $ : null, q), /* @__PURE__ */ l.jsx(re, {
    ...A,
    variant: m,
    style: [{
      display: "flex",
      overflow: "hidden"
    }, x],
    children: /* @__PURE__ */ l.jsx(re, {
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
        viewportProps: v,
        vars: w,
        scrollbars: b,
        onBottomReached: S,
        onTopReached: j,
        startScrollPosition: k,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Zn.classes = Zu;
Zn.varsResolver = zg;
Qu.displayName = "@mantine/core/ScrollAreaAutosize";
Qu.classes = Zu;
Zn.Autosize = Qu;
const hS = {
  duration: 100,
  transition: "fade"
};
function Vp(e, t) {
  return {
    ...hS,
    ...t,
    ...e
  };
}
const [mS, Co] = ko("ModalBase component was not found in tree");
function gS({ opened: e, transitionDuration: t }) {
  const [n, o] = g.useState(e), r = g.useRef(-1), s = Uu() ? 0 : t;
  return g.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function vS({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = jn(e), [d, p] = g.useState(!1), [f, h] = g.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, v = gS({
    opened: n,
    transitionDuration: m
  });
  return Hj("keydown", (b) => {
    b.key === "Escape" && r && !b.isComposing && n && !i?.has(b) && b.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(b), s());
  }, { capture: !0 }), Nx({
    opened: n,
    shouldReturnFocus: o && a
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
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Hn.apply(this, arguments);
};
function Fg(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function yS(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Ai = "right-scroll-bar-position", Li = "width-before-scroll-bar", bS = "with-scroll-bars-hidden", wS = "--removed-body-scroll-bar-size";
function Xc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function xS(e, t) {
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
        set current(o) {
          var r = n.value;
          r !== o && (n.value = o, n.callback(o, r));
        }
      }
    };
  })[0];
  return n.callback = t, n.facade;
}
var jS = typeof window < "u" ? g.useLayoutEffect : g.useEffect, Hp = /* @__PURE__ */ new WeakMap();
function SS(e, t) {
  var n = xS(null, function(o) {
    return e.forEach(function(r) {
      return Xc(r, o);
    });
  });
  return jS(function() {
    var o = Hp.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || Xc(i, null);
      }), s.forEach(function(i) {
        r.has(i) || Xc(i, a);
      });
    }
    Hp.set(n, e);
  }, [e]), n;
}
function kS(e) {
  return e;
}
function CS(e, t) {
  t === void 0 && (t = kS);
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
  return r;
}
function ES(e) {
  e === void 0 && (e = {});
  var t = CS(null);
  return t.options = Hn({ async: !0, ssr: !1 }, e), t;
}
var _g = function(e) {
  var t = e.sideCar, n = Fg(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return g.createElement(o, Hn({}, n));
};
_g.isSideCarExport = !0;
function NS(e, t) {
  return e.useMedium(t), _g;
}
var Bg = ES(), Jc = function() {
}, Ql = g.forwardRef(function(e, t) {
  var n = g.useRef(null), o = g.useState({
    onScrollCapture: Jc,
    onWheelCapture: Jc,
    onTouchMoveCapture: Jc
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, p = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, v = e.noIsolation, b = e.inert, x = e.allowPinchZoom, w = e.as, S = w === void 0 ? "div" : w, j = e.gapMode, k = Fg(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = h, M = SS([n, t]), A = Hn(Hn({}, k), r);
  return g.createElement(
    g.Fragment,
    null,
    p && g.createElement(E, { sideCar: Bg, removeScrollBar: d, shards: f, noRelative: m, noIsolation: v, inert: b, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), Hn(Hn({}, A), { ref: M })) : g.createElement(S, Hn({}, A, { className: c, ref: M }), i)
  );
});
Ql.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ql.classNames = {
  fullWidth: Li,
  zeroRight: Ai
};
var PS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function TS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = PS();
  return t && e.setAttribute("nonce", t), e;
}
function RS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function IS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var MS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = TS()) && (RS(t, n), IS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, AS = function() {
  var e = MS();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Vg = function() {
  var e = AS(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, LS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Zc = function(e) {
  return parseInt(e || "", 10) || 0;
}, $S = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Zc(n), Zc(o), Zc(r)];
}, OS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return LS;
  var t = $S(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, DS = Vg(), os = "data-scroll-locked", zS = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(bS, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(os, `] {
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
  
  .`).concat(Ai, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Li, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Ai, " .").concat(Ai, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Li, " .").concat(Li, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(os, `] {
    `).concat(wS, ": ").concat(i, `px;
  }
`);
}, qp = function() {
  var e = parseInt(document.body.getAttribute(os) || "0", 10);
  return isFinite(e) ? e : 0;
}, FS = function() {
  g.useEffect(function() {
    return document.body.setAttribute(os, (qp() + 1).toString()), function() {
      var e = qp() - 1;
      e <= 0 ? document.body.removeAttribute(os) : document.body.setAttribute(os, e.toString());
    };
  }, []);
}, _S = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  FS();
  var s = g.useMemo(function() {
    return OS(r);
  }, [r]);
  return g.createElement(DS, { styles: zS(s, !t, r, n ? "" : "!important") });
}, Dd = !1;
if (typeof window < "u")
  try {
    var fi = Object.defineProperty({}, "passive", {
      get: function() {
        return Dd = !0, !0;
      }
    });
    window.addEventListener("test", fi, fi), window.removeEventListener("test", fi, fi);
  } catch {
    Dd = !1;
  }
var Br = Dd ? { passive: !1 } : !1, BS = function(e) {
  return e.tagName === "TEXTAREA";
}, Hg = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !BS(e) && n[t] === "visible")
  );
}, VS = function(e) {
  return Hg(e, "overflowY");
}, HS = function(e) {
  return Hg(e, "overflowX");
}, Wp = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = qg(e, o);
    if (r) {
      var s = Wg(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, qS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, WS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, qg = function(e, t) {
  return e === "v" ? VS(t) : HS(t);
}, Wg = function(e, t) {
  return e === "v" ? qS(t) : WS(t);
}, US = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, KS = function(e, t, n, o, r) {
  var s = US(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, p = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Wg(e, i), v = m[0], b = m[1], x = m[2], w = b - x - s * v;
    (v || w) && qg(e, i) && (f += w, h += v);
    var S = i.parentNode;
    i = S && S.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? S.host : S;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (p && Math.abs(f) < 1 || !p && Math.abs(h) < 1) && (d = !0), d;
}, pi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Up = function(e) {
  return [e.deltaX, e.deltaY];
}, Kp = function(e) {
  return e && "current" in e ? e.current : e;
}, GS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, YS = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, XS = 0, Vr = [];
function JS(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), o = g.useRef(), r = g.useState(XS++)[0], s = g.useState(Vg)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var b = yS([e.lockRef.current], (e.shards || []).map(Kp), !0).filter(Boolean);
      return b.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), b.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = g.useCallback(function(b, x) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = pi(b), S = n.current, j = "deltaX" in b ? b.deltaX : S[0] - w[0], k = "deltaY" in b ? b.deltaY : S[1] - w[1], E, M = b.target, A = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in b && A === "h" && M.type === "range")
      return !1;
    var P = window.getSelection(), $ = P && P.anchorNode, R = $ ? $ === M || $.contains(M) : !1;
    if (R)
      return !1;
    var B = Wp(A, M);
    if (!B)
      return !0;
    if (B ? E = A : (E = A === "v" ? "h" : "v", B = Wp(A, M)), !B)
      return !1;
    if (!o.current && "changedTouches" in b && (j || k) && (o.current = E), !E)
      return !0;
    var z = o.current || E;
    return KS(z, x, b, z === "h" ? j : k);
  }, []), c = g.useCallback(function(b) {
    var x = b;
    if (!(!Vr.length || Vr[Vr.length - 1] !== s)) {
      var w = "deltaY" in x ? Up(x) : pi(x), S = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && GS(E.delta, w);
      })[0];
      if (S && S.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!S) {
        var j = (a.current.shards || []).map(Kp).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(b, x, w, S) {
    var j = { name: b, delta: x, target: w, should: S, shadowParent: ZS(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), p = g.useCallback(function(b) {
    n.current = pi(b), o.current = void 0;
  }, []), f = g.useCallback(function(b) {
    d(b.type, Up(b), b.target, i(b, e.lockRef.current));
  }, []), h = g.useCallback(function(b) {
    d(b.type, pi(b), b.target, i(b, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Vr.push(s), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, Br), document.addEventListener("touchmove", c, Br), document.addEventListener("touchstart", p, Br), function() {
      Vr = Vr.filter(function(b) {
        return b !== s;
      }), document.removeEventListener("wheel", c, Br), document.removeEventListener("touchmove", c, Br), document.removeEventListener("touchstart", p, Br);
    };
  }, []);
  var m = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: YS(r) }) : null,
    m ? g.createElement(_S, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function ZS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const QS = NS(Bg, JS);
var Ug = g.forwardRef(function(e, t) {
  return g.createElement(Ql, Hn({}, e, { ref: t, sideCar: QS }));
});
Ug.classNames = Ql.classNames;
function Kg({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: p, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: v, children: b, zIndex: x, shadow: w, padding: S, __vars: j, unstyled: k, removeScrollProps: E, __handledEscapeEvents: M, ...A }) {
  const { _id: P, titleMounted: $, bodyMounted: R, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = vS({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: p,
    handledEscapeEvents: M
  }), { key: O, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(Zi, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(mS, {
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
        getTitleId: () => `${P}-title`,
        getBodyId: () => `${P}-body`,
        titleMounted: $,
        bodyMounted: R,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Ug, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(re, {
          ...A,
          id: P,
          __vars: {
            ...j,
            "--mb-z-index": (x || Cr("modal")).toString(),
            "--mb-shadow": Ej(w),
            "--mb-padding": ln(S)
          },
          children: b
        })
      }, O)
    })
  });
}
Kg.displayName = "@mantine/core/ModalBase";
function ek() {
  const e = Co();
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
  const n = ek(), o = Co();
  return /* @__PURE__ */ l.jsx(re, {
    id: n,
    className: vo({ [us.body]: !o.unstyled }, e),
    ...t
  });
}
Gg.displayName = "@mantine/core/ModalBaseBody";
function Yg({ className: e, onClick: t, ...n }) {
  const o = Co();
  return /* @__PURE__ */ l.jsx(Kl, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: vo({ [us.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
Yg.displayName = "@mantine/core/ModalBaseCloseButton";
function Xg({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = Co();
  return /* @__PURE__ */ l.jsx(sl, {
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
      className: vo({ [us.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Px, {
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
          style: [r, c],
          className: vo({ [us.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Xg.displayName = "@mantine/core/ModalBaseContent";
function Jg({ className: e, ...t }) {
  const n = Co();
  return /* @__PURE__ */ l.jsx(re, {
    component: "header",
    className: vo({ [us.header]: !n.unstyled }, e),
    ...t
  });
}
Jg.displayName = "@mantine/core/ModalBaseHeader";
const tk = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function nk(e) {
  const t = Co();
  return {
    ...tk,
    ...t.transitionProps,
    ...e
  };
}
function Zg({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Co(), a = nk(t);
  return /* @__PURE__ */ l.jsx(sl, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Tx, {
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
Zg.displayName = "@mantine/core/ModalBaseOverlay";
function ok() {
  const e = Co();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Qg({ className: e, ...t }) {
  const n = ok(), o = Co();
  return /* @__PURE__ */ l.jsx(re, {
    component: "h2",
    className: vo({ [us.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
Qg.displayName = "@mantine/core/ModalBaseTitle";
function rk({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const sk = {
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
const Ln = Ku((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: p, align: f, justify: h, wrap: m, direction: v, attributes: b, ...x } = t, w = _e({
    name: "Flex",
    classes: ev,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), S = Pr(), j = yg(), k = Nj({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: p,
      align: f,
      justify: h,
      wrap: m,
      direction: v
    },
    theme: S,
    data: sk
  }), E = Pj(), M = E && k.hasResponsiveStyles ? Tj(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Gu, {
    selector: `.${M}`,
    styles: k.styles,
    media: k.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(re, {
    ...w("root", {
      className: M,
      style: Yu(k.inlineStyles)
    }),
    ...x
  })] });
});
Ln.classes = ev;
Ln.displayName = "@mantine/core/Flex";
function ak(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function ik({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [p, f] = g.useState(typeof o == "boolean" ? o : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), S = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), E = window.getComputedStyle(t), M = Ao(k.borderTopWidth) + Ao(E.borderTopWidth), A = Ao(k.borderLeftWidth) + Ao(E.borderLeftWidth), P = {
      top: (x.top - w.top) / j - M,
      left: (x.left - w.left) / S - A,
      width: x.width / S,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${P.top}px) translateX(${P.left}px)`, n.current.style.width = `${P.width}px`, n.current.style.height = `${P.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), b = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, h(), e)
      return v.current = new ResizeObserver(m), v.current.observe(e), t && (b.current = new ResizeObserver(m), b.current.observe(t)), () => {
        v.current?.disconnect(), b.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (w) => {
        ak(w.target, t) && (m(), f(!1));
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
  }, [s]), Uj(() => {
    Sg() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Xj((x) => {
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
const nv = qe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ec = we((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: p, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: v, attributes: b, ref: x, ...w } = t, S = Uu(), j = _e({
    name: "FloatingIndicator",
    classes: tv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: nv,
    stylesCtx: { shouldReduceMotion: S }
  }), k = g.useRef(null), { initialized: E, hidden: M } = ik({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: v
  }), A = ut(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(re, {
    ref: A,
    mod: [{
      initialized: E,
      hidden: M
    }, f],
    ...j("root"),
    ...w
  });
});
ec.displayName = "@mantine/core/FloatingIndicator";
ec.classes = tv;
ec.varsResolver = nv;
const [lk, ef] = ko("Accordion component was not found in the tree"), [ck, ov] = ko("Accordion.Item component was not found in the tree");
var Ba = {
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
const tf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: p, disabled: f, mod: h, ...m } = ce("AccordionControl", null, e), { value: v } = ov(), b = ef(), x = b.isItemActive(v), w = typeof b.order == "number", S = `h${b.order}`, j = /* @__PURE__ */ l.jsxs(Gn, {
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
        disabled: f
      },
      h
    ],
    onClick: (k) => {
      c?.(k), b.onChange(v);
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
      /* @__PURE__ */ l.jsx(re, {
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
        children: p
      }),
      i && /* @__PURE__ */ l.jsx(re, {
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
  return w ? /* @__PURE__ */ l.jsx(S, {
    ...b.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
tf.displayName = "@mantine/core/AccordionControl";
tf.classes = Ba;
const nf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ce("AccordionItem", null, e), d = ef();
  return /* @__PURE__ */ l.jsx(ck, {
    value: { value: a },
    children: /* @__PURE__ */ l.jsx(re, {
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
nf.displayName = "@mantine/core/AccordionItem";
nf.classes = Ba;
const of = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ce("AccordionPanel", null, e), { value: p } = ov(), f = ef();
  return /* @__PURE__ */ l.jsx(Cg, {
    ...f.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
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
        styles: r
      }),
      children: a
    })
  });
});
of.displayName = "@mantine/core/AccordionPanel";
of.classes = Ba;
const dk = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, rv = qe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : et(n),
  "--accordion-radius": o === void 0 ? void 0 : Ut(o)
} })), ze = Jo((e) => {
  const t = ce("Accordion", dk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: p, defaultValue: f, onChange: h, id: m, loop: v, transitionDuration: b, disableChevronRotation: x, disableCollapse: w, chevronPosition: S, chevronSize: j, order: k, chevron: E, variant: M, radius: A, chevronIconSize: P, attributes: $, keepMounted: R, keepMountedMode: B, ...z } = t, _ = jn(m), [O, q] = $t({
    value: p,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (T) => Array.isArray(O) ? O.includes(T) : T === O, I = (T) => {
    if (!Array.isArray(O) && w && T === O) return;
    const D = Array.isArray(O) ? O.includes(T) ? O.filter((H) => H !== T) : [...O, T] : T === O ? null : T;
    q(D);
  }, N = _e({
    name: "Accordion",
    classes: Ba,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: rv
  });
  return /* @__PURE__ */ l.jsx(lk, {
    value: {
      isItemActive: F,
      onChange: I,
      getControlId: ll(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ll(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(Om, { size: P }),
      transitionDuration: b,
      disableChevronRotation: x,
      chevronPosition: S,
      order: k,
      loop: v,
      getStyles: N,
      variant: M,
      unstyled: a,
      keepMounted: R,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ l.jsx(re, {
      ...N("root"),
      id: _,
      ...z,
      variant: M,
      "data-accordion": !0,
      children: c
    })
  });
});
ze.classes = Ba;
ze.varsResolver = rv;
ze.displayName = "@mantine/core/Accordion";
ze.Item = nf;
ze.Panel = of;
ze.Control = tf;
ze.Chevron = Om;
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
const av = qe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Ut(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Va = we((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: p, children: f, id: h, icon: m, withCloseButton: v, onClose: b, closeButtonLabel: x, variant: w, autoContrast: S, role: j, attributes: k, ...E } = t, M = _e({
    name: "Alert",
    classes: sv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: av
  }), A = jn(h), P = p && `${A}-title` || void 0, $ = `${A}-body`;
  return /* @__PURE__ */ l.jsx(re, {
    id: A,
    ...M("root", { variant: w }),
    variant: w,
    ...E,
    role: j || "alert",
    "aria-describedby": f ? $ : void 0,
    "aria-labelledby": p ? P : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...M("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...M("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...M("body"),
          children: [p && /* @__PURE__ */ l.jsx("div", {
            ...M("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: P,
              ...M("label"),
              children: p
            })
          }), f && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...M("message"),
            "data-variant": w,
            children: f
          })]
        }),
        v && /* @__PURE__ */ l.jsx(Kl, {
          ...M("closeButton"),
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
Va.classes = sv;
Va.varsResolver = av;
Va.displayName = "@mantine/core/Alert";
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
const uk = { error: null }, dv = qe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Ct(n, e) : void 0
} })), Ha = we((e) => {
  const t = ce("ComboboxChevron", uk, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: p, mod: f, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Vt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: dv,
    attributes: p,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(re, {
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
Ha.classes = Vt;
Ha.varsResolver = dv;
Ha.displayName = "@mantine/core/ComboboxChevron";
const [fk, hn] = ko("Combobox component was not found in tree");
function uv({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(vn.ClearButton, {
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
uv.displayName = "@mantine/core/ComboboxClearButton";
const rf = we((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ce("ComboboxDropdown", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(cn.Dropdown, {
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
rf.classes = Vt;
rf.displayName = "@mantine/core/ComboboxDropdown";
const pk = { refProp: "ref" }, fv = we((e) => {
  const { children: t, refProp: n, ref: o } = ce("ComboboxDropdownTarget", pk, e);
  if (hn(), !Rx(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(cn.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
fv.displayName = "@mantine/core/ComboboxDropdownTarget";
const sf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ComboboxEmpty", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(re, {
    ...i.getStyles("empty", {
      className: n,
      classNames: t,
      styles: r,
      style: o
    }),
    ...a
  });
});
sf.classes = Vt;
sf.displayName = "@mantine/core/ComboboxEmpty";
function af({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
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
    onKeyDown: p,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const hk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, pv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxEventsTarget", hk, e), p = Bl(t);
  if (!p) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = hn(), h = af({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: p.props.onKeyDown,
    onClick: p.props.onClick,
    autoComplete: i
  });
  return g.cloneElement(p, {
    ...h,
    ...d,
    [n]: ut(c, f.store.targetRef, Lu(p))
  });
});
pv.displayName = "@mantine/core/ComboboxEventsTarget";
const lf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ComboboxFooter", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(re, {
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
lf.classes = Vt;
lf.displayName = "@mantine/core/ComboboxFooter";
const cf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ce("ComboboxGroup", null, e), p = hn(), f = jn(c), h = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(re, {
    role: "group",
    "aria-labelledby": h ? f : void 0,
    ...p.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [h && /* @__PURE__ */ l.jsx("div", {
      id: f,
      ...p.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
cf.classes = Vt;
cf.displayName = "@mantine/core/ComboboxGroup";
const df = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ComboboxHeader", null, e), i = hn();
  return /* @__PURE__ */ l.jsx(re, {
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
df.classes = Vt;
df.displayName = "@mantine/core/ComboboxHeader";
function hv({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
hv.displayName = "@mantine/core/ComboboxHiddenInput";
const uf = we((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: p, onMouseOver: f, disabled: h, selected: m, mod: v, ...b } = t, x = hn(), w = g.useId(), S = c || w;
  return /* @__PURE__ */ l.jsx(re, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...b,
    id: S,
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
uf.classes = Vt;
uf.displayName = "@mantine/core/ComboboxOption";
const ff = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ce("ComboboxOptions", null, e), d = hn(), p = jn(s);
  return g.useEffect(() => {
    d.store.setListId(p);
  }, [p]), /* @__PURE__ */ l.jsx(re, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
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
ff.classes = Vt;
ff.displayName = "@mantine/core/ComboboxOptions";
const mk = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, pf = we((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: p, ...f } = ce("ComboboxSearch", mk, e), h = hn(), m = h.getStyles("search"), v = af({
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
pf.classes = Vt;
pf.displayName = "@mantine/core/ComboboxSearch";
const gk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, mv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxTarget", gk, e), p = Bl(t);
  if (!p) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = hn(), h = af({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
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
function vk(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function yk(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function bk(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function hf({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = $t({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), p = g.useRef(-1), f = g.useRef(null), h = g.useRef(null), m = g.useRef(-1), v = g.useRef(-1), b = g.useRef(-1), x = g.useCallback((F = "unknown") => {
    i || (c(!0), r?.(F));
  }, [
    c,
    r,
    i
  ]), w = g.useCallback((F = "unknown") => {
    i && (c(!1), o?.(F));
  }, [
    c,
    o,
    i
  ]), S = g.useCallback((F = "unknown") => {
    i ? w(F) : x(F);
  }, [
    w,
    x,
    i
  ]), j = g.useCallback(() => {
    const F = Bn(h.current);
    Mi(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = g.useCallback((F) => {
    const I = Bn(h.current), N = Mi(`#${d.current}`, I), T = N ? no("[data-combobox-option]", N) : null;
    if (!T) return null;
    const D = F >= T.length ? 0 : F < 0 ? T.length - 1 : F;
    return p.current = D, T?.[D] && !T[D].hasAttribute("data-combobox-disabled") ? (j(), T[D].setAttribute("data-combobox-selected", "true"), T[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), T[D].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const F = Bn(h.current), I = Mi(`#${d.current} [data-combobox-active]`, F);
    if (I) {
      const N = no(`#${d.current} [data-combobox-option]`, F).findIndex((T) => T === I);
      return k(N);
    }
    return k(0);
  }, [k]), M = g.useCallback(() => {
    const F = Bn(h.current), I = no(`#${d.current} [data-combobox-option]`, F);
    return k(yk(p.current, I, s));
  }, [k, s]), A = g.useCallback(() => {
    const F = Bn(h.current), I = no(`#${d.current} [data-combobox-option]`, F);
    return k(vk(p.current, I, s));
  }, [k, s]), P = g.useCallback(() => {
    const F = Bn(h.current), I = no(`#${d.current} [data-combobox-option]`, F);
    return k(bk(I));
  }, [k]), $ = g.useCallback((F = "selected", I) => {
    if (typeof F == "number") {
      p.current = F;
      const N = Bn(h.current), T = no(`#${d.current} [data-combobox-option]`, N);
      I?.scrollIntoView && T[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    b.current = window.setTimeout(() => {
      const N = Bn(h.current), T = no(`#${d.current} [data-combobox-option]`, N), D = T.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      p.current = D, I?.scrollIntoView && T[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = g.useCallback(() => {
    p.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const F = Bn(h.current);
    no(`#${d.current} [data-combobox-option]`, F)?.[p.current]?.click();
  }, []), z = g.useCallback((F) => {
    d.current = F;
  }, []), _ = g.useCallback(() => {
    m.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), O = g.useCallback(() => {
    v.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = g.useCallback(() => p.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(v.current), window.clearTimeout(b.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: S,
    selectedOptionIndex: p.current,
    getSelectedOptionIndex: q,
    selectOption: k,
    selectFirstOption: P,
    selectActiveOption: E,
    selectNextOption: M,
    selectPreviousOption: A,
    resetSelectedOption: R,
    updateSelectedOptionIndex: $,
    listId: d.current,
    setListId: z,
    clickSelectedOption: B,
    searchRef: f,
    focusSearchInput: _,
    targetRef: h,
    focusTarget: O
  };
}
const wk = {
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
    "--combobox-option-fz": al(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : et(n),
    "--combobox-option-fz": al(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), $e = (e) => {
  const t = ce("Combobox", wk, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: p, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: v, attributes: b, floatingHeight: x, middlewares: w, ...S } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: P, availableWidth: $, elements: R, ...B }) => {
        R.floating.style.setProperty("--combobox-floating-max-height", `${P}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: P,
          availableWidth: $,
          elements: R,
          ...B
        }) : z && Object.assign(R.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${P}px`
        });
      }
    }
  } : w, k = hf(), E = a || k, M = _e({
    name: m || "Combobox",
    classes: Vt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: b,
    vars: i,
    varsResolver: gv
  }), A = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(fk, {
    value: {
      getStyles: M,
      store: E,
      onOptionSubmit: c,
      size: p,
      resetSelectionOnOptionHover: h,
      readOnly: v,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(cn, {
      opened: E.dropdownOpened,
      ...S,
      middlewares: j,
      onChange: (P) => !P && A(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, xk = (e) => e;
$e.extend = xk;
$e.classes = Vt;
$e.varsResolver = gv;
$e.displayName = "@mantine/core/Combobox";
$e.Target = mv;
$e.Dropdown = rf;
$e.Options = ff;
$e.Option = uf;
$e.Search = pf;
$e.Empty = sf;
$e.Chevron = Ha;
$e.Footer = lf;
$e.Header = df;
$e.EventsTarget = pv;
$e.DropdownTarget = fv;
$e.Group = cf;
$e.ClearButton = uv;
$e.HiddenInput = hv;
function vv({ children: e, role: t }) {
  const n = g.use(Rj);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const mf = g.createContext(null), jk = { hiddenInputValuesSeparator: "," }, gf = Jo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: p, maxSelectedValues: f, disabled: h, ...m } = ce("CheckboxGroup", jk, e), [v, b] = $t({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const E = v.includes(k);
    !E && f && v.length >= f || b(E ? v.filter((M) => M !== k) : [...v, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!f) return !1;
    const k = v.includes(j), E = v.length >= f;
    return !k && E;
  }, S = v.join(d);
  return /* @__PURE__ */ l.jsx(mf, {
    value: {
      value: v,
      onChange: x,
      size: r,
      isDisabled: w
    },
    children: /* @__PURE__ */ l.jsxs(vn.Wrapper, {
      size: r,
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
        value: S,
        ...p
      })]
    })
  });
}));
gf.classes = vn.Wrapper.classes;
gf.displayName = "@mantine/core/CheckboxGroup";
var yv = { card: "m_26775b0a" };
const bv = g.createContext(null), Sk = { withBorder: !0 }, wv = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), tc = we((e) => {
  const t = ce("CheckboxCard", Sk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, defaultChecked: m, onChange: v, indeterminate: b, attributes: x, ...w } = t, S = _e({
    name: "CheckboxCard",
    classes: yv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: wv,
    rootSelector: "card"
  }), j = g.use(mf), k = typeof c == "boolean" ? c : j ? j.value.includes(f || "") : void 0, [E, M] = $t({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(bv, {
    value: {
      checked: E,
      indeterminate: b
    },
    children: /* @__PURE__ */ l.jsx(Gn, {
      mod: [{
        "with-border": p,
        checked: E,
        indeterminate: b
      }, d],
      ...S("card"),
      ...w,
      role: "checkbox",
      "aria-checked": b ? "mixed" : E,
      onClick: (A) => {
        h?.(A), j?.onChange(f || ""), M(!E);
      }
    })
  });
});
tc.displayName = "@mantine/core/CheckboxCard";
tc.classes = yv;
tc.varsResolver = wv;
var xv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const kk = {
  icon: Dm,
  variant: "filled",
  radius: "sm"
}, jv = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Gl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : Ct(n, e),
    "--checkbox-icon-color": r ? Ct(r, e) : _a(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), nc = we((e) => {
  const t = ce("CheckboxIndicator", kk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: p, color: f, iconColor: h, autoContrast: m, checked: v, mod: b, variant: x, disabled: w, attributes: S, ...j } = t, k = _e({
    name: "CheckboxIndicator",
    classes: xv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: S,
    vars: i,
    varsResolver: jv,
    rootSelector: "indicator"
  }), E = g.use(bv), M = typeof d == "boolean" ? d : E?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(re, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: w
    }, b],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: M,
      ...k("icon")
    })
  });
});
nc.displayName = "@mantine/core/CheckboxIndicator";
nc.classes = xv;
nc.varsResolver = jv;
var Sv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Ck = Sv;
function vf({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: p, error: f, size: h, labelPosition: m = "left", bodyElement: v = "div", labelElement: b = "label", variant: x, style: w, vars: S, mod: j, attributes: k, ...E }) {
  const M = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: Sv,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: k
  }), A = c ? `${d}-description` : void 0, P = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(re, {
    ...M("root"),
    __vars: {
      "--label-fz": al(h),
      "--label-lh": We(h, "label-lh")
    },
    mod: [{ "label-position": m }, j],
    variant: x,
    size: h,
    ...E,
    children: /* @__PURE__ */ l.jsxs(re, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...M("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...M("labelWrapper"),
        "data-disabled": p || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(re, {
            component: b,
            htmlFor: b === "label" ? d : void 0,
            ...M("label"),
            "data-disabled": p || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(vn.Description, {
            id: A,
            size: h,
            __inheritStyles: !1,
            ...M("description"),
            children: c
          }),
          f && typeof f != "boolean" && /* @__PURE__ */ l.jsx(vn.Error, {
            id: P,
            size: h,
            __inheritStyles: !1,
            ...M("error"),
            children: f
          })
        ]
      })]
    })
  });
}
vf.displayName = "@mantine/core/InlineInput";
var kv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Ek = {
  labelPosition: "right",
  icon: Dm,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Cv = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Gl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : Ct(n, e),
    "--checkbox-icon-color": r ? Ct(r, e) : _a(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), zn = we((e) => {
  const t = ce("Checkbox", Ek, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: p, size: f, radius: h, wrapperProps: m, checked: v, labelPosition: b, description: x, error: w, disabled: S, variant: j, indeterminate: k, icon: E, rootRef: M, iconColor: A, onChange: P, autoContrast: $, mod: R, attributes: B, readOnly: z, onClick: _, withErrorStyles: O, ref: q, ...F } = t, I = g.useRef(null), N = g.use(mf), T = f || N?.size, D = _e({
    name: "Checkbox",
    props: t,
    classes: kv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Cv
  }), { styleProps: H, rest: L } = bg(F), V = jn(p), W = [
    x ? `${V}-description` : void 0,
    w && typeof w != "boolean" ? `${V}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(L.value) ?? v,
    onChange: (pe) => {
      z || (N?.onChange(pe), P?.(pe));
    }
  }, ee = N?.isDisabled?.(L.value) ?? !1, ue = S || ee;
  return g.useEffect(() => {
    I.current && (I.current.indeterminate = k || !1, k ? I.current.setAttribute("data-indeterminate", "true") : I.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(vf, {
    ...D("root"),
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
    ref: M,
    mod: R,
    attributes: B,
    inert: L.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...D("inner"),
      mod: { labelPosition: b },
      children: [/* @__PURE__ */ l.jsx(re, {
        component: "input",
        id: V,
        ref: ut(I, q),
        mod: {
          error: !!w,
          "with-error-styles": O
        },
        ...D("input", {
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
          z && Q.checked === void 0 && pe.preventDefault(), _?.(pe);
        }
      }), /* @__PURE__ */ l.jsx(E, {
        indeterminate: k,
        ...D("icon")
      })]
    })
  });
});
zn.classes = {
  ...kv,
  ...Ck
};
zn.varsResolver = Cv;
zn.displayName = "@mantine/core/Checkbox";
zn.Group = gf;
zn.Indicator = nc;
zn.Card = tc;
function fa(e) {
  return "group" in e;
}
function Ev({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    fa(a) && r.push({
      group: a.group,
      items: Ev({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), fa(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function Nk(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Nv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (fa(n)) Nv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Pk(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Pv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!fa(e)) {
    const c = Pk(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(zm, { className: Vt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Vt.optionsDropdownCheckPlaceholder }) : null), p = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx($e.Option, {
      value: e.value,
      disabled: e.disabled,
      className: vo({ [Vt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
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
    value: o,
    unstyled: s,
    withCheckIcon: t,
    withAlignedLabels: n,
    checkIconPosition: r,
    renderOption: a
  }, `${c.value}`));
  return /* @__PURE__ */ l.jsx($e.Group, {
    label: e.group,
    children: i
  });
}
function Tk({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: p = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: v, unstyled: b, labelId: x, renderOption: w, scrollAreaProps: S, "aria-label": j }) {
  const k = hn();
  Nv(e);
  const E = typeof r == "string" ? (o || Ev)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = Nk(E), A = E.map((P, $) => /* @__PURE__ */ l.jsx(Pv, {
    data: P,
    withCheckIcon: p,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: b,
    renderOption: w
  }, fa(P) ? `group-${typeof P.group == "string" ? P.group : $}` : `${P.value}`));
  return /* @__PURE__ */ l.jsx($e.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs($e.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(Zn.Autosize, {
        mah: (i ?? k.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...S,
        children: A
      }) : A, M && v && /* @__PURE__ */ l.jsx($e.Empty, { children: v })]
    })
  });
}
var Tv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const Rv = qe((e, { radius: t, color: n, gradient: o, variant: r, size: s, autoContrast: a, circle: i }) => {
  const c = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    gradient: o,
    variant: r || "filled",
    autoContrast: a
  });
  return { root: {
    "--badge-height": We(s, "badge-height"),
    "--badge-padding-x": We(s, "badge-padding-x"),
    "--badge-fz": We(s, "badge-fz"),
    "--badge-radius": i || t === void 0 ? void 0 : Ut(t),
    "--badge-bg": n || r ? c.background : void 0,
    "--badge-color": n || r ? c.color : void 0,
    "--badge-bd": n || r ? c.border : void 0,
    "--badge-dot-color": r === "dot" ? Ct(n, e) : void 0
  } };
}), oc = Ku((e) => {
  const t = ce("Badge", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: p, leftSection: f, rightSection: h, children: m, variant: v, fullWidth: b, autoContrast: x, circle: w, mod: S, attributes: j, ...k } = t, E = _e({
    name: "Badge",
    props: t,
    classes: Tv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Rv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    variant: v,
    mod: [{
      block: b,
      circle: w,
      "with-right-section": !!h,
      "with-left-section": !!f
    }, S],
    ...E("root", { variant: v }),
    ...k,
    children: [
      f && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "left",
        children: f
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...E("label"),
        children: m
      }),
      h && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "right",
        children: h
      })
    ]
  });
});
oc.classes = Tv;
oc.varsResolver = Rv;
oc.displayName = "@mantine/core/Badge";
function Rk(e) {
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
const Gp = { withShadow: !0 }, Mv = qe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ut(t),
  "--cs-size": et(n)
} })), Tr = Ku((e) => {
  const t = ce("ColorSwatch", Gp, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: p, children: f, attributes: h, ...m } = ce("ColorSwatch", Gp, t), v = _e({
    name: "ColorSwatch",
    props: t,
    classes: Iv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Mv
  });
  return /* @__PURE__ */ l.jsxs(re, {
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
Tr.classes = Iv;
Tr.varsResolver = Mv;
Tr.displayName = "@mantine/core/ColorSwatch";
function gn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function Ik({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const Mk = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function Ak(e, t = "deg") {
  return Number(e) * (Mk[t] || 1);
}
const Lk = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Yp(e) {
  const t = Lk.exec(e);
  return t ? Ik({
    h: Ak(t[1], t[2]),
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
function zd({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: gn(60 * (a < 0 ? a + 6 : a), 3),
    s: gn(r ? s / r * 100 : 0, 3),
    v: gn(r / 255 * 100, 3),
    a: o
  };
}
function Fd(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? zd({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : zd({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function $k(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => gn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Fd(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Fd(o),
    a: r
  };
}
const Ok = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Xp(e) {
  const t = Ok.exec(e);
  return t ? zd({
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
}, Dk = {
  hex: Fd,
  hexa: $k,
  rgb: Xp,
  rgba: Xp,
  hsl: Yp,
  hsla: Yp
};
function Qs(e) {
  for (const [, t] of Object.entries(Av)) if (t.test(e)) return !0;
  return !1;
}
function sr(e) {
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
  for (const [n, o] of Object.entries(Av)) if (o.test(t)) return Dk[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const rc = g.createContext(null);
function yf({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(re, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
yf.displayName = "@mantine/core/ColorPickerThumb";
var sc = {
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
  const t = ce("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: p, round: f, size: h = "md", focusable: m = !0, value: v, overlays: b, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: S, __staticSelector: j = "ColorPicker", attributes: k, ref: E, ...M } = t, A = _e({
    name: j,
    classes: sc,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), P = g.use(rc)?.getStyles || A, $ = Pr(), [R, B] = g.useState({
    y: 0,
    x: v / p
  }), z = g.useRef(R), _ = (N) => f ? Math.round(N * p) : N * p, { ref: O } = jg(({ x: N, y: T }) => {
    z.current = {
      x: N,
      y: T
    }, c?.(_(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = z.current;
      d?.(_(N)), S?.();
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
    const D = xg(T);
    c?.(_(D.x)), d?.(_(D.x));
  }, F = (N) => {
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
  }, I = b.map((N, T) => /* @__PURE__ */ g.createElement("div", {
    ...P("sliderOverlay"),
    style: N,
    key: T
  }));
  return /* @__PURE__ */ l.jsxs(re, {
    ...M,
    ref: ut(O, E),
    ...P("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": p,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [I, /* @__PURE__ */ l.jsx(yf, {
      position: R,
      ...P("thumb", { style: {
        top: et(1),
        background: x
      } })
    })]
  });
});
As.displayName = "@mantine/core/ColorSlider";
As.classes = sc;
const zk = { __staticSelector: "AlphaSlider" }, bf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("AlphaSlider", zk, e);
  return /* @__PURE__ */ l.jsx(As, {
    ...s,
    value: t,
    onChange: (a) => n?.(gn(a, 2)),
    onChangeEnd: (a) => o?.(gn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${et(8)} ${et(8)}`,
        backgroundPosition: `0 0, 0 ${et(4)}, ${et(4)} ${et(-4)}, ${et(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${r})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${et(1)} inset, rgb(0, 0, 0, .15) 0 0 ${et(4)} inset` }
    ]
  });
});
bf.displayName = "@mantine/core/AlphaSlider";
bf.classes = As.classes;
function Lv({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), p = a * (1 - (1 - r + i) * s), f = i % 6;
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
    a: gn(o, 2)
  };
}
function Jp(e, t) {
  const { r: n, g: o, b: r, a: s } = Lv(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${gn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function Zp({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${gn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function $i(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function $v(e) {
  const { r: t, g: n, b: o } = Lv(e);
  return `#${$i(t)}${$i(n)}${$i(o)}`;
}
function Fk(e) {
  const t = Math.round(e.a * 255);
  return `${$v(e)}${$i(t)}`;
}
const Qc = {
  hex: $v,
  hexa: (e) => Fk(e),
  rgb: (e) => Jp(e, !1),
  rgba: (e) => Jp(e, !0),
  hsl: (e) => Zp(e, !1),
  hsla: (e) => Zp(e, !0)
};
function Nn(e, t) {
  return t ? e in Qc ? Qc[e](t) : Qc.hex(t) : "#000000";
}
const _k = { __staticSelector: "HueSlider" }, wf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("HueSlider", _k, e);
  return /* @__PURE__ */ l.jsx(As, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: o,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${et(1)} inset, rgb(0, 0, 0, .15) 0 0 ${et(4)} inset` }]
  });
});
wf.displayName = "@mantine/core/HueSlider";
wf.classes = As.classes;
function Ov({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...p }) {
  const { getStyles: f } = g.use(rc), [h, m] = g.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), v = g.useRef(h), { ref: b } = jg(({ x: S, y: j }) => {
    v.current = {
      x: S,
      y: j
    }, t({
      s: Math.round(S * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: S, y: j } = v.current;
      n({
        s: Math.round(S * 100),
        v: Math.round((1 - j) * 100)
      }), d?.();
    },
    onScrubStart: c
  });
  g.useEffect(() => {
    m({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (S, j) => {
    S.preventDefault();
    const k = xg(j);
    t({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    }), n({
      s: Math.round(k.x * 100),
      v: Math.round((1 - k.y) * 100)
    });
  }, w = (S) => {
    switch (S.key) {
      case "ArrowUp":
        x(S, {
          y: h.y - 0.05,
          x: h.x
        });
        break;
      case "ArrowDown":
        x(S, {
          y: h.y + 0.05,
          x: h.x
        });
        break;
      case "ArrowRight":
        x(S, {
          x: h.x + 0.05,
          y: h.y
        });
        break;
      case "ArrowLeft":
        x(S, {
          x: h.x - 0.05,
          y: h.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(re, {
    ...f("saturation"),
    ref: b,
    ...p,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": h.x,
    "aria-valuetext": Nn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(yf, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Ov.displayName = "@mantine/core/Saturation";
function Dv({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const p = g.use(rc), f = a.map((h, m) => /* @__PURE__ */ g.createElement(Tr, {
    ...p.getStyles("swatch"),
    unstyled: p.unstyled,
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
  }, c === h && /* @__PURE__ */ l.jsx(zm, {
    size: "35%",
    color: Ij(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(re, {
    ...p.getStyles("swatches"),
    ...d,
    children: f
  });
}
Dv.displayName = "@mantine/core/Swatches";
const Bk = {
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
} })), ac = we((e) => {
  const t = ce("ColorPicker", Bk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: p, onChange: f, onChangeEnd: h, withPicker: m, size: v, saturationLabel: b, hueLabel: x, alphaLabel: w, focusable: S, swatches: j, swatchesPerRow: k, fullWidth: E, onColorSwatchClick: M, __staticSelector: A, mod: P, attributes: $, name: R, hiddenInputProps: B, ...z } = t, _ = _e({
    name: A,
    props: t,
    classes: sc,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: zv
  }), O = g.useRef(c || "hex"), q = g.useRef(""), F = g.useRef(-1), I = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [T, D, H] = $t({
    value: d,
    defaultValue: p,
    finalValue: "#FFFFFF",
    onChange: f
  }), [L, V] = g.useState(sr(T)), W = () => {
    window.clearTimeout(F.current), I.current = !0;
  }, Q = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      I.current = !1;
    }, 200);
  }, ee = (ue) => {
    V((pe) => {
      const Le = {
        ...pe,
        ...ue
      };
      return q.current = Nn(O.current, Le), Le;
    }), D(q.current);
  };
  return ds(() => {
    typeof d == "string" && Qs(d) && !I.current && V(sr(d));
  }, [d]), ds(() => {
    O.current = c || "hex", D(Nn(O.current, L));
  }, [c]), /* @__PURE__ */ l.jsx(rc, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(re, {
      ..._("wrapper"),
      size: v,
      mod: [{ "full-width": E }, P],
      ...z,
      children: [
        R && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: R,
          value: T,
          ...B
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ov, {
          value: L,
          onChange: ee,
          onChangeEnd: ({ s: ue, v: pe }) => h?.(Nn(O.current, {
            ...L,
            s: ue,
            v: pe
          })),
          color: T,
          size: v,
          focusable: S,
          saturationLabel: b,
          onScrubStart: W,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(wf, {
              value: L.h,
              onChange: (ue) => ee({ h: ue }),
              onChangeEnd: (ue) => h?.(Nn(O.current, {
                ...L,
                h: ue
              })),
              size: v,
              focusable: S,
              "aria-label": x,
              onScrubStart: W,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(bf, {
              value: L.a,
              onChange: (ue) => ee({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(Nn(O.current, {
                  ...L,
                  a: ue
                }));
              },
              size: v,
              color: Nn("hex", L),
              focusable: S,
              "aria-label": w,
              onScrubStart: W,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(Tr, {
            color: T,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Dv, {
          data: j,
          swatchesPerRow: k,
          focusable: S,
          setValue: D,
          value: T,
          onChangeEnd: (ue) => {
            const pe = Nn(c, sr(ue));
            M?.(pe), h?.(pe), H || V(sr(ue));
          }
        })
      ]
    })
  });
});
ac.classes = sc;
ac.varsResolver = zv;
ac.displayName = "@mantine/core/ColorPicker";
function Vk({ style: e, ...t }) {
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
var Qp = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const eh = {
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
})), qa = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], eh, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: p, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: v, onChange: b, onChangeEnd: x, onClick: w, onFocus: S, onBlur: j, inputProps: k, format: E = "hex", wrapperProps: M, readOnly: A, withPicker: P, swatches: $, disabled: R, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: O, ...q } = Aj("ColorInput", eh, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: Qp,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Fv
  }), { resolvedClassNames: I, resolvedStyles: N } = Yl({
    classNames: n,
    styles: o,
    props: t
  }), [T, D] = g.useState(!1), [H, L] = g.useState(""), [V, W] = $t({
    value: m,
    defaultValue: v,
    finalValue: "",
    onChange: b
  }), { supported: Q, open: ee } = Gj(), ue = /* @__PURE__ */ l.jsx(An, {
    ...h,
    ...F("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => ee().then((X) => {
      if (X?.sRGBHex) {
        const ae = Nn(E, sr(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: p || /* @__PURE__ */ l.jsx(Vk, { ...F("eyeDropperIcon") })
  }), pe = (X) => {
    S?.(X), D(!0);
  }, Le = (X) => {
    a && W(H), j?.(X), D(!1);
  }, se = (X) => {
    w?.(X), D(!0);
  };
  return g.useEffect(() => {
    (Qs(V) || V.trim() === "") && L(V);
  }, [V]), ds(() => {
    Qs(V) && W(Nn(E, sr(V)));
  }, [E]), /* @__PURE__ */ l.jsx(vn.Wrapper, {
    ...M,
    classNames: I,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(cn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: T,
      width: O ? "target" : void 0,
      ...i,
      classNames: I,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: A || P === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(cn.Target, { children: /* @__PURE__ */ l.jsx(vn, {
        autoComplete: "off",
        ...q,
        ...k,
        classNames: I,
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
          W(ae), Qs(ae) && x?.(Nn(E, sr(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Tr, {
          color: Qs(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !R && !A && Q ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(cn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: Qp.dropdown,
        children: /* @__PURE__ */ l.jsx(ac, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: W,
          onChangeEnd: x,
          format: E,
          swatches: $,
          swatchesPerRow: _,
          withPicker: P,
          size: k.size,
          focusable: !1,
          unstyled: r,
          styles: N,
          classNames: I,
          onColorSwatchClick: () => f && D(!1),
          attributes: M.attributes,
          fullWidth: O
        })
      })]
    })
  });
});
qa.classes = pn.classes;
qa.varsResolver = Fv;
qa.displayName = "@mantine/core/ColorInput";
var _v = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const Hk = { orientation: "horizontal" }, Bv = qe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? Ct(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(o, "divider-size")
} })), ic = we((e) => {
  const t = ce("Divider", Hk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: p, labelPosition: f, mod: h, attributes: m, ...v } = t, b = _e({
    name: "Divider",
    classes: _v,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Bv
  });
  return /* @__PURE__ */ l.jsx(re, {
    mod: [{
      orientation: d,
      withLabel: !!p
    }, h],
    role: "separator",
    ...b("root"),
    ...v,
    children: p && /* @__PURE__ */ l.jsx(re, {
      component: "span",
      mod: { position: f },
      ...b("label"),
      children: p
    })
  });
});
ic.classes = _v;
ic.varsResolver = Bv;
ic.displayName = "@mantine/core/Divider";
const Vv = Jo((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: p, ref: f, ...h } = ce("FileButton", null, e), m = g.useRef(null), v = () => {
    !c && m.current?.click();
  }, b = (w) => {
    if (w.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return Fm(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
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
const qk = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Wk = {
  valueComponent: qk,
  size: "sm"
}, lc = Jo((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Wk, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: p, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: v, readOnly: b, capture: x, fileInputProps: w, rightSection: S, size: j, placeholder: k, component: E, resetRef: M, classNames: A, styles: P, attributes: $, ...R } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Yl({
    classNames: A,
    styles: P,
    props: t
  }), [O, q] = $t({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(O) ? O.length !== 0 : O !== null, I = /* @__PURE__ */ l.jsx(Kl, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = h && F && !b;
  return g.useEffect(() => {
    (Array.isArray(O) && O.length === 0 || O === null) && B.current?.();
  }, [O]), /* @__PURE__ */ l.jsx(Vv, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: p,
    resetRef: ut(B, M),
    disabled: b,
    capture: x,
    inputProps: w,
    children: (T) => /* @__PURE__ */ l.jsx(pn, {
      component: E || "button",
      rightSection: S,
      __clearSection: I,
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
      children: F ? /* @__PURE__ */ l.jsx(f, { value: O }) : /* @__PURE__ */ l.jsx(vn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
lc.classes = pn.classes;
lc.displayName = "@mantine/core/FileInput";
const Uk = [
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
], th = {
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
function nh(e) {
  Object.keys(th).forEach((t) => {
    e.style.setProperty(t, th[t], "important");
  });
}
function Kk(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of Uk) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let xt = null;
function Gk(e, t, n = 1, o = 1 / 0) {
  xt || (xt = document.createElement("textarea"), xt.setAttribute("tabindex", "-1"), xt.setAttribute("aria-hidden", "true"), xt.setAttribute("aria-label", "autosize measurement"), nh(xt)), xt.parentNode === null && document.body.appendChild(xt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    xt.style[h] = a[h];
  }), nh(xt), xt.value = t;
  let c = i === "border-box" ? xt.scrollHeight + s : xt.scrollHeight - r;
  xt.value = t, c = i === "border-box" ? xt.scrollHeight + s : xt.scrollHeight - r, xt.value = "x";
  const d = xt.scrollHeight - r;
  let p = d * n;
  i === "border-box" && (p = p + r + s), c = Math.max(p, c);
  let f = d * o;
  return i === "border-box" && (f = f + r + s), c = Math.min(f, c), [c, d];
}
function Yk({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = g.useRef(null), i = ut(a, o), c = g.useRef(0), d = g.useRef(0), p = () => {
    const m = a.current;
    if (!m) return;
    const v = Kk(m);
    if (!v) return;
    const [b] = Gk(v, m.value || m.placeholder || "x", t, e);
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
    ...r,
    onChange: h,
    ref: i
  });
}
const gr = we((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Sg() !== "test", p = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(pn, {
    component: d ? Yk : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...p
  });
});
gr.classes = pn.classes;
gr.displayName = "@mantine/core/Textarea";
const [Xk, Ls] = ko("Modal component was not found in tree");
var Eo = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const cc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalBody", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Gg, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
cc.classes = Eo;
cc.displayName = "@mantine/core/ModalBody";
const dc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalCloseButton", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Yg, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
dc.classes = Eo;
dc.displayName = "@mantine/core/ModalCloseButton";
const uc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ce("ModalContent", null, e), d = Ls(), p = d.scrollAreaComponent || rk;
  return /* @__PURE__ */ l.jsx(Xg, {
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
    children: /* @__PURE__ */ l.jsx(p, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${et(d.yOffset)} * 2))` },
      children: a
    })
  });
});
uc.classes = Eo;
uc.displayName = "@mantine/core/ModalContent";
const fc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalHeader", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Jg, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
fc.classes = Eo;
fc.displayName = "@mantine/core/ModalHeader";
const pc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalOverlay", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Zg, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
pc.classes = Eo;
pc.displayName = "@mantine/core/ModalOverlay";
const Jk = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Cr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, Hv = qe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ut(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": et(o),
  "--modal-x-offset": et(r)
} })), Wa = we((e) => {
  const t = ce("ModalRoot", Jk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: p, fullScreen: f, centered: h, xOffset: m, __staticSelector: v, attributes: b, ...x } = t, w = _e({
    name: v,
    classes: Eo,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Hv
  });
  return /* @__PURE__ */ l.jsx(Xk, {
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
Wa.classes = Eo;
Wa.varsResolver = Hv;
Wa.displayName = "@mantine/core/ModalRoot";
const qv = g.createContext(null);
function Wv({ children: e }) {
  const [t, n] = g.useState([]), [o, r] = g.useState(Cr("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(qv, {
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
Wv.displayName = "@mantine/core/ModalStack";
const hc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalTitle", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Qg, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
hc.classes = Eo;
hc.displayName = "@mantine/core/ModalTitle";
const Zk = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Cr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ft = we((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: p, ...f } = ce("Modal", Zk, e), h = g.use(qv), m = !!t || r, v = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, b = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return g.useEffect(() => {
    h && d && (c ? h.addModal(d, p || Cr("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    p
  ]), /* @__PURE__ */ l.jsxs(Wa, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : p,
    ...f,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(pc, {
      visible: b,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(uc, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(fc, { children: [t && /* @__PURE__ */ l.jsx(hc, { children: t }), r && /* @__PURE__ */ l.jsx(dc, { ...s })] }), /* @__PURE__ */ l.jsx(cc, { children: a })]
    })]
  });
});
ft.classes = Eo;
ft.displayName = "@mantine/core/Modal";
ft.Root = Wa;
ft.Overlay = pc;
ft.Content = uc;
ft.Body = cc;
ft.Header = fc;
ft.Title = hc;
ft.CloseButton = dc;
ft.Stack = Wv;
function Qk(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function eC(e) {
  return "group" in e;
}
function xf({ data: e }) {
  if (eC(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx(xf, { data: s }, s.value));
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
xf.displayName = "@mantine/core/NativeSelectOption";
const tC = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Uo = we((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], tC, e), c = lv(t).map((d, p) => /* @__PURE__ */ l.jsx(xf, { data: d }, p));
  return /* @__PURE__ */ l.jsx(pn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Ha, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Uo.classes = pn.classes;
Uo.displayName = "@mantine/core/NativeSelect";
function Uv(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var fs;
(function(e) {
  e.event = "event", e.props = "prop";
})(fs || (fs = {}));
function Io() {
}
function nC(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function pa(e) {
  return !!(e || "").match(/\d/);
}
function Lo(e) {
  return e == null;
}
function oC(e) {
  return typeof e == "number" && isNaN(e);
}
function Kv(e) {
  return Lo(e) || oC(e) || typeof e == "number" && !isFinite(e);
}
function Gv(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function rC(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function sC(e, t, n) {
  var o = rC(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function oh(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function jf(e, t) {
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
function aC(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function Yv(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function rh(e, t) {
  return Array(t + 1).join(e);
}
function Xv(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + rh("0", Math.abs(a)) + r : a >= i ? r = r + rh("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function sh(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = jf(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), p = d.split("."), f = s;
  s && Number(p[0]) && (f = s.split("").reverse().reduce(function(b, x, w) {
    return b.length > w ? (Number(b[0]) + Number(x)).toString() + b.substring(1, b.length) : x + b;
  }, p[0]));
  var h = Yv(p[1] || "", t, n), m = i ? "-" : "", v = o ? "." : "";
  return "" + m + f + v + h;
}
function or(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Jv = nC(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), iC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function lC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function ed(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function cC() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function dC(e) {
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
function uC(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function fC(e, t, n, o, r, s, a) {
  a === void 0 && (a = uC);
  var i = r.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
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
  for (var w = o; w < d && (h[w] === -1 || !s(n[w])); )
    w++;
  var S = w === d || h[w] === -1 ? p : h[w];
  for (w = o - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > S ? S : o - j < S - o ? j : S;
}
function ah(e, t, n, o) {
  var r = e.length;
  if (t = lC(t, 0, r), o === "left") {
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
function pC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(pa(e[n]) || pa(e[n - 1]));
  return t;
}
function Zv(e, t, n, o, r, s) {
  s === void 0 && (s = Io);
  var a = oh(function(v, b) {
    var x, w;
    return Kv(v) ? (w = "", x = "") : typeof v == "number" || b ? (w = typeof v == "number" ? Xv(v) : v, x = o(w)) : (w = r(v, void 0), x = o(w)), { formattedValue: x, numAsString: w };
  }), i = g.useState(function() {
    return a(Lo(e) ? t : e, n);
  }), c = i[0], d = i[1], p = oh(function(v, b) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, b);
  }), f = e, h = n;
  Lo(e) && (f = c.numAsString, h = !0);
  var m = a(f, h);
  return g.useMemo(function() {
    d(m);
  }, [m.formattedValue]), g.useEffect(function() {
    if (!Lo(t) && Lo(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      p({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: fs.props });
    }
  }, []), [c, p];
}
function hC(e) {
  return e.replace(/[^0-9]/g, "");
}
function mC(e) {
  return e;
}
function gC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = mC);
  var i = e.removeFormatting;
  i === void 0 && (i = hC);
  var c = e.defaultValue, d = e.valueIsNumericString, p = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Io);
  var m = e.onKeyDown;
  m === void 0 && (m = Io);
  var v = e.onMouseUp;
  v === void 0 && (v = Io);
  var b = e.onFocus;
  b === void 0 && (b = Io);
  var x = e.onBlur;
  x === void 0 && (x = Io);
  var w = e.value, S = e.getCaretBoundary;
  S === void 0 && (S = pC);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = pa);
  var k = e.isCharacterSame, E = Uv(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = Zv(w, c, !!d, a, i, p), A = M[0], P = A.formattedValue, $ = A.numAsString, R = M[1], B = g.useRef(), z = g.useRef({ formattedValue: P, numAsString: $ }), _ = function(K, J) {
    z.current = { formattedValue: K.formattedValue, numAsString: K.value }, R(K, J);
  }, O = g.useState(!1), q = O[0], F = O[1], I = g.useRef(null), N = g.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  g.useEffect(function() {
    return F(!0), function() {
      clearTimeout(N.current.setCaretTimeout), clearTimeout(N.current.focusTimeout);
    };
  }, []);
  var T = a, D = function(K, J) {
    var fe = parseFloat(J);
    return {
      formattedValue: K,
      value: J,
      floatValue: isNaN(fe) ? void 0 : fe
    };
  }, H = function(K, J, fe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (or(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && or(K, J);
    }, 0));
  }, L = function(K, J, fe) {
    return ah(K, J, S(K), fe);
  }, V = function(K, J, fe) {
    var Ie = S(J), Oe = fC(J, P, K, fe, Ie, j, k);
    return Oe = ah(J, Oe, Ie), Oe;
  }, W = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Ie = K.source, Oe = K.event, ge = K.numAsString, xe;
    if (fe) {
      var Ke = K.inputValue || fe.value, Ve = ed(fe);
      fe.value = J, xe = V(Ke, J, Ve), xe !== void 0 && H(fe, xe, J);
    }
    J !== P && _(D(J, ge), { event: Oe, source: Ie });
  };
  g.useEffect(function() {
    var K = z.current, J = K.formattedValue, fe = K.numAsString;
    (P !== J || $ !== fe) && _(D(P, $), {
      event: void 0,
      source: fs.props
    });
  }, [P, $]);
  var Q = I.current ? ed(I.current) : void 0, ee = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  ee(function() {
    var K = I.current;
    if (P !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, P, Q);
      K.value = P, H(K, J, P);
    }
  }, [P]);
  var ue = function(K, J, fe) {
    var Ie = J.target, Oe = B.current ? iC(B.current, Ie.selectionEnd) : Jv(P, K), ge = Object.assign(Object.assign({}, Oe), { lastValue: P }), xe = i(K, ge), Ke = T(xe);
    if (xe = i(Ke, void 0), f && !f(D(Ke, xe))) {
      var Ve = J.target, ie = ed(Ve), zt = V(K, P, ie);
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
    var J = K.target, fe = K.key, Ie = J.selectionStart, Oe = J.selectionEnd, ge = J.value;
    ge === void 0 && (ge = "");
    var xe;
    fe === "ArrowLeft" || fe === "Backspace" ? xe = Math.max(Ie - 1, 0) : fe === "ArrowRight" ? xe = Math.min(Ie + 1, ge.length) : fe === "Delete" && (xe = Ie);
    var Ke = 0;
    fe === "Delete" && Ie === Oe && (Ke = 1);
    var Ve = fe === "ArrowLeft" || fe === "ArrowRight";
    if (xe === void 0 || Ie !== Oe && !Ve) {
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
      var Ie = J.selectionStart, Oe = J.selectionEnd, ge = J.value;
      if (ge === void 0 && (ge = ""), Ie === Oe) {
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
    I.current = J, N.current.focusTimeout = setTimeout(function() {
      var Ie = J.selectionStart, Oe = J.selectionEnd, ge = J.value;
      ge === void 0 && (ge = "");
      var xe = L(ge, Ie);
      xe !== Ie && !(Ie === 0 && Oe === ge.length) && H(J, xe, ge), b(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, he = function(K) {
    I.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ce = q && cC() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ce }, E, {
    type: t,
    value: P,
    onChange: Le,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: he
  });
  if (n === "text")
    return r ? Gr.createElement(Gr.Fragment, null, r(P, E) || null) : Gr.createElement("span", Object.assign({}, E, { ref: s }), P);
  if (o) {
    var Y = o;
    return Gr.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Gr.createElement("input", Object.assign({}, ne, { ref: s }));
}
function ih(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = mc(t), d = c.thousandSeparator, p = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && o, h = jf(e, a), m = h.beforeDecimal, v = h.afterDecimal, b = h.addNegation;
  return n !== void 0 && (v = Yv(v, n, !!o)), d && (m = sC(m, d, i)), r && (m = r + m), s && (v = v + s), b && (m = "-" + m), e = m + (f && p || "") + v, e;
}
function mc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function vC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function yC(e, t) {
  return new RegExp("(^-)|[0-9]|" + Gv(e), "g");
}
function bC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function wC(e, t, n) {
  var o;
  t === void 0 && (t = dC(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, p = d.start, f = d.end, h = mc(n), m = h.allowedDecimalSeparators, v = h.decimalSeparator, b = e[f] === v;
  if (pa(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - p === 1 && m.indexOf(e[p]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, p) + x + e.substring(p + 1, e.length);
  }
  var w = function(I, N, T) {
    var D = !1, H = !1;
    s.startsWith("-") ? D = !1 : I.startsWith("--") ? (D = !1, H = !0) : a.startsWith("-") && I.length === a.length ? D = !1 : I[0] === "-" && (D = !0);
    var L = D ? 1 : 0;
    return H && (L = 2), L && (I = I.substring(L), N -= L, T -= L), { value: I, start: N, end: T, hasNegation: D };
  }, S = w(e, p, f), j = S.hasNegation;
  o = S, e = o.value, p = o.start, f = o.end;
  var k = w(t.lastValue, c.start, c.end), E = k.start, M = k.end, A = k.value, P = e.substring(p, f);
  e.length && A.length && (E > A.length - a.length || M < s.length) && !(P && a.startsWith(P)) && (e = A);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : p < s.length && ($ = p), e = e.substring($), f -= $;
  var R = e.length, B = e.length - a.length;
  e.endsWith(a) ? R = B : (f > B || f > e.length - a.length) && (R = f), e = e.substring(0, R), e = vC(j ? "-" + e : e, r), e = (e.match(yC(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(Gv(v), "g"), function(I, N) {
    return N === z ? "." : "";
  });
  var _ = jf(e, r), O = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && O === "" && b && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function xC(e, t) {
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
function jC(e) {
  var t = mc(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function SC(e) {
  e = jC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = Io);
  var s = e.onBlur;
  s === void 0 && (s = Io);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var p = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, v = Uv(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), b = mc(e), x = b.decimalSeparator, w = b.allowedDecimalSeparators, S = function(F) {
    return ih(F, e);
  }, j = function(F, I) {
    return wC(F, I, e);
  }, k = Lo(f) ? p : f, E = h ?? bC(k, d, t);
  Lo(f) ? Lo(p) || (E = E || typeof p == "number") : E = E || typeof f == "number";
  var M = function(F) {
    return Kv(F) ? F : (typeof F == "number" && (F = Xv(F)), E && typeof i == "number" ? sh(F, i, !!c) : F);
  }, A = Zv(M(f), M(p), !!E, S, j, m), P = A[0], $ = P.numAsString, R = P.formattedValue, B = A[1], z = function(F) {
    var I = F.target, N = F.key, T = I.selectionStart, D = I.selectionEnd, H = I.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && D < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (T !== D) {
      r(F);
      return;
    }
    N === "Backspace" && H[0] === "-" && T === d.length + 1 && n && or(I, 1), i && c && (N === "Backspace" && H[T - 1] === x ? (or(I, T - 1), F.preventDefault()) : N === "Delete" && H[T] === x && F.preventDefault()), w?.includes(N) && H[T] === x && or(I, T + 1);
    var L = a === !0 ? "," : a;
    N === "Backspace" && H[T - 1] === L && or(I, T - 1), N === "Delete" && H[T] === L && or(I, T + 1), r(F);
  }, _ = function(F) {
    var I = $;
    if (I.match(/\d/g) || (I = ""), o || (I = aC(I)), c && i && (I = sh(I, i, c)), I !== $) {
      var N = ih(I, e);
      B({
        formattedValue: N,
        value: I,
        floatValue: parseFloat(I)
      }, {
        event: F,
        source: fs.event
      });
    }
    s(F);
  }, O = function(F) {
    return F === x ? !0 : pa(F);
  }, q = function(F) {
    var I = F.currentValue, N = F.lastValue, T = F.formattedValue, D = F.currentValueIndex, H = F.formattedValueIndex, L = I[D], V = T[H], W = Jv(N, I), Q = W.to, ee = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return f === 0 && c && i && I[Q.start] === x && ee(I) < D && ee(T) > H ? !1 : D >= Q.start && D < Q.end && w && w.includes(L) && V === x ? !0 : L === V;
  };
  return Object.assign(Object.assign({}, v), {
    value: R,
    valueIsNumericString: !1,
    isValidInputCharacter: O,
    isCharacterSame: q,
    onValueChange: B,
    format: S,
    removeFormatting: j,
    getCaretBoundary: function(F) {
      return xC(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function kC(e) {
  var t = SC(e);
  return Gr.createElement(gC, Object.assign({}, t));
}
function lh(e, t) {
  return /\d/.test(e) || e === t;
}
function CC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) lh(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (lh(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function EC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function NC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, v, b) => (s.has(v) && m.push(b), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], p = i.filter((m) => a[m] === d).length, f = r === "wan" ? 4 : 3;
  let h = -1;
  return p === 1 && (d === t ? h = c : d === n ? h = EC(e, c + 1) === f ? -1 : c : h = c), a.map((m, v) => v === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function ch({ direction: e, style: t, ...n }) {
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
var _d = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const PC = /^(0\.0*|-0(\.0*)?)$/, dh = /^-?0\d+(\.\d+)?\.?$/, TC = /\.\d*0$/, Qv = /^-?\d+\.$/;
function Bd(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function td(e) {
  return typeof e == "bigint";
}
function nd(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Bd(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function ey(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function od(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || ey(e, t);
}
function ea(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function hi(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Oi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function RC(e) {
  return e.toString().replace(".", "").length;
}
function IC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && RC(t) < 14 && t !== "";
}
function MC(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const rd = {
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
function uh(e, t) {
  return t ? `${e}.` : e;
}
function AC(e, t) {
  const n = Qv.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? uh(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : zo(r, t.min, t.max);
  return !t.trim && s === r ? e : uh(s, n);
}
function LC(e, t) {
  if (e === "" || e === "-") return e;
  const n = ea(e);
  return n === null ? e : t.clampBehavior === "blur" ? Oi(n, t.min, t.max) : n;
}
const ps = Jo((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], rd, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: p, max: f, min: h, step: m, hideControls: v, rightSection: b, isAllowed: x, clampBehavior: w, onBlur: S, allowDecimal: j, decimalScale: k, onKeyDown: E, onKeyDownCapture: M, handlersRef: A, startValue: P, disabled: $, rightSectionPointerEvents: R, allowNegative: B, readOnly: z, size: _, rightSectionWidth: O, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: I, withKeyboardEvents: N, trimLeadingZeroesOnBlur: T, allowedDecimalSeparators: D, selectAllOnFocus: H, onMinReached: L, onMaxReached: V, onFocus: W, attributes: Q, ref: ee, ...ue } = t, pe = B ?? !0, Le = I ?? !0, se = _e({
    name: "NumberInput",
    classes: _d,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: ty
  }), { resolvedClassNames: X, resolvedStyles: ae } = Yl({
    classNames: o,
    styles: r,
    props: t
  }), he = g.useRef(td(d) || td(p) ? "bigint" : "number");
  td(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const Ce = he.current === "bigint", [ne, Y] = $t({
    value: d,
    defaultValue: p,
    finalValue: "",
    onChange: i
  }), K = F !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(0), Oe = typeof h == "number" ? h : void 0, ge = typeof f == "number" ? f : void 0, xe = typeof m == "number" ? m : rd.step, Ke = typeof P == "number" ? P : rd.startValue, Ve = hi(h), ie = hi(f), zt = hi(m) ?? BigInt(1), Te = hi(P) ?? BigInt(0), It = (oe) => !ey(oe, pe) || Le && dh.test(oe) ? oe : ea(oe) ?? oe, Fn = (oe) => {
    const ye = Number(oe);
    return Number.isSafeInteger(ye) ? ye : void 0;
  }, Nt = (oe, ye) => {
    ye.source === "event" && Y(Ce ? It(oe.value) : IC(oe.floatValue, oe.value) && !PC.test(oe.value) && !(Le && dh.test(oe.value)) && !TC.test(oe.value) && !Qv.test(oe.value) ? oe.floatValue : oe.value), c?.(oe, ye);
  }, mn = (oe) => {
    const ye = String(oe).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ye ? Math.max(0, (ye[1] ? ye[1].length : 0) - (ye[2] ? +ye[2] : 0)) : 0;
  }, Re = (oe) => {
    J.current && typeof oe < "u" && J.current.setSelectionRange(oe, oe);
  }, Ye = g.useRef(Pd);
  Ye.current = () => {
    if (Ce) {
      if (!od(ne, pe)) return;
      let nt;
      const ot = ne;
      if (typeof ot == "bigint") {
        const Pt = ot + zt;
        ie !== void 0 && Pt > ie && V?.(), nt = ie !== void 0 && Pt > ie ? ie : Pt;
      } else if (typeof ot == "string" && ot !== "") {
        const Pt = ea(ot);
        if (Pt === null) return;
        const Cn = Pt + zt;
        ie !== void 0 && Cn > ie && V?.(), nt = ie !== void 0 && Cn > ie ? ie : Cn;
      } else nt = Oi(Te, Ve, ie);
      const ht = nt.toString();
      Y(nt), c?.({
        floatValue: Fn(nt),
        formattedValue: ht,
        value: ht
      }, { source: "increment" }), setTimeout(() => Re(J.current?.value.length), 0);
      return;
    }
    if (!nd(ne)) return;
    let oe;
    const ye = mn(ne), Je = mn(xe), eo = Math.max(ye, Je), bt = 10 ** eo;
    if (!Bd(ne) && (typeof ne != "number" || Number.isNaN(ne))) oe = zo(Ke, Oe, ge);
    else if (ge !== void 0) {
      const nt = (Math.round(Number(ne) * bt) + Math.round(xe * bt)) / bt;
      nt > ge && V?.(), oe = nt <= ge ? nt : ge;
    } else oe = (Math.round(Number(ne) * bt) + Math.round(xe * bt)) / bt;
    const pt = oe.toFixed(eo);
    Y(parseFloat(pt)), c?.({
      floatValue: parseFloat(pt),
      formattedValue: pt,
      value: pt
    }, { source: "increment" }), setTimeout(() => Re(J.current?.value.length), 0);
  };
  const tn = g.useRef(Pd);
  tn.current = () => {
    if (Ce) {
      if (!od(ne, pe)) return;
      let ot;
      const ht = Ve !== void 0 ? Ve : pe ? void 0 : BigInt(0), Pt = ne;
      if (typeof Pt == "bigint") {
        const Po = Pt - zt;
        ht !== void 0 && Po < ht && L?.(), ot = ht !== void 0 && Po < ht ? ht : Po;
      } else if (typeof Pt == "string" && Pt !== "") {
        const Po = ea(Pt);
        if (Po === null) return;
        const Vs = Po - zt;
        ht !== void 0 && Vs < ht && L?.(), ot = ht !== void 0 && Vs < ht ? ht : Vs;
      } else ot = Oi(Te, ht, ie);
      const Cn = ot.toString();
      Y(ot), c?.({
        floatValue: Fn(ot),
        formattedValue: Cn,
        value: Cn
      }, { source: "decrement" }), setTimeout(() => Re(J.current?.value.length), 0);
      return;
    }
    if (!nd(ne)) return;
    let oe;
    const ye = Oe !== void 0 ? Oe : pe ? Number.MIN_SAFE_INTEGER : 0, Je = mn(ne), eo = mn(xe), bt = Math.max(Je, eo), pt = 10 ** bt;
    if (!Bd(ne) && typeof ne != "number" || Number.isNaN(ne)) oe = zo(Ke, ye, ge);
    else {
      const ot = (Math.round(Number(ne) * pt) - Math.round(xe * pt)) / pt;
      ye !== void 0 && ot < ye && L?.(), oe = ye !== void 0 && ot < ye ? ye : ot;
    }
    const nt = oe.toFixed(bt);
    Y(parseFloat(nt)), c?.({
      floatValue: parseFloat(nt),
      formattedValue: nt,
      value: nt
    }, { source: "decrement" }), setTimeout(() => Re(J.current?.value.length), 0);
  };
  const vt = (oe) => {
    const ye = oe.clipboardData.getData("text"), Je = ue.decimalSeparator || ".", eo = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, bt = NC(ye, {
      decimalSeparator: Je,
      thousandSeparator: eo,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (bt !== ye) {
      oe.preventDefault();
      const pt = J.current;
      if (pt) {
        const nt = pt.selectionStart ?? 0, ot = pt.selectionEnd ?? 0, ht = pt.value, Pt = ht.substring(0, nt) + bt + ht.substring(ot);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(pt, Pt), pt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Cn = nt + bt.length;
        setTimeout(() => Re(CC(Pt, Cn, pt.value, Je)), 0);
      }
    }
    ue.onPaste?.(oe);
  }, nn = (oe) => {
    E?.(oe), !(z || !N) && (oe.key === "ArrowUp" && (oe.preventDefault(), Ye.current?.()), oe.key === "ArrowDown" && (oe.preventDefault(), tn.current?.()));
  }, er = (oe) => {
    if (M?.(oe), oe.key === "Backspace") {
      const ye = J.current;
      ye && ye.selectionStart === 0 && ye.selectionStart === ye.selectionEnd && (oe.preventDefault(), window.setTimeout(() => Re(0), 0));
    }
  }, tr = (oe) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(oe);
  }, Dr = (oe) => {
    let ye = ne;
    Ce ? (w === "blur" && typeof ye == "bigint" && (ye = Oi(ye, Ve, ie)), T && typeof ye == "string" && (ye = LC(ye, {
      min: Ve,
      max: ie,
      clampBehavior: w
    }))) : typeof ye == "number" ? w === "blur" && (ye = zo(ye, Oe, ge)) : typeof ye == "string" && (ye = AC(ye, {
      min: Oe,
      max: ge,
      trim: !!T && mn(ye) < 15,
      clamp: w === "blur"
    })), ne !== ye && Y(ye), S?.(oe);
  };
  Fm(A, {
    increment: Ye.current,
    decrement: tn.current
  });
  const No = (oe) => {
    oe ? Ye.current?.() : tn.current?.(), Ie.current += 1;
  }, Xe = (oe) => {
    if (No(oe), K) {
      const ye = typeof q == "number" ? q : q(Ie.current);
      fe.current = window.setTimeout(() => Xe(oe), ye);
    }
  }, yt = (oe, ye) => {
    oe.preventDefault(), J.current?.focus(), No(ye), K && (fe.current = window.setTimeout(() => Xe(ye), F));
  }, Kt = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Ie.current = 0;
  }, zr = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(Gn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && ge !== void 0 && ne >= ge || typeof ne == "bigint" && ie !== void 0 && ne >= ie,
      mod: { direction: "up" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        yt(oe, !0);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(ch, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Gn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && Oe !== void 0 && ne <= Oe || typeof ne == "bigint" && Ve !== void 0 && ne <= Ve,
      mod: { direction: "down" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        yt(oe, !1);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(ch, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(pn, {
    component: kC,
    allowNegative: B,
    className: vo(_d.root, n),
    size: _,
    ...ue,
    inputMode: Ce ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: ut(ee, J),
    onValueChange: Nt,
    rightSection: v || z || !(Ce ? od(ne, pe) : nd(ne)) ? b : b || zr,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ce ? 0 : j ? k : 0,
    onPaste: vt,
    onFocus: tr,
    onKeyDown: nn,
    onKeyDownCapture: er,
    rightSectionPointerEvents: R ?? ($ ? "none" : void 0),
    rightSectionWidth: O ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: I,
    allowedDecimalSeparators: D,
    onBlur: Dr,
    attributes: Q,
    isAllowed: (oe) => {
      if (!(!x || x(oe))) return !1;
      if (w !== "strict") return !0;
      if (!Ce) return MC(oe.floatValue, Oe, ge);
      if (oe.value === "" || oe.value === "-") return !0;
      const ye = ea(oe.value);
      return ye === null ? !0 : (Ve === void 0 || ye >= Ve) && (ie === void 0 || ye <= ie);
    }
  });
});
ps.classes = {
  ...pn.classes,
  ..._d
};
ps.varsResolver = ty;
ps.displayName = "@mantine/core/NumberInput";
const Sf = g.createContext(null), kf = Jo(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...p } = ce("RadioGroup", null, e), f = jn(i), [h, m] = $t({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), v = (b) => !c && m(typeof b == "string" ? b : b.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Sf, {
    value: {
      value: h,
      onChange: v,
      size: r,
      name: f,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(vn.Wrapper, {
      size: r,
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
kf.classes = vn.Wrapper.classes;
kf.displayName = "@mantine/core/RadioGroup";
var ny = { card: "m_9dc8ae12" };
const oy = g.createContext(null), $C = { withBorder: !0 }, ry = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), gc = we((e) => {
  const t = ce("RadioCard", $C, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, name: m, onKeyDown: v, attributes: b, ...x } = t, w = _e({
    name: "RadioCard",
    classes: ny,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: ry,
    rootSelector: "card"
  }), { dir: S } = _l(), j = g.use(Sf), k = typeof c == "boolean" ? c : j?.value === f || !1, E = m || j?.name, M = (A) => {
    if (v?.(A), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const P = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), $ = P.findIndex((z) => z === A.target), R = $ + 1 >= P.length ? 0 : $ + 1, B = $ - 1 < 0 ? P.length - 1 : $ - 1;
      A.nativeEvent.code === "ArrowDown" && (P[R].focus(), P[R].click()), A.nativeEvent.code === "ArrowUp" && (P[B].focus(), P[B].click()), A.nativeEvent.code === "ArrowLeft" && (P[S === "ltr" ? B : R].focus(), P[S === "ltr" ? B : R].click()), A.nativeEvent.code === "ArrowRight" && (P[S === "ltr" ? R : B].focus(), P[S === "ltr" ? R : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(oy, {
    value: { checked: k },
    children: /* @__PURE__ */ l.jsx(Gn, {
      mod: [{
        "with-border": p,
        checked: k
      }, d],
      ...w("card"),
      ...x,
      role: "radio",
      "aria-checked": k,
      name: E,
      onClick: (A) => {
        h?.(A), j?.onChange(f || "");
      },
      onKeyDown: M
    })
  });
});
gc.displayName = "@mantine/core/RadioCard";
gc.classes = ny;
gc.varsResolver = ry;
var sy = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const OC = { icon: _m }, ay = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Gl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ut(t),
    "--radio-color": s === "outline" ? c : Ct(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${We(o, "radio-size")} * 0.4)` : We(o, "radio-icon-size"),
    "--radio-icon-color": r ? Ct(r, e) : _a(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), vc = we((e) => {
  const t = ce("RadioIndicator", OC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: p, iconColor: f, autoContrast: h, checked: m, mod: v, variant: b, disabled: x, attributes: w, ...S } = t, j = _e({
    name: "RadioIndicator",
    classes: sy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: ay,
    rootSelector: "indicator"
  }), k = g.use(oy), E = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(re, {
    ...j("indicator", { variant: b }),
    variant: b,
    mod: [{
      checked: E,
      disabled: x
    }, v],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
vc.displayName = "@mantine/core/RadioIndicator";
vc.classes = sy;
vc.varsResolver = ay;
var iy = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const DC = {
  labelPosition: "right",
  withErrorStyles: !0
}, ly = qe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = Gl({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ut(n),
    "--radio-color": s === "outline" ? c : Ct(o, e),
    "--radio-icon-color": r ? Ct(r, e) : _a(a, e) ? Ms({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), sn = we((e) => {
  const t = ce("Radio", DC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: p, labelPosition: f, description: h, error: m, radius: v, color: b, variant: x, disabled: w, wrapperProps: S, icon: j = _m, rootRef: k, iconColor: E, onChange: M, mod: A, attributes: P, withErrorStyles: $, checked: R, ...B } = t, z = _e({
    name: "Radio",
    classes: iy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: ly
  }), _ = g.use(Sf), O = _?.size ?? d, q = t.size ? d : O, { styleProps: F, rest: I } = bg(B), N = jn(c), T = [
    h ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = _ ? _.value === I.value : void 0, H = {
    checked: D ?? R,
    name: I.name ?? _?.name,
    onChange: (L) => {
      _?.onChange(L), M?.(L);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(vf, {
    ...z("root"),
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
    "data-checked": (D ?? R) || void 0,
    variant: x,
    ref: k,
    mod: A,
    attributes: P,
    ...F,
    ...S,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...z("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(re, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...I,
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
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
sn.classes = iy;
sn.varsResolver = ly;
sn.displayName = "@mantine/core/Radio";
sn.Group = kf;
sn.Card = gc;
sn.Indicator = vc;
function zC({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: p, placement: f } = Bm({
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
      const x = Ix(d.floating.current);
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
    o
  ]), {
    handleMouseMove: v,
    x: a,
    y: i,
    opened: o,
    setOpened: r,
    boundaryRef: s,
    floating: d.setFloating
  };
}
var yc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const FC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Cr("popover")
}, cy = qe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Ut(t),
  "--tooltip-bg": n ? Ct(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), bc = we((e) => {
  const t = ce("TooltipFloating", FC, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: p, color: f, label: h, offset: m, position: v, multiline: b, zIndex: x, disabled: w, defaultOpened: S, variant: j, vars: k, portalProps: E, attributes: M, ref: A, ...P } = t, $ = Pr(), R = _e({
    name: "TooltipFloating",
    props: t,
    classes: yc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: M,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: cy
  }), { handleMouseMove: B, x: z, y: _, opened: O, boundaryRef: q, floating: F, setOpened: I } = zC({
    offset: m,
    position: v,
    defaultOpened: S
  }), N = Bl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const T = ut(q, Lu(N), A), D = N.props, H = (V) => {
    D.onMouseEnter?.(V), B(V), I(!0);
  }, L = (V) => {
    D.onMouseLeave?.(V), I(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Zi, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(re, {
      ...P,
      ...R("tooltip", { style: {
        ...dl(s, $),
        zIndex: x,
        display: !w && O ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: F,
      mod: { multiline: b },
      children: h
    })
  }), g.cloneElement(N, {
    ...D,
    [o]: T,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
bc.classes = yc;
bc.varsResolver = cy;
bc.displayName = "@mantine/core/TooltipFloating";
const dy = g.createContext({ withinGroup: !1 }), _C = {
  openDelay: 0,
  closeDelay: 0
};
function Cf(e) {
  const { openDelay: t, closeDelay: n, children: o } = ce("TooltipGroup", _C, e);
  return /* @__PURE__ */ l.jsx(dy, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Mx, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Cf.displayName = "@mantine/core/TooltipGroup";
Cf.extend = (e) => e;
function BC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function VC(e) {
  const t = BC(e.middlewares), n = [_x(e.offset)];
  return t.shift && n.push(Vm(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Sp() : Sp(t.flip)), n.push(Bx({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Kc() : Kc(t.inline)) : e.inline && n.push(Kc()), n;
}
function HC(e) {
  const [t, n] = g.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = g.use(dy).withinGroup, s = jn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: p, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Bm({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: VC(e),
    whileElementsMounted: Vx
  }), { delay: v, currentId: b, setCurrentId: x } = Ax(d, { id: s }), { getReferenceProps: w, getFloatingProps: S } = Lx([
    $x(d, {
      enabled: e.events?.hover,
      delay: r ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Ox() : null
    }),
    Dx(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    zx(d, { role: "tooltip" }),
    Fx(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(f);
  Ul(() => {
    j.current !== f && (j.current = f, e.onPositionChange?.(f));
  }, [f]);
  const k = o && b && b !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: p.setReference,
    floating: p.setFloating,
    getFloatingProps: S,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: o,
    placement: f
  };
}
const qC = {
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
  zIndex: Cr("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, uy = qe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Ut(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Rr = we((e) => {
  const t = ce("Tooltip", qC, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: p, withinPortal: f, radius: h, color: m, classNames: v, styles: b, unstyled: x, style: w, className: S, withArrow: j, arrowSize: k, arrowOffset: E, arrowRadius: M, arrowPosition: A, offset: P, transitionProps: $, multiline: R, events: B, interactive: z, zIndex: _, disabled: O, onClick: q, onMouseEnter: F, onMouseLeave: I, inline: N, variant: T, keepMounted: D, vars: H, portalProps: L, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: ee, attributes: ue, target: pe, ref: Le, ...se } = t, { dir: X } = _l(), ae = g.useRef(null), he = HC({
    position: Hx(X, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: p,
    events: B,
    interactive: z,
    arrowRef: ae,
    arrowOffset: E,
    offset: typeof P == "number" ? P + (j ? k / 2 : 0) : P,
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
    classes: yc,
    className: S,
    style: w,
    classNames: v,
    styles: b,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: uy
  }), ne = Bl(n);
  if (!pe && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ce("tooltip"), K = z && !O && !!he.opened, J = A === "merge" && j ? qx({
    position: he.placement,
    dir: X
  }) : void 0;
  if (pe) {
    const ge = Vp($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Zi, {
      ...L,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(sl, {
        ...ge,
        keepMounted: D,
        mounted: !O && !!he.opened,
        duration: he.isGroupPhase ? 10 : ge.duration,
        children: (xe) => /* @__PURE__ */ l.jsxs(re, {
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
              zIndex: _,
              top: he.y ?? 0,
              left: he.x ?? 0
            }
          }),
          children: [s, /* @__PURE__ */ l.jsx(kp, {
            ref: ae,
            arrowX: he.arrowX,
            arrowY: he.arrowY,
            visible: j,
            position: he.placement,
            arrowSize: k,
            arrowOffset: E,
            arrowRadius: M,
            arrowPosition: A,
            ...Ce("arrow")
          })]
        })
      })
    }) });
  }
  const fe = ne.props, Ie = ut(he.reference, Lu(ne), Le), Oe = Vp($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Zi, {
    ...L,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(sl, {
      ...Oe,
      keepMounted: D,
      mounted: !O && !!he.opened,
      duration: he.isGroupPhase ? 10 : Oe.duration,
      children: (ge) => /* @__PURE__ */ l.jsxs(re, {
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
            zIndex: _,
            top: he.y ?? 0,
            left: he.x ?? 0
          }
        }),
        children: [s, /* @__PURE__ */ l.jsx(kp, {
          ref: ae,
          arrowX: he.arrowX,
          arrowY: he.arrowY,
          visible: j,
          position: he.placement,
          arrowSize: k,
          arrowOffset: E,
          arrowRadius: M,
          arrowPosition: A,
          ...Ce("arrow")
        })]
      })
    })
  }), g.cloneElement(ne, he.getReferenceProps({
    onClick: q,
    onMouseEnter: F,
    onMouseLeave: I,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: vo(S, fe.className),
    [r]: Ie
  }))] });
});
Rr.classes = yc;
Rr.varsResolver = uy;
Rr.displayName = "@mantine/core/Tooltip";
Rr.Floating = bc;
Rr.Group = Cf;
var fy = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const WC = { withItemsBorders: !0 }, py = qe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ut(t),
  "--sc-color": n ? Ct(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(r, "sc-padding"),
  "--sc-font-size": al(r)
} })), Ko = Jo((e) => {
  const t = ce("SegmentedControl", WC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: p, onChange: f, size: h, name: m, disabled: v, readOnly: b, fullWidth: x, orientation: w, radius: S, color: j, transitionDuration: k, transitionTimingFunction: E, variant: M, autoContrast: A, withItemsBorders: P, mod: $, attributes: R, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: fy,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: py
  }), O = Pr(), q = c.map((se) => nS(se) ? {
    label: `${se}`,
    value: se
  } : se), F = Jj(), [I, N] = g.useState(Dp()), [T, D] = g.useState(null), [H, L] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, L({ ...H }));
  }, [W, Q] = $t({
    value: d,
    defaultValue: p,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), ee = jn(m), ue = q.map((se) => `${se.value}`), pe = q.map((se) => /* @__PURE__ */ g.createElement(re, {
    ..._("control"),
    mod: {
      active: W === se.value,
      orientation: w
    },
    key: `${se.value}`
  }, /* @__PURE__ */ g.createElement("input", {
    ..._("input"),
    disabled: v || se.disabled,
    type: "radio",
    name: ee,
    value: `${se.value}`,
    id: `${ee}-${se.value}`,
    checked: W === se.value,
    onChange: () => !b && Q(se.value),
    "data-focus-ring": O.focusRing,
    key: `${se.value}-input`
  }), /* @__PURE__ */ g.createElement(re, {
    component: "label",
    ..._("label"),
    mod: {
      active: W === se.value && !(v || se.disabled),
      disabled: v || se.disabled,
      "read-only": b
    },
    htmlFor: `${ee}-${se.value}`,
    ref: (X) => V(X, `${se.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Ms({
      color: j,
      theme: O,
      autoContrast: A
    }) : void 0 },
    key: `${se.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: se.label
  })))), Le = ut(B, D);
  return Fp(() => {
    N(Dp());
  }, [c.length]), Fp(() => {
    L((se) => {
      const X = {};
      return ue.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(re, {
    ..._("root"),
    variant: M,
    size: h,
    ref: Le,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: F,
      "with-items-borders": P
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof W < "u" && /* @__PURE__ */ l.jsx(ec, {
      target: H[`${W}`],
      parent: T,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, I), pe]
  });
});
Ko.classes = fy;
Ko.varsResolver = py;
Ko.displayName = "@mantine/core/SegmentedControl";
const UC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, rs = Jo((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], UC, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: p, onBlur: f, onClick: h, onChange: m, data: v, value: b, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: S, onOptionSubmit: j, comboboxProps: k, readOnly: E, disabled: M, filter: A, limit: P, withScrollArea: $, maxDropdownHeight: R, floatingHeight: B, size: z, searchable: _, rightSection: O, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: I, nothingFoundMessage: N, name: T, form: D, searchValue: H, defaultSearchValue: L, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: ee, id: ue, clearable: pe, clearSectionMode: Le, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: he, autoComplete: Ce, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Ie, openOnFocus: Oe, attributes: ge, ...xe } = t, Ke = g.useMemo(() => lv(v), [v]), Ve = g.useRef({}), ie = g.useMemo(() => cv(Ke), [Ke]), zt = jn(ue), [Te, It, Fn] = $t({
    value: b,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Nt = Te != null ? `${Te}` in ie ? ie[`${Te}`] : Ve.current[`${Te}`] : void 0, mn = Kj(Nt), [Re, Ye, tn] = $t({
    value: H,
    defaultValue: L,
    finalValue: Nt ? Nt.label : "",
    onChange: V
  }), vt = hf({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), S ? vt.selectFirstOption() : vt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(vt.resetSelectedOption, 0);
    }
  }), nn = (Xe) => {
    Ye(Xe), vt.resetSelectedOption();
  }, { resolvedClassNames: er, resolvedStyles: tr } = Yl({
    props: t,
    styles: o,
    classNames: n
  });
  g.useEffect(() => {
    w && vt.selectFirstOption();
  }, [w, Re]), g.useEffect(() => {
    b === null && nn(""), b != null && Nt && (mn?.value !== Nt.value || mn?.label !== Nt.label) && nn(Nt.label);
  }, [b, Nt]), g.useEffect(() => {
    !Fn && !tn && nn(Te != null ? `${Te}` in ie ? ie[`${Te}`]?.label : Ve.current[`${Te}`]?.label || "" : "");
  }, [ie, Te]), g.useEffect(() => {
    Te && `${Te}` in ie && (Ve.current[`${Te}`] = ie[`${Te}`]);
  }, [ie, Te]);
  const Dr = /* @__PURE__ */ l.jsx($e.ClearButton, {
    ...se,
    onClear: () => {
      It(null, null), nn(""), he?.();
    }
  }), No = pe && Te != null && !M && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs($e, {
    store: vt,
    __staticSelector: "Select",
    classNames: er,
    styles: tr,
    unstyled: r,
    readOnly: E,
    size: z,
    attributes: ge,
    floatingHeight: B,
    keepMounted: Ie,
    onOptionSubmit: (Xe) => {
      j?.(Xe);
      const yt = W && `${ie[Xe].value}` == `${Te}` ? null : ie[Xe], Kt = yt ? yt.value : null;
      Kt !== Te && It(Kt, yt), !Fn && nn(Kt != null && yt?.label || ""), vt.closeDropdown();
    },
    ...k,
    children: [/* @__PURE__ */ l.jsx($e.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: Ce,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(pn, {
        id: zt,
        __defaultRightSection: /* @__PURE__ */ l.jsx($e.Chevron, {
          size: z,
          error: Q,
          unstyled: r,
          color: fe
        }),
        __clearSection: Dr,
        __clearable: No,
        __clearSectionMode: Le,
        rightSection: O,
        rightSectionPointerEvents: ee || "none",
        ...xe,
        size: z,
        __staticSelector: "Select",
        disabled: M,
        readOnly: E || !_,
        value: Re,
        onChange: (Xe) => {
          if (Rk(Xe)) {
            if (!E) {
              const yt = Qk(ie, Xe.currentTarget.value);
              yt && `${yt.value}` != `${Te}` && (It(yt.value, yt), !Fn && nn(yt.label));
            }
            return;
          }
          nn(Xe.currentTarget.value), vt.openDropdown(), w && vt.selectFirstOption();
        },
        onFocus: (Xe) => {
          Oe && _ && vt.openDropdown(), p?.(Xe);
        },
        onBlur: (Xe) => {
          Ie && vt.clickSelectedOption(), vt.closeDropdown();
          const yt = Te != null && (`${Te}` in ie ? ie[`${Te}`] : Ve.current[`${Te}`]);
          nn(yt && yt.label || ""), f?.(Xe);
        },
        onClick: (Xe) => {
          _ ? vt.openDropdown() : vt.toggleDropdown(), h?.(Xe);
        },
        classNames: er,
        styles: tr,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(Tk, {
      data: Ke,
      hidden: E || M,
      filter: A,
      search: Re,
      limit: P,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: R,
      filterOptions: !!_ && Nt?.label !== Re,
      value: Te,
      checkIconPosition: q,
      withCheckIcon: F,
      withAlignedLabels: I,
      nothingFoundMessage: N,
      unstyled: r,
      labelId: xe.label ? `${zt}-label` : void 0,
      "aria-label": xe.label ? void 0 : xe["aria-label"],
      renderOption: ae,
      scrollAreaProps: ne
    })]
  }), /* @__PURE__ */ l.jsx($e.HiddenInput, {
    value: Te,
    name: T,
    form: D,
    disabled: M,
    ...X
  })] });
});
rs.classes = {
  ...pn.classes,
  ...$e.classes
};
rs.displayName = "@mantine/core/Select";
function hy(e) {
  if (e !== void 0)
    return typeof e == "number" ? et(e) : e;
}
function KC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Pr(), i = t === void 0 ? e : t, c = o !== void 0, d = Yu({
    "--sg-spacing-x": ln(ns(e)),
    "--sg-spacing-y": ln(ns(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": hy(o) } : { "--sg-cols": ns(n)?.toString() }
  }), p = Ii(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = ln(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = ln(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = zj(Ii(p), a.breakpoints).filter((h) => Ii(p[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: p[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Gu, {
    styles: d,
    media: f,
    selector: s
  });
}
function sd(e) {
  return typeof e == "object" && e !== null ? Ii(e) : [];
}
function GC(e) {
  return e.sort((t, n) => rl(t) - rl(n));
}
function YC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return GC(Array.from(/* @__PURE__ */ new Set([
    ...sd(e),
    ...sd(t),
    ...o !== void 0 ? [] : sd(n)
  ])));
}
function XC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = Yu({
    "--sg-spacing-x": ln(ns(e)),
    "--sg-spacing-y": ln(ns(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": hy(o) } : { "--sg-cols": ns(n)?.toString() }
  }), d = YC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), p = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = ln(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = ln(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: p[h]
  }));
  return /* @__PURE__ */ l.jsx(Gu, {
    styles: c,
    container: f,
    selector: s
  });
}
var my = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const JC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, uo = we((e) => {
  const t = ce("SimpleGrid", JC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: p, type: f, minColWidth: h, autoFlow: m, autoRows: v, attributes: b, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: my,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i
  }), S = yg(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(XC, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(re, {
      ...w("root", { className: S }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(KC, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx(re, {
    ...w("root", { className: S }),
    ...x,
    "data-auto-cols": j
  })] });
});
uo.classes = my;
uo.displayName = "@mantine/core/SimpleGrid";
const [ZC, QC] = ko("Table component was not found in the tree");
var Ua = {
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
function eE(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Ir(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = we((r) => {
    const s = ce(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...p } = s, f = QC();
    return /* @__PURE__ */ l.jsx(re, {
      component: e,
      ...eE(f, t),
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
  return o.displayName = `@mantine/core/${n}`, o.classes = Ua, o;
}
const Vd = Ir("th", { columnBorder: !0 }), gy = Ir("td", { columnBorder: !0 }), Di = Ir("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), vy = Ir("thead", { stickyHeader: !0 }), yy = Ir("tbody"), by = Ir("tfoot"), wy = Ir("caption", { captionSide: !0 }), tE = { type: "scrollarea" }, xy = qe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": et(t),
  "--table-max-height": et(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), wc = we((e) => {
  const t = ce("TableScrollContainer", tE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: p, type: f, scrollAreaProps: h, attributes: m, ...v } = t, b = _e({
    name: "TableScrollContainer",
    classes: Ua,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: xy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(re, {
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
wc.classes = Ua;
wc.varsResolver = xy;
wc.displayName = "@mantine/core/TableScrollContainer";
function Ef({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(wy, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(vy, { children: /* @__PURE__ */ l.jsx(Di, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Vd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(yy, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Di, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(gy, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(by, { children: /* @__PURE__ */ l.jsx(Di, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Vd, { children: t }, n)) }) })
  ] });
}
Ef.displayName = "@mantine/core/TableDataRenderer";
const nE = {
  withRowBorders: !0,
  verticalSpacing: 7
}, jy = qe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: p, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": ln(o),
  "--table-vertical-spacing": ln(r),
  "--table-border-color": s ? Ct(s, e) : void 0,
  "--table-striped-color": c && a ? Ct(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? Ct(i, e) : void 0,
  "--table-sticky-header-offset": f ? et(p) : void 0
} })), At = we((e) => {
  const t = ce("Table", nE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: p, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: v, withColumnBorders: b, withRowBorders: x, withTableBorder: w, borderColor: S, layout: j, data: k, children: E, stickyHeader: M, stickyHeaderOffset: A, mod: P, tabularNums: $, attributes: R, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ua,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: i,
    varsResolver: jy,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, O = p || "bottom", q = g.useMemo(() => ({
    getStyles: z,
    stickyHeader: M,
    striped: _,
    highlightOnHover: v,
    withColumnBorders: b,
    withRowBorders: x,
    captionSide: O
  }), [
    z,
    M,
    _,
    v,
    b,
    x,
    O
  ]);
  return /* @__PURE__ */ l.jsx(ZC, {
    value: q,
    children: /* @__PURE__ */ l.jsx(re, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: $
      }, P],
      ...z("table"),
      ...B,
      children: E || !!k && /* @__PURE__ */ l.jsx(Ef, { data: k })
    })
  });
});
At.classes = Ua;
At.varsResolver = jy;
At.displayName = "@mantine/core/Table";
At.Td = gy;
At.Th = Vd;
At.Tr = Di;
At.Thead = vy;
At.Tbody = yy;
At.Tfoot = by;
At.Caption = wy;
At.ScrollContainer = wc;
At.DataRenderer = Ef;
const [oE, Nf] = ko("Tabs component was not found in the tree");
var Ka = {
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
const Pf = we((e) => {
  const t = ce("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...p } = t, f = Nf();
  return /* @__PURE__ */ l.jsx(re, {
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
    ...p,
    children: n
  });
});
Pf.classes = Ka;
Pf.displayName = "@mantine/core/TabsList";
const Tf = we((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...p } = t, f = vg(), h = Nf();
  g.useEffect(() => (h.setMountedPanel(r, !0), () => {
    h.setMountedPanel(r, !1);
  }), [r]);
  const m = h.value === r, v = h.keepMounted || d, b = h.keepMountedMode !== "display-none", x = v && b && f !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : v || m ? n : null;
  return /* @__PURE__ */ l.jsx(re, {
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
    ...p,
    children: x
  });
});
Tf.classes = Ka;
Tf.displayName = "@mantine/core/TabsPanel";
const Rf = we((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: p, style: f, classNames: h, styles: m, vars: v, mod: b, tabIndex: x, ...w } = t, S = Pr(), { dir: j } = _l(), k = Nf(), E = a === k.value, M = (P) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(P);
  }, A = {
    classNames: h,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Gn, {
    ...k.getStyles("tab", {
      className: n,
      style: f,
      variant: k.variant,
      ...A
    }),
    disabled: d,
    unstyled: k.unstyled,
    variant: k.variant,
    mod: [{
      active: E,
      disabled: d,
      orientation: k.orientation,
      inverted: k.inverted,
      placement: k.orientation === "vertical" && k.placement
    }, b],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": E,
    tabIndex: x !== void 0 ? x : E || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: M,
    __vars: { "--tabs-color": p ? Ct(p, S) : void 0 },
    onKeyDown: $m({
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
        ...k.getStyles("tabSection", A),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", A),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", A),
        "data-position": "right",
        children: r
      })
    ]
  });
});
Rf.classes = Ka;
Rf.displayName = "@mantine/core/TabsTab";
const fh = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", rE = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Sy = qe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Ut(t),
  "--tabs-color": Ct(n, e),
  "--tabs-text-color": _a(o, e) ? Ms({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), Mt = we((e) => {
  const t = ce("Tabs", rE, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: p, variant: f, color: h, radius: m, inverted: v, placement: b, keepMounted: x, keepMountedMode: w, classNames: S, styles: j, unstyled: k, className: E, style: M, vars: A, autoContrast: P, mod: $, attributes: R, ...B } = t, z = jn(c), _ = g.useRef(/* @__PURE__ */ new Set()), O = Vj(), q = g.useCallback((T, D) => {
    const H = _.current;
    D && !H.has(T) ? (H.add(T), O()) : !D && H.has(T) && (H.delete(T), O());
  }, []), [F, I] = $t({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: Ka,
    className: E,
    style: M,
    classNames: S,
    styles: j,
    unstyled: k,
    attributes: R,
    vars: A,
    varsResolver: Sy
  });
  return /* @__PURE__ */ l.jsx(oE, {
    value: {
      placement: b,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: ll(`${z}-tab`, fh),
      getPanelId: ll(`${z}-panel`, fh),
      onChange: I,
      allowTabDeactivation: p,
      variant: f,
      color: h,
      radius: m,
      inverted: v,
      keepMounted: x,
      keepMountedMode: w,
      unstyled: k,
      getStyles: N,
      mountedPanels: _,
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(re, {
      id: z,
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
Mt.classes = Ka;
Mt.varsResolver = Sy;
Mt.displayName = "@mantine/core/Tabs";
Mt.Tab = Rf;
Mt.Panel = Tf;
Mt.List = Pf;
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
function ha(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = ha(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function ul(e, t, n = []) {
  const o = ha(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? ul(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function ky(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...ky(n.children)) : t.push(n.value), t), []);
}
function xc(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = xc(r.children, t, n);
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
function sE(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : xc(t, n).result.some((o) => o.value === e && o.checked);
}
const aE = kg(sE);
function iE(e, t, n) {
  return n.length === 0 ? !1 : xc(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const lE = kg(iE);
function Cy(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Cy(e, r.children, n, o);
  }), o;
}
function cE(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...ul(r, t))), Array.from(new Set(o));
}
function Ey(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Ey(n.children));
  return t;
}
function Ny({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: p, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [v, b] = g.useState([]), [x, w] = $t({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: f
  }), [S, j] = $t({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: p
  }), [k, E] = $t({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [M, A] = g.useState(null), P = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [R, B] = g.useState([]), [z, _] = g.useState({}), O = g.useCallback((Y) => {
    w(Cy(x, Y, S)), E(cE(k, Y, m)), b(Y);
  }, [
    S,
    k,
    x,
    m
  ]), q = g.useCallback(async (Y) => {
    if (h && !(P.current.has(Y) || $.current.has(Y))) {
      P.current.add(Y), B(Array.from(P.current)), _((K) => {
        if (!(Y in K)) return K;
        const J = { ...K };
        return delete J[Y], J;
      });
      try {
        await h(Y), $.current.add(Y);
      } catch (K) {
        const J = K instanceof Error ? K : new Error(String(K));
        _((fe) => ({
          ...fe,
          [Y]: J
        }));
      } finally {
        P.current.delete(Y), B(Array.from(P.current));
      }
    }
  }, [h]), F = g.useCallback((Y) => {
    if (!h) return;
    const K = ha(Y, v);
    K && K.hasChildren && !Array.isArray(K.children) && q(Y);
  }, [
    h,
    v,
    q
  ]), I = g.useCallback((Y) => {
    const K = {
      ...x,
      [Y]: !x[Y]
    };
    K[Y] ? c?.(Y) : i?.(Y), K[Y] && F(Y), w(K);
  }, [
    i,
    c,
    x,
    F
  ]), N = g.useCallback((Y) => {
    x[Y] !== !1 && i?.(Y), w({
      ...x,
      [Y]: !1
    });
  }, [i, x]), T = g.useCallback((Y) => {
    x[Y] !== !0 && c?.(Y), F(Y), w({
      ...x,
      [Y]: !0
    });
  }, [
    c,
    x,
    F
  ]), D = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !0, F(K);
    }), w(Y);
  }, [x, F]), H = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !1;
    }), w(Y);
  }, [x]), L = g.useCallback((Y) => {
    if (!a)
      return S.includes(Y) ? (A(null), []) : (A(Y), [Y]);
    if (S.includes(Y))
      return A(null), S.filter((K) => K !== Y);
    A(Y), j([...S, Y]);
  }, [S]), V = g.useCallback((Y) => {
    A(Y), j(a ? S.includes(Y) ? S : [...S, Y] : [Y]);
  }, [S]), W = g.useCallback((Y) => {
    M === Y && A(null), j(S.filter((K) => K !== Y));
  }, [S]), Q = g.useCallback(() => {
    j([]), A(null);
  }, []), ee = g.useCallback((Y) => {
    if (m)
      k.includes(Y) || E([...k, Y]);
    else {
      const K = ul(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...k, ...K])));
    }
  }, [
    v,
    k,
    m
  ]), ue = g.useCallback((Y) => {
    if (m) E(k.filter((K) => K !== Y));
    else {
      const K = ul(Y, v);
      E(k.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    k,
    m
  ]), pe = g.useCallback(() => {
    E(m ? Ey(v) : ky(v));
  }, [v, m]), Le = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => m ? k.map((Y) => {
    const K = ha(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : xc(v, k).result, [
    m,
    k,
    v
  ]), X = g.useCallback((Y) => m ? k.includes(Y) : aE(Y, v, k), [
    m,
    k,
    v
  ]), ae = g.useCallback((Y) => m ? !1 : lE(Y, v, k), [
    m,
    k,
    v
  ]), he = g.useCallback((Y) => R.includes(Y), [R]), Ce = g.useCallback((Y) => z[Y] || null, [z]), ne = g.useCallback((Y) => {
    $.current.delete(Y), _((K) => {
      if (!(Y in K)) return K;
      const J = { ...K };
      return delete J[Y], J;
    });
  }, []);
  return g.useMemo(() => ({
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: S,
    checkedState: k,
    anchorNode: M,
    initialize: O,
    toggleExpanded: I,
    collapse: N,
    expand: T,
    expandAllNodes: D,
    collapseAllNodes: H,
    setExpandedState: w,
    checkNode: ee,
    uncheckNode: ue,
    checkAllNodes: pe,
    uncheckAllNodes: Le,
    setCheckedState: E,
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
    S,
    k,
    M,
    O,
    I,
    N,
    T,
    D,
    H,
    w,
    ee,
    ue,
    pe,
    Le,
    E,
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
function dE(e, t, n) {
  const o = ha(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function uE(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const fE = {
  elementProps: {},
  dragHandleProps: void 0
};
function pE({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = g.useState(!1);
  return g.useEffect(() => {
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
        if (!x || x === e || dE(o, x, e)) return;
        const w = b.currentTarget, S = uE(b, w, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: S
        })) {
          const k = s.current.currentDropTarget;
          k && k !== w && k.removeAttribute("data-drag-over"), w.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        b.preventDefault(), b.stopPropagation(), b.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== w && j.removeAttribute("data-drag-over"), w.setAttribute("data-drag-over", S), s.current.currentDropTarget = w;
      },
      onDragLeave: (b) => {
        const x = b.currentTarget, w = b.relatedTarget;
        w && x.contains(w) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (b) => {
        b.preventDefault(), b.stopPropagation();
        const x = b.currentTarget, w = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const S = s.current.draggedValue;
        if (S && w && S !== e) {
          const j = {
            draggedNode: S,
            targetNode: e,
            position: w
          };
          (!a || a(j)) && r(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (b) => {
        const x = b.currentTarget;
        x.removeAttribute("data-dragging");
        const w = x.closest("[role=treeitem]");
        w && w.removeAttribute("data-dragging");
        const S = s.current.currentDropTarget;
        S && S.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : fE;
}
function ph(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function hE(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function If({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: p, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: v, allowDrop: b, withDragHandle: x, dragStateRef: w, data: S }) {
  const j = g.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !k, M = k || E, A = o.isNodeLoading(e.value), P = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, R = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(If, {
    node: N,
    flatValues: d,
    getStyles: t,
    rootIndex: void 0,
    level: i + 1,
    controller: o,
    expandOnClick: r,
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
    data: S
  }, N.value)), { elementProps: B, dragHandleProps: z } = pE({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: $,
    data: S,
    onDragDrop: v,
    dragStateRef: w,
    allowDrop: b,
    withDragHandle: x
  }), _ = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), $) {
        const T = N.currentTarget.querySelector("[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      } else o.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && M) o.collapse(e.value);
      else if (a) {
        const T = Cp(N.currentTarget, "[role=treeitem]");
        T?.setAttribute("data-focus-ring", "true"), T?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const T = Cp(N.currentTarget, "[data-tree-root]");
      if (!T) return;
      N.stopPropagation(), N.preventDefault();
      const D = Array.from(T.querySelectorAll("[role=treeitem]")).filter((W) => hE(W, T)), H = D.indexOf(N.currentTarget);
      if (H === -1) return;
      const L = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = D[L];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = D[L];
        W && o.setSelectedState(ph(o.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (f && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, O = (N) => {
    N.stopPropagation(), p && N.shiftKey && o.anchorNode ? (o.setSelectedState(ph(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: O,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...B
  }, I = $ && A && R.length === 0;
  return /* @__PURE__ */ l.jsxs("li", {
    ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i - 1})` } }),
    role: "treeitem",
    "aria-selected": q,
    "data-value": e.value,
    "data-selected": q || void 0,
    "data-level": i,
    tabIndex: n === 0 ? 0 : -1,
    onKeyDown: _,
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
        tree: o,
        expanded: $,
        hasChildren: M,
        isLoading: A,
        loadError: P,
        elementProps: F,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...F,
        children: e.label
      }),
      I && /* @__PURE__ */ l.jsx(re, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(Xu, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && R.length > 0 ? /* @__PURE__ */ l.jsx(g.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(re, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: R
        })
      }) : $ && R.length > 0 && /* @__PURE__ */ l.jsx(re, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: R
      })
    ]
  });
}
If.displayName = "@mantine/core/TreeNode";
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
const mE = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Ry = qe((e, { levelOffset: t }) => ({ root: { "--level-offset": ln(t) } })), jc = we((e) => {
  const t = ce("Tree", mE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: p, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: v, expandOnSpace: b, levelOffset: x, checkOnSpace: w, keepMounted: S, onDragDrop: j, allowDrop: k, withDragHandle: E, withLines: M, attributes: A, ref: P, ...$ } = t, R = Ny(), B = p || R, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Py,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Ry
  }), O = Wx(() => m && B.clearSelected()), q = ut(P, O), F = g.useMemo(() => Ty(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const I = c.map((N, T) => /* @__PURE__ */ l.jsx(If, {
    node: N,
    getStyles: _,
    rootIndex: T,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: f,
    flatValues: F,
    allowRangeSelection: v,
    expandOnSpace: b,
    checkOnSpace: w,
    keepMounted: S,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: E,
    dragStateRef: z,
    data: c
  }, N.value));
  return /* @__PURE__ */ l.jsx(re, {
    component: "ul",
    ref: q,
    ..._("root"),
    ...$,
    role: "tree",
    "aria-multiselectable": B.multiple,
    "data-tree-root": !0,
    "data-with-lines": M || void 0,
    children: I
  });
});
jc.displayName = "@mantine/core/Tree";
jc.classes = Py;
jc.varsResolver = Ry;
function gE(e) {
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
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function My(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: p } = e, f = gE(p);
  return {
    project: o,
    documentId: r,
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
function vE(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function yE(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function bE(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = My(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function wE(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, p) => My(d, p === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const p = o.entries[d], { transaction: f, position: h, actor: m, kind: v, recordedAt: b, operation: x, outcome: w } = p, S = a.get(f), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: f,
        version: h,
        actor: m,
        kind: v,
        recordedAt: b,
        operation: S?.operation ?? x?.op,
        source: S?.source,
        ...Iy(w ?? S, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function xE(e) {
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
    const p = t;
    p.onopen = () => {
      p === t && (window.clearTimeout(r), r = window.setTimeout(i, 3e3));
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
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function hh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Ay(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${hh(e.executable)}`,
    `args = [${t.map(hh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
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
function jE({
  host: e,
  controller: t
}) {
  Ae();
  const [n, o] = g.useState(null), [r, s] = g.useState(!1), a = g.useRef(e);
  a.current = e, g.useEffect(() => (t.current = (c) => {
    o(c), s(!0);
  }, () => {
    t.current = null;
  }), [t]);
  const i = n === null ? [] : Ay(n);
  return /* @__PURE__ */ l.jsxs(
    ft,
    {
      id: "agents-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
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
          /* @__PURE__ */ l.jsx(zp, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
            /* @__PURE__ */ l.jsx(zp, { order: 3, size: "h4", m: 0, children: c.title }),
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
function SE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(jE, { host: e, controller: n }));
  async function o() {
    try {
      const s = await Qi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof ke ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Ay(await Qi()).find((i) => i.id === "json");
      await Ly(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const $y = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Oy(e) {
  return e === "jpeg" ? "jpg" : e;
}
const mh = "original", mi = 90, zi = "raster", Fi = "canvas", gh = 25.4 / 72, gi = 0.1, kE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], CE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], EE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function ad(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const b = n * gh, x = o * gh;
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
  const [s, a] = EE[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), p = n * d, f = o * d, h = Math.max(0, (i - p) / 2), m = Math.max(0, (c - f) / 2), v = h >= gi || m >= gi;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: p,
    artworkHeightMm: f,
    padXMm: v && h >= gi ? h : 0,
    padYMm: v && m >= gi ? m : 0,
    hasPadding: v,
    landscape: r
  };
}
function NE(e) {
  return Math.round(e * 10) / 10;
}
const PE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function TE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = PE.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function vh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function RE(e, t) {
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
        pdfMode: e.pdfMode ?? zi,
        pageSize: e.pageSize ?? Fi
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function IE(e, t, n, o, r = !1, s = null) {
  if (e === "svg" && !r)
    return {
      url: Ux(t, Pe(n), s),
      filename: `${o}.svg`
    };
  const a = Oy(e);
  return { url: el(t, o, a), filename: `${o}.${a}` };
}
const id = [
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
], ME = 60;
function yh(e) {
  return !e || e.pages.length === 0 ? null : {
    named: Kx(e),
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
function AE(e, t) {
  return e.length === t.length && e.every((n, o) => n.id === t[o].id);
}
function LE(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, p] = c.map((f) => /^[0-9]+$/.test(f.trim()) ? Number(f.trim()) : 0);
    if (d < 1 || p < 1) return n("notANumber", a.trim());
    if (d > p) return n("reversed", a.trim());
    o.push([d, p]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, i] of o)
    for (let c = a; c <= i; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, i) => a - i) };
}
function vi(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function bh(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function $E(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function OE(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function DE(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function wh(e, t, n, o, r) {
  return n && e === "quiet" && !AE(n, r) || n && e === "refusal" && t === "all" && r.some((a) => !n.some((i) => i.id === a.id)) ? "ask" : { current: r.some((a) => a.id === o.current) ? o.current : null, selected: DE(r, o.selected) };
}
function zE(e, t) {
  return t?.where === "this" ? { choice: { current: t.current, selected: t.selected }, reason: "person" } : { choice: { current: e, selected: t?.selected ?? /* @__PURE__ */ new Set() }, reason: "opening" };
}
function xh(e, t) {
  return e.length === t.length && e.every((n, o) => n === t[o]);
}
function jh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function yi(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function FE(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Dy(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, ME - 1 - n);
}
function _E(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Dy(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function BE(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const VE = 144;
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
function HE({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(Va, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function qE(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      Xt,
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
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Fe("export.selectedCount", o.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: le(r.number) }), a = Math.min(1, VE / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: hr(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            zn,
            {
              size: "xs",
              checked: o.has(r.id),
              label: le(r.number),
              "aria-label": s,
              onChange: (i) => e.onToggle(r.id, i.currentTarget.checked)
            }
          )
        ] }, r.id);
      }) })
    ] }) : null
  ] });
}
const WE = {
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
function Hd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function oo(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Sh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const UE = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function KE(e) {
  const t = Hd(e.details);
  if (e.code === "missingFont") {
    const o = typeof t.weight == "number" ? ` ${t.weight}` : "", r = t.style === "italic" ? ` ${u("runs.italic")}` : "";
    return { text: u("review.missingFont", { font: `${oo(t.family)}${o}${r}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: u("review.missingGlyph"), engine: e.message };
  if (UE.has(e.code)) return { text: u("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: u("review.pictureFails"), engine: e.message };
  const n = Sc(e);
  return n ? { text: n, engine: null } : { text: u("review.pageFails"), engine: e.message };
}
function Sc(e) {
  const t = WE[e.code];
  if (t) return u(t);
  const n = Hd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: oo(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: oo(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => oo(Hd(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: oo(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => oo(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: oo(n.set),
        project: oo(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: oo(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: Sh(n.pages), limit: Sh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function GE(e, t, n) {
  const { quality: o, pageSize: r, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function ld(e, t, n) {
  return e.pages.every((o) => {
    if (o.project !== t) return !0;
    const r = n?.pages.find((s) => s.id === o.pageId);
    return !r || r.revision === null || r.revision === o.revision;
  });
}
function YE(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function cd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Vn(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function XE(e) {
  const t = Number(e);
  return Vn(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function qd(e) {
  return typeof e == "string" && e !== "" ? u("review.layer", { name: e }) : u("review.layerWithoutName");
}
const kh = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, JE = {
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
function dd(e, t) {
  return (Array.isArray(e) ? e : []).map((o) => {
    const r = t[String(o)];
    return r ? u(r) : String(o);
  }).join(", ") || "?";
}
function ZE(e, t, n, o) {
  const r = cd(o), s = qd(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(u("review.contentOutsideMargins", { layer: s, sides: dd(r.sides, kh) }));
    case "contentInsideBleed":
      return a(u("review.contentInsideBleed", { layer: s, sides: dd(r.sides, kh) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [u(d, {
        margins: Vn(cd(c).margins),
        canvas: Vn(cd(c).canvas)
      })];
      return a([
        u("review.marginsLeaveNoSafeArea"),
        ...i(r.across, "review.marginsAcross"),
        ...i(r.down, "review.marginsDown")
      ].join(" "));
    }
    case "textMissingGlyph":
      return a(u("review.textMissingGlyph", {
        layer: s,
        family: String(r.family ?? "?"),
        character: String(r.character ?? "?"),
        code: String(r.codePoint ?? "?")
      }));
    case "wordBrokenMidWord":
      return a(u("review.wordBrokenMidWord", { layer: s, width: Vn(r.width) }));
    case "textOverflowsBox":
      return a(u("review.textOverflowsBox", {
        layer: s,
        needed: XE(r.needed),
        height: Vn(r.height)
      }));
    case "textCoveredByLayer":
      return a(u("review.textCoveredByLayer", {
        layer: s,
        above: qd(r.coveredByName),
        percent: Vn(r.percent)
      }));
    case "assetBelowTargetResolution":
      return a(u("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Vn(r.sourceWidth)} × ${Vn(r.sourceHeight)}`,
        output: `${Vn(r.outputWidth)} × ${Vn(r.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(u("review.pdfVectorFallback", { layer: s, effects: dd(r.effects, JE) }));
    case "cannotMeasureText":
      return { text: u("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function QE(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, r = (s, a, i, c) => o({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? u("review.refusedLayer", { layer: qd(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = Sc(e.refusal);
    r(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = KE(s.refusal);
      r(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      o({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...ZE(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const e1 = 500, t1 = 3e3, n1 = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class Fy {
  constructor(t, n = n1) {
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
  hint(t = e1) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + t1)), this.plan());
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
function o1(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, o] = g.useState(!1), [r, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [p, f] = g.useState(0), h = g.useRef(0), [m, v] = g.useState(0), b = g.useRef(0), x = g.useRef(null), w = g.useRef(null), S = g.useRef(!1), j = g.useRef(!1), k = g.useRef(null);
  k.current ??= new Fy(async () => {
    const B = b.current, z = () => B !== b.current;
    s(!0);
    try {
      await t.current.settled();
      const _ = t.current.request;
      if (z() || !_) return;
      x.current = _.key;
      const O = h.current;
      try {
        if (w.current = await Ep(), z()) return;
        const q = await Hm(_.project, _.scale, _.options);
        if (z()) return;
        if (S.current = !1, j.current = !1, q === null) {
          i(null), d(u("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: q, key: _.key, doubts: O, at: /* @__PURE__ */ new Date() });
        const F = t.current;
        F.project && !ld(q, F.project, F.list) && F.readList();
      } catch (q) {
        if (z()) return;
        if (j.current = !(q instanceof ke), q instanceof ke && (q.code === "pageListChanged" || q.code === "noSuchPage")) {
          S.current = !0, t.current.readList();
          return;
        }
        q instanceof ke && i(null), d(q instanceof La ? u("export.reviewNoConnection") : t.current.explain(q));
      }
    } finally {
      z() || s(!1);
    }
  });
  const E = k.current, M = (B) => {
    h.current += 1, f(h.current), E.hint(B);
  }, { request: A, project: P, list: $ } = e, R = A?.key ?? null;
  return g.useEffect(() => {
    !n || R === null || R === x.current || (x.current = R, E.now());
  }, [n, R, E]), g.useEffect(() => {
    !n || R === null || !P || E.active || (S.current ? (S.current = !1, E.hint()) : a && a.key === R && !ld(a.answer, P, $) && E.hint(0));
  }, [n, R, P, $, a, E]), g.useEffect(() => () => {
    b.current += 1, E.cancel();
  }, [E]), {
    on: n,
    checking: r,
    held: a,
    failure: c,
    asks: m,
    current: a !== null && c === null && a.key === R && a.doubts === p && P !== null && ld(a.answer, P, $),
    press() {
      r || R === null || (x.current = R, v(m + 1), o(!0), E.now());
    },
    reset(B) {
      b.current += 1, x.current = null, S.current = !1, j.current = !1, w.current = null, E.cancel(), B && v(m + 1), o(B), s(!1), i(null), d(null);
    },
    changed(B, z) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((q) => q.project === B)) || z && B === t.current.project) && M();
    },
    async recheckFonts() {
      if (n && j.current) return M(0);
      const B = w.current, z = b.current;
      if (!n || B === null) return;
      const _ = await Ep().catch(() => null);
      z === b.current && w.current === B && _ !== B && M(0);
    },
    unread() {
      n && M();
    }
  };
}
const Ch = 200;
function r1({ review: e, project: t, set: n, missing: o, onShow: r }) {
  const [s, a] = g.useState(Ch), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), p = g.useRef(0), f = g.useRef(null), h = g.useRef(null), m = g.useRef(null), v = e.held ? QE(e.held.answer) : [], b = v.slice(0, s);
  g.useEffect(() => {
    if (h.current !== null) {
      const M = [...c.current?.querySelectorAll("[data-review-row]") ?? []].find((A) => A.dataset.reviewRow === h.current);
      h.current = null, (M?.querySelector("button") ?? M)?.focus();
      return;
    }
    !f.current || f.current.isConnected || (f.current = null, (!document.activeElement || document.activeElement === document.body) && i.current?.focus());
  });
  const x = !e.checking && (e.held !== null || e.failure !== null);
  g.useEffect(() => {
    p.current !== e.asks && (x && (p.current = e.asks), d.current?.scrollIntoView({ block: "nearest" }));
  }, [e.asks, x]);
  const w = e.held?.answer.pages.length ?? 0, S = e.held ? v.length === 0 ? Fe("export.reviewNone", w) : Fe("export.reviewCount", v.length) : "", j = e.checking ? u("export.reviewChecking") : o ? e.held ? u("export.reviewOldBecause", { reason: o }) : o : e.held && !e.current ? u("export.reviewOld") : e.held && n ? u("export.reviewAt", { time: Lj(e.held.at) }) : "", k = [];
  for (const M of b) {
    const A = M.page ? `${M.page.project}
${M.page.pageId}` : "";
    if (k.at(-1)?.key !== A) {
      const P = M.page && le(M.page.number);
      k.push({
        key: A,
        heading: !M.page || !P ? u("export.reviewAllPages") : n ? u("export.reviewPageOf", { page: P, project: M.page.project }) : u("pages.pageName", { index: P }),
        rows: []
      });
    }
    k.at(-1).rows.push(M);
  }
  function E(M) {
    const A = YE(M, t);
    return A === null ? null : A === "other" ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.reviewOther", { project: M.page.project }) }) : /* @__PURE__ */ l.jsx(
      te,
      {
        type: "button",
        size: "compact-xs",
        variant: "default",
        "aria-describedby": `review-${v.indexOf(M)}`,
        onClick: (P) => {
          P.detail < 2 && r(M);
        },
        onKeyDown: (P) => {
          P.key === "Enter" && (P.preventDefault(), P.repeat || (m.current = M.key));
        },
        onKeyUp: (P) => {
          P.key !== "Enter" || m.current !== M.key || (m.current = null, r(M));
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
        /* @__PURE__ */ l.jsx(G, { id: "export-review-count", size: "sm", "aria-live": "polite", "data-count": v.length, children: S }),
        e.failure ? /* @__PURE__ */ l.jsx(G, { id: "export-review-error", role: "alert", size: "sm", c: "red", children: e.failure }) : null,
        v.length > 0 ? /* @__PURE__ */ l.jsxs(
          "div",
          {
            id: "export-review-list",
            ref: c,
            onFocus: (M) => {
              f.current = M.target;
            },
            onBlur: (M) => {
              M.relatedTarget && (f.current = null);
            },
            children: [
              k.map((M) => /* @__PURE__ */ l.jsxs("section", { children: [
                /* @__PURE__ */ l.jsx(G, { component: "h4", size: "xs", fw: 600, c: "dimmed", children: M.heading }),
                /* @__PURE__ */ l.jsx("ul", { children: M.rows.map((A) => /* @__PURE__ */ l.jsxs(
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
                      E(A)
                    ]
                  },
                  A.key
                )) })
              ] }, M.key)),
              v.length > b.length ? /* @__PURE__ */ l.jsx(te, { id: "export-review-more", type: "button", size: "compact-sm", variant: "default", onClick: () => {
                h.current = v[s]?.key ?? null, a(s + Ch);
              }, children: u("export.reviewMore", { count: le(v.length - b.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const s1 = 4294967295, a1 = 65535, i1 = 33, Wd = 30, Ud = 46, l1 = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function c1(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = l1[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function d1(e) {
  return e.reduce(
    (t, n) => t + Wd + Ud + 2 * n.name.length + n.data.size,
    22
  );
}
async function u1(e) {
  if (d1(e) > s1 || e.length > a1)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = c1(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, i1, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, p = new DataView(new ArrayBuffer(Wd));
    p.setUint32(0, 67324752, !0), d(p, 4), t.push(p.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(Ud));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, o, !0), n.push(f.buffer, i), o += Wd + i.length + a.data.size, r += Ud + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const f1 = 0.5;
function qs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? f1 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function p1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function bi(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function h1(e) {
  return e < 1024 ? u("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ws(e) {
  return $y.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function ud(e) {
  return e instanceof ke ? Sc(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Yt(e) {
  return le(NE(e));
}
function m1(e) {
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
  const o = n.indexOf(e.target);
  if (o < 0) return;
  e.preventDefault();
  const r = n[(o + t + n.length) % n.length];
  r.focus(), r.click();
}
const Eh = 3;
function g1({ layout: e, page: t, note: n }) {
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
function v1({ host: e, controller: t }) {
  const [n, o] = g.useState("png"), [r, s] = g.useState(mh), [a, i] = g.useState(mi), [c, d] = g.useState(!1), [p, f] = g.useState("auto"), [h, m] = g.useState({ status: "loading" }), [v, b] = g.useState(null), [x, w] = g.useState(/* @__PURE__ */ new Set()), [S, j] = g.useState(""), [k, E] = g.useState(null), [M, A] = g.useState(zi), [P, $] = g.useState(Fi), [R, B] = g.useState("assemblash-export"), [z, _] = g.useState(null), [O, q] = g.useState([]), [F, I] = g.useState(0), [N, T] = g.useState(null), [D, H] = g.useState(!1), [L, V] = g.useState(!1), [W, Q] = g.useState(null), [ee, ue] = g.useState(null), [pe, Le] = g.useState(null);
  Ae();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), he = g.useRef(0), [Ce, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(ee), Oe = g.useRef(null);
  Oe.current ??= new Fy(() => ot.current());
  const ge = e.document(), xe = n === "pdf", Ke = n === "svg" || xe && M === "vector", Ve = id.find((U) => U.id === r) ?? id[0], ie = h.status === "ready" ? h.list : null, zt = ie !== null && ie.pages.length > 1, Te = $E(p, xe, ee !== null), It = Te === "set" && ee !== null;
  ie && (fe.current = ie), Ie.current = ee;
  const Fn = zt || ie !== null && (p === "selected" || p === "all"), Nt = ie !== null && v === null, mn = Nt && Te === "this", Re = It || !ie ? null : mn ? [] : OE(ie.pages, Te === "set" ? "all" : Te, v, x), Ye = Re?.[0] ?? (ge ? { width: ge.canvas.width, height: ge.canvas.height } : null), tn = Ye ? { canvas: { width: Ye.width, height: Ye.height } } : null, vt = Re !== null && FE(Re), nn = Re ? Re.some((U) => U.bleed) || !zt && ge !== null && vh(ge) : ge !== null && vh(ge), er = !xe && Re !== null && Re.length > 1, tr = xe && tn ? ad(tn, P) : null, Dr = (U) => ie?.pages.find((Se) => Se.id === U)?.number, No = Dr(v), Xe = Dr(ge?.id), yt = Te === "this" && No && Xe && No !== Xe ? u("export.pagesNotOnScreen", { page: le(No), shown: le(Xe) }) : null, Kt = Fn && Te === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, zr = h.status !== "ready" || Kt !== null || Re !== null && Re.length === 0 || It && ee.projects === null;
  function oe(U) {
    const Se = Re?.length ? Re : Ye ? [Ye] : [];
    return Ke ? 1 : jh(Se, U);
  }
  function ye() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, Le(null), T(null), _(null), q([]), I(0);
  }
  function Je() {
    X.current += 1, H(!1), ye();
  }
  async function eo(U) {
    return U === void 0 ? null : qm(U).then((Se) => Se.pages.map((Me) => Me.project), () => []);
  }
  async function bt(U, Se, Me) {
    he.current += 1;
    const Ge = he.current, Ft = fe.current, wt = Ie.current;
    m({ status: "loading", again: Me !== "opening" }), ne(!1);
    try {
      const [rt, Gt] = await Promise.all([Td(U), eo(wt?.set)]);
      if (Ge !== he.current) return;
      const _t = yh(rt), _n = wh(Me, Te, Ft?.pages ?? null, Se, _t?.pages ?? []);
      if (_n === "ask" || Me === "refusal" && It && wt?.projects && Gt && !xh(wt.projects, Gt)) {
        m({ status: "ready", list: Ft }), ne(!0);
        return;
      }
      b(_n.current), w(_n.selected), j(vi(bh(_t?.pages ?? [], _n.selected))), E(null), wt && Gt && ue({ ...wt, projects: Gt, count: Gt.length || wt.count }), m({ status: "ready", list: _t });
    } catch (rt) {
      Ge === he.current && m({ status: "failed", text: ud(rt), next: Me === "opening" ? "person" : Me });
    }
  }
  const pt = g.useRef(async () => {
  }), nt = g.useRef(() => {
  }), ot = g.useRef(async () => {
  });
  ot.current = async () => {
    const U = ae.current, Se = he.current;
    if (U === null) return;
    const Me = Ie.current, [Ge, Ft] = await Promise.all([Td(U).then(yh, () => null), eo(Me?.set)]), wt = fe.current;
    if (Se !== he.current || !wt) return;
    if (!Ge) {
      nt.current();
      return;
    }
    const rt = wh("quiet", Te, wt.pages, { current: v, selected: x }, Ge.pages) !== "ask" && !(It && Me?.projects && Ft && !xh(Me.projects, Ft));
    rt && m({ status: "ready", list: Ge }), ne(!rt), rt && await pt.current();
  };
  function ht() {
    W && (Je(), bt(W, { current: v, selected: x }, "person"), window.document.getElementById("export-confirm")?.focus());
  }
  function Pt(U) {
    U !== Te && (Je(), f(U), U === "selected" && ie && x.size === 0 && v && Cn(/* @__PURE__ */ new Set([v])));
  }
  function Cn(U) {
    w(U), j(ie ? vi(bh(ie.pages, U)) : ""), E(null);
  }
  function Po(U, Se) {
    Je();
    const Me = new Set(x);
    Se ? Me.add(U) : Me.delete(U), Cn(Me);
  }
  function Vs(U) {
    if (Je(), j(U), !ie) return;
    const Se = LE(U, ie.pages.length);
    E(Se.ok ? null : Se.problem), Se.ok ? w(new Set(Se.numbers.map((Me) => ie.pages[Me - 1].id))) : Se.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function wx() {
    if (!Ye || !tn) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (It && ee)
      return M === "vector" ? u("export.pageSetVectorSummary", { count: le(ee.count), set: ee.set }) : u("export.pageSetSummary", { count: le(ee.count), set: ee.set });
    if (mn) return u("export.pageRemoved");
    if (Kt || Re && Re.length === 0) return u("export.noPages");
    if (er && Re) {
      const _t = _E(bi(R), Re, Oy(n)), _n = _t.length > Eh ? `${_t.slice(0, Eh - 1).join(", ")} … ${_t.at(-1)}` : _t.join(", ");
      return `${Fe("export.batchSummary", _t.length, { format: Ws(n), pages: vi(Re.map((Wc) => Wc.number)) })} ${_n}`;
    }
    const U = yi(Ye, oe(Ve.longEdge)), Se = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${Se} · ${u("export.svgSummary")}`;
    if (!xe) return `${Se} · ${u("export.imageSummary", { format: Ws(n) })}`;
    const Me = ad(tn, P), Ge = Yt(Me.pageWidthMm), Ft = Yt(Me.pageHeightMm), wt = M === "vector" ? u("export.vectorPdfSummary", { width: Ge, height: Ft }) : u("export.rasterPdfSummary", { pixels: Se, width: Ge, height: Ft }), rt = Re ?? null;
    return rt ? `${zt ? Fe("export.pdfPagesNumbered", rt.length, { pages: vi(rt.map((_t) => _t.number)) }) : Fe("export.pdfPages", rt.length)} · ${wt}` : wt;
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
      J.current = null, B(Ge?.name ?? bi(Se.name ?? Me)), o(Ge?.format ?? "png"), s(Ge?.resolution ?? mh), i(Ge?.quality ?? mi), d(Ge?.print ?? !1), f(Ge?.scope ?? "auto"), A(Ge?.pdfMode ?? zi), $(Ge?.pageSize ?? Fi), Q(Me);
      const Ft = e.pageSet();
      fe.current = null, Ie.current = Ft && { ...Ft, projects: null }, ue(Ie.current);
      const { choice: wt, reason: rt } = zE(Se.id, Ge);
      b(wt.current), w(wt.selected), ae.current = Me, Oe.current.cancel(), on.reset(Ge !== null), K(!1), V(!0), bt(Me, wt, rt);
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function yp(U) {
    U !== n && (Je(), o(U), U === "pdf" && s("original"));
  }
  function bp(U) {
    const Se = bi(R), Me = {
      ...RE({
        format: n,
        quality: a,
        pageSet: It && ee ? ee.set : null,
        pdfMode: M,
        pageSize: P
      }),
      ...It && ee?.projects ? { expectedPages: [...ee.projects] } : {},
      ...xe && c && nn ? { print: !0 } : {},
      ...ie && Re ? BE(ie, Re, xe) : {}
    };
    return n === "svg" && (Me.format = "svg"), {
      scale: oe(Ve.longEdge),
      name: er && Re ? Dy(Se, Re) : Se,
      options: Me
    };
  }
  async function xx(U) {
    if (U.preventDefault(), D || zr || !U.currentTarget.reportValidity()) return;
    const Se = e.document();
    if (!W || !Se || !Ye) return;
    if (e.project() !== W) {
      Fr();
      return;
    }
    const { scale: Me, name: Ge, options: Ft } = bp(), wt = yi(Ye, Me), rt = Ws(n);
    B(bi(R));
    const Gt = n === "svg" && !ie?.named, _t = Re?.[0]?.id ?? Xo(W), _n = IE(n, W, Se, Ge, !Gt, _t);
    Je();
    const Wc = X.current, _r = () => Wc !== X.current;
    H(!0), await e.guard(u("export.openButton"), async () => {
      if (!_r())
        try {
          const Ze = Gt ? { path: "", ...wt, bytes: 0 } : await Gx(W, Ge, Me, Ft), nr = Ze.files && Ze.files.length > 1 ? Ze.files : null, ci = nr ? nr.length : xe && Ze.pages !== void 0 ? Ze.pages : null;
          if (ci !== null ? e.say(Fe("export.exportedCount", ci, { format: rt })) : Gt || e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: rt })), _r()) return;
          let di, xp = _n.filename;
          if (nr) {
            const En = [];
            for (const Hs of nr) {
              const ui = Hs.path.slice(Hs.path.lastIndexOf("/") + 1), jp = ui.lastIndexOf(".");
              if (En.push({ name: ui, data: await tl(el(W, ui.slice(0, jp), ui.slice(jp + 1)), Hs) }), _r()) return;
            }
            di = await u1(En), xp = `${Ge}.zip`;
          } else
            di = Gt ? await Vl(_n.url) : await tl(_n.url, Ze);
          const { expectedPages: uI, ...Cx } = Ft, Ex = Gt ? await Hm(W, Me, _t ? { ...Cx, pageIds: [_t] } : Ft).then((En) => En?.pages.flatMap((Hs) => Hs.warnings) ?? [], () => []) : Ze.warnings ?? [];
          if (_r()) return;
          se.current = URL.createObjectURL(di), Le({ url: se.current, filename: xp }), q(TE(Ze.warnings).map((En) => (
            // Only a page set has pages of more than one project.
            It || En.project !== W ? En : { ...En, project: null }
          ))), I(Ex.filter((En) => En.code !== "pdfVectorFallback" && En.code !== "lockReclaimed").length);
          const Uc = h1(Gt || nr ? di.size : Ze.bytes);
          T(nr ? Fe("export.readyFiles", nr.length, { format: rt, size: Uc }) : ci !== null ? Fe("export.readyCount", ci, { format: rt, size: Uc }) : `${le(Ze.width)} × ${le(Ze.height)} ${u("export.ready", { format: rt, size: Uc })}`), Gt && e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: rt }));
        } catch (Ze) {
          throw _r() || (_({ code: Ze instanceof ke ? Ze.code : "unexpected", text: ud(Ze) }), Ze instanceof ke && (Ze.code === "pageListChanged" || Ze.code === "noSuchPage") && await bt(W, { current: v, selected: x }, "refusal")), Ze;
        }
    }), _r() || H(!1);
  }
  const wp = It && ee ? ee.count : Re?.length ?? 1, jx = D ? wp > 1 ? u("export.renderingPages", { count: le(wp) }) : u("export.renderingSize", (() => {
    const U = Ye ? yi(Ye, oe(Ve.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? wx(), Hc = Fn && ie ? [
    { id: "this", icon: "ph-file", label: Nt ? u("export.pagesCurrentRemoved") : u("export.pagesCurrent", { page: le(ie.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: u(Nt ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...Nt && ie ? [{ id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }] : []
  ];
  xe && ee && Hc.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: le(ee.count), set: ee.set }) });
  const li = L && W && ge && !zr && !Ce ? bp() : null, qc = li && W ? { project: W, ...li, key: GE(W, li.scale, li.options) } : null, Sx = Ce ? u("export.pagesChanged") : mn ? u("export.pageRemoved") : Kt && ie ? zy(Kt, ie.pages.length) : Re?.length === 0 ? u("export.noPages") : null, on = o1({
    request: qc,
    project: W,
    list: ie,
    settled: e.settled,
    explain: ud,
    readList: () => Oe.current.now()
  });
  pt.current = on.recheckFonts, nt.current = on.unread;
  const Fr = () => {
    he.current += 1, ae.current = null, J.current = null, Oe.current.cancel(), on.reset(!1), V(!1), Je();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && Fr();
  }, t.changed = (U, Se = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && Oe.current.hint(), on.changed(U, Se));
  };
  function kx(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const Se = { project: W, format: n, resolution: r, quality: a, print: c, scope: p, where: Te, current: v, selected: x, pdfMode: M, pageSize: P, name: R };
    K(!0), Fr(), J.current = Se, e.show({
      project: W,
      pageId: U.page.pageId,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": L ? "open" : "closed", opened: L, onClose: Fr, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    xx(U);
  }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: Fr, children: "×" })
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
            disabled: D,
            variant: "light",
            onClick: () => {
              yp(U), s(Se), i(mi), d(!1), p === "set" && f("auto"), A(zi), $(Fi), Je();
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
      /* @__PURE__ */ l.jsx(uo, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Us, children: $y.map((U) => /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: qs(n === U.id), onClick: () => yp(U.id), children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: u(U.detail) })
      ] }) }, U.id)) })
    ] }),
    L && h.status === "failed" && W ? /* @__PURE__ */ l.jsx(HE, { text: h.text, retry: () => {
      Je(), bt(W, { current: v, selected: x }, h.next);
    } }) : null,
    L && W && Hc.length > 1 ? /* @__PURE__ */ l.jsx(
      qE,
      {
        project: W,
        pages: ie?.pages ?? [],
        options: Hc,
        scope: Fn || Nt || Te === "set" ? Te : "this",
        selected: x,
        range: S,
        problem: Kt,
        note: yt,
        choiceStyle: qs,
        onKeyDown: Us,
        onScope: Pt,
        onToggle: Po,
        onRange: Vs
      }
    ) : null,
    L && Ce ? /* @__PURE__ */ l.jsx(Xt, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(te, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: D, onClick: ht, children: u("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(uo, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Us, children: kE.map((U) => /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": M === U.id, withBorder: !0, p: "xs", style: qs(M === U.id), onClick: () => {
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
      /* @__PURE__ */ l.jsx(uo, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Us, children: CE.map((U) => {
        const Se = tn ? ad(tn, U.id) : null;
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
      tr && Ye ? /* @__PURE__ */ l.jsx(
        g1,
        {
          layout: tr,
          page: Ye,
          note: vt && Re ? u("export.pagesMixed", { page: le(Re[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(me, { id: "export-resolution-row", "aria-disabled": Ke, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": Ke, grow: !0, onKeyDown: Us, children: id.map((U) => {
        const Se = Ye ? yi(Ye, jh(Re?.length ? Re : [Ye], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-resolution": U.id, disabled: Ke, role: "radio", "aria-checked": r === U.id && !Ke, withBorder: !0, p: "xs", style: qs(r === U.id && !Ke, Ke), onClick: () => {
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
      Je(), i(typeof U == "number" ? U : Number(U) || mi);
    } }) : null,
    n === "pdf" && nn ? /* @__PURE__ */ l.jsx(zn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (U) => {
      Je(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(tt, { id: "export-name", label: u("export.fileName"), value: R, onChange: (U) => {
      Je(), B(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    O.length > 0 && !on.current ? /* @__PURE__ */ l.jsx(Xt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
      backgroundColor: "var(--color-surface-subtle)",
      color: "var(--color-ink)",
      borderColor: "var(--color-line)",
      borderLeft: "3px solid var(--color-accent)"
    }, children: /* @__PURE__ */ l.jsxs(me, { gap: 6, children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
        /* @__PURE__ */ l.jsx("i", { className: "ph ph-warning", "aria-hidden": "true", style: { color: "var(--color-accent)" } }),
        /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: Fe("export.vectorFallbackHeading", O.length) })
      ] }),
      /* @__PURE__ */ l.jsx("ul", { style: { margin: 0, paddingLeft: "1.25rem", fontSize: "var(--text-sm)" }, children: O.map((U, Se) => /* @__PURE__ */ l.jsx(
        "li",
        {
          "data-warning-code": "pdfVectorFallback",
          "data-warning-page": U.page ?? "",
          "data-warning-layer": U.layerId ?? "",
          "data-warning-project": U.project ?? "",
          children: m1(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${Se}`
      )) })
    ] }) }) : null,
    F > 0 && !on.current ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Fe("export.otherWarnings", F) }) : null,
    on.on && W ? /* @__PURE__ */ l.jsx(r1, { review: on, project: W, set: It, missing: Sx, onShow: kx }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: jx }),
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
            "aria-disabled": qc === null || on.checking,
            "data-disabled": qc === null && h.status !== "loading" || void 0,
            "aria-busy": on.checking,
            onClick: () => {
              if (!Ce) return on.press();
              const U = window.document.getElementById("export-pages-show");
              U?.scrollIntoView({ block: "center" }), U?.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ l.jsx("i", { className: "ph ph-list-checks", "aria-hidden": "true" }),
              " ",
              u(on.on ? "export.reviewAgain" : "export.review")
            ]
          }
        ),
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: Fr, children: u("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": D,
            "aria-disabled": D || zr,
            disabled: zr && !(h.status === "loading" && h.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${D ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              D ? u("export.rendering") : u("export.confirm", { format: Ws(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function y1(e) {
  const t = p1("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(v1, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (o) => n.close?.(o),
    changed: (o, r) => n.changed?.(o, r)
  };
}
function Nh(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Mf(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function kc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Mf), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function b1(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function _y(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function fd(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function w1(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Nh(o, r, -t), p = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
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
    s.ratio ? x = w = fd(x) : ($ && (x = fd(x)), R && (w = fd(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const S = e.width * x, j = e.height * w, k = Nh(
    s.centre ? 0 : i * (S - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + k.x - S / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: S,
    height: j
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - S) / 2 : i > 0 ? e.x : e.x + e.width - S, E.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(E).every(Number.isFinite) || S <= 0 || j <= 0) return null;
  const M = E.width / e.width, A = E.height / e.height;
  return a.some((P) => {
    const $ = P.width * M, R = P.height * A;
    return !Number.isFinite($) || !Number.isFinite(R) || $ < Math.min(1, P.width) || R < Math.min(1, P.height);
  }) ? null : E;
}
function x1(e, t) {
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
function j1(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, p = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = r * a * c - s * i * d, E = s * a * c + r * i * d, M = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, p + (M ? 0 : c) - k, f + (M ? 0 : d) - E];
    return A.every(Number.isFinite) ? A : null;
  }
  const h = n.width / t.width, m = n.height / t.height, v = r * r * h + s * s * m, b = r * s * (h - m), x = s * s * h + r * r * m, w = t.x + t.width / 2, S = t.y + t.height / 2, j = [v, b, b, x, n.x + n.width / 2 - v * w - b * S, n.y + n.height / 2 - b * w - x * S];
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
function S1(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, p = new AbortController(), f = { signal: p.signal };
    let h;
    const m = () => {
      p.abort(), h?.remove(), r = null;
    };
    r = m;
    const v = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, b = (x) => {
      const w = Math.min(c.right, Math.max(c.left, x.clientX)), S = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, S),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, S)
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
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const w = b(x), S = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(S, a.shiftKey);
    }, f), window.addEventListener("pointercancel", m, f), window.addEventListener("blur", m, f), window.addEventListener("wheel", m, { ...f, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...f, capture: !0 });
  }), () => r?.();
}
const pd = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function k1({ commands: e, protectedLayer: t, presses: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    "div",
    {
      role: "group",
      "aria-label": u("editor.selectionTools"),
      className: "selection-tools float-surface",
      onPointerDown: (o) => n.down(o.nativeEvent),
      onKeyDown: (o) => n.down(o.nativeEvent),
      children: e.map((o) => {
        const r = t && (o.key === "context.lock" || o.key === "context.unlock"), s = u(r ? "layers.protectedMark" : o.key);
        return /* @__PURE__ */ l.jsx(Rr, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          An,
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
function C1(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const p = t.getBoundingClientRect(), f = n(), h = p.left + f.left, m = p.left + t.clientWidth - f.right, v = p.top + f.top, b = p.top + t.clientHeight - f.bottom, { width: x, height: w } = d.getBoundingClientRect(), S = c.top - w - 46, j = c.bottom + 14, k = S >= v ? S : j;
    if (c.right <= h || c.left >= m || c.bottom <= v || c.top >= b || x > m - h || k + w > b) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(h, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(E - p.left)}px`, e.style.top = `${Math.round(k - p.top)}px`;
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
      const p = c.filter((f) => f.kind === "item" && pd.includes(f.key));
      p.sort((f, h) => pd.indexOf(f.key) - pd.indexOf(h.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(k1, { commands: p, protectedLayer: d, presses: o })), a();
    }
  };
}
function E1(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  let r = null;
  const s = (m) => {
    r = m, requestAnimationFrame(() => {
      r = null;
    });
  }, a = () => [...o.values()].some((m) => m.held), i = (m) => {
    const v = a();
    m(), v && !a() && n();
  }, c = (m) => i(() => o.delete(m)), d = () => i(() => {
    for (const [m, v] of o) v.up && o.delete(m);
  }), p = (m, v, b) => {
    v.up = !0, b || requestAnimationFrame(() => {
      o.get(m) === v && c(m);
    });
  }, f = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, h = (m, v) => {
    o.set(m, { button: v, command: t(v), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (m) => {
    r = null, d(), c(m.pointerId);
  }, !0), window.addEventListener("pointerup", (m) => {
    const v = o.get(m.pointerId);
    v && (v.button.contains(document.elementFromPoint(m.clientX, m.clientY)) ? p(m.pointerId, v, m.pointerType !== "mouse") : c(m.pointerId));
  }, !0), window.addEventListener("pointercancel", (m) => c(m.pointerId), !0), window.addEventListener("pointermove", (m) => {
    m.pointerType === "mouse" && m.buttons === 0 && c(m.pointerId);
  }, !0), window.addEventListener("keydown", (m) => {
    const v = f(m);
    r = null, !m.repeat && (d(), v && c(v));
  }, !0), window.addEventListener("keyup", (m) => {
    const v = f(m);
    if (v === "Enter" && c(v), v !== "Space") return;
    const b = e(m.target), x = o.get(v);
    b ? s(v) : r = null, x && x.button === b ? p(v, x, !1) : c(v);
  }, !0), window.addEventListener("blur", () => i(() => {
    for (const m of o.values()) m.held = !1;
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
      const b = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = b === null && m.detail > 0 ? [...o].filter(([j, k]) => typeof j == "number" && k.button === v).at(-1)?.[0] : void 0, w = b ?? x ?? r;
      if (r = null, w === null) {
        t(v)?.run();
        return;
      }
      const S = o.get(w);
      if (S)
        try {
          S.button === v && S.command?.run();
        } finally {
          c(w);
        }
    },
    held: a,
    commands: () => [...o.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const N1 = 0.1, P1 = 8, T1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], R1 = 2048, I1 = 4096, M1 = 32;
function fl(e) {
  return Number.isFinite(e) ? Math.min(P1, Math.max(N1, e)) : 1;
}
function Vy(e, t, n = R1) {
  const o = Math.max(e.width, e.height), r = T1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function Hy(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function qy(e, t, n) {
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
function Wy(e, t, n, o = 0, r = I1) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, M1));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (b, x, w) => {
    const S = Math.floor(w * s + 1e-9);
    if (S < 1) return null;
    const j = Math.min(S, Math.max(0, Math.floor(b * s + 1e-9))), k = Math.min(S, Math.max(0, Math.ceil((b + x) * s - 1e-9)));
    if (k <= j) return null;
    const E = Math.max(0, Math.floor((r - (k - j)) / 2)), M = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, j - M), to: Math.min(S, k + M) };
  }, p = d(t.x, t.width, e.width), f = d(t.y, t.height, e.height);
  if (!p || !f) return null;
  const h = (b, x, w) => {
    const S = b / s;
    let j = (x - b) / s;
    for (let k = 0; k < 8 && S + j > w; k += 1) j *= 1 - 2 ** -52;
    return S + j > w && (j = Math.max(0, w - S) * (1 - 2 ** -40)), { start: S, length: j };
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
function Uy(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Af(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function Ky(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, p, f, h) => {
    const m = Math.max(0, p - f - h), v = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), b = d + f;
    return { before: Math.max(0, s(b + v) - b), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function A1(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const p = s + c;
    return { min: Math.min(p, s + a - d - i), max: p };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function L1(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function $1(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Ph(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const O1 = "Aa Bb 0123", Hr = /* @__PURE__ */ new Map(), Kd = /* @__PURE__ */ new WeakMap(), Gd = /* @__PURE__ */ new WeakSet();
function D1(e) {
  let t = Hr.get(e);
  if (!t && (t = Vl(e).catch((n) => {
    throw Hr.delete(e), n;
  }), Hr.set(e, t), Hr.size > 64)) {
    const n = Hr.keys().next().value;
    n && Hr.delete(n);
  }
  return t;
}
function Yd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Kd.get(t);
    n && URL.revokeObjectURL(n), Kd.delete(t), Gd.add(t), t.removeAttribute("src");
  }
}
function z1(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), D1(t).then((a) => {
    if (!r.isConnected || Gd.has(r)) return;
    const i = URL.createObjectURL(a);
    Kd.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || Gd.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function F1(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Gy(e, t, n = O1) {
  z1(e, Rd(t, n), "fonts.previewUnavailable");
}
function Yy(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let _1 = 0;
function B1({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Xy, { host: e, actions: s, onCommit: r }) });
}
let V1 = 0;
function H1(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function q1({
  family: e,
  face: t,
  active: n,
  selected: o,
  id: r,
  onMouseDown: s
}) {
  const a = g.useRef(null);
  return g.useLayoutEffect(() => {
    const i = a.current;
    if (i)
      return t && Gy(i, t), () => Yd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs($e.Option, { value: e, active: n, selected: o, children: [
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
  const [o, r] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, p] = g.useState(-1), f = g.useRef(null), h = g.useRef(""), m = g.useMemo(() => `font-selector-options-${++V1}`, []), v = hf({
    loop: !0,
    onDropdownClose: () => p(-1)
  }), b = e.store(), x = o.trim().toLowerCase(), w = x ? b.families.filter((P) => P.toLowerCase().includes(x)) : b.families, S = g.useCallback(() => {
    v.closeDropdown(), p(-1);
  }, [v]), j = g.useCallback((P) => {
    h.current = P, r(P), a(!1), S(), f.current?.blur(), t(P);
  }, [S, t]), k = g.useCallback(() => {
    S();
    const P = f.current?.value.trim() ?? "";
    if (!P || P.toLowerCase() === h.current.toLowerCase()) return;
    const $ = H1(P, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, r($), a(!1), t($);
  }, [S, e, t]), E = g.useCallback(() => {
    r(f.current?.value ?? ""), a(!1), p(-1), v.openDropdown();
  }, [v]), M = g.useCallback((P) => {
    f.current = P, P && (P.onfocus = () => Un.flushSync(() => E()), P.onblur = k, P.oninput = () => {
      Un.flushSync(() => {
        r(P.value), a(!1), p(-1), v.openDropdown();
      });
    }, P.onkeydown = ($) => Un.flushSync(() => A($)));
  }, [n, k, E, A]);
  n.setFamily = (P) => {
    h.current = P, r(P), a(!1);
  }, n.setDisabled = (P) => {
    c(P), P && S();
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
    P.key === "Escape" && v.dropdownOpened && (P.preventDefault(), P.stopPropagation(), S());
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
        onDismiss: () => S(),
        children: [
          /* @__PURE__ */ l.jsx($e.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            tt,
            {
              ref: M,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (P) => {
                r(P.currentTarget.value), a(!1), p(-1), v.openDropdown();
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
                      q1,
                      {
                        id: `${m}-${$}`,
                        family: P,
                        face: F1(R),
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
function W1(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Be(
    `font-selector-${++_1}`,
    n,
    /* @__PURE__ */ l.jsx(Xy, { host: e, onCommit: t, actions: o })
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
const Th = "Aa Bb 0123";
function Ks(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = qo();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Rh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const qr = /* @__PURE__ */ new Map();
function U1(e) {
  let t = qr.get(e);
  if (!t && (t = Vl(e).catch((n) => {
    throw qr.delete(e), n;
  }), qr.set(e, t), qr.size > 64)) {
    const n = qr.keys().next().value;
    n && qr.delete(n);
  }
  return t;
}
function Ih({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), U1(e).then((d) => {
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
    /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", hidden: !s, children: u(t) })
  ] });
}
function K1({ host: e, controller: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState([]), [a, i] = g.useState(Th), [c, d] = g.useState(Th), [p, f] = g.useState([]), [h, m] = g.useState(null), [v, b] = g.useState(null), [x, w] = g.useState(!1), [S, j] = g.useState(""), [k, E] = g.useState(!1), [M, A] = g.useState(0), [P, $] = g.useState(null), R = Ae(), [B, z] = g.useState(!1), _ = g.useRef(n), O = g.useRef(null), q = g.useRef(null), F = g.useRef(void 0);
  _.current = n;
  const I = g.useCallback((X, ae) => {
    _.current = X, o(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await Yx();
    I([...X.families], [...X.faces]);
  }, [I]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => O.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const T = g.useRef(null), D = g.useCallback(() => (T.current ??= Wm().then((X) => (m(X), X)).catch((X) => {
    throw T.current = null, X;
  }), T.current), []);
  g.useEffect(() => {
    D().catch(() => m(null));
  }, [D]);
  const H = g.useCallback(async () => {
    try {
      const X = await D(), ae = X.packs.default ?? [], he = X.families.filter((Ce) => ae.includes(Ce.family)).reduce((Ce, ne) => Ce + ne.bytes, 0);
      j(ae.length ? u("fonts.defaultPackDescription", { names: Ks(ae), bytes: Rh(he) }) : u("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof ke ? u("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : u("fonts.packDescribeError")), E(!0);
    }
  }, [D]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return Xx().then((ae) => {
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
        const X = await Np("default");
        await N(), await L(), e.say(u("fonts.installedFamilies", { names: Ks(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, L, N]), W = x || h !== null && (h.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    Jx({
      description: S,
      error: k,
      disabled: W,
      installing: x,
      install: V
    });
  }, [S, k, W, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(u("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await Np(X), await N(), await L(), e.say(u("fonts.installedNamedPack", { pack: X }));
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
          const K = await Qx(Y);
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
      const ae = await Zx(X);
      f([Fe("fonts.removedFiles", ae.removed, { family: X })]), await N(), await L(), e.say(u("fonts.removedFromStore", { family: X }));
    });
  }, pe = (X) => {
    d(X), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ae = X.trim();
      !ae || [...ae].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || i(ae);
    }, 180);
  }, Le = h ? ["text", "display", "mono", ...Object.keys(h.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], se = n.length === 0;
  return /* @__PURE__ */ l.jsxs(me, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(re, { id: "font-empty", "data-testid": "font-empty", hidden: !se, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", children: u("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(G, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: u("fonts.defaultPackCopy") }),
      /* @__PURE__ */ l.jsx(
        te,
        {
          id: "install-default",
          "data-testid": "install-default",
          ref: O,
          disabled: W,
          onClick: () => {
            V();
          },
          children: /* @__PURE__ */ l.jsxs(me, { gap: 2, children: [
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? u("fonts.installingDefault") : u("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(G, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: S })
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
      const ae = r.filter((ne) => ne.family === X), he = ae.map(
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
          Ih,
          {
            url: Rd(Ce, a),
            unavailable: "fonts.previewUnavailable",
            generation: M + R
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
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: he.length ? u("fonts.namedPackDownload", { names: Ks(ae), bytes: Rh(Ce) }) : u("fonts.namedPackInstalled", { names: Ks(ae) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = r.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? r.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? Rd(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        Ih,
                        {
                          url: J,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: M + R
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
function G1(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(K1, { host: e, controller: n })), n;
}
class Y1 {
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
const Jy = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Zy = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Qy = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, eb = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, X1 = [
  { id: "square", label: "home.instagram", preset: Jy },
  { id: "slide", label: "home.slide", preset: Zy },
  { id: "a4", label: "home.a4", preset: Qy },
  { id: "poster", label: "home.poster", preset: eb },
  { id: "custom", label: "home.custom", preset: null }
], Mh = [
  Jy,
  Zy,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Qy,
  eb
];
function J1({
  host: e,
  controller: t
}) {
  const [n, o] = g.useState(!1), [r, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [p, f] = g.useState("#ffffff"), [h, m] = g.useState("1080x1080"), [v, b] = g.useState(!1);
  Ae(), g.useEffect(() => (t.current = (w = Mh[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), f("#ffffff"), m(w?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const S = r.trim(), j = Number(a), k = Number(c);
    if (!(!S || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || v)) {
      b(!0);
      try {
        await e.create(S, j, k, p) && o(!1);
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
      onClose: () => o(!1),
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
            value: r,
            onChange: (w) => s(w.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ l.jsx(uo, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Mh.map((w) => /* @__PURE__ */ l.jsx(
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
            qa,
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
          /* @__PURE__ */ l.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "create-project-confirm", type: "submit", loading: v, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function Z1(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(J1, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const ma = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Ah = {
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
function Lf({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Ah, t) ? u(Ah[t]) : u("activity.changed");
}
function Q1(e) {
  const t = Lf({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== tb ? `${t}: ${e.label}` : t;
}
function eN({ actor: e }) {
  if (e.kind === "human" && e.detail === tb) return u("steps.studio");
  const t = e.kind === "human" ? u("steps.person") : $f(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const tb = "reference UI";
function $f(e) {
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
function tN() {
  Ae();
  const e = Um("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Fe("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      ma(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function nb(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const nN = g.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = $f(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, p = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = p && u("activity.focus", { layer: p });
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
          d && Number.isFinite(d.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: d.toISOString(), title: o.full.format(d), children: o.short.format(d) })
        ] }),
        n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-project", title: t.project, children: t.projectName || t.project }),
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Lf(t) }),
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
            leftSection: ma("crosshair"),
            onClick: () => {
              r?.(), Pp().focus(t);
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
              leftSection: ma("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Pp().undo(t);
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
function ob({ scope: e, onAction: t }) {
  Ae();
  const n = Um(e), o = qo(), r = g.useMemo(() => nb(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(tN, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      ma("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      nN,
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
function oN() {
  Ae();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ma("pulse"),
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
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(ob, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function rN({ controller: e }) {
  const [t, n] = g.useState(null), [o, r] = g.useState(!1);
  Ae();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), p = g.useCallback(() => {
    r(!1), n(null), a("");
  }, []), f = g.useCallback((m) => {
    m.preventDefault();
    const v = i.current;
    if (!v?.reportValidity()) return;
    const b = v.value.trim();
    if (!b) return;
    const x = t?.submit;
    p(), x?.(b);
  }, [p, t]), h = g.useCallback((m) => {
    n(m), a(""), r(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ft,
    {
      id: "name-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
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
          get: () => o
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
function sN() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(rN, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let rb = null;
const Xd = /* @__PURE__ */ new Set();
function Jd(e) {
  rb = e;
  for (const t of Xd) t();
}
function aN(e) {
  return Xd.add(e), () => {
    Xd.delete(e);
  };
}
function sb() {
  return g.useSyncExternalStore(aN, () => rb);
}
function pl(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: le(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: le(Tp) });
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
      return u("layouts.noRoom", { count: le(e.count), limit: le(Tp) });
  }
}
const hd = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function iN({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = $j(e.position), [i, c] = g.useState(a), [d, p] = g.useState(null), f = g.useRef(!1), h = (v, b) => {
    if (f.current) return;
    if (v === a) return p(null);
    const x = wg(v);
    if (x === e.position)
      return c(a), p(null);
    const w = x === null ? u("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (b) return p(w);
      c(a), p(null), w && r(w);
      return;
    }
    f.current = !0, b && s({ ...e, position: x });
  }, m = u("guides.position", { axis: hd(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: hd(e.axis) }),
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
        "aria-label": u("guides.removeOne", { axis: hd(e.axis), position: le(e.position) }),
        onClick: () => {
          f.current = !0;
          const v = o({ kind: "remove", guide: e });
          v ? (f.current = !1, p(v)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function lN({ edit: e }) {
  const [t, n] = g.useState("vertical"), [o, r] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = wg(o), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Ko,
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
        "data-untouched": o === "" ? "" : void 0,
        value: o,
        error: s,
        onChange: (i) => {
          r(i.currentTarget.value), a(null);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(te, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: u("guides.add") })
  ] });
}
function cN({ edit: e, refused: t, layout: n }) {
  Ae();
  const o = sb(), { rulers: r } = g.useSyncExternalStore(Km, Er), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const h = a.current;
    if (!h || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in h ? m.find((x) => x.dataset.guide === h.row) : m[Math.min(h.index, m.length - 1)])?.querySelector("row" in h ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !o) return null;
  const { canvas: i } = o, c = $a(i), d = /* @__PURE__ */ new Map(), p = [...c].sort((h, m) => h.axis === m.axis ? h.position - m.position : h.axis === "vertical" ? -1 : 1).map((h) => {
    const m = `${h.axis}:${h.position}`, v = d.get(m) ?? 0;
    return d.set(m, v + 1), { guide: h, name: `${m}:${v}` };
  }), f = Gm(i);
  return /* @__PURE__ */ l.jsxs(me, { ref: s, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("guides.hint") }),
    !r && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => Hl("rulers"),
        children: u("view.rulers")
      }
    ),
    f ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(lN, { edit: e }, qo()),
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
      iN,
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
      `${qo()}:${m}`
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
  ] }, o.page);
}
function dN(e, t, n, o) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(cN, { edit: t, refused: n, layout: o }));
}
const Lh = 1e3;
function uN(e) {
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
  }, p = (f) => {
    let h;
    for (const m of t.values())
      m.ended !== null && f - m.ended <= Lh && (!h || m.ended >= h.ended) && (h = m);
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
      const h = d(f), m = f.pointerId ?? -1, v = f.code || f.key || "";
      switch (f.type) {
        case "pointerdown":
          a = null;
          for (const [b, x] of t)
            (x.ended === null && f.isPrimary === !0 && x.pointerType === f.pointerType || x.ended !== null && h - x.ended > Lh) && t.delete(b);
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
const fN = 250, _i = uN({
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
    }), window.setTimeout(n, fN);
  }
});
let $h = !1;
function ab() {
  if (!$h) {
    $h = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || _i.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function ib(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return _i.changed(), () => _i.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && _i.changed(!0);
  }, [n]);
}
const lb = () => ({ "aria-label": u("common.close"), "data-once": "" }), pN = "guides-layout", hN = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, mN = 'dialog, [role="dialog"], [role="alertdialog"]', hl = (e) => e !== null && e.isConnected && e.closest(mN) !== null && !e.matches(":disabled");
function gN(e, t) {
  const n = () => {
    hl(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && hl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function vN({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = $u(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    $a(e).filter((a) => Oa(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function yN({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => e0(i), [i]), { key: d } = c, p = $u(i), [f, h] = g.useState("columns3"), [m, v] = g.useState("page"), [b, x] = g.useState(d), [w, S] = g.useState(null), j = g.useRef(null), k = g.useRef(null);
  ib(JSON.stringify([t, e.page, o, d]), n, `${f} ${m}`);
  const E = $a(i), M = E.filter((O) => !Oa(i, O)).length, { layout: A, result: P } = c.of(f, m), $ = Gm(i), R = P instanceof Ou ? pl(P) : null, B = b !== d, z = (O) => (q) => {
    O(q), x(d), S(null);
  };
  a.current = () => {
    (k.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    hl(document.activeElement) || a.current();
  });
  const _ = (O, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": O, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(me, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (O) => {
    O.repeat && (O.key === "Enter" || O.key === " ") && O.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(sn.Group, { name: "layout-name", value: f, onChange: z(h), label: u("layouts.layout"), children: /* @__PURE__ */ l.jsx(Ln, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Rp).map((O) => /* @__PURE__ */ l.jsx(sn, { value: O, label: u(hN[O]), "data-autofocus": O === f ? "" : void 0 }, O)) }) }),
    /* @__PURE__ */ l.jsx(sn.Group, { name: "layout-area", value: m, onChange: z(v), label: u("layouts.area"), children: /* @__PURE__ */ l.jsxs(Ln, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(sn, { value: "page", label: u("layouts.page") }),
      /* @__PURE__ */ l.jsx(sn, { value: "safe", label: u("layouts.safe"), disabled: !p, description: p ? void 0 : u("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(vN, { canvas: i, lines: A?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", u("layouts.pageSize"), u("layouts.size", { width: le(i.width), height: le(i.height) })),
      A && _("lines", u("layouts.newLines"), le(A.lines.length)),
      A && (Rp[f].y > 1 ? _("cell", u("layouts.cell"), u("layouts.size", { width: le(A.cell.width), height: le(A.cell.height) })) : _("cell", u("layouts.column"), u("guides.readout", { position: le(A.cell.width) })))
    ] }),
    E.length > 0 && R === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Fe("layouts.replaces", E.length), M ? Fe("layouts.outside", M) : "", u("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: u("layouts.waits") }),
    (B || w) && /* @__PURE__ */ l.jsx(G, { ref: k, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? pl(w) : u("layouts.changed") }, `alert ${d}`),
    R && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: R }),
    /* @__PURE__ */ l.jsxs(Ln, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: u("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: R !== null, onClick: () => {
        const O = r({ kind: "layout", name: f, area: m, seen: d });
        O ? S(O) : s();
      }, children: u(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function bN({ host: e, controller: t }) {
  Ae();
  const n = sb(), [o, r] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const f = e.target();
    a.current = !1, f && r((h) => ({ ...f, count: (h?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, r(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, Un.flushSync(() => r(null)), c.current = !1;
  };
  const d = o && n?.page === o.page ? n : null, p = o !== null && d !== null;
  return g.useEffect(() => {
    o && !d && r(null);
  }), g.useLayoutEffect(() => {
    if (!p) return;
    const f = gN(() => s.current(), i);
    return () => {
      if (f(), hl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(pN);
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
      children: o && d && /* @__PURE__ */ l.jsx(yN, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (f) => e.apply(f, o.target), close: i, focus: s }, o.count)
    }
  );
}
function wN(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return ab(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(bN, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function xN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), s = g.useRef(null), a = g.useRef(!1), i = g.useCallback(() => {
    e.closed?.(), a.current = !0, r(!1);
  }, [e]), c = g.useRef(null);
  g.useLayoutEffect(() => {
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
  }, ib(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", p = t?.text();
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "step-question",
      "data-state": o ? "open" : "closed",
      opened: o,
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
function jN() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(xN, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, ab(), cb = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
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
const Zd = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
function ga(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const o of t) {
        const r = o.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (r) return r;
      }
  return null;
}
function Oh(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Dh(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function zh(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e, r = Dh(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : Dh(e, s)[r] ?? null;
  };
}
class SN {
  control = null;
  constructor(t) {
    const n = (o) => ga(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(Zd) && n(r) || (this.control = r.matches(Zd) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
    }, !0);
    for (const o of ["pointerdown", "click"]) window.addEventListener(o, (r) => {
      r.target instanceof Node && this.control?.contains(r.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (o) => {
      const { control: r } = this;
      if (!r || !["Tab", "Enter", "Escape"].includes(o.key)) return;
      const s = ga(r, t()) !== r;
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
function kN(e, t, n) {
  let o = null, r = null;
  const s = (c = o) => {
    !c || o !== c || (o = null, n());
  }, a = (c, d) => {
    s();
    const p = d && t();
    d && p && (o = { by: c, control: d, value: p });
  }, i = (c, d) => {
    const p = o;
    p?.by === c && (d ? window.setTimeout(() => s(p), 400) : requestAnimationFrame(() => s(p)));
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
const CN = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, db = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Fh(e) {
  return e === "qr" ? "data" : "csv";
}
function EN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, p] = g.useState("bar"), [f, h] = g.useState(""), [m, v] = g.useState(null), [b, x] = g.useState(""), [w, S] = g.useState(""), [j, k] = g.useState(null), [E, M] = g.useState(!1), A = g.useCallback(() => {
    r(!1), n(null), k(null), M(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Fh(z.kind)), p("bar"), h(""), v(null), x(z.spec), S(""), k(null), M(!1), r(!0);
  };
  const P = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(b);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!w) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: w } };
    }
    if (!m) throw new Error(u("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...f.trim() ? { title: f.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, $ = async (z) => {
    if (z.preventDefault(), !t || E) return;
    k(null);
    let _;
    try {
      _ = await P();
    } catch (O) {
      k(O instanceof Error ? O.message : String(O));
      return;
    }
    M(!0);
    try {
      await t.submit(_), A();
    } catch (O) {
      M(!1), k(O instanceof Error ? O.message : String(O));
    }
  }, R = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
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
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (z) => {
        $(z);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ l.jsx(
          Ko,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Fh(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: u(CN[z]) }))
          }
        ),
        R ? null : /* @__PURE__ */ l.jsx(
          Ko,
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
            lc,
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
              Uo,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (z) => p(z.currentTarget.value),
                data: Ym.map((z) => ({ value: z, label: u(db[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              tt,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: f,
                onChange: (z) => h(z.currentTarget.value),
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
            onChange: (z) => S(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          gr,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: b,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(Va, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(Ln, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: A, children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: E, children: u(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function NN() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(EN, { controller: t }));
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
let rr, hs = { phase: "idle" };
const Qd = /* @__PURE__ */ new Set();
let Bi = null;
const qn = {
  configure(e) {
    rr = e;
  },
  subscribe(e) {
    return Qd.add(e), () => {
      Qd.delete(e);
    };
  },
  snapshot: () => hs,
  busy: () => hs.phase !== "idle",
  status(e) {
    Pn({ status: e });
  },
  cancel() {
    Bi?.abort();
  }
};
function Pn(e) {
  hs = { ...hs, ...e };
  for (const t of Qd) t();
}
function ub(e) {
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
async function PN() {
  if (!qn.busy()) {
    Pn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ri("check");
      rr.status(e), Pn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Pn({ phase: "idle", error: ub(e) });
    }
  }
}
function fb(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function TN(e) {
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
      if (fb(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function RN() {
  const e = hs.status;
  if (qn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (rr.canSave && !rr.canSave()) {
    Pn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = rr.failedWrites();
  Bi = n, Pn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await Qi(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Ri("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Bi = null, Pn({ phase: "saving" }), await rr.save(s, o), Pn({ phase: "restarting" });
    try {
      await Ri("restart", t);
    } catch (i) {
      if (i instanceof ke) throw i;
    }
    if (Pn({ phase: "reconnecting" }), await TN(s)) {
      window.location.reload();
      return;
    }
    Pn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Ri("cancel", t).catch(() => {
    }), rr.discard();
    const s = n.signal.aborted;
    Pn({
      phase: "idle",
      error: s ? void 0 : hs.phase === "saving" ? "updates.saveFailed" : ub(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Bi = null;
  }
}
function IN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
const ta = { current: null };
let eu = !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  eu = e.repeat && eu || (ta.current?.isOpen() ?? !1);
}, !0);
function MN({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = g.useSyncExternalStore(qn.subscribe, qn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = oS(), [d, p] = g.useState(!1), [f, h] = g.useState("settings-agents");
  Ae();
  const m = g.useRef(null), v = g.useRef(null), b = g.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (m.current && (m.current.checked = k.follow), v.current && (v.current.value = k.language)), p(!0);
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
        value: (k) => w()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), g.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function S(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ l.jsx(ft, { ref: b, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: S, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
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
          /* @__PURE__ */ l.jsx(Uo, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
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
                Ko,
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
                  PN();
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
                  RN();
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
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Xu, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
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
function AN() {
  const e = IN("settings-dialog-mount");
  return Be("settings", e, /* @__PURE__ */ l.jsx(MN, { controller: ta })), {
    open: (t, n) => ta.current?.open(t, n),
    close: () => ta.current?.close(),
    isOpen: () => ta.current?.isOpen() ?? !1,
    ownedKey: () => eu
  };
}
const Yr = ["margins", "bleed"], ml = [
  "width",
  "height",
  ...Yr.flatMap((e) => Tn.map((t) => `${e}.${t}`))
], tu = () => ({ texts: {} }), pb = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function ms(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return t0(e[n])[o];
}
function gs(e, t, n) {
  return e.texts[n]?.text ?? ms(t, n);
}
function hb(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function _h(e, t, n, o, r) {
  const s = ms(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  hb(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function nu(e, t, n, o) {
  const r = t.background ?? null;
  pb(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function mb(e, t) {
  for (const n of ml) {
    const o = e.texts[n];
    o && hb(o, ms(t, n)) && delete e.texts[n];
  }
  e.background && nu(e, t, e.background.color, e.background.transparent);
}
function md(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function gl(e) {
  return !!(e.texts.width || e.texts.height);
}
function LN(e, t, n) {
  const o = Tn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && gs(e, t, r).trim() === "")
  };
}
function $N(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && gs(e, t, n).trim() === "") {
    const a = LN(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function gb(e, t) {
  return t.reduce((n, o) => {
    const { op: r, anchor: s, ...a } = Of(o, n);
    return { ...n, ...a };
  }, e);
}
function ON(e, t) {
  const n = ml.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== ms(t, o);
  });
  return e.background && !pb(e.background.base, t.background ?? null) && n.push("background"), n;
}
function wi(e, t, n) {
  const o = Tn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => gs(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Of(e, t) {
  const n = (s) => {
    if (!Tn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(Tn.map((c) => [c, gs(e, t, `${s}.${c}`)])), i = n0(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...gl(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function DN(e, t) {
  const n = Of(e, t);
  if (!("margins" in n) && !gl(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function zN(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function FN(e, t) {
  const n = e ? structuredClone(e) : tu();
  return mb(n, t), n;
}
function Bh(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const va = "assemblash-restart-v1";
function _N(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(va, t), sessionStorage.getItem(va) !== t) throw new Error("could not save the view");
}
function BN() {
  const e = `${va}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function vb() {
  try {
    sessionStorage.removeItem(va);
  } catch {
  }
}
async function VN() {
  try {
    const e = sessionStorage.getItem(va);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([Xm(), Qi()]);
    if (!fb(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !Bh(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => Bh(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function HN(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const vs = 64;
class qN {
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
    if (this.entries.length >= vs) throw new RangeError(`at most ${vs} tabs`);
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
function Df(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === vs))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function WN(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function UN(e, t, n = vs) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: HN(t, e) };
}
const gd = {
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
function KN({ host: e, controller: t, boundary: n }) {
  const [o, r] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(u("projects.searchPlaceholder")), [p, f] = g.useState(!1), [h, m] = g.useState(-1), [v, b] = g.useState(t.pageSets), x = Ae(), w = g.useRef(null), S = g.useRef(!1), j = g.useRef(void 0), k = g.useRef(o);
  k.current = o, g.useEffect(() => (t.setProjects = (I) => {
    if (k.current = I, r(I), m(-1), !I.query) {
      const N = I.currentProject ? I.projects.find((T) => T.id === I.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (I.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (I) => {
    const N = k.current, T = { ...N, currentProject: I };
    k.current = T, r(T);
    const D = I ? N.projects.find((H) => H.id === I) : void 0;
    d(D?.name ?? D?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (I) => b(I), b(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (I) => {
    f((N) => {
      const T = I ?? !N;
      return T && !N && (S.current = !0), T;
    }), I === !1 && m(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), g.useEffect(() => {
    e.openChanged?.(p), p && S.current && w.current?.focus(), S.current = !1;
  }, [p]), g.useEffect(() => {
    if (s) return;
    const I = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    d(I?.name ?? I?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), g.useEffect(() => {
    const I = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (f(!1), m(-1));
    };
    return document.addEventListener("pointerdown", I), () => document.removeEventListener("pointerdown", I);
  }, [n]);
  function E(I) {
    f(I), I || m(-1);
  }
  function M(I) {
    const N = { ...k.current, currentProject: I.id };
    k.current = N, r(N), d(I.name ?? I.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openProject(I.id);
  }
  function A(I) {
    i.current = I, a(I), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(I.trim()), 150);
  }
  function P(I) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openPageSet(I);
  }
  const $ = WN(v, s), R = o.projects.length + $.length, B = (I) => I < o.projects.length ? `project-option-${I}` : `page-set-option-${I - o.projects.length}`;
  function z(I) {
    if (p || E(!0), R === 0) return;
    const N = I > 0 ? 0 : R - 1, T = h < 0 ? N : Math.max(0, Math.min(R - 1, h + I));
    m(T), window.requestAnimationFrame(() => {
      document.getElementById(B(T))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), O = o.unreadable.filter((I) => !_ || I.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && $.length === 0 && O.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", F = p && h >= 0 && h < R ? B(h) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: w,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": u("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": p,
        "aria-autocomplete": "list",
        "aria-activedescendant": F,
        role: "combobox",
        onChange: (I) => A(I.currentTarget.value),
        onFocus: () => E(!0),
        onKeyDown: (I) => {
          if (I.key === "ArrowDown" || I.key === "ArrowUp") {
            I.preventDefault(), z(I.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (I.key === "Escape") {
            E(!1);
            return;
          }
          if (I.key !== "Enter") return;
          const N = w.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const T = h >= o.projects.length ? $[h - o.projects.length] : void 0;
          if (T) {
            I.preventDefault(), P(T);
            return;
          }
          const D = o.projects[h], H = N.trim().toLocaleLowerCase(), V = o.projects.find(
            (W) => W.id.toLocaleLowerCase() === H || (W.name ?? W.id).toLocaleLowerCase() === H
          ) ?? D;
          V && (I.preventDefault(), M(V));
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
          const I = !p;
          I && (S.current = !0), E(I);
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
          p && o.projects.map((I, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${N}`,
              className: `project-option${N === h ? " active" : ""}`,
              styles: gd,
              type: "button",
              variant: "subtle",
              title: I.name ?? I.id,
              "data-project-id": I.id,
              role: "option",
              "aria-selected": I.id === o.currentProject,
              onClick: () => M(I),
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: I.name ?? I.id }),
                /* @__PURE__ */ l.jsx(
                  "span",
                  {
                    className: "project-option-count",
                    "data-i18n-count": "projects.layerCount",
                    "data-count": String(I.layers),
                    children: Fe("projects.layerCount", I.layers)
                  }
                )
              ]
            },
            I.id
          )),
          p && O.map((I) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: gd,
              type: "button",
              variant: "subtle",
              disabled: !0,
              title: I.reason,
              "data-unreadable-project": I.id,
              role: "option",
              "aria-disabled": "true",
              "aria-selected": !1,
              children: [
                /* @__PURE__ */ l.jsx("strong", { children: I.id }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: u("projects.unreadable") })
              ]
            },
            `unreadable:${I.id}`
          )),
          p && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          p && $.map((I, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === h ? " active" : ""}`,
              styles: gd,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: I }),
              "data-page-set": I,
              role: "option",
              "aria-selected": !1,
              onClick: () => P(I),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  I
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: u("pageSets.option") })
              ]
            },
            `set:${I}`
          )),
          p && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function GN(e, t) {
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
      KN,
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
function YN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Vh(e) {
  return e.kind ?? "text";
}
const XN = 384;
function JN({ host: e, projectController: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [p, f] = g.useState([]), [h, m] = g.useState(!1), [v, b] = g.useState(!1);
  Ae();
  const [x, w] = g.useState(null), S = g.useRef([]), j = g.useRef(h);
  j.current = h;
  const k = g.useRef(null), E = g.useRef(null), M = g.useRef(null);
  function A() {
    for (const N of S.current) URL.revokeObjectURL(N);
    S.current = [];
  }
  function P() {
    const N = {};
    for (const T of n) {
      const D = r.get(T.name);
      D && (N[T.name] = D);
    }
    return N;
  }
  function $(N, T) {
    s((D) => new Map(D).set(N, T));
  }
  async function R(N, T) {
    A(), f([]);
    const D = T.previews;
    if (D && D.length === T.variants.length) {
      f(T.variants.map((L, V) => ({ variant: L, url: D[V] ?? "" })));
      return;
    }
    const H = await Promise.all(T.variants.map(async (L) => {
      const V = URL.createObjectURL(await tl(el(N, L.name), L));
      return S.current.push(V), { variant: L, url: V };
    }));
    f(H);
  }
  async function B(N) {
    await e.guard(u("templates.downloadButton"), async (T) => {
      const D = URL.createObjectURL(await tl(el(T, N.name), N)), H = document.createElement("a");
      H.href = D, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(D), 1e3);
    });
  }
  async function z(N, T) {
    await e.guard(N, async (D) => {
      const H = await r0(D, T, 1, XN);
      await R(D, H), e.say(Fe("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const T = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), A(), f([]), !T) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const D = await o0(T), H = D.isTemplate ? D.slots : [];
    o(H), j.current = H.length > 0, m(H.length > 0);
    const L = /* @__PURE__ */ new Map();
    for (const V of H)
      Vh(V) === "color" && L.set(V.name, "#000000");
    if (N) {
      for (const [V, W] of N.values)
        H.some((Q) => Q.name === V) && L.set(V, W);
      i([...N.batch]), d(N.variantName);
    }
    s(L);
  }
  g.useLayoutEffect(() => {
    t.current = {
      projectChanged: _,
      draft: () => ({ values: new Map(r), batch: [...a], variantName: c }),
      setOpen: b,
      isVisible: () => j.current
    };
  }), g.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  function O(N) {
    return N === null || N === e.project() ? !0 : (e.say(u("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const T = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = E.current;
    E.current = null, !(!T || !O(D)) && await e.guard(u("templates.loadValues"), async (H) => {
      if (T.name.toLowerCase().endsWith(".csv")) {
        const W = await s0(H, await T.text());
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
  async function F(N) {
    const T = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = x;
    w(null);
    const H = E.current;
    E.current = null, !(!T || !D || !O(H)) && await e.guard(u("templates.importImage"), async (L) => {
      const V = await Du(L, null, T);
      $(D, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(u("templates.importedImage", { file: T.name, slot: D }));
    });
  }
  const I = e.document()?.assets ?? [];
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
          const T = Vh(N), D = r.get(N.name) ?? (T === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(me, { gap: 4, "data-slot": N.name, children: [
            T === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(rs, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: r.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: u(I.length ? "templates.leaveAsIs" : "templates.noImages") }, ...I.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(N.name), E.current = e.project(), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : T === "color" ? /* @__PURE__ */ l.jsx(tt, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(tt, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(u("templates.preview"), [{ name: "preview", values: P() }]);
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
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([D, H]) => `${D}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((H, L) => L !== T)), children: u("templates.removeButton") })
        ] }) }, `${T}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: M, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          q(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => {
            E.current = e.project(), M.current?.click();
          }, children: u("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(te, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(u("templates.renderBatch"), a);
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
function ZN(e) {
  const t = YN("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(JN, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
let yb = () => !1;
function QN(e) {
  yb = e;
}
function bb() {
  return yb();
}
function Hh(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const vd = "application/x-assemblash-tab";
function eP({ images: e, id: t, revision: n }) {
  const o = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${a0(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function tP({ host: e, bind: t }) {
  Ae();
  const [n, o] = g.useState([]), [r, s] = g.useState(null), a = g.useRef(null), i = g.useRef(null);
  g.useEffect(() => {
    t(o);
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
        const x = v.group, w = !!x && !Hh(n[b - 1], v), S = !!x && !Hh(v, n[b + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [v.name, j, v.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": v.active || void 0,
            "data-changed": v.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": S || void 0,
            "data-drop": r === b ? "before" : r === b + 1 && b === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(vd, v.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(vd) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(m(E, b)));
            },
            onDrop: (E) => {
              const M = E.dataTransfer.getData(vd);
              if (s(null), !M) return;
              E.preventDefault();
              const A = n.findIndex(($) => $.id === M);
              let P = m(E, b);
              A >= 0 && A < P && (P -= 1), e.move(M, P);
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
                  title: k,
                  onClick: () => e.activate(v.id),
                  onAuxClick: (E) => h(E, v.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => f(E, b, v),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(eP, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Kl,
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
function nP(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(tP, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const oP = 3;
class rP {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= oP) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : i0(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const qh = 6, sP = 3, Yn = 1e-6, na = { guide: 0, margin: 1, page: 2, layer: 3 };
function wb(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Mf({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && wb(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function Wh(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Yn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Uh(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: na.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Wh([...e, ...n.map(r), ...o.map(r)]),
    centres: Wh([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function xb({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((S) => ({ at: S, rank: na.page })), d = c(a), p = c(i);
  if (o)
    for (const w of $a(e))
      Oa(e, w) && (w.axis === "vertical" ? d : p).push({ at: w.position, rank: na.guide });
  const f = r ? $u(e) : null;
  if (f) {
    for (const w of [f.left, a - f.right]) d.push({ at: w, rank: na.margin });
    for (const w of [f.top, i - f.bottom]) p.push({ at: w, rank: na.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), b = Math.min(i, s ? s.y + s.height : i), x = wb(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < b && w.y + w.height > v);
  return {
    x: Uh(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Uh(p, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function vl(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const Kh = (e) => e;
function jb(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = vl(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Yn || c <= n.distance + Yn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function ou(e, t) {
  const n = e[vl(e, t - Yn, (o) => o.at)];
  return n && n.at <= t + Yn ? n.at : void 0;
}
function aP(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return ou(o, n) !== void 0 || ou(r, n) !== void 0;
}
function Gh(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = jb(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), r);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, v) => ou(a[v], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = o.ends[vl(o.ends, c + r + Yn, Kh) - 1], p = o.starts[vl(o.starts, c + t - r - Yn, Kh)];
  if (d !== void 0 && p !== void 0 && p - d >= t) {
    const f = d + (p - d - t) / 2;
    if (Math.abs(f - c) <= r) return { delta: f - e, at: [d, p] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const ru = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function iP(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Gh(e.x, e.width, t, o.x, r), a = Gh(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: ru(s.at, a.at) };
}
function lP(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (h, m, v, b, x) => {
    if (v === 0 || m <= 0) return null;
    const w = v > 0 ? h + m : h, S = v > 0 ? h : h + m, j = jb((s ? [w + b, S - b] : [w + b]).map((M) => ({ value: M, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : S - j.at, E = 1 + v * k * (s ? 2 : 1) / m;
    return E * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, v = 1 + d.y * o * h / e.height, b = Math.abs(m - 1) >= Math.abs(v - 1) ? m : v, x = (k, E, M) => k * (M - 1) * E / h, w = c(e.x, e.width, d.x, x(d.x, e.width, b), a.x), S = c(e.y, e.height, d.y, x(d.y, e.height, b), a.y), j = w && (!S || w.distance <= S.distance + Yn) ? w : S;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: ru(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const p = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, o, a.y);
  return { dx: p?.delta ?? n, dy: f?.delta ?? o, marks: ru(p ? [p.at] : [], f ? [f.at] : []) };
}
function cP(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Yn || Math.abs(r + s - o) <= Yn;
  });
}
const su = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function dP(e) {
  return e.map((t) => ({
    item: t,
    text: su(t.label),
    extra: su(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Yh(e, t) {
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
function uP(e, t, n = 60) {
  const o = su(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(Yh(a, d), 4 + Yh(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function fP(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function pP() {
  return /* @__PURE__ */ l.jsxs(me, { gap: "sm", id: "shortcut-list", children: [
    Jm.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        fP(r),
        " ",
        /* @__PURE__ */ l.jsx(sa, { size: "sm", children: Ip(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(sa, { size: "sm", children: [
        Ip("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function hP({ commands: e, choose: t }) {
  const [n, o] = g.useState(""), [r, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => dP(e), [e]), c = g.useMemo(() => uP(i, n), [i, n]);
  return g.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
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
        "aria-activedescendant": c[r] ? `command-option-${r}` : void 0,
        "aria-label": u("commands.title"),
        placeholder: u("commands.placeholder"),
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
        onChange: (d) => {
          o(d.currentTarget.value), s(0);
        },
        onKeyDown: (d) => {
          d.nativeEvent.isComposing || !c.length || (d.key === "ArrowUp" || d.key === "ArrowDown" ? (d.preventDefault(), s((r + (d.key === "ArrowUp" ? -1 : 1) + c.length) % c.length)) : d.key === "Enter" && c[r] && (d.preventDefault(), t(c[r])));
        }
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": u("commands.title"), children: c.map((d, p) => /* @__PURE__ */ l.jsxs(
      Gn,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": r === p,
        id: `command-option-${p}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => s(p),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(sa, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(sa, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ l.jsx(sa, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function mP(e) {
  let t = !1, n = () => {
  };
  function o() {
    Ae();
    const [r, s] = g.useState(null);
    g.useLayoutEffect(() => {
      n = (i) => {
        t = i !== null, s(i);
      };
    }, []);
    const a = () => n(null);
    return /* @__PURE__ */ l.jsx(
      ft,
      {
        opened: r !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(pP, {}) : r && /* @__PURE__ */ l.jsx(hP, { commands: r, choose: (i) => {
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
const Fo = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function ya(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function gP(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[zu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function vP({ layer: e, offset: t, source: n }) {
  const o = g.useRef(null), r = g.useRef(n);
  r.current = n;
  const s = n && l0(e) ? c0(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? Mp(s) : null);
  return g.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return p.observe(o.current), () => p.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const p = Mp(s);
    if (p) {
      d(p);
      return;
    }
    if (!a) return;
    const f = n.project;
    return d0(f, s, () => {
      const h = r.current;
      return h && h.project === f ? u0(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(re, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Fo(gP(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function xi({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: Fo(e) });
}
function yP({ layer: e, finish: t }) {
  const n = g.useRef(null), o = g.useRef(!1), r = g.useRef(!1);
  g.useEffect(() => {
    n.current?.focus(), n.current?.select();
  }, []);
  const s = (a) => {
    o.current || (o.current = !0, t(a && r.current ? n.current?.value.trim() ?? "" : null));
  };
  return /* @__PURE__ */ l.jsx(
    tt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: ya(e),
      classNames: { input: "layer-rename" },
      "aria-label": u("layers.renameHint"),
      onClick: (a) => a.stopPropagation(),
      onInput: () => {
        r.current = !0;
      },
      onBlur: () => s(!0),
      onKeyDown: (a) => {
        a.stopPropagation(), (a.key === "Enter" || a.key === "Escape") && (a.preventDefault(), s(a.key === "Enter"));
      }
    }
  );
}
function bP({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: p, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [v, b] = g.useState(!1), [x, w] = g.useState(!1), S = g.useRef(null);
  g.useEffect(() => () => {
    S.current && clearTimeout(S.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !r && ua(e), E = r || !!nl(e), M = !r && !e.protected && !e.readOnly, A = ($, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, R);
  }, P = () => {
    S.current && clearTimeout(S.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    re,
    {
      ...i,
      className: `${i.className} layer${j ? " selected" : ""}${E ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${v ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: ($) => {
        if (S.current?.fired) {
          S.current = null;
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
        S.current = { x: R, y: B, fired: !1, timer: setTimeout(() => {
          S.current && (S.current.fired = !0), A(R, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        S.current && Math.hypot($.clientX - S.current.x, $.clientY - S.current.y) > 8 && P();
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
        const B = De(Ne(s.document)), z = n ? B.find((q) => q.layer.id === n)?.layer : null, O = (z?.type === "group" ? z.children ?? [] : Ne(s.document)).filter((q) => q.id !== R).findIndex((q) => q.id === e.id) + 1;
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: O } : { at: "root", index: O });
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
            children: Fo(f ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(vP, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(re, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(yP, { layer: e, finish: ($) => {
          p(), $ !== null && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: nl(e) ?? u("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: ya(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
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
            children: Fo(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(xi, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(xi, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(xi, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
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
            children: Fo(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(xi, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function wP({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = g.useState(null), [r, s] = g.useState({}), a = e.document ? Ne(e.document) : [], i = g.useMemo(() => {
    const f = e.query.trim().toLowerCase(), h = (b) => ya(b).toLowerCase().includes(f) || b.type === "group" && (b.children ?? []).some(h), m = (b, x) => {
      const w = b.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, v = (b, x, w, S) => [...b].reverse().filter((j) => !f || h(j)).map((j) => ({
      value: j.id,
      label: ya(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: S,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, w || !ua(j), m(j, S)) } : {}
    }));
    return v(e.document ? Ne(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const v of m)
        f.set(v.value, v), v.children && h(v.children);
    };
    return h(i), f;
  }, [i]), d = g.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, r[f] ?? !0])), [c, r]), p = Ny({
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
    jc,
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
        if (m && (f.key === "F2" && (f.preventDefault(), f.stopPropagation(), !m.guarded && ua(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), t.select(m.value, f.shiftKey || f.ctrlKey || f.metaKey)), f.key === "F10" && f.shiftKey)) {
          f.preventDefault(), f.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const v = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: f, level: h, elementProps: m, expanded: v, hasChildren: b }) => {
        const { layer: x, parent: w, guarded: S, offset: j } = f;
        return /* @__PURE__ */ l.jsx(
          bP,
          {
            layer: x,
            depth: h - 1,
            parent: w,
            offset: j,
            inheritedGuard: S,
            snapshot: e,
            commands: t,
            elementProps: m,
            renaming: n === x.id,
            startRename: () => {
              t.renameStarts?.(x.id), o(x.id);
            },
            finishRename: () => o(null),
            expanded: v,
            hasChildren: b,
            toggleExpanded: () => p.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(re, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(re, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(re, { children: Fo(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function xP({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = qo(), s = g.useMemo(() => nb(r), [r]), a = new Map(e.document ? De(Ne(e.document)).map(({ layer: i }) => [i.id, ya(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(re, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(re, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, p = i.recordedAt ? new Date(i.recordedAt) : null, f = Lf({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], v = m.length === 1 ? a.get(m[0]) : null, b = v ? `${f} · ${v}` : f, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [$f(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        re,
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
function jP({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = g.useState(e.dock ?? "properties");
  g.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? De(Ne(e.document)) : [], s = r.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
    if (!ua(f.layer)) return !1;
    let h = f.parent;
    for (; h; ) {
      const m = r.find((v) => v.layer.id === h);
      if (!m || !ua(m.layer)) return !1;
      h = m.parent;
    }
    return !0;
  }), i = g.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, p = (f) => {
    (f === "properties" || f === "layers" || f === "history" || f === "activity") && (o(f), t.showDock(f));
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
              disabled: Xh(e.document),
              placeholder: u(Xh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(wP, { snapshot: e, commands: t }),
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
                    leftSection: Fo("ph-stack"),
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
                    leftSection: Fo("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (f) => t.presses.click(f.nativeEvent),
                    children: u("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(xP, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(ob, { scope: "project" }) })
      ]
    }
  );
}
function Xh(e) {
  return !e || Ne(e).length === 0;
}
function SP(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(jP, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Sb(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function kP(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Sb(r);
    s && t.add(s);
  }, o = (r) => {
    if (typeof r == "string" && n(r), r && typeof r == "object" && "stops" in r && Array.isArray(r.stops))
      for (const s of r.stops) n(s?.color);
  };
  o(e.canvas.background);
  for (const { layer: r } of De(Ne(e))) {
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
function CP(e, t) {
  const n = Sb(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let au = [], yl = null, kb = null;
function Cb(e) {
  yl !== e && (yl = e, kb = null);
}
function EP({ choose: e }) {
  const t = kb ??= yl ? kP(yl) : [];
  return /* @__PURE__ */ l.jsx(Zn.Autosize, { mah: 144, children: [["recent", au], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(me, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      Tr,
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
let Eb = null;
function Jh(e) {
  Eb = e;
}
let Nb = null;
function Zh(e) {
  Nb = e;
}
const ro = /* @__PURE__ */ new Map(), Vi = /* @__PURE__ */ new Set();
function NP() {
  ro.clear(), Vi.clear();
}
function PP(e, t) {
  try {
    return Pb(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function TP(e, t) {
  const n = ro.get(e);
  return n?.sent && (Xr(t) !== n.from || PP(n.json, t)) && ro.delete(e), ro.get(e) ?? null;
}
const Qh = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Xr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function bl(e) {
  return Array.isArray(e) ? `[${e.map(bl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${bl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Pb(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return bl(e) === bl(t);
}
function Tb({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const p = typeof n == "string" ? n : "#000000", [f] = g.useState(() => c ? null : TP(e, n)), [h, m] = g.useState(!f && !(Vi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, b] = g.useState(i ?? p), [x, w] = g.useState(f?.json ?? Xr(n)), [S, j] = g.useState(i !== void 0 || f !== null), [k, E] = g.useState(f && !f.sent && f.from !== Xr(n) ? u("paint.jsonOlder") : ""), [M, A] = g.useState(r && Nb === e), [P, $] = g.useState(!1), [R, B] = g.useState(Eb !== `${e}-solid`), z = g.useRef(!1), _ = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(h === "solid" && !Qh.test(v.trim()) ? v : void 0);
  }, [h, v]);
  function O(N) {
    let T = N.trim();
    if (!Qh.test(T)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(T) && (T = T.slice(0, 7)), E(""), z.current && (z.current = !1, au = CP(au, T), a(T));
  }
  function q() {
    let N;
    try {
      N = JSON.parse(x);
    } catch {
      E(u("paint.jsonSyntaxError"));
      return;
    }
    if (!N || typeof N != "object" || Array.isArray(N) || !("kind" in N)) {
      E(u("paint.jsonObjectError"));
      return;
    }
    E("");
    const T = N;
    j(!1);
    const D = ro.get(e);
    D && Object.assign(D, { sent: !0, from: Xr(n) }), a(T);
  }
  const F = /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": S || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ko,
      {
        "aria-label": t,
        value: h,
        onChange: (N) => {
          N === "solid" && ro.delete(e), N === "json" ? Vi.add(e) : Vi.delete(e), m(N);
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
          qa,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: R,
            onPointerDown: () => B(!0),
            disabled: s,
            onInput: () => {
              bb() && (z.current = !0);
            },
            onChange: (N) => {
              z.current = !0, b(N);
            },
            onChangeEnd: (N) => {
              _.current || O(N);
            },
            onKeyDown: (N) => {
              _.current = N.key !== "Enter", N.key === "Enter" && !N.nativeEvent.isComposing && O(N.currentTarget.value);
            },
            onPaste: () => {
              _.current = !0;
            },
            onBlur: (N) => O(N.currentTarget.value),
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
      P && !s && /* @__PURE__ */ l.jsx(EP, { choose: (N) => {
        z.current = !0, b(N), O(N), $(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        gr,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (N) => {
            w(N.currentTarget.value);
            const T = N.currentTarget.value, D = T !== Xr(n);
            j(D), D && !c ? ro.set(e, { json: T, from: ro.get(e)?.from ?? Xr(n), sent: !1 }) : ro.delete(e);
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
    k ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "red", role: "alert", children: k }) : null
  ] });
  if (!r) return F;
  const I = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    cn,
    {
      id: e,
      opened: M,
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
            "aria-expanded": M,
            "data-paint-trigger": e,
            disabled: s,
            "data-unapplied-paint": S || void 0,
            onClick: () => A((N) => !N),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: I })
          }
        ) }),
        /* @__PURE__ */ l.jsx(cn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let RP = 0;
function Rb(e, t) {
  return Be(`paint-${++RP}`, e, /* @__PURE__ */ l.jsx(Tb, { ...t }));
}
let Ib = 0;
function Cc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Mb(e) {
  const t = e.runs.every(lu) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Ib, raw: structuredClone(n), legacy: !t || !lu(n) })), error: "", pending: !1 };
}
function iu(e = "") {
  return { key: ++Ib, raw: { text: e } };
}
function Hi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function lu(e) {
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
  return !(n != null && !IP(n));
}
function IP(e) {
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
function MP(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function Jr(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function yd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function em(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!Jr(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function AP(e, t) {
  if (!Jr(e) || !Jr(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...yd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = em(e.stops), s = em(t.stops);
    o.stops = t.stops.map((a) => {
      if (!Jr(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? yd(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Jr(e.center)) {
    const r = yd(e.center, ["x", "y"]);
    Jr(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function cu(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function LP(e) {
  if (!cu(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Hi) && t.every(lu)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const bd = /* @__PURE__ */ new Set();
function $P(e) {
  Ae();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const S = () => t((j) => j + 1);
    return bd.add(S), S(), () => {
      bd.delete(S);
    };
  }, []);
  const n = g.useRef(null), o = Cc(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.reconcile, a = s || !!r?.pending, i = !!r && r.capture.version !== e.version(), c = r?.pending ? { "aria-disabled": !0, "data-disabled": !0 } : {}, d = r?.pending ? { ...c, "aria-busy": !0, "data-loading": !0, leftSection: /* @__PURE__ */ l.jsx(Xu, { size: 12, color: "currentColor" }) } : {}, p = () => {
    for (const S of bd) S();
  }, f = (S, j = !1) => requestAnimationFrame(() => {
    const k = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((M) => M.dataset.runsIdentity === o), E = document.activeElement;
    j && E && E !== document.body || k?.querySelector(S)?.focus();
  }), h = (S) => {
    e.drafts.set(o, S), p();
  }, m = () => {
    h(Mb(e.capture)), f("#runs-add");
  }, v = (S, j, k) => {
    if (!r || a) return;
    const E = r.rows[S];
    Hi(E) && (E.raw = MP(E.raw, j, k), r.error = "", h(r));
  };
  async function b() {
    if (!r || a || !cu(r)) return;
    r.pending = !0, r.error = "", h(r);
    const S = await e.submit(r);
    r.pending = !1, S.status === "applied" ? e.drafts.delete(o) : (r.error = S.error, r.reconcile = S.status === "committed" || S.status === "unknown"), p(), f(S.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function x() {
    if (!r || r.pending) return;
    r.pending = !0, h(r);
    const S = await e.reload();
    S ? (r.pending = !1, r.error = S, h(r), f("#runs-error", !0)) : f("textarea[data-run-text], #runs-add", !0);
  }
  function w(S, j, k, E, M) {
    const A = S[k], P = A != null, $ = `run-${r.rows[j].key}-${k}`, R = `${u("runs.row", { number: j + 1 })}: ${u(E)}`;
    return /* @__PURE__ */ l.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        rs,
        {
          "aria-label": `${R}: ${u("runs.mode")}`,
          label: u(E),
          size: "xs",
          value: P ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: a,
          onChange: (B) => v(j, k, B === "inherit" ? void 0 : M)
        }
      ),
      k === "fontFamily" ? /* @__PURE__ */ l.jsx(B1, { host: e.fonts, label: R, value: String(P ? A : M), disabled: a || !P, onCommit: (B) => v(j, k, B) }) : k === "fontStyle" ? /* @__PURE__ */ l.jsx(
        rs,
        {
          id: $,
          "aria-label": R,
          size: "xs",
          value: String(P ? A : M),
          disabled: a || !P,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (B) => v(j, k, B)
        }
      ) : /* @__PURE__ */ l.jsx(
        tt,
        {
          id: $,
          "aria-label": R,
          size: "xs",
          type: "number",
          value: String(P ? A : M),
          disabled: a || !P,
          onChange: (B) => {
            const z = B.currentTarget.value;
            v(j, k, z === "" ? "" : Number(z));
          }
        }
      )
    ] }, k);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (S) => S.stopPropagation(), children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      i && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ l.jsx(At, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(At.Tbody, { children: r.rows.map((S, j) => /* @__PURE__ */ l.jsx(At.Tr, { "data-run-row": S.key, children: /* @__PURE__ */ l.jsx(At.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: u("runs.row", { number: j + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([k, E]) => /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(E)}: ${j + 1}`,
                "data-run-move": k,
                disabled: a || j + k < 0 || j + k >= r.rows.length,
                onClick: () => {
                  [r.rows[j], r.rows[j + k]] = [r.rows[j + k], r.rows[j]], h(r), f(`[data-run-row="${S.key}"] textarea`);
                },
                children: u(E)
              },
              k
            )),
            /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${j + 1}`,
                "data-run-delete": !0,
                disabled: a,
                onClick: () => {
                  r.rows.splice(j, 1), h(r), f(r.rows.length ? `[data-run-row="${r.rows[Math.min(j, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Hi(S) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            gr,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${j + 1}`,
              label: u("runs.text"),
              value: S.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: a,
              onChange: (k) => v(j, "text", k.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(uo, { cols: 2, spacing: "xs", children: [
            w(S.raw, j, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            w(S.raw, j, "fontSize", "properties.fontSize", e.layer.fontSize),
            w(S.raw, j, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            w(S.raw, j, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            w(S.raw, j, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            rs,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${j + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(S.raw, "color") ? S.raw.color === null ? "none" : "value" : "inherit",
              disabled: a,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (k) => v(j, "color", k === "inherit" ? void 0 : k === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(S.raw, "color") && S.raw.color !== null && /* @__PURE__ */ l.jsx(
            Tb,
            {
              id: `run-${S.key}-paint`,
              label: `${u("properties.colour")}: ${j + 1}`,
              value: S.raw.color,
              disabled: a,
              onCommit: (k) => v(j, "color", AP(r.rows[j].raw.color, k))
            },
            `${S.key}-${typeof S.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(gr, { "aria-label": `${u("runs.raw")}: ${j + 1}`, value: JSON.stringify(S.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, S.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: a, onClick: () => {
          const S = iu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(S), h(r), f(`[data-run-row="${S.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: a || !r.rows.length, onClick: () => {
          r.rows = [], h(r), f("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((S) => !Hi(S)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: a, onClick: () => {
          const S = iu(r.capture.text);
          r.rows = [S], h(r), f(`[data-run-row="${S.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || i) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", ...c, onClick: () => {
        x();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", disabled: s || !cu(r), ...d, onClick: () => {
          b();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: r.pending, onClick: () => {
          e.drafts.delete(o), p(), f("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: m, children: u("runs.edit") })
  ] }) });
}
let OP = 0;
function DP(e, t) {
  return Be(`text-runs-${++OP}`, e, /* @__PURE__ */ l.jsx($P, { ...t }));
}
function zP({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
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
      Uo,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: p,
        disabled: n,
        onChange: (f) => {
          const h = f.currentTarget.value, m = h ? { asset: h, fit: i?.fit ?? "fill" } : null;
          c(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Uo,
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
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        lc,
        {
          id: "canvas-background-upload",
          label: u("canvas.backgroundImageUpload"),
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
          children: u("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let FP = 0;
function _P(e, t) {
  return Be(
    `canvas-image-${++FP}`,
    e,
    /* @__PURE__ */ l.jsx(zP, { ...t })
  );
}
const BP = [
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
function VP({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    sn.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(uo, { cols: 3, className: "canvas-size-anchor-grid", children: BP.map((o) => /* @__PURE__ */ l.jsx(
        sn,
        {
          value: o.value,
          label: /* @__PURE__ */ l.jsx("span", { title: u(o.key), children: o.glyph }),
          "aria-label": u(o.key),
          disabled: t,
          className: "canvas-anchor"
        },
        o.value
      )) })
    }
  );
}
function HP(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, p] = g.useState(n);
    return g.useEffect(() => (r = (f, h) => {
      c(f), p(h);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(VP, { value: i, disabled: d, onChange: o });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function qP(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function WP(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, p = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(qP(a, m, o, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", p, c), t.addEventListener("pointercancel", p, c), window.addEventListener("blur", p, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), p());
  }, { ...c, capture: !0 }), p;
}
const ss = (e) => typeof e == "function" ? e() : e, tm = "form, .slot-row";
function UP(e) {
  Ae();
  const t = ss(e.label), n = e.title === void 0 ? void 0 : ss(e.title), o = g.useRef(!1), r = () => {
    bb() && (o.current = !0);
  }, s = g.useRef(null), a = g.useRef(null);
  g.useEffect(() => () => a.current?.(), []);
  const i = g.useRef(e.value), c = (m) => {
    o.current = !1, i.current = m, e.onCommit(m);
  }, d = (m) => {
    if (o.current) {
      if (e.type !== "number" || m.value !== "" || m.closest(tm)) return c(m.value);
      o.current = !1, m.value = i.current;
    }
  }, p = (m) => {
    m.key !== "Escape" || !o.current || m.nativeEvent.isComposing || m.currentTarget.closest(tm) || (o.current = !1, m.currentTarget.value = i.current);
  }, f = (m) => {
    o.current = !0, m.nativeEvent.type === "change" && d(m.currentTarget);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Uo,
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
      gr,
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
        onInput: r,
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
        !s.current || !e.scrub || (a.current?.(), a.current = WP(m.nativeEvent, m.currentTarget, s.current, e.scrub, c));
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
      onInput: r,
      onChange: f,
      onBlur: (m) => d(m.currentTarget),
      onKeyDown: (m) => {
        p(m), m.key === "Enter" && (m.preventDefault(), d(m.currentTarget));
      }
    }
  );
}
function KP(e) {
  Ae();
  const t = ss(e.label), n = e.title === void 0 ? void 0 : ss(e.title), o = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(Rr, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let zf = 0;
function GP(e) {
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
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function ia(e, t) {
  return Be(`inspector-checkbox-${++zf}`, e, /* @__PURE__ */ l.jsx(GP, { ...t }));
}
function Jt(e, t) {
  return Be(`inspector-field-${++zf}`, e, /* @__PURE__ */ l.jsx(UP, { ...t }));
}
function St(e, t) {
  return Be(`inspector-button-${++zf}`, e, /* @__PURE__ */ l.jsx(KP, { ...t }));
}
const nm = {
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
    filter: t && t !== "dropShadow" ? nm[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? nm.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function YP(e) {
  Ae();
  const [t, n] = g.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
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
            children: o
          }
        ) }),
        /* @__PURE__ */ l.jsx(cn.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(Zn.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(uo, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Zm : aa).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              Xt,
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
                children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(om, { blend: r }) : /* @__PURE__ */ l.jsx(om, { effect: r }),
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", style: { overflowWrap: "anywhere" }, children: s })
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
let XP = 0;
function Ab(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++XP}`, n, /* @__PURE__ */ l.jsx(YP, { ...t }));
}
function JP({ state: e, onClose: t }) {
  Ae(), g.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = g.useRef(null);
  return g.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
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
      children: /* @__PURE__ */ l.jsx(me, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(ic, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
          children: u(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function ZP(e) {
  const t = { open: !1, items: [], x: 8, y: 8 };
  let n = t, o = (a) => {
  };
  function r() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (o = (c) => {
      n = c, i(c);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(JP, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Mo = 200, Lb = "assemblash-home-v1";
function QP() {
  try {
    const e = JSON.parse(localStorage.getItem(Lb) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Ff(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class eT {
  state = {
    visible: !1,
    ...QP(),
    query: "",
    limit: Mo,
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
    const n = t?.projects.some((o) => Id(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Mo }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(Lb, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Mo }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === Mo || t.projects.length < Mo + 1);
    try {
      const d = c ? t : await ql(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const p = Ff(d), f = d.projects.length > i;
      if (p === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = p;
      const h = d.projects.length > 0 ? d.projects.some((m) => Id(m) === null) : this.state.legacy;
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
class $b {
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
        const o = ol(t.source, n.signal).then((r) => {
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
const ct = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function tT(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function nT({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = f0(), a = (i) => i === null ? u("home.unavailable") : le(i);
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
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: tT(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: ct("copy"), onClick: e.copyConfig, children: u("home.copy") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: u("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
function oT({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: X1.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Gn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : ct("sliders-horizontal") }),
          /* @__PURE__ */ l.jsxs("span", { children: [
            /* @__PURE__ */ l.jsx("strong", { children: u(o) }),
            /* @__PURE__ */ l.jsx("small", { children: n ? `${n.width} × ${n.height} px` : u("home.dimensions") })
          ] })
        ]
      },
      t
    )) })
  ] });
}
const rT = g.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: p, version: f, documentId: h } = t, m = t.name || a, v = p == null ? null : new Date(p), b = s && m !== a ? `${m} (${a})` : m, x = g.useRef(null), [w, S] = g.useState(!1), [j, k] = g.useState(!1);
  g.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [E, M] = g.useState(!1), A = u("home.actions", { name: b }), P = Id(t);
  g.useLayoutEffect(() => {
    if (x.current && P) return o.watch(x.current, a, P);
  }, [o, P, a, h, f, p, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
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
      onClick: w ? void 0 : () => S(!0),
      onKeyDown: (O) => {
        O.key === "ArrowDown" && !j && (O.preventDefault(), O.currentTarget.click());
      },
      children: ct("dots-three")
    }
  );
  return /* @__PURE__ */ l.jsxs(
    "article",
    {
      className: "home-card",
      "data-home-project": a,
      onPointerEnter: (O) => M(O.pointerType === "mouse"),
      onPointerLeave: () => M(!1),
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
            v && Number.isFinite(v.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: v.toISOString(), children: r.format(v) })
          ] })
        ] }),
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(An.Group, { "aria-label": A, children: [
          ["open", "folder-open", u("projects.openLabel"), B],
          ["duplicate", "copy", u("home.duplicate"), $],
          ["export", "export", u("export.openButton"), R],
          ["delete", "trash", u("common.delete"), z]
        ].map(([O, q, F, I]) => /* @__PURE__ */ l.jsx(
          An,
          {
            "data-home-quick": O,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: I,
            children: ct(q)
          },
          O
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
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(to, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(to.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(to.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(to.Item, { "data-home-action": "open", leftSection: ct("folder-open"), onClick: B, children: u("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(to.Item, { "data-home-action": "duplicate", leftSection: ct("copy"), onClick: $, children: u("home.duplicate") }),
            /* @__PURE__ */ l.jsx(to.Item, { "data-home-action": "rename", leftSection: ct("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ l.jsx(to.Item, { "data-home-action": "export", leftSection: ct("export"), onClick: R, children: u("export.openButton") }),
            /* @__PURE__ */ l.jsx(to.Divider, {}),
            /* @__PURE__ */ l.jsx(to.Item, { "data-home-action": "delete", leftSection: ct("trash"), color: "red", onClick: z, children: u("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function sT({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: p, loading: f, error: h, legacy: m } = r, v = g.useRef(!0), b = qo(), x = g.useMemo(() => new Intl.DateTimeFormat(
    b === "pseudo" ? "en" : b,
    { dateStyle: "medium", timeStyle: "short" }
  ), [b]), w = g.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const P = A.name || A.id;
      E.has(P) && M.add(P), E.add(P);
    }
    return M;
  }, [d]);
  if (g.useLayoutEffect(() => {
    if (!s) return;
    v.current || (o.scrollTop = e.scrollTop), v.current = !1;
    const E = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", E), () => o.removeEventListener("scroll", E);
  }, [s, e, o, a, i, c]), !s) return null;
  const S = !!a.trim() || c, j = d !== null && !d.projects.length && !d.unreadable.length && !h && (S || !f), k = j && !S;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": k || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: k ? u("home.welcome") : u("home.title") }),
        k && /* @__PURE__ */ l.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(oN, {}),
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
    /* @__PURE__ */ l.jsx(oT, { host: t }),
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
              onChange: (E) => e.setQuery({ query: E.currentTarget.value })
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
              Uo,
              {
                id: "home-sort",
                "aria-label": u("home.sort"),
                value: i,
                data: [{ value: "modified", label: u("home.modified") }, { value: "name", label: u("home.name") }],
                onChange: (E) => e.setQuery({ sort: E.currentTarget.value === "name" ? "name" : "modified" })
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
          ct(S ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: S ? u("home.noResults") : u("home.empty") }),
          S && /* @__PURE__ */ l.jsx(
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
          d?.unreadable.map(({ id: E, reason: M }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            ct("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: E }),
            /* @__PURE__ */ l.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: M })
          ] }, E)),
          d?.projects.map((E) => /* @__PURE__ */ l.jsx(
            rT,
            {
              project: E,
              disambiguate: w.has(E.name || E.id),
              host: t,
              thumbnails: n,
              date: x
            },
            E.id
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
      /* @__PURE__ */ l.jsx(nT, { host: t, first: k })
    ] })
  ] });
}
function aT(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(sT, { ...e }));
}
function rm(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function iT(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = rm(e, n, o), s = (f) => {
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
  const i = e.length - 1, c = e.findIndex((f) => f.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, p = rm(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, p.first), last: Math.max(d.last, p.last) }
  };
}
function Ob(e, t, n) {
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
function lT(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: p }) => Math.max(0, p.y - s, s - p.y - p.height), i = (p, f) => f !== null && p.index >= f.first && p.index <= f.last, c = [...e.pages].sort((p, f) => a(p) - a(f) || p.slot.index - f.slot.index), d = [[], [], [], []];
  for (const p of c) {
    const { slot: f, shown: h } = p, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const v = Vy(p, r), b = { pageId: p.pageId, scale: v, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(b);
      continue;
    }
    if (!m) {
      (!x || h.scale !== v) && d[3].push(b);
      continue;
    }
    if (x || d[0].push(b), e.regions && Hy(v, r)) {
      const w = Ob(p, f, t), S = w && Wy(p, w, r, Math.round(e.margin * o));
      w && S && !h.sharp(S, w) && d[1].push({ pageId: p.pageId, scale: S.scale, region: S, idle: !1 });
    }
    x && h.scale !== v && d[h.scale < v ? 1 : 2].push(b);
  }
  return d.flat();
}
const cT = 2;
class dT {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= cT) break;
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
const ba = [500, 1e3, 2e3, 4e3, 8e3], uT = 100;
class fT {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (ba[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= uT) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > ba.length ? null : n.at : 0;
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
const pT = 64 * 1024 * 1024;
class hT {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? pT, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const mT = 132, gT = 96;
function ji(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Gs(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Si(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class Rn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new dT({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = ji("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new hT();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new fT();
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
    Gs(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Si(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = Rn.key(t, i.pageId);
      if (s.add(c), i.pageId === o && i.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, i) !== d && this.retries.forget((p) => p === c);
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
    const r = iT(o, t.rect);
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
      d && !c.inView && this.retries.seen(Rn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = Rn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= mT;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = ji("page-duplicate", "ph-copy", () => this.host.duplicate(o)), p = ji("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, p);
    const f = t.index < s - 1 ? ji("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let h = null;
    a || (h = document.createElement("button"), h.type = "button", h.className = "page-ghost", h.dataset.pageId = o, h.addEventListener("click", (v) => {
      v.stopPropagation(), this.host.show(o);
    }));
    const m = { pageId: o, name: i, actions: c, duplicate: d, addAfter: p, insert: f, ghost: h, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, m), this.position(m, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), Si(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Gs(t.duplicate, this.host.text("duplicate", s)), Gs(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Gs(t.insert, this.host.text("insert", s)), Si(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Gs(t.ghost, this.host.text("show", s)), Si(t.ghost, n.x, n.y, n.width, n.height));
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
    const { project: r } = t, s = [], a = new Map(t.pages.map((p) => [p.pageId, p]));
    for (const p of this.mounted.values()) {
      const f = a.get(p.pageId);
      if (!p.ghost || !f) continue;
      const h = Rn.key(r, p.pageId);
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
      }), p.region && !n.moving && !Ob(f, p.slot, n.rect) && this.dropRegion(p);
    }
    const i = lT({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: gT
    }), c = [], d = Date.now();
    for (const p of i) {
      const f = a.get(p.pageId), h = Rn.key(r, p.pageId), m = this.store.content(h);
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
          run: async (S) => {
            let j;
            try {
              j = await this.host.fetch(r, f, b, v, S);
            } catch (E) {
              if (S.aborted) return;
              const M = this.retries.failed(x, h, Date.now(), this.host.refused(E));
              M !== null && this.lookAgain(M);
              return;
            }
            if (S.aborted) return;
            const k = this.store.answered(h, m, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(r), k !== null && (v ? await this.showRegion(p.pageId, h, k, v, j.blob, S) : this.store.put(h, k, b, j.blob) !== null && this.arrived(p.pageId, h));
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
    o?.ghost && this.viewNow && this.layoutNow && n === Rn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
  async showRegion(t, n, o, r, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), p = this.mounted.get(t), f = this.layoutNow?.pages.find((h) => h.pageId === t);
    if (!d || a.aborted || !p?.ghost || !f || !this.store.usable(n, o)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${r.x / f.width * 100}%`, c.style.top = `${r.y / f.height * 100}%`, c.style.width = `${r.w / f.width * 100}%`, c.style.height = `${r.h / f.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(p), p.region = { image: c, content: o, scale: r.scale, region: r, url: i }, p.ghost.append(c), this.matchRegion(p);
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
const vT = {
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
}, yT = {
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
function bT({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = g.useState(() => {
    const c = Zs(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = vT[e], i = a ? u(a) : e;
  return /* @__PURE__ */ l.jsx(
    ze,
    {
      value: r,
      onChange: (c) => {
        s(c), Is(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(ze.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${yT[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let wT = 0;
function xT(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++wT}`, a = Be(
    s,
    o,
    /* @__PURE__ */ l.jsx(bT, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const jT = zl().catch((e) => ({ error: e })), ST = Qm().catch(() => null), kT = p0();
function _f(e) {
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
let y = _f(null);
function Bf(e) {
  return {
    state: _f(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new qN(), Et = new Y1();
QN(() => Et.writing);
const vr = /* @__PURE__ */ new Map(), fo = [];
let du = 0;
Et.onSettled = (e) => {
  !e.ok && !e.superseded && du++, fo.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), fo.length > 50 && fo.shift(), _b();
};
function uu(e, t) {
  w0(e, t);
}
let fu = !1, wa = !1, Db = 0, zb = 0;
function Fb() {
  wa = !0, zb = Db;
}
let ki = null;
Et.onActiveChange = (e, t) => {
  e && !fu && (wa = !1, t || (ki = Md() === "error" ? Ad() : null)), fu = e, !t && (e ? (wa || h0("info"), uu("ph-circle-notch", "save.working")) : Md() !== "error" && (ki !== null && Ad() === ki && ve(""), ki = null, uu("ph-check-circle", "save.allChangesSaved")));
};
function CT() {
  for (let e = fo.length - 1; e >= 0; e--) {
    const t = fo[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  _b();
}
const ET = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = fo;
function _b() {
  if (!ET) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = fo[fo.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Et.size}, records ${fo.length}` : "no interactions yet";
}
const Vf = "#3366cc";
function NT(e) {
  return typeof e == "string" ? e : null;
}
const Bb = "#111111", Vb = 2, PT = ["rect", "ellipse"];
function TT(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function sm(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function am(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function RT(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let rn = null, Hf = 0, Lt = null, lr = [], $n = null, xa = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function im(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const mt = AN(), cr = mP(Z("command-palette-root"));
let ja = "", Mn = null, ys = "layers", Wr = null;
const IT = SP(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ja,
  history: Mn,
  dock: ys
}, {
  setQuery(e) {
    ja = e, Wt();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], Wt(), gt(), it(), window.matchMedia("(max-width: 720px)").matches && Kf()?.type !== "text" && Qn(!1);
  },
  toggleVisibility(e) {
    const t = y.document && De(Ne(y.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = y.document && De(Ne(y.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    wo("rename", [e]);
  },
  rename(e, t) {
    xo(en.get("rename") ?? null, () => {
      be("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = y.document;
    Wr = e && wo("drag", De(Ne(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Wr && bn.delete(Wr), Wr = null;
  },
  reorder(e, t, n) {
    const o = Wr;
    if (Wr = null, !o) return;
    bn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((i) => [i, o.seen.get(i) ?? ""])), checked: null }, s = n.at === "in" && n.parent === t, a = (i) => {
      const c = De(Ne(i)), d = (S) => c.find(({ layer: j }) => j.id === S), p = d(e), f = d(t), h = (S) => !!S && (S === e || h(d(S)?.parent));
      if (!p || !f || h(t)) return { op: "reorder", id: e, to: n };
      const m = s ? t : f.parent ?? null, v = m === null ? null : d(m)?.layer, b = v ? v.type === "group" ? v.children ?? [] : [] : Ne(i), x = b.filter(({ id: S }) => S !== e), w = s ? x.length : x.findIndex(({ id: S }) => S === t) + 1;
      return b[w]?.id === e ? null : { op: "reorder", id: e, to: m === null ? { at: "root", index: w } : { at: "in", parent: m, index: w } };
    };
    xo(r, () => {
      !yn.size && y.document && !a(y.document) || be("reorder layer", a);
    });
  },
  presses: {
    down: (e) => bs.down(e),
    click: (e) => bs.click(e)
  },
  undo() {
    C.undo.click();
  },
  redo() {
    C.redo.click();
  },
  showDock(e) {
    Qo(e);
  },
  contextMenu(e, t, n) {
    gt(), it(), Ia(t, n);
  }
});
function Hb() {
  return C.canvas.dataset.view !== "moving" && C.canvas.dataset.view !== "loading" && !y.drag && !Lt && !y.editingText && !C.overlay.querySelector(".selection-marquee");
}
K0(Hb);
G0(() => Et.active);
const Zt = ZP(Z("context-menu-root")), C = {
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
}, bs = E1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  mR,
  () => {
    Rc(), Wt();
  }
), wl = C1(Z("selection-tools-root"), C.stageViewport, zs, bs);
m0(
  C.statusChromeRoot,
  (e) => {
    Zb(e);
  },
  (e) => {
    eg(Xb, e), sg(null);
  }
);
g0(Z("agents-indicator-root"));
const Zo = GN({
  openProject: (e) => Ol(e),
  search: () => {
    He("search", async () => {
      await Bc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    fn(), He("open page set", () => OR(e), "read");
  },
  openChanged: (e) => {
    const t = C.projectMenu.parentElement, n = C.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), C.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && C.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
C.projectAdd.addEventListener("click", () => Zo.setOpen());
C.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !C.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Zo.setOpen(!1), C.projectAdd.focus());
});
C.projectMenu.addEventListener("focusout", (e) => {
  if (!C.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || C.projectMenu.contains(t) || C.projectAdd.contains(t) || Zo.setOpen(!1);
});
const MT = sN(), ao = jN(), qb = NN(), qf = wN({
  target() {
    if (ao.isOpen()) return null;
    const e = lt();
    return e && { target: e, page: iw(e) };
  },
  apply: Xf,
  waits(e) {
    jt?.form.isConnected && jt.keep();
    const t = de.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: C.canvas
});
function Ga(e, t, n, o) {
  MT.request(e, t, n, o);
}
function ve(e, t = "info") {
  v0(e, t);
}
const $o = { families: [], faces: [] };
let qi = null;
const To = /* @__PURE__ */ new Map();
let lm = "";
async function He(e, t, n = "write", o) {
  await Et.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: o,
    run: async () => {
      const r = lt();
      try {
        await t();
      } catch (s) {
        const a = s instanceof La;
        throw r && Ue(r) && (a || s instanceof ke && s.code === "versionConflict") && await Rt().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (r) => qt(e, r)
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
  return t ? L0(t, e.document) : Xo(e.project) === e.document ? e.document : null;
}
function Wb(e) {
  if (y.project !== e) throw new ke("editNotSent", "edit not sent", null);
}
function AT(e) {
  if (Wb(e.project), y.document && Ue(e)) return y.document;
  throw new ke("editNotSentPage", "edit not sent", null);
}
function yr(e, t, n = lt(), o) {
  return n ? ei(e, Cs(n, []), t, { done: o }) : Promise.resolve(!1);
}
const LT = {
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
  const t = Sc(e);
  if (t) return t;
  const n = LT[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Ub(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function qt(e, t) {
  Fb(), uu("ph-warning-circle", "save.needsAttention"), ve(Kb(t), "error");
}
class Wf extends Error {
}
function Kb(e) {
  return e instanceof Wf ? e.message : e instanceof ke ? $s(e) : e instanceof up ? u("fonts.noneInstalled") : e instanceof Ou ? pl(e) : e instanceof La ? Ub(e) : u("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const yo = ZN({
  project: () => y.project,
  document: () => y.document,
  say: ve,
  guard: Mr,
  refresh: () => Rt()
}), On = new eT(), la = new $b(C.canvasEmpty), ws = G1({
  project: () => y.project,
  document: () => y.document,
  say: ve,
  guard: He,
  refresh: () => Rt(),
  fontsChanged: (e) => {
    x0(e.families.length);
    const t = JSON.stringify(e);
    qi !== null && qi !== t && (la.invalidate(), fr.invalidate()), qi = t, $o.families = [...e.families], $o.faces = [...e.faces], it();
  }
}, Z("fonts-mantine-mount")), $T = ws.reload().catch(() => {
  qi = "";
}), Wn = y1({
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
  show: oI
}), Gb = Z1({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      pp() && (await k0(e, t, n, o, e), r = !0, await ux(e) && ve(u("projects.created", { id: e })));
    }), r;
  }
}), pu = SE({ say: ve });
aT({
  root: C.canvasEmpty,
  model: On,
  thumbnails: la,
  host: {
    create: (e) => Gb.open(e),
    open: Ol,
    duplicate: hp,
    rename: px,
    remove: hx,
    export: (e) => {
      He("export project", async () => {
        await si(e), de.active?.id === e && y.project === e && y.document && Wn.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => kr(), "read");
    },
    agents: () => {
      pu.open();
    },
    copyConfig: () => {
      pu.copyConfig();
    }
  }
});
C.agents.addEventListener("click", () => {
  mt.isOpen() && mt.close();
}, { capture: !0 });
const Yb = "assemblash-follow-v1";
function Sa() {
  return og(Yb) !== "off";
}
function OT(e = "settings-agents") {
  C.settingFollow.checked = Sa();
  const t = qo(), n = t === "pseudo" ? "en" : t;
  C.settingLanguage.value = n, mt.open(e, { follow: Sa(), language: n });
}
C.settings.addEventListener("click", () => OT());
C.settingLanguage.value = qo();
C.settingLanguage.addEventListener("change", () => {
  Oj(C.settingLanguage.value);
});
Mj(() => {
  Or();
  for (const t of document.querySelectorAll("[data-effect-action]")) {
    const n = t.dataset.effectAction, o = u(n, { effect: t.dataset.effectType ?? "" });
    t.title = o;
    const r = t.querySelector(".sr-only");
    r && (r.textContent = o);
  }
  for (const t of document.querySelectorAll("[data-paint-label-key]")) {
    const n = u(t.dataset.paintLabelKey).toLowerCase();
    t.title = t instanceof HTMLInputElement ? u("canvas.noColor", { label: n }) : u("canvas.removeColor", { label: n });
  }
  for (const t of document.querySelectorAll("[data-resize-handle]"))
    t.setAttribute("aria-label", u("canvas.resizeHandle", { handle: t.dataset.resizeHandle ?? "" }));
  for (const t of document.querySelectorAll("[data-slot-name]"))
    t.title = u("slots.editHint", { name: t.dataset.slotName ?? "" });
  const e = C.canvasImage.dataset.previewName;
  e && (C.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (C.version.textContent = le(Pe(y.document)), Bu(
    `${le(Math.round(y.document.canvas.width))} × ${le(Math.round(y.document.canvas.height))}`
  ), Ps());
});
C.settingFollow.addEventListener("change", () => {
  eg(Yb, C.settingFollow.checked ? "on" : "off"), C.settingFollow.checked && co(!0);
});
C.settingsFontsOpen.addEventListener("click", () => {
  mt.close(), He("fonts", () => kr(!0), "read");
});
const Xb = "assemblash-update-banner-v1";
async function Jb() {
  let e;
  try {
    e = await Xm();
  } catch {
    return;
  }
  Uf(e);
}
function Uf(e) {
  qn.status(e), N0(e), C.settingUpdateCheck.checked = e.consent === "notify", P0(e.consent === null);
  const t = og(Xb), n = e.newer && !!e.latest && t !== e.latest;
  sg(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Zb(e) {
  try {
    const t = await j0(e);
    Uf(t), ve(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    qt(u("updates.saveChoiceFailed"), t), Jb();
  }
}
C.settingUpdateCheck.addEventListener("change", () => {
  Zb(C.settingUpdateCheck.checked ? "notify" : "off");
});
C.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && mt.close();
});
function Dn() {
  return Vo?.ids ?? y.selection;
}
function Kf() {
  if (!y.document || Dn().length !== 1) return null;
  const e = Dn()[0];
  return De(Ne(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function kt() {
  if (!y.document) return [];
  const e = new Set(Dn());
  return De(Ne(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function xs(e, t = !1) {
  const n = nl(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const o = De(Ne(y.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = nl(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function Tt(e) {
  return xs(e) === null;
}
function hu() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = De(Ne(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !Tt(o.layer) || !tp(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function DT(e, t) {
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
      i(), Ia(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let cm = null, mu;
const Qb = "assemblash-pan-hint-v1";
function zT() {
  try {
    return window.sessionStorage.getItem(Qb) !== null;
  } catch {
    return !1;
  }
}
function FT() {
  window.clearTimeout(mu), C.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Qb, "panned");
  } catch {
  }
}
function _T() {
  !y.project || cm === y.project || zT() || (cm = y.project, C.canvasHints.hidden = !1, window.clearTimeout(mu), mu = window.setTimeout(() => {
    C.canvasHints.hidden = !0;
  }, 5e3));
}
let Wi = 0;
async function Rt(e = null, t = !1) {
  const n = y.project;
  if (!n) return;
  const o = ++Wi, r = await Ec(n, e);
  if (o !== Wi || y.project !== n) return;
  const s = await (t ? za : Wu)(n, r);
  o !== Wi || y.project !== n || VT(n, s);
}
const st = /* @__PURE__ */ new Map(), Qt = /* @__PURE__ */ new Map();
Y0({
  wrote(e, t) {
    Qt.get(e)?.wrote(t), ao.close(e);
  },
  took: (e, t, n, o) => Qt.get(e)?.took(t, n, o),
  lostWrite: (e, t) => Qt.get(e)?.lostWrite(t),
  looksFor: (e) => Qt.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Qt.get(e)?.lost(t, n)
});
const ew = new T0();
let ka = !1;
function Ci(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Ec(e, t = null) {
  const n = ew.start(e);
  let o;
  try {
    o = await Td(e, !Qt.has(e));
  } catch (p) {
    throw n(!1), p;
  }
  const r = e === y.project ? y.document?.id ?? null : null, s = Ci(st.get(e), r), a = Ci(st.get(e), null);
  n(!0) && (st.set(e, o), o?.allSteps && !Qt.has(e) && Qt.set(e, new R0(o, o.allSteps)), Fu(e, o?.root ?? null), o && r && Ht.note(e, o.pages, r, !0));
  const i = st.get(e) ?? null, c = t !== null && i?.pages.some((p) => p.pageId === t), d = I0(i, c ? t : Xo(e) ?? _u(e));
  return e === y.project && (r && Fa(e, at({ project: e, document: r })), jl(), xl(), r && !C.canvas.hidden && !Ot && Ci(i, r) !== s && Ps(), Ci(i, null) !== a && Wn.changed(e)), d;
}
function Os(e, t = 0) {
  Ec(e).then((n) => {
    e !== y.project || !y.document || (n !== Xo(e) ? He("follow pages", () => Rt(), "background") : ai && BT(e, y.document.id));
  }).catch((n) => {
    t === 0 && qt("pages", n);
    const o = mr(n) ? void 0 : ba[t];
    o !== void 0 && window.setTimeout(() => {
      e === y.project && Os(e, t + 1);
    }, o);
  });
}
let dm = null;
function BT(e, t) {
  const n = st.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || dm === o || (dm = o, co(!1, { project: e, documentId: t }));
}
function ca() {
  Ht.doubt(), y.project && st.get(y.project) && Os(y.project);
}
function Gf(e) {
  Wn.close(e), Ht.forget(e), st.delete(e), Qt.delete(e), ao.close(e), ew.release(e), Fu(e, null), Fa(e, null);
}
function VT(e, t) {
  y.document && y.document.id !== t.id && (qT(t.id), jt?.keep(), y.drag && Ra(y.drag), y.drag = null, y.selection = [], dn());
  const n = at({ project: e, document: t.id });
  Fa(e, n), _u(e) !== n && Wl(e, n), Ar(t, !0), jl();
}
const Ui = /* @__PURE__ */ new Set();
function xl() {
  if (!y.project) return;
  const e = st.get(y.project), t = document.activeElement, n = (o) => [...Ui].some((r) => r.project === y.project && r.direction === o);
  if (e ? (Qr(C.undo, e.canUndo || n("redo")), Qr(C.redo, e.canRedo || n("undo"))) : Mn && (Qr(C.undo, Mn.position !== 0), Qr(C.redo, Mn.position < Mn.head)), t && (t === C.undo || t === C.redo) && t.disabled) {
    const o = C.undo.parentElement;
    o.tabIndex = -1, o.addEventListener("blur", () => o.removeAttribute("tabindex"), { once: !0 }), o.focus({ preventScroll: !0 });
  }
}
function Qr(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function HT(e, t) {
  const n = st.get(e) ?? null;
  st.set(t, n);
  const o = Qt.get(e);
  o && Qt.set(t, o), Fu(t, n?.root ?? null), Fa(t, Xo(e)), Wl(t, _u(e));
}
function _o() {
  const e = y.project ? st.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function br() {
  return y.project ? Xo(y.project) ?? st.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function jl() {
  const e = y.project ? st.get(y.project) ?? null : null, t = y.project ? Xo(y.project) : null;
  A0({
    index: X0(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: ka,
    open: !!(y.project && y.document)
  });
}
function Nc() {
  const e = y.project ? st.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Pe(t) }] : [];
}
function tw(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = qu(Nc(), y.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function nw(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function qT(e) {
  const t = br();
  if (!y.document || !t || t === e || C.canvas.hidden) return;
  if (Xn(), ti(), y.zoom === null || !y.pan || !dr) {
    y.pan = null;
    return;
  }
  const n = qu(Nc(), t, dr, dr.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const Ht = new Rn(C.pageStack, {
  fetch: (e, t, n, o, r) => tg(
    hr(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Os(e),
  refused: mr,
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
    Mr("show page", () => Pc(e), !1);
  },
  duplicate: (e) => {
    ka || uw(e);
  },
  addAt: (e) => {
    ka || dw(e > 0 ? _o()[e - 1] ?? null : null);
  },
  regions: () => js,
  loading: () => Xa.pendingKey !== null || so.pendingKey !== null
});
function ow(e) {
  const t = y.document;
  if (!y.project || !t) {
    Ht.layout(null);
    return;
  }
  const n = Nc(), o = qu(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === st.get(y.project)?.pages, s = Er().bleed ? (W0(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Ht.layout({ project: y.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Ds(e = Ot !== null || Bo !== 0) {
  if (!y.document || C.canvas.hidden || !io) return;
  const t = Ot, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: io.left - wr.x, y: io.top - wr.y, width: yu.width, height: yu.height };
  rw.draw(y.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: kl * n,
    width: o.width * n,
    height: o.height * n
  }), Ht.look({ rect: o, zoom: kl * n, density: window.devicePixelRatio || 1, moving: e }), bo.viewChanged(), y.drag?.moved && Es(y.drag);
}
const rw = new y0(Z("rulers"), Z("page-marks"));
function sw() {
  C.workspace.classList.toggle("show-rulers", Er().rulers);
}
sw();
Km(() => {
  sw(), dr && ow(dr), Ds(), Ca();
});
let gu = null, ar = null;
const Oo = document.createElement("div");
Oo.id = "guide-readout";
Oo.setAttribute("aria-hidden", "true");
Oo.hidden = !0;
document.body.append(Oo);
function Yf(e) {
  return ar && Ue(ar.target) ? { ...e.canvas, guides: ar.list } : e.canvas;
}
function aw(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const bo = new rP({
  target: lt,
  isShown: (e) => Ue(e) && !C.canvas.hidden,
  page(e) {
    const t = C.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: o } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!Er().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Lp : n < o.top + Lp;
  },
  capture(e, t) {
    try {
      t ? C.canvas.setPointerCapture(e) : C.canvas.hasPointerCapture(e) && C.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    gu = e, Ca();
  },
  commit(e, t) {
    const n = Xf(e, t);
    n && qt("edit guides", n);
  },
  click(e) {
    const t = aw(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], Wt(), it(), gt());
  }
});
function Xf(e, t) {
  if (y.document && Ue(t))
    try {
      const o = J0(e, Yf(y.document));
      ar = { target: t, list: o };
    } catch (o) {
      if (o instanceof Ou) return o;
      throw o;
    }
  const n = ar;
  return (e.kind === "add" || e.kind === "layout") && !Er().guides && Hl("guides"), Ca(), be("edit guides", (o) => M0(e, o.canvas), void 0, t).finally(() => {
    ar === n && (ar = null, Ca());
  }), null;
}
function iw({ project: e, document: t }) {
  return `${e}:${t}`;
}
function Ca() {
  C.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = y.document, t = lt();
  if (Oo.hidden = !gu, !e || !t) return Jd(null);
  const n = Yf(e), o = $a(n), r = gu, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  rw.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (Oo.textContent = r.position !== null ? u("guides.readout", { position: le(r.position) }) : u(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), Oo.style.left = `${r.pointer.x + 14}px`, Oo.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = Er();
  if (a && i) {
    const c = C.overlay.querySelector(".handle-box");
    for (const d of s.filter((p) => Oa(n, p))) {
      const p = document.createElement("div");
      p.className = `guide-grip guide-grip-${d.axis}`, p.dataset.position = String(d.position), p.style.setProperty("--at", fg(n, d)), p.append(document.createElement("span")), p.addEventListener("pointerdown", (f) => bo.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        p.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: v } = h;
          aw(m, v)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: v }));
        });
      C.overlay.insertBefore(p, c);
    }
  }
  Jd({ page: iw(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && bo.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Mr(e, t, n = !0, o = !1) {
  const r = y.project;
  r && await He(e, async () => {
    Wb(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0);
}
const Ea = /* @__PURE__ */ new Set();
function lw(e, t, n) {
  for (const o of Ea)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function cw() {
  return y.project ? { project: y.project, pages: _o() } : null;
}
let Bt = null, Sl = null;
function Ya(e, t, n = cw()) {
  if (n) {
    if (Ea.add(n), n.project !== y.project) return qt(e, new ke("editNotSent", "edit not sent", null));
    Mr(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        ka = !0, jl();
        const s = n.pages, a = await S0(o, await r.change, s);
        lw(o, s, a.pages), await Rt(r.show(a)), ve(r.message(a));
      } finally {
        Ea.delete(n), ka = !1, jl();
      }
    }, !0, !0);
  }
}
function dw(e) {
  Ya("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: fw(n, n.pageIds[0]) })
  }));
}
function uw(e, t) {
  Ya("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.duplicated", { index: fw(n, n.pageIds[0]) })
  }), t);
}
async function Pc(e) {
  if (!y.project) return;
  await Rt(e, !0);
  const n = _o();
  ve(u("pages.shown", { index: n.indexOf(br() ?? "") + 1, count: n.length }));
}
function fw(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const po = document.createElement("input");
po.type = "file";
po.multiple = !0;
po.accept = "image/png,image/jpeg,image/webp,image/gif";
po.hidden = !0;
document.body.append(po);
po.addEventListener("change", () => {
  const e = [...po.files ?? []];
  po.value = "";
  const t = Sl ?? Bt;
  if (Sl = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  Ya("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Du(s, at({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Fe("pages.imagesAdded", a.pageIds.length)
  }), o);
});
Z0({
  previous: () => fm(-1),
  next: () => fm(1),
  // These name the page that the person saw, also when the action waits.
  add: () => dw(br()),
  menuOpens: () => {
    Bt && (Bt !== Sl && Ea.delete(Bt.basis), Bt.content && bn.delete(Bt.content));
    const e = br(), t = cw(), n = $r(lt());
    Bt = e && t ? { page: e, basis: t, content: n } : null, t && Ea.add(t), n && bn.add(n);
  },
  duplicate: () => {
    Bt && uw(Bt.page, Bt.basis);
  },
  addImages: () => {
    Sl = Bt, po.click();
  },
  moveUp: () => um(-1),
  moveDown: () => um(1),
  remove: () => {
    Bt && WT(Bt);
  }
});
function WT({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && bn.add(o), Ya("remove page", (r, s) => {
    o && bn.delete(o);
    const a = r.indexOf(e), i = st.get(s);
    if (!i || a < 0) throw new ke("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === br() ? bj(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new ke("versionConflict", "the page is not known", null);
    return { change: (async () => (await wj([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => u("pages.removed") };
  }, t);
}
function um(e) {
  if (!Bt) return;
  const { page: t, basis: n } = Bt;
  Ya("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => u("pages.moved", { index: s + 1 }) };
  }, n);
}
function fm(e) {
  Mr("show page", async () => {
    const t = _o()[_o().indexOf(br() ?? "") + e];
    t && await Pc(t);
  }, !1);
}
function Ar(e, t = !1) {
  y.document && e.id !== y.document.id && (xr(), Al?.());
  const n = es !== null && Pe(e) === es.version && (es.revision ?? dt(e)) === dt(e), o = document.activeElement, r = Na.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = jw(e);
  if (!(s && n) && !r && y.selection.length && o instanceof HTMLElement && ga(o, Pa())) {
    const h = Qe === o && Tc(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && Ew(es.from, Dt(e)), e !== pm && (pm = e, Kn += 1, hg());
  const a = y.document;
  y.document = e, np(e), bo.pageChanged(), Cb(e);
  const i = a !== e && (!a || Pe(a) !== Pe(e) || JSON.stringify(a) !== JSON.stringify(e));
  y.project && st.get(y.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Ht.store.note(Rn.key(y.project, e.id), { version: Pe(e) }, i && a?.id === e.id), de.active && i && (de.active.record.thumbnailRevision++, kn()), ig(y.project, e);
  const c = new Set(De(Ne(e)).map(({ layer: h }) => h.id));
  y.selection.every((h) => c.has(h)) || (y.selection = y.selection.filter((h) => c.has(h))), C.version.textContent = le(Pe(e)), C.canvasEmpty.hidden = !0, C.canvas.hidden = !1, C.canvasControlsRoot.hidden = !1, Eu && (Eu = !1, Yo(!0, !1)), _T(), Bu(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [];
  const { drag: d } = y;
  ($n !== null || d && i) && Pe(e) !== $n && (dn(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const p = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, f = p !== bu;
  bu = p, YT(e), Ps(), Zf(), f ? jo() : Qf(), Wt(), gt(), $w(), jt?.form.isConnected && !y.selection.length && jt.target.project === y.project && jt.target.document === e.id ? jt.follow(e) : it(s), pw(t);
}
function pw(e = !1) {
  !e && y.project && st.get(y.project) && Os(y.project), UT().catch((t) => qt("presets", t)), pR().catch((t) => qt("history", t));
}
let vu = 0;
async function UT() {
  if (!y.project) return;
  const e = ++vu, t = await z0(y.project);
  e === vu && (y.presets = t);
}
const KT = 110, hw = 96, GT = 96;
let Ot = null, ho = 0, Bo = 0, kl = 1, wr = { x: 0, y: 0 }, Jf = null, yu = { width: 0, height: 0 }, dr = null, io = null, bu = null;
function In() {
  C.canvas.dataset.view = Ot !== null || Bo !== 0 ? "moving" : Xa.pendingKey !== null || so.pendingKey !== null ? "loading" : "settled";
}
function mw() {
  In(), Ht.pump();
}
const Xa = new By({ onIdle: mw }), so = new By({ onIdle: mw });
let Ys = 0, Cl = null, Kn = 0, pm = null, js = !1, hm = null, oa = null, mo = null, ur = null, Ki = null;
async function gw() {
  await Promise.all([Xa.idle(), so.idle(), Ht.idle()]);
}
function YT(e) {
  if (!y.project) return;
  const t = Rn.key(y.project, e.id);
  if (Ki === t) return;
  const n = Ki !== null;
  if (Ki = t, !n) return;
  Ss(), El(null), mo = null;
  const o = Ht.held(y.project, e.id, Lr());
  o && (El(o.url), mo = { project: y.project, revision: Kn, scale: o.scale });
}
function El(e) {
  const t = C.canvasImage.src;
  e === null ? C.canvasImage.removeAttribute("src") : C.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Ht.store.owns(t) && URL.revokeObjectURL(t);
}
function Zf(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Pe(y.document), o = Kn, r = Lr(), s = Nc().length > 1 ? Rn.key(t, y.document.id) : null, a = s === null ? null : Ht.store.content(s);
  Cl = r, Ys += 1;
  const i = Ys;
  Xa.request(`${t}
${n}
${r}
${Ys}`, async (c) => {
    let d;
    try {
      d = await tg(hr(t, n, r, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || lg(v)) return;
      e === 0 && qt("preview", v);
      const b = mr(v) ? void 0 : ba[e];
      if (b === void 0) {
        Ys === i && !mr(v) && (Cl = null);
        return;
      }
      window.setTimeout(() => {
        Ys === i && y.project === t && Kn === o && Zf(e + 1);
      }, b);
      return;
    }
    const p = y.document;
    if (c.aborted || y.project !== t || !p || Kn !== o)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? Ht.store.answered(s, a, h) : null;
    El((s !== null && m !== null ? Ht.store.put(s, m, r, f) : null) ?? URL.createObjectURL(f)), mo = { project: t, revision: o, scale: r }, !y.drag && ($n === null || n >= $n) && dn(), C.canvasImage.dataset.previewName = p.name ?? t, C.canvasImage.alt = u("canvas.previewAlt", { name: p.name ?? t }), ur && !yw() && Ss(), bw(), CT();
  }), In();
}
function XT() {
  !y.document || Lr() === Cl || Zf();
}
function zs() {
  const e = window.getComputedStyle(C.stage), t = (n) => {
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
function Ja(e = zs()) {
  if (!y.document) return 1;
  const t = Math.max(1, C.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, C.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function Za() {
  return y.zoom ?? Ja();
}
function Lr() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Vy(y.document.canvas, Za() * e);
}
function vw() {
  return kl * (window.devicePixelRatio || 1);
}
function yw() {
  return !js || !y.document || C.canvas.hidden ? !1 : Hy(Lr(), vw());
}
function Ss() {
  const e = ur;
  ur = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function bw() {
  const e = ur;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Kn, n = mo !== null && mo.project === e.project && mo.revision === e.revision;
  e.image.hidden = !(t || n);
}
function mm() {
  js && (js = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Ss());
}
function Qf() {
  if (!y.project || !y.document || C.canvas.hidden || !yw()) {
    so.cancel();
    const p = y.document ? Lr() : 0;
    (!js || !y.document || C.canvas.hidden || mo !== null && mo.scale >= p) && Ss(), In();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Pe(y.document), o = Kn, r = window.devicePixelRatio || 1, s = vw(), a = qy(t, ip(C.canvas), jr()), i = a && Wy(t, a, s, Math.round(GT * r));
  if (!a || !i) {
    so.cancel(), Ss(), In();
    return;
  }
  const c = ur;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Uy(c.region, a, t, 0.5 / i.scale)) {
    so.cancel(), In();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === hm) {
    so.cancel(), In();
    return;
  }
  so.request(d, async (p) => {
    let f;
    try {
      const w = await Vl(
        hr(e, n, i.scale, { region: i, encode: "fast" }),
        p
      ), S = $1(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (S && !Ph(S, i.pixels)) {
        mm();
        return;
      }
      f = URL.createObjectURL(w);
    } catch (w) {
      if (p.aborted || lg(w)) return;
      w instanceof ke && w.code === "previewTooLarge" ? hm = d : mr(w) ? qt("preview", w) : JT(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), v = p.aborted || y.project !== e || !y.document || Kn !== o, b = m && Ph({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !b && mm(), v || !b) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = ur;
    ur = { project: e, revision: o, region: i, url: f, image: h }, oa = null, bw(), C.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), In();
}
function JT(e, t) {
  const n = { key: e, count: oa?.key === e ? oa.count + 1 : 1 };
  n.count === 1 && qt("preview", t);
  const o = ba[n.count - 1];
  oa = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    oa === n && Bo === 0 && Qf();
  }, o);
}
function ZT() {
  y.document && qy(y.document.canvas, ip(C.canvas), jr()) && XT(), Qf();
}
function Wt() {
  IT.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    pressed: bs.held(),
    query: ja,
    history: Mn,
    dock: ys,
    thumbnails: QT()
  });
}
let gm = null, vm = null;
function QT() {
  return y.project !== gm && (gm = y.project, Q0(y.project)), !y.project || !y.document || (y.document !== vm && (vm = y.document, hg()), De(Ne(y.document)).length > ej) ? null : {
    project: y.project,
    version: Pe(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function ep(e, t) {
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
function tp(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return ep(e, t);
}
function gt() {
  wl.reposition();
  for (const c of [...C.overlay.children])
    (!y.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ca(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = De(Ne(y.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const p = tp(n, d);
    return p ? [{
      layer: c,
      x: c.transform.x + p.x,
      y: c.transform.y + p.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (p) => {
      p.shiftKey || p.ctrlKey || p.metaKey ? y.selection = y.selection.includes(c.layer.id) ? y.selection.filter((f) => f !== c.layer.id) : [...y.selection, c.layer.id] : y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Wt(), it(), gt();
    }), d.addEventListener("dblclick", (p) => {
      p.stopPropagation(), Sr(c.layer.id);
    }), d.addEventListener("contextmenu", (p) => {
      p.preventDefault(), y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Wt(), it(), gt(), Ia(p.clientX, p.clientY);
    }), DT(d), C.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => y.selection.includes(c.id));
  if (r.length === 0) return;
  rp(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : kc(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Ia(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => Tt(c))) {
    a.addEventListener("pointerdown", (d) => Sd(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const p = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      p && Sr(p.id);
    }), hu() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of hu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const p = document.createElement("button");
      p.type = "button", p.className = `resize-handle handle-${d}`, p.dataset.handle = d, p.dataset.resizeHandle = d, p.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), p.title = u("canvas.resizeHelp"), p.setAttribute("aria-description", p.title), p.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", p.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), Sd(f, r, "resize", d);
      }), a.append(p);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Sd(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => xs(c)).filter(Boolean).join("; ");
  C.overlay.append(a);
}
C.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== C.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let jt = null;
const Gi = /* @__PURE__ */ new Map();
function ym(e) {
  return gb(e.canvas, [...Gi].filter(([, t]) => t === e.id).map(([t]) => t));
}
let Ei = null;
const eR = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ni = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function tR(e) {
  const t = lt();
  if (!y.document || !t) return;
  let n = ym(y.document), o = y.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = FN(r?.get(t.document), n);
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
    ...Yr.map((T) => `<fieldset class="canvas-insets" id="canvas-${T}" aria-describedby="canvas-${T}-hint"><legend data-i18n="${Ni[T].label}"></legend><p id="canvas-${T}-hint" class="hint" data-i18n="${Ni[T].hint}"></p><div id="canvas-${T}-linked-mount"></div><div class="property-grid">${Tn.map((D) => `<div class="field" id="canvas-${T}-${D}-mount"></div>`).join("")}</div><div id="canvas-${T}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const T of a.querySelectorAll(".canvas-insets [data-i18n]"))
    T.textContent = u(T.dataset.i18n);
  const i = (T) => a.querySelector(`#${T}`), c = (T) => {
    let D = T();
    return Ee.push(() => D()), () => il(() => {
      D(), D = T();
    });
  }, d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (T, D) => {
    T.disabled = !D, D ? T.removeAttribute("data-disabled") : T.setAttribute("data-disabled", "true");
  }, v = (T) => T === "width" ? u("canvas.widthPx") : T === "height" ? u("canvas.heightPx") : u(`canvas.side.${T.split(".")[1]}`);
  for (const T of ml) {
    const D = `canvas-${T.replace(".", "-")}`;
    Ee.push(Jt(i(`${D}-mount`), {
      id: D,
      label: () => v(T),
      value: gs(s, n, T),
      type: "number",
      step: "any",
      ...T.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(T) === H) return;
        const L = H;
        d.set(T, L), p.set(L, T), O();
      },
      onCommit: () => {
      }
    }));
  }
  const b = { margins: wi(s, n, "margins"), bleed: wi(s, n, "bleed") }, x = {}, w = Object.fromEntries(Yr.map((T) => [T, c(() => ia(i(`canvas-${T}-linked-mount`), {
    id: `canvas-${T}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: b[T],
    onChange(D) {
      if (b[T] = D, !D || wi(s, n, T)) return;
      const H = Tn.filter((W) => !s.texts[`${T}.${W}`]?.bad), L = [x[T], ...H].find((W) => W && H.includes(W));
      if (!L) return;
      const V = gs(s, n, `${T}.${L}`);
      for (const W of Tn) S(`${T}.${W}`, V);
      q();
    }
  }))]));
  for (const T of Yr)
    Ee.push(St(i(`canvas-${T}-clear-mount`), {
      id: `canvas-${T}-clear`,
      label: () => u(Ni[T].clear),
      variant: "subtle",
      onClick() {
        for (const D of Tn) S(`${T}.${D}`, "");
        q();
      }
    }));
  function S(T, D) {
    const H = d.get(T);
    H && (H.value = D), _h(s, n, T, D, !1);
  }
  let j = "#ffffff", k = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  E();
  const M = c(() => Rb(i("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(T) {
      T === void 0 ? delete s.badColor : s.badColor = T, O();
    },
    onCommit(T) {
      j = T, k && (k = !1, A()), nu(s, n, j, k), O();
    }
  })), A = c(() => ia(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: k,
    onChange(T) {
      k = T, T && s.badColor !== void 0 && (delete s.badColor, M()), nu(s, n, j, k), O();
    }
  }));
  let P = n.backgroundImage ?? null;
  const $ = c(() => _P(i("canvas-background-image-mount"), {
    assets: o,
    value: P,
    onChange(T) {
      P = T, be(T ? "set canvas background image" : "clear canvas background image", T ? { op: "updateCanvas", backgroundImage: T } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(T) {
      const D = P?.fit ?? "fill";
      yr("upload canvas background image", async (H, L) => {
        const { asset: V, revision: W } = await rx(H, L, T);
        return Nr(H.project, at(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: D } }, Pe(L), !1, W);
      }, t);
    }
  })), R = HP(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (T) => {
    s.anchor = T, O();
  });
  Ee.push(R.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Ei?.document === t.document && (_.textContent = Ei.message, _.hidden = !1), Ei = null, Ee.push(St(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (T) => {
      h = T, O();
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
      f = T, O();
    },
    onClick: () => {
    }
  }));
  function O() {
    if (!f || !h || d.size < ml.length) return;
    for (const [H, L] of d) {
      const V = $N(s, n, H);
      L.setCustomValidity(V ? u(eR[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), B.disabled = !gl(s), R.setState(s.anchor ?? "top-left", !gl(s));
    const T = ON(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? u("canvas.transparentBackground") : typeof V == "string" ? V : u("paint.gradient");
        return `${u("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${u(Ni[H.split(".")[0]].label)} ` : ""}${v(H)}: ${ms(n, H) || "–"}`;
    }), D = T.length ? u("canvas.overtaken", { fields: T.join(", ") }) : "";
    z.textContent !== D && (z.textContent = D), z.hidden = !D, m(f, !md(s)), m(h, !md(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", O();
  }
  const F = (T) => {
    const D = T.target, H = D instanceof HTMLInputElement ? p.get(D) : void 0;
    if (H && D instanceof HTMLInputElement) {
      (T.type === "input" || !s.texts[H]?.bad) && _h(s, n, H, D.value, D.validity.badInput);
      const L = Yr.find((V) => H.startsWith(`${V}.`));
      if (L && T.type === "input" && (x[L] = H.split(".")[1]), L && b[L] && T.type === "input" && !D.validity.badInput)
        for (const V of Tn) `${L}.${V}` !== H && S(`${L}.${V}`, D.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (T) => {
    T.preventDefault();
    const D = s.badColor !== void 0;
    s = tu(), _.hidden = !0, D && M(), y.document?.id === t.document && N(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (T) => {
    if (T.preventDefault(), O(), !f || f.disabled || !a.reportValidity()) return;
    const D = DN(s, n);
    if (D) {
      _.textContent = u(
        D.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(D.total), size: le(D.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = tu(), Gi.set(H, t.document), n = gb(n, [H]), q(), I(), be("update canvas", (V) => Of(H, V.canvas), (V) => {
      Gi.delete(H);
      const Q = Ue(t) && jt?.target.document === t.document;
      Q && jt.keep(), r?.set(t.document, zN(H, r.get(t.document))), Q && (L && V instanceof ke && mr(V) && (Ei = { document: t.document, message: $s(V) }), jt = null, it());
    }, t).finally(() => {
      Gi.delete(H) && y.document?.id === t.document && jt?.form.isConnected && jt.target.document === t.document && jt.follow(y.document);
    });
  });
  function I() {
    md(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function N(T) {
    const D = { color: j, transparent: k }, H = n;
    n = ym(T), mb(s, n);
    for (const [V, W] of d) {
      const Q = ms(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of Yr) {
      const W = wi(s, n, V), Q = Tn.some((ee) => s.texts[`${V}.${ee}`]);
      W === b[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (b[V] = W, w[V]());
    }
    E(), !xd(D.color, j) && !a.querySelector("[data-unapplied-paint]") && M(), D.transparent !== k && A();
    const L = n.backgroundImage ?? null;
    (!xd(L, P) || !xd(o, T.assets ?? [])) && (P = L, o = T.assets ?? [], $()), O();
  }
  jt = { target: t, form: a, follow: N, keep: I }, O(), e.append(a);
}
function as(e, t) {
  const n = xT(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return xw.push(n.destroy), n.body;
}
const ww = [], Ee = [], xw = [];
let Do = 0;
function wd(e, t, n, o, r, s, a, i, c = !1) {
  Ee.push(Rb(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function xd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function bm(e, t) {
  const n = W1({ store: () => $o }, (o) => {
    be("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return ww.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let wm = "";
function nR(e) {
  const t = e.map((n) => n.id).join(",");
  t !== wm && e.length === 1 && e[0]?.type === "text" && (Qo("properties"), window.matchMedia("(max-width: 720px)").matches && !is() && Qn(!0)), wm = t;
}
let Nl = !1;
const Na = kN(
  (e) => e instanceof Element && [C.inspector, C.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = $r(lt());
    return e && y.document ? { basis: e, doc: Dt(y.document) } : null;
  },
  () => {
    Nl && (Nl = !1, it());
  }
);
function oR(e, t) {
  const n = Na.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return $r(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = y.document && Ue(e) ? Go(Dt(y.document)) : /* @__PURE__ */ new Map(), s = Go(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [p, f] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!p || !f))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(p[h]) !== JSON.stringify(f[h]) && (o.broken = !0);
  }
  return o;
}
function Go(e) {
  return new Map(De(Ne(e)).map(({ layer: t }) => [t.id, t]));
}
let Pl = "", Tl = null;
const Rl = (e = y.document) => `${y.project}
${e?.id}
${y.selection.join()}`, rR = "[data-inspector-field], [data-paint-solid]", Tc = (e) => e instanceof HTMLElement && e.matches(rR) && !e.closest("form, .slot-row"), Pa = () => [C.inspector, C.advancedInspector, C.positionFields], sR = new SN(Pa);
function jw(e = y.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !y.selection.length || Pl !== Rl(e)) return null;
  const n = ga(t, Pa());
  if (!n || n === t && !t.matches(Zd)) return null;
  const o = Qe === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = zh(n, Pa()), c = n === t ? null : Oh(n), d = c && zh(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const p = i(), f = d && p ? Oh(p) : null;
      return d ? f && d(f) : p;
    }
  };
}
const aR = ["text", "search", "url", "tel", "password", "textarea"];
function Sw(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const p = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(p)) {
      (!p || p === document.body || p.matches("[data-paint-trigger]")) && requestAnimationFrame(() => Sw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !aR.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function it(e = jw()) {
  Tl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      Tl = t, Rc(), C.positionFields.contains(t) || ni(kt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && Jh(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && Zh(e.home.dataset.paintTrigger ?? null), iR(), Jh(null), Zh(null), !e || Pl !== Rl()) return;
  Sw(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === Tl && window.setTimeout(() => {
    Tl && it();
  }, 0);
});
function iR() {
  const e = Na.held();
  if (e && Ue(e.basis.target)) {
    Nl = !0, Rc(), ni(kt());
    return;
  }
  Na.drop(), Nl = !1, il(lR);
}
function lR() {
  Pl !== Rl() && NP(), Pl = Rl(), jt?.keep(), jt = null;
  for (const R of ww.splice(0)) R.destroy();
  for (const R of Ee.splice(0)) R();
  for (const R of xw.splice(0)) R();
  Yd(C.inspector), Yd(C.advancedInspector), C.inspector.replaceChildren(), C.advancedInspector.replaceChildren();
  let e = C.advancedInspector;
  const t = (R) => (e = as(C.advancedInspector, R), e), n = kt(), o = n.length === 1 ? n[0] ?? null : null;
  nR(n);
  const r = n.map((R) => R.id).join(",");
  if (r !== lm && (To.clear(), lm = r), ni(n), C.inspector.hidden = n.length === 0, Rc(), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), y.document) {
      const B = as(C.advancedInspector, "Canvas");
      tR(B);
      const z = lt();
      z && Ee.push(dN(as(C.advancedInspector, "Guides"), (_) => {
        const O = Xf(_, z);
        return O && pl(O);
      }, (_) => ve(_, "error"), qf.open));
    }
    return;
  }
  const s = n.some((R) => !Tt(R));
  let a = 0;
  const i = (R, B, z, _ = s, O = "toolbar-action", q, F = !1) => {
    const I = document.createElement("span");
    return I.className = "inspector-button-host", I.style.display = "contents", Ee.push(St(I, {
      id: `inspector-action-${++a}`,
      label: () => u(R),
      icon: B,
      className: O,
      iconOnly: F,
      tooltip: !0,
      disabled: _,
      onMount(N) {
        q?.(N);
      },
      onClick: z
    })), I;
  };
  if (o?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(im("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const B = bm(o, s);
    R.append(B.root), C.inspector.append(R);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(Jt(z, {
      id: "toolbar-font-size",
      label: () => u("editor.fontSize"),
      title: () => u("editor.fontSize"),
      value: String(o.fontSize),
      type: "number",
      size: "xs",
      min: 1,
      disabled: s,
      className: "toolbar-font-size",
      onCommit: (q) => {
        be("change font size", {
          op: "update",
          id: o.id,
          fontSize: Number(q)
        });
      }
    })), C.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", wd(
      _,
      "text-color",
      u("editor.textColour"),
      o.color ?? "#000000",
      s,
      (q) => {
        be("change colour", { op: "update", id: o.id, color: q });
      },
      "toolbar-colour",
      void 0,
      !0
    ), C.inspector.append(_);
    for (const [q, F] of [
      ["left", "ph-text-align-left"],
      ["center", "ph-text-align-center"],
      ["right", "ph-text-align-right"],
      ["justify", "ph-text-align-justify"]
    ]) {
      const I = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[q], N = i(I, F, () => {
        be(`align text ${q}`, { op: "update", id: o.id, align: q });
      }, s, "icon-button toolbar-icon", (T) => {
        const D = (o.align ?? "left") === q;
        T.dataset.textAlign = q, T.classList.toggle("selected", D), T.setAttribute("aria-pressed", String(D));
      }, !0);
      C.inspector.append(N);
    }
    const O = document.createElement("span");
    O.className = "toolbar-divider", C.inspector.append(O);
  } else {
    const R = document.createElement("span");
    R.className = "selection-label", n.length === 1 ? R.textContent = o?.type ?? u("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = Fe("editor.layerCount", n.length)), C.inspector.append(R);
  }
  const c = n.map((R) => R.id);
  if (C.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      be("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      be("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => So(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const R = i("layers.groupButton", "ph-stack", () => {
      be("group", { op: "group", ids: c });
    });
    R.toggleAttribute("data-once", !0), C.inspector.append(R);
  }
  if (C.inspector.append(i("editor.duplicate", "ph-copy", () => {
    wn("duplicate", c.map((R) => ({ op: "duplicate", id: R })));
  })), !o) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    R.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = z ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = xs(o);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const p = (R, B, z, _ = "number", O, q, F = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ee.push(Jt(I, {
      id: q ?? `field-${R.replaceAll(".", "-")}`,
      label: () => u(R),
      value: B,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: O,
      scrub: R === "properties.fontSize" ? { min: 1 } : R === "properties.cornerRadius" || R === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const T = z(N);
        T && be(`change ${u(R)}`, T);
      }
    })), e.append(I);
  }, f = (R, B, z, _, O, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(Jt(F, {
      id: B,
      label: () => u(R),
      value: z,
      className: B,
      disabled: d !== null || q,
      options: _,
      onCommit: O
    })), e.append(F);
  }, h = (R, B, z, _, O) => {
    const q = document.createElement("div");
    q.className = "field paint-field", wd(
      q,
      B,
      u(R),
      z,
      d !== null,
      (F) => {
        const I = _(F);
        I && be(`change ${u(R)}`, I);
      },
      B,
      O ? {
        label: u("canvas.none"),
        className: O.className,
        title: u("canvas.removeColor", { label: u(R).toLowerCase() }),
        disabled: O.disabled,
        onClear: O.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const R = document.createElement("span");
    R.style.display = "contents", Ee.push(St(R, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Sr(o.id)
    })), e.append(R);
    const B = $o.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const O = document.createElement("span");
    if (O.className = "current-font-face", O.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, O), B) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const V = $o.faces.find(
        (W) => W.family === o.fontFamily && W.weight === (o.fontWeight ?? 400) && W.style === (o.fontStyle ?? "normal")
      );
      if (V)
        Gy(L, V);
      else {
        const W = document.createElement("span");
        W.className = "font-specimen-status", W.textContent = u("fonts.previewUnavailable"), L.append(W);
      }
      z.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = u("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(St(V, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => kr(!0), "read");
        }
      })), z.append(L, V);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(im("properties.font"));
    const F = bm(o, d !== null);
    q.append(F.root), e.append(q), p("properties.fontSize", String(o.fontSize), (L) => ({ op: "update", id: o.id, fontSize: Number(L) })), p("properties.lineHeight", String(o.lineHeight ?? 1.2), (L) => ({ op: "update", id: o.id, lineHeight: Number(L) })), p("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (L) => ({ op: "update", id: o.id, paragraphSpacing: Number(L) }));
    const I = Yy(o.fontFamily, $o.faces);
    if (I.length) {
      const L = o.fontWeight ?? 400, V = o.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...I.filter((Q) => Q.style === V).map((Q) => Q.weight),
        L
      ])].sort((Q, ee) => Q - ee);
      f(
        "properties.weight",
        "font-weight",
        String(L),
        W.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          be("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      p("properties.weight", String(o.fontWeight ?? 400), (L) => ({ op: "update", id: o.id, fontWeight: Number(L) }));
    p("properties.letterSpacing", String(o.letterSpacing ?? 0), (L) => ({ op: "update", id: o.id, letterSpacing: Number(L) }));
    const N = o.fontStyle ?? "normal", T = o.fontWeight ?? 400, D = I.filter((L) => L.weight === T).map((L) => L.style === "oblique" ? "italic" : L.style), H = I.length ? [.../* @__PURE__ */ new Set([...D, N])] : [N];
    if (f(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        be("change font style", { op: "update", id: o.id, fontStyle: L });
      }
    ), f(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        be("change vertical align", { op: "update", id: o.id, verticalAlign: L });
      }
    ), h(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (L) => ({ op: "update", id: o.id, color: L })
    ), h(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (L) => Ro(`change ${u("properties.strokeColour")}`, o.id, (V) => ({ stroke: { width: 1, ...Ur(V), color: L } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        be("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), p("properties.strokeWidth", String(o.stroke?.width ?? 1), (L) => Ro(`change ${u("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: "#000000", ...Ur(V), width: Number(L) } }))), y.project && y.document) {
      const L = Sm(y.project, y.document, o), V = document.createElement("div");
      e.append(V), Ee.push(DP(V, {
        capture: L,
        layer: o,
        drafts: vr,
        disabled: d !== null,
        version: () => y.document?.id === L.document ? Pe(y.document) : L.version,
        fonts: { store: () => $o },
        submit: wR,
        reload: async () => {
          const W = await Et.outcome("reload runs", async () => {
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const Q = await za(L.project, at(L));
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ee = De(Ne(Q)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(u("runs.notSent"));
            vr.set(Cc(L), Mb(Sm(L.project, Q, ee))), Ar(Q);
          }, { reads: !0 });
          return W.status === "refused" ? String(W.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const v = (R, B, z) => {
    const _ = `transform-${R.split(".").at(-1)}`, O = document.createElement("div");
    O.className = "field", Ee.push(Jt(O, {
      id: _,
      label: () => u(R),
      value: B,
      type: "number",
      scrub: R === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : R === "properties.width" || R === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && be(`change ${u(R)}`, F);
      }
    })), m.append(O);
  }, b = o.transform;
  if (v("properties.x", String(b.x), (R) => xm(o, { x: Number(R) })), v("properties.y", String(b.y), (R) => xm(o, { y: Number(R) })), v("properties.width", String(b.width), (R) => jm(o, { width: Number(R) })), v("properties.height", String(b.height), (R) => jm(o, { height: Number(R) })), v("properties.rotation", String(b.rotation ?? 0), (R) => ({ op: "rotate", id: o.id, degrees: Number(R) })), v("properties.opacity", String(o.opacity ?? 1), (R) => ({ op: "update", id: o.id, opacity: Number(R) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    tj.map((R) => ({ value: R, label: R })),
    (R) => {
      be("change fit", { op: "update", id: o.id, fit: R });
    }
  ), o.type === "image")) {
    const R = am(o), B = RT(o), z = B?.width ?? null, _ = B?.height ?? null, O = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = O ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = u(F), e.append(q);
    const I = R ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (L, V, W, Q) => {
      p(L, String(W), (ee) => Q(Number(ee)), "number", void 0, V, !O);
    }, T = (L) => (V) => {
      !Number.isFinite(V) || (L === "width" || L === "height") && V <= 0 || be(`change ${u("canvas.cropX")}`, (W) => {
        const Q = Go(W).get(o.id);
        if (Q?.type !== "image") return null;
        const ee = { ...I, ...am(Q) ?? {}, [L]: V };
        return ee.width > 0 && ee.height > 0 ? { op: "update", id: o.id, crop: ee } : null;
      });
    };
    N("canvas.cropX", "crop-x", I.x, T("x")), N("canvas.cropY", "crop-y", I.y, T("y")), N("canvas.cropWidth", "crop-width", I.width, T("width")), N("canvas.cropHeight", "crop-height", I.height, T("height"));
    const D = document.createElement("div");
    D.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(St(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        be("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), D.append(H), e.append(D);
  }
  const x = O0(o);
  if (x) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = u("generated.inspectorHint"), e.append(R), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Ym.map((O) => ({ value: O, label: u(db[O]) })),
        (O) => {
          O !== _ && yr(
            "change chart type",
            (q, F) => Op(
              q.project,
              at(q),
              o.id,
              { chartType: O },
              Pe(F),
              dt(F)
            ),
            void 0,
            (q) => ve(u("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ee.push(St(z, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = lt(), O = wo("dialog", [o.id]);
        !_ || !O || qb.replace(x.kind, x.spec, (q) => "spec" in q ? sx(
          "replace generated spec",
          _,
          O,
          (F, I) => Op(
            F.project,
            at(F),
            o.id,
            { spec: q.spec },
            Pe(I),
            dt(I)
          ),
          (F) => ve(u("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const R = zu(o), B = o.stroke?.color ?? Bb, z = o.stroke?.width ?? Vb, _ = (L, V, W, Q, ee, ue) => {
      const pe = document.createElement("div");
      pe.className = "field shape-field";
      const Le = document.createElement("span");
      Le.dataset.i18n = L, Le.textContent = u(L);
      const se = document.createElement("span");
      se.className = "shape-paint", wd(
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
    _(
      "properties.fill",
      "shape-fill",
      o.fill ?? Vf,
      !!o.fill,
      (L) => ({ op: "update", id: o.id, fill: L }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (L) => Ro(`change ${u("properties.stroke")}`, o.id, (V) => ({ stroke: { width: z, ...Ur(V), color: L } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), p(
      "properties.strokeWidth",
      String(z),
      (L) => Ro(`change ${u("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: B, ...Ur(V), width: Number(L) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), R === "rect" && p(
      "properties.cornerRadius",
      String(D0(o)),
      (L) => ({ op: "update", id: o.id, cornerRadius: Number(L) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const O = (L, V) => {
      const W = To.get(V);
      if (!W) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${V}-note`, Q.textContent = W, L.append(Q);
    }, q = (L) => (V) => {
      To.set(
        L,
        V instanceof ke ? $s(V) : String(V)
      ), it();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const I = o.shape, N = R === "path" && typeof I.d == "string" ? I.d : "";
    Ee.push(Jt(F, {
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
        V && (To.delete("path-d"), be("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: V }
        }, q("path-d")));
      }
    })), O(F, "path-d"), e.append(F);
    const T = document.createElement("div");
    T.className = "field shape-field shape-dash-row";
    const D = (o.stroke?.dashArray ?? []).join(", ");
    Ee.push(Jt(T, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: D,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const V = L.trim();
        To.delete("dash");
        const W = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (W.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          To.set("dash", u("canvas.dashPositiveError")), it();
          return;
        }
        if (W.length > $p) {
          To.set("dash", u("canvas.dashMaxError", { count: $p })), it();
          return;
        }
        Ro("change dash pattern", o.id, (Q) => ({
          stroke: { color: B, width: z, ...Ur(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), O(T, "dash"), e.append(T);
    const H = (L, V, W, Q) => {
      const ee = o.stroke?.[W], ue = typeof ee == "string" ? ee : null, pe = ue && !Q.includes(ue) ? [...Q, ue] : [...Q];
      f(L, V, ue ?? Q[0] ?? "", pe.map((Le) => ({ value: Le, label: Le })), (Le) => {
        Ro(`change ${u(L).toLowerCase()}`, o.id, (se) => ({
          stroke: { color: B, width: z, ...Ur(se), [W]: Le }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), R === "line") {
      const L = (V, W, Q) => {
        const ee = I[Q], ue = typeof ee == "string" && ee !== "none" && !["arrow", "circle"].includes(ee) ? ["none", "arrow", "circle", ee] : ["none", "arrow", "circle"];
        f(
          V,
          W,
          typeof ee == "string" ? ee : "none",
          ue.map((pe) => ({ value: pe, label: pe })),
          (pe) => {
            be(`change ${u(V).toLowerCase()}`, {
              op: "update",
              id: o.id,
              [Q]: pe
            });
          }
        );
      };
      L("properties.markerStart", "shape-marker-start", "markerStart"), L("properties.markerEnd", "shape-marker-end", "markerEnd");
    }
  }
  e = t("Clip and mirror");
  const w = TT(o), S = [...PT];
  w && !S.includes(w) && S.push(w), f("properties.clip", "clip-shape", w ?? "none", ["none", ...S].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (w ?? "none")) return;
    const B = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: sm(o) } : { shape: R };
    be("change clip", { op: "update", id: o.id, clip: B });
  }), w === "rect" && p(
    "properties.clipRadius",
    String(sm(o)),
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
  const k = (R, B, z, _) => {
    const O = document.createElement("div");
    O.className = "field checkbox", Ee.push(ia(O, {
      id: B,
      label: () => u(R),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        be(u(R).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), j.append(O);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const E = o.blendMode ?? "normal", M = (R) => {
    be("change blend mode", { op: "update", id: o.id, blendMode: R });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    E,
    Zm.map((R) => ({ value: R, label: () => u(`blend.${R}`) })),
    M
  ), Ee.push(Ab(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: M
  })), cR(C.advancedInspector, o, d !== null), dR(C.advancedInspector, o, d !== null), uR(C.advancedInspector, o);
  const A = document.createElement("div");
  A.className = "property-flags";
  const P = document.createElement("div");
  P.className = "field checkbox", Ee.push(ia(P, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      be("show/hide", { op: "setVisible", id: o.id, visible: R });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(ia($, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: xs(o, !0) !== null,
    onChange: (R) => {
      be(R ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: R });
    }
  })), A.append(P, $), e.append(A);
}
function jd(e) {
  const t = aa.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Ur(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Ro(e, t, n, o) {
  be(e, (r) => {
    const s = Go(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function cR(e, t, n) {
  const o = t.effects ?? [], r = as(e, "Effects"), s = (f) => {
    Ro("effects", t.id, (h) => {
      const m = h.effects ?? [];
      if (m.map(({ type: v }) => v).join() !== o.map(({ type: v }) => v).join()) throw new ke("versionConflict", "edit not made", null);
      return { effects: f(m) };
    });
  };
  for (const [f, h] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = h.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = jd(h.type), aa.some((j) => j === h.type) && (v.dataset.i18n = `effects.${h.type}`), m.append(v);
    const b = H0(h);
    b.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const E = `effect-${t.id}-${f}-${j.name}`;
      return Ee.push(Jt(k, {
        id: E,
        label: () => `${jd(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (M) => {
          M.dataset.field = j.name;
        },
        onCommit: (M) => {
          const A = j.kind === "color" ? M.trim() : Number(M);
          typeof A == "number" && !Number.isFinite(A) || s((P) => P.map(($, R) => R === f ? { ...$, [j.name]: A } : $));
        }
      })), k;
    };
    if (b.length === 1 && b[0])
      m.append(x(b[0]));
    else if (b.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of b) {
        const E = document.createElement("label");
        E.className = "effect-field";
        const M = document.createElement("span");
        M.textContent = k.name, E.append(M, x(k)), j.append(E);
      }
      m.append(j);
    }
    const w = (j) => {
      s((k) => {
        const E = [...k], M = E[f], A = E[j];
        return !M || !A || (E[f] = A, E[j] = M), E;
      });
    }, S = (j, k, E, M, A) => {
      const P = document.createElement("span");
      return P.style.display = "contents", Ee.push(St(P, {
        id: `effect-action-${t.id}-${f}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: E,
        disabled: M,
        onClick: A
      })), P;
    };
    m.append(
      S("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => w(f - 1)),
      S("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === o.length - 1, () => w(f + 1)),
      S("small effect-remove", u("effects.remove"), "ph-trash", n, () => s((j) => j.filter((k, E) => E !== f)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (f) => Ro("effects", t.id, (h) => ({ effects: [...h.effects ?? [], q0(f)] }));
  let c = aa[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Jt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: aa.map((f) => ({ value: f, label: () => jd(f) })),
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
      const f = C.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, p), r.append(a), Ee.push(Ab(r, { kind: "effects", disabled: n, choose: i }));
}
function dR(e, t, n) {
  const o = as(e, "Presets");
  if (y.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = u("presets.none"), o.append(a);
  }
  for (const a of y.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ee.push(St(d, {
      id: `preset-apply-${++Do}`,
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
      id: `preset-remove-${++Do}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        be(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(p), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(St(s, {
    id: `preset-save-${++Do}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = wo("dialog", [t.id]);
      Ga("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        xo(a, () => {
          be(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: xj(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function uR(e, t) {
  const n = as(e, "Slots");
  for (const i of y.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(St(p, {
      id: `slot-edit-${++Do}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => fR(c, i)
    })), c.append(p);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(St(f, {
      id: `slot-remove-${++Do}`,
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
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(Jt(s, {
    id: `slot-kind-${++Do}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(St(a, {
    id: `slot-offer-${++Do}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const i = wo("dialog", [t.id]), c = r;
      Ga("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        xo(i, () => {
          be(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function fR(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Do;
  Ee.push(Jt(n, {
    id: `slot-edit-name-${i}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(Jt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(Jt(r, {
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
let wu = 0;
async function pR() {
  if (!y.project) return;
  const e = ++wu, t = await F0(y.project);
  e === wu && (Mn = t, Or(), Wt(), xl());
}
function kw(e) {
  return y.document ? Go(y.document).get(e.id) ?? e : e;
}
function xm(e, t) {
  const { x: n, y: o } = kw(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function jm(e, t) {
  const n = kw(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function hR(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const yn = /* @__PURE__ */ new Set(), bn = /* @__PURE__ */ new Set(), Yi = /* @__PURE__ */ new WeakMap();
function Dt(e) {
  let t = Yi.get(e);
  return t || (t = structuredClone(e), rg(t, dt(e)), Yi.set(e, t), Yi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Et.writing && e.preventDefault();
});
function ks(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", dt(e) ?? String(Pe(e))]]);
  const o = new Map(De(Ne(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: p, transform: f, visible: h, locked: m, protected: v, readOnly: b } = d.layer;
      if (i.push([p, f, h, m, v, b]), d === c) continue;
      const { clip: x, opacity: w, blendMode: S, effects: j } = d.layer;
      i.push(n ? [x, w, S, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function $r(e, t = null, n = !1) {
  if (!e || !y.document || !Ue(e)) return null;
  const o = Dt(y.document);
  return { target: e, ids: t, content: n, seen: ks(o, { ids: t, content: n }), broken: !1, checked: o };
}
function Fs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = ks(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Cw() {
  return [...[...yn].map(({ basis: e }) => e), ...bn, ...bs.commands().map(({ basis: e }) => e), Na.held()?.basis, y.drag?.basis, Lt?.basis].filter((e) => e != null);
}
function Ew(e, t) {
  if (e.id === t.id) {
    for (const n of Cw()) {
      if (n.broken || n.target.project !== y.project || n.target.document !== t.id) continue;
      const o = ks(e, n), r = ks(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
    for (const { capture: n } of vr.values()) {
      if (n.project !== y.project || n.document !== t.id || n.version !== Pe(e) || (n.revision ?? null) !== dt(e)) continue;
      const o = (s) => {
        const a = Go(s).get(n.layer);
        return a?.type === "text" ? JSON.stringify([a.text, a.runs ?? []]) : null;
      }, r = o(t);
      r !== null && r === o(e) && Object.assign(n, { version: Pe(t), revision: dt(t) ?? void 0 });
    }
  }
}
const en = /* @__PURE__ */ new Map();
let Vo = null;
function wo(e, t = y.selection) {
  const n = en.get(e);
  n && bn.delete(n), en.delete(e);
  const o = $r(lt(), [...t], !0);
  return o && (en.set(e, o), bn.add(o)), o;
}
function xo(e, t, n = "content") {
  if (!e) return !1;
  const o = y.document && Ue(e.target) ? Dt(y.document) : null, r = o && ks(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : Fs(e, o)))))
    return Il(e), qt("command", new ke(o ? "versionConflict" : y.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Vo;
  Vo = e;
  try {
    t();
  } finally {
    Vo = a;
  }
  return !0;
}
function Il(e) {
  if (e === en.get("dialog") || e === en.get("rename") || !y.document || !Ue(e.target)) return;
  Object.assign(e, { seen: ks(Dt(y.document), e), broken: !1, checked: null });
  const t = en.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Il(t);
}
function Rc() {
  const e = kt(), t = bs.held();
  t || (C.deleteLayer.disabled = e.length === 0 || e.some((s) => !Tt(s)), C.groupLayers.disabled = e.length < 2 || e.some((s) => !Tt(s)));
  const n = en.get("tools");
  if (!e.length) {
    n && bn.delete(n), en.delete("tools"), t || wl.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === y.selection.join() && Ue(n.target) ? n : wo("tools");
  t || wl.set(Oc(e, r), e.some((s) => !!s.protected));
}
function mR(e) {
  const t = en.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Oc(kt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let es = null;
async function xu(e, t, n) {
  es = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    es = null;
  }
}
function Qa(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function ju(e) {
  if (yn.delete(e), e.dropped = !0, !Qa(e) || !e.basis) return;
  const t = new Map(y.document && Ue(e.target) ? De(Ne(y.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...yn];
  for (const r of Cw()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && ju(s));
  }
}
function np(e) {
  const t = [...yn].filter((o) => o.target.project === y.project && o.target.document === e.id && Qa(o));
  if (!t.length && !Yi.has(e)) return !1;
  const n = new Map(De(Ne(e)).map(({ layer: o }) => [o.id, o]));
  for (const { layer: o } of De(Ne(Dt(e)))) {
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
function Cs(e, t, n = oR(e, t)) {
  const o = { target: e, operations: t, layers: gR(t), basis: n, dropped: !1, started: ++Db, selection: y.selection, opened: Vo };
  return yn.add(o), y.document && Ue(e) && Qa(o) && np(y.document) && gt(), o;
}
function gR(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function vR(e, t) {
  const n = yn.has(e) && Qa(e);
  if (ju(e), !y.document || !Ue(e.target) || (n && (dn(), np(y.document), Wt(), gt(), y.drag && (y.drag.previewActive = !1), $w()), it(), mr(t) && !dg(t) && !(t instanceof ke && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await Nw(e.target);
  } catch {
    return;
  }
  if (t instanceof La) {
    t.pageRead = !0;
    for (const r of [...yn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !Fs(r.basis, o) && ju(r);
  }
}
async function Nw(e) {
  const t = await za(e.project, at(e));
  return Ue(e) && Ar(t), Dt(t);
}
async function yR(e, t, n = () => !0) {
  if (e.dropped) throw new ke("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Dt(AT(o));
    const c = (d) => {
      if (!r) throw new ke("editNotSentPage", "edit not sent", null);
      if (!Fs(r, d) || !n(d)) throw new ke(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (p) {
        if (!s || d === 0 || !(p instanceof ke && p.code === "versionConflict")) throw p;
        i = await Nw(o), c(i);
      }
  } catch (c) {
    throw await vR(e, c), c;
  }
  if (yn.delete(e), a.created?.length && Ue(o) && bR(e) && (y.selection = Pw = a.created), !a.document) await xu(i, a, () => Rt());
  else if (Ue(o)) {
    const { document: c } = a;
    await xu(i, a, async () => Ar(c));
  }
  return a;
}
let Pw = null;
function bR(e) {
  if (Zt.isOpen() || Da() || cr.isOpen() || y.editingText) return !1;
  if (y.selection === Pw) return !0;
  const t = new Set(De(y.document ? Ne(y.document) : []).map(({ layer: n }) => n.id));
  return y.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function ei(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Et.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await yR(t, n, r);
      c = !0, (s || !wa || t.started > zb) && (wa = !1, s ? s(d) : ve(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof ke && d.code === "editDropped") && !i && qt(e, d), t.opened && Il(t.opened);
      const f = en.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && Il(f), a?.(d);
    },
    onSuperseded: () => {
      yn.delete(t);
    }
  }), c;
}
function Sm(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Pe(t), revision: dt(Dt(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function wR(e) {
  const t = LP(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Et.outcome("apply runs", async () => {
    const r = e.capture;
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    const s = De(Ne(y.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || xs(s)) throw new Error(u("runs.notSent"));
    const a = Dt(y.document), i = await Nr(r.project, at(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await za(r.project, at(r));
    if (y.project !== r.project || y.document?.id !== r.document) throw new Error(u("runs.notSent"));
    vr.delete(Cc(r)), Ew(a, c), Ar(c), ve(u("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : (qt("apply runs", o.error), { status: n ? "committed" : o.error instanceof ke && !dg(o.error) ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof ke ? $s(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
function xR(e, t) {
  if (t.op === "rename") return (Go(e).get(t.id)?.name ?? "") === (t.name ?? "");
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = Go(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? Pb(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function be(e, t, n, o = lt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await ei(
    e,
    Cs(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || xR(i, c) ? { version: Pe(i), revision: dt(i) ?? void 0 } : Nr(a.project, at(a), c, Pe(i), !1, dt(i));
    },
    { key: s || r ? null : hR(t), onRefusal: n }
  );
}
async function jR(e, t) {
  await wn(e, t);
}
async function wn(e, t, n = lt(), o, r) {
  !n || t.length === 0 || await ei(
    e,
    Cs(n, t, o),
    (s, a) => mg(s.project, at(s), e, t, Pe(a), dt(a)),
    { needs: r }
  );
}
function Tw(e) {
  const t = kc(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Sd(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !y.document || C.canvas.getBoundingClientRect().width === 0) || y.drag && y.drag.pointerId !== e.pointerId || n === "resize" && !hu()) return;
  xr();
  const r = C.canvas, s = C.canvas.getBoundingClientRect();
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
    version: Pe(y.document),
    basis: $r(lt(), t.map(({ layer: a }) => a.id)),
    generation: ++Hf,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: sp() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Tw(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !SR(y.drag)) {
    $n !== null && dn(), Su(y.drag);
    const a = rn;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && rn === a && Su(y.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && fn();
  }
}
function SR(e) {
  return e.mode !== "move" || !y.document || xa === null || $n !== Pe(y.document) ? !1 : (e.adoptedDelta = xa, e.previewActive = !0, Ac(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function op(e) {
  return !y.project || !y.document ? null : `${y.project}:${Kn}:${[...e].sort().join(",")}`;
}
function Rw() {
  const e = rn;
  if (rn = null, !!e) {
    e.baseUrl && !lr.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !lr.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) lr.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function rp(e) {
  const t = op(e);
  if (!t || !y.project || !y.document) return;
  if (rn?.key === t) return rn.pending;
  Rw();
  const n = y.project, o = Pe(y.document), r = Lr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return rn = s, s.pending = Promise.all([
    ol(hr(n, o, r, { exclude: e, encode: "fast" })),
    ol(hr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (rn !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    rn === s && (rn = null);
  }), s.pending;
}
function Su(e) {
  if (e.mode === "resize") {
    Ml(e);
    return;
  }
  const t = rn;
  if (e.previewActive || t?.key !== op(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, C.overlay.before(n, o), C.canvasImage.classList.add("drag-preview-hidden"), lr = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Ac(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function dn() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), C.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of lr) URL.revokeObjectURL(e);
  lr = [], $n = null, xa = null, Rw();
}
function Ta(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Ic(e) {
  return !e.cancelled && e.generation === Hf && Ue(e) && y.document !== null && e.basis !== null && Fs(e.basis, Dt(y.document));
}
function Ra(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function xr() {
  const e = y.drag?.mode === "resize" ? y.drag : Lt;
  e && (e.cancelled = !0, Hf += 1, y.drag === e && (y.drag = null), Lt = null, Ra(e), dn(), delete C.canvas.dataset.resizePreview, gt());
}
function fn() {
  const e = y.drag;
  if (!e || e.mode === "resize") return xr();
  e.cancelled = !0, y.drag = null, Ra(e), e.adoptedDelta ? Ac(e, 0, 0) : dn(), gt();
}
function Iw(e, t, n) {
  const o = w1(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Ta(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !Ta(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Mw(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : _y(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function kR(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Ta(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = pg(e.project, n.id, t.width).then((r) => {
    if (!Ic(e) || e.measurement !== o || e.epoch !== o.epoch || Ta(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, y.drag === e && Mc(e));
  }).catch(() => {
  });
}
function ra(e) {
  (e.previewActive || $n !== null || document.querySelector(".drag-preview-image")) && dn(), e.previewActive = !1, C.canvas.dataset.resizePreview = "handles-only";
}
function Ml(e) {
  if (!y.document || e.cancelled || !Ic(e)) return;
  const t = e.next, n = x1(y.document, e.ids), o = t ? Mw(e, t) : [], r = o.some(({ origin: p, next: f }) => [
    { x: p.absoluteX, y: p.absoluteY, width: p.width, height: p.height },
    f
  ].some((h) => {
    const m = Mf({ ...h, rotation: p.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > y.document.canvas.width || m.y + m.height > y.document.canvas.height;
  })), s = C.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height, i = [...yn].some((p) => Ue(p.target) && Qa(p));
  if (!t || !n || r || !a || i) {
    ra(e);
    return;
  }
  const c = rn;
  if (!c || c.key !== op(e.ids) || !c.baseUrl) {
    ra(e), rp(e.ids).then(() => {
      y.drag === e && Ml(e);
    });
    return;
  }
  if (!c.items) {
    ra(e), c.itemsPending ??= (async () => {
      const p = [];
      try {
        for (const f of n) p.push({ id: f.id, url: await ol(hr(e.project, e.version, Lr(), { only: [f.id], encode: "fast" })) });
        if (rn !== c) {
          for (const f of p) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = p, y.drag === e && Ml(e);
      } catch {
        for (const f of p) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((p) => {
    const f = o.find(({ origin: h }) => h.id === p.id);
    return j1(
      f.origin.layer,
      { x: f.origin.absoluteX, y: f.origin.absoluteY, width: f.origin.width, height: f.origin.height },
      f.next
    );
  });
  if (d.some((p) => !p)) {
    ra(e);
    return;
  }
  if (!e.previewActive) {
    const p = document.createElement("img");
    p.id = "drag-preview-base", p.className = "drag-preview-image", p.alt = "", p.src = c.baseUrl, p.style.objectFit = "contain", C.overlay.before(p);
    for (const f of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", C.overlay.before(h);
    }
    C.canvasImage.classList.add("drag-preview-hidden"), lr = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let p = 0; p < c.items.length; p += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[p].id)}"]`), h = d[p];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / y.document.canvas.width},${h[5] * s.height / y.document.canvas.height})`;
  }
  C.canvas.dataset.resizePreview = "items";
}
function Mc(e) {
  if (!Ic(e)) {
    ap(e);
    return;
  }
  const t = Iw(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ra(e);
    return;
  }
  kR(e, t);
  const n = C.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Ml(e);
}
function Ac(e, t, n) {
  if (e.mode === "resize") {
    Mc(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = y.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function sp() {
  const e = C.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function Aw(e) {
  const t = y.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), fn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Es(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Lw(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Es(t), !0);
}
function Lw(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function CR() {
  const e = jr(), t = zs(), n = C.canvas.getBoundingClientRect(), o = sp(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function km(e) {
  const { snap: t, guides: n, margins: o } = Er();
  if (!y.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = Yf(y.document), s = CR(), a = `${Kn}:${n}:${o}:${Object.values(s).join()}:${r === y.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: xb({ canvas: r, layers: Ne(y.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function Cm({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = xb({ canvas: n.canvas, layers: Ne(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => aP(o, r));
  };
}
function ER(e) {
  if (!y.document || !Ue(e)) return !1;
  const t = De(Ne(y.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: p }) => p.id === o), s = r ? tp(t, r.parent) : null;
    if (!r || !s || !Tt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Tw(n)), !0);
}
function ap(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  y.drag ? fn() : xr(), !t && (Fb(), ve(u("status.layersChanged"), "error"));
}
function $w() {
  const e = y.drag ?? Lt;
  if (!(!e || !y.document)) {
    if (!e.basis || !Fs(e.basis, Dt(y.document)) || !ER(e)) {
      ap(e);
      return;
    }
    if (e.version = Pe(y.document), e.snap = void 0, y.drag !== e) return Mc(e);
    !e.previewActive && e.mode !== "resize" && rp(e.ids).then(() => {
      y.drag === e && Su(e);
    }), e.moved && Es(e);
  }
}
let Xs = { key: "", nodes: [] };
function Ow(e) {
  if (!y.document) return;
  const { canvas: t } = y.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === Xs.key && Xs.nodes.every((o) => o.isConnected))) {
    for (const o of Xs.nodes) o.remove();
    Xs = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = U0(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = fg(t, { axis: o, position: r }), s;
    }) }, C.overlay.append(...Xs.nodes);
  }
}
function Es(e, t) {
  if (!y.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Lw(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= sP)) return;
  const n = C.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = sp(), { start: r } = e, s = (d, p, f, h) => o === r.scale ? (d - p - (f - h)) * o : (d - f) * o - (p - h) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = iP(e.box, a, i, km(e), qh * o));
  else if (e.mode === "resize") {
    const d = km(e);
    d && ({ dx: a, dy: i, marks: e.marks } = lP(e.box, e.handle ?? "se", a, i, { ratio: Ta(e), centre: e.alt }, d, qh * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, p = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(p.y + i, p.x + a) - Math.atan2(p.y, p.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Ac(e, a, i), e.mode === "resize") {
    if (y.drag !== e) return;
    e.marks = e.next ? cP(e.next, e.marks) : [];
  }
  Ow(e.marks);
  const c = C.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / y.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / y.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Dw(e) {
  if (!y.document || e.length < 2) return [...e];
  const t = new Map(De(Ne(y.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  y.drag && e.pointerId === y.drag.pointerId && Es(y.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId || (Es(t, e), y.drag !== t)) return;
  if (Ow([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Mc(t), y.drag = null, Lt = t, Ra(t), await t.measurement?.pending, Lt !== t) return;
    if (!Ic(t)) {
      ap(t);
      return;
    }
    if (t.invalid) {
      xr();
      return;
    }
    const s = Iw(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      xr();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Lt = null, dn(), gt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Mw(t, s)) {
      const d = c.x - i.absoluteX, p = c.y - i.absoluteY;
      (d !== 0 || p !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: p }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Lt = null, !a.length) {
      dn(), gt();
      return;
    }
    $n = t.previewActive ? t.version + 1 : null, xa = null, await wn("resize selection", a, t, t.basis, Cm(t)), delete C.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, Ra(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : Dw(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    $n === null && dn();
    return;
  }
  $n = Pe(y.document) + 1, xa = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, wn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, Cm(t));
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
  const e = De(Ne(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Dn().includes(t.id)) return [];
    const o = ep(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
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
  return kc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function zw(e = Ns()) {
  return e.length === 0 ? null : kc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function ip(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function jr() {
  const e = C.stageViewport.getBoundingClientRect();
  return {
    left: e.left + C.stageViewport.clientLeft,
    top: e.top + C.stageViewport.clientTop,
    width: C.stageViewport.clientWidth,
    height: C.stageViewport.clientHeight
  };
}
function NR() {
  const e = jr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Fw() {
  if (!y.document) return;
  wl.reposition(), C.stageViewport.classList.add("has-canvas"), C.stageViewport.classList.toggle("at-fit", y.zoom === null), C.stage.classList.add("has-canvas");
  const e = zs(), t = Af(y.document.canvas, y.zoom ?? Ja(e)), n = jr();
  yu = { width: n.width, height: n.height };
  const o = Ky(n, e, hw, window.devicePixelRatio || 1), r = nw(o, tw(t));
  Jf = { insets: e, margins: r, pasteboard: o }, kl = t.scale, dr = t, wr = { x: e.left + r.left, y: e.top + r.top }, C.canvas.style.width = `${t.width}px`, C.canvas.style.height = `${t.height}px`, C.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, C.canvas.style.setProperty("--canvas-scale", String(t.scale)), C.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, C.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, ow(t);
}
function PR() {
  C.stageViewport.classList.remove("has-canvas", "at-fit"), C.stage.classList.remove("has-canvas"), C.stage.style.width = "", C.stage.style.height = "", C.canvas.style.margin = "";
}
let kd = null;
function TR() {
  const e = window.devicePixelRatio || 1;
  if (kd?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), kd = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return kd;
}
function RR() {
  if (!y.document) return { x: 0, y: 0 };
  const e = zs(), t = Af(y.document.canvas, y.zoom ?? Ja(e));
  return {
    x: e.left + (C.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (C.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function lp(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  C.stageViewport.scrollLeft = n(wr.x - e.x), C.stageViewport.scrollTop = n(wr.y - e.y), io = { left: C.stageViewport.scrollLeft, top: C.stageViewport.scrollTop }, Ds(!0);
}
function ti() {
  if (!y.document || !io) return !1;
  const e = C.stageViewport.scrollLeft, t = C.stageViewport.scrollTop;
  return Math.abs(e - io.left) < 0.75 && Math.abs(t - io.top) < 0.75 ? !1 : (io = { left: e, top: t }, y.pan = { x: wr.x - e, y: wr.y - t }, !0);
}
function cp(e) {
  const t = e === null ? u("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  C.zoomValue.textContent !== t && (C.zoomValue.textContent = t);
}
function Ps() {
  y.document && (Xn(), ti(), Fw(), lp(y.pan ?? RR()), cp(y.zoom), C.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(Ja() * 100)) }) : u("canvas.zoomResetFit"), Ds());
}
function Lc() {
  !y.document || C.canvas.hidden || (y.zoom === null && (y.pan = null), Ps(), jo());
}
function _w() {
  ho !== 0 && window.cancelAnimationFrame(ho), ho = 0, Ot = null, C.canvas.style.transform = "", C.canvas.classList.remove("camera-moving"), window.clearTimeout(Bo), Bo = 0, Xa.clearWaiting(), so.clearWaiting(), bu = null, io = null, Jf = null, dr = null, Ht.layout(null), In();
}
function jo() {
  window.clearTimeout(Bo), Bo = window.setTimeout(() => {
    Bo = 0, Xn(), ZT(), Ds(), In();
  }, KT), In();
}
function $c() {
  if (!y.document || C.canvas.hidden) return null;
  const e = Ot;
  if (e) {
    if (e.stale) {
      const o = C.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = jr(), e.stale = !1;
    }
    return e;
  }
  const t = ip(C.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Za();
  return Ot = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: jr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, C.canvas.classList.add("camera-moving"), Ot;
}
function Bw(e) {
  const t = Jf;
  if (!t || !y.document) return;
  const n = e.zoomed ? Af(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && y.zoom === null) {
    const i = TR();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = Ky(o, t.insets, hw, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = nw(r, tw(n)));
  const s = A1(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Vw() {
  ho === 0 && (ho = window.requestAnimationFrame(() => {
    ho = 0, IR();
  }));
}
function IR() {
  const e = Ot;
  e && (C.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && cp(e.zoom), Ds(!0));
}
function MR(e, t, n) {
  const o = $c();
  o && (Hw(o, o.zoom * e, t, n), Vw(), jo());
}
function Hw(e, t, n, o) {
  const r = fl(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), Bw(e);
}
function AR(e, t) {
  const n = $c();
  if (!n) {
    C.stageViewport.scrollLeft -= e, C.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && FT(), n.x += e, n.y += t, Bw(n), Vw(), jo();
}
function Xn() {
  const e = Ot;
  e && (e.stale && $c(), Ot = null, ho !== 0 && window.cancelAnimationFrame(ho), ho = 0, C.canvas.style.transform = "", C.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Fw(), lp(y.pan), cp(y.zoom), C.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(Ja() * 100)) }) : u("canvas.zoomResetFit"), In()));
}
function _s(e, t = NR()) {
  if (!y.document) return;
  if (Xn(), e === null) {
    y.zoom = null, y.pan = null, Ps(), jo();
    return;
  }
  const n = $c();
  n ? (Hw(n, e, t.x, t.y), n.zoomed = !0, n.zoom = fl(n.zoom), Xn()) : (y.zoom = fl(e), Ps()), jo();
}
function Sr(e) {
  const t = lt();
  if (!y.document || !t) return;
  const n = De(Ne(y.document)), o = n.find(({ layer: x }) => x.id === e), r = o?.layer;
  if (r?.type !== "text" || !Tt(r)) return;
  const s = ep(n, o?.parent ?? null), a = $r(t);
  if (!s || !a) return;
  C.overlay.querySelector(".inline-text-editor")?.remove();
  const i = LR(t, r.id), c = Pi.get(i), d = c !== void 0 && c.from !== r.text, p = document.createElement("textarea");
  p.className = "inline-text-editor", p.value = c?.text ?? r.text, p.setAttribute("aria-label", u("canvas.editText")), p.dataset.i18nAttr = "aria-label:canvas.editText", p.style.left = `${(r.transform.x + s.x) / y.document.canvas.width * 100}%`, p.style.top = `${(r.transform.y + s.y) / y.document.canvas.height * 100}%`, p.style.width = `${r.transform.width / y.document.canvas.width * 100}%`, p.style.height = `${r.transform.height / y.document.canvas.height * 100}%`, p.style.transformOrigin = "center", p.style.transform = `rotate(${r.transform.rotation ?? 0}deg)`, p.style.fontFamily = r.fontFamily, p.style.fontSize = `max(12px, calc(${r.fontSize}px * var(--canvas-scale, 1)))`, p.style.lineHeight = String(r.lineHeight ?? 1.2), p.style.textAlign = r.align ?? "left", p.style.color = NT(r.color) ?? "#000000", C.overlay.append(p);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = u("status.textDraftOld"), f.style.left = p.style.left, f.style.top = p.style.top, p.setAttribute("aria-describedby", f.id), C.overlay.append(f));
  const h = y;
  h.editingText = { id: r.id, original: r.text }, bn.add(a), p.focus(), p.select();
  let m = !1, v = c !== void 0;
  p.addEventListener("input", () => {
    v = !0;
  });
  const b = (x) => {
    if (m) return;
    m = !0;
    const w = p.value;
    if (p.remove(), f.remove(), h.editingText = null, Al = null, bn.delete(a), x === "leave" && d && w !== r.text) {
      Pi.set(i, { text: w, from: c.from }), ve(u("status.textKept"), "error"), gt();
      return;
    }
    if (Pi.delete(i), x === "discard" || !v) return gt();
    be("edit text", { op: "update", id: r.id, text: w }, (S) => {
      const j = y.document && Ue(t) ? y.document : null, k = j && De(Ne(j)).find((E) => E.layer.id === r.id)?.layer;
      if (!(k?.type === "text" && k.text === w)) {
        if (j && !k) {
          ve(u("status.textLayerGone", { text: w }), "error");
          return;
        }
        Pi.set(i, { text: w, from: r.text }), k?.type === "text" && !y.drag && !Lt && !y.editingText && !Et.size && Sr(k.id), y.editingText?.id !== r.id ? ve(u("status.textKept"), "error") : S instanceof ke && S.code === "versionConflict" && ve(u("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Al = () => b("leave"), p.addEventListener("keydown", (x) => {
    x.key === "Escape" ? (x.preventDefault(), b("discard")) : x.key === "Enter" && (x.ctrlKey || x.metaKey) && (x.preventDefault(), b("save"));
  }), p.addEventListener("blur", () => b("leave"));
}
let Al = null;
const Pi = /* @__PURE__ */ new Map(), LR = (e, t) => `${e.project}
${e.document}
${t}`;
function ni(e) {
  let t = Da() ? en.get("popover") : void 0;
  const n = y.document;
  if (t && !(n && Ue(t.target) && De(Ne(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (gg(!1), t = void 0), !t) return il(() => Nm(e, null));
  const o = Vo;
  Vo = t;
  try {
    il(() => Nm(kt(), t));
  } finally {
    Vo = o;
  }
}
function Nm(e, t) {
  for (const s of Cd) s();
  Cd = [];
  const n = Ns(), o = Em(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Jt(C.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((p) => !Tt(p)) || i === "rotation" && e.length > 1,
      onCommit: (p) => {
        const f = Number(p);
        Number.isFinite(f) && !xo(t, () => d(f)) && it();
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
            const { id: w, transform: { height: S } } = m[0], j = Math.max(1, p);
            yr("resize text box", async (k, E) => {
              const M = await pg(k.project, w, p).then((A) => Math.max(1, Math.ceil(A.height)), () => S);
              return mg(
                k.project,
                at(k),
                "resize text box",
                [{ op: "resize", id: w, width: j, height: M }],
                Pe(E),
                dt(E)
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
            const S = f.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? b.width : w.width,
              height: i === "height" ? b.height : w.height
            } : _y(w, h, b), j = S.x - w.x, k = S.y - w.y;
            (j || k) && x.push({ op: "move", id: w.layer.id, dx: j, dy: k }), x.push({
              op: "resize",
              id: w.layer.id,
              width: S.width,
              height: S.height
            });
          }
          wn("resize selection", x);
        }
    };
    Cd.push(c);
  }
}
let Cd = [];
function So(e) {
  const t = e ?? !Da();
  if (gg(t), !t) return;
  wo("popover"), ni(kt());
  const o = C.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = C.inspector.getBoundingClientRect().left + 8, s = C.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  C.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, C.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, C.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const qw = "assemblash-layer-clipboard-v1";
function Ll() {
  if (!y.project || !y.document || Dn().length === 0) return !1;
  const e = De(Ne(y.document)), t = new Set(Dn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(qw, JSON.stringify({ project: y.project, layers: n })), ve(Fe("editor.copiedLayers", n.length)), n.length > 0;
}
function Ww() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(qw) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Uw() {
  const e = Ww();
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
function $l(e = "delete selection") {
  const t = kt();
  t.length === 0 || t.some((n) => !Tt(n)) || wn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Ti(e) {
  const t = Dn()[0];
  if (!y.document || !t || Dn().length !== 1) return;
  const n = (o) => {
    const r = De(Ne(o)), s = r.find(({ layer: f }) => f.id === t);
    if (!s || !Tt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Ne(o), c = i.findIndex((f) => f.id === t), d = i.length - 1, p = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return p === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: p } : { at: "root", index: p } };
  };
  !yn.size && !n(y.document) || be(`send ${e}`, n);
}
function Ia(e, t) {
  Zt.open(Oc(kt(), wo("menu")), e, t);
}
function Oc(e, t) {
  const n = e.length > 0 && e.every(Tt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, p, f = !1, h) => {
    r.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      xo(t, p, h);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => Sr(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Ll() && $l("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Ll();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Uw, !Ww(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    wn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => $l(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Ti("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Ti("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Ti("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Ti("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    be("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && be("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? be(i ? "unlock layer" : "lock layer", c[0]) : c.length && wn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => xs(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && be(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!o) return;
    Qo("layers");
    const c = C.layers.querySelector(`[data-id="${CSS.escape(o.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Kr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Kr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Kr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Kr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Kr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Kr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    be("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    be("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Kr(e) {
  if (!y.document) return;
  const t = kt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    be("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = zw(Ns());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = y.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = y.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = y.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && be("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Ol(e) {
  fn(), He("open", () => si(e), "read");
}
const oi = /* @__PURE__ */ new Map();
let Kw = [];
function Dc(e) {
  return e.record.state.document?.name ?? oi.get(e.id) ?? e.id;
}
const Gw = Z("project-tabs-root"), fr = new $b(Gw, () => !Et.active && Hb()), $R = nP({
  images: fr,
  activate: (e) => {
    de.active?.id !== e && (fn(), He("switch tab", () => si(e), "read"));
  },
  close: (e) => {
    fn(), He("close tab", () => DR(e));
  },
  move: (e, t) => {
    de.move(e, t) && (kn(), go());
  }
}, Gw);
function kn() {
  $R.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Dc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), C.home.setAttribute("aria-pressed", String(de.active === null));
}
async function OR(e) {
  const n = (await qm(e)).pages.map((s) => s.project), o = UN(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    ve(u("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ve(u("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await Wu(s, Xo(s))]);
  } catch (s) {
    for (const [a] of r) await ug(a).catch(() => !1);
    throw s;
  }
  ri();
  for (const [s, a] of r) {
    const { entry: i } = de.open(s, () => Bf(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await Ts(de.find(o.pages[0])), go(), ve(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let ku = Promise.resolve();
function Yw(e) {
  e.layerQuery = ja, e.historySnapshot = Mn, e.activeDock = ys, e.addSection = C.addPanel.classList.contains("collapsed") ? null : Aa, e.templateDraft = yo.draft(), e.templateOpen = e.addSection === "add-template-section" && C.openTemplates.hidden, jt?.keep();
}
qn.configure({
  status: Uf,
  discard: vb,
  canSave: BN,
  failedWrites: () => du,
  async save(e, t) {
    const n = await Et.outcome("save tabs", async () => {
      if (du !== t || y.drag || Lt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...vr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Xn(), ti(), de.active && Yw(de.active.record);
      const o = Xw();
      await ku, await cg(o);
      const r = Df(await Qm());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      _N({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...vr.values()],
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
function Xw() {
  const e = de.serialize();
  return e.active === null && un !== null && de.has(un) && (e.active = un), e;
}
function go() {
  const e = Xw();
  ku = ku.then(() => cg(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ri() {
  Wn.close(), QR(), Al?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  fn(), bo.cancel(), Xn(), ti(), _w(), Yw(t), y.drag = null, Zt.close(), So(!1), dn(), Jw(), Wi++, vu++, wu++, To.clear();
}
function Jw() {
  El(null), Ki = null, delete C.canvasImage.dataset.previewName, Cl = null, mo = null, Ss();
}
function pr(e) {
  e?.id !== y.project && ao.close(), de.activate(e?.id ?? null), e && (Vu(e.id), On.snapshot().visible && (On.hide(), Aa === "add-fonts-section" && Jn()), C.canvasEmpty.hidden = !0), un = null;
  const t = e?.record;
  if (y = t?.state ?? _f(null), Jd(null), Cb(y.document), ig(y.project, y.document), ja = t?.layerQuery ?? "", Mn = t?.historySnapshot ?? null, ys = t?.activeDock ?? "layers", t && !Pm) {
    Pm = !0;
    const n = Zs("view");
    if ((n === "history" || n === "activity" || n === "properties") && (ys = n), !xn()) {
      const o = Zs("drawer");
      o === "closed" ? t.addSection = null : o && Ma.some(([r]) => r === o) && (t.addSection = o);
    }
    C.structure.classList.toggle("dock-closed", Zs("dock") === "closed"), C.dockToggle.setAttribute("aria-expanded", String(Fc())), Eu = Zs("panels") === "hidden";
  }
  if (Or(), Zo.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Jn();
    else if (t.addSection !== Aa || C.addPanel.classList.contains("collapsed")) {
      const n = Ma.find(([o]) => o === t.addSection);
      n && Bs(n[0], n[2]);
    }
  }
  kn();
}
async function si(e) {
  const t = de.active, n = un;
  if (e && !de.has(e) && !pp()) return;
  if (t && t.id === e) {
    y.selection = [], dn(), await Cu();
    return;
  }
  if (ri(), e === null) {
    pr(null), cs(), go();
    return;
  }
  const o = de.find(e);
  if (o) {
    await Ts(o), go();
    return;
  }
  const { entry: r } = de.open(e, () => Bf(e));
  try {
    pr(r), await Cu();
  } catch (s) {
    throw de.close(r.id), pr(null), un = n, t && de.has(t.id) ? await Ts(t).catch(() => cs()) : cs(), s;
  }
  kn(), go();
}
async function Ts(e) {
  pr(e);
  const t = e.record;
  if (!y.document) {
    await Cu(t.templateDraft);
    return;
  }
  try {
    await Rt();
  } catch (n) {
    throw Ar(y.document), n;
  }
  await yo.projectChanged(t.templateDraft), t.addSection === "add-template-section" && _c(t.templateOpen), zc(), kn(), ve(u("projects.opened", { name: Dc(e) }));
}
async function DR(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Dc(t), o = de.active === t;
  o && ri();
  const { next: r } = de.close(e);
  un === e && (un = de.all[0]?.id ?? null), fr.forget(e), kn();
  const s = Hu(e);
  o && await gw(), await s, Gf(e), await ug(e), o && (r ? await Ts(r) : (pr(null), cs())), go(), ve(u("tabs.closed", { name: n }));
}
async function zR(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && ri();
  const { next: o } = de.close(e);
  un === e && (un = de.all[0]?.id ?? null), fr.forget(e), Hu(e), Gf(e), Wl(e, null), n && (o ? await Ts(o) : (pr(null), cs())), kn(), go();
}
async function FR(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Df(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= Mo && !e.has(s)))
      try {
        const a = await Wu(s, await Ec(s));
        Fa(s, at({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => Bf(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : fl(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((p) => ({ ...p, key: iu().key })), vr.set(Cc(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await Ts(r);
  } catch (s) {
    qt("open", s);
  }
  kn(), go();
}
function zc() {
  C.renameProject.disabled = !y.project, C.duplicateProject.disabled = !y.project, C.deleteProject.disabled = !y.project, C.reload.disabled = !y.project;
}
async function Cu(e = null) {
  try {
    await Rt();
  } catch (t) {
    const n = t instanceof ke ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof ke) || t.code !== "projectLocked" || o === null || !y.project)
      throw t;
    const r = oi.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await _0(y.project, o), await Rt(), ve(u("projects.recovered"));
  }
  if (await yo.projectChanged(e), zc(), kn(), ve(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), y.project)
    try {
      const t = await B0(y.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ve(
          u("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
C.reload.addEventListener("click", () => {
  He("reload", async () => {
    await Rt(), ve(u("projects.refreshed"));
  }, "read");
});
C.newProject.addEventListener("click", () => {
  Zo.setOpen(!1), Gb.open();
});
let un = null;
async function Zw() {
  const e = de.active;
  e && (ri(), pr(null), un = e.id, cs());
}
function dp() {
  if (!de.active) {
    C.canvasEmpty.scrollTop = 0;
    return;
  }
  fn(), He("home", Zw, "read");
}
C.home.addEventListener("click", dp);
Z("home-logo").addEventListener("click", dp);
C.agents.addEventListener("click", () => {
  pu.open();
});
const Ma = [
  ["add-text-section", "toolbar.textButton", C.addText],
  ["add-shape-section", "toolbar.elementsButton", C.addShape],
  ["add-upload-section", "toolbar.uploadsButton", C.addImage],
  ["add-template-section", "toolbar.templatesButton", C.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", C.addFonts]
];
function Qw(e) {
  for (const t of [C.selectTool, C.addText, C.addShape, C.addImage, C.templatesToggle, C.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Aa = "add-text-section", Pm = !1, Eu = !1;
function xn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Fc() {
  return xn() ? C.structure.classList.contains("mobile-open") : !C.structure.classList.contains("dock-closed");
}
function Qn(e) {
  e && Yo(!1, !1), xn() ? C.structure.classList.toggle("mobile-open", e) : (C.structure.classList.toggle("dock-closed", !e), y.project && Is("dock", e ? "open" : "closed")), C.dockToggle.setAttribute("aria-expanded", String(Fc()));
}
function is() {
  return C.workspace.classList.contains("panels-hidden");
}
function Yo(e, t = !0) {
  if (e === is() || e && C.canvas.hidden) return;
  const n = document.activeElement, o = C.templatesPanel, r = n instanceof HTMLElement && [C.addPanel, C.structure, C.inspector, document.getElementById("selection-tools-root"), C.selectTool.closest(".toolrail"), C.positionPopover, o].some((s) => s?.contains(n));
  C.workspace.classList.toggle("panels-hidden", e), y.project && Is("panels", e ? "hidden" : "shown"), C0(e), e && (So(!1), o.classList.contains("open") && (yo.setOpen(!1), C.openTemplates.hidden = !1), r && (C.canvas.hidden ? C.panelsToggle.getClientRects().length > 0 ? C.panelsToggle : C.home : C.canvas).focus()), t && ve(e ? u("panels.hiddenStatus", { keys: ng("panels.toggle") }) : u("panels.shownStatus"));
}
let da = null;
function Bs(e = "add-text-section", t = C.addText) {
  Yo(!1, !1), Aa = e, y.project && !xn() && Is("drawer", e), ws.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !C.addPanel.contains(n) ? da = n : (C.addPanel.classList.contains("collapsed") || !da) && (da = t), C.addPanel.classList.remove("collapsed"), xn() && Qn(!1);
  const o = Ma.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  C.addPanelTitle.dataset.i18n = o, C.addPanelTitle.textContent = u(o);
  for (const [r] of Ma) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  _c(e === "add-template-section"), C.addPanel.scrollTop = 0, Qw(t);
}
function _c(e = !0) {
  const t = e && yo.isVisible();
  yo.setOpen(t), C.openTemplates.hidden = t;
}
function Jn() {
  y.project && !xn() && Is("drawer", "closed"), ws.setVisible(!1), C.addPanel.classList.add("collapsed"), Qw(C.selectTool);
}
function _R() {
  const e = da;
  Jn(), da = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : C.canvas.hidden || C.canvas.focus();
}
C.addPanelClose.addEventListener("click", Jn);
C.addText.addEventListener("click", () => Bs("add-text-section", C.addText));
C.addShape.addEventListener("click", () => Bs("add-shape-section", C.addShape));
C.addImage.addEventListener("click", () => Bs("add-upload-section", C.addImage));
C.templatesToggle.addEventListener("click", () => Bs("add-template-section", C.templatesToggle));
C.addFonts.addEventListener("click", () => {
  He("fonts", () => kr(), "read");
});
async function kr(e = !1) {
  Bs("add-fonts-section", C.addFonts), await ws.reload(), e && ws.focusInstall();
}
async function BR(e) {
  try {
    return ((await Wm()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class up extends Error {
}
async function VR(e) {
  const t = lt();
  t && await ei(`add ${e}`, Cs(t, []), (n, o) => HR(e, n, o), {
    done: ({ created: n }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ve(u("editor.addedText", { preset: u(o) }));
      const [r] = n ?? [];
      r && y.selection.join() === r && Sr(r);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof up && kr(!0).catch((o) => qt("fonts", o));
    }
  });
}
async function HR(e, t, n) {
  const o = await nj(), r = (e === "caption" ? await BR(o) : void 0) ?? o[0];
  if (!r) throw new up();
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
  return Nr(
    t.project,
    at(t),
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
    Pe(n),
    !1,
    dt(n)
  );
}
async function qR(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: Bb, width: Vb } } : { fill: Vf }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Nr(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: r,
      type: "shape",
      shape: a,
      ...s
    },
    Pe(n),
    !1,
    dt(n)
  );
}
async function WR(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Nr(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Vf
    },
    Pe(n),
    !1,
    dt(n)
  );
}
C.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = lt();
  o && VR(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    yr(
      `add ${s}`,
      (i, c) => qR(s, i, c),
      r,
      () => ve(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && r && Ga("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    yr("add path", (i, c) => WR(a, i, c), r, () => ve(u("editor.addedPath")));
  });
});
C.undo.addEventListener("click", () => ex("undo"));
C.redo.addEventListener("click", () => ex("redo"));
let Tm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Tm = t : (t || Tm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function ex(e) {
  if (ao.isOpen() || !y.project) return;
  const t = Et.lastWrite, n = ao.count(), o = [...Ui].filter((a) => a.project === y.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: y.project, direction: e, done: !1 };
  Ui.add(s), xl(), Mr(e, async (a) => {
    t?.failed || ao.count() !== n || r && !r.done || (await UR(a, e), s.done = ao.count() === n);
  }, !0, !0).finally(() => {
    Ui.delete(s), xl();
  });
}
async function UR(e, t) {
  const n = Qt.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await nx(e, t, r.take);
      } catch (a) {
        if (!tx(a)) throw a;
      }
    const s = await Nu(e);
    if (!n?.find(s)) return Pu(e, t, s);
  }
  Pu(e, t, await Nu(e));
}
function tx(e) {
  return e instanceof ke && e.code === "historyStepChanged";
}
async function Nu(e) {
  const t = await oj(e);
  if (!t || t.undoStep === void 0) throw new ke("editorTooOld", "no steps", null);
  return t;
}
function Pu(e, t, n, o = !1) {
  if (y.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    Qt.get(e)?.none(t), ve(u(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  qf.close(), ao.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: Q1(r),
      page: r.pageId === void 0 ? u("steps.pageList") : s < 0 ? u("steps.otherPage") : u("pages.pageName", { index: s + 1 }),
      by: Qt.get(e)?.isOwn(r.transaction) ? u("activity.you") : eN(r)
    }),
    confirm: () => {
      Mr(t, async (a) => {
        if (a === e)
          try {
            await nx(e, t, r.transaction);
          } catch (i) {
            if (!tx(i)) throw i;
            Pu(e, t, await Nu(e), !0);
          }
      }, !0, !0);
    }
  }), He("follow", () => Rt(), "background");
}
async function nx(e, t, n) {
  const o = _o(), r = br(), s = y.document && Dt(y.document), a = await rj(e, t, n);
  if (await Ec(e), y.project !== e) return;
  const i = st.get(e)?.root, c = i && r ? sj(i, o, _o(), r, a.pageId ?? null) : null;
  if (c?.list) {
    lw(e, o, _o()), await Rt(c.page), ve(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ve(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Pc(c.page);
  else {
    const d = s && a.version === Pe(s) + (t === "undo" ? -1 : 1);
    await xu(d ? s : null, a, () => Rt());
  }
}
C.exportButton.addEventListener("click", () => Wn.open());
aj((e, t) => Tu(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), lt);
ij(KR);
function KR(e) {
  yr(
    "add asset",
    (t, n) => ox(t, n, e, dt(n)),
    void 0,
    (t) => ve(u("uploads.addedVersion", { name: jj(e), version: t.version }))
  );
}
function ox(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = b1(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return Nr(e.project, at(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Pe(t), !1, o);
}
async function rx(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Du(e.project, at(e), n);
  if (!s || !a) throw new ke("editorTooOld", "no revision", null);
  if (r !== Pe(t) || s !== dt(t)) throw new ke("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function sx(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && y.document && Ue(t) && !Fs(n, Dt(y.document)));
    let c = n ? null : Cs(t, []);
    if (n && !xo(n, () => {
      c = Cs(t, []);
    })) return a(new Error(u(i() ? "status.dialogOld" : y.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    ei(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? u("status.dialogOld") : d instanceof ke ? d.code === "malformedRequest" ? d.message : $s(d) : d instanceof La ? Ub(d) : String(d)))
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
  qb.insert((t) => sx("insert generated layer", e, null, async (n, o) => {
    const r = await lj(n.project, at(n), t, Pe(o), dt(o));
    return { ...r, created: [r.layer] };
  }, (n) => ve(u("generated.addedVersion", { version: n.version }))));
});
function Tu(e, t, n, o = lt()) {
  e && yr(t === "svg" ? "add vector" : "add image", async (r, s) => {
    C.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await rx(r, s, e);
    return ox(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    ve(u("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    C.uploadFeedback.textContent = u(r ? "uploads.added" : "uploads.failed", { name: e.name });
  });
}
for (const e of ["dragenter", "dragover"])
  C.stageViewport.addEventListener(e, (t) => t.preventDefault());
C.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !y.document) return;
  const n = C.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    Tu(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  Tu(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function Qo(e) {
  ys = e, y.project && Is("view", e), Wt();
}
C.historyShortcut.addEventListener("click", () => Qo("history"));
C.dockToggle.addEventListener("click", () => {
  const e = !Fc();
  Qn(e), e && (xn() && Jn(), C.layersTab.focus());
});
C.selectTool.addEventListener("click", () => {
  y.document && (Jn(), yo.setOpen(!1), xn() && Qn(!1), C.canvas.focus());
});
C.positionClose.addEventListener("click", () => So(!1));
C.positionPopover.addEventListener("click", (e) => {
  const t = en.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || xo(t, () => GR(e)) || ni(kt());
});
function GR(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Dn().length > 0 && y.document) {
    const a = Ns(), i = zw(a);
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
    So(!1), jR(`place layer ${t.title.toLowerCase()}`, p);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || Dn().length === 0) return;
  const r = [...Dn()];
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
  s && (So(!1), be("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Da() && !C.positionPopover.contains(t) && !C.inspector.contains(t) && So(!1), Zt.isOpen() && !C.contextMenu.contains(t) && Zt.close();
});
C.openTemplates.addEventListener("click", () => {
  if (!yo.isVisible()) {
    ve(u("editor.noSlotsHint")), Jn(), Qo("properties"), Qn(!0);
    return;
  }
  _c(!0), C.templatesPanel.scrollIntoView({ block: "nearest" });
});
C.templatesClose.addEventListener("click", () => _c(!1));
C.zoomOut.addEventListener("click", () => _s(Za() / 1.2));
C.zoomIn.addEventListener("click", () => _s(Za() * 1.2));
C.zoomValue.addEventListener("click", () => _s(null));
C.zoom100.addEventListener("click", () => _s(1));
C.zoomFit.addEventListener("click", () => _s(null));
C.panelsToggle.addEventListener("click", () => Yo(!is()));
C.editCanvas.addEventListener("click", () => {
  Zt.close(), y.selection = [], Wt(), gt(), it(), Qo("properties"), Yo(!1, !1), Qn(!0);
});
function ax(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || bo.active || C.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * C.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  MR(n, e.clientX, e.clientY);
}
C.stageViewport.addEventListener("wheel", ax, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) ax(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? C.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    C.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
C.stageViewport.addEventListener("scroll", () => {
  !y.document || C.canvas.hidden || !ti() || (Ot && (Ot.stale = !0), jo(), Ot || Ds(!0));
}, { passive: !0 });
function ix() {
  C.structure.classList.remove("mobile-open"), xn() && (ws.setVisible(!1), C.addPanel.classList.add("collapsed")), C.dockToggle.setAttribute("aria-expanded", String(Fc()));
}
const YR = new MutationObserver(Lc);
for (const e of [C.workspace, C.addPanel, C.structure])
  YR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Ed = C.statusChromeRoot.querySelector(".notice-stack");
Ed && new ResizeObserver(() => {
  const e = Ed.offsetHeight;
  C.workspace.style.setProperty("--notice-height", `${e}px`), C.workspace.toggleAttribute("data-notice", e > 0), Lc();
}).observe(Ed);
window.addEventListener("resize", () => {
  Lc(), ix();
});
const XR = new ResizeObserver(Lc);
XR.observe(C.stageViewport);
ix();
let Rs = !1, ts = null, fp = !1, lx = !1, ls = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (fp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  fp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  lx = fp;
}, { capture: !0 });
C.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (ls = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
C.stageViewport.addEventListener("pointerleave", () => {
  ls = null;
});
C.canvas.addEventListener("blur", () => {
  delete C.canvas.dataset.pointerFocus;
});
function JR() {
  if (!ls) return !1;
  const e = document.elementFromPoint(ls.x, ls.y);
  return e !== null && C.stageViewport.contains(e);
}
function ZR(e) {
  e.pointerType !== "touch" && (ls = { x: e.clientX, y: e.clientY }), !(!y.document || C.canvas.hidden) && (Dl(e.target) || (C.canvas.dataset.pointerFocus = "", document.activeElement !== C.canvas && C.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Aw(e) || e.code === "Space" && (Rs && e.preventDefault(), Rs = !1, C.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Rs = !1, C.stageViewport.classList.remove("pan-ready"), ts?.();
});
C.stageViewport.addEventListener("pointerdown", (e) => {
  if (ZR(e), e.button !== 1 && !(Rs && e.button === 0)) {
    Xn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), ts?.();
  let t = { x: e.clientX, y: e.clientY };
  C.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (AR(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), C.stageViewport.classList.remove("panning"), ts === o && (ts = null), Ot && (Xn(), jo());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  ts = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const QR = S1(
  C.stage,
  C.overlay,
  () => !!(y.document && !y.drag && !Lt && !bo.active && !y.editingText && !Rs && !ts && !Zt.isOpen() && !Da()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, Wt(), it(), gt());
  }
), eI = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', cx = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function tI() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function nI(e) {
  if (!y.document || C.canvas.hidden || y.editingText || mt.isOpen() || Zt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Dl(t) || t.closest(cx) ? !1 : t === C.canvas || !lx && JR() ? !0 : C.stageViewport.contains(t) && !t.closest(eI);
}
function Dl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function dx() {
  if (y.drag || Lt || y.editingText || mt.isOpen() || cr.isOpen()) return;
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
  t("projects.newButton", "ph-plus", () => C.newProject.click()), t("settings.openButton", "ph-gear-six", () => C.settings.click()), t("shortcuts.title", "ph-keyboard", cr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => C.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => kr(), "read");
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", dp), t("export.openButton", "ph-export", () => C.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => C.reload.click()), C.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => C.undo.click()), C.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => C.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => C.panelsToggle.click());
    const a = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => C.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      C.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", qf.open, void 0, `${a} grid columns layout ${u("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of cj)
      t(c, d, () => Hl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        xn() && Jn(), Qn(!0), Qo(i);
      });
    for (const [, i, c] of Ma)
      c !== C.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of Oc(kt(), wo("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => C.zoomFit.click(), "canvas.zoomLabel");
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
      label: Dc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Ol(a.id);
      }
    });
  for (const a of Kw) {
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
      run: () => hp(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of De(Ne(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: gx(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && gp(i.id);
        }
      });
  const o = Kf(), r = o?.type === "text" && Tt(o), s = en.get("palette") ?? null;
  for (const a of $o.families)
    e.push({
      id: `font-${a}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && xo(s, () => {
          be("change font", { op: "update", id: o.id, fontFamily: a });
        }) : He("fonts", async () => {
          await kr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Zt.close(), So(!1), cr.open(e);
}
Z("command-palette").addEventListener("click", dx);
window.addEventListener("keydown", (e) => {
  if (cr.isOpen() || qn.busy() || e.isComposing || e.defaultPrevented || mt.ownedKey()) return;
  if (bo.active) {
    e.preventDefault(), e.key === "Escape" && bo.cancel();
    return;
  }
  if (y.drag) {
    Aw(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && tI()) return;
  const t = (h) => Ap(h, e).length > 0, n = e.target instanceof Element && e.target.closest(cx);
  if (!n && !mt.isOpen() && !y.editingText && !y.drag && !Lt && (t("commands") || t("shortcuts") && !Dl(e.target))) {
    e.preventDefault(), t("commands") ? dx() : cr.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !mt.isOpen() && !Zt.isOpen()) return;
  if (e.key === "Escape" && Lt) {
    e.preventDefault(), xr();
    return;
  }
  const o = Ap("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Yo(!is());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && ga(e.target, Pa()) !== null && !e.target.closest("form, .slot-row") || Tc(e.target) && e.target !== Qe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && C.structure.contains(e.target) && !C.canvas.hidden) {
    e.preventDefault(), C.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (Dl(e.target) && !a || sR.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === C.canvas && !C.canvas.hidden && !y.editingText && !mt.isOpen() && !Zt.isOpen() && !C.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Yo(!is());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!nI(e.target)) return;
    Rs = !0, C.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (C.canvas.hidden) return;
    e.preventDefault(), Hl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? C.redo : C.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Ll();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), kt().every(Tt) && Ll() && $l("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Uw();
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
    const h = C.canvas.getBoundingClientRect();
    Ia(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Zt.isOpen()) {
      Zt.close(), C.canvas.focus();
      return;
    }
    if (mt.isOpen()) {
      mt.close();
      return;
    }
    if (!C.addPanel.classList.contains("collapsed") && !is()) {
      e.preventDefault(), _R();
      return;
    }
    y.selection = [], Zt.close(), So(!1), Wt(), gt(), it();
    return;
  }
  const i = Kf(), c = kt();
  if (t("edit") && i?.type === "text" && Tt(i)) {
    e.preventDefault(), Sr(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !Tt(h))) return;
  if (t("delete")) {
    e.preventDefault(), $l();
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
    const h = Dw(c.map((v) => v.id)), m = lt();
    wn("nudge selection", h.map((v) => ({ op: "move", id: v, dx: f[0], dy: f[1] })), m, $r(m, h));
  }
});
function cs() {
  fn(), Yo(!1, !1), Bu(null), C.canvas.hidden = !0, C.canvasControlsRoot.hidden = !0, C.canvasHints.hidden = !0, _w(), PR(), Jw(), Aa === "add-fonts-section" && Jn(), yo.setOpen(!1), C.canvasEmpty.hidden = !1, On.show(), zc(), Qr(C.undo, !1), Qr(C.redo, !1), C.version.textContent = "–", Wt(), gt(), it();
}
function pp() {
  return de.size < vs ? !0 : (ve(u("home.tabLimit", { max: vs }), "error"), !1);
}
async function ux(e) {
  try {
    return await Bc(e), !0;
  } catch (t) {
    const n = t instanceof ke ? $s(t) : String(t);
    return ve(u("home.createdClosed", { id: e, error: n }), "error"), On.refresh(), !1;
  }
}
async function fx(e, t) {
  try {
    await Promise.all([la.pause(e), fr.pause(e), Hu(e), gw()]);
    const n = await t();
    return la.forget(e), fr.forget(e), On.forget(e), oi.delete(e), n;
  } catch (n) {
    throw Vu(e), la.resume(e), fr.resume(e), n;
  }
}
function px(e, t) {
  Ga("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await fx(e, () => dj(e, n));
      ve(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, HT(e, o.project), Gf(e), Wl(e, null), un === e && (un = o.project), Vu(o.project), go()), await Bc(), r && de.active === r && (Zo.setCurrentProject(o.project), await Rt()), kn();
    });
  });
}
let Nd = null;
function hp(e, t) {
  Nd?.stop();
  const n = Nd = Et.watchEdits(e);
  Ga("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    Nd = null, He("copy project", async () => {
      if (n.refused) throw new Wf(u("projects.notDuplicated", { reason: Kb(n.refused.error) }));
      if (!pp()) return;
      const r = await uj(e, o);
      await ux(r.id) && ve(u("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function hx(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await fx(e, () => fj(e)), await zR(e), ve(u("projects.deleted", { name: n })), await Bc();
  });
}
C.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), px(e, y.document?.name ?? null));
});
C.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), hp(e, y.document?.name ?? null));
});
C.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (mt.isOpen() && mt.close(), hx(e, y.document?.name ?? null));
});
function zl(e = Mo + 1) {
  return ql("", e, { sort: "modified" });
}
async function mx() {
  try {
    Zo.setPageSets(await V0());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Bc(e, t = !1) {
  e && (C.search.value = "");
  const n = C.search.value.trim(), o = await (n ? ql(n) : zl());
  mp(o.projects, n, o.unreadable), t || (mx(), e ? await si(e) : await On.refresh(n ? void 0 : o));
}
function mp(e, t, n = []) {
  vx = Ff({ projects: [...e], unreadable: [...n] }), t || (Kw = e);
  for (const o of e) o.name && oi.set(o.id, o.name);
  Zo.setProjects(e, t, y.project, n);
}
let Fl = [], lo = [], ai = !1, Xi = 0, Ji = !1;
function gx(e, t) {
  if (e.name) return e.name;
  const n = zu(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${le(t + 1)}`;
}
function Rm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of De(Ne(e)).entries())
    t.set(o.id, gx(o, n));
  return t;
}
function Or() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Rm(r)), t.get(r);
  }
  $0({
    agents: Fl,
    polling: ai,
    workspace: bE(lo, oi, e ? void 0 : n),
    project: e && y.project ? wE(lo, y.project, e.id, Mn, Rm(e)) : []
  });
}
function Ru(e) {
  Fl = e, Ld(e.length);
}
async function Im(e) {
  return y.project !== e.project && await si(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (ve(u("activity.layerMissing"), "error"), !1) : !0;
}
function gp(e) {
  const t = y.document && ag(y.document, e);
  if (!t) {
    ve(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], gt(), it(), Wt(), xn() && Qn(!1), Xn();
  const n = Za(), o = zs();
  y.pan = {
    x: (C.stageViewport.clientWidth + o.left - o.right) / 2 - (t.x + t.width / 2) * n,
    y: (C.stageViewport.clientHeight + o.top - o.bottom) / 2 - (t.y + t.height / 2) * n
  }, lp(y.pan), jo(), C.canvas.focus({ preventScroll: !0 });
}
function oI(e) {
  Mr("show page", async (t) => {
    if (await Pc(e.pageId), t !== e.project || y.project !== e.project || y.document?.id !== e.pageId || e.layerId !== null && !ag(y.document, e.layerId)) {
      ve(u("activity.layerMissing"), "error");
      return;
    }
    if (e.layerId !== null) gp(e.layerId);
    else if (e.canvas) {
      C.editCanvas.click();
      const n = () => document.querySelector("#canvas-margins-top");
      for (let o = 0; o < 60 && !n()?.getClientRects().length; o += 1)
        await new Promise((r) => requestAnimationFrame(r));
      n()?.focus(), n()?.scrollIntoView({ block: "center" });
    } else C.canvas.focus({ preventScroll: !0 });
    ve(u("export.reviewReturn"));
  }, !1);
}
b0({
  open() {
    if (!y.project) {
      hj();
      return;
    }
    xn() && Jn(), Qn(!0), Qo("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Im(e) || gp(e.layerId);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Im(e)) throw new Wf(Md() === "error" ? Ad() : u("activity.layerMissing"));
        try {
          const t = await pj(e.project, e.transaction, e.version);
          ve(u("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof ke && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Rt(), vp(), new ke("agentStepChanged", "step not undone", null)) : t;
        }
        await Rt();
      }
    }, "write", e.project);
  }
});
async function vp() {
  const e = ++Xi, t = lo, n = Fl;
  try {
    const o = await mj();
    if (e !== Xi || o.type !== "snapshot") return;
    n === Fl && Ru(o.agents);
    const r = lo;
    lo = yE(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const i = lo.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && co(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Or();
  } catch {
    e === Xi && ai && yx();
  }
}
function rI(e) {
  switch (e.type) {
    case "agents":
      Ru(e.agents), yj(e.agents);
      return;
    case "snapshot":
      Xi++, Ru(e.agents), lo = e.activity.slice().reverse(), co(Ji), Ji && (ca(), Wn.changed(null)), Ji = !0;
      break;
    case "project": {
      const t = e.activity;
      lo = vE(lo, t), Wn.changed(t.project);
      const n = y.project === t.project && Ho();
      if (co(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && ca(), n) return;
      break;
    }
    case "assets":
      co(!1, e), Wn.changed(e.project, !0);
      break;
    case "workspace":
      ca(), Wn.changed(null), vp(), co(!0);
      return;
  }
  Or();
}
let vx = "", Mm = !0;
async function yx() {
  if (Mm)
    try {
      const { count: e } = await gj();
      (!Ji || ai) && Ld(e);
    } catch (e) {
      e instanceof ke && e.code.startsWith("http4") && (Mm = !1, Ld(null));
    }
}
let Qe = null;
function sI(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === C.search || e.target instanceof Node && C.canvasEmpty.contains(e.target) || sI(e.target) && (Qe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Qe && !(Tc(Qe) && Qe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Qe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Qe && (Qe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Qe || !Tc(Qe) || Qe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Qe = null);
}, !0);
function aI() {
  return Qe !== document.activeElement && (Qe = null), document.activeElement?.closest("[data-draft]") ? !0 : Qe instanceof HTMLInputElement && Qe.type === "number" && jt?.form.contains(Qe) || Qe instanceof Element && Qe.closest("#guides-panel") ? !1 : Qe !== null;
}
function bx() {
  return document.visibilityState === "visible" && !qn.busy() && !cr.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Lt && !Ot && !y.editingText && !aI() && Sa() && !document.body.classList.contains("stopped");
}
function Ho() {
  return !fu && bx();
}
const an = /* @__PURE__ */ new Map();
let ii = !1, Iu = 0, Mu, Au = !1, Js = 0;
function co(e, t) {
  if (Sa()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !an.has(n) && an.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && an.set(t.project, t), (!t || t.project !== y.project) && (ii = !0, Iu++), Vc();
  }
}
function Vc(e = 0) {
  Au || document.visibilityState !== "visible" || !Sa() || !ii && !an.size || (window.clearTimeout(Mu), !e && Ho() ? cI() : Mu = window.setTimeout(() => Vc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? co(!1) : Vc(), y.project && document.visibilityState === "visible" && ca();
});
async function iI(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, i = a ? Mn : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Pe(s)) return;
  const c = await Et.outcome(a ? "follow" : "follow tab", async () => {
    const d = await za(t, at({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!bx() || Et.size) {
      an.get(t) === e && an.set(t, { ...e });
      return;
    }
    const p = Pe(s) === Pe(d) && JSON.stringify(s) === JSON.stringify(d);
    if (p) for (const f of [s, Dt(s)]) rg(f, dt(d));
    if (r === de.active)
      p ? pw() : Ar(d), o?.actor.kind === "agent" && o.version === Pe(d) && E0([...o.created, ...o.changed], o.actor.detail ?? null, p ? s : d);
    else {
      if (p) return;
      const f = r.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set(De(Ne(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, de.markChanged(t), y.project || Or(), kn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof ke && d.code === "noSuchProject") {
      ii = !0;
      return;
    }
    if (d instanceof ke && d.code === "noSuchPage") {
      r === de.active && Os(t);
      return;
    }
    throw d;
  }
}
async function lI() {
  const e = Iu, t = C.search.value.trim(), n = await zl();
  if (!Ho()) return;
  if (On.refresh(n, !0), !C.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await ql(t) : n;
    if (!Ho() || t !== C.search.value.trim()) return;
    Ff(s) !== vx && mp(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Mo + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await zl(r)).projects, !Ho()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Pe(i) && !an.has(s) && an.set(s, { project: s, documentId: i.id });
  }
  e === Iu && (ii = !1);
}
async function cI() {
  Au = !0;
  try {
    const e = y.project && an.get(y.project), t = [...an.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Ho()) break;
      an.get(n.project) === n && (await iI(n), an.get(n.project) === n && Ho() && an.delete(n.project));
    }
    ii && Ho() && await lI(), Js = 0;
  } catch {
    Js = Math.min(5e3, Js ? Js * 2 : 300);
  } finally {
    Au = !1, Vc(Js);
  }
}
const dI = xE({
  receive: rI,
  polling(e) {
    ai = e, Or(), ca(), Wn.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (vp(), co(!1), y.project && st.get(y.project) && Os(y.project));
  }
});
C.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && He("stop", async () => {
    await vj(), dI(), window.clearTimeout(Mu), C.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(u("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([kT, ST]), n = Df(t).projects.length === 0 ? requestAnimationFrame(() => On.showLoading()) : null, o = await jT;
  n !== null && cancelAnimationFrame(n), C.shutdown.hidden = !e.canShutdown, js = L1(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = mx();
  yx(), Jb();
  const s = "error" in o ? null : o;
  s && mp(s.projects, "", s.unreadable);
  const a = await VN();
  if (await FR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await Zw(), de.active || (kn(), zc(), "error" in o ? On.showError(o.error) : On.show(o)), await Promise.all([r, $T]), a) {
    const i = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? ve(`${u("updates.partial")}${i}`, "error") : (vb(), ve(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ve(u("status.ready", { version: e.version }));
}, "read");
