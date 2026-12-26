import { m as Gm, n as zd, c as No, u as ut, a as Ul, b as Ym, d as Gx, O as rl, g as Pr, F as Yx, e as Xx, f as Xm, A as Jm, P as dn, i as Jx, h as Kl, j as Yu, C as Zm, k as Qm, l as eg, R as tg, o as ng, s as og, p as Zx, q as Qx, r as e0, t as t0, v as n0, w as o0, x as r0, y as s0, z as a0, B as i0, D as Fp, E as l0, G as ed, H as c0, I as d0, J as u0, K as _p, L as Bp, M as f0, N as sl, Q as ke, S as p0, T as Re, U as al, V as h0, W as vr, X as Vp, Y as rg, Z as Fa, _ as Fd, $ as sg, a0 as Qo, a1 as m0, a2 as il, a3 as Gl, a4 as _d, a5 as g0, a6 as ag, a7 as v0, a8 as Hp, a9 as y0, aa as b0, ab as w0, ac as qp, ad as ig, ae as Wp, af as lg, ag as Tr, ah as _a, ai as cg, aj as Yl, ak as Ba, al as x0, am as Xu, an as Ju, ao as Up, ap as dg, aq as Oi, ar as Rn, as as j0, at as S0, au as ug, av as k0, aw as Zu, ax as C0, ay as E0, az as N0, aA as P0, aB as fg, aC as ca, aD as Kp, aE as De, aF as Ne, aG as va, aH as ll, aI as T0, aJ as R0, aK as Gp, aL as I0, aM as Qu, aN as M0, aO as pg, aP as da, aQ as Bd, aR as Xl, aS as cl, aT as oo, aU as A0, aV as oa, aW as $s, aX as hg, aY as L0, aZ as $0, a_ as Vd, a$ as Hd, b0 as O0, b1 as D0, b2 as z0, b3 as mg, b4 as yr, b5 as gg, b6 as F0, b7 as Yp, b8 as _0, b9 as B0, ba as V0, bb as H0, bc as Xp, bd as q0, be as W0, bf as Va, bg as U0, bh as vg, bi as dt, bj as Rr, bk as yg, bl as Ha, bm as bg, bn as K0, bo as G0, bp as Y0, bq as wg, br as X0, bs as J0, bt as ef, bu as Z0, bv as tf, bw as Q0, bx as ej, by as xg, bz as tj, bA as jg, bB as nf, bC as nj, bD as of, bE as oj, bF as rj, bG as Jp, bH as sj, bI as aj, bJ as Sg, bK as ij, bL as lj, bM as kg, bN as cj, bO as Cg, bP as dj, bQ as rf, bR as Eg, bS as uj, bT as sf, bU as fj, bV as qa, bW as pj, bX as Ng, bY as Pg, bZ as hj, b_ as mj, b$ as af, c0 as gj, c1 as Jl, c2 as vj, c3 as yj, c4 as bj, c5 as Tg, c6 as wj, c7 as xj, c8 as jj, c9 as Zp, ca as Rg, cb as Ig, cc as Sj, cd as kj, ce as Cj, cf as Ej, cg as Nj, ch as Pj, ci as Tj, cj as Rj, ck as Ij, cl as Mj, cm as Aj, cn as Lj, co as $j, cp as Oj, cq as Dj, cr as qd, cs as zj, ct as Fj, cu as _j, cv as Bj, cw as Vj, cx as Hj } from "./chunk-main.js";
import { K as dl, r as g, M as qj, z as Zl, p as ps, t as Yn, N as Wj, O as Uj, f as we, u as ce, C as Mg, F as Ir, Q as lf, j as l, B as re, a as _e, c as qe, x as et, b as Sn, S as cn, E as Kj, i as bo, V as Ql, D as ul, P as Jt, v as cf, W as Ag, X as Gj, Y as Yj, Z as Xj, _ as df, $ as uf, U as Zn, a0 as er, d as $t, w as Kt, g as Ct, k as We, I as bn, a1 as fl, l as Jj, H as ec, a2 as Os, h as Lg, a3 as Zj, e as tc, A as Ln, R as Jr, a4 as Qp, a5 as Di, L as $g, m as Be, n as Ae, T as G, o as te, G as je, a6 as Qj, J as pl } from "./chunk-mantine-root.js";
import { u as eS, I as mn, T as eh, S as me } from "./chunk-Title.js";
import { t as f, formatNumber as le, formatCount as Fe, formatTime as tS, getLocale as Go, readNumber as Og, numberText as nS, setLocale as oS } from "./i18n.js";
function hl(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function rS(e, t) {
  return e in t ? dl(t[e]) : dl(e);
}
function sS(e, t) {
  const n = e.map((o) => ({
    value: o,
    px: rS(o, t)
  }));
  return n.sort((o, r) => o.px - r.px), n;
}
function as(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Vo(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function aS(e, t) {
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
  } : t, a = ts(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), h = g.useMemo(() => {
    const u = Object.assign((...p) => {
      window.clearTimeout(i.current), d.current = p;
      const m = u._isFirstCall;
      u._isFirstCall = !1;
      function v() {
        window.clearTimeout(i.current), window.clearTimeout(c.current), i.current = 0, c.current = 0, u._isFirstCall = !0, u._hasPendingCallback = !1;
      }
      function w() {
        s !== void 0 && c.current === 0 && (c.current = window.setTimeout(() => {
          if (i.current !== 0) {
            const S = d.current;
            v(), a(...S);
          }
        }, s));
      }
      if (r && m) {
        a(...p);
        const S = () => {
          v();
        }, j = () => {
          i.current !== 0 && (v(), a(...p));
        }, C = () => {
          v();
        };
        u.flush = j, u.cancel = C, i.current = window.setTimeout(S, n), w();
        return;
      }
      if (r && !m) {
        u._hasPendingCallback = !0;
        const S = () => {
          i.current !== 0 && (v(), a(...p));
        }, j = () => {
          v();
        };
        u.flush = S, u.cancel = j;
        const C = () => {
          v();
        };
        i.current = window.setTimeout(C, n), w();
        return;
      }
      u._hasPendingCallback = !0;
      const x = () => {
        i.current !== 0 && (v(), a(...p));
      }, y = () => {
        v();
      };
      u.flush = x, u.cancel = y, i.current = window.setTimeout(x, n), w();
    }, {
      flush: () => {
      },
      cancel: () => {
      },
      isPending: () => u._hasPendingCallback,
      _isFirstCall: !0,
      _hasPendingCallback: !1
    });
    return u;
  }, [
    a,
    n,
    r,
    s
  ]);
  return g.useEffect(() => () => {
    o ? h.flush() : h.cancel();
  }, [h, o]), h;
}
function iS(e, t) {
  return qj("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const lS = (e) => (e + 1) % 1e6;
function cS() {
  const [, e] = g.useReducer(lS, 0);
  return e;
}
function dS(e, t, n) {
  const o = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, o, n), () => window.removeEventListener(e, o, n)), [e]);
}
function Dg(e) {
  return {
    x: Vo(e.x, 0, 1),
    y: Vo(e.y, 0, 1)
  };
}
function zg(e, t, n = "ltr") {
  const o = g.useRef(!1), r = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (o.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const h = ({ x: j, y: C }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (o.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const I = Vo((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? I : 1 - I,
                y: Vo((C - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, u = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", S, { passive: !1 }), document.addEventListener("touchend", v);
      }, p = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", S), document.removeEventListener("touchend", v);
      }, m = () => {
        !r.current && o.current && (r.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), u());
      }, v = () => {
        r.current && o.current && (r.current = !1, c(!1), p(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, w = (j) => {
        m(), j.preventDefault(), x(j);
      }, x = (j) => h({
        x: j.clientX,
        y: j.clientY
      }), y = (j) => {
        j.cancelable && j.preventDefault(), m(), S(j);
      }, S = (j) => {
        j.cancelable && j.preventDefault(), h({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", w), d?.addEventListener("touchstart", y, { passive: !1 }), a.current = () => {
        p(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", w), d.removeEventListener("touchstart", y));
      };
    }, [n, e]),
    active: i
  };
}
function uS(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!aS(e[n], t[n])) return !1;
  return !0;
}
function fS(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return uS(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function th(e, t) {
  g.useEffect(e, fS(t));
}
function pS(e, t, n = { autoInvoke: !1 }) {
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
function hS(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function mS() {
  const [e, t] = g.useState(!1);
  return Zl(() => {
    t(typeof window < "u" && !gS() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function gS() {
  return navigator.userAgent.includes("OPR");
}
function vS(e, t, n) {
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
function yS() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function bS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function td(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function ml(e) {
  return typeof e == "number" && e > 0;
}
function wS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [h, u] = g.useState(r ? {} : a), [p, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    Yn.flushSync(() => u(j));
  }, w = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? bS(j);
    return { transition: `height ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, y = g.useRef(0);
  ps(() => {
    y.current += 1;
    const j = y.current, C = () => y.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !C() || !d.current || (Yn.flushSync(() => m("entering")), w({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const E = td(d);
        if (!ml(E)) {
          v({}), m("entered"), c();
          return;
        }
        w({
          ...x(E),
          height: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !d.current) return;
      Yn.flushSync(() => m("exiting"));
      const E = td(d);
      if (!ml(E)) {
        v(a), m("exited"), c();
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
        C === h.height ? v({}) : w({ height: C }), m("entered"), c();
      } else h.height === 0 && (v(a), m("exited"), c());
  };
  return {
    state: p,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Gm(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...h
      }
    })
  };
}
function xS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function nd(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function jS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: o, expanded: r, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => o?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [h, u] = g.useState(r ? {} : a), [p, m] = g.useState(r ? "entered" : "exited"), v = (j) => {
    Yn.flushSync(() => u(j));
  }, w = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? xS(j);
    return { transition: `width ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, y = g.useRef(0);
  ps(() => {
    y.current += 1;
    const j = y.current, C = () => y.current === j;
    e !== 0 && i(), r ? window.requestAnimationFrame(() => {
      !C() || !d.current || (Yn.flushSync(() => m("entering")), w({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const E = nd(d);
        if (!ml(E)) {
          v({}), m("entered"), c();
          return;
        }
        w({
          ...x(E),
          width: E
        });
      }));
    }) : window.requestAnimationFrame(() => {
      if (!C() || !d.current) return;
      Yn.flushSync(() => m("exiting"));
      const E = nd(d);
      if (!ml(E)) {
        v(a), m("exited"), c();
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
        C === h.width ? v({}) : w({ width: C }), m("entered"), c();
      } else h.width === 0 && (v(a), m("exited"), c());
  };
  return {
    state: p,
    getCollapseProps: (j) => ({
      "aria-hidden": !r,
      inert: !r,
      ref: Gm(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...h
      }
    })
  };
}
function Fg() {
  return typeof process < "u" && process.env, "development";
}
function _g(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const o = JSON.stringify(n);
    if (t.has(o)) return t.get(o);
    const r = e(...n);
    return t.set(o, r), r;
  };
}
function SS(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function zi(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const o = t.querySelectorAll("*");
  for (let r = 0; r < o.length; r += 1) {
    const s = o[r];
    if (s.shadowRoot) {
      const a = zi(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function ro(e, t = document) {
  const n = [], o = t.querySelectorAll(e);
  n.push(...Array.from(o));
  const r = t.querySelectorAll("*");
  for (let s = 0; s < r.length; s += 1) {
    const a = r[s];
    if (a.shadowRoot) {
      const i = ro(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function qn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Wa(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function nh(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((o) => o.remove());
}
function kS({ keepTransitions: e } = {}) {
  const t = g.useRef(zd), n = g.useRef(-1), o = g.use(Wj), r = Uj(), s = g.useRef(r?.());
  if (!o) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (u) => {
    o.setColorScheme(u), t.current = e ? () => {
    } : nh(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    o.clearColorScheme(), t.current = e ? () => {
    } : nh(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = iS("light", { getInitialValueInEffect: !1 }), d = o.colorScheme === "auto" ? c : o.colorScheme, h = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: o.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: h
  };
}
function gl(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, o) => ({
    ...n,
    ...gl(o, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const CS = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Bg = we((e) => {
  const { children: t, expanded: n, transitionDuration: o, transitionTimingFunction: r, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: h, ref: u, orientation: p, ...m } = ce("Collapse", CS, e), v = Mg(), w = Ir(), x = lf(), y = w.respectReducedMotion && x ? 0 : o, S = (p === "horizontal" ? jS : wS)({
    expanded: n,
    transitionDuration: y,
    transitionTimingFunction: r,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (y === 0)
    return d === !0 && (h === "display-none" || v !== "test") ? h === "display-none" ? /* @__PURE__ */ l.jsx(re, {
      ...m,
      style: {
        ...gl(s, w),
        ...n ? {} : { display: "none" }
      },
      ref: u,
      children: t
    }) : /* @__PURE__ */ l.jsx(g.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(re, {
        ...m,
        style: s,
        ref: u,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(re, {
      ...m,
      style: s,
      ref: u,
      children: t
    }) : null;
  const j = S.state === "exited";
  let C;
  return d === !1 ? C = j ? null : t : d === !0 ? C = h === "display-none" ? t : /* @__PURE__ */ l.jsx(g.Activity, {
    mode: j ? "hidden" : "visible",
    children: t
  }) : C = t, /* @__PURE__ */ l.jsx(re, {
    ...m,
    ...S.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${y}ms ${r}` : "none",
        ...gl(s, w),
        ...d && h === "display-none" && j ? { display: "none" } : {}
      },
      ref: u
    }),
    children: C
  });
});
Bg.displayName = "@mantine/core/Collapse";
const [ES, kn] = No("ScrollArea.Root component was not found in tree");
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
function NS(e) {
  const { style: t, ...n } = e, o = kn(), [r, s] = g.useState(0), [a, i] = g.useState(0), c = !!(r && a);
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
function PS(e) {
  const t = kn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(NS, { ...e }) : null;
}
const TS = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Vg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: o, getStyles: r, ref: s, ...a } = ce("ScrollAreaRoot", TS, e), [i, c] = g.useState(null), [d, h] = g.useState(null), [u, p] = g.useState(null), [m, v] = g.useState(null), [w, x] = g.useState(null), [y, S] = g.useState(0), [j, C] = g.useState(0), [E, I] = g.useState(!1), [A, R] = g.useState(!1), $ = ut(s, c);
  return /* @__PURE__ */ l.jsx(ES, {
    value: {
      type: t,
      scrollHideDelay: n,
      scrollArea: i,
      viewport: d,
      onViewportChange: h,
      content: u,
      onContentChange: p,
      scrollbarX: m,
      onScrollbarXChange: v,
      scrollbarXEnabled: E,
      onScrollbarXEnabledChange: I,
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
Vg.displayName = "@mantine/core/ScrollAreaRoot";
function Hg(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function oc(e) {
  const t = Hg(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, o = (e.scrollbar.size - n) * t;
  return Math.max(o, 18);
}
function qg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const o = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + o * (n - e[0]);
  };
}
function RS(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function oh(e, t, n = "ltr") {
  const o = oc(t), r = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - r, a = t.content - t.viewport, i = s - o, c = RS(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return qg([0, a], [0, i])(c);
}
function IS(e, t, n, o = "ltr") {
  const r = oc(n), s = r / 2, a = t || s, i = r - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, h = n.content - n.viewport, u = o === "ltr" ? [0, h] : [h * -1, 0];
  return qg([c, d], u)(e);
}
function Wg(e, t) {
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
const [MS, Ug] = No("ScrollAreaScrollbar was not found in tree");
function Kg(e) {
  const { sizes: t, hasThumb: n, onThumbChange: o, onThumbPointerUp: r, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: h, ...u } = e, p = kn(), [m, v] = g.useState(null), w = ut(h, v), x = g.useRef(null), y = g.useRef(""), { viewport: S } = p, j = t.content - t.viewport, C = g.useEffectEvent(c), E = ts(a), I = nc(d, 10), A = (R) => {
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
      m?.contains(T) && C($, j);
    };
    return document.addEventListener("wheel", R, { passive: !1 }), () => document.removeEventListener("wheel", R, { passive: !1 });
  }, [
    S,
    m,
    j
  ]), g.useEffect(E, [t, E]), Yo(m, I), Yo(p.content, I), /* @__PURE__ */ l.jsx(MS, {
    value: {
      scrollbar: m,
      hasThumb: n,
      onThumbChange: ts(o),
      onThumbPointerUp: ts(r),
      onThumbPositionChange: E,
      onThumbPointerDown: ts(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...u,
      ref: w,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...u.style
      },
      onPointerDown: dr(e.onPointerDown, (R) => {
        R.preventDefault(), R.button === 0 && (R.target.setPointerCapture(R.pointerId), x.current = m.getBoundingClientRect(), y.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(R));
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
const Gg = (e) => {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = kn(), [i, c] = g.useState(), d = g.useRef(null), h = ut(r, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(Kg, {
    "data-orientation": "horizontal",
    ...s,
    ref: h,
    sizes: t,
    style: {
      ...o,
      "--sa-thumb-width": `${oc(t)}px`
    },
    onThumbPointerDown: (u) => e.onThumbPointerDown(u.x),
    onDragScroll: (u) => e.onDragScroll(u.x),
    onWheelScroll: (u, p) => {
      if (a.viewport) {
        const m = a.viewport.scrollLeft + u.deltaX;
        e.onWheelScroll(m), Wg(m, p) && u.preventDefault();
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
Gg.displayName = "@mantine/core/ScrollAreaScrollbarX";
function Yg(e) {
  const { sizes: t, onSizesChange: n, style: o, ref: r, ...s } = e, a = kn(), [i, c] = g.useState(), d = g.useRef(null), h = ut(r, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(Kg, {
    ...s,
    "data-orientation": "vertical",
    ref: h,
    sizes: t,
    style: {
      "--sa-thumb-height": `${oc(t)}px`,
      ...o
    },
    onThumbPointerDown: (u) => e.onThumbPointerDown(u.y),
    onDragScroll: (u) => e.onDragScroll(u.y),
    onWheelScroll: (u, p) => {
      if (a.viewport) {
        const m = a.viewport.scrollTop + u.deltaY;
        e.onWheelScroll(m), Wg(m, p) && u.preventDefault();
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
Yg.displayName = "@mantine/core/ScrollAreaScrollbarY";
function rc(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: o } = Ul(), r = kn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Hg(i.viewport, i.content), h = {
    ...n,
    sizes: i,
    onSizesChange: c,
    hasThumb: d > 0 && d < 1,
    onThumbChange: (p) => {
      s.current = p;
    },
    onThumbPointerUp: () => {
      a.current = 0;
    },
    onThumbPointerDown: (p) => {
      a.current = p;
    }
  }, u = (p, m) => IS(p, a.current, i, m);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(Gg, {
    ...h,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const p = r.viewport.scrollLeft, m = oh(p, i, o);
        s.current.style.transform = `translate3d(${m}px, 0, 0)`;
      }
    },
    onWheelScroll: (p) => {
      r.viewport && (r.viewport.scrollLeft = p);
    },
    onDragScroll: (p) => {
      r.viewport && (r.viewport.scrollLeft = u(p, o));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(Yg, {
    ...h,
    onThumbPositionChange: () => {
      if (r.viewport && s.current) {
        const p = r.viewport.scrollTop, m = oh(p, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${m}px, 0)`;
      }
    },
    onWheelScroll: (p) => {
      r.viewport && (r.viewport.scrollTop = p);
    },
    onDragScroll: (p) => {
      r.viewport && (r.viewport.scrollTop = u(p));
    }
  }) : null;
}
rc.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function ff(e) {
  const t = kn(), { forceMount: n, ...o } = e, [r, s] = g.useState(!1), a = e.orientation === "horizontal", i = nc(() => {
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
function Xg(e) {
  const { forceMount: t, ...n } = e, o = kn(), [r, s] = g.useState(!1);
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
Xg.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function AS(e) {
  const { forceMount: t, ...n } = e, o = kn(), r = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = nc(() => a("idle"), 100);
  return g.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), o.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, o.scrollHideDelay]), g.useEffect(() => {
    const { viewport: c } = o, d = r ? "scrollLeft" : "scrollTop";
    if (c) {
      let h = c[d];
      const u = () => {
        const p = c[d];
        h !== p && (a("scrolling"), i()), h = p;
      };
      return c.addEventListener("scroll", u), () => c.removeEventListener("scroll", u);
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
  const { forceMount: t, ...n } = e, o = kn(), { onScrollbarXEnabledChange: r, onScrollbarYEnabledChange: s } = o, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? r(!0) : s(!0), () => {
    a ? r(!1) : s(!1);
  }), [
    a,
    r,
    s
  ]), o.type === "hover" ? /* @__PURE__ */ l.jsx(Xg, {
    ...n,
    forceMount: t
  }) : o.type === "scroll" ? /* @__PURE__ */ l.jsx(AS, {
    ...n,
    forceMount: t
  }) : o.type === "auto" ? /* @__PURE__ */ l.jsx(ff, {
    ...n,
    forceMount: t
  }) : o.type === "always" ? /* @__PURE__ */ l.jsx(rc, { ...n }) : null;
}
Wd.displayName = "@mantine/core/ScrollAreaScrollbar";
function LS(e, t = () => {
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
function Jg(e) {
  const { style: t, ref: n, ...o } = e, r = kn(), s = Ug(), { onThumbPositionChange: a } = s, i = ut(n, s.onThumbChange), c = g.useRef(void 0), d = nc(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: h } = r;
    if (h) {
      const u = () => {
        if (d(), !c.current) {
          const p = LS(h, a);
          c.current = p, a();
        }
      };
      return a(), h.addEventListener("scroll", u), () => h.removeEventListener("scroll", u);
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
    onPointerDownCapture: dr(e.onPointerDownCapture, (h) => {
      const u = h.target.getBoundingClientRect(), p = h.clientX - u.left, m = h.clientY - u.top;
      s.onThumbPointerDown({
        x: p,
        y: m
      });
    }),
    onPointerUp: dr(e.onPointerUp, s.onThumbPointerUp)
  });
}
Jg.displayName = "@mantine/core/ScrollAreaThumb";
function Ud(e) {
  const { forceMount: t, ...n } = e, o = Ug();
  return t || o.hasThumb ? /* @__PURE__ */ l.jsx(Jg, { ...n }) : null;
}
Ud.displayName = "@mantine/core/ScrollAreaThumb";
function Zg({ children: e, style: t, ref: n, onWheel: o, ...r }) {
  const s = kn(), a = ut(n, s.onViewportChange), i = (c) => {
    if (o?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: h, clientHeight: u, scrollWidth: p, clientWidth: m } = s.viewport, v = d < 1, w = d >= h - u - 1;
      p > m && (v || w) && c.stopPropagation();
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
Zg.displayName = "@mantine/core/ScrollAreaViewport";
var pf = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const Qg = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, ev = qe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: o }) => {
  let r = n;
  return n && o && (o === "x" ? r = `${n} auto` : o === "y" && (r = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": et(t),
    "--scrollarea-over-scroll-behavior": r
  } };
}), to = we((e) => {
  const t = ce("ScrollArea", Qg, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: h, viewportProps: u, viewportRef: p, onScrollPositionChange: m, children: v, offsetScrollbars: w, scrollbars: x, onBottomReached: y, onTopReached: S, onLeftReached: j, onRightReached: C, overscrollBehavior: E, startScrollPosition: I, verticalScrollbarPosition: A, attributes: R, ...$ } = t, [T, B] = g.useState(!1), [z, _] = g.useState(!1), [O, q] = g.useState(!1), F = g.useRef(!0), M = g.useRef(!1), N = g.useRef(!0), P = g.useRef(!1), D = _e({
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
    varsResolver: ev
  }), H = g.useRef(null), [L, V] = g.useState(null), W = g.useCallback((ee) => {
    V((ue) => ue === ee ? ue : ee);
  }, []), Q = Ym([
    p,
    H,
    W
  ]);
  return Yo(w === "present" ? L : null, () => {
    const ee = H.current;
    ee && (_(ee.scrollHeight > ee.clientHeight), q(ee.scrollWidth > ee.clientWidth));
  }), Zl(() => {
    I && H.current && H.current.scrollTo({
      left: I.x ?? 0,
      top: I.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Vg, {
    getStyles: D,
    type: d === "never" ? "always" : d,
    scrollHideDelay: h,
    scrollbars: x,
    ...D("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(Zg, {
        ...u,
        ...D("viewport", { style: u?.style }),
        ref: Q,
        "data-offset-scrollbars": w === !0 ? "xy" : w || void 0,
        "data-scrollbars": x || void 0,
        "data-vertical-scrollbar-position": A || void 0,
        "data-horizontal-hidden": w === "present" && !O ? "true" : void 0,
        "data-vertical-hidden": w === "present" && !z ? "true" : void 0,
        onScroll: (ee) => {
          u?.onScroll?.(ee), m?.({
            x: ee.currentTarget.scrollLeft,
            y: ee.currentTarget.scrollTop
          });
          const { scrollTop: ue, scrollHeight: pe, clientHeight: Le, scrollLeft: se, scrollWidth: X, clientWidth: ae } = ee.currentTarget, he = ue - (pe - Le) >= -0.8, Ce = ue === 0;
          he && !M.current && y?.(), Ce && !F.current && S?.(), M.current = he, F.current = Ce;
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
      /* @__PURE__ */ l.jsx(PS, {
        ...D("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": T || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
to.displayName = "@mantine/core/ScrollArea";
const hf = we((e) => {
  const { children: t, classNames: n, styles: o, scrollbarSize: r, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: h, onScrollPositionChange: u, unstyled: p, variant: m, viewportProps: v, scrollbars: w, style: x, vars: y, onBottomReached: S, onTopReached: j, startScrollPosition: C, verticalScrollbarPosition: E, onOverflowChange: I, ...A } = ce("ScrollAreaAutosize", Qg, e), R = g.useRef(null), [$, T] = g.useState(null), B = g.useCallback((F) => {
    T((M) => M === F ? M : F);
  }, []), z = Ym([
    h,
    R,
    B
  ]), _ = g.useRef(!1), O = g.useRef(!1), q = g.useEffectEvent(() => {
    const F = R.current;
    if (!F || !I) return;
    const M = F.scrollHeight > F.clientHeight;
    M !== _.current && (O.current ? I(M) : (O.current = !0, M && I(!0)), _.current = M);
  });
  return Yo(I ? $ : null, q), /* @__PURE__ */ l.jsx(re, {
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
      children: /* @__PURE__ */ l.jsx(to, {
        classNames: n,
        styles: o,
        scrollHideDelay: s,
        scrollbarSize: r,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: z,
        onScrollPositionChange: u,
        unstyled: p,
        variant: m,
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
to.classes = pf;
to.varsResolver = ev;
hf.displayName = "@mantine/core/ScrollAreaAutosize";
hf.classes = pf;
to.Autosize = hf;
const $S = {
  duration: 100,
  transition: "fade"
};
function rh(e, t) {
  return {
    ...$S,
    ...t,
    ...e
  };
}
const [OS, Po] = No("ModalBase component was not found in tree");
function DS({ opened: e, transitionDuration: t }) {
  const [n, o] = g.useState(e), r = g.useRef(-1), s = lf() ? 0 : t;
  return g.useEffect(() => (e ? (o(!0), window.clearTimeout(r.current)) : s === 0 ? o(!1) : r.current = window.setTimeout(() => o(!1), s), () => window.clearTimeout(r.current)), [e, s]), n;
}
function zS({ id: e, transitionProps: t, opened: n, trapFocus: o, closeOnEscape: r, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = Sn(e), [d, h] = g.useState(!1), [u, p] = g.useState(!1), m = typeof t?.duration == "number" ? t?.duration : 200, v = DS({
    opened: n,
    transitionDuration: m
  });
  return dS("keydown", (w) => {
    w.key === "Escape" && r && !w.isComposing && n && !i?.has(w) && w.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(w), s());
  }, { capture: !0 }), Gx({
    opened: n,
    shouldReturnFocus: o && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: u,
    shouldLockScroll: v,
    setTitleMounted: h,
    setBodyMounted: p
  };
}
var Un = function() {
  return Un = Object.assign || function(t) {
    for (var n, o = 1, r = arguments.length; o < r; o++) {
      n = arguments[o];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Un.apply(this, arguments);
};
function tv(e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
function FS(e, t, n) {
  if (n || arguments.length === 2) for (var o = 0, r = t.length, s; o < r; o++)
    (s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Fi = "right-scroll-bar-position", _i = "width-before-scroll-bar", _S = "with-scroll-bars-hidden", BS = "--removed-body-scroll-bar-size";
function od(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function VS(e, t) {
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
var HS = typeof window < "u" ? g.useLayoutEffect : g.useEffect, sh = /* @__PURE__ */ new WeakMap();
function qS(e, t) {
  var n = VS(null, function(o) {
    return e.forEach(function(r) {
      return od(r, o);
    });
  });
  return HS(function() {
    var o = sh.get(n);
    if (o) {
      var r = new Set(o), s = new Set(e), a = n.current;
      r.forEach(function(i) {
        s.has(i) || od(i, null);
      }), s.forEach(function(i) {
        r.has(i) || od(i, a);
      });
    }
    sh.set(n, e);
  }, [e]), n;
}
function WS(e) {
  return e;
}
function US(e, t) {
  t === void 0 && (t = WS);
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
        var h = a;
        a = [], h.forEach(s);
      }, d = function() {
        return Promise.resolve().then(c);
      };
      d(), n = {
        push: function(h) {
          a.push(h), d();
        },
        filter: function(h) {
          return a = a.filter(h), n;
        }
      };
    }
  };
  return r;
}
function KS(e) {
  e === void 0 && (e = {});
  var t = US(null);
  return t.options = Un({ async: !0, ssr: !1 }, e), t;
}
var nv = function(e) {
  var t = e.sideCar, n = tv(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = t.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return g.createElement(o, Un({}, n));
};
nv.isSideCarExport = !0;
function GS(e, t) {
  return e.useMedium(t), nv;
}
var ov = KS(), rd = function() {
}, sc = g.forwardRef(function(e, t) {
  var n = g.useRef(null), o = g.useState({
    onScrollCapture: rd,
    onWheelCapture: rd,
    onTouchMoveCapture: rd
  }), r = o[0], s = o[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, h = e.enabled, u = e.shards, p = e.sideCar, m = e.noRelative, v = e.noIsolation, w = e.inert, x = e.allowPinchZoom, y = e.as, S = y === void 0 ? "div" : y, j = e.gapMode, C = tv(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = p, I = qS([n, t]), A = Un(Un({}, C), r);
  return g.createElement(
    g.Fragment,
    null,
    h && g.createElement(E, { sideCar: ov, removeScrollBar: d, shards: u, noRelative: m, noIsolation: v, inert: w, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), Un(Un({}, A), { ref: I })) : g.createElement(S, Un({}, A, { className: c, ref: I }), i)
  );
});
sc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
sc.classNames = {
  fullWidth: _i,
  zeroRight: Fi
};
var YS = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function XS() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = YS();
  return t && e.setAttribute("nonce", t), e;
}
function JS(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function ZS(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var QS = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = XS()) && (JS(t, n), ZS(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, ek = function() {
  var e = QS();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, rv = function() {
  var e = ek(), t = function(n) {
    var o = n.styles, r = n.dynamic;
    return e(o, r), null;
  };
  return t;
}, tk = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, sd = function(e) {
  return parseInt(e || "", 10) || 0;
}, nk = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], o = t[e === "padding" ? "paddingTop" : "marginTop"], r = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [sd(n), sd(o), sd(r)];
}, ok = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return tk;
  var t = nk(e), n = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, o - n + t[2] - t[0])
  };
}, rk = rv(), is = "data-scroll-locked", sk = function(e, t, n, o) {
  var r = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(_S, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(i, "px ").concat(o, `;
  }
  body[`).concat(is, `] {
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
  
  .`).concat(Fi, ` {
    right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(_i, ` {
    margin-right: `).concat(i, "px ").concat(o, `;
  }
  
  .`).concat(Fi, " .").concat(Fi, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(_i, " .").concat(_i, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(is, `] {
    `).concat(BS, ": ").concat(i, `px;
  }
`);
}, ah = function() {
  var e = parseInt(document.body.getAttribute(is) || "0", 10);
  return isFinite(e) ? e : 0;
}, ak = function() {
  g.useEffect(function() {
    return document.body.setAttribute(is, (ah() + 1).toString()), function() {
      var e = ah() - 1;
      e <= 0 ? document.body.removeAttribute(is) : document.body.setAttribute(is, e.toString());
    };
  }, []);
}, ik = function(e) {
  var t = e.noRelative, n = e.noImportant, o = e.gapMode, r = o === void 0 ? "margin" : o;
  ak();
  var s = g.useMemo(function() {
    return ok(r);
  }, [r]);
  return g.createElement(rk, { styles: sk(s, !t, r, n ? "" : "!important") });
}, Kd = !1;
if (typeof window < "u")
  try {
    var vi = Object.defineProperty({}, "passive", {
      get: function() {
        return Kd = !0, !0;
      }
    });
    window.addEventListener("test", vi, vi), window.removeEventListener("test", vi, vi);
  } catch {
    Kd = !1;
  }
var qr = Kd ? { passive: !1 } : !1, lk = function(e) {
  return e.tagName === "TEXTAREA";
}, sv = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !lk(e) && n[t] === "visible")
  );
}, ck = function(e) {
  return sv(e, "overflowY");
}, dk = function(e) {
  return sv(e, "overflowX");
}, ih = function(e, t) {
  var n = t.ownerDocument, o = t;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var r = av(e, o);
    if (r) {
      var s = iv(e, o), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== n.body);
  return !1;
}, uk = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, o = e.clientHeight;
  return [
    t,
    n,
    o
  ];
}, fk = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, o = e.clientWidth;
  return [
    t,
    n,
    o
  ];
}, av = function(e, t) {
  return e === "v" ? ck(t) : dk(t);
}, iv = function(e, t) {
  return e === "v" ? uk(t) : fk(t);
}, pk = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, hk = function(e, t, n, o, r) {
  var s = pk(e, window.getComputedStyle(t).direction), a = s * o, i = n.target, c = t.contains(i), d = !1, h = a > 0, u = 0, p = 0;
  do {
    if (!i)
      break;
    var m = iv(e, i), v = m[0], w = m[1], x = m[2], y = w - x - s * v;
    (v || y) && av(e, i) && (u += y, p += v);
    var S = i.parentNode;
    i = S && S.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? S.host : S;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (h && Math.abs(u) < 1 || !h && Math.abs(p) < 1) && (d = !0), d;
}, yi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, lh = function(e) {
  return [e.deltaX, e.deltaY];
}, ch = function(e) {
  return e && "current" in e ? e.current : e;
}, mk = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, gk = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, vk = 0, Wr = [];
function yk(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), o = g.useRef(), r = g.useState(vk++)[0], s = g.useState(rv)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(r));
      var w = FS([e.lockRef.current], (e.shards || []).map(ch), !0).filter(Boolean);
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
    var y = yi(w), S = n.current, j = "deltaX" in w ? w.deltaX : S[0] - y[0], C = "deltaY" in w ? w.deltaY : S[1] - y[1], E, I = w.target, A = Math.abs(j) > Math.abs(C) ? "h" : "v";
    if ("touches" in w && A === "h" && I.type === "range")
      return !1;
    var R = window.getSelection(), $ = R && R.anchorNode, T = $ ? $ === I || $.contains(I) : !1;
    if (T)
      return !1;
    var B = ih(A, I);
    if (!B)
      return !0;
    if (B ? E = A : (E = A === "v" ? "h" : "v", B = ih(A, I)), !B)
      return !1;
    if (!o.current && "changedTouches" in w && (j || C) && (o.current = E), !E)
      return !0;
    var z = o.current || E;
    return hk(z, x, w, z === "h" ? j : C);
  }, []), c = g.useCallback(function(w) {
    var x = w;
    if (!(!Wr.length || Wr[Wr.length - 1] !== s)) {
      var y = "deltaY" in x ? lh(x) : yi(x), S = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && mk(E.delta, y);
      })[0];
      if (S && S.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!S) {
        var j = (a.current.shards || []).map(ch).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), C = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        C && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(w, x, y, S) {
    var j = { name: w, delta: x, target: y, should: S, shadowParent: bk(y) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== j;
      });
    }, 1);
  }, []), h = g.useCallback(function(w) {
    n.current = yi(w), o.current = void 0;
  }, []), u = g.useCallback(function(w) {
    d(w.type, lh(w), w.target, i(w, e.lockRef.current));
  }, []), p = g.useCallback(function(w) {
    d(w.type, yi(w), w.target, i(w, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Wr.push(s), e.setCallbacks({
      onScrollCapture: u,
      onWheelCapture: u,
      onTouchMoveCapture: p
    }), document.addEventListener("wheel", c, qr), document.addEventListener("touchmove", c, qr), document.addEventListener("touchstart", h, qr), function() {
      Wr = Wr.filter(function(w) {
        return w !== s;
      }), document.removeEventListener("wheel", c, qr), document.removeEventListener("touchmove", c, qr), document.removeEventListener("touchstart", h, qr);
    };
  }, []);
  var m = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: gk(r) }) : null,
    m ? g.createElement(ik, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function bk(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const wk = GS(ov, yk);
var lv = g.forwardRef(function(e, t) {
  return g.createElement(sc, Un({}, e, { ref: t, sideCar: wk }));
});
lv.classNames = sc.classNames;
function cv({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: o, id: r, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: h, closeOnClickOutside: u, withinPortal: p, portalProps: m, lockScroll: v, children: w, zIndex: x, shadow: y, padding: S, __vars: j, unstyled: C, removeScrollProps: E, __handledEscapeEvents: I, ...A }) {
  const { _id: R, titleMounted: $, bodyMounted: T, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = zS({
    id: r,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: o,
    returnFocus: h,
    handledEscapeEvents: I
  }), { key: O, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(rl, {
    ...m,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(OS, {
      value: {
        opened: n,
        onClose: o,
        closeOnClickOutside: u,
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
      children: /* @__PURE__ */ l.jsx(lv, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(re, {
          ...A,
          id: R,
          __vars: {
            ...j,
            "--mb-z-index": (x || Pr("modal")).toString(),
            "--mb-shadow": Kj(y),
            "--mb-padding": cn(S)
          },
          children: w
        })
      }, O)
    })
  });
}
cv.displayName = "@mantine/core/ModalBase";
function xk() {
  const e = Po();
  return g.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var hs = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function dv({ className: e, ...t }) {
  const n = xk(), o = Po();
  return /* @__PURE__ */ l.jsx(re, {
    id: n,
    className: bo({ [hs.body]: !o.unstyled }, e),
    ...t
  });
}
dv.displayName = "@mantine/core/ModalBaseBody";
function uv({ className: e, onClick: t, ...n }) {
  const o = Po();
  return /* @__PURE__ */ l.jsx(Ql, {
    ...n,
    onClick: (r) => {
      o.onClose(), t?.(r);
    },
    className: bo({ [hs.close]: !o.unstyled }, e),
    unstyled: o.unstyled
  });
}
uv.displayName = "@mantine/core/ModalBaseCloseButton";
function fv({ transitionProps: e, className: t, innerProps: n, onKeyDown: o, style: r, ref: s, ...a }) {
  const i = Po();
  return /* @__PURE__ */ l.jsx(ul, {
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
      className: bo({ [hs.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(Yx, {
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
          className: bo({ [hs.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
fv.displayName = "@mantine/core/ModalBaseContent";
function pv({ className: e, ...t }) {
  const n = Po();
  return /* @__PURE__ */ l.jsx(re, {
    component: "header",
    className: bo({ [hs.header]: !n.unstyled }, e),
    ...t
  });
}
pv.displayName = "@mantine/core/ModalBaseHeader";
const jk = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Sk(e) {
  const t = Po();
  return {
    ...jk,
    ...t.transitionProps,
    ...e
  };
}
function hv({ onClick: e, transitionProps: t, style: n, visible: o, ...r }) {
  const s = Po(), a = Sk(t);
  return /* @__PURE__ */ l.jsx(ul, {
    mounted: o !== void 0 ? o : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(Xx, {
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
hv.displayName = "@mantine/core/ModalBaseOverlay";
function kk() {
  const e = Po();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function mv({ className: e, ...t }) {
  const n = kk(), o = Po();
  return /* @__PURE__ */ l.jsx(re, {
    component: "h2",
    className: bo({ [hs.title]: !o.unstyled }, e),
    id: n,
    ...t
  });
}
mv.displayName = "@mantine/core/ModalBaseTitle";
function Ck({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Ek = {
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
var gv = { root: "m_8bffd616" };
const $n = cf((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: h, align: u, justify: p, wrap: m, direction: v, attributes: w, ...x } = t, y = _e({
    name: "Flex",
    classes: gv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i
  }), S = Ir(), j = Ag(), C = Gj({
    styleProps: {
      gap: c,
      rowGap: d,
      columnGap: h,
      align: u,
      justify: p,
      wrap: m,
      direction: v
    },
    theme: S,
    data: Ek
  }), E = Yj(), I = E && C.hasResponsiveStyles ? Xj(C.styles, C.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [C.hasResponsiveStyles && /* @__PURE__ */ l.jsx(df, {
    selector: `.${I}`,
    styles: C.styles,
    media: C.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(re, {
    ...y("root", {
      className: I,
      style: uf(C.inlineStyles)
    }),
    ...x
  })] });
});
$n.classes = gv;
$n.displayName = "@mantine/core/Flex";
function Nk(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function Pk({ target: e, parent: t, ref: n, displayAfterTransitionEnd: o, onTransitionStart: r, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [h, u] = g.useState(typeof o == "boolean" ? o : !1), p = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), y = t.getBoundingClientRect(), S = t.offsetWidth === 0 ? 1 : y.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : y.height / t.offsetHeight, C = window.getComputedStyle(e), E = window.getComputedStyle(t), I = Do(C.borderTopWidth) + Do(E.borderTopWidth), A = Do(C.borderLeftWidth) + Do(E.borderLeftWidth), R = {
      top: (x.top - y.top) / j - I,
      left: (x.left - y.left) / S - A,
      width: x.width / S,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${R.top}px) translateX(${R.left}px)`, n.current.style.width = `${R.width}px`, n.current.style.height = `${R.height}px`;
  }, m = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), p(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), w = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && r && r(), i.current = e, p(), e)
      return v.current = new ResizeObserver(m), v.current.observe(e), t && (w.current = new ResizeObserver(m), w.current.observe(t)), () => {
        v.current?.disconnect(), w.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (y) => {
        Nk(y.target, t) && (m(), u(!1));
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
  }, [s]), pS(() => {
    Fg() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), vS((x) => {
    x.forEach((y) => {
      y.type === "attributes" && y.attributeName === "dir" && m();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: h
  };
}
var vv = { root: "m_96b553a6" };
const yv = qe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), ac = we((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: h, mod: u, displayAfterTransitionEnd: p, onTransitionStart: m, onTransitionEnd: v, attributes: w, ref: x, ...y } = t, S = lf(), j = _e({
    name: "FloatingIndicator",
    classes: vv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: yv,
    stylesCtx: { shouldReduceMotion: S }
  }), C = g.useRef(null), { initialized: E, hidden: I } = Pk({
    target: c,
    parent: d,
    ref: C,
    displayAfterTransitionEnd: p,
    onTransitionStart: m,
    onTransitionEnd: v
  }), A = ut(x, C);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(re, {
    ref: A,
    mod: [{
      initialized: E,
      hidden: I
    }, u],
    ...j("root"),
    ...y
  });
});
ac.displayName = "@mantine/core/FloatingIndicator";
ac.classes = vv;
ac.varsResolver = yv;
const [Tk, mf] = No("Accordion component was not found in the tree"), [Rk, bv] = No("Accordion.Item component was not found in the tree");
var Ua = {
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
  const { classNames: t, className: n, style: o, styles: r, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: h, disabled: u, mod: p, ...m } = ce("AccordionControl", null, e), { value: v } = bv(), w = mf(), x = w.isItemActive(v), y = typeof w.order == "number", S = `h${w.order}`, j = /* @__PURE__ */ l.jsxs(Zn, {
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
        disabled: u
      },
      p
    ],
    onClick: (C) => {
      c?.(C), w.onChange(v);
    },
    type: "button",
    disabled: u,
    "aria-expanded": x,
    "aria-controls": w.getRegionId(v),
    id: w.getControlId(v),
    onKeyDown: Xm({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: w.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...m,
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
        children: h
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
gf.classes = Ua;
const vf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, value: a, mod: i, ...c } = ce("AccordionItem", null, e), d = mf();
  return /* @__PURE__ */ l.jsx(Rk, {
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
vf.classes = Ua;
const yf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ce("AccordionPanel", null, e), { value: h } = bv(), u = mf();
  return /* @__PURE__ */ l.jsx(Bg, {
    ...u.getStyles("panel", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    expanded: u.isItemActive(h),
    transitionDuration: u.transitionDuration ?? 200,
    role: "region",
    id: u.getRegionId(h),
    "aria-labelledby": u.getControlId(h),
    keepMounted: i ?? u.keepMounted,
    keepMountedMode: c ?? u.keepMountedMode,
    ...d,
    children: /* @__PURE__ */ l.jsx("div", {
      ...u.getStyles("content", {
        classNames: t,
        styles: r
      }),
      children: a
    })
  });
});
yf.displayName = "@mantine/core/AccordionPanel";
yf.classes = Ua;
const Ik = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, wv = qe((e, { transitionDuration: t, chevronSize: n, radius: o }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : et(n),
  "--accordion-radius": o === void 0 ? void 0 : Kt(o)
} })), ze = er((e) => {
  const t = ce("Accordion", Ik, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: h, defaultValue: u, onChange: p, id: m, loop: v, transitionDuration: w, disableChevronRotation: x, disableCollapse: y, chevronPosition: S, chevronSize: j, order: C, chevron: E, variant: I, radius: A, chevronIconSize: R, attributes: $, keepMounted: T, keepMountedMode: B, ...z } = t, _ = Sn(m), [O, q] = $t({
    value: h,
    defaultValue: u,
    finalValue: d ? [] : null,
    onChange: p
  }), F = (P) => Array.isArray(O) ? O.includes(P) : P === O, M = (P) => {
    if (!Array.isArray(O) && y && P === O) return;
    const D = Array.isArray(O) ? O.includes(P) ? O.filter((H) => H !== P) : [...O, P] : P === O ? null : P;
    q(D);
  }, N = _e({
    name: "Accordion",
    classes: Ua,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: wv
  });
  return /* @__PURE__ */ l.jsx(Tk, {
    value: {
      isItemActive: F,
      onChange: M,
      getControlId: hl(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: hl(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(Jm, { size: R }),
      transitionDuration: w,
      disableChevronRotation: x,
      chevronPosition: S,
      order: C,
      loop: v,
      getStyles: N,
      variant: I,
      unstyled: a,
      keepMounted: T,
      keepMountedMode: B
    },
    children: /* @__PURE__ */ l.jsx(re, {
      ...N("root"),
      id: _,
      ...z,
      variant: I,
      "data-accordion": !0,
      children: c
    })
  });
});
ze.classes = Ua;
ze.varsResolver = wv;
ze.displayName = "@mantine/core/Accordion";
ze.Item = vf;
ze.Panel = yf;
ze.Control = gf;
ze.Chevron = Jm;
var xv = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const jv = qe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: o || "light",
    autoContrast: r
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Kt(t),
    "--alert-bg": n || o ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || o ? s.border : void 0
  } };
}), Ka = we((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, title: h, children: u, id: p, icon: m, withCloseButton: v, onClose: w, closeButtonLabel: x, variant: y, autoContrast: S, role: j, attributes: C, ...E } = t, I = _e({
    name: "Alert",
    classes: xv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: jv
  }), A = Sn(p), R = h && `${A}-title` || void 0, $ = `${A}-body`;
  return /* @__PURE__ */ l.jsx(re, {
    id: A,
    ...I("root", { variant: y }),
    variant: y,
    ...E,
    role: j || "alert",
    "aria-describedby": u ? $ : void 0,
    "aria-labelledby": h ? R : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...I("wrapper"),
      children: [
        m && /* @__PURE__ */ l.jsx("div", {
          ...I("icon"),
          children: m
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...I("body"),
          children: [h && /* @__PURE__ */ l.jsx("div", {
            ...I("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: R,
              ...I("label"),
              children: h
            })
          }), u && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...I("message"),
            "data-variant": y,
            children: u
          })]
        }),
        v && /* @__PURE__ */ l.jsx(Ql, {
          ...I("closeButton"),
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
Ka.classes = xv;
Ka.varsResolver = jv;
Ka.displayName = "@mantine/core/Alert";
function Sv(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Sv(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function kv(e) {
  return e ? e.map((t) => Sv(t)) : [];
}
function Cv(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Cv(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var Ht = {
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
const Mk = { error: null }, Ev = qe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Ct(n, e) : void 0
} })), Ga = we((e) => {
  const t = ce("ComboboxChevron", Mk, e), { size: n, error: o, style: r, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: h, mod: u, ...p } = t, m = _e({
    name: "ComboboxChevron",
    classes: Ht,
    props: t,
    style: r,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Ev,
    attributes: h,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(re, {
    component: "svg",
    ...p,
    ...m("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: o },
      u
    ],
    children: /* @__PURE__ */ l.jsx("path", {
      d: "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",
      fill: "currentColor",
      fillRule: "evenodd",
      clipRule: "evenodd"
    })
  });
});
Ga.classes = Ht;
Ga.varsResolver = Ev;
Ga.displayName = "@mantine/core/ComboboxChevron";
const [Ak, gn] = No("Combobox component was not found in tree");
function Nv({ onMouseDown: e, onClick: t, onClear: n, ...o }) {
  return /* @__PURE__ */ l.jsx(bn.ClearButton, {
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
Nv.displayName = "@mantine/core/ComboboxClearButton";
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
bf.classes = Ht;
bf.displayName = "@mantine/core/ComboboxDropdown";
const Lk = { refProp: "ref" }, Pv = we((e) => {
  const { children: t, refProp: n, ref: o } = ce("ComboboxDropdownTarget", Lk, e);
  if (gn(), !Jx(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(dn.Target, {
    ref: o,
    refProp: n,
    children: t
  });
});
Pv.displayName = "@mantine/core/ComboboxDropdownTarget";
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
wf.classes = Ht;
wf.displayName = "@mantine/core/ComboboxEmpty";
function xf({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: o, withExpandedAttribute: r, targetType: s, autoComplete: a }) {
  const i = gn(), [c, d] = g.useState(null), h = (m) => {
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
    onKeyDown: h,
    onClick: (m) => {
      s === "button" && m.currentTarget.focus(), t?.(m);
    }
  };
}
const $k = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Tv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxEventsTarget", $k, e), h = Kl(t);
  if (!h) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const u = gn(), p = xf({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: h.props.onKeyDown,
    onClick: h.props.onClick,
    autoComplete: i
  });
  return g.cloneElement(h, {
    ...p,
    ...d,
    [n]: ut(c, u.store.targetRef, Yu(h))
  });
});
Tv.displayName = "@mantine/core/ComboboxEventsTarget";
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
jf.classes = Ht;
jf.displayName = "@mantine/core/ComboboxFooter";
const Sf = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, label: i, id: c, ...d } = ce("ComboboxGroup", null, e), h = gn(), u = Sn(c), p = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(re, {
    role: "group",
    "aria-labelledby": p ? u : void 0,
    ...h.getStyles("group", {
      className: n,
      classNames: t,
      style: o,
      styles: r
    }),
    ...d,
    children: [p && /* @__PURE__ */ l.jsx("div", {
      id: u,
      ...h.getStyles("groupLabel", {
        classNames: t,
        styles: r
      }),
      children: i
    }), a]
  });
});
Sf.classes = Ht;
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
kf.classes = Ht;
kf.displayName = "@mantine/core/ComboboxHeader";
function Rv({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Rv.displayName = "@mantine/core/ComboboxHiddenInput";
const Cf = we((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: o, style: r, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: h, onMouseOver: u, disabled: p, selected: m, mod: v, ...w } = t, x = gn(), y = g.useId(), S = c || y;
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
        "combobox-disabled": p,
        "combobox-selected": m
      },
      v
    ],
    role: "option",
    onClick: (j) => {
      p ? j.preventDefault() : (x.onOptionSubmit?.(t.value, t), i?.(j));
    },
    onMouseDown: (j) => {
      j.preventDefault(), h?.(j);
    },
    onMouseOver: (j) => {
      x.resetSelectionOnOptionHover && x.store.resetSelectedOption(), u?.(j);
    }
  });
});
Cf.classes = Ht;
Cf.displayName = "@mantine/core/ComboboxOption";
const Ef = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, id: s, onMouseDown: a, labelledBy: i, ...c } = ce("ComboboxOptions", null, e), d = gn(), h = Sn(s);
  return g.useEffect(() => {
    d.store.setListId(h);
  }, [h]), /* @__PURE__ */ l.jsx(re, {
    ...d.getStyles("options", {
      className: n,
      style: o,
      classNames: t,
      styles: r
    }),
    ...c,
    id: h,
    role: "listbox",
    "aria-labelledby": i,
    onMouseDown: (u) => {
      u.preventDefault(), a?.(u);
    }
  });
});
Ef.classes = Ht;
Ef.displayName = "@mantine/core/ComboboxOptions";
const Ok = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Nf = we((e) => {
  const { classNames: t, styles: n, unstyled: o, vars: r, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: h, ...u } = ce("ComboboxSearch", Ok, e), p = gn(), m = p.getStyles("search"), v = xf({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(bn, {
    ref: ut(h, p.store.searchRef),
    classNames: [{ input: m.className }, t],
    styles: [{ input: m.style }, n],
    size: d || p.size,
    ...v,
    ...u,
    __staticSelector: "Combobox"
  });
});
Nf.classes = Ht;
Nf.displayName = "@mantine/core/ComboboxSearch";
const Dk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Iv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: o, withAriaAttributes: r, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxTarget", Dk, e), h = Kl(t);
  if (!h) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const u = gn(), p = xf({
    targetType: a,
    withAriaAttributes: r,
    withKeyboardNavigation: o,
    withExpandedAttribute: s,
    onKeyDown: h.props.onKeyDown,
    onClick: h.props.onClick,
    autoComplete: i
  }), m = g.cloneElement(h, {
    ...p,
    ...d
  });
  return /* @__PURE__ */ l.jsx(dn.Target, {
    refProp: n,
    ref: ut(c, u.store.targetRef),
    children: m
  });
});
Iv.displayName = "@mantine/core/ComboboxTarget";
function zk(e, t, n) {
  for (let o = e - 1; o >= 0; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = t.length - 1; o > -1; o -= 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function Fk(e, t, n) {
  for (let o = e + 1; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  if (n) {
    for (let o = 0; o < t.length; o += 1) if (!t[o].hasAttribute("data-combobox-disabled")) return o;
  }
  return e;
}
function _k(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Pf({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: o, onDropdownOpen: r, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = $t({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), h = g.useRef(-1), u = g.useRef(null), p = g.useRef(null), m = g.useRef(-1), v = g.useRef(-1), w = g.useRef(-1), x = g.useCallback((F = "unknown") => {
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
    const F = qn(p.current);
    zi(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), C = g.useCallback((F) => {
    const M = qn(p.current), N = zi(`#${d.current}`, M), P = N ? ro("[data-combobox-option]", N) : null;
    if (!P) return null;
    const D = F >= P.length ? 0 : F < 0 ? P.length - 1 : F;
    return h.current = D, P?.[D] && !P[D].hasAttribute("data-combobox-disabled") ? (j(), P[D].setAttribute("data-combobox-selected", "true"), P[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), P[D].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const F = qn(p.current), M = zi(`#${d.current} [data-combobox-active]`, F);
    if (M) {
      const N = ro(`#${d.current} [data-combobox-option]`, F).findIndex((P) => P === M);
      return C(N);
    }
    return C(0);
  }, [C]), I = g.useCallback(() => {
    const F = qn(p.current), M = ro(`#${d.current} [data-combobox-option]`, F);
    return C(Fk(h.current, M, s));
  }, [C, s]), A = g.useCallback(() => {
    const F = qn(p.current), M = ro(`#${d.current} [data-combobox-option]`, F);
    return C(zk(h.current, M, s));
  }, [C, s]), R = g.useCallback(() => {
    const F = qn(p.current), M = ro(`#${d.current} [data-combobox-option]`, F);
    return C(_k(M));
  }, [C]), $ = g.useCallback((F = "selected", M) => {
    if (typeof F == "number") {
      h.current = F;
      const N = qn(p.current), P = ro(`#${d.current} [data-combobox-option]`, N);
      M?.scrollIntoView && P[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    w.current = window.setTimeout(() => {
      const N = qn(p.current), P = ro(`#${d.current} [data-combobox-option]`, N), D = P.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      h.current = D, M?.scrollIntoView && P[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), T = g.useCallback(() => {
    h.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const F = qn(p.current);
    ro(`#${d.current} [data-combobox-option]`, F)?.[h.current]?.click();
  }, []), z = g.useCallback((F) => {
    d.current = F;
  }, []), _ = g.useCallback(() => {
    m.current = window.setTimeout(() => u.current?.focus(), 0);
  }, []), O = g.useCallback(() => {
    v.current = window.setTimeout(() => p.current?.focus(), 0);
  }, []), q = g.useCallback(() => h.current, []);
  return g.useEffect(() => () => {
    window.clearTimeout(m.current), window.clearTimeout(v.current), window.clearTimeout(w.current);
  }, []), {
    dropdownOpened: i,
    openDropdown: x,
    closeDropdown: y,
    toggleDropdown: S,
    selectedOptionIndex: h.current,
    getSelectedOptionIndex: q,
    selectOption: C,
    selectFirstOption: R,
    selectActiveOption: E,
    selectNextOption: I,
    selectPreviousOption: A,
    resetSelectedOption: T,
    updateSelectedOptionIndex: $,
    listId: d.current,
    setListId: z,
    clickSelectedOption: B,
    searchRef: u,
    focusSearchInput: _,
    targetRef: p,
    focusTarget: O
  };
}
const Bk = {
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
}, Mv = qe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": fl(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : et(n),
    "--combobox-option-fz": fl(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), $e = (e) => {
  const t = ce("Combobox", Bk, e), { classNames: n, styles: o, unstyled: r, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: h, dropdownPadding: u, resetSelectionOnOptionHover: p, __staticSelector: m, readOnly: v, attributes: w, floatingHeight: x, middlewares: y, ...S } = t, j = x === "viewport" ? {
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
  } : y, C = Pf(), E = a || C, I = _e({
    name: m || "Combobox",
    classes: Ht,
    props: t,
    classNames: n,
    styles: o,
    unstyled: r,
    attributes: w,
    vars: i,
    varsResolver: Mv
  }), A = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(Ak, {
    value: {
      getStyles: I,
      store: E,
      onOptionSubmit: c,
      size: h,
      resetSelectionOnOptionHover: p,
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
}, Vk = (e) => e;
$e.extend = Vk;
$e.classes = Ht;
$e.varsResolver = Mv;
$e.displayName = "@mantine/core/Combobox";
$e.Target = Iv;
$e.Dropdown = bf;
$e.Options = Ef;
$e.Option = Cf;
$e.Search = Nf;
$e.Empty = wf;
$e.Chevron = Ga;
$e.Footer = jf;
$e.Header = kf;
$e.EventsTarget = Tv;
$e.DropdownTarget = Pv;
$e.Group = Sf;
$e.ClearButton = Nv;
$e.HiddenInput = Rv;
function Av({ children: e, role: t }) {
  const n = g.use(Jj);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Tf = g.createContext(null), Hk = { hiddenInputValuesSeparator: "," }, Rf = er(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: h, maxSelectedValues: u, disabled: p, ...m } = ce("CheckboxGroup", Hk, e), [v, w] = $t({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: o
  }), x = (j) => {
    const C = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const E = v.includes(C);
    !E && u && v.length >= u || w(E ? v.filter((I) => I !== C) : [...v, C]);
  }, y = (j) => {
    if (p) return !0;
    if (!u) return !1;
    const C = v.includes(j), E = v.length >= u;
    return !C && E;
  }, S = v.join(d);
  return /* @__PURE__ */ l.jsx(Tf, {
    value: {
      value: v,
      onChange: x,
      size: r,
      isDisabled: y
    },
    children: /* @__PURE__ */ l.jsxs(bn.Wrapper, {
      size: r,
      ...s,
      ...m,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(Av, {
        role: "group",
        children: a
      }), /* @__PURE__ */ l.jsx("input", {
        type: "hidden",
        name: c,
        value: S,
        ...h
      })]
    })
  });
}));
Rf.classes = bn.Wrapper.classes;
Rf.displayName = "@mantine/core/CheckboxGroup";
var Lv = { card: "m_26775b0a" };
const $v = g.createContext(null), qk = { withBorder: !0 }, Ov = qe((e, { radius: t }) => ({ card: { "--card-radius": Kt(t) } })), ic = we((e) => {
  const t = ce("CheckboxCard", qk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: h, value: u, onClick: p, defaultChecked: m, onChange: v, indeterminate: w, attributes: x, ...y } = t, S = _e({
    name: "CheckboxCard",
    classes: Lv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Ov,
    rootSelector: "card"
  }), j = g.use(Tf), C = typeof c == "boolean" ? c : j ? j.value.includes(u || "") : void 0, [E, I] = $t({
    value: C,
    defaultValue: m,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx($v, {
    value: {
      checked: E,
      indeterminate: w
    },
    children: /* @__PURE__ */ l.jsx(Zn, {
      mod: [{
        "with-border": h,
        checked: E,
        indeterminate: w
      }, d],
      ...S("card"),
      ...y,
      role: "checkbox",
      "aria-checked": w ? "mixed" : E,
      onClick: (A) => {
        p?.(A), j?.onChange(u || ""), I(!E);
      }
    })
  });
});
ic.displayName = "@mantine/core/CheckboxCard";
ic.classes = Lv;
ic.varsResolver = Ov;
var Dv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const Wk = {
  icon: Zm,
  variant: "filled",
  radius: "sm"
}, zv = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Kt(t),
    "--checkbox-color": s === "outline" ? c : Ct(n, e),
    "--checkbox-icon-color": r ? Ct(r, e) : Wa(a, e) ? Os({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), lc = we((e) => {
  const t = ce("CheckboxIndicator", Wk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: h, color: u, iconColor: p, autoContrast: m, checked: v, mod: w, variant: x, disabled: y, attributes: S, ...j } = t, C = _e({
    name: "CheckboxIndicator",
    classes: Dv,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: S,
    vars: i,
    varsResolver: zv,
    rootSelector: "indicator"
  }), E = g.use($v), I = typeof d == "boolean" ? d : E?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(re, {
    ...C("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: y
    }, w],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: I,
      ...C("icon")
    })
  });
});
lc.displayName = "@mantine/core/CheckboxIndicator";
lc.classes = Dv;
lc.varsResolver = zv;
var Fv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const Uk = Fv;
function If({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: o, styles: r, unstyled: s, children: a, label: i, description: c, id: d, disabled: h, error: u, size: p, labelPosition: m = "left", bodyElement: v = "div", labelElement: w = "label", variant: x, style: y, vars: S, mod: j, attributes: C, ...E }) {
  const I = _e({
    name: e,
    props: t,
    className: n,
    style: y,
    classes: Fv,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: C
  }), A = c ? `${d}-description` : void 0, R = u && typeof u != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(re, {
    ...I("root"),
    __vars: {
      "--label-fz": fl(p),
      "--label-lh": We(p, "label-lh")
    },
    mod: [{ "label-position": m }, j],
    variant: x,
    size: p,
    ...E,
    children: /* @__PURE__ */ l.jsxs(re, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...I("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...I("labelWrapper"),
        "data-disabled": h || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(re, {
            component: w,
            htmlFor: w === "label" ? d : void 0,
            ...I("label"),
            "data-disabled": h || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(bn.Description, {
            id: A,
            size: p,
            __inheritStyles: !1,
            ...I("description"),
            children: c
          }),
          u && typeof u != "boolean" && /* @__PURE__ */ l.jsx(bn.Error, {
            id: R,
            size: p,
            __inheritStyles: !1,
            ...I("error"),
            children: u
          })
        ]
      })]
    })
  });
}
If.displayName = "@mantine/core/InlineInput";
var _v = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const Kk = {
  labelPosition: "right",
  icon: Zm,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Bv = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(o, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Kt(t),
    "--checkbox-color": s === "outline" ? c : Ct(n, e),
    "--checkbox-icon-color": r ? Ct(r, e) : Wa(a, e) ? Os({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Fn = we((e) => {
  const t = ce("Checkbox", Kk, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, label: d, id: h, size: u, radius: p, wrapperProps: m, checked: v, labelPosition: w, description: x, error: y, disabled: S, variant: j, indeterminate: C, icon: E, rootRef: I, iconColor: A, onChange: R, autoContrast: $, mod: T, attributes: B, readOnly: z, onClick: _, withErrorStyles: O, ref: q, ...F } = t, M = g.useRef(null), N = g.use(Tf), P = u || N?.size, D = _e({
    name: "Checkbox",
    props: t,
    classes: _v,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Bv
  }), { styleProps: H, rest: L } = Lg(F), V = Sn(h), W = [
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
    M.current && (M.current.indeterminate = C || !1, C ? M.current.setAttribute("data-indeterminate", "true") : M.current.removeAttribute("data-indeterminate"));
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
    ref: I,
    mod: T,
    attributes: B,
    inert: L.inert,
    ...H,
    ...m,
    children: /* @__PURE__ */ l.jsxs(re, {
      ...D("inner"),
      mod: { labelPosition: w },
      children: [/* @__PURE__ */ l.jsx(re, {
        component: "input",
        id: V,
        ref: ut(M, q),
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
Fn.classes = {
  ..._v,
  ...Uk
};
Fn.varsResolver = Bv;
Fn.displayName = "@mantine/core/Checkbox";
Fn.Group = Rf;
Fn.Indicator = lc;
Fn.Card = ic;
function ya(e) {
  return "group" in e;
}
function Vv({ options: e, search: t, limit: n }) {
  const o = t.trim().toLowerCase(), r = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (r.length === n) return r;
    ya(a) && r.push({
      group: a.group,
      items: Vv({
        options: a.items,
        search: t,
        limit: n - r.length
      })
    }), ya(a) || a.label.toLowerCase().includes(o) && r.push(a);
  }
  return r;
}
function Gk(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Hv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (ya(n)) Hv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function Yk(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function qv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: o, checkIconPosition: r, unstyled: s, renderOption: a }) {
  if (!ya(e)) {
    const c = Yk(o, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(Qm, { className: Ht.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: Ht.optionsDropdownCheckPlaceholder }) : null), h = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      r === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      r === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx($e.Option, {
      value: e.value,
      disabled: e.disabled,
      className: bo({ [Ht.optionsDropdownOption]: !s }),
      "data-reverse": r === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : h
    });
  }
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(qv, {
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
function Xk({ data: e, hidden: t, hiddenWhenEmpty: n, filter: o, search: r, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: h = !1, withAlignedLabels: u = !1, value: p, checkIconPosition: m, nothingFoundMessage: v, unstyled: w, labelId: x, renderOption: y, scrollAreaProps: S, "aria-label": j }) {
  const C = gn();
  Hv(e);
  const E = typeof r == "string" ? (o || Vv)({
    options: e,
    search: d ? r : "",
    limit: s ?? 1 / 0
  }) : e, I = Gk(E), A = E.map((R, $) => /* @__PURE__ */ l.jsx(qv, {
    data: R,
    withCheckIcon: h,
    withAlignedLabels: u,
    value: p,
    checkIconPosition: m,
    unstyled: w,
    renderOption: y
  }, ya(R) ? `group-${typeof R.group == "string" ? R.group : $}` : `${R.value}`));
  return /* @__PURE__ */ l.jsx($e.Dropdown, {
    hidden: t || n && I,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs($e.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(to.Autosize, {
        mah: (i ?? C.floatingHeight) === "viewport" ? "var(--combobox-floating-options-max-height)" : a ?? 220,
        type: "scroll",
        scrollbarSize: "var(--combobox-padding)",
        offsetScrollbars: "y",
        ...S,
        children: A
      }) : A, I && v && /* @__PURE__ */ l.jsx($e.Empty, { children: v })]
    })
  });
}
var Wv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const Uv = qe((e, { radius: t, color: n, gradient: o, variant: r, size: s, autoContrast: a, circle: i }) => {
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
    "--badge-radius": i || t === void 0 ? void 0 : Kt(t),
    "--badge-bg": n || r ? c.background : void 0,
    "--badge-color": n || r ? c.color : void 0,
    "--badge-bd": n || r ? c.border : void 0,
    "--badge-dot-color": r === "dot" ? Ct(n, e) : void 0
  } };
}), cc = cf((e) => {
  const t = ce("Badge", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: h, leftSection: u, rightSection: p, children: m, variant: v, fullWidth: w, autoContrast: x, circle: y, mod: S, attributes: j, ...C } = t, E = _e({
    name: "Badge",
    props: t,
    classes: Wv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Uv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    variant: v,
    mod: [{
      block: w,
      circle: y,
      "with-right-section": !!p,
      "with-left-section": !!u
    }, S],
    ...E("root", { variant: v }),
    ...C,
    children: [
      u && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "left",
        children: u
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...E("label"),
        children: m
      }),
      p && /* @__PURE__ */ l.jsx("span", {
        ...E("section"),
        "data-position": "right",
        children: p
      })
    ]
  });
});
cc.classes = Wv;
cc.varsResolver = Uv;
cc.displayName = "@mantine/core/Badge";
function Jk(e) {
  const t = e.currentTarget;
  return qn(t).activeElement !== t;
}
var Kv = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const dh = { withShadow: !0 }, Gv = qe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Kt(t),
  "--cs-size": et(n)
} })), Mr = cf((e) => {
  const t = ce("ColorSwatch", dh, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: h, children: u, attributes: p, ...m } = ce("ColorSwatch", dh, t), v = _e({
    name: "ColorSwatch",
    props: t,
    classes: Kv,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: p,
    vars: i,
    varsResolver: Gv
  });
  return /* @__PURE__ */ l.jsxs(re, {
    ...v("root", { focusable: !0 }),
    ...m,
    children: [
      /* @__PURE__ */ l.jsx("span", { ...v("alphaOverlay") }),
      h && /* @__PURE__ */ l.jsx("span", { ...v("shadowOverlay") }),
      /* @__PURE__ */ l.jsx("span", { ...v("colorOverlay", { style: { backgroundColor: c } }) }),
      /* @__PURE__ */ l.jsx("span", {
        ...v("childrenOverlay"),
        children: u
      })
    ]
  });
});
Mr.classes = Kv;
Mr.varsResolver = Gv;
Mr.displayName = "@mantine/core/ColorSwatch";
function yn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function Zk({ h: e, s: t, l: n, a: o }) {
  const r = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: r > 0 ? 2 * r / (n + r) * 100 : 0,
    v: n + r,
    a: o
  };
}
const Qk = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function eC(e, t = "deg") {
  return Number(e) * (Qk[t] || 1);
}
const tC = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function uh(e) {
  const t = tC.exec(e);
  return t ? Zk({
    h: eC(t[1], t[2]),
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
function nC(e) {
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
const oC = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function fh(e) {
  const t = oC.exec(e);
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
const Yv = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, rC = {
  hex: Yd,
  hexa: nC,
  rgb: fh,
  rgba: fh,
  hsl: uh,
  hsla: uh
};
function ra(e) {
  for (const [, t] of Object.entries(Yv)) if (t.test(e)) return !0;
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
  for (const [n, o] of Object.entries(Yv)) if (o.test(t)) return rC[n](t);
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
const Ds = we((e) => {
  const t = ce("ColorSlider", null, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: h, round: u, size: p = "md", focusable: m = !0, value: v, overlays: w, thumbColor: x = "transparent", onScrubStart: y, onScrubEnd: S, __staticSelector: j = "ColorPicker", attributes: C, ref: E, ...I } = t, A = _e({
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
    x: v / h
  }), z = g.useRef(T), _ = (N) => u ? Math.round(N * h) : N * h, { ref: O } = zg(({ x: N, y: P }) => {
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
  ps(() => {
    B({
      y: 0,
      x: v / h
    });
  }, [v]);
  const q = (N, P) => {
    N.preventDefault();
    const D = Dg(P);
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
  }, M = w.map((N, P) => /* @__PURE__ */ g.createElement("div", {
    ...R("sliderOverlay"),
    style: N,
    key: P
  }));
  return /* @__PURE__ */ l.jsxs(re, {
    ...I,
    ref: ut(O, E),
    ...R("slider"),
    size: p,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": h,
    "aria-valuemin": 0,
    tabIndex: m ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${p})` },
    children: [M, /* @__PURE__ */ l.jsx(Mf, {
      position: T,
      ...R("thumb", { style: {
        top: et(1),
        background: x
      } })
    })]
  });
});
Ds.displayName = "@mantine/core/ColorSlider";
Ds.classes = uc;
const sC = { __staticSelector: "AlphaSlider" }, Af = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("AlphaSlider", sC, e);
  return /* @__PURE__ */ l.jsx(Ds, {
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
Af.classes = Ds.classes;
function Xv({ h: e, s: t, v: n, a: o }) {
  const r = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(r), c = a * (1 - s), d = a * (1 - (r - i) * s), h = a * (1 - (1 - r + i) * s), u = i % 6;
  return {
    r: yn([
      a,
      d,
      c,
      c,
      h,
      a
    ][u] * 255),
    g: yn([
      h,
      a,
      a,
      d,
      c,
      c
    ][u] * 255),
    b: yn([
      c,
      c,
      h,
      a,
      a,
      d
    ][u] * 255),
    a: yn(o, 2)
  };
}
function ph(e, t) {
  const { r: n, g: o, b: r, a: s } = Xv(e);
  return t ? `rgba(${n}, ${o}, ${r}, ${yn(s, 2)})` : `rgb(${n}, ${o}, ${r})`;
}
function hh({ h: e, s: t, v: n, a: o }, r) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return r ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${yn(o, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Bi(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function Jv(e) {
  const { r: t, g: n, b: o } = Xv(e);
  return `#${Bi(t)}${Bi(n)}${Bi(o)}`;
}
function aC(e) {
  const t = Math.round(e.a * 255);
  return `${Jv(e)}${Bi(t)}`;
}
const ad = {
  hex: Jv,
  hexa: (e) => aC(e),
  rgb: (e) => ph(e, !1),
  rgba: (e) => ph(e, !0),
  hsl: (e) => hh(e, !1),
  hsla: (e) => hh(e, !0)
};
function Pn(e, t) {
  return t ? e in ad ? ad[e](t) : ad.hex(t) : "#000000";
}
const iC = { __staticSelector: "HueSlider" }, Lf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: o, color: r, ...s } = ce("HueSlider", iC, e);
  return /* @__PURE__ */ l.jsx(Ds, {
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
Lf.classes = Ds.classes;
function Zv({ className: e, onChange: t, onChangeEnd: n, value: o, saturationLabel: r, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...h }) {
  const { getStyles: u } = g.use(dc), [p, m] = g.useState({
    x: o.s / 100,
    y: 1 - o.v / 100
  }), v = g.useRef(p), { ref: w } = zg(({ x: S, y: j }) => {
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
    const C = Dg(j);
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
          y: p.y - 0.05,
          x: p.x
        });
        break;
      case "ArrowDown":
        x(S, {
          y: p.y + 0.05,
          x: p.x
        });
        break;
      case "ArrowRight":
        x(S, {
          x: p.x + 0.05,
          y: p.y
        });
        break;
      case "ArrowLeft":
        x(S, {
          x: p.x - 0.05,
          y: p.y
        });
    }
  };
  return /* @__PURE__ */ l.jsxs(re, {
    ...u("saturation"),
    ref: w,
    ...h,
    role: "slider",
    "aria-label": r,
    "aria-valuenow": p.x,
    "aria-valuetext": Pn("rgba", o),
    tabIndex: s ? 0 : -1,
    onKeyDown: y,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...u("saturationOverlay", { style: { backgroundColor: `hsl(${o.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...u("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...u("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Mf, {
        position: p,
        ...u("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
Zv.displayName = "@mantine/core/Saturation";
function Qv({ className: e, datatype: t, setValue: n, onChangeEnd: o, size: r, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const h = g.use(dc), u = a.map((p, m) => /* @__PURE__ */ g.createElement(Mr, {
    ...h.getStyles("swatch"),
    unstyled: h.unstyled,
    component: "button",
    type: "button",
    color: p,
    key: m,
    radius: "sm",
    onClick: () => {
      n(p), o?.(p);
    },
    "aria-label": p,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === p && /* @__PURE__ */ l.jsx(Qm, {
    size: "35%",
    color: Zj(p) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(re, {
    ...h.getStyles("swatches"),
    ...d,
    children: u
  });
}
Qv.displayName = "@mantine/core/Swatches";
const lC = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, ey = qe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": We(t, "cp-preview-size"),
  "--cp-width": We(t, "cp-width"),
  "--cp-body-spacing": cn(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": We(t, "cp-thumb-size"),
  "--cp-saturation-height": We(t, "cp-saturation-height")
} })), fc = we((e) => {
  const t = ce("ColorPicker", lC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: h, onChange: u, onChangeEnd: p, withPicker: m, size: v, saturationLabel: w, hueLabel: x, alphaLabel: y, focusable: S, swatches: j, swatchesPerRow: C, fullWidth: E, onColorSwatchClick: I, __staticSelector: A, mod: R, attributes: $, name: T, hiddenInputProps: B, ...z } = t, _ = _e({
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
    varsResolver: ey
  }), O = g.useRef(c || "hex"), q = g.useRef(""), F = g.useRef(-1), M = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [P, D, H] = $t({
    value: d,
    defaultValue: h,
    finalValue: "#FFFFFF",
    onChange: u
  }), [L, V] = g.useState(lr(P)), W = () => {
    window.clearTimeout(F.current), M.current = !0;
  }, Q = () => {
    window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      M.current = !1;
    }, 200);
  }, ee = (ue) => {
    V((pe) => {
      const Le = {
        ...pe,
        ...ue
      };
      return q.current = Pn(O.current, Le), Le;
    }), D(q.current);
  };
  return ps(() => {
    typeof d == "string" && ra(d) && !M.current && V(lr(d));
  }, [d]), ps(() => {
    O.current = c || "hex", D(Pn(O.current, L));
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
        m && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(Zv, {
          value: L,
          onChange: ee,
          onChangeEnd: ({ s: ue, v: pe }) => p?.(Pn(O.current, {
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
              onChangeEnd: (ue) => p?.(Pn(O.current, {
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
                p?.(Pn(O.current, {
                  ...L,
                  a: ue
                }));
              },
              size: v,
              color: Pn("hex", L),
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
        Array.isArray(j) && /* @__PURE__ */ l.jsx(Qv, {
          data: j,
          swatchesPerRow: C,
          focusable: S,
          setValue: D,
          value: P,
          onChangeEnd: (ue) => {
            const pe = Pn(c, lr(ue));
            I?.(pe), p?.(pe), H || V(lr(ue));
          }
        })
      ]
    })
  });
});
fc.classes = uc;
fc.varsResolver = ey;
fc.displayName = "@mantine/core/ColorPicker";
function cC({ style: e, ...t }) {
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
var mh = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const gh = {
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
}, ty = qe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": We(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": We(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": We(t, "ci-preview-size") }
})), Ya = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], gh, e), { classNames: n, styles: o, unstyled: r, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: h, closeOnColorSwatchClick: u, eyeDropperButtonProps: p, value: m, defaultValue: v, onChange: w, onChangeEnd: x, onClick: y, onFocus: S, onBlur: j, inputProps: C, format: E = "hex", wrapperProps: I, readOnly: A, withPicker: R, swatches: $, disabled: T, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: O, ...q } = eS("ColorInput", gh, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: mh,
    classNames: n,
    styles: o,
    unstyled: r,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: ty
  }), { resolvedClassNames: M, resolvedStyles: N } = tc({
    classNames: n,
    styles: o,
    props: t
  }), [P, D] = g.useState(!1), [H, L] = g.useState(""), [V, W] = $t({
    value: m,
    defaultValue: v,
    finalValue: "",
    onChange: w
  }), { supported: Q, open: ee } = mS(), ue = /* @__PURE__ */ l.jsx(Ln, {
    ...p,
    ...F("eyeDropperButton", {
      className: p?.className,
      style: p?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: r,
    onClick: () => ee().then((X) => {
      if (X?.sRGBHex) {
        const ae = Pn(E, lr(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: h || /* @__PURE__ */ l.jsx(cC, { ...F("eyeDropperIcon") })
  }), pe = (X) => {
    S?.(X), D(!0);
  }, Le = (X) => {
    a && W(H), j?.(X), D(!1);
  }, se = (X) => {
    y?.(X), D(!0);
  };
  return g.useEffect(() => {
    (ra(V) || V.trim() === "") && L(V);
  }, [V]), ps(() => {
    ra(V) && W(Pn(E, lr(V)));
  }, [E]), /* @__PURE__ */ l.jsx(bn.Wrapper, {
    ...I,
    classNames: M,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(dn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: P,
      width: O ? "target" : void 0,
      ...i,
      classNames: M,
      styles: N,
      unstyled: r,
      withRoles: !1,
      disabled: A || R === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(dn.Target, { children: /* @__PURE__ */ l.jsx(bn, {
        autoComplete: "off",
        ...q,
        ...C,
        classNames: M,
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
          W(ae), ra(ae) && x?.(Pn(E, lr(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Mr, {
          color: ra(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: r,
        rightSection: z || (d && !T && !A && Q ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(dn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: mh.dropdown,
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
          classNames: M,
          onColorSwatchClick: () => u && D(!1),
          attributes: I.attributes,
          fullWidth: O
        })
      })]
    })
  });
});
Ya.classes = mn.classes;
Ya.varsResolver = ty;
Ya.displayName = "@mantine/core/ColorInput";
var ny = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const dC = { orientation: "horizontal" }, oy = qe((e, { color: t, variant: n, size: o }) => ({ root: {
  "--divider-color": t ? Ct(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(o, "divider-size")
} })), pc = we((e) => {
  const t = ce("Divider", dC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: h, labelPosition: u, mod: p, attributes: m, ...v } = t, w = _e({
    name: "Divider",
    classes: ny,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: oy
  });
  return /* @__PURE__ */ l.jsx(re, {
    mod: [{
      orientation: d,
      withLabel: !!h
    }, p],
    role: "separator",
    ...w("root"),
    ...v,
    children: h && /* @__PURE__ */ l.jsx(re, {
      component: "span",
      mod: { position: u },
      ...w("label"),
      children: h
    })
  });
});
pc.classes = ny;
pc.varsResolver = oy;
pc.displayName = "@mantine/core/Divider";
const ry = er((e) => {
  const { onChange: t, children: n, multiple: o, accept: r, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: h, ref: u, ...p } = ce("FileButton", null, e), m = g.useRef(null), v = () => {
    !c && m.current?.click();
  }, w = (y) => {
    if (y.currentTarget.files === null) return t(o ? [] : null);
    t(o ? Array.from(y.currentTarget.files) : y.currentTarget.files[0] || null);
  };
  return eg(i, () => {
    m.current && (m.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: r,
    multiple: o,
    onChange: w,
    ref: ut(u, m),
    name: s,
    form: a,
    capture: d,
    ...h
  }), n({
    onClick: v,
    ...p
  })] });
});
ry.displayName = "@mantine/core/FileButton";
const uC = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), fC = {
  valueComponent: uC,
  size: "sm"
}, hc = er((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], fC, e), { unstyled: n, vars: o, onChange: r, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: h, valueComponent: u, clearable: p, clearSectionMode: m, clearButtonProps: v, readOnly: w, capture: x, fileInputProps: y, rightSection: S, size: j, placeholder: C, component: E, resetRef: I, classNames: A, styles: R, attributes: $, ...T } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = tc({
    classNames: A,
    styles: R,
    props: t
  }), [O, q] = $t({
    value: s,
    defaultValue: a,
    onChange: r,
    finalValue: i ? [] : null
  }), F = Array.isArray(O) ? O.length !== 0 : O !== null, M = /* @__PURE__ */ l.jsx(Ql, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = p && F && !w;
  return g.useEffect(() => {
    (Array.isArray(O) && O.length === 0 || O === null) && B.current?.();
  }, [O]), /* @__PURE__ */ l.jsx(ry, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: h,
    resetRef: ut(B, I),
    disabled: w,
    capture: x,
    inputProps: y,
    children: (P) => /* @__PURE__ */ l.jsx(mn, {
      component: E || "button",
      rightSection: S,
      __clearSection: M,
      __clearable: N,
      __clearSectionMode: m,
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
      children: F ? /* @__PURE__ */ l.jsx(u, { value: O }) : /* @__PURE__ */ l.jsx(bn.Placeholder, {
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
const pC = [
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
], vh = {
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
function yh(e) {
  Object.keys(vh).forEach((t) => {
    e.style.setProperty(t, vh[t], "important");
  });
}
function hC(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const o of pC) n[o] = t[o];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let xt = null;
function mC(e, t, n = 1, o = 1 / 0) {
  xt || (xt = document.createElement("textarea"), xt.setAttribute("tabindex", "-1"), xt.setAttribute("aria-hidden", "true"), xt.setAttribute("aria-label", "autosize measurement"), yh(xt)), xt.parentNode === null && document.body.appendChild(xt);
  const { paddingSize: r, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((p) => {
    xt.style[p] = a[p];
  }), yh(xt), xt.value = t;
  let c = i === "border-box" ? xt.scrollHeight + s : xt.scrollHeight - r;
  xt.value = t, c = i === "border-box" ? xt.scrollHeight + s : xt.scrollHeight - r, xt.value = "x";
  const d = xt.scrollHeight - r;
  let h = d * n;
  i === "border-box" && (h = h + r + s), c = Math.max(h, c);
  let u = d * o;
  return i === "border-box" && (u = u + r + s), c = Math.min(u, c), [c, d];
}
function gC({ maxRows: e, minRows: t, onChange: n, ref: o, ...r }) {
  const s = r.value !== void 0, a = g.useRef(null), i = ut(a, o), c = g.useRef(0), d = g.useRef(0), h = () => {
    const m = a.current;
    if (!m) return;
    const v = hC(m);
    if (!v) return;
    const [w] = mC(v, m.value || m.placeholder || "x", t, e);
    c.current !== w && (c.current = w, m.style.setProperty("height", `${w}px`, "important"));
  }, u = g.useEffectEvent(h), p = (m) => {
    s || h(), n?.(m);
  };
  return g.useLayoutEffect(h), g.useEffect(() => {
    const m = () => h();
    return window.addEventListener("resize", m), () => window.removeEventListener("resize", m);
  }, []), g.useEffect(() => {
    const m = a.current;
    if (!m || typeof ResizeObserver > "u") return;
    d.current = m.offsetWidth;
    let v = 0;
    const w = new ResizeObserver(() => {
      a.current && a.current.offsetWidth !== d.current && (d.current = a.current.offsetWidth, cancelAnimationFrame(v), v = requestAnimationFrame(u));
    });
    return w.observe(m), () => {
      cancelAnimationFrame(v), w.disconnect();
    };
  }, []), g.useEffect(() => {
    const m = () => h();
    return document.fonts.addEventListener("loadingdone", m), () => document.fonts.removeEventListener("loadingdone", m);
  }, []), g.useEffect(() => {
    const m = (v) => {
      if (a.current?.form === v.target && !s) {
        const w = a.current.value;
        requestAnimationFrame(() => {
          a.current && w !== a.current.value && h();
        });
      }
    };
    return document.body.addEventListener("reset", m), () => document.body.removeEventListener("reset", m);
  }, [s]), /* @__PURE__ */ l.jsx("textarea", {
    rows: t,
    ...r,
    onChange: p,
    ref: i
  });
}
const br = we((e) => {
  const { autosize: t, maxRows: n, minRows: o, __staticSelector: r, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Fg() !== "test", h = d ? {
    maxRows: n,
    minRows: o
  } : {};
  return /* @__PURE__ */ l.jsx(mn, {
    component: d ? gC : "textarea",
    ...c,
    __staticSelector: r || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...h
  });
});
br.classes = mn.classes;
br.displayName = "@mantine/core/Textarea";
const [vC, zs] = No("Modal component was not found in tree");
var To = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const mc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalBody", null, e), i = zs();
  return /* @__PURE__ */ l.jsx(dv, {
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
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalCloseButton", null, e), i = zs();
  return /* @__PURE__ */ l.jsx(uv, {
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
  const { classNames: t, className: n, style: o, styles: r, vars: s, children: a, __hidden: i, ...c } = ce("ModalContent", null, e), d = zs(), h = d.scrollAreaComponent || Ck;
  return /* @__PURE__ */ l.jsx(fv, {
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
    children: /* @__PURE__ */ l.jsx(h, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${et(d.yOffset)} * 2))` },
      children: a
    })
  });
});
vc.classes = To;
vc.displayName = "@mantine/core/ModalContent";
const yc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalHeader", null, e), i = zs();
  return /* @__PURE__ */ l.jsx(pv, {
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
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalOverlay", null, e), i = zs();
  return /* @__PURE__ */ l.jsx(hv, {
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
const yC = {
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
}, sy = qe((e, { radius: t, size: n, yOffset: o, xOffset: r }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Kt(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": et(o),
  "--modal-x-offset": et(r)
} })), Xa = we((e) => {
  const t = ce("ModalRoot", yC, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: h, fullScreen: u, centered: p, xOffset: m, __staticSelector: v, attributes: w, ...x } = t, y = _e({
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
    varsResolver: sy
  });
  return /* @__PURE__ */ l.jsx(vC, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: y,
      fullScreen: u
    },
    children: /* @__PURE__ */ l.jsx(cv, {
      ...y("root"),
      "data-full-screen": u || void 0,
      "data-centered": p || void 0,
      "data-offset-scrollbars": d === to.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Xa.classes = To;
Xa.varsResolver = sy;
Xa.displayName = "@mantine/core/ModalRoot";
const ay = g.createContext(null);
function iy({ children: e }) {
  const [t, n] = g.useState([]), [o, r] = g.useState(Pr("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(ay, {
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
iy.displayName = "@mantine/core/ModalStack";
const wc = we((e) => {
  const { classNames: t, className: n, style: o, styles: r, vars: s, ...a } = ce("ModalTitle", null, e), i = zs();
  return /* @__PURE__ */ l.jsx(mv, {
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
const bC = {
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
  const { title: t, withOverlay: n, overlayProps: o, withCloseButton: r, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: h, ...u } = ce("Modal", bC, e), p = g.use(ay), m = !!t || r, v = p && d ? {
    closeOnEscape: p.currentId === d,
    trapFocus: p.currentId === d,
    zIndex: p.getZIndex(d),
    __handledEscapeEvents: p.handledEscapeEvents
  } : {}, w = n === !1 ? !1 : d && p ? p.currentId === d : c;
  return g.useEffect(() => {
    p && d && (c ? p.addModal(d, h || Pr("modal")) : p.removeModal(d));
  }, [
    c,
    d,
    h
  ]), /* @__PURE__ */ l.jsxs(Xa, {
    radius: i,
    opened: c,
    zIndex: p && d ? p.getZIndex(d) : h,
    ...u,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(bc, {
      visible: w,
      transitionProps: p && d ? { duration: 0 } : void 0,
      ...o
    }), /* @__PURE__ */ l.jsxs(vc, {
      radius: i,
      __hidden: p && d && c ? d !== p.currentId : !1,
      children: [m && /* @__PURE__ */ l.jsxs(yc, { children: [t && /* @__PURE__ */ l.jsx(wc, { children: t }), r && /* @__PURE__ */ l.jsx(gc, { ...s })] }), /* @__PURE__ */ l.jsx(mc, { children: a })]
    })]
  });
});
ft.classes = To;
ft.displayName = "@mantine/core/Modal";
ft.Root = Xa;
ft.Overlay = bc;
ft.Content = vc;
ft.Body = mc;
ft.Header = yc;
ft.Title = wc;
ft.CloseButton = gc;
ft.Stack = iy;
function wC(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const o = Object.values(e).filter((r) => !r.disabled && r.label.trim().toLowerCase() === n);
  return o.length === 1 ? o[0] : void 0;
}
function xC(e) {
  return "group" in e;
}
function $f({ data: e }) {
  if (xC(e)) {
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
const jC = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Xo = we((e) => {
  const { data: t, children: n, size: o, error: r, rightSection: s, unstyled: a, ...i } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], jC, e), c = kv(t).map((d, h) => /* @__PURE__ */ l.jsx($f, { data: d }, h));
  return /* @__PURE__ */ l.jsx(mn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: o,
    pointer: !0,
    error: r,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Ga, {
      size: o,
      error: r,
      unstyled: a
    }),
    children: n || c
  });
});
Xo.classes = mn.classes;
Xo.displayName = "@mantine/core/NativeSelect";
function ly(e, t) {
  var n = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
}
var ms;
(function(e) {
  e.event = "event", e.props = "prop";
})(ms || (ms = {}));
function $o() {
}
function SC(e) {
  var t, n = void 0;
  return function() {
    for (var o = [], r = arguments.length; r--; ) o[r] = arguments[r];
    return t && o.length === t.length && o.every(function(s, a) {
      return s === t[a];
    }) || (t = o, n = e.apply(void 0, o)), n;
  };
}
function ba(e) {
  return !!(e || "").match(/\d/);
}
function zo(e) {
  return e == null;
}
function kC(e) {
  return typeof e == "number" && isNaN(e);
}
function cy(e) {
  return zo(e) || kC(e) || typeof e == "number" && !isFinite(e);
}
function dy(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function CC(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function EC(e, t, n) {
  var o = CC(n), r = e.search(/[1-9]/);
  return r = r === -1 ? e.length : r, e.substring(0, r) + e.substring(r, e.length).replace(o, "$1" + t);
}
function bh(e) {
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
function NC(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), o = n[0].replace(/^0+/, "") || "0", r = n[1] || "";
  return (t ? "-" : "") + o + (r ? "." + r : "");
}
function uy(e, t, n) {
  for (var o = "", r = n ? "0" : "", s = 0; s <= t - 1; s++)
    o += e[s] || r;
  return o;
}
function wh(e, t) {
  return Array(t + 1).join(e);
}
function fy(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var o = t.split(/[eE]/g), r = o[0], s = o[1];
  if (s = Number(s), !s)
    return n + r;
  r = r.replace(".", "");
  var a = 1 + s, i = r.length;
  return a < 0 ? r = "0." + wh("0", Math.abs(a)) + r : a >= i ? r = r + wh("0", a - i) : r = (r.substring(0, a) || "0") + "." + r.substring(a), n + r;
}
function xh(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var o = (e.indexOf(".") !== -1 || n) && t, r = Of(e), s = r.beforeDecimal, a = r.afterDecimal, i = r.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), h = d.split("."), u = s;
  s && Number(h[0]) && (u = s.split("").reverse().reduce(function(w, x, y) {
    return w.length > y ? (Number(w[0]) + Number(x)).toString() + w.substring(1, w.length) : x + w;
  }, h[0]));
  var p = uy(h[1] || "", t, n), m = i ? "-" : "", v = o ? "." : "";
  return "" + m + u + v + p;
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
var py = SC(function(e, t) {
  for (var n = 0, o = 0, r = e.length, s = t.length; e[n] === t[n] && n < r; )
    n++;
  for (; e[r - 1 - o] === t[s - 1 - o] && s - o > n && r - o > n; )
    o++;
  return {
    from: { start: n, end: r - o },
    to: { start: n, end: s - o }
  };
}), PC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function TC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function id(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function RC() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function IC(e) {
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
function MC(e) {
  var t = e.currentValue, n = e.formattedValue, o = e.currentValueIndex, r = e.formattedValueIndex;
  return t[o] === n[r];
}
function AC(e, t, n, o, r, s, a) {
  a === void 0 && (a = MC);
  var i = r.findIndex(function(C) {
    return C;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, o = o + c.length);
  for (var d = n.length, h = e.length, u = {}, p = new Array(d), m = 0; m < d; m++) {
    p[m] = -1;
    for (var v = 0, w = h; v < w; v++) {
      var x = a({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: m,
        formattedValueIndex: v
      });
      if (x && u[v] !== !0) {
        p[m] = v, u[v] = !0;
        break;
      }
    }
  }
  for (var y = o; y < d && (p[y] === -1 || !s(n[y])); )
    y++;
  var S = y === d || p[y] === -1 ? h : p[y];
  for (y = o - 1; y > 0 && p[y] === -1; )
    y--;
  var j = y === -1 || p[y] === -1 ? 0 : p[y] + 1;
  return j > S ? S : o - j < S - o ? j : S;
}
function jh(e, t, n, o) {
  var r = e.length;
  if (t = TC(t, 0, r), o === "left") {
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
function LC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, o = t.length; n < o; n++)
    t[n] = !!(ba(e[n]) || ba(e[n - 1]));
  return t;
}
function hy(e, t, n, o, r, s) {
  s === void 0 && (s = $o);
  var a = bh(function(v, w) {
    var x, y;
    return cy(v) ? (y = "", x = "") : typeof v == "number" || w ? (y = typeof v == "number" ? fy(v) : v, x = o(y)) : (y = r(v, void 0), x = o(y)), { formattedValue: x, numAsString: y };
  }), i = g.useState(function() {
    return a(zo(e) ? t : e, n);
  }), c = i[0], d = i[1], h = bh(function(v, w) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, w);
  }), u = e, p = n;
  zo(e) && (u = c.numAsString, p = !0);
  var m = a(u, p);
  return g.useMemo(function() {
    d(m);
  }, [m.formattedValue]), g.useEffect(function() {
    if (!zo(t) && zo(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      h({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: ms.props });
    }
  }, []), [c, h];
}
function $C(e) {
  return e.replace(/[^0-9]/g, "");
}
function OC(e) {
  return e;
}
function DC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var o = e.customInput, r = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = OC);
  var i = e.removeFormatting;
  i === void 0 && (i = $C);
  var c = e.defaultValue, d = e.valueIsNumericString, h = e.onValueChange, u = e.isAllowed, p = e.onChange;
  p === void 0 && (p = $o);
  var m = e.onKeyDown;
  m === void 0 && (m = $o);
  var v = e.onMouseUp;
  v === void 0 && (v = $o);
  var w = e.onFocus;
  w === void 0 && (w = $o);
  var x = e.onBlur;
  x === void 0 && (x = $o);
  var y = e.value, S = e.getCaretBoundary;
  S === void 0 && (S = LC);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = ba);
  var C = e.isCharacterSame, E = ly(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), I = hy(y, c, !!d, a, i, h), A = I[0], R = A.formattedValue, $ = A.numAsString, T = I[1], B = g.useRef(), z = g.useRef({ formattedValue: R, numAsString: $ }), _ = function(K, J) {
    z.current = { formattedValue: K.formattedValue, numAsString: K.value }, T(K, J);
  }, O = g.useState(!1), q = O[0], F = O[1], M = g.useRef(null), N = g.useRef({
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
    return jh(K, J, S(K), fe);
  }, V = function(K, J, fe) {
    var Ie = S(J), Oe = AC(J, R, K, fe, Ie, j, C);
    return Oe = jh(J, Oe, Ie), Oe;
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
      source: ms.props
    });
  }, [R, $]);
  var Q = M.current ? id(M.current) : void 0, ee = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  ee(function() {
    var K = M.current;
    if (R !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, R, Q);
      K.value = R, H(K, J, R);
    }
  }, [R]);
  var ue = function(K, J, fe) {
    var Ie = J.target, Oe = B.current ? PC(B.current, Ie.selectionEnd) : py(R, K), ge = Object.assign(Object.assign({}, Oe), { lastValue: R }), xe = i(K, ge), Ke = P(xe);
    if (xe = i(Ke, void 0), u && !u(D(Ke, xe))) {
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
    var J = K.target, fe = J.value, Ie = ue(fe, K, ms.event);
    Ie && p(K), B.current = void 0;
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
    M.current = J, N.current.focusTimeout = setTimeout(function() {
      var Ie = J.selectionStart, Oe = J.selectionEnd, ge = J.value;
      ge === void 0 && (ge = "");
      var xe = L(ge, Ie);
      xe !== Ie && !(Ie === 0 && Oe === ge.length) && H(J, xe, ge), w(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, he = function(K) {
    M.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ce = q && RC() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ce }, E, {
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
function Sh(e, t) {
  var n = t.decimalScale, o = t.fixedDecimalScale, r = t.prefix;
  r === void 0 && (r = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = xc(t), d = c.thousandSeparator, h = c.decimalSeparator, u = n !== 0 && e.indexOf(".") !== -1 || n && o, p = Of(e, a), m = p.beforeDecimal, v = p.afterDecimal, w = p.addNegation;
  return n !== void 0 && (v = uy(v, n, !!o)), d && (m = EC(m, d, i)), r && (m = r + m), s && (v = v + s), w && (m = "-" + m), e = m + (u && h || "") + v, e;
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
function zC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), o = new RegExp("(-)(.)*(-)"), r = n.test(e), s = o.test(e);
  return e = e.replace(/-/g, ""), r && !s && t && (e = "-" + e), e;
}
function FC(e, t) {
  return new RegExp("(^-)|[0-9]|" + dy(e), "g");
}
function _C(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function BC(e, t, n) {
  var o;
  t === void 0 && (t = IC(e));
  var r = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, h = d.start, u = d.end, p = xc(n), m = p.allowedDecimalSeparators, v = p.decimalSeparator, w = e[u] === v;
  if (ba(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (u - h === 1 && m.indexOf(e[h]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, h) + x + e.substring(h + 1, e.length);
  }
  var y = function(M, N, P) {
    var D = !1, H = !1;
    s.startsWith("-") ? D = !1 : M.startsWith("--") ? (D = !1, H = !0) : a.startsWith("-") && M.length === a.length ? D = !1 : M[0] === "-" && (D = !0);
    var L = D ? 1 : 0;
    return H && (L = 2), L && (M = M.substring(L), N -= L, P -= L), { value: M, start: N, end: P, hasNegation: D };
  }, S = y(e, h, u), j = S.hasNegation;
  o = S, e = o.value, h = o.start, u = o.end;
  var C = y(t.lastValue, c.start, c.end), E = C.start, I = C.end, A = C.value, R = e.substring(h, u);
  e.length && A.length && (E > A.length - a.length || I < s.length) && !(R && a.startsWith(R)) && (e = A);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : h < s.length && ($ = h), e = e.substring($), u -= $;
  var T = e.length, B = e.length - a.length;
  e.endsWith(a) ? T = B : (u > B || u > e.length - a.length) && (T = u), e = e.substring(0, T), e = zC(j ? "-" + e : e, r), e = (e.match(FC(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(dy(v), "g"), function(M, N) {
    return N === z ? "." : "";
  });
  var _ = Of(e, r), O = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && O === "" && w && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function VC(e, t) {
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
function HC(e) {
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
function qC(e) {
  e = HC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, o = e.allowLeadingZeros, r = e.onKeyDown;
  r === void 0 && (r = $o);
  var s = e.onBlur;
  s === void 0 && (s = $o);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var h = e.defaultValue, u = e.value, p = e.valueIsNumericString, m = e.onValueChange, v = ly(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), w = xc(e), x = w.decimalSeparator, y = w.allowedDecimalSeparators, S = function(F) {
    return Sh(F, e);
  }, j = function(F, M) {
    return BC(F, M, e);
  }, C = zo(u) ? h : u, E = p ?? _C(C, d, t);
  zo(u) ? zo(h) || (E = E || typeof h == "number") : E = E || typeof u == "number";
  var I = function(F) {
    return cy(F) ? F : (typeof F == "number" && (F = fy(F)), E && typeof i == "number" ? xh(F, i, !!c) : F);
  }, A = hy(I(u), I(h), !!E, S, j, m), R = A[0], $ = R.numAsString, T = R.formattedValue, B = A[1], z = function(F) {
    var M = F.target, N = F.key, P = M.selectionStart, D = M.selectionEnd, H = M.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && D < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (P !== D) {
      r(F);
      return;
    }
    N === "Backspace" && H[0] === "-" && P === d.length + 1 && n && ar(M, 1), i && c && (N === "Backspace" && H[P - 1] === x ? (ar(M, P - 1), F.preventDefault()) : N === "Delete" && H[P] === x && F.preventDefault()), y?.includes(N) && H[P] === x && ar(M, P + 1);
    var L = a === !0 ? "," : a;
    N === "Backspace" && H[P - 1] === L && ar(M, P - 1), N === "Delete" && H[P] === L && ar(M, P + 1), r(F);
  }, _ = function(F) {
    var M = $;
    if (M.match(/\d/g) || (M = ""), o || (M = NC(M)), c && i && (M = xh(M, i, c)), M !== $) {
      var N = Sh(M, e);
      B({
        formattedValue: N,
        value: M,
        floatValue: parseFloat(M)
      }, {
        event: F,
        source: ms.event
      });
    }
    s(F);
  }, O = function(F) {
    return F === x ? !0 : ba(F);
  }, q = function(F) {
    var M = F.currentValue, N = F.lastValue, P = F.formattedValue, D = F.currentValueIndex, H = F.formattedValueIndex, L = M[D], V = P[H], W = py(N, M), Q = W.to, ee = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return u === 0 && c && i && M[Q.start] === x && ee(M) < D && ee(P) > H ? !1 : D >= Q.start && D < Q.end && y && y.includes(L) && V === x ? !0 : L === V;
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
      return VC(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function WC(e) {
  var t = qC(e);
  return Jr.createElement(DC, Object.assign({}, t));
}
function kh(e, t) {
  return /\d/.test(e) || e === t;
}
function UC(e, t, n, o) {
  let r = 0;
  for (let s = 0; s < t && s < e.length; s += 1) kh(e[s], o) && (r += 1);
  if (r === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (kh(n[s], o) && (r -= 1, r === 0))
    return s + 1;
  return n.length;
}
function KC(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function GC(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: o, thousandsGroupStyle: r }) {
  const s = new Set([...o, t].filter((m) => m.length === 1)), a = e.split(""), i = a.reduce((m, v, w) => (s.has(v) && m.push(w), m), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], h = i.filter((m) => a[m] === d).length, u = r === "wan" ? 4 : 3;
  let p = -1;
  return h === 1 && (d === t ? p = c : d === n ? p = KC(e, c + 1) === u ? -1 : c : p = c), a.map((m, v) => v === p ? t : s.has(m) && m !== n ? "" : m).join("");
}
function Ch({ direction: e, style: t, ...n }) {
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
const YC = /^(0\.0*|-0(\.0*)?)$/, Eh = /^-?0\d+(\.\d+)?\.?$/, XC = /\.\d*0$/, my = /^-?\d+\.$/;
function Jd(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function ld(e) {
  return typeof e == "bigint";
}
function cd(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || Jd(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function gy(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function dd(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || gy(e, t);
}
function sa(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function bi(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function Vi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function JC(e) {
  return e.toString().replace(".", "").length;
}
function ZC(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && JC(t) < 14 && t !== "";
}
function QC(e, t, n) {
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
}, vy = qe((e, { size: t }) => ({ controls: { "--ni-chevron-size": We(t, "ni-chevron-size") } }));
function Nh(e, t) {
  return t ? `${e}.` : e;
}
function eE(e, t) {
  const n = my.test(e), o = t.trim ? e.replace(/^0+(?=\d)/, "") : e, r = parseFloat(o);
  if (Number.isNaN(r)) return o;
  if (!t.clamp) return t.trim ? Nh(r, n) : e;
  const s = r > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Vo(r, t.min, t.max);
  return !t.trim && s === r ? e : Nh(s, n);
}
function tE(e, t) {
  if (e === "" || e === "-") return e;
  const n = sa(e);
  return n === null ? e : t.clampBehavior === "blur" ? Vi(n, t.min, t.max) : n;
}
const gs = er((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], ud, e), { className: n, classNames: o, styles: r, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: h, max: u, min: p, step: m, hideControls: v, rightSection: w, isAllowed: x, clampBehavior: y, onBlur: S, allowDecimal: j, decimalScale: C, onKeyDown: E, onKeyDownCapture: I, handlersRef: A, startValue: R, disabled: $, rightSectionPointerEvents: T, allowNegative: B, readOnly: z, size: _, rightSectionWidth: O, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: M, withKeyboardEvents: N, trimLeadingZeroesOnBlur: P, allowedDecimalSeparators: D, selectAllOnFocus: H, onMinReached: L, onMaxReached: V, onFocus: W, attributes: Q, ref: ee, ...ue } = t, pe = B ?? !0, Le = M ?? !0, se = _e({
    name: "NumberInput",
    classes: Xd,
    props: t,
    classNames: o,
    styles: r,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: vy
  }), { resolvedClassNames: X, resolvedStyles: ae } = tc({
    classNames: o,
    styles: r,
    props: t
  }), he = g.useRef(ld(d) || ld(h) ? "bigint" : "number");
  ld(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const Ce = he.current === "bigint", [ne, Y] = $t({
    value: d,
    defaultValue: h,
    finalValue: "",
    onChange: i
  }), K = F !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(0), Oe = typeof p == "number" ? p : void 0, ge = typeof u == "number" ? u : void 0, xe = typeof m == "number" ? m : ud.step, Ke = typeof R == "number" ? R : ud.startValue, Ve = bi(p), ie = bi(u), zt = bi(m) ?? BigInt(1), Pe = bi(R) ?? BigInt(0), It = (oe) => !gy(oe, pe) || Le && Eh.test(oe) ? oe : sa(oe) ?? oe, Vn = (oe) => {
    const ye = Number(oe);
    return Number.isSafeInteger(ye) ? ye : void 0;
  }, Nt = (oe, ye) => {
    ye.source === "event" && Y(Ce ? It(oe.value) : ZC(oe.floatValue, oe.value) && !YC.test(oe.value) && !(Le && Eh.test(oe.value)) && !XC.test(oe.value) && !my.test(oe.value) ? oe.floatValue : oe.value), c?.(oe, ye);
  }, vn = (oe) => {
    const ye = String(oe).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ye ? Math.max(0, (ye[1] ? ye[1].length : 0) - (ye[2] ? +ye[2] : 0)) : 0;
  }, Te = (oe) => {
    J.current && typeof oe < "u" && J.current.setSelectionRange(oe, oe);
  }, Ye = g.useRef(zd);
  Ye.current = () => {
    if (Ce) {
      if (!dd(ne, pe)) return;
      let nt;
      const ot = ne;
      if (typeof ot == "bigint") {
        const Pt = ot + zt;
        ie !== void 0 && Pt > ie && V?.(), nt = ie !== void 0 && Pt > ie ? ie : Pt;
      } else if (typeof ot == "string" && ot !== "") {
        const Pt = sa(ot);
        if (Pt === null) return;
        const En = Pt + zt;
        ie !== void 0 && En > ie && V?.(), nt = ie !== void 0 && En > ie ? ie : En;
      } else nt = Vi(Pe, Ve, ie);
      const ht = nt.toString();
      Y(nt), c?.({
        floatValue: Vn(nt),
        formattedValue: ht,
        value: ht
      }, { source: "increment" }), setTimeout(() => Te(J.current?.value.length), 0);
      return;
    }
    if (!cd(ne)) return;
    let oe;
    const ye = vn(ne), Je = vn(xe), no = Math.max(ye, Je), bt = 10 ** no;
    if (!Jd(ne) && (typeof ne != "number" || Number.isNaN(ne))) oe = Vo(Ke, Oe, ge);
    else if (ge !== void 0) {
      const nt = (Math.round(Number(ne) * bt) + Math.round(xe * bt)) / bt;
      nt > ge && V?.(), oe = nt <= ge ? nt : ge;
    } else oe = (Math.round(Number(ne) * bt) + Math.round(xe * bt)) / bt;
    const pt = oe.toFixed(no);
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
      let ot;
      const ht = Ve !== void 0 ? Ve : pe ? void 0 : BigInt(0), Pt = ne;
      if (typeof Pt == "bigint") {
        const Mo = Pt - zt;
        ht !== void 0 && Mo < ht && L?.(), ot = ht !== void 0 && Mo < ht ? ht : Mo;
      } else if (typeof Pt == "string" && Pt !== "") {
        const Mo = sa(Pt);
        if (Mo === null) return;
        const Ks = Mo - zt;
        ht !== void 0 && Ks < ht && L?.(), ot = ht !== void 0 && Ks < ht ? ht : Ks;
      } else ot = Vi(Pe, ht, ie);
      const En = ot.toString();
      Y(ot), c?.({
        floatValue: Vn(ot),
        formattedValue: En,
        value: En
      }, { source: "decrement" }), setTimeout(() => Te(J.current?.value.length), 0);
      return;
    }
    if (!cd(ne)) return;
    let oe;
    const ye = Oe !== void 0 ? Oe : pe ? Number.MIN_SAFE_INTEGER : 0, Je = vn(ne), no = vn(xe), bt = Math.max(Je, no), pt = 10 ** bt;
    if (!Jd(ne) && typeof ne != "number" || Number.isNaN(ne)) oe = Vo(Ke, ye, ge);
    else {
      const ot = (Math.round(Number(ne) * pt) - Math.round(xe * pt)) / pt;
      ye !== void 0 && ot < ye && L?.(), oe = ye !== void 0 && ot < ye ? ye : ot;
    }
    const nt = oe.toFixed(bt);
    Y(parseFloat(nt)), c?.({
      floatValue: parseFloat(nt),
      formattedValue: nt,
      value: nt
    }, { source: "decrement" }), setTimeout(() => Te(J.current?.value.length), 0);
  };
  const vt = (oe) => {
    const ye = oe.clipboardData.getData("text"), Je = ue.decimalSeparator || ".", no = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, bt = GC(ye, {
      decimalSeparator: Je,
      thousandSeparator: no,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (bt !== ye) {
      oe.preventDefault();
      const pt = J.current;
      if (pt) {
        const nt = pt.selectionStart ?? 0, ot = pt.selectionEnd ?? 0, ht = pt.value, Pt = ht.substring(0, nt) + bt + ht.substring(ot);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(pt, Pt), pt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const En = nt + bt.length;
        setTimeout(() => Te(UC(Pt, En, pt.value, Je)), 0);
      }
    }
    ue.onPaste?.(oe);
  }, on = (oe) => {
    E?.(oe), !(z || !N) && (oe.key === "ArrowUp" && (oe.preventDefault(), Ye.current?.()), oe.key === "ArrowDown" && (oe.preventDefault(), nn.current?.()));
  }, or = (oe) => {
    if (I?.(oe), oe.key === "Backspace") {
      const ye = J.current;
      ye && ye.selectionStart === 0 && ye.selectionStart === ye.selectionEnd && (oe.preventDefault(), window.setTimeout(() => Te(0), 0));
    }
  }, rr = (oe) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(oe);
  }, _r = (oe) => {
    let ye = ne;
    Ce ? (y === "blur" && typeof ye == "bigint" && (ye = Vi(ye, Ve, ie)), P && typeof ye == "string" && (ye = tE(ye, {
      min: Ve,
      max: ie,
      clampBehavior: y
    }))) : typeof ye == "number" ? y === "blur" && (ye = Vo(ye, Oe, ge)) : typeof ye == "string" && (ye = eE(ye, {
      min: Oe,
      max: ge,
      trim: !!P && vn(ye) < 15,
      clamp: y === "blur"
    })), ne !== ye && Y(ye), S?.(oe);
  };
  eg(A, {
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
  }, yt = (oe, ye) => {
    oe.preventDefault(), J.current?.focus(), Io(ye), K && (fe.current = window.setTimeout(() => Xe(ye), F));
  }, Gt = () => {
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
        yt(oe, !0);
      },
      onPointerUp: Gt,
      onPointerLeave: Gt,
      children: /* @__PURE__ */ l.jsx(Ch, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(Zn, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && Oe !== void 0 && ne <= Oe || typeof ne == "bigint" && Ve !== void 0 && ne <= Ve,
      mod: { direction: "down" },
      onMouseDown: (oe) => oe.preventDefault(),
      onPointerDown: (oe) => {
        yt(oe, !1);
      },
      onPointerUp: Gt,
      onPointerLeave: Gt,
      children: /* @__PURE__ */ l.jsx(Ch, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(mn, {
    component: WC,
    allowNegative: B,
    className: bo(Xd.root, n),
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
    onPaste: vt,
    onFocus: rr,
    onKeyDown: on,
    onKeyDownCapture: or,
    rightSectionPointerEvents: T ?? ($ ? "none" : void 0),
    rightSectionWidth: O ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: M,
    allowedDecimalSeparators: D,
    onBlur: _r,
    attributes: Q,
    isAllowed: (oe) => {
      if (!(!x || x(oe))) return !1;
      if (y !== "strict") return !0;
      if (!Ce) return QC(oe.floatValue, Oe, ge);
      if (oe.value === "" || oe.value === "-") return !0;
      const ye = sa(oe.value);
      return ye === null ? !0 : (Ve === void 0 || ye >= Ve) && (ie === void 0 || ye <= ie);
    }
  });
});
gs.classes = {
  ...mn.classes,
  ...Xd
};
gs.varsResolver = vy;
gs.displayName = "@mantine/core/NumberInput";
const Df = g.createContext(null), zf = er(((e) => {
  const { value: t, defaultValue: n, onChange: o, size: r, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...h } = ce("RadioGroup", null, e), u = Sn(i), [p, m] = $t({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: o
  }), v = (w) => !c && m(typeof w == "string" ? w : w.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Df, {
    value: {
      value: p,
      onChange: v,
      size: r,
      name: u,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(bn.Wrapper, {
      size: r,
      ...s,
      ...h,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(Av, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
zf.classes = bn.Wrapper.classes;
zf.displayName = "@mantine/core/RadioGroup";
var yy = { card: "m_9dc8ae12" };
const by = g.createContext(null), nE = { withBorder: !0 }, wy = qe((e, { radius: t }) => ({ card: { "--card-radius": Kt(t) } })), jc = we((e) => {
  const t = ce("RadioCard", nE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: h, value: u, onClick: p, name: m, onKeyDown: v, attributes: w, ...x } = t, y = _e({
    name: "RadioCard",
    classes: yy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: wy,
    rootSelector: "card"
  }), { dir: S } = Ul(), j = g.use(Df), C = typeof c == "boolean" ? c : j?.value === u || !1, E = m || j?.name, I = (A) => {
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
  return /* @__PURE__ */ l.jsx(by, {
    value: { checked: C },
    children: /* @__PURE__ */ l.jsx(Zn, {
      mod: [{
        "with-border": h,
        checked: C
      }, d],
      ...y("card"),
      ...x,
      role: "radio",
      "aria-checked": C,
      name: E,
      onClick: (A) => {
        p?.(A), j?.onChange(u || "");
      },
      onKeyDown: I
    })
  });
});
jc.displayName = "@mantine/core/RadioCard";
jc.classes = yy;
jc.varsResolver = wy;
var xy = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const oE = { icon: tg }, jy = qe((e, { radius: t, color: n, size: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(o, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Kt(t),
    "--radio-color": s === "outline" ? c : Ct(n, e),
    "--radio-icon-size": typeof o == "number" ? `calc(${We(o, "radio-size")} * 0.4)` : We(o, "radio-icon-size"),
    "--radio-icon-color": r ? Ct(r, e) : Wa(a, e) ? Os({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Sc = we((e) => {
  const t = ce("RadioIndicator", oE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: h, iconColor: u, autoContrast: p, checked: m, mod: v, variant: w, disabled: x, attributes: y, ...S } = t, j = _e({
    name: "RadioIndicator",
    classes: xy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: y,
    vars: i,
    varsResolver: jy,
    rootSelector: "indicator"
  }), C = g.use(by), E = typeof m == "boolean" ? m : C?.checked || !1;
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
Sc.classes = xy;
Sc.varsResolver = jy;
var Sy = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const rE = {
  labelPosition: "right",
  withErrorStyles: !0
}, ky = qe((e, { size: t, radius: n, color: o, iconColor: r, variant: s, autoContrast: a }) => {
  const i = ec({
    color: o || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Kt(n),
    "--radio-color": s === "outline" ? c : Ct(o, e),
    "--radio-icon-color": r ? Ct(r, e) : Wa(a, e) ? Os({
      color: o,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), an = we((e) => {
  const t = ce("Radio", rE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, id: c, size: d, label: h, labelPosition: u, description: p, error: m, radius: v, color: w, variant: x, disabled: y, wrapperProps: S, icon: j = tg, rootRef: C, iconColor: E, onChange: I, mod: A, attributes: R, withErrorStyles: $, checked: T, ...B } = t, z = _e({
    name: "Radio",
    classes: Sy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: R,
    vars: i,
    varsResolver: ky
  }), _ = g.use(Df), O = _?.size ?? d, q = t.size ? d : O, { styleProps: F, rest: M } = Lg(B), N = Sn(c), P = [
    p ? `${N}-description` : void 0,
    m && typeof m != "boolean" ? `${N}-error` : void 0,
    M["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = _ ? _.value === M.value : void 0, H = {
    checked: D ?? T,
    name: M.name ?? _?.name,
    onChange: (L) => {
      _?.onChange(L), I?.(L);
    },
    disabled: _?.disabled ?? y
  };
  return /* @__PURE__ */ l.jsx(If, {
    ...z("root"),
    __staticSelector: "Radio",
    __stylesApiProps: t,
    id: N,
    size: q,
    labelPosition: u,
    label: h,
    description: p,
    error: m,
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
      mod: { "label-position": u },
      children: [/* @__PURE__ */ l.jsx(re, {
        ...z("radio", {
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
        "aria-describedby": P
      }), /* @__PURE__ */ l.jsx(j, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
an.classes = Sy;
an.varsResolver = ky;
an.displayName = "@mantine/core/Radio";
an.Group = zf;
an.Card = jc;
an.Indicator = Sc;
function sE({ offset: e, position: t, defaultOpened: n }) {
  const [o, r] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: h, placement: u } = ng({
    placement: t,
    middleware: [og({
      crossAxis: !0,
      padding: 5,
      rootBoundary: "document"
    })]
  }), p = u.includes("right") ? e : t.includes("left") ? e * -1 : 0, m = u.includes("bottom") ? e : t.includes("top") ? e * -1 : 0, v = g.useCallback(({ clientX: w, clientY: x }) => {
    !Number.isFinite(w) || !Number.isFinite(x) || d.setPositionReference({ getBoundingClientRect() {
      return {
        width: 0,
        height: 0,
        x: w,
        y: x,
        left: w + p,
        top: x + m,
        right: w,
        bottom: x
      };
    } });
  }, [c.reference]);
  return g.useEffect(() => {
    if (d.floating.current) {
      const w = s.current;
      w.addEventListener("mousemove", v);
      const x = Zx(d.floating.current);
      return x.forEach((y) => {
        y.addEventListener("scroll", h);
      }), () => {
        w.removeEventListener("mousemove", v), x.forEach((y) => {
          y.removeEventListener("scroll", h);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    h,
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
const aE = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: Pr("popover")
}, Cy = qe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Kt(t),
  "--tooltip-bg": n ? Ct(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Cc = we((e) => {
  const t = ce("TooltipFloating", aE, e), { children: n, refProp: o, withinPortal: r, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: h, color: u, label: p, offset: m, position: v, multiline: w, zIndex: x, disabled: y, defaultOpened: S, variant: j, vars: C, portalProps: E, attributes: I, ref: A, ...R } = t, $ = Ir(), T = _e({
    name: "TooltipFloating",
    props: t,
    classes: kc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: I,
    rootSelector: "tooltip",
    vars: C,
    varsResolver: Cy
  }), { handleMouseMove: B, x: z, y: _, opened: O, boundaryRef: q, floating: F, setOpened: M } = sE({
    offset: m,
    position: v,
    defaultOpened: S
  }), N = Kl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const P = ut(q, Yu(N), A), D = N.props, H = (V) => {
    D.onMouseEnter?.(V), B(V), M(!0);
  }, L = (V) => {
    D.onMouseLeave?.(V), M(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(rl, {
    ...E,
    withinPortal: r,
    children: /* @__PURE__ */ l.jsx(re, {
      ...R,
      ...T("tooltip", { style: {
        ...gl(s, $),
        zIndex: x,
        display: !y && O ? "block" : "none",
        top: Number.isFinite(_) ? Math.round(_) : "",
        left: Number.isFinite(z) ? Math.round(z) : ""
      } }),
      variant: j,
      ref: F,
      mod: { multiline: w },
      children: p
    })
  }), g.cloneElement(N, {
    ...D,
    [o]: P,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
Cc.classes = kc;
Cc.varsResolver = Cy;
Cc.displayName = "@mantine/core/TooltipFloating";
const Ey = g.createContext({ withinGroup: !1 }), iE = {
  openDelay: 0,
  closeDelay: 0
};
function Ff(e) {
  const { openDelay: t, closeDelay: n, children: o } = ce("TooltipGroup", iE, e);
  return /* @__PURE__ */ l.jsx(Ey, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(Qx, {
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
function lE(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function cE(e) {
  const t = lE(e.middlewares), n = [i0(e.offset)];
  return t.shift && n.push(og(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Fp() : Fp(t.flip)), n.push(l0({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? ed() : ed(t.inline)) : e.inline && n.push(ed()), n;
}
function dE(e) {
  const [t, n] = g.useState(e.defaultOpened), o = typeof e.opened == "boolean" ? e.opened : t, r = g.use(Ey).withinGroup, s = Sn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: h, placement: u, middlewareData: { arrow: { x: p, y: m } = {} } } = ng({
    strategy: e.strategy,
    placement: e.position,
    open: o,
    onOpenChange: a,
    middleware: cE(e),
    whileElementsMounted: c0
  }), { delay: v, currentId: w, setCurrentId: x } = e0(d, { id: s }), { getReferenceProps: y, getFloatingProps: S } = t0([
    n0(d, {
      enabled: e.events?.hover,
      delay: r ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? o0() : null
    }),
    r0(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    s0(d, { role: "tooltip" }),
    a0(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(u);
  Zl(() => {
    j.current !== u && (j.current = u, e.onPositionChange?.(u));
  }, [u]);
  const C = o && w && w !== s;
  return {
    x: i,
    y: c,
    arrowX: p,
    arrowY: m,
    reference: h.setReference,
    floating: h.setFloating,
    getFloatingProps: S,
    getReferenceProps: y,
    isGroupPhase: C,
    opened: o,
    placement: u
  };
}
const uE = {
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
}, Ny = qe((e, { radius: t, color: n, variant: o, autoContrast: r }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: r,
    variant: o || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Kt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), Ar = we((e) => {
  const t = ce("Tooltip", uE, e), { children: n, position: o, refProp: r, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: h, withinPortal: u, radius: p, color: m, classNames: v, styles: w, unstyled: x, style: y, className: S, withArrow: j, arrowSize: C, arrowOffset: E, arrowRadius: I, arrowPosition: A, offset: R, transitionProps: $, multiline: T, events: B, interactive: z, zIndex: _, disabled: O, onClick: q, onMouseEnter: F, onMouseLeave: M, inline: N, variant: P, keepMounted: D, vars: H, portalProps: L, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: ee, attributes: ue, target: pe, ref: Le, ...se } = t, { dir: X } = Ul(), ae = g.useRef(null), he = dE({
    position: d0(X, o),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: h,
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
    varsResolver: Ny
  }), ne = Kl(n);
  if (!pe && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ce("tooltip"), K = z && !O && !!he.opened, J = A === "merge" && j ? u0({
    position: he.placement,
    dir: X
  }) : void 0;
  if (pe) {
    const ge = rh($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(rl, {
      ...L,
      withinPortal: u,
      children: /* @__PURE__ */ l.jsx(ul, {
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
          children: [s, /* @__PURE__ */ l.jsx(_p, {
            ref: ae,
            arrowX: he.arrowX,
            arrowY: he.arrowY,
            visible: j,
            position: he.placement,
            arrowSize: C,
            arrowOffset: E,
            arrowRadius: I,
            arrowPosition: A,
            ...Ce("arrow")
          })]
        })
      })
    }) });
  }
  const fe = ne.props, Ie = ut(he.reference, Yu(ne), Le), Oe = rh($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(rl, {
    ...L,
    withinPortal: u,
    children: /* @__PURE__ */ l.jsx(ul, {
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
        children: [s, /* @__PURE__ */ l.jsx(_p, {
          ref: ae,
          arrowX: he.arrowX,
          arrowY: he.arrowY,
          visible: j,
          position: he.placement,
          arrowSize: C,
          arrowOffset: E,
          arrowRadius: I,
          arrowPosition: A,
          ...Ce("arrow")
        })]
      })
    })
  }), g.cloneElement(ne, he.getReferenceProps({
    onClick: q,
    onMouseEnter: F,
    onMouseLeave: M,
    onMouseMove: t.onMouseMove,
    onPointerDown: t.onPointerDown,
    onPointerEnter: t.onPointerEnter,
    ...fe,
    className: bo(S, fe.className),
    [r]: Ie
  }))] });
});
Ar.classes = kc;
Ar.varsResolver = Ny;
Ar.displayName = "@mantine/core/Tooltip";
Ar.Floating = Cc;
Ar.Group = Ff;
var Py = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const fE = { withItemsBorders: !0 }, Ty = qe((e, { radius: t, color: n, transitionDuration: o, size: r, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Kt(t),
  "--sc-color": n ? Ct(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": o === void 0 ? void 0 : `${o}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(r, "sc-padding"),
  "--sc-font-size": fl(r)
} })), Jo = er((e) => {
  const t = ce("SegmentedControl", fE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: h, onChange: u, size: p, name: m, disabled: v, readOnly: w, fullWidth: x, orientation: y, radius: S, color: j, transitionDuration: C, transitionTimingFunction: E, variant: I, autoContrast: A, withItemsBorders: R, mod: $, attributes: T, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: Py,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Ty
  }), O = Ir(), q = c.map((se) => SS(se) ? {
    label: `${se}`,
    value: se
  } : se), F = yS(), [M, N] = g.useState(Qp()), [P, D] = g.useState(null), [H, L] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, L({ ...H }));
  }, [W, Q] = $t({
    value: d,
    defaultValue: h,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: u
  }), ee = Sn(m), ue = q.map((se) => `${se.value}`), pe = q.map((se) => /* @__PURE__ */ g.createElement(re, {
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
    __vars: { "--sc-label-color": j !== void 0 ? Os({
      color: j,
      theme: O,
      autoContrast: A
    }) : void 0 },
    key: `${se.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: se.label
  })))), Le = ut(B, D);
  return th(() => {
    N(Qp());
  }, [c.length]), th(() => {
    L((se) => {
      const X = {};
      return ue.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(re, {
    ..._("root"),
    variant: I,
    size: p,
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
    }, M), pe]
  });
});
Jo.classes = Py;
Jo.varsResolver = Ty;
Jo.displayName = "@mantine/core/SegmentedControl";
const pE = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, ls = er((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], pE, e), { classNames: n, styles: o, unstyled: r, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: h, onBlur: u, onClick: p, onChange: m, data: v, value: w, defaultValue: x, selectFirstOptionOnChange: y, selectFirstOptionOnDropdownOpen: S, onOptionSubmit: j, comboboxProps: C, readOnly: E, disabled: I, filter: A, limit: R, withScrollArea: $, maxDropdownHeight: T, floatingHeight: B, size: z, searchable: _, rightSection: O, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: M, nothingFoundMessage: N, name: P, form: D, searchValue: H, defaultSearchValue: L, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: ee, id: ue, clearable: pe, clearSectionMode: Le, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: he, autoComplete: Ce, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Ie, openOnFocus: Oe, attributes: ge, ...xe } = t, Ke = g.useMemo(() => kv(v), [v]), Ve = g.useRef({}), ie = g.useMemo(() => Cv(Ke), [Ke]), zt = Sn(ue), [Pe, It, Vn] = $t({
    value: w,
    defaultValue: x,
    finalValue: null,
    onChange: m
  }), Nt = Pe != null ? `${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`] : void 0, vn = hS(Nt), [Te, Ye, nn] = $t({
    value: H,
    defaultValue: L,
    finalValue: Nt ? Nt.label : "",
    onChange: V
  }), vt = Pf({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), S ? vt.selectFirstOption() : vt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(vt.resetSelectedOption, 0);
    }
  }), on = (Xe) => {
    Ye(Xe), vt.resetSelectedOption();
  }, { resolvedClassNames: or, resolvedStyles: rr } = tc({
    props: t,
    styles: o,
    classNames: n
  });
  g.useEffect(() => {
    y && vt.selectFirstOption();
  }, [y, Te]), g.useEffect(() => {
    w === null && on(""), w != null && Nt && (vn?.value !== Nt.value || vn?.label !== Nt.label) && on(Nt.label);
  }, [w, Nt]), g.useEffect(() => {
    !Vn && !nn && on(Pe != null ? `${Pe}` in ie ? ie[`${Pe}`]?.label : Ve.current[`${Pe}`]?.label || "" : "");
  }, [ie, Pe]), g.useEffect(() => {
    Pe && `${Pe}` in ie && (Ve.current[`${Pe}`] = ie[`${Pe}`]);
  }, [ie, Pe]);
  const _r = /* @__PURE__ */ l.jsx($e.ClearButton, {
    ...se,
    onClear: () => {
      It(null, null), on(""), he?.();
    }
  }), Io = pe && Pe != null && !I && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs($e, {
    store: vt,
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
      const yt = W && `${ie[Xe].value}` == `${Pe}` ? null : ie[Xe], Gt = yt ? yt.value : null;
      Gt !== Pe && It(Gt, yt), !Vn && on(Gt != null && yt?.label || ""), vt.closeDropdown();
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
        disabled: I,
        readOnly: E || !_,
        value: Te,
        onChange: (Xe) => {
          if (Jk(Xe)) {
            if (!E) {
              const yt = wC(ie, Xe.currentTarget.value);
              yt && `${yt.value}` != `${Pe}` && (It(yt.value, yt), !Vn && on(yt.label));
            }
            return;
          }
          on(Xe.currentTarget.value), vt.openDropdown(), y && vt.selectFirstOption();
        },
        onFocus: (Xe) => {
          Oe && _ && vt.openDropdown(), h?.(Xe);
        },
        onBlur: (Xe) => {
          Ie && vt.clickSelectedOption(), vt.closeDropdown();
          const yt = Pe != null && (`${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`]);
          on(yt && yt.label || ""), u?.(Xe);
        },
        onClick: (Xe) => {
          _ ? vt.openDropdown() : vt.toggleDropdown(), p?.(Xe);
        },
        classNames: or,
        styles: rr,
        unstyled: r,
        pointer: !_,
        error: Q,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(Xk, {
      data: Ke,
      hidden: E || I,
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
      withAlignedLabels: M,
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
    disabled: I,
    ...X
  })] });
});
ls.classes = {
  ...mn.classes,
  ...$e.classes
};
ls.displayName = "@mantine/core/Select";
function Ry(e) {
  if (e !== void 0)
    return typeof e == "number" ? et(e) : e;
}
function hE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = Ir(), i = t === void 0 ? e : t, c = o !== void 0, d = uf({
    "--sg-spacing-x": cn(as(e)),
    "--sg-spacing-y": cn(as(i)),
    "--sg-auto-rows": r,
    ...c ? { "--sg-min-col-width": Ry(o) } : { "--sg-cols": as(n)?.toString() }
  }), h = Di(a.breakpoints).reduce((p, m) => (p[m] || (p[m] = {}), typeof e == "object" && e[m] !== void 0 && (p[m]["--sg-spacing-x"] = cn(e[m])), typeof i == "object" && i[m] !== void 0 && (p[m]["--sg-spacing-y"] = cn(i[m])), !c && typeof n == "object" && n[m] !== void 0 && (p[m]["--sg-cols"] = n[m]), p), {}), u = sS(Di(h), a.breakpoints).filter((p) => Di(h[p.value]).length > 0).map((p) => ({
    query: `(min-width: ${a.breakpoints[p.value]})`,
    styles: h[p.value]
  }));
  return /* @__PURE__ */ l.jsx(df, {
    styles: d,
    media: u,
    selector: s
  });
}
function fd(e) {
  return typeof e == "object" && e !== null ? Di(e) : [];
}
function mE(e) {
  return e.sort((t, n) => dl(t) - dl(n));
}
function gE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o }) {
  return mE(Array.from(/* @__PURE__ */ new Set([
    ...fd(e),
    ...fd(t),
    ...o !== void 0 ? [] : fd(n)
  ])));
}
function vE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: o, autoRows: r, selector: s }) {
  const a = t === void 0 ? e : t, i = o !== void 0, c = uf({
    "--sg-spacing-x": cn(as(e)),
    "--sg-spacing-y": cn(as(a)),
    "--sg-auto-rows": r,
    ...i ? { "--sg-min-col-width": Ry(o) } : { "--sg-cols": as(n)?.toString() }
  }), d = gE({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: o
  }), h = d.reduce((p, m) => (p[m] || (p[m] = {}), typeof e == "object" && e[m] !== void 0 && (p[m]["--sg-spacing-x"] = cn(e[m])), typeof a == "object" && a[m] !== void 0 && (p[m]["--sg-spacing-y"] = cn(a[m])), !i && typeof n == "object" && n[m] !== void 0 && (p[m]["--sg-cols"] = n[m]), p), {}), u = d.map((p) => ({
    query: `simple-grid (min-width: ${p})`,
    styles: h[p]
  }));
  return /* @__PURE__ */ l.jsx(df, {
    styles: c,
    container: u,
    selector: s
  });
}
var Iy = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const yE = {
  cols: 1,
  spacing: "md",
  type: "media"
}, po = we((e) => {
  const t = ce("SimpleGrid", yE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: h, type: u, minColWidth: p, autoFlow: m, autoRows: v, attributes: w, ...x } = t, y = _e({
    name: "SimpleGrid",
    classes: Iy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i
  }), S = Ag(), j = p !== void 0 ? m || "auto-fill" : void 0;
  return u === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(vE, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...y("container"),
    children: /* @__PURE__ */ l.jsx(re, {
      ...y("root", { className: S }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(hE, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx(re, {
    ...y("root", { className: S }),
    ...x,
    "data-auto-cols": j
  })] });
});
po.classes = Iy;
po.displayName = "@mantine/core/SimpleGrid";
const [bE, wE] = No("Table component was not found in the tree");
var Ja = {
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
function xE(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Lr(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, o = we((r) => {
    const s = ce(n, {}, r), { classNames: a, className: i, style: c, styles: d, ...h } = s, u = wE();
    return /* @__PURE__ */ l.jsx(re, {
      component: e,
      ...xE(u, t),
      ...u.getStyles(e, {
        className: i,
        classNames: a,
        style: c,
        styles: d,
        props: s
      }),
      ...h
    });
  });
  return o.displayName = `@mantine/core/${n}`, o.classes = Ja, o;
}
const Zd = Lr("th", { columnBorder: !0 }), My = Lr("td", { columnBorder: !0 }), Hi = Lr("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), Ay = Lr("thead", { stickyHeader: !0 }), Ly = Lr("tbody"), $y = Lr("tfoot"), Oy = Lr("caption", { captionSide: !0 }), jE = { type: "scrollarea" }, Dy = qe((e, { minWidth: t, maxHeight: n, type: o }) => ({ scrollContainer: {
  "--table-min-width": et(t),
  "--table-max-height": et(n),
  "--table-overflow": o === "native" ? "auto" : void 0
} })), Ec = we((e) => {
  const t = ce("TableScrollContainer", jE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: h, type: u, scrollAreaProps: p, attributes: m, ...v } = t, w = _e({
    name: "TableScrollContainer",
    classes: Ja,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: Dy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(re, {
    component: u === "scrollarea" ? to : "div",
    ...u === "scrollarea" ? h ? {
      offsetScrollbars: "xy",
      ...p
    } : {
      offsetScrollbars: "x",
      ...p
    } : {},
    ...w("scrollContainer"),
    ...v,
    children: /* @__PURE__ */ l.jsx("div", {
      ...w("scrollContainerInner"),
      children: c
    })
  });
});
Ec.classes = Ja;
Ec.varsResolver = Dy;
Ec.displayName = "@mantine/core/TableScrollContainer";
function _f({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Oy, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(Ay, { children: /* @__PURE__ */ l.jsx(Hi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(Zd, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(Ly, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Hi, { children: t.map((o, r) => /* @__PURE__ */ l.jsx(My, { children: o }, r)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx($y, { children: /* @__PURE__ */ l.jsx(Hi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(Zd, { children: t }, n)) }) })
  ] });
}
_f.displayName = "@mantine/core/TableDataRenderer";
const SE = {
  withRowBorders: !0,
  verticalSpacing: 7
}, zy = qe((e, { layout: t, captionSide: n, horizontalSpacing: o, verticalSpacing: r, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: h, stickyHeader: u }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": cn(o),
  "--table-vertical-spacing": cn(r),
  "--table-border-color": s ? Ct(s, e) : void 0,
  "--table-striped-color": c && a ? Ct(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? Ct(i, e) : void 0,
  "--table-sticky-header-offset": u ? et(h) : void 0
} })), At = we((e) => {
  const t = ce("Table", SE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: h, stripedColor: u, highlightOnHoverColor: p, striped: m, highlightOnHover: v, withColumnBorders: w, withRowBorders: x, withTableBorder: y, borderColor: S, layout: j, data: C, children: E, stickyHeader: I, stickyHeaderOffset: A, mod: R, tabularNums: $, attributes: T, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: o,
    style: r,
    classes: Ja,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "table",
    vars: i,
    varsResolver: zy,
    stable: !0
  }), _ = m === !0 ? "odd" : m || void 0, O = h || "bottom", q = g.useMemo(() => ({
    getStyles: z,
    stickyHeader: I,
    striped: _,
    highlightOnHover: v,
    withColumnBorders: w,
    withRowBorders: x,
    captionSide: O
  }), [
    z,
    I,
    _,
    v,
    w,
    x,
    O
  ]);
  return /* @__PURE__ */ l.jsx(bE, {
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
At.classes = Ja;
At.varsResolver = zy;
At.displayName = "@mantine/core/Table";
At.Td = My;
At.Th = Zd;
At.Tr = Hi;
At.Thead = Ay;
At.Tbody = Ly;
At.Tfoot = $y;
At.Caption = Oy;
At.ScrollContainer = Ec;
At.DataRenderer = _f;
const [kE, Bf] = No("Tabs component was not found in the tree");
var Za = {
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
  const t = ce("TabsList", null, e), { children: n, className: o, grow: r, justify: s, classNames: a, styles: i, style: c, mod: d, ...h } = t, u = Bf();
  return /* @__PURE__ */ l.jsx(re, {
    ...u.getStyles("list", {
      className: o,
      style: c,
      classNames: a,
      styles: i,
      props: t,
      variant: u.variant
    }),
    role: "tablist",
    variant: u.variant,
    mod: [{
      grow: r,
      orientation: u.orientation,
      placement: u.orientation === "vertical" && u.placement,
      inverted: u.inverted
    }, d],
    "aria-orientation": u.orientation,
    __vars: { "--tabs-justify": s },
    ...h,
    children: n
  });
});
Vf.classes = Za;
Vf.displayName = "@mantine/core/TabsList";
const Hf = we((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: o, value: r, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...h } = t, u = Mg(), p = Bf();
  g.useEffect(() => (p.setMountedPanel(r, !0), () => {
    p.setMountedPanel(r, !1);
  }), [r]);
  const m = p.value === r, v = p.keepMounted || d, w = p.keepMountedMode !== "display-none", x = v && w && u !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
    mode: m ? "visible" : "hidden",
    children: n
  }) : v || m ? n : null;
  return /* @__PURE__ */ l.jsx(re, {
    ...p.getStyles("panel", {
      className: o,
      classNames: s,
      styles: a,
      style: [i, m ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: p.orientation }, c],
    role: "tabpanel",
    id: p.getPanelId(r),
    "aria-labelledby": p.getTabId(r),
    ...h,
    children: x
  });
});
Hf.classes = Za;
Hf.displayName = "@mantine/core/TabsPanel";
const qf = we((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: o, rightSection: r, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: h, style: u, classNames: p, styles: m, vars: v, mod: w, tabIndex: x, ...y } = t, S = Ir(), { dir: j } = Ul(), C = Bf(), E = a === C.value, I = (R) => {
    C.onChange(C.allowTabDeactivation && a === C.value ? null : a), i?.(R);
  }, A = {
    classNames: p,
    styles: m,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(Zn, {
    ...C.getStyles("tab", {
      className: n,
      style: u,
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
    onClick: I,
    __vars: { "--tabs-color": h ? Ct(h, S) : void 0 },
    onKeyDown: Xm({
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
qf.classes = Za;
qf.displayName = "@mantine/core/TabsTab";
const Ph = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", CE = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Fy = qe((e, { radius: t, color: n, autoContrast: o }) => ({ root: {
  "--tabs-radius": Kt(t),
  "--tabs-color": Ct(n, e),
  "--tabs-text-color": Wa(o, e) ? Os({
    color: n,
    theme: e,
    autoContrast: o
  }) : void 0
} })), Mt = we((e) => {
  const t = ce("Tabs", CE, e), { defaultValue: n, value: o, onChange: r, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: h, variant: u, color: p, radius: m, inverted: v, placement: w, keepMounted: x, keepMountedMode: y, classNames: S, styles: j, unstyled: C, className: E, style: I, vars: A, autoContrast: R, mod: $, attributes: T, ...B } = t, z = Sn(c), _ = g.useRef(/* @__PURE__ */ new Set()), O = cS(), q = g.useCallback((P, D) => {
    const H = _.current;
    D && !H.has(P) ? (H.add(P), O()) : !D && H.has(P) && (H.delete(P), O());
  }, []), [F, M] = $t({
    value: o,
    defaultValue: n,
    finalValue: null,
    onChange: r
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: Za,
    className: E,
    style: I,
    classNames: S,
    styles: j,
    unstyled: C,
    attributes: T,
    vars: A,
    varsResolver: Fy
  });
  return /* @__PURE__ */ l.jsx(kE, {
    value: {
      placement: w,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: hl(`${z}-tab`, Ph),
      getPanelId: hl(`${z}-panel`, Ph),
      onChange: M,
      allowTabDeactivation: h,
      variant: u,
      color: p,
      radius: m,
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
      variant: u,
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
Mt.classes = Za;
Mt.varsResolver = Fy;
Mt.displayName = "@mantine/core/Tabs";
Mt.Tab = qf;
Mt.Panel = Hf;
Mt.List = Vf;
const tt = we((e) => {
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
tt.classes = mn.classes;
tt.displayName = "@mantine/core/TextInput";
function wa(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const o = wa(e, n.children);
      if (o) return o;
    }
  }
  return null;
}
function vl(e, t, n = []) {
  const o = wa(e, t);
  return o ? !Array.isArray(o.children) || o.children.length === 0 ? [o.value] : (o.children.forEach((r) => {
    Array.isArray(r.children) && r.children.length > 0 ? vl(r.value, t, n) : n.push(r.value);
  }), n) : n;
}
function _y(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(..._y(n.children)) : t.push(n.value), t), []);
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
function EE(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Nc(t, n).result.some((o) => o.value === e && o.checked);
}
const NE = _g(EE);
function PE(e, t, n) {
  return n.length === 0 ? !1 : Nc(t, n).result.some((o) => o.value === e && o.indeterminate);
}
const TE = _g(PE);
function By(e, t, n, o = {}) {
  return t.forEach((r) => {
    o[r.value] = r.value in e ? e[r.value] : r.value === n, Array.isArray(r.children) && By(e, r.children, n, o);
  }), o;
}
function RE(e, t, n) {
  if (n) return e;
  const o = [];
  return e.forEach((r) => o.push(...vl(r, t))), Array.from(new Set(o));
}
function Vy(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Vy(n.children));
  return t;
}
function Hy({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: o, initialExpandedState: r = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: h, onExpandedStateChange: u, onLoadChildren: p, checkStrictly: m = !1 } = {}) {
  const [v, w] = g.useState([]), [x, y] = $t({
    value: t,
    defaultValue: r,
    finalValue: {},
    onChange: u
  }), [S, j] = $t({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: h
  }), [C, E] = $t({
    value: o,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [I, A] = g.useState(null), R = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [T, B] = g.useState([]), [z, _] = g.useState({}), O = g.useCallback((Y) => {
    y(By(x, Y, S)), E(RE(C, Y, m)), w(Y);
  }, [
    S,
    C,
    x,
    m
  ]), q = g.useCallback(async (Y) => {
    if (p && !(R.current.has(Y) || $.current.has(Y))) {
      R.current.add(Y), B(Array.from(R.current)), _((K) => {
        if (!(Y in K)) return K;
        const J = { ...K };
        return delete J[Y], J;
      });
      try {
        await p(Y), $.current.add(Y);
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
  }, [p]), F = g.useCallback((Y) => {
    if (!p) return;
    const K = wa(Y, v);
    K && K.hasChildren && !Array.isArray(K.children) && q(Y);
  }, [
    p,
    v,
    q
  ]), M = g.useCallback((Y) => {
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
    I === Y && A(null), j(S.filter((K) => K !== Y));
  }, [S]), Q = g.useCallback(() => {
    j([]), A(null);
  }, []), ee = g.useCallback((Y) => {
    if (m)
      C.includes(Y) || E([...C, Y]);
    else {
      const K = vl(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...C, ...K])));
    }
  }, [
    v,
    C,
    m
  ]), ue = g.useCallback((Y) => {
    if (m) E(C.filter((K) => K !== Y));
    else {
      const K = vl(Y, v);
      E(C.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    C,
    m
  ]), pe = g.useCallback(() => {
    E(m ? Vy(v) : _y(v));
  }, [v, m]), Le = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => m ? C.map((Y) => {
    const K = wa(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : Nc(v, C).result, [
    m,
    C,
    v
  ]), X = g.useCallback((Y) => m ? C.includes(Y) : NE(Y, v, C), [
    m,
    C,
    v
  ]), ae = g.useCallback((Y) => m ? !1 : TE(Y, v, C), [
    m,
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
    checkStrictly: m,
    multiple: a,
    expandedState: x,
    selectedState: S,
    checkedState: C,
    anchorNode: I,
    initialize: O,
    toggleExpanded: M,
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
    m,
    a,
    x,
    S,
    C,
    I,
    O,
    M,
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
function IE(e, t, n) {
  const o = wa(t, e);
  if (!o || !o.children) return !1;
  function r(s) {
    for (const a of s)
      if (a.value === n || a.children && r(a.children)) return !0;
    return !1;
  }
  return r(o.children);
}
function ME(e, t, n, o) {
  const r = t.getBoundingClientRect(), s = e.clientY - r.top, a = r.height;
  return n ? o ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const AE = {
  elementProps: {},
  dragHandleProps: void 0
};
function LE({ nodeValue: e, hasChildren: t, isExpanded: n, data: o, onDragDrop: r, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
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
        if (!x || x === e || IE(o, x, e)) return;
        const y = w.currentTarget, S = ME(w, y, t, n);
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
  } : AE;
}
function Th(e, t, n) {
  if (!e || !t) return [];
  const o = n.indexOf(e), r = n.indexOf(t), s = Math.min(o, r), a = Math.max(o, r);
  return n.slice(s, a + 1);
}
function $E(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Wf({ node: e, getStyles: t, rootIndex: n, controller: o, expandOnClick: r, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: h, expandOnSpace: u, checkOnSpace: p, keepMounted: m, onDragDrop: v, allowDrop: w, withDragHandle: x, dragStateRef: y, data: S }) {
  const j = g.useRef(null), C = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !C, I = C || E, A = o.isNodeLoading(e.value), R = o.getNodeLoadError(e.value), $ = o.expandedState[e.value] || !1, T = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Wf, {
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
    allowRangeSelection: h,
    expandOnSpace: u,
    checkOnSpace: p,
    keepMounted: m,
    onDragDrop: v,
    allowDrop: w,
    withDragHandle: x,
    dragStateRef: y,
    data: S
  }, N.value)), { elementProps: B, dragHandleProps: z } = LE({
    nodeValue: e.value,
    hasChildren: I,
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
      if (N.stopPropagation(), N.preventDefault(), $ && I) o.collapse(e.value);
      else if (a) {
        const P = Bp(N.currentTarget, "[role=treeitem]");
        P?.setAttribute("data-focus-ring", "true"), P?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const P = Bp(N.currentTarget, "[data-tree-root]");
      if (!P) return;
      N.stopPropagation(), N.preventDefault();
      const D = Array.from(P.querySelectorAll("[role=treeitem]")).filter((W) => $E(W, P)), H = D.indexOf(N.currentTarget);
      if (H === -1) return;
      const L = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = D[L];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = D[L];
        W && o.setSelectedState(Th(o.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (u && (N.stopPropagation(), N.preventDefault(), o.toggleExpanded(e.value)), p && (N.stopPropagation(), N.preventDefault(), o.isNodeChecked(e.value) ? o.uncheckNode(e.value) : o.checkNode(e.value)));
  }, O = (N) => {
    N.stopPropagation(), h && N.shiftKey && o.anchorNode ? (o.setSelectedState(Th(o.anchorNode, e.value, d)), j.current?.focus()) : (r && o.toggleExpanded(e.value), s && o.select(e.value), j.current?.focus());
  }, q = o.selectedState.includes(e.value), F = {
    ...t("label"),
    onClick: O,
    "data-selected": q || void 0,
    "data-value": e.value,
    ...B
  }, M = $ && A && T.length === 0;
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
        hasChildren: I,
        isLoading: A,
        loadError: R,
        elementProps: F,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...F,
        children: e.label
      }),
      M && /* @__PURE__ */ l.jsx(re, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: /* @__PURE__ */ l.jsx("li", {
          ...t("node", { style: { "--label-offset": `calc(var(--level-offset) * ${i})` } }),
          children: /* @__PURE__ */ l.jsx("div", {
            ...t("label"),
            children: /* @__PURE__ */ l.jsx($g, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      m && T.length > 0 ? /* @__PURE__ */ l.jsx(g.Activity, {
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
var qy = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Wy(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Wy(n.children)), t), []);
}
const OE = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Uy = qe((e, { levelOffset: t }) => ({ root: { "--level-offset": cn(t) } })), Pc = we((e) => {
  const t = ce("Tree", OE, e), { classNames: n, className: o, style: r, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: h, renderNode: u, selectOnClick: p, clearSelectionOnOutsideClick: m, allowRangeSelection: v, expandOnSpace: w, levelOffset: x, checkOnSpace: y, keepMounted: S, onDragDrop: j, allowDrop: C, withDragHandle: E, withLines: I, attributes: A, ref: R, ...$ } = t, T = Hy(), B = h || T, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: qy,
    props: t,
    className: o,
    style: r,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Uy
  }), O = f0(() => m && B.clearSelected()), q = ut(R, O), F = g.useMemo(() => Wy(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const M = c.map((N, P) => /* @__PURE__ */ l.jsx(Wf, {
    node: N,
    getStyles: _,
    rootIndex: P,
    expandOnClick: d,
    selectOnClick: p,
    controller: B,
    renderNode: u,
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
    "data-with-lines": I || void 0,
    children: M
  });
});
Pc.displayName = "@mantine/core/Tree";
Pc.classes = qy;
Pc.varsResolver = Uy;
function DE(e) {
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
function Ky(e, t) {
  const { created: n = [], changed: o = [], removed: r = [] } = e ?? {}, s = (c) => t ? t.has(c) : !r.includes(c), a = n.find(s) ?? o.find(s), i = a ?? r[0] ?? n[0] ?? o[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function Gy(e, t, n) {
  const { project: o, documentId: r, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: h } = e, u = DE(h);
  return {
    project: o,
    documentId: r,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: h,
    kind: u,
    ...Ky(e, n),
    canUndo: t && i.kind === "agent" && (u === "applied" || u === "batchApplied")
  };
}
function zE(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function FE(e, t, n) {
  const o = e.slice().reverse();
  if (t === n) return o;
  const r = [];
  for (const s of n) {
    if (t.includes(s) || o.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    r.push(s);
  }
  return r.concat(o).slice(0, 50);
}
function _E(e, t, n) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = Gy(a, !o.has(a.project), n?.(a));
    i.projectName = t.get(a.project), o.add(a.project);
    const c = r.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return r.set(a.project, c), i;
  });
}
function BE(e, t, n, o, r) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = o?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, h) => Gy(d, h === 0, r));
  if (o)
    for (let d = o.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const h = o.entries[d], { transaction: u, position: p, actor: m, kind: v, recordedAt: w, operation: x, outcome: y } = h, S = a.get(u), j = c.length === 0;
      c.push({
        project: t,
        documentId: n,
        transaction: u,
        version: p,
        actor: m,
        kind: v,
        recordedAt: w,
        operation: S?.operation ?? x?.op,
        source: S?.source,
        ...Ky(y ?? S, r),
        canUndo: j && o.sequence === void 0 ? void 0 : j && m.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function VE(e) {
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
    const h = t;
    h.onopen = () => {
      h === t && (window.clearTimeout(r), r = window.setTimeout(i, 3e3));
    }, h.onerror = () => {
      h === t && c();
    }, h.onmessage = ({ data: u }) => {
      if (h !== t) return;
      let p;
      try {
        p = JSON.parse(u);
      } catch {
        return;
      }
      switch (p?.type) {
        case "snapshot":
        case "agents":
        case "project":
        case "workspace":
        case "assets":
          i(), e.receive(p);
      }
    };
  }
  return d(), () => {
    a = !0, window.clearTimeout(n), window.clearTimeout(r), window.clearInterval(o), t?.close(), t = null;
  };
}
function Rh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function Yy(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), o = [
    "[mcp_servers.assemblash]",
    `command = ${Rh(e.executable)}`,
    `args = [${t.map(Rh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: f("agents.jsonTitle"), hint: f("agents.jsonHint"), text: n },
    { id: "codex", title: f("agents.codexTitle"), hint: f("agents.codexHint"), text: o },
    { id: "url", title: f("agents.urlTitle"), hint: f("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function Xy(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(f("agents.copyRefused"));
}
function HE({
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
  const i = n === null ? [] : Yy(n);
  return /* @__PURE__ */ l.jsxs(
    ft,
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
        /* @__PURE__ */ l.jsx($n, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: f("agents.protocol") }),
          /* @__PURE__ */ l.jsx(eh, { order: 2, size: "h2", m: 0, children: f("agents.dialogTitle") })
        ] }) }),
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", c: "dimmed", mb: "sm", children: f("agents.introLocal") }),
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", c: "dimmed", mb: "md", children: f("agents.introConfig") }),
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
        /* @__PURE__ */ l.jsx(me, { id: "agents-blocks", gap: "md", children: i.map((c) => /* @__PURE__ */ l.jsxs(me, { component: "section", className: "agent-block", "data-block": c.id, gap: "xs", children: [
          /* @__PURE__ */ l.jsxs($n, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(eh, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  Xy(c.text).then(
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
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", c: "dimmed", mb: "xs", children: c.hint }),
          /* @__PURE__ */ l.jsx("pre", { className: "agents-config", children: /* @__PURE__ */ l.jsx("code", { children: c.text }) })
        ] }, c.id)) }),
        /* @__PURE__ */ l.jsx($n, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(te, { id: "agents-done", onClick: () => s(!1), children: f("common.done") }) })
      ]
    }
  );
}
function qE(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(HE, { host: e, controller: n }));
  async function o() {
    try {
      const s = await sl();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof ke ? s.message : String(s);
      e.say(f("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function r() {
    try {
      const a = Yy(await sl()).find((i) => i.id === "json");
      await Xy(a.text), e.say(f("agents.copied", { title: f("home.mcpConfig") }));
    } catch (s) {
      e.say(f("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: o, copyConfig: r };
}
const Jy = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function Zy(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Ih = "original", wi = 90, qi = "raster", Wi = "canvas", Mh = 25.4 / 72, xi = 0.1, WE = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], UE = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], KE = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function pd(e, t) {
  const n = e.canvas.width, o = e.canvas.height, r = n > o;
  if (t === "canvas") {
    const w = n * Mh, x = o * Mh;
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
  const [s, a] = KE[t], i = r ? a : s, c = r ? s : a;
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
  const d = Math.min(i / n, c / o), h = n * d, u = o * d, p = Math.max(0, (i - h) / 2), m = Math.max(0, (c - u) / 2), v = p >= xi || m >= xi;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: h,
    artworkHeightMm: u,
    padXMm: v && p >= xi ? p : 0,
    padYMm: v && m >= xi ? m : 0,
    hasPadding: v,
    landscape: r
  };
}
function GE(e) {
  return Math.round(e * 10) / 10;
}
const YE = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function XE(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const o = YE.exec(n.message.trim()), r = o ? Number(o[1]) : null, s = o?.[2]?.trim() || null, a = n.layerId ?? s, i = o?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: r, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function Ah(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function JE(e, t) {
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
        pdfMode: e.pdfMode ?? qi,
        pageSize: e.pageSize ?? Wi
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function ZE(e, t, n, o, r = !1, s = null) {
  if (e === "svg" && !r)
    return {
      url: p0(t, Re(n), s),
      filename: `${o}.svg`
    };
  const a = Zy(e);
  return { url: al(t, o, a), filename: `${o}.${a}` };
}
const hd = [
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
], QE = 60;
function Lh(e) {
  return !e || e.pages.length === 0 ? null : {
    named: h0(e),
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
function e1(e, t) {
  return e.length === t.length && e.every((n, o) => n.id === t[o].id);
}
function t1(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const o = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, h] = c.map((u) => /^[0-9]+$/.test(u.trim()) ? Number(u.trim()) : 0);
    if (d < 1 || h < 1) return n("notANumber", a.trim());
    if (d > h) return n("reversed", a.trim());
    o.push([d, h]);
  }
  const r = o.find(([, a]) => a > t);
  if (r) return n("outOfRange", String(r[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, i] of o)
    for (let c = a; c <= i; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, i) => a - i) };
}
function ji(e) {
  const t = [...new Set(e)].sort((o, r) => o - r), n = [];
  for (let o = 0; o < t.length; o += 1) {
    const r = t[o];
    for (; t[o + 1] === t[o] + 1; ) o += 1;
    const s = t[o];
    n.push(r === s ? `${r}` : `${r}-${s}`);
  }
  return n.join(",");
}
function $h(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function n1(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function o1(e, t, n, o) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((r) => o.has(r.id)) : e.filter((r) => r.id === n);
}
function r1(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Oh(e, t, n, o, r) {
  return n && e === "quiet" && !e1(n, r) || n && e === "refusal" && t === "all" && r.some((a) => !n.some((i) => i.id === a.id)) ? "ask" : { current: r.some((a) => a.id === o.current) ? o.current : null, selected: r1(r, o.selected) };
}
function s1(e, t) {
  return t?.where === "this" ? { choice: { current: t.current, selected: t.selected }, reason: "person" } : { choice: { current: e, selected: t?.selected ?? /* @__PURE__ */ new Set() }, reason: "opening" };
}
function Dh(e, t) {
  return e.length === t.length && e.every((n, o) => n === t[o]);
}
function zh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Si(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function a1(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function Qy(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, QE - 1 - n);
}
function i1(e, t, n) {
  const o = String(t.at(-1)?.number ?? 0).length, r = Qy(e, t);
  return t.map((s) => `${r}-${String(s.number).padStart(o, "0")}.${n}`);
}
function l1(e, t, n) {
  const o = e.pages.map((r) => r.id);
  return e.named ? {
    pageIds: t.map((r) => r.id),
    expectedPages: o,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: o };
}
const c1 = 144;
function eb(e, t) {
  switch (e.kind) {
    case "empty":
      return f("export.rangeEmpty");
    case "notANumber":
      return f("export.rangeNotANumber", { value: e.value || "?" });
    case "reversed":
      return f("export.rangeReversed", { value: e.value });
    case "outOfRange":
      return f("export.rangeOutOfRange", { value: e.value, count: le(t) });
  }
}
function d1({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(Ka, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: f("export.pagesRetry") })
  ] }) });
}
function u1(e) {
  const { pages: t, scope: n, selected: o } = e;
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": f("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((r) => /* @__PURE__ */ l.jsx(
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
          tt,
          {
            id: "export-range",
            label: f("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? eb(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (r) => e.onRange(r.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": o.size, children: Fe("export.selectedCount", o.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": f("export.pagesSelected"), className: "export-page-list", children: t.map((r) => {
        const s = f("pages.pageName", { index: le(r.number) }), a = Math.min(1, c1 / Math.max(r.width, r.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": r.id, "data-checked": o.has(r.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: vr(e.project, r.version, a, { pageId: r.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            Fn,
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
const f1 = {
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
function so(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Fh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const p1 = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function h1(e) {
  const t = Qd(e.details);
  if (e.code === "missingFont") {
    const o = typeof t.weight == "number" ? ` ${t.weight}` : "", r = t.style === "italic" ? ` ${f("runs.italic")}` : "";
    return { text: f("review.missingFont", { font: `${so(t.family)}${o}${r}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: f("review.missingGlyph"), engine: e.message };
  if (p1.has(e.code)) return { text: f("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: f("review.pictureFails"), engine: e.message };
  const n = Tc(e);
  return n ? { text: n, engine: null } : { text: f("review.pageFails"), engine: e.message };
}
function Tc(e) {
  const t = f1[e.code];
  if (t) return f(t);
  const n = Qd(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return f("refusals.pageSetNotFound", { set: so(n.name) });
    case "pageSetMalformed":
      return f("refusals.pageSetMalformed", { set: so(n.set) });
    case "pageSetMemberMissing": {
      const r = (Array.isArray(n.missing) ? n.missing : []).map((s) => so(Qd(s).name)).join(", ");
      return f("refusals.pageSetMemberMissing", { set: so(n.set), names: r || "?" });
    }
    case "pageSetLoop": {
      const o = Array.isArray(n.chain) ? n.chain.map((r) => so(r)) : [];
      return f("refusals.pageSetLoop", { set: o[0] ?? "?", chain: o.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const o = (r) => typeof r == "number" ? String(r + 1) : "?";
      return f("refusals.pageSetDuplicatePage", {
        set: so(n.set),
        project: so(n.project),
        first: o(n.first),
        second: o(n.second)
      });
    }
    case "projectNameNotFree":
      return f(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: so(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return f("refusals.exportPageLimit", { count: Fh(n.pages), limit: Fh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return f("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function m1(e, t, n) {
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
function g1(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function gd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Wn(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function v1(e) {
  const t = Number(e);
  return Wn(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function eu(e) {
  return typeof e == "string" && e !== "" ? f("review.layer", { name: e }) : f("review.layerWithoutName");
}
const _h = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, y1 = {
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
    return r ? f(r) : String(o);
  }).join(", ") || "?";
}
function b1(e, t, n, o) {
  const r = gd(o), s = eu(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(f("review.contentOutsideMargins", { layer: s, sides: vd(r.sides, _h) }));
    case "contentInsideBleed":
      return a(f("review.contentInsideBleed", { layer: s, sides: vd(r.sides, _h) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [f(d, {
        margins: Wn(gd(c).margins),
        canvas: Wn(gd(c).canvas)
      })];
      return a([
        f("review.marginsLeaveNoSafeArea"),
        ...i(r.across, "review.marginsAcross"),
        ...i(r.down, "review.marginsDown")
      ].join(" "));
    }
    case "textMissingGlyph":
      return a(f("review.textMissingGlyph", {
        layer: s,
        family: String(r.family ?? "?"),
        character: String(r.character ?? "?"),
        code: String(r.codePoint ?? "?")
      }));
    case "wordBrokenMidWord":
      return a(f("review.wordBrokenMidWord", { layer: s, width: Wn(r.width) }));
    case "textOverflowsBox":
      return a(f("review.textOverflowsBox", {
        layer: s,
        needed: v1(r.needed),
        height: Wn(r.height)
      }));
    case "textCoveredByLayer":
      return a(f("review.textCoveredByLayer", {
        layer: s,
        above: eu(r.coveredByName),
        percent: Wn(r.percent)
      }));
    case "assetBelowTargetResolution":
      return a(f("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Wn(r.sourceWidth)} × ${Wn(r.sourceHeight)}`,
        output: `${Wn(r.outputWidth)} × ${Wn(r.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(f("review.pdfVectorFallback", { layer: s, effects: vd(r.effects, y1) }));
    case "cannotMeasureText":
      return { text: f("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function w1(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, r = (s, a, i, c) => o({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? f("review.refusedLayer", { layer: eu(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = Tc(e.refusal);
    r(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = h1(s.refusal);
      r(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      o({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...b1(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const x1 = 500, j1 = 3e3, S1 = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class tb {
  constructor(t, n = S1) {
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
  hint(t = x1) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + j1)), this.plan());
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
function k1(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, o] = g.useState(!1), [r, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [h, u] = g.useState(0), p = g.useRef(0), [m, v] = g.useState(0), w = g.useRef(0), x = g.useRef(null), y = g.useRef(null), S = g.useRef(!1), j = g.useRef(!1), C = g.useRef(null);
  C.current ??= new tb(async () => {
    const B = w.current, z = () => B !== w.current;
    s(!0);
    try {
      await t.current.settled();
      const _ = t.current.request;
      if (z() || !_) return;
      x.current = _.key;
      const O = p.current;
      try {
        if (y.current = await Vp(), z()) return;
        const q = await rg(_.project, _.scale, _.options);
        if (z()) return;
        if (S.current = !1, j.current = !1, q === null) {
          i(null), d(f("export.reviewUnavailable"));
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
        q instanceof ke && i(null), d(q instanceof Fa ? f("export.reviewNoConnection") : t.current.explain(q));
      }
    } finally {
      z() || s(!1);
    }
  });
  const E = C.current, I = (B) => {
    p.current += 1, u(p.current), E.hint(B);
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
    asks: m,
    current: a !== null && c === null && a.key === T && a.doubts === h && R !== null && md(a.answer, R, $),
    press() {
      r || T === null || (x.current = T, v(m + 1), o(!0), E.now());
    },
    reset(B) {
      w.current += 1, x.current = null, S.current = !1, j.current = !1, y.current = null, E.cancel(), B && v(m + 1), o(B), s(!1), i(null), d(null);
    },
    changed(B, z) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((q) => q.project === B)) || z && B === t.current.project) && I();
    },
    async recheckFonts() {
      if (n && j.current) return I(0);
      const B = y.current, z = w.current;
      if (!n || B === null) return;
      const _ = await Vp().catch(() => null);
      z === w.current && y.current === B && _ !== B && I(0);
    },
    unread() {
      n && I();
    }
  };
}
const Bh = 200;
function C1({ review: e, project: t, set: n, missing: o, onShow: r }) {
  const [s, a] = g.useState(Bh), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), h = g.useRef(0), u = g.useRef(null), p = g.useRef(null), m = g.useRef(null), v = e.held ? w1(e.held.answer) : [], w = v.slice(0, s);
  g.useEffect(() => {
    if (p.current !== null) {
      const I = [...c.current?.querySelectorAll("[data-review-row]") ?? []].find((A) => A.dataset.reviewRow === p.current);
      p.current = null, (I?.querySelector("button") ?? I)?.focus();
      return;
    }
    !u.current || u.current.isConnected || (u.current = null, (!document.activeElement || document.activeElement === document.body) && i.current?.focus());
  });
  const x = !e.checking && (e.held !== null || e.failure !== null);
  g.useEffect(() => {
    h.current !== e.asks && (x && (h.current = e.asks), d.current?.scrollIntoView({ block: "nearest" }));
  }, [e.asks, x]);
  const y = e.held?.answer.pages.length ?? 0, S = e.held ? v.length === 0 ? Fe("export.reviewNone", y) : Fe("export.reviewCount", v.length) : "", j = e.checking ? f("export.reviewChecking") : o ? e.held ? f("export.reviewOldBecause", { reason: o }) : o : e.held && !e.current ? f("export.reviewOld") : e.held && n ? f("export.reviewAt", { time: tS(e.held.at) }) : "", C = [];
  for (const I of w) {
    const A = I.page ? `${I.page.project}
${I.page.pageId}` : "";
    if (C.at(-1)?.key !== A) {
      const R = I.page && le(I.page.number);
      C.push({
        key: A,
        heading: !I.page || !R ? f("export.reviewAllPages") : n ? f("export.reviewPageOf", { page: R, project: I.page.project }) : f("pages.pageName", { index: R }),
        rows: []
      });
    }
    C.at(-1).rows.push(I);
  }
  function E(I) {
    const A = g1(I, t);
    return A === null ? null : A === "other" ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("export.reviewOther", { project: I.page.project }) }) : /* @__PURE__ */ l.jsx(
      te,
      {
        type: "button",
        size: "compact-xs",
        variant: "default",
        "aria-describedby": `review-${v.indexOf(I)}`,
        onClick: (R) => {
          R.detail < 2 && r(I);
        },
        onKeyDown: (R) => {
          R.key === "Enter" && (R.preventDefault(), R.repeat || (m.current = I.key));
        },
        onKeyUp: (R) => {
          R.key !== "Enter" || m.current !== I.key || (m.current = null, r(I));
        },
        children: f(A === "layer" ? "export.reviewShowLayer" : A === "canvas" ? "export.reviewCanvas" : "export.reviewShowPage")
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
          /* @__PURE__ */ l.jsx(G, { id: "export-review-title", component: "h3", ref: i, tabIndex: -1, size: "sm", fw: 600, children: f("export.reviewTitle") }),
          /* @__PURE__ */ l.jsx(G, { id: "export-review-state", size: "xs", children: j })
        ] }),
        /* @__PURE__ */ l.jsx(G, { id: "export-review-count", size: "sm", "aria-live": "polite", "data-count": v.length, children: S }),
        e.failure ? /* @__PURE__ */ l.jsx(G, { id: "export-review-error", role: "alert", size: "sm", c: "red", children: e.failure }) : null,
        v.length > 0 ? /* @__PURE__ */ l.jsxs(
          "div",
          {
            id: "export-review-list",
            ref: c,
            onFocus: (I) => {
              u.current = I.target;
            },
            onBlur: (I) => {
              I.relatedTarget && (u.current = null);
            },
            children: [
              C.map((I) => /* @__PURE__ */ l.jsxs("section", { children: [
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
                        A.refused ? /* @__PURE__ */ l.jsx(cc, { size: "xs", color: "red", variant: "light", children: f("export.reviewRefused") }) : null,
                        /* @__PURE__ */ l.jsx(G, { size: "sm", children: A.text }),
                        A.engine ? /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", lang: "en", children: A.engine }) : null
                      ] }),
                      E(A)
                    ]
                  },
                  A.key
                )) })
              ] }, I.key)),
              v.length > w.length ? /* @__PURE__ */ l.jsx(te, { id: "export-review-more", type: "button", size: "compact-sm", variant: "default", onClick: () => {
                p.current = v[s]?.key ?? null, a(s + Bh);
              }, children: f("export.reviewMore", { count: le(v.length - w.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const E1 = 4294967295, N1 = 65535, P1 = 33, tu = 30, nu = 46, T1 = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let o = 0; o < 8; o += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function R1(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = T1[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function I1(e) {
  return e.reduce(
    (t, n) => t + tu + nu + 2 * n.name.length + n.data.size,
    22
  );
}
async function M1(e) {
  if (I1(e) > E1 || e.length > N1)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let o = 0, r = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = R1(new Uint8Array(await a.data.arrayBuffer())), d = (p, m) => {
      p.setUint16(m, 20, !0), p.setUint16(m + 8, P1, !0), p.setUint32(m + 10, c, !0), p.setUint32(m + 14, a.data.size, !0), p.setUint32(m + 18, a.data.size, !0), p.setUint16(m + 22, i.length, !0);
    }, h = new DataView(new ArrayBuffer(tu));
    h.setUint32(0, 67324752, !0), d(h, 4), t.push(h.buffer, i, a.data);
    const u = new DataView(new ArrayBuffer(nu));
    u.setUint32(0, 33639248, !0), u.setUint16(4, 20, !0), d(u, 6), u.setUint32(42, o, !0), n.push(u.buffer, i), o += tu + i.length + a.data.size, r += nu + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, r, !0), s.setUint32(16, o, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const A1 = 0.5;
function Ys(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? A1 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function L1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function ki(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function $1(e) {
  return e < 1024 ? f("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Xs(e) {
  return Jy.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function yd(e) {
  return e instanceof ke ? Tc(e) ?? `${e.message} (${e.code})` : f("errors.unexpected", { message: String(e) });
}
function Xt(e) {
  return le(GE(e));
}
function O1(e) {
  if (e.page !== null && e.reason !== null) {
    const t = le(e.page);
    return e.project && e.layerId ? f("export.vectorFallbackPageProjectLayer", {
      page: t,
      project: e.project,
      layer: e.layerId,
      reason: e.reason
    }) : e.layerId ? f("export.vectorFallbackPageLayer", { page: t, layer: e.layerId, reason: e.reason }) : e.project ? f("export.vectorFallbackPageProject", { page: t, project: e.project, reason: e.reason }) : f("export.vectorFallbackPage", { page: t, reason: e.reason });
  }
  return e.project ? `${e.project}: ${e.message}` : e.message;
}
function Js(e) {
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
const Vh = 3;
function D1({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), h = (52 - c) / 2, u = (44 - d) / 2, p = Math.max(2, e.artworkWidthMm * i), m = Math.max(2, e.artworkHeightMm * i), v = (52 - p) / 2, w = (44 - m) / 2, x = e.pageSize === "canvas" ? f("export.pagePreviewCanvasSize", {
    width: Xt(e.pageWidthMm),
    height: Xt(e.pageHeightMm),
    ptWidth: le(t.width),
    ptHeight: le(t.height)
  }) : f("export.pagePreviewSize", {
    width: Xt(e.pageWidthMm),
    height: Xt(e.pageHeightMm)
  }), y = e.hasPadding ? e.padYMm > 0 ? f("export.pagePreviewPadVertical", {
    width: Xt(e.artworkWidthMm),
    height: Xt(e.artworkHeightMm),
    pad: Xt(e.padYMm)
  }) : f("export.pagePreviewPadHorizontal", {
    width: Xt(e.artworkWidthMm),
    height: Xt(e.artworkHeightMm),
    pad: Xt(e.padXMm)
  }) : f("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Jt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
    backgroundColor: "var(--color-surface-subtle)",
    color: "var(--color-ink)",
    borderColor: "var(--color-line)"
  }, children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", align: "center", wrap: "nowrap", children: [
    /* @__PURE__ */ l.jsxs("svg", { width: 52, height: 44, viewBox: "0 0 52 44", role: "img", "aria-label": f("export.pagePreviewAlt"), style: { flexShrink: 0 }, children: [
      /* @__PURE__ */ l.jsx("rect", { x: h, y: u, width: c, height: d, fill: "#ffffff", stroke: "var(--color-line-strong)", strokeWidth: 1, rx: 1 }),
      /* @__PURE__ */ l.jsx("rect", { x: v, y: w, width: p, height: m, fill: "var(--color-accent-soft)", stroke: "var(--color-accent)", strokeWidth: 1 })
    ] }),
    /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-page-size-mm", size: "sm", fw: 600, children: x }),
      /* @__PURE__ */ l.jsx(G, { id: "export-page-padding", size: "xs", children: y }),
      n ? /* @__PURE__ */ l.jsx(G, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function z1({ host: e, controller: t }) {
  const [n, o] = g.useState("png"), [r, s] = g.useState(Ih), [a, i] = g.useState(wi), [c, d] = g.useState(!1), [h, u] = g.useState("auto"), [p, m] = g.useState({ status: "loading" }), [v, w] = g.useState(null), [x, y] = g.useState(/* @__PURE__ */ new Set()), [S, j] = g.useState(""), [C, E] = g.useState(null), [I, A] = g.useState(qi), [R, $] = g.useState(Wi), [T, B] = g.useState("assemblash-export"), [z, _] = g.useState(null), [O, q] = g.useState([]), [F, M] = g.useState(0), [N, P] = g.useState(null), [D, H] = g.useState(!1), [L, V] = g.useState(!1), [W, Q] = g.useState(null), [ee, ue] = g.useState(null), [pe, Le] = g.useState(null);
  Ae();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), he = g.useRef(0), [Ce, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(ee), Oe = g.useRef(null);
  Oe.current ??= new tb(() => ot.current());
  const ge = e.document(), xe = n === "pdf", Ke = n === "svg" || xe && I === "vector", Ve = hd.find((U) => U.id === r) ?? hd[0], ie = p.status === "ready" ? p.list : null, zt = ie !== null && ie.pages.length > 1, Pe = n1(h, xe, ee !== null), It = Pe === "set" && ee !== null;
  ie && (fe.current = ie), Ie.current = ee;
  const Vn = zt || ie !== null && (h === "selected" || h === "all"), Nt = ie !== null && v === null, vn = Nt && Pe === "this", Te = It || !ie ? null : vn ? [] : o1(ie.pages, Pe === "set" ? "all" : Pe, v, x), Ye = Te?.[0] ?? (ge ? { width: ge.canvas.width, height: ge.canvas.height } : null), nn = Ye ? { canvas: { width: Ye.width, height: Ye.height } } : null, vt = Te !== null && a1(Te), on = Te ? Te.some((U) => U.bleed) || !zt && ge !== null && Ah(ge) : ge !== null && Ah(ge), or = !xe && Te !== null && Te.length > 1, rr = xe && nn ? pd(nn, R) : null, _r = (U) => ie?.pages.find((Se) => Se.id === U)?.number, Io = _r(v), Xe = _r(ge?.id), yt = Pe === "this" && Io && Xe && Io !== Xe ? f("export.pagesNotOnScreen", { page: le(Io), shown: le(Xe) }) : null, Gt = Vn && Pe === "selected" ? C ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Br = p.status !== "ready" || Gt !== null || Te !== null && Te.length === 0 || It && ee.projects === null;
  function oe(U) {
    const Se = Te?.length ? Te : Ye ? [Ye] : [];
    return Ke ? 1 : zh(Se, U);
  }
  function ye() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, Le(null), P(null), _(null), q([]), M(0);
  }
  function Je() {
    X.current += 1, H(!1), ye();
  }
  async function no(U) {
    return U === void 0 ? null : sg(U).then((Se) => Se.pages.map((Me) => Me.project), () => []);
  }
  async function bt(U, Se, Me) {
    he.current += 1;
    const Ge = he.current, Ft = fe.current, wt = Ie.current;
    m({ status: "loading", again: Me !== "opening" }), ne(!1);
    try {
      const [rt, Yt] = await Promise.all([Fd(U), no(wt?.set)]);
      if (Ge !== he.current) return;
      const _t = Lh(rt), Hn = Oh(Me, Pe, Ft?.pages ?? null, Se, _t?.pages ?? []);
      if (Hn === "ask" || Me === "refusal" && It && wt?.projects && Yt && !Dh(wt.projects, Yt)) {
        m({ status: "ready", list: Ft }), ne(!0);
        return;
      }
      w(Hn.current), y(Hn.selected), j(ji($h(_t?.pages ?? [], Hn.selected))), E(null), wt && Yt && ue({ ...wt, projects: Yt, count: Yt.length || wt.count }), m({ status: "ready", list: _t });
    } catch (rt) {
      Ge === he.current && m({ status: "failed", text: yd(rt), next: Me === "opening" ? "person" : Me });
    }
  }
  const pt = g.useRef(async () => {
  }), nt = g.useRef(() => {
  }), ot = g.useRef(async () => {
  });
  ot.current = async () => {
    const U = ae.current, Se = he.current;
    if (U === null) return;
    const Me = Ie.current, [Ge, Ft] = await Promise.all([Fd(U).then(Lh, () => null), no(Me?.set)]), wt = fe.current;
    if (Se !== he.current || !wt) return;
    if (!Ge) {
      nt.current();
      return;
    }
    const rt = Oh("quiet", Pe, wt.pages, { current: v, selected: x }, Ge.pages) !== "ask" && !(It && Me?.projects && Ft && !Dh(Me.projects, Ft));
    rt && m({ status: "ready", list: Ge }), ne(!rt), rt && await pt.current();
  };
  function ht() {
    W && (Je(), bt(W, { current: v, selected: x }, "person"), window.document.getElementById("export-confirm")?.focus());
  }
  function Pt(U) {
    U !== Pe && (Je(), u(U), U === "selected" && ie && x.size === 0 && v && En(/* @__PURE__ */ new Set([v])));
  }
  function En(U) {
    y(U), j(ie ? ji($h(ie.pages, U)) : ""), E(null);
  }
  function Mo(U, Se) {
    Je();
    const Me = new Set(x);
    Se ? Me.add(U) : Me.delete(U), En(Me);
  }
  function Ks(U) {
    if (Je(), j(U), !ie) return;
    const Se = t1(U, ie.pages.length);
    E(Se.ok ? null : Se.problem), Se.ok ? y(new Set(Se.numbers.map((Me) => ie.pages[Me - 1].id))) : Se.problem.kind === "empty" && y(/* @__PURE__ */ new Set());
  }
  function Bx() {
    if (!Ye || !nn) return f("export.noProject");
    if (p.status === "loading") return f("export.pagesLoading");
    if (p.status === "failed") return "";
    if (It && ee)
      return I === "vector" ? f("export.pageSetVectorSummary", { count: le(ee.count), set: ee.set }) : f("export.pageSetSummary", { count: le(ee.count), set: ee.set });
    if (vn) return f("export.pageRemoved");
    if (Gt || Te && Te.length === 0) return f("export.noPages");
    if (or && Te) {
      const _t = i1(ki(T), Te, Zy(n)), Hn = _t.length > Vh ? `${_t.slice(0, Vh - 1).join(", ")} … ${_t.at(-1)}` : _t.join(", ");
      return `${Fe("export.batchSummary", _t.length, { format: Xs(n), pages: ji(Te.map((Zc) => Zc.number)) })} ${Hn}`;
    }
    const U = Si(Ye, oe(Ve.longEdge)), Se = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${Se} · ${f("export.svgSummary")}`;
    if (!xe) return `${Se} · ${f("export.imageSummary", { format: Xs(n) })}`;
    const Me = pd(nn, R), Ge = Xt(Me.pageWidthMm), Ft = Xt(Me.pageHeightMm), wt = I === "vector" ? f("export.vectorPdfSummary", { width: Ge, height: Ft }) : f("export.rasterPdfSummary", { pixels: Se, width: Ge, height: Ft }), rt = Te ?? null;
    return rt ? `${zt ? Fe("export.pdfPagesNumbered", rt.length, { pages: ji(rt.map((_t) => _t.number)) }) : Fe("export.pdfPages", rt.length)} · ${wt}` : wt;
  }
  g.useEffect(() => {
    const U = () => {
      const Se = e.document(), Me = e.project();
      if (!Se || !Me) {
        e.say(f("export.projectRequired"), "error");
        return;
      }
      Je();
      const Ge = J.current?.project === Me ? J.current : null;
      J.current = null, B(Ge?.name ?? ki(Se.name ?? Me)), o(Ge?.format ?? "png"), s(Ge?.resolution ?? Ih), i(Ge?.quality ?? wi), d(Ge?.print ?? !1), u(Ge?.scope ?? "auto"), A(Ge?.pdfMode ?? qi), $(Ge?.pageSize ?? Wi), Q(Me);
      const Ft = e.pageSet();
      fe.current = null, Ie.current = Ft && { ...Ft, projects: null }, ue(Ie.current);
      const { choice: wt, reason: rt } = s1(Se.id, Ge);
      w(wt.current), y(wt.selected), ae.current = Me, Oe.current.cancel(), rn.reset(Ge !== null), K(!1), V(!0), bt(Me, wt, rt);
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function Lp(U) {
    U !== n && (Je(), o(U), U === "pdf" && s("original"));
  }
  function $p(U) {
    const Se = ki(T), Me = {
      ...JE({
        format: n,
        quality: a,
        pageSet: It && ee ? ee.set : null,
        pdfMode: I,
        pageSize: R
      }),
      ...It && ee?.projects ? { expectedPages: [...ee.projects] } : {},
      ...xe && c && on ? { print: !0 } : {},
      ...ie && Te ? l1(ie, Te, xe) : {}
    };
    return n === "svg" && (Me.format = "svg"), {
      scale: oe(Ve.longEdge),
      name: or && Te ? Qy(Se, Te) : Se,
      options: Me
    };
  }
  async function Vx(U) {
    if (U.preventDefault(), D || Br || !U.currentTarget.reportValidity()) return;
    const Se = e.document();
    if (!W || !Se || !Ye) return;
    if (e.project() !== W) {
      Vr();
      return;
    }
    const { scale: Me, name: Ge, options: Ft } = $p(), wt = Si(Ye, Me), rt = Xs(n);
    B(ki(T));
    const Yt = n === "svg" && !ie?.named, _t = Te?.[0]?.id ?? Qo(W), Hn = ZE(n, W, Se, Ge, !Yt, _t);
    Je();
    const Zc = X.current, Hr = () => Zc !== X.current;
    H(!0), await e.guard(f("export.openButton"), async () => {
      if (!Hr())
        try {
          const Ze = Yt ? { path: "", ...wt, bytes: 0 } : await m0(W, Ge, Me, Ft), sr = Ze.files && Ze.files.length > 1 ? Ze.files : null, hi = sr ? sr.length : xe && Ze.pages !== void 0 ? Ze.pages : null;
          if (hi !== null ? e.say(Fe("export.exportedCount", hi, { format: rt })) : Yt || e.say(f("export.exported", { width: le(Ze.width), height: le(Ze.height), format: rt })), Hr()) return;
          let mi, Dp = Hn.filename;
          if (sr) {
            const Nn = [];
            for (const Gs of sr) {
              const gi = Gs.path.slice(Gs.path.lastIndexOf("/") + 1), zp = gi.lastIndexOf(".");
              if (Nn.push({ name: gi, data: await il(al(W, gi.slice(0, zp), gi.slice(zp + 1)), Gs) }), Hr()) return;
            }
            mi = await M1(Nn), Dp = `${Ge}.zip`;
          } else
            mi = Yt ? await Gl(Hn.url) : await il(Hn.url, Ze);
          const { expectedPages: _I, ...Ux } = Ft, Kx = Yt ? await rg(W, Me, _t ? { ...Ux, pageIds: [_t] } : Ft).then((Nn) => Nn?.pages.flatMap((Gs) => Gs.warnings) ?? [], () => []) : Ze.warnings ?? [];
          if (Hr()) return;
          se.current = URL.createObjectURL(mi), Le({ url: se.current, filename: Dp }), q(XE(Ze.warnings).map((Nn) => (
            // Only a page set has pages of more than one project.
            It || Nn.project !== W ? Nn : { ...Nn, project: null }
          ))), M(Kx.filter((Nn) => Nn.code !== "pdfVectorFallback" && Nn.code !== "lockReclaimed").length);
          const Qc = $1(Yt || sr ? mi.size : Ze.bytes);
          P(sr ? Fe("export.readyFiles", sr.length, { format: rt, size: Qc }) : hi !== null ? Fe("export.readyCount", hi, { format: rt, size: Qc }) : `${le(Ze.width)} × ${le(Ze.height)} ${f("export.ready", { format: rt, size: Qc })}`), Yt && e.say(f("export.exported", { width: le(Ze.width), height: le(Ze.height), format: rt }));
        } catch (Ze) {
          throw Hr() || (_({ code: Ze instanceof ke ? Ze.code : "unexpected", text: yd(Ze) }), Ze instanceof ke && (Ze.code === "pageListChanged" || Ze.code === "noSuchPage") && await bt(W, { current: v, selected: x }, "refusal")), Ze;
        }
    }), Hr() || H(!1);
  }
  const Op = It && ee ? ee.count : Te?.length ?? 1, Hx = D ? Op > 1 ? f("export.renderingPages", { count: le(Op) }) : f("export.renderingSize", (() => {
    const U = Ye ? Si(Ye, oe(Ve.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? Bx(), Xc = Vn && ie ? [
    { id: "this", icon: "ph-file", label: Nt ? f("export.pagesCurrentRemoved") : f("export.pagesCurrent", { page: le(ie.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: f("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: f(Nt ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...Nt && ie ? [{ id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }] : []
  ];
  xe && ee && Xc.push({ id: "set", icon: "ph-stack", label: f("export.pagesSet", { count: le(ee.count), set: ee.set }) });
  const pi = L && W && ge && !Br && !Ce ? $p() : null, Jc = pi && W ? { project: W, ...pi, key: m1(W, pi.scale, pi.options) } : null, qx = Ce ? f("export.pagesChanged") : vn ? f("export.pageRemoved") : Gt && ie ? eb(Gt, ie.pages.length) : Te?.length === 0 ? f("export.noPages") : null, rn = k1({
    request: Jc,
    project: W,
    list: ie,
    settled: e.settled,
    explain: yd,
    readList: () => Oe.current.now()
  });
  pt.current = rn.recheckFonts, nt.current = rn.unread;
  const Vr = () => {
    he.current += 1, ae.current = null, J.current = null, Oe.current.cancel(), rn.reset(!1), V(!1), Je();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && Vr();
  }, t.changed = (U, Se = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && Oe.current.hint(), rn.changed(U, Se));
  };
  function Wx(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const Se = { project: W, format: n, resolution: r, quality: a, print: c, scope: h, where: Pe, current: v, selected: x, pdfMode: I, pageSize: R, name: T };
    K(!0), Vr(), J.current = Se, e.show({
      project: W,
      pageId: U.page.pageId,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ft, { id: "export-dialog", "data-state": L ? "open" : "closed", opened: L, onClose: Vr, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    Vx(U);
  }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: f("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": f("common.close"), onClick: Vr, children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", role: "group", "aria-label": f("export.presets"), id: "export-presets", children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("export.presets") }),
        [
          ["png", "original", f("export.original")],
          ["jpeg", "2k", "2K"],
          ["png", "4k", "4K"],
          ["pdf", "original", f("export.original")]
        ].map(([U, Se, Me]) => /* @__PURE__ */ l.jsxs(
          te,
          {
            "data-preset": U + "-" + Se,
            type: "button",
            size: "compact-xs",
            disabled: D,
            variant: "light",
            onClick: () => {
              Lp(U), s(Se), i(wi), d(!1), h === "set" && u("auto"), A(qi), $(Wi), Je();
            },
            children: [
              Xs(U),
              " · ",
              Me
            ]
          },
          U + Se
        ))
      ] }),
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.format") }),
      /* @__PURE__ */ l.jsx(po, { id: "export-formats", role: "radiogroup", "aria-label": f("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: Js, children: Jy.map((U) => /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: Ys(n === U.id), onClick: () => Lp(U.id), children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: f(U.detail) })
      ] }) }, U.id)) })
    ] }),
    L && p.status === "failed" && W ? /* @__PURE__ */ l.jsx(d1, { text: p.text, retry: () => {
      Je(), bt(W, { current: v, selected: x }, p.next);
    } }) : null,
    L && W && Xc.length > 1 ? /* @__PURE__ */ l.jsx(
      u1,
      {
        project: W,
        pages: ie?.pages ?? [],
        options: Xc,
        scope: Vn || Nt || Pe === "set" ? Pe : "this",
        selected: x,
        range: S,
        problem: Gt,
        note: yt,
        choiceStyle: Ys,
        onKeyDown: Js,
        onScope: Pt,
        onToggle: Mo,
        onRange: Ks
      }
    ) : null,
    L && Ce ? /* @__PURE__ */ l.jsx(Jt, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(te, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: D, onClick: ht, children: f("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(po, { id: "export-pdf-mode", role: "radiogroup", "aria-label": f("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: Js, children: WE.map((U) => /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": I === U.id, withBorder: !0, p: "xs", style: Ys(I === U.id), onClick: () => {
        Je(), A(U.id);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: f(U.label) })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: f(U.detail) })
      ] }) }, U.id)) })
    ] }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.pageSize") }),
      /* @__PURE__ */ l.jsx(po, { id: "export-page-size", role: "radiogroup", "aria-label": f("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: Js, children: UE.map((U) => {
        const Se = nn ? pd(nn, U.id) : null;
        return /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": R === U.id, withBorder: !0, p: "xs", style: Ys(R === U.id), onClick: () => {
          Je(), $(U.id);
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: f(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: Se ? f("export.pageSizeMm", { width: Xt(Se.pageWidthMm), height: Xt(Se.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      rr && Ye ? /* @__PURE__ */ l.jsx(
        D1,
        {
          layout: rr,
          page: Ye,
          note: vt && Te ? f("export.pagesMixed", { page: le(Te[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(me, { id: "export-resolution-row", "aria-disabled": Ke, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": f("export.resolution"), "aria-disabled": Ke, grow: !0, onKeyDown: Js, children: hd.map((U) => {
        const Se = Ye ? Si(Ye, zh(Te?.length ? Te : [Ye], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Jt, { component: "button", type: "button", "data-resolution": U.id, disabled: Ke, role: "radio", "aria-checked": r === U.id && !Ke, withBorder: !0, p: "xs", style: Ys(r === U.id && !Ke, Ke), onClick: () => {
          s(U.id), Je();
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: U.id === "original" ? f("export.original") : U.id === "8k" ? f("export.resolution8k") : U.label })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", children: Se ? `${le(Se.width)} × ${le(Se.height)}` : f(U.id === "original" ? "export.documentSize" : `export.longEdge${U.id}`) })
        ] }) }, U.id);
      }) })
    ] }),
    n === "jpeg" ? /* @__PURE__ */ l.jsx(gs, { id: "export-quality", label: f("export.quality"), description: f("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      Je(), i(typeof U == "number" ? U : Number(U) || wi);
    } }) : null,
    n === "pdf" && on ? /* @__PURE__ */ l.jsx(Fn, { id: "export-print", label: f("export.print"), description: f("export.printHint"), checked: c, onChange: (U) => {
      Je(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(tt, { id: "export-name", label: f("export.fileName"), value: T, onChange: (U) => {
      Je(), B(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    O.length > 0 && !rn.current ? /* @__PURE__ */ l.jsx(Jt, { id: "export-warnings", role: "status", "aria-label": f("export.warningsLabel"), withBorder: !0, p: "sm", style: {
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
          children: O1(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${Se}`
      )) })
    ] }) }) : null,
    F > 0 && !rn.current ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Fe("export.otherWarnings", F) }) : null,
    rn.on && W ? /* @__PURE__ */ l.jsx(C1, { review: rn, project: W, set: It, missing: qx, onShow: Wx }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Hx }),
      /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(te, { id: "export-download", component: "a", href: pe?.url ?? "#", download: pe?.filename, hidden: !pe, variant: "default", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          " ",
          f("common.download")
        ] }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-review-run",
            type: "button",
            variant: "default",
            "aria-disabled": Jc === null || rn.checking,
            "data-disabled": Jc === null && p.status !== "loading" || void 0,
            "aria-busy": rn.checking,
            onClick: () => {
              if (!Ce) return rn.press();
              const U = window.document.getElementById("export-pages-show");
              U?.scrollIntoView({ block: "center" }), U?.focus({ preventScroll: !0 });
            },
            children: [
              /* @__PURE__ */ l.jsx("i", { className: "ph ph-list-checks", "aria-hidden": "true" }),
              " ",
              f(rn.on ? "export.reviewAgain" : "export.review")
            ]
          }
        ),
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: Vr, children: f("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": D,
            "aria-disabled": D || Br,
            disabled: Br && !(p.status === "loading" && p.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${D ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              D ? f("export.rendering") : f("export.confirm", { format: Xs(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function F1(e) {
  const t = L1("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(z1, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (o) => n.close?.(o),
    changed: (o, r) => n.changed?.(o, r)
  };
}
function Hh(e, t, n) {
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
function _1(e, t) {
  const n = e.width ?? 0, o = e.height ?? 0;
  if (!(n > 0) || !(o > 0)) return { width: 300, height: 200 };
  const r = Math.min(t.width / n, t.height / o, 1);
  return {
    width: Math.max(1, Math.round(n * r)),
    height: Math.max(1, Math.round(o * r))
  };
}
function nb(e, t, n, o = !1) {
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
function B1(e, t, n, o, r, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, o, r].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Hh(o, r, -t), h = i * d.x * (s.centre ? 2 : 1), u = c * d.y * (s.centre ? 2 : 1);
  if (h === 0 && u === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((R) => !Number.isFinite(R.width) || !Number.isFinite(R.height) || R.width <= 0 || R.height <= 0)) return null;
  const p = 1 + h / e.width, m = 1 + u / e.height;
  if (![p, m].every(Number.isFinite)) return null;
  const v = Math.max(...a.map((R) => Math.min(1, R.width) / R.width)), w = Math.max(...a.map((R) => Math.min(1, R.height) / R.height));
  let x, y;
  if (s.ratio) {
    const R = i && c ? Math.abs(p - 1) >= Math.abs(m - 1) ? p : m : i ? p : m;
    x = y = Math.max(R, v, w);
  } else
    x = i ? Math.max(p, v) : 1, y = c ? Math.max(m, w) : 1;
  for (let R = 0; R < 4; R += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), T = a.some((B) => B.height * y < Math.min(1, B.height));
    if (!$ && !T) break;
    s.ratio ? x = y = bd(x) : ($ && (x = bd(x)), T && (y = bd(y)));
  }
  if (x === 1 && y === 1) return { ...e };
  const S = e.width * x, j = e.height * y, C = Hh(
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
  const I = E.width / e.width, A = E.height / e.height;
  return a.some((R) => {
    const $ = R.width * I, T = R.height * A;
    return !Number.isFinite($) || !Number.isFinite(T) || $ < Math.min(1, R.width) || T < Math.min(1, R.height);
  }) ? null : E;
}
function V1(e, t) {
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
function H1(e, t, n) {
  const o = (e.transform.rotation ?? 0) * Math.PI / 180, r = Math.cos(o), s = Math.sin(o), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, h = n.x - t.x, u = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const C = r * a * c - s * i * d, E = s * a * c + r * i * d, I = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, h + (I ? 0 : c) - C, u + (I ? 0 : d) - E];
    return A.every(Number.isFinite) ? A : null;
  }
  const p = n.width / t.width, m = n.height / t.height, v = r * r * p + s * s * m, w = r * s * (p - m), x = s * s * p + r * r * m, y = t.x + t.width / 2, S = t.y + t.height / 2, j = [v, w, w, x, n.x + n.width / 2 - v * y - w * S, n.y + n.height / 2 - w * y - x * S];
  return j.every(Number.isFinite) ? j : null;
}
class ob {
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
function q1(e, t, n, o) {
  let r = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (r) {
      r();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, h = new AbortController(), u = { signal: h.signal };
    let p;
    const m = () => {
      h.abort(), p?.remove(), r = null;
    };
    r = m;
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
      if (x.pointerId !== a.pointerId || !p && !v(x)) return;
      if (!i || !n()) return m();
      p || (p = document.createElement("div"), p.className = "selection-marquee", t.append(p));
      const y = w(x);
      p.style.left = `${100 * (y.left - c.left) / c.width}%`, p.style.top = `${100 * (y.top - c.top) / c.height}%`, p.style.width = `${100 * (y.right - y.left) / c.width}%`, p.style.height = `${100 * (y.bottom - y.top) / c.height}%`;
    }, u), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (m(), x.button !== 0 || !n())) return;
      if (!p && !v(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && o([], !1);
        return;
      }
      if (!i) return;
      const y = w(x), S = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const C = j.getBoundingClientRect();
        return C.right >= y.left && C.left <= y.right && C.bottom >= y.top && C.top <= y.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      o(S, a.shiftKey);
    }, u), window.addEventListener("pointercancel", m, u), window.addEventListener("blur", m, u), window.addEventListener("wheel", m, { ...u, capture: !0, passive: !0 }), window.addEventListener("pointerdown", m, { ...u, capture: !0 });
  }), () => r?.();
}
const wd = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function W1({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx(Ar, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          Ln,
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
function U1(e, t, n, o) {
  let r = 0;
  const s = () => {
    r = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const h = t.getBoundingClientRect(), u = n(), p = h.left + u.left, m = h.left + t.clientWidth - u.right, v = h.top + u.top, w = h.top + t.clientHeight - u.bottom, { width: x, height: y } = d.getBoundingClientRect(), S = c.top - y - 46, j = c.bottom + 14, C = S >= v ? S : j;
    if (c.right <= p || c.left >= m || c.bottom <= v || c.top >= w || x > m - p || C + y > w) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(p, Math.min(m - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(E - h.left)}px`, e.style.top = `${Math.round(C - h.top)}px`;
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
      const h = c.filter((u) => u.kind === "item" && wd.includes(u.key));
      h.sort((u, p) => wd.indexOf(u.key) - wd.indexOf(p.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(W1, { commands: h, protectedLayer: d, presses: o })), a();
    }
  };
}
function K1(e, t, n) {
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
  }), h = (m, v, w) => {
    v.up = !0, w || requestAnimationFrame(() => {
      o.get(m) === v && c(m);
    });
  }, u = (m) => m.key === " " || m.code === "Space" ? "Space" : m.key === "Enter" ? "Enter" : null, p = (m, v) => {
    o.set(m, { button: v, command: t(v), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (m) => {
    r = null, d(), c(m.pointerId);
  }, !0), window.addEventListener("pointerup", (m) => {
    const v = o.get(m.pointerId);
    v && (v.button.contains(document.elementFromPoint(m.clientX, m.clientY)) ? h(m.pointerId, v, m.pointerType !== "mouse") : c(m.pointerId));
  }, !0), window.addEventListener("pointercancel", (m) => c(m.pointerId), !0), window.addEventListener("pointermove", (m) => {
    m.pointerType === "mouse" && m.buttons === 0 && c(m.pointerId);
  }, !0), window.addEventListener("keydown", (m) => {
    const v = u(m);
    r = null, !m.repeat && (d(), v && c(v));
  }, !0), window.addEventListener("keyup", (m) => {
    const v = u(m);
    if (v === "Enter" && c(v), v !== "Space") return;
    const w = e(m.target), x = o.get(v);
    w ? s(v) : r = null, x && x.button === w ? h(v, x, !1) : c(v);
  }, !0), window.addEventListener("blur", () => i(() => {
    for (const m of o.values()) m.held = !1;
  })), {
    /** For `pointerdown` and `keydown` on the buttons. */
    down(m) {
      const v = e(m.target);
      if (!v) return;
      if (m instanceof PointerEvent) {
        m.button === 0 && p(m.pointerId, v);
        return;
      }
      const w = u(m);
      w === "Enter" && s(w), w && !m.repeat && p(w, v);
    },
    click(m) {
      const v = e(m.target);
      if (!v) return;
      if (!m.isTrusted) {
        t(v)?.run();
        return;
      }
      const w = m instanceof PointerEvent && m.pointerId >= 0 ? m.pointerId : null, x = w === null && m.detail > 0 ? [...o].filter(([j, C]) => typeof j == "number" && C.button === v).at(-1)?.[0] : void 0, y = w ?? x ?? r;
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
    commands: () => [...o.values()].flatMap(({ command: m }) => m ? [m] : [])
  };
}
const G1 = 0.1, Y1 = 8, X1 = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], J1 = 2048, Z1 = 4096, Q1 = 32;
function yl(e) {
  return Number.isFinite(e) ? Math.min(Y1, Math.max(G1, e)) : 1;
}
function rb(e, t, n = J1) {
  const o = Math.max(e.width, e.height), r = X1, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = r.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(o) && o > 0 && o * a > n) {
    const i = r.filter((c) => o * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / o * 1e4) / 1e4);
  }
  return a;
}
function sb(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function ab(e, t, n) {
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
function ib(e, t, n, o = 0, r = Z1) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, Q1));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > r - 2 && (s = Math.fround(s * ((r - 2) / c))), !(s > 0)) return null;
  const d = (w, x, y) => {
    const S = Math.floor(y * s + 1e-9);
    if (S < 1) return null;
    const j = Math.min(S, Math.max(0, Math.floor(w * s + 1e-9))), C = Math.min(S, Math.max(0, Math.ceil((w + x) * s - 1e-9)));
    if (C <= j) return null;
    const E = Math.max(0, Math.floor((r - (C - j)) / 2)), I = Math.max(0, Math.min(Math.round(o), E));
    return { from: Math.max(0, j - I), to: Math.min(S, C + I) };
  }, h = d(t.x, t.width, e.width), u = d(t.y, t.height, e.height);
  if (!h || !u) return null;
  const p = (w, x, y) => {
    const S = w / s;
    let j = (x - w) / s;
    for (let C = 0; C < 8 && S + j > y; C += 1) j *= 1 - 2 ** -52;
    return S + j > y && (j = Math.max(0, y - S) * (1 - 2 ** -40)), { start: S, length: j };
  }, m = p(h.from, h.to, e.width), v = p(u.from, u.to, e.height);
  return m.length <= 0 || v.length <= 0 ? null : {
    x: m.start,
    y: v.start,
    w: m.length,
    h: v.length,
    scale: s,
    pixels: {
      x: h.from,
      y: u.from,
      width: h.to - h.from,
      height: u.to - u.from
    }
  };
}
function lb(e, t, n, o = 0) {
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
function cb(e, t, n, o) {
  const r = Number.isFinite(o) && o > 0 ? o : 1, s = (d) => Math.floor(d * r + 1e-6) / r, a = (d, h, u, p) => {
    const m = Math.max(0, h - u - p), v = Math.max(0, m - Math.max(0, Math.min(n, m / 2))), w = d + u;
    return { before: Math.max(0, s(w + v) - w), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function eN(e, t, n, o) {
  const r = (s, a, i, c, d) => {
    const h = s + c;
    return { min: Math.min(h, s + a - d - i), max: h };
  };
  return {
    left: r(e.left, e.width, t.width, n.left + o.left, n.right + o.right),
    top: r(e.top, e.height, t.height, n.top + o.top, n.bottom + o.bottom)
  };
}
function tN(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : o !== 16 ? o > 16 : r >= 1;
}
function nN(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((o, r) => e[r] !== o)) return null;
  const n = (o) => (e[o] << 24 | e[o + 1] << 16 | e[o + 2] << 8 | e[o + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function qh(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const oN = "Aa Bb 0123", Ur = /* @__PURE__ */ new Map(), ou = /* @__PURE__ */ new WeakMap(), ru = /* @__PURE__ */ new WeakSet();
function rN(e) {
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
function sN(e, t, n) {
  const o = window.document.createElement("span");
  o.className = "font-specimen";
  const r = window.document.createElement("img");
  r.className = "font-specimen-image", r.dataset.fontSpecimen = "", r.alt = "", r.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, o.append(r, s), e.append(o), rN(t).then((a) => {
    if (!r.isConnected || ru.has(r)) return;
    const i = URL.createObjectURL(a);
    ou.set(r, i), r.src = i, s.hidden = !0;
  }).catch(() => {
    !r.isConnected || ru.has(r) || (s.textContent = f(n), s.hidden = !1);
  });
}
function aN(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function db(e, t, n = oN) {
  sN(e, _d(t, n), "fonts.previewUnavailable");
}
function ub(e, t) {
  return t.filter((n) => n.family === e).sort((n, o) => n.weight - o.weight);
}
let iN = 0;
function lN({ host: e, value: t, disabled: n, label: o, onCommit: r }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = o, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(fb, { host: e, actions: s, onCommit: r }) });
}
let cN = 0;
function dN(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((o) => o.toLowerCase() === n) ?? null : null;
}
function uN({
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
      return t && db(i, t), () => su(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: r, "data-family": e, className: n ? "active" : void 0, "aria-selected": o, onMouseDown: s, children: /* @__PURE__ */ l.jsxs($e.Option, { value: e, active: n, selected: o, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${le(t.weight)}` : f("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
  ] }) });
}
function fb({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [o, r] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, h] = g.useState(-1), u = g.useRef(null), p = g.useRef(""), m = g.useMemo(() => `font-selector-options-${++cN}`, []), v = Pf({
    loop: !0,
    onDropdownClose: () => h(-1)
  }), w = e.store(), x = o.trim().toLowerCase(), y = x ? w.families.filter((R) => R.toLowerCase().includes(x)) : w.families, S = g.useCallback(() => {
    v.closeDropdown(), h(-1);
  }, [v]), j = g.useCallback((R) => {
    p.current = R, r(R), a(!1), S(), u.current?.blur(), t(R);
  }, [S, t]), C = g.useCallback(() => {
    S();
    const R = u.current?.value.trim() ?? "";
    if (!R || R.toLowerCase() === p.current.toLowerCase()) return;
    const $ = dN(R, e.store());
    if (!$) {
      a(!0);
      return;
    }
    p.current = $, r($), a(!1), t($);
  }, [S, e, t]), E = g.useCallback(() => {
    r(u.current?.value ?? ""), a(!1), h(-1), v.openDropdown();
  }, [v]), I = g.useCallback((R) => {
    u.current = R, R && (R.onfocus = () => Yn.flushSync(() => E()), R.onblur = C, R.oninput = () => {
      Yn.flushSync(() => {
        r(R.value), a(!1), h(-1), v.openDropdown();
      });
    }, R.onkeydown = ($) => Yn.flushSync(() => A($)));
  }, [n, C, E, A]);
  n.setFamily = (R) => {
    p.current = R, r(R), a(!1);
  }, n.setDisabled = (R) => {
    c(R), R && S();
  };
  function A(R) {
    if (R.key === "ArrowDown" || R.key === "ArrowUp") {
      R.preventDefault(), v.dropdownOpened || v.openDropdown(), y.length && h(($) => {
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
              ref: I,
              value: o,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? f("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": m,
              "aria-activedescendant": d >= 0 ? `${m}-${d}` : void 0,
              onChange: (R) => {
                r(R.currentTarget.value), a(!1), h(-1), v.openDropdown();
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
                /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 700, c: "dimmed", id: `${m}-heading`, className: "font-selector-heading", "data-i18n": "fonts.selectorHeading", children: f("fonts.selectorHeading") }),
                /* @__PURE__ */ l.jsxs($e.Options, { id: m, role: "listbox", children: [
                  y.map((R, $) => {
                    const T = ub(R, w.faces);
                    return /* @__PURE__ */ l.jsx(
                      uN,
                      {
                        id: `${m}-${$}`,
                        family: R,
                        face: aN(T),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(R);
                        }
                      },
                      R
                    );
                  }),
                  y.length === 0 && /* @__PURE__ */ l.jsx($e.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: f("fonts.noFamilyMatches") }) })
                ] })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", c: "dimmed", className: "font-selector-message", "data-i18n": "fonts.notInstalled", hidden: !s, children: f("fonts.notInstalled") })
  ] });
}
function fN(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const o = {
    initialFamily: "",
    initialDisabled: !1
  }, r = Be(
    `font-selector-${++iN}`,
    n,
    /* @__PURE__ */ l.jsx(fb, { host: e, onCommit: t, actions: o })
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
const Wh = "Aa Bb 0123";
function Zs(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Go();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Uh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Kr = /* @__PURE__ */ new Map();
function pN(e) {
  let t = Kr.get(e);
  if (!t && (t = Gl(e).catch((n) => {
    throw Kr.delete(e), n;
  }), Kr.set(e, t), Kr.size > 64)) {
    const n = Kr.keys().next().value;
    n && Kr.delete(n);
  }
  return t;
}
function Kh({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [o, r] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return r(""), a(!1), pN(e).then((d) => {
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
function hN({ host: e, controller: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState([]), [a, i] = g.useState(Wh), [c, d] = g.useState(Wh), [h, u] = g.useState([]), [p, m] = g.useState(null), [v, w] = g.useState(null), [x, y] = g.useState(!1), [S, j] = g.useState(""), [C, E] = g.useState(!1), [I, A] = g.useState(0), [R, $] = g.useState(null), T = Ae(), [B, z] = g.useState(!1), _ = g.useRef(n), O = g.useRef(null), q = g.useRef(null), F = g.useRef(void 0);
  _.current = n;
  const M = g.useCallback((X, ae) => {
    _.current = X, o(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await g0();
    M([...X.families], [...X.faces]);
  }, [M]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => O.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const P = g.useRef(null), D = g.useCallback(() => (P.current ??= ag().then((X) => (m(X), X)).catch((X) => {
    throw P.current = null, X;
  }), P.current), []);
  g.useEffect(() => {
    D().catch(() => m(null));
  }, [D]);
  const H = g.useCallback(async () => {
    try {
      const X = await D(), ae = X.packs.default ?? [], he = X.families.filter((Ce) => ae.includes(Ce.family)).reduce((Ce, ne) => Ce + ne.bytes, 0);
      j(ae.length ? f("fonts.defaultPackDescription", { names: Zs(ae), bytes: Uh(he) }) : f("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof ke ? f("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : f("fonts.packDescribeError")), E(!0);
    }
  }, [D]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, T]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return v0().then((ae) => {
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
    await e.guard(f("fonts.installFonts"), async () => {
      y(!0), e.say(f("fonts.downloadingDefault"));
      try {
        const X = await Hp("default");
        await N(), await L(), e.say(f("fonts.installedFamilies", { names: Zs(X.families) }));
      } finally {
        y(!1);
      }
    });
  }, [e, L, N]), W = x || p !== null && (p.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    y0({
      description: S,
      error: C,
      disabled: W,
      installing: x,
      install: V
    });
  }, [S, C, W, x, V]), !B) return null;
  const Q = (X) => {
    e.guard(f("fonts.installNamedPack", { pack: X }), async () => {
      try {
        await Hp(X), await N(), await L(), e.say(f("fonts.installedNamedPack", { pack: X }));
      } finally {
        A((ae) => ae + 1);
      }
    });
  }, ee = (X) => {
    const ae = [...X ?? []];
    q.current && (q.current.value = ""), ae.length && e.guard(f("fonts.importFont"), async () => {
      u([]);
      let he = 0;
      const Ce = [];
      for (const Y of ae)
        try {
          const K = await w0(Y);
          he += 1;
          const J = [...new Set(K.imported.map((fe) => fe.family))];
          Ce.push(J.length ? `${Y.name} → ${Zs(J)}` : f("fonts.importedFile", { file: Y.name }));
        } catch (K) {
          Ce.push(K instanceof ke ? `${Y.name}: ${K.message} (${K.code})` : `${Y.name}: ${String(K)}`);
        }
      u(Ce), await N(), he && await L();
      const ne = ae.length - he;
      he ? e.say(Fe("fonts.importResult", he, {
        refused: ne ? Fe("fonts.refusedCount", ne) : ""
      })) : e.say(f("fonts.noneImported", { refused: Fe("fonts.refusedCount", ne) }), "error");
    });
  }, ue = (X) => {
    window.confirm(f("fonts.confirmRemove", { family: X })) && e.guard(f("fonts.removeAction", { family: X }), async () => {
      u([]);
      const ae = await b0(X);
      u([Fe("fonts.removedFiles", ae.removed, { family: X })]), await N(), await L(), e.say(f("fonts.removedFromStore", { family: X }));
    });
  }, pe = (X) => {
    d(X), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ae = X.trim();
      !ae || [...ae].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || i(ae);
    }, 180);
  }, Le = p ? ["text", "display", "mono", ...Object.keys(p.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], se = n.length === 0;
  return /* @__PURE__ */ l.jsxs(me, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(re, { id: "font-empty", "data-testid": "font-empty", hidden: !se, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { component: "p", size: "sm", children: f("fonts.noneInstalled") }),
      /* @__PURE__ */ l.jsx(G, { component: "p", className: "font-install-copy", size: "sm", c: "dimmed", children: f("fonts.defaultPackCopy") }),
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
            /* @__PURE__ */ l.jsx("span", { id: "install-default-label", children: x ? f("fonts.installingDefault") : f("fonts.installDefaultPack") }),
            /* @__PURE__ */ l.jsx(G, { id: "install-default-detail", component: "span", size: "xs", c: C ? "red" : void 0, children: S })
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
        label: f("fonts.customSample"),
        "aria-label": f("fonts.customSample"),
        value: c,
        maxLength: 64,
        hidden: se,
        onChange: (X) => pe(X.currentTarget.value)
      }
    ),
    /* @__PURE__ */ l.jsx("ul", { id: "font-list", "data-testid": "font-list", className: "font-list", hidden: se, children: n.map((X) => {
      const ae = r.filter((ne) => ne.family === X), he = ae.map(
        (ne) => `${ne.style === "italic" ? f("fonts.styleItalic") : f("fonts.styleNormal")} ${le(ne.weight)}`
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
              "aria-label": f("fonts.removeFamily", { family: X }),
              onClick: () => ue(X),
              children: f("fonts.removeButton")
            }
          )
        ] }),
        Ce ? /* @__PURE__ */ l.jsx(
          Kh,
          {
            url: _d(Ce, a),
            unavailable: "fonts.previewUnavailable",
            generation: I + T
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.previewUnavailable") })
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
          /* @__PURE__ */ l.jsx(ze.Control, { children: f("fonts.morePacks") }),
          /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx(me, { id: "font-pack-options", "data-testid": "font-pack-options", className: "font-pack-options", gap: "sm", children: Le.map((X) => {
            const ae = p?.packs[X] ?? [], he = ae.filter((ne) => !n.includes(ne)), Ce = p?.families.filter((ne) => he.includes(ne.family)).reduce((ne, Y) => ne + Y.bytes, 0) ?? 0;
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
                  /* @__PURE__ */ l.jsx("strong", { children: f("fonts.namedPackTitle", { pack: X }) }),
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: he.length ? f("fonts.namedPackDownload", { names: Zs(ae), bytes: Uh(Ce) }) : f("fonts.namedPackInstalled", { names: Zs(ae) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = r.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? r.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? _d(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        Kh,
                        {
                          url: J,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: I + T
                        }
                      ) : v ? /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: f("fonts.cataloguePreviewUnavailable") }) : null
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
        onChange: (X) => ee(X.currentTarget.files)
      }
    ),
    /* @__PURE__ */ l.jsx("div", { id: "font-feedback", "data-testid": "font-feedback", className: "font-feedback", "aria-live": "polite", children: h.map((X, ae) => /* @__PURE__ */ l.jsx("p", { children: X }, `${ae}-${X}`)) })
  ] });
}
function mN(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(hN, { host: e, controller: n })), n;
}
class gN {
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
const pb = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, hb = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, mb = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, gb = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, vN = [
  { id: "square", label: "home.instagram", preset: pb },
  { id: "slide", label: "home.slide", preset: hb },
  { id: "a4", label: "home.a4", preset: mb },
  { id: "poster", label: "home.poster", preset: gb },
  { id: "custom", label: "home.custom", preset: null }
], Gh = [
  pb,
  hb,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  mb,
  gb
];
function yN({
  host: e,
  controller: t
}) {
  const [n, o] = g.useState(!1), [r, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [h, u] = g.useState("#ffffff"), [p, m] = g.useState("1080x1080"), [v, w] = g.useState(!1);
  Ae(), g.useEffect(() => (t.current = (y = Gh[0]) => {
    s(""), i(y?.width ?? 1080), d(y?.height ?? 1080), u("#ffffff"), m(y?.size ?? ""), o(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(y) {
    y.preventDefault();
    const S = r.trim(), j = Number(a), C = Number(c);
    if (!(!S || !Number.isFinite(j) || !Number.isFinite(C)) && !(j <= 0 || C <= 0 || v)) {
      w(!0);
      try {
        await e.create(S, j, C, h) && o(!1);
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
      title: f("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (y) => {
        x(y);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "new-project-name",
            label: f("common.name"),
            placeholder: f("dialogs.projectNamePlaceholder"),
            value: r,
            onChange: (y) => s(y.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("canvas.label") }),
          /* @__PURE__ */ l.jsx(po, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: Gh.map((y) => /* @__PURE__ */ l.jsx(
            te,
            {
              type: "button",
              "data-size": y.size,
              variant: p === y.size ? "light" : "default",
              onClick: () => {
                i(y.width), d(y.height), m(y.size);
              },
              children: f(y.label)
            },
            y.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            gs,
            {
              id: "new-project-width",
              label: f("common.width"),
              value: a,
              onChange: (y) => {
                i(y), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            gs,
            {
              id: "new-project-height",
              label: f("common.height"),
              value: c,
              onChange: (y) => {
                d(y), m("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            Ya,
            {
              id: "new-project-background",
              label: f("common.background"),
              value: h,
              onChange: u,
              format: "hex",
              required: !0
            }
          )
        ] }),
        /* @__PURE__ */ l.jsxs(je, { justify: "flex-end", children: [
          /* @__PURE__ */ l.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => o(!1), children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "create-project-confirm", type: "submit", loading: v, children: f("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function bN(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(yN, { host: e, controller: n })), { open: (o) => n.current?.(o) };
}
const xa = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), Yh = {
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
  return e === "undone" ? f("activity.undone") : e === "redone" ? f("activity.redone") : e === "batchApplied" ? f("activity.batch") : t && Object.hasOwn(Yh, t) ? f(Yh[t]) : f("activity.changed");
}
function wN(e) {
  const t = Gf({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== vb ? `${t}: ${e.label}` : t;
}
function xN({ actor: e }) {
  if (e.kind === "human" && e.detail === vb) return f("steps.studio");
  const t = e.kind === "human" ? f("steps.person") : Yf(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const vb = "reference UI";
function Yf(e) {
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
function jN() {
  Ae();
  const e = ig("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Fe("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, o) => /* @__PURE__ */ l.jsxs("li", { children: [
      xa(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || f("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, o)) })
  ] });
}
function yb(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const SN = g.memo(function({ entry: t, workspace: n, dates: o, onAction: r }) {
  Ae();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = Yf(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, h = t.layerName || t.layerId, u = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), p = h && f("activity.focus", { layer: h });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Gf(t) }),
        t.layerId && p && /* @__PURE__ */ l.jsx(
          te,
          {
            className: "activity-focus",
            type: "button",
            size: "compact-xs",
            color: "gray",
            variant: "subtle",
            title: t.canFocus ? p : f("activity.layerMissing"),
            "aria-label": p,
            disabled: !t.canFocus,
            leftSection: xa("crosshair"),
            onClick: () => {
              r?.(), qp().focus(t);
            },
            children: /* @__PURE__ */ l.jsx("bdi", { children: h })
          }
        ),
        u && /* @__PURE__ */ l.jsxs("div", { className: "activity-revert", children: [
          /* @__PURE__ */ l.jsx(
            te,
            {
              className: "activity-undo",
              type: "button",
              size: "compact-xs",
              variant: "default",
              disabled: !t.canUndo,
              "aria-describedby": t.canUndo ? void 0 : s,
              leftSection: xa("arrow-counter-clockwise"),
              onClick: () => {
                r?.(), qp().undo(t);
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
function bb({ scope: e, onAction: t }) {
  Ae();
  const n = ig(e), o = Go(), r = g.useMemo(() => yb(o), [o]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(jN, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      xa("pulse"),
      f(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": f(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      SN,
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
function kN() {
  Ae();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: xa("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: f("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ft,
      {
        opened: e,
        onClose: n,
        title: f("activity.workspace"),
        closeButtonProps: { "aria-label": f("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(bb, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function CN({ controller: e }) {
  const [t, n] = g.useState(null), [o, r] = g.useState(!1);
  Ae();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), h = g.useRef(null), u = g.useCallback(() => {
    r(!1), n(null), a("");
  }, []), p = g.useCallback((v) => {
    v.preventDefault();
    const w = i.current;
    if (!w?.reportValidity()) return;
    const x = w.value.trim();
    if (!x) return;
    const y = t?.submit;
    u(), y?.(x);
  }, [u, t]), m = g.useCallback((v) => {
    n(v), a(""), r(!0);
  }, []);
  return e.open = m, /* @__PURE__ */ l.jsxs(
    ft,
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
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
          configurable: !0,
          get: () => o
        });
      },
      children: [
        /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: "xs", style: { letterSpacing: "0.08em" }, children: f("dialogs.documentSetup") }),
        /* @__PURE__ */ l.jsxs(
          "form",
          {
            ref: c,
            onSubmit: p,
            onKeyDown: (v) => {
              v.key !== "Enter" || h.current?.contains(v.target) || (v.preventDefault(), c.current && d.current && c.current.requestSubmit(d.current));
            },
            children: [
              /* @__PURE__ */ l.jsx(
                tt,
                {
                  id: "name-dialog-input",
                  ref: i,
                  label: /* @__PURE__ */ l.jsx("span", { id: "name-dialog-label", children: t ? f(t.labelKey) : f("common.name") }),
                  value: s,
                  onChange: (v) => a(v.currentTarget.value),
                  autoComplete: "off",
                  maxLength: 80,
                  required: !0,
                  autoFocus: !0
                }
              ),
              /* @__PURE__ */ l.jsxs($n, { justify: "flex-end", gap: "sm", mt: "lg", children: [
                /* @__PURE__ */ l.jsx(te, { ref: h, type: "button", variant: "default", onClick: u, children: f("common.cancel") }),
                /* @__PURE__ */ l.jsx(te, { id: "name-dialog-confirm", ref: d, type: "submit", children: t ? f(t.confirmKey) : f("common.save") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function EN() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(CN, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(o, r, s, a) {
      n({ titleKey: o, labelKey: r, confirmKey: s, submit: a });
    }
  };
}
let wb = null;
const au = /* @__PURE__ */ new Set();
function iu(e) {
  wb = e;
  for (const t of au) t();
}
function NN(e) {
  return au.add(e), () => {
    au.delete(e);
  };
}
function xb() {
  return g.useSyncExternalStore(NN, () => wb);
}
function bl(e) {
  switch (e.fault) {
    case "duplicate":
      return f("guides.duplicate");
    case "outside":
      return f("guides.outside", { size: le(e.size) });
    case "tooMany":
      return f("guides.tooMany", { limit: le(Wp) });
    case "gone":
      return f("guides.gone");
    case "unreadable":
      return f("guides.unreadable");
    case "number":
      return f("guides.number");
    case "changed":
      return f("layouts.refused");
    case "noArea":
      return f("layouts.marginsGone");
    case "tooSmall":
      return f("layouts.tooSmall");
    case "same":
      return f("layouts.same");
    case "noRoom":
      return f("layouts.noRoom", { count: le(e.count), limit: le(Wp) });
  }
}
const xd = (e) => f(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function PN({ guide: e, outside: t, name: n, edit: o, refused: r, after: s }) {
  const a = nS(e.position), [i, c] = g.useState(a), [d, h] = g.useState(null), u = g.useRef(!1), p = (v, w) => {
    if (u.current) return;
    if (v === a) return h(null);
    const x = Og(v);
    if (x === e.position)
      return c(a), h(null);
    const y = x === null ? f("guides.notANumber") : o({ kind: "move", guide: e, position: x });
    if (y || x === null) {
      if (w) return h(y);
      c(a), h(null), y && r(y);
      return;
    }
    u.current = !0, w && s({ ...e, position: x });
  }, m = f("guides.position", { axis: xd(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: xd(e.axis) }),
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
        description: t ? f("guides.outsidePage") : void 0,
        onChange: (v) => {
          c(v.currentTarget.value), h(null);
        },
        onBlur: (v) => p(v.currentTarget.value, !1),
        onKeyDown: (v) => {
          v.key === "Enter" ? (v.preventDefault(), p(v.currentTarget.value, !0)) : v.key === "Escape" && (v.preventDefault(), v.stopPropagation(), c(a), h(null));
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Ln,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: f("guides.remove"),
        "aria-label": f("guides.removeOne", { axis: xd(e.axis), position: le(e.position) }),
        onClick: () => {
          u.current = !0;
          const v = o({ kind: "remove", guide: e });
          v ? (u.current = !1, h(v)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function TN({ edit: e }) {
  const [t, n] = g.useState("vertical"), [o, r] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Og(o), d = c === null ? f("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || r("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Jo,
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
      tt,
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
    /* @__PURE__ */ l.jsx(te, { id: "guide-add", type: "submit", size: "xs", variant: "default", fullWidth: !0, children: f("guides.add") })
  ] });
}
function RN({ edit: e, refused: t, layout: n }) {
  Ae();
  const o = xb(), { rulers: r } = g.useSyncExternalStore(lg, Tr), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const p = a.current;
    if (!p || !s.current) return;
    a.current = null;
    const m = [...s.current.querySelectorAll(".guide-row")];
    (("row" in p ? m.find((x) => x.dataset.guide === p.row) : m[Math.min(p.index, m.length - 1)])?.querySelector("row" in p ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !o) return null;
  const { canvas: i } = o, c = _a(i), d = /* @__PURE__ */ new Map(), h = [...c].sort((p, m) => p.axis === m.axis ? p.position - m.position : p.axis === "vertical" ? -1 : 1).map((p) => {
    const m = `${p.axis}:${p.position}`, v = d.get(m) ?? 0;
    return d.set(m, v + 1), { guide: p, name: `${m}:${v}` };
  }), u = cg(i);
  return /* @__PURE__ */ l.jsxs(me, { ref: s, gap: "xs", id: "guides-panel", children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("guides.hint") }),
    !r && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-show-rulers",
        type: "button",
        size: "xs",
        variant: "subtle",
        leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-ruler", "aria-hidden": "true" }),
        onClick: () => Yl("rulers"),
        children: f("view.rulers")
      }
    ),
    u ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: f("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(TN, { edit: e }, Go()),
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
          children: f("layouts.open")
        }
      )
    ] }),
    h.length > 0 && /* @__PURE__ */ l.jsx("div", { role: "group", "aria-label": f("guides.section"), className: "guide-list", children: h.map(({ guide: p, name: m }, v) => /* @__PURE__ */ l.jsx(
      PN,
      {
        name: m,
        guide: p,
        outside: !Ba(i, p),
        edit: e,
        refused: t,
        after: (w) => {
          a.current = w ? { row: `${w.axis}:${w.position}:0` } : { index: v };
        }
      },
      `${Go()}:${m}`
    )) }),
    (h.length > 0 || u) && /* @__PURE__ */ l.jsx(
      te,
      {
        id: "guides-clear",
        type: "button",
        size: "xs",
        variant: "subtle",
        onClick: () => {
          const p = e({ kind: "clear", guides: c });
          p ? t(p) : a.current = { index: 0 };
        },
        children: f("guides.clear")
      }
    )
  ] }, o.page);
}
function IN(e, t, n, o) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(RN, { edit: t, refused: n, layout: o }));
}
const Xh = 1e3;
function MN(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let o = -1 / 0, r = !1, s = 0, a = null;
  const i = (u, p = !1) => {
    const m = a = { began: u };
    p || e.later(() => {
      a === m && (a = null);
    });
  }, c = (u) => o !== -1 / 0 && (r || u <= o), d = ({ timeStamp: u }) => {
    const p = e.now();
    return u > 0 && u <= p ? u : p;
  }, h = (u) => {
    let p;
    for (const m of t.values())
      m.ended !== null && u - m.ended <= Xh && (!p || m.ended >= p.ended) && (p = m);
    return p;
  };
  return {
    get size() {
      return t.size + n.size;
    },
    changed(u = !1) {
      const p = ++s;
      o = e.now(), !(u && !r) && (r = !0, e.shown(() => {
        p === s && (r = !1, o = e.now());
      }));
    },
    counts(u) {
      if (u.isTrusted === !1) return !0;
      const p = d(u), m = u.pointerId ?? -1, v = u.code || u.key || "";
      switch (u.type) {
        case "pointerdown":
          a = null;
          for (const [w, x] of t)
            (x.ended === null && u.isPrimary === !0 && x.pointerType === u.pointerType || x.ended !== null && p - x.ended > Xh) && t.delete(w);
          return t.set(m, { began: p, pointerType: u.pointerType, ended: null }), !0;
        case "pointerup": {
          const w = t.get(m);
          return w && (w.ended = p), !0;
        }
        case "pointercancel":
          return t.delete(m), !0;
        case "blur":
          return n.clear(), a = null, !0;
        case "keydown": {
          u.repeat || n.set(v, p);
          const w = n.get(v) ?? -1 / 0;
          return i(w, (u.key ?? u.code) === "Enter" && !u.ctrlKey && !u.metaKey), !(u.repeat && c(w));
        }
        case "keyup":
          return i(n.get(v) ?? -1 / 0), n.delete(v), !0;
        case "click": {
          if ((u.detail ?? 0) > 0) {
            const x = u.pointerId === void 0 ? h(p) : t.get(u.pointerId);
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
const AN = 250, Ui = MN({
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
    }), window.setTimeout(n, AN);
  }
});
let Jh = !1;
function jb() {
  if (!Jh) {
    Jh = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Ui.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function Sb(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Ui.changed(), () => Ui.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Ui.changed(!0);
  }, [n]);
}
const kb = () => ({ "aria-label": f("common.close"), "data-once": "" }), LN = "guides-layout", $N = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, ON = 'dialog, [role="dialog"], [role="alertdialog"]', wl = (e) => e !== null && e.isConnected && e.closest(ON) !== null && !e.matches(":disabled");
function DN(e, t) {
  const n = () => {
    wl(document.activeElement) || e();
  }, o = () => {
    window.setTimeout(() => {
      r && n();
    }, 0);
  };
  let r = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    r && (i.target instanceof Element && wl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", o, !0), document.addEventListener("focusout", o, !0), () => {
    r = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", o, !0), document.removeEventListener("focusout", o, !0);
  };
}
function zN({ canvas: e, lines: t }) {
  const { width: n, height: o } = e, r = Xu(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: o }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${o}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: o }),
    r && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: r.left, y: r.top, width: n - r.left - r.right, height: o - r.top - r.bottom }),
    _a(e).filter((a) => Ba(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function FN({ view: e, opening: t, closing: n, waits: o, apply: r, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => x0(i), [i]), { key: d } = c, h = Xu(i), [u, p] = g.useState("columns3"), [m, v] = g.useState("page"), [w, x] = g.useState(d), [y, S] = g.useState(null), j = g.useRef(null), C = g.useRef(null);
  Sb(JSON.stringify([t, e.page, o, d]), n, `${u} ${m}`);
  const E = _a(i), I = E.filter((O) => !Ba(i, O)).length, { layout: A, result: R } = c.of(u, m), $ = cg(i), T = R instanceof Ju ? bl(R) : null, B = w !== d, z = (O) => (q) => {
    O(q), x(d), S(null);
  };
  a.current = () => {
    (C.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    wl(document.activeElement) || a.current();
  });
  const _ = (O, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": O, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(me, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (O) => {
    O.repeat && (O.key === "Enter" || O.key === " ") && O.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(an.Group, { name: "layout-name", value: u, onChange: z(p), label: f("layouts.layout"), children: /* @__PURE__ */ l.jsx($n, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Up).map((O) => /* @__PURE__ */ l.jsx(an, { value: O, label: f($N[O]), "data-autofocus": O === u ? "" : void 0 }, O)) }) }),
    /* @__PURE__ */ l.jsx(an.Group, { name: "layout-area", value: m, onChange: z(v), label: f("layouts.area"), children: /* @__PURE__ */ l.jsxs($n, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(an, { value: "page", label: f("layouts.page") }),
      /* @__PURE__ */ l.jsx(an, { value: "safe", label: f("layouts.safe"), disabled: !h, description: h ? void 0 : f("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(zN, { canvas: i, lines: A?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", f("layouts.pageSize"), f("layouts.size", { width: le(i.width), height: le(i.height) })),
      A && _("lines", f("layouts.newLines"), le(A.lines.length)),
      A && (Up[u].y > 1 ? _("cell", f("layouts.cell"), f("layouts.size", { width: le(A.cell.width), height: le(A.cell.height) })) : _("cell", f("layouts.column"), f("guides.readout", { position: le(A.cell.width) })))
    ] }),
    E.length > 0 && T === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Fe("layouts.replaces", E.length), I ? Fe("layouts.outside", I) : "", f("layouts.undo")].filter(Boolean).join(" ") }),
    o && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: f("layouts.waits") }),
    (B || y) && /* @__PURE__ */ l.jsx(G, { ref: C, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: y ? bl(y) : f("layouts.changed") }, `alert ${d}`),
    T && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: T }),
    /* @__PURE__ */ l.jsxs($n, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: f("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: T !== null, onClick: () => {
        const O = r({ kind: "layout", name: u, area: m, seen: d });
        O ? S(O) : s();
      }, children: f(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function _N({ host: e, controller: t }) {
  Ae();
  const n = xb(), [o, r] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const u = e.target();
    a.current = !1, u && r((p) => ({ ...u, count: (p?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, r(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, Yn.flushSync(() => r(null)), c.current = !1;
  };
  const d = o && n?.page === o.page ? n : null, h = o !== null && d !== null;
  return g.useEffect(() => {
    o && !d && r(null);
  }), g.useLayoutEffect(() => {
    if (!h) return;
    const u = DN(() => s.current(), i);
    return () => {
      if (u(), wl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const p = document.getElementById(LN);
      c.current || p?.focus({ preventScroll: !0 }), (!p || document.activeElement !== p) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [h]), /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "layout-guides",
      "data-state": h ? "open" : "closed",
      opened: h,
      onClose: i,
      title: f("layouts.title"),
      centered: !0,
      size: "min(34rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: kb(),
      children: o && d && /* @__PURE__ */ l.jsx(FN, { opening: o.count, closing: a, view: d, waits: e.waits(o.target), apply: (u) => e.apply(u, o.target), close: i, focus: s }, o.count)
    }
  );
}
function BN(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return jb(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(_N, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function VN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), s = g.useRef(null), a = g.useRef(!1), i = g.useCallback(() => {
    e.closed?.(), a.current = !0, r(!1);
  }, [e]), c = g.useRef(null);
  g.useLayoutEffect(() => {
    if (o)
      return () => {
        const u = document.activeElement;
        if (!(u && u !== document.body && !u.closest("#step-question"))) {
          for (const p of [c.current, document.getElementById("canvas")])
            if (!(!(p instanceof HTMLElement) || p === document.body) && (p.focus({ preventScroll: !0 }), document.activeElement === p))
              return;
        }
      };
  }, [o]), e.show = (u, p = !1) => {
    a.current = p, u && !o && (c.current = document.activeElement), u && n(u), r(u !== null);
  }, Sb(o && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", h = t?.text();
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "step-question",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: i,
      title: f(d ? "steps.undoTitle" : "steps.redoTitle"),
      centered: !0,
      size: "min(30rem, calc(100vw - 2rem))",
      padding: "lg",
      closeOnClickOutside: !1,
      returnFocus: !1,
      transitionProps: { duration: 0 },
      closeButtonProps: kb(),
      children: t && h && // A new step gets new buttons: a press on an old one does not reach it.
      /* @__PURE__ */ l.jsxs(
        me,
        {
          gap: "md",
          "data-step": t.transaction,
          onKeyDownCapture: (u) => {
            u.repeat && (u.key === "Enter" || u.key === " ") && u.preventDefault();
          },
          children: [
            /* @__PURE__ */ l.jsx(G, { size: "sm", role: t.changed ? "alert" : void 0, children: f(t.changed ? "steps.changed" : d ? "steps.undoLead" : "steps.redoLead") }),
            /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.change") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "change", children: /* @__PURE__ */ l.jsx("bdi", { children: h.change }) }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.page") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "page", children: h.page }),
              /* @__PURE__ */ l.jsx("dt", { children: f("steps.by") }),
              /* @__PURE__ */ l.jsx("dd", { "data-fact": "by", children: /* @__PURE__ */ l.jsx("bdi", { children: h.by }) })
            ] }),
            /* @__PURE__ */ l.jsxs($n, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
              /* @__PURE__ */ l.jsx(te, { ref: s, type: "button", variant: "default", "data-autofocus": !0, "data-step-cancel": !0, "data-once": !0, onClick: i, children: f("common.cancel") }),
              /* @__PURE__ */ l.jsx(te, { type: "button", "data-step-confirm": !0, "data-once": !0, onClick: () => {
                i(), t.confirm();
              }, children: f(d ? "steps.undoThis" : "steps.redoThis") })
            ] })
          ]
        },
        t.transaction
      )
    }
  );
}
let Cb = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !Cb() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function HN() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(VN, { controller: t }));
  let n = 0, o = null;
  return t.closed = () => {
    o = null;
  }, jb(), Cb = () => o ? (o = null, t.show?.(null, !0), !0) : !1, {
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
const Eb = "button[data-keeps-keyboard]", lu = `input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton], ${Eb}`;
function ja(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const o of t) {
        const r = o.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (r) return r;
      }
  return null;
}
function Zh(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function Qh(e, t) {
  const n = (r) => [
    r.tagName,
    r.getAttribute("aria-label"),
    r.getAttribute("type"),
    r.getAttribute("type") === "radio" ? r.getAttribute("value") : ""
  ].join(`
`), o = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((r) => n(r) === o);
}
function em(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: o } = e;
  if (e.matches(Eb)) return (s = n) => s.querySelector(`#${CSS.escape(o)}`);
  const r = Qh(e, n).indexOf(e);
  return (s = n) => {
    const a = o ? document.getElementById(o) : null;
    return a && s.contains(a) ? a : Qh(e, s)[r] ?? null;
  };
}
class qN {
  control = null;
  constructor(t) {
    const n = (o) => ja(o, t()) !== null;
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
      const s = ja(r, t()) !== r;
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
const WN = ["#properties-panel", ".page-controls", "#page-stack", "#activity-view", "#home-activity", ".project-tabs"];
let Xn = null, Nb = 0, cu = 0, ua = null;
const jd = /* @__PURE__ */ new WeakMap();
function Xf(e) {
  if (e.closest(".page-ghost")) return null;
  for (let t = e; t; t = t.parentElement) {
    const n = WN.find((r) => t.matches(r));
    if (n) return n;
    const o = t.id && document.querySelector(`[aria-controls="${CSS.escape(t.id)}"]`);
    if (o && !t.contains(o) && jd.set(t, Xf(o)), jd.has(t)) return jd.get(t) ?? null;
  }
  return null;
}
const UN = () => [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].some((e) => e.getClientRects().length > 0);
function Jf(e) {
  if (cu || !(e instanceof Element) || UN() && !e.closest("#home-activity button")) return;
  const t = Xf(e);
  t && e.closest("button") ? Xn = { place: t, use: ++Nb } : t !== Xn?.place && (Xn = null);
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
  ua = e.ctrlKey || e.metaKey || e.altKey && e.key !== "Tab" ? null : e.key, window.setTimeout(() => {
    ua = null;
  }, 0);
}, !0);
window.addEventListener("focusin", ({ target: e }) => {
  Pb() === "tab" ? Jf(e) : e instanceof Element && Xf(e);
}, !0);
function Pb() {
  return ua === "Tab" ? "tab" : ua && /^(Arrow|Home$|End$)/.test(ua) ? "arrow" : null;
}
const KN = () => Xn !== null, wo = () => Xn?.use ?? 0;
function GN() {
  Xn = { place: ".project-tabs", use: ++Nb };
}
function Ro(e = wo()) {
  Xn?.use === e && (Xn = null);
}
function YN() {
  Xn?.place !== ".project-tabs" && (Xn = null);
}
function Tb() {
  return cu += 1, () => {
    cu -= 1;
  };
}
function Bt(e) {
  const t = Tb();
  try {
    e.click();
  } finally {
    t();
  }
}
let fa = !0, uu = 0;
const Sd = /* @__PURE__ */ new WeakMap(), XN = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
window.addEventListener("pointerdown", () => {
  fa = !1, uu += 1;
}, !0);
window.addEventListener("focusin", ({ target: e }) => {
  if (!(e instanceof Element) || e.closest(XN)) return;
  const t = Pb();
  t === "tab" ? fa = !0 : !t && Sd.has(e) && (fa = Sd.get(e) === uu), Sd.set(e, fa ? uu : -1);
}, !0);
function JN(e) {
  return e instanceof Element ? e.closest("#context-menu button") ? !0 : fa && e.closest("button, a[href]") !== null && !e.closest("[data-resize-handle], .rotation-handle") : !1;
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
function ZN(e, t, n) {
  let o = null, r = null;
  const s = (c = o) => {
    !c || o !== c || (o = null, n());
  }, a = (c, d) => {
    s();
    const h = d && t();
    d && h && (o = { by: c, control: d, value: h });
  }, i = (c, d) => {
    const h = o;
    h?.by === c && (d ? window.setTimeout(() => s(h), 400) : requestAnimationFrame(() => s(h)));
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
const QN = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, Rb = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function tm(e) {
  return e === "qr" ? "data" : "csv";
}
function eP({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [o, r] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, h] = g.useState("bar"), [u, p] = g.useState(""), [m, v] = g.useState(null), [w, x] = g.useState(""), [y, S] = g.useState(""), [j, C] = g.useState(null), [E, I] = g.useState(!1), A = g.useCallback(() => {
    r(!1), n(null), C(null), I(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : tm(z.kind)), h("bar"), p(""), v(null), x(z.spec), S(""), C(null), I(!1), r(!0);
  };
  const R = async () => {
    if (i === "json") {
      let _;
      try {
        _ = JSON.parse(w);
      } catch {
        throw new Error(f("generated.invalidJson"));
      }
      if (!_ || typeof _ != "object" || Array.isArray(_))
        throw new Error(f("generated.invalidJson"));
      return { spec: { ..._, kind: s } };
    }
    if (i === "data") {
      if (!y) throw new Error(f("generated.dataRequired"));
      return { spec: { kind: "qr", data: y } };
    }
    if (!m) throw new Error(f("generated.fileRequired"));
    const z = await m.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...u.trim() ? { title: u.trim() } : {} } } : { csv: { kind: "table", text: z } };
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
    I(!0);
    try {
      await t.submit(_), A();
    } catch (O) {
      I(!1), C(O instanceof Error ? O.message : String(O));
    }
  }, T = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: f("generated.sourceData") }, { value: "json", label: f("generated.sourceJson") }] : [{ value: "csv", label: f("generated.sourceCsv") }, { value: "json", label: f("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ft,
    {
      id: "generated-dialog",
      "data-state": o ? "open" : "closed",
      opened: o,
      onClose: A,
      title: f(T ? "generated.replaceTitle" : "generated.insertTitle"),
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
              a(_), c(tm(_)), C(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: f(QN[z]) }))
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
              label: f("generated.csvFile"),
              description: f(s === "chart" ? "generated.csvChartHint" : "generated.csvTableHint"),
              accept: ".csv,text/csv",
              value: m,
              onChange: v,
              clearable: !0
            }
          ),
          s === "chart" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx(
              Xo,
              {
                id: "generated-chart-type",
                label: f("generated.chartType"),
                value: d,
                onChange: (z) => h(z.currentTarget.value),
                data: dg.map((z) => ({ value: z, label: f(Rb[z]) }))
              }
            ),
            /* @__PURE__ */ l.jsx(
              tt,
              {
                id: "generated-title",
                label: f("generated.chartTitle"),
                value: u,
                onChange: (z) => p(z.currentTarget.value),
                maxLength: 200
              }
            )
          ] }) : null
        ] }) : null,
        i === "data" ? /* @__PURE__ */ l.jsx(
          tt,
          {
            id: "generated-qr-data",
            label: f("generated.qrData"),
            description: f("generated.qrDataHint"),
            value: y,
            onChange: (z) => S(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          br,
          {
            id: "generated-spec",
            label: f("generated.specJson"),
            description: f("generated.specJsonHint"),
            value: w,
            onChange: (z) => x(z.currentTarget.value),
            autosize: !0,
            minRows: 8,
            maxRows: 18,
            styles: { input: { fontFamily: "var(--mantine-font-family-monospace)", fontSize: "0.8rem" } }
          }
        ) : null,
        j ? /* @__PURE__ */ l.jsx(Ka, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs($n, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: A, children: f("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: E, children: f(T ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function tP() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(eP, { controller: t }));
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
let ir, vs = { phase: "idle" };
const pu = /* @__PURE__ */ new Set();
let Ki = null;
const Kn = {
  configure(e) {
    ir = e;
  },
  subscribe(e) {
    return pu.add(e), () => {
      pu.delete(e);
    };
  },
  snapshot: () => vs,
  busy: () => vs.phase !== "idle",
  status(e) {
    Tn({ status: e });
  },
  cancel() {
    Ki?.abort();
  }
};
function Tn(e) {
  vs = { ...vs, ...e };
  for (const t of pu) t();
}
function Ib(e) {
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
async function nP() {
  if (!Kn.busy()) {
    Tn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await Oi("check");
      ir.status(e), Tn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Tn({ phase: "idle", error: Ib(e) });
    }
  }
}
function Mb(e, t, n) {
  const o = t.studio?.restart;
  return !!o && e.requestId === o.requestId && t.current === (o.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function oP(e) {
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
      if (Mb(e, o, r)) return !0;
    } catch {
    }
  }
  return !1;
}
async function rP() {
  const e = vs.status;
  if (Kn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (ir.canSave && !ir.canSave()) {
    Tn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((r) => r.toString(16).padStart(2, "0")).join(""), n = new AbortController(), o = ir.failedWrites();
  Ki = n, Tn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const r = await sl(), s = { requestId: t, current: e.current, target: e.latest, workspace: r.workspace, executable: r.executable };
    if ((await Oi("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Ki = null, Tn({ phase: "saving" }), await ir.save(s, o), Tn({ phase: "restarting" });
    try {
      await Oi("restart", t);
    } catch (i) {
      if (i instanceof ke) throw i;
    }
    if (Tn({ phase: "reconnecting" }), await oP(s)) {
      window.location.reload();
      return;
    }
    Tn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (r) {
    await Oi("cancel", t).catch(() => {
    }), ir.discard();
    const s = n.signal.aborted;
    Tn({
      phase: "idle",
      error: s ? void 0 : vs.phase === "saving" ? "updates.saveFailed" : Ib(r),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Ki = null;
  }
}
function sP(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
const ns = { current: null }, Ci = /* @__PURE__ */ new Set();
let hu = !1;
if (typeof window < "u") {
  const e = (t) => t.code || t.key;
  window.addEventListener("keydown", (t) => {
    t.repeat || Ci.delete(e(t));
    const n = ns.current?.isOpen() ?? !1;
    n && Ci.add(e(t)), hu = Ci.has(e(t)), hu && !n && t.repeat && (t.preventDefault(), t.stopImmediatePropagation());
  }, !0), window.addEventListener("keyup", (t) => {
    Ci.delete(e(t)) && !ns.current?.isOpen() && t.preventDefault();
  }, !0);
}
function aP({ controller: e }) {
  const { status: t, phase: n, error: o, note: r } = g.useSyncExternalStore(Kn.subscribe, Kn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = kS(), [d, h] = g.useState(!1), [u, p] = g.useState("settings-agents");
  Ae();
  const m = g.useRef(null), v = g.useRef(null), w = g.useRef(null);
  function x(j = "settings-agents", C) {
    p(j), C && (m.current && (m.current.checked = C.follow), v.current && (v.current.value = C.language)), h(!0);
  }
  function y() {
    Kn.busy() || h(!1);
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
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.preferences") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: f("settings.openButton") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "settings-close", type: "submit", value: "cancel", variant: "subtle", disabled: a, title: f("common.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs(ze, { value: u, onChange: (j) => {
      a || p(j);
    }, variant: "separated", keepMounted: !0, keepMountedMode: "display-none", children: [
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-agents", className: "settings-section", value: "settings-agents", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-robot", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.collaboration") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-agents-heading", fw: 600, children: f("settings.aiAgents") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { id: "agents", type: "button", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-plugs-connected", "aria-hidden": "true" }), children: f("agents.dialogTitle") }),
          /* @__PURE__ */ l.jsx(Fn, { id: "setting-follow", ref: m, defaultChecked: !0, label: f("agents.followChanges") }),
          /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f("agents.followHint") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-document", className: "settings-section", value: "settings-document", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-file", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.project") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-document-heading", fw: 600, children: f("settings.projectActions") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { id: "rename-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-pencil-simple", "aria-hidden": "true" }), children: f("projects.renameButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "duplicate-project", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-copy", "aria-hidden": "true" }), children: f("projects.duplicateButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "reload", type: "button", variant: "default", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrows-clockwise", "aria-hidden": "true" }), children: f("projects.reloadButton") }),
          /* @__PURE__ */ l.jsx(te, { id: "delete-project", type: "button", color: "red", variant: "light", disabled: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" }), children: f("projects.deleteButton") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-fonts", className: "settings-section", value: "settings-fonts", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-text-aa", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.workspace") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-fonts-heading", fw: 600, children: f("toolbar.fontsButton") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(G, { className: "hint", size: "sm", c: "dimmed", children: f("fonts.settingsHint") }),
          /* @__PURE__ */ l.jsx(te, { id: "settings-fonts-open", type: "button", variant: "default", leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-arrow-square-out", "aria-hidden": "true" }), children: f("fonts.openTools") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-application", className: "settings-section", value: "settings-application", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-gear-six", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("settings.application") }),
            /* @__PURE__ */ l.jsx(G, { id: "settings-application-heading", fw: 600, children: f("settings.updatesControl") })
          ] })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx(Xo, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: f("settings.languageLabel") }), defaultValue: "en", data: [
            { value: "en", label: f("settings.languageEnglish") },
            { value: "fr", label: f("settings.languageFrench") },
            { value: "de", label: f("settings.languageGerman") }
          ] }),
          /* @__PURE__ */ l.jsx(
            bn.Wrapper,
            {
              id: "setting-appearance-wrapper",
              label: f("settings.appearance"),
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
                    { value: "system", label: f("settings.appearanceSystem") },
                    { value: "light", label: f("settings.appearanceLight") },
                    { value: "dark", label: f("settings.appearanceDark") }
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ l.jsxs(me, { id: "setting-program", gap: 2, children: [
            /* @__PURE__ */ l.jsxs(G, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.version", children: f("settings.version") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-version" })
            ] }),
            /* @__PURE__ */ l.jsxs(G, { size: "sm", children: [
              /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.executable", children: f("settings.executable") }),
              " ",
              /* @__PURE__ */ l.jsx("code", { id: "setting-executable", style: { wordBreak: "break-all" } })
            ] })
          ] }),
          /* @__PURE__ */ l.jsx(te, { id: "shutdown", type: "button", color: "red", variant: "light", hidden: !0, leftSection: /* @__PURE__ */ l.jsx("i", { className: "ph ph-power", "aria-hidden": "true" }), children: f("app.stop") })
        ] }) })
      ] }),
      /* @__PURE__ */ l.jsxs(ze.Item, { id: "settings-updates", className: "settings-section", value: "settings-updates", children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "sm", children: [
          /* @__PURE__ */ l.jsx("i", { className: "ph ph-download-simple", "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("updates.title") })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", "aria-busy": a, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "lg", children: [
            /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("updates.installed") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-installed", children: t?.current ?? "—" })
            ] }),
            /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("updates.available") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-available", children: t?.latest ?? f("updates.unknown") })
            ] }),
            /* @__PURE__ */ l.jsxs(me, { gap: 0, children: [
              /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("updates.installation") }),
              /* @__PURE__ */ l.jsx(G, { fw: 600, id: "update-owner", children: s ? f(`updates.owner.${s.owner}`) : f("updates.owner.hosted") })
            ] })
          ] }),
          s?.owner === "managed" && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.managed", { manager: s.manager ?? "" }) }),
          s?.owner === "repair" && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.repair") }),
          !s && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.unavailable") }),
          s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("updates.explain") }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
            /* @__PURE__ */ l.jsx(
              te,
              {
                id: "update-check-now",
                type: "button",
                variant: "default",
                disabled: !s || a,
                onClick: () => {
                  nP();
                },
                children: f("updates.checkNow")
              }
            ),
            s?.canInstall && t?.newer && /* @__PURE__ */ l.jsx(
              te,
              {
                id: "update-restart",
                type: "button",
                disabled: a,
                onClick: () => {
                  rP();
                },
                children: f("updates.install")
              }
            ),
            n === "downloading" && /* @__PURE__ */ l.jsx(
              te,
              {
                type: "button",
                variant: "subtle",
                id: "update-cancel",
                onClick: Kn.cancel,
                children: f("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !o && !r, children: [
            a && /* @__PURE__ */ l.jsx($g, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: o ? "alert" : "status", c: o ? "red" : void 0, children: a ? f(`updates.phase.${n}`) : o ? f(o) : r ? f(r) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            Fn,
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
function iP() {
  const e = sP("settings-dialog-mount");
  return Be("settings", e, /* @__PURE__ */ l.jsx(aP, { controller: ns })), {
    open: (t, n) => ns.current?.open(t, n),
    close: () => ns.current?.close(),
    isOpen: () => ns.current?.isOpen() ?? !1,
    ownedKey: () => hu
  };
}
const Zr = ["margins", "bleed"], xl = [
  "width",
  "height",
  ...Zr.flatMap((e) => Rn.map((t) => `${e}.${t}`))
], mu = () => ({ texts: {} }), Ab = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function ys(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, o] = t.split(".");
  return j0(e[n])[o];
}
function bs(e, t, n) {
  return e.texts[n]?.text ?? ys(t, n);
}
function Lb(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function nm(e, t, n, o, r) {
  const s = ys(t, n), a = { text: o, base: e.texts[n]?.base ?? s, ...r ? { bad: r } : {} };
  Lb(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function gu(e, t, n, o) {
  const r = t.background ?? null;
  Ab(o ? null : n, r) ? delete e.background : e.background = { color: n, transparent: o, base: e.background ? e.background.base : r };
}
function $b(e, t) {
  for (const n of xl) {
    const o = e.texts[n];
    o && Lb(o, ys(t, n)) && delete e.texts[n];
  }
  e.background && gu(e, t, e.background.color, e.background.transparent);
}
function kd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function jl(e) {
  return !!(e.texts.width || e.texts.height);
}
function lP(e, t, n) {
  const o = Rn.map((r) => `${n}.${r}`);
  return {
    changed: o.some((r) => e.texts[r]),
    allEmpty: o.every((r) => !e.texts[r]?.bad && bs(e, t, r).trim() === "")
  };
}
function cP(e, t, n) {
  const o = e.texts[n];
  if (n !== "width" && n !== "height" && !o?.bad && bs(e, t, n).trim() === "") {
    const a = lP(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!o) return null;
  const r = o.text.trim(), s = Number(r);
  return n === "width" || n === "height" ? o.bad || r === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : o.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function Ob(e, t) {
  return t.reduce((n, o) => {
    const { op: r, anchor: s, ...a } = Zf(o, n);
    return { ...n, ...a };
  }, e);
}
function dP(e, t) {
  const n = xl.filter((o) => {
    const r = e.texts[o];
    return r && r.base !== ys(t, o);
  });
  return e.background && !Ab(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ei(e, t, n) {
  const o = Rn.filter((r) => !e.texts[`${n}.${r}`]?.bad).map((r) => bs(e, t, `${n}.${r}`).trim());
  return o.every((r) => r === o[0]);
}
function Zf(e, t) {
  const n = (s) => {
    if (!Rn.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(Rn.map((c) => [c, bs(e, t, `${s}.${c}`)])), i = S0(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: o, height: r } = e.texts;
  return {
    op: "updateCanvas",
    ...o ? { width: Number(o.text) } : {},
    ...r ? { height: Number(r.text) } : {},
    ...jl(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function uP(e, t) {
  const n = Zf(e, t);
  if (!("margins" in n) && !jl(e)) return null;
  const o = "margins" in n ? n.margins : t.margins;
  if (!o) return null;
  const r = n.width ?? t.width, s = n.height ?? t.height, a = (o.left ?? 0) + (o.right ?? 0), i = (o.top ?? 0) + (o.bottom ?? 0);
  return a >= r ? { axis: "width", total: a, size: r } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function fP(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function pP(e, t) {
  const n = e ? structuredClone(e) : mu();
  return $b(n, t), n;
}
function om(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Sa = "assemblash-restart-v1";
function hP(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Sa, t), sessionStorage.getItem(Sa) !== t) throw new Error("could not save the view");
}
function mP() {
  const e = `${Sa}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Db() {
  try {
    sessionStorage.removeItem(Sa);
  } catch {
  }
}
async function gP() {
  try {
    const e = sessionStorage.getItem(Sa);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, o] = await Promise.all([ug(), sl()]);
    if (!Mb(t.identity, n, o)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let r = !1;
    for (const s of t.tabs) {
      s.canvas && !om(s.canvas) && (delete s.canvas, r = !0);
      const a = s.pageCanvases?.filter(([, i]) => om(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, r = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: r };
  } catch {
    return null;
  }
}
function vP(e, t) {
  const n = new Set(t), o = e.filter((a) => !n.has(a)), r = e.findIndex((a) => n.has(a)), s = r < 0 ? o.length : e.slice(0, r).filter((a) => !n.has(a)).length;
  return [...o.slice(0, s), ...t, ...o.slice(s)];
}
const ws = 64;
class yP {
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
    if (this.entries.length >= ws) throw new RangeError(`at most ${ws} tabs`);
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
    if (!(typeof s != "string" || s.length === 0 || o.includes(s)) && (o.push(s), o.length === ws))
      break;
  const r = e.active;
  return {
    projects: o,
    active: typeof r == "string" && o.includes(r) ? r : o[0] ?? null
  };
}
function bP(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((o) => !n || o.toLocaleLowerCase().includes(n));
}
function wP(e, t, n = ws) {
  if (e.length === 0) return { kind: "empty" };
  const o = e.filter((r) => !t.includes(r));
  return t.length + o.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: o, order: vP(t, e) };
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
function xP({ host: e, controller: t, boundary: n }) {
  const [o, r] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(f("projects.searchPlaceholder")), [h, u] = g.useState(!1), [p, m] = g.useState(-1), [v, w] = g.useState(t.pageSets), x = Ae(), y = g.useRef(null), S = g.useRef(!1), j = g.useRef(void 0), C = g.useRef(o);
  C.current = o, g.useEffect(() => (t.setProjects = (M) => {
    if (C.current = M, r(M), m(-1), !M.query) {
      const N = M.currentProject ? M.projects.find((P) => P.id === M.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (M.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
    }
  }, t.setCurrentProject = (M) => {
    const N = C.current, P = { ...N, currentProject: M };
    C.current = P, r(P);
    const D = M ? N.projects.find((H) => H.id === M) : void 0;
    d(D?.name ?? D?.id ?? (N.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, t.setPageSets = (M) => w(M), w(t.pageSets), t.focus = () => y.current?.focus(), t.setOpen = (M) => {
    u((N) => {
      const P = M ?? !N;
      return P && !N && (S.current = !0), P;
    }), M === !1 && m(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), g.useEffect(() => {
    e.openChanged?.(h), h && S.current && y.current?.focus(), S.current = !1;
  }, [h]), g.useEffect(() => {
    if (s) return;
    const M = o.currentProject ? o.projects.find((N) => N.id === o.currentProject) : void 0;
    d(M?.name ?? M?.id ?? (o.projects.length ? f("projects.searchPlaceholder") : f("projects.none")));
  }, [x]), g.useEffect(() => {
    const M = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (u(!1), m(-1));
    };
    return document.addEventListener("pointerdown", M), () => document.removeEventListener("pointerdown", M);
  }, [n]);
  function E(M) {
    u(M), M || m(-1);
  }
  function I(M) {
    const N = { ...C.current, currentProject: M.id };
    C.current = N, r(N), d(M.name ?? M.id), i.current = "", a(""), y.current && (y.current.value = ""), y.current?.blur(), E(!1), e.openProject(M.id);
  }
  function A(M) {
    i.current = M, a(M), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(M.trim()), 150);
  }
  function R(M) {
    i.current = "", a(""), y.current && (y.current.value = ""), y.current?.blur(), E(!1), e.openPageSet(M);
  }
  const $ = bP(v, s), T = o.projects.length + $.length, B = (M) => M < o.projects.length ? `project-option-${M}` : `page-set-option-${M - o.projects.length}`;
  function z(M) {
    if (h || E(!0), T === 0) return;
    const N = M > 0 ? 0 : T - 1, P = p < 0 ? N : Math.max(0, Math.min(T - 1, p + M));
    m(P), window.requestAnimationFrame(() => {
      document.getElementById(B(P))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), O = o.unreadable.filter((M) => !_ || M.id.toLocaleLowerCase().includes(_)), q = o.projects.length === 0 && $.length === 0 && O.length === 0 ? o.query ? f("projects.noMatching") : f("projects.none") : "", F = h && p >= 0 && p < T ? B(p) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      tt,
      {
        id: "project-search",
        "data-current-project": o.currentProject ?? "",
        ref: y,
        type: "search",
        autoComplete: "off",
        defaultValue: "",
        placeholder: c,
        "aria-label": f("projects.searchPlaceholder"),
        "aria-controls": "project-options",
        "aria-expanded": h,
        "aria-autocomplete": "list",
        "aria-activedescendant": F,
        role: "combobox",
        onChange: (M) => A(M.currentTarget.value),
        onFocus: () => E(!0),
        onKeyDown: (M) => {
          if (M.key === "ArrowDown" || M.key === "ArrowUp") {
            M.preventDefault(), z(M.key === "ArrowDown" ? 1 : -1);
            return;
          }
          if (M.key === "Escape") {
            E(!1);
            return;
          }
          if (M.key !== "Enter") return;
          const N = y.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const P = p >= o.projects.length ? $[p - o.projects.length] : void 0;
          if (P) {
            M.preventDefault(), R(P);
            return;
          }
          const D = o.projects[p], H = N.trim().toLocaleLowerCase(), V = o.projects.find(
            (W) => W.id.toLocaleLowerCase() === H || (W.name ?? W.id).toLocaleLowerCase() === H
          ) ?? D;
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
        "aria-label": f("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": h,
        onClick: () => {
          const M = !h;
          M && (S.current = !0), E(M);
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
        hidden: !h,
        children: [
          h && o.projects.map((M, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${N}`,
              className: `project-option${N === p ? " active" : ""}`,
              styles: Cd,
              type: "button",
              variant: "subtle",
              title: M.name ?? M.id,
              "data-project-id": M.id,
              role: "option",
              "aria-selected": M.id === o.currentProject,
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
          h && O.map((M) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: Cd,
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
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("projects.unreadable") })
              ]
            },
            `unreadable:${M.id}`
          )),
          h && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: f("pageSets.heading") }) : null,
          h && $.map((M, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${o.projects.length + N === p ? " active" : ""}`,
              styles: Cd,
              type: "button",
              variant: "subtle",
              title: f("pageSets.openLabel", { set: M }),
              "data-page-set": M,
              role: "option",
              "aria-selected": !1,
              onClick: () => R(M),
              children: [
                /* @__PURE__ */ l.jsxs("strong", { children: [
                  /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                  " ",
                  M
                ] }),
                /* @__PURE__ */ l.jsx("span", { className: "project-option-count", children: f("pageSets.option") })
              ]
            },
            `set:${M}`
          )),
          h && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function jP(e, t) {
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
      xP,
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
function SP(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function rm(e) {
  return e.kind ?? "text";
}
const kP = 384;
function CP({ host: e, projectController: t }) {
  const [n, o] = g.useState([]), [r, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [h, u] = g.useState([]), [p, m] = g.useState(!1), [v, w] = g.useState(!1);
  Ae();
  const [x, y] = g.useState(null), S = g.useRef([]), j = g.useRef(p);
  j.current = p;
  const C = g.useRef(null), E = g.useRef(null), I = g.useRef(null);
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
    A(), u([]);
    const D = P.previews;
    if (D && D.length === P.variants.length) {
      u(P.variants.map((L, V) => ({ variant: L, url: D[V] ?? "" })));
      return;
    }
    const H = await Promise.all(P.variants.map(async (L) => {
      const V = URL.createObjectURL(await il(al(N, L.name), L));
      return S.current.push(V), { variant: L, url: V };
    }));
    u(H);
  }
  async function B(N) {
    await e.guard(f("templates.downloadButton"), async (P) => {
      const D = URL.createObjectURL(await il(al(P, N.name), N)), H = document.createElement("a");
      H.href = D, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(D), 1e3);
    });
  }
  async function z(N, P) {
    await e.guard(N, async (D) => {
      const H = await C0(D, P, 1, kP);
      await T(D, H), e.say(Fe("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const P = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), A(), u([]), !P) {
      o([]), j.current = !1, m(!1);
      return;
    }
    const D = await k0(P), H = D.isTemplate ? D.slots : [];
    o(H), j.current = H.length > 0, m(H.length > 0);
    const L = /* @__PURE__ */ new Map();
    for (const V of H)
      rm(V) === "color" && L.set(V.name, "#000000");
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
    return N === null || N === e.project() ? !0 : (e.say(f("status.editNotSent"), "error"), !1);
  }
  async function q(N) {
    const P = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = E.current;
    E.current = null, !(!P || !O(D)) && await e.guard(f("templates.loadValues"), async (H) => {
      if (P.name.toLowerCase().endsWith(".csv")) {
        const W = await E0(H, await P.text());
        i(W), e.say(Fe("templates.loadedVariants", W.length, { file: P.name }));
        return;
      }
      const L = JSON.parse(await P.text());
      if (!Array.isArray(L)) throw new Error(f("templates.expectedArray"));
      const V = [];
      for (const W of L) {
        const Q = W;
        if (typeof Q.name != "string") throw new Error(f("templates.missingName"));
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
    E.current = null, !(!P || !D || !O(H)) && await e.guard(f("templates.importImage"), async (L) => {
      const V = await Zu(L, null, P);
      $(D, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(f("templates.importedImage", { file: P.name, slot: D }));
    });
  }
  const M = e.document()?.assets ?? [];
  return /* @__PURE__ */ l.jsxs(me, { component: "section", id: "templates", className: v ? "templates open" : "templates", hidden: !p, gap: "md", "aria-label": f("templates.drawerLabel"), children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("templates.workspace") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, children: f("templates.buildVariants") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "templates-close", type: "button", variant: "subtle", title: f("templates.close"), "aria-label": f("common.close"), children: "×" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))", gap: "var(--mantine-spacing-md)" }, children: [
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: f("templates.fillSlots") }),
        /* @__PURE__ */ l.jsx(me, { id: "slot-form", gap: "sm", children: n.map((N) => {
          const P = rm(N), D = r.get(N.name) ?? (P === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(me, { gap: 4, "data-slot": N.name, children: [
            P === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(ls, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: r.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: f(M.length ? "templates.leaveAsIs" : "templates.noImages") }, ...M.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                y(N.name), E.current = e.project(), C.current?.click();
              }, children: f("templates.importButton") })
            ] }) : P === "color" ? /* @__PURE__ */ l.jsx(tt, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(tt, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: C, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(f("templates.preview"), [{ name: "preview", values: R() }]);
          }, children: f("templates.preview") }),
          /* @__PURE__ */ l.jsx(tt, { id: "variant-name", label: f("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(f("templates.variantNameRequired"), "error");
              return;
            }
            i((P) => [...P, { name: N, values: R() }]), d(""), e.say(f("templates.addedToBatch", { name: N }));
          }, children: f("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: f("templates.batch") }),
        /* @__PURE__ */ l.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, P) => /* @__PURE__ */ l.jsx(Jt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([D, H]) => `${D}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((H, L) => L !== P)), children: f("templates.removeButton") })
        ] }) }, `${P}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: I, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          q(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => {
            E.current = e.project(), I.current?.click();
          }, children: f("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(te, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(f("templates.renderBatch"), a);
          }, children: a.length ? Fe("templates.renderVariants", a.length) : f("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(te, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: f("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: f("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: h.map(({ variant: N, url: P }) => /* @__PURE__ */ l.jsxs(Jt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: P, alt: f("templates.variantAlt", { name: N.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
          /* @__PURE__ */ l.jsxs(me, { component: "figcaption", gap: 4, mt: "sm", children: [
            /* @__PURE__ */ l.jsx(G, { component: "strong", children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", children: f("templates.bytesSize", { width: le(N.width), height: le(N.height), bytes: le(N.bytes) }) }),
            /* @__PURE__ */ l.jsx(G, { component: "code", size: "xs", title: N.hash, children: N.hash.replace(/^sha256:/, "").slice(0, 12) }),
            /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", size: "xs", onClick: () => {
              B(N);
            }, children: f("templates.downloadButton") })
          ] })
        ] }, `${N.name}-${N.hash}`)) })
      ] })
    ] })
  ] });
}
function EP(e) {
  const t = SP("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(CP, { host: e, projectController: n })), {
    projectChanged: async (o) => {
      await n.current?.projectChanged(o);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (o) => n.current?.setOpen(o),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
let zb = () => !1;
function NP(e) {
  zb = e;
}
function Fb() {
  return zb();
}
function sm(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Ed = "application/x-assemblash-tab";
function PP({ images: e, id: t, revision: n }) {
  const o = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && o.current)
      return e.watch(o.current, t, `${N0(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: o, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function TP({ host: e, bind: t }) {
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
  const d = n.some((v) => v.active), h = (v) => {
    const w = n[(v + n.length) % n.length];
    w && i.current?.querySelector(`[data-tab-id="${CSS.escape(w.id)}"]`)?.focus();
  }, u = (v, w, x) => {
    const y = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((y !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), y !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), a.current = x.id, e.move(x.id, w + y);
      return;
    }
    y !== 0 ? (v.preventDefault(), h(w + y)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), h(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
  }, p = (v, w) => {
    v.button === 1 && (v.preventDefault(), e.close(w));
  }, m = (v, w) => {
    const x = v.currentTarget.getBoundingClientRect();
    return v.clientX > x.left + x.width / 2 ? w + 1 : w;
  };
  return /* @__PURE__ */ l.jsx(
    "div",
    {
      ref: i,
      className: "project-tabs",
      role: "tablist",
      "aria-label": f("tabs.label"),
      title: f("tabs.reorderHint"),
      onDragLeave: (v) => {
        v.currentTarget.contains(v.relatedTarget) || s(null);
      },
      children: n.map((v, w) => {
        const x = v.group, y = !!x && !sm(n[w - 1], v), S = !!x && !sm(v, n[w + 1]), j = x ? f("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", C = [v.name, j, v.changed ? f("tabs.changed") : ""].filter(Boolean).join(" — ");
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
              E.dataTransfer.types.includes(Ed) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(m(E, w)));
            },
            onDrop: (E) => {
              const I = E.dataTransfer.getData(Ed);
              if (s(null), !I) return;
              E.preventDefault();
              const A = n.findIndex(($) => $.id === I);
              let R = m(E, w);
              A >= 0 && A < R && (R -= 1), e.move(I, R);
            },
            onDragEnd: () => s(null),
            children: [
              y && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: f("tabs.groupLabel", { set: x.set }), children: [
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
                  onAuxClick: (E) => p(E, v.id),
                  onMouseDown: (E) => {
                    E.button === 1 && E.preventDefault();
                  },
                  onKeyDown: (E) => u(E, w, v),
                  children: [
                    x && /* @__PURE__ */ l.jsx("span", { className: "project-tab-page", "data-tab-page": x.page, "aria-hidden": "true", children: x.page }),
                    /* @__PURE__ */ l.jsx(PP, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": f("tabs.changed") }) : null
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
                  "aria-label": f("tabs.close", { name: v.name }),
                  title: f("tabs.close", { name: v.name }),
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
function RP(e, t) {
  let n = [], o = null;
  const r = (s) => {
    o = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(TP, { host: e, bind: r })), {
    setTabs(s) {
      n = s, o?.(s);
    }
  };
}
const IP = 3;
class MP {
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
    if (!r.moved && Math.hypot(t - this.start.x, n - this.start.y) <= IP) return;
    const s = this.stage.page(r.axis);
    if (!s) return this.cancel();
    r.moved = !0, r.pointer = { x: t, y: n }, r.position = this.stage.overRuler(r.axis, t, n) ? null : P0(r.axis === "vertical" ? t : n, s.from, s.scale, s.size), o && (this.saidRemoval = r.position === null, this.stage.draw(r));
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
const am = 6, AP = 3, Qn = 1e-6, aa = { guide: 0, margin: 1, page: 2, layer: 3 };
function _b(e, t, n, o, r) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    r.push(Uf({ x: a.x + n, y: a.y + o, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && _b(s.children ?? [], t, n + a.x, o + a.y, r);
  }
  return r;
}
function im(e) {
  const t = [];
  for (const n of e.filter(({ at: o }) => Number.isFinite(o)).sort((o, r) => o.at - r.at || o.rank - r.rank)) {
    const o = t[t.length - 1];
    !o || n.at - o.at > Qn ? t.push(n) : n.rank < o.rank && (t[t.length - 1] = n);
  }
  return t;
}
function lm(e, t) {
  const n = t.map(({ start: a }) => a), o = t.map(({ start: a, size: i }) => a + i), r = (a) => ({ at: a, rank: aa.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: im([...e, ...n.map(r), ...o.map(r)]),
    centres: im([...e, ...t.map(({ start: a, size: i }) => r(a + i / 2))]),
    starts: s(n),
    ends: s(o)
  };
}
function Bb({ canvas: e, layers: t, moving: n, guides: o, margins: r, view: s }) {
  const { width: a, height: i } = e, c = (y) => [0, y / 2, y].map((S) => ({ at: S, rank: aa.page })), d = c(a), h = c(i);
  if (o)
    for (const y of _a(e))
      Ba(e, y) && (y.axis === "vertical" ? d : h).push({ at: y.position, rank: aa.guide });
  const u = r ? Xu(e) : null;
  if (u) {
    for (const y of [u.left, a - u.right]) d.push({ at: y, rank: aa.margin });
    for (const y of [u.top, i - u.bottom]) h.push({ at: y, rank: aa.margin });
  }
  const p = Math.max(0, s?.x ?? 0), m = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), w = Math.min(i, s ? s.y + s.height : i), x = _b(t, n, 0, 0, []).filter((y) => !s || y.x < m && y.x + y.width > p && y.y < w && y.y + y.height > v);
  return {
    x: lm(d, x.map((y) => ({ start: y.x, size: y.width }))),
    y: lm(h, x.map((y) => ({ start: y.y, size: y.height })))
  };
}
function Sl(e, t, n) {
  let o = 0, r = e.length;
  for (; o < r; ) {
    const s = o + r >> 1;
    n(e[s]) < t ? o = s + 1 : r = s;
  }
  return o;
}
const cm = (e) => e;
function Vb(e, t) {
  let n = null;
  for (const [o, { value: r, lines: s }] of e.entries()) {
    const a = Sl(s, r, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - r);
      c > t || (!n || c < n.distance - Qn || c <= n.distance + Qn && i.rank < n.rank) && (n = { edge: o, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function vu(e, t) {
  const n = e[Sl(e, t - Qn, (o) => o.at)];
  return n && n.at <= t + Qn ? n.at : void 0;
}
function LP(e, { axis: t, at: n }) {
  const { edges: o, centres: r } = t === "vertical" ? e.x : e.y;
  return vu(o, n) !== void 0 || vu(r, n) !== void 0;
}
function dm(e, t, n, o, r) {
  const s = [0, t / 2, t], a = [o.edges, o.centres, o.edges], i = Vb(s.map((u, p) => ({ value: e + u + n, lines: a[p] })), r);
  if (i) {
    const u = i.at - (e + s[i.edge]), p = s.flatMap((m, v) => vu(a[v], e + m + u) ?? []);
    return { delta: u, at: [...new Set(p)] };
  }
  const c = e + n, d = o.ends[Sl(o.ends, c + r + Qn, cm) - 1], h = o.starts[Sl(o.starts, c + t - r - Qn, cm)];
  if (d !== void 0 && h !== void 0 && h - d >= t) {
    const u = d + (h - d - t) / 2;
    if (Math.abs(u - c) <= r) return { delta: u - e, at: [d, h] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const yu = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function $P(e, t, n, o, r) {
  if (!o) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = dm(e.x, e.width, t, o.x, r), a = dm(e.y, e.height, n, o.y, r);
  return { dx: s.delta, dy: a.delta, marks: yu(s.at, a.at) };
}
function OP(e, t, n, o, { ratio: r, centre: s }, a, i) {
  const c = (p, m, v, w, x) => {
    if (v === 0 || m <= 0) return null;
    const y = v > 0 ? p + m : p, S = v > 0 ? p : p + m, j = Vb((s ? [y + w, S - w] : [y + w]).map((I) => ({ value: I, lines: x.edges })), i);
    if (!j) return null;
    const C = j.edge === 0 ? j.at - y : S - j.at, E = 1 + v * C * (s ? 2 : 1) / m;
    return E * m < Math.min(1, m) ? null : { delta: C, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (r && d.x && d.y && e.width > 0 && e.height > 0) {
    const p = s ? 2 : 1, m = 1 + d.x * n * p / e.width, v = 1 + d.y * o * p / e.height, w = Math.abs(m - 1) >= Math.abs(v - 1) ? m : v, x = (C, E, I) => C * (I - 1) * E / p, y = c(e.x, e.width, d.x, x(d.x, e.width, w), a.x), S = c(e.y, e.height, d.y, x(d.y, e.height, w), a.y), j = y && (!S || y.distance <= S.distance + Qn) ? y : S;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: yu(j === y ? [j.at] : [], j === y ? [] : [j.at])
    } : { dx: n, dy: o, marks: [] };
  }
  const h = c(e.x, e.width, d.x, n, a.x), u = c(e.y, e.height, d.y, o, a.y);
  return { dx: h?.delta ?? n, dy: u?.delta ?? o, marks: yu(h ? [h.at] : [], u ? [u.at] : []) };
}
function DP(e, t) {
  return t.filter(({ axis: n, at: o }) => {
    const [r, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(r - o) <= Qn || Math.abs(r + s - o) <= Qn;
  });
}
const bu = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function zP(e) {
  return e.map((t) => ({
    item: t,
    text: bu(t.label),
    extra: bu(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function um(e, t) {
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
function FP(e, t, n = 60) {
  const o = bu(t.trim()).split(/\s+/).filter(Boolean);
  if (!o.length) return e.slice(0, n).map((s) => s.item);
  const r = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of o)
      if (c += Math.min(um(a, d), 4 + um(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && r.push({ item: s, rank: c });
  }
  return r.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function _P(e) {
  return e === "canvas" ? f("shortcuts.canvasOnly") : e === "tabs" ? f("shortcuts.inTabs") : e === "tree" ? f("shortcuts.inTree") : e === "text" ? f("shortcuts.inText") : "";
}
function BP() {
  return /* @__PURE__ */ l.jsxs(me, { gap: "sm", id: "shortcut-list", children: [
    fg.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: o, scope: r }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        _P(r),
        " ",
        /* @__PURE__ */ l.jsx(ca, { size: "sm", children: Kp(o) })
      ] }, o)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: f("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(ca, { size: "sm", children: [
        Kp("Mod"),
        " + ",
        f("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function VP({ commands: e, choose: t }) {
  const [n, o] = g.useState(""), [r, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => zP(e), [e]), c = g.useMemo(() => FP(i, n), [i, n]);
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
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": f("commands.title"), children: c.map((d, h) => /* @__PURE__ */ l.jsxs(
      Zn,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": r === h,
        id: `command-option-${h}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => s(h),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(ca, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: f("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(ca, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("commands.choose") }),
      /* @__PURE__ */ l.jsx(ca, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("common.close") })
    ] })
  ] });
}
function HP(e) {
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
        title: f(r === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": f("common.close") },
        children: r === "shortcuts" ? /* @__PURE__ */ l.jsx(BP, {}) : r && /* @__PURE__ */ l.jsx(VP, { commands: r, choose: (i) => {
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
function ka(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function qP(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[Qu(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function WP({ layer: e, offset: t, source: n }) {
  const o = g.useRef(null), r = g.useRef(n);
  r.current = n;
  const s = n && T0(e) ? R0(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? Gp(s) : null);
  return g.useEffect(() => {
    if (!o.current || typeof IntersectionObserver > "u") return;
    const h = new IntersectionObserver((u) => i(u.some((p) => p.isIntersecting)));
    return h.observe(o.current), () => h.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const h = Gp(s);
    if (h) {
      d(h);
      return;
    }
    if (!a) return;
    const u = n.project;
    return I0(u, s, () => {
      const p = r.current;
      return p && p.project === u ? M0(e, p, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(re, { ref: o, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    Ho(qP(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Ni({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: f(t), "aria-label": f(t), children: Ho(e) });
}
function UP({ layer: e, finish: t }) {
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
      defaultValue: ka(e),
      classNames: { input: "layer-rename" },
      "aria-label": f("layers.renameHint"),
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
function KP({ layer: e, depth: t, parent: n, offset: o, inheritedGuard: r, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: h, expanded: u, hasChildren: p, toggleExpanded: m }) {
  const [v, w] = g.useState(!1), [x, y] = g.useState(!1), S = g.useRef(null);
  g.useEffect(() => () => {
    S.current && clearTimeout(S.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), C = !r && va(e), E = r || !!ll(e), I = !r && !e.protected && !e.readOnly, A = ($, T) => {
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
        p ? /* @__PURE__ */ l.jsx(
          Ln,
          {
            className: "layer-control layer-caret",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-layer-toggle": e.id,
            title: f(u ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-label": f(u ? "layers.collapseGroup" : "layers.expandGroup"),
            "aria-expanded": u,
            onClick: ($) => {
              $.stopPropagation(), m();
            },
            children: Ho(u ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(WP, { layer: e, offset: o, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(re, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(UP, { layer: e, finish: ($) => {
          h(), $ !== null && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ll(e) ?? f("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), C && d();
            },
            children: ka(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: I ? /* @__PURE__ */ l.jsx(
          Ln,
          {
            className: "layer-control layer-lock",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.locked ? "" : void 0,
            title: f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-label": f(e.locked ? "layers.unlock" : "layers.lock"),
            "aria-pressed": !!e.locked,
            onClick: ($) => {
              $.stopPropagation(), a.toggleLocked(e.id);
            },
            children: Ho(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Ni, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Ni, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Ni, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: C ? /* @__PURE__ */ l.jsx(
          Ln,
          {
            className: "layer-control layer-eye",
            size: "sm",
            variant: "subtle",
            color: "gray",
            "data-on": e.visible === !1 ? "" : void 0,
            title: f(e.visible === !1 ? "layers.show" : "layers.hide"),
            "aria-label": f(e.visible === !1 ? "layers.show" : "layers.hide"),
            onClick: ($) => {
              $.stopPropagation(), a.toggleVisibility(e.id);
            },
            children: Ho(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Ni, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function GP({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = g.useState(null), [r, s] = g.useState({}), a = e.document ? Ne(e.document) : [], i = g.useMemo(() => {
    const u = e.query.trim().toLowerCase(), p = (w) => ka(w).toLowerCase().includes(u) || w.type === "group" && (w.children ?? []).some(p), m = (w, x) => {
      const y = w.transform;
      return x && !y.rotation && !y.flipHorizontal && !y.flipVertical ? { x: x.x + y.x, y: x.y + y.y } : null;
    }, v = (w, x, y, S) => [...w].reverse().filter((j) => !u || p(j)).map((j) => ({
      value: j.id,
      label: ka(j),
      layer: j,
      parent: x,
      guarded: y,
      offset: S,
      ...j.type === "group" ? { children: v(j.children ?? [], j.id, y || !va(j), m(j, S)) } : {}
    }));
    return v(e.document ? Ne(e.document) : [], null, !1, { x: 0, y: 0 });
  }, [e.document, e.query]), c = g.useMemo(() => {
    const u = /* @__PURE__ */ new Map(), p = (m) => {
      for (const v of m)
        u.set(v.value, v), v.children && p(v.children);
    };
    return p(i), u;
  }, [i]), d = g.useMemo(() => Object.fromEntries([...c.keys()].map((u) => [u, r[u] ?? !0])), [c, r]);
  g.useEffect(() => {
    const u = {};
    for (let p = c.get(e.shown?.id ?? "")?.parent; p; p = c.get(p)?.parent) u[p] = !0;
    Object.keys(u).length && s((p) => ({ ...p, ...u }));
  }, [e.shown]);
  const h = Hy({
    multiple: !0,
    selectedState: [...e.selectedIds],
    expandedState: d,
    onExpandedStateChange: s,
    onSelectedStateChange(u) {
      if (u.length) {
        t.select(u[0], !1);
        for (const p of u.slice(1)) t.select(p, !0);
      }
    }
  });
  return i.length ? /* @__PURE__ */ l.jsx(
    Pc,
    {
      id: "layers",
      "aria-label": f("layers.tab"),
      data: i,
      tree: h,
      m: 0,
      p: 0,
      expandOnClick: !1,
      expandOnSpace: !1,
      selectOnClick: !1,
      allowRangeSelection: !1,
      onKeyDown: (u) => {
        const p = u.target;
        if (p.getAttribute("role") !== "treeitem" && !p.classList.contains("layer")) return;
        const m = c.get(p.dataset.value ?? "");
        if (m && (u.key === "F2" && (u.preventDefault(), u.stopPropagation(), !m.guarded && va(m.layer) && (t.renameStarts?.(m.value), o(m.value))), (u.key === "Enter" || u.key === " ") && (u.preventDefault(), u.stopPropagation(), t.select(m.value, u.shiftKey || u.ctrlKey || u.metaKey)), u.key === "F10" && u.shiftKey)) {
          u.preventDefault(), u.stopPropagation(), e.selectedIds.includes(m.value) || t.select(m.value, !1);
          const v = (p.classList.contains("layer") ? p : p.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(m.value, v.left + 24, v.top + 24);
        }
      },
      renderNode: ({ node: u, level: p, elementProps: m, expanded: v, hasChildren: w }) => {
        const { layer: x, parent: y, guarded: S, offset: j } = u;
        return /* @__PURE__ */ l.jsx(
          KP,
          {
            layer: x,
            depth: p - 1,
            parent: y,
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
            hasChildren: w,
            toggleExpanded: () => h.toggleExpanded(x.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(re, { component: "ul", id: "layers", role: "tree", "aria-label": f("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(re, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(re, { children: Ho(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function YP({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, o = t.find((i) => i.position === n), r = Go(), s = g.useMemo(() => yb(r), [r]), a = new Map(e.document ? De(Ne(e.document)).map(({ layer: i }) => [i.id, ka(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(re, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(re, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: f("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === o, h = i.recordedAt ? new Date(i.recordedAt) : null, u = Gf({ kind: i.kind, operation: i.operation?.op }), p = i.outcome, m = [.../* @__PURE__ */ new Set([...p?.created ?? [], ...p?.changed ?? [], ...p?.removed ?? []])], v = m.length === 1 ? a.get(m[0]) : null, w = v ? `${u} · ${v}` : u, x = i.actor.detail === "reference UI" ? null : i.actor.detail, y = [Yf(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        re,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(G, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: w, children: u }),
              v && /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", truncate: !0, title: v, children: v }),
              /* @__PURE__ */ l.jsxs(G, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: y, children: [
                y,
                h && Number.isFinite(h.getTime()) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ l.jsx(
                    "time",
                    {
                      title: s.full.format(h),
                      dateTime: h.toISOString(),
                      children: s.short.format(h)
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
function XP({ snapshot: e, commands: t }) {
  Ae();
  const [n, o] = g.useState(e.dock ?? "properties");
  g.useEffect(() => {
    e.dock && o(e.dock);
  }, [e.dock]);
  const r = e.document ? De(Ne(e.document)) : [], s = r.filter((u) => e.selectedIds.includes(u.layer.id)), a = s.length > 0 && s.every((u) => {
    if (!va(u.layer)) return !1;
    let p = u.parent;
    for (; p; ) {
      const m = r.find((v) => v.layer.id === p);
      if (!m || !va(m.layer)) return !1;
      p = m.parent;
    }
    return !0;
  }), i = g.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (i.current = { editable: a, canGroup: a && s.length > 1 });
  const { editable: c, canGroup: d } = i.current, h = (u) => {
    (u === "properties" || u === "layers" || u === "history" || u === "activity") && (o(u), t.showDock(u));
  };
  return /* @__PURE__ */ l.jsxs(
    Mt,
    {
      value: n,
      onChange: h,
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "structure-tabs",
      classNames: { root: "structure-tabs-root", list: "structure-tab-list", tab: "structure-tab", panel: "structure-tab-panel" },
      children: [
        /* @__PURE__ */ l.jsxs(Mt.List, { "aria-label": f("structure.tabsLabel"), children: [
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "properties-tab", value: "properties", children: f("properties.tab") }),
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "layers-tab", value: "layers", children: f("layers.tab") }),
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "history-tab", value: "history", children: f("history.tab") }),
          /* @__PURE__ */ l.jsx(Mt.Tab, { id: "activity-tab", value: "activity", "aria-controls": "activity-view", children: f("activity.tab") })
        ] }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "properties", id: "properties-panel", className: "dock-view", children: /* @__PURE__ */ l.jsx("div", { id: "advanced-inspector" }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "layers", id: "layers-view", className: "dock-view", children: /* @__PURE__ */ l.jsxs(me, { className: "layers-content", gap: "xs", children: [
          /* @__PURE__ */ l.jsx(
            tt,
            {
              id: "layer-search",
              value: e.query,
              disabled: fm(e.document),
              placeholder: f(fm(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": f("layers.searchPlaceholder"),
              onChange: (u) => t.setQuery(u.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(GP, { snapshot: e, commands: t }),
          /* @__PURE__ */ l.jsxs(
            je,
            {
              className: "structure-actions",
              gap: "xs",
              wrap: "nowrap",
              hidden: !c,
              onPointerDown: (u) => t.presses.down(u.nativeEvent),
              onKeyDown: (u) => t.presses.down(u.nativeEvent),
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
                    leftSection: Ho("ph-stack"),
                    "data-selection-action": "context.group",
                    onClick: (u) => t.presses.click(u.nativeEvent),
                    children: f("layers.groupButton")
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
                    leftSection: Ho("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (u) => t.presses.click(u.nativeEvent),
                    children: f("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(YP, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(bb, { scope: "project" }) })
      ]
    }
  );
}
function fm(e) {
  return !e || Ne(e).length === 0;
}
function JP(e, t, n) {
  let o = (a) => {
  };
  function r() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (o = (c) => i({ ...c }), () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(XP, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(r, {}));
  return { setSnapshot: (a) => o(a), destroy: s };
}
function Hb(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function ZP(e) {
  const t = /* @__PURE__ */ new Set(), n = (r) => {
    const s = Hb(r);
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
function QP(e, t) {
  const n = Hb(t);
  return n ? [n, ...e.filter((o) => o !== n)].slice(0, 8) : e;
}
let wu = [], kl = null, qb = null;
function Wb(e) {
  kl !== e && (kl = e, qb = null);
}
function eT({ choose: e }) {
  const t = qb ??= kl ? ZP(kl) : [];
  return /* @__PURE__ */ l.jsx(to.Autosize, { mah: 144, children: [["recent", wu], ["document", t]].map(([n, o]) => o.length > 0 && /* @__PURE__ */ l.jsxs(me, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": f(n === "recent" ? "paint.recent" : "paint.document"), children: o.map((r) => /* @__PURE__ */ l.jsx(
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
let Ub = null;
function pm(e) {
  Ub = e;
}
let Kb = null;
function hm(e) {
  Kb = e;
}
const ao = /* @__PURE__ */ new Map(), Gi = /* @__PURE__ */ new Set();
function tT() {
  ao.clear(), Gi.clear();
}
function nT(e, t) {
  try {
    return Gb(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function oT(e, t) {
  const n = ao.get(e);
  return n?.sent && (Qr(t) !== n.from || nT(n.json, t)) && ao.delete(e), ao.get(e) ?? null;
}
const mm = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function Qr(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Cl(e) {
  return Array.isArray(e) ? `[${e.map(Cl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Cl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function Gb(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (o) => {
      const r = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(o);
      return r ? `${r[1].toLowerCase()}${(r[2] ?? "ff").toLowerCase()}` : o;
    };
    return n(e) === n(t);
  }
  return Cl(e) === Cl(t);
}
function Yb({ id: e, label: t, value: n, className: o, compact: r = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const h = typeof n == "string" ? n : "#000000", [u] = g.useState(() => c ? null : oT(e, n)), [p, m] = g.useState(!u && !(Gi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, w] = g.useState(i ?? h), [x, y] = g.useState(u?.json ?? Qr(n)), [S, j] = g.useState(i !== void 0 || u !== null), [C, E] = g.useState(u && !u.sent && u.from !== Qr(n) ? f("paint.jsonOlder") : ""), [I, A] = g.useState(r && Kb === e), [R, $] = g.useState(!1), [T, B] = g.useState(Ub !== `${e}-solid`), z = g.useRef(!1), _ = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(p === "solid" && !mm.test(v.trim()) ? v : void 0);
  }, [p, v]);
  function O(N) {
    let P = N.trim();
    if (!mm.test(P)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(P) && (P = P.slice(0, 7)), E(""), z.current && (z.current = !1, wu = QP(wu, P), a(P));
  }
  function q() {
    let N;
    try {
      N = JSON.parse(x);
    } catch {
      E(f("paint.jsonSyntaxError"));
      return;
    }
    if (!N || typeof N != "object" || Array.isArray(N) || !("kind" in N)) {
      E(f("paint.jsonObjectError"));
      return;
    }
    E("");
    const P = N;
    j(!1);
    const D = ao.get(e);
    D && Object.assign(D, { sent: !0, from: Qr(n) }), a(P);
  }
  const F = /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": S || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Jo,
      {
        "aria-label": t,
        value: p,
        onChange: (N) => {
          N === "solid" && ao.delete(e), N === "json" ? Gi.add(e) : Gi.delete(e), m(N);
        },
        data: [
          { value: "solid", label: f("paint.solid") },
          { value: "json", label: f("paint.json") }
        ],
        disabled: s,
        size: "xs"
      }
    ),
    p === "solid" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "nowrap", gap: "xs", children: [
        /* @__PURE__ */ l.jsx(
          Ya,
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
              Fb() && (z.current = !0);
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
              Ln,
              {
                variant: "subtle",
                size: "sm",
                type: "button",
                disabled: s,
                "aria-expanded": R,
                "data-swatches-trigger": e,
                "aria-label": f("paint.swatches"),
                title: f("paint.swatches"),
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
      R && !s && /* @__PURE__ */ l.jsx(eT, { choose: (N) => {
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
            j(D), D && !c ? ao.set(e, { json: P, from: ao.get(e)?.from ?? Qr(n), sent: !1 }) : ao.delete(e);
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
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("paint.jsonHint") }),
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(te, { id: `${e}-apply-json`, type: "button", size: "xs", variant: "light", disabled: s, onClick: q, children: f("paint.applyJson") }),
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
  const M = typeof n == "string" ? { backgroundColor: n } : { background: "linear-gradient(135deg, var(--color-accent) 0 50%, var(--color-surface-subtle) 50% 100%)" };
  return /* @__PURE__ */ l.jsxs(
    dn,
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
        /* @__PURE__ */ l.jsx(dn.Target, { children: /* @__PURE__ */ l.jsx(
          Ln,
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
            "data-unapplied-paint": S || void 0,
            onClick: () => A((N) => !N),
            children: /* @__PURE__ */ l.jsx("span", { className: "paint-swatch", "aria-hidden": "true", style: M })
          }
        ) }),
        /* @__PURE__ */ l.jsx(dn.Dropdown, { className: "paint-popover", "data-paint-popover": e, children: F })
      ]
    }
  );
}
let rT = 0;
function Xb(e, t) {
  return Be(`paint-${++rT}`, e, /* @__PURE__ */ l.jsx(Yb, { ...t }));
}
let Jb = 0;
function Ic(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function Zb(e) {
  const t = e.runs.every(ju) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++Jb, raw: structuredClone(n), legacy: !t || !ju(n) })), error: "", pending: !1 };
}
function xu(e = "") {
  return { key: ++Jb, raw: { text: e } };
}
function Yi(e) {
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
  return !(n != null && !sT(n));
}
function sT(e) {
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
function aT(e, t, n) {
  const o = structuredClone(e);
  return n === void 0 ? delete o[t] : o[t] = structuredClone(n), o;
}
function es(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Nd(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function gm(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const o of e) {
    if (!es(o) || typeof o.offset != "number" || !Number.isFinite(o.offset)) continue;
    const r = o.offset;
    t.has(r) && n.add(r), t.set(r, o);
  }
  for (const o of n) t.delete(o);
  return t;
}
function iT(e, t) {
  if (!es(e) || !es(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", o = {
    ...Nd(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const r = gm(e.stops), s = gm(t.stops);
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
function lT(e) {
  if (!Su(e)) return null;
  const t = e.rows.map((o) => structuredClone(o.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Yi) && t.every(ju)) {
    const o = t.map((r) => r.text).join("");
    o !== e.capture.text && Object.assign(n, { text: o });
  }
  return n;
}
const Pd = /* @__PURE__ */ new Set();
function cT(e) {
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
  }, h = (y, S = !1) => requestAnimationFrame(() => {
    const j = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((E) => E.dataset.runsIdentity === o), C = document.activeElement;
    S && C && C !== document.body || j?.querySelector(y)?.focus();
  }), u = (y) => {
    e.drafts.set(o, y), d();
  }, p = () => {
    u(Zb(e.capture)), h("#runs-add");
  }, m = (y, S, j) => {
    if (!r || s) return;
    const C = r.rows[y];
    Yi(C) && (C.raw = aT(C.raw, S, j), r.error = "", u(r));
  };
  async function v() {
    if (!r || e.disabled || r.pending || r.reconcile || !Su(r)) return;
    r.pending = "apply", r.error = "", u(r);
    const y = await e.submit(r);
    r.pending = !1, y.status === "applied" ? e.drafts.delete(o) : (r.error = y.error, r.reconcile = y.status === "committed" || y.status === "unknown"), d(), h(y.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function w() {
    if (!r || r.pending) return;
    r.pending = "reload", u(r);
    const y = await e.reload();
    y ? (r.pending = !1, r.error = y, u(r), h("#runs-error", !0)) : h("textarea[data-run-text], #runs-add", !0);
  }
  function x(y, S, j, C, E) {
    const I = y[j], A = I != null, R = `run-${r.rows[S].key}-${j}`, $ = `${f("runs.row", { number: S + 1 })}: ${f(C)}`;
    return /* @__PURE__ */ l.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        ls,
        {
          "aria-label": `${$}: ${f("runs.mode")}`,
          label: f(C),
          size: "xs",
          value: A ? "value" : "inherit",
          data: [{ value: "inherit", label: f("runs.inherit") }, { value: "value", label: f("runs.override") }],
          disabled: s,
          onChange: (T) => m(S, j, T === "inherit" ? void 0 : E)
        }
      ),
      j === "fontFamily" ? /* @__PURE__ */ l.jsx(lN, { host: e.fonts, label: $, value: String(A ? I : E), disabled: s || !A, onCommit: (T) => m(S, j, T) }) : j === "fontStyle" ? /* @__PURE__ */ l.jsx(
        ls,
        {
          id: R,
          "aria-label": $,
          size: "xs",
          value: String(A ? I : E),
          disabled: s || !A,
          data: [{ value: "normal", label: f("runs.normal") }, { value: "italic", label: f("runs.italic") }],
          onChange: (T) => m(S, j, T)
        }
      ) : /* @__PURE__ */ l.jsx(
        tt,
        {
          id: R,
          "aria-label": $,
          size: "xs",
          type: "number",
          value: String(A ? I : E),
          disabled: s || !A,
          onChange: (T) => {
            const B = T.currentTarget.value;
            m(S, j, B === "" ? "" : Number(B));
          }
        }
      )
    ] }, j);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": o, onKeyDown: (y) => y.stopPropagation(), children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: f("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: f("runs.help") }),
    r ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      i && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: f("runs.conflict") }),
      /* @__PURE__ */ l.jsx(At, { "aria-label": f("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(At.Tbody, { children: r.rows.map((y, S) => /* @__PURE__ */ l.jsx(At.Tr, { "data-run-row": y.key, children: /* @__PURE__ */ l.jsx(At.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
        /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: 4, children: [
          /* @__PURE__ */ l.jsx(G, { size: "sm", fw: 600, children: f("runs.row", { number: S + 1 }) }),
          /* @__PURE__ */ l.jsxs(je, { gap: 4, wrap: "wrap", children: [
            [[-1, "runs.up"], [1, "runs.down"]].map(([j, C]) => /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                "aria-label": `${f(C)}: ${S + 1}`,
                "data-run-move": j,
                disabled: s || S + j < 0 || S + j >= r.rows.length,
                onClick: () => {
                  [r.rows[S], r.rows[S + j]] = [r.rows[S + j], r.rows[S]], u(r), h(`[data-run-row="${y.key}"] textarea`);
                },
                children: f(C)
              },
              j
            )),
            /* @__PURE__ */ l.jsx(
              te,
              {
                size: "compact-xs",
                variant: "subtle",
                color: "red",
                "aria-label": `${f("runs.delete")}: ${S + 1}`,
                "data-run-delete": !0,
                disabled: s,
                onClick: () => {
                  r.rows.splice(S, 1), u(r), h(r.rows.length ? `[data-run-row="${r.rows[Math.min(S, r.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: f("runs.delete")
              }
            )
          ] })
        ] }),
        Yi(y) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            br,
            {
              "data-run-text": !0,
              "aria-label": `${f("runs.text")}: ${S + 1}`,
              label: f("runs.text"),
              value: y.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (j) => m(S, "text", j.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(po, { cols: 2, spacing: "xs", children: [
            x(y.raw, S, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            x(y.raw, S, "fontSize", "properties.fontSize", e.layer.fontSize),
            x(y.raw, S, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            x(y.raw, S, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            x(y.raw, S, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            ls,
            {
              size: "xs",
              label: f("properties.colour"),
              "aria-label": `${f("runs.fillMode")}: ${S + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(y.raw, "color") ? y.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: f("runs.inherit") }, { value: "none", label: f("runs.noFill") }, { value: "value", label: f("runs.override") }],
              onChange: (j) => m(S, "color", j === "inherit" ? void 0 : j === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(y.raw, "color") && y.raw.color !== null && /* @__PURE__ */ l.jsx(
            Yb,
            {
              id: `run-${y.key}-paint`,
              label: `${f("properties.colour")}: ${S + 1}`,
              value: y.raw.color,
              disabled: s,
              onCommit: (j) => m(S, "color", iT(r.rows[S].raw.color, j))
            },
            `${y.key}-${typeof y.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: f("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(br, { "aria-label": `${f("runs.raw")}: ${S + 1}`, value: JSON.stringify(y.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, y.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const y = xu(r.rows.length === 0 && r.capture.runs.length === 0 ? r.capture.text : "");
          r.rows.push(y), u(r), h(`[data-run-row="${y.key}"] textarea`);
        }, children: f("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !r.rows.length, onClick: () => {
          r.rows = [], u(r), h("#runs-add");
        }, children: f("runs.clear") }),
        r.rows.some((y) => !Yi(y)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const y = xu(r.capture.text);
          r.rows = [y], u(r), h(`[data-run-row="${y.key}"] textarea`);
        }, children: f("runs.replace") })
      ] }),
      r.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: r.error }),
      (r.error || i) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", ...c("reload", !1), onClick: () => {
        w();
      }, children: f("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", ...c("apply", e.disabled || !!r.reconcile || !Su(r)), onClick: () => {
          v();
        }, children: f("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: !!r.pending, onClick: () => {
          e.drafts.delete(o), d(), h("#runs-edit");
        }, children: f("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: p, children: f("runs.edit") })
  ] }) });
}
let dT = 0;
function uT(e, t) {
  return Be(`text-runs-${++dT}`, e, /* @__PURE__ */ l.jsx(cT, { ...t }));
}
function fT({ assets: e, value: t, disabled: n = !1, onChange: o, onUpload: r }) {
  Ae();
  const [s, a] = g.useState(null), [i, c] = g.useState(t);
  g.useEffect(() => c(t), [t]);
  const d = e.filter((u) => u.mediaType.startsWith("image/")), h = [
    { value: "", label: f("canvas.backgroundImageNone") },
    ...d.map((u) => ({
      value: u.id,
      label: `${u.path.split("/").at(-1) ?? u.path} (${u.mediaType})`
    }))
  ];
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "canvas-image-input", children: [
    /* @__PURE__ */ l.jsx(
      Xo,
      {
        id: "canvas-background-image",
        label: f("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: h,
        disabled: n,
        onChange: (u) => {
          const p = u.currentTarget.value, m = p ? { asset: p, fit: i?.fit ?? "fill" } : null;
          c(m), o(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Xo,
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
        onChange: (u) => {
          if (!i) return;
          const p = { ...i, fit: u.currentTarget.value };
          c(p), o(p);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        hc,
        {
          id: "canvas-background-upload",
          label: f("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (u) => {
            a(u), u && r(u);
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
          children: f("canvas.removeBackgroundImage")
        }
      ) : null
    ] })
  ] });
}
let pT = 0;
function hT(e, t) {
  return Be(
    `canvas-image-${++pT}`,
    e,
    /* @__PURE__ */ l.jsx(fT, { ...t })
  );
}
const mT = [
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
function gT({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    an.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (o) => n(o),
      children: /* @__PURE__ */ l.jsx(po, { cols: 3, className: "canvas-size-anchor-grid", children: mT.map((o) => /* @__PURE__ */ l.jsx(
        an,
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
function vT(e, t, n, o) {
  let r = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, h] = g.useState(n);
    return g.useEffect(() => (r = (u, p) => {
      c(u), h(p);
    }, () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(gT, { value: i, disabled: d, onChange: o });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => r(i, c), destroy: a };
}
function yT(e, t, n, o) {
  const r = o.altKey ? 0.1 : o.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * r;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function bT(e, t, n, o, r) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (p) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !p || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : r(n.value));
  }, h = () => d(!1), u = (p) => {
    if (p.pointerId !== e.pointerId) return;
    const m = p.clientX - e.clientX;
    n.value = Math.abs(m) < 3 ? s : String(yT(a, m, o, p));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", u, c), t.addEventListener("pointerup", (p) => {
    p.pointerId === e.pointerId && (u(p), d(!0));
  }, c), t.addEventListener("lostpointercapture", h, c), t.addEventListener("pointercancel", h, c), window.addEventListener("blur", h, c), window.addEventListener("keydown", (p) => {
    p.key === "Escape" && (p.preventDefault(), p.stopImmediatePropagation(), h());
  }, { ...c, capture: !0 }), h;
}
const cs = (e) => typeof e == "function" ? e() : e, vm = "form, .slot-row";
function wT(e) {
  Ae();
  const t = cs(e.label), n = e.title === void 0 ? void 0 : cs(e.title), o = g.useRef(!1), r = () => {
    Fb() && (o.current = !0);
  }, s = g.useRef(null), a = g.useRef(null);
  g.useEffect(() => () => a.current?.(), []);
  const i = g.useRef(e.value), c = (m) => {
    o.current = !1, i.current = m, e.onCommit(m);
  }, d = (m) => {
    if (o.current) {
      if (e.type !== "number" || m.value !== "" || m.closest(vm)) return c(m.value);
      o.current = !1, m.value = i.current;
    }
  }, h = (m) => {
    m.key !== "Escape" || !o.current || m.nativeEvent.isComposing || m.currentTarget.closest(vm) || (o.current = !1, m.currentTarget.value = i.current);
  }, u = (m) => {
    o.current = !0, m.nativeEvent.type === "change" && d(m.currentTarget);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Xo,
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
        data: e.options.map((m) => ({ value: m.value, label: cs(m.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (m) => c(m.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      br,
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
        onChange: u,
        onBlur: (m) => d(m.currentTarget),
        onKeyDown: (m) => {
          h(m), !(m.key !== "Enter" || !(m.ctrlKey || m.metaKey)) && (m.preventDefault(), d(m.currentTarget));
        }
      }
    );
  const p = e.scrub && !e.disabled ? /* @__PURE__ */ l.jsx(
    "span",
    {
      className: "scrub-label",
      "data-scrub": e.id,
      title: f("properties.scrub"),
      onPointerDown: (m) => {
        !s.current || !e.scrub || (a.current?.(), a.current = bT(m.nativeEvent, m.currentTarget, s.current, e.scrub, c));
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
      label: p,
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
      onChange: u,
      onBlur: (m) => d(m.currentTarget),
      onKeyDown: (m) => {
        h(m), m.key === "Enter" && (m.preventDefault(), d(m.currentTarget));
      }
    }
  );
}
function xT(e) {
  Ae();
  const t = cs(e.label), n = e.title === void 0 ? void 0 : cs(e.title), o = /* @__PURE__ */ l.jsx(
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
function jT(e) {
  Ae();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    Fn,
    {
      id: e.id,
      label: cs(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (o) => {
        n(o.currentTarget.checked), e.onChange(o.currentTarget.checked);
      }
    }
  );
}
function pa(e, t) {
  return Be(`inspector-checkbox-${++ep}`, e, /* @__PURE__ */ l.jsx(jT, { ...t }));
}
function Zt(e, t) {
  return Be(`inspector-field-${++ep}`, e, /* @__PURE__ */ l.jsx(wT, { ...t }));
}
function St(e, t) {
  return Be(`inspector-button-${++ep}`, e, /* @__PURE__ */ l.jsx(xT, { ...t }));
}
const ym = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function bm({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? ym[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? ym.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function ST(e) {
  Ae();
  const [t, n] = g.useState(!1), o = f(e.kind === "blend" ? "blend.preview" : "effects.preview");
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
        /* @__PURE__ */ l.jsx(dn.Dropdown, { "aria-label": o, children: /* @__PURE__ */ l.jsxs(to.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: f("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(po, { cols: 3, spacing: 4, children: (e.kind === "blend" ? pg : da).map((r) => {
            const s = e.kind === "blend" ? f(`blend.${r}`) : f(`effects.${r}`);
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(bm, { blend: r }) : /* @__PURE__ */ l.jsx(bm, { effect: r }),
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
let kT = 0;
function Qb(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++kT}`, n, /* @__PURE__ */ l.jsx(ST, { ...t }));
}
function CT({ state: e, onClose: t }) {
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
          children: f(o.key)
        },
        `${o.key}-${r}`
      )) })
    }
  );
}
function ET(e) {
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
    }), []), /* @__PURE__ */ l.jsx(CT, { state: a, onClose: () => o({ ...n, open: !1 }) });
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
const Oo = 200, ew = "assemblash-home-v1";
function NT() {
  try {
    const e = JSON.parse(localStorage.getItem(ew) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function tp(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class PT {
  state = {
    visible: !1,
    ...NT(),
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
        localStorage.setItem(ew, JSON.stringify({ sort: n, templatesOnly: o }));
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
      const h = tp(d), u = d.projects.length > i;
      if (h === this.key && u === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = h;
      const p = d.projects.length > 0 ? d.projects.some((m) => Bd(m) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, i), unreadable: d.unreadable },
        more: u,
        legacy: p,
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
class tw {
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
        const o = cl(t.source, n.signal).then((r) => {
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
function TT(e) {
  return e ? e.consent === null ? f("home.ask") : e.consent === "off" ? f("home.off") : e.latest ? e.newer ? f("home.newer", { version: e.latest }) : f("home.current") : f("home.unchecked") : f("home.unavailable");
}
function RT({ host: e, first: t }) {
  Ae();
  const { agents: n, update: o, fontCount: r, defaultPack: s } = A0(), a = (i) => i === null ? f("home.unavailable") : le(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: f("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("robot"),
          f("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("text-aa"),
          f("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(r) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          ct("arrows-clockwise"),
          f("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: TT(o) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: f("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: ct("copy"), onClick: e.copyConfig, children: f("home.copy") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-connect", type: "button", variant: "subtle", color: "gray", onClick: e.agents, children: f("home.connect") })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-font-actions", children: [
      r === 0 && s && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("p", { children: f("fonts.noneInstalled") }),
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
            children: s.installing ? f("fonts.installingDefault") : f("fonts.installDefaultPack")
          }
        ),
        /* @__PURE__ */ l.jsx("small", { className: s.error ? "home-error" : "", children: s.description })
      ] }),
      /* @__PURE__ */ l.jsx(te, { id: "home-manage-fonts", type: "button", color: "gray", variant: "subtle", onClick: e.fonts, children: f("home.manageFonts") })
    ] })
  ] });
}
function IT({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: f("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: vN.map(({ id: t, preset: n, label: o }) => /* @__PURE__ */ l.jsxs(
      Zn,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : ct("sliders-horizontal") }),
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
const MT = g.memo(function({ project: t, host: n, thumbnails: o, date: r, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: h, version: u, documentId: p } = t, m = t.name || a, v = h == null ? null : new Date(h), w = s && m !== a ? `${m} (${a})` : m, x = g.useRef(null), [y, S] = g.useState(!1), [j, C] = g.useState(!1);
  g.useEffect(() => {
    y && C(!0);
  }, [y]);
  const [E, I] = g.useState(!1), A = f("home.actions", { name: w }), R = Bd(t);
  g.useLayoutEffect(() => {
    if (x.current && R) return o.watch(x.current, a, R);
  }, [o, R, a, p, u, h, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), T = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    Ln,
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
      onPointerEnter: (O) => I(O.pointerType === "mouse"),
      onPointerLeave: () => I(!1),
      children: [
        /* @__PURE__ */ l.jsxs(Zn, { type: "button", className: "home-open", title: w, "aria-label": f("home.open", { name: w }), onClick: B, children: [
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
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(Ln.Group, { "aria-label": A, children: [
          ["open", "folder-open", f("projects.openLabel"), B],
          ["duplicate", "copy", f("home.duplicate"), $],
          ["export", "export", f("export.openButton"), T],
          ["delete", "trash", f("common.delete"), z]
        ].map(([O, q, F, M]) => /* @__PURE__ */ l.jsx(
          Ln,
          {
            "data-home-quick": O,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: M,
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
            children: f("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: y ? /* @__PURE__ */ l.jsxs(oo, { position: "bottom-end", shadow: "md", opened: j, onChange: C, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(oo.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(oo.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(oo.Item, { "data-home-action": "open", leftSection: ct("folder-open"), onClick: B, children: f("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(oo.Item, { "data-home-action": "duplicate", leftSection: ct("copy"), onClick: $, children: f("home.duplicate") }),
            /* @__PURE__ */ l.jsx(oo.Item, { "data-home-action": "rename", leftSection: ct("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: f("projects.rename") }),
            /* @__PURE__ */ l.jsx(oo.Item, { "data-home-action": "export", leftSection: ct("export"), onClick: T, children: f("export.openButton") }),
            /* @__PURE__ */ l.jsx(oo.Divider, {}),
            /* @__PURE__ */ l.jsx(oo.Item, { "data-home-action": "delete", leftSection: ct("trash"), color: "red", onClick: z, children: f("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function AT({ model: e, host: t, thumbnails: n, root: o }) {
  Ae();
  const r = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: h, loading: u, error: p, legacy: m } = r, v = g.useRef(!0), w = Go(), x = g.useMemo(() => new Intl.DateTimeFormat(
    w === "pseudo" ? "en" : w,
    { dateStyle: "medium", timeStyle: "short" }
  ), [w]), y = g.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const R = A.name || A.id;
      E.has(R) && I.add(R), E.add(R);
    }
    return I;
  }, [d]);
  if (g.useLayoutEffect(() => {
    if (!s) return;
    v.current || (o.scrollTop = e.scrollTop), v.current = !1;
    const E = () => {
      e.scrollTop = o.scrollTop;
    };
    return o.addEventListener("scroll", E), () => o.removeEventListener("scroll", E);
  }, [s, e, o, a, i, c]), !s) return null;
  const S = !!a.trim() || c, j = d !== null && !d.projects.length && !d.unreadable.length && !p && (S || !u), C = j && !S;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": C || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: C ? f("home.welcome") : f("home.title") }),
        C && /* @__PURE__ */ l.jsx("p", { children: f("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx(kN, {}),
        /* @__PURE__ */ l.jsx(
          te,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: ct("plus"),
            onClick: () => t.create(null),
            children: f("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(IT, { host: t }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-columns", children: [
      /* @__PURE__ */ l.jsxs("section", { className: "home-gallery", "aria-labelledby": "home-projects-title", "aria-busy": u, children: [
        /* @__PURE__ */ l.jsxs("div", { className: "home-toolbar", children: [
          /* @__PURE__ */ l.jsx("h2", { id: "home-projects-title", children: f("home.projects") }),
          /* @__PURE__ */ l.jsx(
            tt,
            {
              id: "home-search",
              type: "search",
              autoComplete: "off",
              leftSection: ct("magnifying-glass"),
              placeholder: f("home.search"),
              "aria-label": f("home.search"),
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
                children: f("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Xo,
              {
                id: "home-sort",
                "aria-label": f("home.sort"),
                value: i,
                data: [{ value: "modified", label: f("home.modified") }, { value: "name", label: f("home.name") }],
                onChange: (E) => e.setQuery({ sort: E.currentTarget.value === "name" ? "name" : "modified" })
              }
            )
          ] })
        ] }),
        u && !j && /* @__PURE__ */ l.jsx("p", { className: "home-loading", role: "status", children: f("home.loading") }),
        p && /* @__PURE__ */ l.jsxs("div", { role: "alert", className: "home-message home-error", children: [
          /* @__PURE__ */ l.jsx("p", { children: f("home.failed", { reason: p }) }),
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: () => {
            e.refresh();
          }, children: f("home.retry") })
        ] }),
        j && /* @__PURE__ */ l.jsxs("div", { className: "home-message", children: [
          ct(S ? "magnifying-glass" : "folder-open"),
          /* @__PURE__ */ l.jsx("p", { children: S ? f("home.noResults") : f("home.empty") }),
          S && /* @__PURE__ */ l.jsx(
            te,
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
          d?.unreadable.map(({ id: E, reason: I }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            ct("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: E }),
            /* @__PURE__ */ l.jsx("span", { children: f("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: I })
          ] }, E)),
          d?.projects.map((E) => /* @__PURE__ */ l.jsx(
            MT,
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
        h && /* @__PURE__ */ l.jsx(
          te,
          {
            type: "button",
            id: "home-more",
            variant: "default",
            disabled: u,
            onClick: () => e.showMore(),
            children: f("home.more")
          }
        )
      ] }),
      /* @__PURE__ */ l.jsx(RT, { host: t, first: C })
    ] })
  ] });
}
function LT(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(AT, { ...e }));
}
function wm(e, t, n) {
  let o = -1, r = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (o < 0 && (o = s.index), r = s.index);
  }
  return o < 0 ? null : { first: o, last: r };
}
function $T(e, t) {
  if (!e.length) return null;
  const n = t.y, o = t.y + t.height, r = wm(e, n, o), s = (u) => {
    const p = e[u];
    return p.x >= t.x + t.width || p.x + p.width <= t.x;
  };
  let a = r;
  if (r) {
    let { first: u, last: p } = r;
    for (; u <= p && s(u); ) u += 1;
    for (; p > u && s(p); ) p -= 1;
    a = u <= p ? { first: u, last: p } : null;
  }
  const i = e.length - 1, c = e.findIndex((u) => u.y >= o), d = r ? { first: Math.max(0, r.first - 1), last: Math.min(i, r.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, h = wm(e, n - t.height, o + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, h.first), last: Math.max(d.last, h.last) }
  };
}
function nw(e, t, n) {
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
function OT(e) {
  const { view: t, window: n, density: o } = e, r = e.zoom * o, s = t.y + t.height / 2, a = ({ slot: h }) => Math.max(0, h.y - s, s - h.y - h.height), i = (h, u) => u !== null && h.index >= u.first && h.index <= u.last, c = [...e.pages].sort((h, u) => a(h) - a(u) || h.slot.index - u.slot.index), d = [[], [], [], []];
  for (const h of c) {
    const { slot: u, shown: p } = h, m = i(u, n.visible);
    if (!m && !i(u, n.near)) continue;
    const v = rb(h, r), w = { pageId: h.pageId, scale: v, region: null, idle: !m && !e.moving }, x = p.current && p.scale !== null;
    if (e.moving) {
      p.scale === null && d[m ? 0 : 3].push(w);
      continue;
    }
    if (!m) {
      (!x || p.scale !== v) && d[3].push(w);
      continue;
    }
    if (x || d[0].push(w), e.regions && sb(v, r)) {
      const y = nw(h, u, t), S = y && ib(h, y, r, Math.round(e.margin * o));
      y && S && !p.sharp(S, y) && d[1].push({ pageId: h.pageId, scale: S.scale, region: S, idle: !1 });
    }
    x && p.scale !== v && d[p.scale < v ? 1 : 2].push(w);
  }
  return d.flat();
}
const DT = 2;
class zT {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= DT) break;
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
const Ca = [500, 1e3, 2e3, 4e3, 8e3], FT = 100;
class _T {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, o, r) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: o + (Ca[s - 1] ?? 0), final: r });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= FT) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Ca.length ? null : n.at : 0;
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
const BT = 64 * 1024 * 1024;
class VT {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? BT, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const HT = 132, qT = 96;
function Pi(e, t, n, o) {
  const r = document.createElement("button");
  r.type = "button", r.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), r.append(s), o && r.append(o), r.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), r;
}
function Qs(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Ti(e, t, n, o, r) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, o !== void 0 && (e.style.width = `${o}px`), r !== void 0 && (e.style.height = `${r}px`);
}
class In {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new zT({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Pi("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new VT();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new _T();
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
    Qs(this.add, this.host.text("addTitle", 0));
    const r = this.host.text("add", 0);
    this.add.lastChild.textContent !== r && (this.add.lastChild.textContent = r);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Ti(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, o, r) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = In.key(t, i.pageId);
      if (s.add(c), i.pageId === o && i.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, i) !== d && this.retries.forget((h) => h === c);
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
    const r = $T(o, t.rect);
    if (!r) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const c of o) {
      const d = this.mounted.get(c.pageId);
      (c.index >= r.mounted.first && c.index <= r.mounted.last || d && s !== null && this.nodes(d).some((u) => u.contains(s))) && a.add(c.pageId);
    }
    let i = this.add.parentElement !== this.root;
    for (const c of [...this.mounted.values()])
      a.has(c.pageId) || this.unmount(c);
    for (const c of o)
      !a.has(c.pageId) || this.mounted.has(c.pageId) || (this.mount(c, n), i = !0);
    for (const c of this.mounted.values()) {
      const d = r.visible !== null && c.slot.index >= r.visible.first && c.slot.index <= r.visible.last;
      d && !c.inView && this.retries.seen(In.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, r);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, o) {
    const r = In.key(t, n), s = this.store.best(r, o), a = this.store.content(r);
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
    return t.name === null || t.slot.width >= HT;
  }
  mount(t, n) {
    const { pageId: o } = t, r = () => this.mounted.get(o)?.slot.index ?? t.index, s = n.stack.slots.length, a = o === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Pi("page-duplicate", "ph-copy", () => this.host.duplicate(o)), h = Pi("page-add-after", "ph-plus", () => this.host.addAt(r() + 1));
    c.append(d, h);
    const u = t.index < s - 1 ? Pi("page-insert", "ph-plus", () => this.host.addAt(r() + 1)) : null;
    let p = null;
    a || (p = document.createElement("button"), p.type = "button", p.className = "page-ghost", p.dataset.pageId = o, p.addEventListener("click", (v) => {
      v.stopPropagation(), this.host.show(o);
    }));
    const m = { pageId: o, name: i, actions: c, duplicate: d, addAfter: h, insert: u, ghost: p, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(o, m), this.position(m, t);
  }
  position(t, n) {
    const o = this.layoutNow, r = n.y - 34 - (n.pageId === o.active ? o.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), Ti(t.name, n.x, r);
    }
    this.hasActions(t) || t.actions.remove(), Qs(t.duplicate, this.host.text("duplicate", s)), Qs(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${r}px`, t.actions.style.right = `${o.width - n.x - n.width}px`, t.insert && (Qs(t.insert, this.host.text("insert", s)), Ti(t.insert, o.width / 2 - 12, n.y + n.height + 8)), t.ghost && (Qs(t.ghost, this.host.text("show", s)), Ti(t.ghost, n.x, n.y, n.width, n.height));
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
    const { project: r } = t, s = [], a = new Map(t.pages.map((h) => [h.pageId, h]));
    for (const h of this.mounted.values()) {
      const u = a.get(h.pageId);
      if (!h.ghost || !u) continue;
      const p = In.key(r, h.pageId);
      this.showStored(h, p, n);
      const m = this.store.content(p), v = (w) => w !== null && w.content === m;
      s.push({
        pageId: h.pageId,
        width: u.width,
        height: u.height,
        slot: h.slot,
        shown: {
          scale: h.base?.scale ?? null,
          current: v(h.base),
          sharp: (w, x) => v(h.region) && Math.abs(h.region.scale - w.scale) <= w.scale * 1e-9 && lb(h.region.region, x, u, 0.5 / w.scale)
        }
      }), h.region && !n.moving && !nw(u, h.slot, n.rect) && this.dropRegion(h);
    }
    const i = OT({
      pages: s,
      window: o,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: qT
    }), c = [], d = Date.now();
    for (const h of i) {
      const u = a.get(h.pageId), p = In.key(r, h.pageId), m = this.store.content(p);
      if (m === null) continue;
      const { region: v, scale: w } = h, x = [p, m, w, ...v ? [v.x, v.y, v.w, v.h] : []].join(`
`), y = this.retries.next(x);
      if (y !== null) {
        if (y > d) {
          this.lookAgain(y);
          continue;
        }
        c.push({
          key: x,
          idle: h.idle,
          run: async (S) => {
            let j;
            try {
              j = await this.host.fetch(r, u, w, v, S);
            } catch (E) {
              if (S.aborted) return;
              const I = this.retries.failed(x, p, Date.now(), this.host.refused(E));
              I !== null && this.lookAgain(I);
              return;
            }
            if (S.aborted) return;
            const C = this.store.answered(p, m, j.revision);
            j.revision !== null && C !== null && C !== this.store.content(p) && this.host.outdated(r), C !== null && (v ? await this.showRegion(h.pageId, p, C, v, j.blob, S) : this.store.put(p, C, w, j.blob) !== null && this.arrived(h.pageId, p));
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
    o?.ghost && this.viewNow && this.layoutNow && n === In.key(this.layoutNow.project, t) && this.showStored(o, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, o) {
    if (!this.layoutNow.pages.find((u) => u.pageId === t.pageId) || !t.ghost) return;
    const s = o.zoom * o.density, a = this.store.best(n, Math.min(1, s));
    if (!a) return;
    const i = t.base;
    if (i && (i.content === a.content ? i.scale === a.scale : this.store.rank(n, i.content) > this.store.rank(n, a.content)) || i && i.content === a.content && o.moving && i.scale > a.scale || t.loading === a.url) return;
    t.loading = a.url;
    const c = a.image ?? document.createElement("img");
    a.image || (c.alt = "", c.draggable = !1, c.decoding = "async", c.src = a.url, a.image = c);
    const d = { image: c, content: a.content, scale: a.scale }, h = () => {
      t.loading = null, t.base?.image.remove(), t.base = d, t.ghost.prepend(c), this.matchRegion(t);
    };
    if (!i || c.complete) {
      h();
      return;
    }
    c.decode().then(() => !0, () => !1).then((u) => {
      t.loading !== a.url || this.mounted.get(t.pageId) !== t || (u ? h() : t.loading = null);
    });
  }
  async showRegion(t, n, o, r, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), h = this.mounted.get(t), u = this.layoutNow?.pages.find((p) => p.pageId === t);
    if (!d || a.aborted || !h?.ghost || !u || !this.store.usable(n, o)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${r.x / u.width * 100}%`, c.style.top = `${r.y / u.height * 100}%`, c.style.width = `${r.w / u.width * 100}%`, c.style.height = `${r.h / u.height * 100}%`, c.dataset.scale = String(r.scale), this.dropRegion(h), h.region = { image: c, content: o, scale: r.scale, region: r, url: i }, h.ghost.append(c), this.matchRegion(h);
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
const WT = {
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
}, UT = {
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
function KT({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const o = `section-${e}`, [r, s] = g.useState(() => {
    const c = oa(o);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = WT[e], i = a ? f(a) : e;
  return /* @__PURE__ */ l.jsx(
    ze,
    {
      value: r,
      onChange: (c) => {
        s(c), $s(o, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(ze.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${UT[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let GT = 0;
function YT(e, t, n) {
  const o = document.createElement("div");
  o.className = "dock-section-host", e.append(o);
  const r = document.createElement("div");
  r.className = "dock-section-body";
  const s = `inspector-section-${++GT}`, a = Be(
    s,
    o,
    /* @__PURE__ */ l.jsx(KT, { title: t, initiallyOpen: n, bodyElement: r })
  );
  return {
    body: r,
    destroy() {
      a(), o.remove();
    }
  };
}
const XT = ql().catch((e) => ({ error: e })), JT = hg().catch(() => null), ZT = L0();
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
const de = new yP(), Et = new gN();
NP(() => Et.writing);
const wr = /* @__PURE__ */ new Map(), ho = [];
let ku = 0;
Et.onSettled = (e) => {
  !e.ok && !e.superseded && ku++, ho.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), ho.length > 50 && ho.shift(), aw();
};
function Cu(e, t) {
  B0(e, t);
}
let Eu = !1, Ea = !1, ow = 0, rw = 0;
function sw() {
  Ea = !0, rw = ow;
}
let Ri = null;
Et.onActiveChange = (e, t) => {
  e && !Eu && (Ea = !1, t || (Ri = Vd() === "error" ? Hd() : null)), Eu = e, !t && (e ? (Ea || $0("info"), Cu("ph-circle-notch", "save.working")) : Vd() !== "error" && (Ri !== null && Hd() === Ri && ve(""), Ri = null, Cu("ph-check-circle", "save.allChangesSaved")));
};
function QT() {
  for (let e = ho.length - 1; e >= 0; e--) {
    const t = ho[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  aw();
}
const eR = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = ho;
function aw() {
  if (!eR) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = ho[ho.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${Et.size}, records ${ho.length}` : "no interactions yet";
}
const rp = "#3366cc";
function tR(e) {
  return typeof e == "string" ? e : null;
}
const iw = "#111111", lw = 2, nR = ["rect", "ellipse"];
function oR(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function xm(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function jm(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, o = n.x, r = n.y, s = n.width, a = n.height;
    if (typeof o == "number" && typeof r == "number" && typeof s == "number" && typeof a == "number")
      return { x: o, y: r, width: s, height: a };
  }
  return null;
}
function rR(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (b.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let sn = null, sp = 0, Lt = null, ur = [], On = null, Na = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Sm(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = f(e), t;
}
const mt = iP(), fr = HP(Z("command-palette-root"));
let xs = "", cw = null, An = null, js = "layers", Gr = null;
const sR = JP(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: xs,
  history: An,
  dock: js
}, {
  setQuery(e) {
    xs = e, Ut();
  },
  select(e, t) {
    b.selection = t ? b.selection.includes(e) ? b.selection.filter((n) => n !== e) : [...b.selection, e] : [e], Ut(), gt(), it(), window.matchMedia("(max-width: 720px)").matches && cp()?.type !== "text" && Bn(!1);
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
    So("rename", [e]);
  },
  rename(e, t) {
    ko(tn.get("rename") ?? null, () => {
      be("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = b.document;
    Gr = e && So("drag", De(Ne(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Gr && xn.delete(Gr), Gr = null;
  },
  reorder(e, t, n) {
    const o = Gr;
    if (Gr = null, !o) return;
    xn.delete(o);
    const r = { ...o, ids: [e, t], seen: new Map([e, t].map((u) => [u, o.seen.get(u) ?? ""])), checked: null }, s = n.at === "in" && n.parent === t, a = { op: "reorder", id: e, to: n }, i = (u) => {
      const p = De(Ne(u));
      return (m) => p.find(({ layer: v }) => v.id === m);
    }, c = (u) => {
      const p = i(u);
      let m = p(t);
      if (!m || !p(e)) return !0;
      for (; m && m.layer.id !== e; ) m = p(m.parent);
      return !!m;
    };
    let d = !1;
    const h = (u) => {
      if (c(u)) {
        if (d) return a;
        throw new ke("versionConflict", "edit not made", null);
      }
      const p = i(u), m = s ? t : p(t)?.parent ?? null, v = m === null ? null : p(m)?.layer, w = v ? v.type === "group" ? v.children ?? [] : [] : Ne(u), x = w.filter(({ id: S }) => S !== e), y = s ? x.length : x.findIndex(({ id: S }) => S === t) + 1;
      return w[y]?.id === e ? null : s ? a : { op: "reorder", id: e, to: m === null ? { at: "root", index: y } : { at: "in", parent: m, index: y } };
    };
    ko(r, () => {
      d = b.document !== null && c(b.document), !(!wn.size && b.document && !h(b.document)) && be("reorder layer", h);
    });
  },
  presses: {
    down: (e) => Ss.down(e),
    click: (e) => Ss.click(e)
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
    gt(), it(), Oa(t, n);
  }
});
function dw() {
  return k.canvas.dataset.view !== "moving" && k.canvas.dataset.view !== "loading" && !b.drag && !Lt && !b.editingText && !k.overlay.querySelector(".selection-marquee");
}
hj(dw);
mj(() => Et.active);
const Qt = ET(Z("context-menu-root")), k = {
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
}, Ss = K1(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  HR,
  () => {
    Oc(), Ut();
  }
), El = U1(Z("selection-tools-root"), k.stageViewport, Vs, Ss);
O0(
  k.statusChromeRoot,
  (e) => {
    bw(e);
  },
  (e) => {
    mg(vw, e), wg(null);
  }
);
D0(Z("agents-indicator-root"));
const tr = jP({
  openProject: (e) => {
    GN(), Vl(e);
  },
  search: () => {
    He("search", async () => {
      await Gc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    pn(), He("open page set", () => dI(e), "read");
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
const aR = EN(), lo = HN(), uw = tP(), ap = BN({
  target() {
    if (lo.isOpen()) return null;
    const e = lt();
    return e && { target: e, page: Pw(e) };
  },
  apply: fp,
  waits(e) {
    jt?.form.isConnected && jt.keep();
    const t = de.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: k.canvas
});
function Qa(e, t, n, o) {
  aR.request(e, t, n, o);
}
function ve(e, t = "info") {
  z0(e, t);
}
const Fo = { families: [], faces: [] };
let Xi = null;
const Ao = /* @__PURE__ */ new Map();
let km = "";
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
        const a = s instanceof Fa;
        throw r && Ue(r) && (a || s instanceof ke && s.code === "versionConflict") && await Rt().then(() => {
          a && (s.pageRead = !0);
        }, () => {
        }), s;
      }
    },
    onError: (r) => Wt(e, r)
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
  return t ? tj(t, e.document) : Qo(e.project) === e.document ? e.document : null;
}
function fw(e) {
  if (b.project !== e) throw new ke("editNotSent", "edit not sent", null);
}
function iR(e) {
  if (fw(e.project), b.document && Ue(e)) return b.document;
  throw new ke("editNotSentPage", "edit not sent", null);
}
function xr(e, t, n = lt(), o) {
  return n ? si(e, Ts(n, []), t, { done: o }) : Promise.resolve(!1);
}
const lR = {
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
function Fs(e) {
  const t = Tc(e);
  if (t) return t;
  const n = lR[e.code];
  return n ? f(n) : `${e.message} (${e.code})`;
}
function pw(e) {
  return f(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Wt(e, t) {
  sw(), Cu("ph-warning-circle", "save.needsAttention"), ve(hw(t), "error");
}
class ip extends Error {
}
function hw(e) {
  return e instanceof ip ? e.message : e instanceof ke ? Fs(e) : e instanceof Np ? f("fonts.noneInstalled") : e instanceof Ju ? bl(e) : e instanceof Fa ? pw(e) : f("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const xo = EP({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: $r,
  refresh: () => Rt()
}), Dn = new PT(), ha = new tw(k.canvasEmpty), ks = mN({
  project: () => b.project,
  document: () => b.document,
  say: ve,
  guard: He,
  refresh: () => Rt(),
  fontsChanged: (e) => {
    V0(e.families.length);
    const t = JSON.stringify(e);
    Xi !== null && Xi !== t && (ha.invalidate(), mr.invalidate()), Xi = t, Fo.families = [...e.families], Fo.faces = [...e.faces], it();
  }
}, Z("fonts-mantine-mount")), cR = ks.reload().catch(() => {
  Xi = "";
}), Gn = F1({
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
  show: MI
}), mw = bN({
  create: async (e, t, n, o) => {
    let r = !1;
    return await He("create", async () => {
      Tp() && (await W0(e, t, n, o, e), r = !0, await Mx(e) && ve(f("projects.created", { id: e })));
    }), r;
  }
}), Nu = qE({ say: ve });
LT({
  root: k.canvasEmpty,
  model: Dn,
  thumbnails: ha,
  host: {
    create: (e) => mw.open(e),
    open: Vl,
    duplicate: Rp,
    rename: Lx,
    remove: $x,
    export: (e) => {
      He("export project", async () => {
        await di(e), de.active?.id === e && b.project === e && b.document && Gn.open();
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
const gw = "assemblash-follow-v1";
function Pa() {
  return yg(gw) !== "off";
}
function dR(e = "settings-agents") {
  k.settingFollow.checked = Pa();
  const t = Go(), n = t === "pseudo" ? "en" : t;
  k.settingLanguage.value = n, mt.open(e, { follow: Pa(), language: n });
}
k.settings.addEventListener("click", () => dR());
k.settingLanguage.value = Go();
k.settingLanguage.addEventListener("change", () => {
  oS(k.settingLanguage.value);
});
Qj(() => {
  Fr();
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
  const e = k.canvasImage.dataset.previewName;
  e && (k.canvasImage.alt = f("canvas.previewAlt", { name: e })), b.document && (k.version.textContent = le(Re(b.document)), nf(
    `${le(Math.round(b.document.canvas.width))} × ${le(Math.round(b.document.canvas.height))}`
  ), Ms());
});
k.settingFollow.addEventListener("change", () => {
  mg(gw, k.settingFollow.checked ? "on" : "off"), k.settingFollow.checked && fo(!0);
});
k.settingsFontsOpen.addEventListener("click", () => {
  mt.close(), He("fonts", () => Nr(!0), "read");
});
const vw = "assemblash-update-banner-v1";
async function yw() {
  let e;
  try {
    e = await ug();
  } catch {
    return;
  }
  lp(e);
}
function lp(e) {
  Kn.status(e), G0(e), k.settingUpdateCheck.checked = e.consent === "notify", Y0(e.consent === null);
  const t = yg(vw), n = e.newer && !!e.latest && t !== e.latest;
  wg(n && e.latest ? {
    version: e.latest,
    text: f("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function bw(e) {
  try {
    const t = await H0(e);
    lp(t), ve(t.consent === "notify" ? f("updates.checkOn") : f("updates.checkOff"));
  } catch (t) {
    Wt(f("updates.saveChoiceFailed"), t), yw();
  }
}
k.settingUpdateCheck.addEventListener("change", () => {
  bw(k.settingUpdateCheck.checked ? "notify" : "off");
});
k.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && mt.close();
});
function zn() {
  return Uo?.ids ?? b.selection;
}
function cp() {
  if (!b.document || zn().length !== 1) return null;
  const e = zn()[0];
  return De(Ne(b.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function kt() {
  if (!b.document) return [];
  const e = new Set(zn());
  return De(Ne(b.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Cs(e, t = !1) {
  const n = ll(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!b.document) return null;
  const o = De(Ne(b.document));
  let r = o.find((s) => s.layer.id === e.id)?.parent;
  for (; r; ) {
    const s = o.find((i) => i.layer.id === r);
    if (!s) break;
    const a = ll(s.layer);
    if (a) return a;
    r = s.parent;
  }
  return null;
}
function Tt(e) {
  return Cs(e) === null;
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
function uR(e, t) {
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
      i(), Oa(o.x, o.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let Cm = null, Tu;
const ww = "assemblash-pan-hint-v1";
function fR() {
  try {
    return window.sessionStorage.getItem(ww) !== null;
  } catch {
    return !1;
  }
}
function pR() {
  window.clearTimeout(Tu), k.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(ww, "panned");
  } catch {
  }
}
function hR() {
  !b.project || Cm === b.project || fR() || (Cm = b.project, k.canvasHints.hidden = !1, window.clearTimeout(Tu), Tu = window.setTimeout(() => {
    k.canvasHints.hidden = !0;
  }, 5e3));
}
let Ji = 0;
async function Rt(e = null, t = !1) {
  const n = b.project;
  if (!n) return;
  const o = ++Ji, r = await Mc(n, e);
  if (o !== Ji || b.project !== n) return;
  const s = await (t ? Ha : af)(n, r);
  o !== Ji || b.project !== n || gR(n, s);
}
const st = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map();
gj({
  wrote(e, t) {
    en.get(e)?.wrote(t), lo.close(e);
  },
  took: (e, t, n, o) => en.get(e)?.took(t, n, o),
  lostWrite: (e, t) => en.get(e)?.lostWrite(t),
  looksFor: (e) => en.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => en.get(e)?.lost(t, n)
});
const xw = new X0();
let Ta = !1;
function Ii(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function Mc(e, t = null) {
  const n = xw.start(e);
  let o;
  try {
    o = await Fd(e, !en.has(e));
  } catch (h) {
    throw n(!1), h;
  }
  const r = e === b.project ? b.document?.id ?? null : null, s = Ii(st.get(e), r), a = Ii(st.get(e), null);
  n(!0) && (st.set(e, o), o?.allSteps && !en.has(e) && en.set(e, new J0(o, o.allSteps)), ef(e, o?.root ?? null), o && r && qt.note(e, o.pages, r, !0));
  const i = st.get(e) ?? null, c = t !== null && i?.pages.some((h) => h.pageId === t), d = Z0(i, c ? t : Qo(e) ?? tf(e));
  return e === b.project && (r && qa(e, at({ project: e, document: r })), Pl(), Nl(), r && !k.canvas.hidden && !Ot && Ii(i, r) !== s && Ms(), Ii(i, null) !== a && Gn.changed(e)), d;
}
function _s(e, t = 0) {
  Mc(e).then((n) => {
    e !== b.project || !b.document || (n !== Qo(e) ? He("follow pages", () => Rt(), "background") : ui && mR(e, b.document.id));
  }).catch((n) => {
    t === 0 && Wt("pages", n);
    const o = yr(n) ? void 0 : Ca[t];
    o !== void 0 && window.setTimeout(() => {
      e === b.project && _s(e, t + 1);
    }, o);
  });
}
let Em = null;
function mR(e, t) {
  const n = st.get(e)?.pages.find((r) => r.pageId === t)?.revision, o = `${e}
${t}
${n}`;
  n === void 0 || Em === o || (Em = o, fo(!1, { project: e, documentId: t }));
}
function ma() {
  qt.doubt(), b.project && st.get(b.project) && _s(b.project);
}
function dp(e) {
  Gn.close(e), qt.forget(e), st.delete(e), en.delete(e), lo.close(e), xw.release(e), ef(e, null), qa(e, null);
}
function gR(e, t) {
  b.document && b.document.id !== t.id && (yR(t.id), jt?.keep(), b.drag && $a(b.drag), b.drag = null, b.selection = [], un());
  const n = at({ project: e, document: t.id });
  qa(e, n), tf(e) !== n && Jl(e, n), Or(t, !0), Pl();
}
const Zi = /* @__PURE__ */ new Set();
function Nl() {
  if (!b.project) return;
  const e = st.get(b.project), t = document.activeElement, n = (o) => [...Zi].some((r) => r.project === b.project && r.direction === o);
  if (e ? (os(k.undo, e.canUndo || n("redo")), os(k.redo, e.canRedo || n("undo"))) : An && (os(k.undo, An.position !== 0), os(k.redo, An.position < An.head)), t && (t === k.undo || t === k.redo) && t.disabled) {
    const o = k.undo.parentElement;
    o.tabIndex = -1, o.addEventListener("blur", () => o.removeAttribute("tabindex"), { once: !0 }), o.focus({ preventScroll: !0 });
  }
}
function os(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function vR(e, t) {
  const n = st.get(e) ?? null;
  st.set(t, n);
  const o = en.get(e);
  o && en.set(t, o), ef(t, n?.root ?? null), qa(t, Qo(e)), Jl(t, tf(e));
}
function qo() {
  const e = b.project ? st.get(b.project) : null;
  return e ? e.pages.map((t) => t.pageId) : b.document ? [b.document.id] : [];
}
function jr() {
  return b.project ? Qo(b.project) ?? st.get(b.project)?.root ?? b.document?.id ?? null : null;
}
function Pl() {
  const e = b.project ? st.get(b.project) ?? null : null, t = b.project ? Qo(b.project) : null;
  ej({
    index: vj(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Ta,
    open: !!(b.project && b.document)
  });
}
function Ac() {
  const e = b.project ? st.get(b.project) : null, t = b.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Re(t) }] : [];
}
function jw(e) {
  if (!b.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = sf(Ac(), b.document.id, e, e.scale, t), o = (r) => Math.ceil(r * t - 1e-6) / t;
  return { left: o(n.side), right: o(n.side), top: o(n.top), bottom: o(n.bottom) };
}
function Sw(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function yR(e) {
  const t = jr();
  if (!b.document || !t || t === e || k.canvas.hidden) return;
  if (eo(), ai(), b.zoom === null || !b.pan || !pr) {
    b.pan = null;
    return;
  }
  const n = sf(Ac(), t, pr, pr.scale, window.devicePixelRatio || 1).slots.find((o) => o.pageId === e);
  n && (b.pan = { x: b.pan.x + n.x, y: b.pan.y + n.y });
}
const qt = new In(k.pageStack, {
  fetch: (e, t, n, o, r) => gg(
    vr(e, t.version, n, { pageId: t.pageId, encode: "fast", ...o ? { region: o } : {} }),
    r
  ),
  outdated: (e) => _s(e),
  refused: yr,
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
    $r("show page", () => Lc(e), !1);
  },
  duplicate: (e) => {
    Ta || Mw(e);
  },
  addAt: (e) => {
    Ta || Iw(e > 0 ? qo()[e - 1] ?? null : null);
  },
  regions: () => Es,
  loading: () => ti.pendingKey !== null || io.pendingKey !== null
});
function kw(e) {
  const t = b.document;
  if (!b.project || !t) {
    qt.layout(null);
    return;
  }
  const n = Ac(), o = sf(n, t.id, e, e.scale, window.devicePixelRatio || 1), r = n === st.get(b.project)?.pages, s = Tr().bleed ? (fj(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  qt.layout({ project: b.project, pages: n, listed: r, active: t.id, stack: o, width: e.width, labelRise: a });
}
function Bs(e = Ot !== null || Wo !== 0) {
  if (!b.document || k.canvas.hidden || !co) return;
  const t = Ot, n = t ? t.zoom / t.from : 1, o = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: co.left - Sr.x, y: co.top - Sr.y, width: Mu.width, height: Mu.height };
  Cw.draw(b.document.canvas, {
    x: -o.x * n,
    y: -o.y * n,
    scale: Rl * n,
    width: o.width * n,
    height: o.height * n
  }), qt.look({ rect: o, zoom: Rl * n, density: window.devicePixelRatio || 1, moving: e }), jo.viewChanged(), b.drag?.moved && Rs(b.drag);
}
const Cw = new F0(Z("rulers"), Z("page-marks"));
function Ew() {
  k.workspace.classList.toggle("show-rulers", Tr().rulers);
}
Ew();
lg(() => {
  Ew(), pr && kw(pr), Bs(), Ra();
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
function Nw(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const jo = new MP({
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
    return e === "vertical" ? t < o.left + Xp : n < o.top + Xp;
  },
  capture(e, t) {
    try {
      t ? k.canvas.setPointerCapture(e) : k.canvas.hasPointerCapture(e) && k.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Ru = e, Ra();
  },
  commit(e, t) {
    const n = fp(e, t);
    n && Wt("edit guides", n);
  },
  click(e) {
    const t = Nw(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: o, shiftKey: r, ctrlKey: s, metaKey: a }));
    } else b.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (b.selection = [], Ut(), it(), gt());
  }
});
function fp(e, t) {
  if (b.document && Ue(t))
    try {
      const o = yj(e, up(b.document));
      cr = { target: t, list: o };
    } catch (o) {
      if (o instanceof Ju) return o;
      throw o;
    }
  const n = cr;
  return (e.kind === "add" || e.kind === "layout") && !Tr().guides && Yl("guides"), Ra(), be("edit guides", (o) => Q0(e, o.canvas), void 0, t).finally(() => {
    cr === n && (cr = null, Ra());
  }), null;
}
function Pw({ project: e, document: t }) {
  return `${e}:${t}`;
}
function Ra() {
  k.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = b.document, t = lt();
  if (_o.hidden = !Ru, !e || !t) return iu(null);
  const n = up(e), o = _a(n), r = Ru, s = r?.guide ? o.filter((c) => JSON.stringify(c) !== JSON.stringify(r.guide)) : o;
  Cw.drawGuides(n, s, r && r.position !== null ? { axis: r.axis, position: r.position } : null), r && (_o.textContent = r.position !== null ? f("guides.readout", { position: le(r.position) }) : f(r.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), _o.style.left = `${r.pointer.x + 14}px`, _o.style.top = `${r.pointer.y + 14}px`);
  const { rulers: a, guides: i } = Tr();
  if (a && i) {
    const c = k.overlay.querySelector(".handle-box");
    for (const d of s.filter((h) => Ba(n, h))) {
      const h = document.createElement("div");
      h.className = `guide-grip guide-grip-${d.axis}`, h.dataset.position = String(d.position), h.style.setProperty("--at", Ng(n, d)), h.append(document.createElement("span")), h.addEventListener("pointerdown", (u) => jo.begin(u, d.axis, d));
      for (const u of ["dblclick", "contextmenu"])
        h.addEventListener(u, (p) => {
          if (!(p instanceof MouseEvent)) return;
          p.preventDefault(), p.stopPropagation();
          const { clientX: m, clientY: v } = p;
          Nw(m, v)?.dispatchEvent(new MouseEvent(u, { bubbles: !0, cancelable: !0, clientX: m, clientY: v }));
        });
      k.overlay.insertBefore(h, c);
    }
  }
  iu({ page: Pw(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && jo.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function $r(e, t, n = !0, o = !1) {
  const r = b.project;
  r && await He(e, async () => {
    fw(r), await t(r);
  }, n ? "write" : "read", o ? r : void 0);
}
const Ia = /* @__PURE__ */ new Set();
function Tw(e, t, n) {
  for (const o of Ia)
    o.project === e && o.pages.join() === t.join() && (o.pages = n);
}
function Rw() {
  return b.project ? { project: b.project, pages: qo() } : null;
}
let Vt = null, Tl = null;
function ei(e, t, n = Rw()) {
  if (n) {
    if (Ia.add(n), n.project !== b.project) return Wt(e, new ke("editNotSent", "edit not sent", null));
    $r(e, async (o) => {
      try {
        const r = t(n.pages, o);
        if (!r) return;
        Ta = !0, Pl();
        const s = n.pages, a = await q0(o, await r.change, s);
        Tw(o, s, a.pages), await Rt(r.show(a)), ve(r.message(a));
      } finally {
        Ia.delete(n), Ta = !1, Pl();
      }
    }, !0, !0);
  }
}
function Iw(e) {
  ei("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.added", { index: Aw(n, n.pageIds[0]) })
  }));
}
function Mw(e, t) {
  ei("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => f("pages.duplicated", { index: Aw(n, n.pageIds[0]) })
  }), t);
}
async function Lc(e) {
  if (!b.project) return;
  await Rt(e, !0);
  const n = qo();
  ve(f("pages.shown", { index: n.indexOf(jr() ?? "") + 1, count: n.length }));
}
function Aw(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const mo = document.createElement("input");
mo.type = "file";
mo.multiple = !0;
mo.accept = "image/png,image/jpeg,image/webp,image/gif";
mo.hidden = !0;
document.body.append(mo);
mo.addEventListener("change", () => {
  const e = [...mo.files ?? []];
  mo.value = "";
  const t = Tl ?? Vt;
  if (Tl = null, !e.length || !t) return;
  const { page: n, basis: o } = t;
  ei("add images as pages", (r, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await Zu(s, at({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: r.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Fe("pages.imagesAdded", a.pageIds.length)
  }), o);
});
bj({
  previous: () => Pm(-1),
  next: () => Pm(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Iw(jr()),
  menuOpens: () => {
    Vt && (Vt !== Tl && Ia.delete(Vt.basis), Vt.content && xn.delete(Vt.content));
    const e = jr(), t = Rw(), n = zr(lt());
    Vt = e && t ? { page: e, basis: t, content: n } : null, t && Ia.add(t), n && xn.add(n);
  },
  duplicate: () => {
    Vt && Mw(Vt.page, Vt.basis);
  },
  addImages: () => {
    Tl = Vt, Bt(mo);
  },
  moveUp: () => Nm(-1),
  moveDown: () => Nm(1),
  remove: () => {
    Vt && bR(Vt);
  }
});
function bR({ page: e, basis: t, content: n }) {
  const o = n && { ...n, seen: new Map(n.seen) };
  o && xn.add(o), ei("remove page", (r, s) => {
    o && xn.delete(o);
    const a = r.indexOf(e), i = st.get(s);
    if (!i || a < 0) throw new ke("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(f("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === jr() ? _j(i, e) : null, d = o && !o.broken ? o.seen.get("page") : void 0;
    if (!d) throw new ke("versionConflict", "the page is not known", null);
    return { change: (async () => (await Bj([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => f("pages.removed") };
  }, t);
}
function Nm(e) {
  if (!Vt) return;
  const { page: t, basis: n } = Vt;
  ei("move page", (o) => {
    const r = o.indexOf(t), s = r + e;
    return r < 0 || s < 0 || s >= o.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => f("pages.moved", { index: s + 1 }) };
  }, n);
}
function Pm(e) {
  $r("show page", async () => {
    const t = qo()[qo().indexOf(jr() ?? "") + e];
    t && await Lc(t);
  }, !1);
}
function Or(e, t = !1) {
  b.document && e.id !== b.document.id && (kr(), Fl?.());
  const n = rs !== null && Re(e) === rs.version && (rs.revision ?? dt(e)) === dt(e), o = document.activeElement, r = Ma.held() !== null && o instanceof Element && o.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Hw(e);
  if (!(s && n) && !r && b.selection.length && o instanceof HTMLElement && ja(o, Aa())) {
    const p = Qe === o && $c(o);
    o.blur(), s && (s = { ...s, waits: !1, all: s.all || p });
  }
  n && Kw(rs.from, Dt(e)), e !== Tm && (Tm = e, Jn += 1, Tg());
  const a = b.document;
  b.document = e, yp(e), jo.pageChanged(), Wb(e);
  const i = a !== e && (!a || Re(a) !== Re(e) || JSON.stringify(a) !== JSON.stringify(e));
  b.project && st.get(b.project)?.pages.find((p) => p.pageId === e.id)?.revision === void 0 && qt.store.note(In.key(b.project, e.id), { version: Re(e) }, i && a?.id === e.id), de.active && i && (de.active.record.thumbnailRevision++, Cn()), jg(b.project, e);
  const c = new Set(De(Ne(e)).map(({ layer: p }) => p.id));
  b.selection.every((p) => c.has(p)) || (b.selection = b.selection.filter((p) => c.has(p))), k.version.textContent = le(Re(e)), k.canvasEmpty.hidden = !0, k.canvas.hidden = !1, k.canvasControlsRoot.hidden = !1, _u && (_u = !1, Ws(!0, !1)), hR(), nf(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), b.slots = e.slots ?? [];
  const { drag: d } = b;
  (On !== null || d && i) && Re(e) !== On && (un(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const h = `${b.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, u = h !== Au;
  Au = h, SR(e), Ms(), hp(), u ? Co() : mp(), Ut(), gt(), nx(), jt?.form.isConnected && !b.selection.length && jt.target.project === b.project && jt.target.document === e.id ? jt.follow(e) : it(s), Lw(t);
}
function Lw(e = !1) {
  !e && b.project && st.get(b.project) && _s(b.project), wR().catch((t) => Wt("presets", t)), BR().catch((t) => Wt("history", t));
}
let Iu = 0;
async function wR() {
  if (!b.project) return;
  const e = ++Iu, t = await sj(b.project);
  e === Iu && (b.presets = t);
}
const xR = 110, $w = 96, jR = 96;
let Ot = null, go = 0, Wo = 0, Rl = 1, Sr = { x: 0, y: 0 }, pp = null, Mu = { width: 0, height: 0 }, pr = null, co = null, Au = null;
function Mn() {
  k.canvas.dataset.view = Ot !== null || Wo !== 0 ? "moving" : ti.pendingKey !== null || io.pendingKey !== null ? "loading" : "settled";
}
function Ow() {
  Mn(), qt.pump();
}
const ti = new ob({ onIdle: Ow }), io = new ob({ onIdle: Ow });
let ea = 0, Il = null, Jn = 0, Tm = null, Es = !1, Rm = null, ia = null, vo = null, hr = null, Qi = null;
async function Dw() {
  await Promise.all([ti.idle(), io.idle(), qt.idle()]);
}
function SR(e) {
  if (!b.project) return;
  const t = In.key(b.project, e.id);
  if (Qi === t) return;
  const n = Qi !== null;
  if (Qi = t, !n) return;
  Ns(), Ml(null), vo = null;
  const o = qt.held(b.project, e.id, Dr());
  o && (Ml(o.url), vo = { project: b.project, revision: Jn, scale: o.scale });
}
function Ml(e) {
  const t = k.canvasImage.src;
  e === null ? k.canvasImage.removeAttribute("src") : k.canvasImage.src = e, t.startsWith("blob:") && t !== e && !qt.store.owns(t) && URL.revokeObjectURL(t);
}
function hp(e = 0) {
  if (!b.project || !b.document) return;
  const t = b.project, n = Re(b.document), o = Jn, r = Dr(), s = Ac().length > 1 ? In.key(t, b.document.id) : null, a = s === null ? null : qt.store.content(s);
  Il = r, ea += 1;
  const i = ea;
  ti.request(`${t}
${n}
${r}
${ea}`, async (c) => {
    let d;
    try {
      d = await gg(vr(t, n, r, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || Sg(v)) return;
      e === 0 && Wt("preview", v);
      const w = yr(v) ? void 0 : Ca[e];
      if (w === void 0) {
        ea === i && !yr(v) && (Il = null);
        return;
      }
      window.setTimeout(() => {
        ea === i && b.project === t && Jn === o && hp(e + 1);
      }, w);
      return;
    }
    const h = b.document;
    if (c.aborted || b.project !== t || !h || Jn !== o)
      return;
    const { blob: u, revision: p } = d, m = s !== null && a !== null ? qt.store.answered(s, a, p) : null;
    Ml((s !== null && m !== null ? qt.store.put(s, m, r, u) : null) ?? URL.createObjectURL(u)), vo = { project: t, revision: o, scale: r }, !b.drag && (On === null || n >= On) && un(), k.canvasImage.dataset.previewName = h.name ?? t, k.canvasImage.alt = f("canvas.previewAlt", { name: h.name ?? t }), hr && !Fw() && Ns(), _w(), QT();
  }), Mn();
}
function kR() {
  !b.document || Dr() === Il || hp();
}
function Vs() {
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
function ni(e = Vs()) {
  if (!b.document) return 1;
  const t = Math.max(1, k.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, k.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / b.document.canvas.width,
    n / b.document.canvas.height,
    1
  );
}
function oi() {
  return b.zoom ?? ni();
}
function Dr() {
  if (!b.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return rb(b.document.canvas, oi() * e);
}
function zw() {
  return Rl * (window.devicePixelRatio || 1);
}
function Fw() {
  return !Es || !b.document || k.canvas.hidden ? !1 : sb(Dr(), zw());
}
function Ns() {
  const e = hr;
  hr = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function _w() {
  const e = hr;
  if (!e) return;
  const t = b.document !== null && e.project === b.project && e.revision === Jn, n = vo !== null && vo.project === e.project && vo.revision === e.revision;
  e.image.hidden = !(t || n);
}
function Im() {
  Es && (Es = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Ns());
}
function mp() {
  if (!b.project || !b.document || k.canvas.hidden || !Fw()) {
    io.cancel();
    const h = b.document ? Dr() : 0;
    (!Es || !b.document || k.canvas.hidden || vo !== null && vo.scale >= h) && Ns(), Mn();
    return;
  }
  const e = b.project, t = { width: b.document.canvas.width, height: b.document.canvas.height }, n = Re(b.document), o = Jn, r = window.devicePixelRatio || 1, s = zw(), a = ab(t, Sp(k.canvas), Cr()), i = a && ib(t, a, s, Math.round(jR * r));
  if (!a || !i) {
    io.cancel(), Ns(), Mn();
    return;
  }
  const c = hr;
  if (c && c.project === e && c.revision === o && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && lb(c.region, a, t, 0.5 / i.scale)) {
    io.cancel(), Mn();
    return;
  }
  const d = [e, o, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Rm) {
    io.cancel(), Mn();
    return;
  }
  io.request(d, async (h) => {
    let u;
    try {
      const y = await Gl(
        vr(e, n, i.scale, { region: i, encode: "fast" }),
        h
      ), S = nN(new Uint8Array(await y.slice(0, 24).arrayBuffer()));
      if (S && !qh(S, i.pixels)) {
        Im();
        return;
      }
      u = URL.createObjectURL(y);
    } catch (y) {
      if (h.aborted || Sg(y)) return;
      y instanceof ke && y.code === "previewTooLarge" ? Rm = d : yr(y) ? Wt("preview", y) : CR(d, y);
      return;
    }
    const p = document.createElement("img");
    p.id = "canvas-region", p.alt = "", p.draggable = !1, p.src = u;
    const m = await p.decode().then(() => !0, () => !1), v = h.aborted || b.project !== e || !b.document || Jn !== o, w = m && qh({ width: p.naturalWidth, height: p.naturalHeight }, i.pixels);
    if (m && !w && Im(), v || !w) {
      URL.revokeObjectURL(u);
      return;
    }
    p.style.left = `${i.x / t.width * 100}%`, p.style.top = `${i.y / t.height * 100}%`, p.style.width = `${i.w / t.width * 100}%`, p.style.height = `${i.h / t.height * 100}%`, p.dataset.version = String(n), p.dataset.scale = String(i.scale), p.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = hr;
    hr = { project: e, revision: o, region: i, url: u, image: p }, ia = null, _w(), k.canvasImage.after(p), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), Mn();
}
function CR(e, t) {
  const n = { key: e, count: ia?.key === e ? ia.count + 1 : 1 };
  n.count === 1 && Wt("preview", t);
  const o = Ca[n.count - 1];
  ia = o === void 0 ? null : n, o !== void 0 && window.setTimeout(() => {
    ia === n && Wo === 0 && mp();
  }, o);
}
function ER() {
  b.document && ab(b.document.canvas, Sp(k.canvas), Cr()) && kR(), mp();
}
function Ut() {
  sR.setSnapshot({
    document: b.document,
    selectedIds: b.selection,
    pressed: Ss.held(),
    query: xs,
    shown: cw,
    history: An,
    dock: js,
    thumbnails: NR()
  });
}
let Mm = null, Am = null;
function NR() {
  return b.project !== Mm && (Mm = b.project, wj(b.project)), !b.project || !b.document || (b.document !== Am && (Am = b.document, Tg()), De(Ne(b.document)).length > xj) ? null : {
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
function gt() {
  El.reposition();
  for (const c of [...k.overlay.children])
    (!b.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ra(), !b.document) return;
  const { width: e, height: t } = b.document.canvas, n = De(Ne(b.document)), o = n.flatMap(({ layer: c, parent: d }) => {
    const h = vp(n, d);
    return h ? [{
      layer: c,
      x: c.transform.x + h.x,
      y: c.transform.y + h.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of o) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (h) => {
      h.shiftKey || h.ctrlKey || h.metaKey ? b.selection = b.selection.includes(c.layer.id) ? b.selection.filter((u) => u !== c.layer.id) : [...b.selection, c.layer.id] : b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Ut(), it(), gt();
    }), d.addEventListener("dblclick", (h) => {
      h.stopPropagation(), Er(c.layer.id);
    }), d.addEventListener("contextmenu", (h) => {
      h.preventDefault(), b.selection.includes(c.layer.id) || (b.selection = [c.layer.id]), Ut(), it(), gt(), Oa(h.clientX, h.clientY);
    }), uR(d), k.overlay.append(d);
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
    c.preventDefault(), c.stopPropagation(), Oa(c.clientX, c.clientY);
  }), r.every(({ layer: c }) => Tt(c))) {
    a.addEventListener("pointerdown", (d) => Ad(d, r, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const h = r.length === 1 && r[0]?.layer.type === "text" ? r[0].layer : null;
      h && Er(h.id);
    }), Pu() || (a.title = f("canvas.resizeUnavailable"));
    for (const d of Pu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const h = document.createElement("button");
      h.type = "button", h.className = `resize-handle handle-${d}`, h.dataset.handle = d, h.dataset.resizeHandle = d, h.setAttribute("aria-label", f("canvas.resizeHandle", { handle: d })), h.title = f("canvas.resizeHelp"), h.setAttribute("aria-description", h.title), h.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", h.addEventListener("pointerdown", (u) => {
        u.stopPropagation(), Ad(u, r, "resize", d);
      }), a.append(h);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", f("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Ad(d, r, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = r.map(({ layer: c }) => Cs(c)).filter(Boolean).join("; ");
  k.overlay.append(a);
}
k.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== k.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((o) => o.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let jt = null;
const el = /* @__PURE__ */ new Map();
function Lm(e) {
  return Ob(e.canvas, [...el].filter(([, t]) => t === e.id).map(([t]) => t));
}
let Mi = null;
const PR = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Ai = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function TR(e) {
  const t = lt();
  if (!b.document || !t) return;
  let n = Lm(b.document), o = b.document.assets ?? [];
  const r = de.active?.record.canvasDrafts;
  let s = pP(r?.get(t.document), n);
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
    ...Zr.map((P) => `<fieldset class="canvas-insets" id="canvas-${P}" aria-describedby="canvas-${P}-hint"><legend data-i18n="${Ai[P].label}"></legend><p id="canvas-${P}-hint" class="hint" data-i18n="${Ai[P].hint}"></p><div id="canvas-${P}-linked-mount"></div><div class="property-grid">${Rn.map((D) => `<div class="field" id="canvas-${P}-${D}-mount"></div>`).join("")}</div><div id="canvas-${P}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const P of a.querySelectorAll(".canvas-insets [data-i18n]"))
    P.textContent = f(P.dataset.i18n);
  const i = (P) => a.querySelector(`#${P}`), c = (P) => {
    let D = P();
    return Ee.push(() => D()), () => pl(() => {
      D(), D = P();
    });
  }, d = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  let u = null, p = null;
  const m = (P, D) => {
    P.disabled = !D, D ? P.removeAttribute("data-disabled") : P.setAttribute("data-disabled", "true");
  }, v = (P) => P === "width" ? f("canvas.widthPx") : P === "height" ? f("canvas.heightPx") : f(`canvas.side.${P.split(".")[1]}`);
  for (const P of xl) {
    const D = `canvas-${P.replace(".", "-")}`;
    Ee.push(Zt(i(`${D}-mount`), {
      id: D,
      label: () => v(P),
      value: bs(s, n, P),
      type: "number",
      step: "any",
      ...P.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(P) === H) return;
        const L = H;
        d.set(P, L), h.set(L, P), O();
      },
      onCommit: () => {
      }
    }));
  }
  const w = { margins: Ei(s, n, "margins"), bleed: Ei(s, n, "bleed") }, x = {}, y = Object.fromEntries(Zr.map((P) => [P, c(() => pa(i(`canvas-${P}-linked-mount`), {
    id: `canvas-${P}-linked`,
    label: () => f("canvas.sidesLinked"),
    checked: w[P],
    onChange(D) {
      if (w[P] = D, !D || Ei(s, n, P)) return;
      const H = Rn.filter((W) => !s.texts[`${P}.${W}`]?.bad), L = [x[P], ...H].find((W) => W && H.includes(W));
      if (!L) return;
      const V = bs(s, n, `${P}.${L}`);
      for (const W of Rn) S(`${P}.${W}`, V);
      q();
    }
  }))]));
  for (const P of Zr)
    Ee.push(St(i(`canvas-${P}-clear-mount`), {
      id: `canvas-${P}-clear`,
      label: () => f(Ai[P].clear),
      variant: "subtle",
      onClick() {
        for (const D of Rn) S(`${P}.${D}`, "");
        q();
      }
    }));
  function S(P, D) {
    const H = d.get(P);
    H && (H.value = D), nm(s, n, P, D, !1);
  }
  let j = "#ffffff", C = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", C = s.background?.transparent ?? n.background == null;
  };
  E();
  const I = c(() => Xb(i("canvas-background-paint"), {
    id: "canvas-background",
    label: f("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(P) {
      P === void 0 ? delete s.badColor : s.badColor = P, O();
    },
    onCommit(P) {
      j = P, C && (C = !1, A()), gu(s, n, j, C), O();
    }
  })), A = c(() => pa(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => f("canvas.transparentBackground"),
    checked: C,
    onChange(P) {
      C = P, P && s.badColor !== void 0 && (delete s.badColor, I()), gu(s, n, j, C), O();
    }
  }));
  let R = n.backgroundImage ?? null;
  const $ = c(() => hT(i("canvas-background-image-mount"), {
    assets: o,
    value: R,
    onChange(P) {
      R = P, be(P ? "set canvas background image" : "clear canvas background image", P ? { op: "updateCanvas", backgroundImage: P } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(P) {
      const D = R?.fit ?? "fill";
      xr("upload canvas background image", async (H, L) => {
        const { asset: V, revision: W } = await Cx(H, L, P);
        return Rr(H.project, at(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: D } }, Re(L), !1, W);
      }, t);
    }
  })), T = vT(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (P) => {
    s.anchor = P, O();
  });
  Ee.push(T.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  Mi?.document === t.document && (_.textContent = Mi.message, _.hidden = !1), Mi = null, Ee.push(St(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => f("canvas.reset"),
    title: () => f("canvas.resetHint"),
    disabled: !0,
    onMount: (P) => {
      p = P, O();
    },
    onClick: () => {
    }
  })), Ee.push(St(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => f("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (P) => {
      u = P, O();
    },
    onClick: () => {
    }
  }));
  function O() {
    if (!u || !p || d.size < xl.length) return;
    for (const [H, L] of d) {
      const V = cP(s, n, H);
      L.setCustomValidity(V ? f(PR[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : f("canvas.invalidColor")), B.disabled = !jl(s), T.setState(s.anchor ?? "top-left", !jl(s));
    const P = dP(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? f("canvas.transparentBackground") : typeof V == "string" ? V : f("paint.gradient");
        return `${f("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${f(Ai[H.split(".")[0]].label)} ` : ""}${v(H)}: ${ys(n, H) || "–"}`;
    }), D = P.length ? f("canvas.overtaken", { fields: P.join(", ") }) : "";
    z.textContent !== D && (z.textContent = D), z.hidden = !D, m(u, !kd(s)), m(p, !kd(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", O();
  }
  const F = (P) => {
    const D = P.target, H = D instanceof HTMLInputElement ? h.get(D) : void 0;
    if (H && D instanceof HTMLInputElement) {
      (P.type === "input" || !s.texts[H]?.bad) && nm(s, n, H, D.value, D.validity.badInput);
      const L = Zr.find((V) => H.startsWith(`${V}.`));
      if (L && P.type === "input" && (x[L] = H.split(".")[1]), L && w[L] && P.type === "input" && !D.validity.badInput)
        for (const V of Rn) `${L}.${V}` !== H && S(`${L}.${V}`, D.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (P) => {
    P.preventDefault();
    const D = s.badColor !== void 0;
    s = mu(), _.hidden = !0, D && I(), b.document?.id === t.document && N(b.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (P) => {
    if (P.preventDefault(), O(), !u || u.disabled || !a.reportValidity()) return;
    const D = uP(s, n);
    if (D) {
      _.textContent = f(
        D.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(D.total), size: le(D.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = mu(), el.set(H, t.document), n = Ob(n, [H]), q(), M(), be("update canvas", (V) => Zf(H, V.canvas), (V) => {
      el.delete(H);
      const Q = Ue(t) && jt?.target.document === t.document;
      Q && jt.keep(), r?.set(t.document, fP(H, r.get(t.document))), Q && (L && V instanceof ke && yr(V) && (Mi = { document: t.document, message: Fs(V) }), jt = null, it());
    }, t).finally(() => {
      el.delete(H) && b.document?.id === t.document && jt?.form.isConnected && jt.target.document === t.document && jt.follow(b.document);
    });
  });
  function M() {
    kd(s) ? r?.delete(t.document) : r?.set(t.document, structuredClone(s));
  }
  function N(P) {
    const D = { color: j, transparent: C }, H = n;
    n = Lm(P), $b(s, n);
    for (const [V, W] of d) {
      const Q = ys(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of Zr) {
      const W = Ei(s, n, V), Q = Rn.some((ee) => s.texts[`${V}.${ee}`]);
      W === w[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (w[V] = W, y[V]());
    }
    E(), !Rd(D.color, j) && !a.querySelector("[data-unapplied-paint]") && I(), D.transparent !== C && A();
    const L = n.backgroundImage ?? null;
    (!Rd(L, R) || !Rd(o, P.assets ?? [])) && (R = L, o = P.assets ?? [], $()), O();
  }
  jt = { target: t, form: a, follow: N, keep: M }, O(), e.append(a);
}
function ds(e, t) {
  const n = YT(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Vw.push(n.destroy), n.body;
}
const Bw = [], Ee = [], Vw = [];
let Bo = 0;
function Td(e, t, n, o, r, s, a, i, c = !1) {
  Ee.push(Xb(e, { id: t, label: n, value: o, disabled: r, onCommit: s, className: a, clear: i, compact: c }));
}
function Rd(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function $m(e, t) {
  const n = fN({ store: () => Fo }, (o) => {
    be("change font", { op: "update", id: e.id, fontFamily: o });
  });
  return Bw.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Om = "";
function RR(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Om && e.length === 1 && e[0]?.type === "text" && (nr("properties"), window.matchMedia("(max-width: 720px)").matches && !Uc() && Bn(!0)), Om = t;
}
let Al = !1;
const Ma = ZN(
  (e) => e instanceof Element && [k.inspector, k.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = zr(lt());
    return e && b.document ? { basis: e, doc: Dt(b.document) } : null;
  },
  () => {
    Al && (Al = !1, it());
  }
);
function IR(e, t) {
  const n = Ma.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return zr(e);
  const o = { ...n.basis, seen: new Map(n.basis.seen) }, r = b.document && Ue(e) ? Zo(Dt(b.document)) : /* @__PURE__ */ new Map(), s = Zo(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [h, u] = [s.get(i ?? ""), r.get(i ?? "")];
    if (!(!h || !u))
      for (const [p, m] of Object.entries(d))
        m !== null && typeof m == "object" && JSON.stringify(h[p]) !== JSON.stringify(u[p]) && (o.broken = !0);
  }
  return o;
}
function Zo(e) {
  return new Map(De(Ne(e)).map(({ layer: t }) => [t.id, t]));
}
let Ll = "", $l = null;
const Ol = (e = b.document) => `${b.project}
${e?.id}
${b.selection.join()}`, MR = "[data-inspector-field], [data-paint-solid]", $c = (e) => e instanceof HTMLElement && e.matches(MR) && !e.closest("form, .slot-row"), Aa = () => [k.inspector, k.advancedInspector, k.positionFields], AR = new qN(Aa);
function Hw(e = b.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !b.selection.length || Ll !== Ol(e)) return null;
  const n = ja(t, Aa());
  if (!n || n === t && !t.matches(lu)) return null;
  const o = Qe === t || n !== t || t.closest("[data-draft]") !== null, r = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!r?.value && document.getSelection()?.toString() === r.value, a = r && r.type !== "checkbox" && r.type !== "radio" ? r : null, i = em(n, Aa()), c = n === t ? null : Zh(n), d = c && em(t, [c]);
  return {
    field: t,
    home: n,
    waits: o,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const h = i(), u = d && h ? Zh(h) : null;
      return d ? u && d(u) : h;
    }
  };
}
const LR = ["text", "search", "url", "tel", "password", "textarea"];
function qw(e, t = 20) {
  const { all: n, start: o, end: r, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const h = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(h)) {
      (!h || h === document.body || h.matches("[data-paint-trigger]")) && requestAnimationFrame(() => qw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !LR.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(o ?? i.value.length, r ?? i.value.length), d && (i.type = c);
  }
}
function it(e = Hw()) {
  $l = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      $l = t, Oc(), k.positionFields.contains(t) || ii(kt());
      return;
    }
    t.addEventListener("focusout", (r) => r.stopPropagation()), t.matches("[data-paint-solid]") && pm(t.id);
  }
  const n = [];
  for (let r = t?.parentElement; r; r = r.parentElement) r.scrollHeight > r.clientHeight && n.push([r, r.scrollTop]);
  if (e && e.home !== t && hm(e.home.dataset.paintTrigger ?? null), $R(), pm(null), hm(null), !e || Ll !== Ol()) return;
  qw(e);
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
function $R() {
  const e = Ma.held();
  if (e && Ue(e.basis.target)) {
    Al = !0, Oc(), ii(kt());
    return;
  }
  Ma.drop(), Al = !1, pl(OR);
}
function OR() {
  Ll !== Ol() && tT(), Ll = Ol(), jt?.keep(), jt = null;
  for (const T of Bw.splice(0)) T.destroy();
  for (const T of Ee.splice(0)) T();
  for (const T of Vw.splice(0)) T();
  su(k.inspector), su(k.advancedInspector), k.inspector.replaceChildren(), k.advancedInspector.replaceChildren();
  let e = k.advancedInspector;
  const t = (T) => (e = ds(k.advancedInspector, T), e), n = kt(), o = n.length === 1 ? n[0] ?? null : null;
  RR(n);
  const r = n.map((T) => T.id).join(",");
  if (r !== km && (Ao.clear(), km = r), ii(n), k.inspector.hidden = n.length === 0, Oc(), n.length === 0) {
    const T = document.createElement("p");
    if (T.className = "empty-panel-copy", T.dataset.i18n = b.document ? "editor.setCanvasHint" : "editor.openProjectHint", T.textContent = f(b.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(T), b.document) {
      const B = ds(k.advancedInspector, "Canvas");
      TR(B);
      const z = lt();
      z && Ee.push(IN(ds(k.advancedInspector, "Guides"), (_) => {
        const O = fp(_, z);
        return O && bl(O);
      }, (_) => ve(_, "error"), ap.open));
    }
    return;
  }
  const s = n.some((T) => !Tt(T));
  let a = 0;
  const i = (T, B, z, _ = s, O = "toolbar-action", q, F = !1) => {
    const M = document.createElement("span");
    return M.className = "inspector-button-host", M.style.display = "contents", Ee.push(St(M, {
      id: `inspector-action-${++a}`,
      label: () => f(T),
      icon: B,
      className: O,
      iconOnly: F,
      tooltip: !0,
      disabled: _,
      onMount(N) {
        q?.(N);
      },
      onClick: z
    })), M;
  };
  if (o?.type === "text") {
    const T = document.createElement("label");
    T.className = "toolbar-field toolbar-font", T.append(Sm("editor.fontFamily")), T.firstElementChild?.classList.add("sr-only");
    const B = $m(o, s);
    T.append(B.root), k.inspector.append(T);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(Zt(z, {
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
      f("editor.textColour"),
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
      const M = {
        left: "editor.alignLeft",
        center: "editor.alignCenter",
        right: "editor.alignRight",
        justify: "editor.alignJustify"
      }[q], N = i(M, F, () => {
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
    T.className = "selection-label", n.length === 1 ? T.textContent = o?.type ?? f("editor.layerGeneric") : (T.dataset.i18nCount = "editor.layerCount", T.dataset.count = String(n.length), T.textContent = Fe("editor.layerCount", n.length)), k.inspector.append(T);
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
    jn("duplicate", c.map((T) => ({ op: "duplicate", id: T })));
  })), !o) {
    const T = document.createElement("p");
    T.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    T.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", T.textContent = z ? f("properties.mixedFonts") : f("editor.selectionCountHint", { count: n.length }), e.append(T);
    return;
  }
  const d = Cs(o);
  if (d) {
    const T = document.createElement("p");
    T.className = "guarded-note", T.textContent = d, e.append(T);
  }
  const h = (T, B, z, _ = "number", O, q, F = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ee.push(Zt(M, {
      id: q ?? `field-${T.replaceAll(".", "-")}`,
      label: () => f(T),
      value: B,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: O,
      scrub: T === "properties.fontSize" ? { min: 1 } : T === "properties.cornerRadius" || T === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const P = z(N);
        P && be(`change ${f(T)}`, P);
      }
    })), e.append(M);
  }, u = (T, B, z, _, O, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(Zt(F, {
      id: B,
      label: () => f(T),
      value: z,
      className: B,
      disabled: d !== null || q,
      options: _,
      onCommit: O
    })), e.append(F);
  }, p = (T, B, z, _, O) => {
    const q = document.createElement("div");
    q.className = "field paint-field", Td(
      q,
      B,
      f(T),
      z,
      d !== null,
      (F) => {
        const M = _(F);
        M && be(`change ${f(T)}`, M);
      },
      B,
      O ? {
        label: f("canvas.none"),
        className: O.className,
        title: f("canvas.removeColor", { label: f(T).toLowerCase() }),
        disabled: O.disabled,
        onClear: O.onClear
      } : void 0
    ), e.append(q);
  };
  if (o.type === "text") {
    e = t("Typography");
    const T = document.createElement("span");
    T.style.display = "contents", Ee.push(St(T, {
      id: "edit-layer-text",
      label: () => f("canvas.editText"),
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
        db(L, V);
      else {
        const W = document.createElement("span");
        W.className = "font-specimen-status", W.textContent = f("fonts.previewUnavailable"), L.append(W);
      }
      z.append(L);
    } else {
      const L = document.createElement("p");
      L.className = "current-font-status", L.dataset.i18n = "properties.fontMissing", L.textContent = f("properties.fontMissing");
      const V = document.createElement("span");
      V.style.display = "contents", Ee.push(St(V, {
        id: "install-fonts",
        label: () => f("fonts.installFonts"),
        className: "small",
        onClick: () => {
          He("fonts", () => Nr(!0), "read");
        }
      })), z.append(L, V);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(Sm("properties.font"));
    const F = $m(o, d !== null);
    q.append(F.root), e.append(q), h("properties.fontSize", String(o.fontSize), (L) => ({ op: "update", id: o.id, fontSize: Number(L) })), h("properties.lineHeight", String(o.lineHeight ?? 1.2), (L) => ({ op: "update", id: o.id, lineHeight: Number(L) })), h("properties.paragraphSpacing", String(o.paragraphSpacing ?? 0), (L) => ({ op: "update", id: o.id, paragraphSpacing: Number(L) }));
    const M = ub(o.fontFamily, Fo.faces);
    if (M.length) {
      const L = o.fontWeight ?? 400, V = o.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...M.filter((Q) => Q.style === V).map((Q) => Q.weight),
        L
      ])].sort((Q, ee) => Q - ee);
      u(
        "properties.weight",
        "font-weight",
        String(L),
        W.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          be("change Weight", { op: "update", id: o.id, fontWeight: Number(Q) });
        }
      );
    } else
      h("properties.weight", String(o.fontWeight ?? 400), (L) => ({ op: "update", id: o.id, fontWeight: Number(L) }));
    h("properties.letterSpacing", String(o.letterSpacing ?? 0), (L) => ({ op: "update", id: o.id, letterSpacing: Number(L) }));
    const N = o.fontStyle ?? "normal", P = o.fontWeight ?? 400, D = M.filter((L) => L.weight === P).map((L) => L.style === "oblique" ? "italic" : L.style), H = M.length ? [.../* @__PURE__ */ new Set([...D, N])] : [N];
    if (u(
      "properties.style",
      "font-style",
      o.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        be("change font style", { op: "update", id: o.id, fontStyle: L });
      }
    ), u(
      "properties.verticalAlign",
      "vertical-align",
      o.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        be("change vertical align", { op: "update", id: o.id, verticalAlign: L });
      }
    ), p(
      "properties.colour",
      "text-fill",
      o.color ?? "#000000",
      (L) => ({ op: "update", id: o.id, color: L })
    ), p(
      "properties.strokeColour",
      "text-stroke",
      o.stroke?.color ?? "#000000",
      (L) => Lo(`change ${f("properties.strokeColour")}`, o.id, (V) => ({ stroke: { width: 1, ...Yr(V), color: L } })),
      { className: "text-stroke-none", disabled: !o.stroke, onClear: () => {
        be("clear text stroke", { op: "update", id: o.id, stroke: null });
      } }
    ), h("properties.strokeWidth", String(o.stroke?.width ?? 1), (L) => Lo(`change ${f("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: "#000000", ...Yr(V), width: Number(L) } }))), b.project && b.document) {
      const L = Md(b.project, b.document, o), V = document.createElement("div");
      e.append(V), Ee.push(uT(V, {
        capture: L,
        layer: o,
        drafts: wr,
        disabled: d !== null,
        now: () => b.document?.id === L.document ? Md(L.project, b.document, o) : L,
        fonts: { store: () => Fo },
        submit: GR,
        reload: async () => {
          const W = await Et.outcome("reload runs", async () => {
            if (b.project !== L.project || b.document?.id !== L.document) throw new Error(f("runs.notSent"));
            const Q = await Ha(L.project, at(L));
            if (b.project !== L.project || b.document?.id !== L.document) throw new Error(f("runs.notSent"));
            const ee = De(Ne(Q)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(f("runs.notSent"));
            wr.set(Ic(L), Zb(Md(L.project, Q, ee))), Or(Q);
          }, { reads: !0 });
          return W.status === "refused" ? String(W.error) : null;
        }
      }));
    }
  }
  t("Transform");
  const m = document.createElement("div");
  m.className = "property-grid";
  const v = (T, B, z) => {
    const _ = `transform-${T.split(".").at(-1)}`, O = document.createElement("div");
    O.className = "field", Ee.push(Zt(O, {
      id: _,
      label: () => f(T),
      value: B,
      type: "number",
      scrub: T === "properties.opacity" ? { min: 0, max: 1, step: 0.01 } : T === "properties.width" || T === "properties.height" ? { min: 1 } : {},
      className: _,
      disabled: d !== null,
      onCommit(q) {
        const F = z(q);
        F && be(`change ${f(T)}`, F);
      }
    })), m.append(O);
  }, w = o.transform;
  if (v("properties.x", String(w.x), (T) => Dm(o, { x: Number(T) })), v("properties.y", String(w.y), (T) => Dm(o, { y: Number(T) })), v("properties.width", String(w.width), (T) => zm(o, { width: Number(T) })), v("properties.height", String(w.height), (T) => zm(o, { height: Number(T) })), v("properties.rotation", String(w.rotation ?? 0), (T) => ({ op: "rotate", id: o.id, degrees: Number(T) })), v("properties.opacity", String(o.opacity ?? 1), (T) => ({ op: "update", id: o.id, opacity: Number(T) })), e.append(m), (o.type === "image" || o.type === "svg") && (e = t("Media"), u(
    "properties.fit",
    "layer-fit",
    o.fit ?? "fill",
    jj.map((T) => ({ value: T, label: T })),
    (T) => {
      be("change fit", { op: "update", id: o.id, fit: T });
    }
  ), o.type === "image")) {
    const T = jm(o), B = rR(o), z = B?.width ?? null, _ = B?.height ?? null, O = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = O ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = f(F), e.append(q);
    const M = T ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (L, V, W, Q) => {
      h(L, String(W), (ee) => Q(Number(ee)), "number", void 0, V, !O);
    }, P = (L) => (V) => {
      !Number.isFinite(V) || (L === "width" || L === "height") && V <= 0 || be(`change ${f("canvas.cropX")}`, (W) => {
        const Q = Zo(W).get(o.id);
        if (Q?.type !== "image") return null;
        const ee = { ...M, ...jm(Q) ?? {}, [L]: V };
        return ee.width > 0 && ee.height > 0 ? { op: "update", id: o.id, crop: ee } : null;
      });
    };
    N("canvas.cropX", "crop-x", M.x, P("x")), N("canvas.cropY", "crop-y", M.y, P("y")), N("canvas.cropWidth", "crop-width", M.width, P("width")), N("canvas.cropHeight", "crop-height", M.height, P("height"));
    const D = document.createElement("div");
    D.className = "field";
    const H = document.createElement("span");
    H.style.display = "contents", Ee.push(St(H, {
      id: "clear-image-crop",
      label: () => f("canvas.clearCrop"),
      title: () => f("canvas.wholeImage"),
      className: "small crop-clear",
      disabled: d !== null || T === null,
      onClick: () => {
        be("clear crop", { op: "update", id: o.id, crop: null });
      }
    })), D.append(H), e.append(D);
  }
  const x = oj(o);
  if (x) {
    e = t("Generated");
    const T = document.createElement("p");
    if (T.className = "hint", T.dataset.i18n = "generated.inspectorHint", T.textContent = f("generated.inspectorHint"), e.append(T), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      u(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        dg.map((O) => ({ value: O, label: f(Rb[O]) })),
        (O) => {
          O !== _ && xr(
            "change chart type",
            (q, F) => Zp(
              q.project,
              at(q),
              o.id,
              { chartType: O },
              Re(F),
              dt(F)
            ),
            void 0,
            (q) => ve(f("generated.regeneratedVersion", { version: q.version }))
          );
        }
      );
    }
    const B = document.createElement("div");
    B.className = "field";
    const z = document.createElement("span");
    z.style.display = "contents", Ee.push(St(z, {
      id: "generated-layer-replace-spec",
      label: () => f("generated.replaceSpec"),
      title: () => f("generated.replaceSpecTitle"),
      className: "small",
      disabled: d !== null,
      onClick: () => {
        const _ = lt(), O = So("dialog", [o.id]);
        !_ || !O || uw.replace(x.kind, x.spec, (q) => "spec" in q ? Ex(
          "replace generated spec",
          _,
          O,
          (F, M) => Zp(
            F.project,
            at(F),
            o.id,
            { spec: q.spec },
            Re(M),
            dt(M)
          ),
          (F) => ve(f("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (o.type === "shape") {
    e = t("Shape");
    const T = Qu(o), B = o.stroke?.color ?? iw, z = o.stroke?.width ?? lw, _ = (L, V, W, Q, ee, ue) => {
      const pe = document.createElement("div");
      pe.className = "field shape-field";
      const Le = document.createElement("span");
      Le.dataset.i18n = L, Le.textContent = f(L);
      const se = document.createElement("span");
      se.className = "shape-paint", Td(
        se,
        V,
        f(L),
        W,
        d !== null,
        (X) => {
          const ae = ee(X);
          ae && be(`change ${f(L)}`, ae);
        },
        V,
        {
          label: f("canvas.none"),
          className: `small ${V}-none`,
          title: f("canvas.removeColor", { label: f(L).toLowerCase() }),
          disabled: !Q,
          onClear: () => {
            be(`clear ${f(L)}`, ue());
          }
        }
      ), Q || (se.title = f("canvas.noColor", { label: f(L).toLowerCase() })), pe.append(Le, se), e.append(pe);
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
      (L) => Lo(`change ${f("properties.stroke")}`, o.id, (V) => ({ stroke: { width: z, ...Yr(V), color: L } })),
      () => ({ op: "update", id: o.id, stroke: null })
    ), h(
      "properties.strokeWidth",
      String(z),
      (L) => Lo(`change ${f("properties.strokeWidth")}`, o.id, (V) => ({ stroke: { color: B, ...Yr(V), width: Number(L) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), T === "rect" && h(
      "properties.cornerRadius",
      String(rj(o)),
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
        V instanceof ke ? Fs(V) : String(V)
      ), it();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const M = o.shape, N = T === "path" && typeof M.d == "string" ? M.d : "";
    Ee.push(Zt(F, {
      id: "shape-path-d",
      label: () => f("canvas.pathData"),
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
      label: () => f("canvas.dashPattern"),
      type: "text",
      value: D,
      className: "shape-dash",
      placeholder: f("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const V = L.trim();
        Ao.delete("dash");
        const W = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (W.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          Ao.set("dash", f("canvas.dashPositiveError")), it();
          return;
        }
        if (W.length > Jp) {
          Ao.set("dash", f("canvas.dashMaxError", { count: Jp })), it();
          return;
        }
        Lo("change dash pattern", o.id, (Q) => ({
          stroke: { color: B, width: z, ...Yr(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), O(P, "dash"), e.append(P);
    const H = (L, V, W, Q) => {
      const ee = o.stroke?.[W], ue = typeof ee == "string" ? ee : null, pe = ue && !Q.includes(ue) ? [...Q, ue] : [...Q];
      u(L, V, ue ?? Q[0] ?? "", pe.map((Le) => ({ value: Le, label: Le })), (Le) => {
        Lo(`change ${f(L).toLowerCase()}`, o.id, (se) => ({
          stroke: { color: B, width: z, ...Yr(se), [W]: Le }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), T === "line") {
      const L = (V, W, Q) => {
        const ee = M[Q], ue = typeof ee == "string" && ee !== "none" && !["arrow", "circle"].includes(ee) ? ["none", "arrow", "circle", ee] : ["none", "arrow", "circle"];
        u(
          V,
          W,
          typeof ee == "string" ? ee : "none",
          ue.map((pe) => ({ value: pe, label: pe })),
          (pe) => {
            be(`change ${f(V).toLowerCase()}`, {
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
  const y = oR(o), S = [...nR];
  y && !S.includes(y) && S.push(y), u("properties.clip", "clip-shape", y ?? "none", ["none", ...S].map((T) => ({ value: T, label: T })), (T) => {
    if (T === (y ?? "none")) return;
    const B = T === "none" ? null : T === "rect" ? { shape: "rect", cornerRadius: xm(o) } : { shape: T };
    be("change clip", { op: "update", id: o.id, clip: B });
  }), y === "rect" && h(
    "properties.clipRadius",
    String(xm(o)),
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
    O.className = "field checkbox", Ee.push(pa(O, {
      id: B,
      label: () => f(T),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        be(f(T).toLowerCase(), { op: "update", id: o.id, [z]: q });
      }
    })), j.append(O);
  };
  C("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", o.transform.flipHorizontal ?? !1), C("properties.flipVertical", "flip-vertical", "flipVertical", o.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const E = o.blendMode ?? "normal", I = (T) => {
    be("change blend mode", { op: "update", id: o.id, blendMode: T });
  };
  u(
    "properties.blendMode",
    "blend-mode",
    E,
    pg.map((T) => ({ value: T, label: () => f(`blend.${T}`) })),
    I
  ), Ee.push(Qb(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: I
  })), DR(k.advancedInspector, o, d !== null), zR(k.advancedInspector, o, d !== null), FR(k.advancedInspector, o);
  const A = document.createElement("div");
  A.className = "property-flags";
  const R = document.createElement("div");
  R.className = "field checkbox", Ee.push(pa(R, {
    id: "layer-visible",
    label: () => f("properties.visible"),
    checked: o.visible ?? !0,
    disabled: d !== null,
    onChange: (T) => {
      be("show/hide", { op: "setVisible", id: o.id, visible: T });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(pa($, {
    id: "layer-locked",
    label: () => f("properties.locked"),
    checked: o.locked ?? !1,
    disabled: Cs(o, !0) !== null,
    onChange: (T) => {
      be(T ? "lock layer" : "unlock layer", { op: "setLocked", id: o.id, locked: T });
    }
  })), A.append(R, $), e.append(A);
}
function Id(e) {
  const t = da.find((n) => n === e);
  return t ? f(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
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
function DR(e, t, n) {
  const o = t.effects ?? [], r = ds(e, "Effects"), s = (u) => {
    Lo("effects", t.id, (p) => {
      const m = p.effects ?? [];
      if (m.map(({ type: v }) => v).join() !== o.map(({ type: v }) => v).join()) throw new ke("versionConflict", "edit not made", null);
      return { effects: u(m) };
    });
  };
  for (const [u, p] of o.entries()) {
    const m = document.createElement("div");
    m.className = "effect-row", m.dataset.effect = p.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = Id(p.type), da.some((j) => j === p.type) && (v.dataset.i18n = `effects.${p.type}`), m.append(v);
    const w = dj(p);
    w.length > 1 && m.classList.add("multi");
    const x = (j) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const E = `effect-${t.id}-${u}-${j.name}`;
      return Ee.push(Zt(C, {
        id: E,
        label: () => `${Id(p.type)} ${j.name === "degrees" ? f("effects.degrees") : p.type === "invert" && j.name === "amount" ? f("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (I) => {
          I.dataset.field = j.name;
        },
        onCommit: (I) => {
          const A = j.kind === "color" ? I.trim() : Number(I);
          typeof A == "number" && !Number.isFinite(A) || s((R) => R.map(($, T) => T === u ? { ...$, [j.name]: A } : $));
        }
      })), C;
    };
    if (w.length === 1 && w[0])
      m.append(x(w[0]));
    else if (w.length > 1) {
      const j = document.createElement("span");
      j.className = "effect-fields";
      for (const C of w) {
        const E = document.createElement("label");
        E.className = "effect-field";
        const I = document.createElement("span");
        I.textContent = C.name, E.append(I, x(C)), j.append(E);
      }
      m.append(j);
    }
    const y = (j) => {
      s((C) => {
        const E = [...C], I = E[u], A = E[j];
        return !I || !A || (E[u] = A, E[j] = I), E;
      });
    }, S = (j, C, E, I, A) => {
      const R = document.createElement("span");
      return R.style.display = "contents", Ee.push(St(R, {
        id: `effect-action-${t.id}-${u}-${j}`,
        className: j,
        label: C,
        title: C,
        icon: E,
        disabled: I,
        onClick: A
      })), R;
    };
    m.append(
      S("small effect-up", f("effects.moveUp", { effect: p.type }), "ph-arrow-up", n || u === 0, () => y(u - 1)),
      S("small effect-down", f("effects.moveDown", { effect: p.type }), "ph-arrow-down", n || u === o.length - 1, () => y(u + 1)),
      S("small effect-remove", f("effects.remove"), "ph-trash", n, () => s((j) => j.filter((C, E) => E !== u)))
    ), r.append(m);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (u) => Lo("effects", t.id, (p) => ({ effects: [...p.effects ?? [], uj(u)] }));
  let c = da[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Zt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => f("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: da.map((u) => ({ value: u, label: () => Id(u) })),
    onCommit: (u) => {
      c = u;
    }
  }));
  const h = document.createElement("span");
  h.style.display = "contents", Ee.push(St(h, {
    id: `effect-add-${t.id}`,
    className: "effect-add",
    icon: "ph-plus",
    label: () => f("effects.add"),
    disabled: n,
    onClick: () => {
      const u = k.advancedInspector.querySelector(".effect-chooser");
      u && (c = u.value), i(c);
    }
  })), a.append(d, h), r.append(a), Ee.push(Qb(r, { kind: "effects", disabled: n, choose: i }));
}
function zR(e, t, n) {
  const o = ds(e, "Presets");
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
    d.style.display = "contents", Ee.push(St(d, {
      id: `preset-apply-${++Bo}`,
      label: () => f("common.apply"),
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
    const h = document.createElement("span");
    h.style.display = "contents", Ee.push(St(h, {
      id: `preset-remove-${++Bo}`,
      label: () => f("common.delete"),
      className: "small",
      onClick: () => {
        be(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(h), o.append(i);
  }
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(St(s, {
    id: `preset-save-${++Bo}`,
    label: () => f("presets.saveStyle"),
    onClick: () => {
      const a = So("dialog", [t.id]);
      Qa("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        ko(a, () => {
          be(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Vj(t) }
          });
        });
      });
    }
  })), r.append(s), o.append(r);
}
function FR(e, t) {
  const n = ds(e, "Slots");
  for (const i of b.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const h = document.createElement("span");
    h.style.display = "contents", Ee.push(St(h, {
      id: `slot-edit-${++Bo}`,
      label: () => f("common.edit"),
      className: "small slot-edit",
      title: () => f("slots.editHint", { name: i.name }),
      onMount(p) {
        p.dataset.slot = i.name, p.dataset.slotName = i.name;
      },
      onClick: () => _R(c, i)
    })), c.append(h);
    const u = document.createElement("span");
    u.style.display = "contents", Ee.push(St(u, {
      id: `slot-remove-${++Bo}`,
      label: () => f("common.remove"),
      className: "small",
      onClick: () => {
        be(`remove slot ${i.name}`, {
          op: "removeSlot",
          name: i.name
        });
      }
    })), c.append(u), n.append(c);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  let r = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(Zt(s, {
    id: `slot-kind-${++Bo}`,
    label: () => f("slots.kind"),
    value: r,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      r = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(St(a, {
    id: `slot-offer-${++Bo}`,
    label: () => f("slots.offer"),
    onClick: () => {
      const i = So("dialog", [t.id]), c = r;
      Qa("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        ko(i, () => {
          be(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), o.append(s, a), n.append(o);
}
function _R(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), o = document.createElement("span"), r = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, o, r, s, a]) d.style.display = "contents";
  e.append(n, o, r, s, a);
  const i = ++Bo;
  Ee.push(Zt(n, {
    id: `slot-edit-name-${i}`,
    label: () => f("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(Zt(o, {
    id: `slot-edit-kind-${i}`,
    label: () => f("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(Zt(r, {
    id: `slot-edit-layer-${i}`,
    label: () => f("slots.layerId"),
    title: () => f("slots.layerIdHint"),
    value: t.layer,
    className: "slot-edit-layer",
    onCommit: () => {
    }
  }));
  const c = (d) => {
    const h = e.querySelector(".slot-edit-name")?.value.trim() ?? "";
    if (!(d && !h)) {
      if (delete e.dataset.draft, Qe = null, !d) {
        it();
        return;
      }
      be(`update slot ${t.name}`, {
        op: "updateSlot",
        name: t.name,
        slot: {
          name: h,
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
    label: () => f("common.save"),
    className: "small slot-edit-save",
    onClick: () => c(!0)
  })), Ee.push(St(a, {
    id: `slot-edit-cancel-${i}`,
    label: () => f("common.cancel"),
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
async function BR() {
  if (!b.project) return;
  const e = ++Lu, t = await aj(b.project);
  e === Lu && (An = t, Fr(), Ut(), Nl());
}
function Ww(e) {
  return b.document ? Zo(b.document).get(e.id) ?? e : e;
}
function Dm(e, t) {
  const { x: n, y: o } = Ww(e).transform, r = (t.x ?? n) - n, s = (t.y ?? o) - o;
  return r === 0 && s === 0 ? null : { op: "move", id: e.id, dx: r, dy: s };
}
function zm(e, t) {
  const n = Ww(e).transform, { width: o, height: r } = { width: n.width, height: n.height, ...t };
  return o === n.width && r === n.height ? null : { op: "resize", id: e.id, width: o, height: r };
}
function VR(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((o) => o !== "op" && o !== "id" && o !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const wn = /* @__PURE__ */ new Set(), xn = /* @__PURE__ */ new Set(), tl = /* @__PURE__ */ new WeakMap();
function Dt(e) {
  let t = tl.get(e);
  return t || (t = structuredClone(e), bg(t, dt(e)), tl.set(e, t), tl.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  Et.writing && e.preventDefault();
});
function Ps(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", dt(e) ?? String(Re(e))]]);
  const o = new Map(De(Ne(e)).map((a) => [a.layer.id, a])), r = /* @__PURE__ */ new Map(), s = (a) => (r.has(a) || r.set(a, [...o.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), r.get(a));
  return new Map(t.map((a) => {
    const i = [], c = o.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = o.get(d.parent ?? "")) {
      const { id: h, transform: u, visible: p, locked: m, protected: v, readOnly: w } = d.layer;
      if (i.push([h, u, p, m, v, w]), d === c) continue;
      const { clip: x, opacity: y, blendMode: S, effects: j } = d.layer;
      i.push(n ? [x, y, S, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function zr(e, t = null, n = !1) {
  if (!e || !b.document || !Ue(e)) return null;
  const o = Dt(b.document);
  return { target: e, ids: t, content: n, seen: Ps(o, { ids: t, content: n }), broken: !1, checked: o };
}
function Hs(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = Ps(t, e);
  return [...e.seen].every(([o, r]) => r && n.get(o) === r) ? (e.checked = t, !0) : !1;
}
function Uw() {
  return [...[...wn].map(({ basis: e }) => e), ...xn, ...Ss.commands().map(({ basis: e }) => e), Ma.held()?.basis, b.drag?.basis, Lt?.basis].filter((e) => e != null);
}
function Kw(e, t) {
  if (e.id === t.id) {
    for (const n of Uw()) {
      if (n.broken || n.target.project !== b.project || n.target.document !== t.id) continue;
      const o = Ps(e, n), r = Ps(t, n);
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
function So(e, t = b.selection) {
  const n = tn.get(e);
  n && xn.delete(n), tn.delete(e);
  const o = zr(lt(), [...t], !0);
  return o && (tn.set(e, o), xn.add(o)), o;
}
function ko(e, t, n = "content") {
  if (!e) return !1;
  const o = b.document && Ue(e.target) ? Dt(b.document) : null, r = o && Ps(o, e);
  if (!(o && r && (n === "page" || (n === "layers" ? [...r.values()].every(Boolean) : Hs(e, o)))))
    return Dl(e), Wt("command", new ke(o ? "versionConflict" : b.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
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
  Object.assign(e, { seen: Ps(Dt(b.document), e), broken: !1, checked: null });
  const t = tn.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && Dl(t);
}
function Oc() {
  const e = kt(), t = Ss.held();
  t || (k.deleteLayer.disabled = e.length === 0 || e.some((s) => !Tt(s)), k.groupLayers.disabled = e.length < 2 || e.some((s) => !Tt(s)));
  const n = tn.get("tools");
  if (!e.length) {
    n && xn.delete(n), tn.delete("tools"), t || El.set([], !1);
    return;
  }
  const r = n && n.ids?.join() === b.selection.join() && Ue(n.target) ? n : So("tools");
  t || El.set(Vc(e, r), e.some((s) => !!s.protected));
}
function HR(e) {
  const t = tn.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, o = Vc(kt(), n).find((r) => r.kind === "item" && r.key === e.dataset.selectionAction);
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
function ri(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Ou(e) {
  if (wn.delete(e), e.dropped = !0, !ri(e) || !e.basis) return;
  const t = new Map(b.document && Ue(e.target) ? De(Ne(b.document)).map(({ layer: r, parent: s }) => [r.id, s]) : []), n = (r, s) => {
    for (let a = r; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, o = [...wn];
  for (const r of Uw()) {
    if (r.broken || r.target.project !== e.target.project || r.target.document !== e.target.document) continue;
    const s = o.find((a) => a.basis === r);
    (s?.layers ?? r.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (r.broken = !0, s && Ou(s));
  }
}
function yp(e) {
  const t = [...wn].filter((o) => o.target.project === b.project && o.target.document === e.id && ri(o));
  if (!t.length && !tl.has(e)) return !1;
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
function Ts(e, t, n = IR(e, t)) {
  const o = { target: e, operations: t, layers: qR(t), basis: n, dropped: !1, started: ++ow, selection: b.selection, opened: Uo, button: wo() };
  return wn.add(o), b.document && Ue(e) && ri(o) && yp(b.document) && gt(), o;
}
function qR(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: o } = t;
    return [n, ...Array.isArray(o) ? o : []].filter((r) => typeof r == "string");
  }))];
}
async function WR(e, t) {
  const n = wn.has(e) && ri(e);
  if (Ou(e), !b.document || !Ue(e.target) || (n && (un(), yp(b.document), Ut(), gt(), b.drag && (b.drag.previewActive = !1), nx()), it(), yr(t) && !Cg(t) && !(t instanceof ke && t.code === "versionConflict"))) return;
  let o;
  try {
    o = await Gw(e.target);
  } catch {
    return;
  }
  if (t instanceof Fa) {
    t.pageRead = !0;
    for (const r of [...wn])
      r.target.project === e.target.project && r.target.document === e.target.document && r.basis && !Hs(r.basis, o) && Ou(r);
  }
}
async function Gw(e) {
  const t = await Ha(e.project, at(e));
  return Ue(e) && Or(t), Dt(t);
}
async function UR(e, t, n = () => !0) {
  if (e.dropped) throw new ke("editDropped", "an edit before this one was not saved", null);
  const { target: o, basis: r } = e, s = !!r?.ids;
  let a, i;
  try {
    i = Dt(iR(o));
    const c = (d) => {
      if (!r) throw new ke("editNotSentPage", "edit not sent", null);
      if (!Hs(r, d) || !n(d)) throw new ke(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(o, i);
        break;
      } catch (h) {
        if (!s || d === 0 || !(h instanceof ke && h.code === "versionConflict")) throw h;
        i = await Gw(o), c(i);
      }
  } catch (c) {
    throw await WR(e, c), c;
  }
  if (wn.delete(e), a.created?.length && Ue(o) && KR(e) && (b.selection = Yw = a.created, Ro(e.button)), !a.document) await $u(i, a, () => Rt());
  else if (Ue(o)) {
    const { document: c } = a;
    await $u(i, a, async () => Or(c));
  }
  return a;
}
let Yw = null;
function KR(e) {
  if (Qt.isOpen() || Va() || fr.isOpen() || b.editingText) return !1;
  if (b.selection === Yw) return !0;
  const t = new Set(De(b.document ? Ne(b.document) : []).map(({ layer: n }) => n.id));
  return b.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function si(e, t, n, { key: o = null, needs: r, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await Et.enqueue({
    label: e,
    coalesceKey: o,
    edits: t.target.project,
    run: async () => {
      const d = await UR(t, n, r);
      c = !0, (s || !Ea || t.started > rw) && (Ea = !1, s ? s(d) : ve(f("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof ke && d.code === "editDropped") && !i && Wt(e, d), t.opened && Dl(t.opened);
      const u = tn.get("tools");
      u && t.layers.some((p) => u.ids?.includes(p)) && Dl(u), a?.(d);
    },
    onSuperseded: () => {
      wn.delete(t);
    }
  }), c;
}
function Md(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Re(t), revision: dt(Dt(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function GR(e) {
  const t = lT(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const o = await Et.outcome("apply runs", async () => {
    const r = e.capture;
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    const s = De(Ne(b.document)).find((d) => d.layer.id === r.layer)?.layer;
    if (!s || Cs(s)) throw new Error(f("runs.notSent"));
    const a = Dt(b.document), i = await Rr(r.project, at(r), t, r.version, !1, r.revision ?? null);
    n = !0;
    const c = i.document ?? await Ha(r.project, at(r));
    if (b.project !== r.project || b.document?.id !== r.document) throw new Error(f("runs.notSent"));
    wr.delete(Ic(r)), Kw(a, c), Or(c), ve(f("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return o.status === "applied" ? { status: "applied" } : (Wt("apply runs", o.error), { status: n ? "committed" : o.error instanceof ke && !Cg(o.error) ? "refused" : "unknown", error: n ? f("runs.committed") : o.error instanceof ke ? Fs(o.error) : `${f("runs.failed")} ${String(o.error)}` });
}
function YR(e, t) {
  if (t.op === "rename") return (Zo(e).get(t.id)?.name ?? "") === (t.name ?? "");
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = Zo(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([o, r]) => o === "op" || (o === "fill" || o === "color" ? Gb(n[o], r) : JSON.stringify(n[o]) === JSON.stringify(r))) : !1;
}
async function be(e, t, n, o = lt(), r) {
  if (!o) return;
  const s = typeof t == "function";
  await si(
    e,
    Ts(o, s ? [] : [t], r),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || YR(i, c) ? { version: Re(i), revision: dt(i) ?? void 0 } : Rr(a.project, at(a), c, Re(i), !1, dt(i));
    },
    { key: s || r ? null : VR(t), onRefusal: n }
  );
}
async function XR(e, t) {
  await jn(e, t);
}
async function jn(e, t, n = lt(), o, r) {
  !n || t.length === 0 || await si(
    e,
    Ts(n, t, o),
    (s, a) => Rg(s.project, at(s), e, t, Re(a), dt(a)),
    { needs: r }
  );
}
function Xw(e) {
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
    ...Xw(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !JR(b.drag)) {
    On !== null && un(), Du(b.drag);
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
function JR(e) {
  return e.mode !== "move" || !b.document || Na === null || On !== Re(b.document) ? !1 : (e.adoptedDelta = Na, e.previewActive = !0, Fc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function bp(e) {
  return !b.project || !b.document ? null : `${b.project}:${Jn}:${[...e].sort().join(",")}`;
}
function Jw() {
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
  Jw();
  const n = b.project, o = Re(b.document), r = Dr(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return sn = s, s.pending = Promise.all([
    cl(vr(n, o, r, { exclude: e, encode: "fast" })),
    cl(vr(n, o, r, { only: e, encode: "fast" }))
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
  ur = [], On = null, Na = null, Jw();
}
function La(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function Dc(e) {
  return !e.cancelled && e.generation === sp && Ue(e) && b.document !== null && e.basis !== null && Hs(e.basis, Dt(b.document));
}
function $a(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function kr() {
  const e = b.drag?.mode === "resize" ? b.drag : Lt;
  e && (e.cancelled = !0, sp += 1, b.drag === e && (b.drag = null), Lt = null, $a(e), un(), delete k.canvas.dataset.resizePreview, gt());
}
function pn() {
  const e = b.drag;
  if (!e || e.mode === "resize") return kr();
  e.cancelled = !0, b.drag = null, $a(e), e.adoptedDelta ? Fc(e, 0, 0) : un(), gt();
}
function Zw(e, t, n) {
  const o = B1(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: La(e), centre: e.alt },
    e.origins
  ), r = e.measurement;
  return o && r?.height !== void 0 && r.width === o.width && r.epoch === e.epoch && !La(e) && (o.y += (o.height - r.height) / 2, o.height = r.height), o && Object.values(o).every(Number.isFinite) ? o : null;
}
function Qw(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : nb(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function ZR(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || La(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const o = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = o, o.pending = Pg(e.project, n.id, t.width).then((r) => {
    if (!Dc(e) || e.measurement !== o || e.epoch !== o.epoch || La(e)) return;
    const s = Math.max(1, Math.ceil(r.height));
    Number.isFinite(s) && (o.height = s, b.drag === e && zc(e));
  }).catch(() => {
  });
}
function la(e) {
  (e.previewActive || On !== null || document.querySelector(".drag-preview-image")) && un(), e.previewActive = !1, k.canvas.dataset.resizePreview = "handles-only";
}
function zl(e) {
  if (!b.document || e.cancelled || !Dc(e)) return;
  const t = e.next, n = V1(b.document, e.ids), o = t ? Qw(e, t) : [], r = o.some(({ origin: h, next: u }) => [
    { x: h.absoluteX, y: h.absoluteY, width: h.width, height: h.height },
    u
  ].some((p) => {
    const m = Uf({ ...p, rotation: h.rotation });
    return m.x < 0 || m.y < 0 || m.x + m.width > b.document.canvas.width || m.y + m.height > b.document.canvas.height;
  })), s = k.canvasImage.getBoundingClientRect(), a = s.width === b.document.canvas.width && s.height === b.document.canvas.height, i = [...wn].some((h) => Ue(h.target) && ri(h));
  if (!t || !n || r || !a || i) {
    la(e);
    return;
  }
  const c = sn;
  if (!c || c.key !== bp(e.ids) || !c.baseUrl) {
    la(e), wp(e.ids).then(() => {
      b.drag === e && zl(e);
    });
    return;
  }
  if (!c.items) {
    la(e), c.itemsPending ??= (async () => {
      const h = [];
      try {
        for (const u of n) h.push({ id: u.id, url: await cl(vr(e.project, e.version, Dr(), { only: [u.id], encode: "fast" })) });
        if (sn !== c) {
          for (const u of h) URL.revokeObjectURL(u.url);
          return;
        }
        c.items = h, b.drag === e && zl(e);
      } catch {
        for (const u of h) URL.revokeObjectURL(u.url);
      }
    })();
    return;
  }
  const d = c.items.map((h) => {
    const u = o.find(({ origin: p }) => p.id === h.id);
    return H1(
      u.origin.layer,
      { x: u.origin.absoluteX, y: u.origin.absoluteY, width: u.origin.width, height: u.origin.height },
      u.next
    );
  });
  if (d.some((h) => !h)) {
    la(e);
    return;
  }
  if (!e.previewActive) {
    const h = document.createElement("img");
    h.id = "drag-preview-base", h.className = "drag-preview-image", h.alt = "", h.src = c.baseUrl, h.style.objectFit = "contain", k.overlay.before(h);
    for (const u of c.items) {
      const p = document.createElement("img");
      p.className = "drag-preview-image drag-preview-selection", p.dataset.resizePreviewItem = u.id, p.alt = "", p.src = u.url, p.style.objectFit = "contain", k.overlay.before(p);
    }
    k.canvasImage.classList.add("drag-preview-hidden"), ur = [c.baseUrl, ...c.items.map((u) => u.url)], e.previewActive = !0;
  }
  for (let h = 0; h < c.items.length; h += 1) {
    const u = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[h].id)}"]`), p = d[h];
    u.style.transformOrigin = "0 0", u.style.transform = `matrix(${p[0]},${p[1]},${p[2]},${p[3]},${p[4] * s.width / b.document.canvas.width},${p[5] * s.height / b.document.canvas.height})`;
  }
  k.canvas.dataset.resizePreview = "items";
}
function zc(e) {
  if (!Dc(e)) {
    jp(e);
    return;
  }
  const t = Zw(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    la(e);
    return;
  }
  ZR(e, t);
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
function ex(e) {
  const t = b.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), pn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const o = n || e.ctrlKey || e.metaKey;
    return o !== t.free && (t.free = o, Rs(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (tx(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), Rs(t), !0);
}
function tx(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function QR() {
  const e = Cr(), t = Vs(), n = k.canvas.getBoundingClientRect(), o = xp(), r = Math.floor((e.left + t.left - n.left) * o), s = Math.floor((e.top + t.top - n.top) * o);
  return {
    x: r,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * o) - r,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * o) - s
  };
}
function Fm(e) {
  const { snap: t, guides: n, margins: o } = Tr();
  if (!b.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const r = up(b.document), s = QR(), a = `${Jn}:${n}:${o}:${Object.values(s).join()}:${r === b.document.canvas ? "" : JSON.stringify(r.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: Bb({ canvas: r, layers: Ne(b.document), moving: new Set(e.ids), guides: n, margins: o, view: s }) }), e.snap.lines;
}
function _m({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const o = Bb({ canvas: n.canvas, layers: Ne(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((r) => LP(o, r));
  };
}
function eI(e) {
  if (!b.document || !Ue(e)) return !1;
  const t = De(Ne(b.document)), n = e.ids.flatMap((o) => {
    const r = t.find(({ layer: h }) => h.id === o), s = r ? vp(t, r.parent) : null;
    if (!r || !s || !Tt(r.layer)) return [];
    const { x: a, y: i, width: c, height: d } = r.layer.transform;
    return [{ layer: r.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, Xw(n)), !0);
}
function jp(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  b.drag ? pn() : kr(), !t && (sw(), ve(f("status.layersChanged"), "error"));
}
function nx() {
  const e = b.drag ?? Lt;
  if (!(!e || !b.document)) {
    if (!e.basis || !Hs(e.basis, Dt(b.document)) || !eI(e)) {
      jp(e);
      return;
    }
    if (e.version = Re(b.document), e.snap = void 0, b.drag !== e) return zc(e);
    !e.previewActive && e.mode !== "resize" && wp(e.ids).then(() => {
      b.drag === e && Du(e);
    }), e.moved && Rs(e);
  }
}
let ta = { key: "", nodes: [] };
function ox(e) {
  if (!b.document) return;
  const { canvas: t } = b.document, n = e.map(({ axis: o, at: r }) => `${o}${r}`).join();
  if (!(n === ta.key && ta.nodes.every((o) => o.isConnected))) {
    for (const o of ta.nodes) o.remove();
    ta = { key: n, nodes: e.map(({ axis: o, at: r }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${o}`, s.dataset.position = String(r), s.dataset.paper = pj(t.background) ? "dark" : "light", s.style[o === "vertical" ? "left" : "top"] = Ng(t, { axis: o, position: r }), s;
    }) }, k.overlay.append(...ta.nodes);
  }
}
function Rs(e, t) {
  if (!b.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && tx(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= AP)) return;
  const n = k.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const o = xp(), { start: r } = e, s = (d, h, u, p) => o === r.scale ? (d - h - (u - p)) * o : (d - u) * o - (h - p) * r.scale;
  let a = s(e.pointer.x, e.startX, n.left, r.left), i = s(e.pointer.y, e.startY, n.top, r.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = $P(e.box, a, i, Fm(e), am * o));
  else if (e.mode === "resize") {
    const d = Fm(e);
    d && ({ dx: a, dy: i, marks: e.marks } = OP(e.box, e.handle ?? "se", a, i, { ratio: La(e), centre: e.alt }, d, am * o));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, h = { x: (e.startX - r.left) * r.scale - d.x, y: (e.startY - r.top) * r.scale - d.y };
    e.turn = (Math.atan2(h.y + i, h.x + a) - Math.atan2(h.y, h.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Fc(e, a, i), e.mode === "resize") {
    if (b.drag !== e) return;
    e.marks = e.next ? DP(e.next, e.marks) : [];
  }
  ox(e.marks);
  const c = k.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / b.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / b.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function rx(e) {
  if (!b.document || e.length < 2) return [...e];
  const t = new Map(De(Ne(b.document)).map(({ layer: n, parent: o }) => [n.id, o]));
  return e.filter((n) => {
    for (let o = t.get(n); o; o = t.get(o)) if (e.includes(o)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  b.drag && e.pointerId === b.drag.pointerId && Rs(b.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = b.drag;
  if (!t || e.pointerId !== t.pointerId || (Rs(t, e), b.drag !== t)) return;
  if (ox([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, zc(t), b.drag = null, Lt = t, $a(t), await t.measurement?.pending, Lt !== t) return;
    if (!Dc(t)) {
      jp(t);
      return;
    }
    if (t.invalid) {
      kr();
      return;
    }
    const s = Zw(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      kr();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Lt = null, un(), gt();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of Qw(t, s)) {
      const d = c.x - i.absoluteX, h = c.y - i.absoluteY;
      (d !== 0 || h !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: h }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Lt = null, !a.length) {
      un(), gt();
      return;
    }
    On = t.previewActive ? t.version + 1 : null, Na = null, await jn("resize selection", a, t, t.basis, _m(t)), delete k.canvas.dataset.resizePreview;
    return;
  }
  b.drag = null, $a(t);
  const { x: n, y: o } = t.lastDelta ?? { x: 0, y: 0 }, r = t.mode === "move" ? n === 0 && o === 0 ? [] : rx(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: o })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!r.length) {
    On === null && un();
    return;
  }
  On = Re(b.document) + 1, Na = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + o } : null, jn(t.mode === "move" ? "move selection" : "rotate selection", r, t, t.basis, _m(t));
});
window.addEventListener("pointercancel", (e) => {
  b.drag?.pointerId === e.pointerId && pn();
});
window.addEventListener("lostpointercapture", (e) => {
  b.drag?.pointerId === e.pointerId && pn();
}, !0);
window.addEventListener("blur", pn);
function Is() {
  if (!b.document) return [];
  const e = De(Ne(b.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!zn().includes(t.id)) return [];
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
function Bm(e = Is()) {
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
function sx(e = Is()) {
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
function tI() {
  const e = Cr();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function ax() {
  if (!b.document) return;
  El.reposition(), k.stageViewport.classList.add("has-canvas"), k.stageViewport.classList.toggle("at-fit", b.zoom === null), k.stage.classList.add("has-canvas");
  const e = Vs(), t = Kf(b.document.canvas, b.zoom ?? ni(e)), n = Cr();
  Mu = { width: n.width, height: n.height };
  const o = cb(n, e, $w, window.devicePixelRatio || 1), r = Sw(o, jw(t));
  pp = { insets: e, margins: r, pasteboard: o }, Rl = t.scale, pr = t, Sr = { x: e.left + r.left, y: e.top + r.top }, k.canvas.style.width = `${t.width}px`, k.canvas.style.height = `${t.height}px`, k.canvas.style.margin = `${r.top}px ${r.right}px ${r.bottom}px ${r.left}px`, k.canvas.style.setProperty("--canvas-scale", String(t.scale)), k.stage.style.width = `${e.left + r.left + t.width + r.right + e.right}px`, k.stage.style.height = `${e.top + r.top + t.height + r.bottom + e.bottom}px`, kw(t);
}
function nI() {
  k.stageViewport.classList.remove("has-canvas", "at-fit"), k.stage.classList.remove("has-canvas"), k.stage.style.width = "", k.stage.style.height = "", k.canvas.style.margin = "";
}
let Ld = null;
function oI() {
  const e = window.devicePixelRatio || 1;
  if (Ld?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Ld = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Ld;
}
function rI() {
  if (!b.document) return { x: 0, y: 0 };
  const e = Vs(), t = Kf(b.document.canvas, b.zoom ?? ni(e));
  return {
    x: e.left + (k.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (k.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function kp(e) {
  const t = window.devicePixelRatio || 1, n = (o) => Math.round(o * t) / t;
  k.stageViewport.scrollLeft = n(Sr.x - e.x), k.stageViewport.scrollTop = n(Sr.y - e.y), co = { left: k.stageViewport.scrollLeft, top: k.stageViewport.scrollTop }, Bs(!0);
}
function ai() {
  if (!b.document || !co) return !1;
  const e = k.stageViewport.scrollLeft, t = k.stageViewport.scrollTop;
  return Math.abs(e - co.left) < 0.75 && Math.abs(t - co.top) < 0.75 ? !1 : (co = { left: e, top: t }, b.pan = { x: Sr.x - e, y: Sr.y - t }, !0);
}
function Cp(e) {
  const t = e === null ? f("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  k.zoomValue.textContent !== t && (k.zoomValue.textContent = t);
}
function Ms() {
  b.document && (eo(), ai(), ax(), kp(b.pan ?? rI()), Cp(b.zoom), k.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: le(Math.round(ni() * 100)) }) : f("canvas.zoomResetFit"), Bs());
}
function _c() {
  !b.document || k.canvas.hidden || (b.zoom === null && (b.pan = null), Ms(), Co());
}
function ix() {
  go !== 0 && window.cancelAnimationFrame(go), go = 0, Ot = null, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), window.clearTimeout(Wo), Wo = 0, ti.clearWaiting(), io.clearWaiting(), Au = null, co = null, pp = null, pr = null, qt.layout(null), Mn();
}
function Co() {
  window.clearTimeout(Wo), Wo = window.setTimeout(() => {
    Wo = 0, eo(), ER(), Bs(), Mn();
  }, xR), Mn();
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
  const n = oi();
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
function lx(e) {
  const t = pp;
  if (!t || !b.document) return;
  const n = e.zoomed ? Kf(b.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let o = e.view, r = t.margins;
  if (e.zoomed && b.zoom === null) {
    const i = oI();
    o = { ...o, width: Math.max(1, o.width - i.x), height: Math.max(1, o.height - i.y) }, r = cb(o, t.insets, $w, window.devicePixelRatio || 1);
  } else e.zoomed && (r = t.pasteboard);
  e.zoomed && "scale" in n && (r = Sw(r, jw(n)));
  const s = eN(o, n, t.insets, r), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function cx() {
  go === 0 && (go = window.requestAnimationFrame(() => {
    go = 0, sI();
  }));
}
function sI() {
  const e = Ot;
  e && (k.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Cp(e.zoom), Bs(!0));
}
function aI(e, t, n) {
  const o = Bc();
  o && (dx(o, o.zoom * e, t, n), cx(), Co());
}
function dx(e, t, n, o) {
  const r = yl(t), s = r / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = o - e.top - (o - e.top - e.y) * s, e.zoom = r, e.zoomed = !0), lx(e);
}
function iI(e, t) {
  const n = Bc();
  if (!n) {
    k.stageViewport.scrollLeft -= e, k.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && pR(), n.x += e, n.y += t, lx(n), cx(), Co();
}
function eo() {
  const e = Ot;
  e && (e.stale && Bc(), Ot = null, go !== 0 && window.cancelAnimationFrame(go), go = 0, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), b.document && (e.zoomed && (b.zoom = e.zoom), b.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, ax(), kp(b.pan), Cp(b.zoom), k.zoomValue.title = b.zoom === null ? f("canvas.zoomFitPercent", { percent: le(Math.round(ni() * 100)) }) : f("canvas.zoomResetFit"), Mn()));
}
function qs(e, t = tI()) {
  if (!b.document) return;
  if (eo(), e === null) {
    b.zoom = null, b.pan = null, Ms(), Co();
    return;
  }
  const n = Bc();
  n ? (dx(n, e, t.x, t.y), n.zoomed = !0, n.zoom = yl(n.zoom), eo()) : (b.zoom = yl(e), Ms()), Co();
}
function Er(e, t = wo()) {
  const n = lt();
  if (!b.document || !n) return;
  const o = De(Ne(b.document)), r = o.find(({ layer: y }) => y.id === e), s = r?.layer;
  if (s?.type !== "text" || !Tt(s)) return;
  const a = gp(o, r?.parent ?? null), i = zr(n);
  if (!a || !i) return;
  k.overlay.querySelector(".inline-text-editor")?.remove();
  const c = lI(n, s.id), d = Li.get(c), h = d !== void 0 && d.from !== s.text, u = document.createElement("textarea");
  u.className = "inline-text-editor", u.value = d?.text ?? s.text, u.setAttribute("aria-label", f("canvas.editText")), u.dataset.i18nAttr = "aria-label:canvas.editText", u.style.left = `${(s.transform.x + a.x) / b.document.canvas.width * 100}%`, u.style.top = `${(s.transform.y + a.y) / b.document.canvas.height * 100}%`, u.style.width = `${s.transform.width / b.document.canvas.width * 100}%`, u.style.height = `${s.transform.height / b.document.canvas.height * 100}%`, u.style.transformOrigin = "center", u.style.transform = `rotate(${s.transform.rotation ?? 0}deg)`, u.style.fontFamily = s.fontFamily, u.style.fontSize = `max(12px, calc(${s.fontSize}px * var(--canvas-scale, 1)))`, u.style.lineHeight = String(s.lineHeight ?? 1.2), u.style.textAlign = s.align ?? "left", u.style.color = tR(s.color) ?? "#000000", k.overlay.append(u);
  const p = document.createElement("p");
  h && (p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert"), p.dataset.i18n = "status.textDraftOld", p.textContent = f("status.textDraftOld"), p.style.left = u.style.left, p.style.top = u.style.top, u.setAttribute("aria-describedby", p.id), k.overlay.append(p));
  const m = b;
  m.editingText = { id: s.id, original: s.text }, xn.add(i), Ro(t), u.focus(), u.select();
  let v = !1, w = d !== void 0;
  u.addEventListener("input", () => {
    w = !0;
  });
  const x = (y) => {
    if (v) return;
    v = !0;
    const S = u.value;
    if (u.remove(), p.remove(), m.editingText = null, Fl = null, xn.delete(i), y === "leave" && h && S !== s.text) {
      Li.set(c, { text: S, from: d.from }), ve(f("status.textKept"), "error"), gt();
      return;
    }
    if (Li.delete(c), y === "discard" || !w) return gt();
    const j = wo();
    be("edit text", { op: "update", id: s.id, text: S }, (C) => {
      const E = b.document && Ue(n) ? b.document : null, I = E && De(Ne(E)).find((A) => A.layer.id === s.id)?.layer;
      if (!(I?.type === "text" && I.text === S)) {
        if (E && !I) {
          ve(f("status.textLayerGone", { text: S }), "error");
          return;
        }
        Li.set(c, { text: S, from: s.text }), I?.type === "text" && !b.drag && !Lt && !b.editingText && !Et.size && Er(I.id, j), b.editingText?.id !== s.id ? ve(f("status.textKept"), "error") : C instanceof ke && C.code === "versionConflict" && ve(f("status.textKeptOpen"), "error");
      }
    }, n, i);
  };
  Fl = () => x("leave"), u.addEventListener("keydown", (y) => {
    y.key === "Escape" ? (y.preventDefault(), x("discard")) : y.key === "Enter" && (y.ctrlKey || y.metaKey) && (y.preventDefault(), x("save"));
  }), u.addEventListener("blur", () => x("leave"));
}
let Fl = null;
const Li = /* @__PURE__ */ new Map(), lI = (e, t) => `${e.project}
${e.document}
${t}`;
function ii(e) {
  let t = Va() ? tn.get("popover") : void 0;
  const n = b.document;
  if (t && !(n && Ue(t.target) && De(Ne(n)).some(({ layer: r }) => t.ids.includes(r.id))) && (Ig(!1), t = void 0), !t) return pl(() => Vm(e, null));
  const o = Uo;
  Uo = t;
  try {
    pl(() => Vm(kt(), t));
  } finally {
    Uo = o;
  }
}
function Vm(e, t) {
  for (const s of $d) s();
  $d = [];
  const n = Is(), o = Bm(n);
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
      disabled: e.some((h) => !Tt(h)) || i === "rotation" && e.length > 1,
      onCommit: (h) => {
        const u = Number(h);
        Number.isFinite(u) && !ko(t, () => d(u)) && it();
      }
    }), d = (h) => {
      const u = Is(), p = Bm(u), m = kt();
      if (!p) return;
      const v = i === "rotation" ? m[0]?.transform.rotation ?? 0 : p[i];
      if (Math.round(v * 10) / 10 !== h)
        if (i === "x" || i === "y") {
          const w = i === "x" ? h - p.x : 0, x = i === "y" ? h - p.y : 0;
          jn("position selection", m.map((y) => ({ op: "move", id: y.id, dx: w, dy: x })));
        } else if (i === "rotation" && m[0])
          be("rotate layer", { op: "rotate", id: m[0].id, degrees: h });
        else {
          if (i === "width" && m.length === 1 && m[0]?.type === "text") {
            const { id: y, transform: { height: S } } = m[0], j = Math.max(1, h);
            xr("resize text box", async (C, E) => {
              const I = await Pg(C.project, y, h).then((A) => Math.max(1, Math.ceil(A.height)), () => S);
              return Rg(
                C.project,
                at(C),
                "resize text box",
                [{ op: "resize", id: y, width: j, height: I }],
                Re(E),
                dt(E)
              );
            });
            return;
          }
          const w = {
            ...p,
            width: i === "width" ? Math.max(1, h) : p.width,
            height: i === "height" ? Math.max(1, h) : p.height
          }, x = [];
          for (const y of u) {
            const S = u.length === 1 ? {
              x: y.x,
              y: y.y,
              width: i === "width" ? w.width : y.width,
              height: i === "height" ? w.height : y.height
            } : nb(y, p, w), j = S.x - y.x, C = S.y - y.y;
            (j || C) && x.push({ op: "move", id: y.layer.id, dx: j, dy: C }), x.push({
              op: "resize",
              id: y.layer.id,
              width: S.width,
              height: S.height
            });
          }
          jn("resize selection", x);
        }
    };
    $d.push(c);
  }
}
let $d = [];
function Eo(e) {
  const t = e ?? !Va();
  if (Ig(t), !t) return;
  So("popover"), ii(kt());
  const o = k.inspector.querySelector(".position-button")?.getBoundingClientRect(), r = k.inspector.getBoundingClientRect().left + 8, s = k.structure.getBoundingClientRect().left, a = (o?.right ?? r + 320) - 320;
  k.positionPopover.style.left = `${Math.max(r, Math.min(s - 332, a))}px`, k.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (o?.bottom ?? 100) + 8)}px`, k.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const ux = "assemblash-layer-clipboard-v1";
function _l() {
  if (!b.project || !b.document || zn().length === 0) return !1;
  const e = De(Ne(b.document)), t = new Set(zn()), n = e.filter(({ layer: o, parent: r }) => t.has(o.id) && (!r || !t.has(r))).map(({ layer: o }) => structuredClone(o));
  return sessionStorage.setItem(ux, JSON.stringify({ project: b.project, layers: n })), ve(Fe("editor.copiedLayers", n.length)), n.length > 0;
}
function fx() {
  if (!b.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(ux) ?? "null");
    return e?.project === b.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function px() {
  const e = fx();
  if (!e || !b.project) {
    ve(f("editor.nothingToPaste"), "error");
    return;
  }
  jn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: b.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function Bl(e = "delete selection") {
  const t = kt();
  t.length === 0 || t.some((n) => !Tt(n)) || jn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function $i(e) {
  const t = zn()[0];
  if (!b.document || !t || zn().length !== 1) return;
  const n = (o) => {
    const r = De(Ne(o)), s = r.find(({ layer: u }) => u.id === t);
    if (!s || !Tt(s.layer)) return null;
    const a = s.parent ? r.find(({ layer: u }) => u.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Ne(o), c = i.findIndex((u) => u.id === t), d = i.length - 1, h = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return h === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: h } : { at: "root", index: h } };
  };
  !wn.size && !n(b.document) || be(`send ${e}`, n);
}
function Oa(e, t) {
  Ro(), Qt.open(Vc(kt(), So("menu")), e, t);
}
function Vc(e, t) {
  const n = e.length > 0 && e.every(Tt), o = e.length === 1 ? e[0] : null, r = [], s = (c, d, h, u = !1, p) => {
    r.push({ kind: "item", key: c, icon: d, disabled: u, run: () => {
      ko(t, h, p);
    } });
  }, a = () => {
    r.push({ kind: "separator" });
  };
  o?.type === "text" && (s("context.editText", "ph-pencil-simple", () => Er(o.id), !n, "layers"), a()), s("context.cut", "ph-scissors", () => {
    _l() && Bl("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    _l();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", px, !fx(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    jn("duplicate", e.map((c) => ({ op: "duplicate", id: c.id })));
  }, !n), s("context.delete", "ph-trash", () => Bl(), !n), a(), s("context.bringFront", "ph-arrow-line-up", () => $i("front"), !o || !n), s("context.bringForward", "ph-arrow-up", () => $i("forward"), !o || !n), s("context.sendBackward", "ph-arrow-down", () => $i("backward"), !o || !n), s("context.sendBack", "ph-arrow-line-down", () => $i("back"), !o || !n), a(), s("context.group", "ph-stack", () => {
    be("group", { op: "group", ids: e.map((c) => c.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    o && be("ungroup", { op: "ungroup", id: o.id });
  }, o?.type !== "group" || !n);
  const i = e.length > 0 && e.every((c) => c.locked);
  return s(i ? "context.unlock" : "context.lock", i ? "ph-lock-open" : "ph-lock", () => {
    const c = e.filter((d) => !!d.locked === i).map((d) => ({ op: "setLocked", id: d.id, locked: !i }));
    o && c[0] ? be(i ? "unlock layer" : "lock layer", c[0]) : c.length && jn(i ? "unlock layers" : "lock layers", c);
  }, !e.length || e.some((c) => Cs(c, !0) !== null)), s(o?.visible === !1 ? "context.show" : "context.hide", o?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    o && be(o.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: o.id, visible: o.visible === !1 });
  }, !o || !n), s("context.rename", "ph-pencil-simple", () => {
    o && jI(o.id);
  }, !o || !n, "layers"), a(), s("context.alignLeft", "ph-align-left-simple", () => Xr("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Xr("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Xr("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Xr("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Xr("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Xr("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    be("distribute horizontally", { op: "distribute", ids: e.map((c) => c.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    be("distribute vertically", { op: "distribute", ids: e.map((c) => c.id), axis: "vertical" });
  }, !n || e.length < 3), r;
}
function Xr(e) {
  if (!b.document) return;
  const t = kt(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    be("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const o = sx(Is());
  if (!o) return;
  let r = 0, s = 0;
  e === "left" && (r = -o.x), e === "centerHorizontal" && (r = b.document.canvas.width / 2 - (o.x + o.width / 2)), e === "right" && (r = b.document.canvas.width - (o.x + o.width)), e === "top" && (s = -o.y), e === "centerVertical" && (s = b.document.canvas.height / 2 - (o.y + o.height / 2)), e === "bottom" && (s = b.document.canvas.height - (o.y + o.height)), (r !== 0 || s !== 0) && be("align layer to canvas", { op: "move", id: t[0].id, dx: r, dy: s });
}
function Vl(e) {
  pn(), He("open", () => di(e), "read");
}
const li = /* @__PURE__ */ new Map();
let hx = [];
function Hc(e) {
  return e.record.state.document?.name ?? li.get(e.id) ?? e.id;
}
const mx = Z("project-tabs-root"), mr = new tw(mx, () => !Et.active && dw()), cI = RP({
  images: mr,
  activate: (e) => {
    de.active?.id !== e && (pn(), He("switch tab", () => di(e), "read"));
  },
  close: (e) => {
    pn(), He("close tab", () => uI(e));
  },
  move: (e, t) => {
    de.move(e, t) && (Cn(), yo());
  }
}, mx);
function Cn() {
  cI.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Hc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), k.home.setAttribute("aria-pressed", String(de.active === null));
}
async function dI(e) {
  const n = (await sg(e)).pages.map((s) => s.project), o = wP(n, de.all.map((s) => s.id));
  if (o.kind === "empty") {
    ve(f("pageSets.empty", { set: e }), "error");
    return;
  }
  if (o.kind === "tooMany") {
    ve(f("pageSets.tooMany", { set: e, count: o.count, max: o.max }), "error");
    return;
  }
  const r = [];
  try {
    for (const s of o.toOpen) r.push([s, await af(s, Qo(s))]);
  } catch (s) {
    for (const [a] of r) await Eg(a).catch(() => !1);
    throw s;
  }
  ci();
  for (const [s, a] of r) {
    const { entry: i } = de.open(s, () => op(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(o.order), de.setGroup(e, o.pages), await As(de.find(o.pages[0])), yo(), ve(f("pageSets.opened", { set: e, count: o.pages.length }));
}
let zu = Promise.resolve();
function gx(e) {
  e.layerQuery = xs, e.historySnapshot = An, e.activeDock = js, e.addSection = k.addPanel.classList.contains("collapsed") ? null : za, e.templateDraft = xo.draft(), e.templateOpen = e.addSection === "add-template-section" && k.openTemplates.hidden, jt?.keep();
}
Kn.configure({
  status: lp,
  discard: Db,
  canSave: mP,
  failedWrites: () => ku,
  async save(e, t) {
    const n = await Et.outcome("save tabs", async () => {
      if (ku !== t || b.drag || Lt || b.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...wr.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      eo(), ai(), de.active && gx(de.active.record);
      const o = vx();
      await zu, await kg(o);
      const r = Qf(await hg());
      if (r.active !== o.active || JSON.stringify(r.projects) !== JSON.stringify(o.projects))
        throw new Error("the workspace did not confirm the open tabs");
      hP({
        identity: e,
        active: o.active,
        home: !de.active,
        runs: [...wr.values()],
        tabs: de.all.map(({ id: s, changed: a, group: i, record: c }) => {
          if (!c.state.document) throw new Error("tab still loading");
          const { selection: d, zoom: h, pan: u } = c.state, p = c.templateDraft, m = c.state.document.id;
          return {
            id: s,
            document: m,
            changed: a,
            group: i,
            selection: d,
            zoom: h,
            pan: u,
            layerQuery: c.layerQuery,
            activeDock: c.activeDock,
            addSection: c.addSection,
            templateOpen: c.templateOpen,
            canvas: c.canvasDrafts.get(m),
            pageCanvases: [...c.canvasDrafts].filter(([v]) => v !== m),
            template: p ? { ...p, values: [...p.values] } : void 0
          };
        })
      });
    }, { background: !0 });
    if (n.status !== "applied") throw n.error;
  }
});
function vx() {
  const e = de.serialize();
  return e.active === null && fn !== null && de.has(fn) && (e.active = fn), e;
}
function yo() {
  const e = vx();
  zu = zu.then(() => kg(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ci() {
  Gn.close(), PI(), Fl?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  pn(), jo.cancel(), eo(), ai(), ix(), gx(t), b.drag = null, Qt.close(), Eo(!1), un(), yx(), Ji++, Iu++, Lu++, Ao.clear();
}
function yx() {
  Ml(null), Qi = null, delete k.canvasImage.dataset.previewName, Il = null, vo = null, Ns();
}
function gr(e) {
  e?.id !== b.project && lo.close(), de.activate(e?.id ?? null), e && (of(e.id), Dn.snapshot().visible && (Dn.hide(), za === "add-fonts-section" && _n()), k.canvasEmpty.hidden = !0), fn = null;
  const t = e?.record;
  if (b = t?.state ?? np(null), iu(null), Wb(b.document), jg(b.project, b.document), xs = t?.layerQuery ?? "", An = t?.historySnapshot ?? null, js = t?.activeDock ?? "layers", t && !Hm) {
    Hm = !0;
    const n = oa("view");
    if ((n === "history" || n === "activity" || n === "properties") && (js = n), !hn()) {
      const o = oa("drawer");
      o === "closed" ? t.addSection = null : o && Da.some(([r]) => r === o) && (t.addSection = o);
    }
    k.structure.classList.toggle("dock-closed", oa("dock") === "closed"), k.dockToggle.setAttribute("aria-expanded", String(Wc())), _u = oa("panels") === "hidden";
  }
  if (Fr(), tr.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) _n();
    else if (t.addSection !== za || k.addPanel.classList.contains("collapsed")) {
      const n = Da.find(([o]) => o === t.addSection);
      n && Us(n[0], n[2]);
    }
  }
  Cn();
}
async function di(e) {
  const t = de.active, n = fn;
  if (e && !de.has(e) && !Tp()) return;
  if (t && t.id === e) {
    b.selection = [], un(), await Fu();
    return;
  }
  if (ci(), e === null) {
    gr(null), fs(), yo();
    return;
  }
  const o = de.find(e);
  if (o) {
    await As(o), yo();
    return;
  }
  const { entry: r } = de.open(e, () => op(e));
  try {
    gr(r), await Fu();
  } catch (s) {
    throw de.close(r.id), gr(null), fn = n, t && de.has(t.id) ? await As(t).catch(() => fs()) : fs(), s;
  }
  Cn(), yo();
}
async function As(e) {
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
  await xo.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Kc(t.templateOpen), qc(), Cn(), ve(f("projects.opened", { name: Hc(e) }));
}
async function uI(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Hc(t), o = de.active === t;
  o && ci();
  const { next: r } = de.close(e);
  fn === e && (fn = de.all[0]?.id ?? null), mr.forget(e), Cn();
  const s = rf(e);
  o && await Dw(), await s, dp(e), await Eg(e), o && (r ? await As(r) : (gr(null), fs())), yo(), ve(f("tabs.closed", { name: n }));
}
async function fI(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && ci();
  const { next: o } = de.close(e);
  fn === e && (fn = de.all[0]?.id ?? null), mr.forget(e), rf(e), dp(e), Jl(e, null), n && (o ? await As(o) : (gr(null), fs())), Cn(), yo();
}
async function pI(e, t, n) {
  const o = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : Qf(t);
  for (const s of o.projects)
    if (!(de.has(s) || e && e.size <= Oo && !e.has(s)))
      try {
        const a = await af(s, await Mc(s));
        qa(s, at({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => op(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : yl(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((h) => ({ ...h, key: xu().key })), wr.set(Ic(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const r = de.find(o.active) ?? de.all[0];
  try {
    await As(r);
  } catch (s) {
    Wt("open", s);
  }
  Cn(), yo();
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
    const r = li.get(b.project) ?? b.project;
    if (!window.confirm(f("projects.recoverLockConfirm", { pid: o, tab: r }))) throw t;
    await ij(b.project, o), await Rt(), ve(f("projects.recovered"));
  }
  if (await xo.projectChanged(e), qc(), Cn(), ve(f("projects.opened", { name: b.document?.name ?? b.project ?? "" })), b.project)
    try {
      const t = await lj(b.project);
      if (t.reclaimedLock) {
        const { pid: n, host: o } = t.reclaimedLock;
        ve(
          f("projects.reclaimedLock", { pid: n, host: o })
        );
      }
    } catch (t) {
      console.error("could not check for an automatically reclaimed lock", t);
    }
}
k.reload.addEventListener("click", () => {
  He("reload", async () => {
    await Rt(), ve(f("projects.refreshed"));
  }, "read");
});
k.newProject.addEventListener("click", () => {
  tr.setOpen(!1), mw.open();
});
let fn = null;
async function bx() {
  const e = de.active;
  e && (ci(), gr(null), fn = e.id, fs());
}
function Ep() {
  if (!de.active) {
    k.canvasEmpty.scrollTop = 0;
    return;
  }
  pn(), He("home", bx, "read");
}
k.home.addEventListener("click", Ep);
Z("home-logo").addEventListener("click", Ep);
k.agents.addEventListener("click", () => {
  Nu.open();
});
const Da = [
  ["add-text-section", "toolbar.textButton", k.addText],
  ["add-shape-section", "toolbar.elementsButton", k.addShape],
  ["add-upload-section", "toolbar.uploadsButton", k.addImage],
  ["add-template-section", "toolbar.templatesButton", k.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", k.addFonts]
];
function wx(e) {
  for (const t of [k.selectTool, k.addText, k.addShape, k.addImage, k.templatesToggle, k.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let za = "add-text-section", Hm = !1, _u = !1;
function hn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Wc() {
  return hn() ? k.structure.classList.contains("mobile-open") : !k.structure.classList.contains("dock-closed");
}
function Bn(e) {
  e && Ws(!1, !1), hn() ? k.structure.classList.toggle("mobile-open", e) : (k.structure.classList.toggle("dock-closed", !e), b.project && $s("dock", e ? "open" : "closed")), k.dockToggle.setAttribute("aria-expanded", String(Wc()));
}
function Uc() {
  return k.workspace.classList.contains("panels-hidden");
}
function Bu() {
  Ro(), Ws(!Uc());
}
function Ws(e, t = !0) {
  if (e === Uc() || e && k.canvas.hidden) return;
  const n = document.activeElement, o = k.templatesPanel, r = n instanceof HTMLElement && [k.addPanel, k.structure, k.inspector, document.getElementById("selection-tools-root"), k.selectTool.closest(".toolrail"), k.positionPopover, o].some((s) => s?.contains(n));
  k.workspace.classList.toggle("panels-hidden", e), b.project && $s("panels", e ? "hidden" : "shown"), U0(e), e && (Eo(!1), o.classList.contains("open") && (xo.setOpen(!1), k.openTemplates.hidden = !1), r && (k.canvas.hidden ? k.panelsToggle.getClientRects().length > 0 ? k.panelsToggle : k.home : k.canvas).focus()), t && ve(e ? f("panels.hiddenStatus", { keys: vg("panels.toggle") }) : f("panels.shownStatus"));
}
let ga = null;
function Us(e = "add-text-section", t = k.addText) {
  Ws(!1, !1), za = e, b.project && !hn() && $s("drawer", e), ks.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !k.addPanel.contains(n) ? ga = n : (k.addPanel.classList.contains("collapsed") || !ga) && (ga = t), k.addPanel.classList.remove("collapsed"), hn() && Bn(!1);
  const o = Da.find(([r]) => r === e)?.[1] ?? "toolbar.textButton";
  k.addPanelTitle.dataset.i18n = o, k.addPanelTitle.textContent = f(o);
  for (const [r] of Da) {
    const s = document.getElementById(r);
    s && (s.hidden = r !== e);
  }
  Kc(e === "add-template-section"), k.addPanel.scrollTop = 0, wx(t);
}
function Kc(e = !0) {
  const t = e && xo.isVisible();
  xo.setOpen(t), k.openTemplates.hidden = t;
}
function _n() {
  b.project && !hn() && $s("drawer", "closed"), ks.setVisible(!1), k.addPanel.classList.add("collapsed"), wx(k.selectTool);
}
function hI() {
  const e = ga;
  _n(), ga = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : k.canvas.hidden || k.canvas.focus();
}
k.addPanelClose.addEventListener("click", _n);
k.addText.addEventListener("click", () => Us("add-text-section", k.addText));
k.addShape.addEventListener("click", () => Us("add-shape-section", k.addShape));
k.addImage.addEventListener("click", () => Us("add-upload-section", k.addImage));
k.templatesToggle.addEventListener("click", () => Us("add-template-section", k.templatesToggle));
k.addFonts.addEventListener("click", () => {
  He("fonts", () => Nr(), "read");
});
async function Nr(e = !1) {
  Us("add-fonts-section", k.addFonts), await ks.reload(), e && ks.focusInstall();
}
async function mI(e) {
  try {
    return ((await ag()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Np extends Error {
}
async function gI(e) {
  const t = lt();
  if (!t) return;
  const n = wo();
  await si(`add ${e}`, Ts(t, []), (o, r) => vI(e, o, r), {
    done: ({ created: o }) => {
      const r = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ve(f("editor.addedText", { preset: f(r) }));
      const [s] = o ?? [];
      s && b.selection.join() === s && Er(s, n);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (o) => {
      o instanceof Np && Nr(!0).catch((r) => Wt("fonts", r));
    }
  });
}
async function vI(e, t, n) {
  const o = await Sj(), r = (e === "caption" ? await mI(o) : void 0) ?? o[0];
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
async function yI(e, t, n) {
  const o = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], r = {
    x: Math.round((n.canvas.width - o.width) / 2),
    y: Math.round((n.canvas.height - o.height) / 2),
    width: o.width,
    height: o.height
  }, s = e === "line" ? { stroke: { color: iw, width: lw } } : { fill: rp }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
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
async function bI(e, t, n) {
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
  o && gI(o);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    xr(
      `add ${s}`,
      (i, c) => yI(s, i, c),
      r,
      () => ve(f("editor.addedShape", { kind: f(a) }))
    );
  }
  s === "path" && r && Qa("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    xr("add path", (i, c) => bI(a, i, c), r, () => ve(f("editor.addedPath")));
  });
});
k.undo.addEventListener("click", () => xx("undo"));
k.redo.addEventListener("click", () => xx("redo"));
let qm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? qm = t : (t || qm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function xx(e) {
  if (lo.isOpen() || !b.project) return;
  const t = Et.lastWrite, n = lo.count(), o = [...Zi].filter((a) => a.project === b.project).at(-1), r = o && o.direction !== e ? o : null, s = { project: b.project, direction: e, done: !1 };
  Zi.add(s), Nl(), $r(e, async (a) => {
    t?.failed || lo.count() !== n || r && !r.done || (await wI(a, e), s.done = lo.count() === n);
  }, !0, !0).finally(() => {
    Zi.delete(s), Nl();
  });
}
async function wI(e, t) {
  const n = en.get(e);
  for (let o = 0; o < 2; o++) {
    const r = n?.next(t);
    if (r && "take" in r)
      try {
        return await Sx(e, t, r.take);
      } catch (a) {
        if (!jx(a)) throw a;
      }
    const s = await Vu(e);
    if (!n?.find(s)) return Hu(e, t, s);
  }
  Hu(e, t, await Vu(e));
}
function jx(e) {
  return e instanceof ke && e.code === "historyStepChanged";
}
async function Vu(e) {
  const t = await kj(e);
  if (!t || t.undoStep === void 0) throw new ke("editorTooOld", "no steps", null);
  return t;
}
function Hu(e, t, n, o = !1) {
  if (b.project !== e) return;
  const r = t === "undo" ? n.undoStep : n.redoStep;
  if (!r) {
    en.get(e)?.none(t), ve(f(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === r.pageId);
  ap.close(), lo.ask({
    direction: t,
    project: e,
    changed: o,
    transaction: r.transaction,
    text: () => ({
      change: wN(r),
      page: r.pageId === void 0 ? f("steps.pageList") : s < 0 ? f("steps.otherPage") : f("pages.pageName", { index: s + 1 }),
      by: en.get(e)?.isOwn(r.transaction) ? f("activity.you") : xN(r)
    }),
    confirm: () => {
      $r(t, async (a) => {
        if (a === e)
          try {
            await Sx(e, t, r.transaction);
          } catch (i) {
            if (!jx(i)) throw i;
            Hu(e, t, await Vu(e), !0);
          }
      }, !0, !0);
    }
  }), He("follow", () => Rt(), "background");
}
async function Sx(e, t, n) {
  const o = qo(), r = jr(), s = b.document && Dt(b.document), a = await Cj(e, t, n);
  if (await Mc(e), b.project !== e) return;
  const i = st.get(e)?.root, c = i && r ? Ej(i, o, qo(), r, a.pageId ?? null) : null;
  if (c?.list) {
    Tw(e, o, qo()), await Rt(c.page), ve(f(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ve(f(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== r) await Lc(c.page);
  else {
    const d = s && a.version === Re(s) + (t === "undo" ? -1 : 1);
    await $u(d ? s : null, a, () => Rt());
  }
}
k.exportButton.addEventListener("click", () => Gn.open());
Nj((e, t) => qu(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), lt);
Pj(xI);
function xI(e) {
  xr(
    "add asset",
    (t, n) => kx(t, n, e, dt(n)),
    void 0,
    (t) => ve(f("uploads.addedVersion", { name: Hj(e), version: t.version }))
  );
}
function kx(e, t, n, o, r = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = _1(n, t.canvas), c = {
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
async function Cx(e, t, n) {
  const { asset: o, version: r, previousRevision: s, revision: a } = await Zu(e.project, at(e), n);
  if (!s || !a) throw new ke("editorTooOld", "no revision", null);
  if (r !== Re(t) || s !== dt(t)) throw new ke("versionConflict", "edit not made", null);
  return { asset: o, revision: a };
}
function Ex(e, t, n, o, r) {
  return new Promise((s, a) => {
    const i = () => !!(n && b.document && Ue(t) && !Hs(n, Dt(b.document)));
    let c = n ? null : Ts(t, []);
    if (n && !ko(n, () => {
      c = Ts(t, []);
    })) return a(new Error(f(i() ? "status.dialogOld" : b.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    si(e, c, o, {
      done: r,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? f("status.dialogOld") : d instanceof ke ? d.code === "malformedRequest" ? d.message : Fs(d) : d instanceof Fa ? pw(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = lt();
  if (!e) {
    ve(f("generated.needsProject"), "error");
    return;
  }
  uw.insert((t) => Ex("insert generated layer", e, null, async (n, o) => {
    const r = await Tj(n.project, at(n), t, Re(o), dt(o));
    return { ...r, created: [r.layer] };
  }, (n) => ve(f("generated.addedVersion", { version: n.version }))));
});
function qu(e, t, n, o = lt()) {
  e && xr(t === "svg" ? "add vector" : "add image", async (r, s) => {
    k.uploadFeedback.textContent = f("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Cx(r, s, e);
    return kx(r, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
  }, o, (r) => {
    ve(f("uploads.addedVersion", { name: e.name, version: r.version }));
  }).then((r) => {
    k.uploadFeedback.textContent = f(r ? "uploads.added" : "uploads.failed", { name: e.name });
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
function jI(e) {
  const t = wo(), n = () => document.querySelector(`#layers .layer[data-id="${CSS.escape(e)}"]`);
  hn() && _n(), Bn(!0), cw = { id: e }, n() || (xs = ""), nr("layers");
  const o = (r) => {
    const s = n();
    if (!s?.getClientRects().length) {
      r && requestAnimationFrame(() => o(r - 1));
      return;
    }
    Ro(t), s.scrollIntoView({ block: "nearest" }), s.dispatchEvent(new KeyboardEvent("keydown", { key: "F2", bubbles: !0 }));
  };
  o(30);
}
function nr(e) {
  js = e, b.project && $s("view", e), Ut();
}
k.historyShortcut.addEventListener("click", () => nr("history"));
k.dockToggle.addEventListener("click", () => {
  const e = !Wc();
  Bn(e), e && (hn() && _n(), k.layersTab.focus());
});
k.selectTool.addEventListener("click", () => {
  b.document && (_n(), xo.setOpen(!1), hn() && Bn(!1), k.canvas.focus());
});
k.positionClose.addEventListener("click", () => Eo(!1));
k.positionPopover.addEventListener("click", (e) => {
  const t = tn.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || ko(t, () => SI(e)) || ii(kt());
});
function SI(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && zn().length > 0 && b.document) {
    const a = Is(), i = sx(a);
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
    const h = [], u = d.horizontal === "left" ? 0 : d.horizontal === "right" ? b.document.canvas.width - i.width : (b.document.canvas.width - i.width) / 2, p = d.vertical === "top" ? 0 : d.vertical === "bottom" ? b.document.canvas.height - i.height : (b.document.canvas.height - i.height) / 2;
    for (const m of kt())
      h.push({ op: "move", id: m.id, dx: u - i.x, dy: p - i.y });
    Eo(!1), XR(`place layer ${t.title.toLowerCase()}`, h);
    return;
  }
  const o = t?.dataset.layout;
  if (!o || t.disabled || zn().length === 0) return;
  const r = [...zn()];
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
  Va() && !k.positionPopover.contains(t) && !k.inspector.contains(t) && Eo(!1), Qt.isOpen() && !k.contextMenu.contains(t) && Qt.close();
});
k.openTemplates.addEventListener("click", () => {
  if (!xo.isVisible()) {
    ve(f("editor.noSlotsHint")), _n(), nr("properties"), Bn(!0);
    return;
  }
  Kc(!0), k.templatesPanel.scrollIntoView({ block: "nearest" });
});
k.templatesClose.addEventListener("click", () => Kc(!1));
k.zoomOut.addEventListener("click", () => qs(oi() / 1.2));
k.zoomIn.addEventListener("click", () => qs(oi() * 1.2));
k.zoomValue.addEventListener("click", () => qs(null));
k.zoom100.addEventListener("click", () => qs(1));
k.zoomFit.addEventListener("click", () => qs(null));
k.panelsToggle.addEventListener("click", Bu);
k.editCanvas.addEventListener("click", () => {
  Qt.close(), b.selection = [], Ut(), gt(), it(), nr("properties"), Ws(!1, !1), Bn(!0);
});
function Nx(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), b.drag || jo.active || k.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * k.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  aI(n, e.clientX, e.clientY);
}
k.stageViewport.addEventListener("wheel", Nx, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Nx(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? k.stageViewport.clientHeight : 1, [n, o] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    k.stageViewport.scrollBy(n * t, o * t);
  }
}, { passive: !1 });
k.stageViewport.addEventListener("scroll", () => {
  !b.document || k.canvas.hidden || !ai() || (Ot && (Ot.stale = !0), Co(), Ot || Bs(!0));
}, { passive: !0 });
function Px() {
  k.structure.classList.remove("mobile-open"), hn() && (ks.setVisible(!1), k.addPanel.classList.add("collapsed")), k.dockToggle.setAttribute("aria-expanded", String(Wc()));
}
const kI = new MutationObserver(_c);
for (const e of [k.workspace, k.addPanel, k.structure])
  kI.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Od = k.statusChromeRoot.querySelector(".notice-stack");
Od && new ResizeObserver(() => {
  const e = Od.offsetHeight;
  k.workspace.style.setProperty("--notice-height", `${e}px`), k.workspace.toggleAttribute("data-notice", e > 0), _c();
}).observe(Od);
window.addEventListener("resize", () => {
  _c(), Px();
});
const CI = new ResizeObserver(_c);
CI.observe(k.stageViewport);
Px();
let Ls = !1, ss = null, Pp = !1, Tx = !1, us = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Pp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Pp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  Tx = Pp;
}, { capture: !0 });
k.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (us = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
k.stageViewport.addEventListener("pointerleave", () => {
  us = null;
});
k.canvas.addEventListener("blur", () => {
  delete k.canvas.dataset.pointerFocus;
});
function EI() {
  if (!us) return !1;
  const e = document.elementFromPoint(us.x, us.y);
  return e !== null && k.stageViewport.contains(e);
}
function NI(e) {
  e.pointerType !== "touch" && (us = { x: e.clientX, y: e.clientY }), !(!b.document || k.canvas.hidden) && (Hl(e.target) || (k.canvas.dataset.pointerFocus = "", document.activeElement !== k.canvas && k.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  ex(e) || e.code === "Space" && (Ls && e.preventDefault(), Ls = !1, k.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Ls = !1, k.stageViewport.classList.remove("pan-ready"), ss?.();
});
k.stageViewport.addEventListener("pointerdown", (e) => {
  if (NI(e), e.button !== 1 && !(Ls && e.button === 0)) {
    eo();
    return;
  }
  e.preventDefault(), e.stopPropagation(), ss?.(), Ro();
  let t = { x: e.clientX, y: e.clientY };
  k.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (iI(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, o = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", r), window.removeEventListener("pointercancel", r), window.removeEventListener("blur", o), k.stageViewport.classList.remove("panning"), ss === o && (ss = null), Ot && (eo(), Co());
  }, r = (s) => {
    if (s.pointerId !== e.pointerId || (o(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    }, i = Tb();
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => {
      window.removeEventListener("click", a, { capture: !0 }), i();
    }, 0);
  };
  ss = o, window.addEventListener("pointermove", n), window.addEventListener("pointerup", r), window.addEventListener("pointercancel", r), window.addEventListener("blur", o, { once: !0 });
}, { capture: !0 });
const PI = q1(
  k.stage,
  k.overlay,
  () => !!(b.document && !b.drag && !Lt && !jo.active && !b.editingText && !Ls && !ss && !Qt.isOpen() && !Va()),
  (e, t) => {
    !e.length && !b.selection.length || (b.selection = t ? [.../* @__PURE__ */ new Set([...b.selection, ...e])] : e, Ut(), it(), gt());
  }
), TI = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Rx = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function RI() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function II(e) {
  if (!b.document || k.canvas.hidden || b.editingText || mt.isOpen() || Qt.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Hl(t) || t.closest(Rx) ? !1 : t === k.canvas || !Tx && EI() ? !0 : k.stageViewport.contains(t) && !t.closest(TI);
}
function Hl(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function Ix() {
  if (b.drag || Lt || b.editingText || mt.isOpen() || fr.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", h) => {
    const u = fg.find((p) => p.label === a);
    e.push({
      id: a,
      label: f(a),
      group: f(d),
      icon: i,
      run: c,
      keywords: h,
      hint: u ? vg(u.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => Bt(k.newProject)), t("settings.openButton", "ph-gear-six", () => Bt(k.settings)), t("shortcuts.title", "ph-keyboard", fr.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => Bt(k.agents)), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => Nr(), "read");
  });
  const n = b.document;
  if (n) {
    t("home.button", "ph-house", Ep), t("export.openButton", "ph-export", () => Bt(k.exportButton)), t("projects.reloadButton", "ph-arrows-clockwise", () => Bt(k.reload)), k.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => Bt(k.undo)), k.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => Bt(k.redo)), t("shortcuts.panelsToggle", "ph-sidebar", () => Bt(k.panelsToggle));
    const a = `guide ${f("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => Bt(k.editCanvas), void 0, a), t("guides.add", "ph-line-segments", () => {
      Bt(k.editCanvas);
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", ap.open, void 0, `${a} grid columns layout ${f("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of Rj)
      t(c, d, () => Yl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        hn() && _n(), Bn(!0), nr(i);
      });
    for (const [, i, c] of Da)
      c !== k.addFonts && t(i, "ph-plus", () => Bt(c));
    for (const i of Vc(kt(), So("palette")))
      i.kind === "item" && !i.disabled && t(i.key, i.icon, i.run, "editor.selectionTools");
    t("canvas.zoomFitButton", "ph-corners-out", () => Bt(k.zoomFit), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: f("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => qs(i / 100)
      });
  }
  for (const a of de.all)
    e.push({
      id: `tab-${a.id}`,
      group: f("commands.open"),
      label: Hc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Vl(a.id);
      }
    });
  for (const a of hx) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: f("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Vl(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: f("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Rp(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of De(Ne(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: f("layers.tab"),
        icon: "ph-stack",
        label: Dx(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          b.document?.id === n.id && Mp(i.id);
        }
      });
  const o = cp(), r = o?.type === "text" && Tt(o), s = tn.get("palette") ?? null;
  for (const a of Fo.families)
    e.push({
      id: `font-${a}`,
      group: f(r ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        r ? o.fontFamily !== a && ko(s, () => {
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
Z("command-palette").addEventListener("click", Ix);
window.addEventListener("keydown", (e) => {
  if (fr.isOpen() || Kn.busy() || e.isComposing || e.defaultPrevented || mt.ownedKey()) return;
  if (jo.active) {
    e.preventDefault(), e.key === "Escape" && jo.cancel();
    return;
  }
  if (b.drag) {
    ex(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && RI()) return;
  const t = (p) => Yp(p, e).length > 0, n = e.target instanceof Element && e.target.closest(Rx);
  if (!n && !mt.isOpen() && !b.editingText && !b.drag && !Lt && (t("commands") || t("shortcuts") && !Hl(e.target))) {
    e.preventDefault(), t("commands") ? Ix() : fr.shortcuts();
    return;
  }
  if (!b.project && e.key !== "Escape" || n && !mt.isOpen() && !Qt.isOpen()) return;
  if (e.key === "Escape" && Lt) {
    e.preventDefault(), kr();
    return;
  }
  const o = Yp("panels.toggle", e);
  if (o.includes("global")) {
    e.preventDefault(), Bu();
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && ja(e.target, Aa()) !== null && !e.target.closest("form, .slot-row") || $c(e.target) && e.target !== Qe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && k.structure.contains(e.target) && !k.canvas.hidden) {
    e.preventDefault(), Ro(), k.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (Hl(e.target) && !a || AR.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (o.includes("canvas") && e.target === k.canvas && !k.canvas.hidden && !b.editingText && !mt.isOpen() && !Qt.isOpen() && !k.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Bu();
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!II(e.target)) return;
    Ls = !0, k.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (k.canvas.hidden) return;
    e.preventDefault(), Yl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), Bt(e.shiftKey ? k.redo : k.undo);
    return;
  }
  if (t("copy")) {
    e.preventDefault(), _l();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), kt().every(Tt) && _l() && Bl("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), px();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const p = kt();
    p.length && p.every(Tt) && jn("duplicate", p.map((m) => ({ op: "duplicate", id: m.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const p = kt();
    if (e.shiftKey) {
      const m = p.length === 1 && p[0]?.type === "group" ? p[0] : null;
      m && be("ungroup", { op: "ungroup", id: m.id });
    } else p.length > 1 && p.every(Tt) && be("group", { op: "group", ids: p.map((m) => m.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const p = k.canvas.getBoundingClientRect();
    Oa(p.left + p.width / 2, p.top + p.height / 2);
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
      e.preventDefault(), hI();
      return;
    }
    b.selection = [], Qt.close(), Eo(!1), Ut(), gt(), it();
    return;
  }
  const i = cp(), c = kt();
  if (e.key === "Enter" && JN(e.target)) return;
  if (t("edit") && i?.type === "text" && Tt(i)) {
    e.preventDefault(), Er(i.id);
    return;
  }
  if (c.length === 0 || c.some((p) => !Tt(p))) return;
  if (t("delete")) {
    if (e.preventDefault(), KN()) return;
    Bl();
    return;
  }
  const d = e.shiftKey ? 10 : 1, u = {
    ArrowLeft: [-d, 0],
    ArrowRight: [d, 0],
    ArrowUp: [0, -d],
    ArrowDown: [0, d]
  }[e.key];
  if (u && (t("nudge") || t("nudgeLarge"))) {
    e.preventDefault();
    const p = rx(c.map((v) => v.id)), m = lt();
    YN(), jn("nudge selection", p.map((v) => ({ op: "move", id: v, dx: u[0], dy: u[1] })), m, zr(m, p));
  }
});
function fs() {
  pn(), Ws(!1, !1), nf(null), k.canvas.hidden = !0, k.canvasControlsRoot.hidden = !0, k.canvasHints.hidden = !0, ix(), nI(), yx(), za === "add-fonts-section" && _n(), xo.setOpen(!1), k.canvasEmpty.hidden = !1, Dn.show(), qc(), os(k.undo, !1), os(k.redo, !1), k.version.textContent = "–", Ut(), gt(), it();
}
function Tp() {
  return de.size < ws ? !0 : (ve(f("home.tabLimit", { max: ws }), "error"), !1);
}
async function Mx(e) {
  try {
    return await Gc(e), !0;
  } catch (t) {
    const n = t instanceof ke ? Fs(t) : String(t);
    return ve(f("home.createdClosed", { id: e, error: n }), "error"), Dn.refresh(), !1;
  }
}
async function Ax(e, t) {
  try {
    await Promise.all([ha.pause(e), mr.pause(e), rf(e), Dw()]);
    const n = await t();
    return ha.forget(e), mr.forget(e), Dn.forget(e), li.delete(e), n;
  } catch (n) {
    throw of(e), ha.resume(e), mr.resume(e), n;
  }
}
function Lx(e, t) {
  Qa("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const o = await Ax(e, () => Ij(e, n));
      ve(f("projects.renamed", { oldName: t ?? e, newName: n }));
      const r = de.find(e);
      r && de.rename(e, o.project) && (r.record.state.project = o.project, vR(e, o.project), dp(e), Jl(e, null), fn === e && (fn = o.project), of(o.project), yo()), await Gc(), r && de.active === r && (tr.setCurrentProject(o.project), await Rt()), Cn();
    });
  });
}
let Dd = null;
function Rp(e, t) {
  Dd?.stop();
  const n = Dd = Et.watchEdits(e);
  Qa("projects.duplicateTitle", "common.name", "projects.duplicate", (o) => {
    Dd = null, He("copy project", async () => {
      if (n.refused) throw new ip(f("projects.notDuplicated", { reason: hw(n.refused.error) }));
      if (!Tp()) return;
      const r = await Mj(e, o);
      await Mx(r.id) && ve(f("projects.duplicated", { name: t ?? e, newName: r.id }));
    }).finally(n.stop);
  });
}
function $x(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, o = f("projects.deleteConfirm", { name: n });
  window.confirm(o) && He("delete project", async () => {
    await Ax(e, () => Aj(e)), await fI(e), ve(f("projects.deleted", { name: n })), await Gc();
  });
}
k.renameProject.addEventListener("click", () => {
  const e = b.project;
  e && (mt.isOpen() && mt.close(), Lx(e, b.document?.name ?? null));
});
k.duplicateProject.addEventListener("click", () => {
  const e = b.project;
  e && (mt.isOpen() && mt.close(), Rp(e, b.document?.name ?? null));
});
k.deleteProject.addEventListener("click", () => {
  const e = b.project;
  e && (mt.isOpen() && mt.close(), $x(e, b.document?.name ?? null));
});
function ql(e = Oo + 1) {
  return Xl("", e, { sort: "modified" });
}
async function Ox() {
  try {
    tr.setPageSets(await cj());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Gc(e, t = !1) {
  e && (k.search.value = "");
  const n = k.search.value.trim(), o = await (n ? Xl(n) : ql());
  Ip(o.projects, n, o.unreadable), t || (Ox(), e ? await di(e) : await Dn.refresh(n ? void 0 : o));
}
function Ip(e, t, n = []) {
  zx = tp({ projects: [...e], unreadable: [...n] }), t || (hx = e);
  for (const o of e) o.name && li.set(o.id, o.name);
  tr.setProjects(e, t, b.project, n);
}
let Wl = [], uo = [], ui = !1, nl = 0, ol = !1;
function Dx(e, t) {
  if (e.name) return e.name;
  const n = Qu(e), o = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${f(o)} ${le(t + 1)}`;
}
function Wm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: o }] of De(Ne(e)).entries())
    t.set(o.id, Dx(o, n));
  return t;
}
function Fr() {
  const e = b.document, t = /* @__PURE__ */ new Map();
  function n(o) {
    const r = de.find(o.project)?.record.state.document;
    if (!(!r || r.id !== o.documentId))
      return t.has(r) || t.set(r, Wm(r)), t.get(r);
  }
  nj({
    agents: Wl,
    polling: ui,
    workspace: _E(uo, li, e ? void 0 : n),
    project: e && b.project ? BE(uo, b.project, e.id, An, Wm(e)) : []
  });
}
function Wu(e) {
  Wl = e, qd(e.length);
}
async function Um(e) {
  return b.project !== e.project && await di(e.project), b.project !== e.project ? !1 : !b.document || b.document.id !== e.documentId ? (ve(f("activity.layerMissing"), "error"), !1) : !0;
}
function Mp(e, t = wo()) {
  const n = b.document && xg(b.document, e);
  if (!n) {
    ve(f("activity.layerMissing"), "error");
    return;
  }
  b.selection = [e], Ro(t), gt(), it(), Ut(), hn() && Bn(!1), eo();
  const o = oi(), r = Vs();
  b.pan = {
    x: (k.stageViewport.clientWidth + r.left - r.right) / 2 - (n.x + n.width / 2) * o,
    y: (k.stageViewport.clientHeight + r.top - r.bottom) / 2 - (n.y + n.height / 2) * o
  }, kp(b.pan), Co(), k.canvas.focus({ preventScroll: !0 });
}
function MI(e) {
  const t = wo();
  $r("show page", async (n) => {
    if (await Lc(e.pageId), n !== e.project || b.project !== e.project || b.document?.id !== e.pageId || e.layerId !== null && !xg(b.document, e.layerId)) {
      ve(f("activity.layerMissing"), "error");
      return;
    }
    if (Ro(t), e.layerId !== null) Mp(e.layerId, t);
    else if (e.canvas) {
      Bt(k.editCanvas);
      const o = () => document.querySelector("#canvas-margins-top");
      for (let r = 0; r < 60 && !o()?.getClientRects().length; r += 1)
        await new Promise((s) => requestAnimationFrame(s));
      o()?.focus(), o()?.scrollIntoView({ block: "center" });
    } else k.canvas.focus({ preventScroll: !0 });
    ve(f("export.reviewReturn"));
  }, !1);
}
_0({
  open() {
    if (!b.project) {
      $j();
      return;
    }
    hn() && _n(), Bn(!0), nr("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    const t = wo();
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Um(e) || Mp(e.layerId, t);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Um(e)) throw new ip(Vd() === "error" ? Hd() : f("activity.layerMissing"));
        try {
          const t = await Lj(e.project, e.transaction, e.version);
          ve(f("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof ke && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Rt(), Ap(), new ke("agentStepChanged", "step not undone", null)) : t;
        }
        await Rt();
      }
    }, "write", e.project);
  }
});
async function Ap() {
  const e = ++nl, t = uo, n = Wl;
  try {
    const o = await Oj();
    if (e !== nl || o.type !== "snapshot") return;
    n === Wl && Wu(o.agents);
    const r = uo;
    uo = FE(o.activity, t, r);
    for (const { id: s, record: a } of de.all) {
      const i = uo.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !r.some((c) => c.transaction === i.transaction && c.project === s) && fo(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Fr();
  } catch {
    e === nl && ui && Fx();
  }
}
function AI(e) {
  switch (e.type) {
    case "agents":
      Wu(e.agents), Fj(e.agents);
      return;
    case "snapshot":
      nl++, Wu(e.agents), uo = e.activity.slice().reverse(), fo(ol), ol && (ma(), Gn.changed(null)), ol = !0;
      break;
    case "project": {
      const t = e.activity;
      uo = zE(uo, t), Gn.changed(t.project);
      const n = b.project === t.project && Ko();
      if (fo(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === b.project && b.document && t.documentId !== b.document.id && ma(), n) return;
      break;
    }
    case "assets":
      fo(!1, e), Gn.changed(e.project, !0);
      break;
    case "workspace":
      ma(), Gn.changed(null), Ap(), fo(!0);
      return;
  }
  Fr();
}
let zx = "", Km = !0;
async function Fx() {
  if (Km)
    try {
      const { count: e } = await Dj();
      (!ol || ui) && qd(e);
    } catch (e) {
      e instanceof ke && e.code.startsWith("http4") && (Km = !1, qd(null));
    }
}
let Qe = null;
function LI(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === k.search || e.target instanceof Node && k.canvasEmpty.contains(e.target) || LI(e.target) && (Qe = e.target);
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
function $I() {
  return Qe !== document.activeElement && (Qe = null), document.activeElement?.closest("[data-draft]") ? !0 : Qe instanceof HTMLInputElement && Qe.type === "number" && jt?.form.contains(Qe) || Qe instanceof Element && Qe.closest("#guides-panel") ? !1 : Qe !== null;
}
function _x() {
  return document.visibilityState === "visible" && !Kn.busy() && !fr.isOpen() && !document.querySelector("[data-scrubbing]") && !b.drag && !Lt && !Ot && !b.editingText && !$I() && Pa() && !document.body.classList.contains("stopped");
}
function Ko() {
  return !Eu && _x();
}
const ln = /* @__PURE__ */ new Map();
let fi = !1, Uu = 0, Ku, Gu = !1, na = 0;
function fo(e, t) {
  if (Pa()) {
    if (e)
      for (const { id: n, record: o } of de.all) {
        const r = o.state.document;
        r && !ln.has(n) && ln.set(n, { project: n, documentId: r.id });
      }
    t && de.has(t.project) && ln.set(t.project, t), (!t || t.project !== b.project) && (fi = !0, Uu++), Yc();
  }
}
function Yc(e = 0) {
  Gu || document.visibilityState !== "visible" || !Pa() || !fi && !ln.size || (window.clearTimeout(Ku), !e && Ko() ? zI() : Ku = window.setTimeout(() => Yc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !b.project && document.visibilityState === "visible" ? fo(!1) : Yc(), b.project && document.visibilityState === "visible" && ma();
});
async function OI(e) {
  const { project: t, documentId: n, edit: o } = e, r = de.find(t), s = r?.record.state.document;
  if (!r || !s || n !== s.id) return;
  const a = r === de.active, i = a ? An : r.record.historySnapshot;
  if (o && o.transaction === i?.entries.at(-1)?.transaction && o.version === Re(s)) return;
  const c = await Et.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Ha(t, at({ project: t, document: n }));
    if (de.find(t) !== r || d.id !== n) return;
    if (!_x() || Et.size) {
      ln.get(t) === e && ln.set(t, { ...e });
      return;
    }
    const h = Re(s) === Re(d) && JSON.stringify(s) === JSON.stringify(d);
    if (h) for (const u of [s, Dt(s)]) bg(u, dt(d));
    if (r === de.active)
      h ? Lw() : Or(d), o?.actor.kind === "agent" && o.version === Re(d) && K0([...o.created, ...o.changed], o.actor.detail ?? null, h ? s : d);
    else {
      if (h) return;
      const u = r.record;
      u.state.document = d, u.thumbnailRevision++;
      const p = new Set(De(Ne(d)).map(({ layer: m }) => m.id));
      u.state.selection = u.state.selection.filter((m) => p.has(m)), u.historySnapshot = null, de.markChanged(t), b.project || Fr(), Cn();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof ke && d.code === "noSuchProject") {
      fi = !0;
      return;
    }
    if (d instanceof ke && d.code === "noSuchPage") {
      r === de.active && _s(t);
      return;
    }
    throw d;
  }
}
async function DI() {
  const e = Uu, t = k.search.value.trim(), n = await ql();
  if (!Ko()) return;
  if (Dn.refresh(n, !0), !k.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Xl(t) : n;
    if (!Ko() || t !== k.search.value.trim()) return;
    tp(s) !== zx && Ip(s.projects, t, s.unreadable);
  }
  let o = n.projects, r = Oo + 1;
  for (; o.length === r && de.all.some((s) => !o.some((a) => a.id === s.id)); )
    if (r *= 2, o = (await ql(r)).projects, !Ko()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = o.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Re(i) && !ln.has(s) && ln.set(s, { project: s, documentId: i.id });
  }
  e === Uu && (fi = !1);
}
async function zI() {
  Gu = !0;
  try {
    const e = b.project && ln.get(b.project), t = [...ln.values()];
    e && t.sort((n, o) => +(o === e) - +(n === e));
    for (const n of t) {
      if (!Ko()) break;
      ln.get(n.project) === n && (await OI(n), ln.get(n.project) === n && Ko() && ln.delete(n.project));
    }
    fi && Ko() && await DI(), na = 0;
  } catch {
    na = Math.min(5e3, na ? na * 2 : 300);
  } finally {
    Gu = !1, Yc(na);
  }
}
const FI = VE({
  receive: AI,
  polling(e) {
    ui = e, Fr(), ma(), Gn.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (Ap(), fo(!1), b.project && st.get(b.project) && _s(b.project));
  }
});
k.shutdown.addEventListener("click", () => {
  window.confirm(f("projects.stopConfirm")) && He("stop", async () => {
    await zj(), FI(), window.clearTimeout(Ku), k.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(f("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([ZT, JT]), n = Qf(t).projects.length === 0 ? requestAnimationFrame(() => Dn.showLoading()) : null, o = await XT;
  n !== null && cancelAnimationFrame(n), k.shutdown.hidden = !e.canShutdown, Es = tN(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const r = Ox();
  Fx(), yw();
  const s = "error" in o ? null : o;
  s && Ip(s.projects, "", s.unreadable);
  const a = await gP();
  if (await pI(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await bx(), de.active || (Cn(), qc(), "error" in o ? Dn.showError(o.error) : Dn.show(o)), await Promise.all([r, cR]), a) {
    const i = a.canvasDropped ? ` ${f("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? ve(`${f("updates.partial")}${i}`, "error") : (Db(), ve(
      `${f(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ve(f("status.ready", { version: e.version }));
}, "read");
