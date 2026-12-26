import { m as Xm, n as zd, c as No, u as ut, a as Ul, b as Jm, d as Jx, O as sl, g as Pr, F as Zx, e as Qx, f as Zm, A as Qm, P as dn, i as e0, h as Kl, j as Yu, C as eg, k as tg, l as ng, R as og, o as rg, s as sg, p as t0, q as n0, r as o0, t as r0, v as s0, w as a0, x as i0, y as l0, z as c0, B as d0, D as _p, E as u0, G as ed, H as f0, I as p0, J as h0, K as Bp, L as Vp, M as m0, N as al, Q as ke, S as g0, T as Re, U as il, V as v0, W as vr, X as Hp, Y as ag, Z as _a, _ as Fd, $ as ig, a0 as Qo, a1 as y0, a2 as ll, a3 as Gl, a4 as _d, a5 as b0, a6 as lg, a7 as w0, a8 as qp, a9 as x0, aa as j0, ab as S0, ac as Wp, ad as cg, ae as Up, af as dg, ag as Tr, ah as Ba, ai as ug, aj as Yl, ak as Va, al as k0, am as Xu, an as Ju, ao as Kp, ap as fg, aq as Di, ar as In, as as C0, at as E0, au as pg, av as N0, aw as Zu, ax as P0, ay as T0, az as R0, aA as I0, aB as hg, aC as ua, aD as Gp, aE as De, aF as Ne, aG as as, aH as cl, aI as M0, aJ as A0, aK as Yp, aL as L0, aM as Qu, aN as $0, aO as mg, aP as fa, aQ as Bd, aR as Xl, aS as dl, aT as so, aU as O0, aV as sa, aW as Ds, aX as gg, aY as D0, aZ as z0, a_ as Vd, a$ as Hd, b0 as F0, b1 as _0, b2 as B0, b3 as vg, b4 as yr, b5 as yg, b6 as V0, b7 as Xp, b8 as H0, b9 as q0, ba as W0, bb as U0, bc as Jp, bd as K0, be as G0, bf as Ha, bg as Y0, bh as bg, bi as dt, bj as Rr, bk as wg, bl as qa, bm as xg, bn as X0, bo as J0, bp as Z0, bq as jg, br as Q0, bs as ej, bt as ef, bu as tj, bv as tf, bw as nj, bx as oj, by as Sg, bz as rj, bA as kg, bB as nf, bC as sj, bD as of, bE as aj, bF as ij, bG as Zp, bH as lj, bI as cj, bJ as Cg, bK as dj, bL as uj, bM as Eg, bN as fj, bO as Ng, bP as pj, bQ as rf, bR as Pg, bS as hj, bT as sf, bU as mj, bV as Wa, bW as gj, bX as Tg, bY as Rg, bZ as vj, b_ as yj, b$ as af, c0 as bj, c1 as Jl, c2 as wj, c3 as xj, c4 as jj, c5 as Ig, c6 as Sj, c7 as kj, c8 as Cj, c9 as Qp, ca as Mg, cb as Ag, cc as Ej, cd as Nj, ce as Pj, cf as Tj, cg as Rj, ch as Ij, ci as Mj, cj as Aj, ck as Lj, cl as $j, cm as Oj, cn as Dj, co as zj, cp as Fj, cq as _j, cr as qd, cs as Bj, ct as Vj, cu as Hj, cv as qj, cw as Wj, cx as Uj } from "./chunk-main.js";
import { K as ul, r as g, M as Kj, z as Zl, p as hs, t as bn, N as Gj, O as Yj, f as we, u as ce, C as Lg, F as Ir, Q as lf, j as l, B as re, a as _e, c as qe, x as et, b as kn, S as cn, E as Xj, i as xo, V as Ql, D as fl, P as Jt, v as cf, W as $g, X as Jj, Y as Zj, Z as Qj, _ as df, $ as uf, U as Zn, a0 as er, d as $t, w as Ut, g as Et, k as We, I as wn, a1 as pl, l as eS, H as ec, a2 as zs, h as Og, a3 as tS, e as tc, A as $n, R as Jr, a4 as eh, a5 as zi, L as Dg, m as Be, n as Ae, T as G, o as te, G as je, a6 as nS, J as hl } from "./chunk-mantine-root.js";
import { u as oS, I as mn, T as th, S as me } from "./chunk-Title.js";
import { t as u, formatNumber as le, formatCount as Fe, formatTime as rS, getLocale as Go, readNumber as zg, numberText as sS, setLocale as aS } from "./i18n.js";
function ml(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function iS(e, t) {
  return e in t ? ul(t[e]) : ul(e);
}
function lS(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: iS(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function is(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Vo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function cS(e, t) {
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
function ts(e) {
  const t = g.useRef(e);
  return g.useEffect(() => {
    t.current = e;
  }), g.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function nc(e, t) {
  const { delay: n, flushOnUnmount: o, leading: r, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = ts(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), f = g.useMemo(() => {
    const p = Object.assign((...m) => {
      window.clearTimeout(i.current), d.current = m;
      const h = p._isFirstCall;
      p._isFirstCall = !1;
      function v() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, p._isFirstCall = !0, p._hasPendingCallback = !1;
      }
      function w() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const S = d.current;
            v(), a(...S);
          }
        }, s));
      }
      if (r && h) {
        a(...m);
        const S = () => {
          v();
        }, j = () => {
          i.current !== 0 && (v(), a(...m));
        }, C = () => {
          v();
        };
        p.flush = j, p.cancel = C, i.current = window.setTimeout(S, n), w();
        return;
      }
      if (r && !h) {
        p._hasPendingCallback = !0;
        const S = () => {
          i.current !== 0 && (v(), a(...m));
        }, j = () => {
          v();
        };
        p.flush = S, p.cancel = j;
        const C = () => {
          v();
        };
        i.current = window.setTimeout(C, n), w();
        return;
      }
      p._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (v(), a(...m));
      }, y = () => {
        v();
      };
      p.flush = x, p.cancel = y, i.current = window.setTimeout(x, n), w();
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
  return g.useEffect(() => () => {
    o ? f.flush() : f.cancel();
  }, [f, o]), f;
}
function dS(e, t) {
  return Kj("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const uS = (e) => (e + 1) % 1e6;
function fS() {
  const [, e] = g.useReducer(uS, 0);
  return e;
}
function pS(e, t, n) {
  const o = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Fg(e) {
  return {
    x: Vo(e.x, 0, 1),
    y: Vo(e.y, 0, 1)
  };
}
function _g(e, t, n = "ltr") {
  const o = g.useRef(!1), r = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const f = ({ x: j, y: C }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const M = Vo((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? M : 1 - M,
                y: Vo((C - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", S, { passive: !1 }), document.addEventListener("touchend", v);
      }, m = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", S), document.removeEventListener("touchend", v);
      }, h = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, v = () => {
        r.current && o.current && (r.current = !1, c(!1), m(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, w = (j) => {
        h(), j.preventDefault(), x(j);
      }, x = (j) => f({
        x: j.clientX,
        y: j.clientY
      }), y = (j) => {
        j.cancelable && j.preventDefault(), h(), S(j);
      }, S = (j) => {
        j.cancelable && j.preventDefault(), f({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", w), d?.addEventListener("touchstart", y, { passive: !1 }), a.current = () => {
        m(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", w), d.removeEventListener("touchstart", y));
      };
    }, [n, e]),
    active: i
  };
}
function hS(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!cS(e[n], t[n])) return !1;
  return !0;
}
function mS(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return hS(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function nh(e, t) {
  g.useEffect(e, mS(t));
}
function gS(e, t, n = { autoInvoke: !1 }) {
  const o = g.useRef(null), r = ts(e), s = g.useCallback((...i) => {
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
function vS(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function yS() {
  const [e, t] = g.useState(!1);
  return Zl(() => {
    t(typeof window < "u" && !bS() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function bS() {
  return navigator.userAgent.includes("OPR");
}
function wS(e, t, n) {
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
function xS() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function jS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function td(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function gl(e) {
  return typeof e == "number" && e > 0;
}
function SS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [f, p] = g.useState(r ? {} : a), [m, h] = g.useState(r ? "entered" : "exited"), v = (j) => {
    bn.flushSync(() => p(j));
  }, w = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? jS(j);
    return { transition: `height ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, y = g.useRef(0);
  hs(() => {
    y.current += 1;
    const j = y.current, C = () => y.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !C() || !d.current || (bn.flushSync(() => h("entering")), w({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const E = td(d);
        if (!gl(E)) {
          v({}), h("entered"), c();
          return;
        }
        w({
          ...x(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !d.current) return;
      bn.flushSync(() => h("exiting"));
      const E = td(d);
      if (!gl(E)) {
        v(a), h("exited"), c();
        return;
      }
      w({
        ...x(E),
        willChange: "height",
        height: E
      }), window.requestAnimationFrame(() => {
        !C() || !d.current || w({
          height: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const S = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (r) {
        const C = td(d);
        C === f.height ? v({}) : w({ height: C }), h("entered"), c();
      } else f.height === 0 && (v(a), h("exited"), c());
  };
  return {
    state: m,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Xm(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function kS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function nd(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function CS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [f, p] = g.useState(r ? {} : a), [m, h] = g.useState(r ? "entered" : "exited"), v = (j) => {
    bn.flushSync(() => p(j));
  }, w = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? kS(j);
    return { transition: `width ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, y = g.useRef(0);
  hs(() => {
    y.current += 1;
    const j = y.current, C = () => y.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !C() || !d.current || (bn.flushSync(() => h("entering")), w({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const E = nd(d);
        if (!gl(E)) {
          v({}), h("entered"), c();
          return;
        }
        w({
          ...x(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !d.current) return;
      bn.flushSync(() => h("exiting"));
      const E = nd(d);
      if (!gl(E)) {
        v(a), h("exited"), c();
        return;
      }
      w({
        ...x(E),
        willChange: "width",
        width: E
      }), window.requestAnimationFrame(() => {
        !C() || !d.current || w({
          width: 0,
          overflow: "hidden"
        });
      });
    });
  }, [r]);
  const S = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (r) {
        const C = nd(d);
        C === f.width ? v({}) : w({ width: C }), h("entered"), c();
      } else f.width === 0 && (v(a), h("exited"), c());
  };
  return {
    state: m,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Xm(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Bg() {
  return typeof process < "u" && process.env, "development";
}
function Vg(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function ES(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function Fi(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = Fi(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function ao(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = ao(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Wn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Ua(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function oh(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function NS({ keepTransitions: e } = {}) {
  const t = g.useRef(zd), n = g.useRef(-1), o = g.use(Gj), r = Yj(), s = g.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    o.setColorScheme(p), t.current = e ? () => {
    } : oh(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : oh(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = dS("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, f = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function vl(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...vl(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const PS = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Hg = we((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: f, ref: p, orientation: m, ...h } = ce("Collapse", PS, e), v = Lg(), w = Ir(), x = lf(), y = w.respectReducedMotion && x ? 0 : o, S = (m === "horizontal" ? CS : SS)({
    expanded: n,
    transitionDuration: y,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (y === 0)
    return d === !0 && (f === "display-none" || v !== "test") ? f === "display-none" ? /* @__PURE__ */ l.jsx(re, {
      ...h,
      style: {
        ...vl(s, w),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(g.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(re, {
        ...h,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(re, {
      ...h,
      style: s,
      ref: p,
      children: t
    }) : null;
  const j = S.state === "exited";
  let C;
  return d === !1 ? C = j ? null : t : d === !0 ? C = f === "display-none" ? t : /* @__PURE__ */ l.jsx(g.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : C = t, /* @__PURE__ */ l.jsx(re, {
    ...h,
    ...S.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${y}ms ${r}` : "none",
        ...vl(s, w),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: C
  });
});
Hg.displayName = "@mantine/core/Collapse";
const [TS, Cn] = No("ScrollArea.Root component was not found in tree");
function Yo(e, t) {
  const n = g.useEffectEvent(t);
  Zl(() => {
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
function RS(e) {
  const { style: t, ...n } = e, o = Cn(), [r, s] = g.useState(0), [a, i] = g.useState(0), c = !!(r && a);
  return Yo(o.scrollbarX, () => {
    const d = o.scrollbarX?.offsetHeight || 0;
    o.onCornerHeightChange(d), i(d);
  }), Yo(o.scrollbarY, () => {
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
function IS(e) {
  const t = Cn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(RS, { ...e }) : null;
}
const MS = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function qg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ce("ScrollAreaRoot", MS, e), [i, c] = g.useState(null), [d, f] = g.useState(null), [p, m] = g.useState(null), [h, v] = g.useState(null), [w, x] = g.useState(null), [y, S] = g.useState(0), [j, C] = g.useState(0), [E, M] = g.useState(!1), [A, R] = g.useState(!1), $ = ut(s, c);
  return /* @__PURE__ */ l.jsx(TS, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: f,
      content: p,
      onContentChange: m,
      scrollbarX: h,
      onScrollbarXChange: v,
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: M,
      scrollbarY: w,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: R,
      onCornerWidthChange: S,
      onCornerHeightChange: C,
      getStyles: r
    },
    children: /* @__PURE__ */ l.jsx(re, {
      ...a,
      ref: $,
      __vars: {
        "--sa-corner-width": o !== "xy" ? "0px" : `${y}px`,
        "--sa-corner-height": o !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
qg.displayName = "@mantine/core/ScrollAreaRoot";
function Wg(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function oc(e) {
  const t = Wg(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function Ug(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function AS(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function rh(e, t, n = "ltr") {
  const o = oc(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = AS(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Ug([0, a], [0, i])(c);
}
function LS(e, t, n, o = "ltr") {
  const r = oc(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, p = o === "ltr" ? [0, f] : [f * -1, 0];
  return Ug([c, d], p)(e);
}
function Kg(e, t) {
  return e > 0 && e < t;
}
function Do(e) {
  return e ? parseInt(e, 10) : 0;
}
function dr(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (o) => {
    e?.(o), (n === !1 || !o.defaultPrevented) && t?.(o);
  };
}
const [$S, Gg] = No("ScrollAreaScrollbar was not found in tree");
function Yg(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: f, ...p } = e, m = Cn(), [h, v] = g.useState(null), w = ut(f, v), x = g.useRef(null), y = g.useRef(""), { viewport: S } = m, j = t.content - t.viewport, C = g.useEffectEvent(c), E = ts(a), M = nc(d, 10), A = (R) => {
    if (x.current) {
      const $ = R.clientX - x.current.left, T = R.clientY - x.current.top;
      i({
        x: $,
        y: T
      });
    }
  };
  return g.useEffect(() => {
    const R = ($) => {
      const T = $.target;
      h?.contains(T) && C($, j);
    };
    return document.addEventListener("wheel", R, { passive: !1 }), () => document.removeEventListener("wheel", R, { passive: !1 });
  }, [
    S,
    h,
    j
  ]), g.useEffect(E, [t, E]), Yo(h, M), Yo(m.content, M), /* @__PURE__ */ l.jsx($S, {
    value: {
      scrollbar: h,
      hasThumb: n,
      onThumbChange: ts(o),
      onThumbPointerUp: ts(r),
      onThumbPositionChange: E,
      onThumbPointerDown: ts(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: w,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: dr(e.onPointerDown, (R) => {
        R.preventDefault(), R.button === 0 && (R.target.setPointerCapture(R.pointerId), x.current = h.getBoundingClientRect(), y.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(R));
      }),
      onPointerMove: dr(e.onPointerMove, A),
      onPointerUp: dr(e.onPointerUp, (R) => {
        const $ = R.target;
        $.hasPointerCapture(R.pointerId) && (R.preventDefault(), $.releasePointerCapture(R.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = y.current, x.current = null;
      }
    })
  });
}
const Xg = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Cn(), [i, c] = g.useState(), d = g.useRef(null), f = ut(r, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Yg, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${oc(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, m) => {
      if (a.viewport) {
        const h = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(h), Kg(h, m) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: Do(i.paddingLeft),
          paddingEnd: Do(i.paddingRight)
        }
      });
    }
  });
};
Xg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Jg(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = Cn(), [i, c] = g.useState(), d = g.useRef(null), f = ut(r, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Yg, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${oc(t)}px`,
      ...o
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, m) => {
      if (a.viewport) {
        const h = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(h), Kg(h, m) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: Do(i.paddingTop),
          paddingEnd: Do(i.paddingBottom)
        }
      });
    }
  });
}
Jg.displayName = "@mantine/core/ScrollAreaScrollbarY";
function rc(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Ul(), r = Cn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Wg(i.viewport, i.content), f = {
    ...n,
    sizes: i,
    onSizesChange: c,
    hasThumb: d > 0 && d < 1,
    onThumbChange: (m) => {
      s.current = m;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (m) => {
      a.current = m;
    }
  }, p = (m, h) => LS(m, a.current, i, h);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Xg, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const m = r.viewport.scrollLeft, h = rh(m, i, o);
        s.current.style.transform = `translate3d(${h}px, 0, 0)`;
      }
    },
    onWheelScroll: (m) => {
      r.viewport && (r.viewport.scrollLeft = m);
    },
    onDragScroll: (m) => {
      r.viewport && (r.viewport.scrollLeft = p(m, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Jg, {
    ...f,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const m = r.viewport.scrollTop, h = rh(m, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${h}px, 0)`;
      }
    },
    onWheelScroll: (m) => {
      r.viewport && (r.viewport.scrollTop = m);
    },
    onDragScroll: (m) => {
      r.viewport && (r.viewport.scrollTop = p(m));
    }
  }) : null;
}
rc.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function ff(e) {
  const t = Cn(), { forceMount: n, ...o } = e, [r, s] = g.useState(!1), a = e.orientation === "horizontal", i = nc(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Yo(t.viewport, i), Yo(t.content, i), n || r ? /* @__PURE__ */ l.jsx(rc, {
    "data-state": r ? "visible" : "hidden",
    ...o
  }) : null;
}
ff.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function Zg(e) {
  const { forceMount: t, ...n } = e, o = Cn(), [r, s] = g.useState(!1);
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
  }, [o.scrollArea, o.scrollHideDelay]), t || r ? /* @__PURE__ */ l.jsx(ff, {
    "data-state": r ? "visible" : "hidden",
    ...n
  }) : null;
}
Zg.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function OS(e) {
  const { forceMount: t, ...n } = e, o = Cn(), r = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = nc(() => a("idle"), 100);
  return g.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), g.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let f = c[d];
      const p = () => {
        const m = c[d];
        f !== m && (a("scrolling"), i()), f = m;
      };
      return c.addEventListener("scroll", p), () => c.removeEventListener("scroll", p);
    }
  }, [
    o.viewport,
    r,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(rc, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: dr(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: dr(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Wd(e) {
  const { forceMount: t, ...n } = e, o = Cn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Zg, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(OS, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(ff, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(rc, { ...n }) : null;
}
Wd.displayName = "@mantine/core/ScrollAreaScrollbar";
function DS(e, t = () => {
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
function Qg(e) {
  const { style: t, ref: n, ...o } = e, r = Cn(), s = Gg(), { onThumbPositionChange: a } = s, i = ut(n, s.onThumbChange), c = g.useRef(void 0), d = nc(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: f } = r;
    if (f) {
      const p = () => {
        if (d(), !c.current) {
          const m = DS(f, a);
          c.current = m, a();
        }
      };
      return a(), f.addEventListener("scroll", p), () => f.removeEventListener("scroll", p);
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
    onPointerDownCapture: dr(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), m = f.clientX - p.left, h = f.clientY - p.top;
      s.onThumbPointerDown({
        x: m,
        y: h
      });
    }),
    onPointerUp: dr(e.onPointerUp, s.onThumbPointerUp)
  });
}
Qg.displayName = "@mantine/core/ScrollAreaThumb";
function Ud(e) {
  const { forceMount: t, ...n } = e, o = Gg();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(Qg, { ...n }) : null;
}
Ud.displayName = "@mantine/core/ScrollAreaThumb";
function ev({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = Cn(), a = ut(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: f, clientHeight: p, scrollWidth: m, clientWidth: h } = s.viewport, v = d < 1, w = d >= f - p - 1;
      m > h && (v || w) && c.stopPropagation();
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
ev.displayName = "@mantine/core/ScrollAreaViewport";
var pf = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const tv = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, nv = qe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": et(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), oo = we((e) => {
  const t = ce("ScrollArea", tv, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: m, onScrollPositionChange: h, children: v, offsetScrollbars: w, scrollbars: x, onBottomReached: y, onTopReached: S, onLeftReached: j, onRightReached: C, overscrollBehavior: E, startScrollPosition: M, verticalScrollbarPosition: A, attributes: R, ...$ } = t, [T, B] = g.useState(!1), [z, _] = g.useState(!1), [O, q] = g.useState(!1), F = g.useRef(!0), I = g.useRef(!1), N = g.useRef(!0), P = g.useRef(!1), D = _e({
    name: "ScrollArea",
    props: t,
    classes: pf,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: c,
    varsResolver: nv
  }), H = g.useRef(null), [L, V] = g.useState(null), W = g.useCallback((ee) => {
    V((ue) => ue === ee ? ue : ee);
  }, []), Q = Jm([
    m,
    H,
    W
  ]);
  return Yo(w === "present" ? L : null, () => {
    const ee = H.current;
    ee && (_(ee.scrollHeight > ee.clientHeight), q(ee.scrollWidth > ee.clientWidth));
  }), Zl(() => {
    M && H.current && H.current.scrollTo({
      left: M.x ?? 0,
      top: M.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(qg, {
    getStyles: D,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: x,
    ...D("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(ev, {
        ...p,
        ...D("viewport", { style: p?.style }),
        ref: Q,
        "data-offset-scrollbars": w === !0 ? "xy" : w || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": w === "present" && !O ? "true" : void 0,
        "data-vertical-hidden": w === "present" && !z ? "true" : void 0,
        onScroll: (ee) => {
          p?.onScroll?.(ee), h?.({
            x: ee.currentTarget.scrollLeft,
            y: ee.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: pe, clientHeight: Le, scrollLeft: se, scrollWidth: X, clientWidth: ae } = ee.currentTarget, he = ue - (pe - Le) >= -0.8, Ce = ue === 0;
          he && !I.current && y?.(), Ce && !F.current && S?.(), I.current = he, F.current = Ce;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !P.current && C?.(), Y && !N.current && j?.(), P.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Wd, {
        ...D("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || w === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Ud, { ...D("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Wd, {
        ...D("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || w === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Ud, { ...D("thumb") })
      }),
      /* @__PURE__ */ l.jsx(IS, {
        ...D("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": T || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
oo.displayName = "@mantine/core/ScrollArea";
const hf = we((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: m, variant: h, viewportProps: v, scrollbars: w, style: x, vars: y, onBottomReached: S, onTopReached: j, startScrollPosition: C, verticalScrollbarPosition: E, onOverflowChange: M, ...A } = ce("ScrollAreaAutosize", tv, e), R = g.useRef(null), [$, T] = g.useState(null), B = g.useCallback((F) => {
    T((I) => I === F ? I : F);
  }, []), z = Jm([
    f,
    R,
    B
  ]), _ = g.useRef(!1), O = g.useRef(!1), q = g.useEffectEvent(() => {
    const F = R.current;
    if (!F || !M) return;
    const I = F.scrollHeight > F.clientHeight;
    I !== _.current && (O.current ? M(I) : (O.current = !0, I && M(!0)), _.current = I);
  });
  return Yo(M ? $ : null, q), /* @__PURE__ */ l.jsx(re, {
    ...A,
    variant: h,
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
        ...w === "y" && { minWidth: 0 },
        ...w === "x" && { minHeight: 0 },
        ...w === "xy" && {
          minWidth: 0,
          minHeight: 0
        },
        ...w === !1 && {
          minWidth: 0,
          minHeight: 0
        }
      },
      children: /* @__PURE__ */ l.jsx(oo, {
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
        unstyled: m,
        variant: h,
        viewportProps: v,
        vars: y,
        scrollbars: w,
        onBottomReached: S,
        onTopReached: j,
        startScrollPosition: C,
        verticalScrollbarPosition: E,
        "data-autosize": "true",
        children: t
      })
    })
  });
});
oo.classes = pf;
oo.varsResolver = nv;
hf.displayName = "@mantine/core/ScrollAreaAutosize";
hf.classes = pf;
oo.Autosize = hf;
const zS = {
  duration: 100,
  transition: "fade"
};
function sh(e, t) {
  return {
    ...zS,
    ...t,
    ...e
  };
}
const [FS, Po] = No("ModalBase component was not found in tree");
function _S({ opened: e, transitionDuration: t }) {
  const [n, o] = g.useState(e), r = g.useRef(-1), s = lf() ? 0 : t;
  return g.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function BS({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = kn(e), [d, f] = g.useState(!1), [p, m] = g.useState(!1), h = typeof t?.duration == "number" ? t?.duration : 200, v = _S({
    opened: n,
    transitionDuration: h
  });
  return pS("keydown", (w) => {
    w.key === "Escape" && r && !w.isComposing && n && !i?.has(w) && w.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(w), s());
  }, { capture: !0 }), Jx({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: v,
    setTitleMounted: f,
    setBodyMounted: m
  };
}
var Kn = function() {
  return Kn = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Kn.apply(this, arguments);
};
function ov(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function VS(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var _i = "right-scroll-bar-position", Bi = "width-before-scroll-bar", HS = "with-scroll-bars-hidden", qS = "--removed-body-scroll-bar-size";
function od(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function WS(e, t) {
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
var US = typeof window < "u" ? g.useLayoutEffect : g.useEffect, ah = /* @__PURE__ */ new WeakMap();
function KS(e, t) {
  var n = WS(null, function(o) {
    return e.forEach(function(r) {
      return od(r, o);
    });
  });
  return US(function() {
    var o = ah.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || od(i, null);
      }), s.forEach(function(i) {
        r.has(i) || od(i, a);
      });
    }
    ah.set(n, e);
  }, [e]), n;
}
function GS(e) {
  return e;
}
function YS(e, t) {
  t === void 0 && (t = GS);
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
        var f = a;
        a = [], f.forEach(s);
      }, d = function() {
        return Promise.resolve().then(c);
      };
      d(), n = {
        push: function(f) {
          a.push(f), d();
        },
        filter: function(f) {
          return a = a.filter(f), n;
        }
      };
    }
  };
  return r;
}
function XS(e) {
  e === void 0 && (e = {});
  var t = YS(null);
  return t.options = Kn({ async: !0, ssr: !1 }, e), t;
}
var rv = function(e) {
  var t = e.sideCar, n = ov(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return g.createElement(o, Kn({}, n));
};
rv.isSideCarExport = !0;
function JS(e, t) {
  return e.useMedium(t), rv;
}
var sv = XS(), rd = function() {
}, sc = g.forwardRef(function(e, t) {
  var n = g.useRef(null), o = g.useState({
    onScrollCapture: rd,
    onWheelCapture: rd,
    onTouchMoveCapture: rd
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, m = e.sideCar, h = e.noRelative, v = e.noIsolation, w = e.inert, x = e.allowPinchZoom, y = e.as, S = y === void 0 ? "div" : y, j = e.gapMode, C = ov(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = m, M = KS([n, t]), A = Kn(Kn({}, C), r);
  return g.createElement(
    g.Fragment,
    null,
    f && g.createElement(E, { sideCar: sv, removeScrollBar: d, shards: p, noRelative: h, noIsolation: v, inert: w, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), Kn(Kn({}, A), { ref: M })) : g.createElement(S, Kn({}, A, { className: c, ref: M }), i)
  );
});
sc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
sc.classNames = {
  fullWidth: Bi,
  zeroRight: _i
};
var ZS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function QS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = ZS();
  return t && e.setAttribute("nonce", t), e;
}
function ek(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function tk(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var nk = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = QS()) && (ek(t, n), tk(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, ok = function() {
  var e = nk();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, av = function() {
  var e = ok(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, rk = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, sd = function(e) {
  return parseInt(e || "", 10) || 0;
}, sk = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [sd(n), sd(o), sd(r)];
}, ak = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return rk;
  var t = sk(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, ik = av(), ls = "data-scroll-locked", lk = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(HS, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(ls, `] {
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
  
  .`).concat(_i, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Bi, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(_i, " .").concat(_i, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(Bi, " .").concat(Bi, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(ls, `] {
    `).concat(qS, ": ").concat(i, `px;
  }
`);
}, ih = function() {
  var e = parseInt(document.body.getAttribute(ls) || "0", 10);
  return isFinite(e) ? e : 0;
}, ck = function() {
  g.useEffect(function() {
    return document.body.setAttribute(ls, (ih() + 1).toString()), function() {
      var e = ih() - 1;
      e <= 0 ? document.body.removeAttribute(ls) : document.body.setAttribute(ls, e.toString());
    };
  }, []);
}, dk = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  ck();
  var s = g.useMemo(function() {
    return ak(r);
  }, [r]);
  return g.createElement(ik, { styles: lk(s, !t, r, n ? "" : "!important") });
}, Kd = !1;
if (typeof window < "u")
  try {
    var yi = Object.defineProperty({}, "passive", {
      get: function() {
        return Kd = !0, !0;
      }
    });
    window.addEventListener("test", yi, yi), window.removeEventListener("test", yi, yi);
  } catch {
    Kd = !1;
  }
var qr = Kd ? { passive: !1 } : !1, uk = function(e) {
  return e.tagName === "TEXTAREA";
}, iv = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !uk(e) && n[t] === "visible")
  );
}, fk = function(e) {
  return iv(e, "overflowY");
}, pk = function(e) {
  return iv(e, "overflowX");
}, lh = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = lv(e, o);
    if (r) {
      var s = cv(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, hk = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, mk = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, lv = function(e, t) {
  return e === "v" ? fk(t) : pk(t);
}, cv = function(e, t) {
  return e === "v" ? hk(t) : mk(t);
}, gk = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, vk = function(e, t, n, o, r) {
  var s = gk(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, f = a > 0, p = 0, m = 0;
  do {
    if (!i)
      break;
    var h = cv(e, i), v = h[0], w = h[1], x = h[2], y = w - x - s * v;
    (v || y) && lv(e, i) && (p += y, m += v);
    var S = i.parentNode;
    i = S && S.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? S.host : S;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(m) < 1) && (d = !0), d;
}, bi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, ch = function(e) {
  return [e.deltaX, e.deltaY];
}, dh = function(e) {
  return e && "current" in e ? e.current : e;
}, yk = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, bk = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, wk = 0, Wr = [];
function xk(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), o = g.useRef(), r = g.useState(wk++)[0], s = g.useState(av)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var w = VS([e.lockRef.current], (e.shards || []).map(dh), !0).filter(Boolean);
      return w.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(r));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(r)), w.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(r));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = g.useCallback(function(w, x) {
    if ("touches" in w && w.touches.length === 2 || w.type === "wheel" && w.ctrlKey)
      return !a.current.allowPinchZoom;
    var y = bi(w), S = n.current, j = "deltaX" in w ? w.deltaX : S[0] - y[0], C = "deltaY" in w ? w.deltaY : S[1] - y[1], E, M = w.target, A = Math.abs(j) > Math.abs(C) ? "h" : "v";
    if ("touches" in w && A === "h" && M.type === "range")
      return !1;
    var R = window.getSelection(), $ = R && R.anchorNode, T = $ ? $ === M || $.contains(M) : !1;
    if (T)
      return !1;
    var B = lh(A, M);
    if (!B)
      return !0;
    if (B ? E = A : (E = A === "v" ? "h" : "v", B = lh(A, M)), !B)
      return !1;
    if (!o.current && "changedTouches" in w && (j || C) && (o.current = E), !E)
      return !0;
    var z = o.current || E;
    return vk(z, x, w, z === "h" ? j : C);
  }, []), c = g.useCallback(function(w) {
    var x = w;
    if (!(!Wr.length || Wr[Wr.length - 1] !== s)) {
      var y = "deltaY" in x ? ch(x) : bi(x), S = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && yk(E.delta, y);
      })[0];
      if (S && S.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!S) {
        var j = (a.current.shards || []).map(dh).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), C = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        C && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(w, x, y, S) {
    var j = { name: w, delta: x, target: y, should: S, shadowParent: jk(y) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== j;
      });
    }, 1);
  }, []), f = g.useCallback(function(w) {
    n.current = bi(w), o.current = void 0;
  }, []), p = g.useCallback(function(w) {
    d(w.type, ch(w), w.target, i(w, e.lockRef.current));
  }, []), m = g.useCallback(function(w) {
    d(w.type, bi(w), w.target, i(w, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Wr.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: m
    }), document.addEventListener("wheel", c, qr), document.addEventListener("touchmove", c, qr), document.addEventListener("touchstart", f, qr), function() {
      Wr = Wr.filter(function(w) {
        return w !== s;
      }), document.removeEventListener("wheel", c, qr), document.removeEventListener("touchmove", c, qr), document.removeEventListener("touchstart", f, qr);
    };
  }, []);
  var h = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: bk(r) }) : null,
    h ? g.createElement(dk, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function jk(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Sk = JS(sv, xk);
var dv = g.forwardRef(function(e, t) {
  return g.createElement(sc, Kn({}, e, { ref: t, sideCar: Sk }));
});
dv.classNames = sc.classNames;
function uv({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: m, portalProps: h, lockScroll: v, children: w, zIndex: x, shadow: y, padding: S, __vars: j, unstyled: C, removeScrollProps: E, __handledEscapeEvents: M, ...A }) {
  const { _id: R, titleMounted: $, bodyMounted: T, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = BS({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: f,
    handledEscapeEvents: M
  }), { key: O, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(sl, {
    ...h,
    withinPortal: m,
    children: /* @__PURE__ */ l.jsx(FS, {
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
        getTitleId: () => `${R}-title`,
        getBodyId: () => `${R}-body`,
        titleMounted: $,
        bodyMounted: T,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: C
      },
      children: /* @__PURE__ */ l.jsx(dv, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(re, {
          ...A,
          id: R,
          __vars: {
            ...j,
            "--mb-z-index": (x || Pr("modal")).toString(),
            "--mb-shadow": Xj(y),
            "--mb-padding": cn(S)
          },
          children: w
        })
      }, O)
    })
  });
}
uv.displayName = "@mantine/core/ModalBase";
function kk() {
  const e = Po();
  return g.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var ms = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function fv({ className: e, ...t }) {
  const n = kk(), o = Po();
  return /* @__PURE__ */ l.jsx(re, {
    id: n,
    className: xo({ [ms.body]: !o.unstyled }, e),
    ...t
  });
}
fv.displayName = "@mantine/core/ModalBaseBody";
function pv({ className: e, onClick: t, ...n }) {
  const o = Po();
  return /* @__PURE__ */ l.jsx(Ql, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: xo({ [ms.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
pv.displayName = "@mantine/core/ModalBaseCloseButton";
function hv({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = Po();
  return /* @__PURE__ */ l.jsx(fl, {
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
      className: xo({ [ms.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Zx, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Jt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [r, c],
          className: xo({ [ms.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
hv.displayName = "@mantine/core/ModalBaseContent";
function mv({ className: e, ...t }) {
  const n = Po();
  return /* @__PURE__ */ l.jsx(re, {
    component: "header",
    className: xo({ [ms.header]: !n.unstyled }, e),
    ...t
  });
}
mv.displayName = "@mantine/core/ModalBaseHeader";
const Ck = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Ek(e) {
  const t = Po();
  return {
    ...Ck,
    ...t.transitionProps,
    ...e
  };
}
function gv({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Po(), a = Ek(t);
  return /* @__PURE__ */ l.jsx(fl, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Qx, {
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
gv.displayName = "@mantine/core/ModalBaseOverlay";
function Nk() {
  const e = Po();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function vv({ className: e, ...t }) {
  const n = Nk(), o = Po();
  return /* @__PURE__ */ l.jsx(re, {
    component: "h2",
    className: xo({ [ms.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
vv.displayName = "@mantine/core/ModalBaseTitle";
function Pk({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Tk = {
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
var yv = { root: "m_8bffd616" };
const On = cf((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: f, align: p, justify: m, wrap: h, direction: v, attributes: w, ...x } = t, y = _e({
    name: "Flex",
    classes: yv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i
  }), S = Ir(), j = $g(), C = Jj({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: f,
      align: p,
      justify: m,
      wrap: h,
      direction: v
    },
    theme: S,
    data: Tk
  }), E = Zj(), M = E && C.hasResponsiveStyles ? Qj(C.styles, C.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [C.hasResponsiveStyles && /* @__PURE__ */ l.jsx(df, {
    selector: `.${M}`,
    styles: C.styles,
    media: C.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(re, {
    ...y("root", {
      className: M,
      style: uf(C.inlineStyles)
    }),
    ...x
  })] });
});
On.classes = yv;
On.displayName = "@mantine/core/Flex";
function Rk(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Ik({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [f, p] = g.useState(typeof o == "boolean" ? o : !1), m = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), y = t.getBoundingClientRect(), S = t.offsetWidth === 0 ? 1 : y.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : y.height / t.offsetHeight, C = window.getComputedStyle(e), E = window.getComputedStyle(t), M = Do(C.borderTopWidth) + Do(E.borderTopWidth), A = Do(C.borderLeftWidth) + Do(E.borderLeftWidth), R = {
      top: (x.top - y.top) / j - M,
      left: (x.left - y.left) / S - A,
      width: x.width / S,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${R.top}px) translateX(${R.left}px)`, n.current.style.width = `${R.width}px`, n.current.style.height = `${R.height}px`;
  }, h = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), m(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), w = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, m(), e)
      return v.current = new ResizeObserver(h), v.current.observe(e), t && (w.current = new ResizeObserver(h), w.current.observe(t)), () => {
        v.current?.disconnect(), w.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (y) => {
        Rk(y.target, t) && (h(), p(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), g.useEffect(() => {
    if (n.current && s) {
      const x = (y) => {
        y.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), gS(() => {
    Bg() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), wS((x) => {
    x.forEach((y) => {
      y.type === "attributes" && y.attributeName === "dir" && h();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: f
  };
}
var bv = { root: "m_96b553a6" };
const wv = qe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ac = we((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: m, onTransitionStart: h, onTransitionEnd: v, attributes: w, ref: x, ...y } = t, S = lf(), j = _e({
    name: "FloatingIndicator",
    classes: bv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: wv,
    stylesCtx: { shouldReduceMotion: S }
  }), C = g.useRef(null), { initialized: E, hidden: M } = Ik({
    target: c,
    parent: d,
    ref: C,
    displayAfterTransitionEnd: m,
    onTransitionStart: h,
    onTransitionEnd: v
  }), A = ut(x, C);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(re, {
    ref: A,
    mod: [{
      initialized: E,
      hidden: M
    }, p],
    ...j("root"),
    ...y
  });
});
ac.displayName = "@mantine/core/FloatingIndicator";
ac.classes = bv;
ac.varsResolver = wv;
const [Mk, mf] = No("Accordion component was not found in the tree"), [Ak, xv] = No("Accordion.Item component was not found in the tree");
var Ka = {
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
const gf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: f, disabled: p, mod: m, ...h } = ce("AccordionControl", null, e), { value: v } = xv(), w = mf(), x = w.isItemActive(v), y = typeof w.order == "number", S = `h${w.order}`, j = /* @__PURE__ */ l.jsxs(Zn, {
    ...w.getStyles("control", {
      className: n,
      classNames: t,
      style: o,
      styles: r,
      variant: w.variant
    }),
    unstyled: w.unstyled,
    mod: [
      "accordion-control",
      {
        active: x,
        "chevron-position": w.chevronPosition,
        disabled: p
      },
      m
    ],
    onClick: (C) => {
      c?.(C), w.onChange(v);
    },
    type: "button",
    disabled: p,
    "aria-expanded": x,
    "aria-controls": w.getRegionId(v),
    id: w.getControlId(v),
    onKeyDown: Zm({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: w.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...h,
    children: [
      /* @__PURE__ */ l.jsx(re, {
        component: "span",
        mod: {
          rotate: !w.disableChevronRotation && x,
          position: w.chevronPosition
        },
        ...w.getStyles("chevron", {
          classNames: t,
          styles: r
        }),
        children: a || w.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...w.getStyles("label", {
          classNames: t,
          styles: r
        }),
        children: f
      }),
      i && /* @__PURE__ */ l.jsx(re, {
        component: "span",
        mod: { "chevron-position": w.chevronPosition },
        ...w.getStyles("icon", {
          classNames: t,
          styles: r
        }),
        children: i
      })
    ]
  });
  return y ? /* @__PURE__ */ l.jsx(S, {
    ...w.getStyles("itemTitle", {
      classNames: t,
      styles: r
    }),
    children: j
  }) : j;
});
gf.displayName = "@mantine/core/AccordionControl";
gf.classes = Ka;
const vf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ce("AccordionItem", null, e), d = mf();
  return /* @__PURE__ */ l.jsx(Ak, {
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
vf.displayName = "@mantine/core/AccordionItem";
vf.classes = Ka;
const yf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ce("AccordionPanel", null, e), { value: f } = xv(), p = mf();
  return /* @__PURE__ */ l.jsx(Hg, {
    ...p.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: p.isItemActive(f),
    transitionDuration: p.transitionDuration ?? 200,
    role: "region",
    id: p.getRegionId(f),
    "aria-labelledby": p.getControlId(f),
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
yf.displayName = "@mantine/core/AccordionPanel";
yf.classes = Ka;
const Lk = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, jv = qe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : et(n),
  "--accordion-radius": o === void 0 ? void 0 : Ut(o)
} })), ze = er((e) => {
  const t = ce("Accordion", Lk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: f, defaultValue: p, onChange: m, id: h, loop: v, transitionDuration: w, disableChevronRotation: x, disableCollapse: y, chevronPosition: S, chevronSize: j, order: C, chevron: E, variant: M, radius: A, chevronIconSize: R, attributes: $, keepMounted: T, keepMountedMode: B, ...z } = t, _ = kn(h), [O, q] = $t({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: m
  }), F = (P) => Array.isArray(O) ? O.includes(P) : P === O, I = (P) => {
    if (!Array.isArray(O) && y && P === O) return;
    const D = Array.isArray(O) ? O.includes(P) ? O.filter((H) => H !== P) : [...O, P] : P === O ? null : P;
    q(D);
  }, N = _e({
    name: "Accordion",
    classes: Ka,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: jv
  });
  return /* @__PURE__ */ l.jsx(Mk, {
    value: {
      isItemActive: F,
      onChange: I,
      getControlId: ml(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: ml(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(Qm, { size: R }),
      transitionDuration: w,
      disableChevronRotation: x,
      chevronPosition: S,
      order: C,
      loop: v,
      getStyles: N,
      variant: M,
      unstyled: a,
      keepMounted: T,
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
ze.classes = Ka;
ze.varsResolver = jv;
ze.displayName = "@mantine/core/Accordion";
ze.Item = vf;
ze.Panel = yf;
ze.Control = gf;
ze.Chevron = Qm;
var Sv = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const kv = qe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Ga = we((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: f, children: p, id: m, icon: h, withCloseButton: v, onClose: w, closeButtonLabel: x, variant: y, autoContrast: S, role: j, attributes: C, ...E } = t, M = _e({
    name: "Alert",
    classes: Sv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: kv
  }), A = kn(m), R = f && `${A}-title` || void 0, $ = `${A}-body`;
  return /* @__PURE__ */ l.jsx(re, {
    id: A,
    ...M("root", { variant: y }),
    variant: y,
    ...E,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": f ? R : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...M("wrapper"),
      children: [
        h && /* @__PURE__ */ l.jsx("div", {
          ...M("icon"),
          children: h
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...M("body"),
          children: [f && /* @__PURE__ */ l.jsx("div", {
            ...M("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: R,
              ...M("label"),
              children: f
            })
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...M("message"),
            "data-variant": y,
            children: p
          })]
        }),
        v && /* @__PURE__ */ l.jsx(Ql, {
          ...M("closeButton"),
          onClick: w,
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
Ga.classes = Sv;
Ga.varsResolver = kv;
Ga.displayName = "@mantine/core/Alert";
function Cv(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Cv(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Ev(e) {
  return e ? e.map((t) => Cv(t)) : [];
}
function Nv(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Nv(n.items)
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
const $k = { error: null }, Pv = qe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Et(n, e) : void 0
} })), Ya = we((e) => {
  const t = ce("ComboboxChevron", $k, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: f, mod: p, ...m } = t, h = _e({
    name: "ComboboxChevron",
    classes: Vt,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Pv,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(re, {
    component: "svg",
    ...m,
    ...h("chevron"),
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
Ya.classes = Vt;
Ya.varsResolver = Pv;
Ya.displayName = "@mantine/core/ComboboxChevron";
const [Ok, gn] = No("Combobox component was not found in tree");
function Tv({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(wn.ClearButton, {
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
Tv.displayName = "@mantine/core/ComboboxClearButton";
const bf = we((e) => {
  const { classNames: t, styles: n, className: o, style: r, hidden: s, ...a } = ce("ComboboxDropdown", null, e), i = gn();
  return /* @__PURE__ */ l.jsx(dn.Dropdown, {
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
bf.classes = Vt;
bf.displayName = "@mantine/core/ComboboxDropdown";
const Dk = { refProp: "ref" }, Rv = we((e) => {
  const { children: t, refProp: n, ref: o } = ce("ComboboxDropdownTarget", Dk, e);
  if (gn(), !e0(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(dn.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Rv.displayName = "@mantine/core/ComboboxDropdownTarget";
const wf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ComboboxEmpty", null, e), i = gn();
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
wf.classes = Vt;
wf.displayName = "@mantine/core/ComboboxEmpty";
function xf({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = gn(), [c, d] = g.useState(null), f = (h) => {
    if (e?.(h), !i.readOnly && n) {
      if (h.nativeEvent.isComposing) return;
      if (h.nativeEvent.code === "ArrowDown" && (h.preventDefault(), i.store.dropdownOpened ? d(i.store.selectNextOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), h.nativeEvent.code === "ArrowUp" && (h.preventDefault(), i.store.dropdownOpened ? d(i.store.selectPreviousOption()) : (i.store.openDropdown("keyboard"), d(i.store.selectActiveOption()), i.store.updateSelectedOptionIndex("selected", { scrollIntoView: !0 }))), h.nativeEvent.code === "Enter" || h.nativeEvent.code === "NumpadEnter") {
        if (h.nativeEvent.keyCode === 229) return;
        const v = i.store.getSelectedOptionIndex();
        i.store.dropdownOpened && v !== -1 ? (h.preventDefault(), i.store.clickSelectedOption()) : s === "button" && (h.preventDefault(), i.store.openDropdown("keyboard"));
      }
      h.key === "Escape" && i.store.closeDropdown("keyboard"), h.nativeEvent.code === "Space" && s === "button" && (h.preventDefault(), i.store.toggleDropdown("keyboard"));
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
    onKeyDown: f,
    onClick: (h) => {
      s === "button" && h.currentTarget.focus(), t?.(h);
    }
  };
}
const zk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Iv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxEventsTarget", zk, e), f = Kl(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = gn(), m = xf({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  });
  return g.cloneElement(f, {
    ...m,
    ...d,
    [n]: ut(c, p.store.targetRef, Yu(f))
  });
});
Iv.displayName = "@mantine/core/ComboboxEventsTarget";
const jf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ComboboxFooter", null, e), i = gn();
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
jf.classes = Vt;
jf.displayName = "@mantine/core/ComboboxFooter";
const Sf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ce("ComboboxGroup", null, e), f = gn(), p = kn(c), m = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(re, {
    role: "group",
    "aria-labelledby": m ? p : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [m && /* @__PURE__ */ l.jsx("div", {
      id: p,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Sf.classes = Vt;
Sf.displayName = "@mantine/core/ComboboxGroup";
const kf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ComboboxHeader", null, e), i = gn();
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
kf.classes = Vt;
kf.displayName = "@mantine/core/ComboboxHeader";
function Mv({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Mv.displayName = "@mantine/core/ComboboxHiddenInput";
const Cf = we((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: f, onMouseOver: p, disabled: m, selected: h, mod: v, ...w } = t, x = gn(), y = g.useId(), S = c || y;
  return /* @__PURE__ */ l.jsx(re, {
    ...x.getStyles("option", {
      className: o,
      classNames: n,
      styles: s,
      style: r
    }),
    ...w,
    id: S,
    mod: [
      "combobox-option",
      {
        "combobox-active": d,
        "combobox-disabled": m,
        "combobox-selected": h
      },
      v
    ],
    role: "option",
    onClick: (j) => {
      m ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), f?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), p?.(j);
    }
  });
});
Cf.classes = Vt;
Cf.displayName = "@mantine/core/ComboboxOption";
const Ef = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ce("ComboboxOptions", null, e), d = gn(), f = kn(s);
  return g.useEffect(() => {
    d.store.setListId(f);
  }, [f]), /* @__PURE__ */ l.jsx(re, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...c,
    id: f,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (p) => {
      p.preventDefault(), a?.(p);
    }
  });
});
Ef.classes = Vt;
Ef.displayName = "@mantine/core/ComboboxOptions";
const Fk = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Nf = we((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: f, ...p } = ce("ComboboxSearch", Fk, e), m = gn(), h = m.getStyles("search"), v = xf({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(wn, {
    ref: ut(f, m.store.searchRef),
    classNames: [{ input: h.className }, t],
    styles: [{ input: h.style }, n],
    size: d || m.size,
    ...v,
    ...p,
    __staticSelector: "Combobox"
  });
});
Nf.classes = Vt;
Nf.displayName = "@mantine/core/ComboboxSearch";
const _k = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Av = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxTarget", _k, e), f = Kl(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = gn(), m = xf({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  }), h = g.cloneElement(f, {
    ...m,
    ...d
  });
  return /* @__PURE__ */ l.jsx(dn.Target, {
    refProp: n,
    ref: ut(c, p.store.targetRef),
    children: h
  });
});
Av.displayName = "@mantine/core/ComboboxTarget";
function Bk(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Vk(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Hk(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Pf({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = $t({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), f = g.useRef(-1), p = g.useRef(null), m = g.useRef(null), h = g.useRef(-1), v = g.useRef(-1), w = g.useRef(-1), x = g.useCallback((F = "unknown") => {
    i || (c(!0), r?.(F));
  }, [
    c,
    r,
    i
  ]), y = g.useCallback((F = "unknown") => {
    i && (c(!1), o?.(F));
  }, [
    c,
    o,
    i
  ]), S = g.useCallback((F = "unknown") => {
    i ? y(F) : x(F);
  }, [
    y,
    x,
    i
  ]), j = g.useCallback(() => {
    const F = Wn(m.current);
    Fi(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), C = g.useCallback((F) => {
    const I = Wn(m.current), N = Fi(`#${d.current}`, I), P = N ? ao("[data-combobox-option]", N) : null;
    if (!P) return null;
    const D = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return f.current = D, P?.[D] && !P[D].hasAttribute("data-combobox-disabled") ? (j(), P[D].setAttribute("data-combobox-selected", "true"), P[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[D].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const F = Wn(m.current), I = Fi(`#${d.current} [data-combobox-active]`, F);
    if (I) {
      const N = ao(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === I);
      return C(N);
    }
    return C(0);
  }, [C]), M = g.useCallback(() => {
    const F = Wn(m.current), I = ao(`#${d.current} [data-combobox-option]`, F);
    return C(Vk(f.current, I, s));
  }, [C, s]), A = g.useCallback(() => {
    const F = Wn(m.current), I = ao(`#${d.current} [data-combobox-option]`, F);
    return C(Bk(f.current, I, s));
  }, [C, s]), R = g.useCallback(() => {
    const F = Wn(m.current), I = ao(`#${d.current} [data-combobox-option]`, F);
    return C(Hk(I));
  }, [C]), $ = g.useCallback((F = "selected", I) => {
    if (typeof F == "number") {
      f.current = F;
      const N = Wn(m.current), P = ao(`#${d.current} [data-combobox-option]`, N);
      I?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    w.current = window.setTimeout(() => {
      const N = Wn(m.current), P = ao(`#${d.current} [data-combobox-option]`, N), D = P.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      f.current = D, I?.scrollIntoView && P[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), T = g.useCallback(() => {
    f.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const F = Wn(m.current);
    ao(`#${d.current} [data-combobox-option]`, F)?.[f.current]?.click();
  }, []), z = g.useCallback((F) => {
    d.current = F;
  }, []), _ = g.useCallback(() => {
    h.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), O = g.useCallback(() => {
    v.current = window.setTimeout(() => m.current?.focus(), 0);
  }, []), q = g.useCallback(() => f.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(h.current), window.clearTimeout(v.current), window.clearTimeout(w.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: y,
    toggleDropdown: S,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: q,
    selectOption: C,
    selectFirstOption: R,
    selectActiveOption: E,
    selectNextOption: M,
    selectPreviousOption: A,
    resetSelectedOption: T,
    updateSelectedOptionIndex: $,
    listId: d.current,
    setListId: z,
    clickSelectedOption: B,
    searchRef: p,
    focusSearchInput: _,
    targetRef: m,
    focusTarget: O
  };
}
const qk = {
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
}, Lv = qe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": pl(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : et(n),
    "--combobox-option-fz": pl(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), $e = (e) => {
  const t = ce("Combobox", qk, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: m, __staticSelector: h, readOnly: v, attributes: w, floatingHeight: x, middlewares: y, ...S } = t, j = x === "viewport" ? {
    ...y,
    flip: !1,
    size: {
      ...typeof y?.size == "object" ? y.size : {},
      padding: typeof y?.size == "object" && y.size.padding !== void 0 ? y.size.padding : 10,
      apply: ({ availableHeight: R, availableWidth: $, elements: T, ...B }) => {
        T.floating.style.setProperty("--combobox-floating-max-height", `${R}px`);
        const z = y?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: R,
          availableWidth: $,
          elements: T,
          ...B
        }) : z && Object.assign(T.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${R}px`
        });
      }
    }
  } : y, C = Pf(), E = a || C, M = _e({
    name: h || "Combobox",
    classes: Vt,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: w,
    vars: i,
    varsResolver: Lv
  }), A = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(Ok, {
    value: {
      getStyles: M,
      store: E,
      onOptionSubmit: c,
      size: f,
      resetSelectionOnOptionHover: m,
      readOnly: v,
      floatingHeight: x
    },
    children: /* @__PURE__ */ l.jsx(dn, {
      opened: E.dropdownOpened,
      ...S,
      middlewares: j,
      onChange: (R) => !R && A(),
      withRoles: !1,
      unstyled: r,
      children: s
    })
  });
}, Wk = (e) => e;
$e.extend = Wk;
$e.classes = Vt;
$e.varsResolver = Lv;
$e.displayName = "@mantine/core/Combobox";
$e.Target = Av;
$e.Dropdown = bf;
$e.Options = Ef;
$e.Option = Cf;
$e.Search = Nf;
$e.Empty = wf;
$e.Chevron = Ya;
$e.Footer = jf;
$e.Header = kf;
$e.EventsTarget = Iv;
$e.DropdownTarget = Rv;
$e.Group = Sf;
$e.ClearButton = Tv;
$e.HiddenInput = Mv;
function $v({ children: e, role: t }) {
  const n = g.use(eS);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Tf = g.createContext(null), Uk = { hiddenInputValuesSeparator: "," }, Rf = er(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: m, ...h } = ce("CheckboxGroup", Uk, e), [v, w] = $t({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const C = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const E = v.includes(C);
    !E && p && v.length >= p || w(E ? v.filter((M) => M !== C) : [...v, C]);
  }, y = (j) => {
    if (m) return !0;
    if (!p) return !1;
    const C = v.includes(j), E = v.length >= p;
    return !C && E;
  }, S = v.join(d);
  return /* @__PURE__ */ l.jsx(Tf, {
    value: {
      value: v,
      onChange: x,
      size: r,
      isDisabled: y
    },
    children: /* @__PURE__ */ l.jsxs(wn.Wrapper, {
      size: r,
      ...s,
      ...h,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx($v, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: S,
        ...f
      })]
    })
  });
}));
Rf.classes = wn.Wrapper.classes;
Rf.displayName = "@mantine/core/CheckboxGroup";
var Ov = { card: "m_26775b0a" };
const Dv = g.createContext(null), Kk = { withBorder: !0 }, zv = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), ic = we((e) => {
  const t = ce("CheckboxCard", Kk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: f, value: p, onClick: m, defaultChecked: h, onChange: v, indeterminate: w, attributes: x, ...y } = t, S = _e({
    name: "CheckboxCard",
    classes: Ov,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: zv,
    rootSelector: "card"
  }), j = g.use(Tf), C = typeof c == "boolean" ? c : j ? j.value.includes(p || "") : void 0, [E, M] = $t({
    value: C,
    defaultValue: h,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(Dv, {
    value: {
      checked: E,
      indeterminate: w
    },
    children: /* @__PURE__ */ l.jsx(Zn, {
      mod: [{
        "with-border": f,
        checked: E,
        indeterminate: w
      }, d],
      ...S("card"),
      ...y,
      role: "checkbox",
      "aria-checked": w ? "mixed" : E,
      onClick: (A) => {
        m?.(A), j?.onChange(p || ""), M(!E);
      }
    })
  });
});
ic.displayName = "@mantine/core/CheckboxCard";
ic.classes = Ov;
ic.varsResolver = zv;
var Fv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Gk = {
  icon: eg,
  variant: "filled",
  radius: "sm"
}, _v = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : Et(n, e),
    "--checkbox-icon-color": r ? Et(r, e) : Ua(a, e) ? zs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), lc = we((e) => {
  const t = ce("CheckboxIndicator", Gk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: f, color: p, iconColor: m, autoContrast: h, checked: v, mod: w, variant: x, disabled: y, attributes: S, ...j } = t, C = _e({
    name: "CheckboxIndicator",
    classes: Fv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: S,
    vars: i,
    varsResolver: _v,
    rootSelector: "indicator"
  }), E = g.use(Dv), M = typeof d == "boolean" ? d : E?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(re, {
    ...C("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: y
    }, w],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: M,
      ...C("icon")
    })
  });
});
lc.displayName = "@mantine/core/CheckboxIndicator";
lc.classes = Fv;
lc.varsResolver = _v;
var Bv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Yk = Bv;
function If({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: f, error: p, size: m, labelPosition: h = "left", bodyElement: v = "div", labelElement: w = "label", variant: x, style: y, vars: S, mod: j, attributes: C, ...E }) {
  const M = _e({
    name: e,
    props: t,
    className: n,
    style: y,
    classes: Bv,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: C
  }), A = c ? `${d}-description` : void 0, R = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(re, {
    ...M("root"),
    __vars: {
      "--label-fz": pl(m),
      "--label-lh": We(m, "label-lh")
    },
    mod: [{ "label-position": h }, j],
    variant: x,
    size: m,
    ...E,
    children: /* @__PURE__ */ l.jsxs(re, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...M("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...M("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(re, {
            component: w,
            htmlFor: w === "label" ? d : void 0,
            ...M("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(wn.Description, {
            id: A,
            size: m,
            __inheritStyles: !1,
            ...M("description"),
            children: c
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(wn.Error, {
            id: R,
            size: m,
            __inheritStyles: !1,
            ...M("error"),
            children: p
          })
        ]
      })]
    })
  });
}
If.displayName = "@mantine/core/InlineInput";
var Vv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Xk = {
  labelPosition: "right",
  icon: eg,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Hv = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Ut(t),
    "--checkbox-color": s === "outline" ? c : Et(n, e),
    "--checkbox-icon-color": r ? Et(r, e) : Ua(a, e) ? zs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), _n = we((e) => {
  const t = ce("Checkbox", Xk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: f, size: p, radius: m, wrapperProps: h, checked: v, labelPosition: w, description: x, error: y, disabled: S, variant: j, indeterminate: C, icon: E, rootRef: M, iconColor: A, onChange: R, autoContrast: $, mod: T, attributes: B, readOnly: z, onClick: _, withErrorStyles: O, ref: q, ...F } = t, I = g.useRef(null), N = g.use(Tf), P = p || N?.size, D = _e({
    name: "Checkbox",
    props: t,
    classes: Vv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Hv
  }), { styleProps: H, rest: L } = Og(F), V = kn(f), W = [
    x ? `${V}-description` : void 0,
    y && typeof y != "boolean" ? `${V}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(L.value) ?? v,
    onChange: (pe) => {
      z || (N?.onChange(pe), R?.(pe));
    }
  }, ee = N?.isDisabled?.(L.value) ?? !1, ue = S || ee;
  return g.useEffect(() => {
    I.current && (I.current.indeterminate = C || !1, C ? I.current.setAttribute("data-indeterminate", "true") : I.current.removeAttribute("data-indeterminate"));
  }, [C]), /* @__PURE__ */ l.jsx(If, {
    ...D("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: V,
    size: P,
    labelPosition: w,
    label: d,
    description: x,
    error: y,
    disabled: ue,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": Q.checked || v || void 0,
    variant: j,
    ref: M,
    mod: T,
    attributes: B,
    inert: L.inert,
    ...H,
    ...h,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...D("inner"),
      mod: { labelPosition: w },
      children: [/* @__PURE__ */ l.jsx(re, {
        component: "input",
        id: V,
        ref: ut(I, q),
        mod: {
          error: !!y,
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
        indeterminate: C,
        ...D("icon")
      })]
    })
  });
});
_n.classes = {
  ...Vv,
  ...Yk
};
_n.varsResolver = Hv;
_n.displayName = "@mantine/core/Checkbox";
_n.Group = Rf;
_n.Indicator = lc;
_n.Card = ic;
function ba(e) {
  return "group" in e;
}
function qv({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    ba(a) && r.push({
      group: a.group,
      items: qv({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), ba(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function Jk(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Wv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ba(n)) Wv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Zk(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Uv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!ba(e)) {
    const c = Zk(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(tg, { className: Vt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Vt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx($e.Option, {
      value: e.value,
      disabled: e.disabled,
      className: xo({ [Vt.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : f
    });
  }
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Uv, {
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
function Qk({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: m, checkIconPosition: h, nothingFoundMessage: v, unstyled: w, labelId: x, renderOption: y, scrollAreaProps: S, "aria-label": j }) {
  const C = gn();
  Wv(e);
  const E = typeof r == "string" ? (o || qv)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, M = Jk(E), A = E.map((R, $) => /* @__PURE__ */ l.jsx(Uv, {
    data: R,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: m,
    checkIconPosition: h,
    unstyled: w,
    renderOption: y
  }, ba(R) ? `group-${typeof R.group == "string" ? R.group : $}` : `${R.value}`));
  return /* @__PURE__ */ l.jsx($e.Dropdown, {
    hidden: t || n && M,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs($e.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(oo.Autosize, {
        mah: (i ?? C.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...S,
        children: A
      }) : A, M && v && /* @__PURE__ */ l.jsx($e.Empty, { children: v })]
    })
  });
}
var Kv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const Gv = qe((e, { radius: t, color: n, gradient: o, variant: r, size: s, autoContrast: a, circle: i }) => {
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
    "--badge-dot-color": r === "dot" ? Et(n, e) : void 0
  } };
}), cc = cf((e) => {
  const t = ce("Badge", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: f, leftSection: p, rightSection: m, children: h, variant: v, fullWidth: w, autoContrast: x, circle: y, mod: S, attributes: j, ...C } = t, E = _e({
    name: "Badge",
    props: t,
    classes: Kv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Gv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    variant: v,
    mod: [{
      block: w,
      circle: y,
      "with-right-section": !!m,
      "with-left-section": !!p
    }, S],
    ...E("root", { variant: v }),
    ...C,
    children: [
      p && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "left",
        children: p
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...E("label"),
        children: h
      }),
      m && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "right",
        children: m
      })
    ]
  });
});
cc.classes = Kv;
cc.varsResolver = Gv;
cc.displayName = "@mantine/core/Badge";
function eC(e) {
  const t = e.currentTarget;
  return Wn(t).activeElement !== t;
}
var Yv = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const uh = { withShadow: !0 }, Xv = qe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Ut(t),
  "--cs-size": et(n)
} })), Mr = cf((e) => {
  const t = ce("ColorSwatch", uh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: f, children: p, attributes: m, ...h } = ce("ColorSwatch", uh, t), v = _e({
    name: "ColorSwatch",
    props: t,
    classes: Yv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Xv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    ...v("root", { focusable: !0 }),
    ...h,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...v("alphaOverlay") }),
      f && /* @__PURE__ */ l.jsx("span", { ...v("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...v("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...v("childrenOverlay"),
        children: p
      })
    ]
  });
});
Mr.classes = Yv;
Mr.varsResolver = Xv;
Mr.displayName = "@mantine/core/ColorSwatch";
function yn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function tC({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const nC = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function oC(e, t = "deg") {
  return Number(e) * (nC[t] || 1);
}
const rC = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function fh(e) {
  const t = rC.exec(e);
  return t ? tC({
    h: oC(t[1], t[2]),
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
function Gd({ r: e, g: t, b: n, a: o }) {
  const r = Math.max(e, t, n), s = r - Math.min(e, t, n), a = s ? r === e ? (t - n) / s : r === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: yn(60 * (a < 0 ? a + 6 : a), 3),
    s: yn(r ? s / r * 100 : 0, 3),
    v: yn(r / 255 * 100, 3),
    a: o
  };
}
function Yd(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Gd({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Gd({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function sC(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => yn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Yd(s),
      a
    };
  }
  const o = t.slice(0, 6), r = n(t.slice(6, 8));
  return {
    ...Yd(o),
    a: r
  };
}
const aC = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function ph(e) {
  const t = aC.exec(e);
  return t ? Gd({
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
const Jv = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, iC = {
  hex: Yd,
  hexa: sC,
  rgb: ph,
  rgba: ph,
  hsl: fh,
  hsla: fh
};
function aa(e) {
  for (const [, t] of Object.entries(Jv)) if (t.test(e)) return !0;
  return !1;
}
function lr(e) {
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
  for (const [n, o] of Object.entries(Jv)) if (o.test(t)) return iC[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const dc = g.createContext(null);
function Mf({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(re, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Mf.displayName = "@mantine/core/ColorPickerThumb";
var uc = {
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
const Fs = we((e) => {
  const t = ce("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: f, round: p, size: m = "md", focusable: h = !0, value: v, overlays: w, thumbColor: x = "transparent", onScrubStart: y, onScrubEnd: S, __staticSelector: j = "ColorPicker", attributes: C, ref: E, ...M } = t, A = _e({
    name: j,
    classes: uc,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    rootSelector: "slider"
  }), R = g.use(dc)?.getStyles || A, $ = Ir(), [T, B] = g.useState({
    y: 0,
    x: v / f
  }), z = g.useRef(T), _ = (N) => p ? Math.round(N * f) : N * f, { ref: O } = _g(({ x: N, y: P }) => {
    z.current = {
      x: N,
      y: P
    }, c?.(_(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = z.current;
      d?.(_(N)), S?.();
    },
    onScrubStart: y
  });
  hs(() => {
    B({
      y: 0,
      x: v / f
    });
  }, [v]);
  const q = (N, P) => {
    N.preventDefault();
    const D = Fg(P);
    c?.(_(D.x)), d?.(_(D.x));
  }, F = (N) => {
    switch (N.key) {
      case "ArrowRight":
        q(N, {
          x: T.x + 0.05,
          y: T.y
        });
        break;
      case "ArrowLeft":
        q(N, {
          x: T.x - 0.05,
          y: T.y
        });
    }
  }, I = w.map((N, P) => /* @__PURE__ */ g.createElement("div", {
    ...R("sliderOverlay"),
    style: N,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(re, {
    ...M,
    ref: ut(O, E),
    ...R("slider"),
    size: m,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: h ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${m})` },
    children: [I, /* @__PURE__ */ l.jsx(Mf, {
      position: T,
      ...R("thumb", { style: {
        top: et(1),
        background: x
      } })
    })]
  });
});
Fs.displayName = "@mantine/core/ColorSlider";
Fs.classes = uc;
const lC = { __staticSelector: "AlphaSlider" }, Af = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("AlphaSlider", lC, e);
  return /* @__PURE__ */ l.jsx(Fs, {
    ...s,
    value: t,
    onChange: (a) => n?.(yn(a, 2)),
    onChangeEnd: (a) => o?.(yn(a, 2)),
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
Af.displayName = "@mantine/core/AlphaSlider";
Af.classes = Fs.classes;
function Zv({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), f = a * (1 - (1 - r + i) * s), p = i % 6;
  return {
    r: yn([
      a,
      d,
      c,
      c,
      f,
      a
    ][p] * 255),
    g: yn([
      f,
      a,
      a,
      d,
      c,
      c
    ][p] * 255),
    b: yn([
      c,
      c,
      f,
      a,
      a,
      d
    ][p] * 255),
    a: yn(o, 2)
  };
}
function hh(e, t) {
  const { r: n, g: o, b: r, a: s } = Zv(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${yn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function mh({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${yn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Vi(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Qv(e) {
  const { r: t, g: n, b: o } = Zv(e);
  return `#${Vi(t)}${Vi(n)}${Vi(o)}`;
}
function cC(e) {
  const t = Math.round(e.a * 255);
  return `${Qv(e)}${Vi(t)}`;
}
const ad = {
  hex: Qv,
  hexa: (e) => cC(e),
  rgb: (e) => hh(e, !1),
  rgba: (e) => hh(e, !0),
  hsl: (e) => mh(e, !1),
  hsla: (e) => mh(e, !0)
};
function Tn(e, t) {
  return t ? e in ad ? ad[e](t) : ad.hex(t) : "#000000";
}
const dC = { __staticSelector: "HueSlider" }, Lf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("HueSlider", dC, e);
  return /* @__PURE__ */ l.jsx(Fs, {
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
Lf.displayName = "@mantine/core/HueSlider";
Lf.classes = Fs.classes;
function ey({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...f }) {
  const { getStyles: p } = g.use(dc), [m, h] = g.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), v = g.useRef(m), { ref: w } = _g(({ x: S, y: j }) => {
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
    h({
      x: o.s / 100,
      y: 1 - o.v / 100
    });
  }, [o.s, o.v]);
  const x = (S, j) => {
    S.preventDefault();
    const C = Fg(j);
    t({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    }), n({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    });
  }, y = (S) => {
    switch (S.key) {
      case "ArrowUp":
        x(S, {
          y: m.y - 0.05,
          x: m.x
        });
        break;
      case "ArrowDown":
        x(S, {
          y: m.y + 0.05,
          x: m.x
        });
        break;
      case "ArrowRight":
        x(S, {
          x: m.x + 0.05,
          y: m.y
        });
        break;
      case "ArrowLeft":
        x(S, {
          x: m.x - 0.05,
          y: m.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(re, {
    ...p("saturation"),
    ref: w,
    ...f,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": m.x,
    "aria-valuetext": Tn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: y,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Mf, {
        position: m,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
ey.displayName = "@mantine/core/Saturation";
function ty({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const f = g.use(dc), p = a.map((m, h) => /* @__PURE__ */ g.createElement(Mr, {
    ...f.getStyles("swatch"),
    unstyled: f.unstyled,
    component: "button",
    type: "button",
    color: m,
    key: h,
    radius: "sm",
    onClick: () => {
      n(m), o?.(m);
    },
    "aria-label": m,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === m && /* @__PURE__ */ l.jsx(tg, {
    size: "35%",
    color: tS(m) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(re, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
ty.displayName = "@mantine/core/Swatches";
const uC = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, ny = qe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": We(t, "cp-preview-size"),
  "--cp-width": We(t, "cp-width"),
  "--cp-body-spacing": cn(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": We(t, "cp-thumb-size"),
  "--cp-saturation-height": We(t, "cp-saturation-height")
} })), fc = we((e) => {
  const t = ce("ColorPicker", uC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: m, withPicker: h, size: v, saturationLabel: w, hueLabel: x, alphaLabel: y, focusable: S, swatches: j, swatchesPerRow: C, fullWidth: E, onColorSwatchClick: M, __staticSelector: A, mod: R, attributes: $, name: T, hiddenInputProps: B, ...z } = t, _ = _e({
    name: A,
    props: t,
    classes: uc,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: ny
  }), O = g.useRef(c || "hex"), q = g.useRef(""), F = g.useRef(-1), I = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [P, D, H] = $t({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [L, V] = g.useState(lr(P)), W = () => {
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
      return q.current = Tn(O.current, Le), Le;
    }), D(q.current);
  };
  return hs(() => {
    typeof d == "string" && aa(d) && !I.current && V(lr(d));
  }, [d]), hs(() => {
    O.current = c || "hex", D(Tn(O.current, L));
  }, [c]), /* @__PURE__ */ l.jsx(dc, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(re, {
      ..._("wrapper"),
      size: v,
      mod: [{ "full-width": E }, R],
      ...z,
      children: [
        T && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: T,
          value: P,
          ...B
        }),
        h && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(ey, {
          value: L,
          onChange: ee,
          onChangeEnd: ({ s: ue, v: pe }) => m?.(Tn(O.current, {
            ...L,
            s: ue,
            v: pe
          })),
          color: P,
          size: v,
          focusable: S,
          saturationLabel: w,
          onScrubStart: W,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(Lf, {
              value: L.h,
              onChange: (ue) => ee({ h: ue }),
              onChangeEnd: (ue) => m?.(Tn(O.current, {
                ...L,
                h: ue
              })),
              size: v,
              focusable: S,
              "aria-label": x,
              onScrubStart: W,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(Af, {
              value: L.a,
              onChange: (ue) => ee({ a: ue }),
              onChangeEnd: (ue) => {
                m?.(Tn(O.current, {
                  ...L,
                  a: ue
                }));
              },
              size: v,
              color: Tn("hex", L),
              focusable: S,
              "aria-label": y,
              onScrubStart: W,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(Mr, {
            color: P,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(ty, {
          data: j,
          swatchesPerRow: C,
          focusable: S,
          setValue: D,
          value: P,
          onChangeEnd: (ue) => {
            const pe = Tn(c, lr(ue));
            M?.(pe), m?.(pe), H || V(lr(ue));
          }
        })
      ]
    })
  });
});
fc.classes = uc;
fc.varsResolver = ny;
fc.displayName = "@mantine/core/ColorPicker";
function fC({ style: e, ...t }) {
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
var gh = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const vh = {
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
}, oy = qe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": We(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": We(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": We(t, "ci-preview-size") }
})), Xa = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], vh, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: m, value: h, defaultValue: v, onChange: w, onChangeEnd: x, onClick: y, onFocus: S, onBlur: j, inputProps: C, format: E = "hex", wrapperProps: M, readOnly: A, withPicker: R, swatches: $, disabled: T, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: O, ...q } = oS("ColorInput", vh, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: gh,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: oy
  }), { resolvedClassNames: I, resolvedStyles: N } = tc({
    classNames: n,
    styles: o,
    props: t
  }), [P, D] = g.useState(!1), [H, L] = g.useState(""), [V, W] = $t({
    value: h,
    defaultValue: v,
    finalValue: "",
    onChange: w
  }), { supported: Q, open: ee } = yS(), ue = /* @__PURE__ */ l.jsx($n, {
    ...m,
    ...F("eyeDropperButton", {
      className: m?.className,
      style: m?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => ee().then((X) => {
      if (X?.sRGBHex) {
        const ae = Tn(E, lr(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ l.jsx(fC, { ...F("eyeDropperIcon") })
  }), pe = (X) => {
    S?.(X), D(!0);
  }, Le = (X) => {
    a && W(H), j?.(X), D(!1);
  }, se = (X) => {
    y?.(X), D(!0);
  };
  return g.useEffect(() => {
    (aa(V) || V.trim() === "") && L(V);
  }, [V]), hs(() => {
    aa(V) && W(Tn(E, lr(V)));
  }, [E]), /* @__PURE__ */ l.jsx(wn.Wrapper, {
    ...M,
    classNames: I,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(dn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: O ? "target" : void 0,
      ...i,
      classNames: I,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: A || R === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(dn.Target, { children: /* @__PURE__ */ l.jsx(wn, {
        autoComplete: "off",
        ...q,
        ...C,
        classNames: I,
        styles: N,
        disabled: T,
        __staticSelector: "ColorInput",
        onFocus: pe,
        onBlur: Le,
        onClick: se,
        spellCheck: !1,
        value: V,
        onChange: (X) => {
          const ae = X.currentTarget.value;
          W(ae), aa(ae) && x?.(Tn(E, lr(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Mr, {
          color: aa(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !T && !A && Q ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(dn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: gh.dropdown,
        children: /* @__PURE__ */ l.jsx(fc, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: W,
          onChangeEnd: x,
          format: E,
          swatches: $,
          swatchesPerRow: _,
          withPicker: R,
          size: C.size,
          focusable: !1,
          unstyled: r,
          styles: N,
          classNames: I,
          onColorSwatchClick: () => p && D(!1),
          attributes: M.attributes,
          fullWidth: O
        })
      })]
    })
  });
});
Xa.classes = mn.classes;
Xa.varsResolver = oy;
Xa.displayName = "@mantine/core/ColorInput";
var ry = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const pC = { orientation: "horizontal" }, sy = qe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? Et(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(o, "divider-size")
} })), pc = we((e) => {
  const t = ce("Divider", pC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: f, labelPosition: p, mod: m, attributes: h, ...v } = t, w = _e({
    name: "Divider",
    classes: ry,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: sy
  });
  return /* @__PURE__ */ l.jsx(re, {
    mod: [{
      orientation: d,
      withLabel: !!f
    }, m],
    role: "separator",
    ...w("root"),
    ...v,
    children: f && /* @__PURE__ */ l.jsx(re, {
      component: "span",
      mod: { position: p },
      ...w("label"),
      children: f
    })
  });
});
pc.classes = ry;
pc.varsResolver = sy;
pc.displayName = "@mantine/core/Divider";
const ay = er((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: f, ref: p, ...m } = ce("FileButton", null, e), h = g.useRef(null), v = () => {
    !c && h.current?.click();
  }, w = (y) => {
    if (y.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(y.currentTarget.files) : y.currentTarget.files[0] || null);
  };
  return ng(i, () => {
    h.current && (h.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: w,
    ref: ut(p, h),
    name: s,
    form: a,
    capture: d,
    ...f
  }), n({
    onClick: v,
    ...m
  })] });
});
ay.displayName = "@mantine/core/FileButton";
const hC = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), mC = {
  valueComponent: hC,
  size: "sm"
}, hc = er((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], mC, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: f, valueComponent: p, clearable: m, clearSectionMode: h, clearButtonProps: v, readOnly: w, capture: x, fileInputProps: y, rightSection: S, size: j, placeholder: C, component: E, resetRef: M, classNames: A, styles: R, attributes: $, ...T } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = tc({
    classNames: A,
    styles: R,
    props: t
  }), [O, q] = $t({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(O) ? O.length !== 0 : O !== null, I = /* @__PURE__ */ l.jsx(Ql, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = m && F && !w;
  return g.useEffect(() => {
    (Array.isArray(O) && O.length === 0 || O === null) && B.current?.();
  }, [O]), /* @__PURE__ */ l.jsx(ay, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: f,
    resetRef: ut(B, M),
    disabled: w,
    capture: x,
    inputProps: y,
    children: (P) => /* @__PURE__ */ l.jsx(mn, {
      component: E || "button",
      rightSection: S,
      __clearSection: I,
      __clearable: N,
      __clearSectionMode: h,
      ...P,
      ...T,
      __staticSelector: "FileInput",
      multiline: !0,
      type: "button",
      pointer: !0,
      __stylesApiProps: t,
      unstyled: n,
      size: j,
      classNames: A,
      styles: R,
      attributes: $,
      children: F ? /* @__PURE__ */ l.jsx(p, { value: O }) : /* @__PURE__ */ l.jsx(wn.Placeholder, {
        __staticSelector: "FileInput",
        classNames: z,
        styles: _,
        attributes: $,
        children: C
      })
    })
  });
});
hc.classes = mn.classes;
hc.displayName = "@mantine/core/FileInput";
const gC = [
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
], yh = {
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
function bh(e) {
  Object.keys(yh).forEach((t) => {
    e.style.setProperty(t, yh[t], "important");
  });
}
function vC(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of gC) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let jt = null;
function yC(e, t, n = 1, o = 1 / 0) {
  jt || (jt = document.createElement("textarea"), jt.setAttribute("tabindex", "-1"), jt.setAttribute("aria-hidden", "true"), jt.setAttribute("aria-label", "autosize measurement"), bh(jt)), jt.parentNode === null && document.body.appendChild(jt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((m) => {
    jt.style[m] = a[m];
  }), bh(jt), jt.value = t;
  let c = i === "border-box" ? jt.scrollHeight + s : jt.scrollHeight - r;
  jt.value = t, c = i === "border-box" ? jt.scrollHeight + s : jt.scrollHeight - r, jt.value = "x";
  const d = jt.scrollHeight - r;
  let f = d * n;
  i === "border-box" && (f = f + r + s), c = Math.max(f, c);
  let p = d * o;
  return i === "border-box" && (p = p + r + s), c = Math.min(p, c), [c, d];
}
function bC({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = g.useRef(null), i = ut(a, o), c = g.useRef(0), d = g.useRef(0), f = () => {
    const h = a.current;
    if (!h) return;
    const v = vC(h);
    if (!v) return;
    const [w] = yC(v, h.value || h.placeholder || "x", t, e);
    c.current !== w && (c.current = w, h.style.setProperty("height", `${w}px`, "important"));
  }, p = g.useEffectEvent(f), m = (h) => {
    s || f(), n?.(h);
  };
  return g.useLayoutEffect(f), g.useEffect(() => {
    const h = () => f();
    return window.addEventListener("resize", h), () => window.removeEventListener("resize", h);
  }, []), g.useEffect(() => {
    const h = a.current;
    if (!h || typeof ResizeObserver > "u") return;
    d.current = h.offsetWidth;
    let v = 0;
    const w = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(v), v = requestAnimationFrame(p));
    });
    return w.observe(h), () => {
      cancelAnimationFrame(v), w.disconnect();
    };
  }, []), g.useEffect(() => {
    const h = () => f();
    return document.fonts.addEventListener("loadingdone", h), () => document.fonts.removeEventListener("loadingdone", h);
  }, []), g.useEffect(() => {
    const h = (v) => {
      if (a.current?.form === v.target && !s) {
        const w = a.current.value;
        requestAnimationFrame(() => {
          a.current && w !== a.current.value && f();
        });
      }
    };
    return document.body.addEventListener("reset", h), () => document.body.removeEventListener("reset", h);
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...r,
    onChange: m,
    ref: i
  });
}
const br = we((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Bg() !== "test", f = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(mn, {
    component: d ? bC : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
br.classes = mn.classes;
br.displayName = "@mantine/core/Textarea";
const [wC, _s] = No("Modal component was not found in tree");
var To = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const mc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalBody", null, e), i = _s();
  return /* @__PURE__ */ l.jsx(fv, {
    ...i.getStyles("body", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
mc.classes = To;
mc.displayName = "@mantine/core/ModalBody";
const gc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalCloseButton", null, e), i = _s();
  return /* @__PURE__ */ l.jsx(pv, {
    ...i.getStyles("close", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
gc.classes = To;
gc.displayName = "@mantine/core/ModalCloseButton";
const vc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ce("ModalContent", null, e), d = _s(), f = d.scrollAreaComponent || Pk;
  return /* @__PURE__ */ l.jsx(hv, {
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
    children: /* @__PURE__ */ l.jsx(f, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${et(d.yOffset)} * 2))` },
      children: a
    })
  });
});
vc.classes = To;
vc.displayName = "@mantine/core/ModalContent";
const yc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalHeader", null, e), i = _s();
  return /* @__PURE__ */ l.jsx(mv, {
    ...i.getStyles("header", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
yc.classes = To;
yc.displayName = "@mantine/core/ModalHeader";
const bc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalOverlay", null, e), i = _s();
  return /* @__PURE__ */ l.jsx(gv, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
bc.classes = To;
bc.displayName = "@mantine/core/ModalOverlay";
const xC = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Pr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, iy = qe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Ut(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": et(o),
  "--modal-x-offset": et(r)
} })), Ja = we((e) => {
  const t = ce("ModalRoot", xC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: f, fullScreen: p, centered: m, xOffset: h, __staticSelector: v, attributes: w, ...x } = t, y = _e({
    name: v,
    classes: To,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: iy
  });
  return /* @__PURE__ */ l.jsx(wC, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: y,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(uv, {
      ...y("root"),
      "data-full-screen": p || void 0,
      "data-centered": m || void 0,
      "data-offset-scrollbars": d === oo.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Ja.classes = To;
Ja.varsResolver = iy;
Ja.displayName = "@mantine/core/ModalRoot";
const ly = g.createContext(null);
function cy({ children: e }) {
  const [t, n] = g.useState([]), [o, r] = g.useState(Pr("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(ly, {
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
cy.displayName = "@mantine/core/ModalStack";
const wc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalTitle", null, e), i = _s();
  return /* @__PURE__ */ l.jsx(vv, {
    ...i.getStyles("title", {
      classNames: t,
      style: o,
      styles: r,
      className: n
    }),
    ...a
  });
});
wc.classes = To;
wc.displayName = "@mantine/core/ModalTitle";
const jC = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: Pr("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ft = we((e) => {
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: f, ...p } = ce("Modal", jC, e), m = g.use(ly), h = !!t || r, v = m && d ? {
    closeOnEscape: m.currentId === d,
    trapFocus: m.currentId === d,
    zIndex: m.getZIndex(d),
    __handledEscapeEvents: m.handledEscapeEvents
  } : {}, w = n === !1 ? !1 : d && m ? m.currentId === d : c;
  return g.useEffect(() => {
    m && d && (c ? m.addModal(d, f || Pr("modal")) : m.removeModal(d));
  }, [
    c,
    d,
    f
  ]), /* @__PURE__ */ l.jsxs(Ja, {
    radius: i,
    opened: c,
    zIndex: m && d ? m.getZIndex(d) : f,
    ...p,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(bc, {
      visible: w,
      transitionProps: m && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(vc, {
      radius: i,
      __hidden: m && d && c ? d !== m.currentId : !1,
      children: [h && /* @__PURE__ */ l.jsxs(yc, { children: [t && /* @__PURE__ */ l.jsx(wc, { children: t }), r && /* @__PURE__ */ l.jsx(gc, { ...s })] }), /* @__PURE__ */ l.jsx(mc, { children: a })]
    })]
  });
});
ft.classes = To;
ft.displayName = "@mantine/core/Modal";
ft.Root = Ja;
ft.Overlay = bc;
ft.Content = vc;
ft.Body = mc;
ft.Header = yc;
ft.Title = wc;
ft.CloseButton = gc;
ft.Stack = cy;
function SC(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function kC(e) {
  return "group" in e;
}
function $f({ data: e }) {
  if (kC(e)) {
    const r = e.items.map((s) => /* @__PURE__ */ l.jsx($f, { data: s }, s.value));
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
$f.displayName = "@mantine/core/NativeSelectOption";
const CC = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Xo = we((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], CC, e), c = Ev(t).map((d, f) => /* @__PURE__ */ l.jsx($f, { data: d }, f));
  return /* @__PURE__ */ l.jsx(mn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Ya, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Xo.classes = mn.classes;
Xo.displayName = "@mantine/core/NativeSelect";
function dy(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var gs;
(function(e) {
  e.event = "event", e.props = "prop";
})(gs || (gs = {}));
function $o() {
}
function EC(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function wa(e) {
  return !!(e || "").match(/\d/);
}
function zo(e) {
  return e == null;
}
function NC(e) {
  return typeof e == "number" && isNaN(e);
}
function uy(e) {
  return zo(e) || NC(e) || typeof e == "number" && !isFinite(e);
}
function fy(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function PC(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function TC(e, t, n) {
  var o = PC(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function wh(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t.current.apply(t, o);
  });
  return n.current;
}
function Of(e, t) {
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
function RC(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function py(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function xh(e, t) {
  return Array(t + 1).join(e);
}
function hy(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + xh("0", Math.abs(a)) + r : a >= i ? r = r + xh("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function jh(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Of(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(w, x, y) {
    return w.length > y ? (Number(w[0]) + Number(x)).toString() + w.substring(1, w.length) : x + w;
  }, f[0]));
  var m = py(f[1] || "", t, n), h = i ? "-" : "", v = o ? "." : "";
  return "" + h + p + v + m;
}
function ar(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var my = EC(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), IC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function MC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function id(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function AC() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function LC(e) {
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
function $C(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function OC(e, t, n, o, r, s, a) {
  a === void 0 && (a = $C);
  var i = r.findIndex(function(C) {
    return C;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, f = e.length, p = {}, m = new Array(d), h = 0; h < d; h++) {
    m[h] = -1;
    for (var v = 0, w = f; v < w; v++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: h,
        formattedValueIndex: v
      });
      if (x && p[v] !== !0) {
        m[h] = v, p[v] = !0;
        break;
      }
    }
  }
  for (var y = o; y < d && (m[y] === -1 || !s(n[y])); )
    y++;
  var S = y === d || m[y] === -1 ? f : m[y];
  for (y = o - 1; y > 0 && m[y] === -1; )
    y--;
  var j = y === -1 || m[y] === -1 ? 0 : m[y] + 1;
  return j > S ? S : o - j < S - o ? j : S;
}
function Sh(e, t, n, o) {
  var r = e.length;
  if (t = MC(t, 0, r), o === "left") {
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
function DC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(wa(e[n]) || wa(e[n - 1]));
  return t;
}
function gy(e, t, n, o, r, s) {
  s === void 0 && (s = $o);
  var a = wh(function(v, w) {
    var x, y;
    return uy(v) ? (y = "", x = "") : typeof v == "number" || w ? (y = typeof v == "number" ? hy(v) : v, x = o(y)) : (y = r(v, void 0), x = o(y)), { formattedValue: x, numAsString: y };
  }), i = g.useState(function() {
    return a(zo(e) ? t : e, n);
  }), c = i[0], d = i[1], f = wh(function(v, w) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, w);
  }), p = e, m = n;
  zo(e) && (p = c.numAsString, m = !0);
  var h = a(p, m);
  return g.useMemo(function() {
    d(h);
  }, [h.formattedValue]), g.useEffect(function() {
    if (!zo(t) && zo(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      f({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: gs.props });
    }
  }, []), [c, f];
}
function zC(e) {
  return e.replace(/[^0-9]/g, "");
}
function FC(e) {
  return e;
}
function _C(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = FC);
  var i = e.removeFormatting;
  i === void 0 && (i = zC);
  var c = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, m = e.onChange;
  m === void 0 && (m = $o);
  var h = e.onKeyDown;
  h === void 0 && (h = $o);
  var v = e.onMouseUp;
  v === void 0 && (v = $o);
  var w = e.onFocus;
  w === void 0 && (w = $o);
  var x = e.onBlur;
  x === void 0 && (x = $o);
  var y = e.value, S = e.getCaretBoundary;
  S === void 0 && (S = DC);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = wa);
  var C = e.isCharacterSame, E = dy(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), M = gy(y, c, !!d, a, i, f), A = M[0], R = A.formattedValue, $ = A.numAsString, T = M[1], B = g.useRef(), z = g.useRef({ formattedValue: R, numAsString: $ }), _ = function(K, J) {
    z.current = { formattedValue: K.formattedValue, numAsString: K.value }, T(K, J);
  }, O = g.useState(!1), q = O[0], F = O[1], I = g.useRef(null), N = g.useRef({
    setCaretTimeout: null,
    focusTimeout: null
  });
  g.useEffect(function() {
    return F(!0), function() {
      clearTimeout(N.current.setCaretTimeout), clearTimeout(N.current.focusTimeout);
    };
  }, []);
  var P = a, D = function(K, J) {
    var fe = parseFloat(J);
    return {
      formattedValue: K,
      value: J,
      floatValue: isNaN(fe) ? void 0 : fe
    };
  }, H = function(K, J, fe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (ar(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && ar(K, J);
    }, 0));
  }, L = function(K, J, fe) {
    return Sh(K, J, S(K), fe);
  }, V = function(K, J, fe) {
    var Ie = S(J), Oe = OC(J, R, K, fe, Ie, j, C);
    return Oe = Sh(J, Oe, Ie), Oe;
  }, W = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Ie = K.source, Oe = K.event, ge = K.numAsString, xe;
    if (fe) {
      var Ke = K.inputValue || fe.value, Ve = id(fe);
      fe.value = J, xe = V(Ke, J, Ve), xe !== void 0 && H(fe, xe, J);
    }
    J !== R && _(D(J, ge), { event: Oe, source: Ie });
  };
  g.useEffect(function() {
    var K = z.current, J = K.formattedValue, fe = K.numAsString;
    (R !== J || $ !== fe) && _(D(R, $), {
      event: void 0,
      source: gs.props
    });
  }, [R, $]);
  var Q = I.current ? id(I.current) : void 0, ee = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  ee(function() {
    var K = I.current;
    if (R !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, R, Q);
      K.value = R, H(K, J, R);
    }
  }, [R]);
  var ue = function(K, J, fe) {
    var Ie = J.target, Oe = B.current ? IC(B.current, Ie.selectionEnd) : my(R, K), ge = Object.assign(Object.assign({}, Oe), { lastValue: R }), xe = i(K, ge), Ke = P(xe);
    if (xe = i(Ke, void 0), p && !p(D(Ke, xe))) {
      var Ve = J.target, ie = id(Ve), zt = V(K, R, ie);
      return Ve.value = R, H(Ve, zt, R), !1;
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
    var J = K.target, fe = J.value, Ie = ue(fe, K, gs.event);
    Ie && m(K), B.current = void 0;
  }, se = function(K) {
    var J = K.target, fe = K.key, Ie = J.selectionStart, Oe = J.selectionEnd, ge = J.value;
    ge === void 0 && (ge = "");
    var xe;
    fe === "ArrowLeft" || fe === "Backspace" ? xe = Math.max(Ie - 1, 0) : fe === "ArrowRight" ? xe = Math.min(Ie + 1, ge.length) : fe === "Delete" && (xe = Ie);
    var Ke = 0;
    fe === "Delete" && Ie === Oe && (Ke = 1);
    var Ve = fe === "ArrowLeft" || fe === "ArrowRight";
    if (xe === void 0 || Ie !== Oe && !Ve) {
      h(K), pe(J, Ke);
      return;
    }
    var ie = xe;
    if (Ve) {
      var zt = fe === "ArrowLeft" ? "left" : "right";
      ie = L(ge, xe, zt), ie !== xe && K.preventDefault();
    } else fe === "Delete" && !j(ge[xe]) ? ie = L(ge, xe, "right") : fe === "Backspace" && !j(ge[xe]) && (ie = L(ge, xe, "left"));
    ie !== xe && H(J, ie, ge), h(K), pe(J, Ke);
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
      xe !== Ie && !(Ie === 0 && Oe === ge.length) && H(J, xe, ge), w(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, he = function(K) {
    I.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ce = q && AC() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ce }, E, {
    type: t,
    value: R,
    onChange: Le,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: he
  });
  if (n === "text")
    return r ? Jr.createElement(Jr.Fragment, null, r(R, E) || null) : Jr.createElement("span", Object.assign({}, E, { ref: s }), R);
  if (o) {
    var Y = o;
    return Jr.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Jr.createElement("input", Object.assign({}, ne, { ref: s }));
}
function kh(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = xc(t), d = c.thousandSeparator, f = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && o, m = Of(e, a), h = m.beforeDecimal, v = m.afterDecimal, w = m.addNegation;
  return n !== void 0 && (v = py(v, n, !!o)), d && (h = TC(h, d, i)), r && (h = r + h), s && (v = v + s), w && (h = "-" + h), e = h + (p && f || "") + v, e;
}
function xc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, o = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), o || (o = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: o
  };
}
function BC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function VC(e, t) {
  return new RegExp("(^-)|[0-9]|" + fy(e), "g");
}
function HC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function qC(e, t, n) {
  var o;
  t === void 0 && (t = LC(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, f = d.start, p = d.end, m = xc(n), h = m.allowedDecimalSeparators, v = m.decimalSeparator, w = e[p] === v;
  if (wa(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - f === 1 && h.indexOf(e[f]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var y = function(I, N, P) {
    var D = !1, H = !1;
    s.startsWith("-") ? D = !1 : I.startsWith("--") ? (D = !1, H = !0) : a.startsWith("-") && I.length === a.length ? D = !1 : I[0] === "-" && (D = !0);
    var L = D ? 1 : 0;
    return H && (L = 2), L && (I = I.substring(L), N -= L, P -= L), { value: I, start: N, end: P, hasNegation: D };
  }, S = y(e, f, p), j = S.hasNegation;
  o = S, e = o.value, f = o.start, p = o.end;
  var C = y(t.lastValue, c.start, c.end), E = C.start, M = C.end, A = C.value, R = e.substring(f, p);
  e.length && A.length && (E > A.length - a.length || M < s.length) && !(R && a.startsWith(R)) && (e = A);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : f < s.length && ($ = f), e = e.substring($), p -= $;
  var T = e.length, B = e.length - a.length;
  e.endsWith(a) ? T = B : (p > B || p > e.length - a.length) && (T = p), e = e.substring(0, T), e = BC(j ? "-" + e : e, r), e = (e.match(VC(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(fy(v), "g"), function(I, N) {
    return N === z ? "." : "";
  });
  var _ = Of(e, r), O = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && O === "" && w && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function WC(e, t) {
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
function UC(e) {
  var t = xc(e), n = t.thousandSeparator, o = t.decimalSeparator, r = e.prefix;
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
function KC(e) {
  e = UC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = $o);
  var s = e.onBlur;
  s === void 0 && (s = $o);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, m = e.valueIsNumericString, h = e.onValueChange, v = dy(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), w = xc(e), x = w.decimalSeparator, y = w.allowedDecimalSeparators, S = function(F) {
    return kh(F, e);
  }, j = function(F, I) {
    return qC(F, I, e);
  }, C = zo(p) ? f : p, E = m ?? HC(C, d, t);
  zo(p) ? zo(f) || (E = E || typeof f == "number") : E = E || typeof p == "number";
  var M = function(F) {
    return uy(F) ? F : (typeof F == "number" && (F = hy(F)), E && typeof i == "number" ? jh(F, i, !!c) : F);
  }, A = gy(M(p), M(f), !!E, S, j, h), R = A[0], $ = R.numAsString, T = R.formattedValue, B = A[1], z = function(F) {
    var I = F.target, N = F.key, P = I.selectionStart, D = I.selectionEnd, H = I.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && D < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== D) {
      r(F);
      return;
    }
    N === "Backspace" && H[0] === "-" && P === d.length + 1 && n && ar(I, 1), i && c && (N === "Backspace" && H[P - 1] === x ? (ar(I, P - 1), F.preventDefault()) : N === "Delete" && H[P] === x && F.preventDefault()), y?.includes(N) && H[P] === x && ar(I, P + 1);
    var L = a === !0 ? "," : a;
    N === "Backspace" && H[P - 1] === L && ar(I, P - 1), N === "Delete" && H[P] === L && ar(I, P + 1), r(F);
  }, _ = function(F) {
    var I = $;
    if (I.match(/\d/g) || (I = ""), o || (I = RC(I)), c && i && (I = jh(I, i, c)), I !== $) {
      var N = kh(I, e);
      B({
        formattedValue: N,
        value: I,
        floatValue: parseFloat(I)
      }, {
        event: F,
        source: gs.event
      });
    }
    s(F);
  }, O = function(F) {
    return F === x ? !0 : wa(F);
  }, q = function(F) {
    var I = F.currentValue, N = F.lastValue, P = F.formattedValue, D = F.currentValueIndex, H = F.formattedValueIndex, L = I[D], V = P[H], W = my(N, I), Q = W.to, ee = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && c && i && I[Q.start] === x && ee(I) < D && ee(P) > H ? !1 : D >= Q.start && D < Q.end && y && y.includes(L) && V === x ? !0 : L === V;
  };
  return Object.assign(Object.assign({}, v), {
    value: T,
    valueIsNumericString: !1,
    isValidInputCharacter: O,
    isCharacterSame: q,
    onValueChange: B,
    format: S,
    removeFormatting: j,
    getCaretBoundary: function(F) {
      return WC(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function GC(e) {
  var t = KC(e);
  return Jr.createElement(_C, Object.assign({}, t));
}
function Ch(e, t) {
  return /\d/.test(e) || e === t;
}
function YC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Ch(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Ch(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function XC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function JC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((h) => h.length === 1)), a = e.split(""), i = a.reduce((h, v, w) => (s.has(v) && h.push(w), h), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], f = i.filter((h) => a[h] === d).length, p = r === "wan" ? 4 : 3;
  let m = -1;
  return f === 1 && (d === t ? m = c : d === n ? m = XC(e, c + 1) === p ? -1 : c : m = c), a.map((h, v) => v === m ? t : s.has(h) && h !== n ? "" : h).join("");
}
function Eh({ direction: e, style: t, ...n }) {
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
var Xd = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const ZC = /^(0\.0*|-0(\.0*)?)$/, Nh = /^-?0\d+(\.\d+)?\.?$/, QC = /\.\d*0$/, vy = /^-?\d+\.$/;
function Jd(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function ld(e) {
  return typeof e == "bigint";
}
function cd(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Jd(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function yy(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function dd(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || yy(e, t);
}
function ia(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function wi(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Hi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function eE(e) {
  return e.toString().replace(".", "").length;
}
function tE(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && eE(t) < 14 && t !== "";
}
function nE(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const ud = {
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
}, by = qe((e, { size: t }) => ({ controls: { "--ni-chevron-size": We(t, "ni-chevron-size") } }));
function Ph(e, t) {
  return t ? `${e}.` : e;
}
function oE(e, t) {
  const n = vy.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Ph(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Vo(r, t.min, t.max);
  return !t.trim && s === r ? e : Ph(s, n);
}
function rE(e, t) {
  if (e === "" || e === "-") return e;
  const n = ia(e);
  return n === null ? e : t.clampBehavior === "blur" ? Hi(n, t.min, t.max) : n;
}
const vs = er((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], ud, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: f, max: p, min: m, step: h, hideControls: v, rightSection: w, isAllowed: x, clampBehavior: y, onBlur: S, allowDecimal: j, decimalScale: C, onKeyDown: E, onKeyDownCapture: M, handlersRef: A, startValue: R, disabled: $, rightSectionPointerEvents: T, allowNegative: B, readOnly: z, size: _, rightSectionWidth: O, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: I, withKeyboardEvents: N, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: D, selectAllOnFocus: H, onMinReached: L, onMaxReached: V, onFocus: W, attributes: Q, ref: ee, ...ue } = t, pe = B ?? !0, Le = I ?? !0, se = _e({
    name: "NumberInput",
    classes: Xd,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: by
  }), { resolvedClassNames: X, resolvedStyles: ae } = tc({
    classNames: o,
    styles: r,
    props: t
  }), he = g.useRef(ld(d) || ld(f) ? "bigint" : "number");
  ld(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const Ce = he.current === "bigint", [ne, Y] = $t({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), K = F !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(0), Oe = typeof m == "number" ? m : void 0, ge = typeof p == "number" ? p : void 0, xe = typeof h == "number" ? h : ud.step, Ke = typeof R == "number" ? R : ud.startValue, Ve = wi(m), ie = wi(p), zt = wi(h) ?? BigInt(1), Pe = wi(R) ?? BigInt(0), It = (oe) => !yy(oe, pe) || Le && Nh.test(oe) ? oe : ia(oe) ?? oe, Hn = (oe) => {
    const ye = Number(oe);
    return Number.isSafeInteger(ye) ? ye : void 0;
  }, Nt = (oe, ye) => {
    ye.source === "event" && Y(Ce ? It(oe.value) : tE(oe.floatValue, oe.value) && !ZC.test(oe.value) && !(Le && Nh.test(oe.value)) && !QC.test(oe.value) && !vy.test(oe.value) ? oe.floatValue : oe.value), c?.(oe, ye);
  }, vn = (oe) => {
    const ye = String(oe).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ye ? Math.max(0, (ye[1] ? ye[1].length : 0) - (ye[2] ? +ye[2] : 0)) : 0;
  }, Te = (oe) => {
    J.current && typeof oe < "u" && J.current.setSelectionRange(oe, oe);
  }, Ye = g.useRef(zd);
  Ye.current = () => {
    if (Ce) {
      if (!dd(ne, pe)) return;
      let ot;
      const rt = ne;
      if (typeof rt == "bigint") {
        const Pt = rt + zt;
        ie !== void 0 && Pt > ie && V?.(), ot = ie !== void 0 && Pt > ie ? ie : Pt;
      } else if (typeof rt == "string" && rt !== "") {
        const Pt = ia(rt);
        if (Pt === null) return;
        const Nn = Pt + zt;
        ie !== void 0 && Nn > ie && V?.(), ot = ie !== void 0 && Nn > ie ? ie : Nn;
      } else ot = Hi(Pe, Ve, ie);
      const ht = ot.toString();
      Y(ot), c?.({
        floatValue: Hn(ot),
        formattedValue: ht,
        value: ht
      }, { source: "increment" }), setTimeout(() => Te(J.current?.value.length), 0);
      return;
    }
    if (!cd(ne)) return;
    let oe;
    const ye = vn(ne), Je = vn(xe), ro = Math.max(ye, Je), wt = 10 ** ro;
    if (!Jd(ne) && (typeof ne != "number" || Number.isNaN(ne))) oe = Vo(Ke, Oe, ge);
    else if (ge !== void 0) {
      const ot = (Math.round(Number(ne) * wt) + Math.round(xe * wt)) / wt;
      ot > ge && V?.(), oe = ot <= ge ? ot : ge;
    } else oe = (Math.round(Number(ne) * wt) + Math.round(xe * wt)) / wt;
    const pt = oe.toFixed(ro);
    Y(parseFloat(pt)), c?.({
      floatValue: parseFloat(pt),
      formattedValue: pt,
      value: pt
    }, { source: "increment" }), setTimeout(() => Te(J.current?.value.length), 0);
  };
  const nn = g.useRef(zd);
  nn.current = () => {
    if (Ce) {
      if (!dd(ne, pe)) return;
      let rt;
      const ht = Ve !== void 0 ? Ve : pe ? void 0 : BigInt(0), Pt = ne;
      if (typeof Pt == "bigint") {
        const Mo = Pt - zt;
        ht !== void 0 && Mo < ht && L?.(), rt = ht !== void 0 && Mo < ht ? ht : Mo;
      } else if (typeof Pt == "string" && Pt !== "") {
        const Mo = ia(Pt);
        if (Mo === null) return;
        const Ys = Mo - zt;
        ht !== void 0 && Ys < ht && L?.(), rt = ht !== void 0 && Ys < ht ? ht : Ys;
      } else rt = Hi(Pe, ht, ie);
      const Nn = rt.toString();
      Y(rt), c?.({
        floatValue: Hn(rt),
        formattedValue: Nn,
        value: Nn
      }, { source: "decrement" }), setTimeout(() => Te(J.current?.value.length), 0);
      return;
    }
    if (!cd(ne)) return;
    let oe;
    const ye = Oe !== void 0 ? Oe : pe ? Number.MIN_SAFE_INTEGER : 0, Je = vn(ne), ro = vn(xe), wt = Math.max(Je, ro), pt = 10 ** wt;
    if (!Jd(ne) && typeof ne != "number" || Number.isNaN(ne)) oe = Vo(Ke, ye, ge);
    else {
      const rt = (Math.round(Number(ne) * pt) - Math.round(xe * pt)) / pt;
      ye !== void 0 && rt < ye && L?.(), oe = ye !== void 0 && rt < ye ? ye : rt;
    }
    const ot = oe.toFixed(wt);
    Y(parseFloat(ot)), c?.({
      floatValue: parseFloat(ot),
      formattedValue: ot,
      value: ot
    }, { source: "decrement" }), setTimeout(() => Te(J.current?.value.length), 0);
  };
  const yt = (oe) => {
    const ye = oe.clipboardData.getData("text"), Je = ue.decimalSeparator || ".", ro = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, wt = JC(ye, {
      decimalSeparator: Je,
      thousandSeparator: ro,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (wt !== ye) {
      oe.preventDefault();
      const pt = J.current;
      if (pt) {
        const ot = pt.selectionStart ?? 0, rt = pt.selectionEnd ?? 0, ht = pt.value, Pt = ht.substring(0, ot) + wt + ht.substring(rt);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(pt, Pt), pt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Nn = ot + wt.length;
        setTimeout(() => Te(YC(Pt, Nn, pt.value, Je)), 0);
      }
    }
    ue.onPaste?.(oe);
  }, on = (oe) => {
    E?.(oe), !(z || !N) && (oe.key === "ArrowUp" && (oe.preventDefault(), Ye.current?.()), oe.key === "ArrowDown" && (oe.preventDefault(), nn.current?.()));
  }, or = (oe) => {
    if (M?.(oe), oe.key === "Backspace") {
      const ye = J.current;
      ye && ye.selectionStart === 0 && ye.selectionStart === ye.selectionEnd && (oe.preventDefault(), window.setTimeout(() => Te(0), 0));
    }
  }, rr = (oe) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(oe);
  }, _r = (oe) => {
    let ye = ne;
    Ce ? (y === "blur" && typeof ye == "bigint" && (ye = Hi(ye, Ve, ie)), P && typeof ye == "string" && (ye = rE(ye, {
      min: Ve,
      max: ie,
      clampBehavior: y
    }))) : typeof ye == "number" ? y === "blur" && (ye = Vo(ye, Oe, ge)) : typeof ye == "string" && (ye = oE(ye, {
      min: Oe,
      max: ge,
      trim: !!P && vn(ye) < 15,
      clamp: y === "blur"
    })), ne !== ye && Y(ye), S?.(oe);
  };
  ng(A, {
    increment: Ye.current,
    decrement: nn.current
  });
  const Io = (oe) => {
    oe ? Ye.current?.() : nn.current?.(), Ie.current += 1;
  }, Xe = (oe) => {
    if (Io(oe), K) {
      const ye = typeof q == "number" ? q : q(Ie.current);
      fe.current = window.setTimeout(() => Xe(oe), ye);
    }
  }, bt = (oe, ye) => {
    oe.preventDefault(), J.current?.focus(), Io(ye), K && (fe.current = window.setTimeout(() => Xe(ye), F));
  }, Kt = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Ie.current = 0;
  }, Br = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(Zn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && ge !== void 0 && ne >= ge || typeof ne == "bigint" && ie !== void 0 && ne >= ie,
      mod: { direction: "up" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        bt(oe, !0);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(Eh, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Zn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && Oe !== void 0 && ne <= Oe || typeof ne == "bigint" && Ve !== void 0 && ne <= Ve,
      mod: { direction: "down" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        bt(oe, !1);
      },
      onPointerUp: Kt,
      onPointerLeave: Kt,
      children: /* @__PURE__ */ l.jsx(Eh, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(mn, {
    component: GC,
    allowNegative: B,
    className: xo(Xd.root, n),
    size: _,
    ...ue,
    inputMode: Ce ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: ut(ee, J),
    onValueChange: Nt,
    rightSection: v || z || !(Ce ? dd(ne, pe) : cd(ne)) ? w : w || Br,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ce ? 0 : j ? C : 0,
    onPaste: yt,
    onFocus: rr,
    onKeyDown: on,
    onKeyDownCapture: or,
    rightSectionPointerEvents: T ?? ($ ? "none" : void 0),
    rightSectionWidth: O ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: I,
    allowedDecimalSeparators: D,
    onBlur: _r,
    attributes: Q,
    isAllowed: (oe) => {
      if (!(!x || x(oe))) return !1;
      if (y !== "strict") return !0;
      if (!Ce) return nE(oe.floatValue, Oe, ge);
      if (oe.value === "" || oe.value === "-") return !0;
      const ye = ia(oe.value);
      return ye === null ? !0 : (Ve === void 0 || ye >= Ve) && (ie === void 0 || ye <= ie);
    }
  });
});
vs.classes = {
  ...mn.classes,
  ...Xd
};
vs.varsResolver = by;
vs.displayName = "@mantine/core/NumberInput";
const Df = g.createContext(null), zf = er(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...f } = ce("RadioGroup", null, e), p = kn(i), [m, h] = $t({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), v = (w) => !c && h(typeof w == "string" ? w : w.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Df, {
    value: {
      value: m,
      onChange: v,
      size: r,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(wn.Wrapper, {
      size: r,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx($v, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
zf.classes = wn.Wrapper.classes;
zf.displayName = "@mantine/core/RadioGroup";
var wy = { card: "m_9dc8ae12" };
const xy = g.createContext(null), sE = { withBorder: !0 }, jy = qe((e, { radius: t }) => ({ card: { "--card-radius": Ut(t) } })), jc = we((e) => {
  const t = ce("RadioCard", sE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: f, value: p, onClick: m, name: h, onKeyDown: v, attributes: w, ...x } = t, y = _e({
    name: "RadioCard",
    classes: wy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: jy,
    rootSelector: "card"
  }), { dir: S } = Ul(), j = g.use(Df), C = typeof c == "boolean" ? c : j?.value === p || !1, E = h || j?.name, M = (A) => {
    if (v?.(A), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const R = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), $ = R.findIndex((z) => z === A.target), T = $ + 1 >= R.length ? 0 : $ + 1, B = $ - 1 < 0 ? R.length - 1 : $ - 1;
      A.nativeEvent.code === "ArrowDown" && (R[T].focus(), R[T].click()), A.nativeEvent.code === "ArrowUp" && (R[B].focus(), R[B].click()), A.nativeEvent.code === "ArrowLeft" && (R[S === "ltr" ? B : T].focus(), R[S === "ltr" ? B : T].click()), A.nativeEvent.code === "ArrowRight" && (R[S === "ltr" ? T : B].focus(), R[S === "ltr" ? T : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(xy, {
    value: { checked: C },
    children: /* @__PURE__ */ l.jsx(Zn, {
      mod: [{
        "with-border": f,
        checked: C
      }, d],
      ...y("card"),
      ...x,
      role: "radio",
      "aria-checked": C,
      name: E,
      onClick: (A) => {
        m?.(A), j?.onChange(p || "");
      },
      onKeyDown: M
    })
  });
});
jc.displayName = "@mantine/core/RadioCard";
jc.classes = wy;
jc.varsResolver = jy;
var Sy = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const aE = { icon: og }, ky = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Ut(t),
    "--radio-color": s === "outline" ? c : Et(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${We(o, "radio-size")} * 0.4)` : We(o, "radio-icon-size"),
    "--radio-icon-color": r ? Et(r, e) : Ua(a, e) ? zs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Sc = we((e) => {
  const t = ce("RadioIndicator", aE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: f, iconColor: p, autoContrast: m, checked: h, mod: v, variant: w, disabled: x, attributes: y, ...S } = t, j = _e({
    name: "RadioIndicator",
    classes: Sy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: ky,
    rootSelector: "indicator"
  }), C = g.use(xy), E = typeof h == "boolean" ? h : C?.checked || !1;
  return /* @__PURE__ */ l.jsx(re, {
    ...j("indicator", { variant: w }),
    variant: w,
    mod: [{
      checked: E,
      disabled: x
    }, v],
    ...S,
    children: /* @__PURE__ */ l.jsx(c, { ...j("icon") })
  });
});
Sc.displayName = "@mantine/core/RadioIndicator";
Sc.classes = Sy;
Sc.varsResolver = ky;
var Cy = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const iE = {
  labelPosition: "right",
  withErrorStyles: !0
}, Ey = qe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Ut(n),
    "--radio-color": s === "outline" ? c : Et(o, e),
    "--radio-icon-color": r ? Et(r, e) : Ua(a, e) ? zs({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), an = we((e) => {
  const t = ce("Radio", iE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: f, labelPosition: p, description: m, error: h, radius: v, color: w, variant: x, disabled: y, wrapperProps: S, icon: j = og, rootRef: C, iconColor: E, onChange: M, mod: A, attributes: R, withErrorStyles: $, checked: T, ...B } = t, z = _e({
    name: "Radio",
    classes: Cy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: Ey
  }), _ = g.use(Df), O = _?.size ?? d, q = t.size ? d : O, { styleProps: F, rest: I } = Og(B), N = kn(c), P = [
    m ? `${N}-description` : void 0,
    h && typeof h != "boolean" ? `${N}-error` : void 0,
    I["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = _ ? _.value === I.value : void 0, H = {
    checked: D ?? T,
    name: I.name ?? _?.name,
    onChange: (L) => {
      _?.onChange(L), M?.(L);
    },
    disabled: _?.disabled ?? y
  };
  return /* @__PURE__ */ l.jsx(If, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: q,
    labelPosition: p,
    label: f,
    description: m,
    error: h,
    disabled: H.disabled,
    classNames: n,
    styles: s,
    unstyled: a,
    "data-checked": (D ?? T) || void 0,
    variant: x,
    ref: C,
    mod: A,
    attributes: R,
    ...F,
    ...S,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(re, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...I,
        ...H,
        component: "input",
        mod: {
          error: !!h,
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
an.classes = Cy;
an.varsResolver = Ey;
an.displayName = "@mantine/core/Radio";
an.Group = zf;
an.Card = jc;
an.Indicator = Sc;
function lE({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: f, placement: p } = rg({
    placement: t,
    middleware: [sg({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), m = p.includes("right") ? e : t.includes("left") ? e * -1 : 0, h = p.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, v = g.useCallback(({ clientX: w, clientY: x }) => {
    !Number.isFinite(w) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: w,
        y: x,
        left: w + m,
        top: x + h,
        right: w,
        bottom: x
      };
    } });
  }, [c.reference]);
  return g.useEffect(() => {
    if (d.floating.current) {
      const w = s.current;
      w.addEventListener("mousemove", v);
      const x = t0(d.floating.current);
      return x.forEach((y) => {
        y.addEventListener("scroll", f);
      }), () => {
        w.removeEventListener("mousemove", v), x.forEach((y) => {
          y.removeEventListener("scroll", f);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    f,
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
var kc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const cE = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Pr("popover")
}, Ny = qe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Ut(t),
  "--tooltip-bg": n ? Et(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Cc = we((e) => {
  const t = ce("TooltipFloating", cE, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: f, color: p, label: m, offset: h, position: v, multiline: w, zIndex: x, disabled: y, defaultOpened: S, variant: j, vars: C, portalProps: E, attributes: M, ref: A, ...R } = t, $ = Ir(), T = _e({
    name: "TooltipFloating",
    props: t,
    classes: kc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: M,
    rootSelector: "tooltip",
    vars: C,
    varsResolver: Ny
  }), { handleMouseMove: B, x: z, y: _, opened: O, boundaryRef: q, floating: F, setOpened: I } = lE({
    offset: h,
    position: v,
    defaultOpened: S
  }), N = Kl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = ut(q, Yu(N), A), D = N.props, H = (V) => {
    D.onMouseEnter?.(V), B(V), I(!0);
  }, L = (V) => {
    D.onMouseLeave?.(V), I(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(sl, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(re, {
      ...R,
      ...T("tooltip", { style: {
        ...vl(s, $),
        zIndex: x,
        display: !y && O ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: F,
      mod: { multiline: w },
      children: m
    })
  }), g.cloneElement(N, {
    ...D,
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
Cc.classes = kc;
Cc.varsResolver = Ny;
Cc.displayName = "@mantine/core/TooltipFloating";
const Py = g.createContext({ withinGroup: !1 }), dE = {
  openDelay: 0,
  closeDelay: 0
};
function Ff(e) {
  const { openDelay: t, closeDelay: n, children: o } = ce("TooltipGroup", dE, e);
  return /* @__PURE__ */ l.jsx(Py, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(n0, {
      delay: {
        open: t,
        close: n
      },
      children: o
    })
  });
}
Ff.displayName = "@mantine/core/TooltipGroup";
Ff.extend = (e) => e;
function uE(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function fE(e) {
  const t = uE(e.middlewares), n = [d0(e.offset)];
  return t.shift && n.push(sg(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? _p() : _p(t.flip)), n.push(u0({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? ed() : ed(t.inline)) : e.inline && n.push(ed()), n;
}
function pE(e) {
  const [t, n] = g.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = g.use(Py).withinGroup, s = kn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: f, placement: p, middlewareData: { arrow: { x: m, y: h } = {} } } = rg({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: fE(e),
    whileElementsMounted: f0
  }), { delay: v, currentId: w, setCurrentId: x } = o0(d, { id: s }), { getReferenceProps: y, getFloatingProps: S } = r0([
    s0(d, {
      enabled: e.events?.hover,
      delay: r ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? a0() : null
    }),
    i0(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    l0(d, { role: "tooltip" }),
    c0(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(p);
  Zl(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const C = o && w && w !== s;
  return {
    x: i,
    y: c,
    arrowX: m,
    arrowY: h,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: S,
    getReferenceProps: y,
    isGroupPhase: C,
    opened: o,
    placement: p
  };
}
const hE = {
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
  zIndex: Pr("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Ty = qe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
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
}), Ar = we((e) => {
  const t = ce("Tooltip", hE, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: f, withinPortal: p, radius: m, color: h, classNames: v, styles: w, unstyled: x, style: y, className: S, withArrow: j, arrowSize: C, arrowOffset: E, arrowRadius: M, arrowPosition: A, offset: R, transitionProps: $, multiline: T, events: B, interactive: z, zIndex: _, disabled: O, onClick: q, onMouseEnter: F, onMouseLeave: I, inline: N, variant: P, keepMounted: D, vars: H, portalProps: L, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: ee, attributes: ue, target: pe, ref: Le, ...se } = t, { dir: X } = Ul(), ae = g.useRef(null), he = pE({
    position: p0(X, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: f,
    events: B,
    interactive: z,
    arrowRef: ae,
    arrowOffset: E,
    offset: typeof R == "number" ? R + (j ? C / 2 : 0) : R,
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
    classes: kc,
    className: S,
    style: y,
    classNames: v,
    styles: w,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: Ty
  }), ne = Kl(n);
  if (!pe && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ce("tooltip"), K = z && !O && !!he.opened, J = A === "merge" && j ? h0({
    position: he.placement,
    dir: X
  }) : void 0;
  if (pe) {
    const ge = sh($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(sl, {
      ...L,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(fl, {
        ...ge,
        keepMounted: D,
        mounted: !O && !!he.opened,
        duration: he.isGroupPhase ? 10 : ge.duration,
        children: (xe) => /* @__PURE__ */ l.jsxs(re, {
          ...se,
          "data-fixed": W === "fixed" || void 0,
          variant: P,
          mod: [{
            multiline: T,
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
          children: [s, /* @__PURE__ */ l.jsx(Bp, {
            ref: ae,
            arrowX: he.arrowX,
            arrowY: he.arrowY,
            visible: j,
            position: he.placement,
            arrowSize: C,
            arrowOffset: E,
            arrowRadius: M,
            arrowPosition: A,
            ...Ce("arrow")
          })]
        })
      })
    }) });
  }
  const fe = ne.props, Ie = ut(he.reference, Yu(ne), Le), Oe = sh($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(sl, {
    ...L,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(fl, {
      ...Oe,
      keepMounted: D,
      mounted: !O && !!he.opened,
      duration: he.isGroupPhase ? 10 : Oe.duration,
      children: (ge) => /* @__PURE__ */ l.jsxs(re, {
        ...se,
        "data-fixed": W === "fixed" || void 0,
        variant: P,
        mod: [{
          multiline: T,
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
        children: [s, /* @__PURE__ */ l.jsx(Bp, {
          ref: ae,
          arrowX: he.arrowX,
          arrowY: he.arrowY,
          visible: j,
          position: he.placement,
          arrowSize: C,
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
    className: xo(S, fe.className),
    [r]: Ie
  }))] });
});
Ar.classes = kc;
Ar.varsResolver = Ty;
Ar.displayName = "@mantine/core/Tooltip";
Ar.Floating = Cc;
Ar.Group = Ff;
var Ry = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const mE = { withItemsBorders: !0 }, Iy = qe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Ut(t),
  "--sc-color": n ? Et(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(r, "sc-padding"),
  "--sc-font-size": pl(r)
} })), Jo = er((e) => {
  const t = ce("SegmentedControl", mE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: f, onChange: p, size: m, name: h, disabled: v, readOnly: w, fullWidth: x, orientation: y, radius: S, color: j, transitionDuration: C, transitionTimingFunction: E, variant: M, autoContrast: A, withItemsBorders: R, mod: $, attributes: T, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: Ry,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Iy
  }), O = Ir(), q = c.map((se) => ES(se) ? {
    label: `${se}`,
    value: se
  } : se), F = xS(), [I, N] = g.useState(eh()), [P, D] = g.useState(null), [H, L] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, L({ ...H }));
  }, [W, Q] = $t({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), ee = kn(h), ue = q.map((se) => `${se.value}`), pe = q.map((se) => /* @__PURE__ */ g.createElement(re, {
    ..._("control"),
    mod: {
      active: W === se.value,
      orientation: y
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
    onChange: () => !w && Q(se.value),
    "data-focus-ring": O.focusRing,
    key: `${se.value}-input`
  }), /* @__PURE__ */ g.createElement(re, {
    component: "label",
    ..._("label"),
    mod: {
      active: W === se.value && !(v || se.disabled),
      disabled: v || se.disabled,
      "read-only": w
    },
    htmlFor: `${ee}-${se.value}`,
    ref: (X) => V(X, `${se.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? zs({
      color: j,
      theme: O,
      autoContrast: A
    }) : void 0 },
    key: `${se.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: se.label
  })))), Le = ut(B, D);
  return nh(() => {
    N(eh());
  }, [c.length]), nh(() => {
    L((se) => {
      const X = {};
      return ue.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(re, {
    ..._("root"),
    variant: M,
    size: m,
    ref: Le,
    mod: [{
      "full-width": x,
      orientation: y,
      initialized: F,
      "with-items-borders": R
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof W < "u" && /* @__PURE__ */ l.jsx(ac, {
      target: H[`${W}`],
      parent: P,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, I), pe]
  });
});
Jo.classes = Ry;
Jo.varsResolver = Iy;
Jo.displayName = "@mantine/core/SegmentedControl";
const gE = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, cs = er((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], gE, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: m, onChange: h, data: v, value: w, defaultValue: x, selectFirstOptionOnChange: y, selectFirstOptionOnDropdownOpen: S, onOptionSubmit: j, comboboxProps: C, readOnly: E, disabled: M, filter: A, limit: R, withScrollArea: $, maxDropdownHeight: T, floatingHeight: B, size: z, searchable: _, rightSection: O, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: I, nothingFoundMessage: N, name: P, form: D, searchValue: H, defaultSearchValue: L, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: ee, id: ue, clearable: pe, clearSectionMode: Le, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: he, autoComplete: Ce, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Ie, openOnFocus: Oe, attributes: ge, ...xe } = t, Ke = g.useMemo(() => Ev(v), [v]), Ve = g.useRef({}), ie = g.useMemo(() => Nv(Ke), [Ke]), zt = kn(ue), [Pe, It, Hn] = $t({
    value: w,
    defaultValue: x,
    finalValue: null,
    onChange: h
  }), Nt = Pe != null ? `${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`] : void 0, vn = vS(Nt), [Te, Ye, nn] = $t({
    value: H,
    defaultValue: L,
    finalValue: Nt ? Nt.label : "",
    onChange: V
  }), yt = Pf({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), S ? yt.selectFirstOption() : yt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(yt.resetSelectedOption, 0);
    }
  }), on = (Xe) => {
    Ye(Xe), yt.resetSelectedOption();
  }, { resolvedClassNames: or, resolvedStyles: rr } = tc({
    props: t,
    styles: o,
    classNames: n
  });
  g.useEffect(() => {
    y && yt.selectFirstOption();
  }, [y, Te]), g.useEffect(() => {
    w === null && on(""), w != null && Nt && (vn?.value !== Nt.value || vn?.label !== Nt.label) && on(Nt.label);
  }, [w, Nt]), g.useEffect(() => {
    !Hn && !nn && on(Pe != null ? `${Pe}` in ie ? ie[`${Pe}`]?.label : Ve.current[`${Pe}`]?.label || "" : "");
  }, [ie, Pe]), g.useEffect(() => {
    Pe && `${Pe}` in ie && (Ve.current[`${Pe}`] = ie[`${Pe}`]);
  }, [ie, Pe]);
  const _r = /* @__PURE__ */ l.jsx($e.ClearButton, {
    ...se,
    onClear: () => {
      It(null, null), on(""), he?.();
    }
  }), Io = pe && Pe != null && !M && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs($e, {
    store: yt,
    __staticSelector: "Select",
    classNames: or,
    styles: rr,
    unstyled: r,
    readOnly: E,
    size: z,
    attributes: ge,
    floatingHeight: B,
    keepMounted: Ie,
    onOptionSubmit: (Xe) => {
      j?.(Xe);
      const bt = W && `${ie[Xe].value}` == `${Pe}` ? null : ie[Xe], Kt = bt ? bt.value : null;
      Kt !== Pe && It(Kt, bt), !Hn && on(Kt != null && bt?.label || ""), yt.closeDropdown();
    },
    ...C,
    children: [/* @__PURE__ */ l.jsx($e.Target, {
      targetType: _ ? "input" : "button",
      autoComplete: Ce,
      withExpandedAttribute: !0,
      children: /* @__PURE__ */ l.jsx(mn, {
        id: zt,
        __defaultRightSection: /* @__PURE__ */ l.jsx($e.Chevron, {
          size: z,
          error: Q,
          unstyled: r,
          color: fe
        }),
        __clearSection: _r,
        __clearable: Io,
        __clearSectionMode: Le,
        rightSection: O,
        rightSectionPointerEvents: ee || "none",
        ...xe,
        size: z,
        __staticSelector: "Select",
        disabled: M,
        readOnly: E || !_,
        value: Te,
        onChange: (Xe) => {
          if (eC(Xe)) {
            if (!E) {
              const bt = SC(ie, Xe.currentTarget.value);
              bt && `${bt.value}` != `${Pe}` && (It(bt.value, bt), !Hn && on(bt.label));
            }
            return;
          }
          on(Xe.currentTarget.value), yt.openDropdown(), y && yt.selectFirstOption();
        },
        onFocus: (Xe) => {
          Oe && _ && yt.openDropdown(), f?.(Xe);
        },
        onBlur: (Xe) => {
          Ie && yt.clickSelectedOption(), yt.closeDropdown();
          const bt = Pe != null && (`${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`]);
          on(bt && bt.label || ""), p?.(Xe);
        },
        onClick: (Xe) => {
          _ ? yt.openDropdown() : yt.toggleDropdown(), m?.(Xe);
        },
        classNames: or,
        styles: rr,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(Qk, {
      data: Ke,
      hidden: E || M,
      filter: A,
      search: Te,
      limit: R,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: T,
      filterOptions: !!_ && Nt?.label !== Te,
      value: Pe,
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
    value: Pe,
    name: P,
    form: D,
    disabled: M,
    ...X
  })] });
});
cs.classes = {
  ...mn.classes,
  ...$e.classes
};
cs.displayName = "@mantine/core/Select";
function My(e) {
  if (e !== void 0)
    return typeof e == "number" ? et(e) : e;
}
function vE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Ir(), i = t === void 0 ? e : t, c = o !== void 0, d = uf({
    "--sg-spacing-x": cn(is(e)),
    "--sg-spacing-y": cn(is(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": My(o) } : { "--sg-cols": is(n)?.toString() }
  }), f = zi(a.breakpoints).reduce((m, h) => (m[h] || (m[h] = {}), typeof e == "object" && e[h] !== void 0 && (m[h]["--sg-spacing-x"] = cn(e[h])), typeof i == "object" && i[h] !== void 0 && (m[h]["--sg-spacing-y"] = cn(i[h])), !c && typeof n == "object" && n[h] !== void 0 && (m[h]["--sg-cols"] = n[h]), m), {}), p = lS(zi(f), a.breakpoints).filter((m) => zi(f[m.value]).length > 0).map((m) => ({
    query: `(min-width: ${a.breakpoints[m.value]})`,
    styles: f[m.value]
  }));
  return /* @__PURE__ */ l.jsx(df, {
    styles: d,
    media: p,
    selector: s
  });
}
function fd(e) {
  return typeof e == "object" && e !== null ? zi(e) : [];
}
function yE(e) {
  return e.sort((t, n) => ul(t) - ul(n));
}
function bE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return yE(Array.from(/* @__PURE__ */ new Set([
    ...fd(e),
    ...fd(t),
    ...o !== void 0 ? [] : fd(n)
  ])));
}
function wE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = uf({
    "--sg-spacing-x": cn(is(e)),
    "--sg-spacing-y": cn(is(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": My(o) } : { "--sg-cols": is(n)?.toString() }
  }), d = bE({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), f = d.reduce((m, h) => (m[h] || (m[h] = {}), typeof e == "object" && e[h] !== void 0 && (m[h]["--sg-spacing-x"] = cn(e[h])), typeof a == "object" && a[h] !== void 0 && (m[h]["--sg-spacing-y"] = cn(a[h])), !i && typeof n == "object" && n[h] !== void 0 && (m[h]["--sg-cols"] = n[h]), m), {}), p = d.map((m) => ({
    query: `simple-grid (min-width: ${m})`,
    styles: f[m]
  }));
  return /* @__PURE__ */ l.jsx(df, {
    styles: c,
    container: p,
    selector: s
  });
}
var Ay = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const xE = {
  cols: 1,
  spacing: "md",
  type: "media"
}, mo = we((e) => {
  const t = ce("SimpleGrid", xE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: f, type: p, minColWidth: m, autoFlow: h, autoRows: v, attributes: w, ...x } = t, y = _e({
    name: "SimpleGrid",
    classes: Ay,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i
  }), S = $g(), j = m !== void 0 ? h || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(wE, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...y("container"),
    children: /* @__PURE__ */ l.jsx(re, {
      ...y("root", { className: S }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(vE, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx(re, {
    ...y("root", { className: S }),
    ...x,
    "data-auto-cols": j
  })] });
});
mo.classes = Ay;
mo.displayName = "@mantine/core/SimpleGrid";
const [jE, SE] = No("Table component was not found in the tree");
var Za = {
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
function kE(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Lr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = we((r) => {
    const s = ce(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...f } = s, p = SE();
    return /* @__PURE__ */ l.jsx(re, {
      component: e,
      ...kE(p, t),
      ...p.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...f
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Za, o;
}
const Zd = Lr("th", { columnBorder: !0 }), Ly = Lr("td", { columnBorder: !0 }), qi = Lr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), $y = Lr("thead", { stickyHeader: !0 }), Oy = Lr("tbody"), Dy = Lr("tfoot"), zy = Lr("caption", { captionSide: !0 }), CE = { type: "scrollarea" }, Fy = qe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": et(t),
  "--table-max-height": et(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Ec = we((e) => {
  const t = ce("TableScrollContainer", CE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: f, type: p, scrollAreaProps: m, attributes: h, ...v } = t, w = _e({
    name: "TableScrollContainer",
    classes: Za,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: Fy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(re, {
    component: p === "scrollarea" ? oo : "div",
    ...p === "scrollarea" ? f ? {
      offsetScrollbars: "xy",
      ...m
    } : {
      offsetScrollbars: "x",
      ...m
    } : {},
    ...w("scrollContainer"),
    ...v,
    children: /* @__PURE__ */ l.jsx("div", {
      ...w("scrollContainerInner"),
      children: c
    })
  });
});
Ec.classes = Za;
Ec.varsResolver = Fy;
Ec.displayName = "@mantine/core/TableScrollContainer";
function _f({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(zy, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx($y, { children: /* @__PURE__ */ l.jsx(qi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Zd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Oy, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(qi, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(Ly, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Dy, { children: /* @__PURE__ */ l.jsx(qi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Zd, { children: t }, n)) }) })
  ] });
}
_f.displayName = "@mantine/core/TableDataRenderer";
const EE = {
  withRowBorders: !0,
  verticalSpacing: 7
}, _y = qe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": cn(o),
  "--table-vertical-spacing": cn(r),
  "--table-border-color": s ? Et(s, e) : void 0,
  "--table-striped-color": c && a ? Et(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? Et(i, e) : void 0,
  "--table-sticky-header-offset": p ? et(f) : void 0
} })), At = we((e) => {
  const t = ce("Table", EE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: m, striped: h, highlightOnHover: v, withColumnBorders: w, withRowBorders: x, withTableBorder: y, borderColor: S, layout: j, data: C, children: E, stickyHeader: M, stickyHeaderOffset: A, mod: R, tabularNums: $, attributes: T, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Za,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "table",
    vars: i,
    varsResolver: _y,
    stable: !0
  }), _ = h === !0 ? "odd" : h || void 0, O = f || "bottom", q = g.useMemo(() => ({
    getStyles: z,
    stickyHeader: M,
    striped: _,
    highlightOnHover: v,
    withColumnBorders: w,
    withRowBorders: x,
    captionSide: O
  }), [
    z,
    M,
    _,
    v,
    w,
    x,
    O
  ]);
  return /* @__PURE__ */ l.jsx(jE, {
    value: q,
    children: /* @__PURE__ */ l.jsx(re, {
      component: "table",
      mod: [{
        withTableBorder: y,
        tabularNums: $
      }, R],
      ...z("table"),
      ...B,
      children: E || !!C && /* @__PURE__ */ l.jsx(_f, { data: C })
    })
  });
});
At.classes = Za;
At.varsResolver = _y;
At.displayName = "@mantine/core/Table";
At.Td = Ly;
At.Th = Zd;
At.Tr = qi;
At.Thead = $y;
At.Tbody = Oy;
At.Tfoot = Dy;
At.Caption = zy;
At.ScrollContainer = Ec;
At.DataRenderer = _f;
const [NE, Bf] = No("Tabs component was not found in the tree");
var Qa = {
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
const Vf = we((e) => {
  const t = ce("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...f } = t, p = Bf();
  return /* @__PURE__ */ l.jsx(re, {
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
    ...f,
    children: n
  });
});
Vf.classes = Qa;
Vf.displayName = "@mantine/core/TabsList";
const Hf = we((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...f } = t, p = Lg(), m = Bf();
  g.useEffect(() => (m.setMountedPanel(r, !0), () => {
    m.setMountedPanel(r, !1);
  }), [r]);
  const h = m.value === r, v = m.keepMounted || d, w = m.keepMountedMode !== "display-none", x = v && w && p !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
    mode: h ? "visible" : "hidden",
    children: n
  }) : v || h ? n : null;
  return /* @__PURE__ */ l.jsx(re, {
    ...m.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, h ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: m.orientation }, c],
    role: "tabpanel",
    id: m.getPanelId(r),
    "aria-labelledby": m.getTabId(r),
    ...f,
    children: x
  });
});
Hf.classes = Qa;
Hf.displayName = "@mantine/core/TabsPanel";
const qf = we((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: f, style: p, classNames: m, styles: h, vars: v, mod: w, tabIndex: x, ...y } = t, S = Ir(), { dir: j } = Ul(), C = Bf(), E = a === C.value, M = (R) => {
    C.onChange(C.allowTabDeactivation && a === C.value ? null : a), i?.(R);
  }, A = {
    classNames: m,
    styles: h,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Zn, {
    ...C.getStyles("tab", {
      className: n,
      style: p,
      variant: C.variant,
      ...A
    }),
    disabled: d,
    unstyled: C.unstyled,
    variant: C.variant,
    mod: [{
      active: E,
      disabled: d,
      orientation: C.orientation,
      inverted: C.inverted,
      placement: C.orientation === "vertical" && C.placement
    }, w],
    role: "tab",
    id: C.getTabId(a),
    "aria-selected": E,
    tabIndex: x !== void 0 ? x : E || C.value === null ? 0 : -1,
    "aria-controls": C.mountedPanels.current.has(a) ? C.getPanelId(a) : void 0,
    onClick: M,
    __vars: { "--tabs-color": f ? Et(f, S) : void 0 },
    onKeyDown: Zm({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: C.activateTabWithKeyboard,
      loop: C.loop,
      orientation: C.orientation || "horizontal",
      dir: j,
      onKeyDown: c
    }),
    ...y,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabSection", A),
        "data-position": "left",
        children: s
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabLabel", A),
        children: o
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabSection", A),
        "data-position": "right",
        children: r
      })
    ]
  });
});
qf.classes = Qa;
qf.displayName = "@mantine/core/TabsTab";
const Th = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", PE = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, By = qe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Ut(t),
  "--tabs-color": Et(n, e),
  "--tabs-text-color": Ua(o, e) ? zs({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), Mt = we((e) => {
  const t = ce("Tabs", PE, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: m, radius: h, inverted: v, placement: w, keepMounted: x, keepMountedMode: y, classNames: S, styles: j, unstyled: C, className: E, style: M, vars: A, autoContrast: R, mod: $, attributes: T, ...B } = t, z = kn(c), _ = g.useRef(/* @__PURE__ */ new Set()), O = fS(), q = g.useCallback((P, D) => {
    const H = _.current;
    D && !H.has(P) ? (H.add(P), O()) : !D && H.has(P) && (H.delete(P), O());
  }, []), [F, I] = $t({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: Qa,
    className: E,
    style: M,
    classNames: S,
    styles: j,
    unstyled: C,
    attributes: T,
    vars: A,
    varsResolver: By
  });
  return /* @__PURE__ */ l.jsx(NE, {
    value: {
      placement: w,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: ml(`${z}-tab`, Th),
      getPanelId: ml(`${z}-panel`, Th),
      onChange: I,
      allowTabDeactivation: f,
      variant: p,
      color: m,
      radius: h,
      inverted: v,
      keepMounted: x,
      keepMountedMode: y,
      unstyled: C,
      getStyles: N,
      mountedPanels: _,
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(re, {
      id: z,
      variant: p,
      mod: [{
        orientation: s,
        inverted: s === "horizontal" && v,
        placement: s === "vertical" && w
      }, $],
      ...N("root"),
      ...B,
      children: a
    })
  });
});
Mt.classes = Qa;
Mt.varsResolver = By;
Mt.displayName = "@mantine/core/Tabs";
Mt.Tab = qf;
Mt.Panel = Hf;
Mt.List = Vf;
const nt = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "TextInput"
  ], null, e);
  return /* @__PURE__ */ l.jsx(mn, {
    component: "input",
    ...t,
    __staticSelector: "TextInput"
  });
});
nt.classes = mn.classes;
nt.displayName = "@mantine/core/TextInput";
function xa(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = xa(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function yl(e, t, n = []) {
  const o = xa(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? yl(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function Vy(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Vy(n.children)) : t.push(n.value), t), []);
}
function Nc(e, t, n = []) {
  const o = [];
  for (const r of e) if (Array.isArray(r.children) && r.children.length > 0) {
    const s = Nc(r.children, t, n);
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
function TE(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Nc(t, n).result.some((o) => o.value === e && o.checked);
}
const RE = Vg(TE);
function IE(e, t, n) {
  return n.length === 0 ? !1 : Nc(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const ME = Vg(IE);
function Hy(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && Hy(e, r.children, n, o);
  }), o;
}
function AE(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...yl(r, t))), Array.from(new Set(o));
}
function qy(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...qy(n.children));
  return t;
}
function Wy({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: m, checkStrictly: h = !1 } = {}) {
  const [v, w] = g.useState([]), [x, y] = $t({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: p
  }), [S, j] = $t({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [C, E] = $t({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [M, A] = g.useState(null), R = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [T, B] = g.useState([]), [z, _] = g.useState({}), O = g.useCallback((Y) => {
    y(Hy(x, Y, S)), E(AE(C, Y, h)), w(Y);
  }, [
    S,
    C,
    x,
    h
  ]), q = g.useCallback(async (Y) => {
    if (m && !(R.current.has(Y) || $.current.has(Y))) {
      R.current.add(Y), B(Array.from(R.current)), _((K) => {
        if (!(Y in K)) return K;
        const J = { ...K };
        return delete J[Y], J;
      });
      try {
        await m(Y), $.current.add(Y);
      } catch (K) {
        const J = K instanceof Error ? K : new Error(String(K));
        _((fe) => ({
          ...fe,
          [Y]: J
        }));
      } finally {
        R.current.delete(Y), B(Array.from(R.current));
      }
    }
  }, [m]), F = g.useCallback((Y) => {
    if (!m) return;
    const K = xa(Y, v);
    K && K.hasChildren && !Array.isArray(K.children) && q(Y);
  }, [
    m,
    v,
    q
  ]), I = g.useCallback((Y) => {
    const K = {
      ...x,
      [Y]: !x[Y]
    };
    K[Y] ? c?.(Y) : i?.(Y), K[Y] && F(Y), y(K);
  }, [
    i,
    c,
    x,
    F
  ]), N = g.useCallback((Y) => {
    x[Y] !== !1 && i?.(Y), y({
      ...x,
      [Y]: !1
    });
  }, [i, x]), P = g.useCallback((Y) => {
    x[Y] !== !0 && c?.(Y), F(Y), y({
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
    }), y(Y);
  }, [x, F]), H = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !1;
    }), y(Y);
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
    if (h)
      C.includes(Y) || E([...C, Y]);
    else {
      const K = yl(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...C, ...K])));
    }
  }, [
    v,
    C,
    h
  ]), ue = g.useCallback((Y) => {
    if (h) E(C.filter((K) => K !== Y));
    else {
      const K = yl(Y, v);
      E(C.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    C,
    h
  ]), pe = g.useCallback(() => {
    E(h ? qy(v) : Vy(v));
  }, [v, h]), Le = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => h ? C.map((Y) => {
    const K = xa(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : Nc(v, C).result, [
    h,
    C,
    v
  ]), X = g.useCallback((Y) => h ? C.includes(Y) : RE(Y, v, C), [
    h,
    C,
    v
  ]), ae = g.useCallback((Y) => h ? !1 : ME(Y, v, C), [
    h,
    C,
    v
  ]), he = g.useCallback((Y) => T.includes(Y), [T]), Ce = g.useCallback((Y) => z[Y] || null, [z]), ne = g.useCallback((Y) => {
    $.current.delete(Y), _((K) => {
      if (!(Y in K)) return K;
      const J = { ...K };
      return delete J[Y], J;
    });
  }, []);
  return g.useMemo(() => ({
    checkStrictly: h,
    multiple: a,
    expandedState: x,
    selectedState: S,
    checkedState: C,
    anchorNode: M,
    initialize: O,
    toggleExpanded: I,
    collapse: N,
    expand: P,
    expandAllNodes: D,
    collapseAllNodes: H,
    setExpandedState: y,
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
    h,
    a,
    x,
    S,
    C,
    M,
    O,
    I,
    N,
    P,
    D,
    H,
    y,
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
function LE(e, t, n) {
  const o = xa(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function $E(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const OE = {
  elementProps: {},
  dragHandleProps: void 0
};
function DE({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = g.useState(!1);
  return g.useEffect(() => {
    if (!i || !c) return;
    const w = () => d(!1);
    return window.addEventListener("mouseup", w), () => window.removeEventListener("mouseup", w);
  }, [i, c]), r ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (w) => {
        if (i && !c) return;
        w.stopPropagation(), w.dataTransfer.effectAllowed = "move", w.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = w.currentTarget, y = x.closest("[role=treeitem]");
        y && y.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (w) => {
        const x = s.current.draggedValue;
        if (!x || x === e || LE(o, x, e)) return;
        const y = w.currentTarget, S = $E(w, y, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: S
        })) {
          const C = s.current.currentDropTarget;
          C && C !== y && C.removeAttribute("data-drag-over"), y.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        w.preventDefault(), w.stopPropagation(), w.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== y && j.removeAttribute("data-drag-over"), y.setAttribute("data-drag-over", S), s.current.currentDropTarget = y;
      },
      onDragLeave: (w) => {
        const x = w.currentTarget, y = w.relatedTarget;
        y && x.contains(y) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (w) => {
        w.preventDefault(), w.stopPropagation();
        const x = w.currentTarget, y = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const S = s.current.draggedValue;
        if (S && y && S !== e) {
          const j = {
            draggedNode: S,
            targetNode: e,
            position: y
          };
          (!a || a(j)) && r(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (w) => {
        const x = w.currentTarget;
        x.removeAttribute("data-dragging");
        const y = x.closest("[role=treeitem]");
        y && y.removeAttribute("data-dragging");
        const S = s.current.currentDropTarget;
        S && S.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : OE;
}
function Rh(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function zE(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Wf({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: m, keepMounted: h, onDragDrop: v, allowDrop: w, withDragHandle: x, dragStateRef: y, data: S }) {
  const j = g.useRef(null), C = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !C, M = C || E, A = o.isNodeLoading(e.value), R = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, T = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Wf, {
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
    allowRangeSelection: f,
    expandOnSpace: p,
    checkOnSpace: m,
    keepMounted: h,
    onDragDrop: v,
    allowDrop: w,
    withDragHandle: x,
    dragStateRef: y,
    data: S
  }, N.value)), { elementProps: B, dragHandleProps: z } = DE({
    nodeValue: e.value,
    hasChildren: M,
    isExpanded: $,
    data: S,
    onDragDrop: v,
    dragStateRef: y,
    allowDrop: w,
    withDragHandle: x
  }), _ = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), $) {
        const P = N.currentTarget.querySelector("[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      } else o.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && M) o.collapse(e.value);
      else if (a) {
        const P = Vp(N.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const P = Vp(N.currentTarget, "[data-tree-root]");
      if (!P) return;
      N.stopPropagation(), N.preventDefault();
      const D = Array.from(P.querySelectorAll("[role=treeitem]")).filter((W) => zE(W, P)), H = D.indexOf(N.currentTarget);
      if (H === -1) return;
      const L = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = D[L];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = D[L];
        W && o.setSelectedState(Rh(o.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (p && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), m && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, O = (N) => {
    N.stopPropagation(), f && N.shiftKey && o.anchorNode ? (o.setSelectedState(Rh(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: O,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...B
  }, I = $ && A && T.length === 0;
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
        loadError: R,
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
            children: /* @__PURE__ */ l.jsx(Dg, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      h && T.length > 0 ? /* @__PURE__ */ l.jsx(g.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(re, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: T
        })
      }) : $ && T.length > 0 && /* @__PURE__ */ l.jsx(re, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: T
      })
    ]
  });
}
Wf.displayName = "@mantine/core/TreeNode";
var Uy = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Ky(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Ky(n.children)), t), []);
}
const FE = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Gy = qe((e, { levelOffset: t }) => ({ root: { "--level-offset": cn(t) } })), Pc = we((e) => {
  const t = ce("Tree", FE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: f, renderNode: p, selectOnClick: m, clearSelectionOnOutsideClick: h, allowRangeSelection: v, expandOnSpace: w, levelOffset: x, checkOnSpace: y, keepMounted: S, onDragDrop: j, allowDrop: C, withDragHandle: E, withLines: M, attributes: A, ref: R, ...$ } = t, T = Wy(), B = f || T, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Uy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Gy
  }), O = m0(() => h && B.clearSelected()), q = ut(R, O), F = g.useMemo(() => Ky(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const I = c.map((N, P) => /* @__PURE__ */ l.jsx(Wf, {
    node: N,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: m,
    controller: B,
    renderNode: p,
    flatValues: F,
    allowRangeSelection: v,
    expandOnSpace: w,
    checkOnSpace: y,
    keepMounted: S,
    onDragDrop: j,
    allowDrop: C,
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
Pc.displayName = "@mantine/core/Tree";
Pc.classes = Uy;
Pc.varsResolver = Gy;
function _E(e) {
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
function Yy(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Xy(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: f } = e, p = _E(f);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: f,
    kind: p,
    ...Yy(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function BE(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function VE(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function HE(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Xy(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function qE(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, f) => Xy(d, f === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const f = o.entries[d], { transaction: p, position: m, actor: h, kind: v, recordedAt: w, operation: x, outcome: y } = f, S = a.get(p), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: p,
        version: m,
        actor: h,
        kind: v,
        recordedAt: w,
        operation: S?.operation ?? x?.op,
        source: S?.source,
        ...Yy(y ?? S, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && h.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function WE(e) {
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
    const f = t;
    f.onopen = () => {
      f === t && (window.clearTimeout(r), r = window.setTimeout(i, 3e3));
    }, f.onerror = () => {
      f === t && c();
    }, f.onmessage = ({ data: p }) => {
      if (f !== t) return;
      let m;
      try {
        m = JSON.parse(p);
      } catch {
        return;
      }
      switch (m?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          i(), e.receive(m);
      }
    };
  }
  return d(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function Ih(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Jy(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Ih(e.executable)}`,
    `args = [${t.map(Ih).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: o },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Zy(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function UE({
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
  const i = n === null ? [] : Jy(n);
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
        /* @__PURE__ */ l.jsx(On, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ l.jsx(th, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
          /* @__PURE__ */ l.jsxs(On, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(th, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Zy(c.text).then(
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
        /* @__PURE__ */ l.jsx(On, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(te, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function KE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(UE, { host: e, controller: n }));
  async function o() {
    try {
      const s = await al();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof ke ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Jy(await al()).find((i) => i.id === "json");
      await Zy(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Qy = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function eb(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Mh = "original", xi = 90, Wi = "raster", Ui = "canvas", Ah = 25.4 / 72, ji = 0.1, GE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], YE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], XE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function pd(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const w = n * Ah, x = o * Ah;
    return {
      pageSize: t,
      pageWidthMm: w,
      pageHeightMm: x,
      artworkWidthMm: w,
      artworkHeightMm: x,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: r
    };
  }
  const [s, a] = XE[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), f = n * d, p = o * d, m = Math.max(0, (i - f) / 2), h = Math.max(0, (c - p) / 2), v = m >= ji || h >= ji;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: v && m >= ji ? m : 0,
    padYMm: v && h >= ji ? h : 0,
    hasPadding: v,
    landscape: r
  };
}
function JE(e) {
  return Math.round(e * 10) / 10;
}
const ZE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function QE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = ZE.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function Lh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function e1(e, t) {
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
        pdfMode: e.pdfMode ?? Wi,
        pageSize: e.pageSize ?? Ui
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function t1(e, t, n, o, r = !1, s = null) {
  if (e === "svg" && !r)
    return {
      url: g0(t, Re(n), s),
      filename: `${o}.svg`
    };
  const a = eb(e);
  return { url: il(t, o, a), filename: `${o}.${a}` };
}
const hd = [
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
], n1 = 60;
function $h(e) {
  return !e || e.pages.length === 0 ? null : {
    named: v0(e),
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
function o1(e, t) {
  return e.length === t.length && e.every((n, o) => n.id === t[o].id);
}
function r1(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, f] = c.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || f < 1) return n("notANumber", a.trim());
    if (d > f) return n("reversed", a.trim());
    o.push([d, f]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, i] of o)
    for (let c = a; c <= i; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, i) => a - i) };
}
function Si(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function Oh(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function s1(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function a1(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function i1(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Dh(e, t, n, o, r) {
  return n && e === "quiet" && !o1(n, r) || n && e === "refusal" && t === "all" && r.some((a) => !n.some((i) => i.id === a.id)) ? "ask" : { current: r.some((a) => a.id === o.current) ? o.current : null, selected: i1(r, o.selected) };
}
function l1(e, t) {
  return t?.where === "this" ? { choice: { current: t.current, selected: t.selected }, reason: "person" } : { choice: { current: e, selected: t?.selected ?? /* @__PURE__ */ new Set() }, reason: "opening" };
}
function zh(e, t) {
  return e.length === t.length && e.every((n, o) => n === t[o]);
}
function Fh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function ki(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function c1(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function tb(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, n1 - 1 - n);
}
function d1(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = tb(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function u1(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const f1 = 144;
function nb(e, t) {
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
function p1({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(Ga, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function h1(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
      Jt,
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
          nt,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? nb(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Fe("export.selectedCount", o.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = u("pages.pageName", { index: le(r.number) }), a = Math.min(1, f1 / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: vr(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            _n,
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
const m1 = {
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
function Qd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function io(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function _h(e) {
  return typeof e == "number" ? le(e) : "?";
}
const g1 = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function v1(e) {
  const t = Qd(e.details);
  if (e.code === "missingFont") {
    const o = typeof t.weight == "number" ? ` ${t.weight}` : "", r = t.style === "italic" ? ` ${u("runs.italic")}` : "";
    return { text: u("review.missingFont", { font: `${io(t.family)}${o}${r}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: u("review.missingGlyph"), engine: e.message };
  if (g1.has(e.code)) return { text: u("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: u("review.pictureFails"), engine: e.message };
  const n = Tc(e);
  return n ? { text: n, engine: null } : { text: u("review.pageFails"), engine: e.message };
}
function Tc(e) {
  const t = m1[e.code];
  if (t) return u(t);
  const n = Qd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: io(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: io(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => io(Qd(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: io(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => io(r)) : [];
      return u("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: io(n.set),
        project: io(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: io(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: _h(n.pages), limit: _h(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function y1(e, t, n) {
  const { quality: o, pageSize: r, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function md(e, t, n) {
  return e.pages.every((o) => {
    if (o.project !== t) return !0;
    const r = n?.pages.find((s) => s.id === o.pageId);
    return !r || r.revision === null || r.revision === o.revision;
  });
}
function b1(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function gd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Un(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function w1(e) {
  const t = Number(e);
  return Un(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function eu(e) {
  return typeof e == "string" && e !== "" ? u("review.layer", { name: e }) : u("review.layerWithoutName");
}
const Bh = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, x1 = {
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
function vd(e, t) {
  return (Array.isArray(e) ? e : []).map((o) => {
    const r = t[String(o)];
    return r ? u(r) : String(o);
  }).join(", ") || "?";
}
function j1(e, t, n, o) {
  const r = gd(o), s = eu(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(u("review.contentOutsideMargins", { layer: s, sides: vd(r.sides, Bh) }));
    case "contentInsideBleed":
      return a(u("review.contentInsideBleed", { layer: s, sides: vd(r.sides, Bh) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [u(d, {
        margins: Un(gd(c).margins),
        canvas: Un(gd(c).canvas)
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
      return a(u("review.wordBrokenMidWord", { layer: s, width: Un(r.width) }));
    case "textOverflowsBox":
      return a(u("review.textOverflowsBox", {
        layer: s,
        needed: w1(r.needed),
        height: Un(r.height)
      }));
    case "textCoveredByLayer":
      return a(u("review.textCoveredByLayer", {
        layer: s,
        above: eu(r.coveredByName),
        percent: Un(r.percent)
      }));
    case "assetBelowTargetResolution":
      return a(u("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Un(r.sourceWidth)} × ${Un(r.sourceHeight)}`,
        output: `${Un(r.outputWidth)} × ${Un(r.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(u("review.pdfVectorFallback", { layer: s, effects: vd(r.effects, x1) }));
    case "cannotMeasureText":
      return { text: u("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function S1(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, r = (s, a, i, c) => o({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? u("review.refusedLayer", { layer: eu(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = Tc(e.refusal);
    r(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = v1(s.refusal);
      r(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      o({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...j1(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const k1 = 500, C1 = 3e3, E1 = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class ob {
  constructor(t, n = E1) {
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
  hint(t = k1) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + C1)), this.plan());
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
function N1(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, o] = g.useState(!1), [r, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [f, p] = g.useState(0), m = g.useRef(0), [h, v] = g.useState(0), w = g.useRef(0), x = g.useRef(null), y = g.useRef(null), S = g.useRef(!1), j = g.useRef(!1), C = g.useRef(null);
  C.current ??= new ob(async () => {
    const B = w.current, z = () => B !== w.current;
    s(!0);
    try {
      await t.current.settled();
      const _ = t.current.request;
      if (z() || !_) return;
      x.current = _.key;
      const O = m.current;
      try {
        if (y.current = await Hp(), z()) return;
        const q = await ag(_.project, _.scale, _.options);
        if (z()) return;
        if (S.current = !1, j.current = !1, q === null) {
          i(null), d(u("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: q, key: _.key, doubts: O, at: /* @__PURE__ */ new Date() });
        const F = t.current;
        F.project && !md(q, F.project, F.list) && F.readList();
      } catch (q) {
        if (z()) return;
        if (j.current = !(q instanceof ke), q instanceof ke && (q.code === "pageListChanged" || q.code === "noSuchPage")) {
          S.current = !0, t.current.readList();
          return;
        }
        q instanceof ke && i(null), d(q instanceof _a ? u("export.reviewNoConnection") : t.current.explain(q));
      }
    } finally {
      z() || s(!1);
    }
  });
  const E = C.current, M = (B) => {
    m.current += 1, p(m.current), E.hint(B);
  }, { request: A, project: R, list: $ } = e, T = A?.key ?? null;
  return g.useEffect(() => {
    !n || T === null || T === x.current || (x.current = T, E.now());
  }, [n, T, E]), g.useEffect(() => {
    !n || T === null || !R || E.active || (S.current ? (S.current = !1, E.hint()) : a && a.key === T && !md(a.answer, R, $) && E.hint(0));
  }, [n, T, R, $, a, E]), g.useEffect(() => () => {
    w.current += 1, E.cancel();
  }, [E]), {
    on: n,
    checking: r,
    held: a,
    failure: c,
    asks: h,
    current: a !== null && c === null && a.key === T && a.doubts === f && R !== null && md(a.answer, R, $),
    press() {
      r || T === null || (x.current = T, v(h + 1), o(!0), E.now());
    },
    reset(B) {
      w.current += 1, x.current = null, S.current = !1, j.current = !1, y.current = null, E.cancel(), B && v(h + 1), o(B), s(!1), i(null), d(null);
    },
    changed(B, z) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((q) => q.project === B)) || z && B === t.current.project) && M();
    },
    async recheckFonts() {
      if (n && j.current) return M(0);
      const B = y.current, z = w.current;
      if (!n || B === null) return;
      const _ = await Hp().catch(() => null);
      z === w.current && y.current === B && _ !== B && M(0);
    },
    unread() {
      n && M();
    }
  };
}
const Vh = 200;
function P1({ review: e, project: t, set: n, missing: o, onShow: r }) {
  const [s, a] = g.useState(Vh), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), f = g.useRef(0), p = g.useRef(null), m = g.useRef(null), h = g.useRef(null), v = e.held ? S1(e.held.answer) : [], w = v.slice(0, s);
  g.useEffect(() => {
    if (m.current !== null) {
      const M = [...c.current?.querySelectorAll("[data-review-row]") ?? []].find((A) => A.dataset.reviewRow === m.current);
      m.current = null, (M?.querySelector("button") ?? M)?.focus();
      return;
    }
    !p.current || p.current.isConnected || (p.current = null, (!document.activeElement || document.activeElement === document.body) && i.current?.focus());
  });
  const x = !e.checking && (e.held !== null || e.failure !== null);
  g.useEffect(() => {
    f.current !== e.asks && (x && (f.current = e.asks), d.current?.scrollIntoView({ block: "nearest" }));
  }, [e.asks, x]);
  const y = e.held?.answer.pages.length ?? 0, S = e.held ? v.length === 0 ? Fe("export.reviewNone", y) : Fe("export.reviewCount", v.length) : "", j = e.checking ? u("export.reviewChecking") : o ? e.held ? u("export.reviewOldBecause", { reason: o }) : o : e.held && !e.current ? u("export.reviewOld") : e.held && n ? u("export.reviewAt", { time: rS(e.held.at) }) : "", C = [];
  for (const M of w) {
    const A = M.page ? `${M.page.project}
${M.page.pageId}` : "";
    if (C.at(-1)?.key !== A) {
      const R = M.page && le(M.page.number);
      C.push({
        key: A,
        heading: !M.page || !R ? u("export.reviewAllPages") : n ? u("export.reviewPageOf", { page: R, project: M.page.project }) : u("pages.pageName", { index: R }),
        rows: []
      });
    }
    C.at(-1).rows.push(M);
  }
  function E(M) {
    const A = b1(M, t);
    return A === null ? null : A === "other" ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.reviewOther", { project: M.page.project }) }) : /* @__PURE__ */ l.jsx(
      te,
      {
        type: "button",
        size: "compact-xs",
        variant: "default",
        "aria-describedby": `review-${v.indexOf(M)}`,
        onClick: (R) => {
          R.detail < 2 && r(M);
        },
        onKeyDown: (R) => {
          R.key === "Enter" && (R.preventDefault(), R.repeat || (h.current = M.key));
        },
        onKeyUp: (R) => {
          R.key !== "Enter" || h.current !== M.key || (h.current = null, r(M));
        },
        children: u(A === "layer" ? "export.reviewShowLayer" : A === "canvas" ? "export.reviewCanvas" : "export.reviewShowPage")
      }
    );
  }
  return /* @__PURE__ */ l.jsx(
    Jt,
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
              p.current = M.target;
            },
            onBlur: (M) => {
              M.relatedTarget && (p.current = null);
            },
            children: [
              C.map((M) => /* @__PURE__ */ l.jsxs("section", { children: [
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
                        A.refused ? /* @__PURE__ */ l.jsx(cc, { size: "xs", color: "red", variant: "light", children: u("export.reviewRefused") }) : null,
                        /* @__PURE__ */ l.jsx(G, { size: "sm", children: A.text }),
                        A.engine ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", lang: "en", children: A.engine }) : null
                      ] }),
                      E(A)
                    ]
                  },
                  A.key
                )) })
              ] }, M.key)),
              v.length > w.length ? /* @__PURE__ */ l.jsx(te, { id: "export-review-more", type: "button", size: "compact-sm", variant: "default", onClick: () => {
                m.current = v[s]?.key ?? null, a(s + Vh);
              }, children: u("export.reviewMore", { count: le(v.length - w.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const T1 = 4294967295, R1 = 65535, I1 = 33, tu = 30, nu = 46, M1 = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function A1(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = M1[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function L1(e) {
  return e.reduce(
    (t, n) => t + tu + nu + 2 * n.name.length + n.data.size,
    22
  );
}
async function $1(e) {
  if (L1(e) > T1 || e.length > R1)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = A1(new Uint8Array(await a.data.arrayBuffer())), d = (m, h) => {
      m.setUint16(h, 20, !0), m.setUint16(h + 8, I1, !0), m.setUint32(h + 10, c, !0), m.setUint32(h + 14, a.data.size, !0), m.setUint32(h + 18, a.data.size, !0), m.setUint16(h + 22, i.length, !0);
    }, f = new DataView(new ArrayBuffer(tu));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(nu));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, o, !0), n.push(p.buffer, i), o += tu + i.length + a.data.size, r += nu + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const O1 = 0.5;
function Js(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? O1 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function D1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ci(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function z1(e) {
  return e < 1024 ? u("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Zs(e) {
  return Qy.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function yd(e) {
  return e instanceof ke ? Tc(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Yt(e) {
  return le(JE(e));
}
function F1(e) {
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
function Qs(e) {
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
const Hh = 3;
function _1({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), f = (52 - c) / 2, p = (44 - d) / 2, m = Math.max(2, e.artworkWidthMm * i), h = Math.max(2, e.artworkHeightMm * i), v = (52 - m) / 2, w = (44 - h) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Yt(e.pageWidthMm),
    height: Yt(e.pageHeightMm),
    ptWidth: le(t.width),
    ptHeight: le(t.height)
  }) : u("export.pagePreviewSize", {
    width: Yt(e.pageWidthMm),
    height: Yt(e.pageHeightMm)
  }), y = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Yt(e.artworkWidthMm),
    height: Yt(e.artworkHeightMm),
    pad: Yt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Yt(e.artworkWidthMm),
    height: Yt(e.artworkHeightMm),
    pad: Yt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Jt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": u("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: f, y: p, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: v, y: w, width: m, height: h, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(G, { id: "export-page-padding", size: "xs", children: y }),
      n ? /* @__PURE__ */ l.jsx(G, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function B1({ host: e, controller: t }) {
  const [n, o] = g.useState("png"), [r, s] = g.useState(Mh), [a, i] = g.useState(xi), [c, d] = g.useState(!1), [f, p] = g.useState("auto"), [m, h] = g.useState({ status: "loading" }), [v, w] = g.useState(null), [x, y] = g.useState(/* @__PURE__ */ new Set()), [S, j] = g.useState(""), [C, E] = g.useState(null), [M, A] = g.useState(Wi), [R, $] = g.useState(Ui), [T, B] = g.useState("assemblash-export"), [z, _] = g.useState(null), [O, q] = g.useState([]), [F, I] = g.useState(0), [N, P] = g.useState(null), [D, H] = g.useState(!1), [L, V] = g.useState(!1), [W, Q] = g.useState(null), [ee, ue] = g.useState(null), [pe, Le] = g.useState(null);
  Ae();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), he = g.useRef(0), [Ce, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(ee), Oe = g.useRef(null);
  Oe.current ??= new ob(() => rt.current());
  const ge = e.document(), xe = n === "pdf", Ke = n === "svg" || xe && M === "vector", Ve = hd.find((U) => U.id === r) ?? hd[0], ie = m.status === "ready" ? m.list : null, zt = ie !== null && ie.pages.length > 1, Pe = s1(f, xe, ee !== null), It = Pe === "set" && ee !== null;
  ie && (fe.current = ie), Ie.current = ee;
  const Hn = zt || ie !== null && (f === "selected" || f === "all"), Nt = ie !== null && v === null, vn = Nt && Pe === "this", Te = It || !ie ? null : vn ? [] : a1(ie.pages, Pe === "set" ? "all" : Pe, v, x), Ye = Te?.[0] ?? (ge ? { width: ge.canvas.width, height: ge.canvas.height } : null), nn = Ye ? { canvas: { width: Ye.width, height: Ye.height } } : null, yt = Te !== null && c1(Te), on = Te ? Te.some((U) => U.bleed) || !zt && ge !== null && Lh(ge) : ge !== null && Lh(ge), or = !xe && Te !== null && Te.length > 1, rr = xe && nn ? pd(nn, R) : null, _r = (U) => ie?.pages.find((Se) => Se.id === U)?.number, Io = _r(v), Xe = _r(ge?.id), bt = Pe === "this" && Io && Xe && Io !== Xe ? u("export.pagesNotOnScreen", { page: le(Io), shown: le(Xe) }) : null, Kt = Hn && Pe === "selected" ? C ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Br = m.status !== "ready" || Kt !== null || Te !== null && Te.length === 0 || It && ee.projects === null;
  function oe(U) {
    const Se = Te?.length ? Te : Ye ? [Ye] : [];
    return Ke ? 1 : Fh(Se, U);
  }
  function ye() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, Le(null), P(null), _(null), q([]), I(0);
  }
  function Je() {
    X.current += 1, H(!1), ye();
  }
  async function ro(U) {
    return U === void 0 ? null : ig(U).then((Se) => Se.pages.map((Me) => Me.project), () => []);
  }
  async function wt(U, Se, Me) {
    he.current += 1;
    const Ge = he.current, Ft = fe.current, xt = Ie.current;
    h({ status: "loading", again: Me !== "opening" }), ne(!1);
    try {
      const [st, Gt] = await Promise.all([Fd(U), ro(xt?.set)]);
      if (Ge !== he.current) return;
      const _t = $h(st), qn = Dh(Me, Pe, Ft?.pages ?? null, Se, _t?.pages ?? []);
      if (qn === "ask" || Me === "refusal" && It && xt?.projects && Gt && !zh(xt.projects, Gt)) {
        h({ status: "ready", list: Ft }), ne(!0);
        return;
      }
      w(qn.current), y(qn.selected), j(Si(Oh(_t?.pages ?? [], qn.selected))), E(null), xt && Gt && ue({ ...xt, projects: Gt, count: Gt.length || xt.count }), h({ status: "ready", list: _t });
    } catch (st) {
      Ge === he.current && h({ status: "failed", text: yd(st), next: Me === "opening" ? "person" : Me });
    }
  }
  const pt = g.useRef(async () => {
  }), ot = g.useRef(() => {
  }), rt = g.useRef(async () => {
  });
  rt.current = async () => {
    const U = ae.current, Se = he.current;
    if (U === null) return;
    const Me = Ie.current, [Ge, Ft] = await Promise.all([Fd(U).then($h, () => null), ro(Me?.set)]), xt = fe.current;
    if (Se !== he.current || !xt) return;
    if (!Ge) {
      ot.current();
      return;
    }
    const st = Dh("quiet", Pe, xt.pages, { current: v, selected: x }, Ge.pages) !== "ask" && !(It && Me?.projects && Ft && !zh(Me.projects, Ft));
    st && h({ status: "ready", list: Ge }), ne(!st), st && await pt.current();
  };
  function ht() {
    W && (Je(), wt(W, { current: v, selected: x }, "person"), window.document.getElementById("export-confirm")?.focus());
  }
  function Pt(U) {
    U !== Pe && (Je(), p(U), U === "selected" && ie && x.size === 0 && v && Nn(/* @__PURE__ */ new Set([v])));
  }
  function Nn(U) {
    y(U), j(ie ? Si(Oh(ie.pages, U)) : ""), E(null);
  }
  function Mo(U, Se) {
    Je();
    const Me = new Set(x);
    Se ? Me.add(U) : Me.delete(U), Nn(Me);
  }
  function Ys(U) {
    if (Je(), j(U), !ie) return;
    const Se = r1(U, ie.pages.length);
    E(Se.ok ? null : Se.problem), Se.ok ? y(new Set(Se.numbers.map((Me) => ie.pages[Me - 1].id))) : Se.problem.kind === "empty" && y(/* @__PURE__ */ new Set());
  }
  function qx() {
    if (!Ye || !nn) return u("export.noProject");
    if (m.status === "loading") return u("export.pagesLoading");
    if (m.status === "failed") return "";
    if (It && ee)
      return M === "vector" ? u("export.pageSetVectorSummary", { count: le(ee.count), set: ee.set }) : u("export.pageSetSummary", { count: le(ee.count), set: ee.set });
    if (vn) return u("export.pageRemoved");
    if (Kt || Te && Te.length === 0) return u("export.noPages");
    if (or && Te) {
      const _t = d1(Ci(T), Te, eb(n)), qn = _t.length > Hh ? `${_t.slice(0, Hh - 1).join(", ")} … ${_t.at(-1)}` : _t.join(", ");
      return `${Fe("export.batchSummary", _t.length, { format: Zs(n), pages: Si(Te.map((Zc) => Zc.number)) })} ${qn}`;
    }
    const U = ki(Ye, oe(Ve.longEdge)), Se = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${Se} · ${u("export.svgSummary")}`;
    if (!xe) return `${Se} · ${u("export.imageSummary", { format: Zs(n) })}`;
    const Me = pd(nn, R), Ge = Yt(Me.pageWidthMm), Ft = Yt(Me.pageHeightMm), xt = M === "vector" ? u("export.vectorPdfSummary", { width: Ge, height: Ft }) : u("export.rasterPdfSummary", { pixels: Se, width: Ge, height: Ft }), st = Te ?? null;
    return st ? `${zt ? Fe("export.pdfPagesNumbered", st.length, { pages: Si(st.map((_t) => _t.number)) }) : Fe("export.pdfPages", st.length)} · ${xt}` : xt;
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
      J.current = null, B(Ge?.name ?? Ci(Se.name ?? Me)), o(Ge?.format ?? "png"), s(Ge?.resolution ?? Mh), i(Ge?.quality ?? xi), d(Ge?.print ?? !1), p(Ge?.scope ?? "auto"), A(Ge?.pdfMode ?? Wi), $(Ge?.pageSize ?? Ui), Q(Me);
      const Ft = e.pageSet();
      fe.current = null, Ie.current = Ft && { ...Ft, projects: null }, ue(Ie.current);
      const { choice: xt, reason: st } = l1(Se.id, Ge);
      w(xt.current), y(xt.selected), ae.current = Me, Oe.current.cancel(), rn.reset(Ge !== null), K(!1), V(!0), wt(Me, xt, st);
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function $p(U) {
    U !== n && (Je(), o(U), U === "pdf" && s("original"));
  }
  function Op(U) {
    const Se = Ci(T), Me = {
      ...e1({
        format: n,
        quality: a,
        pageSet: It && ee ? ee.set : null,
        pdfMode: M,
        pageSize: R
      }),
      ...It && ee?.projects ? { expectedPages: [...ee.projects] } : {},
      ...xe && c && on ? { print: !0 } : {},
      ...ie && Te ? u1(ie, Te, xe) : {}
    };
    return n === "svg" && (Me.format = "svg"), {
      scale: oe(Ve.longEdge),
      name: or && Te ? tb(Se, Te) : Se,
      options: Me
    };
  }
  async function Wx(U) {
    if (U.preventDefault(), D || Br || !U.currentTarget.reportValidity()) return;
    const Se = e.document();
    if (!W || !Se || !Ye) return;
    if (e.project() !== W) {
      Vr();
      return;
    }
    const { scale: Me, name: Ge, options: Ft } = Op(), xt = ki(Ye, Me), st = Zs(n);
    B(Ci(T));
    const Gt = n === "svg" && !ie?.named, _t = Te?.[0]?.id ?? Qo(W), qn = t1(n, W, Se, Ge, !Gt, _t);
    Je();
    const Zc = X.current, Hr = () => Zc !== X.current;
    H(!0), await e.guard(u("export.openButton"), async () => {
      if (!Hr())
        try {
          const Ze = Gt ? { path: "", ...xt, bytes: 0 } : await y0(W, Ge, Me, Ft), sr = Ze.files && Ze.files.length > 1 ? Ze.files : null, mi = sr ? sr.length : xe && Ze.pages !== void 0 ? Ze.pages : null;
          if (mi !== null ? e.say(Fe("export.exportedCount", mi, { format: st })) : Gt || e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: st })), Hr()) return;
          let gi, zp = qn.filename;
          if (sr) {
            const Pn = [];
            for (const Xs of sr) {
              const vi = Xs.path.slice(Xs.path.lastIndexOf("/") + 1), Fp = vi.lastIndexOf(".");
              if (Pn.push({ name: vi, data: await ll(il(W, vi.slice(0, Fp), vi.slice(Fp + 1)), Xs) }), Hr()) return;
            }
            gi = await $1(Pn), zp = `${Ge}.zip`;
          } else
            gi = Gt ? await Gl(qn.url) : await ll(qn.url, Ze);
          const { expectedPages: VI, ...Yx } = Ft, Xx = Gt ? await ag(W, Me, _t ? { ...Yx, pageIds: [_t] } : Ft).then((Pn) => Pn?.pages.flatMap((Xs) => Xs.warnings) ?? [], () => []) : Ze.warnings ?? [];
          if (Hr()) return;
          se.current = URL.createObjectURL(gi), Le({ url: se.current, filename: zp }), q(QE(Ze.warnings).map((Pn) => (
            // Only a page set has pages of more than one project.
            It || Pn.project !== W ? Pn : { ...Pn, project: null }
          ))), I(Xx.filter((Pn) => Pn.code !== "pdfVectorFallback" && Pn.code !== "lockReclaimed").length);
          const Qc = z1(Gt || sr ? gi.size : Ze.bytes);
          P(sr ? Fe("export.readyFiles", sr.length, { format: st, size: Qc }) : mi !== null ? Fe("export.readyCount", mi, { format: st, size: Qc }) : `${le(Ze.width)} × ${le(Ze.height)} ${u("export.ready", { format: st, size: Qc })}`), Gt && e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: st }));
        } catch (Ze) {
          throw Hr() || (_({ code: Ze instanceof ke ? Ze.code : "unexpected", text: yd(Ze) }), Ze instanceof ke && (Ze.code === "pageListChanged" || Ze.code === "noSuchPage") && await wt(W, { current: v, selected: x }, "refusal")), Ze;
        }
    }), Hr() || H(!1);
  }
  const Dp = It && ee ? ee.count : Te?.length ?? 1, Ux = D ? Dp > 1 ? u("export.renderingPages", { count: le(Dp) }) : u("export.renderingSize", (() => {
    const U = Ye ? ki(Ye, oe(Ve.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? qx(), Xc = Hn && ie ? [
    { id: "this", icon: "ph-file", label: Nt ? u("export.pagesCurrentRemoved") : u("export.pagesCurrent", { page: le(ie.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: u(Nt ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...Nt && ie ? [{ id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }] : []
  ];
  xe && ee && Xc.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: le(ee.count), set: ee.set }) });
  const hi = L && W && ge && !Br && !Ce ? Op() : null, Jc = hi && W ? { project: W, ...hi, key: y1(W, hi.scale, hi.options) } : null, Kx = Ce ? u("export.pagesChanged") : vn ? u("export.pageRemoved") : Kt && ie ? nb(Kt, ie.pages.length) : Te?.length === 0 ? u("export.noPages") : null, rn = N1({
    request: Jc,
    project: W,
    list: ie,
    settled: e.settled,
    explain: yd,
    readList: () => Oe.current.now()
  });
  pt.current = rn.recheckFonts, ot.current = rn.unread;
  const Vr = () => {
    he.current += 1, ae.current = null, J.current = null, Oe.current.cancel(), rn.reset(!1), V(!1), Je();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && Vr();
  }, t.changed = (U, Se = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && Oe.current.hint(), rn.changed(U, Se));
  };
  function Gx(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const Se = { project: W, format: n, resolution: r, quality: a, print: c, scope: f, where: Pe, current: v, selected: x, pdfMode: M, pageSize: R, name: T };
    K(!0), Vr(), J.current = Se, e.show({
      project: W,
      pageId: U.page.pageId,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": L ? "open" : "closed", opened: L, onClose: Vr, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    Wx(U);
  }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: Vr, children: "×" })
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
              $p(U), s(Se), i(xi), d(!1), f === "set" && p("auto"), A(Wi), $(Ui), Je();
            },
            children: [
              Zs(U),
              " · ",
              Me
            ]
          },
          U + Se
        ))
      ] }),
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ l.jsx(mo, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Qs, children: Qy.map((U) => /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: Js(n === U.id), onClick: () => $p(U.id), children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: u(U.detail) })
      ] }) }, U.id)) })
    ] }),
    L && m.status === "failed" && W ? /* @__PURE__ */ l.jsx(p1, { text: m.text, retry: () => {
      Je(), wt(W, { current: v, selected: x }, m.next);
    } }) : null,
    L && W && Xc.length > 1 ? /* @__PURE__ */ l.jsx(
      h1,
      {
        project: W,
        pages: ie?.pages ?? [],
        options: Xc,
        scope: Hn || Nt || Pe === "set" ? Pe : "this",
        selected: x,
        range: S,
        problem: Kt,
        note: bt,
        choiceStyle: Js,
        onKeyDown: Qs,
        onScope: Pt,
        onToggle: Mo,
        onRange: Ys
      }
    ) : null,
    L && Ce ? /* @__PURE__ */ l.jsx(Jt, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(te, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: D, onClick: ht, children: u("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(mo, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Qs, children: GE.map((U) => /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": M === U.id, withBorder: !0, p: "xs", style: Js(M === U.id), onClick: () => {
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
      /* @__PURE__ */ l.jsx(mo, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Qs, children: YE.map((U) => {
        const Se = nn ? pd(nn, U.id) : null;
        return /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": R === U.id, withBorder: !0, p: "xs", style: Js(R === U.id), onClick: () => {
          Je(), $(U.id);
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: u(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: Se ? u("export.pageSizeMm", { width: Yt(Se.pageWidthMm), height: Yt(Se.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      rr && Ye ? /* @__PURE__ */ l.jsx(
        _1,
        {
          layout: rr,
          page: Ye,
          note: yt && Te ? u("export.pagesMixed", { page: le(Te[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(me, { id: "export-resolution-row", "aria-disabled": Ke, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": Ke, grow: !0, onKeyDown: Qs, children: hd.map((U) => {
        const Se = Ye ? ki(Ye, Fh(Te?.length ? Te : [Ye], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-resolution": U.id, disabled: Ke, role: "radio", "aria-checked": r === U.id && !Ke, withBorder: !0, p: "xs", style: Js(r === U.id && !Ke, Ke), onClick: () => {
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
    n === "jpeg" ? /* @__PURE__ */ l.jsx(vs, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      Je(), i(typeof U == "number" ? U : Number(U) || xi);
    } }) : null,
    n === "pdf" && on ? /* @__PURE__ */ l.jsx(_n, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (U) => {
      Je(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(nt, { id: "export-name", label: u("export.fileName"), value: T, onChange: (U) => {
      Je(), B(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    O.length > 0 && !rn.current ? /* @__PURE__ */ l.jsx(Jt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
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
          children: F1(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${Se}`
      )) })
    ] }) }) : null,
    F > 0 && !rn.current ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Fe("export.otherWarnings", F) }) : null,
    rn.on && W ? /* @__PURE__ */ l.jsx(P1, { review: rn, project: W, set: It, missing: Kx, onShow: Gx }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Ux }),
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
            "aria-disabled": Jc === null || rn.checking,
            "data-disabled": Jc === null && m.status !== "loading" || void 0,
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
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: Vr, children: u("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": D,
            "aria-disabled": D || Br,
            disabled: Br && !(m.status === "loading" && m.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${D ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              D ? u("export.rendering") : u("export.confirm", { format: Zs(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function V1(e) {
  const t = D1("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(B1, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (o) => n.close?.(o),
    changed: (o, r) => n.changed?.(o, r)
  };
}
function qh(e, t, n) {
  const o = n * Math.PI / 180, r = Math.sin(o), s = Math.cos(o);
  return { x: e * s - t * r, y: e * r + t * s };
}
function Uf(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), o = Math.abs(Math.cos(t)), r = e.width * o + e.height * n, s = e.width * n + e.height * o, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - r / 2,
    y: i - s / 2,
    width: r,
    height: s
  };
}
function Rc(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Uf), n = Math.min(...t.map((a) => a.x)), o = Math.min(...t.map((a) => a.y)), r = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: o, width: r - n, height: s - o };
}
function H1(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function rb(e, t, n, o = !1) {
  const r = n.width / (o ? t.width : Math.max(1, t.width)), s = n.height / (o ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * r, i = n.y + (e.y + e.height / 2 - t.y) * s, c = o ? e.width * r : Math.max(1, e.width * r), d = o ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function bd(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function q1(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = qh(o, r, -t), f = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((R) => !Number.isFinite(R.width) || !Number.isFinite(R.height) || R.width <= 0 || R.height <= 0)) return null;
  const m = 1 + f / e.width, h = 1 + p / e.height;
  if (![m, h].every(Number.isFinite)) return null;
  const v = Math.max(...a.map((R) => Math.min(1, R.width) / R.width)), w = Math.max(...a.map((R) => Math.min(1, R.height) / R.height));
  let x, y;
  if (s.ratio) {
    const R = i && c ? Math.abs(m - 1) >= Math.abs(h - 1) ? m : h : i ? m : h;
    x = y = Math.max(R, v, w);
  } else
    x = i ? Math.max(m, v) : 1, y = c ? Math.max(h, w) : 1;
  for (let R = 0; R < 4; R += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), T = a.some((B) => B.height * y < Math.min(1, B.height));
    if (!$ && !T) break;
    s.ratio ? x = y = bd(x) : ($ && (x = bd(x)), T && (y = bd(y)));
  }
  if (x === 1 && y === 1) return { ...e };
  const S = e.width * x, j = e.height * y, C = qh(
    s.centre ? 0 : i * (S - e.width) / 2,
    s.centre ? 0 : c * (j - e.height) / 2,
    t
  ), E = {
    x: e.x + e.width / 2 + C.x - S / 2,
    y: e.y + e.height / 2 + C.y - j / 2,
    width: S,
    height: j
  };
  if (t === 0 && (E.x = s.centre || i === 0 ? e.x + (e.width - S) / 2 : i > 0 ? e.x : e.x + e.width - S, E.y = s.centre || c === 0 ? e.y + (e.height - j) / 2 : c > 0 ? e.y : e.y + e.height - j), !Object.values(E).every(Number.isFinite) || S <= 0 || j <= 0) return null;
  const M = E.width / e.width, A = E.height / e.height;
  return a.some((R) => {
    const $ = R.width * M, T = R.height * A;
    return !Number.isFinite($) || !Number.isFinite(T) || $ < Math.min(1, R.width) || T < Math.min(1, R.height);
  }) ? null : E;
}
function W1(e, t) {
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
function U1(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const C = r * a * c - s * i * d, E = s * a * c + r * i * d, M = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, f + (M ? 0 : c) - C, p + (M ? 0 : d) - E];
    return A.every(Number.isFinite) ? A : null;
  }
  const m = n.width / t.width, h = n.height / t.height, v = r * r * m + s * s * h, w = r * s * (m - h), x = s * s * m + r * r * h, y = t.x + t.width / 2, S = t.y + t.height / 2, j = [v, w, w, x, n.x + n.width / 2 - v * y - w * S, n.y + n.height / 2 - w * y - x * S];
  return j.every(Number.isFinite) ? j : null;
}
class sb {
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
function K1(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, f = new AbortController(), p = { signal: f.signal };
    let m;
    const h = () => {
      f.abort(), m?.remove(), r = null;
    };
    r = h;
    const v = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, w = (x) => {
      const y = Math.min(c.right, Math.max(c.left, x.clientX)), S = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, y),
        top: Math.min(d.y, S),
        right: Math.max(d.x, y),
        bottom: Math.max(d.y, S)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !m && !v(x)) return;
      if (!i || !n()) return h();
      m || (m = document.createElement("div"), m.className = "selection-marquee", t.append(m));
      const y = w(x);
      m.style.left = `${100 * (y.left - c.left) / c.width}%`, m.style.top = `${100 * (y.top - c.top) / c.height}%`, m.style.width = `${100 * (y.right - y.left) / c.width}%`, m.style.height = `${100 * (y.bottom - y.top) / c.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (h(), x.button !== 0 || !n())) return;
      if (!m && !v(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const y = w(x), S = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const C = j.getBoundingClientRect();
        return C.right >= y.left && C.left <= y.right && C.bottom >= y.top && C.top <= y.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(S, a.shiftKey);
    }, p), window.addEventListener("pointercancel", h, p), window.addEventListener("blur", h, p), window.addEventListener("wheel", h, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", h, { ...p, capture: !0 });
  }), () => r?.();
}
const wd = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function G1({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx(Ar, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          $n,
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
function Y1(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const f = t.getBoundingClientRect(), p = n(), m = f.left + p.left, h = f.left + t.clientWidth - p.right, v = f.top + p.top, w = f.top + t.clientHeight - p.bottom, { width: x, height: y } = d.getBoundingClientRect(), S = c.top - y - 46, j = c.bottom + 14, C = S >= v ? S : j;
    if (c.right <= m || c.left >= h || c.bottom <= v || c.top >= w || x > h - m || C + y > w) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(m, Math.min(h - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(E - f.left)}px`, e.style.top = `${Math.round(C - f.top)}px`;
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
      const f = c.filter((p) => p.kind === "item" && wd.includes(p.key));
      f.sort((p, m) => wd.indexOf(p.key) - wd.indexOf(m.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(G1, { commands: f, protectedLayer: d, presses: o })), a();
    }
  };
}
function X1(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  let r = null;
  const s = (h) => {
    r = h, requestAnimationFrame(() => {
      r = null;
    });
  }, a = () => [...o.values()].some((h) => h.held), i = (h) => {
    const v = a();
    h(), v && !a() && n();
  }, c = (h) => i(() => o.delete(h)), d = () => i(() => {
    for (const [h, v] of o) v.up && o.delete(h);
  }), f = (h, v, w) => {
    v.up = !0, w || requestAnimationFrame(() => {
      o.get(h) === v && c(h);
    });
  }, p = (h) => h.key === " " || h.code === "Space" ? "Space" : h.key === "Enter" ? "Enter" : null, m = (h, v) => {
    o.set(h, { button: v, command: t(v), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (h) => {
    r = null, d(), c(h.pointerId);
  }, !0), window.addEventListener("pointerup", (h) => {
    const v = o.get(h.pointerId);
    v && (v.button.contains(document.elementFromPoint(h.clientX, h.clientY)) ? f(h.pointerId, v, h.pointerType !== "mouse") : c(h.pointerId));
  }, !0), window.addEventListener("pointercancel", (h) => c(h.pointerId), !0), window.addEventListener("pointermove", (h) => {
    h.pointerType === "mouse" && h.buttons === 0 && c(h.pointerId);
  }, !0), window.addEventListener("keydown", (h) => {
    const v = p(h);
    r = null, !h.repeat && (d(), v && c(v));
  }, !0), window.addEventListener("keyup", (h) => {
    const v = p(h);
    if (v === "Enter" && c(v), v !== "Space") return;
    const w = e(h.target), x = o.get(v);
    w ? s(v) : r = null, x && x.button === w ? f(v, x, !1) : c(v);
  }, !0), window.addEventListener("blur", () => i(() => {
    for (const h of o.values()) h.held = !1;
  })), {
    /** For `pointerdown` and `keydown` on the buttons. */
    down(h) {
      const v = e(h.target);
      if (!v) return;
      if (h instanceof PointerEvent) {
        h.button === 0 && m(h.pointerId, v);
        return;
      }
      const w = p(h);
      w === "Enter" && s(w), w && !h.repeat && m(w, v);
    },
    click(h) {
      const v = e(h.target);
      if (!v) return;
      if (!h.isTrusted) {
        t(v)?.run();
        return;
      }
      const w = h instanceof PointerEvent && h.pointerId >= 0 ? h.pointerId : null, x = w === null && h.detail > 0 ? [...o].filter(([j, C]) => typeof j == "number" && C.button === v).at(-1)?.[0] : void 0, y = w ?? x ?? r;
      if (r = null, y === null) {
        t(v)?.run();
        return;
      }
      const S = o.get(y);
      if (S)
        try {
          S.button === v && S.command?.run();
        } finally {
          c(y);
        }
    },
    held: a,
    commands: () => [...o.values()].flatMap(({ command: h }) => h ? [h] : [])
  };
}
const J1 = 0.1, Z1 = 8, Q1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], eN = 2048, tN = 4096, nN = 32;
function bl(e) {
  return Number.isFinite(e) ? Math.min(Z1, Math.max(J1, e)) : 1;
}
function ab(e, t, n = eN) {
  const o = Math.max(e.width, e.height), r = Q1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function ib(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function lb(e, t, n) {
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
function cb(e, t, n, o = 0, r = tN) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, nN));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (w, x, y) => {
    const S = Math.floor(y * s + 1e-9);
    if (S < 1) return null;
    const j = Math.min(S, Math.max(0, Math.floor(w * s + 1e-9))), C = Math.min(S, Math.max(0, Math.ceil((w + x) * s - 1e-9)));
    if (C <= j) return null;
    const E = Math.max(0, Math.floor((r - (C - j)) / 2)), M = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, j - M), to: Math.min(S, C + M) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const m = (w, x, y) => {
    const S = w / s;
    let j = (x - w) / s;
    for (let C = 0; C < 8 && S + j > y; C += 1) j *= 1 - 2 ** -52;
    return S + j > y && (j = Math.max(0, y - S) * (1 - 2 ** -40)), { start: S, length: j };
  }, h = m(f.from, f.to, e.width), v = m(p.from, p.to, e.height);
  return h.length <= 0 || v.length <= 0 ? null : {
    x: h.start,
    y: v.start,
    w: h.length,
    h: v.length,
    scale: s,
    pixels: {
      x: f.from,
      y: p.from,
      width: f.to - f.from,
      height: p.to - p.from
    }
  };
}
function db(e, t, n, o = 0) {
  const r = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= r + o && e.y <= s + o && e.x + e.w >= a - o && e.y + e.h >= i - o;
}
function Kf(e, t) {
  const n = e.width >= e.height, o = n ? e.width : e.height, r = Math.max(1, Math.round(o * t)), s = r / o;
  return {
    width: n ? r : e.width * s,
    height: n ? e.height * s : r,
    scale: s
  };
}
function ub(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, f, p, m) => {
    const h = Math.max(0, f - p - m), v = Math.max(0, h - Math.max(0, Math.min(n, h / 2))), w = d + p;
    return { before: Math.max(0, s(w + v) - w), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function oN(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const f = s + c;
    return { min: Math.min(f, s + a - d - i), max: f };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function rN(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function sN(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Wh(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const aN = "Aa Bb 0123", Ur = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new WeakMap(), ru = /* @__PURE__ */ new WeakSet();
function iN(e) {
  let t = Ur.get(e);
  if (!t && (t = Gl(e).catch((n) => {
    throw Ur.delete(e), n;
  }), Ur.set(e, t), Ur.size > 64)) {
    const n = Ur.keys().next().value;
    n && Ur.delete(n);
  }
  return t;
}
function su(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = ou.get(t);
    n && URL.revokeObjectURL(n), ou.delete(t), ru.add(t), t.removeAttribute("src");
  }
}
function lN(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), iN(t).then((a) => {
    if (!r.isConnected || ru.has(r)) return;
    const i = URL.createObjectURL(a);
    ou.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || ru.has(r) || (s.textContent = u(n), s.hidden = !1);
  });
}
function cN(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function fb(e, t, n = aN) {
  lN(e, _d(t, n), "fonts.previewUnavailable");
}
function pb(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let dN = 0;
function uN({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(hb, { host: e, actions: s, onCommit: r }) });
}
let fN = 0;
function pN(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function hN({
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
      return t && fb(i, t), () => su(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs($e.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${le(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function hb({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, f] = g.useState(-1), p = g.useRef(null), m = g.useRef(""), h = g.useMemo(() => `font-selector-options-${++fN}`, []), v = Pf({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), w = e.store(), x = o.trim().toLowerCase(), y = x ? w.families.filter((R) => R.toLowerCase().includes(x)) : w.families, S = g.useCallback(() => {
    v.closeDropdown(), f(-1);
  }, [v]), j = g.useCallback((R) => {
    m.current = R, r(R), a(!1), S(), p.current?.blur(), t(R);
  }, [S, t]), C = g.useCallback(() => {
    S();
    const R = p.current?.value.trim() ?? "";
    if (!R || R.toLowerCase() === m.current.toLowerCase()) return;
    const $ = pN(R, e.store());
    if (!$) {
      a(!0);
      return;
    }
    m.current = $, r($), a(!1), t($);
  }, [S, e, t]), E = g.useCallback(() => {
    r(p.current?.value ?? ""), a(!1), f(-1), v.openDropdown();
  }, [v]), M = g.useCallback((R) => {
    p.current = R, R && (R.onfocus = () => bn.flushSync(() => E()), R.onblur = C, R.oninput = () => {
      bn.flushSync(() => {
        r(R.value), a(!1), f(-1), v.openDropdown();
      });
    }, R.onkeydown = ($) => bn.flushSync(() => A($)));
  }, [n, C, E, A]);
  n.setFamily = (R) => {
    m.current = R, r(R), a(!1);
  }, n.setDisabled = (R) => {
    c(R), R && S();
  };
  function A(R) {
    if (R.key === "ArrowDown" || R.key === "ArrowUp") {
      R.preventDefault(), v.dropdownOpened || v.openDropdown(), y.length && f(($) => {
        const T = R.key === "ArrowDown" ? 1 : -1;
        return ($ + T + y.length) % y.length;
      });
      return;
    }
    if (R.key === "Enter" && v.dropdownOpened && d >= 0) {
      const $ = y[d];
      $ && (R.preventDefault(), j($));
      return;
    }
    R.key === "Escape" && v.dropdownOpened && (R.preventDefault(), R.stopPropagation(), S());
  }
  return g.useLayoutEffect(() => {
    d < 0 || document.getElementById(`${h}-${d}`)?.scrollIntoView({ block: "nearest" });
  }, [d, h]), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
            nt,
            {
              ref: M,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": h,
              "aria-activedescendant": d >= 0 ? `${h}-${d}` : void 0,
              onChange: (R) => {
                r(R.currentTarget.value), a(!1), f(-1), v.openDropdown();
              }
            }
          ) }),
          /* @__PURE__ */ l.jsxs(
            $e.Dropdown,
            {
              className: "font-selector-list",
              hidden: !v.dropdownOpened,
              "aria-labelledby": `${h}-heading`,
              children: [
                /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${h}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: u("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs($e.Options, { id: h, role: "listbox", children: [
                  y.map((R, $) => {
                    const T = pb(R, w.faces);
                    return /* @__PURE__ */ l.jsx(
                      hN,
                      {
                        id: `${h}-${$}`,
                        family: R,
                        face: cN(T),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(R);
                        }
                      },
                      R
                    );
                  }),
                  y.length === 0 && /* @__PURE__ */ l.jsx($e.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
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
function mN(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Be(
    `font-selector-${++dN}`,
    n,
    /* @__PURE__ */ l.jsx(hb, { host: e, onCommit: t, actions: o })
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
const Uh = "Aa Bb 0123";
function ea(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Go();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Kh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Kr = /* @__PURE__ */ new Map();
function gN(e) {
  let t = Kr.get(e);
  if (!t && (t = Gl(e).catch((n) => {
    throw Kr.delete(e), n;
  }), Kr.set(e, t), Kr.size > 64)) {
    const n = Kr.keys().next().value;
    n && Kr.delete(n);
  }
  return t;
}
function Gh({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), gN(e).then((d) => {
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
function vN({ host: e, controller: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState([]), [a, i] = g.useState(Uh), [c, d] = g.useState(Uh), [f, p] = g.useState([]), [m, h] = g.useState(null), [v, w] = g.useState(null), [x, y] = g.useState(!1), [S, j] = g.useState(""), [C, E] = g.useState(!1), [M, A] = g.useState(0), [R, $] = g.useState(null), T = Ae(), [B, z] = g.useState(!1), _ = g.useRef(n), O = g.useRef(null), q = g.useRef(null), F = g.useRef(void 0);
  _.current = n;
  const I = g.useCallback((X, ae) => {
    _.current = X, o(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await b0();
    I([...X.families], [...X.faces]);
  }, [I]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => O.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const P = g.useRef(null), D = g.useCallback(() => (P.current ??= lg().then((X) => (h(X), X)).catch((X) => {
    throw P.current = null, X;
  }), P.current), []);
  g.useEffect(() => {
    D().catch(() => h(null));
  }, [D]);
  const H = g.useCallback(async () => {
    try {
      const X = await D(), ae = X.packs.default ?? [], he = X.families.filter((Ce) => ae.includes(Ce.family)).reduce((Ce, ne) => Ce + ne.bytes, 0);
      j(ae.length ? u("fonts.defaultPackDescription", { names: ea(ae), bytes: Kh(he) }) : u("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof ke ? u("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : u("fonts.packDescribeError")), E(!0);
    }
  }, [D]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, T]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return w0().then((ae) => {
      X && w(ae);
    }).catch(() => {
      X && w({});
    }), () => {
      X = !1;
    };
  }, [B, v]);
  const L = g.useCallback(async () => {
    e.project() && await e.refresh();
  }, [e]), V = g.useCallback(async () => {
    await e.guard(u("fonts.installFonts"), async () => {
      y(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const X = await qp("default");
        await N(), await L(), e.say(u("fonts.installedFamilies", { names: ea(X.families) }));
      } finally {
        y(!1);
      }
    });
  }, [e, L, N]), W = x || m !== null && (m.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    x0({
      description: S,
      error: C,
      disabled: W,
      installing: x,
      install: V
    });
  }, [S, C, W, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(u("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await qp(X), await N(), await L(), e.say(u("fonts.installedNamedPack", { pack: X }));
      } finally {
        A((ae) => ae + 1);
      }
    });
  }, ee = (X) => {
    const ae = [...X ?? []];
    q.current && (q.current.value = ""), ae.length && e.guard(u("fonts.importFont"), async () => {
      p([]);
      let he = 0;
      const Ce = [];
      for (const Y of ae)
        try {
          const K = await S0(Y);
          he += 1;
          const J = [...new Set(K.imported.map((fe) => fe.family))];
          Ce.push(J.length ? `${Y.name} → ${ea(J)}` : u("fonts.importedFile", { file: Y.name }));
        } catch (K) {
          Ce.push(K instanceof ke ? `${Y.name}: ${K.message} (${K.code})` : `${Y.name}: ${String(K)}`);
        }
      p(Ce), await N(), he && await L();
      const ne = ae.length - he;
      he ? e.say(Fe("fonts.importResult", he, {
        refused: ne ? Fe("fonts.refusedCount", ne) : ""
      })) : e.say(u("fonts.noneImported", { refused: Fe("fonts.refusedCount", ne) }), "error");
    });
  }, ue = (X) => {
    window.confirm(u("fonts.confirmRemove", { family: X })) && e.guard(u("fonts.removeAction", { family: X }), async () => {
      p([]);
      const ae = await j0(X);
      p([Fe("fonts.removedFiles", ae.removed, { family: X })]), await N(), await L(), e.say(u("fonts.removedFromStore", { family: X }));
    });
  }, pe = (X) => {
    d(X), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ae = X.trim();
      !ae || [...ae].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || i(ae);
    }, 180);
  }, Le = m ? ["text", "display", "mono", ...Object.keys(m.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], se = n.length === 0;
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
            /* @__PURE__ */ l.jsx(G, { id: "install-default-detail", component: "span", size: "xs", c: C ? "red" : void 0, children: S })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ l.jsx(
      nt,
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
          Gh,
          {
            url: _d(Ce, a),
            unavailable: "fonts.previewUnavailable",
            generation: M + T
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
        value: R,
        onChange: $,
        keepMounted: !0,
        keepMountedMode: "display-none",
        children: /* @__PURE__ */ l.jsxs(ze.Item, { value: "packs", children: [
          /* @__PURE__ */ l.jsx(ze.Control, { children: u("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx(me, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Le.map((X) => {
            const ae = m?.packs[X] ?? [], he = ae.filter((ne) => !n.includes(ne)), Ce = m?.families.filter((ne) => he.includes(ne.family)).reduce((ne, Y) => ne + Y.bytes, 0) ?? 0;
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
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: he.length ? u("fonts.namedPackDownload", { names: ea(ae), bytes: Kh(Ce) }) : u("fonts.namedPackInstalled", { names: ea(ae) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = r.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? r.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? _d(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        Gh,
                        {
                          url: J,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: M + T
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
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: f.map((X, ae) => /* @__PURE__ */ l.jsx("p", { children: X }, `${ae}-${X}`)) })
  ] });
}
function yN(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(vN, { host: e, controller: n })), n;
}
class bN {
  pending = [];
  running = null;
  runningFate = { failed: !1 };
  /** The running action has its result. The queue only tells it now. */
  runningEnded = !1;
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
  /** Whether an own edit of a project runs or waits: then there is a step to undo soon. */
  editWaits(t) {
    return [...this.running && !this.runningEnded ? [this.running] : [], ...this.pending.map(({ action: o }) => o)].some((o) => o.edits === t && !o.step);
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
    this.running = this.pending[0]?.action ?? null, this.runningFate = this.pending[0]?.fate ?? this.runningFate, this.runningEnded = !1, this.emitActive();
    try {
      for (; ; ) {
        const t = this.pending.shift();
        if (!t) break;
        this.running = t.action, this.runningFate = t.fate, this.runningEnded = !1;
        const n = performance.now();
        try {
          await t.action.run(), this.runningEnded = !0, t.settled.resolve(), this.emitSettled(t.action.label, !0, !1, t.queuedAt, n);
        } catch (o) {
          this.runningEnded = !0, t.fate.failed = !0;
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
const mb = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, gb = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, vb = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, yb = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, wN = [
  { id: "square", label: "home.instagram", preset: mb },
  { id: "slide", label: "home.slide", preset: gb },
  { id: "a4", label: "home.a4", preset: vb },
  { id: "poster", label: "home.poster", preset: yb },
  { id: "custom", label: "home.custom", preset: null }
], Yh = [
  mb,
  gb,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  vb,
  yb
];
function xN({
  host: e,
  controller: t
}) {
  const [n, o] = g.useState(!1), [r, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [f, p] = g.useState("#ffffff"), [m, h] = g.useState("1080x1080"), [v, w] = g.useState(!1);
  Ae(), g.useEffect(() => (t.current = (y = Yh[0]) => {
    s(""), i(y?.width ?? 1080), d(y?.height ?? 1080), p("#ffffff"), h(y?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(y) {
    y.preventDefault();
    const S = r.trim(), j = Number(a), C = Number(c);
    if (!(!S || !Number.isFinite(j) || !Number.isFinite(C)) && !(j <= 0 || C <= 0 || v)) {
      w(!0);
      try {
        await e.create(S, j, C, f) && o(!1);
      } finally {
        w(!1);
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
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (y) => {
        x(y);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          nt,
          {
            id: "new-project-name",
            label: u("common.name"),
            placeholder: u("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (y) => s(y.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ l.jsx(mo, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Yh.map((y) => /* @__PURE__ */ l.jsx(
            te,
            {
              type: "button",
              "data-size": y.size,
              variant: m === y.size ? "light" : "default",
              onClick: () => {
                i(y.width), d(y.height), h(y.size);
              },
              children: u(y.label)
            },
            y.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            vs,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: a,
              onChange: (y) => {
                i(y), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            vs,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: c,
              onChange: (y) => {
                d(y), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            Xa,
            {
              id: "new-project-background",
              label: u("common.background"),
              value: f,
              onChange: p,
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
function jN(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(xN, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const ja = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Xh = {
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
function Gf({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(Xh, t) ? u(Xh[t]) : u("activity.changed");
}
function SN(e) {
  const t = Gf({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== bb ? `${t}: ${e.label}` : t;
}
function kN({ actor: e }) {
  if (e.kind === "human" && e.detail === bb) return u("steps.studio");
  const t = e.kind === "human" ? u("steps.person") : Yf(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const bb = "reference UI";
function Yf(e) {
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
function CN() {
  Ae();
  const e = cg("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Fe("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      ja(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function wb(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const EN = g.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Yf(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), m = f && u("activity.focus", { layer: f });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Gf(t) }),
        t.layerId && m && /* @__PURE__ */ l.jsx(
          te,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? m : u("activity.layerMissing"),
            "aria-label": m,
            disabled: !t.canFocus,
            leftSection: ja("crosshair"),
            onClick: () => {
              r?.(), Wp().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: f })
          }
        ),
        p && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            te,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: ja("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), Wp().undo(t);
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
function xb({ scope: e, onAction: t }) {
  Ae();
  const n = cg(e), o = Go(), r = g.useMemo(() => wb(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(CN, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      ja("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      EN,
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
function NN() {
  Ae();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: ja("pulse"),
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
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(xb, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function PN({ controller: e }) {
  const [t, n] = g.useState(null), [o, r] = g.useState(!1);
  Ae();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), f = g.useRef(null), p = g.useCallback(() => {
    r(!1), n(null), a("");
  }, []), m = g.useCallback((v) => {
    v.preventDefault();
    const w = i.current;
    if (!w?.reportValidity()) return;
    const x = w.value.trim();
    if (!x) return;
    const y = t?.submit;
    p(), y?.(x);
  }, [p, t]), h = g.useCallback((v) => {
    n(v), a(""), r(!0);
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
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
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
            onSubmit: m,
            onKeyDown: (v) => {
              v.key !== "Enter" || f.current?.contains(v.target) || (v.preventDefault(), c.current && d.current && c.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                nt,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? u(t.labelKey) : u("common.name") }),
                  value: s,
                  onChange: (v) => a(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs(On, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(te, { ref: f, type: "button", variant: "default", onClick: p, children: u("common.cancel") }),
                /* @__PURE__ */ l.jsx(te, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? u(t.confirmKey) : u("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function TN() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(PN, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let jb = null;
const au = /* @__PURE__ */ new Set();
function iu(e) {
  jb = e;
  for (const t of au) t();
}
function RN(e) {
  return au.add(e), () => {
    au.delete(e);
  };
}
function Sb() {
  return g.useSyncExternalStore(RN, () => jb);
}
function wl(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: le(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: le(Up) });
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
      return u("layouts.noRoom", { count: le(e.count), limit: le(Up) });
  }
}
const xd = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function IN({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = sS(e.position), [i, c] = g.useState(a), [d, f] = g.useState(null), p = g.useRef(!1), m = (v, w) => {
    if (p.current) return;
    if (v === a) return f(null);
    const x = zg(v);
    if (x === e.position)
      return c(a), f(null);
    const y = x === null ? u("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (y || x === null) {
      if (w) return f(y);
      c(a), f(null), y && r(y);
      return;
    }
    p.current = !0, w && s({ ...e, position: x });
  }, h = u("guides.position", { axis: xd(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: xd(e.axis) }),
    /* @__PURE__ */ l.jsx(
      nt,
      {
        size: "xs",
        className: "guide-position",
        inputMode: "decimal",
        autoComplete: "off",
        value: i,
        "data-untouched": i === a ? "" : void 0,
        "aria-label": h,
        error: d,
        description: t ? u("guides.outsidePage") : void 0,
        onChange: (v) => {
          c(v.currentTarget.value), f(null);
        },
        onBlur: (v) => m(v.currentTarget.value, !1),
        onKeyDown: (v) => {
          v.key === "Enter" ? (v.preventDefault(), m(v.currentTarget.value, !0)) : v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), c(a), f(null));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      $n,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: xd(e.axis), position: le(e.position) }),
        onClick: () => {
          p.current = !0;
          const v = o({ kind: "remove", guide: e });
          v ? (p.current = !1, f(v)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function MN({ edit: e }) {
  const [t, n] = g.useState("vertical"), [o, r] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = zg(o), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Jo,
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
      nt,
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
function AN({ edit: e, refused: t, layout: n }) {
  Ae();
  const o = Sb(), { rulers: r } = g.useSyncExternalStore(dg, Tr), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const m = a.current;
    if (!m || !s.current) return;
    a.current = null;
    const h = [...s.current.querySelectorAll(".guide-row")];
    (("row" in m ? h.find((x) => x.dataset.guide === m.row) : h[Math.min(m.index, h.length - 1)])?.querySelector("row" in m ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !o) return null;
  const { canvas: i } = o, c = Ba(i), d = /* @__PURE__ */ new Map(), f = [...c].sort((m, h) => m.axis === h.axis ? m.position - h.position : m.axis === "vertical" ? -1 : 1).map((m) => {
    const h = `${m.axis}:${m.position}`, v = d.get(h) ?? 0;
    return d.set(h, v + 1), { guide: m, name: `${h}:${v}` };
  }), p = ug(i);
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
        onClick: () => Yl("rulers"),
        children: u("view.rulers")
      }
    ),
    p ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(MN, { edit: e }, Go()),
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
    f.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": u("guides.section"), className: "guide-list", children: f.map(({ guide: m, name: h }, v) => /* @__PURE__ */ l.jsx(
      IN,
      {
        name: h,
        guide: m,
        outside: !Va(i, m),
        edit: e,
        refused: t,
        after: (w) => {
          a.current = w ? { row: `${w.axis}:${w.position}:0` } : { index: v };
        }
      },
      `${Go()}:${h}`
    )) }),
    (f.length > 0 || p) && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          const m = e({ kind: "clear", guides: c });
          m ? t(m) : a.current = { index: 0 };
        },
        children: u("guides.clear")
      }
    )
  ] }, o.page);
}
function LN(e, t, n, o) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(AN, { edit: t, refused: n, layout: o }));
}
const Jh = 1e3;
function $N(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let o = -1 / 0, r = !1, s = 0, a = null;
  const i = (p, m = !1) => {
    const h = a = { began: p };
    m || e.later(() => {
      a === h && (a = null);
    });
  }, c = (p) => o !== -1 / 0 && (r || p <= o), d = ({ timeStamp: p }) => {
    const m = e.now();
    return p > 0 && p <= m ? p : m;
  }, f = (p) => {
    let m;
    for (const h of t.values())
      h.ended !== null && p - h.ended <= Jh && (!m || h.ended >= m.ended) && (m = h);
    return m;
  };
  return {
    get size() {
      return t.size + n.size;
    },
    changed(p = !1) {
      const m = ++s;
      o = e.now(), !(p && !r) && (r = !0, e.shown(() => {
        m === s && (r = !1, o = e.now());
      }));
    },
    counts(p) {
      if (p.isTrusted === !1) return !0;
      const m = d(p), h = p.pointerId ?? -1, v = p.code || p.key || "";
      switch (p.type) {
        case "pointerdown":
          a = null;
          for (const [w, x] of t)
            (x.ended === null && p.isPrimary === !0 && x.pointerType === p.pointerType || x.ended !== null && m - x.ended > Jh) && t.delete(w);
          return t.set(h, { began: m, pointerType: p.pointerType, ended: null }), !0;
        case "pointerup": {
          const w = t.get(h);
          return w && (w.ended = m), !0;
        }
        case "pointercancel":
          return t.delete(h), !0;
        case "blur":
          return n.clear(), a = null, !0;
        case "keydown": {
          p.repeat || n.set(v, m);
          const w = n.get(v) ?? -1 / 0;
          return i(w, (p.key ?? p.code) === "Enter" && !p.ctrlKey && !p.metaKey), !(p.repeat && c(w));
        }
        case "keyup":
          return i(n.get(v) ?? -1 / 0), n.delete(v), !0;
        case "click": {
          if ((p.detail ?? 0) > 0) {
            const x = p.pointerId === void 0 ? f(m) : t.get(p.pointerId);
            x ? i(x.began) : a = null;
          }
          const w = a;
          return e.later(() => {
            a === w && (a = null);
          }), w === null || !c(w.began);
        }
        default:
          return !0;
      }
    }
  };
}
const ON = 250, Ki = $N({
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
    }), window.setTimeout(n, ON);
  }
});
let Zh = !1;
function kb() {
  if (!Zh) {
    Zh = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Ki.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function Cb(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Ki.changed(), () => Ki.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Ki.changed(!0);
  }, [n]);
}
const Eb = () => ({ "aria-label": u("common.close"), "data-once": "" }), DN = "guides-layout", zN = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, FN = 'dialog, [role="dialog"], [role="alertdialog"]', xl = (e) => e !== null && e.isConnected && e.closest(FN) !== null && !e.matches(":disabled");
function _N(e, t) {
  const n = () => {
    xl(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && xl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function BN({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = Xu(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    Ba(e).filter((a) => Va(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function VN({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => k0(i), [i]), { key: d } = c, f = Xu(i), [p, m] = g.useState("columns3"), [h, v] = g.useState("page"), [w, x] = g.useState(d), [y, S] = g.useState(null), j = g.useRef(null), C = g.useRef(null);
  Cb(JSON.stringify([t, e.page, o, d]), n, `${p} ${h}`);
  const E = Ba(i), M = E.filter((O) => !Va(i, O)).length, { layout: A, result: R } = c.of(p, h), $ = ug(i), T = R instanceof Ju ? wl(R) : null, B = w !== d, z = (O) => (q) => {
    O(q), x(d), S(null);
  };
  a.current = () => {
    (C.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    xl(document.activeElement) || a.current();
  });
  const _ = (O, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": O, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(me, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (O) => {
    O.repeat && (O.key === "Enter" || O.key === " ") && O.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(an.Group, { name: "layout-name", value: p, onChange: z(m), label: u("layouts.layout"), children: /* @__PURE__ */ l.jsx(On, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Kp).map((O) => /* @__PURE__ */ l.jsx(an, { value: O, label: u(zN[O]), "data-autofocus": O === p ? "" : void 0 }, O)) }) }),
    /* @__PURE__ */ l.jsx(an.Group, { name: "layout-area", value: h, onChange: z(v), label: u("layouts.area"), children: /* @__PURE__ */ l.jsxs(On, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(an, { value: "page", label: u("layouts.page") }),
      /* @__PURE__ */ l.jsx(an, { value: "safe", label: u("layouts.safe"), disabled: !f, description: f ? void 0 : u("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(BN, { canvas: i, lines: A?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", u("layouts.pageSize"), u("layouts.size", { width: le(i.width), height: le(i.height) })),
      A && _("lines", u("layouts.newLines"), le(A.lines.length)),
      A && (Kp[p].y > 1 ? _("cell", u("layouts.cell"), u("layouts.size", { width: le(A.cell.width), height: le(A.cell.height) })) : _("cell", u("layouts.column"), u("guides.readout", { position: le(A.cell.width) })))
    ] }),
    E.length > 0 && T === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Fe("layouts.replaces", E.length), M ? Fe("layouts.outside", M) : "", u("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: u("layouts.waits") }),
    (B || y) && /* @__PURE__ */ l.jsx(G, { ref: C, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: y ? wl(y) : u("layouts.changed") }, `alert ${d}`),
    T && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: T }),
    /* @__PURE__ */ l.jsxs(On, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: u("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: T !== null, onClick: () => {
        const O = r({ kind: "layout", name: p, area: h, seen: d });
        O ? S(O) : s();
      }, children: u(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function HN({ host: e, controller: t }) {
  Ae();
  const n = Sb(), [o, r] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const p = e.target();
    a.current = !1, p && r((m) => ({ ...p, count: (m?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, r(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, bn.flushSync(() => r(null)), c.current = !1;
  };
  const d = o && n?.page === o.page ? n : null, f = o !== null && d !== null;
  return g.useEffect(() => {
    o && !d && r(null);
  }), g.useLayoutEffect(() => {
    if (!f) return;
    const p = _N(() => s.current(), i);
    return () => {
      if (p(), xl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const m = document.getElementById(DN);
      c.current || m?.focus({ preventScroll: !0 }), (!m || document.activeElement !== m) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [f]), /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "layout-guides",
      "data-state": f ? "open" : "closed",
      opened: f,
      onClose: i,
      title: u("layouts.title"),
      centered: !0,
      size: "min(34rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: Eb(),
      children: o && d && /* @__PURE__ */ l.jsx(VN, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (p) => e.apply(p, o.target), close: i, focus: s }, o.count)
    }
  );
}
function qN(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return kb(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(HN, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function WN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), s = g.useRef(null), a = g.useRef(!1), i = g.useCallback(() => {
    e.closed?.(), a.current = !0, r(!1);
  }, [e]), c = g.useRef(null);
  g.useLayoutEffect(() => {
    if (o)
      return () => {
        const p = document.activeElement;
        if (!(p && p !== document.body && !p.closest("#step-question"))) {
          for (const m of [c.current, document.getElementById("canvas")])
            if (!(!(m instanceof HTMLElement) || m === document.body) && (m.focus({ preventScroll: !0 }), document.activeElement === m))
              return;
        }
      };
  }, [o]), e.show = (p, m = !1) => {
    a.current = m, p && !o && (c.current = document.activeElement), p && n(p), r(p !== null);
  }, Cb(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", f = t?.text();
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
      closeButtonProps: Eb(),
      children: t && f && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        me,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (p) => {
            p.repeat && (p.key === "Enter" || p.key === " ") && p.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(G, { size: "sm", role: t.changed ? "alert" : void 0, children: u(t.changed ? "steps.changed" : d ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: f.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: f.page }),
              /* @__PURE__ */ l.jsx("dt", { children: u("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: f.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs(On, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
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
let Nb = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !Nb() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function UN() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(WN, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, kb(), Nb = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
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
const Pb = "button[data-keeps-keyboard]", lu = `input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton], ${Pb}`;
function Sa(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const o of t) {
        const r = o.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (r) return r;
      }
  return null;
}
function Qh(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function em(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function tm(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e;
  if (e.matches(Pb)) return (s = n) => s.querySelector(`#${CSS.escape(o)}`);
  const r = em(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : em(e, s)[r] ?? null;
  };
}
class KN {
  control = null;
  constructor(t) {
    const n = (o) => Sa(o, t()) !== null;
    document.addEventListener("focusin", (o) => {
      const { target: r } = o;
      r instanceof HTMLElement && (this.control && !r.matches(lu) && n(r) || (this.control = r.matches(lu) && (n(r) || !r.closest("[role=dialog]")) ? r : null));
    }, !0);
    for (const o of ["pointerdown", "click"]) window.addEventListener(o, (r) => {
      r.target instanceof Node && this.control?.contains(r.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (o) => {
      const { control: r } = this;
      if (!r || !["Tab", "Enter", "Escape"].includes(o.key)) return;
      const s = Sa(r, t()) !== r;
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
const GN = ["#properties-panel", ".page-controls", "#page-stack", "#activity-view", "#home-activity", ".project-tabs"];
let Xn = null, Tb = 0, cu = 0, pa = null;
const jd = /* @__PURE__ */ new WeakMap();
function Xf(e) {
  if (e.closest(".page-ghost")) return null;
  for (let t = e; t; t = t.parentElement) {
    const n = GN.find((r) => t.matches(r));
    if (n) return n;
    const o = t.id && document.querySelector(`[aria-controls="${CSS.escape(t.id)}"]`);
    if (o && !t.contains(o) && jd.set(t, Xf(o)), jd.has(t)) return jd.get(t) ?? null;
  }
  return null;
}
const YN = () => [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].some((e) => e.getClientRects().length > 0);
function Jf(e) {
  if (cu || !(e instanceof Element) || YN() && !e.closest("#home-activity button")) return;
  const t = Xf(e);
  t && e.closest("button") ? Xn = { place: t, use: ++Tb } : t !== Xn?.place && (Xn = null);
}
let du = !1;
window.addEventListener("pointerdown", (e) => {
  du = !0, Jf(e.target);
}, !0);
window.addEventListener("click", (e) => {
  const t = du && e.detail > 0;
  du = !1, t || Jf(e.target);
}, !0);
window.addEventListener("keydown", (e) => {
  pa = e.ctrlKey || e.metaKey || e.altKey && e.key !== "Tab" ? null : e.key, window.setTimeout(() => {
    pa = null;
  }, 0);
}, !0);
window.addEventListener("focusin", ({ target: e }) => {
  Rb() === "tab" ? Jf(e) : e instanceof Element && Xf(e);
}, !0);
function Rb() {
  return pa === "Tab" ? "tab" : pa && /^(Arrow|Home$|End$)/.test(pa) ? "arrow" : null;
}
const XN = () => Xn !== null, jo = () => Xn?.use ?? 0;
function Ib() {
  Xn = { place: ".project-tabs", use: ++Tb };
}
function Ro(e = jo()) {
  Xn?.use === e && (Xn = null);
}
function JN() {
  Xn?.place !== ".project-tabs" && (Xn = null);
}
function Mb() {
  return cu += 1, () => {
    cu -= 1;
  };
}
function Xt(e) {
  const t = Mb();
  try {
    e.click();
  } finally {
    t();
  }
}
let ha = !0, uu = 0;
const Sd = /* @__PURE__ */ new WeakMap(), ZN = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
window.addEventListener("pointerdown", () => {
  ha = !1, uu += 1;
}, !0);
window.addEventListener("focusin", ({ target: e }) => {
  if (!(e instanceof Element) || e.closest(ZN)) return;
  const t = Rb();
  t === "tab" ? ha = !0 : !t && Sd.has(e) && (ha = Sd.get(e) === uu), Sd.set(e, ha ? uu : -1);
}, !0);
function QN(e) {
  return e instanceof Element ? e.closest("#context-menu button") ? !0 : ha && e.closest("button, a[href]") !== null && !e.closest("[data-resize-handle], .rotation-handle") : !1;
}
let fu = null;
window.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || (e.repeat || (fu = e.target), !e.repeat || e.isComposing)) return;
  const t = e.target instanceof Element && e.target.closest("button, a[href]");
  e.target === fu && !(t && !t.closest('[role="dialog"][aria-modal="true"]')) || (e.preventDefault(), e.stopPropagation());
}, !0);
window.addEventListener("keyup", (e) => {
  e.key === "Enter" && (fu = null);
}, !0);
function eP(e, t, n) {
  let o = null, r = null;
  const s = (c = o) => {
    !c || o !== c || (o = null, n());
  }, a = (c, d) => {
    s();
    const f = d && t();
    d && f && (o = { by: c, control: d, value: f });
  }, i = (c, d) => {
    const f = o;
    f?.by === c && (d ? window.setTimeout(() => s(f), 400) : requestAnimationFrame(() => s(f)));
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
const tP = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Ab = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function nm(e) {
  return e === "qr" ? "data" : "csv";
}
function nP({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, f] = g.useState("bar"), [p, m] = g.useState(""), [h, v] = g.useState(null), [w, x] = g.useState(""), [y, S] = g.useState(""), [j, C] = g.useState(null), [E, M] = g.useState(!1), A = g.useCallback(() => {
    r(!1), n(null), C(null), M(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : nm(z.kind)), f("bar"), m(""), v(null), x(z.spec), S(""), C(null), M(!1), r(!0);
  };
  const R = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(w);
      } catch {
        throw new Error(u("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(u("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!y) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: y } };
    }
    if (!h) throw new Error(u("generated.fileRequired"));
    const z = await h.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, $ = async (z) => {
    if (z.preventDefault(), !t || E) return;
    C(null);
    let _;
    try {
      _ = await R();
    } catch (O) {
      C(O instanceof Error ? O.message : String(O));
      return;
    }
    M(!0);
    try {
      await t.submit(_), A();
    } catch (O) {
      M(!1), C(O instanceof Error ? O.message : String(O));
    }
  }, T = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: A,
      title: u(T ? "generated.replaceTitle" : "generated.insertTitle"),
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
        T ? null : /* @__PURE__ */ l.jsx(
          Jo,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(nm(_)), C(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: u(tP[z]) }))
          }
        ),
        T ? null : /* @__PURE__ */ l.jsx(
          Jo,
          {
            id: "generated-source",
            fullWidth: !0,
            size: "xs",
            value: i,
            onChange: (z) => {
              c(z), C(null);
            },
            data: B
          }
        ),
        i === "csv" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            hc,
            {
              id: "generated-csv",
              label: u("generated.csvFile"),
              description: u(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: h,
              onChange: v,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Xo,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (z) => f(z.currentTarget.value),
                data: fg.map((z) => ({ value: z, label: u(Ab[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              nt,
              {
                id: "generated-title",
                label: u("generated.chartTitle"),
                value: p,
                onChange: (z) => m(z.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          nt,
          {
            id: "generated-qr-data",
            label: u("generated.qrData"),
            description: u("generated.qrDataHint"),
            value: y,
            onChange: (z) => S(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          br,
          {
            id: "generated-spec",
            label: u("generated.specJson"),
            description: u("generated.specJsonHint"),
            value: w,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(Ga, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(On, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: A, children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: E, children: u(T ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function oP() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(nP, { controller: t }));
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
let ir, ys = { phase: "idle" };
const pu = /* @__PURE__ */ new Set();
let Gi = null;
const Gn = {
  configure(e) {
    ir = e;
  },
  subscribe(e) {
    return pu.add(e), () => {
      pu.delete(e);
    };
  },
  snapshot: () => ys,
  busy: () => ys.phase !== "idle",
  status(e) {
    Rn({ status: e });
  },
  cancel() {
    Gi?.abort();
  }
};
function Rn(e) {
  ys = { ...ys, ...e };
  for (const t of pu) t();
}
function Lb(e) {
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
async function rP() {
  if (!Gn.busy()) {
    Rn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Di("check");
      ir.status(e), Rn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Rn({ phase: "idle", error: Lb(e) });
    }
  }
}
function $b(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function sP(e) {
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
      if ($b(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function aP() {
  const e = ys.status;
  if (Gn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (ir.canSave && !ir.canSave()) {
    Rn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = ir.failedWrites();
  Gi = n, Rn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await al(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Di("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Gi = null, Rn({ phase: "saving" }), await ir.save(s, o), Rn({ phase: "restarting" });
    try {
      await Di("restart", t);
    } catch (i) {
      if (i instanceof ke) throw i;
    }
    if (Rn({ phase: "reconnecting" }), await sP(s)) {
      window.location.reload();
      return;
    }
    Rn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Di("cancel", t).catch(() => {
    }), ir.discard();
    const s = n.signal.aborted;
    Rn({
      phase: "idle",
      error: s ? void 0 : ys.phase === "saving" ? "updates.saveFailed" : Lb(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Gi = null;
  }
}
function iP(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
const ns = { current: null }, Ei = /* @__PURE__ */ new Set();
let hu = !1;
if (typeof window < "u") {
  const e = (t) => t.code || t.key;
  window.addEventListener("keydown", (t) => {
    t.repeat || Ei.delete(e(t));
    const n = ns.current?.isOpen() ?? !1;
    n && Ei.add(e(t)), hu = Ei.has(e(t)), hu && !n && t.repeat && (t.preventDefault(), t.stopImmediatePropagation());
  }, !0), window.addEventListener("keyup", (t) => {
    Ei.delete(e(t)) && !ns.current?.isOpen() && t.preventDefault();
  }, !0);
}
function lP({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = g.useSyncExternalStore(Gn.subscribe, Gn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = NS(), [d, f] = g.useState(!1), [p, m] = g.useState("settings-agents");
  Ae();
  const h = g.useRef(null), v = g.useRef(null), w = g.useRef(null);
  function x(j = "settings-agents", C) {
    m(j), C && (h.current && (h.current.checked = C.follow), v.current && (v.current.value = C.language)), f(!0);
  }
  function y() {
    Gn.busy() || f(!1);
  }
  g.useLayoutEffect(() => {
    e.current = { open: x, close: y, isOpen: () => d };
  }), g.useLayoutEffect(() => {
    const j = w.current;
    if (j)
      return Object.defineProperty(j, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(j, "close", {
        configurable: !0,
        value: (C) => y()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), g.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function S(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && y();
  }
  return /* @__PURE__ */ l.jsx(ft, { ref: w, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: y, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: S, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("settings.preferences") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: u("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: u("common.close"), "aria-label": u("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(ze, { value: p, onChange: (j) => {
      a || m(j);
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
          /* @__PURE__ */ l.jsx(_n, { id: "setting-follow", ref: h, defaultChecked: !0, label: u("agents.followChanges") }),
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
          /* @__PURE__ */ l.jsx(Xo, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: u("settings.languageEnglish") },
            { value: "fr", label: u("settings.languageFrench") },
            { value: "de", label: u("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            wn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: u("settings.appearance"),
              labelElement: "div",
              labelProps: { id: "setting-appearance-label" },
              children: /* @__PURE__ */ l.jsx(
                Jo,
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
                  rP();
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
                  aP();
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
                onClick: Gn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx(Dg, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : o ? u(o) : r ? u(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            _n,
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
function cP() {
  const e = iP("settings-dialog-mount");
  return Be("settings", e, /* @__PURE__ */ l.jsx(lP, { controller: ns })), {
    open: (t, n) => ns.current?.open(t, n),
    close: () => ns.current?.close(),
    isOpen: () => ns.current?.isOpen() ?? !1,
    ownedKey: () => hu
  };
}
const Zr = ["margins", "bleed"], jl = [
  "width",
  "height",
  ...Zr.flatMap((e) => In.map((t) => `${e}.${t}`))
], mu = () => ({ texts: {} }), Ob = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function bs(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return C0(e[n])[o];
}
function ws(e, t, n) {
  return e.texts[n]?.text ?? bs(t, n);
}
function Db(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function om(e, t, n, o, r) {
  const s = bs(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Db(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function gu(e, t, n, o) {
  const r = t.background ?? null;
  Ob(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function zb(e, t) {
  for (const n of jl) {
    const o = e.texts[n];
    o && Db(o, bs(t, n)) && delete e.texts[n];
  }
  e.background && gu(e, t, e.background.color, e.background.transparent);
}
function kd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Sl(e) {
  return !!(e.texts.width || e.texts.height);
}
function dP(e, t, n) {
  const o = In.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && ws(e, t, r).trim() === "")
  };
}
function uP(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && ws(e, t, n).trim() === "") {
    const a = dP(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function Fb(e, t) {
  return t.reduce((n, o) => {
    const { op: r, anchor: s, ...a } = Zf(o, n);
    return { ...n, ...a };
  }, e);
}
function fP(e, t) {
  const n = jl.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== bs(t, o);
  });
  return e.background && !Ob(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ni(e, t, n) {
  const o = In.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => ws(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Zf(e, t) {
  const n = (s) => {
    if (!In.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(In.map((c) => [c, ws(e, t, `${s}.${c}`)])), i = E0(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...Sl(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function pP(e, t) {
  const n = Zf(e, t);
  if (!("margins" in n) && !Sl(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function hP(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function mP(e, t) {
  const n = e ? structuredClone(e) : mu();
  return zb(n, t), n;
}
function rm(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const ka = "assemblash-restart-v1";
function gP(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(ka, t), sessionStorage.getItem(ka) !== t) throw new Error("could not save the view");
}
function vP() {
  const e = `${ka}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function _b() {
  try {
    sessionStorage.removeItem(ka);
  } catch {
  }
}
async function yP() {
  try {
    const e = sessionStorage.getItem(ka);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([pg(), al()]);
    if (!$b(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !rm(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => rm(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function bP(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const xs = 64;
class wP {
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
    if (this.entries.length >= xs) throw new RangeError(`at most ${xs} tabs`);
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
function Qf(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const o = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === xs))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function xP(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function jP(e, t, n = xs) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: bP(t, e) };
}
const Cd = {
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
function SP({ host: e, controller: t, boundary: n }) {
  const [o, r] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(u("projects.searchPlaceholder")), [f, p] = g.useState(!1), [m, h] = g.useState(-1), [v, w] = g.useState(t.pageSets), x = Ae(), y = g.useRef(null), S = g.useRef(!1), j = g.useRef(void 0), C = g.useRef(o);
  C.current = o, g.useEffect(() => (t.setProjects = (I) => {
    if (C.current = I, r(I), h(-1), !I.query) {
      const N = I.currentProject ? I.projects.find((P) => P.id === I.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (I.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (I) => {
    const N = C.current, P = { ...N, currentProject: I };
    C.current = P, r(P);
    const D = I ? N.projects.find((H) => H.id === I) : void 0;
    d(D?.name ?? D?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (I) => w(I), w(t.pageSets), t.focus = () => y.current?.focus(), t.setOpen = (I) => {
    p((N) => {
      const P = I ?? !N;
      return P && !N && (S.current = !0), P;
    }), I === !1 && h(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), g.useEffect(() => {
    e.openChanged?.(f), f && S.current && y.current?.focus(), S.current = !1;
  }, [f]), g.useEffect(() => {
    if (s) return;
    const I = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    d(I?.name ?? I?.id ?? (o.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), g.useEffect(() => {
    const I = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (p(!1), h(-1));
    };
    return document.addEventListener("pointerdown", I), () => document.removeEventListener("pointerdown", I);
  }, [n]);
  function E(I) {
    p(I), I || h(-1);
  }
  function M(I) {
    const N = { ...C.current, currentProject: I.id };
    C.current = N, r(N), d(I.name ?? I.id), i.current = "", a(""), y.current && (y.current.value = ""), y.current?.blur(), E(!1), e.openProject(I.id);
  }
  function A(I) {
    i.current = I, a(I), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(I.trim()), 150);
  }
  function R(I) {
    i.current = "", a(""), y.current && (y.current.value = ""), y.current?.blur(), E(!1), e.openPageSet(I);
  }
  const $ = xP(v, s), T = o.projects.length + $.length, B = (I) => I < o.projects.length ? `project-option-${I}` : `page-set-option-${I - o.projects.length}`;
  function z(I) {
    if (f || E(!0), T === 0) return;
    const N = I > 0 ? 0 : T - 1, P = m < 0 ? N : Math.max(0, Math.min(T - 1, m + I));
    h(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), O = o.unreadable.filter((I) => !_ || I.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && $.length === 0 && O.length === 0 ? o.query ? u("projects.noMatching") : u("projects.none") : "", F = f && m >= 0 && m < T ? B(m) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      nt,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: y,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": u("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": f,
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
          const N = y.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const P = m >= o.projects.length ? $[m - o.projects.length] : void 0;
          if (P) {
            I.preventDefault(), R(P);
            return;
          }
          const D = o.projects[m], H = N.trim().toLocaleLowerCase(), V = o.projects.find(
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
        "aria-expanded": f,
        onClick: () => {
          const I = !f;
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
        hidden: !f,
        children: [
          f && o.projects.map((I, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${N}`,
              className: `project-option${N === m ? " active" : ""}`,
              styles: Cd,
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
          f && O.map((I) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: Cd,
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
          f && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          f && $.map((I, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === m ? " active" : ""}`,
              styles: Cd,
              type: "button",
              variant: "subtle",
              title: u("pageSets.openLabel", { set: I }),
              "data-page-set": I,
              role: "option",
              "aria-selected": !1,
              onClick: () => R(I),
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
          f && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function kP(e, t) {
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
      SP,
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
function CP(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function sm(e) {
  return e.kind ?? "text";
}
const EP = 384;
function NP({ host: e, projectController: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [f, p] = g.useState([]), [m, h] = g.useState(!1), [v, w] = g.useState(!1);
  Ae();
  const [x, y] = g.useState(null), S = g.useRef([]), j = g.useRef(m);
  j.current = m;
  const C = g.useRef(null), E = g.useRef(null), M = g.useRef(null);
  function A() {
    for (const N of S.current) URL.revokeObjectURL(N);
    S.current = [];
  }
  function R() {
    const N = {};
    for (const P of n) {
      const D = r.get(P.name);
      D && (N[P.name] = D);
    }
    return N;
  }
  function $(N, P) {
    s((D) => new Map(D).set(N, P));
  }
  async function T(N, P) {
    A(), p([]);
    const D = P.previews;
    if (D && D.length === P.variants.length) {
      p(P.variants.map((L, V) => ({ variant: L, url: D[V] ?? "" })));
      return;
    }
    const H = await Promise.all(P.variants.map(async (L) => {
      const V = URL.createObjectURL(await ll(il(N, L.name), L));
      return S.current.push(V), { variant: L, url: V };
    }));
    p(H);
  }
  async function B(N) {
    await e.guard(u("templates.downloadButton"), async (P) => {
      const D = URL.createObjectURL(await ll(il(P, N.name), N)), H = document.createElement("a");
      H.href = D, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(D), 1e3);
    });
  }
  async function z(N, P) {
    await e.guard(N, async (D) => {
      const H = await P0(D, P, 1, EP);
      await T(D, H), e.say(Fe("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), A(), p([]), !P) {
      o([]), j.current = !1, h(!1);
      return;
    }
    const D = await N0(P), H = D.isTemplate ? D.slots : [];
    o(H), j.current = H.length > 0, h(H.length > 0);
    const L = /* @__PURE__ */ new Map();
    for (const V of H)
      sm(V) === "color" && L.set(V.name, "#000000");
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
      setOpen: w,
      isVisible: () => j.current
    };
  }), g.useEffect(() => () => {
    t.current = null, A();
  }, [t]);
  function O(N) {
    return N === null || N === e.project() ? !0 : (e.say(u("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = E.current;
    E.current = null, !(!P || !O(D)) && await e.guard(u("templates.loadValues"), async (H) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const W = await T0(H, await P.text());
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
    const D = x;
    y(null);
    const H = E.current;
    E.current = null, !(!P || !D || !O(H)) && await e.guard(u("templates.importImage"), async (L) => {
      const V = await Zu(L, null, P);
      $(D, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(u("templates.importedImage", { file: P.name, slot: D }));
    });
  }
  const I = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(me, { component: "section", id: "templates", className: v ? "templates open" : "templates", hidden: !m, gap: "md", "aria-label": u("templates.drawerLabel"), children: [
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
          const P = sm(N), D = r.get(N.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(me, { gap: 4, "data-slot": N.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(cs, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: r.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: u(I.length ? "templates.leaveAsIs" : "templates.noImages") }, ...I.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                y(N.name), E.current = e.project(), C.current?.click();
              }, children: u("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(nt, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(nt, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: C, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(u("templates.preview"), [{ name: "preview", values: R() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ l.jsx(nt, { id: "variant-name", label: u("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: N, values: R() }]), d(""), e.say(u("templates.addedToBatch", { name: N }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ l.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, P) => /* @__PURE__ */ l.jsx(Jt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([D, H]) => `${D}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((H, L) => L !== P)), children: u("templates.removeButton") })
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
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: N, url: P }) => /* @__PURE__ */ l.jsxs(Jt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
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
function PP(e) {
  const t = CP("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(NP, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
let Bb = () => !1;
function TP(e) {
  Bb = e;
}
function Vb() {
  return Bb();
}
function am(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Ed = "application/x-assemblash-tab";
function RP({ images: e, id: t, revision: n }) {
  const o = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${R0(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function IP({ host: e, bind: t }) {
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
  const d = n.some((v) => v.active), f = (v) => {
    const w = n[(v + n.length) % n.length];
    w && i.current?.querySelector(`[data-tab-id="${CSS.escape(w.id)}"]`)?.focus();
  }, p = (v, w, x) => {
    const y = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((y !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), y !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), a.current = x.id, e.move(x.id, w + y);
      return;
    }
    y !== 0 ? (v.preventDefault(), f(w + y)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), f(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
  }, m = (v, w) => {
    v.button === 1 && (v.preventDefault(), e.close(w));
  }, h = (v, w) => {
    const x = v.currentTarget.getBoundingClientRect();
    return v.clientX > x.left + x.width / 2 ? w + 1 : w;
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
      children: n.map((v, w) => {
        const x = v.group, y = !!x && !am(n[w - 1], v), S = !!x && !am(v, n[w + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", C = [v.name, j, v.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": v.active || void 0,
            "data-changed": v.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": y || void 0,
            "data-group-end": S || void 0,
            "data-drop": r === w ? "before" : r === w + 1 && w === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(Ed, v.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(Ed) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(h(E, w)));
            },
            onDrop: (E) => {
              const M = E.dataTransfer.getData(Ed);
              if (s(null), !M) return;
              E.preventDefault();
              const A = n.findIndex(($) => $.id === M);
              let R = h(E, w);
              A >= 0 && A < R && (R -= 1), e.move(M, R);
            },
            onDragEnd: () => s(null),
            children: [
              y && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: u("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                Zn,
                {
                  className: "project-tab-button",
                  role: "tab",
                  id: `project-tab-${v.id}`,
                  "data-tab-id": v.id,
                  "aria-selected": v.active,
                  tabIndex: v.active || !d && w === 0 ? 0 : -1,
                  title: C,
                  onClick: () => e.activate(v.id),
                  onAuxClick: (E) => m(E, v.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => p(E, w, v),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(RP, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                Ql,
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
function MP(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(IP, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const AP = 3;
class LP {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= AP) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : I0(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const im = 6, $P = 3, Qn = 1e-6, la = { guide: 0, margin: 1, page: 2, layer: 3 };
function Hb(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Uf({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && Hb(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function lm(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Qn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function cm(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: la.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: lm([...e, ...n.map(r), ...o.map(r)]),
    centres: lm([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function qb({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (y) => [0, y / 2, y].map((S) => ({ at: S, rank: la.page })), d = c(a), f = c(i);
  if (o)
    for (const y of Ba(e))
      Va(e, y) && (y.axis === "vertical" ? d : f).push({ at: y.position, rank: la.guide });
  const p = r ? Xu(e) : null;
  if (p) {
    for (const y of [p.left, a - p.right]) d.push({ at: y, rank: la.margin });
    for (const y of [p.top, i - p.bottom]) f.push({ at: y, rank: la.margin });
  }
  const m = Math.max(0, s?.x ?? 0), h = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), w = Math.min(i, s ? s.y + s.height : i), x = Hb(t, n, 0, 0, []).filter((y) => !s || y.x < h && y.x + y.width > m && y.y < w && y.y + y.height > v);
  return {
    x: cm(d, x.map((y) => ({ start: y.x, size: y.width }))),
    y: cm(f, x.map((y) => ({ start: y.y, size: y.height })))
  };
}
function kl(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const dm = (e) => e;
function Wb(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = kl(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Qn || c <= n.distance + Qn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function vu(e, t) {
  const n = e[kl(e, t - Qn, (o) => o.at)];
  return n && n.at <= t + Qn ? n.at : void 0;
}
function OP(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return vu(o, n) !== void 0 || vu(r, n) !== void 0;
}
function um(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = Wb(s.map((p, m) => ({ value: e + p + n, lines: a[m] })), r);
  if (i) {
    const p = i.at - (e + s[i.edge]), m = s.flatMap((h, v) => vu(a[v], e + h + p) ?? []);
    return { delta: p, at: [...new Set(m)] };
  }
  const c = e + n, d = o.ends[kl(o.ends, c + r + Qn, dm) - 1], f = o.starts[kl(o.starts, c + t - r - Qn, dm)];
  if (d !== void 0 && f !== void 0 && f - d >= t) {
    const p = d + (f - d - t) / 2;
    if (Math.abs(p - c) <= r) return { delta: p - e, at: [d, f] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const yu = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function DP(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = um(e.x, e.width, t, o.x, r), a = um(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: yu(s.at, a.at) };
}
function zP(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (m, h, v, w, x) => {
    if (v === 0 || h <= 0) return null;
    const y = v > 0 ? m + h : m, S = v > 0 ? m : m + h, j = Wb((s ? [y + w, S - w] : [y + w]).map((M) => ({ value: M, lines: x.edges })), i);
    if (!j) return null;
    const C = j.edge === 0 ? j.at - y : S - j.at, E = 1 + v * C * (s ? 2 : 1) / h;
    return E * h < Math.min(1, h) ? null : { delta: C, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const m = s ? 2 : 1, h = 1 + d.x * n * m / e.width, v = 1 + d.y * o * m / e.height, w = Math.abs(h - 1) >= Math.abs(v - 1) ? h : v, x = (C, E, M) => C * (M - 1) * E / m, y = c(e.x, e.width, d.x, x(d.x, e.width, w), a.x), S = c(e.y, e.height, d.y, x(d.y, e.height, w), a.y), j = y && (!S || y.distance <= S.distance + Qn) ? y : S;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: yu(j === y ? [j.at] : [], j === y ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const f = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, o, a.y);
  return { dx: f?.delta ?? n, dy: p?.delta ?? o, marks: yu(f ? [f.at] : [], p ? [p.at] : []) };
}
function FP(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Qn || Math.abs(r + s - o) <= Qn;
  });
}
const bu = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function _P(e) {
  return e.map((t) => ({
    item: t,
    text: bu(t.label),
    extra: bu(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function fm(e, t) {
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
function BP(e, t, n = 60) {
  const o = bu(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(fm(a, d), 4 + fm(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function VP(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function HP() {
  return /* @__PURE__ */ l.jsxs(me, { gap: "sm", id: "shortcut-list", children: [
    hg.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        VP(r),
        " ",
        /* @__PURE__ */ l.jsx(ua, { size: "sm", children: Gp(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(ua, { size: "sm", children: [
        Gp("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function qP({ commands: e, choose: t }) {
  const [n, o] = g.useState(""), [r, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => _P(e), [e]), c = g.useMemo(() => BP(i, n), [i, n]);
  return g.useLayoutEffect(() => {
    a.current?.children[r]?.scrollIntoView({ block: "nearest" });
  }, [r, c]), /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsx(
      nt,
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
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": u("commands.title"), children: c.map((d, f) => /* @__PURE__ */ l.jsxs(
      Zn,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": r === f,
        id: `command-option-${f}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => s(f),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(ua, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(ua, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ l.jsx(ua, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function WP(e) {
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
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(HP, {}) : r && /* @__PURE__ */ l.jsx(qP, { commands: r, choose: (i) => {
          if (i.now) {
            bn.flushSync(a), i.run();
            return;
          }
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
const Ho = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ca(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function UP(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Qu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function KP({ layer: e, offset: t, source: n }) {
  const o = g.useRef(null), r = g.useRef(n);
  r.current = n;
  const s = n && M0(e) ? A0(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? Yp(s) : null);
  return g.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => i(p.some((m) => m.isIntersecting)));
    return f.observe(o.current), () => f.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = Yp(s);
    if (f) {
      d(f);
      return;
    }
    if (!a) return;
    const p = n.project;
    return L0(p, s, () => {
      const m = r.current;
      return m && m.project === p ? $0(e, m, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(re, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Ho(UP(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Pi({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: Ho(e) });
}
function GP({ layer: e, finish: t }) {
  const n = g.useRef(null), o = g.useRef(!1), r = g.useRef(!1), s = (a) => {
    o.current || (o.current = !0, t(a && r.current ? n.current?.value.trim() ?? "" : null));
  };
  return g.useLayoutEffect(() => {
    n.current?.focus(), n.current?.select(), document.activeElement !== n.current && s(!1);
  }, []), /* @__PURE__ */ l.jsx(
    nt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Ca(e),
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
function YP({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: f, expanded: p, hasChildren: m, toggleExpanded: h }) {
  const [v, w] = g.useState(!1), [x, y] = g.useState(!1), S = g.useRef(null);
  g.useEffect(() => () => {
    S.current && clearTimeout(S.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), C = !r && as(e), E = r || !!cl(e), M = !r && !e.protected && !e.readOnly, A = ($, T) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, T);
  }, R = () => {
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
      draggable: C,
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
        R();
        const T = $.clientX, B = $.clientY;
        S.current = { x: T, y: B, fired: !1, timer: setTimeout(() => {
          S.current && (S.current.fired = !0), A(T, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        S.current && Math.hypot($.clientX - S.current.x, $.clientY - S.current.y) > 8 && R();
      },
      onPointerUp: R,
      onPointerCancel: R,
      onDragStart: ($) => {
        $.dataTransfer.setData("text/plain", e.id), w(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        w(!1), y(!1), a.dragEnds?.();
      },
      onDragOver: ($) => {
        $.preventDefault(), y(!0);
      },
      onDragLeave: () => y(!1),
      onDrop: ($) => {
        $.preventDefault(), y(!1);
        const T = $.dataTransfer.getData("text/plain");
        if (!T || T === e.id || !s.document) return;
        const B = De(Ne(s.document)), z = n ? B.find((q) => q.layer.id === n)?.layer : null, O = (z?.type === "group" ? z.children ?? [] : Ne(s.document)).filter((q) => q.id !== T).findIndex((q) => q.id === e.id) + 1;
        a.reorder(T, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: O } : { at: "root", index: O });
      },
      children: /* @__PURE__ */ l.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        m ? /* @__PURE__ */ l.jsx(
          $n,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": u(p ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": p,
            onClick: ($) => {
              $.stopPropagation(), h();
            },
            children: Ho(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(KP, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(re, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(GP, { layer: e, finish: ($) => {
          f(), $ !== null && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: cl(e) ?? u("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), C && d();
            },
            children: Ca(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: M ? /* @__PURE__ */ l.jsx(
          $n,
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
            children: Ho(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Pi, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Pi, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Pi, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: C ? /* @__PURE__ */ l.jsx(
          $n,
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
            children: Ho(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Pi, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function XP({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = g.useState(null), [r, s] = g.useState({}), a = e.document ? Ne(e.document) : [], i = g.useMemo(() => {
    const h = e.query.trim().toLowerCase(), v = (y) => Ca(y).toLowerCase().includes(h) || y.type === "group" && (y.children ?? []).some(v), w = (y, S) => {
      const j = y.transform;
      return S && !j.rotation && !j.flipHorizontal && !j.flipVertical ? { x: S.x + j.x, y: S.y + j.y } : null;
    }, x = (y, S, j, C) => [...y].reverse().filter((E) => !h || v(E)).map((E) => ({
      value: E.id,
      label: Ca(E),
      layer: E,
      parent: S,
      guarded: j,
      offset: C,
      ...E.type === "group" ? { children: x(E.children ?? [], E.id, j || !as(E), w(E, C)) } : {}
    }));
    return x(e.document ? Ne(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const h = /* @__PURE__ */ new Map(), v = (w) => {
      for (const x of w)
        h.set(x.value, x), x.children && v(x.children);
    };
    return v(i), h;
  }, [i]), [d, f] = g.useState(e.rename);
  if (e.rename !== d) {
    f(e.rename);
    const h = c.get(e.rename?.id ?? "");
    if (h && !h.guarded && as(h.layer)) {
      o(h.value);
      const v = {};
      for (let w = h.parent; w; w = c.get(w)?.parent ?? null) v[w] = !0;
      s((w) => ({ ...w, ...v }));
    }
  }
  if (n !== null) {
    let h = c.get(n);
    for (; h?.parent && (r[h.parent] ?? !0); ) h = c.get(h.parent);
    (!h || h.parent) && o(null);
  }
  const p = g.useMemo(() => Object.fromEntries([...c.keys()].map((h) => [h, r[h] ?? !0])), [c, r]), m = Wy({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: p,
    onExpandedStateChange: s,
    onSelectedStateChange(h) {
      if (h.length) {
        t.select(h[0], !1);
        for (const v of h.slice(1)) t.select(v, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    Pc,
    {
      id: "layers",
      "aria-label": u("layers.tab"),
      data: i,
      tree: m,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (h) => {
        const v = h.target;
        if (v.getAttribute("role") !== "treeitem" && !v.classList.contains("layer")) return;
        const w = c.get(v.dataset.value ?? "");
        if (w && (h.key === "F2" && (h.preventDefault(), h.stopPropagation(), !w.guarded && as(w.layer) && (t.renameStarts?.(w.value), o(w.value))), (h.key === "Enter" || h.key === " ") && (h.preventDefault(), h.stopPropagation(), t.select(w.value, h.shiftKey || h.ctrlKey || h.metaKey)), h.key === "F10" && h.shiftKey)) {
          h.preventDefault(), h.stopPropagation(), e.selectedIds.includes(w.value) || t.select(w.value, !1);
          const x = (v.classList.contains("layer") ? v : v.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(w.value, x.left + 24, x.top + 24);
        }
      },
      renderNode: ({ node: h, level: v, elementProps: w, expanded: x, hasChildren: y }) => {
        const { layer: S, parent: j, guarded: C, offset: E } = h;
        return /* @__PURE__ */ l.jsx(
          YP,
          {
            layer: S,
            depth: v - 1,
            parent: j,
            offset: E,
            inheritedGuard: C,
            snapshot: e,
            commands: t,
            elementProps: w,
            renaming: n === S.id,
            startRename: () => {
              t.renameStarts?.(S.id), o(S.id);
            },
            finishRename: () => o(null),
            expanded: x,
            hasChildren: y,
            toggleExpanded: () => m.toggleExpanded(S.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(re, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(re, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(re, { children: Ho(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function JP({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Go(), s = g.useMemo(() => wb(r), [r]), a = new Map(e.document ? De(Ne(e.document)).map(({ layer: i }) => [i.id, Ca(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(re, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(re, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, f = i.recordedAt ? new Date(i.recordedAt) : null, p = Gf({ kind: i.kind, operation: i.operation?.op }), m = i.outcome, h = [.../* @__PURE__ */ new Set([...m?.created ?? [], ...m?.changed ?? [], ...m?.removed ?? []])], v = h.length === 1 ? a.get(h[0]) : null, w = v ? `${p} · ${v}` : p, x = i.actor.detail === "reference UI" ? null : i.actor.detail, y = [Yf(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        re,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(G, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: w, children: p }),
              v && /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", truncate: !0, title: v, children: v }),
              /* @__PURE__ */ l.jsxs(G, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: y, children: [
                y,
                f && Number.isFinite(f.getTime()) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ l.jsx(
                    "time",
                    {
                      title: s.full.format(f),
                      dateTime: f.toISOString(),
                      children: s.short.format(f)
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
function ZP({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = g.useState(e.dock ?? "properties"), [r, s] = g.useState(e.dock);
  e.dock !== r && (s(e.dock), e.dock && o(e.dock));
  const a = e.document ? De(Ne(e.document)) : [], i = a.filter((h) => e.selectedIds.includes(h.layer.id)), c = i.length > 0 && i.every((h) => {
    if (!as(h.layer)) return !1;
    let v = h.parent;
    for (; v; ) {
      const w = a.find((x) => x.layer.id === v);
      if (!w || !as(w.layer)) return !1;
      v = w.parent;
    }
    return !0;
  }), d = g.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (d.current = { editable: c, canGroup: c && i.length > 1 });
  const { editable: f, canGroup: p } = d.current, m = (h) => {
    (h === "properties" || h === "layers" || h === "history" || h === "activity") && (o(h), t.showDock(h));
  };
  return /* @__PURE__ */ l.jsxs(
    Mt,
    {
      value: n,
      onChange: m,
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
            nt,
            {
              id: "layer-search",
              value: e.query,
              disabled: pm(e.document),
              placeholder: u(pm(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (h) => t.setQuery(h.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(XP, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            je,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !f,
              onPointerDown: (h) => t.presses.down(h.nativeEvent),
              onKeyDown: (h) => t.presses.down(h.nativeEvent),
              children: [
                /* @__PURE__ */ l.jsx(
                  te,
                  {
                    id: "group-layers",
                    "data-once": !0,
                    variant: "default",
                    size: "xs",
                    hidden: !p,
                    disabled: !p,
                    leftSection: Ho("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (h) => t.presses.click(h.nativeEvent),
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
                    hidden: !f,
                    disabled: !f,
                    leftSection: Ho("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (h) => t.presses.click(h.nativeEvent),
                    children: u("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(JP, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(xb, { scope: "project" }) })
      ]
    }
  );
}
function pm(e) {
  return !e || Ne(e).length === 0;
}
function QP(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(ZP, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return {
    setSnapshot(a, i = !1) {
      i ? bn.flushSync(() => o(a)) : o(a);
    },
    destroy: s
  };
}
function Ub(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function eT(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Ub(r);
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
function tT(e, t) {
  const n = Ub(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let wu = [], Cl = null, Kb = null;
function Gb(e) {
  Cl !== e && (Cl = e, Kb = null);
}
function nT({ choose: e }) {
  const t = Kb ??= Cl ? eT(Cl) : [];
  return /* @__PURE__ */ l.jsx(oo.Autosize, { mah: 144, children: [["recent", wu], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(me, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
      Mr,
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
let Yb = null;
function hm(e) {
  Yb = e;
}
let Xb = null;
function mm(e) {
  Xb = e;
}
const lo = /* @__PURE__ */ new Map(), Yi = /* @__PURE__ */ new Set();
function oT() {
  lo.clear(), Yi.clear();
}
function rT(e, t) {
  try {
    return Jb(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function sT(e, t) {
  const n = lo.get(e);
  return n?.sent && (Qr(t) !== n.from || rT(n.json, t)) && lo.delete(e), lo.get(e) ?? null;
}
const gm = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Qr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function El(e) {
  return Array.isArray(e) ? `[${e.map(El).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${El(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Jb(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return El(e) === El(t);
}
function Zb({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const f = typeof n == "string" ? n : "#000000", [p] = g.useState(() => c ? null : sT(e, n)), [m, h] = g.useState(!p && !(Yi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, w] = g.useState(i ?? f), [x, y] = g.useState(p?.json ?? Qr(n)), [S, j] = g.useState(i !== void 0 || p !== null), [C, E] = g.useState(p && !p.sent && p.from !== Qr(n) ? u("paint.jsonOlder") : ""), [M, A] = g.useState(r && Xb === e), [R, $] = g.useState(!1), [T, B] = g.useState(Yb !== `${e}-solid`), z = g.useRef(!1), _ = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(m === "solid" && !gm.test(v.trim()) ? v : void 0);
  }, [m, v]);
  function O(N) {
    let P = N.trim();
    if (!gm.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), E(""), z.current && (z.current = !1, wu = tT(wu, P), a(P));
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
    const D = lo.get(e);
    D && Object.assign(D, { sent: !0, from: Qr(n) }), a(P);
  }
  const F = /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": S || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Jo,
      {
        "aria-label": t,
        value: m,
        onChange: (N) => {
          N === "solid" && lo.delete(e), N === "json" ? Yi.add(e) : Yi.delete(e), h(N);
        },
        data: [
          { value: "solid", label: u("paint.solid") },
          { value: "json", label: u("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    m === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          Xa,
          {
            id: `${e}-solid`,
            classNames: o ? { input: o } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: T,
            onPointerDown: () => B(!0),
            disabled: s,
            onInput: () => {
              Vb() && (z.current = !0);
            },
            onChange: (N) => {
              z.current = !0, w(N);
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
              $n,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": R,
                "data-swatches-trigger": e,
                "aria-label": u("paint.swatches"),
                title: u("paint.swatches"),
                onClick: () => $(!R),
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
      R && !s && /* @__PURE__ */ l.jsx(nT, { choose: (N) => {
        z.current = !0, w(N), O(N), $(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        br,
        {
          id: `${e}-json`,
          classNames: { input: o ? `${o} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (N) => {
            y(N.currentTarget.value);
            const P = N.currentTarget.value, D = P !== Qr(n);
            j(D), D && !c ? lo.set(e, { json: P, from: lo.get(e)?.from ?? Qr(n), sent: !1 }) : lo.delete(e);
          },
          minRows: 4,
          autosize: !0,
          disabled: s,
          error: C || void 0,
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
    C ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "red", role: "alert", children: C }) : null
  ] });
  if (!r) return F;
  const I = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    dn,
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
        /* @__PURE__ */ l.jsx(dn.Target, { children: /* @__PURE__ */ l.jsx(
          $n,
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
        /* @__PURE__ */ l.jsx(dn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let aT = 0;
function Qb(e, t) {
  return Be(`paint-${++aT}`, e, /* @__PURE__ */ l.jsx(Zb, { ...t }));
}
let ew = 0;
function Ic(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function tw(e) {
  const t = e.runs.every(ju) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++ew, raw: structuredClone(n), legacy: !t || !ju(n) })), error: "", pending: !1 };
}
function xu(e = "") {
  return { key: ++ew, raw: { text: e } };
}
function Xi(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function ju(e) {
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
  return !(n != null && !iT(n));
}
function iT(e) {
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
function lT(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function es(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Nd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function vm(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!es(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function cT(e, t) {
  if (!es(e) || !es(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Nd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = vm(e.stops), s = vm(t.stops);
    o.stops = t.stops.map((a) => {
      if (!es(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = r.get(a.offset);
      return { ...i ? Nd(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && es(e.center)) {
    const r = Nd(e.center, ["x", "y"]);
    es(t.center) ? o.center = { ...r, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(r).length && (o.center = { ...r, x: 0.5, y: 0.5 });
  }
  return o;
}
function Su(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function dT(e) {
  if (!Su(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Xi) && t.every(ju)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const Pd = /* @__PURE__ */ new Set();
function uT(e) {
  Ae();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const y = () => t((S) => S + 1);
    return Pd.add(y), y(), () => {
      Pd.delete(y);
    };
  }, []);
  const n = g.useRef(null), o = Ic(e.capture), r = e.drafts.get(o), s = e.disabled || !!r?.reconcile || !!r?.pending, a = e.now(), i = !!r && (r.capture.version !== a.version || (r.capture.revision ?? a.revision) !== (a.revision ?? r.capture.revision)), c = (y, S) => {
    const j = r?.pending === y, C = !!r?.pending || !!r?.error;
    return {
      ...C ? { "data-keeps-keyboard": !0 } : {},
      ...j ? { "aria-busy": !0 } : {},
      ...r?.pending || S ? { "aria-disabled": !0, "data-disabled": !0 } : {},
      // Mantine draws the wait, but it also disables the button.
      loading: j,
      renderRoot: (E) => /* @__PURE__ */ l.jsx("button", { ...E, disabled: S && !C })
    };
  }, d = () => {
    for (const y of Pd) y();
  }, f = (y, S = !1) => requestAnimationFrame(() => {
    const j = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((E) => E.dataset.runsIdentity === o), C = document.activeElement;
    S && C && C !== document.body || j?.querySelector(y)?.focus();
  }), p = (y) => {
    e.drafts.set(o, y), d();
  }, m = () => {
    p(tw(e.capture)), f("#runs-add");
  }, h = (y, S, j) => {
    if (!r || s) return;
    const C = r.rows[y];
    Xi(C) && (C.raw = lT(C.raw, S, j), r.error = "", p(r));
  };
  async function v() {
    if (!r || e.disabled || r.pending || r.reconcile || !Su(r)) return;
    r.pending = "apply", r.error = "", p(r);
    const y = await e.submit(r);
    r.pending = !1, y.status === "applied" ? e.drafts.delete(o) : (r.error = y.error, r.reconcile = y.status === "committed" || y.status === "unknown"), d(), f(y.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function w() {
    if (!r || r.pending) return;
    r.pending = "reload", p(r);
    const y = await e.reload();
    y ? (r.pending = !1, r.error = y, p(r), f("#runs-error", !0)) : f("textarea[data-run-text], #runs-add", !0);
  }
  function x(y, S, j, C, E) {
    const M = y[j], A = M != null, R = `run-${r.rows[S].key}-${j}`, $ = `${u("runs.row", { number: S + 1 })}: ${u(C)}`;
    return /* @__PURE__ */ l.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        cs,
        {
          "aria-label": `${$}: ${u("runs.mode")}`,
          label: u(C),
          size: "xs",
          value: A ? "value" : "inherit",
          data: [{ value: "inherit", label: u("runs.inherit") }, { value: "value", label: u("runs.override") }],
          disabled: s,
          onChange: (T) => h(S, j, T === "inherit" ? void 0 : E)
        }
      ),
      j === "fontFamily" ? /* @__PURE__ */ l.jsx(uN, { host: e.fonts, label: $, value: String(A ? M : E), disabled: s || !A, onCommit: (T) => h(S, j, T) }) : j === "fontStyle" ? /* @__PURE__ */ l.jsx(
        cs,
        {
          id: R,
          "aria-label": $,
          size: "xs",
          value: String(A ? M : E),
          disabled: s || !A,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (T) => h(S, j, T)
        }
      ) : /* @__PURE__ */ l.jsx(
        nt,
        {
          id: R,
          "aria-label": $,
          size: "xs",
          type: "number",
          value: String(A ? M : E),
          disabled: s || !A,
          onChange: (T) => {
            const B = T.currentTarget.value;
            h(S, j, B === "" ? "" : Number(B));
          }
        }
      )
    ] }, j);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (y) => y.stopPropagation(), children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      i && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ l.jsx(At, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(At.Tbody, { children: r.rows.map((y, S) => /* @__PURE__ */ l.jsx(At.Tr, { "data-run-row": y.key, children: /* @__PURE__ */ l.jsx(At.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: u("runs.row", { number: S + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([j, C]) => /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${u(C)}: ${S + 1}`,
                "data-run-move": j,
                disabled: s || S + j < 0 || S + j >= r.rows.length,
                onClick: () => {
                  [r.rows[S], r.rows[S + j]] = [r.rows[S + j], r.rows[S]], p(r), f(`[data-run-row="${y.key}"] textarea`);
                },
                children: u(C)
              },
              j
            )),
            /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${u("runs.delete")}: ${S + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(S, 1), p(r), f(r.rows.length ? `[data-run-row="${r.rows[Math.min(S, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Xi(y) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            br,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${S + 1}`,
              label: u("runs.text"),
              value: y.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (j) => h(S, "text", j.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(mo, { cols: 2, spacing: "xs", children: [
            x(y.raw, S, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            x(y.raw, S, "fontSize", "properties.fontSize", e.layer.fontSize),
            x(y.raw, S, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            x(y.raw, S, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            x(y.raw, S, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            cs,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${S + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(y.raw, "color") ? y.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (j) => h(S, "color", j === "inherit" ? void 0 : j === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(y.raw, "color") && y.raw.color !== null && /* @__PURE__ */ l.jsx(
            Zb,
            {
              id: `run-${y.key}-paint`,
              label: `${u("properties.colour")}: ${S + 1}`,
              value: y.raw.color,
              disabled: s,
              onCommit: (j) => h(S, "color", cT(r.rows[S].raw.color, j))
            },
            `${y.key}-${typeof y.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(br, { "aria-label": `${u("runs.raw")}: ${S + 1}`, value: JSON.stringify(y.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, y.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const y = xu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(y), p(r), f(`[data-run-row="${y.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], p(r), f("#runs-add");
        }, children: u("runs.clear") }),
        r.rows.some((y) => !Xi(y)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const y = xu(r.capture.text);
          r.rows = [y], p(r), f(`[data-run-row="${y.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || i) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", ...c("reload", !1), onClick: () => {
        w();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", ...c("apply", e.disabled || !!r.reconcile || !Su(r)), onClick: () => {
          v();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: !!r.pending, onClick: () => {
          e.drafts.delete(o), d(), f("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: m, children: u("runs.edit") })
  ] }) });
}
let fT = 0;
function pT(e, t) {
  return Be(`text-runs-${++fT}`, e, /* @__PURE__ */ l.jsx(uT, { ...t }));
}
function hT({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = g.useState(null), [i, c] = g.useState(t);
  g.useEffect(() => c(t), [t]);
  const d = e.filter((p) => p.mediaType.startsWith("image/")), f = [
    { value: "", label: u("canvas.backgroundImageNone") },
    ...d.map((p) => ({
      value: p.id,
      label: `${p.path.split("/").at(-1) ?? p.path} (${p.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Xo,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (p) => {
          const m = p.currentTarget.value, h = m ? { asset: m, fit: i?.fit ?? "fill" } : null;
          c(h), o(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Xo,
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
        onChange: (p) => {
          if (!i) return;
          const m = { ...i, fit: p.currentTarget.value };
          c(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        hc,
        {
          id: "canvas-background-upload",
          label: u("canvas.backgroundImageUpload"),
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
let mT = 0;
function gT(e, t) {
  return Be(
    `canvas-image-${++mT}`,
    e,
    /* @__PURE__ */ l.jsx(hT, { ...t })
  );
}
const vT = [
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
function yT({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    an.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(mo, { cols: 3, className: "canvas-size-anchor-grid", children: vT.map((o) => /* @__PURE__ */ l.jsx(
        an,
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
function bT(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, f] = g.useState(n);
    return g.useEffect(() => (r = (p, m) => {
      c(p), f(m);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(yT, { value: i, disabled: d, onChange: o });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function wT(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function xT(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (m) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !m || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, f = () => d(!1), p = (m) => {
    if (m.pointerId !== e.pointerId) return;
    const h = m.clientX - e.clientX;
    n.value = Math.abs(h) < 3 ? s : String(wT(a, h, o, m));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (m) => {
    m.pointerId === e.pointerId && (p(m), d(!0));
  }, c), t.addEventListener("lostpointercapture", f, c), t.addEventListener("pointercancel", f, c), window.addEventListener("blur", f, c), window.addEventListener("keydown", (m) => {
    m.key === "Escape" && (m.preventDefault(), m.stopImmediatePropagation(), f());
  }, { ...c, capture: !0 }), f;
}
const ds = (e) => typeof e == "function" ? e() : e, ym = "form, .slot-row";
function jT(e) {
  Ae();
  const t = ds(e.label), n = e.title === void 0 ? void 0 : ds(e.title), o = g.useRef(!1), r = () => {
    Vb() && (o.current = !0);
  }, s = g.useRef(null), a = g.useRef(null);
  g.useEffect(() => () => a.current?.(), []);
  const i = g.useRef(e.value), c = (h) => {
    o.current = !1, i.current = h, e.onCommit(h);
  }, d = (h) => {
    if (o.current) {
      if (e.type !== "number" || h.value !== "" || h.closest(ym)) return c(h.value);
      o.current = !1, h.value = i.current;
    }
  }, f = (h) => {
    h.key !== "Escape" || !o.current || h.nativeEvent.isComposing || h.currentTarget.closest(ym) || (o.current = !1, h.currentTarget.value = i.current);
  }, p = (h) => {
    o.current = !0, h.nativeEvent.type === "change" && d(h.currentTarget);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Xo,
      {
        ref: (h) => {
          h && e.onMount?.(h);
        },
        id: e.id,
        label: t,
        "aria-label": t,
        title: n,
        size: e.size,
        defaultValue: e.value,
        disabled: e.disabled,
        data: e.options.map((h) => ({ value: h.value, label: ds(h.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (h) => c(h.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      br,
      {
        ref: (h) => {
          h && e.onMount?.(h);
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
        onChange: p,
        onBlur: (h) => d(h.currentTarget),
        onKeyDown: (h) => {
          f(h), !(h.key !== "Enter" || !(h.ctrlKey || h.metaKey)) && (h.preventDefault(), d(h.currentTarget));
        }
      }
    );
  const m = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: u("properties.scrub"),
      onPointerDown: (h) => {
        !s.current || !e.scrub || (a.current?.(), a.current = xT(h.nativeEvent, h.currentTarget, s.current, e.scrub, c));
      },
      children: t
    }
  ) : t;
  return /* @__PURE__ */ l.jsx(
    nt,
    {
      ref: (h) => {
        s.current = h, h && e.onMount?.(h);
      },
      id: e.id,
      "data-inspector-field": !0,
      label: m,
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
      onChange: p,
      onBlur: (h) => d(h.currentTarget),
      onKeyDown: (h) => {
        f(h), h.key === "Enter" && (h.preventDefault(), d(h.currentTarget));
      }
    }
  );
}
function ST(e) {
  Ae();
  const t = ds(e.label), n = e.title === void 0 ? void 0 : ds(e.title), o = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx(Ar, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: o }) : o;
}
let ep = 0;
function kT(e) {
  Ae();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    _n,
    {
      id: e.id,
      label: ds(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function ma(e, t) {
  return Be(`inspector-checkbox-${++ep}`, e, /* @__PURE__ */ l.jsx(kT, { ...t }));
}
function Zt(e, t) {
  return Be(`inspector-field-${++ep}`, e, /* @__PURE__ */ l.jsx(jT, { ...t }));
}
function kt(e, t) {
  return Be(`inspector-button-${++ep}`, e, /* @__PURE__ */ l.jsx(ST, { ...t }));
}
const bm = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function wm({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? bm[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? bm.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function CT(e) {
  Ae();
  const [t, n] = g.useState(!1), o = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
  return /* @__PURE__ */ l.jsxs(
    dn,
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
        /* @__PURE__ */ l.jsx(dn.Target, { children: /* @__PURE__ */ l.jsx(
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
        /* @__PURE__ */ l.jsx(dn.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(oo.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(mo, { cols: 3, spacing: 4, children: (e.kind === "blend" ? mg : fa).map((r) => {
            const s = e.kind === "blend" ? u(`blend.${r}`) : u(`effects.${r}`);
            return /* @__PURE__ */ l.jsx(
              Jt,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(wm, { blend: r }) : /* @__PURE__ */ l.jsx(wm, { effect: r }),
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
let ET = 0;
function nw(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++ET}`, n, /* @__PURE__ */ l.jsx(CT, { ...t }));
}
function NT({ state: e, onClose: t }) {
  Ae(), g.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = g.useRef(null);
  return g.useLayoutEffect(() => {
    const o = n.current;
    o && (o.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - o.offsetHeight - 8))}px`, o.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - o.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    Jt,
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
      children: /* @__PURE__ */ l.jsx(me, { gap: 4, children: e.items.map((o, r) => o.kind === "separator" ? /* @__PURE__ */ l.jsx(pc, { role: "separator" }, `separator-${r}`) : /* @__PURE__ */ l.jsx(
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
function PT(e) {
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
    }), []), /* @__PURE__ */ l.jsx(NT, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Oo = 200, ow = "assemblash-home-v1";
function TT() {
  try {
    const e = JSON.parse(localStorage.getItem(ow) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function tp(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class RT {
  state = {
    visible: !1,
    ...TT(),
    query: "",
    limit: Oo,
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
    const n = t?.projects.some((o) => Bd(o) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Oo }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: o } = this.state;
      try {
        localStorage.setItem(ow, JSON.stringify({ sort: n, templatesOnly: o }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Oo }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const o = new AbortController();
    this.request = o, n || this.update({ loading: !0, error: null });
    const { query: r, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !r.trim() && s === "modified" && !a && (i === Oo || t.projects.length < Oo + 1);
    try {
      const d = c ? t : await Xl(r.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: o.signal
      });
      if (o.signal.aborted) return;
      const f = tp(d), p = d.projects.length > i;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const m = d.projects.length > 0 ? d.projects.some((h) => Bd(h) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, i), unreadable: d.unreadable },
        more: p,
        legacy: m,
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
class rw {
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
        const o = dl(t.source, n.signal).then((r) => {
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
function IT(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function MT({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = O0(), a = (i) => i === null ? u("home.unavailable") : le(i);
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
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: IT(o) })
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
function AT({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: wN.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Zn,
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
const LT = g.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: f, version: p, documentId: m } = t, h = t.name || a, v = f == null ? null : new Date(f), w = s && h !== a ? `${h} (${a})` : h, x = g.useRef(null), [y, S] = g.useState(!1), [j, C] = g.useState(!1);
  g.useEffect(() => {
    y && C(!0);
  }, [y]);
  const [E, M] = g.useState(!1), A = u("home.actions", { name: w }), R = Bd(t);
  g.useLayoutEffect(() => {
    if (x.current && R) return o.watch(x.current, a, R);
  }, [o, R, a, m, p, f, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), T = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    $n,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: A,
      "aria-label": A,
      "aria-haspopup": "menu",
      autoFocus: y,
      "aria-expanded": y ? void 0 : !1,
      onClick: y ? void 0 : () => S(!0),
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
        /* @__PURE__ */ l.jsxs(Zn, { type: "button", className: "home-open", title: w, "aria-label": u("home.open", { name: w }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            ct("image-square"),
            /* @__PURE__ */ l.jsx("img", { ref: x, alt: "", decoding: "async" })
          ] }),
          /* @__PURE__ */ l.jsxs("span", { className: "home-caption", children: [
            /* @__PURE__ */ l.jsx("strong", { children: w }),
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
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx($n.Group, { "aria-label": A, children: [
          ["open", "folder-open", u("projects.openLabel"), B],
          ["duplicate", "copy", u("home.duplicate"), $],
          ["export", "export", u("export.openButton"), T],
          ["delete", "trash", u("common.delete"), z]
        ].map(([O, q, F, I]) => /* @__PURE__ */ l.jsx(
          $n,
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
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: y ? /* @__PURE__ */ l.jsxs(so, { position: "bottom-end", shadow: "md", opened: j, onChange: C, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(so.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(so.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(so.Item, { "data-home-action": "open", leftSection: ct("folder-open"), onClick: B, children: u("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(so.Item, { "data-home-action": "duplicate", leftSection: ct("copy"), onClick: $, children: u("home.duplicate") }),
            /* @__PURE__ */ l.jsx(so.Item, { "data-home-action": "rename", leftSection: ct("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ l.jsx(so.Item, { "data-home-action": "export", leftSection: ct("export"), onClick: T, children: u("export.openButton") }),
            /* @__PURE__ */ l.jsx(so.Divider, {}),
            /* @__PURE__ */ l.jsx(so.Item, { "data-home-action": "delete", leftSection: ct("trash"), color: "red", onClick: z, children: u("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function $T({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: f, loading: p, error: m, legacy: h } = r, v = g.useRef(!0), w = Go(), x = g.useMemo(() => new Intl.DateTimeFormat(
    w === "pseudo" ? "en" : w,
    { dateStyle: "medium", timeStyle: "short" }
  ), [w]), y = g.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const R = A.name || A.id;
      E.has(R) && M.add(R), E.add(R);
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
  const S = !!a.trim() || c, j = d !== null && !d.projects.length && !d.unreadable.length && !m && (S || !p), C = j && !S;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": C || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: C ? u("home.welcome") : u("home.title") }),
        C && /* @__PURE__ */ l.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(NN, {}),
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
    /* @__PURE__ */ l.jsx(AT, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": p, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: u("home.projects") }),
          /* @__PURE__ */ l.jsx(
            nt,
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
          !h && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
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
              Xo,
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
        p && !j && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: u("home.loading") }),
        m && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: u("home.failed", { reason: m }) }),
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
            LT,
            {
              project: E,
              disambiguate: y.has(E.name || E.id),
              host: t,
              thumbnails: n,
              date: x
            },
            E.id
          ))
        ] }),
        f && /* @__PURE__ */ l.jsx(
          te,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: p,
            onClick: () => e.showMore(),
            children: u("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(MT, { host: t, first: C })
    ] })
  ] });
}
function OT(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx($T, { ...e }));
}
function xm(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function DT(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = xm(e, n, o), s = (p) => {
    const m = e[p];
    return m.x >= t.x + t.width || m.x + m.width <= t.x;
  };
  let a = r;
  if (r) {
    let { first: p, last: m } = r;
    for (; p <= m && s(p); ) p += 1;
    for (; m > p && s(m); ) m -= 1;
    a = p <= m ? { first: p, last: m } : null;
  }
  const i = e.length - 1, c = e.findIndex((p) => p.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, f = xm(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function sw(e, t, n) {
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
function zT(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), i = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, c = [...e.pages].sort((f, p) => a(f) - a(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of c) {
    const { slot: p, shown: m } = f, h = i(p, n.visible);
    if (!h && !i(p, n.near)) continue;
    const v = ab(f, r), w = { pageId: f.pageId, scale: v, region: null, idle: !h && !e.moving }, x = m.current && m.scale !== null;
    if (e.moving) {
      m.scale === null && d[h ? 0 : 3].push(w);
      continue;
    }
    if (!h) {
      (!x || m.scale !== v) && d[3].push(w);
      continue;
    }
    if (x || d[0].push(w), e.regions && ib(v, r)) {
      const y = sw(f, p, t), S = y && cb(f, y, r, Math.round(e.margin * o));
      y && S && !m.sharp(S, y) && d[1].push({ pageId: f.pageId, scale: S.scale, region: S, idle: !1 });
    }
    x && m.scale !== v && d[m.scale < v ? 1 : 2].push(w);
  }
  return d.flat();
}
const FT = 2;
class _T {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= FT) break;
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
const Ea = [500, 1e3, 2e3, 4e3, 8e3], BT = 100;
class VT {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Ea[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= BT) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Ea.length ? null : n.at : 0;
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
const HT = 64 * 1024 * 1024;
class qT {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? HT, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const WT = 132, UT = 96;
function Ti(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function ta(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Ri(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class Mn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new _T({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Ti("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new qT();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new VT();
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
    ta(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Ri(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = Mn.key(t, i.pageId);
      if (s.add(c), i.pageId === o && i.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, i) !== d && this.retries.forget((f) => f === c);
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
    const r = DT(o, t.rect);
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
      d && !c.inView && this.retries.seen(Mn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = Mn.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= WT;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Ti("page-duplicate", "ph-copy", () => this.host.duplicate(o)), f = Ti("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, f);
    const p = t.index < s - 1 ? Ti("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let m = null;
    a || (m = document.createElement("button"), m.type = "button", m.className = "page-ghost", m.dataset.pageId = o, m.addEventListener("click", (v) => {
      v.stopPropagation(), this.host.show(o);
    }));
    const h = { pageId: o, name: i, actions: c, duplicate: d, addAfter: f, insert: p, ghost: m, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, h), this.position(h, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), Ri(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), ta(t.duplicate, this.host.text("duplicate", s)), ta(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (ta(t.insert, this.host.text("insert", s)), Ri(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (ta(t.ghost, this.host.text("show", s)), Ri(t.ghost, n.x, n.y, n.width, n.height));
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
    const { project: r } = t, s = [], a = new Map(t.pages.map((f) => [f.pageId, f]));
    for (const f of this.mounted.values()) {
      const p = a.get(f.pageId);
      if (!f.ghost || !p) continue;
      const m = Mn.key(r, f.pageId);
      this.showStored(f, m, n);
      const h = this.store.content(m), v = (w) => w !== null && w.content === h;
      s.push({
        pageId: f.pageId,
        width: p.width,
        height: p.height,
        slot: f.slot,
        shown: {
          scale: f.base?.scale ?? null,
          current: v(f.base),
          sharp: (w, x) => v(f.region) && Math.abs(f.region.scale - w.scale) <= w.scale * 1e-9 && db(f.region.region, x, p, 0.5 / w.scale)
        }
      }), f.region && !n.moving && !sw(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const i = zT({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: UT
    }), c = [], d = Date.now();
    for (const f of i) {
      const p = a.get(f.pageId), m = Mn.key(r, f.pageId), h = this.store.content(m);
      if (h === null) continue;
      const { region: v, scale: w } = f, x = [m, h, w, ...v ? [v.x, v.y, v.w, v.h] : []].join(`
`), y = this.retries.next(x);
      if (y !== null) {
        if (y > d) {
          this.lookAgain(y);
          continue;
        }
        c.push({
          key: x,
          idle: f.idle,
          run: async (S) => {
            let j;
            try {
              j = await this.host.fetch(r, p, w, v, S);
            } catch (E) {
              if (S.aborted) return;
              const M = this.retries.failed(x, m, Date.now(), this.host.refused(E));
              M !== null && this.lookAgain(M);
              return;
            }
            if (S.aborted) return;
            const C = this.store.answered(m, h, j.revision);
            j.revision !== null && C !== null && C !== this.store.content(m) && this.host.outdated(r), C !== null && (v ? await this.showRegion(f.pageId, m, C, v, j.blob, S) : this.store.put(m, C, w, j.blob) !== null && this.arrived(f.pageId, m));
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
    o?.ghost && this.viewNow && this.layoutNow && n === Mn.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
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
    const d = { image: c, content: a.content, scale: a.scale }, f = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(c), this.matchRegion(t);
    };
    if (!i || c.complete) {
      f();
      return;
    }
    c.decode().then(() => !0, () => !1).then((p) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (p ? f() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), f = this.mounted.get(t), p = this.layoutNow?.pages.find((m) => m.pageId === t);
    if (!d || a.aborted || !f?.ghost || !p || !this.store.usable(n, o)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${r.x / p.width * 100}%`, c.style.top = `${r.y / p.height * 100}%`, c.style.width = `${r.w / p.width * 100}%`, c.style.height = `${r.h / p.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(f), f.region = { image: c, content: o, scale: r.scale, region: r, url: i }, f.ghost.append(c), this.matchRegion(f);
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
const KT = {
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
}, GT = {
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
function YT({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = g.useState(() => {
    const c = sa(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = KT[e], i = a ? u(a) : e;
  return /* @__PURE__ */ l.jsx(
    ze,
    {
      value: r,
      onChange: (c) => {
        s(c), Ds(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(ze.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${GT[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let XT = 0;
function JT(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++XT}`, a = Be(
    s,
    o,
    /* @__PURE__ */ l.jsx(YT, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const ZT = ql().catch((e) => ({ error: e })), QT = gg().catch(() => null), eR = D0();
function np(e) {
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
let b = np(null);
function op(e) {
  return {
    state: np(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new wP(), gt = new bN();
TP(() => gt.writing);
const wr = /* @__PURE__ */ new Map(), go = [];
let ku = 0;
gt.onSettled = (e) => {
  e.superseded || Ns(), !e.ok && !e.superseded && ku++, go.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), go.length > 50 && go.shift(), cw();
};
function Cu(e, t) {
  q0(e, t);
}
let Eu = !1, Na = !1, aw = 0, iw = 0;
function lw() {
  Na = !0, iw = aw;
}
let Ii = null;
gt.onActiveChange = (e, t) => {
  e && !Eu && (Na = !1, t || (Ii = Vd() === "error" ? Hd() : null)), Eu = e, Ns(), !t && (e ? (Na || z0("info"), Cu("ph-circle-notch", "save.working")) : Vd() !== "error" && (Ii !== null && Hd() === Ii && ve(""), Ii = null, Cu("ph-check-circle", "save.allChangesSaved")));
};
function tR() {
  for (let e = go.length - 1; e >= 0; e--) {
    const t = go[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  cw();
}
const nR = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = go;
function cw() {
  if (!nR) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = go[go.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${gt.size}, records ${go.length}` : "no interactions yet";
}
const rp = "#3366cc";
function oR(e) {
  return typeof e == "string" ? e : null;
}
const dw = "#111111", uw = 2, rR = ["rect", "ellipse"];
function sR(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function jm(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Sm(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function aR(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let sn = null, sp = 0, Lt = null, ur = [], Dn = null, Pa = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function km(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const mt = cP(), fr = WP(Z("command-palette-root"));
let js = "", fw = null, Ln = null, Ss = "layers", Gr = null;
const iR = QP(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: js,
  history: Ln,
  dock: Ss
}, {
  setQuery(e) {
    js = e, Wt();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Wt(), vt(), it(), window.matchMedia("(max-width: 720px)").matches && cp()?.type !== "text" && Vn(!1);
  },
  toggleVisibility(e) {
    const t = b.document && De(Ne(b.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: e, visible: t.visible === !1 });
  },
  toggleLocked(e) {
    const t = b.document && De(Ne(b.document)).find((n) => n.layer.id === e)?.layer;
    t && be(t.locked ? "unlock layer" : "lock layer", { op: "setLocked", id: e, locked: !t.locked });
  },
  renameStarts(e) {
    eo("rename", [e]);
  },
  rename(e, t) {
    to(tn.get("rename") ?? null, () => {
      be("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    Gr = e && eo("drag", De(Ne(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Gr && jn.delete(Gr), Gr = null;
  },
  reorder(e, t, n) {
    const o = Gr;
    if (Gr = null, !o) return;
    jn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((p) => [p, o.seen.get(p) ?? ""])), checked: null }, s = n.at === "in" && n.parent === t, a = { op: "reorder", id: e, to: n }, i = (p) => {
      const m = De(Ne(p));
      return (h) => m.find(({ layer: v }) => v.id === h);
    }, c = (p) => {
      const m = i(p);
      let h = m(t);
      if (!h || !m(e)) return !0;
      for (; h && h.layer.id !== e; ) h = m(h.parent);
      return !!h;
    };
    let d = !1;
    const f = (p) => {
      if (c(p)) {
        if (d) return a;
        throw new ke("versionConflict", "edit not made", null);
      }
      const m = i(p), h = s ? t : m(t)?.parent ?? null, v = h === null ? null : m(h)?.layer, w = v ? v.type === "group" ? v.children ?? [] : [] : Ne(p), x = w.filter(({ id: S }) => S !== e), y = s ? x.length : x.findIndex(({ id: S }) => S === t) + 1;
      return w[y]?.id === e ? null : s ? a : { op: "reorder", id: e, to: h === null ? { at: "root", index: y } : { at: "in", parent: h, index: y } };
    };
    to(r, () => {
      d = b.document !== null && c(b.document), !(!xn.size && b.document && !f(b.document)) && be("reorder layer", f);
    });
  },
  presses: {
    down: (e) => ks.down(e),
    click: (e) => ks.click(e)
  },
  undo() {
    k.undo.click();
  },
  redo() {
    k.redo.click();
  },
  showDock(e) {
    nr(e);
  },
  contextMenu(e, t, n) {
    vt(), it(), Da(t, n);
  }
});
function pw() {
  return k.canvas.dataset.view !== "moving" && k.canvas.dataset.view !== "loading" && !b.drag && !Lt && !b.editingText && !k.overlay.querySelector(".selection-marquee");
}
vj(pw);
yj(() => gt.active);
const Qt = PT(Z("context-menu-root")), k = {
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
}, ks = X1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  WR,
  () => {
    Oc(), Wt();
  }
), Nl = Y1(Z("selection-tools-root"), k.stageViewport, qs, ks);
F0(
  k.statusChromeRoot,
  (e) => {
    jw(e);
  },
  (e) => {
    vg(ww, e), jg(null);
  }
);
_0(Z("agents-indicator-root"));
const tr = kP({
  openProject: (e) => {
    Ib(), Vl(e);
  },
  search: () => {
    He("search", async () => {
      await Gc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    pn(), He("open page set", () => fI(e), "read");
  },
  openChanged: (e) => {
    const t = k.projectMenu.parentElement, n = k.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), k.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && k.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
k.projectAdd.addEventListener("click", () => tr.setOpen());
k.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !k.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), tr.setOpen(!1), k.projectAdd.focus());
});
k.projectMenu.addEventListener("focusout", (e) => {
  if (!k.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || k.projectMenu.contains(t) || k.projectAdd.contains(t) || tr.setOpen(!1);
});
const lR = TN(), uo = UN(), hw = oP(), ap = qN({
  target() {
    if (uo.isOpen()) return null;
    const e = lt();
    return e && { target: e, page: Iw(e) };
  },
  apply: fp,
  waits(e) {
    St?.form.isConnected && St.keep();
    const t = de.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: k.canvas
});
function ei(e, t, n, o) {
  lR.request(e, t, n, o);
}
function ve(e, t = "info") {
  B0(e, t);
}
const Fo = { families: [], faces: [] };
let Ji = null;
const Ao = /* @__PURE__ */ new Map();
let Cm = "";
async function He(e, t, n = "write", o, r = !1) {
  await gt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: o,
    step: r,
    run: async () => {
      const s = lt();
      try {
        await t();
      } catch (a) {
        const i = a instanceof _a;
        throw s && Ue(s) && (i || a instanceof ke && a.code === "versionConflict") && await Rt().then(() => {
          i && (a.pageRead = !0);
        }, () => {
        }), a;
      }
    },
    onError: (s) => qt(e, s)
  });
}
function lt() {
  return b.project && b.document ? { project: b.project, document: b.document.id } : null;
}
function Ue(e) {
  return b.project === e.project && b.document?.id === e.document;
}
function at(e) {
  const t = tt.get(e.project);
  return t ? rj(t, e.document) : Qo(e.project) === e.document ? e.document : null;
}
function mw(e) {
  if (b.project !== e) throw new ke("editNotSent", "edit not sent", null);
}
function cR(e) {
  if (mw(e.project), b.document && Ue(e)) return b.document;
  throw new ke("editNotSentPage", "edit not sent", null);
}
function xr(e, t, n = lt(), o) {
  return n ? ai(e, Is(n, []), t, { done: o }) : Promise.resolve(!1);
}
const dR = {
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
function Bs(e) {
  const t = Tc(e);
  if (t) return t;
  const n = dR[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function gw(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function qt(e, t) {
  lw(), Cu("ph-warning-circle", "save.needsAttention"), ve(vw(t), "error");
}
class ip extends Error {
}
function vw(e) {
  return e instanceof ip ? e.message : e instanceof ke ? Bs(e) : e instanceof Np ? u("fonts.noneInstalled") : e instanceof Ju ? wl(e) : e instanceof _a ? gw(e) : u("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const So = PP({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: $r,
  refresh: () => Rt()
}), zn = new RT(), ga = new rw(k.canvasEmpty), Cs = yN({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: He,
  refresh: () => Rt(),
  fontsChanged: (e) => {
    W0(e.families.length);
    const t = JSON.stringify(e);
    Ji !== null && Ji !== t && (ga.invalidate(), mr.invalidate()), Ji = t, Fo.families = [...e.families], Fo.faces = [...e.faces], it();
  }
}, Z("fonts-mantine-mount")), uR = Cs.reload().catch(() => {
  Ji = "";
}), Yn = V1({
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
    await gt.outcome("review", async () => {
    }, { background: !0, reads: !0 });
  },
  show: LI
}), yw = jN({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      Rp() && (await G0(e, t, n, o, e), r = !0, await $x(e) && ve(u("projects.created", { id: e })));
    }), r;
  }
}), Nu = KE({ say: ve });
OT({
  root: k.canvasEmpty,
  model: zn,
  thumbnails: ga,
  host: {
    create: (e) => yw.open(e),
    open: Vl,
    duplicate: Ip,
    rename: Dx,
    remove: zx,
    export: (e) => {
      He("export project", async () => {
        await ui(e), de.active?.id === e && b.project === e && b.document && Yn.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => Nr(), "read");
    },
    agents: () => {
      Nu.open();
    },
    copyConfig: () => {
      Nu.copyConfig();
    }
  }
});
k.agents.addEventListener("click", () => {
  mt.isOpen() && mt.close();
}, { capture: !0 });
const bw = "assemblash-follow-v1";
function Ta() {
  return wg(bw) !== "off";
}
function fR(e = "settings-agents") {
  k.settingFollow.checked = Ta();
  const t = Go(), n = t === "pseudo" ? "en" : t;
  k.settingLanguage.value = n, mt.open(e, { follow: Ta(), language: n });
}
k.settings.addEventListener("click", () => fR());
k.settingLanguage.value = Go();
k.settingLanguage.addEventListener("change", () => {
  aS(k.settingLanguage.value);
});
nS(() => {
  Fr();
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
  const e = k.canvasImage.dataset.previewName;
  e && (k.canvasImage.alt = u("canvas.previewAlt", { name: e })), b.document && (k.version.textContent = le(Re(b.document)), nf(
    `${le(Math.round(b.document.canvas.width))} × ${le(Math.round(b.document.canvas.height))}`
  ), Ls());
});
k.settingFollow.addEventListener("change", () => {
  vg(bw, k.settingFollow.checked ? "on" : "off"), k.settingFollow.checked && ho(!0);
});
k.settingsFontsOpen.addEventListener("click", () => {
  mt.close(), He("fonts", () => Nr(!0), "read");
});
const ww = "assemblash-update-banner-v1";
async function xw() {
  let e;
  try {
    e = await pg();
  } catch {
    return;
  }
  lp(e);
}
function lp(e) {
  Gn.status(e), J0(e), k.settingUpdateCheck.checked = e.consent === "notify", Z0(e.consent === null);
  const t = wg(ww), n = e.newer && !!e.latest && t !== e.latest;
  jg(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function jw(e) {
  try {
    const t = await U0(e);
    lp(t), ve(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    qt(u("updates.saveChoiceFailed"), t), xw();
  }
}
k.settingUpdateCheck.addEventListener("change", () => {
  jw(k.settingUpdateCheck.checked ? "notify" : "off");
});
k.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && mt.close();
});
function Fn() {
  return Uo?.ids ?? b.selection;
}
function cp() {
  if (!b.document || Fn().length !== 1) return null;
  const e = Fn()[0];
  return De(Ne(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Ct() {
  if (!b.document) return [];
  const e = new Set(Fn());
  return De(Ne(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Es(e, t = !1) {
  const n = cl(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = De(Ne(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = cl(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function Tt(e) {
  return Es(e) === null;
}
function Pu() {
  if (!b.document || b.selection.length === 0) return !1;
  const e = De(Ne(b.document)), t = new Set(b.selection);
  return b.selection.every((n) => {
    const o = e.find((s) => s.layer.id === n);
    if (!o || !Tt(o.layer) || !vp(e, o.parent) || o.layer.transform.width <= 0 || o.layer.transform.height <= 0) return !1;
    let r = o.parent;
    for (; r; ) {
      if (t.has(r)) return !1;
      r = e.find((s) => s.layer.id === r)?.parent ?? null;
    }
    return !0;
  });
}
function pR(e, t) {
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
      i(), Da(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let Em = null, Tu;
const Sw = "assemblash-pan-hint-v1";
function hR() {
  try {
    return window.sessionStorage.getItem(Sw) !== null;
  } catch {
    return !1;
  }
}
function mR() {
  window.clearTimeout(Tu), k.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Sw, "panned");
  } catch {
  }
}
function gR() {
  !b.project || Em === b.project || hR() || (Em = b.project, k.canvasHints.hidden = !1, window.clearTimeout(Tu), Tu = window.setTimeout(() => {
    k.canvasHints.hidden = !0;
  }, 5e3));
}
let Zi = 0;
async function Rt(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++Zi, r = await Mc(n, e);
  if (o !== Zi || b.project !== n) return;
  const s = await (t ? qa : af)(n, r);
  o !== Zi || b.project !== n || yR(n, s);
}
const tt = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map();
bj({
  wrote(e, t) {
    en.get(e)?.wrote(t);
    const n = tt.get(e);
    n && (n.canUndo = !0), uo.close(e);
  },
  took: (e, t, n, o) => en.get(e)?.took(t, n, o),
  lostWrite: (e, t) => en.get(e)?.lostWrite(t),
  looksFor: (e) => en.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => en.get(e)?.lost(t, n)
});
const kw = new Q0();
let Ra = !1;
function Mi(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Mc(e, t = null) {
  const n = kw.start(e);
  let o;
  try {
    o = await Fd(e, !en.has(e));
  } catch (f) {
    throw n(!1), f;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = Mi(tt.get(e), r), a = Mi(tt.get(e), null);
  n(!0) && (tt.set(e, o), o?.allSteps && !en.has(e) && en.set(e, new ej(o, o.allSteps)), ef(e, o?.root ?? null), o && r && Ht.note(e, o.pages, r, !0));
  const i = tt.get(e) ?? null, c = t !== null && i?.pages.some((f) => f.pageId === t), d = tj(i, c ? t : Qo(e) ?? tf(e));
  return e === b.project && (r && Wa(e, at({ project: e, document: r })), Pl(), Ns(), r && !k.canvas.hidden && !Ot && Mi(i, r) !== s && Ls(), Mi(i, null) !== a && Yn.changed(e)), d;
}
function Vs(e, t = 0) {
  Mc(e).then((n) => {
    e !== b.project || !b.document || (n !== Qo(e) ? He("follow pages", () => Rt(), "background") : fi && vR(e, b.document.id));
  }).catch((n) => {
    t === 0 && qt("pages", n);
    const o = yr(n) ? void 0 : Ea[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && Vs(e, t + 1);
    }, o);
  });
}
let Nm = null;
function vR(e, t) {
  const n = tt.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Nm === o || (Nm = o, ho(!1, { project: e, documentId: t }));
}
function va() {
  Ht.doubt(), b.project && tt.get(b.project) && Vs(b.project);
}
function dp(e) {
  Yn.close(e), Ht.forget(e), tt.delete(e), en.delete(e), uo.close(e), kw.release(e), ef(e, null), Wa(e, null);
}
function yR(e, t) {
  b.document && b.document.id !== t.id && (wR(t.id), St?.keep(), b.drag && Oa(b.drag), b.drag = null, b.selection = [], un());
  const n = at({ project: e, document: t.id });
  Wa(e, n), tf(e) !== n && Jl(e, n), Or(t, !0), Pl();
}
const Qi = /* @__PURE__ */ new Set();
function Ns() {
  if (!b.project) return;
  const e = tt.get(b.project), t = document.activeElement, n = (r) => [...Qi].some((s) => s.project === b.project && s.direction === r), o = gt.editWaits(b.project);
  if (e ? (os(k.undo, e.canUndo || n("redo") || o), os(k.redo, e.canRedo || n("undo"))) : Ln && (os(k.undo, Ln.position !== 0 || o), os(k.redo, Ln.position < Ln.head)), t && (t === k.undo || t === k.redo) && t.disabled) {
    const r = k.undo.parentElement;
    r.tabIndex = -1, r.addEventListener("blur", () => r.removeAttribute("tabindex"), { once: !0 }), r.focus({ preventScroll: !0 });
  }
}
function os(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function bR(e, t) {
  const n = tt.get(e) ?? null;
  tt.set(t, n);
  const o = en.get(e);
  o && en.set(t, o), ef(t, n?.root ?? null), Wa(t, Qo(e)), Jl(t, tf(e));
}
function qo() {
  const e = b.project ? tt.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function jr() {
  return b.project ? Qo(b.project) ?? tt.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Pl() {
  const e = b.project ? tt.get(b.project) ?? null : null, t = b.project ? Qo(b.project) : null;
  oj({
    index: wj(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Ra,
    open: !!(b.project && b.document)
  });
}
function Ac() {
  const e = b.project ? tt.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function Cw(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = sf(Ac(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Ew(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function wR(e) {
  const t = jr();
  if (!b.document || !t || t === e || k.canvas.hidden) return;
  if (no(), ii(), b.zoom === null || !b.pan || !pr) {
    b.pan = null;
    return;
  }
  const n = sf(Ac(), t, pr, pr.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const Ht = new Mn(k.pageStack, {
  fetch: (e, t, n, o, r) => yg(
    vr(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => Vs(e),
  refused: yr,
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
    $r("show page", () => Lc(e), !1);
  },
  duplicate: (e) => {
    Ra || $w(e);
  },
  addAt: (e) => {
    Ra || Lw(e > 0 ? qo()[e - 1] ?? null : null);
  },
  regions: () => Ps,
  loading: () => ni.pendingKey !== null || co.pendingKey !== null
});
function Nw(e) {
  const t = b.document;
  if (!b.project || !t) {
    Ht.layout(null);
    return;
  }
  const n = Ac(), o = sf(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === tt.get(b.project)?.pages, s = Tr().bleed ? (mj(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Ht.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Hs(e = Ot !== null || Wo !== 0) {
  if (!b.document || k.canvas.hidden || !fo) return;
  const t = Ot, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: fo.left - Sr.x, y: fo.top - Sr.y, width: Mu.width, height: Mu.height };
  Pw.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Rl * n,
    width: o.width * n,
    height: o.height * n
  }), Ht.look({ rect: o, zoom: Rl * n, density: window.devicePixelRatio || 1, moving: e }), ko.viewChanged(), b.drag?.moved && Ms(b.drag);
}
const Pw = new V0(Z("rulers"), Z("page-marks"));
function Tw() {
  k.workspace.classList.toggle("show-rulers", Tr().rulers);
}
Tw();
dg(() => {
  Tw(), pr && Nw(pr), Hs(), Ia();
});
let Ru = null, cr = null;
const _o = document.createElement("div");
_o.id = "guide-readout";
_o.setAttribute("aria-hidden", "true");
_o.hidden = !0;
document.body.append(_o);
function up(e) {
  return cr && Ue(cr.target) ? { ...e.canvas, guides: cr.list } : e.canvas;
}
function Rw(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const ko = new LP({
  target: lt,
  isShown: (e) => Ue(e) && !k.canvas.hidden,
  page(e) {
    const t = k.canvas.getBoundingClientRect();
    if (!b.document || t.width === 0) return null;
    const { width: n, height: o } = b.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / o, size: o };
  },
  overRuler(e, t, n) {
    if (!Tr().rulers) return !1;
    const o = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < o.left + Jp : n < o.top + Jp;
  },
  capture(e, t) {
    try {
      t ? k.canvas.setPointerCapture(e) : k.canvas.hasPointerCapture(e) && k.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Ru = e, Ia();
  },
  commit(e, t) {
    const n = fp(e, t);
    n && qt("edit guides", n);
  },
  click(e) {
    const t = Rw(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Wt(), it(), vt());
  }
});
function fp(e, t) {
  if (b.document && Ue(t))
    try {
      const o = xj(e, up(b.document));
      cr = { target: t, list: o };
    } catch (o) {
      if (o instanceof Ju) return o;
      throw o;
    }
  const n = cr;
  return (e.kind === "add" || e.kind === "layout") && !Tr().guides && Yl("guides"), Ia(), be("edit guides", (o) => nj(e, o.canvas), void 0, t).finally(() => {
    cr === n && (cr = null, Ia());
  }), null;
}
function Iw({ project: e, document: t }) {
  return `${e}:${t}`;
}
function Ia() {
  k.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = lt();
  if (_o.hidden = !Ru, !e || !t) return iu(null);
  const n = up(e), o = Ba(n), r = Ru, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Pw.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (_o.textContent = r.position !== null ? u("guides.readout", { position: le(r.position) }) : u(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), _o.style.left = `${r.pointer.x + 14}px`, _o.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = Tr();
  if (a && i) {
    const c = k.overlay.querySelector(".handle-box");
    for (const d of s.filter((f) => Va(n, f))) {
      const f = document.createElement("div");
      f.className = `guide-grip guide-grip-${d.axis}`, f.dataset.position = String(d.position), f.style.setProperty("--at", Tg(n, d)), f.append(document.createElement("span")), f.addEventListener("pointerdown", (p) => ko.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        f.addEventListener(p, (m) => {
          if (!(m instanceof MouseEvent)) return;
          m.preventDefault(), m.stopPropagation();
          const { clientX: h, clientY: v } = m;
          Rw(h, v)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: h, clientY: v }));
        });
      k.overlay.insertBefore(f, c);
    }
  }
  iu({ page: Iw(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && ko.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function $r(e, t, n = !0, o = !1) {
  const r = b.project;
  r && await He(e, async () => {
    mw(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0, o === "step");
}
const Ma = /* @__PURE__ */ new Set();
function Mw(e, t, n) {
  for (const o of Ma)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function Aw() {
  return b.project ? { project: b.project, pages: qo() } : null;
}
let Bt = null, Tl = null;
function ti(e, t, n = Aw()) {
  if (n) {
    if (Ma.add(n), n.project !== b.project) return qt(e, new ke("editNotSent", "edit not sent", null));
    $r(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        Ra = !0, Pl();
        const s = n.pages, a = await K0(o, await r.change, s);
        Mw(o, s, a.pages), await Rt(r.show(a)), ve(r.message(a));
      } finally {
        Ma.delete(n), Ra = !1, Pl();
      }
    }, !0, !0);
  }
}
function Lw(e) {
  ti("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: Ow(n, n.pageIds[0]) })
  }));
}
function $w(e, t) {
  ti("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.duplicated", { index: Ow(n, n.pageIds[0]) })
  }), t);
}
async function Lc(e) {
  if (!b.project) return;
  await Rt(e, !0);
  const n = qo();
  ve(u("pages.shown", { index: n.indexOf(jr() ?? "") + 1, count: n.length }));
}
function Ow(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const vo = document.createElement("input");
vo.type = "file";
vo.multiple = !0;
vo.accept = "image/png,image/jpeg,image/webp,image/gif";
vo.hidden = !0;
document.body.append(vo);
vo.addEventListener("change", () => {
  const e = [...vo.files ?? []];
  vo.value = "";
  const t = Tl ?? Bt;
  if (Tl = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  ti("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Zu(s, at({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Fe("pages.imagesAdded", a.pageIds.length)
  }), o);
});
jj({
  previous: () => Tm(-1),
  next: () => Tm(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Lw(jr()),
  menuOpens: () => {
    Bt && (Bt !== Tl && Ma.delete(Bt.basis), Bt.content && jn.delete(Bt.content));
    const e = jr(), t = Aw(), n = zr(lt());
    Bt = e && t ? { page: e, basis: t, content: n } : null, t && Ma.add(t), n && jn.add(n);
  },
  duplicate: () => {
    Bt && $w(Bt.page, Bt.basis);
  },
  addImages: () => {
    Tl = Bt, Xt(vo);
  },
  moveUp: () => Pm(-1),
  moveDown: () => Pm(1),
  remove: () => {
    Bt && xR(Bt);
  }
});
function xR({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && jn.add(o), ti("remove page", (r, s) => {
    o && jn.delete(o);
    const a = r.indexOf(e), i = tt.get(s);
    if (!i || a < 0) throw new ke("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === jr() ? Hj(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new ke("versionConflict", "the page is not known", null);
    return { change: (async () => (await qj([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => u("pages.removed") };
  }, t);
}
function Pm(e) {
  if (!Bt) return;
  const { page: t, basis: n } = Bt;
  ti("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => u("pages.moved", { index: s + 1 }) };
  }, n);
}
function Tm(e) {
  $r("show page", async () => {
    const t = qo()[qo().indexOf(jr() ?? "") + e];
    t && await Lc(t);
  }, !1);
}
function Or(e, t = !1) {
  b.document && e.id !== b.document.id && (kr(), Fl?.());
  const n = rs !== null && Re(e) === rs.version && (rs.revision ?? dt(e)) === dt(e), o = document.activeElement, r = Aa.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Uw(e);
  if (!(s && n) && !r && b.selection.length && o instanceof HTMLElement && Sa(o, La())) {
    const m = Qe === o && $c(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || m });
  }
  n && Xw(rs.from, Dt(e)), e !== Rm && (Rm = e, Jn += 1, Ig());
  const a = b.document;
  b.document = e, yp(e), ko.pageChanged(), Gb(e);
  const i = a !== e && (!a || Re(a) !== Re(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && tt.get(b.project)?.pages.find((m) => m.pageId === e.id)?.revision === void 0 && Ht.store.note(Mn.key(b.project, e.id), { version: Re(e) }, i && a?.id === e.id), de.active && i && (de.active.record.thumbnailRevision++, En()), kg(b.project, e);
  const c = new Set(De(Ne(e)).map(({ layer: m }) => m.id));
  b.selection.every((m) => c.has(m)) || (b.selection = b.selection.filter((m) => c.has(m))), k.version.textContent = le(Re(e)), k.canvasEmpty.hidden = !0, k.canvas.hidden = !1, k.canvasControlsRoot.hidden = !1, _u && (_u = !1, Ks(!0, !1)), gR(), nf(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (Dn !== null || d && i) && Re(e) !== Dn && (un(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const f = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, p = f !== Au;
  Au = f, CR(e), Ls(), hp(), p ? Co() : mp(), Wt(), vt(), sx(), St?.form.isConnected && !b.selection.length && St.target.project === b.project && St.target.document === e.id ? St.follow(e) : it(s), Dw(t);
}
function Dw(e = !1) {
  !e && b.project && tt.get(b.project) && Vs(b.project), jR().catch((t) => qt("presets", t)), HR().catch((t) => qt("history", t));
}
let Iu = 0;
async function jR() {
  if (!b.project) return;
  const e = ++Iu, t = await lj(b.project);
  e === Iu && (b.presets = t);
}
const SR = 110, zw = 96, kR = 96;
let Ot = null, yo = 0, Wo = 0, Rl = 1, Sr = { x: 0, y: 0 }, pp = null, Mu = { width: 0, height: 0 }, pr = null, fo = null, Au = null;
function An() {
  k.canvas.dataset.view = Ot !== null || Wo !== 0 ? "moving" : ni.pendingKey !== null || co.pendingKey !== null ? "loading" : "settled";
}
function Fw() {
  An(), Ht.pump();
}
const ni = new sb({ onIdle: Fw }), co = new sb({ onIdle: Fw });
let na = 0, Il = null, Jn = 0, Rm = null, Ps = !1, Im = null, ca = null, bo = null, hr = null, el = null;
async function _w() {
  await Promise.all([ni.idle(), co.idle(), Ht.idle()]);
}
function CR(e) {
  if (!b.project) return;
  const t = Mn.key(b.project, e.id);
  if (el === t) return;
  const n = el !== null;
  if (el = t, !n) return;
  Ts(), Ml(null), bo = null;
  const o = Ht.held(b.project, e.id, Dr());
  o && (Ml(o.url), bo = { project: b.project, revision: Jn, scale: o.scale });
}
function Ml(e) {
  const t = k.canvasImage.src;
  e === null ? k.canvasImage.removeAttribute("src") : k.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Ht.store.owns(t) && URL.revokeObjectURL(t);
}
function hp(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Re(b.document), o = Jn, r = Dr(), s = Ac().length > 1 ? Mn.key(t, b.document.id) : null, a = s === null ? null : Ht.store.content(s);
  Il = r, na += 1;
  const i = na;
  ni.request(`${t}
${n}
${r}
${na}`, async (c) => {
    let d;
    try {
      d = await yg(vr(t, n, r, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || Cg(v)) return;
      e === 0 && qt("preview", v);
      const w = yr(v) ? void 0 : Ea[e];
      if (w === void 0) {
        na === i && !yr(v) && (Il = null);
        return;
      }
      window.setTimeout(() => {
        na === i && b.project === t && Jn === o && hp(e + 1);
      }, w);
      return;
    }
    const f = b.document;
    if (c.aborted || b.project !== t || !f || Jn !== o)
      return;
    const { blob: p, revision: m } = d, h = s !== null && a !== null ? Ht.store.answered(s, a, m) : null;
    Ml((s !== null && h !== null ? Ht.store.put(s, h, r, p) : null) ?? URL.createObjectURL(p)), bo = { project: t, revision: o, scale: r }, !b.drag && (Dn === null || n >= Dn) && un(), k.canvasImage.dataset.previewName = f.name ?? t, k.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), hr && !Vw() && Ts(), Hw(), tR();
  }), An();
}
function ER() {
  !b.document || Dr() === Il || hp();
}
function qs() {
  const e = window.getComputedStyle(k.stage), t = (n) => {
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
function oi(e = qs()) {
  if (!b.document) return 1;
  const t = Math.max(1, k.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, k.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function ri() {
  return b.zoom ?? oi();
}
function Dr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return ab(b.document.canvas, ri() * e);
}
function Bw() {
  return Rl * (window.devicePixelRatio || 1);
}
function Vw() {
  return !Ps || !b.document || k.canvas.hidden ? !1 : ib(Dr(), Bw());
}
function Ts() {
  const e = hr;
  hr = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Hw() {
  const e = hr;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Jn, n = bo !== null && bo.project === e.project && bo.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Mm() {
  Ps && (Ps = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Ts());
}
function mp() {
  if (!b.project || !b.document || k.canvas.hidden || !Vw()) {
    co.cancel();
    const f = b.document ? Dr() : 0;
    (!Ps || !b.document || k.canvas.hidden || bo !== null && bo.scale >= f) && Ts(), An();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Re(b.document), o = Jn, r = window.devicePixelRatio || 1, s = Bw(), a = lb(t, Sp(k.canvas), Cr()), i = a && cb(t, a, s, Math.round(kR * r));
  if (!a || !i) {
    co.cancel(), Ts(), An();
    return;
  }
  const c = hr;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && db(c.region, a, t, 0.5 / i.scale)) {
    co.cancel(), An();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Im) {
    co.cancel(), An();
    return;
  }
  co.request(d, async (f) => {
    let p;
    try {
      const y = await Gl(
        vr(e, n, i.scale, { region: i, encode: "fast" }),
        f
      ), S = sN(new Uint8Array(await y.slice(0, 24).arrayBuffer()));
      if (S && !Wh(S, i.pixels)) {
        Mm();
        return;
      }
      p = URL.createObjectURL(y);
    } catch (y) {
      if (f.aborted || Cg(y)) return;
      y instanceof ke && y.code === "previewTooLarge" ? Im = d : yr(y) ? qt("preview", y) : NR(d, y);
      return;
    }
    const m = document.createElement("img");
    m.id = "canvas-region", m.alt = "", m.draggable = !1, m.src = p;
    const h = await m.decode().then(() => !0, () => !1), v = f.aborted || b.project !== e || !b.document || Jn !== o, w = h && Wh({ width: m.naturalWidth, height: m.naturalHeight }, i.pixels);
    if (h && !w && Mm(), v || !w) {
      URL.revokeObjectURL(p);
      return;
    }
    m.style.left = `${i.x / t.width * 100}%`, m.style.top = `${i.y / t.height * 100}%`, m.style.width = `${i.w / t.width * 100}%`, m.style.height = `${i.h / t.height * 100}%`, m.dataset.version = String(n), m.dataset.scale = String(i.scale), m.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = hr;
    hr = { project: e, revision: o, region: i, url: p, image: m }, ca = null, Hw(), k.canvasImage.after(m), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), An();
}
function NR(e, t) {
  const n = { key: e, count: ca?.key === e ? ca.count + 1 : 1 };
  n.count === 1 && qt("preview", t);
  const o = Ea[n.count - 1];
  ca = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    ca === n && Wo === 0 && mp();
  }, o);
}
function PR() {
  b.document && lb(b.document.canvas, Sp(k.canvas), Cr()) && ER(), mp();
}
function Wt(e = !1) {
  iR.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: ks.held(),
    query: js,
    rename: fw,
    history: Ln,
    dock: Ss,
    thumbnails: TR()
  }, e);
}
let Am = null, Lm = null;
function TR() {
  return b.project !== Am && (Am = b.project, Sj(b.project)), !b.project || !b.document || (b.document !== Lm && (Lm = b.document, Ig()), De(Ne(b.document)).length > kj) ? null : {
    project: b.project,
    version: Re(b.document),
    canvas: { width: b.document.canvas.width, height: b.document.canvas.height }
  };
}
function gp(e, t) {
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
function vp(e, t) {
  let n = t;
  for (; n; ) {
    const o = e.find((r) => r.layer.id === n);
    if (!o || o.layer.transform.flipHorizontal || o.layer.transform.flipVertical) return null;
    n = o.parent;
  }
  return gp(e, t);
}
function vt() {
  Nl.reposition();
  for (const c of [...k.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ia(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = De(Ne(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const f = vp(n, d);
    return f ? [{
      layer: c,
      x: c.transform.x + f.x,
      y: c.transform.y + f.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (f) => {
      f.shiftKey || f.ctrlKey || f.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((p) => p !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Wt(), it(), vt();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), Er(c.layer.id);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Wt(), it(), vt(), Da(f.clientX, f.clientY);
    }), pR(d), k.overlay.append(d);
  }
  const r = o.filter(({ layer: c }) => b.selection.includes(c.id));
  if (r.length === 0) return;
  wp(r.map(({ layer: c }) => c.id));
  const s = r.length === 1 ? {
    x: r[0].x,
    y: r[0].y,
    width: r[0].width,
    height: r[0].height
  } : Rc(r.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", r.length === 1 && (a.style.transform = `rotate(${r[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = b.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), Da(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => Tt(c))) {
    a.addEventListener("pointerdown", (d) => Ad(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      f && Er(f.id);
    }), Pu() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of Pu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Ad(p, r, "resize", d);
      }), a.append(f);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Ad(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => Es(c)).filter(Boolean).join("; ");
  k.overlay.append(a);
}
k.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== k.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let St = null;
const tl = /* @__PURE__ */ new Map();
function $m(e) {
  return Fb(e.canvas, [...tl].filter(([, t]) => t === e.id).map(([t]) => t));
}
let Ai = null;
const RR = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Li = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function IR(e) {
  const t = lt();
  if (!b.document || !t) return;
  let n = $m(b.document), o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = mP(r?.get(t.document), n);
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
    ...Zr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Li[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Li[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${In.map((D) => `<div class="field" id="canvas-${P}-${D}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = u(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let D = P();
    return Ee.push(() => D()), () => hl(() => {
      D(), D = P();
    });
  }, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let p = null, m = null;
  const h = (P, D) => {
    P.disabled = !D, D ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, v = (P) => P === "width" ? u("canvas.widthPx") : P === "height" ? u("canvas.heightPx") : u(`canvas.side.${P.split(".")[1]}`);
  for (const P of jl) {
    const D = `canvas-${P.replace(".", "-")}`;
    Ee.push(Zt(i(`${D}-mount`), {
      id: D,
      label: () => v(P),
      value: ws(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const L = H;
        d.set(P, L), f.set(L, P), O();
      },
      onCommit: () => {
      }
    }));
  }
  const w = { margins: Ni(s, n, "margins"), bleed: Ni(s, n, "bleed") }, x = {}, y = Object.fromEntries(Zr.map((P) => [P, c(() => ma(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: w[P],
    onChange(D) {
      if (w[P] = D, !D || Ni(s, n, P)) return;
      const H = In.filter((W) => !s.texts[`${P}.${W}`]?.bad), L = [x[P], ...H].find((W) => W && H.includes(W));
      if (!L) return;
      const V = ws(s, n, `${P}.${L}`);
      for (const W of In) S(`${P}.${W}`, V);
      q();
    }
  }))]));
  for (const P of Zr)
    Ee.push(kt(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => u(Li[P].clear),
      variant: "subtle",
      onClick() {
        for (const D of In) S(`${P}.${D}`, "");
        q();
      }
    }));
  function S(P, D) {
    const H = d.get(P);
    H && (H.value = D), om(s, n, P, D, !1);
  }
  let j = "#ffffff", C = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", C = s.background?.transparent ?? n.background == null;
  };
  E();
  const M = c(() => Qb(i("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, O();
    },
    onCommit(P) {
      j = P, C && (C = !1, A()), gu(s, n, j, C), O();
    }
  })), A = c(() => ma(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: C,
    onChange(P) {
      C = P, P && s.badColor !== void 0 && (delete s.badColor, M()), gu(s, n, j, C), O();
    }
  }));
  let R = n.backgroundImage ?? null;
  const $ = c(() => gT(i("canvas-background-image-mount"), {
    assets: o,
    value: R,
    onChange(P) {
      R = P, be(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const D = R?.fit ?? "fill";
      xr("upload canvas background image", async (H, L) => {
        const { asset: V, revision: W } = await Px(H, L, P);
        return Rr(H.project, at(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: D } }, Re(L), !1, W);
      }, t);
    }
  })), T = bT(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, O();
  });
  Ee.push(T.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Ai?.document === t.document && (_.textContent = Ai.message, _.hidden = !1), Ai = null, Ee.push(kt(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      m = P, O();
    },
    onClick: () => {
    }
  })), Ee.push(kt(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      p = P, O();
    },
    onClick: () => {
    }
  }));
  function O() {
    if (!p || !m || d.size < jl.length) return;
    for (const [H, L] of d) {
      const V = uP(s, n, H);
      L.setCustomValidity(V ? u(RR[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), B.disabled = !Sl(s), T.setState(s.anchor ?? "top-left", !Sl(s));
    const P = fP(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? u("canvas.transparentBackground") : typeof V == "string" ? V : u("paint.gradient");
        return `${u("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${u(Li[H.split(".")[0]].label)} ` : ""}${v(H)}: ${bs(n, H) || "–"}`;
    }), D = P.length ? u("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== D && (z.textContent = D), z.hidden = !D, h(p, !kd(s)), h(m, !kd(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", O();
  }
  const F = (P) => {
    const D = P.target, H = D instanceof HTMLInputElement ? f.get(D) : void 0;
    if (H && D instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && om(s, n, H, D.value, D.validity.badInput);
      const L = Zr.find((V) => H.startsWith(`${V}.`));
      if (L && P.type === "input" && (x[L] = H.split(".")[1]), L && w[L] && P.type === "input" && !D.validity.badInput)
        for (const V of In) `${L}.${V}` !== H && S(`${L}.${V}`, D.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const D = s.badColor !== void 0;
    s = mu(), _.hidden = !0, D && M(), b.document?.id === t.document && N(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), O(), !p || p.disabled || !a.reportValidity()) return;
    const D = pP(s, n);
    if (D) {
      _.textContent = u(
        D.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(D.total), size: le(D.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = mu(), tl.set(H, t.document), n = Fb(n, [H]), q(), I(), be("update canvas", (V) => Zf(H, V.canvas), (V) => {
      tl.delete(H);
      const Q = Ue(t) && St?.target.document === t.document;
      Q && St.keep(), r?.set(t.document, hP(H, r.get(t.document))), Q && (L && V instanceof ke && yr(V) && (Ai = { document: t.document, message: Bs(V) }), St = null, it());
    }, t).finally(() => {
      tl.delete(H) && b.document?.id === t.document && St?.form.isConnected && St.target.document === t.document && St.follow(b.document);
    });
  });
  function I() {
    kd(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function N(P) {
    const D = { color: j, transparent: C }, H = n;
    n = $m(P), zb(s, n);
    for (const [V, W] of d) {
      const Q = bs(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of Zr) {
      const W = Ni(s, n, V), Q = In.some((ee) => s.texts[`${V}.${ee}`]);
      W === w[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (w[V] = W, y[V]());
    }
    E(), !Rd(D.color, j) && !a.querySelector("[data-unapplied-paint]") && M(), D.transparent !== C && A();
    const L = n.backgroundImage ?? null;
    (!Rd(L, R) || !Rd(o, P.assets ?? [])) && (R = L, o = P.assets ?? [], $()), O();
  }
  St = { target: t, form: a, follow: N, keep: I }, O(), e.append(a);
}
function us(e, t) {
  const n = JT(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Ww.push(n.destroy), n.body;
}
const qw = [], Ee = [], Ww = [];
let Bo = 0;
function Td(e, t, n, o, r, s, a, i, c = !1) {
  Ee.push(Qb(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function Rd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Om(e, t) {
  const n = mN({ store: () => Fo }, (o) => {
    be("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return qw.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Dm = "";
function MR(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Dm && e.length === 1 && e[0]?.type === "text" && (nr("properties"), window.matchMedia("(max-width: 720px)").matches && !Uc() && Vn(!0)), Dm = t;
}
let Al = !1;
const Aa = eP(
  (e) => e instanceof Element && [k.inspector, k.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = zr(lt());
    return e && b.document ? { basis: e, doc: Dt(b.document) } : null;
  },
  () => {
    Al && (Al = !1, it());
  }
);
function AR(e, t) {
  const n = Aa.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return zr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && Ue(e) ? Zo(Dt(b.document)) : /* @__PURE__ */ new Map(), s = Zo(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [f, p] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!f || !p))
      for (const [m, h] of Object.entries(d))
        h !== null && typeof h == "object" && JSON.stringify(f[m]) !== JSON.stringify(p[m]) && (o.broken = !0);
  }
  return o;
}
function Zo(e) {
  return new Map(De(Ne(e)).map(({ layer: t }) => [t.id, t]));
}
let Ll = "", $l = null;
const Ol = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, LR = "[data-inspector-field], [data-paint-solid]", $c = (e) => e instanceof HTMLElement && e.matches(LR) && !e.closest("form, .slot-row"), La = () => [k.inspector, k.advancedInspector, k.positionFields], $R = new KN(La);
function Uw(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || Ll !== Ol(e)) return null;
  const n = Sa(t, La());
  if (!n || n === t && !t.matches(lu)) return null;
  const o = Qe === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = tm(n, La()), c = n === t ? null : Qh(n), d = c && tm(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const f = i(), p = d && f ? Qh(f) : null;
      return d ? p && d(p) : f;
    }
  };
}
const OR = ["text", "search", "url", "tel", "password", "textarea"];
function Kw(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const f = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(f)) {
      (!f || f === document.body || f.matches("[data-paint-trigger]")) && requestAnimationFrame(() => Kw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !OR.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function it(e = Uw()) {
  $l = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      $l = t, Oc(), k.positionFields.contains(t) || li(Ct());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && hm(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && mm(e.home.dataset.paintTrigger ?? null), DR(), hm(null), mm(null), !e || Ll !== Ol()) return;
  Kw(e);
  const o = () => {
    for (const [r, s] of n) r.scrollTop !== s && (r.scrollTop = s);
  };
  o(), requestAnimationFrame(o);
}
document.addEventListener("focusout", (e) => {
  e.target === $l && window.setTimeout(() => {
    $l && it();
  }, 0);
});
function DR() {
  const e = Aa.held();
  if (e && Ue(e.basis.target)) {
    Al = !0, Oc(), li(Ct());
    return;
  }
  Aa.drop(), Al = !1, hl(zR);
}
function zR() {
  Ll !== Ol() && oT(), Ll = Ol(), St?.keep(), St = null;
  for (const T of qw.splice(0)) T.destroy();
  for (const T of Ee.splice(0)) T();
  for (const T of Ww.splice(0)) T();
  su(k.inspector), su(k.advancedInspector), k.inspector.replaceChildren(), k.advancedInspector.replaceChildren();
  let e = k.advancedInspector;
  const t = (T) => (e = us(k.advancedInspector, T), e), n = Ct(), o = n.length === 1 ? n[0] ?? null : null;
  MR(n);
  const r = n.map((T) => T.id).join(",");
  if (r !== Cm && (Ao.clear(), Cm = r), li(n), k.inspector.hidden = n.length === 0, Oc(), n.length === 0) {
    const T = document.createElement("p");
    if (T.className = "empty-panel-copy", T.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", T.textContent = u(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(T), b.document) {
      const B = us(k.advancedInspector, "Canvas");
      IR(B);
      const z = lt();
      z && Ee.push(LN(us(k.advancedInspector, "Guides"), (_) => {
        const O = fp(_, z);
        return O && wl(O);
      }, (_) => ve(_, "error"), ap.open));
    }
    return;
  }
  const s = n.some((T) => !Tt(T));
  let a = 0;
  const i = (T, B, z, _ = s, O = "toolbar-action", q, F = !1) => {
    const I = document.createElement("span");
    return I.className = "inspector-button-host", I.style.display = "contents", Ee.push(kt(I, {
      id: `inspector-action-${++a}`,
      label: () => u(T),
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
    const T = document.createElement("label");
    T.className = "toolbar-field toolbar-font", T.append(km("editor.fontFamily")), T.firstElementChild?.classList.add("sr-only");
    const B = Om(o, s);
    T.append(B.root), k.inspector.append(T);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(Zt(z, {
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
    })), k.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Td(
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
    ), k.inspector.append(_);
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
      }, s, "icon-button toolbar-icon", (P) => {
        const D = (o.align ?? "left") === q;
        P.dataset.textAlign = q, P.classList.toggle("selected", D), P.setAttribute("aria-pressed", String(D));
      }, !0);
      k.inspector.append(N);
    }
    const O = document.createElement("span");
    O.className = "toolbar-divider", k.inspector.append(O);
  } else {
    const T = document.createElement("span");
    T.className = "selection-label", n.length === 1 ? T.textContent = o?.type ?? u("editor.layerGeneric") : (T.dataset.i18nCount = "editor.layerCount", T.dataset.count = String(n.length), T.textContent = Fe("editor.layerCount", n.length)), k.inspector.append(T);
  }
  const c = n.map((T) => T.id);
  if (k.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      be("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      be("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => Eo(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const T = i("layers.groupButton", "ph-stack", () => {
      be("group", { op: "group", ids: c });
    });
    T.toggleAttribute("data-once", !0), k.inspector.append(T);
  }
  if (k.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Sn("duplicate", c.map((T) => ({ op: "duplicate", id: T })));
  })), !o) {
    const T = document.createElement("p");
    T.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    T.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", T.textContent = z ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(T);
    return;
  }
  const d = Es(o);
  if (d) {
    const T = document.createElement("p");
    T.className = "guarded-note", T.textContent = d, e.append(T);
  }
  const f = (T, B, z, _ = "number", O, q, F = !1) => {
    const I = document.createElement("div");
    I.className = "field", Ee.push(Zt(I, {
      id: q ?? `field-${T.replaceAll(".", "-")}`,
      label: () => u(T),
      value: B,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: O,
      scrub: T === "properties.fontSize" ? { min: 1 } : T === "properties.cornerRadius" || T === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const P = z(N);
        P && be(`change ${u(T)}`, P);
      }
    })), e.append(I);
  }, p = (T, B, z, _, O, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(Zt(F, {
      id: B,
      label: () => u(T),
      value: z,
      className: B,
      disabled: d !== null || q,
      options: _,
      onCommit: O
    })), e.append(F);
  }, m = (T, B, z, _, O) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Td(
      q,
      B,
      u(T),
      z,
      d !== null,
      (F) => {
        const I = _(F);
        I && be(`change ${u(T)}`, I);
      },
      B,
      O ? {
        label: u("canvas.none"),
        className: O.className,
        title: u("canvas.removeColor", { label: u(T).toLowerCase() }),
        disabled: O.disabled,
        onClear: O.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const T = document.createElement("span");
    T.style.display = "contents", Ee.push(kt(T, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Er(o.id)
    })), e.append(T);
    const B = Fo.families.includes(o.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = o.fontFamily;
    const O = document.createElement("span");
    if (O.className = "current-font-face", O.textContent = `${o.fontWeight ?? 400} · ${o.fontStyle ?? "normal"} · ${o.fontSize} px`, z.append(_, O), B) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const V = Fo.faces.find(
        (W) => W.family === o.fontFamily && W.weight === (o.fontWeight ?? 400) && W.style === (o.fontStyle ?? "normal")
      );
      if (V)
        fb(L, V);
      else {
        const W = document.createElement("span");
        W.className = "font-specimen-status", W.textContent = u("fonts.previewUnavailable"), L.append(W);
      }
      z.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = u("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(kt(V, {
        id: "install-fonts",
        label: () => u("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => Nr(!0), "read");
        }
      })), z.append(L, V);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(km("properties.font"));
    const F = Om(o, d !== null);
    q.append(F.root), e.append(q), f("properties.fontSize", String(o.fontSize), (L) => ({ op: "update", id: o.id, fontSize: Number(L) })), f("properties.lineHeight", String(o.lineHeight ?? 1.2), (L) => ({ op: "update", id: o.id, lineHeight: Number(L) })), f("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (L) => ({ op: "update", id: o.id, paragraphSpacing: Number(L) }));
    const I = pb(o.fontFamily, Fo.faces);
    if (I.length) {
      const L = o.fontWeight ?? 400, V = o.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...I.filter((Q) => Q.style === V).map((Q) => Q.weight),
        L
      ])].sort((Q, ee) => Q - ee);
      p(
        "properties.weight",
        "font-weight",
        String(L),
        W.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          be("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      f("properties.weight", String(o.fontWeight ?? 400), (L) => ({ op: "update", id: o.id, fontWeight: Number(L) }));
    f("properties.letterSpacing", String(o.letterSpacing ?? 0), (L) => ({ op: "update", id: o.id, letterSpacing: Number(L) }));
    const N = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, D = I.filter((L) => L.weight === P).map((L) => L.style === "oblique" ? "italic" : L.style), H = I.length ? [.../* @__PURE__ */ new Set([...D, N])] : [N];
    if (p(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        be("change font style", { op: "update", id: o.id, fontStyle: L });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        be("change vertical align", { op: "update", id: o.id, verticalAlign: L });
      }
    ), m(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (L) => ({ op: "update", id: o.id, color: L })
    ), m(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (L) => Lo(`change ${u("properties.strokeColour")}`, o.id, (V) => ({ stroke: { width: 1, ...Yr(V), color: L } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        be("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(o.stroke?.width ?? 1), (L) => Lo(`change ${u("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: "#000000", ...Yr(V), width: Number(L) } }))), b.project && b.document) {
      const L = Md(b.project, b.document, o), V = document.createElement("div");
      e.append(V), Ee.push(pT(V, {
        capture: L,
        layer: o,
        drafts: wr,
        disabled: d !== null,
        now: () => b.document?.id === L.document ? Md(L.project, b.document, o) : L,
        fonts: { store: () => Fo },
        submit: XR,
        reload: async () => {
          const W = await gt.outcome("reload runs", async () => {
            if (b.project !== L.project || b.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const Q = await qa(L.project, at(L));
            if (b.project !== L.project || b.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ee = De(Ne(Q)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(u("runs.notSent"));
            wr.set(Ic(L), tw(Md(L.project, Q, ee))), Or(Q);
          }, { reads: !0 });
          return W.status === "refused" ? String(W.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const h = document.createElement("div");
  h.className = "property-grid";
  const v = (T, B, z) => {
    const _ = `transform-${T.split(".").at(-1)}`, O = document.createElement("div");
    O.className = "field", Ee.push(Zt(O, {
      id: _,
      label: () => u(T),
      value: B,
      type: "number",
      scrub: T === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : T === "properties.width" || T === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && be(`change ${u(T)}`, F);
      }
    })), h.append(O);
  }, w = o.transform;
  if (v("properties.x", String(w.x), (T) => zm(o, { x: Number(T) })), v("properties.y", String(w.y), (T) => zm(o, { y: Number(T) })), v("properties.width", String(w.width), (T) => Fm(o, { width: Number(T) })), v("properties.height", String(w.height), (T) => Fm(o, { height: Number(T) })), v("properties.rotation", String(w.rotation ?? 0), (T) => ({ op: "rotate", id: o.id, degrees: Number(T) })), v("properties.opacity", String(o.opacity ?? 1), (T) => ({ op: "update", id: o.id, opacity: Number(T) })), e.append(h), (o.type === "image" || o.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    Cj.map((T) => ({ value: T, label: T })),
    (T) => {
      be("change fit", { op: "update", id: o.id, fit: T });
    }
  ), o.type === "image")) {
    const T = Sm(o), B = aR(o), z = B?.width ?? null, _ = B?.height ?? null, O = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = O ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = u(F), e.append(q);
    const I = T ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (L, V, W, Q) => {
      f(L, String(W), (ee) => Q(Number(ee)), "number", void 0, V, !O);
    }, P = (L) => (V) => {
      !Number.isFinite(V) || (L === "width" || L === "height") && V <= 0 || be(`change ${u("canvas.cropX")}`, (W) => {
        const Q = Zo(W).get(o.id);
        if (Q?.type !== "image") return null;
        const ee = { ...I, ...Sm(Q) ?? {}, [L]: V };
        return ee.width > 0 && ee.height > 0 ? { op: "update", id: o.id, crop: ee } : null;
      });
    };
    N("canvas.cropX", "crop-x", I.x, P("x")), N("canvas.cropY", "crop-y", I.y, P("y")), N("canvas.cropWidth", "crop-width", I.width, P("width")), N("canvas.cropHeight", "crop-height", I.height, P("height"));
    const D = document.createElement("div");
    D.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(kt(H, {
      id: "clear-image-crop",
      label: () => u("canvas.clearCrop"),
      title: () => u("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || T === null,
      onClick: () => {
        be("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), D.append(H), e.append(D);
  }
  const x = aj(o);
  if (x) {
    e = t("Generated");
    const T = document.createElement("p");
    if (T.className = "hint", T.dataset.i18n = "generated.inspectorHint", T.textContent = u("generated.inspectorHint"), e.append(T), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        fg.map((O) => ({ value: O, label: u(Ab[O]) })),
        (O) => {
          O !== _ && xr(
            "change chart type",
            (q, F) => Qp(
              q.project,
              at(q),
              o.id,
              { chartType: O },
              Re(F),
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
    z.style.display = "contents", Ee.push(kt(z, {
      id: "generated-layer-replace-spec",
      label: () => u("generated.replaceSpec"),
      title: () => u("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = lt(), O = eo("dialog", [o.id]);
        !_ || !O || hw.replace(x.kind, x.spec, (q) => "spec" in q ? Tx(
          "replace generated spec",
          _,
          O,
          (F, I) => Qp(
            F.project,
            at(F),
            o.id,
            { spec: q.spec },
            Re(I),
            dt(I)
          ),
          (F) => ve(u("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const T = Qu(o), B = o.stroke?.color ?? dw, z = o.stroke?.width ?? uw, _ = (L, V, W, Q, ee, ue) => {
      const pe = document.createElement("div");
      pe.className = "field shape-field";
      const Le = document.createElement("span");
      Le.dataset.i18n = L, Le.textContent = u(L);
      const se = document.createElement("span");
      se.className = "shape-paint", Td(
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
      o.fill ?? rp,
      !!o.fill,
      (L) => ({ op: "update", id: o.id, fill: L }),
      () => ({ op: "update", id: o.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!o.stroke,
      (L) => Lo(`change ${u("properties.stroke")}`, o.id, (V) => ({ stroke: { width: z, ...Yr(V), color: L } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(z),
      (L) => Lo(`change ${u("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: B, ...Yr(V), width: Number(L) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), T === "rect" && f(
      "properties.cornerRadius",
      String(ij(o)),
      (L) => ({ op: "update", id: o.id, cornerRadius: Number(L) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const O = (L, V) => {
      const W = Ao.get(V);
      if (!W) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${V}-note`, Q.textContent = W, L.append(Q);
    }, q = (L) => (V) => {
      Ao.set(
        L,
        V instanceof ke ? Bs(V) : String(V)
      ), it();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const I = o.shape, N = T === "path" && typeof I.d == "string" ? I.d : "";
    Ee.push(Zt(F, {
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
        V && (Ao.delete("path-d"), be("set path data", {
          op: "update",
          id: o.id,
          shape: { kind: "path", d: V }
        }, q("path-d")));
      }
    })), O(F, "path-d"), e.append(F);
    const P = document.createElement("div");
    P.className = "field shape-field shape-dash-row";
    const D = (o.stroke?.dashArray ?? []).join(", ");
    Ee.push(Zt(P, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: D,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const V = L.trim();
        Ao.delete("dash");
        const W = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (W.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          Ao.set("dash", u("canvas.dashPositiveError")), it();
          return;
        }
        if (W.length > Zp) {
          Ao.set("dash", u("canvas.dashMaxError", { count: Zp })), it();
          return;
        }
        Lo("change dash pattern", o.id, (Q) => ({
          stroke: { color: B, width: z, ...Yr(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), O(P, "dash"), e.append(P);
    const H = (L, V, W, Q) => {
      const ee = o.stroke?.[W], ue = typeof ee == "string" ? ee : null, pe = ue && !Q.includes(ue) ? [...Q, ue] : [...Q];
      p(L, V, ue ?? Q[0] ?? "", pe.map((Le) => ({ value: Le, label: Le })), (Le) => {
        Lo(`change ${u(L).toLowerCase()}`, o.id, (se) => ({
          stroke: { color: B, width: z, ...Yr(se), [W]: Le }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), T === "line") {
      const L = (V, W, Q) => {
        const ee = I[Q], ue = typeof ee == "string" && ee !== "none" && !["arrow", "circle"].includes(ee) ? ["none", "arrow", "circle", ee] : ["none", "arrow", "circle"];
        p(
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
  const y = sR(o), S = [...rR];
  y && !S.includes(y) && S.push(y), p("properties.clip", "clip-shape", y ?? "none", ["none", ...S].map((T) => ({ value: T, label: T })), (T) => {
    if (T === (y ?? "none")) return;
    const B = T === "none" ? null : T === "rect" ? { shape: "rect", cornerRadius: jm(o) } : { shape: T };
    be("change clip", { op: "update", id: o.id, clip: B });
  }), y === "rect" && f(
    "properties.clipRadius",
    String(jm(o)),
    (T) => ({
      op: "update",
      id: o.id,
      clip: { shape: "rect", cornerRadius: Number(T) }
    }),
    "number",
    void 0,
    "clip-radius"
  );
  const j = document.createElement("div");
  j.className = "property-flags";
  const C = (T, B, z, _) => {
    const O = document.createElement("div");
    O.className = "field checkbox", Ee.push(ma(O, {
      id: B,
      label: () => u(T),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        be(u(T).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), j.append(O);
  };
  C("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), C("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const E = o.blendMode ?? "normal", M = (T) => {
    be("change blend mode", { op: "update", id: o.id, blendMode: T });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    E,
    mg.map((T) => ({ value: T, label: () => u(`blend.${T}`) })),
    M
  ), Ee.push(nw(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: M
  })), FR(k.advancedInspector, o, d !== null), _R(k.advancedInspector, o, d !== null), BR(k.advancedInspector, o);
  const A = document.createElement("div");
  A.className = "property-flags";
  const R = document.createElement("div");
  R.className = "field checkbox", Ee.push(ma(R, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (T) => {
      be("show/hide", { op: "setVisible", id: o.id, visible: T });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(ma($, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Es(o, !0) !== null,
    onChange: (T) => {
      be(T ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: T });
    }
  })), A.append(R, $), e.append(A);
}
function Id(e) {
  const t = fa.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Yr(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function Lo(e, t, n, o) {
  be(e, (r) => {
    const s = Zo(r).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, o);
}
function FR(e, t, n) {
  const o = t.effects ?? [], r = us(e, "Effects"), s = (p) => {
    Lo("effects", t.id, (m) => {
      const h = m.effects ?? [];
      if (h.map(({ type: v }) => v).join() !== o.map(({ type: v }) => v).join()) throw new ke("versionConflict", "edit not made", null);
      return { effects: p(h) };
    });
  };
  for (const [p, m] of o.entries()) {
    const h = document.createElement("div");
    h.className = "effect-row", h.dataset.effect = m.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = Id(m.type), fa.some((j) => j === m.type) && (v.dataset.i18n = `effects.${m.type}`), h.append(v);
    const w = pj(m);
    w.length > 1 && h.classList.add("multi");
    const x = (j) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const E = `effect-${t.id}-${p}-${j.name}`;
      return Ee.push(Zt(C, {
        id: E,
        label: () => `${Id(m.type)} ${j.name === "degrees" ? u("effects.degrees") : m.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (M) => {
          M.dataset.field = j.name;
        },
        onCommit: (M) => {
          const A = j.kind === "color" ? M.trim() : Number(M);
          typeof A == "number" && !Number.isFinite(A) || s((R) => R.map(($, T) => T === p ? { ...$, [j.name]: A } : $));
        }
      })), C;
    };
    if (w.length === 1 && w[0])
      h.append(x(w[0]));
    else if (w.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const C of w) {
        const E = document.createElement("label");
        E.className = "effect-field";
        const M = document.createElement("span");
        M.textContent = C.name, E.append(M, x(C)), j.append(E);
      }
      h.append(j);
    }
    const y = (j) => {
      s((C) => {
        const E = [...C], M = E[p], A = E[j];
        return !M || !A || (E[p] = A, E[j] = M), E;
      });
    }, S = (j, C, E, M, A) => {
      const R = document.createElement("span");
      return R.style.display = "contents", Ee.push(kt(R, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: C,
        title: C,
        icon: E,
        disabled: M,
        onClick: A
      })), R;
    };
    h.append(
      S("small effect-up", u("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || p === 0, () => y(p - 1)),
      S("small effect-down", u("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || p === o.length - 1, () => y(p + 1)),
      S("small effect-remove", u("effects.remove"), "ph-trash", n, () => s((j) => j.filter((C, E) => E !== p)))
    ), r.append(h);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => Lo("effects", t.id, (m) => ({ effects: [...m.effects ?? [], hj(p)] }));
  let c = fa[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Zt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: fa.map((p) => ({ value: p, label: () => Id(p) })),
    onCommit: (p) => {
      c = p;
    }
  }));
  const f = document.createElement("span");
  f.style.display = "contents", Ee.push(kt(f, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => u("effects.add"),
    disabled: n,
    onClick: () => {
      const p = k.advancedInspector.querySelector(".effect-chooser");
      p && (c = p.value), i(c);
    }
  })), a.append(d, f), r.append(a), Ee.push(nw(r, { kind: "effects", disabled: n, choose: i }));
}
function _R(e, t, n) {
  const o = us(e, "Presets");
  if (b.presets.length === 0) {
    const a = document.createElement("p");
    a.className = "hint", a.dataset.i18n = "presets.none", a.textContent = u("presets.none"), o.append(a);
  }
  for (const a of b.presets) {
    const i = document.createElement("div");
    i.className = "preset-row";
    const c = document.createElement("span");
    c.className = "effect-name", c.textContent = a.name, a.description && (c.title = a.description), i.append(c);
    const d = document.createElement("span");
    d.style.display = "contents", Ee.push(kt(d, {
      id: `preset-apply-${++Bo}`,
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
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(kt(f, {
      id: `preset-remove-${++Bo}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        be(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(f), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(kt(s, {
    id: `preset-save-${++Bo}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = eo("dialog", [t.id]);
      ei("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        to(a, () => {
          be(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Wj(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function BR(e, t) {
  const n = us(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(kt(f, {
      id: `slot-edit-${++Bo}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: i.name }),
      onMount(m) {
        m.dataset.slot = i.name, m.dataset.slotName = i.name;
      },
      onClick: () => VR(c, i)
    })), c.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(kt(p, {
      id: `slot-remove-${++Bo}`,
      label: () => u("common.remove"),
      className: "small",
      onClick: () => {
        be(`remove slot ${i.name}`, {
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
  s.style.display = "contents", Ee.push(Zt(s, {
    id: `slot-kind-${++Bo}`,
    label: () => u("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(kt(a, {
    id: `slot-offer-${++Bo}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const i = eo("dialog", [t.id]), c = r;
      ei("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        to(i, () => {
          be(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function VR(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Bo;
  Ee.push(Zt(n, {
    id: `slot-edit-name-${i}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(Zt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(Zt(r, {
    id: `slot-edit-layer-${i}`,
    label: () => u("slots.layerId"),
    title: () => u("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    const f = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    if (!(d && !f)) {
      if (delete e.dataset.draft, Qe = null, !d) {
        it();
        return;
      }
      be(`update slot ${t.name}`, {
        op: "updateSlot",
        name: t.name,
        slot: {
          name: f,
          layer: e.querySelector(".slot-edit-layer")?.value.trim() || t.layer,
          kind: e.querySelector(".slot-edit-kind")?.value ?? t.kind ?? "text",
          description: t.description,
          required: t.required ?? !1
        }
      });
    }
  };
  Ee.push(kt(s, {
    id: `slot-edit-save-${i}`,
    label: () => u("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(kt(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => u("common.cancel"),
    className: "small",
    onClick: () => c(!1)
  })), e.addEventListener("keydown", (d) => {
    if (d.key === "Enter") {
      if (d.target instanceof Node && a.contains(d.target)) {
        d.stopPropagation();
        return;
      }
      d.preventDefault(), c(!0);
    }
    d.key === "Escape" && (d.preventDefault(), d.stopPropagation(), c(!1));
  }), e.querySelector(".slot-edit-name")?.focus();
}
let Lu = 0;
async function HR() {
  if (!b.project) return;
  const e = ++Lu, t = await cj(b.project);
  e === Lu && (Ln = t, Fr(), Wt(), Ns());
}
function Gw(e) {
  return b.document ? Zo(b.document).get(e.id) ?? e : e;
}
function zm(e, t) {
  const { x: n, y: o } = Gw(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function Fm(e, t) {
  const n = Gw(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function qR(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const xn = /* @__PURE__ */ new Set(), jn = /* @__PURE__ */ new Set(), nl = /* @__PURE__ */ new WeakMap();
function Dt(e) {
  let t = nl.get(e);
  return t || (t = structuredClone(e), xg(t, dt(e)), nl.set(e, t), nl.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  gt.writing && e.preventDefault();
});
function Rs(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", dt(e) ?? String(Re(e))]]);
  const o = new Map(De(Ne(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: f, transform: p, visible: m, locked: h, protected: v, readOnly: w } = d.layer;
      if (i.push([f, p, m, h, v, w]), d === c) continue;
      const { clip: x, opacity: y, blendMode: S, effects: j } = d.layer;
      i.push(n ? [x, y, S, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function zr(e, t = null, n = !1) {
  if (!e || !b.document || !Ue(e)) return null;
  const o = Dt(b.document);
  return { target: e, ids: t, content: n, seen: Rs(o, { ids: t, content: n }), broken: !1, checked: o };
}
function Ws(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = Rs(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Yw() {
  return [...[...xn].map(({ basis: e }) => e), ...jn, ...ks.commands().map(({ basis: e }) => e), Aa.held()?.basis, b.drag?.basis, Lt?.basis].filter((e) => e != null);
}
function Xw(e, t) {
  if (e.id === t.id) {
    for (const n of Yw()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = Rs(e, n), r = Rs(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === o.get(s) && n.seen.set(s, r.get(s));
      n.checked = null;
    }
    for (const { capture: n } of wr.values()) {
      if (n.project !== b.project || n.document !== t.id || n.version !== Re(e) || (n.revision ?? null) !== dt(e)) continue;
      const o = (s) => {
        const a = Zo(s).get(n.layer);
        return a?.type === "text" ? JSON.stringify([a.text, a.runs ?? []]) : null;
      }, r = o(t);
      r !== null && r === o(e) && Object.assign(n, { version: Re(t), revision: dt(t) ?? void 0 });
    }
  }
}
const tn = /* @__PURE__ */ new Map();
let Uo = null;
function eo(e, t = b.selection) {
  const n = tn.get(e);
  n && jn.delete(n), tn.delete(e);
  const o = zr(lt(), [...t], !0);
  return o && (tn.set(e, o), jn.add(o)), o;
}
function to(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ue(e.target) ? Dt(b.document) : null, r = o && Rs(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : Ws(e, o)))))
    return Dl(e), qt("command", new ke(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Uo;
  Uo = e;
  try {
    t();
  } finally {
    Uo = a;
  }
  return !0;
}
function Dl(e) {
  if (e === tn.get("dialog") || e === tn.get("rename") || !b.document || !Ue(e.target)) return;
  Object.assign(e, { seen: Rs(Dt(b.document), e), broken: !1, checked: null });
  const t = tn.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Dl(t);
}
function Oc() {
  const e = Ct(), t = ks.held();
  t || (k.deleteLayer.disabled = e.length === 0 || e.some((s) => !Tt(s)), k.groupLayers.disabled = e.length < 2 || e.some((s) => !Tt(s)));
  const n = tn.get("tools");
  if (!e.length) {
    n && jn.delete(n), tn.delete("tools"), t || Nl.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Ue(n.target) ? n : eo("tools");
  t || Nl.set(Vc(e, r), e.some((s) => !!s.protected));
}
function WR(e) {
  const t = tn.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Vc(Ct(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
  return o?.kind === "item" && !o.disabled ? { basis: n, run: o.run } : null;
}
let rs = null;
async function $u(e, t, n) {
  rs = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    rs = null;
  }
}
function si(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Ou(e) {
  if (xn.delete(e), e.dropped = !0, !si(e) || !e.basis) return;
  const t = new Map(b.document && Ue(e.target) ? De(Ne(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...xn];
  for (const r of Yw()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && Ou(s));
  }
}
function yp(e) {
  const t = [...xn].filter((o) => o.target.project === b.project && o.target.document === e.id && si(o));
  if (!t.length && !nl.has(e)) return !1;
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
function Is(e, t, n = AR(e, t)) {
  const o = { target: e, operations: t, layers: UR(t), basis: n, dropped: !1, started: ++aw, selection: b.selection, opened: Uo, button: jo() };
  return xn.add(o), b.document && Ue(e) && si(o) && yp(b.document) && vt(), o;
}
function UR(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function KR(e, t) {
  const n = xn.has(e) && si(e);
  if (Ou(e), !b.document || !Ue(e.target) || (n && (un(), yp(b.document), Wt(), vt(), b.drag && (b.drag.previewActive = !1), sx()), it(), yr(t) && !Ng(t) && !(t instanceof ke && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await Jw(e.target);
  } catch {
    return;
  }
  if (t instanceof _a) {
    t.pageRead = !0;
    for (const r of [...xn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !Ws(r.basis, o) && Ou(r);
  }
}
async function Jw(e) {
  const t = await qa(e.project, at(e));
  return Ue(e) && Or(t), Dt(t);
}
async function GR(e, t, n = () => !0) {
  if (e.dropped) throw new ke("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Dt(cR(o));
    const c = (d) => {
      if (!r) throw new ke("editNotSentPage", "edit not sent", null);
      if (!Ws(r, d) || !n(d)) throw new ke(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (f) {
        if (!s || d === 0 || !(f instanceof ke && f.code === "versionConflict")) throw f;
        i = await Jw(o), c(i);
      }
  } catch (c) {
    throw await KR(e, c), c;
  }
  if (xn.delete(e), a.created?.length && Ue(o) && YR(e) && (b.selection = Zw = a.created, Ro(e.button)), !a.document) await $u(i, a, () => Rt());
  else if (Ue(o)) {
    const { document: c } = a;
    await $u(i, a, async () => Or(c));
  }
  return a;
}
let Zw = null;
function YR(e) {
  if (Qt.isOpen() || Ha() || fr.isOpen() || b.editingText) return !1;
  if (b.selection === Zw) return !0;
  const t = new Set(De(b.document ? Ne(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function ai(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await gt.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await GR(t, n, r);
      c = !0, (s || !Na || t.started > iw) && (Na = !1, s ? s(d) : ve(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof ke && d.code === "editDropped") && !i && qt(e, d), t.opened && Dl(t.opened);
      const p = tn.get("tools");
      p && t.layers.some((m) => p.ids?.includes(m)) && Dl(p), a?.(d);
    },
    onSuperseded: () => {
      xn.delete(t);
    }
  }), c;
}
function Md(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: dt(Dt(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function XR(e) {
  const t = dT(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await gt.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(u("runs.notSent"));
    const s = De(Ne(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || Es(s)) throw new Error(u("runs.notSent"));
    const a = Dt(b.document), i = await Rr(r.project, at(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await qa(r.project, at(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(u("runs.notSent"));
    wr.delete(Ic(r)), Xw(a, c), Or(c), ve(u("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : (qt("apply runs", o.error), { status: n ? "committed" : o.error instanceof ke && !Ng(o.error) ? "refused" : "unknown", error: n ? u("runs.committed") : o.error instanceof ke ? Bs(o.error) : `${u("runs.failed")} ${String(o.error)}` });
}
function JR(e, t) {
  if (t.op === "rename") return (Zo(e).get(t.id)?.name ?? "") === (t.name ?? "");
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = Zo(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? Jb(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function be(e, t, n, o = lt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await ai(
    e,
    Is(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || JR(i, c) ? { version: Re(i), revision: dt(i) ?? void 0 } : Rr(a.project, at(a), c, Re(i), !1, dt(i));
    },
    { key: s || r ? null : qR(t), onRefusal: n }
  );
}
async function ZR(e, t) {
  await Sn(e, t);
}
async function Sn(e, t, n = lt(), o, r) {
  !n || t.length === 0 || await ai(
    e,
    Is(n, t, o),
    (s, a) => Mg(s.project, at(s), e, t, Re(a), dt(a)),
    { needs: r }
  );
}
function Qw(e) {
  const t = Rc(e.map(({ layer: o, x: r, y: s, width: a, height: i }) => ({ x: r, y: s, width: a, height: i, rotation: o.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Ad(e, t, n, o) {
  if (e.button !== 0 || (e.preventDefault(), !b.document || k.canvas.getBoundingClientRect().width === 0) || b.drag && b.drag.pointerId !== e.pointerId || n === "resize" && !Pu()) return;
  kr();
  const r = k.canvas, s = k.canvas.getBoundingClientRect();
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
    basis: zr(lt(), t.map(({ layer: a }) => a.id)),
    generation: ++sp,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: xp() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...Qw(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !QR(b.drag)) {
    Dn !== null && un(), Du(b.drag);
    const a = sn;
    !b.drag.previewActive && a && a.pending.then(() => {
      b.drag && sn === a && Du(b.drag);
    });
  }
  try {
    r.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && pn();
  }
}
function QR(e) {
  return e.mode !== "move" || !b.document || Pa === null || Dn !== Re(b.document) ? !1 : (e.adoptedDelta = Pa, e.previewActive = !0, Fc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function bp(e) {
  return !b.project || !b.document ? null : `${b.project}:${Jn}:${[...e].sort().join(",")}`;
}
function ex() {
  const e = sn;
  if (sn = null, !!e) {
    e.baseUrl && !ur.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !ur.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) ur.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function wp(e) {
  const t = bp(e);
  if (!t || !b.project || !b.document) return;
  if (sn?.key === t) return sn.pending;
  ex();
  const n = b.project, o = Re(b.document), r = Dr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return sn = s, s.pending = Promise.all([
    dl(vr(n, o, r, { exclude: e, encode: "fast" })),
    dl(vr(n, o, r, { only: e, encode: "fast" }))
  ]).then(([a, i]) => {
    if (sn !== s) {
      URL.revokeObjectURL(a), URL.revokeObjectURL(i);
      return;
    }
    s.baseUrl = a, s.selectionUrl = i;
  }).catch(() => {
    sn === s && (sn = null);
  }), s.pending;
}
function Du(e) {
  if (e.mode === "resize") {
    zl(e);
    return;
  }
  const t = sn;
  if (e.previewActive || t?.key !== bp(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const o = document.createElement("img");
  o.id = "drag-preview-selection", o.className = "drag-preview-image drag-preview-selection", o.alt = "", o.src = t.selectionUrl, k.overlay.before(n, o), k.canvasImage.classList.add("drag-preview-hidden"), ur = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Fc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function un() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), k.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of ur) URL.revokeObjectURL(e);
  ur = [], Dn = null, Pa = null, ex();
}
function $a(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Dc(e) {
  return !e.cancelled && e.generation === sp && Ue(e) && b.document !== null && e.basis !== null && Ws(e.basis, Dt(b.document));
}
function Oa(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function kr() {
  const e = b.drag?.mode === "resize" ? b.drag : Lt;
  e && (e.cancelled = !0, sp += 1, b.drag === e && (b.drag = null), Lt = null, Oa(e), un(), delete k.canvas.dataset.resizePreview, vt());
}
function pn() {
  const e = b.drag;
  if (!e || e.mode === "resize") return kr();
  e.cancelled = !0, b.drag = null, Oa(e), e.adoptedDelta ? Fc(e, 0, 0) : un(), vt();
}
function tx(e, t, n) {
  const o = q1(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: $a(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !$a(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function nx(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : rb(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function eI(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || $a(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Rg(e.project, n.id, t.width).then((r) => {
    if (!Dc(e) || e.measurement !== o || e.epoch !== o.epoch || $a(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && zc(e));
  }).catch(() => {
  });
}
function da(e) {
  (e.previewActive || Dn !== null || document.querySelector(".drag-preview-image")) && un(), e.previewActive = !1, k.canvas.dataset.resizePreview = "handles-only";
}
function zl(e) {
  if (!b.document || e.cancelled || !Dc(e)) return;
  const t = e.next, n = W1(b.document, e.ids), o = t ? nx(e, t) : [], r = o.some(({ origin: f, next: p }) => [
    { x: f.absoluteX, y: f.absoluteY, width: f.width, height: f.height },
    p
  ].some((m) => {
    const h = Uf({ ...m, rotation: f.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > b.document.canvas.width || h.y + h.height > b.document.canvas.height;
  })), s = k.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...xn].some((f) => Ue(f.target) && si(f));
  if (!t || !n || r || !a || i) {
    da(e);
    return;
  }
  const c = sn;
  if (!c || c.key !== bp(e.ids) || !c.baseUrl) {
    da(e), wp(e.ids).then(() => {
      b.drag === e && zl(e);
    });
    return;
  }
  if (!c.items) {
    da(e), c.itemsPending ??= (async () => {
      const f = [];
      try {
        for (const p of n) f.push({ id: p.id, url: await dl(vr(e.project, e.version, Dr(), { only: [p.id], encode: "fast" })) });
        if (sn !== c) {
          for (const p of f) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = f, b.drag === e && zl(e);
      } catch {
        for (const p of f) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((f) => {
    const p = o.find(({ origin: m }) => m.id === f.id);
    return U1(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((f) => !f)) {
    da(e);
    return;
  }
  if (!e.previewActive) {
    const f = document.createElement("img");
    f.id = "drag-preview-base", f.className = "drag-preview-image", f.alt = "", f.src = c.baseUrl, f.style.objectFit = "contain", k.overlay.before(f);
    for (const p of c.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = p.id, m.alt = "", m.src = p.url, m.style.objectFit = "contain", k.overlay.before(m);
    }
    k.canvasImage.classList.add("drag-preview-hidden"), ur = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let f = 0; f < c.items.length; f += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[f].id)}"]`), m = d[f];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / b.document.canvas.width},${m[5] * s.height / b.document.canvas.height})`;
  }
  k.canvas.dataset.resizePreview = "items";
}
function zc(e) {
  if (!Dc(e)) {
    jp(e);
    return;
  }
  const t = tx(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    da(e);
    return;
  }
  eI(e, t);
  const n = k.overlay.querySelector(".handle-box");
  n && b.document && (n.style.left = `${t.x / b.document.canvas.width * 100}%`, n.style.top = `${t.y / b.document.canvas.height * 100}%`, n.style.width = `${t.width / b.document.canvas.width * 100}%`, n.style.height = `${t.height / b.document.canvas.height * 100}%`), zl(e);
}
function Fc(e, t, n) {
  if (e.mode === "resize") {
    zc(e);
    return;
  }
  if (!b.document || !e.previewActive) return;
  const o = document.getElementById("drag-preview-selection");
  if (!o) return;
  const r = b.document.canvas;
  o.style.transformOrigin = "0 0", e.mode === "move" ? o.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / r.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / r.height * 100}%)` : (o.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / r.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / r.height * 100}%`, o.style.transform = `rotate(${e.turn}deg)`);
}
function xp() {
  const e = k.canvas.getBoundingClientRect();
  return b.document && e.width !== 0 ? b.document.canvas.width / e.width : 1;
}
function ox(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), pn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Ms(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (rx(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Ms(t), !0);
}
function rx(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function tI() {
  const e = Cr(), t = qs(), n = k.canvas.getBoundingClientRect(), o = xp(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function _m(e) {
  const { snap: t, guides: n, margins: o } = Tr();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = up(b.document), s = tI(), a = `${Jn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: qb({ canvas: r, layers: Ne(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function Bm({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = qb({ canvas: n.canvas, layers: Ne(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => OP(o, r));
  };
}
function nI(e) {
  if (!b.document || !Ue(e)) return !1;
  const t = De(Ne(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: f }) => f.id === o), s = r ? vp(t, r.parent) : null;
    if (!r || !s || !Tt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Qw(n)), !0);
}
function jp(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  b.drag ? pn() : kr(), !t && (lw(), ve(u("status.layersChanged"), "error"));
}
function sx() {
  const e = b.drag ?? Lt;
  if (!(!e || !b.document)) {
    if (!e.basis || !Ws(e.basis, Dt(b.document)) || !nI(e)) {
      jp(e);
      return;
    }
    if (e.version = Re(b.document), e.snap = void 0, b.drag !== e) return zc(e);
    !e.previewActive && e.mode !== "resize" && wp(e.ids).then(() => {
      b.drag === e && Du(e);
    }), e.moved && Ms(e);
  }
}
let oa = { key: "", nodes: [] };
function ax(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === oa.key && oa.nodes.every((o) => o.isConnected))) {
    for (const o of oa.nodes) o.remove();
    oa = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = gj(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Tg(t, { axis: o, position: r }), s;
    }) }, k.overlay.append(...oa.nodes);
  }
}
function Ms(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && rx(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= $P)) return;
  const n = k.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = xp(), { start: r } = e, s = (d, f, p, m) => o === r.scale ? (d - f - (p - m)) * o : (d - p) * o - (f - m) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = DP(e.box, a, i, _m(e), im * o));
  else if (e.mode === "resize") {
    const d = _m(e);
    d && ({ dx: a, dy: i, marks: e.marks } = zP(e.box, e.handle ?? "se", a, i, { ratio: $a(e), centre: e.alt }, d, im * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, f = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(f.y + i, f.x + a) - Math.atan2(f.y, f.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Fc(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? FP(e.next, e.marks) : [];
  }
  ax(e.marks);
  const c = k.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function ix(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(De(Ne(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Ms(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Ms(t, e), b.drag !== t)) return;
  if (ax([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, zc(t), b.drag = null, Lt = t, Oa(t), await t.measurement?.pending, Lt !== t) return;
    if (!Dc(t)) {
      jp(t);
      return;
    }
    if (t.invalid) {
      kr();
      return;
    }
    const s = tx(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      kr();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Lt = null, un(), vt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of nx(t, s)) {
      const d = c.x - i.absoluteX, f = c.y - i.absoluteY;
      (d !== 0 || f !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: f }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Lt = null, !a.length) {
      un(), vt();
      return;
    }
    Dn = t.previewActive ? t.version + 1 : null, Pa = null, await Sn("resize selection", a, t, t.basis, Bm(t)), delete k.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, Oa(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : ix(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    Dn === null && un();
    return;
  }
  Dn = Re(b.document) + 1, Pa = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, Sn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, Bm(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && pn();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && pn();
}, !0);
window.addEventListener("blur", pn);
function As() {
  if (!b.document) return [];
  const e = De(Ne(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Fn().includes(t.id)) return [];
    const o = gp(e, n);
    return o ? [{
      layer: t,
      x: t.transform.x + o.x,
      y: t.transform.y + o.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Vm(e = As()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Rc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function lx(e = As()) {
  return e.length === 0 ? null : Rc(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Sp(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function Cr() {
  const e = k.stageViewport.getBoundingClientRect();
  return {
    left: e.left + k.stageViewport.clientLeft,
    top: e.top + k.stageViewport.clientTop,
    width: k.stageViewport.clientWidth,
    height: k.stageViewport.clientHeight
  };
}
function oI() {
  const e = Cr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function cx() {
  if (!b.document) return;
  Nl.reposition(), k.stageViewport.classList.add("has-canvas"), k.stageViewport.classList.toggle("at-fit", b.zoom === null), k.stage.classList.add("has-canvas");
  const e = qs(), t = Kf(b.document.canvas, b.zoom ?? oi(e)), n = Cr();
  Mu = { width: n.width, height: n.height };
  const o = ub(n, e, zw, window.devicePixelRatio || 1), r = Ew(o, Cw(t));
  pp = { insets: e, margins: r, pasteboard: o }, Rl = t.scale, pr = t, Sr = { x: e.left + r.left, y: e.top + r.top }, k.canvas.style.width = `${t.width}px`, k.canvas.style.height = `${t.height}px`, k.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, k.canvas.style.setProperty("--canvas-scale", String(t.scale)), k.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, k.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, Nw(t);
}
function rI() {
  k.stageViewport.classList.remove("has-canvas", "at-fit"), k.stage.classList.remove("has-canvas"), k.stage.style.width = "", k.stage.style.height = "", k.canvas.style.margin = "";
}
let Ld = null;
function sI() {
  const e = window.devicePixelRatio || 1;
  if (Ld?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Ld = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Ld;
}
function aI() {
  if (!b.document) return { x: 0, y: 0 };
  const e = qs(), t = Kf(b.document.canvas, b.zoom ?? oi(e));
  return {
    x: e.left + (k.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (k.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function kp(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  k.stageViewport.scrollLeft = n(Sr.x - e.x), k.stageViewport.scrollTop = n(Sr.y - e.y), fo = { left: k.stageViewport.scrollLeft, top: k.stageViewport.scrollTop }, Hs(!0);
}
function ii() {
  if (!b.document || !fo) return !1;
  const e = k.stageViewport.scrollLeft, t = k.stageViewport.scrollTop;
  return Math.abs(e - fo.left) < 0.75 && Math.abs(t - fo.top) < 0.75 ? !1 : (fo = { left: e, top: t }, b.pan = { x: Sr.x - e, y: Sr.y - t }, !0);
}
function Cp(e) {
  const t = e === null ? u("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  k.zoomValue.textContent !== t && (k.zoomValue.textContent = t);
}
function Ls() {
  b.document && (no(), ii(), cx(), kp(b.pan ?? aI()), Cp(b.zoom), k.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(oi() * 100)) }) : u("canvas.zoomResetFit"), Hs());
}
function _c() {
  !b.document || k.canvas.hidden || (b.zoom === null && (b.pan = null), Ls(), Co());
}
function dx() {
  yo !== 0 && window.cancelAnimationFrame(yo), yo = 0, Ot = null, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), window.clearTimeout(Wo), Wo = 0, ni.clearWaiting(), co.clearWaiting(), Au = null, fo = null, pp = null, pr = null, Ht.layout(null), An();
}
function Co() {
  window.clearTimeout(Wo), Wo = window.setTimeout(() => {
    Wo = 0, no(), PR(), Hs(), An();
  }, SR), An();
}
function Bc() {
  if (!b.document || k.canvas.hidden) return null;
  const e = Ot;
  if (e) {
    if (e.stale) {
      const o = k.canvas.getBoundingClientRect();
      e.left = o.left - e.painted.x, e.top = o.top - e.painted.y, e.view = Cr(), e.stale = !1;
    }
    return e;
  }
  const t = Sp(k.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = ri();
  return Ot = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: Cr(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, k.canvas.classList.add("camera-moving"), Ot;
}
function ux(e) {
  const t = pp;
  if (!t || !b.document) return;
  const n = e.zoomed ? Kf(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = sI();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = ub(o, t.insets, zw, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Ew(r, Cw(n)));
  const s = oN(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function fx() {
  yo === 0 && (yo = window.requestAnimationFrame(() => {
    yo = 0, iI();
  }));
}
function iI() {
  const e = Ot;
  e && (k.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Cp(e.zoom), Hs(!0));
}
function lI(e, t, n) {
  const o = Bc();
  o && (px(o, o.zoom * e, t, n), fx(), Co());
}
function px(e, t, n, o) {
  const r = bl(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), ux(e);
}
function cI(e, t) {
  const n = Bc();
  if (!n) {
    k.stageViewport.scrollLeft -= e, k.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && mR(), n.x += e, n.y += t, ux(n), fx(), Co();
}
function no() {
  const e = Ot;
  e && (e.stale && Bc(), Ot = null, yo !== 0 && window.cancelAnimationFrame(yo), yo = 0, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, cx(), kp(b.pan), Cp(b.zoom), k.zoomValue.title = b.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(oi() * 100)) }) : u("canvas.zoomResetFit"), An()));
}
function Us(e, t = oI()) {
  if (!b.document) return;
  if (no(), e === null) {
    b.zoom = null, b.pan = null, Ls(), Co();
    return;
  }
  const n = Bc();
  n ? (px(n, e, t.x, t.y), n.zoomed = !0, n.zoom = bl(n.zoom), no()) : (b.zoom = bl(e), Ls()), Co();
}
function hx(e) {
  if (!b.document) return null;
  const t = De(Ne(b.document)), n = t.find(({ layer: r }) => r.id === e);
  if (n?.layer.type !== "text" || !Tt(n.layer)) return null;
  const o = gp(t, n.parent);
  return o && { layer: n.layer, offset: o };
}
function Er(e, t = jo()) {
  const n = lt(), o = hx(e), r = zr(n);
  if (!b.document || !n || !o || !r) return;
  const { layer: s, offset: a } = o;
  k.overlay.querySelector(".inline-text-editor")?.remove();
  const i = dI(n, s.id), c = $i.get(i), d = c !== void 0 && c.from !== s.text, f = document.createElement("textarea");
  f.className = "inline-text-editor", f.value = c?.text ?? s.text, f.setAttribute("aria-label", u("canvas.editText")), f.dataset.i18nAttr = "aria-label:canvas.editText", f.style.left = `${(s.transform.x + a.x) / b.document.canvas.width * 100}%`, f.style.top = `${(s.transform.y + a.y) / b.document.canvas.height * 100}%`, f.style.width = `${s.transform.width / b.document.canvas.width * 100}%`, f.style.height = `${s.transform.height / b.document.canvas.height * 100}%`, f.style.transformOrigin = "center", f.style.transform = `rotate(${s.transform.rotation ?? 0}deg)`, f.style.fontFamily = s.fontFamily, f.style.fontSize = `max(12px, calc(${s.fontSize}px * var(--canvas-scale, 1)))`, f.style.lineHeight = String(s.lineHeight ?? 1.2), f.style.textAlign = s.align ?? "left", f.style.color = oR(s.color) ?? "#000000", k.overlay.append(f);
  const p = document.createElement("p");
  d && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = u("status.textDraftOld"), p.style.left = f.style.left, p.style.top = f.style.top, f.setAttribute("aria-describedby", p.id), k.overlay.append(p));
  const m = b;
  m.editingText = { id: s.id, original: s.text }, jn.add(r), Ro(t), f.focus(), f.select();
  let h = !1, v = c !== void 0;
  f.addEventListener("input", () => {
    v = !0;
  });
  const w = (x) => {
    if (h) return;
    h = !0;
    const y = f.value;
    if (f.remove(), p.remove(), m.editingText = null, Fl = null, jn.delete(r), x === "leave" && d && y !== s.text) {
      $i.set(i, { text: y, from: c.from }), ve(u("status.textKept"), "error"), vt();
      return;
    }
    if ($i.delete(i), x === "discard" || !v) return vt();
    const S = jo();
    be("edit text", { op: "update", id: s.id, text: y }, (j) => {
      const C = b.document && Ue(n) ? b.document : null, E = C && De(Ne(C)).find((M) => M.layer.id === s.id)?.layer;
      if (!(E?.type === "text" && E.text === y)) {
        if (C && !E) {
          ve(u("status.textLayerGone", { text: y }), "error");
          return;
        }
        $i.set(i, { text: y, from: s.text }), E?.type === "text" && !b.drag && !Lt && !b.editingText && !gt.size && Er(E.id, S), b.editingText?.id !== s.id ? ve(u("status.textKept"), "error") : j instanceof ke && j.code === "versionConflict" && ve(u("status.textKeptOpen"), "error");
      }
    }, n, r);
  };
  Fl = () => w("leave"), f.addEventListener("keydown", (x) => {
    x.key === "Escape" ? (x.preventDefault(), w("discard")) : x.key === "Enter" && (x.ctrlKey || x.metaKey) && (x.preventDefault(), w("save"));
  }), f.addEventListener("blur", () => w("leave"));
}
let Fl = null;
const $i = /* @__PURE__ */ new Map(), dI = (e, t) => `${e.project}
${e.document}
${t}`;
function li(e) {
  let t = Ha() ? tn.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ue(t.target) && De(Ne(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Ag(!1), t = void 0), !t) return hl(() => Hm(e, null));
  const o = Uo;
  Uo = t;
  try {
    hl(() => Hm(Ct(), t));
  } finally {
    Uo = o;
  }
}
function Hm(e, t) {
  for (const s of $d) s();
  $d = [];
  const n = As(), o = Vm(n);
  if (!o || e.length === 0) return;
  const r = [
    ["X", o.x, "x"],
    ["Y", o.y, "y"],
    ["W", o.width, "width"],
    ["H", o.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of r) {
    const c = Zt(k.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((f) => !Tt(f)) || i === "rotation" && e.length > 1,
      onCommit: (f) => {
        const p = Number(f);
        Number.isFinite(p) && !to(t, () => d(p)) && it();
      }
    }), d = (f) => {
      const p = As(), m = Vm(p), h = Ct();
      if (!m) return;
      const v = i === "rotation" ? h[0]?.transform.rotation ?? 0 : m[i];
      if (Math.round(v * 10) / 10 !== f)
        if (i === "x" || i === "y") {
          const w = i === "x" ? f - m.x : 0, x = i === "y" ? f - m.y : 0;
          Sn("position selection", h.map((y) => ({ op: "move", id: y.id, dx: w, dy: x })));
        } else if (i === "rotation" && h[0])
          be("rotate layer", { op: "rotate", id: h[0].id, degrees: f });
        else {
          if (i === "width" && h.length === 1 && h[0]?.type === "text") {
            const { id: y, transform: { height: S } } = h[0], j = Math.max(1, f);
            xr("resize text box", async (C, E) => {
              const M = await Rg(C.project, y, f).then((A) => Math.max(1, Math.ceil(A.height)), () => S);
              return Mg(
                C.project,
                at(C),
                "resize text box",
                [{ op: "resize", id: y, width: j, height: M }],
                Re(E),
                dt(E)
              );
            });
            return;
          }
          const w = {
            ...m,
            width: i === "width" ? Math.max(1, f) : m.width,
            height: i === "height" ? Math.max(1, f) : m.height
          }, x = [];
          for (const y of p) {
            const S = p.length === 1 ? {
              x: y.x,
              y: y.y,
              width: i === "width" ? w.width : y.width,
              height: i === "height" ? w.height : y.height
            } : rb(y, m, w), j = S.x - y.x, C = S.y - y.y;
            (j || C) && x.push({ op: "move", id: y.layer.id, dx: j, dy: C }), x.push({
              op: "resize",
              id: y.layer.id,
              width: S.width,
              height: S.height
            });
          }
          Sn("resize selection", x);
        }
    };
    $d.push(c);
  }
}
let $d = [];
function Eo(e) {
  const t = e ?? !Ha();
  if (Ag(t), !t) return;
  eo("popover"), li(Ct());
  const o = k.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = k.inspector.getBoundingClientRect().left + 8, s = k.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  k.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, k.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, k.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const mx = "assemblash-layer-clipboard-v1";
function _l() {
  if (!b.project || !b.document || Fn().length === 0) return !1;
  const e = De(Ne(b.document)), t = new Set(Fn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(mx, JSON.stringify({ project: b.project, layers: n })), ve(Fe("editor.copiedLayers", n.length)), n.length > 0;
}
function gx() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(mx) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function vx() {
  const e = gx();
  if (!e || !b.project) {
    ve(u("editor.nothingToPaste"), "error");
    return;
  }
  Sn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Bl(e = "delete selection") {
  const t = Ct();
  t.length === 0 || t.some((n) => !Tt(n)) || Sn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Oi(e) {
  const t = Fn()[0];
  if (!b.document || !t || Fn().length !== 1) return;
  const n = (o) => {
    const r = De(Ne(o)), s = r.find(({ layer: p }) => p.id === t);
    if (!s || !Tt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Ne(o), c = i.findIndex((p) => p.id === t), d = i.length - 1, f = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return f === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: f } : { at: "root", index: f } };
  };
  !xn.size && !n(b.document) || be(`send ${e}`, n);
}
function Da(e, t) {
  Ro(), Qt.open(Vc(Ct(), eo("menu")), e, t);
}
function Vc(e, t) {
  const n = e.length > 0 && e.every(Tt), o = e.length === 1 ? e[0] : null, r = [], s = (d, f, p, m = !1, h) => {
    r.push({ kind: "item", key: d, icon: f, disabled: m, run: () => {
      to(t, p, h);
    } });
  }, a = (d, f, p) => {
    r.push({ kind: "item", key: d, icon: "ph-pencil-simple", disabled: p, run: () => {
      to(t, f, "layers"), document.activeElement?.matches(".layer-rename, .inline-text-editor") || Ib();
    } });
  }, i = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (a("context.editText", () => Er(o.id), !hx(o.id)), i()), s("context.cut", "ph-scissors", () => {
    _l() && Bl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    _l();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", vx, !gx(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    Sn("duplicate", e.map((d) => ({ op: "duplicate", id: d.id })));
  }, !n), s("context.delete", "ph-trash", () => Bl(), !n), i(), s("context.bringFront", "ph-arrow-line-up", () => Oi("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => Oi("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => Oi("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => Oi("back"), !o || !n), i(), s("context.group", "ph-stack", () => {
    be("group", { op: "group", ids: e.map((d) => d.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && be("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const c = e.length > 0 && e.every((d) => d.locked);
  return s(c ? "context.unlock" : "context.lock", c ? "ph-lock-open" : "ph-lock", () => {
    const d = e.filter((f) => !!f.locked === c).map((f) => ({ op: "setLocked", id: f.id, locked: !c }));
    o && d[0] ? be(c ? "unlock layer" : "lock layer", d[0]) : d.length && Sn(c ? "unlock layers" : "lock layers", d);
  }, !e.length || e.some((d) => Es(d, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && be(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), a("context.rename", () => {
    o && kI(o.id);
  }, !o || !n), i(), s("context.alignLeft", "ph-align-left-simple", () => Xr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Xr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Xr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Xr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Xr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Xr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    be("distribute horizontally", { op: "distribute", ids: e.map((d) => d.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    be("distribute vertically", { op: "distribute", ids: e.map((d) => d.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Xr(e) {
  if (!b.document) return;
  const t = Ct(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    be("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = lx(As());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && be("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Vl(e) {
  pn(), He("open", () => ui(e), "read");
}
const ci = /* @__PURE__ */ new Map();
let yx = [];
function Hc(e) {
  return e.record.state.document?.name ?? ci.get(e.id) ?? e.id;
}
const bx = Z("project-tabs-root"), mr = new rw(bx, () => !gt.active && pw()), uI = MP({
  images: mr,
  activate: (e) => {
    de.active?.id !== e && (pn(), He("switch tab", () => ui(e), "read"));
  },
  close: (e) => {
    pn(), He("close tab", () => pI(e));
  },
  move: (e, t) => {
    de.move(e, t) && (En(), wo());
  }
}, bx);
function En() {
  uI.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Hc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), k.home.setAttribute("aria-pressed", String(de.active === null));
}
async function fI(e) {
  const n = (await ig(e)).pages.map((s) => s.project), o = jP(n, de.all.map((s) => s.id));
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
    for (const s of o.toOpen) r.push([s, await af(s, Qo(s))]);
  } catch (s) {
    for (const [a] of r) await Pg(a).catch(() => !1);
    throw s;
  }
  di();
  for (const [s, a] of r) {
    const { entry: i } = de.open(s, () => op(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await $s(de.find(o.pages[0])), wo(), ve(u("pageSets.opened", { set: e, count: o.pages.length }));
}
let zu = Promise.resolve();
function wx(e) {
  e.layerQuery = js, e.historySnapshot = Ln, e.activeDock = Ss, e.addSection = k.addPanel.classList.contains("collapsed") ? null : Fa, e.templateDraft = So.draft(), e.templateOpen = e.addSection === "add-template-section" && k.openTemplates.hidden, St?.keep();
}
Gn.configure({
  status: lp,
  discard: _b,
  canSave: vP,
  failedWrites: () => ku,
  async save(e, t) {
    const n = await gt.outcome("save tabs", async () => {
      if (ku !== t || b.drag || Lt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...wr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      no(), ii(), de.active && wx(de.active.record);
      const o = xx();
      await zu, await Eg(o);
      const r = Qf(await gg());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      gP({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...wr.values()],
        tabs: de.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: f, pan: p } = c.state, m = c.templateDraft, h = c.state.document.id;
          return {
            id: s,
            document: h,
            changed: a,
            group: i,
            selection: d,
            zoom: f,
            pan: p,
            layerQuery: c.layerQuery,
            activeDock: c.activeDock,
            addSection: c.addSection,
            templateOpen: c.templateOpen,
            canvas: c.canvasDrafts.get(h),
            pageCanvases: [...c.canvasDrafts].filter(([v]) => v !== h),
            template: m ? { ...m, values: [...m.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function xx() {
  const e = de.serialize();
  return e.active === null && fn !== null && de.has(fn) && (e.active = fn), e;
}
function wo() {
  const e = xx();
  zu = zu.then(() => Eg(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function di() {
  Yn.close(), RI(), Fl?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  pn(), ko.cancel(), no(), ii(), dx(), wx(t), b.drag = null, Qt.close(), Eo(!1), un(), jx(), Zi++, Iu++, Lu++, Ao.clear();
}
function jx() {
  Ml(null), el = null, delete k.canvasImage.dataset.previewName, Il = null, bo = null, Ts();
}
function gr(e) {
  e?.id !== b.project && uo.close(), de.activate(e?.id ?? null), e && (of(e.id), zn.snapshot().visible && (zn.hide(), Fa === "add-fonts-section" && Bn()), k.canvasEmpty.hidden = !0), fn = null;
  const t = e?.record;
  if (b = t?.state ?? np(null), iu(null), Gb(b.document), kg(b.project, b.document), js = t?.layerQuery ?? "", Ln = t?.historySnapshot ?? null, Ss = t?.activeDock ?? "layers", t && !qm) {
    qm = !0;
    const n = sa("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Ss = n), !hn()) {
      const o = sa("drawer");
      o === "closed" ? t.addSection = null : o && za.some(([r]) => r === o) && (t.addSection = o);
    }
    k.structure.classList.toggle("dock-closed", sa("dock") === "closed"), k.dockToggle.setAttribute("aria-expanded", String(Wc())), _u = sa("panels") === "hidden";
  }
  if (Fr(), tr.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) Bn();
    else if (t.addSection !== Fa || k.addPanel.classList.contains("collapsed")) {
      const n = za.find(([o]) => o === t.addSection);
      n && Gs(n[0], n[2]);
    }
  }
  En();
}
async function ui(e) {
  const t = de.active, n = fn;
  if (e && !de.has(e) && !Rp()) return;
  if (t && t.id === e) {
    b.selection = [], un(), await Fu();
    return;
  }
  if (di(), e === null) {
    gr(null), ps(), wo();
    return;
  }
  const o = de.find(e);
  if (o) {
    await $s(o), wo();
    return;
  }
  const { entry: r } = de.open(e, () => op(e));
  try {
    gr(r), await Fu();
  } catch (s) {
    throw de.close(r.id), gr(null), fn = n, t && de.has(t.id) ? await $s(t).catch(() => ps()) : ps(), s;
  }
  En(), wo();
}
async function $s(e) {
  gr(e);
  const t = e.record;
  if (!b.document) {
    await Fu(t.templateDraft);
    return;
  }
  try {
    await Rt();
  } catch (n) {
    throw Or(b.document), n;
  }
  await So.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Kc(t.templateOpen), qc(), En(), ve(u("projects.opened", { name: Hc(e) }));
}
async function pI(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Hc(t), o = de.active === t;
  o && di();
  const { next: r } = de.close(e);
  fn === e && (fn = de.all[0]?.id ?? null), mr.forget(e), En();
  const s = rf(e);
  o && await _w(), await s, dp(e), await Pg(e), o && (r ? await $s(r) : (gr(null), ps())), wo(), ve(u("tabs.closed", { name: n }));
}
async function hI(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && di();
  const { next: o } = de.close(e);
  fn === e && (fn = de.all[0]?.id ?? null), mr.forget(e), rf(e), dp(e), Jl(e, null), n && (o ? await $s(o) : (gr(null), ps())), En(), wo();
}
async function mI(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Qf(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= Oo && !e.has(s)))
      try {
        const a = await af(s, await Mc(s));
        Wa(s, at({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => op(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : bl(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: xu().key })), wr.set(Ic(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await $s(r);
  } catch (s) {
    qt("open", s);
  }
  En(), wo();
}
function qc() {
  k.renameProject.disabled = !b.project, k.duplicateProject.disabled = !b.project, k.deleteProject.disabled = !b.project, k.reload.disabled = !b.project;
}
async function Fu(e = null) {
  try {
    await Rt();
  } catch (t) {
    const n = t instanceof ke ? t.details : null, o = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof ke) || t.code !== "projectLocked" || o === null || !b.project)
      throw t;
    const r = ci.get(b.project) ?? b.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await dj(b.project, o), await Rt(), ve(u("projects.recovered"));
  }
  if (await So.projectChanged(e), qc(), En(), ve(u("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await uj(b.project);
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
k.reload.addEventListener("click", () => {
  He("reload", async () => {
    await Rt(), ve(u("projects.refreshed"));
  }, "read");
});
k.newProject.addEventListener("click", () => {
  tr.setOpen(!1), yw.open();
});
let fn = null;
async function Sx() {
  const e = de.active;
  e && (di(), gr(null), fn = e.id, ps());
}
function Ep() {
  if (!de.active) {
    k.canvasEmpty.scrollTop = 0;
    return;
  }
  pn(), He("home", Sx, "read");
}
k.home.addEventListener("click", Ep);
Z("home-logo").addEventListener("click", Ep);
k.agents.addEventListener("click", () => {
  Nu.open();
});
const za = [
  ["add-text-section", "toolbar.textButton", k.addText],
  ["add-shape-section", "toolbar.elementsButton", k.addShape],
  ["add-upload-section", "toolbar.uploadsButton", k.addImage],
  ["add-template-section", "toolbar.templatesButton", k.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", k.addFonts]
];
function kx(e) {
  for (const t of [k.selectTool, k.addText, k.addShape, k.addImage, k.templatesToggle, k.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let Fa = "add-text-section", qm = !1, _u = !1;
function hn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Wc() {
  return hn() ? k.structure.classList.contains("mobile-open") : !k.structure.classList.contains("dock-closed");
}
function Vn(e) {
  e && Ks(!1, !1), hn() ? k.structure.classList.toggle("mobile-open", e) : (k.structure.classList.toggle("dock-closed", !e), b.project && Ds("dock", e ? "open" : "closed")), k.dockToggle.setAttribute("aria-expanded", String(Wc()));
}
function Uc() {
  return k.workspace.classList.contains("panels-hidden");
}
function Bu() {
  Ro(), Ks(!Uc());
}
function Ks(e, t = !0) {
  if (e === Uc() || e && k.canvas.hidden) return;
  const n = document.activeElement, o = k.templatesPanel, r = n instanceof HTMLElement && [k.addPanel, k.structure, k.inspector, document.getElementById("selection-tools-root"), k.selectTool.closest(".toolrail"), k.positionPopover, o].some((s) => s?.contains(n));
  k.workspace.classList.toggle("panels-hidden", e), b.project && Ds("panels", e ? "hidden" : "shown"), Y0(e), e && (Eo(!1), o.classList.contains("open") && (So.setOpen(!1), k.openTemplates.hidden = !1), r && (k.canvas.hidden ? k.panelsToggle.getClientRects().length > 0 ? k.panelsToggle : k.home : k.canvas).focus()), t && ve(e ? u("panels.hiddenStatus", { keys: bg("panels.toggle") }) : u("panels.shownStatus"));
}
let ya = null;
function Gs(e = "add-text-section", t = k.addText) {
  Ks(!1, !1), Fa = e, b.project && !hn() && Ds("drawer", e), Cs.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !k.addPanel.contains(n) ? ya = n : (k.addPanel.classList.contains("collapsed") || !ya) && (ya = t), k.addPanel.classList.remove("collapsed"), hn() && Vn(!1);
  const o = za.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  k.addPanelTitle.dataset.i18n = o, k.addPanelTitle.textContent = u(o);
  for (const [r] of za) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Kc(e === "add-template-section"), k.addPanel.scrollTop = 0, kx(t);
}
function Kc(e = !0) {
  const t = e && So.isVisible();
  So.setOpen(t), k.openTemplates.hidden = t;
}
function Bn() {
  b.project && !hn() && Ds("drawer", "closed"), Cs.setVisible(!1), k.addPanel.classList.add("collapsed"), kx(k.selectTool);
}
function gI() {
  const e = ya;
  Bn(), ya = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : k.canvas.hidden || k.canvas.focus();
}
k.addPanelClose.addEventListener("click", Bn);
k.addText.addEventListener("click", () => Gs("add-text-section", k.addText));
k.addShape.addEventListener("click", () => Gs("add-shape-section", k.addShape));
k.addImage.addEventListener("click", () => Gs("add-upload-section", k.addImage));
k.templatesToggle.addEventListener("click", () => Gs("add-template-section", k.templatesToggle));
k.addFonts.addEventListener("click", () => {
  He("fonts", () => Nr(), "read");
});
async function Nr(e = !1) {
  Gs("add-fonts-section", k.addFonts), await Cs.reload(), e && Cs.focusInstall();
}
async function vI(e) {
  try {
    return ((await lg()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Np extends Error {
}
async function yI(e) {
  const t = lt();
  if (!t) return;
  const n = jo();
  await ai(`add ${e}`, Is(t, []), (o, r) => bI(e, o, r), {
    done: ({ created: o }) => {
      const r = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ve(u("editor.addedText", { preset: u(r) }));
      const [s] = o ?? [];
      s && b.selection.join() === s && Er(s, n);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (o) => {
      o instanceof Np && Nr(!0).catch((r) => qt("fonts", r));
    }
  });
}
async function bI(e, t, n) {
  const o = await Ej(), r = (e === "caption" ? await vI(o) : void 0) ?? o[0];
  if (!r) throw new Np();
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
  return Rr(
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
    Re(n),
    !1,
    dt(n)
  );
}
async function wI(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: dw, width: uw } } : { fill: rp }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Rr(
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
    Re(n),
    !1,
    dt(n)
  );
}
async function xI(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Rr(
    t.project,
    at(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: rp
    },
    Re(n),
    !1,
    dt(n)
  );
}
k.addPanel.addEventListener("click", (e) => {
  const t = e.target, o = t.closest("[data-text-preset]")?.dataset.textPreset, r = lt();
  o && yI(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    xr(
      `add ${s}`,
      (i, c) => wI(s, i, c),
      r,
      () => ve(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && r && ei("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    xr("add path", (i, c) => xI(a, i, c), r, () => ve(u("editor.addedPath")));
  });
});
k.undo.addEventListener("click", () => Pp("undo"));
k.redo.addEventListener("click", () => Pp("redo"));
let Wm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Wm = t : (t || Wm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Pp(e) {
  if (uo.isOpen() || !b.project) return;
  const t = gt.lastWrite, n = uo.count(), o = [...Qi].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  Qi.add(s), Ns(), $r(e, async (a) => {
    t?.failed || uo.count() !== n || r && !r.done || (await jI(a, e), s.done = uo.count() === n);
  }, !0, "step").finally(() => {
    Qi.delete(s), Ns();
  });
}
function Um(e) {
  const t = e === "undo" ? k.undo : k.redo;
  t.disabled ? Pp(e) : Xt(t);
}
async function jI(e, t) {
  const n = en.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await Ex(e, t, r.take);
      } catch (a) {
        if (!Cx(a)) throw a;
      }
    const s = await Vu(e);
    if (!n?.find(s)) return Hu(e, t, s);
  }
  Hu(e, t, await Vu(e));
}
function Cx(e) {
  return e instanceof ke && e.code === "historyStepChanged";
}
async function Vu(e) {
  const t = await Nj(e);
  if (!t || t.undoStep === void 0) throw new ke("editorTooOld", "no steps", null);
  return t;
}
function Hu(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    en.get(e)?.none(t), ve(u(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  ap.close(), uo.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: SN(r),
      page: r.pageId === void 0 ? u("steps.pageList") : s < 0 ? u("steps.otherPage") : u("pages.pageName", { index: s + 1 }),
      by: en.get(e)?.isOwn(r.transaction) ? u("activity.you") : kN(r)
    }),
    confirm: () => {
      $r(t, async (a) => {
        if (a === e)
          try {
            await Ex(e, t, r.transaction);
          } catch (i) {
            if (!Cx(i)) throw i;
            Hu(e, t, await Vu(e), !0);
          }
      }, !0, "step");
    }
  }), He("follow", () => Rt(), "background");
}
async function Ex(e, t, n) {
  const o = qo(), r = jr(), s = b.document && Dt(b.document), a = await Pj(e, t, n);
  if (await Mc(e), b.project !== e) return;
  const i = tt.get(e)?.root, c = i && r ? Tj(i, o, qo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Mw(e, o, qo()), await Rt(c.page), ve(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ve(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Lc(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await $u(d ? s : null, a, () => Rt());
  }
}
k.exportButton.addEventListener("click", () => Yn.open());
Rj((e, t) => qu(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), lt);
Ij(SI);
function SI(e) {
  xr(
    "add asset",
    (t, n) => Nx(t, n, e, dt(n)),
    void 0,
    (t) => ve(u("uploads.addedVersion", { name: Uj(e), version: t.version }))
  );
}
function Nx(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = H1(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return Rr(e.project, at(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...r ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Re(t), !1, o);
}
async function Px(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Zu(e.project, at(e), n);
  if (!s || !a) throw new ke("editorTooOld", "no revision", null);
  if (r !== Re(t) || s !== dt(t)) throw new ke("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function Tx(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ue(t) && !Ws(n, Dt(b.document)));
    let c = n ? null : Is(t, []);
    if (n && !to(n, () => {
      c = Is(t, []);
    })) return a(new Error(u(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    ai(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? u("status.dialogOld") : d instanceof ke ? d.code === "malformedRequest" ? d.message : Bs(d) : d instanceof _a ? gw(d) : String(d)))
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
  hw.insert((t) => Tx("insert generated layer", e, null, async (n, o) => {
    const r = await Mj(n.project, at(n), t, Re(o), dt(o));
    return { ...r, created: [r.layer] };
  }, (n) => ve(u("generated.addedVersion", { version: n.version }))));
});
function qu(e, t, n, o = lt()) {
  e && xr(t === "svg" ? "add vector" : "add image", async (r, s) => {
    k.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Px(r, s, e);
    return Nx(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    ve(u("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    k.uploadFeedback.textContent = u(r ? "uploads.added" : "uploads.failed", { name: e.name });
  });
}
for (const e of ["dragenter", "dragover"])
  k.stageViewport.addEventListener(e, (t) => t.preventDefault());
k.stageViewport.addEventListener("drop", (e) => {
  e.preventDefault();
  const t = e.dataTransfer?.files[0];
  if (!t || !b.document) return;
  const n = k.canvas.getBoundingClientRect();
  if (e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) {
    qu(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const o = {
    x: (e.clientX - n.left) / n.width * b.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * b.document.canvas.height - 100
  };
  qu(t, t.type === "image/svg+xml" ? "svg" : "image", o);
});
function kI(e) {
  const t = jo();
  hn() && Bn(), Vn(!0), document.querySelector(`#layers .layer[data-id="${CSS.escape(e)}"]`) || (js = ""), eo("rename", [e]), fw = { id: e }, nr("layers", !0), document.activeElement?.matches(".layer-rename") && Ro(t);
}
function nr(e, t = !1) {
  Ss = e, b.project && Ds("view", e), Wt(t);
}
k.historyShortcut.addEventListener("click", () => nr("history"));
k.dockToggle.addEventListener("click", () => {
  const e = !Wc();
  Vn(e), e && (hn() && Bn(), k.layersTab.focus());
});
k.selectTool.addEventListener("click", () => {
  b.document && (Bn(), So.setOpen(!1), hn() && Vn(!1), k.canvas.focus());
});
k.positionClose.addEventListener("click", () => Eo(!1));
k.positionPopover.addEventListener("click", (e) => {
  const t = tn.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || to(t, () => CI(e)) || li(Ct());
});
function CI(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Fn().length > 0 && b.document) {
    const a = As(), i = lx(a);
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
    const f = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, m = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const h of Ct())
      f.push({ op: "move", id: h.id, dx: p - i.x, dy: m - i.y });
    Eo(!1), ZR(`place layer ${t.title.toLowerCase()}`, f);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || Fn().length === 0) return;
  const r = [...Fn()];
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
  s && (Eo(!1), be("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  Ha() && !k.positionPopover.contains(t) && !k.inspector.contains(t) && Eo(!1), Qt.isOpen() && !k.contextMenu.contains(t) && Qt.close();
});
k.openTemplates.addEventListener("click", () => {
  if (!So.isVisible()) {
    ve(u("editor.noSlotsHint")), Bn(), nr("properties"), Vn(!0);
    return;
  }
  Kc(!0), k.templatesPanel.scrollIntoView({ block: "nearest" });
});
k.templatesClose.addEventListener("click", () => Kc(!1));
k.zoomOut.addEventListener("click", () => Us(ri() / 1.2));
k.zoomIn.addEventListener("click", () => Us(ri() * 1.2));
k.zoomValue.addEventListener("click", () => Us(null));
k.zoom100.addEventListener("click", () => Us(1));
k.zoomFit.addEventListener("click", () => Us(null));
k.panelsToggle.addEventListener("click", Bu);
k.editCanvas.addEventListener("click", () => {
  Qt.close(), b.selection = [], Wt(), vt(), it(), nr("properties"), Ks(!1, !1), Vn(!0);
});
function Rx(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || ko.active || k.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * k.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  lI(n, e.clientX, e.clientY);
}
k.stageViewport.addEventListener("wheel", Rx, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Rx(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? k.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    k.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
k.stageViewport.addEventListener("scroll", () => {
  !b.document || k.canvas.hidden || !ii() || (Ot && (Ot.stale = !0), Co(), Ot || Hs(!0));
}, { passive: !0 });
function Ix() {
  k.structure.classList.remove("mobile-open"), hn() && (Cs.setVisible(!1), k.addPanel.classList.add("collapsed")), k.dockToggle.setAttribute("aria-expanded", String(Wc()));
}
const EI = new MutationObserver(_c);
for (const e of [k.workspace, k.addPanel, k.structure])
  EI.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Od = k.statusChromeRoot.querySelector(".notice-stack");
Od && new ResizeObserver(() => {
  const e = Od.offsetHeight;
  k.workspace.style.setProperty("--notice-height", `${e}px`), k.workspace.toggleAttribute("data-notice", e > 0), _c();
}).observe(Od);
window.addEventListener("resize", () => {
  _c(), Ix();
});
const NI = new ResizeObserver(_c);
NI.observe(k.stageViewport);
Ix();
let Os = !1, ss = null, Tp = !1, Mx = !1, fs = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Tp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Tp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Mx = Tp;
}, { capture: !0 });
k.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (fs = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
k.stageViewport.addEventListener("pointerleave", () => {
  fs = null;
});
k.canvas.addEventListener("blur", () => {
  delete k.canvas.dataset.pointerFocus;
});
function PI() {
  if (!fs) return !1;
  const e = document.elementFromPoint(fs.x, fs.y);
  return e !== null && k.stageViewport.contains(e);
}
function TI(e) {
  e.pointerType !== "touch" && (fs = { x: e.clientX, y: e.clientY }), !(!b.document || k.canvas.hidden) && (Hl(e.target) || (k.canvas.dataset.pointerFocus = "", document.activeElement !== k.canvas && k.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  ox(e) || e.code === "Space" && (Os && e.preventDefault(), Os = !1, k.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Os = !1, k.stageViewport.classList.remove("pan-ready"), ss?.();
});
k.stageViewport.addEventListener("pointerdown", (e) => {
  if (TI(e), e.button !== 1 && !(Os && e.button === 0)) {
    no();
    return;
  }
  e.preventDefault(), e.stopPropagation(), ss?.(), Ro();
  let t = { x: e.clientX, y: e.clientY };
  k.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (cI(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), k.stageViewport.classList.remove("panning"), ss === o && (ss = null), Ot && (no(), Co());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    }, i = Mb();
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => {
      window.removeEventListener("click", a, { capture: !0 }), i();
    }, 0);
  };
  ss = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const RI = K1(
  k.stage,
  k.overlay,
  () => !!(b.document && !b.drag && !Lt && !ko.active && !b.editingText && !Os && !ss && !Qt.isOpen() && !Ha()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Wt(), it(), vt());
  }
), II = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Ax = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function MI() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function AI(e) {
  if (!b.document || k.canvas.hidden || b.editingText || mt.isOpen() || Qt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Hl(t) || t.closest(Ax) ? !1 : t === k.canvas || !Mx && PI() ? !0 : k.stageViewport.contains(t) && !t.closest(II);
}
function Hl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Lx() {
  if (b.drag || Lt || b.editingText || mt.isOpen() || fr.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", f, p) => {
    const m = hg.find((h) => h.label === a);
    e.push({
      id: a,
      label: u(a),
      group: u(d),
      icon: i,
      run: c,
      keywords: f,
      now: p,
      hint: m ? bg(m.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => Xt(k.newProject)), t("settings.openButton", "ph-gear-six", () => Xt(k.settings)), t("shortcuts.title", "ph-keyboard", fr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => Xt(k.agents)), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => Nr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Ep), t("export.openButton", "ph-export", () => Xt(k.exportButton)), t("projects.reloadButton", "ph-arrows-clockwise", () => Xt(k.reload)), k.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => Um("undo")), k.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => Um("redo")), t("shortcuts.panelsToggle", "ph-sidebar", () => Xt(k.panelsToggle));
    const a = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => Xt(k.editCanvas), void 0, a), t("guides.add", "ph-line-segments", () => {
      Xt(k.editCanvas);
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", ap.open, void 0, `${a} grid columns layout ${u("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of Aj)
      t(c, d, () => Yl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        hn() && Bn(), Vn(!0), nr(i);
      });
    for (const [, i, c] of za)
      c !== k.addFonts && t(i, "ph-plus", () => Xt(c));
    for (const i of Vc(Ct(), eo("palette"))) {
      if (i.kind !== "item" || i.disabled) continue;
      const c = i.key === "context.rename" || i.key === "context.editText";
      t(i.key, i.icon, i.run, "editor.selectionTools", void 0, c);
    }
    t("canvas.zoomFitButton", "ph-corners-out", () => Xt(k.zoomFit), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: u("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => Us(i / 100)
      });
  }
  for (const a of de.all)
    e.push({
      id: `tab-${a.id}`,
      group: u("commands.open"),
      label: Hc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Vl(a.id);
      }
    });
  for (const a of yx) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Vl(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Ip(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of De(Ne(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: _x(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && Ap(i.id);
        }
      });
  const o = cp(), r = o?.type === "text" && Tt(o), s = tn.get("palette") ?? null;
  for (const a of Fo.families)
    e.push({
      id: `font-${a}`,
      group: u(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && to(s, () => {
          be("change font", { op: "update", id: o.id, fontFamily: a });
        }) : He("fonts", async () => {
          await Nr();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  Qt.close(), Eo(!1), fr.open(e);
}
Z("command-palette").addEventListener("click", Lx);
window.addEventListener("keydown", (e) => {
  if (fr.isOpen() || Gn.busy() || e.isComposing || e.defaultPrevented || mt.ownedKey()) return;
  if (ko.active) {
    e.preventDefault(), e.key === "Escape" && ko.cancel();
    return;
  }
  if (b.drag) {
    ox(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && MI()) return;
  const t = (m) => Xp(m, e).length > 0, n = e.target instanceof Element && e.target.closest(Ax);
  if (!n && !mt.isOpen() && !b.editingText && !b.drag && !Lt && (t("commands") || t("shortcuts") && !Hl(e.target))) {
    e.preventDefault(), t("commands") ? Lx() : fr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !mt.isOpen() && !Qt.isOpen()) return;
  if (e.key === "Escape" && Lt) {
    e.preventDefault(), kr();
    return;
  }
  const o = Xp("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Bu();
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && Sa(e.target, La()) !== null && !e.target.closest("form, .slot-row") || $c(e.target) && e.target !== Qe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && k.structure.contains(e.target) && !k.canvas.hidden) {
    e.preventDefault(), Ro(), k.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (Hl(e.target) && !a || $R.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === k.canvas && !k.canvas.hidden && !b.editingText && !mt.isOpen() && !Qt.isOpen() && !k.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Bu();
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!AI(e.target)) return;
    Os = !0, k.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (k.canvas.hidden) return;
    e.preventDefault(), Yl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), Xt(e.shiftKey ? k.redo : k.undo);
    return;
  }
  if (t("copy")) {
    e.preventDefault(), _l();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Ct().every(Tt) && _l() && Bl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), vx();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const m = Ct();
    m.length && m.every(Tt) && Sn("duplicate", m.map((h) => ({ op: "duplicate", id: h.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const m = Ct();
    if (e.shiftKey) {
      const h = m.length === 1 && m[0]?.type === "group" ? m[0] : null;
      h && be("ungroup", { op: "ungroup", id: h.id });
    } else m.length > 1 && m.every(Tt) && be("group", { op: "group", ids: m.map((h) => h.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const m = k.canvas.getBoundingClientRect();
    Da(m.left + m.width / 2, m.top + m.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (Qt.isOpen()) {
      Qt.close(), k.canvas.focus();
      return;
    }
    if (mt.isOpen()) {
      mt.close();
      return;
    }
    if (!k.addPanel.classList.contains("collapsed") && !Uc()) {
      e.preventDefault(), gI();
      return;
    }
    b.selection = [], Qt.close(), Eo(!1), Wt(), vt(), it();
    return;
  }
  const i = cp(), c = Ct();
  if (e.key === "Enter" && QN(e.target)) return;
  if (t("edit") && i?.type === "text" && Tt(i)) {
    e.preventDefault(), Er(i.id);
    return;
  }
  if (c.length === 0 || c.some((m) => !Tt(m))) return;
  if (t("delete")) {
    if (e.preventDefault(), XN()) return;
    Bl();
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
    const m = ix(c.map((v) => v.id)), h = lt();
    JN(), Sn("nudge selection", m.map((v) => ({ op: "move", id: v, dx: p[0], dy: p[1] })), h, zr(h, m));
  }
});
function ps() {
  pn(), Ks(!1, !1), nf(null), k.canvas.hidden = !0, k.canvasControlsRoot.hidden = !0, k.canvasHints.hidden = !0, dx(), rI(), jx(), Fa === "add-fonts-section" && Bn(), So.setOpen(!1), k.canvasEmpty.hidden = !1, zn.show(), qc(), os(k.undo, !1), os(k.redo, !1), k.version.textContent = "–", Wt(), vt(), it();
}
function Rp() {
  return de.size < xs ? !0 : (ve(u("home.tabLimit", { max: xs }), "error"), !1);
}
async function $x(e) {
  try {
    return await Gc(e), !0;
  } catch (t) {
    const n = t instanceof ke ? Bs(t) : String(t);
    return ve(u("home.createdClosed", { id: e, error: n }), "error"), zn.refresh(), !1;
  }
}
async function Ox(e, t) {
  try {
    await Promise.all([ga.pause(e), mr.pause(e), rf(e), _w()]);
    const n = await t();
    return ga.forget(e), mr.forget(e), zn.forget(e), ci.delete(e), n;
  } catch (n) {
    throw of(e), ga.resume(e), mr.resume(e), n;
  }
}
function Dx(e, t) {
  ei("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await Ox(e, () => Lj(e, n));
      ve(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, bR(e, o.project), dp(e), Jl(e, null), fn === e && (fn = o.project), of(o.project), wo()), await Gc(), r && de.active === r && (tr.setCurrentProject(o.project), await Rt()), En();
    });
  });
}
let Dd = null;
function Ip(e, t) {
  Dd?.stop();
  const n = Dd = gt.watchEdits(e);
  ei("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    Dd = null, He("copy project", async () => {
      if (n.refused) throw new ip(u("projects.notDuplicated", { reason: vw(n.refused.error) }));
      if (!Rp()) return;
      const r = await $j(e, o);
      await $x(r.id) && ve(u("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function zx(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = u("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await Ox(e, () => Oj(e)), await hI(e), ve(u("projects.deleted", { name: n })), await Gc();
  });
}
k.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (mt.isOpen() && mt.close(), Dx(e, b.document?.name ?? null));
});
k.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (mt.isOpen() && mt.close(), Ip(e, b.document?.name ?? null));
});
k.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (mt.isOpen() && mt.close(), zx(e, b.document?.name ?? null));
});
function ql(e = Oo + 1) {
  return Xl("", e, { sort: "modified" });
}
async function Fx() {
  try {
    tr.setPageSets(await fj());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Gc(e, t = !1) {
  e && (k.search.value = "");
  const n = k.search.value.trim(), o = await (n ? Xl(n) : ql());
  Mp(o.projects, n, o.unreadable), t || (Fx(), e ? await ui(e) : await zn.refresh(n ? void 0 : o));
}
function Mp(e, t, n = []) {
  Bx = tp({ projects: [...e], unreadable: [...n] }), t || (yx = e);
  for (const o of e) o.name && ci.set(o.id, o.name);
  tr.setProjects(e, t, b.project, n);
}
let Wl = [], po = [], fi = !1, ol = 0, rl = !1;
function _x(e, t) {
  if (e.name) return e.name;
  const n = Qu(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(o)} ${le(t + 1)}`;
}
function Km(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of De(Ne(e)).entries())
    t.set(o.id, _x(o, n));
  return t;
}
function Fr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Km(r)), t.get(r);
  }
  sj({
    agents: Wl,
    polling: fi,
    workspace: HE(po, ci, e ? void 0 : n),
    project: e && b.project ? qE(po, b.project, e.id, Ln, Km(e)) : []
  });
}
function Wu(e) {
  Wl = e, qd(e.length);
}
async function Gm(e) {
  return b.project !== e.project && await ui(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ve(u("activity.layerMissing"), "error"), !1) : !0;
}
function Ap(e, t = jo()) {
  const n = b.document && Sg(b.document, e);
  if (!n) {
    ve(u("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], Ro(t), vt(), it(), Wt(), hn() && Vn(!1), no();
  const o = ri(), r = qs();
  b.pan = {
    x: (k.stageViewport.clientWidth + r.left - r.right) / 2 - (n.x + n.width / 2) * o,
    y: (k.stageViewport.clientHeight + r.top - r.bottom) / 2 - (n.y + n.height / 2) * o
  }, kp(b.pan), Co(), k.canvas.focus({ preventScroll: !0 });
}
function LI(e) {
  const t = jo();
  $r("show page", async (n) => {
    if (await Lc(e.pageId), n !== e.project || b.project !== e.project || b.document?.id !== e.pageId || e.layerId !== null && !Sg(b.document, e.layerId)) {
      ve(u("activity.layerMissing"), "error");
      return;
    }
    if (Ro(t), e.layerId !== null) Ap(e.layerId, t);
    else if (e.canvas) {
      Xt(k.editCanvas);
      const o = () => document.querySelector("#canvas-margins-top");
      for (let r = 0; r < 60 && !o()?.getClientRects().length; r += 1)
        await new Promise((s) => requestAnimationFrame(s));
      o()?.focus(), o()?.scrollIntoView({ block: "center" });
    } else k.canvas.focus({ preventScroll: !0 });
    ve(u("export.reviewReturn"));
  }, !1);
}
H0({
  open() {
    if (!b.project) {
      zj();
      return;
    }
    hn() && Bn(), Vn(!0), nr("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    const t = jo();
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Gm(e) || Ap(e.layerId, t);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Gm(e)) throw new ip(Vd() === "error" ? Hd() : u("activity.layerMissing"));
        try {
          const t = await Dj(e.project, e.transaction, e.version);
          ve(u("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof ke && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Rt(), Lp(), new ke("agentStepChanged", "step not undone", null)) : t;
        }
        await Rt();
      }
    }, "write", e.project, !0);
  }
});
async function Lp() {
  const e = ++ol, t = po, n = Wl;
  try {
    const o = await Fj();
    if (e !== ol || o.type !== "snapshot") return;
    n === Wl && Wu(o.agents);
    const r = po;
    po = VE(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const i = po.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && ho(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Fr();
  } catch {
    e === ol && fi && Vx();
  }
}
function $I(e) {
  switch (e.type) {
    case "agents":
      Wu(e.agents), Vj(e.agents);
      return;
    case "snapshot":
      ol++, Wu(e.agents), po = e.activity.slice().reverse(), ho(rl), rl && (va(), Yn.changed(null)), rl = !0;
      break;
    case "project": {
      const t = e.activity;
      po = BE(po, t), Yn.changed(t.project);
      const n = b.project === t.project && Ko();
      if (ho(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && va(), n) return;
      break;
    }
    case "assets":
      ho(!1, e), Yn.changed(e.project, !0);
      break;
    case "workspace":
      va(), Yn.changed(null), Lp(), ho(!0);
      return;
  }
  Fr();
}
let Bx = "", Ym = !0;
async function Vx() {
  if (Ym)
    try {
      const { count: e } = await _j();
      (!rl || fi) && qd(e);
    } catch (e) {
      e instanceof ke && e.code.startsWith("http4") && (Ym = !1, qd(null));
    }
}
let Qe = null;
function OI(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === k.search || e.target instanceof Node && k.canvasEmpty.contains(e.target) || OI(e.target) && (Qe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Qe && !($c(Qe) && Qe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Qe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Qe && (Qe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Qe || !$c(Qe) || Qe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Qe = null);
}, !0);
function DI() {
  return Qe !== document.activeElement && (Qe = null), document.activeElement?.closest("[data-draft]") ? !0 : Qe instanceof HTMLInputElement && Qe.type === "number" && St?.form.contains(Qe) || Qe instanceof Element && Qe.closest("#guides-panel") ? !1 : Qe !== null;
}
function Hx() {
  return document.visibilityState === "visible" && !Gn.busy() && !fr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Lt && !Ot && !b.editingText && !DI() && Ta() && !document.body.classList.contains("stopped");
}
function Ko() {
  return !Eu && Hx();
}
const ln = /* @__PURE__ */ new Map();
let pi = !1, Uu = 0, Ku, Gu = !1, ra = 0;
function ho(e, t) {
  if (Ta()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !ln.has(n) && ln.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && ln.set(t.project, t), (!t || t.project !== b.project) && (pi = !0, Uu++), Yc();
  }
}
function Yc(e = 0) {
  Gu || document.visibilityState !== "visible" || !Ta() || !pi && !ln.size || (window.clearTimeout(Ku), !e && Ko() ? _I() : Ku = window.setTimeout(() => Yc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? ho(!1) : Yc(), b.project && document.visibilityState === "visible" && va();
});
async function zI(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, i = a ? Ln : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const c = await gt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await qa(t, at({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!Hx() || gt.size) {
      ln.get(t) === e && ln.set(t, { ...e });
      return;
    }
    const f = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (f) for (const p of [s, Dt(s)]) xg(p, dt(d));
    if (r === de.active)
      f ? Dw() : Or(d), o?.actor.kind === "agent" && o.version === Re(d) && X0([...o.created, ...o.changed], o.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = r.record;
      p.state.document = d, p.thumbnailRevision++;
      const m = new Set(De(Ne(d)).map(({ layer: h }) => h.id));
      p.state.selection = p.state.selection.filter((h) => m.has(h)), p.historySnapshot = null, de.markChanged(t), b.project || Fr(), En();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof ke && d.code === "noSuchProject") {
      pi = !0;
      return;
    }
    if (d instanceof ke && d.code === "noSuchPage") {
      r === de.active && Vs(t);
      return;
    }
    throw d;
  }
}
async function FI() {
  const e = Uu, t = k.search.value.trim(), n = await ql();
  if (!Ko()) return;
  if (zn.refresh(n, !0), !k.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Xl(t) : n;
    if (!Ko() || t !== k.search.value.trim()) return;
    tp(s) !== Bx && Mp(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Oo + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await ql(r)).projects, !Ko()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !ln.has(s) && ln.set(s, { project: s, documentId: i.id });
  }
  e === Uu && (pi = !1);
}
async function _I() {
  Gu = !0;
  try {
    const e = b.project && ln.get(b.project), t = [...ln.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Ko()) break;
      ln.get(n.project) === n && (await zI(n), ln.get(n.project) === n && Ko() && ln.delete(n.project));
    }
    pi && Ko() && await FI(), ra = 0;
  } catch {
    ra = Math.min(5e3, ra ? ra * 2 : 300);
  } finally {
    Gu = !1, Yc(ra);
  }
}
const BI = WE({
  receive: $I,
  polling(e) {
    fi = e, Fr(), va(), Yn.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (Lp(), ho(!1), b.project && tt.get(b.project) && Vs(b.project));
  }
});
k.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && He("stop", async () => {
    await Bj(), BI(), window.clearTimeout(Ku), k.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(u("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([eR, QT]), n = Qf(t).projects.length === 0 ? requestAnimationFrame(() => zn.showLoading()) : null, o = await ZT;
  n !== null && cancelAnimationFrame(n), k.shutdown.hidden = !e.canShutdown, Ps = rN(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Fx();
  Vx(), xw();
  const s = "error" in o ? null : o;
  s && Mp(s.projects, "", s.unreadable);
  const a = await yP();
  if (await mI(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await Sx(), de.active || (En(), qc(), "error" in o ? zn.showError(o.error) : zn.show(o)), await Promise.all([r, uR]), a) {
    const i = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? ve(`${u("updates.partial")}${i}`, "error") : (_b(), ve(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ve(u("status.ready", { version: e.version }));
}, "read");
