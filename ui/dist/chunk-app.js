import { m as Tm, n as Nd, c as Sr, u as dt, a as Fl, b as Rm, d as kx, O as Ji, g as ko, F as Cx, e as Ex, f as Im, A as Mm, P as cn, i as Nx, h as _l, j as Mu, C as Am, k as Lm, l as $m, R as Dm, o as Om, s as zm, p as Px, q as Tx, r as Rx, t as Ix, v as Mx, w as Ax, x as Lx, y as $x, z as Dx, B as Ox, D as wp, E as zx, G as Uc, H as Fx, I as _x, J as Bx, K as xp, L as jp, M as Vx, N as Zi, Q as ke, S as Hx, T as Ie, U as Qi, V as qx, W as po, X as Sp, Y as Fm, Z as Aa, _ as Pd, $ as _m, a0 as Gr, a1 as Wx, a2 as el, a3 as Bl, a4 as Td, a5 as Ux, a6 as Bm, a7 as Kx, a8 as kp, a9 as Gx, aa as Yx, ab as Xx, ac as Cp, ad as Vm, ae as Ep, af as Hm, ag as Co, ah as La, ai as qm, aj as Vl, ak as $a, al as Jx, am as Au, an as Lu, ao as Np, ap as Wm, aq as Ti, ar as Pn, as as Zx, at as Qx, au as Um, av as e0, aw as $u, ax as t0, ay as n0, az as r0, aA as o0, aB as Km, aC as oa, aD as Pp, aE as Oe, aF as Te, aG as da, aH as tl, aI as s0, aJ as a0, aK as Tp, aL as i0, aM as Du, aN as l0, aO as Gm, aP as sa, aQ as Rd, aR as Hl, aS as nl, aT as tr, aU as c0, aV as Zs, aW as Is, aX as Ym, aY as d0, aZ as u0, a_ as Id, a$ as Md, b0 as f0, b1 as p0, b2 as h0, b3 as Xm, b4 as ho, b5 as Jm, b6 as m0, b7 as Rp, b8 as g0, b9 as v0, ba as y0, bb as b0, bc as Ip, bd as w0, be as x0, bf as Da, bg as j0, bh as Zm, bi as Ct, bj as Eo, bk as Qm, bl as Oa, bm as eg, bn as S0, bo as k0, bp as C0, bq as tg, br as E0, bs as N0, bt as Ou, bu as P0, bv as zu, bw as T0, bx as R0, by as ng, bz as I0, bA as rg, bB as Fu, bC as M0, bD as _u, bE as A0, bF as L0, bG as Mp, bH as $0, bI as D0, bJ as og, bK as O0, bL as z0, bM as sg, bN as F0, bO as ag, bP as _0, bQ as Bu, bR as ig, bS as B0, bT as Vu, bU as V0, bV as za, bW as H0, bX as lg, bY as cg, bZ as q0, b_ as W0, b$ as Hu, c0 as U0, c1 as ql, c2 as K0, c3 as G0, c4 as Y0, c5 as dg, c6 as X0, c7 as J0, c8 as Z0, c9 as Ap, ca as ug, cb as fg, cc as Q0, cd as ej, ce as tj, cf as nj, cg as rj, ch as oj, ci as sj, cj as aj, ck as ij, cl as lj, cm as cj, cn as dj, co as uj, cp as fj, cq as pj, cr as Ad, cs as hj, ct as mj, cu as gj, cv as vj, cw as yj, cx as bj } from "./chunk-main.js";
import { K as rl, r as g, M as wj, z as Wl, p as cs, t as Un, N as xj, O as jj, f as we, u as ce, C as pg, F as No, Q as qu, j as l, B as oe, a as _e, c as qe, x as et, b as xn, S as ln, E as Sj, i as gr, V as Ul, D as ol, P as Xt, v as Wu, W as hg, X as kj, Y as Cj, Z as Ej, _ as Uu, $ as Ku, U as Gn, a0 as Yr, d as $t, w as Ut, g as kt, k as We, I as vn, a1 as sl, l as Nj, H as Kl, a2 as Ms, h as mg, a3 as Pj, e as Gl, A as Mn, R as Ko, a4 as Lp, a5 as Ri, L as gg, m as Be, n as Ae, T as G, o as te, G as je, a6 as Tj, J as al } from "./chunk-mantine-root.js";
import { u as Rj, I as pn, T as $p, S as me } from "./chunk-Title.js";
import { t as u, formatNumber as le, formatCount as Fe, formatTime as Ij, getLocale as Hr, readNumber as vg, numberText as Mj, setLocale as Aj } from "./i18n.js";
function il(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function Lj(e, t) {
  return e in t ? rl(t[e]) : rl(e);
}
function $j(e, t) {
  const n = e.map((r) => ({
    value: r,
    px: Lj(r, t)
  }));
  return n.sort((r, o) => r.px - o.px), n;
}
function ts(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Or(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function Dj(e, t) {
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
function Jo(e) {
  const t = g.useRef(e);
  return g.useEffect(() => {
    t.current = e;
  }), g.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function Yl(e, t) {
  const { delay: n, flushOnUnmount: r, leading: o, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = Jo(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), p = g.useMemo(() => {
    const f = Object.assign((...h) => {
      window.clearTimeout(i.current), d.current = h;
      const m = f._isFirstCall;
      f._isFirstCall = !1;
      function v() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, f._isFirstCall = !0, f._hasPendingCallback = !1;
      }
      function y() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const C = d.current;
            v(), a(...C);
          }
        }, s));
      }
      if (o && m) {
        a(...h);
        const C = () => {
          v();
        }, j = () => {
          i.current !== 0 && (v(), a(...h));
        }, k = () => {
          v();
        };
        f.flush = j, f.cancel = k, i.current = window.setTimeout(C, n), y();
        return;
      }
      if (o && !m) {
        f._hasPendingCallback = !0;
        const C = () => {
          i.current !== 0 && (v(), a(...h));
        }, j = () => {
          v();
        };
        f.flush = C, f.cancel = j;
        const k = () => {
          v();
        };
        i.current = window.setTimeout(k, n), y();
        return;
      }
      f._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (v(), a(...h));
      }, w = () => {
        v();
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
    o,
    s
  ]);
  return g.useEffect(() => () => {
    r ? p.flush() : p.cancel();
  }, [p, r]), p;
}
function Oj(e, t) {
  return wj("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const zj = (e) => (e + 1) % 1e6;
function Fj() {
  const [, e] = g.useReducer(zj, 0);
  return e;
}
function _j(e, t, n) {
  const r = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, r, n), () => window.removeEventListener(e, r, n)), [e]);
}
function yg(e) {
  return {
    x: Or(e.x, 0, 1),
    y: Or(e.y, 0, 1)
  };
}
function bg(e, t, n = "ltr") {
  const r = g.useRef(!1), o = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (r.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const p = ({ x: j, y: k }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (r.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const M = Or((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: Or((k - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, f = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", C, { passive: !1 }), document.addEventListener("touchend", v);
      }, h = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", C), document.removeEventListener("touchend", v);
      }, m = () => {
        !o.current && r.current && (o.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), f());
      }, v = () => {
        o.current && r.current && (o.current = !1, c(!1), h(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, y = (j) => {
        m(), j.preventDefault(), x(j);
      }, x = (j) => p({
        x: j.clientX,
        y: j.clientY
      }), w = (j) => {
        j.cancelable && j.preventDefault(), m(), C(j);
      }, C = (j) => {
        j.cancelable && j.preventDefault(), p({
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
function Bj(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!Dj(e[n], t[n])) return !1;
  return !0;
}
function Vj(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return Bj(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function Dp(e, t) {
  g.useEffect(e, Vj(t));
}
function Hj(e, t, n = { autoInvoke: !1 }) {
  const r = g.useRef(null), o = Jo(e), s = g.useCallback((...i) => {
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
function qj(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function Wj() {
  const [e, t] = g.useState(!1);
  return Wl(() => {
    t(typeof window < "u" && !Uj() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function Uj() {
  return navigator.userAgent.includes("OPR");
}
function Kj(e, t, n) {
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
function Gj() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function Yj(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Kc(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function ll(e) {
  return typeof e == "number" && e > 0;
}
function Xj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: r, expanded: o, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => r?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [p, f] = g.useState(o ? {} : a), [h, m] = g.useState(o ? "entered" : "exited"), v = (j) => {
    Un.flushSync(() => f(j));
  }, y = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Yj(j);
    return { transition: `height ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  cs(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), o ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Un.flushSync(() => m("entering")), y({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Kc(d);
        if (!ll(E)) {
          v({}), m("entered"), c();
          return;
        }
        y({
          ...x(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Un.flushSync(() => m("exiting"));
      const E = Kc(d);
      if (!ll(E)) {
        v(a), m("exited"), c();
        return;
      }
      y({
        ...x(E),
        willChange: "height",
        height: E
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || y({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [o]);
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (o) {
        const k = Kc(d);
        k === p.height ? v({}) : y({ height: k }), m("entered"), c();
      } else p.height === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !o,
      inert: !o,
      ref: Tm(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function Jj(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function Gc(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function Zj({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: r, expanded: o, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => r?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [p, f] = g.useState(o ? {} : a), [h, m] = g.useState(o ? "entered" : "exited"), v = (j) => {
    Un.flushSync(() => f(j));
  }, y = (j) => {
    v((k) => ({
      ...k,
      ...j
    }));
  }, x = (j) => {
    const k = e ?? Jj(j);
    return { transition: `width ${k}ms ${t}, opacity ${k}ms ${t}` };
  }, w = g.useRef(0);
  cs(() => {
    w.current += 1;
    const j = w.current, k = () => w.current === j;
    e !== 0 && i(), o ? window.requestAnimationFrame(() => {
      !k() || !d.current || (Un.flushSync(() => m("entering")), y({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!k() || !d.current) return;
        const E = Gc(d);
        if (!ll(E)) {
          v({}), m("entered"), c();
          return;
        }
        y({
          ...x(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!k() || !d.current) return;
      Un.flushSync(() => m("exiting"));
      const E = Gc(d);
      if (!ll(E)) {
        v(a), m("exited"), c();
        return;
      }
      y({
        ...x(E),
        willChange: "width",
        width: E
      }), window.requestAnimationFrame(() => {
        !k() || !d.current || y({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [o]);
  const C = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (o) {
        const k = Gc(d);
        k === p.width ? v({}) : y({ width: k }), m("entered"), c();
      } else p.width === 0 && (v(a), m("exited"), c());
  };
  return {
    state: h,
    getCollapseProps: (j) => ({
      "aria-hidden": !o,
      inert: !o,
      ref: Tm(d, j?.ref),
      onTransitionEnd: C,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...p
      }
    })
  };
}
function wg() {
  return typeof process < "u" && process.env, "development";
}
function xg(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const r = JSON.stringify(n);
    if (t.has(r)) return t.get(r);
    const o = e(...n);
    return t.set(r, o), o;
  };
}
function Qj(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Ii(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const r = t.querySelectorAll("*");
  for (let o = 0; o < r.length; o += 1) {
    const s = r[o];
    if (s.shadowRoot) {
      const a = Ii(e, s.shadowRoot);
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
function Fa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function Op(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((r) => r.remove());
}
function eS({ keepTransitions: e } = {}) {
  const t = g.useRef(Nd), n = g.useRef(-1), r = g.use(xj), o = jj(), s = g.useRef(o?.());
  if (!r) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (f) => {
    r.setColorScheme(f), t.current = e ? () => {
    } : Op(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    r.clearColorScheme(), t.current = e ? () => {
    } : Op(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = Oj("light", { getInitialValueInEffect: !1 }), d = r.colorScheme === "auto" ? c : r.colorScheme, p = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: r.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: p
  };
}
function cl(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, r) => ({
    ...n,
    ...cl(r, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const tS = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, jg = we((e) => {
  const { children: t, expanded: n, transitionDuration: r, transitionTimingFunction: o, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: p, ref: f, orientation: h, ...m } = ce("Collapse", tS, e), v = pg(), y = No(), x = qu(), w = y.respectReducedMotion && x ? 0 : r, C = (h === "horizontal" ? Zj : Xj)({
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
        ...cl(s, y),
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
  const j = C.state === "exited";
  let k;
  return d === !1 ? k = j ? null : t : d === !0 ? k = p === "display-none" ? t : /* @__PURE__ */ l.jsx(g.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : k = t, /* @__PURE__ */ l.jsx(oe, {
    ...m,
    ...C.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${w}ms ${o}` : "none",
        ...cl(s, y),
        ...d && p === "display-none" && j ? { display: "none" } : {}
      },
      ref: f
    }),
    children: k
  });
});
jg.displayName = "@mantine/core/Collapse";
const [nS, jn] = Sr("ScrollArea.Root component was not found in tree");
function qr(e, t) {
  const n = g.useEffectEvent(t);
  Wl(() => {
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
function rS(e) {
  const { style: t, ...n } = e, r = jn(), [o, s] = g.useState(0), [a, i] = g.useState(0), c = !!(o && a);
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
function oS(e) {
  const t = jn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(rS, { ...e }) : null;
}
const sS = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Sg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: r, getStyles: o, ref: s, ...a } = ce("ScrollAreaRoot", sS, e), [i, c] = g.useState(null), [d, p] = g.useState(null), [f, h] = g.useState(null), [m, v] = g.useState(null), [y, x] = g.useState(null), [w, C] = g.useState(0), [j, k] = g.useState(0), [E, M] = g.useState(!1), [A, T] = g.useState(!1), $ = dt(s, c);
  return /* @__PURE__ */ l.jsx(nS, {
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
      scrollbarY: y,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: T,
      onCornerWidthChange: C,
      onCornerHeightChange: k,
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
Sg.displayName = "@mantine/core/ScrollAreaRoot";
function kg(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function Xl(e) {
  const t = kg(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
  return Math.max(r, 18);
}
function Cg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function aS(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function zp(e, t, n = "ltr") {
  const r = Xl(t), o = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - o, a = t.content - t.viewport, i = s - r, c = aS(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Cg([0, a], [0, i])(c);
}
function iS(e, t, n, r = "ltr") {
  const o = Xl(n), s = o / 2, a = t || s, i = o - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, p = n.content - n.viewport, f = r === "ltr" ? [0, p] : [p * -1, 0];
  return Cg([c, d], f)(e);
}
function Eg(e, t) {
  return e > 0 && e < t;
}
function Mr(e) {
  return e ? parseInt(e, 10) : 0;
}
function so(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (r) => {
    e?.(r), (n === !1 || !r.defaultPrevented) && t?.(r);
  };
}
const [lS, Ng] = Sr("ScrollAreaScrollbar was not found in tree");
function Pg(e) {
  const { sizes: t, hasThumb: n, onThumbChange: r, onThumbPointerUp: o, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: p, ...f } = e, h = jn(), [m, v] = g.useState(null), y = dt(p, v), x = g.useRef(null), w = g.useRef(""), { viewport: C } = h, j = t.content - t.viewport, k = g.useEffectEvent(c), E = Jo(a), M = Yl(d, 10), A = (T) => {
    if (x.current) {
      const $ = T.clientX - x.current.left, R = T.clientY - x.current.top;
      i({
        x: $,
        y: R
      });
    }
  };
  return g.useEffect(() => {
    const T = ($) => {
      const R = $.target;
      m?.contains(R) && k($, j);
    };
    return document.addEventListener("wheel", T, { passive: !1 }), () => document.removeEventListener("wheel", T, { passive: !1 });
  }, [
    C,
    m,
    j
  ]), g.useEffect(E, [t, E]), qr(m, M), qr(h.content, M), /* @__PURE__ */ l.jsx(lS, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: Jo(r),
      onThumbPointerUp: Jo(o),
      onThumbPositionChange: E,
      onThumbPointerDown: Jo(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...f,
      ref: y,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...f.style
      },
      onPointerDown: so(e.onPointerDown, (T) => {
        T.preventDefault(), T.button === 0 && (T.target.setPointerCapture(T.pointerId), x.current = m.getBoundingClientRect(), w.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(T));
      }),
      onPointerMove: so(e.onPointerMove, A),
      onPointerUp: so(e.onPointerUp, (T) => {
        const $ = T.target;
        $.hasPointerCapture(T.pointerId) && (T.preventDefault(), $.releasePointerCapture(T.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = w.current, x.current = null;
      }
    })
  });
}
const Tg = (e) => {
  const { sizes: t, onSizesChange: n, style: r, ref: o, ...s } = e, a = jn(), [i, c] = g.useState(), d = g.useRef(null), p = dt(o, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Pg, {
    "data-orientation": "horizontal",
    ...s,
    ref: p,
    sizes: t,
    style: {
      ...r,
      "--sa-thumb-width": `${Xl(t)}px`
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.x),
    onDragScroll: (f) => e.onDragScroll(f.x),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + f.deltaX;
        e.onWheelScroll(m), Eg(m, h) && f.preventDefault();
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
Tg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Rg(e) {
  const { sizes: t, onSizesChange: n, style: r, ref: o, ...s } = e, a = jn(), [i, c] = g.useState(), d = g.useRef(null), p = dt(o, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Pg, {
    ...s,
    "data-orientation": "vertical",
    ref: p,
    sizes: t,
    style: {
      "--sa-thumb-height": `${Xl(t)}px`,
      ...r
    },
    onThumbPointerDown: (f) => e.onThumbPointerDown(f.y),
    onDragScroll: (f) => e.onDragScroll(f.y),
    onWheelScroll: (f, h) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + f.deltaY;
        e.onWheelScroll(m), Eg(m, h) && f.preventDefault();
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
Rg.displayName = "@mantine/core/ScrollAreaScrollbarY";
function Jl(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: r } = Fl(), o = jn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = kg(i.viewport, i.content), p = {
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
  }, f = (h, m) => iS(h, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Tg, {
    ...p,
    onThumbPositionChange: () => {
      if (o.viewport && s.current) {
        const h = o.viewport.scrollLeft, m = zp(h, i, r);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (h) => {
      o.viewport && (o.viewport.scrollLeft = h);
    },
    onDragScroll: (h) => {
      o.viewport && (o.viewport.scrollLeft = f(h, r));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Rg, {
    ...p,
    onThumbPositionChange: () => {
      if (o.viewport && s.current) {
        const h = o.viewport.scrollTop, m = zp(h, i);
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
Jl.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function Gu(e) {
  const t = jn(), { forceMount: n, ...r } = e, [o, s] = g.useState(!1), a = e.orientation === "horizontal", i = Yl(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return qr(t.viewport, i), qr(t.content, i), n || o ? /* @__PURE__ */ l.jsx(Jl, {
    "data-state": o ? "visible" : "hidden",
    ...r
  }) : null;
}
Gu.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Ig(e) {
  const { forceMount: t, ...n } = e, r = jn(), [o, s] = g.useState(!1);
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
  }, [r.scrollArea, r.scrollHideDelay]), t || o ? /* @__PURE__ */ l.jsx(Gu, {
    "data-state": o ? "visible" : "hidden",
    ...n
  }) : null;
}
Ig.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function cS(e) {
  const { forceMount: t, ...n } = e, r = jn(), o = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = Yl(() => a("idle"), 100);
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
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(Jl, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: so(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: so(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Ld(e) {
  const { forceMount: t, ...n } = e, r = jn(), { onScrollbarXEnabledChange: o, onScrollbarYEnabledChange: s } = r, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? o(!0) : s(!0), () => {
    a ? o(!1) : s(!1);
  }), [
    a,
    o,
    s
  ]), r.type === "hover" ? /* @__PURE__ */ l.jsx(Ig, {
    ...n,
    forceMount: t
  }) : r.type === "scroll" ? /* @__PURE__ */ l.jsx(cS, {
    ...n,
    forceMount: t
  }) : r.type === "auto" ? /* @__PURE__ */ l.jsx(Gu, {
    ...n,
    forceMount: t
  }) : r.type === "always" ? /* @__PURE__ */ l.jsx(Jl, { ...n }) : null;
}
Ld.displayName = "@mantine/core/ScrollAreaScrollbar";
function dS(e, t = () => {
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
function Mg(e) {
  const { style: t, ref: n, ...r } = e, o = jn(), s = Ng(), { onThumbPositionChange: a } = s, i = dt(n, s.onThumbChange), c = g.useRef(void 0), d = Yl(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: p } = o;
    if (p) {
      const f = () => {
        if (d(), !c.current) {
          const h = dS(p, a);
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
    onPointerDownCapture: so(e.onPointerDownCapture, (p) => {
      const f = p.target.getBoundingClientRect(), h = p.clientX - f.left, m = p.clientY - f.top;
      s.onThumbPointerDown({
        x: h,
        y: m
      });
    }),
    onPointerUp: so(e.onPointerUp, s.onThumbPointerUp)
  });
}
Mg.displayName = "@mantine/core/ScrollAreaThumb";
function $d(e) {
  const { forceMount: t, ...n } = e, r = Ng();
  return t || r.hasThumb ? /* @__PURE__ */ l.jsx(Mg, { ...n }) : null;
}
$d.displayName = "@mantine/core/ScrollAreaThumb";
function Ag({ children: e, style: t, ref: n, onWheel: r, ...o }) {
  const s = jn(), a = dt(n, s.onViewportChange), i = (c) => {
    if (r?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: p, clientHeight: f, scrollWidth: h, clientWidth: m } = s.viewport, v = d < 1, y = d >= p - f - 1;
      h > m && (v || y) && c.stopPropagation();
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
Ag.displayName = "@mantine/core/ScrollAreaViewport";
var Yu = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Lg = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, $g = qe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: r }) => {
  let o = n;
  return n && r && (r === "x" ? o = `${n} auto` : r === "y" && (o = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": et(t),
    "--scrollarea-over-scroll-behavior": o
  } };
}), Zn = we((e) => {
  const t = ce("ScrollArea", Lg, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: p, viewportProps: f, viewportRef: h, onScrollPositionChange: m, children: v, offsetScrollbars: y, scrollbars: x, onBottomReached: w, onTopReached: C, onLeftReached: j, onRightReached: k, overscrollBehavior: E, startScrollPosition: M, verticalScrollbarPosition: A, attributes: T, ...$ } = t, [R, B] = g.useState(!1), [z, _] = g.useState(!1), [D, q] = g.useState(!1), F = g.useRef(!0), I = g.useRef(!1), N = g.useRef(!0), P = g.useRef(!1), O = _e({
    name: "ScrollArea",
    props: t,
    classes: Yu,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: c,
    varsResolver: $g
  }), H = g.useRef(null), [L, V] = g.useState(null), W = g.useCallback((ee) => {
    V((ue) => ue === ee ? ue : ee);
  }, []), Q = Rm([
    h,
    H,
    W
  ]);
  return qr(y === "present" ? L : null, () => {
    const ee = H.current;
    ee && (_(ee.scrollHeight > ee.clientHeight), q(ee.scrollWidth > ee.clientWidth));
  }), Wl(() => {
    M && H.current && H.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Sg, {
    getStyles: O,
    type: d === "never" ? "always" : d,
    scrollHideDelay: p,
    scrollbars: x,
    ...O("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(Ag, {
        ...f,
        ...O("viewport", { style: f?.style }),
        ref: Q,
        "data-offset-scrollbars": y === !0 ? "xy" : y || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": y === "present" && !D ? "true" : void 0,
        "data-vertical-hidden": y === "present" && !z ? "true" : void 0,
        onScroll: (ee) => {
          f?.onScroll?.(ee), m?.({
            x: ee.currentTarget.scrollLeft,
            y: ee.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: pe, clientHeight: Le, scrollLeft: se, scrollWidth: X, clientWidth: ae } = ee.currentTarget, he = ue - (pe - Le) >= -0.8, Ce = ue === 0;
          he && !I.current && w?.(), Ce && !F.current && C?.(), I.current = he, F.current = Ce;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !P.current && k?.(), Y && !N.current && j?.(), P.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Ld, {
        ...O("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || y === "present" && !D ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx($d, { ...O("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Ld, {
        ...O("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || y === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx($d, { ...O("thumb") })
      }),
      /* @__PURE__ */ l.jsx(oS, {
        ...O("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": R || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
Zn.displayName = "@mantine/core/ScrollArea";
const Xu = we((e) => {
  const { children: t, classNames: n, styles: r, scrollbarSize: o, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: p, onScrollPositionChange: f, unstyled: h, variant: m, viewportProps: v, scrollbars: y, style: x, vars: w, onBottomReached: C, onTopReached: j, startScrollPosition: k, verticalScrollbarPosition: E, onOverflowChange: M, ...A } = ce("ScrollAreaAutosize", Lg, e), T = g.useRef(null), [$, R] = g.useState(null), B = g.useCallback((F) => {
    R((I) => I === F ? I : F);
  }, []), z = Rm([
    p,
    T,
    B
  ]), _ = g.useRef(!1), D = g.useRef(!1), q = g.useEffectEvent(() => {
    const F = T.current;
    if (!F || !M) return;
    const I = F.scrollHeight > F.clientHeight;
    I !== _.current && (D.current ? M(I) : (D.current = !0, I && M(!0)), _.current = I);
  });
  return qr(M ? $ : null, q), /* @__PURE__ */ l.jsx(oe, {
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
      children: /* @__PURE__ */ l.jsx(Zn, {
        classNames: n,
        styles: r,
        scrollHideDelay: s,
        scrollbarSize: o,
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
        scrollbars: y,
        onBottomReached: C,
        onTopReached: j,
        startScrollPosition: k,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
Zn.classes = Yu;
Zn.varsResolver = $g;
Xu.displayName = "@mantine/core/ScrollAreaAutosize";
Xu.classes = Yu;
Zn.Autosize = Xu;
const uS = {
  duration: 100,
  transition: "fade"
};
function Fp(e, t) {
  return {
    ...uS,
    ...t,
    ...e
  };
}
const [fS, kr] = Sr("ModalBase component was not found in tree");
function pS({ opened: e, transitionDuration: t }) {
  const [n, r] = g.useState(e), o = g.useRef(-1), s = qu() ? 0 : t;
  return g.useEffect(() => (e ? (r(!0), window.clearTimeout(o.current)) : s === 0 ? r(!1) : o.current = window.setTimeout(() => r(!1), s), () => window.clearTimeout(o.current)), [e, s]), n;
}
function hS({ id: e, transitionProps: t, opened: n, trapFocus: r, closeOnEscape: o, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = xn(e), [d, p] = g.useState(!1), [f, h] = g.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, v = pS({
    opened: n,
    transitionDuration: m
  });
  return _j("keydown", (y) => {
    y.key === "Escape" && o && !y.isComposing && n && !i?.has(y) && y.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(y), s());
  }, { capture: !0 }), kx({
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
function Dg(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function mS(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, s; r < o; r++)
    (s || !(r in t)) && (s || (s = Array.prototype.slice.call(t, 0, r)), s[r] = t[r]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Mi = "right-scroll-bar-position", Ai = "width-before-scroll-bar", gS = "with-scroll-bars-hidden", vS = "--removed-body-scroll-bar-size";
function Yc(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function yS(e, t) {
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
var bS = typeof window < "u" ? g.useLayoutEffect : g.useEffect, _p = /* @__PURE__ */ new WeakMap();
function wS(e, t) {
  var n = yS(null, function(r) {
    return e.forEach(function(o) {
      return Yc(o, r);
    });
  });
  return bS(function() {
    var r = _p.get(n);
    if (r) {
      var o = new Set(r), s = new Set(e), a = n.current;
      o.forEach(function(i) {
        s.has(i) || Yc(i, null);
      }), s.forEach(function(i) {
        o.has(i) || Yc(i, a);
      });
    }
    _p.set(n, e);
  }, [e]), n;
}
function xS(e) {
  return e;
}
function jS(e, t) {
  t === void 0 && (t = xS);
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
function SS(e) {
  e === void 0 && (e = {});
  var t = jS(null);
  return t.options = Hn({ async: !0, ssr: !1 }, e), t;
}
var Og = function(e) {
  var t = e.sideCar, n = Dg(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return g.createElement(r, Hn({}, n));
};
Og.isSideCarExport = !0;
function kS(e, t) {
  return e.useMedium(t), Og;
}
var zg = SS(), Xc = function() {
}, Zl = g.forwardRef(function(e, t) {
  var n = g.useRef(null), r = g.useState({
    onScrollCapture: Xc,
    onWheelCapture: Xc,
    onTouchMoveCapture: Xc
  }), o = r[0], s = r[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, p = e.enabled, f = e.shards, h = e.sideCar, m = e.noRelative, v = e.noIsolation, y = e.inert, x = e.allowPinchZoom, w = e.as, C = w === void 0 ? "div" : w, j = e.gapMode, k = Dg(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = h, M = wS([n, t]), A = Hn(Hn({}, k), o);
  return g.createElement(
    g.Fragment,
    null,
    p && g.createElement(E, { sideCar: zg, removeScrollBar: d, shards: f, noRelative: m, noIsolation: v, inert: y, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), Hn(Hn({}, A), { ref: M })) : g.createElement(C, Hn({}, A, { className: c, ref: M }), i)
  );
});
Zl.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Zl.classNames = {
  fullWidth: Ai,
  zeroRight: Mi
};
var CS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function ES() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = CS();
  return t && e.setAttribute("nonce", t), e;
}
function NS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function PS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var TS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = ES()) && (NS(t, n), PS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, RS = function() {
  var e = TS();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, Fg = function() {
  var e = RS(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, IS = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Jc = function(e) {
  return parseInt(e || "", 10) || 0;
}, MS = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Jc(n), Jc(r), Jc(o)];
}, AS = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return IS;
  var t = MS(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, LS = Fg(), ns = "data-scroll-locked", $S = function(e, t, n, r) {
  var o = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(gS, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(i, "px ").concat(r, `;
  }
  body[`).concat(ns, `] {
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
  
  .`).concat(Mi, ` {
    right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Ai, ` {
    margin-right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Mi, " .").concat(Mi, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(Ai, " .").concat(Ai, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(ns, `] {
    `).concat(vS, ": ").concat(i, `px;
  }
`);
}, Bp = function() {
  var e = parseInt(document.body.getAttribute(ns) || "0", 10);
  return isFinite(e) ? e : 0;
}, DS = function() {
  g.useEffect(function() {
    return document.body.setAttribute(ns, (Bp() + 1).toString()), function() {
      var e = Bp() - 1;
      e <= 0 ? document.body.removeAttribute(ns) : document.body.setAttribute(ns, e.toString());
    };
  }, []);
}, OS = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  DS();
  var s = g.useMemo(function() {
    return AS(o);
  }, [o]);
  return g.createElement(LS, { styles: $S(s, !t, o, n ? "" : "!important") });
}, Dd = !1;
if (typeof window < "u")
  try {
    var ui = Object.defineProperty({}, "passive", {
      get: function() {
        return Dd = !0, !0;
      }
    });
    window.addEventListener("test", ui, ui), window.removeEventListener("test", ui, ui);
  } catch {
    Dd = !1;
  }
var _o = Dd ? { passive: !1 } : !1, zS = function(e) {
  return e.tagName === "TEXTAREA";
}, _g = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !zS(e) && n[t] === "visible")
  );
}, FS = function(e) {
  return _g(e, "overflowY");
}, _S = function(e) {
  return _g(e, "overflowX");
}, Vp = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = Bg(e, r);
    if (o) {
      var s = Vg(e, r), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, BS = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, VS = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, Bg = function(e, t) {
  return e === "v" ? FS(t) : _S(t);
}, Vg = function(e, t) {
  return e === "v" ? BS(t) : VS(t);
}, HS = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, qS = function(e, t, n, r, o) {
  var s = HS(e, window.getComputedStyle(t).direction), a = s * r, i = n.target, c = t.contains(i), d = !1, p = a > 0, f = 0, h = 0;
  do {
    if (!i)
      break;
    var m = Vg(e, i), v = m[0], y = m[1], x = m[2], w = y - x - s * v;
    (v || w) && Bg(e, i) && (f += w, h += v);
    var C = i.parentNode;
    i = C && C.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? C.host : C;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (p && Math.abs(f) < 1 || !p && Math.abs(h) < 1) && (d = !0), d;
}, fi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Hp = function(e) {
  return [e.deltaX, e.deltaY];
}, qp = function(e) {
  return e && "current" in e ? e.current : e;
}, WS = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, US = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, KS = 0, Bo = [];
function GS(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), r = g.useRef(), o = g.useState(KS++)[0], s = g.useState(Fg)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var y = mS([e.lockRef.current], (e.shards || []).map(qp), !0).filter(Boolean);
      return y.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), y.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = g.useCallback(function(y, x) {
    if ("touches" in y && y.touches.length === 2 || y.type === "wheel" && y.ctrlKey)
      return !a.current.allowPinchZoom;
    var w = fi(y), C = n.current, j = "deltaX" in y ? y.deltaX : C[0] - w[0], k = "deltaY" in y ? y.deltaY : C[1] - w[1], E, M = y.target, A = Math.abs(j) > Math.abs(k) ? "h" : "v";
    if ("touches" in y && A === "h" && M.type === "range")
      return !1;
    var T = window.getSelection(), $ = T && T.anchorNode, R = $ ? $ === M || $.contains(M) : !1;
    if (R)
      return !1;
    var B = Vp(A, M);
    if (!B)
      return !0;
    if (B ? E = A : (E = A === "v" ? "h" : "v", B = Vp(A, M)), !B)
      return !1;
    if (!r.current && "changedTouches" in y && (j || k) && (r.current = E), !E)
      return !0;
    var z = r.current || E;
    return qS(z, x, y, z === "h" ? j : k);
  }, []), c = g.useCallback(function(y) {
    var x = y;
    if (!(!Bo.length || Bo[Bo.length - 1] !== s)) {
      var w = "deltaY" in x ? Hp(x) : fi(x), C = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && WS(E.delta, w);
      })[0];
      if (C && C.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!C) {
        var j = (a.current.shards || []).map(qp).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), k = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        k && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(y, x, w, C) {
    var j = { name: y, delta: x, target: w, should: C, shadowParent: YS(w) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(k) {
        return k !== j;
      });
    }, 1);
  }, []), p = g.useCallback(function(y) {
    n.current = fi(y), r.current = void 0;
  }, []), f = g.useCallback(function(y) {
    d(y.type, Hp(y), y.target, i(y, e.lockRef.current));
  }, []), h = g.useCallback(function(y) {
    d(y.type, fi(y), y.target, i(y, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Bo.push(s), e.setCallbacks({
      onScrollCapture: f,
      onWheelCapture: f,
      onTouchMoveCapture: h
    }), document.addEventListener("wheel", c, _o), document.addEventListener("touchmove", c, _o), document.addEventListener("touchstart", p, _o), function() {
      Bo = Bo.filter(function(y) {
        return y !== s;
      }), document.removeEventListener("wheel", c, _o), document.removeEventListener("touchmove", c, _o), document.removeEventListener("touchstart", p, _o);
    };
  }, []);
  var m = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: US(o) }) : null,
    m ? g.createElement(OS, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function YS(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const XS = kS(zg, GS);
var Hg = g.forwardRef(function(e, t) {
  return g.createElement(Zl, Hn({}, e, { ref: t, sideCar: XS }));
});
Hg.classNames = Zl.classNames;
function qg({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: r, id: o, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: p, closeOnClickOutside: f, withinPortal: h, portalProps: m, lockScroll: v, children: y, zIndex: x, shadow: w, padding: C, __vars: j, unstyled: k, removeScrollProps: E, __handledEscapeEvents: M, ...A }) {
  const { _id: T, titleMounted: $, bodyMounted: R, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = hS({
    id: o,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: r,
    returnFocus: p,
    handledEscapeEvents: M
  }), { key: D, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(Ji, {
    ...m,
    withinPortal: h,
    children: /* @__PURE__ */ l.jsx(fS, {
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
        getTitleId: () => `${T}-title`,
        getBodyId: () => `${T}-body`,
        titleMounted: $,
        bodyMounted: R,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: k
      },
      children: /* @__PURE__ */ l.jsx(Hg, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(oe, {
          ...A,
          id: T,
          __vars: {
            ...j,
            "--mb-z-index": (x || ko("modal")).toString(),
            "--mb-shadow": Sj(w),
            "--mb-padding": ln(C)
          },
          children: y
        })
      }, D)
    })
  });
}
qg.displayName = "@mantine/core/ModalBase";
function JS() {
  const e = kr();
  return g.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var ds = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function Wg({ className: e, ...t }) {
  const n = JS(), r = kr();
  return /* @__PURE__ */ l.jsx(oe, {
    id: n,
    className: gr({ [ds.body]: !r.unstyled }, e),
    ...t
  });
}
Wg.displayName = "@mantine/core/ModalBaseBody";
function Ug({ className: e, onClick: t, ...n }) {
  const r = kr();
  return /* @__PURE__ */ l.jsx(Ul, {
    ...n,
    onClick: (o) => {
      r.onClose(), t?.(o);
    },
    className: gr({ [ds.close]: !r.unstyled }, e),
    unstyled: r.unstyled
  });
}
Ug.displayName = "@mantine/core/ModalBaseCloseButton";
function Kg({ transitionProps: e, className: t, innerProps: n, onKeyDown: r, style: o, ref: s, ...a }) {
  const i = kr();
  return /* @__PURE__ */ l.jsx(ol, {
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
      className: gr({ [ds.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Cx, {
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
          className: gr({ [ds.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
Kg.displayName = "@mantine/core/ModalBaseContent";
function Gg({ className: e, ...t }) {
  const n = kr();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "header",
    className: gr({ [ds.header]: !n.unstyled }, e),
    ...t
  });
}
Gg.displayName = "@mantine/core/ModalBaseHeader";
const ZS = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function QS(e) {
  const t = kr();
  return {
    ...ZS,
    ...t.transitionProps,
    ...e
  };
}
function Yg({ onClick: e, transitionProps: t, style: n, visible: r, ...o }) {
  const s = kr(), a = QS(t);
  return /* @__PURE__ */ l.jsx(ol, {
    mounted: r !== void 0 ? r : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Ex, {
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
Yg.displayName = "@mantine/core/ModalBaseOverlay";
function ek() {
  const e = kr();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function Xg({ className: e, ...t }) {
  const n = ek(), r = kr();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "h2",
    className: gr({ [ds.title]: !r.unstyled }, e),
    id: n,
    ...t
  });
}
Xg.displayName = "@mantine/core/ModalBaseTitle";
function tk({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const nk = {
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
var Jg = { root: "m_8bffd616" };
const An = Wu((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: p, align: f, justify: h, wrap: m, direction: v, attributes: y, ...x } = t, w = _e({
    name: "Flex",
    classes: Jg,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = No(), j = hg(), k = kj({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: p,
      align: f,
      justify: h,
      wrap: m,
      direction: v
    },
    theme: C,
    data: nk
  }), E = Cj(), M = E && k.hasResponsiveStyles ? Ej(k.styles, k.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [k.hasResponsiveStyles && /* @__PURE__ */ l.jsx(Uu, {
    selector: `.${M}`,
    styles: k.styles,
    media: k.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(oe, {
    ...w("root", {
      className: M,
      style: Ku(k.inlineStyles)
    }),
    ...x
  })] });
});
An.classes = Jg;
An.displayName = "@mantine/core/Flex";
function rk(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function ok({ target: e, parent: t, ref: n, displayAfterTransitionEnd: r, onTransitionStart: o, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [p, f] = g.useState(typeof r == "boolean" ? r : !1), h = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), w = t.getBoundingClientRect(), C = t.offsetWidth === 0 ? 1 : w.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : w.height / t.offsetHeight, k = window.getComputedStyle(e), E = window.getComputedStyle(t), M = Mr(k.borderTopWidth) + Mr(E.borderTopWidth), A = Mr(k.borderLeftWidth) + Mr(E.borderLeftWidth), T = {
      top: (x.top - w.top) / j - M,
      left: (x.left - w.left) / C - A,
      width: x.width / C,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${T.top}px) translateX(${T.left}px)`, n.current.style.width = `${T.width}px`, n.current.style.height = `${T.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), h(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), y = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && o && o(), i.current = e, h(), e)
      return v.current = new ResizeObserver(m), v.current.observe(e), t && (y.current = new ResizeObserver(m), y.current.observe(t)), () => {
        v.current?.disconnect(), y.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (w) => {
        rk(w.target, t) && (m(), f(!1));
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
  }, [s]), Hj(() => {
    wg() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), Kj((x) => {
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
var Zg = { root: "m_96b553a6" };
const Qg = qe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), Ql = we((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: p, mod: f, displayAfterTransitionEnd: h, onTransitionStart: m, onTransitionEnd: v, attributes: y, ref: x, ...w } = t, C = qu(), j = _e({
    name: "FloatingIndicator",
    classes: Zg,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: Qg,
    stylesCtx: { shouldReduceMotion: C }
  }), k = g.useRef(null), { initialized: E, hidden: M } = ok({
    target: c,
    parent: d,
    ref: k,
    displayAfterTransitionEnd: h,
    onTransitionStart: m,
    onTransitionEnd: v
  }), A = dt(x, k);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(oe, {
    ref: A,
    mod: [{
      initialized: E,
      hidden: M
    }, f],
    ...j("root"),
    ...w
  });
});
Ql.displayName = "@mantine/core/FloatingIndicator";
Ql.classes = Zg;
Ql.varsResolver = Qg;
const [sk, Ju] = Sr("Accordion component was not found in the tree"), [ak, ev] = Sr("Accordion.Item component was not found in the tree");
var _a = {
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
const Zu = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: p, disabled: f, mod: h, ...m } = ce("AccordionControl", null, e), { value: v } = ev(), y = Ju(), x = y.isItemActive(v), w = typeof y.order == "number", C = `h${y.order}`, j = /* @__PURE__ */ l.jsxs(Gn, {
    ...y.getStyles("control", {
      className: n,
      classNames: t,
      style: r,
      styles: o,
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
      c?.(k), y.onChange(v);
    },
    type: "button",
    disabled: f,
    "aria-expanded": x,
    "aria-controls": y.getRegionId(v),
    id: y.getControlId(v),
    onKeyDown: Im({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: y.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: {
          rotate: !y.disableChevronRotation && x,
          position: y.chevronPosition
        },
        ...y.getStyles("chevron", {
          classNames: t,
          styles: o
        }),
        children: a || y.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...y.getStyles("label", {
          classNames: t,
          styles: o
        }),
        children: p
      }),
      i && /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: { "chevron-position": y.chevronPosition },
        ...y.getStyles("icon", {
          classNames: t,
          styles: o
        }),
        children: i
      })
    ]
  });
  return w ? /* @__PURE__ */ l.jsx(C, {
    ...y.getStyles("itemTitle", {
      classNames: t,
      styles: o
    }),
    children: j
  }) : j;
});
Zu.displayName = "@mantine/core/AccordionControl";
Zu.classes = _a;
const Qu = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, value: a, mod: i, ...c } = ce("AccordionItem", null, e), d = Ju();
  return /* @__PURE__ */ l.jsx(ak, {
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
Qu.displayName = "@mantine/core/AccordionItem";
Qu.classes = _a;
const ef = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ce("AccordionPanel", null, e), { value: p } = ev(), f = Ju();
  return /* @__PURE__ */ l.jsx(jg, {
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
ef.displayName = "@mantine/core/AccordionPanel";
ef.classes = _a;
const ik = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, tv = qe((e, { transitionDuration: t, chevronSize: n, radius: r }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : et(n),
  "--accordion-radius": r === void 0 ? void 0 : Ut(r)
} })), ze = Yr((e) => {
  const t = ce("Accordion", ik, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: p, defaultValue: f, onChange: h, id: m, loop: v, transitionDuration: y, disableChevronRotation: x, disableCollapse: w, chevronPosition: C, chevronSize: j, order: k, chevron: E, variant: M, radius: A, chevronIconSize: T, attributes: $, keepMounted: R, keepMountedMode: B, ...z } = t, _ = xn(m), [D, q] = $t({
    value: p,
    defaultValue: f,
    finalValue: d ? [] : null,
    onChange: h
  }), F = (P) => Array.isArray(D) ? D.includes(P) : P === D, I = (P) => {
    if (!Array.isArray(D) && w && P === D) return;
    const O = Array.isArray(D) ? D.includes(P) ? D.filter((H) => H !== P) : [...D, P] : P === D ? null : P;
    q(O);
  }, N = _e({
    name: "Accordion",
    classes: _a,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: tv
  });
  return /* @__PURE__ */ l.jsx(sk, {
    value: {
      isItemActive: F,
      onChange: I,
      getControlId: il(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: il(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(Mm, { size: T }),
      transitionDuration: y,
      disableChevronRotation: x,
      chevronPosition: C,
      order: k,
      loop: v,
      getStyles: N,
      variant: M,
      unstyled: a,
      keepMounted: R,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...N("root"),
      id: _,
      ...z,
      variant: M,
      "data-accordion": !0,
      children: c
    })
  });
});
ze.classes = _a;
ze.varsResolver = tv;
ze.displayName = "@mantine/core/Accordion";
ze.Item = Qu;
ze.Panel = ef;
ze.Control = Zu;
ze.Chevron = Mm;
var nv = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const rv = qe((e, { radius: t, color: n, variant: r, autoContrast: o }) => {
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
}), Ba = we((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, radius: c, color: d, title: p, children: f, id: h, icon: m, withCloseButton: v, onClose: y, closeButtonLabel: x, variant: w, autoContrast: C, role: j, attributes: k, ...E } = t, M = _e({
    name: "Alert",
    classes: nv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    vars: i,
    varsResolver: rv
  }), A = xn(h), T = p && `${A}-title` || void 0, $ = `${A}-body`;
  return /* @__PURE__ */ l.jsx(oe, {
    id: A,
    ...M("root", { variant: w }),
    variant: w,
    ...E,
    role: j || "alert",
    "aria-describedby": f ? $ : void 0,
    "aria-labelledby": p ? T : void 0,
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
              id: T,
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
        v && /* @__PURE__ */ l.jsx(Ul, {
          ...M("closeButton"),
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
Ba.classes = nv;
Ba.varsResolver = rv;
Ba.displayName = "@mantine/core/Alert";
function ov(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => ov(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function sv(e) {
  return e ? e.map((t) => ov(t)) : [];
}
function av(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...av(n.items)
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
const lk = { error: null }, iv = qe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? kt(n, e) : void 0
} })), Va = we((e) => {
  const t = ce("ComboboxChevron", lk, e), { size: n, error: r, style: o, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: p, mod: f, ...h } = t, m = _e({
    name: "ComboboxChevron",
    classes: Vt,
    props: t,
    style: o,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: iv,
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
Va.classes = Vt;
Va.varsResolver = iv;
Va.displayName = "@mantine/core/ComboboxChevron";
const [ck, hn] = Sr("Combobox component was not found in tree");
function lv({ onMouseDown: e, onClick: t, onClear: n, ...r }) {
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
lv.displayName = "@mantine/core/ComboboxClearButton";
const tf = we((e) => {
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
tf.classes = Vt;
tf.displayName = "@mantine/core/ComboboxDropdown";
const dk = { refProp: "ref" }, cv = we((e) => {
  const { children: t, refProp: n, ref: r } = ce("ComboboxDropdownTarget", dk, e);
  if (hn(), !Nx(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(cn.Target, {
    ref: r,
    refProp: n,
    children: t
  });
});
cv.displayName = "@mantine/core/ComboboxDropdownTarget";
const nf = we((e) => {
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
nf.classes = Vt;
nf.displayName = "@mantine/core/ComboboxEmpty";
function rf({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: r, withExpandedAttribute: o, targetType: s, autoComplete: a }) {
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
const uk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, dv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: r, withAriaAttributes: o, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxEventsTarget", uk, e), p = _l(t);
  if (!p) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = hn(), h = rf({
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
    [n]: dt(c, f.store.targetRef, Mu(p))
  });
});
dv.displayName = "@mantine/core/ComboboxEventsTarget";
const of = we((e) => {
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
of.classes = Vt;
of.displayName = "@mantine/core/ComboboxFooter";
const sf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, label: i, id: c, ...d } = ce("ComboboxGroup", null, e), p = hn(), f = xn(c), h = i != null && i !== !1 && i !== "";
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
sf.classes = Vt;
sf.displayName = "@mantine/core/ComboboxGroup";
const af = we((e) => {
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
af.classes = Vt;
af.displayName = "@mantine/core/ComboboxHeader";
function uv({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
uv.displayName = "@mantine/core/ComboboxHiddenInput";
const lf = we((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: r, style: o, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: p, onMouseOver: f, disabled: h, selected: m, mod: v, ...y } = t, x = hn(), w = g.useId(), C = c || w;
  return /* @__PURE__ */ l.jsx(oe, {
    ...x.getStyles("option", {
      className: r,
      classNames: n,
      styles: s,
      style: o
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
lf.classes = Vt;
lf.displayName = "@mantine/core/ComboboxOption";
const cf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, id: s, onMouseDown: a, labelledBy: i, ...c } = ce("ComboboxOptions", null, e), d = hn(), p = xn(s);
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
cf.classes = Vt;
cf.displayName = "@mantine/core/ComboboxOptions";
const fk = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, df = we((e) => {
  const { classNames: t, styles: n, unstyled: r, vars: o, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: p, ...f } = ce("ComboboxSearch", fk, e), h = hn(), m = h.getStyles("search"), v = rf({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(vn, {
    ref: dt(p, h.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || h.size,
    ...v,
    ...f,
    __staticSelector: "Combobox"
  });
});
df.classes = Vt;
df.displayName = "@mantine/core/ComboboxSearch";
const pk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, fv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: r, withAriaAttributes: o, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxTarget", pk, e), p = _l(t);
  if (!p) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const f = hn(), h = rf({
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
    ref: dt(c, f.store.targetRef),
    children: m
  });
});
fv.displayName = "@mantine/core/ComboboxTarget";
function hk(e, t, n) {
  for (let r = e - 1; r >= 0; r -= 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  if (n) {
    for (let r = t.length - 1; r > -1; r -= 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  }
  return e;
}
function mk(e, t, n) {
  for (let r = e + 1; r < t.length; r += 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  if (n) {
    for (let r = 0; r < t.length; r += 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  }
  return e;
}
function gk(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function uf({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: r, onDropdownOpen: o, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = $t({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), p = g.useRef(-1), f = g.useRef(null), h = g.useRef(null), m = g.useRef(-1), v = g.useRef(-1), y = g.useRef(-1), x = g.useCallback((F = "unknown") => {
    i || (c(!0), o?.(F));
  }, [
    c,
    o,
    i
  ]), w = g.useCallback((F = "unknown") => {
    i && (c(!1), r?.(F));
  }, [
    c,
    r,
    i
  ]), C = g.useCallback((F = "unknown") => {
    i ? w(F) : x(F);
  }, [
    w,
    x,
    i
  ]), j = g.useCallback(() => {
    const F = Bn(h.current);
    Ii(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), k = g.useCallback((F) => {
    const I = Bn(h.current), N = Ii(`#${d.current}`, I), P = N ? nr("[data-combobox-option]", N) : null;
    if (!P) return null;
    const O = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return p.current = O, P?.[O] && !P[O].hasAttribute("data-combobox-disabled") ? (j(), P[O].setAttribute("data-combobox-selected", "true"), P[O].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[O].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const F = Bn(h.current), I = Ii(`#${d.current} [data-combobox-active]`, F);
    if (I) {
      const N = nr(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === I);
      return k(N);
    }
    return k(0);
  }, [k]), M = g.useCallback(() => {
    const F = Bn(h.current), I = nr(`#${d.current} [data-combobox-option]`, F);
    return k(mk(p.current, I, s));
  }, [k, s]), A = g.useCallback(() => {
    const F = Bn(h.current), I = nr(`#${d.current} [data-combobox-option]`, F);
    return k(hk(p.current, I, s));
  }, [k, s]), T = g.useCallback(() => {
    const F = Bn(h.current), I = nr(`#${d.current} [data-combobox-option]`, F);
    return k(gk(I));
  }, [k]), $ = g.useCallback((F = "selected", I) => {
    if (typeof F == "number") {
      p.current = F;
      const N = Bn(h.current), P = nr(`#${d.current} [data-combobox-option]`, N);
      I?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    y.current = window.setTimeout(() => {
      const N = Bn(h.current), P = nr(`#${d.current} [data-combobox-option]`, N), O = P.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      p.current = O, I?.scrollIntoView && P[O]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), R = g.useCallback(() => {
    p.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const F = Bn(h.current);
    nr(`#${d.current} [data-combobox-option]`, F)?.[p.current]?.click();
  }, []), z = g.useCallback((F) => {
    d.current = F;
  }, []), _ = g.useCallback(() => {
    m.current = window.setTimeout(() => f.current?.focus(), 0);
  }, []), D = g.useCallback(() => {
    v.current = window.setTimeout(() => h.current?.focus(), 0);
  }, []), q = g.useCallback(() => p.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(v.current), window.clearTimeout(y.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: w,
    toggleDropdown: C,
    selectedOptionIndex: p.current,
    getSelectedOptionIndex: q,
    selectOption: k,
    selectFirstOption: T,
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
    focusTarget: D
  };
}
const vk = {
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
}, pv = qe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": sl(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : et(n),
    "--combobox-option-fz": sl(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), $e = (e) => {
  const t = ce("Combobox", vk, e), { classNames: n, styles: r, unstyled: o, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: p, dropdownPadding: f, resetSelectionOnOptionHover: h, __staticSelector: m, readOnly: v, attributes: y, floatingHeight: x, middlewares: w, ...C } = t, j = x === "viewport" ? {
    ...w,
    flip: !1,
    size: {
      ...typeof w?.size == "object" ? w.size : {},
      padding: typeof w?.size == "object" && w.size.padding !== void 0 ? w.size.padding : 10,
      apply: ({ availableHeight: T, availableWidth: $, elements: R, ...B }) => {
        R.floating.style.setProperty("--combobox-floating-max-height", `${T}px`);
        const z = w?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: T,
          availableWidth: $,
          elements: R,
          ...B
        }) : z && Object.assign(R.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${T}px`
        });
      }
    }
  } : w, k = uf(), E = a || k, M = _e({
    name: m || "Combobox",
    classes: Vt,
    props: t,
    classNames: n,
    styles: r,
    unstyled: o,
    attributes: y,
    vars: i,
    varsResolver: pv
  }), A = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(ck, {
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
      ...C,
      middlewares: j,
      onChange: (T) => !T && A(),
      withRoles: !1,
      unstyled: o,
      children: s
    })
  });
}, yk = (e) => e;
$e.extend = yk;
$e.classes = Vt;
$e.varsResolver = pv;
$e.displayName = "@mantine/core/Combobox";
$e.Target = fv;
$e.Dropdown = tf;
$e.Options = cf;
$e.Option = lf;
$e.Search = df;
$e.Empty = nf;
$e.Chevron = Va;
$e.Footer = of;
$e.Header = af;
$e.EventsTarget = dv;
$e.DropdownTarget = cv;
$e.Group = sf;
$e.ClearButton = lv;
$e.HiddenInput = uv;
function hv({ children: e, role: t }) {
  const n = g.use(Nj);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const ff = g.createContext(null), bk = { hiddenInputValuesSeparator: "," }, pf = Yr(((e) => {
  const { value: t, defaultValue: n, onChange: r, size: o, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: p, maxSelectedValues: f, disabled: h, ...m } = ce("CheckboxGroup", bk, e), [v, y] = $t({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: r
  }), x = (j) => {
    const k = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const E = v.includes(k);
    !E && f && v.length >= f || y(E ? v.filter((M) => M !== k) : [...v, k]);
  }, w = (j) => {
    if (h) return !0;
    if (!f) return !1;
    const k = v.includes(j), E = v.length >= f;
    return !k && E;
  }, C = v.join(d);
  return /* @__PURE__ */ l.jsx(ff, {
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
      children: [/* @__PURE__ */ l.jsx(hv, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: C,
        ...p
      })]
    })
  });
}));
pf.classes = vn.Wrapper.classes;
pf.displayName = "@mantine/core/CheckboxGroup";
var mv = { card: "m_26775b0a" };
const gv = g.createContext(null), wk = { withBorder: !0 }, vv = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), ec = we((e) => {
  const t = ce("CheckboxCard", wk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, defaultChecked: m, onChange: v, indeterminate: y, attributes: x, ...w } = t, C = _e({
    name: "CheckboxCard",
    classes: mv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: vv,
    rootSelector: "card"
  }), j = g.use(ff), k = typeof c == "boolean" ? c : j ? j.value.includes(f || "") : void 0, [E, M] = $t({
    value: k,
    defaultValue: m,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(gv, {
    value: {
      checked: E,
      indeterminate: y
    },
    children: /* @__PURE__ */ l.jsx(Gn, {
      mod: [{
        "with-border": p,
        checked: E,
        indeterminate: y
      }, d],
      ...C("card"),
      ...w,
      role: "checkbox",
      "aria-checked": y ? "mixed" : E,
      onClick: (A) => {
        h?.(A), j?.onChange(f || ""), M(!E);
      }
    })
  });
});
ec.displayName = "@mantine/core/CheckboxCard";
ec.classes = mv;
ec.varsResolver = vv;
var yv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const xk = {
  icon: Am,
  variant: "filled",
  radius: "sm"
}, bv = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Kl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(r, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : kt(n, e),
    "--checkbox-icon-color": o ? kt(o, e) : Fa(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), tc = we((e) => {
  const t = ce("CheckboxIndicator", xk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: p, color: f, iconColor: h, autoContrast: m, checked: v, mod: y, variant: x, disabled: w, attributes: C, ...j } = t, k = _e({
    name: "CheckboxIndicator",
    classes: yv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: bv,
    rootSelector: "indicator"
  }), E = g.use(gv), M = typeof d == "boolean" ? d : E?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...k("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: w
    }, y],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: M,
      ...k("icon")
    })
  });
});
tc.displayName = "@mantine/core/CheckboxIndicator";
tc.classes = yv;
tc.varsResolver = bv;
var wv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const jk = wv;
function hf({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: r, styles: o, unstyled: s, children: a, label: i, description: c, id: d, disabled: p, error: f, size: h, labelPosition: m = "left", bodyElement: v = "div", labelElement: y = "label", variant: x, style: w, vars: C, mod: j, attributes: k, ...E }) {
  const M = _e({
    name: e,
    props: t,
    className: n,
    style: w,
    classes: wv,
    classNames: r,
    styles: o,
    unstyled: s,
    attributes: k
  }), A = c ? `${d}-description` : void 0, T = f && typeof f != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(oe, {
    ...M("root"),
    __vars: {
      "--label-fz": sl(h),
      "--label-lh": We(h, "label-lh")
    },
    mod: [{ "label-position": m }, j],
    variant: x,
    size: h,
    ...E,
    children: /* @__PURE__ */ l.jsxs(oe, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...M("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...M("labelWrapper"),
        "data-disabled": p || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(oe, {
            component: y,
            htmlFor: y === "label" ? d : void 0,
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
            id: T,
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
hf.displayName = "@mantine/core/InlineInput";
var xv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Sk = {
  labelPosition: "right",
  icon: Am,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, jv = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Kl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(r, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : kt(n, e),
    "--checkbox-icon-color": o ? kt(o, e) : Fa(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), On = we((e) => {
  const t = ce("Checkbox", Sk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, label: d, id: p, size: f, radius: h, wrapperProps: m, checked: v, labelPosition: y, description: x, error: w, disabled: C, variant: j, indeterminate: k, icon: E, rootRef: M, iconColor: A, onChange: T, autoContrast: $, mod: R, attributes: B, readOnly: z, onClick: _, withErrorStyles: D, ref: q, ...F } = t, I = g.useRef(null), N = g.use(ff), P = f || N?.size, O = _e({
    name: "Checkbox",
    props: t,
    classes: xv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: jv
  }), { styleProps: H, rest: L } = mg(F), V = xn(p), W = [
    x ? `${V}-description` : void 0,
    w && typeof w != "boolean" ? `${V}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(L.value) ?? v,
    onChange: (pe) => {
      z || (N?.onChange(pe), T?.(pe));
    }
  }, ee = N?.isDisabled?.(L.value) ?? !1, ue = C || ee;
  return g.useEffect(() => {
    I.current && (I.current.indeterminate = k || !1, k ? I.current.setAttribute("data-indeterminate", "true") : I.current.removeAttribute("data-indeterminate"));
  }, [k]), /* @__PURE__ */ l.jsx(hf, {
    ...O("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: V,
    size: P,
    labelPosition: y,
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
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...O("inner"),
      mod: { labelPosition: y },
      children: [/* @__PURE__ */ l.jsx(oe, {
        component: "input",
        id: V,
        ref: dt(I, q),
        mod: {
          error: !!w,
          "with-error-styles": D
        },
        ...O("input", {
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
        ...O("icon")
      })]
    })
  });
});
On.classes = {
  ...xv,
  ...jk
};
On.varsResolver = jv;
On.displayName = "@mantine/core/Checkbox";
On.Group = pf;
On.Indicator = tc;
On.Card = ec;
function ua(e) {
  return "group" in e;
}
function Sv({ options: e, search: t, limit: n }) {
  const r = t.trim().toLowerCase(), o = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (o.length === n) return o;
    ua(a) && o.push({
      group: a.group,
      items: Sv({
        options: a.items,
        search: t,
        limit: n - o.length
      })
    }), ua(a) || a.label.toLowerCase().includes(r) && o.push(a);
  }
  return o;
}
function kk(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function kv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ua(n)) kv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Ck(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Cv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: r, checkIconPosition: o, unstyled: s, renderOption: a }) {
  if (!ua(e)) {
    const c = Ck(r, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Lm, { className: Vt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Vt.optionsDropdownCheckPlaceholder }) : null), p = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Cv, {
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
function Ek({ data: e, hidden: t, hiddenWhenEmpty: n, filter: r, search: o, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: p = !1, withAlignedLabels: f = !1, value: h, checkIconPosition: m, nothingFoundMessage: v, unstyled: y, labelId: x, renderOption: w, scrollAreaProps: C, "aria-label": j }) {
  const k = hn();
  kv(e);
  const E = typeof o == "string" ? (r || Sv)({
    options: e,
    search: d ? o : "",
    limit: s ?? 1 / 0
  }) : e, M = kk(E), A = E.map((T, $) => /* @__PURE__ */ l.jsx(Cv, {
    data: T,
    withCheckIcon: p,
    withAlignedLabels: f,
    value: h,
    checkIconPosition: m,
    unstyled: y,
    renderOption: w
  }, ua(T) ? `group-${typeof T.group == "string" ? T.group : $}` : `${T.value}`));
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
        ...C,
        children: A
      }) : A, M && v && /* @__PURE__ */ l.jsx($e.Empty, { children: v })]
    })
  });
}
var Ev = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const Nv = qe((e, { radius: t, color: n, gradient: r, variant: o, size: s, autoContrast: a, circle: i }) => {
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
    "--badge-dot-color": o === "dot" ? kt(n, e) : void 0
  } };
}), nc = Wu((e) => {
  const t = ce("Badge", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: p, leftSection: f, rightSection: h, children: m, variant: v, fullWidth: y, autoContrast: x, circle: w, mod: C, attributes: j, ...k } = t, E = _e({
    name: "Badge",
    props: t,
    classes: Ev,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Nv
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    variant: v,
    mod: [{
      block: y,
      circle: w,
      "with-right-section": !!h,
      "with-left-section": !!f
    }, C],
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
nc.classes = Ev;
nc.varsResolver = Nv;
nc.displayName = "@mantine/core/Badge";
function Nk(e) {
  const t = e.currentTarget;
  return Bn(t).activeElement !== t;
}
var Pv = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const Wp = { withShadow: !0 }, Tv = qe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ut(t),
  "--cs-size": et(n)
} })), Po = Wu((e) => {
  const t = ce("ColorSwatch", Wp, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: p, children: f, attributes: h, ...m } = ce("ColorSwatch", Wp, t), v = _e({
    name: "ColorSwatch",
    props: t,
    classes: Pv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Tv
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
Po.classes = Pv;
Po.varsResolver = Tv;
Po.displayName = "@mantine/core/ColorSwatch";
function gn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function Pk({ h: e, s: t, l: n, a: r }) {
  const o = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: o > 0 ? 2 * o / (n + o) * 100 : 0,
    v: n + o,
    a: r
  };
}
const Tk = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function Rk(e, t = "deg") {
  return Number(e) * (Tk[t] || 1);
}
const Ik = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Up(e) {
  const t = Ik.exec(e);
  return t ? Pk({
    h: Rk(t[1], t[2]),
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
function Od({ r: e, g: t, b: n, a: r }) {
  const o = Math.max(e, t, n), s = o - Math.min(e, t, n), a = s ? o === e ? (t - n) / s : o === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: gn(60 * (a < 0 ? a + 6 : a), 3),
    s: gn(o ? s / o * 100 : 0, 3),
    v: gn(o / 255 * 100, 3),
    a: r
  };
}
function zd(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Od({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Od({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function Mk(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => gn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...zd(s),
      a
    };
  }
  const r = t.slice(0, 6), o = n(t.slice(6, 8));
  return {
    ...zd(r),
    a: o
  };
}
const Ak = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function Kp(e) {
  const t = Ak.exec(e);
  return t ? Od({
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
const Rv = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, Lk = {
  hex: zd,
  hexa: Mk,
  rgb: Kp,
  rgba: Kp,
  hsl: Up,
  hsla: Up
};
function Qs(e) {
  for (const [, t] of Object.entries(Rv)) if (t.test(e)) return !0;
  return !1;
}
function ro(e) {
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
  for (const [n, r] of Object.entries(Rv)) if (r.test(t)) return Lk[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const rc = g.createContext(null);
function mf({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
mf.displayName = "@mantine/core/ColorPickerThumb";
var oc = {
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
  const t = ce("ColorSlider", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: p, round: f, size: h = "md", focusable: m = !0, value: v, overlays: y, thumbColor: x = "transparent", onScrubStart: w, onScrubEnd: C, __staticSelector: j = "ColorPicker", attributes: k, ref: E, ...M } = t, A = _e({
    name: j,
    classes: oc,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: k,
    rootSelector: "slider"
  }), T = g.use(rc)?.getStyles || A, $ = No(), [R, B] = g.useState({
    y: 0,
    x: v / p
  }), z = g.useRef(R), _ = (N) => f ? Math.round(N * p) : N * p, { ref: D } = bg(({ x: N, y: P }) => {
    z.current = {
      x: N,
      y: P
    }, c?.(_(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = z.current;
      d?.(_(N)), C?.();
    },
    onScrubStart: w
  });
  cs(() => {
    B({
      y: 0,
      x: v / p
    });
  }, [v]);
  const q = (N, P) => {
    N.preventDefault();
    const O = yg(P);
    c?.(_(O.x)), d?.(_(O.x));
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
  }, I = y.map((N, P) => /* @__PURE__ */ g.createElement("div", {
    ...T("sliderOverlay"),
    style: N,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(oe, {
    ...M,
    ref: dt(D, E),
    ...T("slider"),
    size: h,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": p,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${h})` },
    children: [I, /* @__PURE__ */ l.jsx(mf, {
      position: R,
      ...T("thumb", { style: {
        top: et(1),
        background: x
      } })
    })]
  });
});
As.displayName = "@mantine/core/ColorSlider";
As.classes = oc;
const $k = { __staticSelector: "AlphaSlider" }, gf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: r, color: o, ...s } = ce("AlphaSlider", $k, e);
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
gf.displayName = "@mantine/core/AlphaSlider";
gf.classes = As.classes;
function Iv({ h: e, s: t, v: n, a: r }) {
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
function Gp(e, t) {
  const { r: n, g: r, b: o, a: s } = Iv(e);
  return t ? `rgba(${n}, ${r}, ${o}, ${gn(s, 2)})` : `rgb(${n}, ${r}, ${o})`;
}
function Yp({ h: e, s: t, v: n, a: r }, o) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return o ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${gn(r, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Li(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Mv(e) {
  const { r: t, g: n, b: r } = Iv(e);
  return `#${Li(t)}${Li(n)}${Li(r)}`;
}
function Dk(e) {
  const t = Math.round(e.a * 255);
  return `${Mv(e)}${Li(t)}`;
}
const Zc = {
  hex: Mv,
  hexa: (e) => Dk(e),
  rgb: (e) => Gp(e, !1),
  rgba: (e) => Gp(e, !0),
  hsl: (e) => Yp(e, !1),
  hsla: (e) => Yp(e, !0)
};
function En(e, t) {
  return t ? e in Zc ? Zc[e](t) : Zc.hex(t) : "#000000";
}
const Ok = { __staticSelector: "HueSlider" }, vf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: r, color: o, ...s } = ce("HueSlider", Ok, e);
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
vf.displayName = "@mantine/core/HueSlider";
vf.classes = As.classes;
function Av({ className: e, onChange: t, onChangeEnd: n, value: r, saturationLabel: o, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...p }) {
  const { getStyles: f } = g.use(rc), [h, m] = g.useState({
    x: r.s / 100,
    y: 1 - r.v / 100
  }), v = g.useRef(h), { ref: y } = bg(({ x: C, y: j }) => {
    v.current = {
      x: C,
      y: j
    }, t({
      s: Math.round(C * 100),
      v: Math.round((1 - j) * 100)
    });
  }, {
    onScrubEnd: () => {
      const { x: C, y: j } = v.current;
      n({
        s: Math.round(C * 100),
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
  const x = (C, j) => {
    C.preventDefault();
    const k = yg(j);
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
  return /* @__PURE__ */ l.jsxs(oe, {
    ...f("saturation"),
    ref: y,
    ...p,
    role: "slider",
    "aria-label": o,
    "aria-valuenow": h.x,
    "aria-valuetext": En("rgba", r),
    tabIndex: s ? 0 : -1,
    onKeyDown: w,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundColor: `hsl(${r.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...f("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(mf, {
        position: h,
        ...f("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Av.displayName = "@mantine/core/Saturation";
function Lv({ className: e, datatype: t, setValue: n, onChangeEnd: r, size: o, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const p = g.use(rc), f = a.map((h, m) => /* @__PURE__ */ g.createElement(Po, {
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
  }, c === h && /* @__PURE__ */ l.jsx(Lm, {
    size: "35%",
    color: Pj(h) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(oe, {
    ...p.getStyles("swatches"),
    ...d,
    children: f
  });
}
Lv.displayName = "@mantine/core/Swatches";
const zk = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, $v = qe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": We(t, "cp-preview-size"),
  "--cp-width": We(t, "cp-width"),
  "--cp-body-spacing": ln(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": We(t, "cp-thumb-size"),
  "--cp-saturation-height": We(t, "cp-saturation-height")
} })), sc = we((e) => {
  const t = ce("ColorPicker", zk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: p, onChange: f, onChangeEnd: h, withPicker: m, size: v, saturationLabel: y, hueLabel: x, alphaLabel: w, focusable: C, swatches: j, swatchesPerRow: k, fullWidth: E, onColorSwatchClick: M, __staticSelector: A, mod: T, attributes: $, name: R, hiddenInputProps: B, ...z } = t, _ = _e({
    name: A,
    props: t,
    classes: oc,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: $v
  }), D = g.useRef(c || "hex"), q = g.useRef(""), F = g.useRef(-1), I = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [P, O, H] = $t({
    value: d,
    defaultValue: p,
    finalValue: "#FFFFFF",
    onChange: f
  }), [L, V] = g.useState(ro(P)), W = () => {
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
      return q.current = En(D.current, Le), Le;
    }), O(q.current);
  };
  return cs(() => {
    typeof d == "string" && Qs(d) && !I.current && V(ro(d));
  }, [d]), cs(() => {
    D.current = c || "hex", O(En(D.current, L));
  }, [c]), /* @__PURE__ */ l.jsx(rc, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(oe, {
      ..._("wrapper"),
      size: v,
      mod: [{ "full-width": E }, T],
      ...z,
      children: [
        R && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: R,
          value: P,
          ...B
        }),
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Av, {
          value: L,
          onChange: ee,
          onChangeEnd: ({ s: ue, v: pe }) => h?.(En(D.current, {
            ...L,
            s: ue,
            v: pe
          })),
          color: P,
          size: v,
          focusable: C,
          saturationLabel: y,
          onScrubStart: W,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(vf, {
              value: L.h,
              onChange: (ue) => ee({ h: ue }),
              onChangeEnd: (ue) => h?.(En(D.current, {
                ...L,
                h: ue
              })),
              size: v,
              focusable: C,
              "aria-label": x,
              onScrubStart: W,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(gf, {
              value: L.a,
              onChange: (ue) => ee({ a: ue }),
              onChangeEnd: (ue) => {
                h?.(En(D.current, {
                  ...L,
                  a: ue
                }));
              },
              size: v,
              color: En("hex", L),
              focusable: C,
              "aria-label": w,
              onScrubStart: W,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(Po, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Lv, {
          data: j,
          swatchesPerRow: k,
          focusable: C,
          setValue: O,
          value: P,
          onChangeEnd: (ue) => {
            const pe = En(c, ro(ue));
            M?.(pe), h?.(pe), H || V(ro(ue));
          }
        })
      ]
    })
  });
});
sc.classes = oc;
sc.varsResolver = $v;
sc.displayName = "@mantine/core/ColorPicker";
function Fk({ style: e, ...t }) {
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
var Xp = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const Jp = {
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
}, Dv = qe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": We(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": We(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": We(t, "ci-preview-size") }
})), Ha = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], Jp, e), { classNames: n, styles: r, unstyled: o, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: p, closeOnColorSwatchClick: f, eyeDropperButtonProps: h, value: m, defaultValue: v, onChange: y, onChangeEnd: x, onClick: w, onFocus: C, onBlur: j, inputProps: k, format: E = "hex", wrapperProps: M, readOnly: A, withPicker: T, swatches: $, disabled: R, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: D, ...q } = Rj("ColorInput", Jp, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: Xp,
    classNames: n,
    styles: r,
    unstyled: o,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: Dv
  }), { resolvedClassNames: I, resolvedStyles: N } = Gl({
    classNames: n,
    styles: r,
    props: t
  }), [P, O] = g.useState(!1), [H, L] = g.useState(""), [V, W] = $t({
    value: m,
    defaultValue: v,
    finalValue: "",
    onChange: y
  }), { supported: Q, open: ee } = Wj(), ue = /* @__PURE__ */ l.jsx(Mn, {
    ...h,
    ...F("eyeDropperButton", {
      className: h?.className,
      style: h?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: o,
    onClick: () => ee().then((X) => {
      if (X?.sRGBHex) {
        const ae = En(E, ro(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: p || /* @__PURE__ */ l.jsx(Fk, { ...F("eyeDropperIcon") })
  }), pe = (X) => {
    C?.(X), O(!0);
  }, Le = (X) => {
    a && W(H), j?.(X), O(!1);
  }, se = (X) => {
    w?.(X), O(!0);
  };
  return g.useEffect(() => {
    (Qs(V) || V.trim() === "") && L(V);
  }, [V]), cs(() => {
    Qs(V) && W(En(E, ro(V)));
  }, [E]), /* @__PURE__ */ l.jsx(vn.Wrapper, {
    ...M,
    classNames: I,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(cn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: D ? "target" : void 0,
      ...i,
      classNames: I,
      styles: N,
      unstyled: o,
      withRoles: !1,
      disabled: A || T === !1 && (!Array.isArray($) || $.length === 0),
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
          W(ae), Qs(ae) && x?.(En(E, ro(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Po, {
          color: Qs(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: o,
        rightSection: z || (d && !R && !A && Q ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(cn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: Xp.dropdown,
        children: /* @__PURE__ */ l.jsx(sc, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: W,
          onChangeEnd: x,
          format: E,
          swatches: $,
          swatchesPerRow: _,
          withPicker: T,
          size: k.size,
          focusable: !1,
          unstyled: o,
          styles: N,
          classNames: I,
          onColorSwatchClick: () => f && O(!1),
          attributes: M.attributes,
          fullWidth: D
        })
      })]
    })
  });
});
Ha.classes = pn.classes;
Ha.varsResolver = Dv;
Ha.displayName = "@mantine/core/ColorInput";
var Ov = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const _k = { orientation: "horizontal" }, zv = qe((e, { color: t, variant: n, size: r }) => ({ root: {
  "--divider-color": t ? kt(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(r, "divider-size")
} })), ac = we((e) => {
  const t = ce("Divider", _k, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: p, labelPosition: f, mod: h, attributes: m, ...v } = t, y = _e({
    name: "Divider",
    classes: Ov,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: zv
  });
  return /* @__PURE__ */ l.jsx(oe, {
    mod: [{
      orientation: d,
      withLabel: !!p
    }, h],
    role: "separator",
    ...y("root"),
    ...v,
    children: p && /* @__PURE__ */ l.jsx(oe, {
      component: "span",
      mod: { position: f },
      ...y("label"),
      children: p
    })
  });
});
ac.classes = Ov;
ac.varsResolver = zv;
ac.displayName = "@mantine/core/Divider";
const Fv = Yr((e) => {
  const { onChange: t, children: n, multiple: r, accept: o, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: p, ref: f, ...h } = ce("FileButton", null, e), m = g.useRef(null), v = () => {
    !c && m.current?.click();
  }, y = (w) => {
    if (w.currentTarget.files === null) return t(r ? [] : null);
    t(r ? Array.from(w.currentTarget.files) : w.currentTarget.files[0] || null);
  };
  return $m(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: o,
    multiple: r,
    onChange: y,
    ref: dt(f, m),
    name: s,
    form: a,
    capture: d,
    ...p
  }), n({
    onClick: v,
    ...h
  })] });
});
Fv.displayName = "@mantine/core/FileButton";
const Bk = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), Vk = {
  valueComponent: Bk,
  size: "sm"
}, ic = Yr((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], Vk, e), { unstyled: n, vars: r, onChange: o, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: p, valueComponent: f, clearable: h, clearSectionMode: m, clearButtonProps: v, readOnly: y, capture: x, fileInputProps: w, rightSection: C, size: j, placeholder: k, component: E, resetRef: M, classNames: A, styles: T, attributes: $, ...R } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = Gl({
    classNames: A,
    styles: T,
    props: t
  }), [D, q] = $t({
    value: s,
    defaultValue: a,
    onChange: o,
    finalValue: i ? [] : null
  }), F = Array.isArray(D) ? D.length !== 0 : D !== null, I = /* @__PURE__ */ l.jsx(Ul, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = h && F && !y;
  return g.useEffect(() => {
    (Array.isArray(D) && D.length === 0 || D === null) && B.current?.();
  }, [D]), /* @__PURE__ */ l.jsx(Fv, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: p,
    resetRef: dt(B, M),
    disabled: y,
    capture: x,
    inputProps: w,
    children: (P) => /* @__PURE__ */ l.jsx(pn, {
      component: E || "button",
      rightSection: C,
      __clearSection: I,
      __clearable: N,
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
      classNames: A,
      styles: T,
      attributes: $,
      children: F ? /* @__PURE__ */ l.jsx(f, { value: D }) : /* @__PURE__ */ l.jsx(vn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: $,
        children: k
      })
    })
  });
});
ic.classes = pn.classes;
ic.displayName = "@mantine/core/FileInput";
const Hk = [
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
], Zp = {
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
function Qp(e) {
  Object.keys(Zp).forEach((t) => {
    e.style.setProperty(t, Zp[t], "important");
  });
}
function qk(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const r of Hk) n[r] = t[r];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let bt = null;
function Wk(e, t, n = 1, r = 1 / 0) {
  bt || (bt = document.createElement("textarea"), bt.setAttribute("tabindex", "-1"), bt.setAttribute("aria-hidden", "true"), bt.setAttribute("aria-label", "autosize measurement"), Qp(bt)), bt.parentNode === null && document.body.appendChild(bt);
  const { paddingSize: o, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((h) => {
    bt.style[h] = a[h];
  }), Qp(bt), bt.value = t;
  let c = i === "border-box" ? bt.scrollHeight + s : bt.scrollHeight - o;
  bt.value = t, c = i === "border-box" ? bt.scrollHeight + s : bt.scrollHeight - o, bt.value = "x";
  const d = bt.scrollHeight - o;
  let p = d * n;
  i === "border-box" && (p = p + o + s), c = Math.max(p, c);
  let f = d * r;
  return i === "border-box" && (f = f + o + s), c = Math.min(f, c), [c, d];
}
function Uk({ maxRows: e, minRows: t, onChange: n, ref: r, ...o }) {
  const s = o.value !== void 0, a = g.useRef(null), i = dt(a, r), c = g.useRef(0), d = g.useRef(0), p = () => {
    const m = a.current;
    if (!m) return;
    const v = qk(m);
    if (!v) return;
    const [y] = Wk(v, m.value || m.placeholder || "x", t, e);
    c.current !== y && (c.current = y, m.style.setProperty("height", `${y}px`, "important"));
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
    const y = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(v), v = requestAnimationFrame(f));
    });
    return y.observe(m), () => {
      cancelAnimationFrame(v), y.disconnect();
    };
  }, []), g.useEffect(() => {
    const m = () => p();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), g.useEffect(() => {
    const m = (v) => {
      if (a.current?.form === v.target && !s) {
        const y = a.current.value;
        requestAnimationFrame(() => {
          a.current && y !== a.current.value && p();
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
const mo = we((e) => {
  const { autosize: t, maxRows: n, minRows: r, __staticSelector: o, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && wg() !== "test", p = d ? {
    maxRows: n,
    minRows: r
  } : {};
  return /* @__PURE__ */ l.jsx(pn, {
    component: d ? Uk : "textarea",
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
mo.classes = pn.classes;
mo.displayName = "@mantine/core/Textarea";
const [Kk, Ls] = Sr("Modal component was not found in tree");
var Cr = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const lc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalBody", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Wg, {
    ...i.getStyles("body", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
lc.classes = Cr;
lc.displayName = "@mantine/core/ModalBody";
const cc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalCloseButton", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Ug, {
    ...i.getStyles("close", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
cc.classes = Cr;
cc.displayName = "@mantine/core/ModalCloseButton";
const dc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, __hidden: i, ...c } = ce("ModalContent", null, e), d = Ls(), p = d.scrollAreaComponent || tk;
  return /* @__PURE__ */ l.jsx(Kg, {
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
dc.classes = Cr;
dc.displayName = "@mantine/core/ModalContent";
const uc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalHeader", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Gg, {
    ...i.getStyles("header", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
uc.classes = Cr;
uc.displayName = "@mantine/core/ModalHeader";
const fc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalOverlay", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Yg, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
fc.classes = Cr;
fc.displayName = "@mantine/core/ModalOverlay";
const Gk = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ko("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, _v = qe((e, { radius: t, size: n, yOffset: r, xOffset: o }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ut(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": et(r),
  "--modal-x-offset": et(o)
} })), qa = we((e) => {
  const t = ce("ModalRoot", Gk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: p, fullScreen: f, centered: h, xOffset: m, __staticSelector: v, attributes: y, ...x } = t, w = _e({
    name: v,
    classes: Cr,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: _v
  });
  return /* @__PURE__ */ l.jsx(Kk, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: w,
      fullScreen: f
    },
    children: /* @__PURE__ */ l.jsx(qg, {
      ...w("root"),
      "data-full-screen": f || void 0,
      "data-centered": h || void 0,
      "data-offset-scrollbars": d === Zn.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
qa.classes = Cr;
qa.varsResolver = _v;
qa.displayName = "@mantine/core/ModalRoot";
const Bv = g.createContext(null);
function Vv({ children: e }) {
  const [t, n] = g.useState([]), [r, o] = g.useState(ko("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(Bv, {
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
Vv.displayName = "@mantine/core/ModalStack";
const pc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalTitle", null, e), i = Ls();
  return /* @__PURE__ */ l.jsx(Xg, {
    ...i.getStyles("title", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
pc.classes = Cr;
pc.displayName = "@mantine/core/ModalTitle";
const Yk = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: ko("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ut = we((e) => {
  const { title: t, withOverlay: n, overlayProps: r, withCloseButton: o, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: p, ...f } = ce("Modal", Yk, e), h = g.use(Bv), m = !!t || o, v = h && d ? {
    closeOnEscape: h.currentId === d,
    trapFocus: h.currentId === d,
    zIndex: h.getZIndex(d),
    __handledEscapeEvents: h.handledEscapeEvents
  } : {}, y = n === !1 ? !1 : d && h ? h.currentId === d : c;
  return g.useEffect(() => {
    h && d && (c ? h.addModal(d, p || ko("modal")) : h.removeModal(d));
  }, [
    c,
    d,
    p
  ]), /* @__PURE__ */ l.jsxs(qa, {
    radius: i,
    opened: c,
    zIndex: h && d ? h.getZIndex(d) : p,
    ...f,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(fc, {
      visible: y,
      transitionProps: h && d ? { duration: 0 } : void 0,
      ...r
    }), /* @__PURE__ */ l.jsxs(dc, {
      radius: i,
      __hidden: h && d && c ? d !== h.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(uc, { children: [t && /* @__PURE__ */ l.jsx(pc, { children: t }), o && /* @__PURE__ */ l.jsx(cc, { ...s })] }), /* @__PURE__ */ l.jsx(lc, { children: a })]
    })]
  });
});
ut.classes = Cr;
ut.displayName = "@mantine/core/Modal";
ut.Root = qa;
ut.Overlay = fc;
ut.Content = dc;
ut.Body = lc;
ut.Header = uc;
ut.Title = pc;
ut.CloseButton = cc;
ut.Stack = Vv;
function Xk(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const r = Object.values(e).filter((o) => !o.disabled && o.label.trim().toLowerCase() === n);
  return r.length === 1 ? r[0] : void 0;
}
function Jk(e) {
  return "group" in e;
}
function yf({ data: e }) {
  if (Jk(e)) {
    const o = e.items.map((s) => /* @__PURE__ */ l.jsx(yf, { data: s }, s.value));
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
yf.displayName = "@mantine/core/NativeSelectOption";
const Zk = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Wr = we((e) => {
  const { data: t, children: n, size: r, error: o, rightSection: s, unstyled: a, ...i } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], Zk, e), c = sv(t).map((d, p) => /* @__PURE__ */ l.jsx(yf, { data: d }, p));
  return /* @__PURE__ */ l.jsx(pn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: r,
    pointer: !0,
    error: o,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Va, {
      size: r,
      error: o,
      unstyled: a
    }),
    children: n || c
  });
});
Wr.classes = pn.classes;
Wr.displayName = "@mantine/core/NativeSelect";
function Hv(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
var us;
(function(e) {
  e.event = "event", e.props = "prop";
})(us || (us = {}));
function Rr() {
}
function Qk(e) {
  var t, n = void 0;
  return function() {
    for (var r = [], o = arguments.length; o--; ) r[o] = arguments[o];
    return t && r.length === t.length && r.every(function(s, a) {
      return s === t[a];
    }) || (t = r, n = e.apply(void 0, r)), n;
  };
}
function fa(e) {
  return !!(e || "").match(/\d/);
}
function Ar(e) {
  return e == null;
}
function eC(e) {
  return typeof e == "number" && isNaN(e);
}
function qv(e) {
  return Ar(e) || eC(e) || typeof e == "number" && !isFinite(e);
}
function Wv(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function tC(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function nC(e, t, n) {
  var r = tC(n), o = e.search(/[1-9]/);
  return o = o === -1 ? e.length : o, e.substring(0, o) + e.substring(o, e.length).replace(r, "$1" + t);
}
function eh(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var r = [], o = arguments.length; o--; ) r[o] = arguments[o];
    return t.current.apply(t, r);
  });
  return n.current;
}
function bf(e, t) {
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
function rC(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), r = n[0].replace(/^0+/, "") || "0", o = n[1] || "";
  return (t ? "-" : "") + r + (o ? "." + o : "");
}
function Uv(e, t, n) {
  for (var r = "", o = n ? "0" : "", s = 0; s <= t - 1; s++)
    r += e[s] || o;
  return r;
}
function th(e, t) {
  return Array(t + 1).join(e);
}
function Kv(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var r = t.split(/[eE]/g), o = r[0], s = r[1];
  if (s = Number(s), !s)
    return n + o;
  o = o.replace(".", "");
  var a = 1 + s, i = o.length;
  return a < 0 ? o = "0." + th("0", Math.abs(a)) + o : a >= i ? o = o + th("0", a - i) : o = (o.substring(0, a) || "0") + "." + o.substring(a), n + o;
}
function nh(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var r = (e.indexOf(".") !== -1 || n) && t, o = bf(e), s = o.beforeDecimal, a = o.afterDecimal, i = o.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), p = d.split("."), f = s;
  s && Number(p[0]) && (f = s.split("").reverse().reduce(function(y, x, w) {
    return y.length > w ? (Number(y[0]) + Number(x)).toString() + y.substring(1, y.length) : x + y;
  }, p[0]));
  var h = Uv(p[1] || "", t, n), m = i ? "-" : "", v = r ? "." : "";
  return "" + m + f + v + h;
}
function to(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var Gv = Qk(function(e, t) {
  for (var n = 0, r = 0, o = e.length, s = t.length; e[n] === t[n] && n < o; )
    n++;
  for (; e[o - 1 - r] === t[s - 1 - r] && s - r > n && o - r > n; )
    r++;
  return {
    from: { start: n, end: o - r },
    to: { start: n, end: s - r }
  };
}), oC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function sC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Qc(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function aC() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function iC(e) {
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
function lC(e) {
  var t = e.currentValue, n = e.formattedValue, r = e.currentValueIndex, o = e.formattedValueIndex;
  return t[r] === n[o];
}
function cC(e, t, n, r, o, s, a) {
  a === void 0 && (a = lC);
  var i = o.findIndex(function(k) {
    return k;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, r = r + c.length);
  for (var d = n.length, p = e.length, f = {}, h = new Array(d), m = 0; m < d; m++) {
    h[m] = -1;
    for (var v = 0, y = p; v < y; v++) {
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
  var C = w === d || h[w] === -1 ? p : h[w];
  for (w = r - 1; w > 0 && h[w] === -1; )
    w--;
  var j = w === -1 || h[w] === -1 ? 0 : h[w] + 1;
  return j > C ? C : r - j < C - r ? j : C;
}
function rh(e, t, n, r) {
  var o = e.length;
  if (t = sC(t, 0, o), r === "left") {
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
function dC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, r = t.length; n < r; n++)
    t[n] = !!(fa(e[n]) || fa(e[n - 1]));
  return t;
}
function Yv(e, t, n, r, o, s) {
  s === void 0 && (s = Rr);
  var a = eh(function(v, y) {
    var x, w;
    return qv(v) ? (w = "", x = "") : typeof v == "number" || y ? (w = typeof v == "number" ? Kv(v) : v, x = r(w)) : (w = o(v, void 0), x = r(w)), { formattedValue: x, numAsString: w };
  }), i = g.useState(function() {
    return a(Ar(e) ? t : e, n);
  }), c = i[0], d = i[1], p = eh(function(v, y) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, y);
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
      }, { event: void 0, source: us.props });
    }
  }, []), [c, p];
}
function uC(e) {
  return e.replace(/[^0-9]/g, "");
}
function fC(e) {
  return e;
}
function pC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var r = e.customInput, o = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = fC);
  var i = e.removeFormatting;
  i === void 0 && (i = uC);
  var c = e.defaultValue, d = e.valueIsNumericString, p = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = Rr);
  var m = e.onKeyDown;
  m === void 0 && (m = Rr);
  var v = e.onMouseUp;
  v === void 0 && (v = Rr);
  var y = e.onFocus;
  y === void 0 && (y = Rr);
  var x = e.onBlur;
  x === void 0 && (x = Rr);
  var w = e.value, C = e.getCaretBoundary;
  C === void 0 && (C = dC);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = fa);
  var k = e.isCharacterSame, E = Hv(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = Yv(w, c, !!d, a, i, p), A = M[0], T = A.formattedValue, $ = A.numAsString, R = M[1], B = g.useRef(), z = g.useRef({ formattedValue: T, numAsString: $ }), _ = function(K, J) {
    z.current = { formattedValue: K.formattedValue, numAsString: K.value }, R(K, J);
  }, D = g.useState(!1), q = D[0], F = D[1], I = g.useRef(null), N = g.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  g.useEffect(function() {
    return F(!0), function() {
      clearTimeout(N.current.setCaretTimeout), clearTimeout(N.current.focusTimeout);
    };
  }, []);
  var P = a, O = function(K, J) {
    var fe = parseFloat(J);
    return {
      formattedValue: K,
      value: J,
      floatValue: isNaN(fe) ? void 0 : fe
    };
  }, H = function(K, J, fe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (to(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && to(K, J);
    }, 0));
  }, L = function(K, J, fe) {
    return rh(K, J, C(K), fe);
  }, V = function(K, J, fe) {
    var Re = C(J), De = cC(J, T, K, fe, Re, j, k);
    return De = rh(J, De, Re), De;
  }, W = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Re = K.source, De = K.event, ge = K.numAsString, xe;
    if (fe) {
      var Ke = K.inputValue || fe.value, Ve = Qc(fe);
      fe.value = J, xe = V(Ke, J, Ve), xe !== void 0 && H(fe, xe, J);
    }
    J !== T && _(O(J, ge), { event: De, source: Re });
  };
  g.useEffect(function() {
    var K = z.current, J = K.formattedValue, fe = K.numAsString;
    (T !== J || $ !== fe) && _(O(T, $), {
      event: void 0,
      source: us.props
    });
  }, [T, $]);
  var Q = I.current ? Qc(I.current) : void 0, ee = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  ee(function() {
    var K = I.current;
    if (T !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, T, Q);
      K.value = T, H(K, J, T);
    }
  }, [T]);
  var ue = function(K, J, fe) {
    var Re = J.target, De = B.current ? oC(B.current, Re.selectionEnd) : Gv(T, K), ge = Object.assign(Object.assign({}, De), { lastValue: T }), xe = i(K, ge), Ke = P(xe);
    if (xe = i(Ke, void 0), f && !f(O(Ke, xe))) {
      var Ve = J.target, ie = Qc(Ve), zt = V(K, T, ie);
      return Ve.value = T, H(Ve, zt, T), !1;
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
    var fe = K.selectionStart, Re = K.selectionEnd;
    B.current = { selectionStart: fe, selectionEnd: Re + J };
  }, Le = function(K) {
    var J = K.target, fe = J.value, Re = ue(fe, K, us.event);
    Re && h(K), B.current = void 0;
  }, se = function(K) {
    var J = K.target, fe = K.key, Re = J.selectionStart, De = J.selectionEnd, ge = J.value;
    ge === void 0 && (ge = "");
    var xe;
    fe === "ArrowLeft" || fe === "Backspace" ? xe = Math.max(Re - 1, 0) : fe === "ArrowRight" ? xe = Math.min(Re + 1, ge.length) : fe === "Delete" && (xe = Re);
    var Ke = 0;
    fe === "Delete" && Re === De && (Ke = 1);
    var Ve = fe === "ArrowLeft" || fe === "ArrowRight";
    if (xe === void 0 || Re !== De && !Ve) {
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
      var Re = J.selectionStart, De = J.selectionEnd, ge = J.value;
      if (ge === void 0 && (ge = ""), Re === De) {
        var xe = L(ge, Re);
        xe !== Re && H(J, xe, ge);
      }
    };
    fe(), requestAnimationFrame(function() {
      fe();
    }), v(K), pe(J);
  }, ae = function(K) {
    K.persist && K.persist();
    var J = K.target, fe = K.currentTarget;
    I.current = J, N.current.focusTimeout = setTimeout(function() {
      var Re = J.selectionStart, De = J.selectionEnd, ge = J.value;
      ge === void 0 && (ge = "");
      var xe = L(ge, Re);
      xe !== Re && !(Re === 0 && De === ge.length) && H(J, xe, ge), y(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, he = function(K) {
    I.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ce = q && aC() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ce }, E, {
    type: t,
    value: T,
    onChange: Le,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: he
  });
  if (n === "text")
    return o ? Ko.createElement(Ko.Fragment, null, o(T, E) || null) : Ko.createElement("span", Object.assign({}, E, { ref: s }), T);
  if (r) {
    var Y = r;
    return Ko.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Ko.createElement("input", Object.assign({}, ne, { ref: s }));
}
function oh(e, t) {
  var n = t.decimalScale, r = t.fixedDecimalScale, o = t.prefix;
  o === void 0 && (o = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = hc(t), d = c.thousandSeparator, p = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && r, h = bf(e, a), m = h.beforeDecimal, v = h.afterDecimal, y = h.addNegation;
  return n !== void 0 && (v = Uv(v, n, !!r)), d && (m = nC(m, d, i)), o && (m = o + m), s && (v = v + s), y && (m = "-" + m), e = m + (f && p || "") + v, e;
}
function hc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, r = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), r || (r = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: r
  };
}
function hC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), r = new RegExp("(-)(.)*(-)"), o = n.test(e), s = r.test(e);
  return e = e.replace(/-/g, ""), o && !s && t && (e = "-" + e), e;
}
function mC(e, t) {
  return new RegExp("(^-)|[0-9]|" + Wv(e), "g");
}
function gC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function vC(e, t, n) {
  var r;
  t === void 0 && (t = iC(e));
  var o = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, p = d.start, f = d.end, h = hc(n), m = h.allowedDecimalSeparators, v = h.decimalSeparator, y = e[f] === v;
  if (fa(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (f - p === 1 && m.indexOf(e[p]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, p) + x + e.substring(p + 1, e.length);
  }
  var w = function(I, N, P) {
    var O = !1, H = !1;
    s.startsWith("-") ? O = !1 : I.startsWith("--") ? (O = !1, H = !0) : a.startsWith("-") && I.length === a.length ? O = !1 : I[0] === "-" && (O = !0);
    var L = O ? 1 : 0;
    return H && (L = 2), L && (I = I.substring(L), N -= L, P -= L), { value: I, start: N, end: P, hasNegation: O };
  }, C = w(e, p, f), j = C.hasNegation;
  r = C, e = r.value, p = r.start, f = r.end;
  var k = w(t.lastValue, c.start, c.end), E = k.start, M = k.end, A = k.value, T = e.substring(p, f);
  e.length && A.length && (E > A.length - a.length || M < s.length) && !(T && a.startsWith(T)) && (e = A);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : p < s.length && ($ = p), e = e.substring($), f -= $;
  var R = e.length, B = e.length - a.length;
  e.endsWith(a) ? R = B : (f > B || f > e.length - a.length) && (R = f), e = e.substring(0, R), e = hC(j ? "-" + e : e, o), e = (e.match(mC(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(Wv(v), "g"), function(I, N) {
    return N === z ? "." : "";
  });
  var _ = bf(e, o), D = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && D === "" && y && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function yC(e, t) {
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
function bC(e) {
  var t = hc(e), n = t.thousandSeparator, r = t.decimalSeparator, o = e.prefix;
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
function wC(e) {
  e = bC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, r = e.allowLeadingZeros, o = e.onKeyDown;
  o === void 0 && (o = Rr);
  var s = e.onBlur;
  s === void 0 && (s = Rr);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var p = e.defaultValue, f = e.value, h = e.valueIsNumericString, m = e.onValueChange, v = Hv(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), y = hc(e), x = y.decimalSeparator, w = y.allowedDecimalSeparators, C = function(F) {
    return oh(F, e);
  }, j = function(F, I) {
    return vC(F, I, e);
  }, k = Ar(f) ? p : f, E = h ?? gC(k, d, t);
  Ar(f) ? Ar(p) || (E = E || typeof p == "number") : E = E || typeof f == "number";
  var M = function(F) {
    return qv(F) ? F : (typeof F == "number" && (F = Kv(F)), E && typeof i == "number" ? nh(F, i, !!c) : F);
  }, A = Yv(M(f), M(p), !!E, C, j, m), T = A[0], $ = T.numAsString, R = T.formattedValue, B = A[1], z = function(F) {
    var I = F.target, N = F.key, P = I.selectionStart, O = I.selectionEnd, H = I.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && O < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== O) {
      o(F);
      return;
    }
    N === "Backspace" && H[0] === "-" && P === d.length + 1 && n && to(I, 1), i && c && (N === "Backspace" && H[P - 1] === x ? (to(I, P - 1), F.preventDefault()) : N === "Delete" && H[P] === x && F.preventDefault()), w?.includes(N) && H[P] === x && to(I, P + 1);
    var L = a === !0 ? "," : a;
    N === "Backspace" && H[P - 1] === L && to(I, P - 1), N === "Delete" && H[P] === L && to(I, P + 1), o(F);
  }, _ = function(F) {
    var I = $;
    if (I.match(/\d/g) || (I = ""), r || (I = rC(I)), c && i && (I = nh(I, i, c)), I !== $) {
      var N = oh(I, e);
      B({
        formattedValue: N,
        value: I,
        floatValue: parseFloat(I)
      }, {
        event: F,
        source: us.event
      });
    }
    s(F);
  }, D = function(F) {
    return F === x ? !0 : fa(F);
  }, q = function(F) {
    var I = F.currentValue, N = F.lastValue, P = F.formattedValue, O = F.currentValueIndex, H = F.formattedValueIndex, L = I[O], V = P[H], W = Gv(N, I), Q = W.to, ee = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return f === 0 && c && i && I[Q.start] === x && ee(I) < O && ee(P) > H ? !1 : O >= Q.start && O < Q.end && w && w.includes(L) && V === x ? !0 : L === V;
  };
  return Object.assign(Object.assign({}, v), {
    value: R,
    valueIsNumericString: !1,
    isValidInputCharacter: D,
    isCharacterSame: q,
    onValueChange: B,
    format: C,
    removeFormatting: j,
    getCaretBoundary: function(F) {
      return yC(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function xC(e) {
  var t = wC(e);
  return Ko.createElement(pC, Object.assign({}, t));
}
function sh(e, t) {
  return /\d/.test(e) || e === t;
}
function jC(e, t, n, r) {
  let o = 0;
  for (let s = 0; s < t && s < e.length; s += 1) sh(e[s], r) && (o += 1);
  if (o === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (sh(n[s], r) && (o -= 1, o === 0))
    return s + 1;
  return n.length;
}
function SC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function kC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: r, thousandsGroupStyle: o }) {
  const s = new Set([...r, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, v, y) => (s.has(v) && m.push(y), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], p = i.filter((m) => a[m] === d).length, f = o === "wan" ? 4 : 3;
  let h = -1;
  return p === 1 && (d === t ? h = c : d === n ? h = SC(e, c + 1) === f ? -1 : c : h = c), a.map((m, v) => v === h ? t : s.has(m) && m !== n ? "" : m).join("");
}
function ah({ direction: e, style: t, ...n }) {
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
var Fd = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const CC = /^(0\.0*|-0(\.0*)?)$/, ih = /^-?0\d+(\.\d+)?\.?$/, EC = /\.\d*0$/, Xv = /^-?\d+\.$/;
function _d(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function ed(e) {
  return typeof e == "bigint";
}
function td(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || _d(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Jv(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function nd(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Jv(e, t);
}
function ea(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function pi(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function $i(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function NC(e) {
  return e.toString().replace(".", "").length;
}
function PC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && NC(t) < 14 && t !== "";
}
function TC(e, t, n) {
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
}, Zv = qe((e, { size: t }) => ({ controls: { "--ni-chevron-size": We(t, "ni-chevron-size") } }));
function lh(e, t) {
  return t ? `${e}.` : e;
}
function RC(e, t) {
  const n = Xv.test(e), r = t.trim ? e.replace(/^0+(?=\d)/, "") : e, o = parseFloat(r);
  if (Number.isNaN(o)) return r;
  if (!t.clamp) return t.trim ? lh(o, n) : e;
  const s = o > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Or(o, t.min, t.max);
  return !t.trim && s === o ? e : lh(s, n);
}
function IC(e, t) {
  if (e === "" || e === "-") return e;
  const n = ea(e);
  return n === null ? e : t.clampBehavior === "blur" ? $i(n, t.min, t.max) : n;
}
const fs = Yr((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], rd, e), { className: n, classNames: r, styles: o, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: p, max: f, min: h, step: m, hideControls: v, rightSection: y, isAllowed: x, clampBehavior: w, onBlur: C, allowDecimal: j, decimalScale: k, onKeyDown: E, onKeyDownCapture: M, handlersRef: A, startValue: T, disabled: $, rightSectionPointerEvents: R, allowNegative: B, readOnly: z, size: _, rightSectionWidth: D, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: I, withKeyboardEvents: N, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: O, selectAllOnFocus: H, onMinReached: L, onMaxReached: V, onFocus: W, attributes: Q, ref: ee, ...ue } = t, pe = B ?? !0, Le = I ?? !0, se = _e({
    name: "NumberInput",
    classes: Fd,
    props: t,
    classNames: r,
    styles: o,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: Zv
  }), { resolvedClassNames: X, resolvedStyles: ae } = Gl({
    classNames: r,
    styles: o,
    props: t
  }), he = g.useRef(ed(d) || ed(p) ? "bigint" : "number");
  ed(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const Ce = he.current === "bigint", [ne, Y] = $t({
    value: d,
    defaultValue: p,
    finalValue: "",
    onChange: i
  }), K = F !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Re = g.useRef(0), De = typeof h == "number" ? h : void 0, ge = typeof f == "number" ? f : void 0, xe = typeof m == "number" ? m : rd.step, Ke = typeof T == "number" ? T : rd.startValue, Ve = pi(h), ie = pi(f), zt = pi(m) ?? BigInt(1), Ne = pi(T) ?? BigInt(0), It = (re) => !Jv(re, pe) || Le && ih.test(re) ? re : ea(re) ?? re, Fn = (re) => {
    const ye = Number(re);
    return Number.isSafeInteger(ye) ? ye : void 0;
  }, Nt = (re, ye) => {
    ye.source === "event" && Y(Ce ? It(re.value) : PC(re.floatValue, re.value) && !CC.test(re.value) && !(Le && ih.test(re.value)) && !EC.test(re.value) && !Xv.test(re.value) ? re.floatValue : re.value), c?.(re, ye);
  }, mn = (re) => {
    const ye = String(re).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ye ? Math.max(0, (ye[1] ? ye[1].length : 0) - (ye[2] ? +ye[2] : 0)) : 0;
  }, Pe = (re) => {
    J.current && typeof re < "u" && J.current.setSelectionRange(re, re);
  }, Ye = g.useRef(Nd);
  Ye.current = () => {
    if (Ce) {
      if (!nd(ne, pe)) return;
      let nt;
      const rt = ne;
      if (typeof rt == "bigint") {
        const Pt = rt + zt;
        ie !== void 0 && Pt > ie && V?.(), nt = ie !== void 0 && Pt > ie ? ie : Pt;
      } else if (typeof rt == "string" && rt !== "") {
        const Pt = ea(rt);
        if (Pt === null) return;
        const kn = Pt + zt;
        ie !== void 0 && kn > ie && V?.(), nt = ie !== void 0 && kn > ie ? ie : kn;
      } else nt = $i(Ne, Ve, ie);
      const pt = nt.toString();
      Y(nt), c?.({
        floatValue: Fn(nt),
        formattedValue: pt,
        value: pt
      }, { source: "increment" }), setTimeout(() => Pe(J.current?.value.length), 0);
      return;
    }
    if (!td(ne)) return;
    let re;
    const ye = mn(ne), Je = mn(xe), er = Math.max(ye, Je), vt = 10 ** er;
    if (!_d(ne) && (typeof ne != "number" || Number.isNaN(ne))) re = Or(Ke, De, ge);
    else if (ge !== void 0) {
      const nt = (Math.round(Number(ne) * vt) + Math.round(xe * vt)) / vt;
      nt > ge && V?.(), re = nt <= ge ? nt : ge;
    } else re = (Math.round(Number(ne) * vt) + Math.round(xe * vt)) / vt;
    const ft = re.toFixed(er);
    Y(parseFloat(ft)), c?.({
      floatValue: parseFloat(ft),
      formattedValue: ft,
      value: ft
    }, { source: "increment" }), setTimeout(() => Pe(J.current?.value.length), 0);
  };
  const tn = g.useRef(Nd);
  tn.current = () => {
    if (Ce) {
      if (!nd(ne, pe)) return;
      let rt;
      const pt = Ve !== void 0 ? Ve : pe ? void 0 : BigInt(0), Pt = ne;
      if (typeof Pt == "bigint") {
        const Nr = Pt - zt;
        pt !== void 0 && Nr < pt && L?.(), rt = pt !== void 0 && Nr < pt ? pt : Nr;
      } else if (typeof Pt == "string" && Pt !== "") {
        const Nr = ea(Pt);
        if (Nr === null) return;
        const Vs = Nr - zt;
        pt !== void 0 && Vs < pt && L?.(), rt = pt !== void 0 && Vs < pt ? pt : Vs;
      } else rt = $i(Ne, pt, ie);
      const kn = rt.toString();
      Y(rt), c?.({
        floatValue: Fn(rt),
        formattedValue: kn,
        value: kn
      }, { source: "decrement" }), setTimeout(() => Pe(J.current?.value.length), 0);
      return;
    }
    if (!td(ne)) return;
    let re;
    const ye = De !== void 0 ? De : pe ? Number.MIN_SAFE_INTEGER : 0, Je = mn(ne), er = mn(xe), vt = Math.max(Je, er), ft = 10 ** vt;
    if (!_d(ne) && typeof ne != "number" || Number.isNaN(ne)) re = Or(Ke, ye, ge);
    else {
      const rt = (Math.round(Number(ne) * ft) - Math.round(xe * ft)) / ft;
      ye !== void 0 && rt < ye && L?.(), re = ye !== void 0 && rt < ye ? ye : rt;
    }
    const nt = re.toFixed(vt);
    Y(parseFloat(nt)), c?.({
      floatValue: parseFloat(nt),
      formattedValue: nt,
      value: nt
    }, { source: "decrement" }), setTimeout(() => Pe(J.current?.value.length), 0);
  };
  const mt = (re) => {
    const ye = re.clipboardData.getData("text"), Je = ue.decimalSeparator || ".", er = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, vt = kC(ye, {
      decimalSeparator: Je,
      thousandSeparator: er,
      allowedDecimalSeparators: O || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (vt !== ye) {
      re.preventDefault();
      const ft = J.current;
      if (ft) {
        const nt = ft.selectionStart ?? 0, rt = ft.selectionEnd ?? 0, pt = ft.value, Pt = pt.substring(0, nt) + vt + pt.substring(rt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(ft, Pt), ft.dispatchEvent(new Event("change", { bubbles: !0 }));
        const kn = nt + vt.length;
        setTimeout(() => Pe(jC(Pt, kn, ft.value, Je)), 0);
      }
    }
    ue.onPaste?.(re);
  }, nn = (re) => {
    E?.(re), !(z || !N) && (re.key === "ArrowUp" && (re.preventDefault(), Ye.current?.()), re.key === "ArrowDown" && (re.preventDefault(), tn.current?.()));
  }, Zr = (re) => {
    if (M?.(re), re.key === "Backspace") {
      const ye = J.current;
      ye && ye.selectionStart === 0 && ye.selectionStart === ye.selectionEnd && (re.preventDefault(), window.setTimeout(() => Pe(0), 0));
    }
  }, Qr = (re) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(re);
  }, Do = (re) => {
    let ye = ne;
    Ce ? (w === "blur" && typeof ye == "bigint" && (ye = $i(ye, Ve, ie)), P && typeof ye == "string" && (ye = IC(ye, {
      min: Ve,
      max: ie,
      clampBehavior: w
    }))) : typeof ye == "number" ? w === "blur" && (ye = Or(ye, De, ge)) : typeof ye == "string" && (ye = RC(ye, {
      min: De,
      max: ge,
      trim: !!P && mn(ye) < 15,
      clamp: w === "blur"
    })), ne !== ye && Y(ye), C?.(re);
  };
  $m(A, {
    increment: Ye.current,
    decrement: tn.current
  });
  const Er = (re) => {
    re ? Ye.current?.() : tn.current?.(), Re.current += 1;
  }, Xe = (re) => {
    if (Er(re), K) {
      const ye = typeof q == "number" ? q : q(Re.current);
      fe.current = window.setTimeout(() => Xe(re), ye);
    }
  }, gt = (re, ye) => {
    re.preventDefault(), J.current?.focus(), Er(ye), K && (fe.current = window.setTimeout(() => Xe(ye), F));
  }, Kt = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Re.current = 0;
  }, Oo = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(Gn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && ge !== void 0 && ne >= ge || typeof ne == "bigint" && ie !== void 0 && ne >= ie,
      mod: { direction: "up" },
      onMouseDown: (re) => re.preventDefault(),
      onPointerDown: (re) => {
        gt(re, !0);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(ah, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Gn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && De !== void 0 && ne <= De || typeof ne == "bigint" && Ve !== void 0 && ne <= Ve,
      mod: { direction: "down" },
      onMouseDown: (re) => re.preventDefault(),
      onPointerDown: (re) => {
        gt(re, !1);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(ah, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(pn, {
    component: xC,
    allowNegative: B,
    className: gr(Fd.root, n),
    size: _,
    ...ue,
    inputMode: Ce ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: dt(ee, J),
    onValueChange: Nt,
    rightSection: v || z || !(Ce ? nd(ne, pe) : td(ne)) ? y : y || Oo,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ce ? 0 : j ? k : 0,
    onPaste: mt,
    onFocus: Qr,
    onKeyDown: nn,
    onKeyDownCapture: Zr,
    rightSectionPointerEvents: R ?? ($ ? "none" : void 0),
    rightSectionWidth: D ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: I,
    allowedDecimalSeparators: O,
    onBlur: Do,
    attributes: Q,
    isAllowed: (re) => {
      if (!(!x || x(re))) return !1;
      if (w !== "strict") return !0;
      if (!Ce) return TC(re.floatValue, De, ge);
      if (re.value === "" || re.value === "-") return !0;
      const ye = ea(re.value);
      return ye === null ? !0 : (Ve === void 0 || ye >= Ve) && (ie === void 0 || ye <= ie);
    }
  });
});
fs.classes = {
  ...pn.classes,
  ...Fd
};
fs.varsResolver = Zv;
fs.displayName = "@mantine/core/NumberInput";
const wf = g.createContext(null), xf = Yr(((e) => {
  const { value: t, defaultValue: n, onChange: r, size: o, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...p } = ce("RadioGroup", null, e), f = xn(i), [h, m] = $t({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: r
  }), v = (y) => !c && m(typeof y == "string" ? y : y.currentTarget.value);
  return /* @__PURE__ */ l.jsx(wf, {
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
      children: /* @__PURE__ */ l.jsx(hv, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
xf.classes = vn.Wrapper.classes;
xf.displayName = "@mantine/core/RadioGroup";
var Qv = { card: "m_9dc8ae12" };
const ey = g.createContext(null), MC = { withBorder: !0 }, ty = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), mc = we((e) => {
  const t = ce("RadioCard", MC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: p, value: f, onClick: h, name: m, onKeyDown: v, attributes: y, ...x } = t, w = _e({
    name: "RadioCard",
    classes: Qv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: ty,
    rootSelector: "card"
  }), { dir: C } = Fl(), j = g.use(wf), k = typeof c == "boolean" ? c : j?.value === f || !1, E = m || j?.name, M = (A) => {
    if (v?.(A), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const T = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), $ = T.findIndex((z) => z === A.target), R = $ + 1 >= T.length ? 0 : $ + 1, B = $ - 1 < 0 ? T.length - 1 : $ - 1;
      A.nativeEvent.code === "ArrowDown" && (T[R].focus(), T[R].click()), A.nativeEvent.code === "ArrowUp" && (T[B].focus(), T[B].click()), A.nativeEvent.code === "ArrowLeft" && (T[C === "ltr" ? B : R].focus(), T[C === "ltr" ? B : R].click()), A.nativeEvent.code === "ArrowRight" && (T[C === "ltr" ? R : B].focus(), T[C === "ltr" ? R : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(ey, {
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
mc.displayName = "@mantine/core/RadioCard";
mc.classes = Qv;
mc.varsResolver = ty;
var ny = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const AC = { icon: Dm }, ry = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Kl({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(r, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ut(t),
    "--radio-color": s === "outline" ? c : kt(n, e),
    "--radio-icon-size": typeof r == "number" ? `calc(${We(r, "radio-size")} * 0.4)` : We(r, "radio-icon-size"),
    "--radio-icon-color": o ? kt(o, e) : Fa(a, e) ? Ms({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), gc = we((e) => {
  const t = ce("RadioIndicator", AC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: p, iconColor: f, autoContrast: h, checked: m, mod: v, variant: y, disabled: x, attributes: w, ...C } = t, j = _e({
    name: "RadioIndicator",
    classes: ny,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: ry,
    rootSelector: "indicator"
  }), k = g.use(ey), E = typeof m == "boolean" ? m : k?.checked || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...j("indicator", { variant: y }),
    variant: y,
    mod: [{
      checked: E,
      disabled: x
    }, v],
    ...C,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
gc.displayName = "@mantine/core/RadioIndicator";
gc.classes = ny;
gc.varsResolver = ry;
var oy = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const LC = {
  labelPosition: "right",
  withErrorStyles: !0
}, sy = qe((e, { size: t, radius: n, color: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = Kl({
    color: r || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ut(n),
    "--radio-color": s === "outline" ? c : kt(r, e),
    "--radio-icon-color": o ? kt(o, e) : Fa(a, e) ? Ms({
      color: r,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), sn = we((e) => {
  const t = ce("Radio", LC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, id: c, size: d, label: p, labelPosition: f, description: h, error: m, radius: v, color: y, variant: x, disabled: w, wrapperProps: C, icon: j = Dm, rootRef: k, iconColor: E, onChange: M, mod: A, attributes: T, withErrorStyles: $, checked: R, ...B } = t, z = _e({
    name: "Radio",
    classes: oy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: sy
  }), _ = g.use(wf), D = _?.size ?? d, q = t.size ? d : D, { styleProps: F, rest: I } = mg(B), N = xn(c), P = [
    h ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, O = _ ? _.value === I.value : void 0, H = {
    checked: O ?? R,
    name: I.name ?? _?.name,
    onChange: (L) => {
      _?.onChange(L), M?.(L);
    },
    disabled: _?.disabled ?? w
  };
  return /* @__PURE__ */ l.jsx(hf, {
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
    "data-checked": (O ?? R) || void 0,
    variant: x,
    ref: k,
    mod: A,
    attributes: T,
    ...F,
    ...C,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...z("inner"),
      mod: { "label-position": f },
      children: [/* @__PURE__ */ l.jsx(oe, {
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
        "aria-describedby": P
      }), /* @__PURE__ */ l.jsx(j, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
sn.classes = oy;
sn.varsResolver = sy;
sn.displayName = "@mantine/core/Radio";
sn.Group = xf;
sn.Card = mc;
sn.Indicator = gc;
function $C({ offset: e, position: t, defaultOpened: n }) {
  const [r, o] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: p, placement: f } = Om({
    placement: t,
    middleware: [zm({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), h = f.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = f.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, v = g.useCallback(({ clientX: y, clientY: x }) => {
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
  return g.useEffect(() => {
    if (d.floating.current) {
      const y = s.current;
      y.addEventListener("mousemove", v);
      const x = Px(d.floating.current);
      return x.forEach((w) => {
        w.addEventListener("scroll", p);
      }), () => {
        y.removeEventListener("mousemove", v), x.forEach((w) => {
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
var vc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const DC = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: ko("popover")
}, ay = qe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Ut(t),
  "--tooltip-bg": n ? kt(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), yc = we((e) => {
  const t = ce("TooltipFloating", DC, e), { children: n, refProp: r, withinPortal: o, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: p, color: f, label: h, offset: m, position: v, multiline: y, zIndex: x, disabled: w, defaultOpened: C, variant: j, vars: k, portalProps: E, attributes: M, ref: A, ...T } = t, $ = No(), R = _e({
    name: "TooltipFloating",
    props: t,
    classes: vc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: M,
    rootSelector: "tooltip",
    vars: k,
    varsResolver: ay
  }), { handleMouseMove: B, x: z, y: _, opened: D, boundaryRef: q, floating: F, setOpened: I } = $C({
    offset: m,
    position: v,
    defaultOpened: C
  }), N = _l(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = dt(q, Mu(N), A), O = N.props, H = (V) => {
    O.onMouseEnter?.(V), B(V), I(!0);
  }, L = (V) => {
    O.onMouseLeave?.(V), I(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ji, {
    ...E,
    withinPortal: o,
    children: /* @__PURE__ */ l.jsx(oe, {
      ...T,
      ...R("tooltip", { style: {
        ...cl(s, $),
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
  }), g.cloneElement(N, {
    ...O,
    [r]: P,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
yc.classes = vc;
yc.varsResolver = ay;
yc.displayName = "@mantine/core/TooltipFloating";
const iy = g.createContext({ withinGroup: !1 }), OC = {
  openDelay: 0,
  closeDelay: 0
};
function jf(e) {
  const { openDelay: t, closeDelay: n, children: r } = ce("TooltipGroup", OC, e);
  return /* @__PURE__ */ l.jsx(iy, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Tx, {
      delay: {
        open: t,
        close: n
      },
      children: r
    })
  });
}
jf.displayName = "@mantine/core/TooltipGroup";
jf.extend = (e) => e;
function zC(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function FC(e) {
  const t = zC(e.middlewares), n = [Ox(e.offset)];
  return t.shift && n.push(zm(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? wp() : wp(t.flip)), n.push(zx({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? Uc() : Uc(t.inline)) : e.inline && n.push(Uc()), n;
}
function _C(e) {
  const [t, n] = g.useState(e.defaultOpened), r = typeof e.opened == "boolean" ? e.opened : t, o = g.use(iy).withinGroup, s = xn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: p, placement: f, middlewareData: { arrow: { x: h, y: m } = {} } } = Om({
    strategy: e.strategy,
    placement: e.position,
    open: r,
    onOpenChange: a,
    middleware: FC(e),
    whileElementsMounted: Fx
  }), { delay: v, currentId: y, setCurrentId: x } = Rx(d, { id: s }), { getReferenceProps: w, getFloatingProps: C } = Ix([
    Mx(d, {
      enabled: e.events?.hover,
      delay: o ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? Ax() : null
    }),
    Lx(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    $x(d, { role: "tooltip" }),
    Dx(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(f);
  Wl(() => {
    j.current !== f && (j.current = f, e.onPositionChange?.(f));
  }, [f]);
  const k = r && y && y !== s;
  return {
    x: i,
    y: c,
    arrowX: h,
    arrowY: m,
    reference: p.setReference,
    floating: p.setFloating,
    getFloatingProps: C,
    getReferenceProps: w,
    isGroupPhase: k,
    opened: r,
    placement: f
  };
}
const BC = {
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
  zIndex: ko("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, ly = qe((e, { radius: t, color: n, variant: r, autoContrast: o }) => {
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
}), To = we((e) => {
  const t = ce("Tooltip", BC, e), { children: n, position: r, refProp: o, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: p, withinPortal: f, radius: h, color: m, classNames: v, styles: y, unstyled: x, style: w, className: C, withArrow: j, arrowSize: k, arrowOffset: E, arrowRadius: M, arrowPosition: A, offset: T, transitionProps: $, multiline: R, events: B, interactive: z, zIndex: _, disabled: D, onClick: q, onMouseEnter: F, onMouseLeave: I, inline: N, variant: P, keepMounted: O, vars: H, portalProps: L, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: ee, attributes: ue, target: pe, ref: Le, ...se } = t, { dir: X } = Fl(), ae = g.useRef(null), he = _C({
    position: _x(X, r),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: p,
    events: B,
    interactive: z,
    arrowRef: ae,
    arrowOffset: E,
    offset: typeof T == "number" ? T + (j ? k / 2 : 0) : T,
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
    classes: vc,
    className: C,
    style: w,
    classNames: v,
    styles: y,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: ly
  }), ne = _l(n);
  if (!pe && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ce("tooltip"), K = z && !D && !!he.opened, J = A === "merge" && j ? Bx({
    position: he.placement,
    dir: X
  }) : void 0;
  if (pe) {
    const ge = Fp($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(Ji, {
      ...L,
      withinPortal: f,
      children: /* @__PURE__ */ l.jsx(ol, {
        ...ge,
        keepMounted: O,
        mounted: !D && !!he.opened,
        duration: he.isGroupPhase ? 10 : ge.duration,
        children: (xe) => /* @__PURE__ */ l.jsxs(oe, {
          ...se,
          "data-fixed": W === "fixed" || void 0,
          variant: P,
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
          children: [s, /* @__PURE__ */ l.jsx(xp, {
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
  const fe = ne.props, Re = dt(he.reference, Mu(ne), Le), De = Fp($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Ji, {
    ...L,
    withinPortal: f,
    children: /* @__PURE__ */ l.jsx(ol, {
      ...De,
      keepMounted: O,
      mounted: !D && !!he.opened,
      duration: he.isGroupPhase ? 10 : De.duration,
      children: (ge) => /* @__PURE__ */ l.jsxs(oe, {
        ...se,
        "data-fixed": W === "fixed" || void 0,
        variant: P,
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
        children: [s, /* @__PURE__ */ l.jsx(xp, {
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
    className: gr(C, fe.className),
    [o]: Re
  }))] });
});
To.classes = vc;
To.varsResolver = ly;
To.displayName = "@mantine/core/Tooltip";
To.Floating = yc;
To.Group = jf;
var cy = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const VC = { withItemsBorders: !0 }, dy = qe((e, { radius: t, color: n, transitionDuration: r, size: o, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ut(t),
  "--sc-color": n ? kt(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": r === void 0 ? void 0 : `${r}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(o, "sc-padding"),
  "--sc-font-size": sl(o)
} })), Ur = Yr((e) => {
  const t = ce("SegmentedControl", VC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: p, onChange: f, size: h, name: m, disabled: v, readOnly: y, fullWidth: x, orientation: w, radius: C, color: j, transitionDuration: k, transitionTimingFunction: E, variant: M, autoContrast: A, withItemsBorders: T, mod: $, attributes: R, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: cy,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: dy
  }), D = No(), q = c.map((se) => Qj(se) ? {
    label: `${se}`,
    value: se
  } : se), F = Gj(), [I, N] = g.useState(Lp()), [P, O] = g.useState(null), [H, L] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, L({ ...H }));
  }, [W, Q] = $t({
    value: d,
    defaultValue: p,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: f
  }), ee = xn(m), ue = q.map((se) => `${se.value}`), pe = q.map((se) => /* @__PURE__ */ g.createElement(oe, {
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
    onChange: () => !y && Q(se.value),
    "data-focus-ring": D.focusRing,
    key: `${se.value}-input`
  }), /* @__PURE__ */ g.createElement(oe, {
    component: "label",
    ..._("label"),
    mod: {
      active: W === se.value && !(v || se.disabled),
      disabled: v || se.disabled,
      "read-only": y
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
    ..._("innerLabel"),
    children: se.label
  })))), Le = dt(B, O);
  return Dp(() => {
    N(Lp());
  }, [c.length]), Dp(() => {
    L((se) => {
      const X = {};
      return ue.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(oe, {
    ..._("root"),
    variant: M,
    size: h,
    ref: Le,
    mod: [{
      "full-width": x,
      orientation: w,
      initialized: F,
      "with-items-borders": T
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof W < "u" && /* @__PURE__ */ l.jsx(Ql, {
      target: H[`${W}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, I), pe]
  });
});
Ur.classes = cy;
Ur.varsResolver = dy;
Ur.displayName = "@mantine/core/SegmentedControl";
const HC = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, rs = Yr((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], HC, e), { classNames: n, styles: r, unstyled: o, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: p, onBlur: f, onClick: h, onChange: m, data: v, value: y, defaultValue: x, selectFirstOptionOnChange: w, selectFirstOptionOnDropdownOpen: C, onOptionSubmit: j, comboboxProps: k, readOnly: E, disabled: M, filter: A, limit: T, withScrollArea: $, maxDropdownHeight: R, floatingHeight: B, size: z, searchable: _, rightSection: D, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: I, nothingFoundMessage: N, name: P, form: O, searchValue: H, defaultSearchValue: L, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: ee, id: ue, clearable: pe, clearSectionMode: Le, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: he, autoComplete: Ce, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Re, openOnFocus: De, attributes: ge, ...xe } = t, Ke = g.useMemo(() => sv(v), [v]), Ve = g.useRef({}), ie = g.useMemo(() => av(Ke), [Ke]), zt = xn(ue), [Ne, It, Fn] = $t({
    value: y,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Nt = Ne != null ? `${Ne}` in ie ? ie[`${Ne}`] : Ve.current[`${Ne}`] : void 0, mn = qj(Nt), [Pe, Ye, tn] = $t({
    value: H,
    defaultValue: L,
    finalValue: Nt ? Nt.label : "",
    onChange: V
  }), mt = uf({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), C ? mt.selectFirstOption() : mt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(mt.resetSelectedOption, 0);
    }
  }), nn = (Xe) => {
    Ye(Xe), mt.resetSelectedOption();
  }, { resolvedClassNames: Zr, resolvedStyles: Qr } = Gl({
    props: t,
    styles: r,
    classNames: n
  });
  g.useEffect(() => {
    w && mt.selectFirstOption();
  }, [w, Pe]), g.useEffect(() => {
    y === null && nn(""), y != null && Nt && (mn?.value !== Nt.value || mn?.label !== Nt.label) && nn(Nt.label);
  }, [y, Nt]), g.useEffect(() => {
    !Fn && !tn && nn(Ne != null ? `${Ne}` in ie ? ie[`${Ne}`]?.label : Ve.current[`${Ne}`]?.label || "" : "");
  }, [ie, Ne]), g.useEffect(() => {
    Ne && `${Ne}` in ie && (Ve.current[`${Ne}`] = ie[`${Ne}`]);
  }, [ie, Ne]);
  const Do = /* @__PURE__ */ l.jsx($e.ClearButton, {
    ...se,
    onClear: () => {
      It(null, null), nn(""), he?.();
    }
  }), Er = pe && Ne != null && !M && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs($e, {
    store: mt,
    __staticSelector: "Select",
    classNames: Zr,
    styles: Qr,
    unstyled: o,
    readOnly: E,
    size: z,
    attributes: ge,
    floatingHeight: B,
    keepMounted: Re,
    onOptionSubmit: (Xe) => {
      j?.(Xe);
      const gt = W && `${ie[Xe].value}` == `${Ne}` ? null : ie[Xe], Kt = gt ? gt.value : null;
      Kt !== Ne && It(Kt, gt), !Fn && nn(Kt != null && gt?.label || ""), mt.closeDropdown();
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
          unstyled: o,
          color: fe
        }),
        __clearSection: Do,
        __clearable: Er,
        __clearSectionMode: Le,
        rightSection: D,
        rightSectionPointerEvents: ee || "none",
        ...xe,
        size: z,
        __staticSelector: "Select",
        disabled: M,
        readOnly: E || !_,
        value: Pe,
        onChange: (Xe) => {
          if (Nk(Xe)) {
            if (!E) {
              const gt = Xk(ie, Xe.currentTarget.value);
              gt && `${gt.value}` != `${Ne}` && (It(gt.value, gt), !Fn && nn(gt.label));
            }
            return;
          }
          nn(Xe.currentTarget.value), mt.openDropdown(), w && mt.selectFirstOption();
        },
        onFocus: (Xe) => {
          De && _ && mt.openDropdown(), p?.(Xe);
        },
        onBlur: (Xe) => {
          Re && mt.clickSelectedOption(), mt.closeDropdown();
          const gt = Ne != null && (`${Ne}` in ie ? ie[`${Ne}`] : Ve.current[`${Ne}`]);
          nn(gt && gt.label || ""), f?.(Xe);
        },
        onClick: (Xe) => {
          _ ? mt.openDropdown() : mt.toggleDropdown(), h?.(Xe);
        },
        classNames: Zr,
        styles: Qr,
        unstyled: o,
        pointer: !_,
        error: Q,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(Ek, {
      data: Ke,
      hidden: E || M,
      filter: A,
      search: Pe,
      limit: T,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: R,
      filterOptions: !!_ && Nt?.label !== Pe,
      value: Ne,
      checkIconPosition: q,
      withCheckIcon: F,
      withAlignedLabels: I,
      nothingFoundMessage: N,
      unstyled: o,
      labelId: xe.label ? `${zt}-label` : void 0,
      "aria-label": xe.label ? void 0 : xe["aria-label"],
      renderOption: ae,
      scrollAreaProps: ne
    })]
  }), /* @__PURE__ */ l.jsx($e.HiddenInput, {
    value: Ne,
    name: P,
    form: O,
    disabled: M,
    ...X
  })] });
});
rs.classes = {
  ...pn.classes,
  ...$e.classes
};
rs.displayName = "@mantine/core/Select";
function uy(e) {
  if (e !== void 0)
    return typeof e == "number" ? et(e) : e;
}
function qC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r, autoRows: o, selector: s }) {
  const a = No(), i = t === void 0 ? e : t, c = r !== void 0, d = Ku({
    "--sg-spacing-x": ln(ts(e)),
    "--sg-spacing-y": ln(ts(i)),
    "--sg-auto-rows": o,
    ...c ? { "--sg-min-col-width": uy(r) } : { "--sg-cols": ts(n)?.toString() }
  }), p = Ri(a.breakpoints).reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = ln(e[m])), typeof i == "object" && i[m] !== void 0 && (h[m]["--sg-spacing-y"] = ln(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = $j(Ri(p), a.breakpoints).filter((h) => Ri(p[h.value]).length > 0).map((h) => ({
    query: `(min-width: ${a.breakpoints[h.value]})`,
    styles: p[h.value]
  }));
  return /* @__PURE__ */ l.jsx(Uu, {
    styles: d,
    media: f,
    selector: s
  });
}
function od(e) {
  return typeof e == "object" && e !== null ? Ri(e) : [];
}
function WC(e) {
  return e.sort((t, n) => rl(t) - rl(n));
}
function UC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r }) {
  return WC(Array.from(/* @__PURE__ */ new Set([
    ...od(e),
    ...od(t),
    ...r !== void 0 ? [] : od(n)
  ])));
}
function KC({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r, autoRows: o, selector: s }) {
  const a = t === void 0 ? e : t, i = r !== void 0, c = Ku({
    "--sg-spacing-x": ln(ts(e)),
    "--sg-spacing-y": ln(ts(a)),
    "--sg-auto-rows": o,
    ...i ? { "--sg-min-col-width": uy(r) } : { "--sg-cols": ts(n)?.toString() }
  }), d = UC({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: r
  }), p = d.reduce((h, m) => (h[m] || (h[m] = {}), typeof e == "object" && e[m] !== void 0 && (h[m]["--sg-spacing-x"] = ln(e[m])), typeof a == "object" && a[m] !== void 0 && (h[m]["--sg-spacing-y"] = ln(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (h[m]["--sg-cols"] = n[m]), h), {}), f = d.map((h) => ({
    query: `simple-grid (min-width: ${h})`,
    styles: p[h]
  }));
  return /* @__PURE__ */ l.jsx(Uu, {
    styles: c,
    container: f,
    selector: s
  });
}
var fy = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const GC = {
  cols: 1,
  spacing: "md",
  type: "media"
}, dr = we((e) => {
  const t = ce("SimpleGrid", GC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: p, type: f, minColWidth: h, autoFlow: m, autoRows: v, attributes: y, ...x } = t, w = _e({
    name: "SimpleGrid",
    classes: fy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i
  }), C = hg(), j = h !== void 0 ? m || "auto-fill" : void 0;
  return f === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(KC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...w("container"),
    children: /* @__PURE__ */ l.jsx(oe, {
      ...w("root", { className: C }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(qC, {
    ...t,
    selector: `.${C}`
  }), /* @__PURE__ */ l.jsx(oe, {
    ...w("root", { className: C }),
    ...x,
    "data-auto-cols": j
  })] });
});
dr.classes = fy;
dr.displayName = "@mantine/core/SimpleGrid";
const [YC, XC] = Sr("Table component was not found in the tree");
var Wa = {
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
function JC(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Ro(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, r = we((o) => {
    const s = ce(n, {}, o), { classNames: a, className: i, style: c, styles: d, ...p } = s, f = XC();
    return /* @__PURE__ */ l.jsx(oe, {
      component: e,
      ...JC(f, t),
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
  return r.displayName = `@mantine/core/${n}`, r.classes = Wa, r;
}
const Bd = Ro("th", { columnBorder: !0 }), py = Ro("td", { columnBorder: !0 }), Di = Ro("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), hy = Ro("thead", { stickyHeader: !0 }), my = Ro("tbody"), gy = Ro("tfoot"), vy = Ro("caption", { captionSide: !0 }), ZC = { type: "scrollarea" }, yy = qe((e, { minWidth: t, maxHeight: n, type: r }) => ({ scrollContainer: {
  "--table-min-width": et(t),
  "--table-max-height": et(n),
  "--table-overflow": r === "native" ? "auto" : void 0
} })), bc = we((e) => {
  const t = ce("TableScrollContainer", ZC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: p, type: f, scrollAreaProps: h, attributes: m, ...v } = t, y = _e({
    name: "TableScrollContainer",
    classes: Wa,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: yy,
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
    ...y("scrollContainer"),
    ...v,
    children: /* @__PURE__ */ l.jsx("div", {
      ...y("scrollContainerInner"),
      children: c
    })
  });
});
bc.classes = Wa;
bc.varsResolver = yy;
bc.displayName = "@mantine/core/TableScrollContainer";
function Sf({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(vy, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(hy, { children: /* @__PURE__ */ l.jsx(Di, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Bd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(my, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Di, { children: t.map((r, o) => /* @__PURE__ */ l.jsx(py, { children: r }, o)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(gy, { children: /* @__PURE__ */ l.jsx(Di, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Bd, { children: t }, n)) }) })
  ] });
}
Sf.displayName = "@mantine/core/TableDataRenderer";
const QC = {
  withRowBorders: !0,
  verticalSpacing: 7
}, by = qe((e, { layout: t, captionSide: n, horizontalSpacing: r, verticalSpacing: o, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: p, stickyHeader: f }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": ln(r),
  "--table-vertical-spacing": ln(o),
  "--table-border-color": s ? kt(s, e) : void 0,
  "--table-striped-color": c && a ? kt(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? kt(i, e) : void 0,
  "--table-sticky-header-offset": f ? et(p) : void 0
} })), At = we((e) => {
  const t = ce("Table", QC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: p, stripedColor: f, highlightOnHoverColor: h, striped: m, highlightOnHover: v, withColumnBorders: y, withRowBorders: x, withTableBorder: w, borderColor: C, layout: j, data: k, children: E, stickyHeader: M, stickyHeaderOffset: A, mod: T, tabularNums: $, attributes: R, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: r,
    style: o,
    classes: Wa,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    rootSelector: "table",
    vars: i,
    varsResolver: by,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, D = p || "bottom", q = g.useMemo(() => ({
    getStyles: z,
    stickyHeader: M,
    striped: _,
    highlightOnHover: v,
    withColumnBorders: y,
    withRowBorders: x,
    captionSide: D
  }), [
    z,
    M,
    _,
    v,
    y,
    x,
    D
  ]);
  return /* @__PURE__ */ l.jsx(YC, {
    value: q,
    children: /* @__PURE__ */ l.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: w,
        tabularNums: $
      }, T],
      ...z("table"),
      ...B,
      children: E || !!k && /* @__PURE__ */ l.jsx(Sf, { data: k })
    })
  });
});
At.classes = Wa;
At.varsResolver = by;
At.displayName = "@mantine/core/Table";
At.Td = py;
At.Th = Bd;
At.Tr = Di;
At.Thead = hy;
At.Tbody = my;
At.Tfoot = gy;
At.Caption = vy;
At.ScrollContainer = bc;
At.DataRenderer = Sf;
const [eE, kf] = Sr("Tabs component was not found in the tree");
var Ua = {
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
const Cf = we((e) => {
  const t = ce("TabsList", null, e), { children: n, className: r, grow: o, justify: s, classNames: a, styles: i, style: c, mod: d, ...p } = t, f = kf();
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
Cf.classes = Ua;
Cf.displayName = "@mantine/core/TabsList";
const Ef = we((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: r, value: o, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...p } = t, f = pg(), h = kf();
  g.useEffect(() => (h.setMountedPanel(o, !0), () => {
    h.setMountedPanel(o, !1);
  }), [o]);
  const m = h.value === o, v = h.keepMounted || d, y = h.keepMountedMode !== "display-none", x = v && y && f !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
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
Ef.classes = Ua;
Ef.displayName = "@mantine/core/TabsPanel";
const Nf = we((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: r, rightSection: o, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: p, style: f, classNames: h, styles: m, vars: v, mod: y, tabIndex: x, ...w } = t, C = No(), { dir: j } = Fl(), k = kf(), E = a === k.value, M = (T) => {
    k.onChange(k.allowTabDeactivation && a === k.value ? null : a), i?.(T);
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
    }, y],
    role: "tab",
    id: k.getTabId(a),
    "aria-selected": E,
    tabIndex: x !== void 0 ? x : E || k.value === null ? 0 : -1,
    "aria-controls": k.mountedPanels.current.has(a) ? k.getPanelId(a) : void 0,
    onClick: M,
    __vars: { "--tabs-color": p ? kt(p, C) : void 0 },
    onKeyDown: Im({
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
      r && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabLabel", A),
        children: r
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...k.getStyles("tabSection", A),
        "data-position": "right",
        children: o
      })
    ]
  });
});
Nf.classes = Ua;
Nf.displayName = "@mantine/core/TabsTab";
const ch = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", tE = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, wy = qe((e, { radius: t, color: n, autoContrast: r }) => ({ root: {
  "--tabs-radius": Ut(t),
  "--tabs-color": kt(n, e),
  "--tabs-text-color": Fa(r, e) ? Ms({
    color: n,
    theme: e,
    autoContrast: r
  }) : void 0
} })), Mt = we((e) => {
  const t = ce("Tabs", tE, e), { defaultValue: n, value: r, onChange: o, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: p, variant: f, color: h, radius: m, inverted: v, placement: y, keepMounted: x, keepMountedMode: w, classNames: C, styles: j, unstyled: k, className: E, style: M, vars: A, autoContrast: T, mod: $, attributes: R, ...B } = t, z = xn(c), _ = g.useRef(/* @__PURE__ */ new Set()), D = Fj(), q = g.useCallback((P, O) => {
    const H = _.current;
    O && !H.has(P) ? (H.add(P), D()) : !O && H.has(P) && (H.delete(P), D());
  }, []), [F, I] = $t({
    value: r,
    defaultValue: n,
    finalValue: null,
    onChange: o
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: Ua,
    className: E,
    style: M,
    classNames: C,
    styles: j,
    unstyled: k,
    attributes: R,
    vars: A,
    varsResolver: wy
  });
  return /* @__PURE__ */ l.jsx(eE, {
    value: {
      placement: y,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: il(`${z}-tab`, ch),
      getPanelId: il(`${z}-panel`, ch),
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
    children: /* @__PURE__ */ l.jsx(oe, {
      id: z,
      variant: f,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && v,
        placement: s === "vertical" && y
      }, $],
      ...N("root"),
      ...B,
      children: a
    })
  });
});
Mt.classes = Ua;
Mt.varsResolver = wy;
Mt.displayName = "@mantine/core/Tabs";
Mt.Tab = Nf;
Mt.Panel = Ef;
Mt.List = Cf;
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
function pa(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const r = pa(e, n.children);
      if (r) return r;
    }
  }
  return null;
}
function dl(e, t, n = []) {
  const r = pa(e, t);
  return r ? !Array.isArray(r.children) || r.children.length === 0 ? [r.value] : (r.children.forEach((o) => {
    Array.isArray(o.children) && o.children.length > 0 ? dl(o.value, t, n) : n.push(o.value);
  }), n) : n;
}
function xy(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...xy(n.children)) : t.push(n.value), t), []);
}
function wc(e, t, n = []) {
  const r = [];
  for (const o of e) if (Array.isArray(o.children) && o.children.length > 0) {
    const s = wc(o.children, t, n);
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
function nE(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : wc(t, n).result.some((r) => r.value === e && r.checked);
}
const rE = xg(nE);
function oE(e, t, n) {
  return n.length === 0 ? !1 : wc(t, n).result.some((r) => r.value === e && r.indeterminate);
}
const sE = xg(oE);
function jy(e, t, n, r = {}) {
  return t.forEach((o) => {
    r[o.value] = o.value in e ? e[o.value] : o.value === n, Array.isArray(o.children) && jy(e, o.children, n, r);
  }), r;
}
function aE(e, t, n) {
  if (n) return e;
  const r = [];
  return e.forEach((o) => r.push(...dl(o, t))), Array.from(new Set(r));
}
function Sy(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Sy(n.children));
  return t;
}
function ky({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: r, initialExpandedState: o = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: p, onExpandedStateChange: f, onLoadChildren: h, checkStrictly: m = !1 } = {}) {
  const [v, y] = g.useState([]), [x, w] = $t({
    value: t,
    defaultValue: o,
    finalValue: {},
    onChange: f
  }), [C, j] = $t({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: p
  }), [k, E] = $t({
    value: r,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [M, A] = g.useState(null), T = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [R, B] = g.useState([]), [z, _] = g.useState({}), D = g.useCallback((Y) => {
    w(jy(x, Y, C)), E(aE(k, Y, m)), y(Y);
  }, [
    C,
    k,
    x,
    m
  ]), q = g.useCallback(async (Y) => {
    if (h && !(T.current.has(Y) || $.current.has(Y))) {
      T.current.add(Y), B(Array.from(T.current)), _((K) => {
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
        T.current.delete(Y), B(Array.from(T.current));
      }
    }
  }, [h]), F = g.useCallback((Y) => {
    if (!h) return;
    const K = pa(Y, v);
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
  }, [i, x]), P = g.useCallback((Y) => {
    x[Y] !== !0 && c?.(Y), F(Y), w({
      ...x,
      [Y]: !0
    });
  }, [
    c,
    x,
    F
  ]), O = g.useCallback(() => {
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
      return C.includes(Y) ? (A(null), []) : (A(Y), [Y]);
    if (C.includes(Y))
      return A(null), C.filter((K) => K !== Y);
    A(Y), j([...C, Y]);
  }, [C]), V = g.useCallback((Y) => {
    A(Y), j(a ? C.includes(Y) ? C : [...C, Y] : [Y]);
  }, [C]), W = g.useCallback((Y) => {
    M === Y && A(null), j(C.filter((K) => K !== Y));
  }, [C]), Q = g.useCallback(() => {
    j([]), A(null);
  }, []), ee = g.useCallback((Y) => {
    if (m)
      k.includes(Y) || E([...k, Y]);
    else {
      const K = dl(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...k, ...K])));
    }
  }, [
    v,
    k,
    m
  ]), ue = g.useCallback((Y) => {
    if (m) E(k.filter((K) => K !== Y));
    else {
      const K = dl(Y, v);
      E(k.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    k,
    m
  ]), pe = g.useCallback(() => {
    E(m ? Sy(v) : xy(v));
  }, [v, m]), Le = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => m ? k.map((Y) => {
    const K = pa(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : wc(v, k).result, [
    m,
    k,
    v
  ]), X = g.useCallback((Y) => m ? k.includes(Y) : rE(Y, v, k), [
    m,
    k,
    v
  ]), ae = g.useCallback((Y) => m ? !1 : sE(Y, v, k), [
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
    selectedState: C,
    checkedState: k,
    anchorNode: M,
    initialize: D,
    toggleExpanded: I,
    collapse: N,
    expand: P,
    expandAllNodes: O,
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
    C,
    k,
    M,
    D,
    I,
    N,
    P,
    O,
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
function iE(e, t, n) {
  const r = pa(t, e);
  if (!r || !r.children) return !1;
  function o(s) {
    for (const a of s)
      if (a.value === n || a.children && o(a.children)) return !0;
    return !1;
  }
  return o(r.children);
}
function lE(e, t, n, r) {
  const o = t.getBoundingClientRect(), s = e.clientY - o.top, a = o.height;
  return n ? r ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const cE = {
  elementProps: {},
  dragHandleProps: void 0
};
function dE({ nodeValue: e, hasChildren: t, isExpanded: n, data: r, onDragDrop: o, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = g.useState(!1);
  return g.useEffect(() => {
    if (!i || !c) return;
    const y = () => d(!1);
    return window.addEventListener("mouseup", y), () => window.removeEventListener("mouseup", y);
  }, [i, c]), o ? {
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
        if (!x || x === e || iE(r, x, e)) return;
        const w = y.currentTarget, C = lE(y, w, t, n);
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
          (!a || a(j)) && o(j);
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
  } : cE;
}
function dh(e, t, n) {
  if (!e || !t) return [];
  const r = n.indexOf(e), o = n.indexOf(t), s = Math.min(r, o), a = Math.max(r, o);
  return n.slice(s, a + 1);
}
function uE(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Pf({ node: e, getStyles: t, rootIndex: n, controller: r, expandOnClick: o, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: p, expandOnSpace: f, checkOnSpace: h, keepMounted: m, onDragDrop: v, allowDrop: y, withDragHandle: x, dragStateRef: w, data: C }) {
  const j = g.useRef(null), k = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !k, M = k || E, A = r.isNodeLoading(e.value), T = r.getNodeLoadError(e.value), $ = r.expandedState[e.value] || !1, R = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Pf, {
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
    allowDrop: y,
    withDragHandle: x,
    dragStateRef: w,
    data: C
  }, N.value)), { elementProps: B, dragHandleProps: z } = dE({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: $,
    data: C,
    onDragDrop: v,
    dragStateRef: w,
    allowDrop: y,
    withDragHandle: x
  }), _ = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), $) {
        const P = N.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else r.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && M) r.collapse(e.value);
      else if (a) {
        const P = jp(N.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const P = jp(N.currentTarget, "[data-tree-root]");
      if (!P) return;
      N.stopPropagation(), N.preventDefault();
      const O = Array.from(P.querySelectorAll("[role=treeitem]")).filter((W) => uE(W, P)), H = O.indexOf(N.currentTarget);
      if (H === -1) return;
      const L = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = O[L];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = O[L];
        W && r.setSelectedState(dh(r.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (f && (N.stopPropagation(), N.preventDefault(), r.toggleExpanded(e.value)), h && (N.stopPropagation(), N.preventDefault(), r.isNodeChecked(e.value) ? r.uncheckNode(e.value) : r.checkNode(e.value)));
  }, D = (N) => {
    N.stopPropagation(), p && N.shiftKey && r.anchorNode ? (r.setSelectedState(dh(r.anchorNode, e.value, d)), j.current?.focus()) : (o && r.toggleExpanded(e.value), s && r.select(e.value), j.current?.focus());
  }, q = r.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: D,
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
        tree: r,
        expanded: $,
        hasChildren: M,
        isLoading: A,
        loadError: T,
        elementProps: F,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...F,
        children: e.label
      }),
      I && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx(gg, {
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
Pf.displayName = "@mantine/core/TreeNode";
var Cy = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Ey(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Ey(n.children)), t), []);
}
const fE = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Ny = qe((e, { levelOffset: t }) => ({ root: { "--level-offset": ln(t) } })), xc = we((e) => {
  const t = ce("Tree", fE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: p, renderNode: f, selectOnClick: h, clearSelectionOnOutsideClick: m, allowRangeSelection: v, expandOnSpace: y, levelOffset: x, checkOnSpace: w, keepMounted: C, onDragDrop: j, allowDrop: k, withDragHandle: E, withLines: M, attributes: A, ref: T, ...$ } = t, R = ky(), B = p || R, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Cy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Ny
  }), D = Vx(() => m && B.clearSelected()), q = dt(T, D), F = g.useMemo(() => Ey(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const I = c.map((N, P) => /* @__PURE__ */ l.jsx(Pf, {
    node: N,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: h,
    controller: B,
    renderNode: f,
    flatValues: F,
    allowRangeSelection: v,
    expandOnSpace: y,
    checkOnSpace: w,
    keepMounted: C,
    onDragDrop: j,
    allowDrop: k,
    withDragHandle: E,
    dragStateRef: z,
    data: c
  }, N.value));
  return /* @__PURE__ */ l.jsx(oe, {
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
xc.displayName = "@mantine/core/Tree";
xc.classes = Cy;
xc.varsResolver = Ny;
function pE(e) {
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
function Py(e, t) {
  const { created: n = [], changed: r = [], removed: o = [] } = e ?? {}, s = (c) => t ? t.has(c) : !o.includes(c), a = n.find(s) ?? r.find(s), i = a ?? o[0] ?? n[0] ?? r[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Ty(e, t, n) {
  const { project: r, documentId: o, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: p } = e, f = pE(p);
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
    ...Py(e, n),
    canUndo: t && i.kind === "agent" && (f === "applied" || f === "batchApplied")
  };
}
function hE(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function mE(e, t, n) {
  const r = e.slice().reverse();
  if (t === n) return r;
  const o = [];
  for (const s of n) {
    if (t.includes(s) || r.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    o.push(s);
  }
  return o.concat(r).slice(0, 50);
}
function gE(e, t, n) {
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Ty(a, !r.has(a.project), n?.(a));
    i.projectName = t.get(a.project), r.add(a.project);
    const c = o.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return o.set(a.project, c), i;
  });
}
function vE(e, t, n, r, o) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = r?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, p) => Ty(d, p === 0, o));
  if (r)
    for (let d = r.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const p = r.entries[d], { transaction: f, position: h, actor: m, kind: v, recordedAt: y, operation: x, outcome: w } = p, C = a.get(f), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: f,
        version: h,
        actor: m,
        kind: v,
        recordedAt: y,
        operation: C?.operation ?? x?.op,
        source: C?.source,
        ...Py(w ?? C, o),
        canUndo: j && r.sequence === void 0 ? void 0 : j && m.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function yE(e) {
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
function uh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Ry(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), r = [
    "[mcp_servers.assemblash]",
    `command = ${uh(e.executable)}`,
    `args = [${t.map(uh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: r },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Iy(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function bE({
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
  const i = n === null ? [] : Ry(n);
  return /* @__PURE__ */ l.jsxs(
    ut,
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
        /* @__PURE__ */ l.jsx(An, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ l.jsx($p, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
          /* @__PURE__ */ l.jsxs(An, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx($p, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Iy(c.text).then(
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
        /* @__PURE__ */ l.jsx(An, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(te, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function wE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(bE, { host: e, controller: n }));
  async function r() {
    try {
      const s = await Zi();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof ke ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function o() {
    try {
      const a = Ry(await Zi()).find((i) => i.id === "json");
      await Iy(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: r, copyConfig: o };
}
const My = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Ay(e) {
  return e === "jpeg" ? "jpg" : e;
}
const fh = "original", hi = 90, Oi = "raster", zi = "canvas", ph = 25.4 / 72, mi = 0.1, xE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], jE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], SE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function sd(e, t) {
  const n = e.canvas.width, r = e.canvas.height, o = n > r;
  if (t === "canvas") {
    const y = n * ph, x = r * ph;
    return {
      pageSize: t,
      pageWidthMm: y,
      pageHeightMm: x,
      artworkWidthMm: y,
      artworkHeightMm: x,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: o
    };
  }
  const [s, a] = SE[t], i = o ? a : s, c = o ? s : a;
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
  const d = Math.min(i / n, c / r), p = n * d, f = r * d, h = Math.max(0, (i - p) / 2), m = Math.max(0, (c - f) / 2), v = h >= mi || m >= mi;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: p,
    artworkHeightMm: f,
    padXMm: v && h >= mi ? h : 0,
    padYMm: v && m >= mi ? m : 0,
    hasPadding: v,
    landscape: o
  };
}
function kE(e) {
  return Math.round(e * 10) / 10;
}
const CE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function EE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const r = CE.exec(n.message.trim()), o = r ? Number(r[1]) : null, s = r?.[2]?.trim() || null, a = n.layerId ?? s, i = r?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: o, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function hh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function NE(e, t) {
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
        pdfMode: e.pdfMode ?? Oi,
        pageSize: e.pageSize ?? zi
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function PE(e, t, n, r, o = !1, s = null) {
  if (e === "svg" && !o)
    return {
      url: Hx(t, Ie(n), s),
      filename: `${r}.svg`
    };
  const a = Ay(e);
  return { url: Qi(t, r, a), filename: `${r}.${a}` };
}
const ad = [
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
], TE = 60;
function mh(e) {
  return !e || e.pages.length === 0 ? null : {
    named: qx(e),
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
function RE(e, t) {
  return e.length === t.length && e.every((n, r) => n.id === t[r].id);
}
function IE(e, t) {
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
function gi(e) {
  const t = [...new Set(e)].sort((r, o) => r - o), n = [];
  for (let r = 0; r < t.length; r += 1) {
    const o = t[r];
    for (; t[r + 1] === t[r] + 1; ) r += 1;
    const s = t[r];
    n.push(o === s ? `${o}` : `${o}-${s}`);
  }
  return n.join(",");
}
function gh(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function ME(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function AE(e, t, n, r) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((o) => r.has(o.id)) : e.filter((o) => o.id === n);
}
function LE(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function vh(e, t, n, r, o, s = null) {
  const a = (c) => o.some((d) => d.id === c);
  if (n && e === "quiet" && !RE(n, o) || n && e === "refusal" && t === "all" && o.some((c) => !n.some((d) => d.id === c.id))) return "ask";
  const i = LE(o, r.selected);
  return a(r.current) ? { current: r.current, selected: i } : e !== "opening" ? { current: null, selected: i } : { current: a(s) ? s : o[0]?.id ?? null, selected: i };
}
function $E(e, t) {
  return t?.where === "this" ? { choice: { current: t.current, selected: t.selected }, reason: "person" } : { choice: { current: e, selected: t?.selected ?? /* @__PURE__ */ new Set() }, reason: "opening" };
}
function yh(e, t) {
  return e.length === t.length && e.every((n, r) => n === t[r]);
}
function bh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function vi(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function DE(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Ly(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, TE - 1 - n);
}
function OE(e, t, n) {
  const r = String(t.at(-1)?.number ?? 0).length, o = Ly(e, t);
  return t.map((s) => `${o}-${String(s.number).padStart(r, "0")}.${n}`);
}
function zE(e, t, n) {
  const r = e.pages.map((o) => o.id);
  return e.named ? {
    pageIds: t.map((o) => o.id),
    expectedPages: r,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: r };
}
const FE = 144;
function $y(e, t) {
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
function _E({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(Ba, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function BE(e) {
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
            error: e.problem ? $y(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (o) => e.onRange(o.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": r.size, children: Fe("export.selectedCount", r.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((o) => {
        const s = u("pages.pageName", { index: le(o.number) }), a = Math.min(1, FE / Math.max(o.width, o.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": o.id, "data-checked": r.has(o.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: po(e.project, o.version, a, { pageId: o.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            On,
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
const VE = {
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
function Vd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function rr(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function wh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const HE = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function qE(e) {
  const t = Vd(e.details);
  if (e.code === "missingFont") {
    const r = typeof t.weight == "number" ? ` ${t.weight}` : "", o = t.style === "italic" ? ` ${u("runs.italic")}` : "";
    return { text: u("review.missingFont", { font: `${rr(t.family)}${r}${o}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: u("review.missingGlyph"), engine: e.message };
  if (HE.has(e.code)) return { text: u("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: u("review.pictureFails"), engine: e.message };
  const n = jc(e);
  return n ? { text: n, engine: null } : { text: u("review.pageFails"), engine: e.message };
}
function jc(e) {
  const t = VE[e.code];
  if (t) return u(t);
  const n = Vd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: rr(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: rr(n.set) });
    case "pageSetMemberMissing": {
      const o = (Array.isArray(n.missing) ? n.missing : []).map((s) => rr(Vd(s).name)).join(", ");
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
      return u("refusals.exportPageLimit", { count: wh(n.pages), limit: wh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function WE(e, t, n) {
  const { quality: r, pageSize: o, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function id(e, t, n) {
  return e.pages.every((r) => {
    if (r.project !== t) return !0;
    const o = n?.pages.find((s) => s.id === r.pageId);
    return !o || o.revision === null || o.revision === r.revision;
  });
}
function UE(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function ld(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Vn(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function KE(e) {
  const t = Number(e);
  return Vn(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function Hd(e) {
  return typeof e == "string" && e !== "" ? u("review.layer", { name: e }) : u("review.layerWithoutName");
}
const xh = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, GE = {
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
function cd(e, t) {
  return (Array.isArray(e) ? e : []).map((r) => {
    const o = t[String(r)];
    return o ? u(o) : String(r);
  }).join(", ") || "?";
}
function YE(e, t, n, r) {
  const o = ld(r), s = Hd(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(u("review.contentOutsideMargins", { layer: s, sides: cd(o.sides, xh) }));
    case "contentInsideBleed":
      return a(u("review.contentInsideBleed", { layer: s, sides: cd(o.sides, xh) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [u(d, {
        margins: Vn(ld(c).margins),
        canvas: Vn(ld(c).canvas)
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
        needed: KE(o.needed),
        height: Vn(o.height)
      }));
    case "textCoveredByLayer":
      return a(u("review.textCoveredByLayer", {
        layer: s,
        above: Hd(o.coveredByName),
        percent: Vn(o.percent)
      }));
    case "assetBelowTargetResolution":
      return a(u("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Vn(o.sourceWidth)} × ${Vn(o.sourceHeight)}`,
        output: `${Vn(o.outputWidth)} × ${Vn(o.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(u("review.pdfVectorFallback", { layer: s, effects: cd(o.effects, GE) }));
    case "cannotMeasureText":
      return { text: u("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function XE(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, o = (s, a, i, c) => r({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? u("review.refusedLayer", { layer: Hd(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = jc(e.refusal);
    o(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = qE(s.refusal);
      o(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      r({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...YE(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const JE = 500, ZE = 3e3, QE = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class Dy {
  constructor(t, n = QE) {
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
  hint(t = JE) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + ZE)), this.plan());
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
function e1(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, r] = g.useState(!1), [o, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [p, f] = g.useState(0), h = g.useRef(0), [m, v] = g.useState(0), y = g.useRef(0), x = g.useRef(null), w = g.useRef(null), C = g.useRef(!1), j = g.useRef(!1), k = g.useRef(null);
  k.current ??= new Dy(async () => {
    const B = y.current, z = () => B !== y.current;
    s(!0);
    try {
      await t.current.settled();
      const _ = t.current.request;
      if (z() || !_) return;
      x.current = _.key;
      const D = h.current;
      try {
        if (w.current = await Sp(), z()) return;
        const q = await Fm(_.project, _.scale, _.options);
        if (z()) return;
        if (C.current = !1, j.current = !1, q === null) {
          i(null), d(u("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: q, key: _.key, doubts: D, at: /* @__PURE__ */ new Date() });
        const F = t.current;
        F.project && !id(q, F.project, F.list) && F.readList();
      } catch (q) {
        if (z()) return;
        if (j.current = !(q instanceof ke), q instanceof ke && (q.code === "pageListChanged" || q.code === "noSuchPage")) {
          C.current = !0, t.current.readList();
          return;
        }
        q instanceof ke && i(null), d(q instanceof Aa ? u("export.reviewNoConnection") : t.current.explain(q));
      }
    } finally {
      z() || s(!1);
    }
  });
  const E = k.current, M = (B) => {
    h.current += 1, f(h.current), E.hint(B);
  }, { request: A, project: T, list: $ } = e, R = A?.key ?? null;
  return g.useEffect(() => {
    !n || R === null || R === x.current || (x.current = R, E.now());
  }, [n, R, E]), g.useEffect(() => {
    !n || R === null || !T || E.active || (C.current ? (C.current = !1, E.hint()) : a && a.key === R && !id(a.answer, T, $) && E.hint(0));
  }, [n, R, T, $, a, E]), g.useEffect(() => () => {
    y.current += 1, E.cancel();
  }, [E]), {
    on: n,
    checking: o,
    held: a,
    failure: c,
    asks: m,
    current: a !== null && c === null && a.key === R && a.doubts === p && T !== null && id(a.answer, T, $),
    press() {
      o || R === null || (x.current = R, v(m + 1), r(!0), E.now());
    },
    reset(B) {
      y.current += 1, x.current = null, C.current = !1, j.current = !1, w.current = null, E.cancel(), B && v(m + 1), r(B), s(!1), i(null), d(null);
    },
    changed(B, z) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((q) => q.project === B)) || z && B === t.current.project) && M();
    },
    async recheckFonts() {
      if (n && j.current) return M(0);
      const B = w.current, z = y.current;
      if (!n || B === null) return;
      const _ = await Sp().catch(() => null);
      z === y.current && w.current === B && _ !== B && M(0);
    },
    unread() {
      n && M();
    }
  };
}
const jh = 200;
function t1({ review: e, project: t, set: n, missing: r, onShow: o }) {
  const [s, a] = g.useState(jh), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), p = g.useRef(0), f = g.useRef(null), h = g.useRef(null), m = g.useRef(null), v = e.held ? XE(e.held.answer) : [], y = v.slice(0, s);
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
  const w = e.held?.answer.pages.length ?? 0, C = e.held ? v.length === 0 ? Fe("export.reviewNone", w) : Fe("export.reviewCount", v.length) : "", j = e.checking ? u("export.reviewChecking") : r ? e.held ? u("export.reviewOldBecause", { reason: r }) : r : e.held && !e.current ? u("export.reviewOld") : e.held && n ? u("export.reviewAt", { time: Ij(e.held.at) }) : "", k = [];
  for (const M of y) {
    const A = M.page ? `${M.page.project}
${M.page.pageId}` : "";
    if (k.at(-1)?.key !== A) {
      const T = M.page && le(M.page.number);
      k.push({
        key: A,
        heading: !M.page || !T ? u("export.reviewAllPages") : n ? u("export.reviewPageOf", { page: T, project: M.page.project }) : u("pages.pageName", { index: T }),
        rows: []
      });
    }
    k.at(-1).rows.push(M);
  }
  function E(M) {
    const A = UE(M, t);
    return A === null ? null : A === "other" ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.reviewOther", { project: M.page.project }) }) : /* @__PURE__ */ l.jsx(
      te,
      {
        type: "button",
        size: "compact-xs",
        variant: "default",
        "aria-describedby": `review-${v.indexOf(M)}`,
        onClick: (T) => {
          T.detail < 2 && o(M);
        },
        onKeyDown: (T) => {
          T.key === "Enter" && (T.preventDefault(), T.repeat || (m.current = M.key));
        },
        onKeyUp: (T) => {
          T.key !== "Enter" || m.current !== M.key || (m.current = null, o(M));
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
        /* @__PURE__ */ l.jsx(G, { id: "export-review-count", size: "sm", "aria-live": "polite", "data-count": v.length, children: C }),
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
                        A.refused ? /* @__PURE__ */ l.jsx(nc, { size: "xs", color: "red", variant: "light", children: u("export.reviewRefused") }) : null,
                        /* @__PURE__ */ l.jsx(G, { size: "sm", children: A.text }),
                        A.engine ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", lang: "en", children: A.engine }) : null
                      ] }),
                      E(A)
                    ]
                  },
                  A.key
                )) })
              ] }, M.key)),
              v.length > y.length ? /* @__PURE__ */ l.jsx(te, { id: "export-review-more", type: "button", size: "compact-sm", variant: "default", onClick: () => {
                h.current = v[s]?.key ?? null, a(s + jh);
              }, children: u("export.reviewMore", { count: le(v.length - y.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const n1 = 4294967295, r1 = 65535, o1 = 33, qd = 30, Wd = 46, s1 = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let r = 0; r < 8; r += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function a1(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = s1[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function i1(e) {
  return e.reduce(
    (t, n) => t + qd + Wd + 2 * n.name.length + n.data.size,
    22
  );
}
async function l1(e) {
  if (i1(e) > n1 || e.length > r1)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let r = 0, o = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = a1(new Uint8Array(await a.data.arrayBuffer())), d = (h, m) => {
      h.setUint16(m, 20, !0), h.setUint16(m + 8, o1, !0), h.setUint32(m + 10, c, !0), h.setUint32(m + 14, a.data.size, !0), h.setUint32(m + 18, a.data.size, !0), h.setUint16(m + 22, i.length, !0);
    }, p = new DataView(new ArrayBuffer(qd));
    p.setUint32(0, 67324752, !0), d(p, 4), t.push(p.buffer, i, a.data);
    const f = new DataView(new ArrayBuffer(Wd));
    f.setUint32(0, 33639248, !0), f.setUint16(4, 20, !0), d(f, 6), f.setUint32(42, r, !0), n.push(f.buffer, i), r += qd + i.length + a.data.size, o += Wd + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, o, !0), s.setUint32(16, r, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const c1 = 0.5;
function qs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? c1 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function d1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function yi(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function u1(e) {
  return e < 1024 ? u("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Ws(e) {
  return My.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function dd(e) {
  return e instanceof ke ? jc(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Yt(e) {
  return le(kE(e));
}
function f1(e) {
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
const Sh = 3;
function p1({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), p = (52 - c) / 2, f = (44 - d) / 2, h = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), v = (52 - h) / 2, y = (44 - m) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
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
      /* @__PURE__ */ l.jsx("rect", { x: v, y, width: h, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(G, { id: "export-page-padding", size: "xs", children: w }),
      n ? /* @__PURE__ */ l.jsx(G, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function h1({ host: e, controller: t }) {
  const [n, r] = g.useState("png"), [o, s] = g.useState(fh), [a, i] = g.useState(hi), [c, d] = g.useState(!1), [p, f] = g.useState("auto"), [h, m] = g.useState({ status: "loading" }), [v, y] = g.useState(null), [x, w] = g.useState(/* @__PURE__ */ new Set()), [C, j] = g.useState(""), [k, E] = g.useState(null), [M, A] = g.useState(Oi), [T, $] = g.useState(zi), [R, B] = g.useState("assemblash-export"), [z, _] = g.useState(null), [D, q] = g.useState([]), [F, I] = g.useState(0), [N, P] = g.useState(null), [O, H] = g.useState(!1), [L, V] = g.useState(!1), [W, Q] = g.useState(null), [ee, ue] = g.useState(null), [pe, Le] = g.useState(null);
  Ae();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), he = g.useRef(0), [Ce, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Re = g.useRef(ee), De = g.useRef(null);
  De.current ??= new Dy(() => rt.current());
  const ge = e.document(), xe = n === "pdf", Ke = n === "svg" || xe && M === "vector", Ve = ad.find((U) => U.id === o) ?? ad[0], ie = h.status === "ready" ? h.list : null, zt = ie !== null && ie.pages.length > 1, Ne = ME(p, xe, ee !== null), It = Ne === "set" && ee !== null;
  ie && (fe.current = ie), Re.current = ee;
  const Fn = zt || ie !== null && (p === "selected" || p === "all"), Nt = ie !== null && v === null, mn = Nt && Ne === "this", Pe = It || !ie ? null : mn ? [] : AE(ie.pages, Ne === "set" ? "all" : Ne, v, x), Ye = Pe?.[0] ?? (ge ? { width: ge.canvas.width, height: ge.canvas.height } : null), tn = Ye ? { canvas: { width: Ye.width, height: Ye.height } } : null, mt = Pe !== null && DE(Pe), nn = Pe ? Pe.some((U) => U.bleed) || !zt && ge !== null && hh(ge) : ge !== null && hh(ge), Zr = !xe && Pe !== null && Pe.length > 1, Qr = xe && tn ? sd(tn, T) : null, Do = (U) => ie?.pages.find((Se) => Se.id === U)?.number, Er = Do(v), Xe = Do(ge?.id), gt = Ne === "this" && Er && Xe && Er !== Xe ? u("export.pagesNotOnScreen", { page: le(Er), shown: le(Xe) }) : null, Kt = Fn && Ne === "selected" ? k ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Oo = h.status !== "ready" || Kt !== null || Pe !== null && Pe.length === 0 || It && ee.projects === null;
  function re(U) {
    const Se = Pe?.length ? Pe : Ye ? [Ye] : [];
    return Ke ? 1 : bh(Se, U);
  }
  function ye() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, Le(null), P(null), _(null), q([]), I(0);
  }
  function Je() {
    X.current += 1, H(!1), ye();
  }
  async function er(U) {
    return U === void 0 ? null : _m(U).then((Se) => Se.pages.map((Me) => Me.project), () => []);
  }
  async function vt(U, Se, Me) {
    he.current += 1;
    const Ge = he.current, Ft = fe.current, yt = Re.current;
    m({ status: "loading", again: Me !== "opening" }), ne(!1);
    try {
      const [ot, Gt] = await Promise.all([Pd(U), er(yt?.set)]);
      if (Ge !== he.current) return;
      const _t = mh(ot), _n = vh(Me, Ne, Ft?.pages ?? null, Se, _t?.pages ?? [], e.document()?.id);
      if (_n === "ask" || Me === "refusal" && It && yt?.projects && Gt && !yh(yt.projects, Gt)) {
        m({ status: "ready", list: Ft }), ne(!0);
        return;
      }
      y(_n.current), w(_n.selected), j(gi(gh(_t?.pages ?? [], _n.selected))), E(null), yt && Gt && ue({ ...yt, projects: Gt, count: Gt.length || yt.count }), m({ status: "ready", list: _t });
    } catch (ot) {
      Ge === he.current && m({ status: "failed", text: dd(ot), next: Me === "opening" ? "person" : Me });
    }
  }
  const ft = g.useRef(async () => {
  }), nt = g.useRef(() => {
  }), rt = g.useRef(async () => {
  });
  rt.current = async () => {
    const U = ae.current, Se = he.current;
    if (U === null) return;
    const Me = Re.current, [Ge, Ft] = await Promise.all([Pd(U).then(mh, () => null), er(Me?.set)]), yt = fe.current;
    if (Se !== he.current || !yt) return;
    if (!Ge) {
      nt.current();
      return;
    }
    const ot = vh("quiet", Ne, yt.pages, { current: v, selected: x }, Ge.pages) !== "ask" && !(It && Me?.projects && Ft && !yh(Me.projects, Ft));
    ot && m({ status: "ready", list: Ge }), ne(!ot), ot && await ft.current();
  };
  function pt() {
    W && (Je(), vt(W, { current: v, selected: x }, "person"), window.document.getElementById("export-confirm")?.focus());
  }
  function Pt(U) {
    U !== Ne && (Je(), f(U), U === "selected" && ie && x.size === 0 && v && kn(/* @__PURE__ */ new Set([v])));
  }
  function kn(U) {
    w(U), j(ie ? gi(gh(ie.pages, U)) : ""), E(null);
  }
  function Nr(U, Se) {
    Je();
    const Me = new Set(x);
    Se ? Me.add(U) : Me.delete(U), kn(Me);
  }
  function Vs(U) {
    if (Je(), j(U), !ie) return;
    const Se = IE(U, ie.pages.length);
    E(Se.ok ? null : Se.problem), Se.ok ? w(new Set(Se.numbers.map((Me) => ie.pages[Me - 1].id))) : Se.problem.kind === "empty" && w(/* @__PURE__ */ new Set());
  }
  function vx() {
    if (!Ye || !tn) return u("export.noProject");
    if (h.status === "loading") return u("export.pagesLoading");
    if (h.status === "failed") return "";
    if (It && ee)
      return M === "vector" ? u("export.pageSetVectorSummary", { count: le(ee.count), set: ee.set }) : u("export.pageSetSummary", { count: le(ee.count), set: ee.set });
    if (mn) return u("export.pageRemoved");
    if (Kt || Pe && Pe.length === 0) return u("export.noPages");
    if (Zr && Pe) {
      const _t = OE(yi(R), Pe, Ay(n)), _n = _t.length > Sh ? `${_t.slice(0, Sh - 1).join(", ")} … ${_t.at(-1)}` : _t.join(", ");
      return `${Fe("export.batchSummary", _t.length, { format: Ws(n), pages: gi(Pe.map((qc) => qc.number)) })} ${_n}`;
    }
    const U = vi(Ye, re(Ve.longEdge)), Se = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${Se} · ${u("export.svgSummary")}`;
    if (!xe) return `${Se} · ${u("export.imageSummary", { format: Ws(n) })}`;
    const Me = sd(tn, T), Ge = Yt(Me.pageWidthMm), Ft = Yt(Me.pageHeightMm), yt = M === "vector" ? u("export.vectorPdfSummary", { width: Ge, height: Ft }) : u("export.rasterPdfSummary", { pixels: Se, width: Ge, height: Ft }), ot = Pe ?? null;
    return ot ? `${zt ? Fe("export.pdfPagesNumbered", ot.length, { pages: gi(ot.map((_t) => _t.number)) }) : Fe("export.pdfPages", ot.length)} · ${yt}` : yt;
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
      J.current = null, B(Ge?.name ?? yi(Se.name ?? Me)), r(Ge?.format ?? "png"), s(Ge?.resolution ?? fh), i(Ge?.quality ?? hi), d(Ge?.print ?? !1), f(Ge?.scope ?? "auto"), A(Ge?.pdfMode ?? Oi), $(Ge?.pageSize ?? zi), Q(Me);
      const Ft = e.pageSet();
      fe.current = null, Re.current = Ft && { ...Ft, projects: null }, ue(Re.current);
      const { choice: yt, reason: ot } = $E(Se.id, Ge);
      y(yt.current), w(yt.selected), ae.current = Me, De.current.cancel(), rn.reset(Ge !== null), K(!1), V(!0), vt(Me, yt, ot);
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function mp(U) {
    U !== n && (Je(), r(U), U === "pdf" && s("original"));
  }
  function gp(U) {
    const Se = yi(R), Me = {
      ...NE({
        format: n,
        quality: a,
        pageSet: It && ee ? ee.set : null,
        pdfMode: M,
        pageSize: T
      }),
      ...It && ee?.projects ? { expectedPages: [...ee.projects] } : {},
      ...xe && c && nn ? { print: !0 } : {},
      ...ie && Pe ? zE(ie, Pe, xe) : {}
    };
    return n === "svg" && (Me.format = "svg"), {
      scale: re(Ve.longEdge),
      name: Zr && Pe ? Ly(Se, Pe) : Se,
      options: Me
    };
  }
  async function yx(U) {
    if (U.preventDefault(), O || Oo || !U.currentTarget.reportValidity()) return;
    const Se = e.document();
    if (!W || !Se || !Ye) return;
    if (e.project() !== W) {
      zo();
      return;
    }
    const { scale: Me, name: Ge, options: Ft } = gp(), yt = vi(Ye, Me), ot = Ws(n);
    B(yi(R));
    const Gt = n === "svg" && !ie?.named, _t = Pe?.[0]?.id ?? Gr(W), _n = PE(n, W, Se, Ge, !Gt, _t);
    Je();
    const qc = X.current, Fo = () => qc !== X.current;
    H(!0), await e.guard(u("export.openButton"), async () => {
      if (!Fo())
        try {
          const Ze = Gt ? { path: "", ...yt, bytes: 0 } : await Wx(W, Ge, Me, Ft), eo = Ze.files && Ze.files.length > 1 ? Ze.files : null, li = eo ? eo.length : xe && Ze.pages !== void 0 ? Ze.pages : null;
          if (li !== null ? e.say(Fe("export.exportedCount", li, { format: ot })) : Gt || e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: ot })), Fo()) return;
          let ci, yp = _n.filename;
          if (eo) {
            const Cn = [];
            for (const Hs of eo) {
              const di = Hs.path.slice(Hs.path.lastIndexOf("/") + 1), bp = di.lastIndexOf(".");
              if (Cn.push({ name: di, data: await el(Qi(W, di.slice(0, bp), di.slice(bp + 1)), Hs) }), Fo()) return;
            }
            ci = await l1(Cn), yp = `${Ge}.zip`;
          } else
            ci = Gt ? await Bl(_n.url) : await el(_n.url, Ze);
          const { expectedPages: lI, ...jx } = Ft, Sx = Gt ? await Fm(W, Me, _t ? { ...jx, pageIds: [_t] } : Ft).then((Cn) => Cn?.pages.flatMap((Hs) => Hs.warnings) ?? [], () => []) : Ze.warnings ?? [];
          if (Fo()) return;
          se.current = URL.createObjectURL(ci), Le({ url: se.current, filename: yp }), q(EE(Ze.warnings).map((Cn) => (
            // Only a page set has pages of more than one project.
            It || Cn.project !== W ? Cn : { ...Cn, project: null }
          ))), I(Sx.filter((Cn) => Cn.code !== "pdfVectorFallback" && Cn.code !== "lockReclaimed").length);
          const Wc = u1(Gt || eo ? ci.size : Ze.bytes);
          P(eo ? Fe("export.readyFiles", eo.length, { format: ot, size: Wc }) : li !== null ? Fe("export.readyCount", li, { format: ot, size: Wc }) : `${le(Ze.width)} × ${le(Ze.height)} ${u("export.ready", { format: ot, size: Wc })}`), Gt && e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: ot }));
        } catch (Ze) {
          throw Fo() || (_({ code: Ze instanceof ke ? Ze.code : "unexpected", text: dd(Ze) }), Ze instanceof ke && (Ze.code === "pageListChanged" || Ze.code === "noSuchPage") && await vt(W, { current: v, selected: x }, "refusal")), Ze;
        }
    }), Fo() || H(!1);
  }
  const vp = It && ee ? ee.count : Pe?.length ?? 1, bx = O ? vp > 1 ? u("export.renderingPages", { count: le(vp) }) : u("export.renderingSize", (() => {
    const U = Ye ? vi(Ye, re(Ve.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? vx(), Vc = Fn && ie ? [
    { id: "this", icon: "ph-file", label: Nt ? u("export.pagesCurrentRemoved") : u("export.pagesCurrent", { page: le(ie.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: u(Nt ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...Nt && ie ? [{ id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }] : []
  ];
  xe && ee && Vc.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: le(ee.count), set: ee.set }) });
  const ii = L && W && ge && !Oo && !Ce ? gp() : null, Hc = ii && W ? { project: W, ...ii, key: WE(W, ii.scale, ii.options) } : null, wx = Ce ? u("export.pagesChanged") : mn ? u("export.pageRemoved") : Kt && ie ? $y(Kt, ie.pages.length) : Pe?.length === 0 ? u("export.noPages") : null, rn = e1({
    request: Hc,
    project: W,
    list: ie,
    settled: e.settled,
    explain: dd,
    readList: () => De.current.now()
  });
  ft.current = rn.recheckFonts, nt.current = rn.unread;
  const zo = () => {
    he.current += 1, ae.current = null, J.current = null, De.current.cancel(), rn.reset(!1), V(!1), Je();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && zo();
  }, t.changed = (U, Se = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && De.current.hint(), rn.changed(U, Se));
  };
  function xx(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const Se = { project: W, format: n, resolution: o, quality: a, print: c, scope: p, where: Ne, current: v, selected: x, pdfMode: M, pageSize: T, name: R };
    K(!0), zo(), J.current = Se, e.show({
      project: W,
      pageId: U.page.pageId,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ut, { id: "export-dialog", "data-state": L ? "open" : "closed", opened: L, onClose: zo, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    yx(U);
  }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: zo, children: "×" })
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
            disabled: O,
            variant: "light",
            onClick: () => {
              mp(U), s(Se), i(hi), d(!1), p === "set" && f("auto"), A(Oi), $(zi), Je();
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
      /* @__PURE__ */ l.jsx(dr, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Us, children: My.map((U) => /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: qs(n === U.id), onClick: () => mp(U.id), children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: u(U.detail) })
      ] }) }, U.id)) })
    ] }),
    L && h.status === "failed" && W ? /* @__PURE__ */ l.jsx(_E, { text: h.text, retry: () => {
      Je(), vt(W, { current: v, selected: x }, h.next);
    } }) : null,
    L && W && Vc.length > 1 ? /* @__PURE__ */ l.jsx(
      BE,
      {
        project: W,
        pages: ie?.pages ?? [],
        options: Vc,
        scope: Fn || Nt || Ne === "set" ? Ne : "this",
        selected: x,
        range: C,
        problem: Kt,
        note: gt,
        choiceStyle: qs,
        onKeyDown: Us,
        onScope: Pt,
        onToggle: Nr,
        onRange: Vs
      }
    ) : null,
    L && Ce ? /* @__PURE__ */ l.jsx(Xt, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(te, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: O, onClick: pt, children: u("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(dr, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Us, children: xE.map((U) => /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": M === U.id, withBorder: !0, p: "xs", style: qs(M === U.id), onClick: () => {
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
      /* @__PURE__ */ l.jsx(dr, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Us, children: jE.map((U) => {
        const Se = tn ? sd(tn, U.id) : null;
        return /* @__PURE__ */ l.jsx(Xt, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": T === U.id, withBorder: !0, p: "xs", style: qs(T === U.id), onClick: () => {
          Je(), $(U.id);
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: u(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: Se ? u("export.pageSizeMm", { width: Yt(Se.pageWidthMm), height: Yt(Se.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      Qr && Ye ? /* @__PURE__ */ l.jsx(
        p1,
        {
          layout: Qr,
          page: Ye,
          note: mt && Pe ? u("export.pagesMixed", { page: le(Pe[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(me, { id: "export-resolution-row", "aria-disabled": Ke, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": Ke, grow: !0, onKeyDown: Us, children: ad.map((U) => {
        const Se = Ye ? vi(Ye, bh(Pe?.length ? Pe : [Ye], U.longEdge)) : null;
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
    n === "jpeg" ? /* @__PURE__ */ l.jsx(fs, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      Je(), i(typeof U == "number" ? U : Number(U) || hi);
    } }) : null,
    n === "pdf" && nn ? /* @__PURE__ */ l.jsx(On, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (U) => {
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
          children: f1(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${Se}`
      )) })
    ] }) }) : null,
    F > 0 && !rn.current ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Fe("export.otherWarnings", F) }) : null,
    rn.on && W ? /* @__PURE__ */ l.jsx(t1, { review: rn, project: W, set: It, missing: wx, onShow: xx }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: bx }),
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
            "aria-disabled": Hc === null || rn.checking,
            "data-disabled": Hc === null && h.status !== "loading" || void 0,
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
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: zo, children: u("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": O,
            "aria-disabled": O || Oo,
            disabled: Oo && !(h.status === "loading" && h.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${O ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              O ? u("export.rendering") : u("export.confirm", { format: Ws(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function m1(e) {
  const t = d1("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(h1, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (r) => n.close?.(r),
    changed: (r, o) => n.changed?.(r, o)
  };
}
function kh(e, t, n) {
  const r = n * Math.PI / 180, o = Math.sin(r), s = Math.cos(r);
  return { x: e * s - t * o, y: e * o + t * s };
}
function Tf(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), r = Math.abs(Math.cos(t)), o = e.width * r + e.height * n, s = e.width * n + e.height * r, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - o / 2,
    y: i - s / 2,
    width: o,
    height: s
  };
}
function Sc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Tf), n = Math.min(...t.map((a) => a.x)), r = Math.min(...t.map((a) => a.y)), o = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: r, width: o - n, height: s - r };
}
function g1(e, t) {
  const n = e.width ?? 0, r = e.height ?? 0;
  if (!(n > 0) || !(r > 0)) return { width: 300, height: 200 };
  const o = Math.min(t.width / n, t.height / r, 1);
  return {
    width: Math.max(1, Math.round(n * o)),
    height: Math.max(1, Math.round(r * o))
  };
}
function Oy(e, t, n, r = !1) {
  const o = n.width / (r ? t.width : Math.max(1, t.width)), s = n.height / (r ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * o, i = n.y + (e.y + e.height / 2 - t.y) * s, c = r ? e.width * o : Math.max(1, e.width * o), d = r ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function ud(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function v1(e, t, n, r, o, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, r, o].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = kh(r, o, -t), p = i * d.x * (s.centre ? 2 : 1), f = c * d.y * (s.centre ? 2 : 1);
  if (p === 0 && f === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((T) => !Number.isFinite(T.width) || !Number.isFinite(T.height) || T.width <= 0 || T.height <= 0)) return null;
  const h = 1 + p / e.width, m = 1 + f / e.height;
  if (![h, m].every(Number.isFinite)) return null;
  const v = Math.max(...a.map((T) => Math.min(1, T.width) / T.width)), y = Math.max(...a.map((T) => Math.min(1, T.height) / T.height));
  let x, w;
  if (s.ratio) {
    const T = i && c ? Math.abs(h - 1) >= Math.abs(m - 1) ? h : m : i ? h : m;
    x = w = Math.max(T, v, y);
  } else
    x = i ? Math.max(h, v) : 1, w = c ? Math.max(m, y) : 1;
  for (let T = 0; T < 4; T += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), R = a.some((B) => B.height * w < Math.min(1, B.height));
    if (!$ && !R) break;
    s.ratio ? x = w = ud(x) : ($ && (x = ud(x)), R && (w = ud(w)));
  }
  if (x === 1 && w === 1) return { ...e };
  const C = e.width * x, j = e.height * w, k = kh(
    s.centre ? 0 : i * (C - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + k.x - C / 2,
    y: e.y + e.height / 2 + k.y - j / 2,
    width: C,
    height: j
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - C) / 2 : i > 0 ? e.x : e.x + e.width - C, E.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(E).every(Number.isFinite) || C <= 0 || j <= 0) return null;
  const M = E.width / e.width, A = E.height / e.height;
  return a.some((T) => {
    const $ = T.width * M, R = T.height * A;
    return !Number.isFinite($) || !Number.isFinite(R) || $ < Math.min(1, T.width) || R < Math.min(1, T.height);
  }) ? null : E;
}
function y1(e, t) {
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
function b1(e, t, n) {
  const r = (e.transform.rotation ?? 0) * Math.PI / 180, o = Math.cos(r), s = Math.sin(r), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, p = n.x - t.x, f = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const k = o * a * c - s * i * d, E = s * a * c + o * i * d, M = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, p + (M ? 0 : c) - k, f + (M ? 0 : d) - E];
    return A.every(Number.isFinite) ? A : null;
  }
  const h = n.width / t.width, m = n.height / t.height, v = o * o * h + s * s * m, y = o * s * (h - m), x = s * s * h + o * o * m, w = t.x + t.width / 2, C = t.y + t.height / 2, j = [v, y, y, x, n.x + n.width / 2 - v * w - y * C, n.y + n.height / 2 - y * w - x * C];
  return j.every(Number.isFinite) ? j : null;
}
class zy {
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
function w1(e, t, n, r) {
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
    const v = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, y = (x) => {
      const w = Math.min(c.right, Math.max(c.left, x.clientX)), C = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, w),
        top: Math.min(d.y, C),
        right: Math.max(d.x, w),
        bottom: Math.max(d.y, C)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !h && !v(x)) return;
      if (!i || !n()) return m();
      h || (h = document.createElement("div"), h.className = "selection-marquee", t.append(h));
      const w = y(x);
      h.style.left = `${100 * (w.left - c.left) / c.width}%`, h.style.top = `${100 * (w.top - c.top) / c.height}%`, h.style.width = `${100 * (w.right - w.left) / c.width}%`, h.style.height = `${100 * (w.bottom - w.top) / c.height}%`;
    }, f), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!h && !v(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && r([], !1);
        return;
      }
      if (!i) return;
      const w = y(x), C = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const k = j.getBoundingClientRect();
        return k.right >= w.left && k.left <= w.right && k.bottom >= w.top && k.top <= w.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      r(C, a.shiftKey);
    }, f), window.addEventListener("pointercancel", m, f), window.addEventListener("blur", m, f), window.addEventListener("wheel", m, { ...f, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...f, capture: !0 });
  }), () => o?.();
}
const fd = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function x1({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx(To, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          Mn,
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
function j1(e, t, n, r) {
  let o = 0;
  const s = () => {
    o = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const p = t.getBoundingClientRect(), f = n(), h = p.left + f.left, m = p.left + t.clientWidth - f.right, v = p.top + f.top, y = p.top + t.clientHeight - f.bottom, { width: x, height: w } = d.getBoundingClientRect(), C = c.top - w - 46, j = c.bottom + 14, k = C >= v ? C : j;
    if (c.right <= h || c.left >= m || c.bottom <= v || c.top >= y || x > m - h || k + w > y) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(h, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(E - p.left)}px`, e.style.top = `${Math.round(k - p.top)}px`;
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
      const p = c.filter((f) => f.kind === "item" && fd.includes(f.key));
      p.sort((f, h) => fd.indexOf(f.key) - fd.indexOf(h.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(x1, { commands: p, protectedLayer: d, presses: r })), a();
    }
  };
}
function S1(e, t, n) {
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
  }), p = (m, v, y) => {
    v.up = !0, y || requestAnimationFrame(() => {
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
    const y = e(m.target), x = r.get(v);
    y ? s(v) : o = null, x && x.button === y ? p(v, x, !1) : c(v);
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
      const y = f(m);
      y === "Enter" && s(y), y && !m.repeat && h(y, v);
    },
    click(m) {
      const v = e(m.target);
      if (!v) return;
      if (!m.isTrusted) {
        t(v)?.run();
        return;
      }
      const y = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = y === null && m.detail > 0 ? [...r].filter(([j, k]) => typeof j == "number" && k.button === v).at(-1)?.[0] : void 0, w = y ?? x ?? o;
      if (o = null, w === null) {
        t(v)?.run();
        return;
      }
      const C = r.get(w);
      if (C)
        try {
          C.button === v && C.command?.run();
        } finally {
          c(w);
        }
    },
    held: a,
    commands: () => [...r.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const k1 = 0.1, C1 = 8, E1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], N1 = 2048, P1 = 4096, T1 = 32;
function ul(e) {
  return Number.isFinite(e) ? Math.min(C1, Math.max(k1, e)) : 1;
}
function Fy(e, t, n = N1) {
  const r = Math.max(e.width, e.height), o = E1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = o.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(r) && r > 0 && r * a > n) {
    const i = o.filter((c) => r * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / r * 1e4) / 1e4);
  }
  return a;
}
function _y(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function By(e, t, n) {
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
function Vy(e, t, n, r = 0, o = P1) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, T1));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > o - 2 && (s = Math.fround(s * ((o - 2) / c))), !(s > 0)) return null;
  const d = (y, x, w) => {
    const C = Math.floor(w * s + 1e-9);
    if (C < 1) return null;
    const j = Math.min(C, Math.max(0, Math.floor(y * s + 1e-9))), k = Math.min(C, Math.max(0, Math.ceil((y + x) * s - 1e-9)));
    if (k <= j) return null;
    const E = Math.max(0, Math.floor((o - (k - j)) / 2)), M = Math.max(0, Math.min(Math.round(r), E));
    return { from: Math.max(0, j - M), to: Math.min(C, k + M) };
  }, p = d(t.x, t.width, e.width), f = d(t.y, t.height, e.height);
  if (!p || !f) return null;
  const h = (y, x, w) => {
    const C = y / s;
    let j = (x - y) / s;
    for (let k = 0; k < 8 && C + j > w; k += 1) j *= 1 - 2 ** -52;
    return C + j > w && (j = Math.max(0, w - C) * (1 - 2 ** -40)), { start: C, length: j };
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
function Hy(e, t, n, r = 0) {
  const o = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= o + r && e.y <= s + r && e.x + e.w >= a - r && e.y + e.h >= i - r;
}
function Rf(e, t) {
  const n = e.width >= e.height, r = n ? e.width : e.height, o = Math.max(1, Math.round(r * t)), s = o / r;
  return {
    width: n ? o : e.width * s,
    height: n ? e.height * s : o,
    scale: s
  };
}
function qy(e, t, n, r) {
  const o = Number.isFinite(r) && r > 0 ? r : 1, s = (d) => Math.floor(d * o + 1e-6) / o, a = (d, p, f, h) => {
    const m = Math.max(0, p - f - h), v = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), y = d + f;
    return { before: Math.max(0, s(y + v) - y), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function R1(e, t, n, r) {
  const o = (s, a, i, c, d) => {
    const p = s + c;
    return { min: Math.min(p, s + a - d - i), max: p };
  };
  return {
    left: o(e.left, e.width, t.width, n.left + r.left, n.right + r.right),
    top: o(e.top, e.height, t.height, n.top + r.top, n.bottom + r.bottom)
  };
}
function I1(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, r, o] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : r !== 16 ? r > 16 : o >= 1;
}
function M1(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((r, o) => e[o] !== r)) return null;
  const n = (r) => (e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Ch(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const A1 = "Aa Bb 0123", Vo = /* @__PURE__ */ new Map(), Ud = /* @__PURE__ */ new WeakMap(), Kd = /* @__PURE__ */ new WeakSet();
function L1(e) {
  let t = Vo.get(e);
  if (!t && (t = Bl(e).catch((n) => {
    throw Vo.delete(e), n;
  }), Vo.set(e, t), Vo.size > 64)) {
    const n = Vo.keys().next().value;
    n && Vo.delete(n);
  }
  return t;
}
function Gd(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = Ud.get(t);
    n && URL.revokeObjectURL(n), Ud.delete(t), Kd.add(t), t.removeAttribute("src");
  }
}
function $1(e, t, n) {
  const r = window.document.createElement("span");
  r.className = "font-specimen";
  const o = window.document.createElement("img");
  o.className = "font-specimen-image", o.dataset.fontSpecimen = "", o.alt = "", o.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, r.append(o, s), e.append(r), L1(t).then((a) => {
    if (!o.isConnected || Kd.has(o)) return;
    const i = URL.createObjectURL(a);
    Ud.set(o, i), o.src = i, s.hidden = !0;
  }).catch(() => {
    !o.isConnected || Kd.has(o) || (s.textContent = u(n), s.hidden = !1);
  });
}
function D1(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function Wy(e, t, n = A1) {
  $1(e, Td(t, n), "fonts.previewUnavailable");
}
function Uy(e, t) {
  return t.filter((n) => n.family === e).sort((n, r) => n.weight - r.weight);
}
let O1 = 0;
function z1({ host: e, value: t, disabled: n, label: r, onCommit: o }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = r, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(Ky, { host: e, actions: s, onCommit: o }) });
}
let F1 = 0;
function _1(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((r) => r.toLowerCase() === n) ?? null : null;
}
function B1({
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
      return t && Wy(i, t), () => Gd(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: o, "data-family": e, className: n ? "active" : void 0, "aria-selected": r, onMouseDown: s, children: /* @__PURE__ */ l.jsxs($e.Option, { value: e, active: n, selected: r, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${le(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function Ky({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [r, o] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, p] = g.useState(-1), f = g.useRef(null), h = g.useRef(""), m = g.useMemo(() => `font-selector-options-${++F1}`, []), v = uf({
    loop: !0,
    onDropdownClose: () => p(-1)
  }), y = e.store(), x = r.trim().toLowerCase(), w = x ? y.families.filter((T) => T.toLowerCase().includes(x)) : y.families, C = g.useCallback(() => {
    v.closeDropdown(), p(-1);
  }, [v]), j = g.useCallback((T) => {
    h.current = T, o(T), a(!1), C(), f.current?.blur(), t(T);
  }, [C, t]), k = g.useCallback(() => {
    C();
    const T = f.current?.value.trim() ?? "";
    if (!T || T.toLowerCase() === h.current.toLowerCase()) return;
    const $ = _1(T, e.store());
    if (!$) {
      a(!0);
      return;
    }
    h.current = $, o($), a(!1), t($);
  }, [C, e, t]), E = g.useCallback(() => {
    o(f.current?.value ?? ""), a(!1), p(-1), v.openDropdown();
  }, [v]), M = g.useCallback((T) => {
    f.current = T, T && (T.onfocus = () => Un.flushSync(() => E()), T.onblur = k, T.oninput = () => {
      Un.flushSync(() => {
        o(T.value), a(!1), p(-1), v.openDropdown();
      });
    }, T.onkeydown = ($) => Un.flushSync(() => A($)));
  }, [n, k, E, A]);
  n.setFamily = (T) => {
    h.current = T, o(T), a(!1);
  }, n.setDisabled = (T) => {
    c(T), T && C();
  };
  function A(T) {
    if (T.key === "ArrowDown" || T.key === "ArrowUp") {
      T.preventDefault(), v.dropdownOpened || v.openDropdown(), w.length && p(($) => {
        const R = T.key === "ArrowDown" ? 1 : -1;
        return ($ + R + w.length) % w.length;
      });
      return;
    }
    if (T.key === "Enter" && v.dropdownOpened && d >= 0) {
      const $ = w[d];
      $ && (T.preventDefault(), j($));
      return;
    }
    T.key === "Escape" && v.dropdownOpened && (T.preventDefault(), T.stopPropagation(), C());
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
        onDismiss: () => C(),
        children: [
          /* @__PURE__ */ l.jsx($e.Target, { withKeyboardNavigation: !1, withAriaAttributes: !1, children: /* @__PURE__ */ l.jsx(
            tt,
            {
              ref: M,
              value: r,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (T) => {
                o(T.currentTarget.value), a(!1), p(-1), v.openDropdown();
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
                  w.map((T, $) => {
                    const R = Uy(T, y.faces);
                    return /* @__PURE__ */ l.jsx(
                      B1,
                      {
                        id: `${m}-${$}`,
                        family: T,
                        face: D1(R),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(T);
                        }
                      },
                      T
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
function V1(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const r = {
    initialFamily: "",
    initialDisabled: !1
  }, o = Be(
    `font-selector-${++O1}`,
    n,
    /* @__PURE__ */ l.jsx(Ky, { host: e, onCommit: t, actions: r })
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
const Eh = "Aa Bb 0123";
function Ks(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Hr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Nh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Ho = /* @__PURE__ */ new Map();
function H1(e) {
  let t = Ho.get(e);
  if (!t && (t = Bl(e).catch((n) => {
    throw Ho.delete(e), n;
  }), Ho.set(e, t), Ho.size > 64)) {
    const n = Ho.keys().next().value;
    n && Ho.delete(n);
  }
  return t;
}
function Ph({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [r, o] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return o(""), a(!1), H1(e).then((d) => {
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
function q1({ host: e, controller: t }) {
  const [n, r] = g.useState([]), [o, s] = g.useState([]), [a, i] = g.useState(Eh), [c, d] = g.useState(Eh), [p, f] = g.useState([]), [h, m] = g.useState(null), [v, y] = g.useState(null), [x, w] = g.useState(!1), [C, j] = g.useState(""), [k, E] = g.useState(!1), [M, A] = g.useState(0), [T, $] = g.useState(null), R = Ae(), [B, z] = g.useState(!1), _ = g.useRef(n), D = g.useRef(null), q = g.useRef(null), F = g.useRef(void 0);
  _.current = n;
  const I = g.useCallback((X, ae) => {
    _.current = X, r(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await Ux();
    I([...X.families], [...X.faces]);
  }, [I]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => D.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const P = g.useRef(null), O = g.useCallback(() => (P.current ??= Bm().then((X) => (m(X), X)).catch((X) => {
    throw P.current = null, X;
  }), P.current), []);
  g.useEffect(() => {
    O().catch(() => m(null));
  }, [O]);
  const H = g.useCallback(async () => {
    try {
      const X = await O(), ae = X.packs.default ?? [], he = X.families.filter((Ce) => ae.includes(Ce.family)).reduce((Ce, ne) => Ce + ne.bytes, 0);
      j(ae.length ? u("fonts.defaultPackDescription", { names: Ks(ae), bytes: Nh(he) }) : u("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof ke ? u("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : u("fonts.packDescribeError")), E(!0);
    }
  }, [O]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, R]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return Kx().then((ae) => {
      X && y(ae);
    }).catch(() => {
      X && y({});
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
        const X = await kp("default");
        await N(), await L(), e.say(u("fonts.installedFamilies", { names: Ks(X.families) }));
      } finally {
        w(!1);
      }
    });
  }, [e, L, N]), W = x || h !== null && (h.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    Gx({
      description: C,
      error: k,
      disabled: W,
      installing: x,
      install: V
    });
  }, [C, k, W, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(u("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await kp(X), await N(), await L(), e.say(u("fonts.installedNamedPack", { pack: X }));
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
          const K = await Xx(Y);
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
      const ae = await Yx(X);
      f([Fe("fonts.removedFiles", ae.removed, { family: X })]), await N(), await L(), e.say(u("fonts.removedFromStore", { family: X }));
    });
  }, pe = (X) => {
    d(X), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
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
            /* @__PURE__ */ l.jsx(G, { id: "install-default-detail", component: "span", size: "xs", c: k ? "red" : void 0, children: C })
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
          Ph,
          {
            url: Td(Ce, a),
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
        value: T,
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
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: he.length ? u("fonts.namedPackDownload", { names: Ks(ae), bytes: Nh(Ce) }) : u("fonts.namedPackInstalled", { names: Ks(ae) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = o.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? o.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? Td(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        Ph,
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
function W1(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(q1, { host: e, controller: n })), n;
}
class U1 {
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
const Gy = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, Yy = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, Xy = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Jy = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, K1 = [
  { id: "square", label: "home.instagram", preset: Gy },
  { id: "slide", label: "home.slide", preset: Yy },
  { id: "a4", label: "home.a4", preset: Xy },
  { id: "poster", label: "home.poster", preset: Jy },
  { id: "custom", label: "home.custom", preset: null }
], Th = [
  Gy,
  Yy,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  Xy,
  Jy
];
function G1({
  host: e,
  controller: t
}) {
  const [n, r] = g.useState(!1), [o, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [p, f] = g.useState("#ffffff"), [h, m] = g.useState("1080x1080"), [v, y] = g.useState(!1);
  Ae(), g.useEffect(() => (t.current = (w = Th[0]) => {
    s(""), i(w?.width ?? 1080), d(w?.height ?? 1080), f("#ffffff"), m(w?.size ?? ""), r(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(w) {
    w.preventDefault();
    const C = o.trim(), j = Number(a), k = Number(c);
    if (!(!C || !Number.isFinite(j) || !Number.isFinite(k)) && !(j <= 0 || k <= 0 || v)) {
      y(!0);
      try {
        await e.create(C, j, k, p) && r(!1);
      } finally {
        y(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    ut,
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
          /* @__PURE__ */ l.jsx(dr, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Th.map((w) => /* @__PURE__ */ l.jsx(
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
            fs,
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
            fs,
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
            Ha,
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
function Y1(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(G1, { host: e, controller: n })), { open: (r) => n.current?.(r) };
}
const ha = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Rh = {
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
function If({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Rh, t) ? u(Rh[t]) : u("activity.changed");
}
function X1(e) {
  const t = If({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== Zy ? `${t}: ${e.label}` : t;
}
function J1({ actor: e }) {
  if (e.kind === "human" && e.detail === Zy) return u("steps.studio");
  const t = e.kind === "human" ? u("steps.person") : Mf(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const Zy = "reference UI";
function Mf(e) {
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
function Z1() {
  Ae();
  const e = Vm("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Fe("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, r) => /* @__PURE__ */ l.jsxs("li", { children: [
      ha(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, r)) })
  ] });
}
function Qy(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const Q1 = g.memo(function({ entry: t, workspace: n, dates: r, onAction: o }) {
  Ae();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Mf(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, p = t.layerName || t.layerId, f = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), h = p && u("activity.focus", { layer: p });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: If(t) }),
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
            leftSection: ha("crosshair"),
            onClick: () => {
              o?.(), Cp().focus(t);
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
              leftSection: ha("arrow-counter-clockwise"),
              onClick: () => {
                o?.(), Cp().undo(t);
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
function eb({ scope: e, onAction: t }) {
  Ae();
  const n = Vm(e), r = Hr(), o = g.useMemo(() => Qy(r), [r]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(Z1, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      ha("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      Q1,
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
function eN() {
  Ae();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ha("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ut,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(eb, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function tN({ controller: e }) {
  const [t, n] = g.useState(null), [r, o] = g.useState(!1);
  Ae();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), p = g.useCallback(() => {
    o(!1), n(null), a("");
  }, []), f = g.useCallback((m) => {
    m.preventDefault();
    const v = i.current;
    if (!v?.reportValidity()) return;
    const y = v.value.trim();
    if (!y) return;
    const x = t?.submit;
    p(), x?.(y);
  }, [p, t]), h = g.useCallback((m) => {
    n(m), a(""), o(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ut,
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
              /* @__PURE__ */ l.jsxs(An, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function nN() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(tN, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(r, o, s, a) {
      n({ titleKey: r, labelKey: o, confirmKey: s, submit: a });
    }
  };
}
let tb = null;
const Yd = /* @__PURE__ */ new Set();
function Xd(e) {
  tb = e;
  for (const t of Yd) t();
}
function rN(e) {
  return Yd.add(e), () => {
    Yd.delete(e);
  };
}
function nb() {
  return g.useSyncExternalStore(rN, () => tb);
}
function fl(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: le(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: le(Ep) });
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
      return u("layouts.noRoom", { count: le(e.count), limit: le(Ep) });
  }
}
const pd = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function oN({ guide: e, outside: t, name: n, edit: r, refused: o, after: s }) {
  const a = Mj(e.position), [i, c] = g.useState(a), [d, p] = g.useState(null), f = g.useRef(!1), h = (v, y) => {
    if (f.current) return;
    if (v === a) return p(null);
    const x = vg(v);
    if (x === e.position)
      return c(a), p(null);
    const w = x === null ? u("guides.notANumber") : r({ kind: "move", guide: e, position: x });
    if (w || x === null) {
      if (y) return p(w);
      c(a), p(null), w && o(w);
      return;
    }
    f.current = !0, y && s({ ...e, position: x });
  }, m = u("guides.position", { axis: pd(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: pd(e.axis) }),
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
      Mn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: pd(e.axis), position: le(e.position) }),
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
function sN({ edit: e }) {
  const [t, n] = g.useState("vertical"), [r, o] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = vg(r), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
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
function aN({ edit: e, refused: t, layout: n }) {
  Ae();
  const r = nb(), { rulers: o } = g.useSyncExternalStore(Hm, Co), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const h = a.current;
    if (!h || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in h ? m.find((x) => x.dataset.guide === h.row) : m[Math.min(h.index, m.length - 1)])?.querySelector("row" in h ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !r) return null;
  const { canvas: i } = r, c = La(i), d = /* @__PURE__ */ new Map(), p = [...c].sort((h, m) => h.axis === m.axis ? h.position - m.position : h.axis === "vertical" ? -1 : 1).map((h) => {
    const m = `${h.axis}:${h.position}`, v = d.get(m) ?? 0;
    return d.set(m, v + 1), { guide: h, name: `${m}:${v}` };
  }), f = qm(i);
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
        onClick: () => Vl("rulers"),
        children: u("view.rulers")
      }
    ),
    f ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(sN, { edit: e }, Hr()),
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
      oN,
      {
        name: m,
        guide: h,
        outside: !$a(i, h),
        edit: e,
        refused: t,
        after: (y) => {
          a.current = y ? { row: `${y.axis}:${y.position}:0` } : { index: v };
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
function iN(e, t, n, r) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(aN, { edit: t, refused: n, layout: r }));
}
const Ih = 1e3;
function lN(e) {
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
      m.ended !== null && f - m.ended <= Ih && (!h || m.ended >= h.ended) && (h = m);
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
          for (const [y, x] of t)
            (x.ended === null && f.isPrimary === !0 && x.pointerType === f.pointerType || x.ended !== null && h - x.ended > Ih) && t.delete(y);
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
          f.repeat || n.set(v, h);
          const y = n.get(v) ?? -1 / 0;
          return i(y, (f.key ?? f.code) === "Enter" && !f.ctrlKey && !f.metaKey), !(f.repeat && c(y));
        }
        case "keyup":
          return i(n.get(v) ?? -1 / 0), n.delete(v), !0;
        case "click": {
          if ((f.detail ?? 0) > 0) {
            const x = f.pointerId === void 0 ? p(h) : t.get(f.pointerId);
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
const cN = 250, Fi = lN({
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
    }), window.setTimeout(n, cN);
  }
});
let Mh = !1;
function rb() {
  if (!Mh) {
    Mh = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Fi.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function ob(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Fi.changed(), () => Fi.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Fi.changed(!0);
  }, [n]);
}
const sb = () => ({ "aria-label": u("common.close"), "data-once": "" }), dN = "guides-layout", uN = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, fN = 'dialog, [role="dialog"], [role="alertdialog"]', pl = (e) => e !== null && e.isConnected && e.closest(fN) !== null && !e.matches(":disabled");
function pN(e, t) {
  const n = () => {
    pl(document.activeElement) || e();
  }, r = () => {
    window.setTimeout(() => {
      o && n();
    }, 0);
  };
  let o = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    o && (i.target instanceof Element && pl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", r, !0), document.addEventListener("focusout", r, !0), () => {
    o = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", r, !0), document.removeEventListener("focusout", r, !0);
  };
}
function hN({ canvas: e, lines: t }) {
  const { width: n, height: r } = e, o = Au(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: r }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${r}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: r }),
    o && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: o.left, y: o.top, width: n - o.left - o.right, height: r - o.top - o.bottom }),
    La(e).filter((a) => $a(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function mN({ view: e, opening: t, closing: n, waits: r, apply: o, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => Jx(i), [i]), { key: d } = c, p = Au(i), [f, h] = g.useState("columns3"), [m, v] = g.useState("page"), [y, x] = g.useState(d), [w, C] = g.useState(null), j = g.useRef(null), k = g.useRef(null);
  ob(JSON.stringify([t, e.page, r, d]), n, `${f} ${m}`);
  const E = La(i), M = E.filter((D) => !$a(i, D)).length, { layout: A, result: T } = c.of(f, m), $ = qm(i), R = T instanceof Lu ? fl(T) : null, B = y !== d, z = (D) => (q) => {
    D(q), x(d), C(null);
  };
  a.current = () => {
    (k.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    pl(document.activeElement) || a.current();
  });
  const _ = (D, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": D, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(me, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (D) => {
    D.repeat && (D.key === "Enter" || D.key === " ") && D.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(sn.Group, { name: "layout-name", value: f, onChange: z(h), label: u("layouts.layout"), children: /* @__PURE__ */ l.jsx(An, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Np).map((D) => /* @__PURE__ */ l.jsx(sn, { value: D, label: u(uN[D]), "data-autofocus": D === f ? "" : void 0 }, D)) }) }),
    /* @__PURE__ */ l.jsx(sn.Group, { name: "layout-area", value: m, onChange: z(v), label: u("layouts.area"), children: /* @__PURE__ */ l.jsxs(An, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(sn, { value: "page", label: u("layouts.page") }),
      /* @__PURE__ */ l.jsx(sn, { value: "safe", label: u("layouts.safe"), disabled: !p, description: p ? void 0 : u("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(hN, { canvas: i, lines: A?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", u("layouts.pageSize"), u("layouts.size", { width: le(i.width), height: le(i.height) })),
      A && _("lines", u("layouts.newLines"), le(A.lines.length)),
      A && (Np[f].y > 1 ? _("cell", u("layouts.cell"), u("layouts.size", { width: le(A.cell.width), height: le(A.cell.height) })) : _("cell", u("layouts.column"), u("guides.readout", { position: le(A.cell.width) })))
    ] }),
    E.length > 0 && R === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Fe("layouts.replaces", E.length), M ? Fe("layouts.outside", M) : "", u("layouts.undo")].filter(Boolean).join(" ") }),
    r && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: u("layouts.waits") }),
    (B || w) && /* @__PURE__ */ l.jsx(G, { ref: k, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: w ? fl(w) : u("layouts.changed") }, `alert ${d}`),
    R && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: R }),
    /* @__PURE__ */ l.jsxs(An, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: u("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: R !== null, onClick: () => {
        const D = o({ kind: "layout", name: f, area: m, seen: d });
        D ? C(D) : s();
      }, children: u(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function gN({ host: e, controller: t }) {
  Ae();
  const n = nb(), [r, o] = g.useState(null), s = g.useRef(() => {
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
    const f = pN(() => s.current(), i);
    return () => {
      if (f(), pl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const h = document.getElementById(dN);
      c.current || h?.focus({ preventScroll: !0 }), (!h || document.activeElement !== h) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [p]), /* @__PURE__ */ l.jsx(
    ut,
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
      closeButtonProps: sb(),
      children: r && d && /* @__PURE__ */ l.jsx(mN, { opening: r.count, closing: a, view: d, waits: e.waits(r.target), apply: (f) => e.apply(f, r.target), close: i, focus: s }, r.count)
    }
  );
}
function vN(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return rb(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(gN, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function yN({ controller: e }) {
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
  }, ob(r && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", p = t?.text();
  return /* @__PURE__ */ l.jsx(
    ut,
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
      closeButtonProps: sb(),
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
            /* @__PURE__ */ l.jsxs(An, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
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
let ab = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !ab() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function bN() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(yN, { controller: t }));
  let n = 0, r = null;
  return t.closed = () => {
    r = null;
  }, rb(), ab = () => r ? (r = null, t.show?.(null, !0), !0) : !1, {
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
const Jd = "input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton]";
function ma(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const r of t) {
        const o = r.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (o) return o;
      }
  return null;
}
function Ah(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Lh(e, t) {
  const n = (o) => [
    o.tagName,
    o.getAttribute("aria-label"),
    o.getAttribute("type"),
    o.getAttribute("type") === "radio" ? o.getAttribute("value") : ""
  ].join(`
`), r = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((o) => n(o) === r);
}
function $h(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: r } = e, o = Lh(e, n).indexOf(e);
  return (s = n) => {
    const a = r ? document.getElementById(r) : null;
    return a && s.contains(a) ? a : Lh(e, s)[o] ?? null;
  };
}
class wN {
  control = null;
  constructor(t) {
    const n = (r) => ma(r, t()) !== null;
    document.addEventListener("focusin", (r) => {
      const { target: o } = r;
      o instanceof HTMLElement && (this.control && !o.matches(Jd) && n(o) || (this.control = o.matches(Jd) && (n(o) || !o.closest("[role=dialog]")) ? o : null));
    }, !0);
    for (const r of ["pointerdown", "click"]) window.addEventListener(r, (o) => {
      o.target instanceof Node && this.control?.contains(o.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (r) => {
      const { control: o } = this;
      if (!o || !["Tab", "Enter", "Escape"].includes(r.key)) return;
      const s = ma(o, t()) !== o;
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
function xN(e, t, n) {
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
const jN = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, ib = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function Dh(e) {
  return e === "qr" ? "data" : "csv";
}
function SN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [r, o] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, p] = g.useState("bar"), [f, h] = g.useState(""), [m, v] = g.useState(null), [y, x] = g.useState(""), [w, C] = g.useState(""), [j, k] = g.useState(null), [E, M] = g.useState(!1), A = g.useCallback(() => {
    o(!1), n(null), k(null), M(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : Dh(z.kind)), p("bar"), h(""), v(null), x(z.spec), C(""), k(null), M(!1), o(!0);
  };
  const T = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(y);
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
      _ = await T();
    } catch (D) {
      k(D instanceof Error ? D.message : String(D));
      return;
    }
    M(!0);
    try {
      await t.submit(_), A();
    } catch (D) {
      M(!1), k(D instanceof Error ? D.message : String(D));
    }
  }, R = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ut,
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
      children: /* @__PURE__ */ l.jsx("form", { onSubmit: (z) => {
        $(z);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        R ? null : /* @__PURE__ */ l.jsx(
          Ur,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(Dh(_)), k(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: u(jN[z]) }))
          }
        ),
        R ? null : /* @__PURE__ */ l.jsx(
          Ur,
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
            ic,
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
                onChange: (z) => p(z.currentTarget.value),
                data: Wm.map((z) => ({ value: z, label: u(ib[z]) }))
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
            onChange: (z) => C(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          mo,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: y,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(Ba, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(An, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: A, children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: E, children: u(R ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function kN() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(SN, { controller: t }));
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
let no, ps = { phase: "idle" };
const Zd = /* @__PURE__ */ new Set();
let _i = null;
const qn = {
  configure(e) {
    no = e;
  },
  subscribe(e) {
    return Zd.add(e), () => {
      Zd.delete(e);
    };
  },
  snapshot: () => ps,
  busy: () => ps.phase !== "idle",
  status(e) {
    Nn({ status: e });
  },
  cancel() {
    _i?.abort();
  }
};
function Nn(e) {
  ps = { ...ps, ...e };
  for (const t of Zd) t();
}
function lb(e) {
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
async function CN() {
  if (!qn.busy()) {
    Nn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Ti("check");
      no.status(e), Nn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Nn({ phase: "idle", error: lb(e) });
    }
  }
}
function cb(e, t, n) {
  const r = t.studio?.restart;
  return !!r && e.requestId === r.requestId && t.current === (r.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function EN(e) {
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
      if (cb(e, r, o)) return !0;
    } catch {
    }
  }
  return !1;
}
async function NN() {
  const e = ps.status;
  if (qn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (no.canSave && !no.canSave()) {
    Nn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((o) => o.toString(16).padStart(2, "0")).join(""), n = new AbortController(), r = no.failedWrites();
  _i = n, Nn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const o = await Zi(), s = { requestId: t, current: e.current, target: e.latest, workspace: o.workspace, executable: o.executable };
    if ((await Ti("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), _i = null, Nn({ phase: "saving" }), await no.save(s, r), Nn({ phase: "restarting" });
    try {
      await Ti("restart", t);
    } catch (i) {
      if (i instanceof ke) throw i;
    }
    if (Nn({ phase: "reconnecting" }), await EN(s)) {
      window.location.reload();
      return;
    }
    Nn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (o) {
    await Ti("cancel", t).catch(() => {
    }), no.discard();
    const s = n.signal.aborted;
    Nn({
      phase: "idle",
      error: s ? void 0 : ps.phase === "saving" ? "updates.saveFailed" : lb(o),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    _i = null;
  }
}
function PN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function TN({ controller: e }) {
  const { status: t, phase: n, error: r, note: o } = g.useSyncExternalStore(qn.subscribe, qn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = eS(), [d, p] = g.useState(!1), [f, h] = g.useState("settings-agents");
  Ae();
  const m = g.useRef(null), v = g.useRef(null), y = g.useRef(null);
  function x(j = "settings-agents", k) {
    h(j), k && (m.current && (m.current.checked = k.follow), v.current && (v.current.value = k.language)), p(!0);
  }
  function w() {
    qn.busy() || p(!1);
  }
  g.useLayoutEffect(() => {
    e.current = { open: x, close: w, isOpen: () => d };
  }), g.useLayoutEffect(() => {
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
  }, [d]), g.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function C(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && w();
  }
  return /* @__PURE__ */ l.jsx(ut, { ref: y, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: w, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: C, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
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
          /* @__PURE__ */ l.jsx(On, { id: "setting-follow", ref: m, defaultChecked: !0, label: u("agents.followChanges") }),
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
                  CN();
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
                  NN();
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
            a && /* @__PURE__ */ l.jsx(gg, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: r ? "alert" : "status", c: r ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : r ? u(r) : o ? u(o) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            On,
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
function RN() {
  const e = PN("settings-dialog-mount"), t = { current: null };
  return Be("settings", e, /* @__PURE__ */ l.jsx(TN, { controller: t })), {
    open: (n, r) => t.current?.open(n, r),
    close: () => t.current?.close(),
    isOpen: () => t.current?.isOpen() ?? !1
  };
}
const Go = ["margins", "bleed"], hl = [
  "width",
  "height",
  ...Go.flatMap((e) => Pn.map((t) => `${e}.${t}`))
], Qd = () => ({ texts: {} }), db = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function hs(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, r] = t.split(".");
  return Zx(e[n])[r];
}
function ms(e, t, n) {
  return e.texts[n]?.text ?? hs(t, n);
}
function ub(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function Oh(e, t, n, r, o) {
  const s = hs(t, n), a = { text: r, base: e.texts[n]?.base ?? s, ...o ? { bad: o } : {} };
  ub(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function eu(e, t, n, r) {
  const o = t.background ?? null;
  db(r ? null : n, o) ? delete e.background : e.background = { color: n, transparent: r, base: e.background ? e.background.base : o };
}
function fb(e, t) {
  for (const n of hl) {
    const r = e.texts[n];
    r && ub(r, hs(t, n)) && delete e.texts[n];
  }
  e.background && eu(e, t, e.background.color, e.background.transparent);
}
function hd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function ml(e) {
  return !!(e.texts.width || e.texts.height);
}
function IN(e, t, n) {
  const r = Pn.map((o) => `${n}.${o}`);
  return {
    changed: r.some((o) => e.texts[o]),
    allEmpty: r.every((o) => !e.texts[o]?.bad && ms(e, t, o).trim() === "")
  };
}
function MN(e, t, n) {
  const r = e.texts[n];
  if (n !== "width" && n !== "height" && !r?.bad && ms(e, t, n).trim() === "") {
    const a = IN(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!r) return null;
  const o = r.text.trim(), s = Number(o);
  return n === "width" || n === "height" ? r.bad || o === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : r.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function pb(e, t) {
  return t.reduce((n, r) => {
    const { op: o, anchor: s, ...a } = Af(r, n);
    return { ...n, ...a };
  }, e);
}
function AN(e, t) {
  const n = hl.filter((r) => {
    const o = e.texts[r];
    return o && o.base !== hs(t, r);
  });
  return e.background && !db(e.background.base, t.background ?? null) && n.push("background"), n;
}
function bi(e, t, n) {
  const r = Pn.filter((o) => !e.texts[`${n}.${o}`]?.bad).map((o) => ms(e, t, `${n}.${o}`).trim());
  return r.every((o) => o === r[0]);
}
function Af(e, t) {
  const n = (s) => {
    if (!Pn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(Pn.map((c) => [c, ms(e, t, `${s}.${c}`)])), i = Qx(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: r, height: o } = e.texts;
  return {
    op: "updateCanvas",
    ...r ? { width: Number(r.text) } : {},
    ...o ? { height: Number(o.text) } : {},
    ...ml(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function LN(e, t) {
  const n = Af(e, t);
  if (!("margins" in n) && !ml(e)) return null;
  const r = "margins" in n ? n.margins : t.margins;
  if (!r) return null;
  const o = n.width ?? t.width, s = n.height ?? t.height, a = (r.left ?? 0) + (r.right ?? 0), i = (r.top ?? 0) + (r.bottom ?? 0);
  return a >= o ? { axis: "width", total: a, size: o } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function $N(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function DN(e, t) {
  const n = e ? structuredClone(e) : Qd();
  return fb(n, t), n;
}
function zh(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ga = "assemblash-restart-v1";
function ON(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ga, t), sessionStorage.getItem(ga) !== t) throw new Error("could not save the view");
}
function zN() {
  const e = `${ga}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function hb() {
  try {
    sessionStorage.removeItem(ga);
  } catch {
  }
}
async function FN() {
  try {
    const e = sessionStorage.getItem(ga);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, r] = await Promise.all([Um(), Zi()]);
    if (!cb(t.identity, n, r)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let o = !1;
    for (const s of t.tabs) {
      s.canvas && !zh(s.canvas) && (delete s.canvas, o = !0);
      const a = s.pageCanvases?.filter(([, i]) => zh(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, o = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: o };
  } catch {
    return null;
  }
}
function _N(e, t) {
  const n = new Set(t), r = e.filter((a) => !n.has(a)), o = e.findIndex((a) => n.has(a)), s = o < 0 ? r.length : e.slice(0, o).filter((a) => !n.has(a)).length;
  return [...r.slice(0, s), ...t, ...r.slice(s)];
}
const gs = 64;
class BN {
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
    if (this.entries.length >= gs) throw new RangeError(`at most ${gs} tabs`);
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
function Lf(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const r = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || r.includes(s)) && (r.push(s), r.length === gs))
      break;
  const o = e.active;
  return {
    projects: r,
    active: typeof o == "string" && r.includes(o) ? o : r[0] ?? null
  };
}
function VN(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((r) => !n || r.toLocaleLowerCase().includes(n));
}
function HN(e, t, n = gs) {
  if (e.length === 0) return { kind: "empty" };
  const r = e.filter((o) => !t.includes(o));
  return t.length + r.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: r, order: _N(t, e) };
}
const md = {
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
function qN({ host: e, controller: t, boundary: n }) {
  const [r, o] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(u("projects.searchPlaceholder")), [p, f] = g.useState(!1), [h, m] = g.useState(-1), [v, y] = g.useState(t.pageSets), x = Ae(), w = g.useRef(null), C = g.useRef(!1), j = g.useRef(void 0), k = g.useRef(r);
  k.current = r, g.useEffect(() => (t.setProjects = (I) => {
    if (k.current = I, o(I), m(-1), !I.query) {
      const N = I.currentProject ? I.projects.find((P) => P.id === I.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (I.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (I) => {
    const N = k.current, P = { ...N, currentProject: I };
    k.current = P, o(P);
    const O = I ? N.projects.find((H) => H.id === I) : void 0;
    d(O?.name ?? O?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (I) => y(I), y(t.pageSets), t.focus = () => w.current?.focus(), t.setOpen = (I) => {
    f((N) => {
      const P = I ?? !N;
      return P && !N && (C.current = !0), P;
    }), I === !1 && m(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), g.useEffect(() => {
    e.openChanged?.(p), p && C.current && w.current?.focus(), C.current = !1;
  }, [p]), g.useEffect(() => {
    if (s) return;
    const I = r.currentProject ? r.projects.find((N) => N.id === r.currentProject) : void 0;
    d(I?.name ?? I?.id ?? (r.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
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
    k.current = N, o(N), d(I.name ?? I.id), i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openProject(I.id);
  }
  function A(I) {
    i.current = I, a(I), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(I.trim()), 150);
  }
  function T(I) {
    i.current = "", a(""), w.current && (w.current.value = ""), w.current?.blur(), E(!1), e.openPageSet(I);
  }
  const $ = VN(v, s), R = r.projects.length + $.length, B = (I) => I < r.projects.length ? `project-option-${I}` : `page-set-option-${I - r.projects.length}`;
  function z(I) {
    if (p || E(!0), R === 0) return;
    const N = I > 0 ? 0 : R - 1, P = h < 0 ? N : Math.max(0, Math.min(R - 1, h + I));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), D = r.unreadable.filter((I) => !_ || I.id.toLocaleLowerCase().includes(_)), q = r.projects.length === 0 && $.length === 0 && D.length === 0 ? r.query ? u("projects.noMatching") : u("projects.none") : "", F = p && h >= 0 && h < R ? B(h) : void 0;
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
          const P = h >= r.projects.length ? $[h - r.projects.length] : void 0;
          if (P) {
            I.preventDefault(), T(P);
            return;
          }
          const O = r.projects[h], H = N.trim().toLocaleLowerCase(), V = r.projects.find(
            (W) => W.id.toLocaleLowerCase() === H || (W.name ?? W.id).toLocaleLowerCase() === H
          ) ?? O;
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
          I && (C.current = !0), E(I);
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
          p && r.projects.map((I, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${N}`,
              className: `project-option${N === h ? " active" : ""}`,
              styles: md,
              type: "button",
              variant: "subtle",
              title: I.name ?? I.id,
              "data-project-id": I.id,
              role: "option",
              "aria-selected": I.id === r.currentProject,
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
          p && D.map((I) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: md,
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
              className: `project-option page-set-option${r.projects.length + N === h ? " active" : ""}`,
              styles: md,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: I }),
              "data-page-set": I,
              role: "option",
              "aria-selected": !1,
              onClick: () => T(I),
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
function WN(e, t) {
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
      qN,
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
function UN(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Fh(e) {
  return e.kind ?? "text";
}
const KN = 384;
function GN({ host: e, projectController: t }) {
  const [n, r] = g.useState([]), [o, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [p, f] = g.useState([]), [h, m] = g.useState(!1), [v, y] = g.useState(!1);
  Ae();
  const [x, w] = g.useState(null), C = g.useRef([]), j = g.useRef(h);
  j.current = h;
  const k = g.useRef(null), E = g.useRef(null), M = g.useRef(null);
  function A() {
    for (const N of C.current) URL.revokeObjectURL(N);
    C.current = [];
  }
  function T() {
    const N = {};
    for (const P of n) {
      const O = o.get(P.name);
      O && (N[P.name] = O);
    }
    return N;
  }
  function $(N, P) {
    s((O) => new Map(O).set(N, P));
  }
  async function R(N, P) {
    A(), f([]);
    const O = P.previews;
    if (O && O.length === P.variants.length) {
      f(P.variants.map((L, V) => ({ variant: L, url: O[V] ?? "" })));
      return;
    }
    const H = await Promise.all(P.variants.map(async (L) => {
      const V = URL.createObjectURL(await el(Qi(N, L.name), L));
      return C.current.push(V), { variant: L, url: V };
    }));
    f(H);
  }
  async function B(N) {
    await e.guard(u("templates.downloadButton"), async (P) => {
      const O = URL.createObjectURL(await el(Qi(P, N.name), N)), H = document.createElement("a");
      H.href = O, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(O), 1e3);
    });
  }
  async function z(N, P) {
    await e.guard(N, async (O) => {
      const H = await t0(O, P, 1, KN);
      await R(O, H), e.say(Fe("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), A(), f([]), !P) {
      r([]), j.current = !1, m(!1);
      return;
    }
    const O = await e0(P), H = O.isTemplate ? O.slots : [];
    r(H), j.current = H.length > 0, m(H.length > 0);
    const L = /* @__PURE__ */ new Map();
    for (const V of H)
      Fh(V) === "color" && L.set(V.name, "#000000");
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
      draft: () => ({ values: new Map(o), batch: [...a], variantName: c }),
      setOpen: y,
      isVisible: () => j.current
    };
  }), g.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  function D(N) {
    return N === null || N === e.project() ? !0 : (e.say(u("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const O = E.current;
    E.current = null, !(!P || !D(O)) && await e.guard(u("templates.loadValues"), async (H) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const W = await n0(H, await P.text());
        i(W), e.say(Fe("templates.loadedVariants", W.length, { file: P.name }));
        return;
      }
      const L = JSON.parse(await P.text());
      if (!Array.isArray(L)) throw new Error(u("templates.expectedArray"));
      const V = [];
      for (const W of L) {
        const Q = W;
        if (typeof Q.name != "string") throw new Error(u("templates.missingName"));
        const ee = {};
        for (const [ue, pe] of Object.entries(Q.values ?? {})) ee[ue] = String(pe);
        V.push({ name: Q.name, values: ee });
      }
      i(V), e.say(Fe("templates.loadedVariants", V.length, { file: P.name }));
    });
  }
  async function F(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const O = x;
    w(null);
    const H = E.current;
    E.current = null, !(!P || !O || !D(H)) && await e.guard(u("templates.importImage"), async (L) => {
      const V = await $u(L, null, P);
      $(O, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(u("templates.importedImage", { file: P.name, slot: O }));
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
          const P = Fh(N), O = o.get(N.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(me, { gap: 4, "data-slot": N.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(rs, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: o.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: u(I.length ? "templates.leaveAsIs" : "templates.noImages") }, ...I.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                w(N.name), E.current = e.project(), k.current?.click();
              }, children: u("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(tt, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: O, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(tt, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: O, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: k, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(u("templates.preview"), [{ name: "preview", values: T() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ l.jsx(tt, { id: "variant-name", label: u("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: N, values: T() }]), d(""), e.say(u("templates.addedToBatch", { name: N }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ l.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, P) => /* @__PURE__ */ l.jsx(Xt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([O, H]) => `${O}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i((O) => O.filter((H, L) => L !== P)), children: u("templates.removeButton") })
        ] }) }, `${P}-${N.name}`)) }),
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
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: p.map(({ variant: N, url: P }) => /* @__PURE__ */ l.jsxs(Xt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: u("templates.variantAlt", { name: N.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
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
function YN(e) {
  const t = UN("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(GN, { host: e, projectController: n })), {
    projectChanged: async (r) => {
      await n.current?.projectChanged(r);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (r) => n.current?.setOpen(r),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
let mb = () => !1;
function XN(e) {
  mb = e;
}
function gb() {
  return mb();
}
function _h(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const gd = "application/x-assemblash-tab";
function JN({ images: e, id: t, revision: n }) {
  const r = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && r.current)
      return e.watch(r.current, t, `${r0(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: r, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function ZN({ host: e, bind: t }) {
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
    const y = n[(v + n.length) % n.length];
    y && i.current?.querySelector(`[data-tab-id="${CSS.escape(y.id)}"]`)?.focus();
  }, f = (v, y, x) => {
    const w = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((w !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), w !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), a.current = x.id, e.move(x.id, y + w);
      return;
    }
    w !== 0 ? (v.preventDefault(), p(y + w)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), p(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
  }, h = (v, y) => {
    v.button === 1 && (v.preventDefault(), e.close(y));
  }, m = (v, y) => {
    const x = v.currentTarget.getBoundingClientRect();
    return v.clientX > x.left + x.width / 2 ? y + 1 : y;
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
      children: n.map((v, y) => {
        const x = v.group, w = !!x && !_h(n[y - 1], v), C = !!x && !_h(v, n[y + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", k = [v.name, j, v.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": v.active || void 0,
            "data-changed": v.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": w || void 0,
            "data-group-end": C || void 0,
            "data-drop": o === y ? "before" : o === y + 1 && y === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(gd, v.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(gd) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(m(E, y)));
            },
            onDrop: (E) => {
              const M = E.dataTransfer.getData(gd);
              if (s(null), !M) return;
              E.preventDefault();
              const A = n.findIndex(($) => $.id === M);
              let T = m(E, y);
              A >= 0 && A < T && (T -= 1), e.move(M, T);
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
                  tabIndex: v.active || !d && y === 0 ? 0 : -1,
                  title: k,
                  onClick: () => e.activate(v.id),
                  onAuxClick: (E) => h(E, v.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => f(E, y, v),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(JN, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Ul,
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
function QN(e, t) {
  let n = [], r = null;
  const o = (s) => {
    r = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(ZN, { host: e, bind: o })), {
    setTabs(s) {
      n = s, r?.(s);
    }
  };
}
const eP = 3;
class tP {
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
    if (!o.moved && Math.hypot(t - this.start.x, n - this.start.y) <= eP) return;
    const s = this.stage.page(o.axis);
    if (!s) return this.cancel();
    o.moved = !0, o.pointer = { x: t, y: n }, o.position = this.stage.overRuler(o.axis, t, n) ? null : o0(o.axis === "vertical" ? t : n, s.from, s.scale, s.size), r && (this.saidRemoval = o.position === null, this.stage.draw(o));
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
const Bh = 6, nP = 3, Yn = 1e-6, ta = { guide: 0, margin: 1, page: 2, layer: 3 };
function vb(e, t, n, r, o) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    o.push(Tf({ x: a.x + n, y: a.y + r, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && vb(s.children ?? [], t, n + a.x, r + a.y, o);
  }
  return o;
}
function Vh(e) {
  const t = [];
  for (const n of e.filter(({ at: r }) => Number.isFinite(r)).sort((r, o) => r.at - o.at || r.rank - o.rank)) {
    const r = t[t.length - 1];
    !r || n.at - r.at > Yn ? t.push(n) : n.rank < r.rank && (t[t.length - 1] = n);
  }
  return t;
}
function Hh(e, t) {
  const n = t.map(({ start: a }) => a), r = t.map(({ start: a, size: i }) => a + i), o = (a) => ({ at: a, rank: ta.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: Vh([...e, ...n.map(o), ...r.map(o)]),
    centres: Vh([...e, ...t.map(({ start: a, size: i }) => o(a + i / 2))]),
    starts: s(n),
    ends: s(r)
  };
}
function yb({ canvas: e, layers: t, moving: n, guides: r, margins: o, view: s }) {
  const { width: a, height: i } = e, c = (w) => [0, w / 2, w].map((C) => ({ at: C, rank: ta.page })), d = c(a), p = c(i);
  if (r)
    for (const w of La(e))
      $a(e, w) && (w.axis === "vertical" ? d : p).push({ at: w.position, rank: ta.guide });
  const f = o ? Au(e) : null;
  if (f) {
    for (const w of [f.left, a - f.right]) d.push({ at: w, rank: ta.margin });
    for (const w of [f.top, i - f.bottom]) p.push({ at: w, rank: ta.margin });
  }
  const h = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), y = Math.min(i, s ? s.y + s.height : i), x = vb(t, n, 0, 0, []).filter((w) => !s || w.x < m && w.x + w.width > h && w.y < y && w.y + w.height > v);
  return {
    x: Hh(d, x.map((w) => ({ start: w.x, size: w.width }))),
    y: Hh(p, x.map((w) => ({ start: w.y, size: w.height })))
  };
}
function gl(e, t, n) {
  let r = 0, o = e.length;
  for (; r < o; ) {
    const s = r + o >> 1;
    n(e[s]) < t ? r = s + 1 : o = s;
  }
  return r;
}
const qh = (e) => e;
function bb(e, t) {
  let n = null;
  for (const [r, { value: o, lines: s }] of e.entries()) {
    const a = gl(s, o, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - o);
      c > t || (!n || c < n.distance - Yn || c <= n.distance + Yn && i.rank < n.rank) && (n = { edge: r, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function tu(e, t) {
  const n = e[gl(e, t - Yn, (r) => r.at)];
  return n && n.at <= t + Yn ? n.at : void 0;
}
function rP(e, { axis: t, at: n }) {
  const { edges: r, centres: o } = t === "vertical" ? e.x : e.y;
  return tu(r, n) !== void 0 || tu(o, n) !== void 0;
}
function Wh(e, t, n, r, o) {
  const s = [0, t / 2, t], a = [r.edges, r.centres, r.edges], i = bb(s.map((f, h) => ({ value: e + f + n, lines: a[h] })), o);
  if (i) {
    const f = i.at - (e + s[i.edge]), h = s.flatMap((m, v) => tu(a[v], e + m + f) ?? []);
    return { delta: f, at: [...new Set(h)] };
  }
  const c = e + n, d = r.ends[gl(r.ends, c + o + Yn, qh) - 1], p = r.starts[gl(r.starts, c + t - o - Yn, qh)];
  if (d !== void 0 && p !== void 0 && p - d >= t) {
    const f = d + (p - d - t) / 2;
    if (Math.abs(f - c) <= o) return { delta: f - e, at: [d, p] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const nu = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function oP(e, t, n, r, o) {
  if (!r) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = Wh(e.x, e.width, t, r.x, o), a = Wh(e.y, e.height, n, r.y, o);
  return { dx: s.delta, dy: a.delta, marks: nu(s.at, a.at) };
}
function sP(e, t, n, r, { ratio: o, centre: s }, a, i) {
  const c = (h, m, v, y, x) => {
    if (v === 0 || m <= 0) return null;
    const w = v > 0 ? h + m : h, C = v > 0 ? h : h + m, j = bb((s ? [w + y, C - y] : [w + y]).map((M) => ({ value: M, lines: x.edges })), i);
    if (!j) return null;
    const k = j.edge === 0 ? j.at - w : C - j.at, E = 1 + v * k * (s ? 2 : 1) / m;
    return E * m < Math.min(1, m) ? null : { delta: k, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (o && d.x && d.y && e.width > 0 && e.height > 0) {
    const h = s ? 2 : 1, m = 1 + d.x * n * h / e.width, v = 1 + d.y * r * h / e.height, y = Math.abs(m - 1) >= Math.abs(v - 1) ? m : v, x = (k, E, M) => k * (M - 1) * E / h, w = c(e.x, e.width, d.x, x(d.x, e.width, y), a.x), C = c(e.y, e.height, d.y, x(d.y, e.height, y), a.y), j = w && (!C || w.distance <= C.distance + Yn) ? w : C;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: nu(j === w ? [j.at] : [], j === w ? [] : [j.at])
    } : { dx: n, dy: r, marks: [] };
  }
  const p = c(e.x, e.width, d.x, n, a.x), f = c(e.y, e.height, d.y, r, a.y);
  return { dx: p?.delta ?? n, dy: f?.delta ?? r, marks: nu(p ? [p.at] : [], f ? [f.at] : []) };
}
function aP(e, t) {
  return t.filter(({ axis: n, at: r }) => {
    const [o, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(o - r) <= Yn || Math.abs(o + s - r) <= Yn;
  });
}
const ru = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function iP(e) {
  return e.map((t) => ({
    item: t,
    text: ru(t.label),
    extra: ru(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function Uh(e, t) {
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
function lP(e, t, n = 60) {
  const r = ru(t.trim()).split(/\s+/).filter(Boolean);
  if (!r.length) return e.slice(0, n).map((s) => s.item);
  const o = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of r)
      if (c += Math.min(Uh(a, d), 4 + Uh(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && o.push({ item: s, rank: c });
  }
  return o.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function cP(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function dP() {
  return /* @__PURE__ */ l.jsxs(me, { gap: "sm", id: "shortcut-list", children: [
    Km.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: r, scope: o }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        cP(o),
        " ",
        /* @__PURE__ */ l.jsx(oa, { size: "sm", children: Pp(r) })
      ] }, r)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(oa, { size: "sm", children: [
        Pp("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function uP({ commands: e, choose: t }) {
  const [n, r] = g.useState(""), [o, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => iP(e), [e]), c = g.useMemo(() => lP(i, n), [i, n]);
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
          d.hint && /* @__PURE__ */ l.jsx(oa, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(oa, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ l.jsx(oa, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function fP(e) {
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
      ut,
      {
        opened: o !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(o === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: o === "shortcuts" ? /* @__PURE__ */ l.jsx(dP, {}) : o && /* @__PURE__ */ l.jsx(uP, { commands: o, choose: (i) => {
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
function va(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function pP(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Du(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function hP({ layer: e, offset: t, source: n }) {
  const r = g.useRef(null), o = g.useRef(n);
  o.current = n;
  const s = n && s0(e) ? a0(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? Tp(s) : null);
  return g.useEffect(() => {
    if (!r.current || typeof IntersectionObserver > "u") return;
    const p = new IntersectionObserver((f) => i(f.some((h) => h.isIntersecting)));
    return p.observe(r.current), () => p.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const p = Tp(s);
    if (p) {
      d(p);
      return;
    }
    if (!a) return;
    const f = n.project;
    return i0(f, s, () => {
      const h = o.current;
      return h && h.project === f ? l0(e, h, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(oe, { ref: r, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    zr(pP(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function wi({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: zr(e) });
}
function mP({ layer: e, finish: t }) {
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
      defaultValue: va(e),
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
function gP({ layer: e, depth: t, parent: n, offset: r, inheritedGuard: o, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: p, expanded: f, hasChildren: h, toggleExpanded: m }) {
  const [v, y] = g.useState(!1), [x, w] = g.useState(!1), C = g.useRef(null);
  g.useEffect(() => () => {
    C.current && clearTimeout(C.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), k = !o && da(e), E = o || !!tl(e), M = !o && !e.protected && !e.readOnly, A = ($, R) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, R);
  }, T = () => {
    C.current && clearTimeout(C.current.timer);
  };
  return /* @__PURE__ */ l.jsx(
    oe,
    {
      ...i,
      className: `${i.className} layer${j ? " selected" : ""}${E ? " guarded" : ""}${e.visible === !1 ? " hidden-layer" : ""}${v ? " dragging" : ""}${x ? " drop-target" : ""}`,
      "data-id": e.id,
      "data-type": e.type,
      "data-parent": n ?? "",
      style: { ...i.style, "--layer-depth": t },
      draggable: k,
      onClick: ($) => {
        if (C.current?.fired) {
          C.current = null;
          return;
        }
        i.onClick($), a.select(e.id, $.shiftKey || $.ctrlKey || $.metaKey);
      },
      onContextMenu: ($) => {
        $.preventDefault(), A($.clientX, $.clientY);
      },
      onPointerDown: ($) => {
        if ($.pointerType !== "touch" || !a.contextMenu) return;
        T();
        const R = $.clientX, B = $.clientY;
        C.current = { x: R, y: B, fired: !1, timer: setTimeout(() => {
          C.current && (C.current.fired = !0), A(R, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        C.current && Math.hypot($.clientX - C.current.x, $.clientY - C.current.y) > 8 && T();
      },
      onPointerUp: T,
      onPointerCancel: T,
      onDragStart: ($) => {
        $.dataTransfer.setData("text/plain", e.id), y(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        y(!1), w(!1), a.dragEnds?.();
      },
      onDragOver: ($) => {
        $.preventDefault(), w(!0);
      },
      onDragLeave: () => w(!1),
      onDrop: ($) => {
        $.preventDefault(), w(!1);
        const R = $.dataTransfer.getData("text/plain");
        if (!R || R === e.id || !s.document) return;
        const B = Oe(Te(s.document)), z = n ? B.find((q) => q.layer.id === n)?.layer : null, D = (z?.type === "group" ? z.children ?? [] : Te(s.document)).filter((q) => q.id !== R).findIndex((q) => q.id === e.id) + 1;
        a.reorder(R, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: D } : { at: "root", index: D });
      },
      children: /* @__PURE__ */ l.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        h ? /* @__PURE__ */ l.jsx(
          Mn,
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
        /* @__PURE__ */ l.jsx(hP, { layer: e, offset: r, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(mP, { layer: e, finish: ($) => {
          p(), $ !== null && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: tl(e) ?? u("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), k && d();
            },
            children: va(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
          Mn,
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
        ) : e.protected ? /* @__PURE__ */ l.jsx(wi, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(wi, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(wi, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: k ? /* @__PURE__ */ l.jsx(
          Mn,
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
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(wi, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function vP({ snapshot: e, commands: t }) {
  Ae();
  const [n, r] = g.useState(null), [o, s] = g.useState({}), a = e.document ? Te(e.document) : [], i = g.useMemo(() => {
    const f = e.query.trim().toLowerCase(), h = (y) => va(y).toLowerCase().includes(f) || y.type === "group" && (y.children ?? []).some(h), m = (y, x) => {
      const w = y.transform;
      return x && !w.rotation && !w.flipHorizontal && !w.flipVertical ? { x: x.x + w.x, y: x.y + w.y } : null;
    }, v = (y, x, w, C) => [...y].reverse().filter((j) => !f || h(j)).map((j) => ({
      value: j.id,
      label: va(j),
      layer: j,
      parent: x,
      guarded: w,
      offset: C,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, w || !da(j), m(j, C)) } : {}
    }));
    return v(e.document ? Te(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const f = /* @__PURE__ */ new Map(), h = (m) => {
      for (const v of m)
        f.set(v.value, v), v.children && h(v.children);
    };
    return h(i), f;
  }, [i]), d = g.useMemo(() => Object.fromEntries([...c.keys()].map((f) => [f, o[f] ?? !0])), [c, o]), p = ky({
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
    xc,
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
        if (m && (f.key === "F2" && (f.preventDefault(), f.stopPropagation(), !m.guarded && da(m.layer) && (t.renameStarts?.(m.value), r(m.value))), (f.key === "Enter" || f.key === " ") && (f.preventDefault(), f.stopPropagation(), t.select(m.value, f.shiftKey || f.ctrlKey || f.metaKey)), f.key === "F10" && f.shiftKey)) {
          f.preventDefault(), f.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const v = (h.classList.contains("layer") ? h : h.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: f, level: h, elementProps: m, expanded: v, hasChildren: y }) => {
        const { layer: x, parent: w, guarded: C, offset: j } = f;
        return /* @__PURE__ */ l.jsx(
          gP,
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
              t.renameStarts?.(x.id), r(x.id);
            },
            finishRename: () => r(null),
            expanded: v,
            hasChildren: y,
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
function yP({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, r = t.find((i) => i.position === n), o = Hr(), s = g.useMemo(() => Qy(o), [o]), a = new Map(e.document ? Oe(Te(e.document)).map(({ layer: i }) => [i.id, va(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === r, p = i.recordedAt ? new Date(i.recordedAt) : null, f = If({ kind: i.kind, operation: i.operation?.op }), h = i.outcome, m = [.../* @__PURE__ */ new Set([...h?.created ?? [], ...h?.changed ?? [], ...h?.removed ?? []])], v = m.length === 1 ? a.get(m[0]) : null, y = v ? `${f} · ${v}` : f, x = i.actor.detail === "reference UI" ? null : i.actor.detail, w = [Mf(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        oe,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(G, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: y, children: f }),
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
function bP({ snapshot: e, commands: t }) {
  Ae();
  const [n, r] = g.useState(e.dock ?? "properties");
  g.useEffect(() => {
    e.dock && r(e.dock);
  }, [e.dock]);
  const o = e.document ? Oe(Te(e.document)) : [], s = o.filter((f) => e.selectedIds.includes(f.layer.id)), a = s.length > 0 && s.every((f) => {
    if (!da(f.layer)) return !1;
    let h = f.parent;
    for (; h; ) {
      const m = o.find((v) => v.layer.id === h);
      if (!m || !da(m.layer)) return !1;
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
              disabled: Kh(e.document),
              placeholder: u(Kh(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (f) => t.setQuery(f.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(vP, { snapshot: e, commands: t }),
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
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(yP, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(eb, { scope: "project" }) })
      ]
    }
  );
}
function Kh(e) {
  return !e || Te(e).length === 0;
}
function wP(e, t, n) {
  let r = (a) => {
  };
  function o() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (r = (c) => i({ ...c }), () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(bP, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(o, {}));
  return { setSnapshot: (a) => r(a), destroy: s };
}
function wb(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function xP(e) {
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    const s = wb(o);
    s && t.add(s);
  }, r = (o) => {
    if (typeof o == "string" && n(o), o && typeof o == "object" && "stops" in o && Array.isArray(o.stops))
      for (const s of o.stops) n(s?.color);
  };
  r(e.canvas.background);
  for (const { layer: o } of Oe(Te(e))) {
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
function jP(e, t) {
  const n = wb(t);
  return n ? [n, ...e.filter((r) => r !== n)].slice(0, 8) : e;
}
let ou = [], vl = null, xb = null;
function jb(e) {
  vl !== e && (vl = e, xb = null);
}
function SP({ choose: e }) {
  const t = xb ??= vl ? xP(vl) : [];
  return /* @__PURE__ */ l.jsx(Zn.Autosize, { mah: 144, children: [["recent", ou], ["document", t]].map(([n, r]) => r.length > 0 && /* @__PURE__ */ l.jsxs(me, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: r.map((o) => /* @__PURE__ */ l.jsx(
      Po,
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
let Sb = null;
function Gh(e) {
  Sb = e;
}
let kb = null;
function Yh(e) {
  kb = e;
}
const or = /* @__PURE__ */ new Map(), Bi = /* @__PURE__ */ new Set();
function kP() {
  or.clear(), Bi.clear();
}
function CP(e, t) {
  try {
    return Cb(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function EP(e, t) {
  const n = or.get(e);
  return n?.sent && (Yo(t) !== n.from || CP(n.json, t)) && or.delete(e), or.get(e) ?? null;
}
const Xh = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Yo(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function yl(e) {
  return Array.isArray(e) ? `[${e.map(yl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${yl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Cb(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (r) => {
      const o = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(r);
      return o ? `${o[1].toLowerCase()}${(o[2] ?? "ff").toLowerCase()}` : r;
    };
    return n(e) === n(t);
  }
  return yl(e) === yl(t);
}
function Eb({ id: e, label: t, value: n, className: r, compact: o = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const p = typeof n == "string" ? n : "#000000", [f] = g.useState(() => c ? null : EP(e, n)), [h, m] = g.useState(!f && !(Bi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, y] = g.useState(i ?? p), [x, w] = g.useState(f?.json ?? Yo(n)), [C, j] = g.useState(i !== void 0 || f !== null), [k, E] = g.useState(f && !f.sent && f.from !== Yo(n) ? u("paint.jsonOlder") : ""), [M, A] = g.useState(o && kb === e), [T, $] = g.useState(!1), [R, B] = g.useState(Sb !== `${e}-solid`), z = g.useRef(!1), _ = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(h === "solid" && !Xh.test(v.trim()) ? v : void 0);
  }, [h, v]);
  function D(N) {
    let P = N.trim();
    if (!Xh.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), E(""), z.current && (z.current = !1, ou = jP(ou, P), a(P));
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
    const P = N;
    j(!1);
    const O = or.get(e);
    O && Object.assign(O, { sent: !0, from: Yo(n) }), a(P);
  }
  const F = /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": C || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Ur,
      {
        "aria-label": t,
        value: h,
        onChange: (N) => {
          N === "solid" && or.delete(e), N === "json" ? Bi.add(e) : Bi.delete(e), m(N);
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
          Ha,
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
              gb() && (z.current = !0);
            },
            onChange: (N) => {
              z.current = !0, y(N);
            },
            onChangeEnd: (N) => {
              _.current || D(N);
            },
            onKeyDown: (N) => {
              _.current = N.key !== "Enter", N.key === "Enter" && !N.nativeEvent.isComposing && D(N.currentTarget.value);
            },
            onPaste: () => {
              _.current = !0;
            },
            onBlur: (N) => D(N.currentTarget.value),
            "aria-label": t,
            "data-paint-solid": e,
            rightSection: /* @__PURE__ */ l.jsx(
              Mn,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": T,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => $(!T),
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
      T && !s && /* @__PURE__ */ l.jsx(SP, { choose: (N) => {
        z.current = !0, y(N), D(N), $(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        mo,
        {
          id: `${e}-json`,
          classNames: { input: r ? `${r} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (N) => {
            w(N.currentTarget.value);
            const P = N.currentTarget.value, O = P !== Yo(n);
            j(O), O && !c ? or.set(e, { json: P, from: or.get(e)?.from ?? Yo(n), sent: !1 }) : or.delete(e);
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
  if (!o) return F;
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
          Mn,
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
            "data-unapplied-paint": C || void 0,
            onClick: () => A((N) => !N),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: I })
          }
        ) }),
        /* @__PURE__ */ l.jsx(cn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let NP = 0;
function Nb(e, t) {
  return Be(`paint-${++NP}`, e, /* @__PURE__ */ l.jsx(Eb, { ...t }));
}
let Pb = 0;
function kc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Tb(e) {
  const t = e.runs.every(au) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Pb, raw: structuredClone(n), legacy: !t || !au(n) })), error: "", pending: !1 };
}
function su(e = "") {
  return { key: ++Pb, raw: { text: e } };
}
function Vi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function au(e) {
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
  return !(n != null && !PP(n));
}
function PP(e) {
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
function TP(e, t, n) {
  const r = structuredClone(e);
  return n === void 0 ? delete r[t] : r[t] = structuredClone(n), r;
}
function Xo(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function vd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Jh(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (!Xo(r) || typeof r.offset != "number" || !Number.isFinite(r.offset)) continue;
    const o = r.offset;
    t.has(o) && n.add(o), t.set(o, r);
  }
  for (const r of n) t.delete(r);
  return t;
}
function RP(e, t) {
  if (!Xo(e) || !Xo(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", r = {
    ...vd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const o = Jh(e.stops), s = Jh(t.stops);
    r.stops = t.stops.map((a) => {
      if (!Xo(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = o.get(a.offset);
      return { ...i ? vd(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && Xo(e.center)) {
    const o = vd(e.center, ["x", "y"]);
    Xo(t.center) ? r.center = { ...o, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(o).length && (r.center = { ...o, x: 0.5, y: 0.5 });
  }
  return r;
}
function iu(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function IP(e) {
  if (!iu(e)) return null;
  const t = e.rows.map((r) => structuredClone(r.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Vi) && t.every(au)) {
    const r = t.map((o) => o.text).join("");
    r !== e.capture.text && Object.assign(n, { text: r });
  }
  return n;
}
const yd = /* @__PURE__ */ new Set();
function MP(e) {
  Ae();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const v = () => t((y) => y + 1);
    return yd.add(v), v(), () => {
      yd.delete(v);
    };
  }, []);
  const n = g.useRef(null), r = kc(e.capture), o = e.drafts.get(r), s = e.disabled || !!o?.pending || !!o?.reconcile, a = () => {
    for (const v of yd) v();
  }, i = (v, y = !1) => requestAnimationFrame(() => {
    const x = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((C) => C.dataset.runsIdentity === r), w = document.activeElement;
    y && w && w !== document.body && !x?.contains(w) || x?.querySelector(v)?.focus();
  }), c = (v) => {
    e.drafts.set(r, v), a();
  }, d = () => {
    c(Tb(e.capture)), i("#runs-add");
  }, p = (v, y, x) => {
    if (!o || s) return;
    const w = o.rows[v];
    Vi(w) && (w.raw = TP(w.raw, y, x), o.error = "", c(o));
  };
  async function f() {
    if (!o || s || !iu(o)) return;
    o.pending = !0, o.error = "", c(o);
    const v = await e.submit(o);
    o.pending = !1, v.status === "applied" ? e.drafts.delete(r) : (o.error = v.error, o.reconcile = v.status === "committed" || v.status === "unknown"), a(), i(v.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function h() {
    if (!o || o.pending) return;
    o.pending = !0, c(o);
    const v = await e.reload();
    v ? (o.pending = !1, o.error = v, c(o), i("#runs-error", !0)) : i("textarea[data-run-text], #runs-add", !0);
  }
  function m(v, y, x, w, C) {
    const j = v[x], k = j != null, E = `run-${o.rows[y].key}-${x}`, M = `${u("runs.row", { number: y + 1 })}: ${u(w)}`;
    return /* @__PURE__ */ l.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        rs,
        {
          "aria-label": `${M}: ${u("runs.mode")}`,
          label: u(w),
          size: "xs",
          value: k ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (A) => p(y, x, A === "inherit" ? void 0 : C)
        }
      ),
      x === "fontFamily" ? /* @__PURE__ */ l.jsx(z1, { host: e.fonts, label: M, value: String(k ? j : C), disabled: s || !k, onCommit: (A) => p(y, x, A) }) : x === "fontStyle" ? /* @__PURE__ */ l.jsx(
        rs,
        {
          id: E,
          "aria-label": M,
          size: "xs",
          value: String(k ? j : C),
          disabled: s || !k,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (A) => p(y, x, A)
        }
      ) : /* @__PURE__ */ l.jsx(
        tt,
        {
          id: E,
          "aria-label": M,
          size: "xs",
          type: "number",
          value: String(k ? j : C),
          disabled: s || !k,
          onChange: (A) => {
            const T = A.currentTarget.value;
            p(y, x, T === "" ? "" : Number(T));
          }
        }
      )
    ] }, x);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": r, onKeyDown: (v) => v.stopPropagation(), children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("runs.help") }),
    o ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      o.capture.version !== e.capture.version && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ l.jsx(At, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(At.Tbody, { children: o.rows.map((v, y) => /* @__PURE__ */ l.jsx(At.Tr, { "data-run-row": v.key, children: /* @__PURE__ */ l.jsx(At.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: u("runs.row", { number: y + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([x, w]) => /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(w)}: ${y + 1}`,
                "data-run-move": x,
                disabled: s || y + x < 0 || y + x >= o.rows.length,
                onClick: () => {
                  [o.rows[y], o.rows[y + x]] = [o.rows[y + x], o.rows[y]], c(o), i(`[data-run-row="${v.key}"] textarea`);
                },
                children: u(w)
              },
              x
            )),
            /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${y + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  o.rows.splice(y, 1), c(o), i(o.rows.length ? `[data-run-row="${o.rows[Math.min(y, o.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Vi(v) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            mo,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${y + 1}`,
              label: u("runs.text"),
              value: v.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (x) => p(y, "text", x.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(dr, { cols: 2, spacing: "xs", children: [
            m(v.raw, y, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            m(v.raw, y, "fontSize", "properties.fontSize", e.layer.fontSize),
            m(v.raw, y, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            m(v.raw, y, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            m(v.raw, y, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            rs,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${y + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(v.raw, "color") ? v.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (x) => p(y, "color", x === "inherit" ? void 0 : x === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(v.raw, "color") && v.raw.color !== null && /* @__PURE__ */ l.jsx(
            Eb,
            {
              id: `run-${v.key}-paint`,
              label: `${u("properties.colour")}: ${y + 1}`,
              value: v.raw.color,
              disabled: s,
              onCommit: (x) => p(y, "color", RP(o.rows[y].raw.color, x))
            },
            `${v.key}-${typeof v.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(mo, { "aria-label": `${u("runs.raw")}: ${y + 1}`, value: JSON.stringify(v.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, v.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const v = su(o.rows.length === 0 && o.capture.runs.length === 0 ? o.capture.text : "");
          o.rows.push(v), c(o), i(`[data-run-row="${v.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !o.rows.length, onClick: () => {
          o.rows = [], c(o), i("#runs-add");
        }, children: u("runs.clear") }),
        o.rows.some((v) => !Vi(v)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const v = su(o.capture.text);
          o.rows = [v], c(o), i(`[data-run-row="${v.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      o.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: o.error }),
      (o.error || o.capture.version !== e.capture.version) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", disabled: o.pending, onClick: () => {
        h();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", disabled: s || !iu(o), loading: o.pending, onClick: () => {
          f();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: o.pending, onClick: () => {
          e.drafts.delete(r), a(), i("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: d, children: u("runs.edit") })
  ] }) });
}
let AP = 0;
function LP(e, t) {
  return Be(`text-runs-${++AP}`, e, /* @__PURE__ */ l.jsx(MP, { ...t }));
}
function $P({ assets: e, value: t, disabled: n = !1, onChange: r, onUpload: o }) {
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
        ic,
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
let DP = 0;
function OP(e, t) {
  return Be(
    `canvas-image-${++DP}`,
    e,
    /* @__PURE__ */ l.jsx($P, { ...t })
  );
}
const zP = [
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
function FP({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    sn.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (r) => n(r),
      children: /* @__PURE__ */ l.jsx(dr, { cols: 3, className: "canvas-size-anchor-grid", children: zP.map((r) => /* @__PURE__ */ l.jsx(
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
function _P(e, t, n, r) {
  let o = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, p] = g.useState(n);
    return g.useEffect(() => (o = (f, h) => {
      c(f), p(h);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(FP, { value: i, disabled: d, onChange: r });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => o(i, c), destroy: a };
}
function BP(e, t, n, r) {
  const o = r.altKey ? 0.1 : r.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * o;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function VP(e, t, n, r, o) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (h) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !h || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : o(n.value));
  }, p = () => d(!1), f = (h) => {
    if (h.pointerId !== e.pointerId) return;
    const m = h.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(BP(a, m, r, h));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", f, c), t.addEventListener("pointerup", (h) => {
    h.pointerId === e.pointerId && (f(h), d(!0));
  }, c), t.addEventListener("lostpointercapture", p, c), t.addEventListener("pointercancel", p, c), window.addEventListener("blur", p, c), window.addEventListener("keydown", (h) => {
    h.key === "Escape" && (h.preventDefault(), h.stopImmediatePropagation(), p());
  }, { ...c, capture: !0 }), p;
}
const os = (e) => typeof e == "function" ? e() : e;
function HP(e) {
  Ae();
  const t = os(e.label), n = e.title === void 0 ? void 0 : os(e.title), r = g.useRef(!1), o = () => {
    gb() && (r.current = !0);
  }, s = g.useRef(null), a = g.useRef(null);
  g.useEffect(() => () => a.current?.(), []);
  const i = g.useRef(e.value), c = (m) => {
    r.current = !1, i.current = m, e.onCommit(m);
  }, d = (m) => {
    r.current && c(m);
  }, p = (m) => {
    m.key !== "Escape" || !r.current || m.nativeEvent.isComposing || m.currentTarget.closest("form, .slot-row") || (r.current = !1, m.currentTarget.value = i.current);
  }, f = (m) => {
    r.current = !0, m.nativeEvent.type === "change" && d(m.currentTarget.value);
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
        data: e.options.map((m) => ({ value: m.value, label: os(m.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (m) => c(m.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      mo,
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
        onBlur: (m) => d(m.currentTarget.value),
        onKeyDown: (m) => {
          p(m), !(m.key !== "Enter" || !(m.ctrlKey || m.metaKey)) && (m.preventDefault(), d(m.currentTarget.value));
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
        !s.current || !e.scrub || (a.current?.(), a.current = VP(m.nativeEvent, m.currentTarget, s.current, e.scrub, c));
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
      onBlur: (m) => d(m.currentTarget.value),
      onKeyDown: (m) => {
        p(m), m.key === "Enter" && (m.preventDefault(), d(m.currentTarget.value));
      }
    }
  );
}
function qP(e) {
  Ae();
  const t = os(e.label), n = e.title === void 0 ? void 0 : os(e.title), r = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(To, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: r }) : r;
}
let $f = 0;
function WP(e) {
  Ae();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    On,
    {
      id: e.id,
      label: os(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (r) => {
        n(r.currentTarget.checked), e.onChange(r.currentTarget.checked);
      }
    }
  );
}
function aa(e, t) {
  return Be(`inspector-checkbox-${++$f}`, e, /* @__PURE__ */ l.jsx(WP, { ...t }));
}
function Jt(e, t) {
  return Be(`inspector-field-${++$f}`, e, /* @__PURE__ */ l.jsx(HP, { ...t }));
}
function xt(e, t) {
  return Be(`inspector-button-${++$f}`, e, /* @__PURE__ */ l.jsx(qP, { ...t }));
}
const Zh = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Qh({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Zh[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Zh.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function UP(e) {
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
          /* @__PURE__ */ l.jsx(dr, { cols: 3, spacing: 4, children: (e.kind === "blend" ? Gm : sa).map((o) => {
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(Qh, { blend: o }) : /* @__PURE__ */ l.jsx(Qh, { effect: o }),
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
let KP = 0;
function Rb(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++KP}`, n, /* @__PURE__ */ l.jsx(UP, { ...t }));
}
function GP({ state: e, onClose: t }) {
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
      children: /* @__PURE__ */ l.jsx(me, { gap: 4, children: e.items.map((r, o) => r.kind === "separator" ? /* @__PURE__ */ l.jsx(ac, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ l.jsx(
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
function YP(e) {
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
    }), []), /* @__PURE__ */ l.jsx(GP, { state: a, onClose: () => r({ ...n, open: !1 }) });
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
const Ir = 200, Ib = "assemblash-home-v1";
function XP() {
  try {
    const e = JSON.parse(localStorage.getItem(Ib) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function Df(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class JP {
  state = {
    visible: !1,
    ...XP(),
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
    const n = t?.projects.some((r) => Rd(r) === null);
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
        localStorage.setItem(Ib, JSON.stringify({ sort: n, templatesOnly: r }));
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
      const d = c ? t : await Hl(o.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: r.signal
      });
      if (r.signal.aborted) return;
      const p = Df(d), f = d.projects.length > i;
      if (p === this.key && f === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = p;
      const h = d.projects.length > 0 ? d.projects.some((m) => Rd(m) === null) : this.state.legacy;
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
class Mb {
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
        const r = nl(t.source, n.signal).then((o) => {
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
function ZP(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function QP({ host: e, first: t }) {
  Ae();
  const { agents: n, update: r, fontCount: o, defaultPack: s } = c0(), a = (i) => i === null ? u("home.unavailable") : le(i);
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
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: ZP(r) })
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
function eT({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: K1.map(({ id: t, preset: n, label: r }) => /* @__PURE__ */ l.jsxs(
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
const tT = g.memo(function({ project: t, host: n, thumbnails: r, date: o, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: p, version: f, documentId: h } = t, m = t.name || a, v = p == null ? null : new Date(p), y = s && m !== a ? `${m} (${a})` : m, x = g.useRef(null), [w, C] = g.useState(!1), [j, k] = g.useState(!1);
  g.useEffect(() => {
    w && k(!0);
  }, [w]);
  const [E, M] = g.useState(!1), A = u("home.actions", { name: y }), T = Rd(t);
  g.useLayoutEffect(() => {
    if (x.current && T) return r.watch(x.current, a, T);
  }, [r, T, a, h, f, p, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), R = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    Mn,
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
      onClick: w ? void 0 : () => C(!0),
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
      onPointerEnter: (D) => M(D.pointerType === "mouse"),
      onPointerLeave: () => M(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Gn, { type: "button", className: "home-open", title: y, "aria-label": u("home.open", { name: y }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            ct("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: y }),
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
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(Mn.Group, { "aria-label": A, children: [
          ["open", "folder-open", u("projects.openLabel"), B],
          ["duplicate", "copy", u("home.duplicate"), $],
          ["export", "export", u("export.openButton"), R],
          ["delete", "trash", u("common.delete"), z]
        ].map(([D, q, F, I]) => /* @__PURE__ */ l.jsx(
          Mn,
          {
            "data-home-quick": D,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: I,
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
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: w ? /* @__PURE__ */ l.jsxs(tr, { position: "bottom-end", shadow: "md", opened: j, onChange: k, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(tr.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(tr.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "open", leftSection: ct("folder-open"), onClick: B, children: u("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "duplicate", leftSection: ct("copy"), onClick: $, children: u("home.duplicate") }),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "rename", leftSection: ct("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "export", leftSection: ct("export"), onClick: R, children: u("export.openButton") }),
            /* @__PURE__ */ l.jsx(tr.Divider, {}),
            /* @__PURE__ */ l.jsx(tr.Item, { "data-home-action": "delete", leftSection: ct("trash"), color: "red", onClick: z, children: u("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function nT({ model: e, host: t, thumbnails: n, root: r }) {
  Ae();
  const o = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: p, loading: f, error: h, legacy: m } = o, v = g.useRef(!0), y = Hr(), x = g.useMemo(() => new Intl.DateTimeFormat(
    y === "pseudo" ? "en" : y,
    { dateStyle: "medium", timeStyle: "short" }
  ), [y]), w = g.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const T = A.name || A.id;
      E.has(T) && M.add(T), E.add(T);
    }
    return M;
  }, [d]);
  if (g.useLayoutEffect(() => {
    if (!s) return;
    v.current || (r.scrollTop = e.scrollTop), v.current = !1;
    const E = () => {
      e.scrollTop = r.scrollTop;
    };
    return r.addEventListener("scroll", E), () => r.removeEventListener("scroll", E);
  }, [s, e, r, a, i, c]), !s) return null;
  const C = d !== null && !d.projects.length && !d.unreadable.length && !h && !f, j = C && !a.trim() && !c, k = !!a.trim() || c;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": j || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: j ? u("home.welcome") : u("home.title") }),
        j && /* @__PURE__ */ l.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(eN, {}),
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
    /* @__PURE__ */ l.jsx(eT, { host: t }),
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
              Wr,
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
        f && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        h && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: u("home.failed", { reason: h }) }),
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: u("home.retry") })
        ] }),
        C && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          ct(k ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: k ? u("home.noResults") : u("home.empty") }),
          k && /* @__PURE__ */ l.jsx(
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
            tT,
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
      /* @__PURE__ */ l.jsx(QP, { host: t, first: j })
    ] })
  ] });
}
function rT(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(nT, { ...e }));
}
function em(e, t, n) {
  let r = -1, o = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (r < 0 && (r = s.index), o = s.index);
  }
  return r < 0 ? null : { first: r, last: o };
}
function oT(e, t) {
  if (!e.length) return null;
  const n = t.y, r = t.y + t.height, o = em(e, n, r), s = (f) => {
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
  const i = e.length - 1, c = e.findIndex((f) => f.y >= r), d = o ? { first: Math.max(0, o.first - 1), last: Math.min(i, o.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, p = em(e, n - t.height, r + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, p.first), last: Math.max(d.last, p.last) }
  };
}
function Ab(e, t, n) {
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
function sT(e) {
  const { view: t, window: n, density: r } = e, o = e.zoom * r, s = t.y + t.height / 2, a = ({ slot: p }) => Math.max(0, p.y - s, s - p.y - p.height), i = (p, f) => f !== null && p.index >= f.first && p.index <= f.last, c = [...e.pages].sort((p, f) => a(p) - a(f) || p.slot.index - f.slot.index), d = [[], [], [], []];
  for (const p of c) {
    const { slot: f, shown: h } = p, m = i(f, n.visible);
    if (!m && !i(f, n.near)) continue;
    const v = Fy(p, o), y = { pageId: p.pageId, scale: v, region: null, idle: !m && !e.moving }, x = h.current && h.scale !== null;
    if (e.moving) {
      h.scale === null && d[m ? 0 : 3].push(y);
      continue;
    }
    if (!m) {
      (!x || h.scale !== v) && d[3].push(y);
      continue;
    }
    if (x || d[0].push(y), e.regions && _y(v, o)) {
      const w = Ab(p, f, t), C = w && Vy(p, w, o, Math.round(e.margin * r));
      w && C && !h.sharp(C, w) && d[1].push({ pageId: p.pageId, scale: C.scale, region: C, idle: !1 });
    }
    x && h.scale !== v && d[h.scale < v ? 1 : 2].push(y);
  }
  return d.flat();
}
const aT = 2;
class iT {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= aT) break;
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
const ya = [500, 1e3, 2e3, 4e3, 8e3], lT = 100;
class cT {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, r, o) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: r + (ya[s - 1] ?? 0), final: o });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= lT) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > ya.length ? null : n.at : 0;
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
const dT = 64 * 1024 * 1024;
class uT {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? dT, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const fT = 132, pT = 96;
function xi(e, t, n, r) {
  const o = document.createElement("button");
  o.type = "button", o.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), o.append(s), r && o.append(r), o.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), o;
}
function Gs(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function ji(e, t, n, r, o) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, r !== void 0 && (e.style.width = `${r}px`), o !== void 0 && (e.style.height = `${o}px`);
}
class Tn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new iT({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = xi("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new uT();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new cT();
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
    Gs(this.add, this.host.text("addTitle", 0));
    const o = this.host.text("add", 0);
    this.add.lastChild.textContent !== o && (this.add.lastChild.textContent = o);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    ji(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, r, o) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = Tn.key(t, i.pageId);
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
    const o = oT(r, t.rect);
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
      d && !c.inView && this.retries.seen(Tn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, o);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, r) {
    const o = Tn.key(t, n), s = this.store.best(o, r), a = this.store.content(o);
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
    return t.name === null || t.slot.width >= fT;
  }
  mount(t, n) {
    const { pageId: r } = t, o = () => this.mounted.get(r)?.slot.index ?? t.index, s = n.stack.slots.length, a = r === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = xi("page-duplicate", "ph-copy", () => this.host.duplicate(r)), p = xi("page-add-after", "ph-plus", () => this.host.addAt(o() + 1));
    c.append(d, p);
    const f = t.index < s - 1 ? xi("page-insert", "ph-plus", () => this.host.addAt(o() + 1)) : null;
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
      t.name.textContent !== a && (t.name.textContent = a), ji(t.name, n.x, o);
    }
    this.hasActions(t) || t.actions.remove(), Gs(t.duplicate, this.host.text("duplicate", s)), Gs(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${o}px`, t.actions.style.right = `${r.width - n.x - n.width}px`, t.insert && (Gs(t.insert, this.host.text("insert", s)), ji(t.insert, r.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Gs(t.ghost, this.host.text("show", s)), ji(t.ghost, n.x, n.y, n.width, n.height));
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
      const h = Tn.key(o, p.pageId);
      this.showStored(p, h, n);
      const m = this.store.content(h), v = (y) => y !== null && y.content === m;
      s.push({
        pageId: p.pageId,
        width: f.width,
        height: f.height,
        slot: p.slot,
        shown: {
          scale: p.base?.scale ?? null,
          current: v(p.base),
          sharp: (y, x) => v(p.region) && Math.abs(p.region.scale - y.scale) <= y.scale * 1e-9 && Hy(p.region.region, x, f, 0.5 / y.scale)
        }
      }), p.region && !n.moving && !Ab(f, p.slot, n.rect) && this.dropRegion(p);
    }
    const i = sT({
      pages: s,
      window: r,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: pT
    }), c = [], d = Date.now();
    for (const p of i) {
      const f = a.get(p.pageId), h = Tn.key(o, p.pageId), m = this.store.content(h);
      if (m === null) continue;
      const { region: v, scale: y } = p, x = [h, m, y, ...v ? [v.x, v.y, v.w, v.h] : []].join(`
`), w = this.retries.next(x);
      if (w !== null) {
        if (w > d) {
          this.lookAgain(w);
          continue;
        }
        c.push({
          key: x,
          idle: p.idle,
          run: async (C) => {
            let j;
            try {
              j = await this.host.fetch(o, f, y, v, C);
            } catch (E) {
              if (C.aborted) return;
              const M = this.retries.failed(x, h, Date.now(), this.host.refused(E));
              M !== null && this.lookAgain(M);
              return;
            }
            if (C.aborted) return;
            const k = this.store.answered(h, m, j.revision);
            j.revision !== null && k !== null && k !== this.store.content(h) && this.host.outdated(o), k !== null && (v ? await this.showRegion(p.pageId, h, k, v, j.blob, C) : this.store.put(h, k, y, j.blob) !== null && this.arrived(p.pageId, h));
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
    r?.ghost && this.viewNow && this.layoutNow && n === Tn.key(this.layoutNow.project, t) && this.showStored(r, n, this.viewNow);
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
const hT = {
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
}, mT = {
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
function gT({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const r = `section-${e}`, [o, s] = g.useState(() => {
    const c = Zs(r);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = hT[e], i = a ? u(a) : e;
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
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${mT[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let vT = 0;
function yT(e, t, n) {
  const r = document.createElement("div");
  r.className = "dock-section-host", e.append(r);
  const o = document.createElement("div");
  o.className = "dock-section-body";
  const s = `inspector-section-${++vT}`, a = Be(
    s,
    r,
    /* @__PURE__ */ l.jsx(gT, { title: t, initiallyOpen: n, bodyElement: o })
  );
  return {
    body: o,
    destroy() {
      a(), r.remove();
    }
  };
}
const bT = Ol().catch((e) => ({ error: e })), wT = Ym().catch(() => null), xT = d0();
function Of(e) {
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
let b = Of(null);
function zf(e) {
  return {
    state: Of(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new BN(), Et = new U1();
XN(() => Et.writing);
const vs = /* @__PURE__ */ new Map(), ur = [];
let lu = 0;
Et.onSettled = (e) => {
  !e.ok && !e.superseded && lu++, ur.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), ur.length > 50 && ur.shift(), Ob();
};
function cu(e, t) {
  v0(e, t);
}
let du = !1, ba = !1, Lb = 0, $b = 0;
function Db() {
  ba = !0, $b = Lb;
}
let Si = null;
Et.onActiveChange = (e, t) => {
  e && !du && (ba = !1, t || (Si = Id() === "error" ? Md() : null)), du = e, !t && (e ? (ba || u0("info"), cu("ph-circle-notch", "save.working")) : Id() !== "error" && (Si !== null && Md() === Si && ve(""), Si = null, cu("ph-check-circle", "save.allChangesSaved")));
};
function jT() {
  for (let e = ur.length - 1; e >= 0; e--) {
    const t = ur[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  Ob();
}
const ST = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = ur;
function Ob() {
  if (!ST) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = ur[ur.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Et.size}, records ${ur.length}` : "no interactions yet";
}
const Ff = "#3366cc";
function kT(e) {
  return typeof e == "string" ? e : null;
}
const zb = "#111111", Fb = 2, CT = ["rect", "ellipse"];
function ET(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function tm(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function nm(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, r = n.x, o = n.y, s = n.width, a = n.height;
    if (typeof r == "number" && typeof o == "number" && typeof s == "number" && typeof a == "number")
      return { x: r, y: o, width: s, height: a };
  }
  return null;
}
function NT(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let on = null, _f = 0, Lt = null, ao = [], Ln = null, wa = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function rm(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const jt = RN(), io = fP(Z("command-palette-root"));
let xa = "", In = null, ys = "layers", qo = null;
const PT = wP(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: xa,
  history: In,
  dock: ys
}, {
  setQuery(e) {
    xa = e, Wt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Wt(), ht(), it(), window.matchMedia("(max-width: 720px)").matches && qf()?.type !== "text" && Qn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && Oe(Te(b.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && Oe(Te(b.document)).find((n) => n.layer.id === e)?.layer;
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
    const e = b.document;
    qo = e && br("drag", Oe(Te(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    qo && yn.delete(qo), qo = null;
  },
  reorder(e, t, n) {
    const r = qo;
    if (qo = null, !r) return;
    yn.delete(r);
    const o = { ...r, ids: [e, t], seen: new Map([e, t].map((a) => [a, r.seen.get(a) ?? ""])), checked: null }, s = n.at === "root" ? { at: "root", index: n.index } : { at: "in", parent: n.parent, index: n.index };
    wr(o, () => {
      be("reorder layer", { op: "reorder", id: e, to: s });
    });
  },
  presses: {
    down: (e) => bs.down(e),
    click: (e) => bs.click(e)
  },
  undo() {
    S.undo.click();
  },
  redo() {
    S.redo.click();
  },
  showDock(e) {
    Jr(e);
  },
  contextMenu(e, t, n) {
    ht(), it(), Ra(t, n);
  }
});
function _b() {
  return S.canvas.dataset.view !== "moving" && S.canvas.dataset.view !== "loading" && !b.drag && !Lt && !b.editingText && !S.overlay.querySelector(".selection-marquee");
}
q0(_b);
W0(() => Et.active);
const Zt = YP(Z("context-menu-root")), S = {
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
}, bs = S1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  fR,
  () => {
    Tc(), Wt();
  }
), bl = j1(Z("selection-tools-root"), S.stageViewport, zs, bs);
f0(
  S.statusChromeRoot,
  (e) => {
    Yb(e);
  },
  (e) => {
    Xm(Kb, e), tg(null);
  }
);
p0(Z("agents-indicator-root"));
const Xr = WN({
  openProject: (e) => $l(e),
  search: () => {
    He("search", async () => {
      await _c(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    fn(), He("open page set", () => AR(e), "read");
  },
  openChanged: (e) => {
    const t = S.projectMenu.parentElement, n = S.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), S.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && S.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
S.projectAdd.addEventListener("click", () => Xr.setOpen());
S.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !S.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), Xr.setOpen(!1), S.projectAdd.focus());
});
S.projectMenu.addEventListener("focusout", (e) => {
  if (!S.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || S.projectMenu.contains(t) || S.projectAdd.contains(t) || Xr.setOpen(!1);
});
const TT = nN(), ar = bN(), Bb = kN(), Bf = vN({
  target() {
    if (ar.isOpen()) return null;
    const e = lt();
    return e && { target: e, page: ow(e) };
  },
  apply: Kf,
  waits(e) {
    wt?.form.isConnected && wt.keep();
    const t = de.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: S.canvas
});
function Ka(e, t, n, r) {
  TT.request(e, t, n, r);
}
function ve(e, t = "info") {
  h0(e, t);
}
const Lr = { families: [], faces: [] };
let Hi = null;
const Pr = /* @__PURE__ */ new Map();
let om = "";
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
        const a = s instanceof Aa;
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
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ue(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function at(e) {
  const t = st.get(e.project);
  return t ? I0(t, e.document) : Gr(e.project) === e.document ? e.document : null;
}
function Vb(e) {
  if (b.project !== e) throw new ke("editNotSent", "edit not sent", null);
}
function RT(e) {
  if (Vb(e.project), b.document && Ue(e)) return b.document;
  throw new ke("editNotSentPage", "edit not sent", null);
}
function go(e, t, n = lt(), r) {
  return n ? Qa(e, Cs(n, []), t, { done: r }) : Promise.resolve(!1);
}
const IT = {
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
  const t = jc(e);
  if (t) return t;
  const n = IT[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function Hb(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function qt(e, t) {
  Db(), cu("ph-warning-circle", "save.needsAttention"), ve(qb(t), "error");
}
class Vf extends Error {
}
function qb(e) {
  return e instanceof Vf ? e.message : e instanceof ke ? $s(e) : e instanceof lp ? u("fonts.noneInstalled") : e instanceof Lu ? fl(e) : e instanceof Aa ? Hb(e) : u("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const vr = YN({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: Io,
  refresh: () => Rt()
}), $n = new JP(), ia = new Mb(S.canvasEmpty), ws = W1({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: He,
  refresh: () => Rt(),
  fontsChanged: (e) => {
    y0(e.families.length);
    const t = JSON.stringify(e);
    Hi !== null && Hi !== t && (ia.invalidate(), uo.invalidate()), Hi = t, Lr.families = [...e.families], Lr.faces = [...e.faces], it();
  }
}, Z("fonts-mantine-mount")), MT = ws.reload().catch(() => {
  Hi = "";
}), Wn = m1({
  project: () => b.project,
  document: () => b.document,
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
  show: eI
}), Wb = Y1({
  create: async (e, t, n, r) => {
    let o = !1;
    return await He("create", async () => {
      dp() && (await x0(e, t, n, r, e), o = !0, await lx(e) && ve(u("projects.created", { id: e })));
    }), o;
  }
}), uu = wE({ say: ve });
rT({
  root: S.canvasEmpty,
  model: $n,
  thumbnails: ia,
  host: {
    create: (e) => Wb.open(e),
    open: $l,
    duplicate: up,
    rename: dx,
    remove: ux,
    export: (e) => {
      He("export project", async () => {
        await oi(e), de.active?.id === e && b.project === e && b.document && Wn.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => So(), "read");
    },
    agents: () => {
      uu.open();
    },
    copyConfig: () => {
      uu.copyConfig();
    }
  }
});
S.agents.addEventListener("click", () => {
  jt.isOpen() && jt.close();
}, { capture: !0 });
const Ub = "assemblash-follow-v1";
function ja() {
  return Qm(Ub) !== "off";
}
function AT(e = "settings-agents") {
  S.settingFollow.checked = ja();
  const t = Hr(), n = t === "pseudo" ? "en" : t;
  S.settingLanguage.value = n, jt.open(e, { follow: ja(), language: n });
}
S.settings.addEventListener("click", () => AT());
S.settingLanguage.value = Hr();
S.settingLanguage.addEventListener("change", () => {
  Aj(S.settingLanguage.value);
});
Tj(() => {
  $o();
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
  const e = S.canvasImage.dataset.previewName;
  e && (S.canvasImage.alt = u("canvas.previewAlt", { name: e })), b.document && (S.version.textContent = le(Ie(b.document)), Fu(
    `${le(Math.round(b.document.canvas.width))} × ${le(Math.round(b.document.canvas.height))}`
  ), Ps());
});
S.settingFollow.addEventListener("change", () => {
  Xm(Ub, S.settingFollow.checked ? "on" : "off"), S.settingFollow.checked && cr(!0);
});
S.settingsFontsOpen.addEventListener("click", () => {
  jt.close(), He("fonts", () => So(!0), "read");
});
const Kb = "assemblash-update-banner-v1";
async function Gb() {
  let e;
  try {
    e = await Um();
  } catch {
    return;
  }
  Hf(e);
}
function Hf(e) {
  qn.status(e), k0(e), S.settingUpdateCheck.checked = e.consent === "notify", C0(e.consent === null);
  const t = Qm(Kb), n = e.newer && !!e.latest && t !== e.latest;
  tg(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Yb(e) {
  try {
    const t = await b0(e);
    Hf(t), ve(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    qt(u("updates.saveChoiceFailed"), t), Gb();
  }
}
S.settingUpdateCheck.addEventListener("change", () => {
  Yb(S.settingUpdateCheck.checked ? "notify" : "off");
});
S.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && jt.close();
});
function Dn() {
  return Br?.ids ?? b.selection;
}
function qf() {
  if (!b.document || Dn().length !== 1) return null;
  const e = Dn()[0];
  return Oe(Te(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function St() {
  if (!b.document) return [];
  const e = new Set(Dn());
  return Oe(Te(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function xs(e, t = !1) {
  const n = tl(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const r = Oe(Te(b.document));
  let o = r.find((s) => s.layer.id === e.id)?.parent;
  for (; o; ) {
    const s = r.find((i) => i.layer.id === o);
    if (!s) break;
    const a = tl(s.layer);
    if (a) return a;
    o = s.parent;
  }
  return null;
}
function Tt(e) {
  return xs(e) === null;
}
function fu() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = Oe(Te(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const r = e.find((s) => s.layer.id === n);
    if (!r || !Tt(r.layer) || !Zf(e, r.parent) || r.layer.transform.width <= 0 || r.layer.transform.height <= 0) return !1;
    let o = r.parent;
    for (; o; ) {
      if (t.has(o)) return !1;
      o = e.find((s) => s.layer.id === o)?.parent ?? null;
    }
    return !0;
  });
}
function LT(e, t) {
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
      i(), Ra(r.x, r.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let sm = null, pu;
const Xb = "assemblash-pan-hint-v1";
function $T() {
  try {
    return window.sessionStorage.getItem(Xb) !== null;
  } catch {
    return !1;
  }
}
function DT() {
  window.clearTimeout(pu), S.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Xb, "panned");
  } catch {
  }
}
function OT() {
  !b.project || sm === b.project || $T() || (sm = b.project, S.canvasHints.hidden = !1, window.clearTimeout(pu), pu = window.setTimeout(() => {
    S.canvasHints.hidden = !0;
  }, 5e3));
}
let qi = 0;
async function Rt(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const r = ++qi, o = await Cc(n, e);
  if (r !== qi || b.project !== n) return;
  const s = await (t ? Oa : Hu)(n, o);
  r !== qi || b.project !== n || FT(n, s);
}
const st = /* @__PURE__ */ new Map(), Qt = /* @__PURE__ */ new Map();
U0({
  wrote(e, t) {
    Qt.get(e)?.wrote(t), ar.close(e);
  },
  took: (e, t, n, r) => Qt.get(e)?.took(t, n, r),
  lostWrite: (e, t) => Qt.get(e)?.lostWrite(t),
  looksFor: (e) => Qt.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Qt.get(e)?.lost(t, n)
});
const Jb = new E0();
let Sa = !1;
function ki(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Cc(e, t = null) {
  const n = Jb.start(e);
  let r;
  try {
    r = await Pd(e, !Qt.has(e));
  } catch (p) {
    throw n(!1), p;
  }
  const o = e === b.project ? b.document?.id ?? null : null, s = ki(st.get(e), o), a = ki(st.get(e), null);
  n(!0) && (st.set(e, r), r?.allSteps && !Qt.has(e) && Qt.set(e, new N0(r, r.allSteps)), Ou(e, r?.root ?? null), r && o && Ht.note(e, r.pages, o, !0));
  const i = st.get(e) ?? null, c = t !== null && i?.pages.some((p) => p.pageId === t), d = P0(i, c ? t : Gr(e) ?? zu(e));
  return e === b.project && (o && za(e, at({ project: e, document: o })), xl(), wl(), o && !S.canvas.hidden && !Dt && ki(i, o) !== s && Ps(), ki(i, null) !== a && Wn.changed(e)), d;
}
function Ds(e, t = 0) {
  Cc(e).then((n) => {
    e !== b.project || !b.document || (n !== Gr(e) ? He("follow pages", () => Rt(), "background") : si && zT(e, b.document.id));
  }).catch((n) => {
    t === 0 && qt("pages", n);
    const r = ho(n) ? void 0 : ya[t];
    r !== void 0 && window.setTimeout(() => {
      e === b.project && Ds(e, t + 1);
    }, r);
  });
}
let am = null;
function zT(e, t) {
  const n = st.get(e)?.pages.find((o) => o.pageId === t)?.revision, r = `${e}
${t}
${n}`;
  n === void 0 || am === r || (am = r, cr(!1, { project: e, documentId: t }));
}
function la() {
  Ht.doubt(), b.project && st.get(b.project) && Ds(b.project);
}
function Wf(e) {
  Wn.close(e), Ht.forget(e), st.delete(e), Qt.delete(e), ar.close(e), Jb.release(e), Ou(e, null), za(e, null);
}
function FT(e, t) {
  b.document && b.document.id !== t.id && (BT(t.id), wt?.keep(), b.drag && Ta(b.drag), b.drag = null, b.selection = [], dn());
  const n = at({ project: e, document: t.id });
  za(e, n), zu(e) !== n && ql(e, n), Mo(t, !0), xl();
}
const Wi = /* @__PURE__ */ new Set();
function wl() {
  if (!b.project) return;
  const e = st.get(b.project), t = document.activeElement, n = (r) => [...Wi].some((o) => o.project === b.project && o.direction === r);
  if (e ? (Zo(S.undo, e.canUndo || n("redo")), Zo(S.redo, e.canRedo || n("undo"))) : In && (Zo(S.undo, In.position !== 0), Zo(S.redo, In.position < In.head)), t && (t === S.undo || t === S.redo) && t.disabled) {
    const r = S.undo.parentElement;
    r.tabIndex = -1, r.addEventListener("blur", () => r.removeAttribute("tabindex"), { once: !0 }), r.focus({ preventScroll: !0 });
  }
}
function Zo(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function _T(e, t) {
  const n = st.get(e) ?? null;
  st.set(t, n);
  const r = Qt.get(e);
  r && Qt.set(t, r), Ou(t, n?.root ?? null), za(t, Gr(e)), ql(t, zu(e));
}
function Fr() {
  const e = b.project ? st.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function vo() {
  return b.project ? Gr(b.project) ?? st.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function xl() {
  const e = b.project ? st.get(b.project) ?? null : null, t = b.project ? Gr(b.project) : null;
  R0({
    index: K0(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Sa,
    open: !!(b.project && b.document)
  });
}
function Ec() {
  const e = b.project ? st.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Ie(t) }] : [];
}
function Zb(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = Vu(Ec(), b.document.id, e, e.scale, t), r = (o) => Math.ceil(o * t - 1e-6) / t;
  return { left: r(n.side), right: r(n.side), top: r(n.top), bottom: r(n.bottom) };
}
function Qb(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function BT(e) {
  const t = vo();
  if (!b.document || !t || t === e || S.canvas.hidden) return;
  if (Xn(), ei(), b.zoom === null || !b.pan || !lo) {
    b.pan = null;
    return;
  }
  const n = Vu(Ec(), t, lo, lo.scale, window.devicePixelRatio || 1).slots.find((r) => r.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Ht = new Tn(S.pageStack, {
  fetch: (e, t, n, r, o) => Jm(
    po(e, t.version, n, { pageId: t.pageId, encode: "fast", ...r ? { region: r } : {} }),
    o
  ),
  outdated: (e) => Ds(e),
  refused: ho,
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
    Io("show page", () => Nc(e), !1);
  },
  duplicate: (e) => {
    Sa || lw(e);
  },
  addAt: (e) => {
    Sa || iw(e > 0 ? Fr()[e - 1] ?? null : null);
  },
  regions: () => js,
  loading: () => Ya.pendingKey !== null || sr.pendingKey !== null
});
function ew(e) {
  const t = b.document;
  if (!b.project || !t) {
    Ht.layout(null);
    return;
  }
  const n = Ec(), r = Vu(n, t.id, e, e.scale, window.devicePixelRatio || 1), o = n === st.get(b.project)?.pages, s = Co().bleed ? (V0(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Ht.layout({ project: b.project, pages: n, listed: o, active: t.id, stack: r, width: e.width, labelRise: a });
}
function Os(e = Dt !== null || _r !== 0) {
  if (!b.document || S.canvas.hidden || !ir) return;
  const t = Dt, n = t ? t.zoom / t.from : 1, r = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: ir.left - yo.x, y: ir.top - yo.y, width: gu.width, height: gu.height };
  tw.draw(b.document.canvas, {
    x: -r.x * n,
    y: -r.y * n,
    scale: Sl * n,
    width: r.width * n,
    height: r.height * n
  }), Ht.look({ rect: r, zoom: Sl * n, density: window.devicePixelRatio || 1, moving: e }), yr.viewChanged(), b.drag?.moved && Es(b.drag);
}
const tw = new m0(Z("rulers"), Z("page-marks"));
function nw() {
  S.workspace.classList.toggle("show-rulers", Co().rulers);
}
nw();
Hm(() => {
  nw(), lo && ew(lo), Os(), ka();
});
let hu = null, oo = null;
const $r = document.createElement("div");
$r.id = "guide-readout";
$r.setAttribute("aria-hidden", "true");
$r.hidden = !0;
document.body.append($r);
function Uf(e) {
  return oo && Ue(oo.target) ? { ...e.canvas, guides: oo.list } : e.canvas;
}
function rw(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const yr = new tP({
  target: lt,
  isShown: (e) => Ue(e) && !S.canvas.hidden,
  page(e) {
    const t = S.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: r } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / r, size: r };
  },
  overRuler(e, t, n) {
    if (!Co().rulers) return !1;
    const r = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < r.left + Ip : n < r.top + Ip;
  },
  capture(e, t) {
    try {
      t ? S.canvas.setPointerCapture(e) : S.canvas.hasPointerCapture(e) && S.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    hu = e, ka();
  },
  commit(e, t) {
    const n = Kf(e, t);
    n && qt("edit guides", n);
  },
  click(e) {
    const t = rw(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: r, shiftKey: o, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: r, shiftKey: o, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Wt(), it(), ht());
  }
});
function Kf(e, t) {
  if (b.document && Ue(t))
    try {
      const r = G0(e, Uf(b.document));
      oo = { target: t, list: r };
    } catch (r) {
      if (r instanceof Lu) return r;
      throw r;
    }
  const n = oo;
  return (e.kind === "add" || e.kind === "layout") && !Co().guides && Vl("guides"), ka(), be("edit guides", (r) => T0(e, r.canvas), void 0, t).finally(() => {
    oo === n && (oo = null, ka());
  }), null;
}
function ow({ project: e, document: t }) {
  return `${e}:${t}`;
}
function ka() {
  S.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = lt();
  if ($r.hidden = !hu, !e || !t) return Xd(null);
  const n = Uf(e), r = La(n), o = hu, s = o?.guide ? r.filter((c) => JSON.stringify(c) !== JSON.stringify(o.guide)) : r;
  tw.drawGuides(n, s, o && o.position !== null ? { axis: o.axis, position: o.position } : null), o && ($r.textContent = o.position !== null ? u("guides.readout", { position: le(o.position) }) : u(o.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), $r.style.left = `${o.pointer.x + 14}px`, $r.style.top = `${o.pointer.y + 14}px`);
  const { rulers: a, guides: i } = Co();
  if (a && i) {
    const c = S.overlay.querySelector(".handle-box");
    for (const d of s.filter((p) => $a(n, p))) {
      const p = document.createElement("div");
      p.className = `guide-grip guide-grip-${d.axis}`, p.dataset.position = String(d.position), p.style.setProperty("--at", lg(n, d)), p.append(document.createElement("span")), p.addEventListener("pointerdown", (f) => yr.begin(f, d.axis, d));
      for (const f of ["dblclick", "contextmenu"])
        p.addEventListener(f, (h) => {
          if (!(h instanceof MouseEvent)) return;
          h.preventDefault(), h.stopPropagation();
          const { clientX: m, clientY: v } = h;
          rw(m, v)?.dispatchEvent(new MouseEvent(f, { bubbles: !0, cancelable: !0, clientX: m, clientY: v }));
        });
      S.overlay.insertBefore(p, c);
    }
  }
  Xd({ page: ow(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && yr.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Io(e, t, n = !0, r = !1) {
  const o = b.project;
  o && await He(e, async () => {
    Vb(o), await t(o);
  }, n ? "write" : "read", r ? o : void 0);
}
const Ca = /* @__PURE__ */ new Set();
function sw(e, t, n) {
  for (const r of Ca)
    r.project === e && r.pages.join() === t.join() && (r.pages = n);
}
function aw() {
  return b.project ? { project: b.project, pages: Fr() } : null;
}
let Bt = null, jl = null;
function Ga(e, t, n = aw()) {
  if (n) {
    if (Ca.add(n), n.project !== b.project) return qt(e, new ke("editNotSent", "edit not sent", null));
    Io(e, async (r) => {
      try {
        const o = t(n.pages, r);
        if (!o) return;
        Sa = !0, xl();
        const s = n.pages, a = await w0(r, await o.change, s);
        sw(r, s, a.pages), await Rt(o.show(a)), ve(o.message(a));
      } finally {
        Ca.delete(n), Sa = !1, xl();
      }
    }, !0, !0);
  }
}
function iw(e) {
  Ga("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: cw(n, n.pageIds[0]) })
  }));
}
function lw(e, t) {
  Ga("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.duplicated", { index: cw(n, n.pageIds[0]) })
  }), t);
}
async function Nc(e) {
  if (!b.project) return;
  await Rt(e, !0);
  const n = Fr();
  ve(u("pages.shown", { index: n.indexOf(vo() ?? "") + 1, count: n.length }));
}
function cw(e, t) {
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
  const t = jl ?? Bt;
  if (jl = null, !e.length || !t) return;
  const { page: n, basis: r } = t;
  Ga("add images as pages", (o, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await $u(s, at({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: o.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Fe("pages.imagesAdded", a.pageIds.length)
  }), r);
});
Y0({
  previous: () => lm(-1),
  next: () => lm(1),
  // These name the page that the person saw, also when the action waits.
  add: () => iw(vo()),
  menuOpens: () => {
    Bt && (Bt !== jl && Ca.delete(Bt.basis), Bt.content && yn.delete(Bt.content));
    const e = vo(), t = aw(), n = Lo(lt());
    Bt = e && t ? { page: e, basis: t, content: n } : null, t && Ca.add(t), n && yn.add(n);
  },
  duplicate: () => {
    Bt && lw(Bt.page, Bt.basis);
  },
  addImages: () => {
    jl = Bt, fr.click();
  },
  moveUp: () => im(-1),
  moveDown: () => im(1),
  remove: () => {
    Bt && VT(Bt);
  }
});
function VT({ page: e, basis: t, content: n }) {
  const r = n && { ...n, seen: new Map(n.seen) };
  r && yn.add(r), Ga("remove page", (o, s) => {
    r && yn.delete(r);
    const a = o.indexOf(e), i = st.get(s);
    if (!i || a < 0) throw new ke("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === vo() ? gj(i, e) : null, d = r && !r.broken ? r.seen.get("page") : void 0;
    if (!d) throw new ke("versionConflict", "the page is not known", null);
    return { change: (async () => (await vj([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => u("pages.removed") };
  }, t);
}
function im(e) {
  if (!Bt) return;
  const { page: t, basis: n } = Bt;
  Ga("move page", (r) => {
    const o = r.indexOf(t), s = o + e;
    return o < 0 || s < 0 || s >= r.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => u("pages.moved", { index: s + 1 }) };
  }, n);
}
function lm(e) {
  Io("show page", async () => {
    const t = Fr()[Fr().indexOf(vo() ?? "") + e];
    t && await Nc(t);
  }, !1);
}
function Mo(e, t = !1) {
  b.document && e.id !== b.document.id && (wo(), Ml?.());
  const n = Qo !== null && Ie(e) === Qo.version && (Qo.revision ?? Ct(e)) === Ct(e), r = document.activeElement, o = Ea.held() !== null && r instanceof Element && r.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = bw(e);
  if (!(s && n) && !o && b.selection.length && r instanceof HTMLElement && ma(r, Na())) {
    const h = Qe === r && Pc(r);
    r.blur(), s && (s = { ...s, waits: !1, all: s.all || h });
  }
  n && Sw(Qo.from, Ot(e)), e !== cm && (cm = e, Kn += 1, dg());
  const a = b.document;
  b.document = e, Qf(e), yr.pageChanged(), jb(e);
  const i = a !== e && (!a || Ie(a) !== Ie(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && st.get(b.project)?.pages.find((h) => h.pageId === e.id)?.revision === void 0 && Ht.store.note(Tn.key(b.project, e.id), { version: Ie(e) }, i && a?.id === e.id), de.active && i && (de.active.record.thumbnailRevision++, Sn()), rg(b.project, e);
  const c = new Set(Oe(Te(e)).map(({ layer: h }) => h.id));
  b.selection.every((h) => c.has(h)) || (b.selection = b.selection.filter((h) => c.has(h))), S.version.textContent = le(Ie(e)), S.canvasEmpty.hidden = !0, S.canvas.hidden = !1, S.canvasControlsRoot.hidden = !1, ku && (ku = !1, Kr(!0, !1)), OT(), Fu(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (Ln !== null || d && i) && Ie(e) !== Ln && (dn(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const p = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, f = p !== vu;
  vu = p, UT(e), Ps(), Yf(), f ? xr() : Xf(), Wt(), ht(), Mw(), wt?.form.isConnected && !b.selection.length && wt.target.project === b.project && wt.target.document === e.id ? wt.follow(e) : it(s), dw(t);
}
function dw(e = !1) {
  !e && b.project && st.get(b.project) && Ds(b.project), HT().catch((t) => qt("presets", t)), dR().catch((t) => qt("history", t));
}
let mu = 0;
async function HT() {
  if (!b.project) return;
  const e = ++mu, t = await $0(b.project);
  e === mu && (b.presets = t);
}
const qT = 110, uw = 96, WT = 96;
let Dt = null, pr = 0, _r = 0, Sl = 1, yo = { x: 0, y: 0 }, Gf = null, gu = { width: 0, height: 0 }, lo = null, ir = null, vu = null;
function Rn() {
  S.canvas.dataset.view = Dt !== null || _r !== 0 ? "moving" : Ya.pendingKey !== null || sr.pendingKey !== null ? "loading" : "settled";
}
function fw() {
  Rn(), Ht.pump();
}
const Ya = new zy({ onIdle: fw }), sr = new zy({ onIdle: fw });
let Ys = 0, kl = null, Kn = 0, cm = null, js = !1, dm = null, na = null, hr = null, co = null, Ui = null;
async function pw() {
  await Promise.all([Ya.idle(), sr.idle(), Ht.idle()]);
}
function UT(e) {
  if (!b.project) return;
  const t = Tn.key(b.project, e.id);
  if (Ui === t) return;
  const n = Ui !== null;
  if (Ui = t, !n) return;
  Ss(), Cl(null), hr = null;
  const r = Ht.held(b.project, e.id, Ao());
  r && (Cl(r.url), hr = { project: b.project, revision: Kn, scale: r.scale });
}
function Cl(e) {
  const t = S.canvasImage.src;
  e === null ? S.canvasImage.removeAttribute("src") : S.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Ht.store.owns(t) && URL.revokeObjectURL(t);
}
function Yf(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Ie(b.document), r = Kn, o = Ao(), s = Ec().length > 1 ? Tn.key(t, b.document.id) : null, a = s === null ? null : Ht.store.content(s);
  kl = o, Ys += 1;
  const i = Ys;
  Ya.request(`${t}
${n}
${o}
${Ys}`, async (c) => {
    let d;
    try {
      d = await Jm(po(t, n, o, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || og(v)) return;
      e === 0 && qt("preview", v);
      const y = ho(v) ? void 0 : ya[e];
      if (y === void 0) {
        Ys === i && !ho(v) && (kl = null);
        return;
      }
      window.setTimeout(() => {
        Ys === i && b.project === t && Kn === r && Yf(e + 1);
      }, y);
      return;
    }
    const p = b.document;
    if (c.aborted || b.project !== t || !p || Kn !== r)
      return;
    const { blob: f, revision: h } = d, m = s !== null && a !== null ? Ht.store.answered(s, a, h) : null;
    Cl((s !== null && m !== null ? Ht.store.put(s, m, o, f) : null) ?? URL.createObjectURL(f)), hr = { project: t, revision: r, scale: o }, !b.drag && (Ln === null || n >= Ln) && dn(), S.canvasImage.dataset.previewName = p.name ?? t, S.canvasImage.alt = u("canvas.previewAlt", { name: p.name ?? t }), co && !mw() && Ss(), gw(), jT();
  }), Rn();
}
function KT() {
  !b.document || Ao() === kl || Yf();
}
function zs() {
  const e = window.getComputedStyle(S.stage), t = (n) => {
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
function Xa(e = zs()) {
  if (!b.document) return 1;
  const t = Math.max(1, S.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, S.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function Ja() {
  return b.zoom ?? Xa();
}
function Ao() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return Fy(b.document.canvas, Ja() * e);
}
function hw() {
  return Sl * (window.devicePixelRatio || 1);
}
function mw() {
  return !js || !b.document || S.canvas.hidden ? !1 : _y(Ao(), hw());
}
function Ss() {
  const e = co;
  co = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function gw() {
  const e = co;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Kn, n = hr !== null && hr.project === e.project && hr.revision === e.revision;
  e.image.hidden = !(t || n);
}
function um() {
  js && (js = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Ss());
}
function Xf() {
  if (!b.project || !b.document || S.canvas.hidden || !mw()) {
    sr.cancel();
    const p = b.document ? Ao() : 0;
    (!js || !b.document || S.canvas.hidden || hr !== null && hr.scale >= p) && Ss(), Rn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Ie(b.document), r = Kn, o = window.devicePixelRatio || 1, s = hw(), a = By(t, op(S.canvas), xo()), i = a && Vy(t, a, s, Math.round(WT * o));
  if (!a || !i) {
    sr.cancel(), Ss(), Rn();
    return;
  }
  const c = co;
  if (c && c.project === e && c.revision === r && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && Hy(c.region, a, t, 0.5 / i.scale)) {
    sr.cancel(), Rn();
    return;
  }
  const d = [e, r, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === dm) {
    sr.cancel(), Rn();
    return;
  }
  sr.request(d, async (p) => {
    let f;
    try {
      const w = await Bl(
        po(e, n, i.scale, { region: i, encode: "fast" }),
        p
      ), C = M1(new Uint8Array(await w.slice(0, 24).arrayBuffer()));
      if (C && !Ch(C, i.pixels)) {
        um();
        return;
      }
      f = URL.createObjectURL(w);
    } catch (w) {
      if (p.aborted || og(w)) return;
      w instanceof ke && w.code === "previewTooLarge" ? dm = d : ho(w) ? qt("preview", w) : GT(d, w);
      return;
    }
    const h = document.createElement("img");
    h.id = "canvas-region", h.alt = "", h.draggable = !1, h.src = f;
    const m = await h.decode().then(() => !0, () => !1), v = p.aborted || b.project !== e || !b.document || Kn !== r, y = m && Ch({ width: h.naturalWidth, height: h.naturalHeight }, i.pixels);
    if (m && !y && um(), v || !y) {
      URL.revokeObjectURL(f);
      return;
    }
    h.style.left = `${i.x / t.width * 100}%`, h.style.top = `${i.y / t.height * 100}%`, h.style.width = `${i.w / t.width * 100}%`, h.style.height = `${i.h / t.height * 100}%`, h.dataset.version = String(n), h.dataset.scale = String(i.scale), h.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = co;
    co = { project: e, revision: r, region: i, url: f, image: h }, na = null, gw(), S.canvasImage.after(h), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), Rn();
}
function GT(e, t) {
  const n = { key: e, count: na?.key === e ? na.count + 1 : 1 };
  n.count === 1 && qt("preview", t);
  const r = ya[n.count - 1];
  na = r === void 0 ? null : n, r !== void 0 && window.setTimeout(() => {
    na === n && _r === 0 && Xf();
  }, r);
}
function YT() {
  b.document && By(b.document.canvas, op(S.canvas), xo()) && KT(), Xf();
}
function Wt() {
  PT.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: bs.held(),
    query: xa,
    history: In,
    dock: ys,
    thumbnails: XT()
  });
}
let fm = null, pm = null;
function XT() {
  return b.project !== fm && (fm = b.project, X0(b.project)), !b.project || !b.document || (b.document !== pm && (pm = b.document, dg()), Oe(Te(b.document)).length > J0) ? null : {
    project: b.project,
    version: Ie(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function Jf(e, t) {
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
function Zf(e, t) {
  let n = t;
  for (; n; ) {
    const r = e.find((o) => o.layer.id === n);
    if (!r || r.layer.transform.flipHorizontal || r.layer.transform.flipVertical) return null;
    n = r.parent;
  }
  return Jf(e, t);
}
function ht() {
  bl.reposition();
  for (const c of [...S.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (ka(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = Oe(Te(b.document)), r = n.flatMap(({ layer: c, parent: d }) => {
    const p = Zf(n, d);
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
      p.shiftKey || p.ctrlKey || p.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((f) => f !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Wt(), it(), ht();
    }), d.addEventListener("dblclick", (p) => {
      p.stopPropagation(), jo(c.layer.id);
    }), d.addEventListener("contextmenu", (p) => {
      p.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Wt(), it(), ht(), Ra(p.clientX, p.clientY);
    }), LT(d), S.overlay.append(d);
  }
  const o = r.filter(({ layer: c }) => b.selection.includes(c.id));
  if (o.length === 0) return;
  tp(o.map(({ layer: c }) => c.id));
  const s = o.length === 1 ? {
    x: o[0].x,
    y: o[0].y,
    width: o[0].width,
    height: o[0].height
  } : Sc(o.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", o.length === 1 && (a.style.transform = `rotate(${o[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Ra(c.clientX, c.clientY);
  }), o.every(({ layer: c }) => Tt(c))) {
    a.addEventListener("pointerdown", (d) => jd(d, o, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const p = o.length === 1 && o[0]?.layer.type === "text" ? o[0].layer : null;
      p && jo(p.id);
    }), fu() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of fu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const p = document.createElement("button");
      p.type = "button", p.className = `resize-handle handle-${d}`, p.dataset.handle = d, p.dataset.resizeHandle = d, p.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), p.title = u("canvas.resizeHelp"), p.setAttribute("aria-description", p.title), p.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", p.addEventListener("pointerdown", (f) => {
        f.stopPropagation(), jd(f, o, "resize", d);
      }), a.append(p);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), jd(d, o, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = o.map(({ layer: c }) => xs(c)).filter(Boolean).join("; ");
  S.overlay.append(a);
}
S.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== S.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((r) => r.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let wt = null;
const Ki = /* @__PURE__ */ new Map();
function hm(e) {
  return pb(e.canvas, [...Ki].filter(([, t]) => t === e.id).map(([t]) => t));
}
let Ci = null;
const JT = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ei = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function ZT(e) {
  const t = lt();
  if (!b.document || !t) return;
  let n = hm(b.document), r = b.document.assets ?? [];
  const o = de.active?.record.canvasDrafts;
  let s = DN(o?.get(t.document), n);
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
    ...Go.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ei[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ei[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${Pn.map((O) => `<div class="field" id="canvas-${P}-${O}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = u(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let O = P();
    return Ee.push(() => O()), () => al(() => {
      O(), O = P();
    });
  }, d = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map();
  let f = null, h = null;
  const m = (P, O) => {
    P.disabled = !O, O ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, v = (P) => P === "width" ? u("canvas.widthPx") : P === "height" ? u("canvas.heightPx") : u(`canvas.side.${P.split(".")[1]}`);
  for (const P of hl) {
    const O = `canvas-${P.replace(".", "-")}`;
    Ee.push(Jt(i(`${O}-mount`), {
      id: O,
      label: () => v(P),
      value: ms(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const L = H;
        d.set(P, L), p.set(L, P), D();
      },
      onCommit: () => {
      }
    }));
  }
  const y = { margins: bi(s, n, "margins"), bleed: bi(s, n, "bleed") }, x = {}, w = Object.fromEntries(Go.map((P) => [P, c(() => aa(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: y[P],
    onChange(O) {
      if (y[P] = O, !O || bi(s, n, P)) return;
      const H = Pn.filter((W) => !s.texts[`${P}.${W}`]?.bad), L = [x[P], ...H].find((W) => W && H.includes(W));
      if (!L) return;
      const V = ms(s, n, `${P}.${L}`);
      for (const W of Pn) C(`${P}.${W}`, V);
      q();
    }
  }))]));
  for (const P of Go)
    Ee.push(xt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => u(Ei[P].clear),
      variant: "subtle",
      onClick() {
        for (const O of Pn) C(`${P}.${O}`, "");
        q();
      }
    }));
  function C(P, O) {
    const H = d.get(P);
    H && (H.value = O), Oh(s, n, P, O, !1);
  }
  let j = "#ffffff", k = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", k = s.background?.transparent ?? n.background == null;
  };
  E();
  const M = c(() => Nb(i("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, D();
    },
    onCommit(P) {
      j = P, k && (k = !1, A()), eu(s, n, j, k), D();
    }
  })), A = c(() => aa(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: k,
    onChange(P) {
      k = P, P && s.badColor !== void 0 && (delete s.badColor, M()), eu(s, n, j, k), D();
    }
  }));
  let T = n.backgroundImage ?? null;
  const $ = c(() => OP(i("canvas-background-image-mount"), {
    assets: r,
    value: T,
    onChange(P) {
      T = P, be(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const O = T?.fit ?? "fill";
      go("upload canvas background image", async (H, L) => {
        const { asset: V, revision: W } = await tx(H, L, P);
        return Eo(H.project, at(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: O } }, Ie(L), !1, W);
      }, t);
    }
  })), R = _P(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, D();
  });
  Ee.push(R.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Ci?.document === t.document && (_.textContent = Ci.message, _.hidden = !1), Ci = null, Ee.push(xt(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      h = P, D();
    },
    onClick: () => {
    }
  })), Ee.push(xt(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      f = P, D();
    },
    onClick: () => {
    }
  }));
  function D() {
    if (!f || !h || d.size < hl.length) return;
    for (const [H, L] of d) {
      const V = MN(s, n, H);
      L.setCustomValidity(V ? u(JT[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), B.disabled = !ml(s), R.setState(s.anchor ?? "top-left", !ml(s));
    const P = AN(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? u("canvas.transparentBackground") : typeof V == "string" ? V : u("paint.gradient");
        return `${u("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${u(Ei[H.split(".")[0]].label)} ` : ""}${v(H)}: ${hs(n, H) || "–"}`;
    }), O = P.length ? u("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== O && (z.textContent = O), z.hidden = !O, m(f, !hd(s)), m(h, !hd(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", D();
  }
  const F = (P) => {
    const O = P.target, H = O instanceof HTMLInputElement ? p.get(O) : void 0;
    if (H && O instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && Oh(s, n, H, O.value, O.validity.badInput);
      const L = Go.find((V) => H.startsWith(`${V}.`));
      if (L && P.type === "input" && (x[L] = H.split(".")[1]), L && y[L] && P.type === "input" && !O.validity.badInput)
        for (const V of Pn) `${L}.${V}` !== H && C(`${L}.${V}`, O.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const O = s.badColor !== void 0;
    s = Qd(), _.hidden = !0, O && M(), b.document?.id === t.document && N(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), D(), !f || f.disabled || !a.reportValidity()) return;
    const O = LN(s, n);
    if (O) {
      _.textContent = u(
        O.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(O.total), size: le(O.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = Qd(), Ki.set(H, t.document), n = pb(n, [H]), q(), I(), be("update canvas", (V) => Af(H, V.canvas), (V) => {
      Ki.delete(H);
      const Q = Ue(t) && wt?.target.document === t.document;
      Q && wt.keep(), o?.set(t.document, $N(H, o.get(t.document))), Q && (L && V instanceof ke && ho(V) && (Ci = { document: t.document, message: $s(V) }), wt = null, it());
    }, t).finally(() => {
      Ki.delete(H) && b.document?.id === t.document && wt?.form.isConnected && wt.target.document === t.document && wt.follow(b.document);
    });
  });
  function I() {
    hd(s) ? o?.delete(t.document) : o?.set(t.document, structuredClone(s));
  }
  function N(P) {
    const O = { color: j, transparent: k }, H = n;
    n = hm(P), fb(s, n);
    for (const [V, W] of d) {
      const Q = hs(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of Go) {
      const W = bi(s, n, V), Q = Pn.some((ee) => s.texts[`${V}.${ee}`]);
      W === y[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (y[V] = W, w[V]());
    }
    E(), !wd(O.color, j) && !a.querySelector("[data-unapplied-paint]") && M(), O.transparent !== k && A();
    const L = n.backgroundImage ?? null;
    (!wd(L, T) || !wd(r, P.assets ?? [])) && (T = L, r = P.assets ?? [], $()), D();
  }
  wt = { target: t, form: a, follow: N, keep: I }, D(), e.append(a);
}
function ss(e, t) {
  const n = yT(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return yw.push(n.destroy), n.body;
}
const vw = [], Ee = [], yw = [];
let Dr = 0;
function bd(e, t, n, r, o, s, a, i, c = !1) {
  Ee.push(Nb(e, { id: t, label: n, value: r, disabled: o, onCommit: s, className: a, clear: i, compact: c }));
}
function wd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function mm(e, t) {
  const n = V1({ store: () => Lr }, (r) => {
    be("change font", { op: "update", id: e.id, fontFamily: r });
  });
  return vw.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let gm = "";
function QT(e) {
  const t = e.map((n) => n.id).join(",");
  t !== gm && e.length === 1 && e[0]?.type === "text" && (Jr("properties"), window.matchMedia("(max-width: 720px)").matches && !as() && Qn(!0)), gm = t;
}
let El = !1;
const Ea = xN(
  (e) => e instanceof Element && [S.inspector, S.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = Lo(lt());
    return e && b.document ? { basis: e, doc: Ot(b.document) } : null;
  },
  () => {
    El && (El = !1, it());
  }
);
function eR(e, t) {
  const n = Ea.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return Lo(e);
  const r = { ...n.basis, seen: new Map(n.basis.seen) }, o = b.document && Ue(e) ? bo(Ot(b.document)) : /* @__PURE__ */ new Map(), s = bo(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [p, f] = [s.get(i ?? ""), o.get(i ?? "")];
    if (!(!p || !f))
      for (const [h, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(p[h]) !== JSON.stringify(f[h]) && (r.broken = !0);
  }
  return r;
}
function bo(e) {
  return new Map(Oe(Te(e)).map(({ layer: t }) => [t.id, t]));
}
let Nl = "", Pl = null;
const Tl = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, tR = "[data-inspector-field], [data-paint-solid]", Pc = (e) => e instanceof HTMLElement && e.matches(tR) && !e.closest("form, .slot-row"), Na = () => [S.inspector, S.advancedInspector, S.positionFields], nR = new wN(Na);
function bw(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || Nl !== Tl(e)) return null;
  const n = ma(t, Na());
  if (!n || n === t && !t.matches(Jd)) return null;
  const r = Qe === t || n !== t || t.closest("[data-draft]") !== null, o = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!o?.value && document.getSelection()?.toString() === o.value, a = o && o.type !== "checkbox" && o.type !== "radio" ? o : null, i = $h(n, Na()), c = n === t ? null : Ah(n), d = c && $h(t, [c]);
  return {
    field: t,
    home: n,
    waits: r,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const p = i(), f = d && p ? Ah(p) : null;
      return d ? f && d(f) : p;
    }
  };
}
const rR = ["text", "search", "url", "tel", "password", "textarea"];
function ww(e, t = 20) {
  const { all: n, start: r, end: o, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const p = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(p)) {
      (!p || p === document.body || p.matches("[data-paint-trigger]")) && requestAnimationFrame(() => ww(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !rR.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(r ?? i.value.length, o ?? i.value.length), d && (i.type = c);
  }
}
function it(e = bw()) {
  Pl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      Pl = t, Tc(), S.positionFields.contains(t) || ti(St());
      return;
    }
    t.addEventListener("focusout", (o) => o.stopPropagation()), t.matches("[data-paint-solid]") && Gh(t.id);
  }
  const n = [];
  for (let o = t?.parentElement; o; o = o.parentElement) o.scrollHeight > o.clientHeight && n.push([o, o.scrollTop]);
  if (e && e.home !== t && Yh(e.home.dataset.paintTrigger ?? null), oR(), Gh(null), Yh(null), !e || Nl !== Tl()) return;
  ww(e);
  const r = () => {
    for (const [o, s] of n) o.scrollTop !== s && (o.scrollTop = s);
  };
  r(), requestAnimationFrame(r);
}
document.addEventListener("focusout", (e) => {
  e.target === Pl && window.setTimeout(() => {
    Pl && it();
  }, 0);
});
function oR() {
  const e = Ea.held();
  if (e && Ue(e.basis.target)) {
    El = !0, Tc(), ti(St());
    return;
  }
  Ea.drop(), El = !1, al(sR);
}
function sR() {
  Nl !== Tl() && kP(), Nl = Tl(), wt?.keep(), wt = null;
  for (const R of vw.splice(0)) R.destroy();
  for (const R of Ee.splice(0)) R();
  for (const R of yw.splice(0)) R();
  Gd(S.inspector), Gd(S.advancedInspector), S.inspector.replaceChildren(), S.advancedInspector.replaceChildren();
  let e = S.advancedInspector;
  const t = (R) => (e = ss(S.advancedInspector, R), e), n = St(), r = n.length === 1 ? n[0] ?? null : null;
  QT(n);
  const o = n.map((R) => R.id).join(",");
  if (o !== om && (Pr.clear(), om = o), ti(n), S.inspector.hidden = n.length === 0, Tc(), n.length === 0) {
    const R = document.createElement("p");
    if (R.className = "empty-panel-copy", R.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", R.textContent = u(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(R), b.document) {
      const B = ss(S.advancedInspector, "Canvas");
      ZT(B);
      const z = lt();
      z && Ee.push(iN(ss(S.advancedInspector, "Guides"), (_) => {
        const D = Kf(_, z);
        return D && fl(D);
      }, (_) => ve(_, "error"), Bf.open));
    }
    return;
  }
  const s = n.some((R) => !Tt(R));
  let a = 0;
  const i = (R, B, z, _ = s, D = "toolbar-action", q, F = !1) => {
    const I = document.createElement("span");
    return I.className = "inspector-button-host", I.style.display = "contents", Ee.push(xt(I, {
      id: `inspector-action-${++a}`,
      label: () => u(R),
      icon: B,
      className: D,
      iconOnly: F,
      tooltip: !0,
      disabled: _,
      onMount(N) {
        q?.(N);
      },
      onClick: z
    })), I;
  };
  if (r?.type === "text") {
    const R = document.createElement("label");
    R.className = "toolbar-field toolbar-font", R.append(rm("editor.fontFamily")), R.firstElementChild?.classList.add("sr-only");
    const B = mm(r, s);
    R.append(B.root), S.inspector.append(R);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(Jt(z, {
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
    })), S.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", bd(
      _,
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
    ), S.inspector.append(_);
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
        be(`align text ${q}`, { op: "update", id: r.id, align: q });
      }, s, "icon-button toolbar-icon", (P) => {
        const O = (r.align ?? "left") === q;
        P.dataset.textAlign = q, P.classList.toggle("selected", O), P.setAttribute("aria-pressed", String(O));
      }, !0);
      S.inspector.append(N);
    }
    const D = document.createElement("span");
    D.className = "toolbar-divider", S.inspector.append(D);
  } else {
    const R = document.createElement("span");
    R.className = "selection-label", n.length === 1 ? R.textContent = r?.type ?? u("editor.layerGeneric") : (R.dataset.i18nCount = "editor.layerCount", R.dataset.count = String(n.length), R.textContent = Fe("editor.layerCount", n.length)), S.inspector.append(R);
  }
  const c = n.map((R) => R.id);
  if (S.inspector.append(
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
    R.toggleAttribute("data-once", !0), S.inspector.append(R);
  }
  if (S.inspector.append(i("editor.duplicate", "ph-copy", () => {
    bn("duplicate", c.map((R) => ({ op: "duplicate", id: R })));
  })), !r) {
    const R = document.createElement("p");
    R.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    R.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", R.textContent = z ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(R);
    return;
  }
  const d = xs(r);
  if (d) {
    const R = document.createElement("p");
    R.className = "guarded-note", R.textContent = d, e.append(R);
  }
  const p = (R, B, z, _ = "number", D, q, F = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ee.push(Jt(I, {
      id: q ?? `field-${R.replaceAll(".", "-")}`,
      label: () => u(R),
      value: B,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: D,
      scrub: R === "properties.fontSize" ? { min: 1 } : R === "properties.cornerRadius" || R === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const P = z(N);
        P && be(`change ${u(R)}`, P);
      }
    })), e.append(I);
  }, f = (R, B, z, _, D, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(Jt(F, {
      id: B,
      label: () => u(R),
      value: z,
      className: B,
      disabled: d !== null || q,
      options: _,
      onCommit: D
    })), e.append(F);
  }, h = (R, B, z, _, D) => {
    const q = document.createElement("div");
    q.className = "field paint-field", bd(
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
    R.style.display = "contents", Ee.push(xt(R, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => jo(r.id)
    })), e.append(R);
    const B = Lr.families.includes(r.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = r.fontFamily;
    const D = document.createElement("span");
    if (D.className = "current-font-face", D.textContent = `${r.fontWeight ?? 400} · ${r.fontStyle ?? "normal"} · ${r.fontSize} px`, z.append(_, D), B) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const V = Lr.faces.find(
        (W) => W.family === r.fontFamily && W.weight === (r.fontWeight ?? 400) && W.style === (r.fontStyle ?? "normal")
      );
      if (V)
        Wy(L, V);
      else {
        const W = document.createElement("span");
        W.className = "font-specimen-status", W.textContent = u("fonts.previewUnavailable"), L.append(W);
      }
      z.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = u("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(xt(V, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => So(!0), "read");
        }
      })), z.append(L, V);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(rm("properties.font"));
    const F = mm(r, d !== null);
    q.append(F.root), e.append(q), p("properties.fontSize", String(r.fontSize), (L) => ({ op: "update", id: r.id, fontSize: Number(L) })), p("properties.lineHeight", String(r.lineHeight ?? 1.2), (L) => ({ op: "update", id: r.id, lineHeight: Number(L) })), p("properties.paragraphSpacing", String(r.paragraphSpacing ?? 0), (L) => ({ op: "update", id: r.id, paragraphSpacing: Number(L) }));
    const I = Uy(r.fontFamily, Lr.faces);
    if (I.length) {
      const L = r.fontWeight ?? 400, V = r.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...I.filter((Q) => Q.style === V).map((Q) => Q.weight),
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
    const N = r.fontStyle ?? "normal", P = r.fontWeight ?? 400, O = I.filter((L) => L.weight === P).map((L) => L.style === "oblique" ? "italic" : L.style), H = I.length ? [.../* @__PURE__ */ new Set([...O, N])] : [N];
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
      (L) => Tr(`change ${u("properties.strokeColour")}`, r.id, (V) => ({ stroke: { width: 1, ...Wo(V), color: L } })),
      { className: "text-stroke-none", disabled: !r.stroke, onClear: () => {
        be("clear text stroke", { op: "update", id: r.id, stroke: null });
      } }
    ), p("properties.strokeWidth", String(r.stroke?.width ?? 1), (L) => Tr(`change ${u("properties.strokeWidth")}`, r.id, (V) => ({ stroke: { color: "#000000", ...Wo(V), width: Number(L) } }))), b.project && b.document) {
      const L = bm(b.project, b.document, r), V = document.createElement("div");
      e.append(V), Ee.push(LP(V, {
        capture: L,
        layer: r,
        drafts: vs,
        disabled: d !== null,
        fonts: { store: () => Lr },
        submit: vR,
        reload: async () => {
          const W = await Et.outcome("reload runs", async () => {
            if (b.project !== L.project || b.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const Q = await Oa(L.project, at(L));
            if (b.project !== L.project || b.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ee = Oe(Te(Q)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(u("runs.notSent"));
            vs.set(kc(L), Tb(bm(L.project, Q, ee))), Mo(Q);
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
    const _ = `transform-${R.split(".").at(-1)}`, D = document.createElement("div");
    D.className = "field", Ee.push(Jt(D, {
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
    })), m.append(D);
  }, y = r.transform;
  if (v("properties.x", String(y.x), (R) => vm(r, { x: Number(R) })), v("properties.y", String(y.y), (R) => vm(r, { y: Number(R) })), v("properties.width", String(y.width), (R) => ym(r, { width: Number(R) })), v("properties.height", String(y.height), (R) => ym(r, { height: Number(R) })), v("properties.rotation", String(y.rotation ?? 0), (R) => ({ op: "rotate", id: r.id, degrees: Number(R) })), v("properties.opacity", String(r.opacity ?? 1), (R) => ({ op: "update", id: r.id, opacity: Number(R) })), e.append(m), (r.type === "image" || r.type === "svg") && (e = t("Media"), f(
    "properties.fit",
    "layer-fit",
    r.fit ?? "fill",
    Z0.map((R) => ({ value: R, label: R })),
    (R) => {
      be("change fit", { op: "update", id: r.id, fit: R });
    }
  ), r.type === "image")) {
    const R = nm(r), B = NT(r), z = B?.width ?? null, _ = B?.height ?? null, D = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = D ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = u(F), e.append(q);
    const I = R ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (L, V, W, Q) => {
      p(L, String(W), (ee) => Q(Number(ee)), "number", void 0, V, !D);
    }, P = (L) => (V) => {
      !Number.isFinite(V) || (L === "width" || L === "height") && V <= 0 || be(`change ${u("canvas.cropX")}`, (W) => {
        const Q = bo(W).get(r.id);
        if (Q?.type !== "image") return null;
        const ee = { ...I, ...nm(Q) ?? {}, [L]: V };
        return ee.width > 0 && ee.height > 0 ? { op: "update", id: r.id, crop: ee } : null;
      });
    };
    N("canvas.cropX", "crop-x", I.x, P("x")), N("canvas.cropY", "crop-y", I.y, P("y")), N("canvas.cropWidth", "crop-width", I.width, P("width")), N("canvas.cropHeight", "crop-height", I.height, P("height"));
    const O = document.createElement("div");
    O.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(xt(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || R === null,
      onClick: () => {
        be("clear crop", { op: "update", id: r.id, crop: null });
      }
    })), O.append(H), e.append(O);
  }
  const x = A0(r);
  if (x) {
    e = t("Generated");
    const R = document.createElement("p");
    if (R.className = "hint", R.dataset.i18n = "generated.inspectorHint", R.textContent = u("generated.inspectorHint"), e.append(R), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      f(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        Wm.map((D) => ({ value: D, label: u(ib[D]) })),
        (D) => {
          D !== _ && go(
            "change chart type",
            (q, F) => Ap(
              q.project,
              at(q),
              r.id,
              { chartType: D },
              Ie(F),
              Ct(F)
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
    z.style.display = "contents", Ee.push(xt(z, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = lt(), D = br("dialog", [r.id]);
        !_ || !D || Bb.replace(x.kind, x.spec, (q) => "spec" in q ? nx(
          "replace generated spec",
          _,
          D,
          (F, I) => Ap(
            F.project,
            at(F),
            r.id,
            { spec: q.spec },
            Ie(I),
            Ct(I)
          ),
          (F) => ve(u("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (r.type === "shape") {
    e = t("Shape");
    const R = Du(r), B = r.stroke?.color ?? zb, z = r.stroke?.width ?? Fb, _ = (L, V, W, Q, ee, ue) => {
      const pe = document.createElement("div");
      pe.className = "field shape-field";
      const Le = document.createElement("span");
      Le.dataset.i18n = L, Le.textContent = u(L);
      const se = document.createElement("span");
      se.className = "shape-paint", bd(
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
      r.fill ?? Ff,
      !!r.fill,
      (L) => ({ op: "update", id: r.id, fill: L }),
      () => ({ op: "update", id: r.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!r.stroke,
      (L) => Tr(`change ${u("properties.stroke")}`, r.id, (V) => ({ stroke: { width: z, ...Wo(V), color: L } })),
      () => ({ op: "update", id: r.id, stroke: null })
    ), p(
      "properties.strokeWidth",
      String(z),
      (L) => Tr(`change ${u("properties.strokeWidth")}`, r.id, (V) => ({ stroke: { color: B, ...Wo(V), width: Number(L) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), R === "rect" && p(
      "properties.cornerRadius",
      String(L0(r)),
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
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const I = r.shape, N = R === "path" && typeof I.d == "string" ? I.d : "";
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
        V && (Pr.delete("path-d"), be("set path data", {
          op: "update",
          id: r.id,
          shape: { kind: "path", d: V }
        }, q("path-d")));
      }
    })), D(F, "path-d"), e.append(F);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const O = (r.stroke?.dashArray ?? []).join(", ");
    Ee.push(Jt(P, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: O,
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
        if (W.length > Mp) {
          Pr.set("dash", u("canvas.dashMaxError", { count: Mp })), it();
          return;
        }
        Tr("change dash pattern", r.id, (Q) => ({
          stroke: { color: B, width: z, ...Wo(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), D(P, "dash"), e.append(P);
    const H = (L, V, W, Q) => {
      const ee = r.stroke?.[W], ue = typeof ee == "string" ? ee : null, pe = ue && !Q.includes(ue) ? [...Q, ue] : [...Q];
      f(L, V, ue ?? Q[0] ?? "", pe.map((Le) => ({ value: Le, label: Le })), (Le) => {
        Tr(`change ${u(L).toLowerCase()}`, r.id, (se) => ({
          stroke: { color: B, width: z, ...Wo(se), [W]: Le }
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
  const w = ET(r), C = [...CT];
  w && !C.includes(w) && C.push(w), f("properties.clip", "clip-shape", w ?? "none", ["none", ...C].map((R) => ({ value: R, label: R })), (R) => {
    if (R === (w ?? "none")) return;
    const B = R === "none" ? null : R === "rect" ? { shape: "rect", cornerRadius: tm(r) } : { shape: R };
    be("change clip", { op: "update", id: r.id, clip: B });
  }), w === "rect" && p(
    "properties.clipRadius",
    String(tm(r)),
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
  const k = (R, B, z, _) => {
    const D = document.createElement("div");
    D.className = "field checkbox", Ee.push(aa(D, {
      id: B,
      label: () => u(R),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        be(u(R).toLowerCase(), { op: "update", id: r.id, [z]: q });
      }
    })), j.append(D);
  };
  k("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", r.transform.flipHorizontal ?? !1), k("properties.flipVertical", "flip-vertical", "flipVertical", r.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const E = r.blendMode ?? "normal", M = (R) => {
    be("change blend mode", { op: "update", id: r.id, blendMode: R });
  };
  f(
    "properties.blendMode",
    "blend-mode",
    E,
    Gm.map((R) => ({ value: R, label: () => u(`blend.${R}`) })),
    M
  ), Ee.push(Rb(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: M
  })), aR(S.advancedInspector, r, d !== null), iR(S.advancedInspector, r, d !== null), lR(S.advancedInspector, r);
  const A = document.createElement("div");
  A.className = "property-flags";
  const T = document.createElement("div");
  T.className = "field checkbox", Ee.push(aa(T, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: r.visible ?? !0,
    disabled: d !== null,
    onChange: (R) => {
      be("show/hide", { op: "setVisible", id: r.id, visible: R });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(aa($, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: r.locked ?? !1,
    disabled: xs(r, !0) !== null,
    onChange: (R) => {
      be(R ? "lock layer" : "unlock layer", { op: "setLocked", id: r.id, locked: R });
    }
  })), A.append(T, $), e.append(A);
}
function xd(e) {
  const t = sa.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Wo(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Tr(e, t, n, r) {
  be(e, (o) => {
    const s = bo(o).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, r);
}
function aR(e, t, n) {
  const r = t.effects ?? [], o = ss(e, "Effects"), s = (f) => {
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
    v.className = "effect-name", v.textContent = xd(h.type), sa.some((j) => j === h.type) && (v.dataset.i18n = `effects.${h.type}`), m.append(v);
    const y = _0(h);
    y.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const k = document.createElement("span");
      k.className = "effect-input-host";
      const E = `effect-${t.id}-${f}-${j.name}`;
      return Ee.push(Jt(k, {
        id: E,
        label: () => `${xd(h.type)} ${j.name === "degrees" ? u("effects.degrees") : h.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (M) => {
          M.dataset.field = j.name;
        },
        onCommit: (M) => {
          const A = j.kind === "color" ? M.trim() : Number(M);
          typeof A == "number" && !Number.isFinite(A) || s((T) => T.map(($, R) => R === f ? { ...$, [j.name]: A } : $));
        }
      })), k;
    };
    if (y.length === 1 && y[0])
      m.append(x(y[0]));
    else if (y.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const k of y) {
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
    }, C = (j, k, E, M, A) => {
      const T = document.createElement("span");
      return T.style.display = "contents", Ee.push(xt(T, {
        id: `effect-action-${t.id}-${f}-${j}`,
        className: j,
        label: k,
        title: k,
        icon: E,
        disabled: M,
        onClick: A
      })), T;
    };
    m.append(
      C("small effect-up", u("effects.moveUp", { effect: h.type }), "ph-arrow-up", n || f === 0, () => w(f - 1)),
      C("small effect-down", u("effects.moveDown", { effect: h.type }), "ph-arrow-down", n || f === r.length - 1, () => w(f + 1)),
      C("small effect-remove", u("effects.remove"), "ph-trash", n, () => s((j) => j.filter((k, E) => E !== f)))
    ), o.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (f) => Tr("effects", t.id, (h) => ({ effects: [...h.effects ?? [], B0(f)] }));
  let c = sa[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Jt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: sa.map((f) => ({ value: f, label: () => xd(f) })),
    onCommit: (f) => {
      c = f;
    }
  }));
  const p = document.createElement("span");
  p.style.display = "contents", Ee.push(xt(p, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const f = S.advancedInspector.querySelector(".effect-chooser");
      f && (c = f.value), i(c);
    }
  })), a.append(d, p), o.append(a), Ee.push(Rb(o, { kind: "effects", disabled: n, choose: i }));
}
function iR(e, t, n) {
  const r = ss(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = u("presets.none"), r.append(a);
  }
  for (const a of b.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ee.push(xt(d, {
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
    p.style.display = "contents", Ee.push(xt(p, {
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
  s.style.display = "contents", Ee.push(xt(s, {
    id: `preset-save-${++Dr}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = br("dialog", [t.id]);
      Ka("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        wr(a, () => {
          be(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: yj(t) }
          });
        });
      });
    }
  })), o.append(s), r.append(o);
}
function lR(e, t) {
  const n = ss(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(xt(p, {
      id: `slot-edit-${++Dr}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: i.name }),
      onMount(h) {
        h.dataset.slot = i.name, h.dataset.slotName = i.name;
      },
      onClick: () => cR(c, i)
    })), c.append(p);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(xt(f, {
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
  a.style.display = "contents", Ee.push(xt(a, {
    id: `slot-offer-${++Dr}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const i = br("dialog", [t.id]), c = o;
      Ka("slots.createTitle", "slots.name", "slots.createButton", (d) => {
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
function cR(e, t) {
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
  Ee.push(xt(s, {
    id: `slot-edit-save-${i}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(xt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    d.key === "Enter" && (d.preventDefault(), c(!0)), d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let yu = 0;
async function dR() {
  if (!b.project) return;
  const e = ++yu, t = await D0(b.project);
  e === yu && (In = t, $o(), Wt(), wl());
}
function xw(e) {
  return b.document ? bo(b.document).get(e.id) ?? e : e;
}
function vm(e, t) {
  const { x: n, y: r } = xw(e).transform, o = (t.x ?? n) - n, s = (t.y ?? r) - r;
  return o === 0 && s === 0 ? null : { op: "move", id: e.id, dx: o, dy: s };
}
function ym(e, t) {
  const n = xw(e).transform, { width: r, height: o } = { width: n.width, height: n.height, ...t };
  return r === n.width && o === n.height ? null : { op: "resize", id: e.id, width: r, height: o };
}
function uR(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((r) => r !== "op" && r !== "id" && r !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const zn = /* @__PURE__ */ new Set(), yn = /* @__PURE__ */ new Set(), Gi = /* @__PURE__ */ new WeakMap();
function Ot(e) {
  let t = Gi.get(e);
  return t || (t = structuredClone(e), eg(t, Ct(e)), Gi.set(e, t), Gi.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Et.writing && e.preventDefault();
});
function ks(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", Ct(e) ?? String(Ie(e))]]);
  const r = new Map(Oe(Te(e)).map((a) => [a.layer.id, a])), o = /* @__PURE__ */ new Map(), s = (a) => (o.has(a) || o.set(a, [...r.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), o.get(a));
  return new Map(t.map((a) => {
    const i = [], c = r.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = r.get(d.parent ?? "")) {
      const { id: p, transform: f, visible: h, locked: m, protected: v, readOnly: y } = d.layer;
      if (i.push([p, f, h, m, v, y]), d === c) continue;
      const { clip: x, opacity: w, blendMode: C, effects: j } = d.layer;
      i.push(n ? [x, w, C, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function Lo(e, t = null, n = !1) {
  if (!e || !b.document || !Ue(e)) return null;
  const r = Ot(b.document);
  return { target: e, ids: t, content: n, seen: ks(r, { ids: t, content: n }), broken: !1, checked: r };
}
function Fs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = ks(t, e);
  return [...e.seen].every(([r, o]) => o && n.get(r) === o) ? (e.checked = t, !0) : !1;
}
function jw() {
  return [...[...zn].map(({ basis: e }) => e), ...yn, ...bs.commands().map(({ basis: e }) => e), Ea.held()?.basis, b.drag?.basis, Lt?.basis].filter((e) => e != null);
}
function Sw(e, t) {
  if (e.id === t.id)
    for (const n of jw()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const r = ks(e, n), o = ks(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === r.get(s) && n.seen.set(s, o.get(s));
      n.checked = null;
    }
}
const en = /* @__PURE__ */ new Map();
let Br = null;
function br(e, t = b.selection) {
  const n = en.get(e);
  n && yn.delete(n), en.delete(e);
  const r = Lo(lt(), [...t], !0);
  return r && (en.set(e, r), yn.add(r)), r;
}
function wr(e, t, n = "content") {
  if (!e) return !1;
  const r = b.document && Ue(e.target) ? Ot(b.document) : null, o = r && ks(r, e);
  if (!(r && o && (n === "page" || (n === "layers" ? [...o.values()].every(Boolean) : Fs(e, r)))))
    return Rl(e), qt("command", new ke(r ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Br;
  Br = e;
  try {
    t();
  } finally {
    Br = a;
  }
  return !0;
}
function Rl(e) {
  if (e === en.get("dialog") || e === en.get("rename") || !b.document || !Ue(e.target)) return;
  Object.assign(e, { seen: ks(Ot(b.document), e), broken: !1, checked: null });
  const t = en.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Rl(t);
}
function Tc() {
  const e = St(), t = bs.held();
  t || (S.deleteLayer.disabled = e.length === 0 || e.some((s) => !Tt(s)), S.groupLayers.disabled = e.length < 2 || e.some((s) => !Tt(s)));
  const n = en.get("tools");
  if (!e.length) {
    n && yn.delete(n), en.delete("tools"), t || bl.set([], !1);
    return;
  }
  const o = n && n.ids?.join() === b.selection.join() && Ue(n.target) ? n : br("tools");
  t || bl.set($c(e, o), e.some((s) => !!s.protected));
}
function fR(e) {
  const t = en.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, r = $c(St(), n).find((o) => o.kind === "item" && o.key === e.dataset.selectionAction);
  return r?.kind === "item" && !r.disabled ? { basis: n, run: r.run } : null;
}
let Qo = null;
async function bu(e, t, n) {
  Qo = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    Qo = null;
  }
}
function Za(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function wu(e) {
  if (zn.delete(e), e.dropped = !0, !Za(e) || !e.basis) return;
  const t = new Map(b.document && Ue(e.target) ? Oe(Te(b.document)).map(({ layer: o, parent: s }) => [o.id, s]) : []), n = (o, s) => {
    for (let a = o; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, r = [...zn];
  for (const o of jw()) {
    if (o.broken || o.target.project !== e.target.project || o.target.document !== e.target.document) continue;
    const s = r.find((a) => a.basis === o);
    (s?.layers ?? o.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (o.broken = !0, s && wu(s));
  }
}
function Qf(e) {
  const t = [...zn].filter((r) => r.target.project === b.project && r.target.document === e.id && Za(r));
  if (!t.length && !Gi.has(e)) return !1;
  const n = new Map(Oe(Te(e)).map(({ layer: r }) => [r.id, r]));
  for (const { layer: r } of Oe(Te(Ot(e)))) {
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
function Cs(e, t, n = eR(e, t)) {
  const r = { target: e, operations: t, layers: pR(t), basis: n, dropped: !1, started: ++Lb, selection: b.selection, opened: Br };
  return zn.add(r), b.document && Ue(e) && Za(r) && Qf(b.document) && ht(), r;
}
function pR(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: r } = t;
    return [n, ...Array.isArray(r) ? r : []].filter((o) => typeof o == "string");
  }))];
}
async function hR(e, t) {
  const n = zn.has(e) && Za(e);
  if (wu(e), !b.document || !Ue(e.target) || (n && (dn(), Qf(b.document), Wt(), ht(), b.drag && (b.drag.previewActive = !1), Mw()), it(), ho(t) && !ag(t) && !(t instanceof ke && t.code === "versionConflict"))) return;
  let r;
  try {
    r = await kw(e.target);
  } catch {
    return;
  }
  if (t instanceof Aa) {
    t.pageRead = !0;
    for (const o of [...zn])
      o.target.project === e.target.project && o.target.document === e.target.document && o.basis && !Fs(o.basis, r) && wu(o);
  }
}
async function kw(e) {
  const t = await Oa(e.project, at(e));
  return Ue(e) && Mo(t), Ot(t);
}
async function mR(e, t, n = () => !0) {
  if (e.dropped) throw new ke("editDropped", "an edit before this one was not saved", null);
  const { target: r, basis: o } = e, s = !!o?.ids;
  let a, i;
  try {
    i = Ot(RT(r));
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
        i = await kw(r), c(i);
      }
  } catch (c) {
    throw await hR(e, c), c;
  }
  if (zn.delete(e), a.created?.length && Ue(r) && gR(e) && (b.selection = Cw = a.created), !a.document) await bu(i, a, () => Rt());
  else if (Ue(r)) {
    const { document: c } = a;
    await bu(i, a, async () => Mo(c));
  }
  return a;
}
let Cw = null;
function gR(e) {
  if (Zt.isOpen() || Da() || io.isOpen() || b.editingText) return !1;
  if (b.selection === Cw) return !0;
  const t = new Set(Oe(b.document ? Te(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function Qa(e, t, n, { key: r = null, needs: o, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Et.enqueue({
    label: e,
    coalesceKey: r,
    edits: t.target.project,
    run: async () => {
      const d = await mR(t, n, o);
      c = !0, (s || !ba || t.started > $b) && (ba = !1, s ? s(d) : ve(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof ke && d.code === "editDropped") && !i && qt(e, d), t.opened && Rl(t.opened);
      const f = en.get("tools");
      f && t.layers.some((h) => f.ids?.includes(h)) && Rl(f), a?.(d);
    },
    onSuperseded: () => {
      zn.delete(t);
    }
  }), c;
}
function bm(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Ie(t), revision: Ct(Ot(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function vR(e) {
  const t = IP(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const r = await Et.outcome("apply runs", async () => {
    const o = e.capture;
    if (b.project !== o.project || b.document?.id !== o.document) throw new Error(u("runs.notSent"));
    const s = Oe(Te(b.document)).find((d) => d.layer.id === o.layer)?.layer;
    if (!s || xs(s)) throw new Error(u("runs.notSent"));
    const a = Ot(b.document), i = await Eo(o.project, at(o), t, o.version, !1, o.revision ?? null);
    n = !0;
    const c = i.document ?? await Oa(o.project, at(o));
    if (b.project !== o.project || b.document?.id !== o.document) throw new Error(u("runs.notSent"));
    vs.delete(kc(o)), Sw(a, c), Mo(c), ve(u("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return r.status === "applied" ? { status: "applied" } : (qt("apply runs", r.error), { status: n ? "committed" : r.error instanceof ke && !ag(r.error) ? "refused" : "unknown", error: n ? u("runs.committed") : r.error instanceof ke ? $s(r.error) : `${u("runs.failed")} ${String(r.error)}` });
}
function yR(e, t) {
  if (t.op === "rename") return (bo(e).get(t.id)?.name ?? "") === (t.name ?? "");
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = bo(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([r, o]) => r === "op" || (r === "fill" || r === "color" ? Cb(n[r], o) : JSON.stringify(n[r]) === JSON.stringify(o))) : !1;
}
async function be(e, t, n, r = lt(), o) {
  if (!r) return;
  const s = typeof t == "function";
  await Qa(
    e,
    Cs(r, s ? [] : [t], o),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || yR(i, c) ? { version: Ie(i), revision: Ct(i) ?? void 0 } : Eo(a.project, at(a), c, Ie(i), !1, Ct(i));
    },
    { key: s || o ? null : uR(t), onRefusal: n }
  );
}
async function bR(e, t) {
  await bn(e, t);
}
async function bn(e, t, n = lt(), r, o) {
  !n || t.length === 0 || await Qa(
    e,
    Cs(n, t, r),
    (s, a) => ug(s.project, at(s), e, t, Ie(a), Ct(a)),
    { needs: o }
  );
}
function Ew(e) {
  const t = Sc(e.map(({ layer: r, x: o, y: s, width: a, height: i }) => ({ x: o, y: s, width: a, height: i, rotation: r.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function jd(e, t, n, r) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || S.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !fu()) return;
  wo();
  const o = S.canvas, s = S.canvas.getBoundingClientRect();
  if (b.drag = {
    ids: t.map(({ layer: a }) => a.id),
    mode: n,
    handle: r,
    startX: e.clientX,
    startY: e.clientY,
    pointerId: e.pointerId,
    capture: o,
    project: b.project,
    document: b.document.id,
    version: Ie(b.document),
    basis: Lo(lt(), t.map(({ layer: a }) => a.id)),
    generation: ++_f,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: np() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Ew(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !wR(b.drag)) {
    Ln !== null && dn(), xu(b.drag);
    const a = on;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && on === a && xu(b.drag);
    });
  }
  try {
    o.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && fn();
  }
}
function wR(e) {
  return e.mode !== "move" || !b.document || wa === null || Ln !== Ie(b.document) ? !1 : (e.adoptedDelta = wa, e.previewActive = !0, Mc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function ep(e) {
  return !b.project || !b.document ? null : `${b.project}:${Kn}:${[...e].sort().join(",")}`;
}
function Nw() {
  const e = on;
  if (on = null, !!e) {
    e.baseUrl && !ao.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !ao.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) ao.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function tp(e) {
  const t = ep(e);
  if (!t || !b.project || !b.document) return;
  if (on?.key === t) return on.pending;
  Nw();
  const n = b.project, r = Ie(b.document), o = Ao(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return on = s, s.pending = Promise.all([
    nl(po(n, r, o, { exclude: e, encode: "fast" })),
    nl(po(n, r, o, { only: e, encode: "fast" }))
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
function xu(e) {
  if (e.mode === "resize") {
    Il(e);
    return;
  }
  const t = on;
  if (e.previewActive || t?.key !== ep(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const r = document.createElement("img");
  r.id = "drag-preview-selection", r.className = "drag-preview-image drag-preview-selection", r.alt = "", r.src = t.selectionUrl, S.overlay.before(n, r), S.canvasImage.classList.add("drag-preview-hidden"), ao = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Mc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function dn() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), S.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of ao) URL.revokeObjectURL(e);
  ao = [], Ln = null, wa = null, Nw();
}
function Pa(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Rc(e) {
  return !e.cancelled && e.generation === _f && Ue(e) && b.document !== null && e.basis !== null && Fs(e.basis, Ot(b.document));
}
function Ta(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function wo() {
  const e = b.drag?.mode === "resize" ? b.drag : Lt;
  e && (e.cancelled = !0, _f += 1, b.drag === e && (b.drag = null), Lt = null, Ta(e), dn(), delete S.canvas.dataset.resizePreview, ht());
}
function fn() {
  const e = b.drag;
  if (!e || e.mode === "resize") return wo();
  e.cancelled = !0, b.drag = null, Ta(e), e.adoptedDelta ? Mc(e, 0, 0) : dn(), ht();
}
function Pw(e, t, n) {
  const r = v1(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Pa(e), centre: e.alt },
    e.origins
  ), o = e.measurement;
  return r && o?.height !== void 0 && o.width === r.width && o.epoch === e.epoch && !Pa(e) && (r.y += (r.height - o.height) / 2, r.height = o.height), r && Object.values(r).every(Number.isFinite) ? r : null;
}
function Tw(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : Oy(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function xR(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Pa(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const r = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = r, r.pending = cg(e.project, n.id, t.width).then((o) => {
    if (!Rc(e) || e.measurement !== r || e.epoch !== r.epoch || Pa(e)) return;
    const s = Math.max(1, Math.ceil(o.height));
    Number.isFinite(s) && (r.height = s, b.drag === e && Ic(e));
  }).catch(() => {
  });
}
function ra(e) {
  (e.previewActive || Ln !== null || document.querySelector(".drag-preview-image")) && dn(), e.previewActive = !1, S.canvas.dataset.resizePreview = "handles-only";
}
function Il(e) {
  if (!b.document || e.cancelled || !Rc(e)) return;
  const t = e.next, n = y1(b.document, e.ids), r = t ? Tw(e, t) : [], o = r.some(({ origin: p, next: f }) => [
    { x: p.absoluteX, y: p.absoluteY, width: p.width, height: p.height },
    f
  ].some((h) => {
    const m = Tf({ ...h, rotation: p.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = S.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...zn].some((p) => Ue(p.target) && Za(p));
  if (!t || !n || o || !a || i) {
    ra(e);
    return;
  }
  const c = on;
  if (!c || c.key !== ep(e.ids) || !c.baseUrl) {
    ra(e), tp(e.ids).then(() => {
      b.drag === e && Il(e);
    });
    return;
  }
  if (!c.items) {
    ra(e), c.itemsPending ??= (async () => {
      const p = [];
      try {
        for (const f of n) p.push({ id: f.id, url: await nl(po(e.project, e.version, Ao(), { only: [f.id], encode: "fast" })) });
        if (on !== c) {
          for (const f of p) URL.revokeObjectURL(f.url);
          return;
        }
        c.items = p, b.drag === e && Il(e);
      } catch {
        for (const f of p) URL.revokeObjectURL(f.url);
      }
    })();
    return;
  }
  const d = c.items.map((p) => {
    const f = r.find(({ origin: h }) => h.id === p.id);
    return b1(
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
    p.id = "drag-preview-base", p.className = "drag-preview-image", p.alt = "", p.src = c.baseUrl, p.style.objectFit = "contain", S.overlay.before(p);
    for (const f of c.items) {
      const h = document.createElement("img");
      h.className = "drag-preview-image drag-preview-selection", h.dataset.resizePreviewItem = f.id, h.alt = "", h.src = f.url, h.style.objectFit = "contain", S.overlay.before(h);
    }
    S.canvasImage.classList.add("drag-preview-hidden"), ao = [c.baseUrl, ...c.items.map((f) => f.url)], e.previewActive = !0;
  }
  for (let p = 0; p < c.items.length; p += 1) {
    const f = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[p].id)}"]`), h = d[p];
    f.style.transformOrigin = "0 0", f.style.transform = `matrix(${h[0]},${h[1]},${h[2]},${h[3]},${h[4] * s.width / b.document.canvas.width},${h[5] * s.height / b.document.canvas.height})`;
  }
  S.canvas.dataset.resizePreview = "items";
}
function Ic(e) {
  if (!Rc(e)) {
    rp(e);
    return;
  }
  const t = Pw(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ra(e);
    return;
  }
  xR(e, t);
  const n = S.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), Il(e);
}
function Mc(e, t, n) {
  if (e.mode === "resize") {
    Ic(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const r = document.getElementById("drag-preview-selection");
  if (!r) return;
  const o = b.document.canvas;
  r.style.transformOrigin = "0 0", e.mode === "move" ? r.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / o.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / o.height * 100}%)` : (r.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / o.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / o.height * 100}%`, r.style.transform = `rotate(${e.turn}deg)`);
}
function np() {
  const e = S.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function Rw(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), fn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const r = n || e.ctrlKey || e.metaKey;
    return r !== t.free && (t.free = r, Es(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (Iw(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Es(t), !0);
}
function Iw(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function jR() {
  const e = xo(), t = zs(), n = S.canvas.getBoundingClientRect(), r = np(), o = Math.floor((e.left + t.left - n.left) * r), s = Math.floor((e.top + t.top - n.top) * r);
  return {
    x: o,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * r) - o,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * r) - s
  };
}
function wm(e) {
  const { snap: t, guides: n, margins: r } = Co();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const o = Uf(b.document), s = jR(), a = `${Kn}:${n}:${r}:${Object.values(s).join()}:${o === b.document.canvas ? "" : JSON.stringify(o.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: yb({ canvas: o, layers: Te(b.document), moving: new Set(e.ids), guides: n, margins: r, view: s }) }), e.snap.lines;
}
function xm({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const r = yb({ canvas: n.canvas, layers: Te(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((o) => rP(r, o));
  };
}
function SR(e) {
  if (!b.document || !Ue(e)) return !1;
  const t = Oe(Te(b.document)), n = e.ids.flatMap((r) => {
    const o = t.find(({ layer: p }) => p.id === r), s = o ? Zf(t, o.parent) : null;
    if (!o || !s || !Tt(o.layer)) return [];
    const { x: a, y: i, width: c, height: d } = o.layer.transform;
    return [{ layer: o.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Ew(n)), !0);
}
function rp(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  b.drag ? fn() : wo(), !t && (Db(), ve(u("status.layersChanged"), "error"));
}
function Mw() {
  const e = b.drag ?? Lt;
  if (!(!e || !b.document)) {
    if (!e.basis || !Fs(e.basis, Ot(b.document)) || !SR(e)) {
      rp(e);
      return;
    }
    if (e.version = Ie(b.document), e.snap = void 0, b.drag !== e) return Ic(e);
    !e.previewActive && e.mode !== "resize" && tp(e.ids).then(() => {
      b.drag === e && xu(e);
    }), e.moved && Es(e);
  }
}
let Xs = { key: "", nodes: [] };
function Aw(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: r, at: o }) => `${r}${o}`).join();
  if (!(n === Xs.key && Xs.nodes.every((r) => r.isConnected))) {
    for (const r of Xs.nodes) r.remove();
    Xs = { key: n, nodes: e.map(({ axis: r, at: o }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${r}`, s.dataset.position = String(o), s.dataset.paper = H0(t.background) ? "dark" : "light", s.style[r === "vertical" ? "left" : "top"] = lg(t, { axis: r, position: o }), s;
    }) }, S.overlay.append(...Xs.nodes);
  }
}
function Es(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && Iw(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= nP)) return;
  const n = S.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const r = np(), { start: o } = e, s = (d, p, f, h) => r === o.scale ? (d - p - (f - h)) * r : (d - f) * r - (p - h) * o.scale;
  let a = s(e.pointer.x, e.startX, n.left, o.left), i = s(e.pointer.y, e.startY, n.top, o.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = oP(e.box, a, i, wm(e), Bh * r));
  else if (e.mode === "resize") {
    const d = wm(e);
    d && ({ dx: a, dy: i, marks: e.marks } = sP(e.box, e.handle ?? "se", a, i, { ratio: Pa(e), centre: e.alt }, d, Bh * r));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, p = { x: (e.startX - o.left) * o.scale - d.x, y: (e.startY - o.top) * o.scale - d.y };
    e.turn = (Math.atan2(p.y + i, p.x + a) - Math.atan2(p.y, p.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Mc(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? aP(e.next, e.marks) : [];
  }
  Aw(e.marks);
  const c = S.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function Lw(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(Oe(Te(b.document)).map(({ layer: n, parent: r }) => [n.id, r]));
  return e.filter((n) => {
    for (let r = t.get(n); r; r = t.get(r)) if (e.includes(r)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Es(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Es(t, e), b.drag !== t)) return;
  if (Aw([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Ic(t), b.drag = null, Lt = t, Ta(t), await t.measurement?.pending, Lt !== t) return;
    if (!Rc(t)) {
      rp(t);
      return;
    }
    if (t.invalid) {
      wo();
      return;
    }
    const s = Pw(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      wo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Lt = null, dn(), ht();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Tw(t, s)) {
      const d = c.x - i.absoluteX, p = c.y - i.absoluteY;
      (d !== 0 || p !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: p }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Lt = null, !a.length) {
      dn(), ht();
      return;
    }
    Ln = t.previewActive ? t.version + 1 : null, wa = null, await bn("resize selection", a, t, t.basis, xm(t)), delete S.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Ta(t);
  const { x: n, y: r } = t.lastDelta ?? { x: 0, y: 0 }, o = t.mode === "move" ? n === 0 && r === 0 ? [] : Lw(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: r })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!o.length) {
    Ln === null && dn();
    return;
  }
  Ln = Ie(b.document) + 1, wa = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + r } : null, bn(t.mode === "move" ? "move selection" : "rotate selection", o, t, t.basis, xm(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && fn();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && fn();
}, !0);
window.addEventListener("blur", fn);
function Ns() {
  if (!b.document) return [];
  const e = Oe(Te(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Dn().includes(t.id)) return [];
    const r = Jf(e, n);
    return r ? [{
      layer: t,
      x: t.transform.x + r.x,
      y: t.transform.y + r.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function jm(e = Ns()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Sc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function $w(e = Ns()) {
  return e.length === 0 ? null : Sc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function op(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function xo() {
  const e = S.stageViewport.getBoundingClientRect();
  return {
    left: e.left + S.stageViewport.clientLeft,
    top: e.top + S.stageViewport.clientTop,
    width: S.stageViewport.clientWidth,
    height: S.stageViewport.clientHeight
  };
}
function kR() {
  const e = xo();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function Dw() {
  if (!b.document) return;
  bl.reposition(), S.stageViewport.classList.add("has-canvas"), S.stageViewport.classList.toggle("at-fit", b.zoom === null), S.stage.classList.add("has-canvas");
  const e = zs(), t = Rf(b.document.canvas, b.zoom ?? Xa(e)), n = xo();
  gu = { width: n.width, height: n.height };
  const r = qy(n, e, uw, window.devicePixelRatio || 1), o = Qb(r, Zb(t));
  Gf = { insets: e, margins: o, pasteboard: r }, Sl = t.scale, lo = t, yo = { x: e.left + o.left, y: e.top + o.top }, S.canvas.style.width = `${t.width}px`, S.canvas.style.height = `${t.height}px`, S.canvas.style.margin = `${o.top}px ${o.right}px ${o.bottom}px ${o.left}px`, S.canvas.style.setProperty("--canvas-scale", String(t.scale)), S.stage.style.width = `${e.left + o.left + t.width + o.right + e.right}px`, S.stage.style.height = `${e.top + o.top + t.height + o.bottom + e.bottom}px`, ew(t);
}
function CR() {
  S.stageViewport.classList.remove("has-canvas", "at-fit"), S.stage.classList.remove("has-canvas"), S.stage.style.width = "", S.stage.style.height = "", S.canvas.style.margin = "";
}
let Sd = null;
function ER() {
  const e = window.devicePixelRatio || 1;
  if (Sd?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Sd = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Sd;
}
function NR() {
  if (!b.document) return { x: 0, y: 0 };
  const e = zs(), t = Rf(b.document.canvas, b.zoom ?? Xa(e));
  return {
    x: e.left + (S.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (S.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function sp(e) {
  const t = window.devicePixelRatio || 1, n = (r) => Math.round(r * t) / t;
  S.stageViewport.scrollLeft = n(yo.x - e.x), S.stageViewport.scrollTop = n(yo.y - e.y), ir = { left: S.stageViewport.scrollLeft, top: S.stageViewport.scrollTop }, Os(!0);
}
function ei() {
  if (!b.document || !ir) return !1;
  const e = S.stageViewport.scrollLeft, t = S.stageViewport.scrollTop;
  return Math.abs(e - ir.left) < 0.75 && Math.abs(t - ir.top) < 0.75 ? !1 : (ir = { left: e, top: t }, b.pan = { x: yo.x - e, y: yo.y - t }, !0);
}
function ap(e) {
  const t = e === null ? u("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  S.zoomValue.textContent !== t && (S.zoomValue.textContent = t);
}
function Ps() {
  b.document && (Xn(), ei(), Dw(), sp(b.pan ?? NR()), ap(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(Xa() * 100)) }) : u("canvas.zoomResetFit"), Os());
}
function Ac() {
  !b.document || S.canvas.hidden || (b.zoom === null && (b.pan = null), Ps(), xr());
}
function Ow() {
  pr !== 0 && window.cancelAnimationFrame(pr), pr = 0, Dt = null, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), window.clearTimeout(_r), _r = 0, Ya.clearWaiting(), sr.clearWaiting(), vu = null, ir = null, Gf = null, lo = null, Ht.layout(null), Rn();
}
function xr() {
  window.clearTimeout(_r), _r = window.setTimeout(() => {
    _r = 0, Xn(), YT(), Os(), Rn();
  }, qT), Rn();
}
function Lc() {
  if (!b.document || S.canvas.hidden) return null;
  const e = Dt;
  if (e) {
    if (e.stale) {
      const r = S.canvas.getBoundingClientRect();
      e.left = r.left - e.painted.x, e.top = r.top - e.painted.y, e.view = xo(), e.stale = !1;
    }
    return e;
  }
  const t = op(S.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = Ja();
  return Dt = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: xo(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, S.canvas.classList.add("camera-moving"), Dt;
}
function zw(e) {
  const t = Gf;
  if (!t || !b.document) return;
  const n = e.zoomed ? Rf(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let r = e.view, o = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = ER();
    r = { ...r, width: Math.max(1, r.width - i.x), height: Math.max(1, r.height - i.y) }, o = qy(r, t.insets, uw, window.devicePixelRatio || 1);
  } else e.zoomed && (o = t.pasteboard);
  e.zoomed && "scale" in n && (o = Qb(o, Zb(n)));
  const s = R1(r, n, t.insets, o), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function Fw() {
  pr === 0 && (pr = window.requestAnimationFrame(() => {
    pr = 0, PR();
  }));
}
function PR() {
  const e = Dt;
  e && (S.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && ap(e.zoom), Os(!0));
}
function TR(e, t, n) {
  const r = Lc();
  r && (_w(r, r.zoom * e, t, n), Fw(), xr());
}
function _w(e, t, n, r) {
  const o = ul(t), s = o / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = r - e.top - (r - e.top - e.y) * s, e.zoom = o, e.zoomed = !0), zw(e);
}
function RR(e, t) {
  const n = Lc();
  if (!n) {
    S.stageViewport.scrollLeft -= e, S.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && DT(), n.x += e, n.y += t, zw(n), Fw(), xr();
}
function Xn() {
  const e = Dt;
  e && (e.stale && Lc(), Dt = null, pr !== 0 && window.cancelAnimationFrame(pr), pr = 0, S.canvas.style.transform = "", S.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, Dw(), sp(b.pan), ap(b.zoom), S.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(Xa() * 100)) }) : u("canvas.zoomResetFit"), Rn()));
}
function _s(e, t = kR()) {
  if (!b.document) return;
  if (Xn(), e === null) {
    b.zoom = null, b.pan = null, Ps(), xr();
    return;
  }
  const n = Lc();
  n ? (_w(n, e, t.x, t.y), n.zoomed = !0, n.zoom = ul(n.zoom), Xn()) : (b.zoom = ul(e), Ps()), xr();
}
function jo(e) {
  const t = lt();
  if (!b.document || !t) return;
  const n = Oe(Te(b.document)), r = n.find(({ layer: x }) => x.id === e), o = r?.layer;
  if (o?.type !== "text" || !Tt(o)) return;
  const s = Jf(n, r?.parent ?? null), a = Lo(t);
  if (!s || !a) return;
  S.overlay.querySelector(".inline-text-editor")?.remove();
  const i = IR(t, o.id), c = Ni.get(i), d = c !== void 0 && c.from !== o.text, p = document.createElement("textarea");
  p.className = "inline-text-editor", p.value = c?.text ?? o.text, p.setAttribute("aria-label", u("canvas.editText")), p.dataset.i18nAttr = "aria-label:canvas.editText", p.style.left = `${(o.transform.x + s.x) / b.document.canvas.width * 100}%`, p.style.top = `${(o.transform.y + s.y) / b.document.canvas.height * 100}%`, p.style.width = `${o.transform.width / b.document.canvas.width * 100}%`, p.style.height = `${o.transform.height / b.document.canvas.height * 100}%`, p.style.transformOrigin = "center", p.style.transform = `rotate(${o.transform.rotation ?? 0}deg)`, p.style.fontFamily = o.fontFamily, p.style.fontSize = `max(12px, calc(${o.fontSize}px * var(--canvas-scale, 1)))`, p.style.lineHeight = String(o.lineHeight ?? 1.2), p.style.textAlign = o.align ?? "left", p.style.color = kT(o.color) ?? "#000000", S.overlay.append(p);
  const f = document.createElement("p");
  d && (f.id = "text-draft-warning", f.className = "inline-text-warning", f.setAttribute("role", "alert"), f.dataset.i18n = "status.textDraftOld", f.textContent = u("status.textDraftOld"), f.style.left = p.style.left, f.style.top = p.style.top, p.setAttribute("aria-describedby", f.id), S.overlay.append(f));
  const h = b;
  h.editingText = { id: o.id, original: o.text }, yn.add(a), p.focus(), p.select();
  let m = !1, v = c !== void 0;
  p.addEventListener("input", () => {
    v = !0;
  });
  const y = (x) => {
    if (m) return;
    m = !0;
    const w = p.value;
    if (p.remove(), f.remove(), h.editingText = null, Ml = null, yn.delete(a), x === "leave" && d && w !== o.text) {
      Ni.set(i, { text: w, from: c.from }), ve(u("status.textKept"), "error"), ht();
      return;
    }
    if (Ni.delete(i), x === "discard" || !v) return ht();
    be("edit text", { op: "update", id: o.id, text: w }, (C) => {
      const j = b.document && Ue(t) ? b.document : null, k = j && Oe(Te(j)).find((E) => E.layer.id === o.id)?.layer;
      if (!(k?.type === "text" && k.text === w)) {
        if (j && !k) {
          ve(u("status.textLayerGone", { text: w }), "error");
          return;
        }
        Ni.set(i, { text: w, from: o.text }), k?.type === "text" && !b.drag && !Lt && !b.editingText && !Et.size && jo(k.id), b.editingText?.id !== o.id ? ve(u("status.textKept"), "error") : C instanceof ke && C.code === "versionConflict" && ve(u("status.textKeptOpen"), "error");
      }
    }, t, a);
  };
  Ml = () => y("leave"), p.addEventListener("keydown", (x) => {
    x.key === "Escape" ? (x.preventDefault(), y("discard")) : x.key === "Enter" && (x.ctrlKey || x.metaKey) && (x.preventDefault(), y("save"));
  }), p.addEventListener("blur", () => y("leave"));
}
let Ml = null;
const Ni = /* @__PURE__ */ new Map(), IR = (e, t) => `${e.project}
${e.document}
${t}`;
function ti(e) {
  let t = Da() ? en.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ue(t.target) && Oe(Te(n)).some(({ layer: o }) => t.ids.includes(o.id))) && (fg(!1), t = void 0), !t) return al(() => Sm(e, null));
  const r = Br;
  Br = t;
  try {
    al(() => Sm(St(), t));
  } finally {
    Br = r;
  }
}
function Sm(e, t) {
  for (const s of kd) s();
  kd = [];
  const n = Ns(), r = jm(n);
  if (!r || e.length === 0) return;
  const o = [
    ["X", r.x, "x"],
    ["Y", r.y, "y"],
    ["W", r.width, "width"],
    ["H", r.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of o) {
    const c = Jt(S.positionFields, {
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
      const f = Ns(), h = jm(f), m = St();
      if (!h) return;
      const v = i === "rotation" ? m[0]?.transform.rotation ?? 0 : h[i];
      if (Math.round(v * 10) / 10 !== p)
        if (i === "x" || i === "y") {
          const y = i === "x" ? p - h.x : 0, x = i === "y" ? p - h.y : 0;
          bn("position selection", m.map((w) => ({ op: "move", id: w.id, dx: y, dy: x })));
        } else if (i === "rotation" && m[0])
          be("rotate layer", { op: "rotate", id: m[0].id, degrees: p });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: w, transform: { height: C } } = m[0], j = Math.max(1, p);
            go("resize text box", async (k, E) => {
              const M = await cg(k.project, w, p).then((A) => Math.max(1, Math.ceil(A.height)), () => C);
              return ug(
                k.project,
                at(k),
                "resize text box",
                [{ op: "resize", id: w, width: j, height: M }],
                Ie(E),
                Ct(E)
              );
            });
            return;
          }
          const y = {
            ...h,
            width: i === "width" ? Math.max(1, p) : h.width,
            height: i === "height" ? Math.max(1, p) : h.height
          }, x = [];
          for (const w of f) {
            const C = f.length === 1 ? {
              x: w.x,
              y: w.y,
              width: i === "width" ? y.width : w.width,
              height: i === "height" ? y.height : w.height
            } : Oy(w, h, y), j = C.x - w.x, k = C.y - w.y;
            (j || k) && x.push({ op: "move", id: w.layer.id, dx: j, dy: k }), x.push({
              op: "resize",
              id: w.layer.id,
              width: C.width,
              height: C.height
            });
          }
          bn("resize selection", x);
        }
    };
    kd.push(c);
  }
}
let kd = [];
function jr(e) {
  const t = e ?? !Da();
  if (fg(t), !t) return;
  br("popover"), ti(St());
  const r = S.inspector.querySelector(".position-button")?.getBoundingClientRect(), o = S.inspector.getBoundingClientRect().left + 8, s = S.structure.getBoundingClientRect().left, a = (r?.right ?? o + 320) - 320;
  S.positionPopover.style.left = `${Math.max(o, Math.min(s - 332, a))}px`, S.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (r?.bottom ?? 100) + 8)}px`, S.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const Bw = "assemblash-layer-clipboard-v1";
function Al() {
  if (!b.project || !b.document || Dn().length === 0) return !1;
  const e = Oe(Te(b.document)), t = new Set(Dn()), n = e.filter(({ layer: r, parent: o }) => t.has(r.id) && (!o || !t.has(o))).map(({ layer: r }) => structuredClone(r));
  return sessionStorage.setItem(Bw, JSON.stringify({ project: b.project, layers: n })), ve(Fe("editor.copiedLayers", n.length)), n.length > 0;
}
function Vw() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(Bw) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function Hw() {
  const e = Vw();
  if (!e || !b.project) {
    ve(u("editor.nothingToPaste"), "error");
    return;
  }
  bn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Ll(e = "delete selection") {
  const t = St();
  t.length === 0 || t.some((n) => !Tt(n)) || bn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Pi(e) {
  const t = Dn()[0];
  if (!b.document || !t || Dn().length !== 1) return;
  const n = (r) => {
    const o = Oe(Te(r)), s = o.find(({ layer: f }) => f.id === t);
    if (!s || !Tt(s.layer)) return null;
    const a = s.parent ? o.find(({ layer: f }) => f.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Te(r), c = i.findIndex((f) => f.id === t), d = i.length - 1, p = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return p === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: p } : { at: "root", index: p } };
  };
  !zn.size && !n(b.document) || be(`send ${e}`, n);
}
function Ra(e, t) {
  Zt.open($c(St(), br("menu")), e, t);
}
function $c(e, t) {
  const n = e.length > 0 && e.every(Tt), r = e.length === 1 ? e[0] : null, o = [], s = (c, d, p, f = !1, h) => {
    o.push({ kind: "item", key: c, icon: d, disabled: f, run: () => {
      wr(t, p, h);
    } });
  }, a = () => {
    o.push({ kind: "separator" });
  };
  r?.type === "text" && (s("context.editText", "ph-pencil-simple", () => jo(r.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    Al() && Ll("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Al();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", Hw, !Vw(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    bn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Ll(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => Pi("front"), !r || !n), s("context.bringForward", "ph-arrow-up", () => Pi("forward"), !r || !n), s("context.sendBackward", "ph-arrow-down", () => Pi("backward"), !r || !n), s("context.sendBack", "ph-arrow-line-down", () => Pi("back"), !r || !n), a(), s("context.group", "ph-stack", () => {
    be("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    r && be("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    r && c[0] ? be(i ? "unlock layer" : "lock layer", c[0]) : c.length && bn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => xs(c, !0) !== null)), s(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && be(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !n), s("context.rename", "ph-pencil-simple", () => {
    if (!r) return;
    Jr("layers");
    const c = S.layers.querySelector(`[data-id="${CSS.escape(r.id)}"]`);
    c && (c.focus(), c.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 })));
  }, !r || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Uo("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Uo("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Uo("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Uo("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Uo("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Uo("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    be("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    be("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), o;
}
function Uo(e) {
  if (!b.document) return;
  const t = St(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    be("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const r = $w(Ns());
  if (!r) return;
  let o = 0, s = 0;
  e === "left" && (o = -r.x), e === "centerHorizontal" && (o = b.document.canvas.width / 2 - (r.x + r.width / 2)), e === "right" && (o = b.document.canvas.width - (r.x + r.width)), e === "top" && (s = -r.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (r.y + r.height / 2)), e === "bottom" && (s = b.document.canvas.height - (r.y + r.height)), (o !== 0 || s !== 0) && be("align layer to canvas", { op: "move", id: t[0].id, dx: o, dy: s });
}
function $l(e) {
  fn(), He("open", () => oi(e), "read");
}
const ni = /* @__PURE__ */ new Map();
let qw = [];
function Dc(e) {
  return e.record.state.document?.name ?? ni.get(e.id) ?? e.id;
}
const Ww = Z("project-tabs-root"), uo = new Mb(Ww, () => !Et.active && _b()), MR = QN({
  images: uo,
  activate: (e) => {
    de.active?.id !== e && (fn(), He("switch tab", () => oi(e), "read"));
  },
  close: (e) => {
    fn(), He("close tab", () => LR(e));
  },
  move: (e, t) => {
    de.move(e, t) && (Sn(), mr());
  }
}, Ww);
function Sn() {
  MR.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Dc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), S.home.setAttribute("aria-pressed", String(de.active === null));
}
async function AR(e) {
  const n = (await _m(e)).pages.map((s) => s.project), r = HN(n, de.all.map((s) => s.id));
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
    for (const s of r.toOpen) o.push([s, await Hu(s, Gr(s))]);
  } catch (s) {
    for (const [a] of o) await ig(a).catch(() => !1);
    throw s;
  }
  ri();
  for (const [s, a] of o) {
    const { entry: i } = de.open(s, () => zf(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(r.order), de.setGroup(e, r.pages), await Ts(de.find(r.pages[0])), mr(), ve(u("pageSets.opened", { set: e, count: r.pages.length }));
}
let ju = Promise.resolve();
function Uw(e) {
  e.layerQuery = xa, e.historySnapshot = In, e.activeDock = ys, e.addSection = S.addPanel.classList.contains("collapsed") ? null : Ma, e.templateDraft = vr.draft(), e.templateOpen = e.addSection === "add-template-section" && S.openTemplates.hidden, wt?.keep();
}
qn.configure({
  status: Hf,
  discard: hb,
  canSave: zN,
  failedWrites: () => lu,
  async save(e, t) {
    const n = await Et.outcome("save tabs", async () => {
      if (lu !== t || b.drag || Lt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...vs.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      Xn(), ei(), de.active && Uw(de.active.record);
      const r = Kw();
      await ju, await sg(r);
      const o = Lf(await Ym());
      if (o.active !== r.active || JSON.stringify(o.projects) !== JSON.stringify(r.projects))
        throw new Error("the workspace did not confirm the open tabs");
      ON({
        identity: e,
        active: r.active,
        home: !de.active,
        runs: [...vs.values()],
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
function Kw() {
  const e = de.serialize();
  return e.active === null && un !== null && de.has(un) && (e.active = un), e;
}
function mr() {
  const e = Kw();
  ju = ju.then(() => sg(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ri() {
  Wn.close(), XR(), Ml?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  fn(), yr.cancel(), Xn(), ei(), Ow(), Uw(t), b.drag = null, Zt.close(), jr(!1), dn(), Gw(), qi++, mu++, yu++, Pr.clear();
}
function Gw() {
  Cl(null), Ui = null, delete S.canvasImage.dataset.previewName, kl = null, hr = null, Ss();
}
function fo(e) {
  e?.id !== b.project && ar.close(), de.activate(e?.id ?? null), e && (_u(e.id), $n.snapshot().visible && ($n.hide(), Ma === "add-fonts-section" && Jn()), S.canvasEmpty.hidden = !0), un = null;
  const t = e?.record;
  if (b = t?.state ?? Of(null), Xd(null), jb(b.document), rg(b.project, b.document), xa = t?.layerQuery ?? "", In = t?.historySnapshot ?? null, ys = t?.activeDock ?? "layers", t && !km) {
    km = !0;
    const n = Zs("view");
    if ((n === "history" || n === "activity" || n === "properties") && (ys = n), !wn()) {
      const r = Zs("drawer");
      r === "closed" ? t.addSection = null : r && Ia.some(([o]) => o === r) && (t.addSection = r);
    }
    S.structure.classList.toggle("dock-closed", Zs("dock") === "closed"), S.dockToggle.setAttribute("aria-expanded", String(zc())), ku = Zs("panels") === "hidden";
  }
  if ($o(), Xr.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Jn();
    else if (t.addSection !== Ma || S.addPanel.classList.contains("collapsed")) {
      const n = Ia.find(([r]) => r === t.addSection);
      n && Bs(n[0], n[2]);
    }
  }
  Sn();
}
async function oi(e) {
  const t = de.active, n = un;
  if (e && !de.has(e) && !dp()) return;
  if (t && t.id === e) {
    b.selection = [], dn(), await Su();
    return;
  }
  if (ri(), e === null) {
    fo(null), ls(), mr();
    return;
  }
  const r = de.find(e);
  if (r) {
    await Ts(r), mr();
    return;
  }
  const { entry: o } = de.open(e, () => zf(e));
  try {
    fo(o), await Su();
  } catch (s) {
    throw de.close(o.id), fo(null), un = n, t && de.has(t.id) ? await Ts(t).catch(() => ls()) : ls(), s;
  }
  Sn(), mr();
}
async function Ts(e) {
  fo(e);
  const t = e.record;
  if (!b.document) {
    await Su(t.templateDraft);
    return;
  }
  try {
    await Rt();
  } catch (n) {
    throw Mo(b.document), n;
  }
  await vr.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Fc(t.templateOpen), Oc(), Sn(), ve(u("projects.opened", { name: Dc(e) }));
}
async function LR(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Dc(t), r = de.active === t;
  r && ri();
  const { next: o } = de.close(e);
  un === e && (un = de.all[0]?.id ?? null), uo.forget(e), Sn();
  const s = Bu(e);
  r && await pw(), await s, Wf(e), await ig(e), r && (o ? await Ts(o) : (fo(null), ls())), mr(), ve(u("tabs.closed", { name: n }));
}
async function $R(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && ri();
  const { next: r } = de.close(e);
  un === e && (un = de.all[0]?.id ?? null), uo.forget(e), Bu(e), Wf(e), ql(e, null), n && (r ? await Ts(r) : (fo(null), ls())), Sn(), mr();
}
async function DR(e, t, n) {
  const r = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Lf(t);
  for (const s of r.projects)
    if (!(de.has(s) || e && e.size <= Ir && !e.has(s)))
      try {
        const a = await Hu(s, await Cc(s));
        za(s, at({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => zf(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : ul(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((p) => ({ ...p, key: su().key })), vs.set(kc(d.capture), d));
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
  Sn(), mr();
}
function Oc() {
  S.renameProject.disabled = !b.project, S.duplicateProject.disabled = !b.project, S.deleteProject.disabled = !b.project, S.reload.disabled = !b.project;
}
async function Su(e = null) {
  try {
    await Rt();
  } catch (t) {
    const n = t instanceof ke ? t.details : null, r = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof ke) || t.code !== "projectLocked" || r === null || !b.project)
      throw t;
    const o = ni.get(b.project) ?? b.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: r, tab: o }))) throw t;
    await O0(b.project, r), await Rt(), ve(u("projects.recovered"));
  }
  if (await vr.projectChanged(e), Oc(), Sn(), ve(u("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await z0(b.project);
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
S.reload.addEventListener("click", () => {
  He("reload", async () => {
    await Rt(), ve(u("projects.refreshed"));
  }, "read");
});
S.newProject.addEventListener("click", () => {
  Xr.setOpen(!1), Wb.open();
});
let un = null;
async function Yw() {
  const e = de.active;
  e && (ri(), fo(null), un = e.id, ls());
}
function ip() {
  if (!de.active) {
    S.canvasEmpty.scrollTop = 0;
    return;
  }
  fn(), He("home", Yw, "read");
}
S.home.addEventListener("click", ip);
Z("home-logo").addEventListener("click", ip);
S.agents.addEventListener("click", () => {
  uu.open();
});
const Ia = [
  ["add-text-section", "toolbar.textButton", S.addText],
  ["add-shape-section", "toolbar.elementsButton", S.addShape],
  ["add-upload-section", "toolbar.uploadsButton", S.addImage],
  ["add-template-section", "toolbar.templatesButton", S.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", S.addFonts]
];
function Xw(e) {
  for (const t of [S.selectTool, S.addText, S.addShape, S.addImage, S.templatesToggle, S.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Ma = "add-text-section", km = !1, ku = !1;
function wn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function zc() {
  return wn() ? S.structure.classList.contains("mobile-open") : !S.structure.classList.contains("dock-closed");
}
function Qn(e) {
  e && Kr(!1, !1), wn() ? S.structure.classList.toggle("mobile-open", e) : (S.structure.classList.toggle("dock-closed", !e), b.project && Is("dock", e ? "open" : "closed")), S.dockToggle.setAttribute("aria-expanded", String(zc()));
}
function as() {
  return S.workspace.classList.contains("panels-hidden");
}
function Kr(e, t = !0) {
  if (e === as() || e && S.canvas.hidden) return;
  const n = document.activeElement, r = S.templatesPanel, o = n instanceof HTMLElement && [S.addPanel, S.structure, S.inspector, document.getElementById("selection-tools-root"), S.selectTool.closest(".toolrail"), S.positionPopover, r].some((s) => s?.contains(n));
  S.workspace.classList.toggle("panels-hidden", e), b.project && Is("panels", e ? "hidden" : "shown"), j0(e), e && (jr(!1), r.classList.contains("open") && (vr.setOpen(!1), S.openTemplates.hidden = !1), o && (S.canvas.hidden ? S.panelsToggle.getClientRects().length > 0 ? S.panelsToggle : S.home : S.canvas).focus()), t && ve(e ? u("panels.hiddenStatus", { keys: Zm("panels.toggle") }) : u("panels.shownStatus"));
}
let ca = null;
function Bs(e = "add-text-section", t = S.addText) {
  Kr(!1, !1), Ma = e, b.project && !wn() && Is("drawer", e), ws.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !S.addPanel.contains(n) ? ca = n : (S.addPanel.classList.contains("collapsed") || !ca) && (ca = t), S.addPanel.classList.remove("collapsed"), wn() && Qn(!1);
  const r = Ia.find(([o]) => o === e)?.[1] ?? "toolbar.textButton";
  S.addPanelTitle.dataset.i18n = r, S.addPanelTitle.textContent = u(r);
  for (const [o] of Ia) {
    const s = document.getElementById(o);
    s && (s.hidden = o !== e);
  }
  Fc(e === "add-template-section"), S.addPanel.scrollTop = 0, Xw(t);
}
function Fc(e = !0) {
  const t = e && vr.isVisible();
  vr.setOpen(t), S.openTemplates.hidden = t;
}
function Jn() {
  b.project && !wn() && Is("drawer", "closed"), ws.setVisible(!1), S.addPanel.classList.add("collapsed"), Xw(S.selectTool);
}
function OR() {
  const e = ca;
  Jn(), ca = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : S.canvas.hidden || S.canvas.focus();
}
S.addPanelClose.addEventListener("click", Jn);
S.addText.addEventListener("click", () => Bs("add-text-section", S.addText));
S.addShape.addEventListener("click", () => Bs("add-shape-section", S.addShape));
S.addImage.addEventListener("click", () => Bs("add-upload-section", S.addImage));
S.templatesToggle.addEventListener("click", () => Bs("add-template-section", S.templatesToggle));
S.addFonts.addEventListener("click", () => {
  He("fonts", () => So(), "read");
});
async function So(e = !1) {
  Bs("add-fonts-section", S.addFonts), await ws.reload(), e && ws.focusInstall();
}
async function zR(e) {
  try {
    return ((await Bm()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class lp extends Error {
}
async function FR(e) {
  const t = lt();
  t && await Qa(`add ${e}`, Cs(t, []), (n, r) => _R(e, n, r), {
    done: ({ created: n }) => {
      const r = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ve(u("editor.addedText", { preset: u(r) }));
      const [o] = n ?? [];
      o && b.selection.join() === o && jo(o);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (n) => {
      n instanceof lp && So(!0).catch((r) => qt("fonts", r));
    }
  });
}
async function _R(e, t, n) {
  const r = await Q0(), o = (e === "caption" ? await zR(r) : void 0) ?? r[0];
  if (!o) throw new lp();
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
  return Eo(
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
    Ie(n),
    !1,
    Ct(n)
  );
}
async function BR(e, t, n) {
  const r = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], o = {
    x: Math.round((n.canvas.width - r.width) / 2),
    y: Math.round((n.canvas.height - r.height) / 2),
    width: r.width,
    height: r.height
  }, s = e === "line" ? { stroke: { color: zb, width: Fb } } : { fill: Ff }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Eo(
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
    Ie(n),
    !1,
    Ct(n)
  );
}
async function VR(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Eo(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: Ff
    },
    Ie(n),
    !1,
    Ct(n)
  );
}
S.addPanel.addEventListener("click", (e) => {
  const t = e.target, r = t.closest("[data-text-preset]")?.dataset.textPreset, o = lt();
  r && FR(r);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    go(
      `add ${s}`,
      (i, c) => BR(s, i, c),
      o,
      () => ve(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && o && Ka("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    go("add path", (i, c) => VR(a, i, c), o, () => ve(u("editor.addedPath")));
  });
});
S.undo.addEventListener("click", () => Jw("undo"));
S.redo.addEventListener("click", () => Jw("redo"));
let Cm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Cm = t : (t || Cm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Jw(e) {
  if (ar.isOpen() || !b.project) return;
  const t = Et.lastWrite, n = ar.count(), r = [...Wi].filter((a) => a.project === b.project).at(-1), o = r && r.direction !== e ? r : null, s = { project: b.project, direction: e, done: !1 };
  Wi.add(s), wl(), Io(e, async (a) => {
    t?.failed || ar.count() !== n || o && !o.done || (await HR(a, e), s.done = ar.count() === n);
  }, !0, !0).finally(() => {
    Wi.delete(s), wl();
  });
}
async function HR(e, t) {
  const n = Qt.get(e);
  for (let r = 0; r < 2; r++) {
    const o = n?.next(t);
    if (o && "take" in o)
      try {
        return await Qw(e, t, o.take);
      } catch (a) {
        if (!Zw(a)) throw a;
      }
    const s = await Cu(e);
    if (!n?.find(s)) return Eu(e, t, s);
  }
  Eu(e, t, await Cu(e));
}
function Zw(e) {
  return e instanceof ke && e.code === "historyStepChanged";
}
async function Cu(e) {
  const t = await ej(e);
  if (!t || t.undoStep === void 0) throw new ke("editorTooOld", "no steps", null);
  return t;
}
function Eu(e, t, n, r = !1) {
  if (b.project !== e) return;
  const o = t === "undo" ? n.undoStep : n.redoStep;
  if (!o) {
    Qt.get(e)?.none(t), ve(u(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === o.pageId);
  Bf.close(), ar.ask({
    direction: t,
    project: e,
    changed: r,
    transaction: o.transaction,
    text: () => ({
      change: X1(o),
      page: o.pageId === void 0 ? u("steps.pageList") : s < 0 ? u("steps.otherPage") : u("pages.pageName", { index: s + 1 }),
      by: Qt.get(e)?.isOwn(o.transaction) ? u("activity.you") : J1(o)
    }),
    confirm: () => {
      Io(t, async (a) => {
        if (a === e)
          try {
            await Qw(e, t, o.transaction);
          } catch (i) {
            if (!Zw(i)) throw i;
            Eu(e, t, await Cu(e), !0);
          }
      }, !0, !0);
    }
  }), He("follow", () => Rt(), "background");
}
async function Qw(e, t, n) {
  const r = Fr(), o = vo(), s = b.document && Ot(b.document), a = await tj(e, t, n);
  if (await Cc(e), b.project !== e) return;
  const i = st.get(e)?.root, c = i && o ? nj(i, r, Fr(), o, a.pageId ?? null) : null;
  if (c?.list) {
    sw(e, r, Fr()), await Rt(c.page), ve(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ve(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== o) await Nc(c.page);
  else {
    const d = s && a.version === Ie(s) + (t === "undo" ? -1 : 1);
    await bu(d ? s : null, a, () => Rt());
  }
}
S.exportButton.addEventListener("click", () => Wn.open());
rj((e, t) => Nu(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), lt);
oj(qR);
function qR(e) {
  go(
    "add asset",
    (t, n) => ex(t, n, e, Ct(n)),
    void 0,
    (t) => ve(u("uploads.addedVersion", { name: bj(e), version: t.version }))
  );
}
function ex(e, t, n, r, o = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = g1(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return Eo(e.project, at(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...o ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Ie(t), !1, r);
}
async function tx(e, t, n) {
  const { asset: r, version: o, previousRevision: s, revision: a } = await $u(e.project, at(e), n);
  if (!s || !a) throw new ke("editorTooOld", "no revision", null);
  if (o !== Ie(t) || s !== Ct(t)) throw new ke("versionConflict", "edit not made", null);
  return { asset: r, revision: a };
}
function nx(e, t, n, r, o) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ue(t) && !Fs(n, Ot(b.document)));
    let c = n ? null : Cs(t, []);
    if (n && !wr(n, () => {
      c = Cs(t, []);
    })) return a(new Error(u(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    Qa(e, c, r, {
      done: o,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? u("status.dialogOld") : d instanceof ke ? d.code === "malformedRequest" ? d.message : $s(d) : d instanceof Aa ? Hb(d) : String(d)))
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
  Bb.insert((t) => nx("insert generated layer", e, null, async (n, r) => {
    const o = await sj(n.project, at(n), t, Ie(r), Ct(r));
    return { ...o, created: [o.layer] };
  }, (n) => ve(u("generated.addedVersion", { version: n.version }))));
});
function Nu(e, t, n, r = lt()) {
  e && go(t === "svg" ? "add vector" : "add image", async (o, s) => {
    S.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await tx(o, s, e);
    return ex(o, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, r, (o) => {
    ve(u("uploads.addedVersion", { name: e.name, version: o.version }));
  }).then((o) => {
    S.uploadFeedback.textContent = u(o ? "uploads.added" : "uploads.failed", { name: e.name });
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
    Nu(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const r = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  Nu(t, t.type === "image/svg+xml" ? "svg" : "image", r);
});
function Jr(e) {
  ys = e, b.project && Is("view", e), Wt();
}
S.historyShortcut.addEventListener("click", () => Jr("history"));
S.dockToggle.addEventListener("click", () => {
  const e = !zc();
  Qn(e), e && (wn() && Jn(), S.layersTab.focus());
});
S.selectTool.addEventListener("click", () => {
  b.document && (Jn(), vr.setOpen(!1), wn() && Qn(!1), S.canvas.focus());
});
S.positionClose.addEventListener("click", () => jr(!1));
S.positionPopover.addEventListener("click", (e) => {
  const t = en.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || wr(t, () => WR(e)) || ti(St());
});
function WR(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Dn().length > 0 && b.document) {
    const a = Ns(), i = $w(a);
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
    const p = [], f = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, h = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const m of St())
      p.push({ op: "move", id: m.id, dx: f - i.x, dy: h - i.y });
    jr(!1), bR(`place layer ${t.title.toLowerCase()}`, p);
    return;
  }
  const r = t?.dataset.layout;
  if (!r || t.disabled || Dn().length === 0) return;
  const o = [...Dn()];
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
  Da() && !S.positionPopover.contains(t) && !S.inspector.contains(t) && jr(!1), Zt.isOpen() && !S.contextMenu.contains(t) && Zt.close();
});
S.openTemplates.addEventListener("click", () => {
  if (!vr.isVisible()) {
    ve(u("editor.noSlotsHint")), Jn(), Jr("properties"), Qn(!0);
    return;
  }
  Fc(!0), S.templatesPanel.scrollIntoView({ block: "nearest" });
});
S.templatesClose.addEventListener("click", () => Fc(!1));
S.zoomOut.addEventListener("click", () => _s(Ja() / 1.2));
S.zoomIn.addEventListener("click", () => _s(Ja() * 1.2));
S.zoomValue.addEventListener("click", () => _s(null));
S.zoom100.addEventListener("click", () => _s(1));
S.zoomFit.addEventListener("click", () => _s(null));
S.panelsToggle.addEventListener("click", () => Kr(!as()));
S.editCanvas.addEventListener("click", () => {
  Zt.close(), b.selection = [], Wt(), ht(), it(), Jr("properties"), Kr(!1, !1), Qn(!0);
});
function rx(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || yr.active || S.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * S.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  TR(n, e.clientX, e.clientY);
}
S.stageViewport.addEventListener("wheel", rx, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) rx(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? S.stageViewport.clientHeight : 1, [n, r] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    S.stageViewport.scrollBy(n * t, r * t);
  }
}, { passive: !1 });
S.stageViewport.addEventListener("scroll", () => {
  !b.document || S.canvas.hidden || !ei() || (Dt && (Dt.stale = !0), xr(), Dt || Os(!0));
}, { passive: !0 });
function ox() {
  S.structure.classList.remove("mobile-open"), wn() && (ws.setVisible(!1), S.addPanel.classList.add("collapsed")), S.dockToggle.setAttribute("aria-expanded", String(zc()));
}
const UR = new MutationObserver(Ac);
for (const e of [S.workspace, S.addPanel, S.structure])
  UR.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Cd = S.statusChromeRoot.querySelector(".notice-stack");
Cd && new ResizeObserver(() => {
  const e = Cd.offsetHeight;
  S.workspace.style.setProperty("--notice-height", `${e}px`), S.workspace.toggleAttribute("data-notice", e > 0), Ac();
}).observe(Cd);
window.addEventListener("resize", () => {
  Ac(), ox();
});
const KR = new ResizeObserver(Ac);
KR.observe(S.stageViewport);
ox();
let Rs = !1, es = null, cp = !1, sx = !1, is = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (cp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  cp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  sx = cp;
}, { capture: !0 });
S.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (is = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
S.stageViewport.addEventListener("pointerleave", () => {
  is = null;
});
S.canvas.addEventListener("blur", () => {
  delete S.canvas.dataset.pointerFocus;
});
function GR() {
  if (!is) return !1;
  const e = document.elementFromPoint(is.x, is.y);
  return e !== null && S.stageViewport.contains(e);
}
function YR(e) {
  e.pointerType !== "touch" && (is = { x: e.clientX, y: e.clientY }), !(!b.document || S.canvas.hidden) && (Dl(e.target) || (S.canvas.dataset.pointerFocus = "", document.activeElement !== S.canvas && S.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  Rw(e) || e.code === "Space" && (Rs && e.preventDefault(), Rs = !1, S.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Rs = !1, S.stageViewport.classList.remove("pan-ready"), es?.();
});
S.stageViewport.addEventListener("pointerdown", (e) => {
  if (YR(e), e.button !== 1 && !(Rs && e.button === 0)) {
    Xn();
    return;
  }
  e.preventDefault(), e.stopPropagation(), es?.();
  let t = { x: e.clientX, y: e.clientY };
  S.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (RR(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, r = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", o), window.removeEventListener("blur", r), S.stageViewport.classList.remove("panning"), es === r && (es = null), Dt && (Xn(), xr());
  }, o = (s) => {
    if (s.pointerId !== e.pointerId || (r(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (i) => {
      i.preventDefault(), i.stopPropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 0);
  };
  es = r, window.addEventListener("pointermove", n), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", o), window.addEventListener("blur", r, { once: !0 });
}, { capture: !0 });
const XR = w1(
  S.stage,
  S.overlay,
  () => !!(b.document && !b.drag && !Lt && !yr.active && !b.editingText && !Rs && !es && !Zt.isOpen() && !Da()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Wt(), it(), ht());
  }
), JR = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', ax = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function ZR() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function QR(e) {
  if (!b.document || S.canvas.hidden || b.editingText || jt.isOpen() || Zt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Dl(t) || t.closest(ax) ? !1 : t === S.canvas || !sx && GR() ? !0 : S.stageViewport.contains(t) && !t.closest(JR);
}
function Dl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function ix() {
  if (b.drag || Lt || b.editingText || jt.isOpen() || io.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", p) => {
    const f = Km.find((h) => h.label === a);
    e.push({
      id: a,
      label: u(a),
      group: u(d),
      icon: i,
      run: c,
      keywords: p,
      hint: f ? Zm(f.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => S.newProject.click()), t("settings.openButton", "ph-gear-six", () => S.settings.click()), t("shortcuts.title", "ph-keyboard", io.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => S.agents.click()), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => So(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", ip), t("export.openButton", "ph-export", () => S.exportButton.click()), t("projects.reloadButton", "ph-arrows-clockwise", () => S.reload.click()), S.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => S.undo.click()), S.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => S.redo.click()), t("shortcuts.panelsToggle", "ph-sidebar", () => S.panelsToggle.click());
    const a = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => S.editCanvas.click(), void 0, a), t("guides.add", "ph-line-segments", () => {
      S.editCanvas.click();
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", Bf.open, void 0, `${a} grid columns layout ${u("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of aj)
      t(c, d, () => Vl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        wn() && Jn(), Qn(!0), Jr(i);
      });
    for (const [, i, c] of Ia)
      c !== S.addFonts && t(i, "ph-plus", () => c.click());
    for (const i of $c(St(), br("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => S.zoomFit.click(), "canvas.zoomLabel");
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
        a !== de.active && $l(a.id);
      }
    });
  for (const a of qw) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => $l(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => up(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of Oe(Te(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: px(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && pp(i.id);
        }
      });
  const r = qf(), o = r?.type === "text" && Tt(r), s = en.get("palette") ?? null;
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
          await So();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Zt.close(), jr(!1), io.open(e);
}
Z("command-palette").addEventListener("click", ix);
window.addEventListener("keydown", (e) => {
  if (io.isOpen() || qn.busy() || e.isComposing || e.defaultPrevented) return;
  if (yr.active) {
    e.preventDefault(), e.key === "Escape" && yr.cancel();
    return;
  }
  if (b.drag) {
    Rw(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && ZR()) return;
  const t = (h) => Rp(h, e).length > 0, n = e.target instanceof Element && e.target.closest(ax);
  if (!n && !jt.isOpen() && !b.editingText && !b.drag && !Lt && (t("commands") || t("shortcuts") && !Dl(e.target))) {
    e.preventDefault(), t("commands") ? ix() : io.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !jt.isOpen() && !Zt.isOpen()) return;
  if (e.key === "Escape" && Lt) {
    e.preventDefault(), wo();
    return;
  }
  const r = Rp("panels.toggle", e);
  if (r.includes("global")) {
    e.preventDefault(), Kr(!as());
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && ma(e.target, Na()) !== null && !e.target.closest("form, .slot-row") || Pc(e.target) && e.target !== Qe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && S.structure.contains(e.target) && !S.canvas.hidden) {
    e.preventDefault(), S.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (Dl(e.target) && !a || nR.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (r.includes("canvas") && e.target === S.canvas && !S.canvas.hidden && !b.editingText && !jt.isOpen() && !Zt.isOpen() && !S.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Kr(!as());
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!QR(e.target)) return;
    Rs = !0, S.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (S.canvas.hidden) return;
    e.preventDefault(), Vl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), (e.shiftKey ? S.redo : S.undo).click();
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Al();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), St().every(Tt) && Al() && Ll("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), Hw();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const h = St();
    h.length && h.every(Tt) && bn("duplicate", h.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const h = St();
    if (e.shiftKey) {
      const m = h.length === 1 && h[0]?.type === "group" ? h[0] : null;
      m && be("ungroup", { op: "ungroup", id: m.id });
    } else h.length > 1 && h.every(Tt) && be("group", { op: "group", ids: h.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const h = S.canvas.getBoundingClientRect();
    Ra(h.left + h.width / 2, h.top + h.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Zt.isOpen()) {
      Zt.close(), S.canvas.focus();
      return;
    }
    if (jt.isOpen()) {
      jt.close();
      return;
    }
    if (!S.addPanel.classList.contains("collapsed") && !as()) {
      e.preventDefault(), OR();
      return;
    }
    b.selection = [], Zt.close(), jr(!1), Wt(), ht(), it();
    return;
  }
  const i = qf(), c = St();
  if (t("edit") && i?.type === "text" && Tt(i)) {
    e.preventDefault(), jo(i.id);
    return;
  }
  if (c.length === 0 || c.some((h) => !Tt(h))) return;
  if (t("delete")) {
    e.preventDefault(), Ll();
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
    const h = Lw(c.map((v) => v.id)), m = lt();
    bn("nudge selection", h.map((v) => ({ op: "move", id: v, dx: f[0], dy: f[1] })), m, Lo(m, h));
  }
});
function ls() {
  fn(), Kr(!1, !1), Fu(null), S.canvas.hidden = !0, S.canvasControlsRoot.hidden = !0, S.canvasHints.hidden = !0, Ow(), CR(), Gw(), Ma === "add-fonts-section" && Jn(), vr.setOpen(!1), S.canvasEmpty.hidden = !1, $n.show(), Oc(), Zo(S.undo, !1), Zo(S.redo, !1), S.version.textContent = "–", Wt(), ht(), it();
}
function dp() {
  return de.size < gs ? !0 : (ve(u("home.tabLimit", { max: gs }), "error"), !1);
}
async function lx(e) {
  try {
    return await _c(e), !0;
  } catch (t) {
    const n = t instanceof ke ? $s(t) : String(t);
    return ve(u("home.createdClosed", { id: e, error: n }), "error"), $n.refresh(), !1;
  }
}
async function cx(e, t) {
  try {
    await Promise.all([ia.pause(e), uo.pause(e), Bu(e), pw()]);
    const n = await t();
    return ia.forget(e), uo.forget(e), $n.forget(e), ni.delete(e), n;
  } catch (n) {
    throw _u(e), ia.resume(e), uo.resume(e), n;
  }
}
function dx(e, t) {
  Ka("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const r = await cx(e, () => ij(e, n));
      ve(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const o = de.find(e);
      o && de.rename(e, r.project) && (o.record.state.project = r.project, _T(e, r.project), Wf(e), ql(e, null), un === e && (un = r.project), _u(r.project), mr()), await _c(), o && de.active === o && (Xr.setCurrentProject(r.project), await Rt()), Sn();
    });
  });
}
let Ed = null;
function up(e, t) {
  Ed?.stop();
  const n = Ed = Et.watchEdits(e);
  Ka("projects.duplicateTitle", "common.name", "projects.duplicate", (r) => {
    Ed = null, He("copy project", async () => {
      if (n.refused) throw new Vf(u("projects.notDuplicated", { reason: qb(n.refused.error) }));
      if (!dp()) return;
      const o = await lj(e, r);
      await lx(o.id) && ve(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    }).finally(n.stop);
  });
}
function ux(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, r = u("projects.deleteConfirm", { name: n });
  window.confirm(r) && He("delete project", async () => {
    await cx(e, () => cj(e)), await $R(e), ve(u("projects.deleted", { name: n })), await _c();
  });
}
S.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (jt.isOpen() && jt.close(), dx(e, b.document?.name ?? null));
});
S.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (jt.isOpen() && jt.close(), up(e, b.document?.name ?? null));
});
S.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (jt.isOpen() && jt.close(), ux(e, b.document?.name ?? null));
});
function Ol(e = Ir + 1) {
  return Hl("", e, { sort: "modified" });
}
async function fx() {
  try {
    Xr.setPageSets(await F0());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function _c(e, t = !1) {
  e && (S.search.value = "");
  const n = S.search.value.trim(), r = await (n ? Hl(n) : Ol());
  fp(r.projects, n, r.unreadable), t || (fx(), e ? await oi(e) : await $n.refresh(n ? void 0 : r));
}
function fp(e, t, n = []) {
  hx = Df({ projects: [...e], unreadable: [...n] }), t || (qw = e);
  for (const r of e) r.name && ni.set(r.id, r.name);
  Xr.setProjects(e, t, b.project, n);
}
let zl = [], lr = [], si = !1, Yi = 0, Xi = !1;
function px(e, t) {
  if (e.name) return e.name;
  const n = Du(e), r = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(r)} ${le(t + 1)}`;
}
function Em(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: r }] of Oe(Te(e)).entries())
    t.set(r.id, px(r, n));
  return t;
}
function $o() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(r) {
    const o = de.find(r.project)?.record.state.document;
    if (!(!o || o.id !== r.documentId))
      return t.has(o) || t.set(o, Em(o)), t.get(o);
  }
  M0({
    agents: zl,
    polling: si,
    workspace: gE(lr, ni, e ? void 0 : n),
    project: e && b.project ? vE(lr, b.project, e.id, In, Em(e)) : []
  });
}
function Pu(e) {
  zl = e, Ad(e.length);
}
async function Nm(e) {
  return b.project !== e.project && await oi(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ve(u("activity.layerMissing"), "error"), !1) : !0;
}
function pp(e) {
  const t = b.document && ng(b.document, e);
  if (!t) {
    ve(u("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], ht(), it(), Wt(), wn() && Qn(!1), Xn();
  const n = Ja(), r = zs();
  b.pan = {
    x: (S.stageViewport.clientWidth + r.left - r.right) / 2 - (t.x + t.width / 2) * n,
    y: (S.stageViewport.clientHeight + r.top - r.bottom) / 2 - (t.y + t.height / 2) * n
  }, sp(b.pan), xr(), S.canvas.focus({ preventScroll: !0 });
}
function eI(e) {
  Io("show page", async (t) => {
    if (await Nc(e.pageId), t !== e.project || b.project !== e.project || b.document?.id !== e.pageId || e.layerId !== null && !ng(b.document, e.layerId)) {
      ve(u("activity.layerMissing"), "error");
      return;
    }
    if (e.layerId !== null) pp(e.layerId);
    else if (e.canvas) {
      S.editCanvas.click();
      const n = () => document.querySelector("#canvas-margins-top");
      for (let r = 0; r < 60 && !n()?.getClientRects().length; r += 1)
        await new Promise((o) => requestAnimationFrame(o));
      n()?.focus(), n()?.scrollIntoView({ block: "center" });
    } else S.canvas.focus({ preventScroll: !0 });
    ve(u("export.reviewReturn"));
  }, !1);
}
g0({
  open() {
    if (!b.project) {
      uj();
      return;
    }
    wn() && Jn(), Qn(!0), Jr("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Nm(e) || pp(e.layerId);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Nm(e)) throw new Vf(Id() === "error" ? Md() : u("activity.layerMissing"));
        try {
          const t = await dj(e.project, e.transaction, e.version);
          ve(u("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof ke && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Rt(), hp(), new ke("agentStepChanged", "step not undone", null)) : t;
        }
        await Rt();
      }
    }, "write", e.project);
  }
});
async function hp() {
  const e = ++Yi, t = lr, n = zl;
  try {
    const r = await fj();
    if (e !== Yi || r.type !== "snapshot") return;
    n === zl && Pu(r.agents);
    const o = lr;
    lr = mE(r.activity, t, o);
    for (const { id: s, record: a } of de.all) {
      const i = lr.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !o.some((c) => c.transaction === i.transaction && c.project === s) && cr(!1, { project: s, documentId: i.documentId, edit: i });
    }
    $o();
  } catch {
    e === Yi && si && mx();
  }
}
function tI(e) {
  switch (e.type) {
    case "agents":
      Pu(e.agents), mj(e.agents);
      return;
    case "snapshot":
      Yi++, Pu(e.agents), lr = e.activity.slice().reverse(), cr(Xi), Xi && (la(), Wn.changed(null)), Xi = !0;
      break;
    case "project": {
      const t = e.activity;
      lr = hE(lr, t), Wn.changed(t.project);
      const n = b.project === t.project && Vr();
      if (cr(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && la(), n) return;
      break;
    }
    case "assets":
      cr(!1, e), Wn.changed(e.project, !0);
      break;
    case "workspace":
      la(), Wn.changed(null), hp(), cr(!0);
      return;
  }
  $o();
}
let hx = "", Pm = !0;
async function mx() {
  if (Pm)
    try {
      const { count: e } = await pj();
      (!Xi || si) && Ad(e);
    } catch (e) {
      e instanceof ke && e.code.startsWith("http4") && (Pm = !1, Ad(null));
    }
}
let Qe = null;
function nI(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === S.search || e.target instanceof Node && S.canvasEmpty.contains(e.target) || nI(e.target) && (Qe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Qe && !(Pc(Qe) && Qe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Qe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Qe && (Qe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Qe || !Pc(Qe) || Qe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Qe = null);
}, !0);
function rI() {
  return Qe !== document.activeElement && (Qe = null), document.activeElement?.closest("[data-draft]") ? !0 : Qe instanceof HTMLInputElement && Qe.type === "number" && wt?.form.contains(Qe) || Qe instanceof Element && Qe.closest("#guides-panel") ? !1 : Qe !== null;
}
function gx() {
  return document.visibilityState === "visible" && !qn.busy() && !io.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Lt && !Dt && !b.editingText && !rI() && ja() && !document.body.classList.contains("stopped");
}
function Vr() {
  return !du && gx();
}
const an = /* @__PURE__ */ new Map();
let ai = !1, Tu = 0, Ru, Iu = !1, Js = 0;
function cr(e, t) {
  if (ja()) {
    if (e)
      for (const { id: n, record: r } of de.all) {
        const o = r.state.document;
        o && !an.has(n) && an.set(n, { project: n, documentId: o.id });
      }
    t && de.has(t.project) && an.set(t.project, t), (!t || t.project !== b.project) && (ai = !0, Tu++), Bc();
  }
}
function Bc(e = 0) {
  Iu || document.visibilityState !== "visible" || !ja() || !ai && !an.size || (window.clearTimeout(Ru), !e && Vr() ? aI() : Ru = window.setTimeout(() => Bc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? cr(!1) : Bc(), b.project && document.visibilityState === "visible" && la();
});
async function oI(e) {
  const { project: t, documentId: n, edit: r } = e, o = de.find(t), s = o?.record.state.document;
  if (!o || !s || n !== s.id) return;
  const a = o === de.active, i = a ? In : o.record.historySnapshot;
  if (r && r.transaction === i?.entries.at(-1)?.transaction && r.version === Ie(s)) return;
  const c = await Et.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Oa(t, at({ project: t, document: n }));
    if (de.find(t) !== o || d.id !== n) return;
    if (!gx() || Et.size) {
      an.get(t) === e && an.set(t, { ...e });
      return;
    }
    const p = Ie(s) === Ie(d) && JSON.stringify(s) === JSON.stringify(d);
    if (p) for (const f of [s, Ot(s)]) eg(f, Ct(d));
    if (o === de.active)
      p ? dw() : Mo(d), r?.actor.kind === "agent" && r.version === Ie(d) && S0([...r.created, ...r.changed], r.actor.detail ?? null, p ? s : d);
    else {
      if (p) return;
      const f = o.record;
      f.state.document = d, f.thumbnailRevision++;
      const h = new Set(Oe(Te(d)).map(({ layer: m }) => m.id));
      f.state.selection = f.state.selection.filter((m) => h.has(m)), f.historySnapshot = null, de.markChanged(t), b.project || $o(), Sn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof ke && d.code === "noSuchProject") {
      ai = !0;
      return;
    }
    if (d instanceof ke && d.code === "noSuchPage") {
      o === de.active && Ds(t);
      return;
    }
    throw d;
  }
}
async function sI() {
  const e = Tu, t = S.search.value.trim(), n = await Ol();
  if (!Vr()) return;
  if ($n.refresh(n, !0), !S.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Hl(t) : n;
    if (!Vr() || t !== S.search.value.trim()) return;
    Df(s) !== hx && fp(s.projects, t, s.unreadable);
  }
  let r = n.projects, o = Ir + 1;
  for (; r.length === o && de.all.some((s) => !r.some((a) => a.id === s.id)); )
    if (o *= 2, r = (await Ol(o)).projects, !Vr()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = r.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Ie(i) && !an.has(s) && an.set(s, { project: s, documentId: i.id });
  }
  e === Tu && (ai = !1);
}
async function aI() {
  Iu = !0;
  try {
    const e = b.project && an.get(b.project), t = [...an.values()];
    e && t.sort((n, r) => +(r === e) - +(n === e));
    for (const n of t) {
      if (!Vr()) break;
      an.get(n.project) === n && (await oI(n), an.get(n.project) === n && Vr() && an.delete(n.project));
    }
    ai && Vr() && await sI(), Js = 0;
  } catch {
    Js = Math.min(5e3, Js ? Js * 2 : 300);
  } finally {
    Iu = !1, Bc(Js);
  }
}
const iI = yE({
  receive: tI,
  polling(e) {
    si = e, $o(), la(), Wn.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (hp(), cr(!1), b.project && st.get(b.project) && Ds(b.project));
  }
});
S.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && He("stop", async () => {
    await hj(), iI(), window.clearTimeout(Ru), S.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(u("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([xT, wT]), n = Lf(t).projects.length === 0 ? requestAnimationFrame(() => $n.showLoading()) : null, r = await bT;
  n !== null && cancelAnimationFrame(n), S.shutdown.hidden = !e.canShutdown, js = I1(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const o = fx();
  mx(), Gb();
  const s = "error" in r ? null : r;
  s && fp(s.projects, "", s.unreadable);
  const a = await FN();
  if (await DR(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await Yw(), de.active || (Sn(), Oc(), "error" in r ? $n.showError(r.error) : $n.show(r)), await Promise.all([o, MT]), a) {
    const i = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? ve(`${u("updates.partial")}${i}`, "error") : (hb(), ve(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ve(u("status.ready", { version: e.version }));
}, "read");
