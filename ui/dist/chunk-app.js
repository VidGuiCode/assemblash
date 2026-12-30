import { m as tg, n as Bd, c as Pr, u as pt, a as Yl, b as ng, d as r0, O as il, g as To, F as o0, e as s0, f as rg, A as og, P as dn, i as a0, h as Xl, j as Qu, C as sg, k as ag, l as ig, R as lg, o as cg, s as dg, p as i0, q as l0, r as c0, t as d0, v as u0, w as f0, x as p0, y as h0, z as m0, B as g0, D as Wp, E as v0, G as rd, H as y0, I as b0, J as w0, K as Up, L as Kp, M as x0, N as ll, Q as ke, S as j0, T as Te, U as cl, V as S0, W as bo, X as Gp, Y as ug, Z as Ba, _ as Vd, $ as fg, a0 as eo, a1 as k0, a2 as dl, a3 as Jl, a4 as Hd, a5 as C0, a6 as pg, a7 as E0, a8 as Yp, a9 as N0, aa as P0, ab as R0, ac as Xp, ad as hg, ae as Jp, af as mg, ag as Io, ah as Va, ai as gg, aj as Zl, ak as Ha, al as T0, am as ef, an as tf, ao as Zp, ap as vg, aq as zi, ar as In, as as I0, at as M0, au as yg, av as A0, aw as nf, ax as L0, ay as $0, az as O0, aA as D0, aB as bg, aC as fa, aD as Qp, aE as De, aF as Ne, aG as ls, aH as ul, aI as z0, aJ as F0, aK as eh, aL as _0, aM as rf, aN as B0, aO as wg, aP as pa, aQ as qd, aR as Ql, aS as fl, aT as ir, aU as V0, aV as aa, aW as zs, aX as xg, aY as H0, aZ as q0, a_ as Wd, a$ as Ud, b0 as W0, b1 as U0, b2 as of, b3 as K0, b4 as jg, b5 as wo, b6 as Sg, b7 as G0, b8 as th, b9 as Y0, ba as X0, bb as J0, bc as Z0, bd as nh, be as Q0, bf as ej, bg as qa, bh as tj, bi as kg, bj as ft, bk as Mo, bl as Cg, bm as Wa, bn as Eg, bo as nj, bp as rj, bq as oj, br as Ng, bs as sj, bt as aj, bu as sf, bv as ij, bw as af, bx as lj, by as cj, bz as Pg, bA as dj, bB as Rg, bC as lf, bD as uj, bE as cf, bF as fj, bG as pj, bH as rh, bI as hj, bJ as mj, bK as Tg, bL as gj, bM as vj, bN as Ig, bO as yj, bP as Mg, bQ as bj, bR as df, bS as Ag, bT as wj, bU as uf, bV as xj, bW as Ua, bX as jj, bY as Lg, bZ as $g, b_ as Sj, b$ as kj, c0 as ff, c1 as Cj, c2 as ec, c3 as Ej, c4 as Nj, c5 as Pj, c6 as Og, c7 as Rj, c8 as Tj, c9 as Ij, ca as oh, cb as Dg, cc as zg, cd as Mj, ce as Aj, cf as Lj, cg as $j, ch as Oj, ci as Dj, cj as zj, ck as Fj, cl as _j, cm as Bj, cn as Vj, co as Hj, cp as qj, cq as Wj, cr as Uj, cs as Kj, ct as Kd, cu as Gj, cv as Yj, cw as Xj, cx as Jj, cy as Zj, cz as Qj } from "./chunk-main.js";
import { K as pl, r as g, M as eS, z as tc, p as gs, t as bn, N as tS, O as nS, f as we, u as ce, C as Fg, F as Ao, Q as pf, j as l, B as oe, a as _e, c as qe, x as tt, b as kn, S as cn, E as rS, i as jr, V as nc, D as hl, P as Zt, v as hf, W as _g, X as oS, Y as sS, Z as aS, _ as mf, $ as gf, U as er, a0 as to, d as $t, w as Gt, g as Et, k as We, I as wn, a1 as ml, l as iS, H as rc, a2 as Fs, h as Bg, a3 as lS, e as oc, A as Dn, R as Qo, a4 as sh, a5 as Fi, L as Vg, m as Be, n as Ae, T as G, o as te, G as je, a6 as cS, J as gl } from "./chunk-mantine-root.js";
import { u as dS, I as mn, T as ah, S as me } from "./chunk-Title.js";
import { t as u, formatNumber as le, formatCount as Fe, formatTime as uS, getLocale as Yr, readNumber as Hg, numberText as fS, setLocale as pS } from "./i18n.js";
function vl(e, t) {
  return (n) => {
    if (typeof n != "string" || n.trim().length === 0) throw new Error(t);
    return `${e}-${n}`;
  };
}
function hS(e, t) {
  return e in t ? pl(t[e]) : pl(e);
}
function mS(e, t) {
  const n = e.map((r) => ({
    value: r,
    px: hS(r, t)
  }));
  return n.sort((r, o) => r.px - o.px), n;
}
function cs(e) {
  return typeof e == "object" && e !== null ? "base" in e ? e.base : void 0 : e;
}
function Hr(e, t, n) {
  return t === void 0 && n === void 0 ? e : t !== void 0 && n === void 0 ? Math.max(e, t) : Math.min(t === void 0 && n !== void 0 ? e : Math.max(e, t), n);
}
function gS(e, t) {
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
function rs(e) {
  const t = g.useRef(e);
  return g.useEffect(() => {
    t.current = e;
  }), g.useMemo(() => ((...n) => t.current?.(...n)), []);
}
function sc(e, t) {
  const { delay: n, flushOnUnmount: r, leading: o, maxWait: s } = typeof t == "number" ? {
    delay: t,
    flushOnUnmount: !1,
    leading: !1,
    maxWait: void 0
  } : t, a = rs(e), i = g.useRef(0), c = g.useRef(0), d = g.useRef(null), f = g.useMemo(() => {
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
      if (o && h) {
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
      if (o && !h) {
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
      }, b = () => {
        v();
      };
      p.flush = x, p.cancel = b, i.current = window.setTimeout(x, n), w();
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
    o,
    s
  ]);
  return g.useEffect(() => () => {
    r ? f.flush() : f.cancel();
  }, [f, r]), f;
}
function vS(e, t) {
  return eS("(prefers-color-scheme: dark)", e === "dark", t) ? "dark" : "light";
}
const yS = (e) => (e + 1) % 1e6;
function bS() {
  const [, e] = g.useReducer(yS, 0);
  return e;
}
function wS(e, t, n) {
  const r = g.useEffectEvent(t);
  g.useEffect(() => (window.addEventListener(e, r, n), () => window.removeEventListener(e, r, n)), [e]);
}
function qg(e) {
  return {
    x: Hr(e.x, 0, 1),
    y: Hr(e.y, 0, 1)
  };
}
function Wg(e, t, n = "ltr") {
  const r = g.useRef(!1), o = g.useRef(!1), s = g.useRef(0), a = g.useRef(null), [i, c] = g.useState(!1);
  return g.useEffect(() => (r.current = !0, () => {
    a.current?.();
  }), []), {
    ref: g.useCallback((d) => {
      const f = ({ x: j, y: C }) => {
        cancelAnimationFrame(s.current), s.current = requestAnimationFrame(() => {
          if (r.current && d) {
            d.style.userSelect = "none";
            const E = d.getBoundingClientRect();
            if (E.width && E.height) {
              const I = Hr((j - E.left) / E.width, 0, 1);
              e({
                x: n === "ltr" ? I : 1 - I,
                y: Hr((C - E.top) / E.height, 0, 1)
              });
            }
          }
        });
      }, p = () => {
        document.addEventListener("mousemove", x), document.addEventListener("mouseup", v), document.addEventListener("touchmove", S, { passive: !1 }), document.addEventListener("touchend", v);
      }, m = () => {
        document.removeEventListener("mousemove", x), document.removeEventListener("mouseup", v), document.removeEventListener("touchmove", S), document.removeEventListener("touchend", v);
      }, h = () => {
        !o.current && r.current && (o.current = !0, typeof t?.onScrubStart == "function" && t.onScrubStart(), c(!0), p());
      }, v = () => {
        o.current && r.current && (o.current = !1, c(!1), m(), setTimeout(() => {
          typeof t?.onScrubEnd == "function" && t.onScrubEnd();
        }, 0));
      }, w = (j) => {
        h(), j.preventDefault(), x(j);
      }, x = (j) => f({
        x: j.clientX,
        y: j.clientY
      }), b = (j) => {
        j.cancelable && j.preventDefault(), h(), S(j);
      }, S = (j) => {
        j.cancelable && j.preventDefault(), f({
          x: j.changedTouches[0].clientX,
          y: j.changedTouches[0].clientY
        });
      };
      return d?.addEventListener("mousedown", w), d?.addEventListener("touchstart", b, { passive: !1 }), a.current = () => {
        m(), cancelAnimationFrame(s.current);
      }, () => {
        d && (d.removeEventListener("mousedown", w), d.removeEventListener("touchstart", b));
      };
    }, [n, e]),
    active: i
  };
}
function xS(e, t) {
  if (!e || !t) return !1;
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n += 1) if (!gS(e[n], t[n])) return !1;
  return !0;
}
function jS(e) {
  const t = g.useRef([]), n = g.useRef(0);
  return xS(t.current, e) || (t.current = e, n.current += 1), [n.current];
}
function ih(e, t) {
  g.useEffect(e, jS(t));
}
function SS(e, t, n = { autoInvoke: !1 }) {
  const r = g.useRef(null), o = rs(e), s = g.useCallback((...i) => {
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
function kS(e) {
  const t = g.useRef(void 0);
  return g.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
function CS() {
  const [e, t] = g.useState(!1);
  return tc(() => {
    t(typeof window < "u" && !ES() && "EyeDropper" in window);
  }, []), {
    supported: e,
    open: g.useCallback((n = {}) => e ? new window.EyeDropper().open(n) : Promise.resolve(void 0), [e])
  };
}
function ES() {
  return navigator.userAgent.includes("OPR");
}
function NS(e, t, n) {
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
function PS() {
  const [e, t] = g.useState(!1);
  return g.useEffect(() => t(!0), []), e;
}
function RS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function od(e) {
  return e.current ? e.current.scrollHeight : "auto";
}
function yl(e) {
  return typeof e == "number" && e > 0;
}
function TS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: r, expanded: o, keepMounted: s }) {
  const a = {
    height: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => r?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [f, p] = g.useState(o ? {} : a), [m, h] = g.useState(o ? "entered" : "exited"), v = (j) => {
    bn.flushSync(() => p(j));
  }, w = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? RS(j);
    return { transition: `height ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, b = g.useRef(0);
  gs(() => {
    b.current += 1;
    const j = b.current, C = () => b.current === j;
    e !== 0 && i(), o ? window.requestAnimationFrame(() => {
      !C() || !d.current || (bn.flushSync(() => h("entering")), w({
        willChange: "height",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const E = od(d);
        if (!yl(E)) {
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
      const E = od(d);
      if (!yl(E)) {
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
  }, [o]);
  const S = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "height"))
      if (o) {
        const C = od(d);
        C === f.height ? v({}) : w({ height: C }), h("entered"), c();
      } else f.height === 0 && (v(a), h("exited"), c());
  };
  return {
    state: m,
    getCollapseProps: (j) => ({
      "aria-hidden": !o,
      inert: !o,
      ref: tg(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function IS(e) {
  if (!e || typeof e == "string") return 0;
  const t = e / 36;
  return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
}
function sd(e) {
  return e.current ? e.current.scrollWidth : "auto";
}
function MS({ transitionDuration: e, transitionTimingFunction: t = "ease", onTransitionEnd: n, onTransitionStart: r, expanded: o, keepMounted: s }) {
  const a = {
    width: 0,
    overflow: "hidden",
    ...s ? {} : { display: "none" }
  }, i = g.useEffectEvent(() => r?.()), c = g.useEffectEvent(() => n?.()), d = g.useRef(null), [f, p] = g.useState(o ? {} : a), [m, h] = g.useState(o ? "entered" : "exited"), v = (j) => {
    bn.flushSync(() => p(j));
  }, w = (j) => {
    v((C) => ({
      ...C,
      ...j
    }));
  }, x = (j) => {
    const C = e ?? IS(j);
    return { transition: `width ${C}ms ${t}, opacity ${C}ms ${t}` };
  }, b = g.useRef(0);
  gs(() => {
    b.current += 1;
    const j = b.current, C = () => b.current === j;
    e !== 0 && i(), o ? window.requestAnimationFrame(() => {
      !C() || !d.current || (bn.flushSync(() => h("entering")), w({
        willChange: "width",
        display: "block",
        overflow: "hidden"
      }), window.requestAnimationFrame(() => {
        if (!C() || !d.current) return;
        const E = sd(d);
        if (!yl(E)) {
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
      const E = sd(d);
      if (!yl(E)) {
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
  }, [o]);
  const S = (j) => {
    if (!(j.target !== d.current || j.propertyName !== "width"))
      if (o) {
        const C = sd(d);
        C === f.width ? v({}) : w({ width: C }), h("entered"), c();
      } else f.width === 0 && (v(a), h("exited"), c());
  };
  return {
    state: m,
    getCollapseProps: (j) => ({
      "aria-hidden": !o,
      inert: !o,
      ref: tg(d, j?.ref),
      onTransitionEnd: S,
      style: {
        boxSizing: "border-box",
        ...j?.style,
        ...f
      }
    })
  };
}
function Ug() {
  return typeof process < "u" && process.env, "development";
}
function Kg(e) {
  const t = /* @__PURE__ */ new Map();
  return (...n) => {
    const r = JSON.stringify(n);
    if (t.has(r)) return t.get(r);
    const o = e(...n);
    return t.set(r, o), o;
  };
}
function AS(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean" || typeof e == "bigint";
}
function _i(e, t = document) {
  const n = t.querySelector(e);
  if (n) return n;
  const r = t.querySelectorAll("*");
  for (let o = 0; o < r.length; o += 1) {
    const s = r[o];
    if (s.shadowRoot) {
      const a = _i(e, s.shadowRoot);
      if (a) return a;
    }
  }
  return null;
}
function lr(e, t = document) {
  const n = [], r = t.querySelectorAll(e);
  n.push(...Array.from(r));
  const o = t.querySelectorAll("*");
  for (let s = 0; s < o.length; s += 1) {
    const a = o[s];
    if (a.shadowRoot) {
      const i = lr(e, a.shadowRoot);
      n.push(...i);
    }
  }
  return n;
}
function Gn(e) {
  if (!e) return document;
  const t = e.getRootNode();
  return t instanceof ShadowRoot || t instanceof Document ? t : document;
}
function Ka(e, t) {
  return typeof e == "boolean" ? e : t.autoContrast;
}
function lh(e) {
  const t = document.createElement("style");
  return t.setAttribute("data-mantine-styles", "inline"), t.innerHTML = "*, *::before, *::after {transition: none !important;}", t.setAttribute("data-mantine-disable-transition", "true"), e && t.setAttribute("nonce", e), document.head.appendChild(t), () => document.querySelectorAll("[data-mantine-disable-transition]").forEach((r) => r.remove());
}
function LS({ keepTransitions: e } = {}) {
  const t = g.useRef(Bd), n = g.useRef(-1), r = g.use(tS), o = nS(), s = g.useRef(o?.());
  if (!r) throw new Error("[@mantine/core] MantineProvider was not found in tree");
  const a = (p) => {
    r.setColorScheme(p), t.current = e ? () => {
    } : lh(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, i = () => {
    r.clearColorScheme(), t.current = e ? () => {
    } : lh(s.current), window.clearTimeout(n.current), n.current = window.setTimeout(() => {
      t.current?.();
    }, 10);
  }, c = vS("light", { getInitialValueInEffect: !1 }), d = r.colorScheme === "auto" ? c : r.colorScheme, f = g.useCallback(() => a(d === "light" ? "dark" : "light"), [a, d]);
  return g.useEffect(() => () => {
    t.current?.(), window.clearTimeout(n.current);
  }, []), {
    colorScheme: r.colorScheme,
    setColorScheme: a,
    clearColorScheme: i,
    toggleColorScheme: f
  };
}
function bl(e, t) {
  return Array.isArray(e) ? [...e].reduce((n, r) => ({
    ...n,
    ...bl(r, t)
  }), {}) : typeof e == "function" ? e(t) : e ?? {};
}
const $S = {
  transitionDuration: 200,
  transitionTimingFunction: "ease",
  animateOpacity: !0,
  orientation: "vertical",
  keepMounted: !0,
  keepMountedMode: "activity"
}, Gg = we((e) => {
  const { children: t, expanded: n, transitionDuration: r, transitionTimingFunction: o, style: s, onTransitionEnd: a, onTransitionStart: i, animateOpacity: c, keepMounted: d, keepMountedMode: f, ref: p, orientation: m, ...h } = ce("Collapse", $S, e), v = Fg(), w = Ao(), x = pf(), b = w.respectReducedMotion && x ? 0 : r, S = (m === "horizontal" ? MS : TS)({
    expanded: n,
    transitionDuration: b,
    transitionTimingFunction: o,
    onTransitionEnd: a,
    onTransitionStart: i,
    keepMounted: !1
  });
  if (b === 0)
    return d === !0 && (f === "display-none" || v !== "test") ? f === "display-none" ? /* @__PURE__ */ l.jsx(oe, {
      ...h,
      style: {
        ...bl(s, w),
        ...n ? {} : { display: "none" }
      },
      ref: p,
      children: t
    }) : /* @__PURE__ */ l.jsx(g.Activity, {
      mode: n ? "visible" : "hidden",
      children: /* @__PURE__ */ l.jsx(oe, {
        ...h,
        style: s,
        ref: p,
        children: t
      })
    }) : n ? /* @__PURE__ */ l.jsx(oe, {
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
  }) : C = t, /* @__PURE__ */ l.jsx(oe, {
    ...h,
    ...S.getCollapseProps({
      style: {
        opacity: n || !c ? 1 : 0,
        transition: c ? `opacity ${b}ms ${o}` : "none",
        ...bl(s, w),
        ...d && f === "display-none" && j ? { display: "none" } : {}
      },
      ref: p
    }),
    children: C
  });
});
Gg.displayName = "@mantine/core/Collapse";
const [OS, Cn] = Pr("ScrollArea.Root component was not found in tree");
function Xr(e, t) {
  const n = g.useEffectEvent(t);
  tc(() => {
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
function DS(e) {
  const { style: t, ...n } = e, r = Cn(), [o, s] = g.useState(0), [a, i] = g.useState(0), c = !!(o && a);
  return Xr(r.scrollbarX, () => {
    const d = r.scrollbarX?.offsetHeight || 0;
    r.onCornerHeightChange(d), i(d);
  }), Xr(r.scrollbarY, () => {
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
function zS(e) {
  const t = Cn(), n = !!(t.scrollbarX && t.scrollbarY);
  return t.type !== "scroll" && n ? /* @__PURE__ */ l.jsx(DS, { ...e }) : null;
}
const FS = {
  scrollHideDelay: 1e3,
  type: "hover"
};
function Yg(e) {
  const { type: t, scrollHideDelay: n, scrollbars: r, getStyles: o, ref: s, ...a } = ce("ScrollAreaRoot", FS, e), [i, c] = g.useState(null), [d, f] = g.useState(null), [p, m] = g.useState(null), [h, v] = g.useState(null), [w, x] = g.useState(null), [b, S] = g.useState(0), [j, C] = g.useState(0), [E, I] = g.useState(!1), [A, P] = g.useState(!1), $ = pt(s, c);
  return /* @__PURE__ */ l.jsx(OS, {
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
      onScrollbarXEnabledChange: I,
      scrollbarY: w,
      onScrollbarYChange: x,
      scrollbarYEnabled: A,
      onScrollbarYEnabledChange: P,
      onCornerWidthChange: S,
      onCornerHeightChange: C,
      getStyles: o
    },
    children: /* @__PURE__ */ l.jsx(oe, {
      ...a,
      ref: $,
      __vars: {
        "--sa-corner-width": r !== "xy" ? "0px" : `${b}px`,
        "--sa-corner-height": r !== "xy" ? "0px" : `${j}px`
      }
    })
  });
}
Yg.displayName = "@mantine/core/ScrollAreaRoot";
function Xg(e, t) {
  const n = e / t;
  return Number.isNaN(n) ? 0 : n;
}
function ac(e) {
  const t = Xg(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
  return Math.max(r, 18);
}
function Jg(e, t) {
  return (n) => {
    if (e[0] === e[1] || t[0] === t[1]) return t[0];
    const r = (t[1] - t[0]) / (e[1] - e[0]);
    return t[0] + r * (n - e[0]);
  };
}
function _S(e, [t, n]) {
  return Math.min(n, Math.max(t, e));
}
function ch(e, t, n = "ltr") {
  const r = ac(t), o = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, s = t.scrollbar.size - o, a = t.content - t.viewport, i = s - r, c = _S(e, n === "ltr" ? [0, a] : [a * -1, 0]);
  return Jg([0, a], [0, i])(c);
}
function BS(e, t, n, r = "ltr") {
  const o = ac(n), s = o / 2, a = t || s, i = o - a, c = n.scrollbar.paddingStart + a, d = n.scrollbar.size - n.scrollbar.paddingEnd - i, f = n.content - n.viewport, p = r === "ltr" ? [0, f] : [f * -1, 0];
  return Jg([c, d], p)(e);
}
function Zg(e, t) {
  return e > 0 && e < t;
}
function zr(e) {
  return e ? parseInt(e, 10) : 0;
}
function fo(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return (r) => {
    e?.(r), (n === !1 || !r.defaultPrevented) && t?.(r);
  };
}
const [VS, Qg] = Pr("ScrollAreaScrollbar was not found in tree");
function ev(e) {
  const { sizes: t, hasThumb: n, onThumbChange: r, onThumbPointerUp: o, onThumbPointerDown: s, onThumbPositionChange: a, onDragScroll: i, onWheelScroll: c, onResize: d, ref: f, ...p } = e, m = Cn(), [h, v] = g.useState(null), w = pt(f, v), x = g.useRef(null), b = g.useRef(""), { viewport: S } = m, j = t.content - t.viewport, C = g.useEffectEvent(c), E = rs(a), I = sc(d, 10), A = (P) => {
    if (x.current) {
      const $ = P.clientX - x.current.left, T = P.clientY - x.current.top;
      i({
        x: $,
        y: T
      });
    }
  };
  return g.useEffect(() => {
    const P = ($) => {
      const T = $.target;
      h?.contains(T) && C($, j);
    };
    return document.addEventListener("wheel", P, { passive: !1 }), () => document.removeEventListener("wheel", P, { passive: !1 });
  }, [
    S,
    h,
    j
  ]), g.useEffect(E, [t, E]), Xr(h, I), Xr(m.content, I), /* @__PURE__ */ l.jsx(VS, {
    value: {
      scrollbar: h,
      hasThumb: n,
      onThumbChange: rs(r),
      onThumbPointerUp: rs(o),
      onThumbPositionChange: E,
      onThumbPointerDown: rs(s)
    },
    children: /* @__PURE__ */ l.jsx("div", {
      ...p,
      ref: w,
      "data-mantine-scrollbar": !0,
      style: {
        position: "absolute",
        ...p.style
      },
      onPointerDown: fo(e.onPointerDown, (P) => {
        P.preventDefault(), P.button === 0 && (P.target.setPointerCapture(P.pointerId), x.current = h.getBoundingClientRect(), b.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", A(P));
      }),
      onPointerMove: fo(e.onPointerMove, A),
      onPointerUp: fo(e.onPointerUp, (P) => {
        const $ = P.target;
        $.hasPointerCapture(P.pointerId) && (P.preventDefault(), $.releasePointerCapture(P.pointerId));
      }),
      onLostPointerCapture: () => {
        document.body.style.webkitUserSelect = b.current, x.current = null;
      }
    })
  });
}
const tv = (e) => {
  const { sizes: t, onSizesChange: n, style: r, ref: o, ...s } = e, a = Cn(), [i, c] = g.useState(), d = g.useRef(null), f = pt(o, d, a.onScrollbarXChange);
  return g.useEffect(() => {
    d.current && c(getComputedStyle(d.current));
  }, [d]), /* @__PURE__ */ l.jsx(ev, {
    "data-orientation": "horizontal",
    ...s,
    ref: f,
    sizes: t,
    style: {
      ...r,
      "--sa-thumb-width": `${ac(t)}px`
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.x),
    onDragScroll: (p) => e.onDragScroll(p.x),
    onWheelScroll: (p, m) => {
      if (a.viewport) {
        const h = a.viewport.scrollLeft + p.deltaX;
        e.onWheelScroll(h), Zg(h, m) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollWidth,
        viewport: a.viewport.offsetWidth,
        scrollbar: {
          size: d.current.clientWidth,
          paddingStart: zr(i.paddingLeft),
          paddingEnd: zr(i.paddingRight)
        }
      });
    }
  });
};
tv.displayName = "@mantine/core/ScrollAreaScrollbarX";
function nv(e) {
  const { sizes: t, onSizesChange: n, style: r, ref: o, ...s } = e, a = Cn(), [i, c] = g.useState(), d = g.useRef(null), f = pt(o, d, a.onScrollbarYChange);
  return g.useEffect(() => {
    d.current && c(window.getComputedStyle(d.current));
  }, []), /* @__PURE__ */ l.jsx(ev, {
    ...s,
    "data-orientation": "vertical",
    ref: f,
    sizes: t,
    style: {
      "--sa-thumb-height": `${ac(t)}px`,
      ...r
    },
    onThumbPointerDown: (p) => e.onThumbPointerDown(p.y),
    onDragScroll: (p) => e.onDragScroll(p.y),
    onWheelScroll: (p, m) => {
      if (a.viewport) {
        const h = a.viewport.scrollTop + p.deltaY;
        e.onWheelScroll(h), Zg(h, m) && p.preventDefault();
      }
    },
    onResize: () => {
      d.current && a.viewport && i && n({
        content: a.viewport.scrollHeight,
        viewport: a.viewport.offsetHeight,
        scrollbar: {
          size: d.current.clientHeight,
          paddingStart: zr(i.paddingTop),
          paddingEnd: zr(i.paddingBottom)
        }
      });
    }
  });
}
nv.displayName = "@mantine/core/ScrollAreaScrollbarY";
function ic(e) {
  const { orientation: t = "vertical", ...n } = e, { dir: r } = Yl(), o = Cn(), s = g.useRef(null), a = g.useRef(0), [i, c] = g.useState({
    content: 0,
    viewport: 0,
    scrollbar: {
      size: 0,
      paddingStart: 0,
      paddingEnd: 0
    }
  }), d = Xg(i.viewport, i.content), f = {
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
  }, p = (m, h) => BS(m, a.current, i, h);
  return t === "horizontal" ? /* @__PURE__ */ l.jsx(tv, {
    ...f,
    onThumbPositionChange: () => {
      if (o.viewport && s.current) {
        const m = o.viewport.scrollLeft, h = ch(m, i, r);
        s.current.style.transform = `translate3d(${h}px, 0, 0)`;
      }
    },
    onWheelScroll: (m) => {
      o.viewport && (o.viewport.scrollLeft = m);
    },
    onDragScroll: (m) => {
      o.viewport && (o.viewport.scrollLeft = p(m, r));
    }
  }) : t === "vertical" ? /* @__PURE__ */ l.jsx(nv, {
    ...f,
    onThumbPositionChange: () => {
      if (o.viewport && s.current) {
        const m = o.viewport.scrollTop, h = ch(m, i);
        i.scrollbar.size === 0 ? s.current.style.setProperty("--thumb-opacity", "0") : s.current.style.setProperty("--thumb-opacity", "1"), s.current.style.transform = `translate3d(0, ${h}px, 0)`;
      }
    },
    onWheelScroll: (m) => {
      o.viewport && (o.viewport.scrollTop = m);
    },
    onDragScroll: (m) => {
      o.viewport && (o.viewport.scrollTop = p(m));
    }
  }) : null;
}
ic.displayName = "@mantine/core/ScrollAreaScrollbarVisible";
function vf(e) {
  const t = Cn(), { forceMount: n, ...r } = e, [o, s] = g.useState(!1), a = e.orientation === "horizontal", i = sc(() => {
    if (t.viewport) {
      const c = t.viewport.offsetWidth < t.viewport.scrollWidth, d = t.viewport.offsetHeight < t.viewport.scrollHeight;
      s(a ? c : d);
    }
  }, 10);
  return Xr(t.viewport, i), Xr(t.content, i), n || o ? /* @__PURE__ */ l.jsx(ic, {
    "data-state": o ? "visible" : "hidden",
    ...r
  }) : null;
}
vf.displayName = "@mantine/core/ScrollAreaScrollbarAuto";
function rv(e) {
  const { forceMount: t, ...n } = e, r = Cn(), [o, s] = g.useState(!1);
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
  }, [r.scrollArea, r.scrollHideDelay]), t || o ? /* @__PURE__ */ l.jsx(vf, {
    "data-state": o ? "visible" : "hidden",
    ...n
  }) : null;
}
rv.displayName = "@mantine/core/ScrollAreaScrollbarHover";
function HS(e) {
  const { forceMount: t, ...n } = e, r = Cn(), o = e.orientation === "horizontal", [s, a] = g.useState("hidden"), i = sc(() => a("idle"), 100);
  return g.useEffect(() => {
    if (s === "idle") {
      const c = window.setTimeout(() => a("hidden"), r.scrollHideDelay);
      return () => window.clearTimeout(c);
    }
  }, [s, r.scrollHideDelay]), g.useEffect(() => {
    const { viewport: c } = r, d = o ? "scrollLeft" : "scrollTop";
    if (c) {
      let f = c[d];
      const p = () => {
        const m = c[d];
        f !== m && (a("scrolling"), i()), f = m;
      };
      return c.addEventListener("scroll", p), () => c.removeEventListener("scroll", p);
    }
  }, [
    r.viewport,
    o,
    i
  ]), t || s !== "hidden" ? /* @__PURE__ */ l.jsx(ic, {
    "data-state": s === "hidden" ? "hidden" : "visible",
    ...n,
    onPointerEnter: fo(e.onPointerEnter, () => a("interacting")),
    onPointerLeave: fo(e.onPointerLeave, () => a("idle"))
  }) : null;
}
function Gd(e) {
  const { forceMount: t, ...n } = e, r = Cn(), { onScrollbarXEnabledChange: o, onScrollbarYEnabledChange: s } = r, a = e.orientation === "horizontal";
  return g.useEffect(() => (a ? o(!0) : s(!0), () => {
    a ? o(!1) : s(!1);
  }), [
    a,
    o,
    s
  ]), r.type === "hover" ? /* @__PURE__ */ l.jsx(rv, {
    ...n,
    forceMount: t
  }) : r.type === "scroll" ? /* @__PURE__ */ l.jsx(HS, {
    ...n,
    forceMount: t
  }) : r.type === "auto" ? /* @__PURE__ */ l.jsx(vf, {
    ...n,
    forceMount: t
  }) : r.type === "always" ? /* @__PURE__ */ l.jsx(ic, { ...n }) : null;
}
Gd.displayName = "@mantine/core/ScrollAreaScrollbar";
function qS(e, t = () => {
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
function ov(e) {
  const { style: t, ref: n, ...r } = e, o = Cn(), s = Qg(), { onThumbPositionChange: a } = s, i = pt(n, s.onThumbChange), c = g.useRef(void 0), d = sc(() => {
    c.current && (c.current(), c.current = void 0);
  }, 100);
  return g.useEffect(() => {
    const { viewport: f } = o;
    if (f) {
      const p = () => {
        if (d(), !c.current) {
          const m = qS(f, a);
          c.current = m, a();
        }
      };
      return a(), f.addEventListener("scroll", p), () => f.removeEventListener("scroll", p);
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
    onPointerDownCapture: fo(e.onPointerDownCapture, (f) => {
      const p = f.target.getBoundingClientRect(), m = f.clientX - p.left, h = f.clientY - p.top;
      s.onThumbPointerDown({
        x: m,
        y: h
      });
    }),
    onPointerUp: fo(e.onPointerUp, s.onThumbPointerUp)
  });
}
ov.displayName = "@mantine/core/ScrollAreaThumb";
function Yd(e) {
  const { forceMount: t, ...n } = e, r = Qg();
  return t || r.hasThumb ? /* @__PURE__ */ l.jsx(ov, { ...n }) : null;
}
Yd.displayName = "@mantine/core/ScrollAreaThumb";
function sv({ children: e, style: t, ref: n, onWheel: r, ...o }) {
  const s = Cn(), a = pt(n, s.onViewportChange), i = (c) => {
    if (r?.(c), s.scrollbarXEnabled && s.viewport && c.shiftKey) {
      const { scrollTop: d, scrollHeight: f, clientHeight: p, scrollWidth: m, clientWidth: h } = s.viewport, v = d < 1, w = d >= f - p - 1;
      m > h && (v || w) && c.stopPropagation();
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
sv.displayName = "@mantine/core/ScrollAreaViewport";
var yf = {
  root: "m_d57069b5",
  content: "m_b1336c6",
  viewport: "m_c0783ff9",
  viewportInner: "m_f8f631dd",
  scrollbar: "m_c44ba933",
  thumb: "m_d8b5e363",
  corner: "m_21657268"
};
const av = {
  scrollHideDelay: 1e3,
  type: "hover",
  scrollbars: "xy"
}, iv = qe((e, { scrollbarSize: t, overscrollBehavior: n, scrollbars: r }) => {
  let o = n;
  return n && r && (r === "x" ? o = `${n} auto` : r === "y" && (o = `auto ${n}`)), { root: {
    "--scrollarea-scrollbar-size": tt(t),
    "--scrollarea-over-scroll-behavior": o
  } };
}), sr = we((e) => {
  const t = ce("ScrollArea", av, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, scrollbarSize: i, vars: c, type: d, scrollHideDelay: f, viewportProps: p, viewportRef: m, onScrollPositionChange: h, children: v, offsetScrollbars: w, scrollbars: x, onBottomReached: b, onTopReached: S, onLeftReached: j, onRightReached: C, overscrollBehavior: E, startScrollPosition: I, verticalScrollbarPosition: A, attributes: P, ...$ } = t, [T, B] = g.useState(!1), [z, _] = g.useState(!1), [O, q] = g.useState(!1), F = g.useRef(!0), M = g.useRef(!1), N = g.useRef(!0), R = g.useRef(!1), D = _e({
    name: "ScrollArea",
    props: t,
    classes: yf,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: c,
    varsResolver: iv
  }), H = g.useRef(null), [L, V] = g.useState(null), W = g.useCallback((ee) => {
    V((ue) => ue === ee ? ue : ee);
  }, []), Q = ng([
    m,
    H,
    W
  ]);
  return Xr(w === "present" ? L : null, () => {
    const ee = H.current;
    ee && (_(ee.scrollHeight > ee.clientHeight), q(ee.scrollWidth > ee.clientWidth));
  }), tc(() => {
    I && H.current && H.current.scrollTo({
      left: I.x ?? 0,
      top: I.y ?? 0
    });
  }, []), /* @__PURE__ */ l.jsxs(Yg, {
    getStyles: D,
    type: d === "never" ? "always" : d,
    scrollHideDelay: f,
    scrollbars: x,
    ...D("root"),
    ...$,
    children: [
      /* @__PURE__ */ l.jsx(sv, {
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
          he && !M.current && b?.(), Ce && !F.current && S?.(), M.current = he, F.current = Ce;
          const ne = se - (X - ae) >= -0.8, Y = se === 0;
          ne && !R.current && C?.(), Y && !N.current && j?.(), R.current = ne, N.current = Y;
        },
        children: v
      }),
      (x === "xy" || x === "x") && /* @__PURE__ */ l.jsx(Gd, {
        ...D("scrollbar"),
        orientation: "horizontal",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || w === "present" && !O ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Yd, { ...D("thumb") })
      }),
      (x === "xy" || x === "y") && /* @__PURE__ */ l.jsx(Gd, {
        ...D("scrollbar"),
        orientation: "vertical",
        "data-vertical-scrollbar-position": A || void 0,
        "data-hidden": d === "never" || w === "present" && !z ? !0 : void 0,
        forceMount: !0,
        onMouseEnter: () => B(!0),
        onMouseLeave: () => B(!1),
        children: /* @__PURE__ */ l.jsx(Yd, { ...D("thumb") })
      }),
      /* @__PURE__ */ l.jsx(zS, {
        ...D("corner"),
        "data-vertical-scrollbar-position": A || void 0,
        "data-hovered": T || void 0,
        "data-hidden": d === "never" || void 0
      })
    ]
  });
});
sr.displayName = "@mantine/core/ScrollArea";
const bf = we((e) => {
  const { children: t, classNames: n, styles: r, scrollbarSize: o, scrollHideDelay: s, type: a, dir: i, offsetScrollbars: c, overscrollBehavior: d, viewportRef: f, onScrollPositionChange: p, unstyled: m, variant: h, viewportProps: v, scrollbars: w, style: x, vars: b, onBottomReached: S, onTopReached: j, startScrollPosition: C, verticalScrollbarPosition: E, onOverflowChange: I, ...A } = ce("ScrollAreaAutosize", av, e), P = g.useRef(null), [$, T] = g.useState(null), B = g.useCallback((F) => {
    T((M) => M === F ? M : F);
  }, []), z = ng([
    f,
    P,
    B
  ]), _ = g.useRef(!1), O = g.useRef(!1), q = g.useEffectEvent(() => {
    const F = P.current;
    if (!F || !I) return;
    const M = F.scrollHeight > F.clientHeight;
    M !== _.current && (O.current ? I(M) : (O.current = !0, M && I(!0)), _.current = M);
  });
  return Xr(I ? $ : null, q), /* @__PURE__ */ l.jsx(oe, {
    ...A,
    variant: h,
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
      children: /* @__PURE__ */ l.jsx(sr, {
        classNames: n,
        styles: r,
        scrollHideDelay: s,
        scrollbarSize: o,
        type: a,
        dir: i,
        offsetScrollbars: c,
        overscrollBehavior: d,
        viewportRef: z,
        onScrollPositionChange: p,
        unstyled: m,
        variant: h,
        viewportProps: v,
        vars: b,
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
sr.classes = yf;
sr.varsResolver = iv;
bf.displayName = "@mantine/core/ScrollAreaAutosize";
bf.classes = yf;
sr.Autosize = bf;
const WS = {
  duration: 100,
  transition: "fade"
};
function dh(e, t) {
  return {
    ...WS,
    ...t,
    ...e
  };
}
const [US, Rr] = Pr("ModalBase component was not found in tree");
function KS({ opened: e, transitionDuration: t }) {
  const [n, r] = g.useState(e), o = g.useRef(-1), s = pf() ? 0 : t;
  return g.useEffect(() => (e ? (r(!0), window.clearTimeout(o.current)) : s === 0 ? r(!1) : o.current = window.setTimeout(() => r(!1), s), () => window.clearTimeout(o.current)), [e, s]), n;
}
function GS({ id: e, transitionProps: t, opened: n, trapFocus: r, closeOnEscape: o, onClose: s, returnFocus: a, handledEscapeEvents: i }) {
  const c = kn(e), [d, f] = g.useState(!1), [p, m] = g.useState(!1), h = typeof t?.duration == "number" ? t?.duration : 200, v = KS({
    opened: n,
    transitionDuration: h
  });
  return wS("keydown", (w) => {
    w.key === "Escape" && o && !w.isComposing && n && !i?.has(w) && w.target?.getAttribute("data-mantine-stop-propagation") !== "true" && (i?.add(w), s());
  }, { capture: !0 }), r0({
    opened: n,
    shouldReturnFocus: r && a
  }), {
    _id: c,
    titleMounted: d,
    bodyMounted: p,
    shouldLockScroll: v,
    setTitleMounted: f,
    setBodyMounted: m
  };
}
var Xn = function() {
  return Xn = Object.assign || function(t) {
    for (var n, r = 1, o = arguments.length; r < o; r++) {
      n = arguments[r];
      for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s]);
    }
    return t;
  }, Xn.apply(this, arguments);
};
function lv(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
function YS(e, t, n) {
  if (n || arguments.length === 2) for (var r = 0, o = t.length, s; r < o; r++)
    (s || !(r in t)) && (s || (s = Array.prototype.slice.call(t, 0, r)), s[r] = t[r]);
  return e.concat(s || Array.prototype.slice.call(t));
}
var Bi = "right-scroll-bar-position", Vi = "width-before-scroll-bar", XS = "with-scroll-bars-hidden", JS = "--removed-body-scroll-bar-size";
function ad(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function ZS(e, t) {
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
var QS = typeof window < "u" ? g.useLayoutEffect : g.useEffect, uh = /* @__PURE__ */ new WeakMap();
function ek(e, t) {
  var n = ZS(null, function(r) {
    return e.forEach(function(o) {
      return ad(o, r);
    });
  });
  return QS(function() {
    var r = uh.get(n);
    if (r) {
      var o = new Set(r), s = new Set(e), a = n.current;
      o.forEach(function(i) {
        s.has(i) || ad(i, null);
      }), s.forEach(function(i) {
        o.has(i) || ad(i, a);
      });
    }
    uh.set(n, e);
  }, [e]), n;
}
function tk(e) {
  return e;
}
function nk(e, t) {
  t === void 0 && (t = tk);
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
  return o;
}
function rk(e) {
  e === void 0 && (e = {});
  var t = nk(null);
  return t.options = Xn({ async: !0, ssr: !1 }, e), t;
}
var cv = function(e) {
  var t = e.sideCar, n = lv(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = t.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return g.createElement(r, Xn({}, n));
};
cv.isSideCarExport = !0;
function ok(e, t) {
  return e.useMedium(t), cv;
}
var dv = rk(), id = function() {
}, lc = g.forwardRef(function(e, t) {
  var n = g.useRef(null), r = g.useState({
    onScrollCapture: id,
    onWheelCapture: id,
    onTouchMoveCapture: id
  }), o = r[0], s = r[1], a = e.forwardProps, i = e.children, c = e.className, d = e.removeScrollBar, f = e.enabled, p = e.shards, m = e.sideCar, h = e.noRelative, v = e.noIsolation, w = e.inert, x = e.allowPinchZoom, b = e.as, S = b === void 0 ? "div" : b, j = e.gapMode, C = lv(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), E = m, I = ek([n, t]), A = Xn(Xn({}, C), o);
  return g.createElement(
    g.Fragment,
    null,
    f && g.createElement(E, { sideCar: dv, removeScrollBar: d, shards: p, noRelative: h, noIsolation: v, inert: w, setCallbacks: s, allowPinchZoom: !!x, lockRef: n, gapMode: j }),
    a ? g.cloneElement(g.Children.only(i), Xn(Xn({}, A), { ref: I })) : g.createElement(S, Xn({}, A, { className: c, ref: I }), i)
  );
});
lc.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
lc.classNames = {
  fullWidth: Vi,
  zeroRight: Bi
};
var sk = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function ak() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = sk();
  return t && e.setAttribute("nonce", t), e;
}
function ik(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function lk(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var ck = function() {
  var e = 0, t = null;
  return {
    add: function(n) {
      e == 0 && (t = ak()) && (ik(t, n), lk(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, dk = function() {
  var e = ck();
  return function(t, n) {
    g.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && n]);
  };
}, uv = function() {
  var e = dk(), t = function(n) {
    var r = n.styles, o = n.dynamic;
    return e(r, o), null;
  };
  return t;
}, uk = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, ld = function(e) {
  return parseInt(e || "", 10) || 0;
}, fk = function(e) {
  var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], o = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [ld(n), ld(r), ld(o)];
}, pk = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return uk;
  var t = fk(e), n = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, r - n + t[2] - t[0])
  };
}, hk = uv(), ds = "data-scroll-locked", mk = function(e, t, n, r) {
  var o = e.left, s = e.top, a = e.right, i = e.gap;
  return n === void 0 && (n = "margin"), `
  .`.concat(XS, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(i, "px ").concat(r, `;
  }
  body[`).concat(ds, `] {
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
  
  .`).concat(Bi, ` {
    right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Vi, ` {
    margin-right: `).concat(i, "px ").concat(r, `;
  }
  
  .`).concat(Bi, " .").concat(Bi, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(Vi, " .").concat(Vi, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(ds, `] {
    `).concat(JS, ": ").concat(i, `px;
  }
`);
}, fh = function() {
  var e = parseInt(document.body.getAttribute(ds) || "0", 10);
  return isFinite(e) ? e : 0;
}, gk = function() {
  g.useEffect(function() {
    return document.body.setAttribute(ds, (fh() + 1).toString()), function() {
      var e = fh() - 1;
      e <= 0 ? document.body.removeAttribute(ds) : document.body.setAttribute(ds, e.toString());
    };
  }, []);
}, vk = function(e) {
  var t = e.noRelative, n = e.noImportant, r = e.gapMode, o = r === void 0 ? "margin" : r;
  gk();
  var s = g.useMemo(function() {
    return pk(o);
  }, [o]);
  return g.createElement(hk, { styles: mk(s, !t, o, n ? "" : "!important") });
}, Xd = !1;
if (typeof window < "u")
  try {
    var bi = Object.defineProperty({}, "passive", {
      get: function() {
        return Xd = !0, !0;
      }
    });
    window.addEventListener("test", bi, bi), window.removeEventListener("test", bi, bi);
  } catch {
    Xd = !1;
  }
var Uo = Xd ? { passive: !1 } : !1, yk = function(e) {
  return e.tagName === "TEXTAREA";
}, fv = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var n = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    n[t] !== "hidden" && // contains scroll inside self
    !(n.overflowY === n.overflowX && !yk(e) && n[t] === "visible")
  );
}, bk = function(e) {
  return fv(e, "overflowY");
}, wk = function(e) {
  return fv(e, "overflowX");
}, ph = function(e, t) {
  var n = t.ownerDocument, r = t;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var o = pv(e, r);
    if (o) {
      var s = hv(e, r), a = s[1], i = s[2];
      if (a > i)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== n.body);
  return !1;
}, xk = function(e) {
  var t = e.scrollTop, n = e.scrollHeight, r = e.clientHeight;
  return [
    t,
    n,
    r
  ];
}, jk = function(e) {
  var t = e.scrollLeft, n = e.scrollWidth, r = e.clientWidth;
  return [
    t,
    n,
    r
  ];
}, pv = function(e, t) {
  return e === "v" ? bk(t) : wk(t);
}, hv = function(e, t) {
  return e === "v" ? xk(t) : jk(t);
}, Sk = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, kk = function(e, t, n, r, o) {
  var s = Sk(e, window.getComputedStyle(t).direction), a = s * r, i = n.target, c = t.contains(i), d = !1, f = a > 0, p = 0, m = 0;
  do {
    if (!i)
      break;
    var h = hv(e, i), v = h[0], w = h[1], x = h[2], b = w - x - s * v;
    (v || b) && pv(e, i) && (p += b, m += v);
    var S = i.parentNode;
    i = S && S.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? S.host : S;
  } while (
    // portaled content
    !c && i !== document.body || // self content
    c && (t.contains(i) || t === i)
  );
  return (f && Math.abs(p) < 1 || !f && Math.abs(m) < 1) && (d = !0), d;
}, wi = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, hh = function(e) {
  return [e.deltaX, e.deltaY];
}, mh = function(e) {
  return e && "current" in e ? e.current : e;
}, Ck = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Ek = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Nk = 0, Ko = [];
function Pk(e) {
  var t = g.useRef([]), n = g.useRef([0, 0]), r = g.useRef(), o = g.useState(Nk++)[0], s = g.useState(uv)[0], a = g.useRef(e);
  g.useEffect(function() {
    a.current = e;
  }, [e]), g.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(o));
      var w = YS([e.lockRef.current], (e.shards || []).map(mh), !0).filter(Boolean);
      return w.forEach(function(x) {
        return x.classList.add("allow-interactivity-".concat(o));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(o)), w.forEach(function(x) {
          return x.classList.remove("allow-interactivity-".concat(o));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var i = g.useCallback(function(w, x) {
    if ("touches" in w && w.touches.length === 2 || w.type === "wheel" && w.ctrlKey)
      return !a.current.allowPinchZoom;
    var b = wi(w), S = n.current, j = "deltaX" in w ? w.deltaX : S[0] - b[0], C = "deltaY" in w ? w.deltaY : S[1] - b[1], E, I = w.target, A = Math.abs(j) > Math.abs(C) ? "h" : "v";
    if ("touches" in w && A === "h" && I.type === "range")
      return !1;
    var P = window.getSelection(), $ = P && P.anchorNode, T = $ ? $ === I || $.contains(I) : !1;
    if (T)
      return !1;
    var B = ph(A, I);
    if (!B)
      return !0;
    if (B ? E = A : (E = A === "v" ? "h" : "v", B = ph(A, I)), !B)
      return !1;
    if (!r.current && "changedTouches" in w && (j || C) && (r.current = E), !E)
      return !0;
    var z = r.current || E;
    return kk(z, x, w, z === "h" ? j : C);
  }, []), c = g.useCallback(function(w) {
    var x = w;
    if (!(!Ko.length || Ko[Ko.length - 1] !== s)) {
      var b = "deltaY" in x ? hh(x) : wi(x), S = t.current.filter(function(E) {
        return E.name === x.type && (E.target === x.target || x.target === E.shadowParent) && Ck(E.delta, b);
      })[0];
      if (S && S.should) {
        x.cancelable && x.preventDefault();
        return;
      }
      if (!S) {
        var j = (a.current.shards || []).map(mh).filter(Boolean).filter(function(E) {
          return E.contains(x.target);
        }), C = j.length > 0 ? i(x, j[0]) : !a.current.noIsolation;
        C && x.cancelable && x.preventDefault();
      }
    }
  }, []), d = g.useCallback(function(w, x, b, S) {
    var j = { name: w, delta: x, target: b, should: S, shadowParent: Rk(b) };
    t.current.push(j), setTimeout(function() {
      t.current = t.current.filter(function(C) {
        return C !== j;
      });
    }, 1);
  }, []), f = g.useCallback(function(w) {
    n.current = wi(w), r.current = void 0;
  }, []), p = g.useCallback(function(w) {
    d(w.type, hh(w), w.target, i(w, e.lockRef.current));
  }, []), m = g.useCallback(function(w) {
    d(w.type, wi(w), w.target, i(w, e.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Ko.push(s), e.setCallbacks({
      onScrollCapture: p,
      onWheelCapture: p,
      onTouchMoveCapture: m
    }), document.addEventListener("wheel", c, Uo), document.addEventListener("touchmove", c, Uo), document.addEventListener("touchstart", f, Uo), function() {
      Ko = Ko.filter(function(w) {
        return w !== s;
      }), document.removeEventListener("wheel", c, Uo), document.removeEventListener("touchmove", c, Uo), document.removeEventListener("touchstart", f, Uo);
    };
  }, []);
  var h = e.removeScrollBar, v = e.inert;
  return g.createElement(
    g.Fragment,
    null,
    v ? g.createElement(s, { styles: Ek(o) }) : null,
    h ? g.createElement(vk, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Rk(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Tk = ok(dv, Pk);
var mv = g.forwardRef(function(e, t) {
  return g.createElement(lc, Xn({}, e, { ref: t, sideCar: Tk }));
});
mv.classNames = lc.classNames;
function gv({ keepMounted: e, keepMountedMode: t = "activity", opened: n, onClose: r, id: o, transitionProps: s, onExitTransitionEnd: a, onEnterTransitionEnd: i, trapFocus: c, closeOnEscape: d, returnFocus: f, closeOnClickOutside: p, withinPortal: m, portalProps: h, lockScroll: v, children: w, zIndex: x, shadow: b, padding: S, __vars: j, unstyled: C, removeScrollProps: E, __handledEscapeEvents: I, ...A }) {
  const { _id: P, titleMounted: $, bodyMounted: T, shouldLockScroll: B, setTitleMounted: z, setBodyMounted: _ } = GS({
    id: o,
    transitionProps: s,
    opened: n,
    trapFocus: c,
    closeOnEscape: d,
    onClose: r,
    returnFocus: f,
    handledEscapeEvents: I
  }), { key: O, ...q } = E || {};
  return /* @__PURE__ */ l.jsx(il, {
    ...h,
    withinPortal: m,
    children: /* @__PURE__ */ l.jsx(US, {
      value: {
        opened: n,
        onClose: r,
        closeOnClickOutside: p,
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
        bodyMounted: T,
        setTitleMounted: z,
        setBodyMounted: _,
        trapFocus: c,
        closeOnEscape: d,
        zIndex: x,
        unstyled: C
      },
      children: /* @__PURE__ */ l.jsx(mv, {
        enabled: B && v,
        ...q,
        children: /* @__PURE__ */ l.jsx(oe, {
          ...A,
          id: P,
          __vars: {
            ...j,
            "--mb-z-index": (x || To("modal")).toString(),
            "--mb-shadow": rS(b),
            "--mb-padding": cn(S)
          },
          children: w
        })
      }, O)
    })
  });
}
gv.displayName = "@mantine/core/ModalBase";
function Ik() {
  const e = Rr();
  return g.useEffect(() => (e.setBodyMounted(!0), () => e.setBodyMounted(!1)), []), e.getBodyId();
}
var vs = {
  title: "m_615af6c9",
  header: "m_b5489c3c",
  inner: "m_60c222c7",
  content: "m_fd1ab0aa",
  close: "m_606cb269",
  body: "m_5df29311"
};
function vv({ className: e, ...t }) {
  const n = Ik(), r = Rr();
  return /* @__PURE__ */ l.jsx(oe, {
    id: n,
    className: jr({ [vs.body]: !r.unstyled }, e),
    ...t
  });
}
vv.displayName = "@mantine/core/ModalBaseBody";
function yv({ className: e, onClick: t, ...n }) {
  const r = Rr();
  return /* @__PURE__ */ l.jsx(nc, {
    ...n,
    onClick: (o) => {
      r.onClose(), t?.(o);
    },
    className: jr({ [vs.close]: !r.unstyled }, e),
    unstyled: r.unstyled
  });
}
yv.displayName = "@mantine/core/ModalBaseCloseButton";
function bv({ transitionProps: e, className: t, innerProps: n, onKeyDown: r, style: o, ref: s, ...a }) {
  const i = Rr();
  return /* @__PURE__ */ l.jsx(hl, {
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
      className: jr({ [vs.inner]: !i.unstyled }, n.className),
      children: /* @__PURE__ */ l.jsx(o0, {
        active: i.opened && i.trapFocus,
        innerRef: s,
        children: /* @__PURE__ */ l.jsx(Zt, {
          ...a,
          component: "section",
          role: "dialog",
          tabIndex: -1,
          "aria-modal": !0,
          "aria-describedby": i.bodyMounted ? i.getBodyId() : void 0,
          "aria-labelledby": i.titleMounted ? i.getTitleId() : void 0,
          style: [o, c],
          className: jr({ [vs.content]: !i.unstyled }, t),
          unstyled: i.unstyled,
          children: a.children
        })
      })
    })
  });
}
bv.displayName = "@mantine/core/ModalBaseContent";
function wv({ className: e, ...t }) {
  const n = Rr();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "header",
    className: jr({ [vs.header]: !n.unstyled }, e),
    ...t
  });
}
wv.displayName = "@mantine/core/ModalBaseHeader";
const Mk = {
  duration: 200,
  timingFunction: "ease",
  transition: "fade"
};
function Ak(e) {
  const t = Rr();
  return {
    ...Mk,
    ...t.transitionProps,
    ...e
  };
}
function xv({ onClick: e, transitionProps: t, style: n, visible: r, ...o }) {
  const s = Rr(), a = Ak(t);
  return /* @__PURE__ */ l.jsx(hl, {
    mounted: r !== void 0 ? r : s.opened,
    ...a,
    transition: "fade",
    children: (i) => /* @__PURE__ */ l.jsx(s0, {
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
xv.displayName = "@mantine/core/ModalBaseOverlay";
function Lk() {
  const e = Rr();
  return g.useEffect(() => (e.setTitleMounted(!0), () => e.setTitleMounted(!1)), []), e.getTitleId();
}
function jv({ className: e, ...t }) {
  const n = Lk(), r = Rr();
  return /* @__PURE__ */ l.jsx(oe, {
    component: "h2",
    className: jr({ [vs.title]: !r.unstyled }, e),
    id: n,
    ...t
  });
}
jv.displayName = "@mantine/core/ModalBaseTitle";
function $k({ children: e }) {
  return /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Ok = {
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
var Sv = { root: "m_8bffd616" };
const zn = hf((e) => {
  const t = ce("Flex", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, gap: c, rowGap: d, columnGap: f, align: p, justify: m, wrap: h, direction: v, attributes: w, ...x } = t, b = _e({
    name: "Flex",
    classes: Sv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i
  }), S = Ao(), j = _g(), C = oS({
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
    data: Ok
  }), E = sS(), I = E && C.hasResponsiveStyles ? aS(C.styles, C.media) : j;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [C.hasResponsiveStyles && /* @__PURE__ */ l.jsx(mf, {
    selector: `.${I}`,
    styles: C.styles,
    media: C.media,
    deduplicate: E
  }), /* @__PURE__ */ l.jsx(oe, {
    ...b("root", {
      className: I,
      style: gf(C.inlineStyles)
    }),
    ...x
  })] });
});
zn.classes = Sv;
zn.displayName = "@mantine/core/Flex";
function Dk(e, t) {
  if (!t || !e) return !1;
  let n = t.parentNode;
  for (; n != null; ) {
    if (n === e) return !0;
    n = n.parentNode;
  }
  return !1;
}
function zk({ target: e, parent: t, ref: n, displayAfterTransitionEnd: r, onTransitionStart: o, onTransitionEnd: s }) {
  const a = g.useRef(-1), i = g.useRef(e), [c, d] = g.useState(!1), [f, p] = g.useState(typeof r == "boolean" ? r : !1), m = () => {
    if (!e || !t || !n.current) return;
    const x = e.getBoundingClientRect(), b = t.getBoundingClientRect(), S = t.offsetWidth === 0 ? 1 : b.width / t.offsetWidth, j = t.offsetHeight === 0 ? 1 : b.height / t.offsetHeight, C = window.getComputedStyle(e), E = window.getComputedStyle(t), I = zr(C.borderTopWidth) + zr(E.borderTopWidth), A = zr(C.borderLeftWidth) + zr(E.borderLeftWidth), P = {
      top: (x.top - b.top) / j - I,
      left: (x.left - b.left) / S - A,
      width: x.width / S,
      height: x.height / j
    };
    n.current.style.transform = `translateY(${P.top}px) translateX(${P.left}px)`, n.current.style.width = `${P.width}px`, n.current.style.height = `${P.height}px`;
  }, h = () => {
    window.clearTimeout(a.current), n.current && (n.current.style.transitionDuration = "0ms"), m(), a.current = window.setTimeout(() => {
      n.current && (n.current.style.transitionDuration = "");
    }, 30);
  }, v = g.useRef(null), w = g.useRef(null);
  return g.useEffect(() => {
    if (c && i.current !== e && o && o(), i.current = e, m(), e)
      return v.current = new ResizeObserver(h), v.current.observe(e), t && (w.current = new ResizeObserver(h), w.current.observe(t)), () => {
        v.current?.disconnect(), w.current?.disconnect();
      };
  }, [t, e]), g.useEffect(() => {
    if (t) {
      const x = (b) => {
        Dk(b.target, t) && (h(), p(!1));
      };
      return t.addEventListener("transitionend", x), () => {
        t.removeEventListener("transitionend", x);
      };
    }
  }, [t]), g.useEffect(() => {
    if (n.current && s) {
      const x = (b) => {
        b.propertyName === "transform" && s();
      };
      return n.current.addEventListener("transitionend", x), () => {
        n.current?.removeEventListener("transitionend", x);
      };
    }
  }, [s]), SS(() => {
    Ug() !== "test" && d(!0);
  }, 20, { autoInvoke: !0 }), NS((x) => {
    x.forEach((b) => {
      b.type === "attributes" && b.attributeName === "dir" && h();
    });
  }, {
    attributes: !0,
    attributeFilter: ["dir"]
  }, () => document.documentElement), {
    initialized: c,
    hidden: f
  };
}
var kv = { root: "m_96b553a6" };
const Cv = qe((e, { transitionDuration: t }, { shouldReduceMotion: n }) => ({ root: { "--transition-duration": e.respectReducedMotion && n ? "0ms" : typeof t == "number" ? `${t}ms` : t || "150ms" } })), cc = we((e) => {
  const t = ce("FloatingIndicator", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, target: c, parent: d, transitionDuration: f, mod: p, displayAfterTransitionEnd: m, onTransitionStart: h, onTransitionEnd: v, attributes: w, ref: x, ...b } = t, S = pf(), j = _e({
    name: "FloatingIndicator",
    classes: kv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Cv,
    stylesCtx: { shouldReduceMotion: S }
  }), C = g.useRef(null), { initialized: E, hidden: I } = zk({
    target: c,
    parent: d,
    ref: C,
    displayAfterTransitionEnd: m,
    onTransitionStart: h,
    onTransitionEnd: v
  }), A = pt(x, C);
  return !c || !d ? null : /* @__PURE__ */ l.jsx(oe, {
    ref: A,
    mod: [{
      initialized: E,
      hidden: I
    }, p],
    ...j("root"),
    ...b
  });
});
cc.displayName = "@mantine/core/FloatingIndicator";
cc.classes = kv;
cc.varsResolver = Cv;
const [Fk, wf] = Pr("Accordion component was not found in the tree"), [_k, Ev] = Pr("Accordion.Item component was not found in the tree");
var Ga = {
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
const xf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, chevron: a, icon: i, onClick: c, onKeyDown: d, children: f, disabled: p, mod: m, ...h } = ce("AccordionControl", null, e), { value: v } = Ev(), w = wf(), x = w.isItemActive(v), b = typeof w.order == "number", S = `h${w.order}`, j = /* @__PURE__ */ l.jsxs(er, {
    ...w.getStyles("control", {
      className: n,
      classNames: t,
      style: r,
      styles: o,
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
    onKeyDown: rg({
      siblingSelector: "[data-accordion-control]",
      parentSelector: "[data-accordion]",
      activateOnFocus: !1,
      loop: w.loop,
      orientation: "vertical",
      onKeyDown: d
    }),
    ...h,
    children: [
      /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: {
          rotate: !w.disableChevronRotation && x,
          position: w.chevronPosition
        },
        ...w.getStyles("chevron", {
          classNames: t,
          styles: o
        }),
        children: a || w.chevron
      }),
      /* @__PURE__ */ l.jsx("span", {
        ...w.getStyles("label", {
          classNames: t,
          styles: o
        }),
        children: f
      }),
      i && /* @__PURE__ */ l.jsx(oe, {
        component: "span",
        mod: { "chevron-position": w.chevronPosition },
        ...w.getStyles("icon", {
          classNames: t,
          styles: o
        }),
        children: i
      })
    ]
  });
  return b ? /* @__PURE__ */ l.jsx(S, {
    ...w.getStyles("itemTitle", {
      classNames: t,
      styles: o
    }),
    children: j
  }) : j;
});
xf.displayName = "@mantine/core/AccordionControl";
xf.classes = Ga;
const jf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, value: a, mod: i, ...c } = ce("AccordionItem", null, e), d = wf();
  return /* @__PURE__ */ l.jsx(_k, {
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
jf.displayName = "@mantine/core/AccordionItem";
jf.classes = Ga;
const Sf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, keepMounted: i, keepMountedMode: c, ...d } = ce("AccordionPanel", null, e), { value: f } = Ev(), p = wf();
  return /* @__PURE__ */ l.jsx(Gg, {
    ...p.getStyles("panel", {
      className: n,
      classNames: t,
      style: r,
      styles: o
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
        styles: o
      }),
      children: a
    })
  });
});
Sf.displayName = "@mantine/core/AccordionPanel";
Sf.classes = Ga;
const Bk = {
  multiple: !1,
  loop: !0,
  disableChevronRotation: !1,
  disableCollapse: !1,
  chevronPosition: "right",
  variant: "default",
  chevronSize: "auto",
  chevronIconSize: 16,
  keepMountedMode: "activity"
}, Nv = qe((e, { transitionDuration: t, chevronSize: n, radius: r }) => ({ root: {
  "--accordion-transition-duration": t === void 0 ? void 0 : `${t}ms`,
  "--accordion-chevron-size": n === void 0 ? void 0 : tt(n),
  "--accordion-radius": r === void 0 ? void 0 : Gt(r)
} })), ze = to((e) => {
  const t = ce("Accordion", Bk, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, children: c, multiple: d, value: f, defaultValue: p, onChange: m, id: h, loop: v, transitionDuration: w, disableChevronRotation: x, disableCollapse: b, chevronPosition: S, chevronSize: j, order: C, chevron: E, variant: I, radius: A, chevronIconSize: P, attributes: $, keepMounted: T, keepMountedMode: B, ...z } = t, _ = kn(h), [O, q] = $t({
    value: f,
    defaultValue: p,
    finalValue: d ? [] : null,
    onChange: m
  }), F = (R) => Array.isArray(O) ? O.includes(R) : R === O, M = (R) => {
    if (!Array.isArray(O) && b && R === O) return;
    const D = Array.isArray(O) ? O.includes(R) ? O.filter((H) => H !== R) : [...O, R] : R === O ? null : R;
    q(D);
  }, N = _e({
    name: "Accordion",
    classes: Ga,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    vars: i,
    varsResolver: Nv
  });
  return /* @__PURE__ */ l.jsx(Fk, {
    value: {
      isItemActive: F,
      onChange: M,
      getControlId: vl(`${_}-control`, "Accordion.Item component was rendered with invalid value or without value"),
      getRegionId: vl(`${_}-panel`, "Accordion.Item component was rendered with invalid value or without value"),
      chevron: E === null ? null : E || /* @__PURE__ */ l.jsx(og, { size: P }),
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
    children: /* @__PURE__ */ l.jsx(oe, {
      ...N("root"),
      id: _,
      ...z,
      variant: I,
      "data-accordion": !0,
      children: c
    })
  });
});
ze.classes = Ga;
ze.varsResolver = Nv;
ze.displayName = "@mantine/core/Accordion";
ze.Item = jf;
ze.Panel = Sf;
ze.Control = xf;
ze.Chevron = og;
var Pv = {
  root: "m_66836ed3",
  wrapper: "m_a5d60502",
  body: "m_667c2793",
  title: "m_6a03f287",
  label: "m_698f4f23",
  icon: "m_667f2a6a",
  message: "m_7fa78076",
  closeButton: "m_87f54839"
};
const Rv = qe((e, { radius: t, color: n, variant: r, autoContrast: o }) => {
  const s = e.variantColorResolver({
    color: n || e.primaryColor,
    theme: e,
    variant: r || "light",
    autoContrast: o
  });
  return { root: {
    "--alert-radius": t === void 0 ? void 0 : Gt(t),
    "--alert-bg": n || r ? s.background : void 0,
    "--alert-color": s.color,
    "--alert-bd": n || r ? s.border : void 0
  } };
}), Ya = we((e) => {
  const t = ce("Alert", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, radius: c, color: d, title: f, children: p, id: m, icon: h, withCloseButton: v, onClose: w, closeButtonLabel: x, variant: b, autoContrast: S, role: j, attributes: C, ...E } = t, I = _e({
    name: "Alert",
    classes: Pv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    vars: i,
    varsResolver: Rv
  }), A = kn(m), P = f && `${A}-title` || void 0, $ = `${A}-body`;
  return /* @__PURE__ */ l.jsx(oe, {
    id: A,
    ...I("root", { variant: b }),
    variant: b,
    ...E,
    role: j || "alert",
    "aria-describedby": p ? $ : void 0,
    "aria-labelledby": f ? P : void 0,
    children: /* @__PURE__ */ l.jsxs("div", {
      ...I("wrapper"),
      children: [
        h && /* @__PURE__ */ l.jsx("div", {
          ...I("icon"),
          children: h
        }),
        /* @__PURE__ */ l.jsxs("div", {
          ...I("body"),
          children: [f && /* @__PURE__ */ l.jsx("div", {
            ...I("title"),
            "data-with-close-button": v || void 0,
            children: /* @__PURE__ */ l.jsx("span", {
              id: P,
              ...I("label"),
              children: f
            })
          }), p && /* @__PURE__ */ l.jsx("div", {
            id: $,
            ...I("message"),
            "data-variant": b,
            children: p
          })]
        }),
        v && /* @__PURE__ */ l.jsx(nc, {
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
Ya.classes = Pv;
Ya.varsResolver = Rv;
Ya.displayName = "@mantine/core/Alert";
function Tv(e) {
  return typeof e == "string" ? {
    value: e,
    label: e
  } : typeof e == "object" && "value" in e && !("label" in e) ? {
    value: e.value,
    label: `${e.value}`,
    disabled: e.disabled
  } : typeof e == "object" && "group" in e ? {
    group: e.group,
    items: e.items.map((t) => Tv(t))
  } : typeof e == "number" || typeof e == "bigint" || typeof e == "boolean" ? {
    value: e,
    label: `${e}`
  } : e;
}
function Iv(e) {
  return e ? e.map((t) => Tv(t)) : [];
}
function Mv(e) {
  return e.reduce((t, n) => "group" in n ? {
    ...t,
    ...Mv(n.items)
  } : (t[`${n.value}`] = n, t), {});
}
var qt = {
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
const Vk = { error: null }, Av = qe((e, { size: t, color: n }) => ({ chevron: {
  "--combobox-chevron-size": We(t, "combobox-chevron-size"),
  "--combobox-chevron-color": n ? Et(n, e) : void 0
} })), Xa = we((e) => {
  const t = ce("ComboboxChevron", Vk, e), { size: n, error: r, style: o, className: s, classNames: a, styles: i, unstyled: c, vars: d, attributes: f, mod: p, ...m } = t, h = _e({
    name: "ComboboxChevron",
    classes: qt,
    props: t,
    style: o,
    className: s,
    classNames: a,
    styles: i,
    unstyled: c,
    vars: d,
    varsResolver: Av,
    attributes: f,
    rootSelector: "chevron"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: "svg",
    ...m,
    ...h("chevron"),
    size: n,
    viewBox: "0 0 15 15",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    mod: [
      "combobox-chevron",
      { error: r },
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
Xa.classes = qt;
Xa.varsResolver = Av;
Xa.displayName = "@mantine/core/ComboboxChevron";
const [Hk, gn] = Pr("Combobox component was not found in tree");
function Lv({ onMouseDown: e, onClick: t, onClear: n, ...r }) {
  return /* @__PURE__ */ l.jsx(wn.ClearButton, {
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
Lv.displayName = "@mantine/core/ComboboxClearButton";
const kf = we((e) => {
  const { classNames: t, styles: n, className: r, style: o, hidden: s, ...a } = ce("ComboboxDropdown", null, e), i = gn();
  return /* @__PURE__ */ l.jsx(dn.Dropdown, {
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
kf.classes = qt;
kf.displayName = "@mantine/core/ComboboxDropdown";
const qk = { refProp: "ref" }, $v = we((e) => {
  const { children: t, refProp: n, ref: r } = ce("ComboboxDropdownTarget", qk, e);
  if (gn(), !a0(t)) throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  return /* @__PURE__ */ l.jsx(dn.Target, {
    ref: r,
    refProp: n,
    children: t
  });
});
$v.displayName = "@mantine/core/ComboboxDropdownTarget";
const Cf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ComboboxEmpty", null, e), i = gn();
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
Cf.classes = qt;
Cf.displayName = "@mantine/core/ComboboxEmpty";
function Ef({ onKeyDown: e, onClick: t, withKeyboardNavigation: n, withAriaAttributes: r, withExpandedAttribute: o, targetType: s, autoComplete: a }) {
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
    onKeyDown: f,
    onClick: (h) => {
      s === "button" && h.currentTarget.focus(), t?.(h);
    }
  };
}
const Wk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, Ov = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: r, withAriaAttributes: o, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxEventsTarget", Wk, e), f = Xl(t);
  if (!f) throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = gn(), m = Ef({
    targetType: a,
    withAriaAttributes: o,
    withKeyboardNavigation: r,
    withExpandedAttribute: s,
    onKeyDown: f.props.onKeyDown,
    onClick: f.props.onClick,
    autoComplete: i
  });
  return g.cloneElement(f, {
    ...m,
    ...d,
    [n]: pt(c, p.store.targetRef, Qu(f))
  });
});
Ov.displayName = "@mantine/core/ComboboxEventsTarget";
const Nf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ComboboxFooter", null, e), i = gn();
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
Nf.classes = qt;
Nf.displayName = "@mantine/core/ComboboxFooter";
const Pf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, label: i, id: c, ...d } = ce("ComboboxGroup", null, e), f = gn(), p = kn(c), m = i != null && i !== !1 && i !== "";
  return /* @__PURE__ */ l.jsxs(oe, {
    role: "group",
    "aria-labelledby": m ? p : void 0,
    ...f.getStyles("group", {
      className: n,
      classNames: t,
      style: r,
      styles: o
    }),
    ...d,
    children: [m && /* @__PURE__ */ l.jsx("div", {
      id: p,
      ...f.getStyles("groupLabel", {
        classNames: t,
        styles: o
      }),
      children: i
    }), a]
  });
});
Pf.classes = qt;
Pf.displayName = "@mantine/core/ComboboxGroup";
const Rf = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ComboboxHeader", null, e), i = gn();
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
Rf.classes = qt;
Rf.displayName = "@mantine/core/ComboboxHeader";
function Dv({ value: e, valuesDivider: t = ",", ...n }) {
  return /* @__PURE__ */ l.jsx("input", {
    type: "hidden",
    value: Array.isArray(e) ? e.join(t) : e ? `${e}` : "",
    ...n
  });
}
Dv.displayName = "@mantine/core/ComboboxHiddenInput";
const Tf = we((e) => {
  const t = ce("ComboboxOption", null, e), { classNames: n, className: r, style: o, styles: s, vars: a, onClick: i, id: c, active: d, onMouseDown: f, onMouseOver: p, disabled: m, selected: h, mod: v, ...w } = t, x = gn(), b = g.useId(), S = c || b;
  return /* @__PURE__ */ l.jsx(oe, {
    ...x.getStyles("option", {
      className: r,
      classNames: n,
      styles: s,
      style: o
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
Tf.classes = qt;
Tf.displayName = "@mantine/core/ComboboxOption";
const If = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, id: s, onMouseDown: a, labelledBy: i, ...c } = ce("ComboboxOptions", null, e), d = gn(), f = kn(s);
  return g.useEffect(() => {
    d.store.setListId(f);
  }, [f]), /* @__PURE__ */ l.jsx(oe, {
    ...d.getStyles("options", {
      className: n,
      style: r,
      classNames: t,
      styles: o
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
If.classes = qt;
If.displayName = "@mantine/core/ComboboxOptions";
const Uk = {
  withAriaAttributes: !0,
  withKeyboardNavigation: !0
}, Mf = we((e) => {
  const { classNames: t, styles: n, unstyled: r, vars: o, withAriaAttributes: s, onKeyDown: a, onClick: i, withKeyboardNavigation: c, size: d, ref: f, ...p } = ce("ComboboxSearch", Uk, e), m = gn(), h = m.getStyles("search"), v = Ef({
    targetType: "input",
    withAriaAttributes: s,
    withKeyboardNavigation: c,
    withExpandedAttribute: !1,
    onKeyDown: a,
    onClick: i,
    autoComplete: "off"
  });
  return /* @__PURE__ */ l.jsx(wn, {
    ref: pt(f, m.store.searchRef),
    classNames: [{ input: h.className }, t],
    styles: [{ input: h.style }, n],
    size: d || m.size,
    ...v,
    ...p,
    __staticSelector: "Combobox"
  });
});
Mf.classes = qt;
Mf.displayName = "@mantine/core/ComboboxSearch";
const Kk = {
  refProp: "ref",
  targetType: "input",
  withKeyboardNavigation: !0,
  withAriaAttributes: !0,
  withExpandedAttribute: !1,
  autoComplete: "off"
}, zv = we((e) => {
  const { children: t, refProp: n, withKeyboardNavigation: r, withAriaAttributes: o, withExpandedAttribute: s, targetType: a, autoComplete: i, ref: c, ...d } = ce("ComboboxTarget", Kk, e), f = Xl(t);
  if (!f) throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");
  const p = gn(), m = Ef({
    targetType: a,
    withAriaAttributes: o,
    withKeyboardNavigation: r,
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
    ref: pt(c, p.store.targetRef),
    children: h
  });
});
zv.displayName = "@mantine/core/ComboboxTarget";
function Gk(e, t, n) {
  for (let r = e - 1; r >= 0; r -= 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  if (n) {
    for (let r = t.length - 1; r > -1; r -= 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  }
  return e;
}
function Yk(e, t, n) {
  for (let r = e + 1; r < t.length; r += 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  if (n) {
    for (let r = 0; r < t.length; r += 1) if (!t[r].hasAttribute("data-combobox-disabled")) return r;
  }
  return e;
}
function Xk(e) {
  for (let t = 0; t < e.length; t += 1) if (!e[t].hasAttribute("data-combobox-disabled")) return t;
  return -1;
}
function Af({ defaultOpened: e, opened: t, onOpenedChange: n, onDropdownClose: r, onDropdownOpen: o, loop: s = !0, scrollBehavior: a = "instant" } = {}) {
  const [i, c] = $t({
    value: t,
    defaultValue: e,
    finalValue: !1,
    onChange: n
  }), d = g.useRef(null), f = g.useRef(-1), p = g.useRef(null), m = g.useRef(null), h = g.useRef(-1), v = g.useRef(-1), w = g.useRef(-1), x = g.useCallback((F = "unknown") => {
    i || (c(!0), o?.(F));
  }, [
    c,
    o,
    i
  ]), b = g.useCallback((F = "unknown") => {
    i && (c(!1), r?.(F));
  }, [
    c,
    r,
    i
  ]), S = g.useCallback((F = "unknown") => {
    i ? b(F) : x(F);
  }, [
    b,
    x,
    i
  ]), j = g.useCallback(() => {
    const F = Gn(m.current);
    _i(`#${d.current} [data-combobox-selected]`, F)?.removeAttribute("data-combobox-selected");
  }, []), C = g.useCallback((F) => {
    const M = Gn(m.current), N = _i(`#${d.current}`, M), R = N ? lr("[data-combobox-option]", N) : null;
    if (!R) return null;
    const D = F >= R.length ? 0 : F < 0 ? R.length - 1 : F;
    return f.current = D, R?.[D] && !R[D].hasAttribute("data-combobox-disabled") ? (j(), R[D].setAttribute("data-combobox-selected", "true"), R[D].scrollIntoView({
      block: "nearest",
      behavior: a
    }), R[D].id) : null;
  }, [a, j]), E = g.useCallback(() => {
    const F = Gn(m.current), M = _i(`#${d.current} [data-combobox-active]`, F);
    if (M) {
      const N = lr(`#${d.current} [data-combobox-option]`, F).findIndex((R) => R === M);
      return C(N);
    }
    return C(0);
  }, [C]), I = g.useCallback(() => {
    const F = Gn(m.current), M = lr(`#${d.current} [data-combobox-option]`, F);
    return C(Yk(f.current, M, s));
  }, [C, s]), A = g.useCallback(() => {
    const F = Gn(m.current), M = lr(`#${d.current} [data-combobox-option]`, F);
    return C(Gk(f.current, M, s));
  }, [C, s]), P = g.useCallback(() => {
    const F = Gn(m.current), M = lr(`#${d.current} [data-combobox-option]`, F);
    return C(Xk(M));
  }, [C]), $ = g.useCallback((F = "selected", M) => {
    if (typeof F == "number") {
      f.current = F;
      const N = Gn(m.current), R = lr(`#${d.current} [data-combobox-option]`, N);
      M?.scrollIntoView && R[F]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
      return;
    }
    w.current = window.setTimeout(() => {
      const N = Gn(m.current), R = lr(`#${d.current} [data-combobox-option]`, N), D = R.findIndex((H) => H.hasAttribute(`data-combobox-${F}`));
      f.current = D, M?.scrollIntoView && R[D]?.scrollIntoView({
        block: "nearest",
        behavior: a
      });
    }, 0);
  }, []), T = g.useCallback(() => {
    f.current = -1, j();
  }, [j]), B = g.useCallback(() => {
    const F = Gn(m.current);
    lr(`#${d.current} [data-combobox-option]`, F)?.[f.current]?.click();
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
    closeDropdown: b,
    toggleDropdown: S,
    selectedOptionIndex: f.current,
    getSelectedOptionIndex: q,
    selectOption: C,
    selectFirstOption: P,
    selectActiveOption: E,
    selectNextOption: I,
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
const Jk = {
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
}, Fv = qe((e, { size: t, dropdownPadding: n }) => ({
  options: {
    "--combobox-option-fz": ml(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  },
  dropdown: {
    "--combobox-padding": n === void 0 ? void 0 : tt(n),
    "--combobox-option-fz": ml(t),
    "--combobox-option-padding": We(t, "combobox-option-padding")
  }
})), $e = (e) => {
  const t = ce("Combobox", Jk, e), { classNames: n, styles: r, unstyled: o, children: s, store: a, vars: i, onOptionSubmit: c, onClose: d, size: f, dropdownPadding: p, resetSelectionOnOptionHover: m, __staticSelector: h, readOnly: v, attributes: w, floatingHeight: x, middlewares: b, ...S } = t, j = x === "viewport" ? {
    ...b,
    flip: !1,
    size: {
      ...typeof b?.size == "object" ? b.size : {},
      padding: typeof b?.size == "object" && b.size.padding !== void 0 ? b.size.padding : 10,
      apply: ({ availableHeight: P, availableWidth: $, elements: T, ...B }) => {
        T.floating.style.setProperty("--combobox-floating-max-height", `${P}px`);
        const z = b?.size;
        typeof z == "object" && z.apply ? z.apply({
          availableHeight: P,
          availableWidth: $,
          elements: T,
          ...B
        }) : z && Object.assign(T.floating.style, {
          maxWidth: `${$}px`,
          maxHeight: `${P}px`
        });
      }
    }
  } : b, C = Af(), E = a || C, I = _e({
    name: h || "Combobox",
    classes: qt,
    props: t,
    classNames: n,
    styles: r,
    unstyled: o,
    attributes: w,
    vars: i,
    varsResolver: Fv
  }), A = () => {
    d?.(), E.closeDropdown();
  };
  return /* @__PURE__ */ l.jsx(Hk, {
    value: {
      getStyles: I,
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
      onChange: (P) => !P && A(),
      withRoles: !1,
      unstyled: o,
      children: s
    })
  });
}, Zk = (e) => e;
$e.extend = Zk;
$e.classes = qt;
$e.varsResolver = Fv;
$e.displayName = "@mantine/core/Combobox";
$e.Target = zv;
$e.Dropdown = kf;
$e.Options = If;
$e.Option = Tf;
$e.Search = Mf;
$e.Empty = Cf;
$e.Chevron = Xa;
$e.Footer = Nf;
$e.Header = Rf;
$e.EventsTarget = Ov;
$e.DropdownTarget = $v;
$e.Group = Pf;
$e.ClearButton = Lv;
$e.HiddenInput = Dv;
function _v({ children: e, role: t }) {
  const n = g.use(iS);
  return n ? /* @__PURE__ */ l.jsx("div", {
    role: t,
    "aria-labelledby": n.labelId,
    "aria-describedby": n.describedBy,
    children: e
  }) : /* @__PURE__ */ l.jsx(l.Fragment, { children: e });
}
const Lf = g.createContext(null), Qk = { hiddenInputValuesSeparator: "," }, $f = to(((e) => {
  const { value: t, defaultValue: n, onChange: r, size: o, wrapperProps: s, children: a, readOnly: i, name: c, hiddenInputValuesSeparator: d, hiddenInputProps: f, maxSelectedValues: p, disabled: m, ...h } = ce("CheckboxGroup", Qk, e), [v, w] = $t({
    value: t,
    defaultValue: n,
    finalValue: [],
    onChange: r
  }), x = (j) => {
    const C = typeof j == "string" ? j : j.currentTarget.value;
    if (i) return;
    const E = v.includes(C);
    !E && p && v.length >= p || w(E ? v.filter((I) => I !== C) : [...v, C]);
  }, b = (j) => {
    if (m) return !0;
    if (!p) return !1;
    const C = v.includes(j), E = v.length >= p;
    return !C && E;
  }, S = v.join(d);
  return /* @__PURE__ */ l.jsx(Lf, {
    value: {
      value: v,
      onChange: x,
      size: o,
      isDisabled: b
    },
    children: /* @__PURE__ */ l.jsxs(wn.Wrapper, {
      size: o,
      ...s,
      ...h,
      labelElement: "div",
      __staticSelector: "CheckboxGroup",
      children: [/* @__PURE__ */ l.jsx(_v, {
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
$f.classes = wn.Wrapper.classes;
$f.displayName = "@mantine/core/CheckboxGroup";
var Bv = { card: "m_26775b0a" };
const Vv = g.createContext(null), eC = { withBorder: !0 }, Hv = qe((e, { radius: t }) => ({ card: { "--card-radius": Gt(t) } })), dc = we((e) => {
  const t = ce("CheckboxCard", eC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: f, value: p, onClick: m, defaultChecked: h, onChange: v, indeterminate: w, attributes: x, ...b } = t, S = _e({
    name: "CheckboxCard",
    classes: Bv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: x,
    vars: i,
    varsResolver: Hv,
    rootSelector: "card"
  }), j = g.use(Lf), C = typeof c == "boolean" ? c : j ? j.value.includes(p || "") : void 0, [E, I] = $t({
    value: C,
    defaultValue: h,
    finalValue: !1,
    onChange: v
  });
  return /* @__PURE__ */ l.jsx(Vv, {
    value: {
      checked: E,
      indeterminate: w
    },
    children: /* @__PURE__ */ l.jsx(er, {
      mod: [{
        "with-border": f,
        checked: E,
        indeterminate: w
      }, d],
      ...S("card"),
      ...b,
      role: "checkbox",
      "aria-checked": w ? "mixed" : E,
      onClick: (A) => {
        m?.(A), j?.onChange(p || ""), I(!E);
      }
    })
  });
});
dc.displayName = "@mantine/core/CheckboxCard";
dc.classes = Bv;
dc.varsResolver = Hv;
var qv = {
  indicator: "m_5e5256ee",
  icon: "m_1b1c543a",
  "indicator--outline": "m_76e20374"
};
const tC = {
  icon: sg,
  variant: "filled",
  radius: "sm"
}, Wv = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = rc({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--checkbox-size": We(r, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Gt(t),
    "--checkbox-color": s === "outline" ? c : Et(n, e),
    "--checkbox-icon-color": o ? Et(o, e) : Ka(a, e) ? Fs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), uc = we((e) => {
  const t = ce("CheckboxIndicator", tC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, icon: c, indeterminate: d, radius: f, color: p, iconColor: m, autoContrast: h, checked: v, mod: w, variant: x, disabled: b, attributes: S, ...j } = t, C = _e({
    name: "CheckboxIndicator",
    classes: qv,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: S,
    vars: i,
    varsResolver: Wv,
    rootSelector: "indicator"
  }), E = g.use(Vv), I = typeof d == "boolean" ? d : E?.indeterminate, A = typeof v == "boolean" || typeof d == "boolean" ? v || d : E?.checked || E?.indeterminate || !1;
  return /* @__PURE__ */ l.jsx(oe, {
    ...C("indicator", { variant: x }),
    variant: x,
    mod: [{
      checked: A,
      disabled: b
    }, w],
    ...j,
    children: /* @__PURE__ */ l.jsx(c, {
      indeterminate: I,
      ...C("icon")
    })
  });
});
uc.displayName = "@mantine/core/CheckboxIndicator";
uc.classes = qv;
uc.varsResolver = Wv;
var Uv = {
  root: "m_5f75b09e",
  body: "m_5f6e695e",
  labelWrapper: "m_d3ea56bb",
  label: "m_8ee546b8",
  description: "m_328f68c0",
  error: "m_8e8a99cc"
};
const nC = Uv;
function Of({ __staticSelector: e, __stylesApiProps: t, className: n, classNames: r, styles: o, unstyled: s, children: a, label: i, description: c, id: d, disabled: f, error: p, size: m, labelPosition: h = "left", bodyElement: v = "div", labelElement: w = "label", variant: x, style: b, vars: S, mod: j, attributes: C, ...E }) {
  const I = _e({
    name: e,
    props: t,
    className: n,
    style: b,
    classes: Uv,
    classNames: r,
    styles: o,
    unstyled: s,
    attributes: C
  }), A = c ? `${d}-description` : void 0, P = p && typeof p != "boolean" ? `${d}-error` : void 0;
  return /* @__PURE__ */ l.jsx(oe, {
    ...I("root"),
    __vars: {
      "--label-fz": ml(m),
      "--label-lh": We(m, "label-lh")
    },
    mod: [{ "label-position": h }, j],
    variant: x,
    size: m,
    ...E,
    children: /* @__PURE__ */ l.jsxs(oe, {
      component: v,
      htmlFor: v === "label" ? d : void 0,
      ...I("body"),
      children: [a, /* @__PURE__ */ l.jsxs("div", {
        ...I("labelWrapper"),
        "data-disabled": f || void 0,
        children: [
          i && /* @__PURE__ */ l.jsx(oe, {
            component: w,
            htmlFor: w === "label" ? d : void 0,
            ...I("label"),
            "data-disabled": f || void 0,
            children: i
          }),
          c && /* @__PURE__ */ l.jsx(wn.Description, {
            id: A,
            size: m,
            __inheritStyles: !1,
            ...I("description"),
            children: c
          }),
          p && typeof p != "boolean" && /* @__PURE__ */ l.jsx(wn.Error, {
            id: P,
            size: m,
            __inheritStyles: !1,
            ...I("error"),
            children: p
          })
        ]
      })]
    })
  });
}
Of.displayName = "@mantine/core/InlineInput";
var Kv = {
  root: "m_bf2d988c",
  inner: "m_26062bec",
  input: "m_26063560",
  icon: "m_bf295423",
  "input--outline": "m_215c4542"
};
const rC = {
  labelPosition: "right",
  icon: sg,
  withErrorStyles: !0,
  variant: "filled",
  radius: "sm"
}, Gv = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = rc({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--checkbox-size": We(r, "checkbox-size"),
    "--checkbox-radius": t === void 0 ? void 0 : Gt(t),
    "--checkbox-color": s === "outline" ? c : Et(n, e),
    "--checkbox-icon-color": o ? Et(o, e) : Ka(a, e) ? Fs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Hn = we((e) => {
  const t = ce("Checkbox", rC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, label: d, id: f, size: p, radius: m, wrapperProps: h, checked: v, labelPosition: w, description: x, error: b, disabled: S, variant: j, indeterminate: C, icon: E, rootRef: I, iconColor: A, onChange: P, autoContrast: $, mod: T, attributes: B, readOnly: z, onClick: _, withErrorStyles: O, ref: q, ...F } = t, M = g.useRef(null), N = g.use(Lf), R = p || N?.size, D = _e({
    name: "Checkbox",
    props: t,
    classes: Kv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: B,
    vars: i,
    varsResolver: Gv
  }), { styleProps: H, rest: L } = Bg(F), V = kn(f), W = [
    x ? `${V}-description` : void 0,
    b && typeof b != "boolean" ? `${V}-error` : void 0,
    L["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, Q = {
    checked: N?.value.includes(L.value) ?? v,
    onChange: (pe) => {
      z || (N?.onChange(pe), P?.(pe));
    }
  }, ee = N?.isDisabled?.(L.value) ?? !1, ue = S || ee;
  return g.useEffect(() => {
    M.current && (M.current.indeterminate = C || !1, C ? M.current.setAttribute("data-indeterminate", "true") : M.current.removeAttribute("data-indeterminate"));
  }, [C]), /* @__PURE__ */ l.jsx(Of, {
    ...D("root"),
    __staticSelector: "Checkbox",
    __stylesApiProps: t,
    id: V,
    size: R,
    labelPosition: w,
    label: d,
    description: x,
    error: b,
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
    ...h,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...D("inner"),
      mod: { labelPosition: w },
      children: [/* @__PURE__ */ l.jsx(oe, {
        component: "input",
        id: V,
        ref: pt(M, q),
        mod: {
          error: !!b,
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
Hn.classes = {
  ...Kv,
  ...nC
};
Hn.varsResolver = Gv;
Hn.displayName = "@mantine/core/Checkbox";
Hn.Group = $f;
Hn.Indicator = uc;
Hn.Card = dc;
function wa(e) {
  return "group" in e;
}
function Yv({ options: e, search: t, limit: n }) {
  const r = t.trim().toLowerCase(), o = [];
  for (let s = 0; s < e.length; s += 1) {
    const a = e[s];
    if (o.length === n) return o;
    wa(a) && o.push({
      group: a.group,
      items: Yv({
        options: a.items,
        search: t,
        limit: n - o.length
      })
    }), wa(a) || a.label.toLowerCase().includes(r) && o.push(a);
  }
  return o;
}
function oC(e) {
  if (e.length === 0) return !0;
  for (const t of e)
    if (!("group" in t) || t.items.length > 0) return !1;
  return !0;
}
function Xv(e, t = /* @__PURE__ */ new Set()) {
  if (Array.isArray(e))
    for (const n of e) if (wa(n)) Xv(n.items, t);
    else {
      if (typeof n.value > "u") throw new Error("[@mantine/core] Each option must have value property");
      if (t.has(n.value)) throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);
      t.add(n.value);
    }
}
function sC(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
function Jv({ data: e, withCheckIcon: t, withAlignedLabels: n, value: r, checkIconPosition: o, unstyled: s, renderOption: a }) {
  if (!wa(e)) {
    const c = sC(r, e.value), d = t && (c ? /* @__PURE__ */ l.jsx(ag, { className: qt.optionsDropdownCheckIcon }) : n ? /* @__PURE__ */ l.jsx("div", { className: qt.optionsDropdownCheckPlaceholder }) : null), f = /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      o === "left" && d,
      /* @__PURE__ */ l.jsx("span", { children: e.label }),
      o === "right" && d
    ] });
    return /* @__PURE__ */ l.jsx($e.Option, {
      value: e.value,
      disabled: e.disabled,
      className: jr({ [qt.optionsDropdownOption]: !s }),
      "data-reverse": o === "right" || void 0,
      "data-checked": c || void 0,
      "aria-selected": c,
      active: c,
      children: typeof a == "function" ? a({
        option: e,
        checked: c
      }) : f
    });
  }
  const i = e.items.map((c) => /* @__PURE__ */ l.jsx(Jv, {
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
function aC({ data: e, hidden: t, hiddenWhenEmpty: n, filter: r, search: o, limit: s, maxDropdownHeight: a, floatingHeight: i, withScrollArea: c = !0, filterOptions: d = !0, withCheckIcon: f = !1, withAlignedLabels: p = !1, value: m, checkIconPosition: h, nothingFoundMessage: v, unstyled: w, labelId: x, renderOption: b, scrollAreaProps: S, "aria-label": j }) {
  const C = gn();
  Xv(e);
  const E = typeof o == "string" ? (r || Yv)({
    options: e,
    search: d ? o : "",
    limit: s ?? 1 / 0
  }) : e, I = oC(E), A = E.map((P, $) => /* @__PURE__ */ l.jsx(Jv, {
    data: P,
    withCheckIcon: f,
    withAlignedLabels: p,
    value: m,
    checkIconPosition: h,
    unstyled: w,
    renderOption: b
  }, wa(P) ? `group-${typeof P.group == "string" ? P.group : $}` : `${P.value}`));
  return /* @__PURE__ */ l.jsx($e.Dropdown, {
    hidden: t || n && I,
    "data-composed": !0,
    children: /* @__PURE__ */ l.jsxs($e.Options, {
      labelledBy: x,
      "aria-label": j,
      children: [c ? /* @__PURE__ */ l.jsx(sr.Autosize, {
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
var Zv = {
  root: "m_347db0ec",
  "root--dot": "m_fbd81e3d",
  label: "m_5add502a",
  section: "m_91fdda9b"
};
const Qv = qe((e, { radius: t, color: n, gradient: r, variant: o, size: s, autoContrast: a, circle: i }) => {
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
    "--badge-radius": i || t === void 0 ? void 0 : Gt(t),
    "--badge-bg": n || o ? c.background : void 0,
    "--badge-color": n || o ? c.color : void 0,
    "--badge-bd": n || o ? c.border : void 0,
    "--badge-dot-color": o === "dot" ? Et(n, e) : void 0
  } };
}), fc = hf((e) => {
  const t = ce("Badge", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, radius: c, color: d, gradient: f, leftSection: p, rightSection: m, children: h, variant: v, fullWidth: w, autoContrast: x, circle: b, mod: S, attributes: j, ...C } = t, E = _e({
    name: "Badge",
    props: t,
    classes: Zv,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: j,
    vars: i,
    varsResolver: Qv
  });
  return /* @__PURE__ */ l.jsxs(oe, {
    variant: v,
    mod: [{
      block: w,
      circle: b,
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
fc.classes = Zv;
fc.varsResolver = Qv;
fc.displayName = "@mantine/core/Badge";
function iC(e) {
  const t = e.currentTarget;
  return Gn(t).activeElement !== t;
}
var ey = {
  root: "m_de3d2490",
  colorOverlay: "m_862f3d1b",
  shadowOverlay: "m_98ae7f22",
  alphaOverlay: "m_95709ac0",
  childrenOverlay: "m_93e74e3"
};
const gh = { withShadow: !0 }, ty = qe((e, { radius: t, size: n }) => ({ root: {
  "--cs-radius": t === void 0 ? void 0 : Gt(t),
  "--cs-size": tt(n)
} })), Lo = hf((e) => {
  const t = ce("ColorSwatch", gh, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, radius: d, withShadow: f, children: p, attributes: m, ...h } = ce("ColorSwatch", gh, t), v = _e({
    name: "ColorSwatch",
    props: t,
    classes: ey,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: m,
    vars: i,
    varsResolver: ty
  });
  return /* @__PURE__ */ l.jsxs(oe, {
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
Lo.classes = ey;
Lo.varsResolver = ty;
Lo.displayName = "@mantine/core/ColorSwatch";
function yn(e, t = 0, n = 10 ** t) {
  return Math.round(n * e) / n;
}
function lC({ h: e, s: t, l: n, a: r }) {
  const o = t * ((n < 50 ? n : 100 - n) / 100);
  return {
    h: e,
    s: o > 0 ? 2 * o / (n + o) * 100 : 0,
    v: n + o,
    a: r
  };
}
const cC = {
  grad: 360 / 400,
  turn: 360,
  rad: 360 / (Math.PI * 2)
};
function dC(e, t = "deg") {
  return Number(e) * (cC[t] || 1);
}
const uC = /hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function vh(e) {
  const t = uC.exec(e);
  return t ? lC({
    h: dC(t[1], t[2]),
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
function Jd({ r: e, g: t, b: n, a: r }) {
  const o = Math.max(e, t, n), s = o - Math.min(e, t, n), a = s ? o === e ? (t - n) / s : o === t ? 2 + (n - e) / s : 4 + (e - t) / s : 0;
  return {
    h: yn(60 * (a < 0 ? a + 6 : a), 3),
    s: yn(o ? s / o * 100 : 0, 3),
    v: yn(o / 255 * 100, 3),
    a: r
  };
}
function Zd(e) {
  const t = e[0] === "#" ? e.slice(1) : e;
  return t.length === 3 ? Jd({
    r: parseInt(t[0] + t[0], 16),
    g: parseInt(t[1] + t[1], 16),
    b: parseInt(t[2] + t[2], 16),
    a: 1
  }) : Jd({
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
    a: 1
  });
}
function fC(e) {
  const t = e[0] === "#" ? e.slice(1) : e, n = (s) => yn(parseInt(s, 16) / 255, 3);
  if (t.length === 4) {
    const s = t.slice(0, 3), a = n(t[3] + t[3]);
    return {
      ...Zd(s),
      a
    };
  }
  const r = t.slice(0, 6), o = n(t.slice(6, 8));
  return {
    ...Zd(r),
    a: o
  };
}
const pC = /rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;
function yh(e) {
  const t = pC.exec(e);
  return t ? Jd({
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
const ny = {
  hex: /^#?([0-9A-F]{3}){1,2}$/i,
  hexa: /^#?([0-9A-F]{4}){1,2}$/i,
  rgb: /^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  rgba: /^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,
  hsl: /hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)/i,
  hsla: /^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i
}, hC = {
  hex: Zd,
  hexa: fC,
  rgb: yh,
  rgba: yh,
  hsl: vh,
  hsla: vh
};
function ia(e) {
  for (const [, t] of Object.entries(ny)) if (t.test(e)) return !0;
  return !1;
}
function co(e) {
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
  for (const [n, r] of Object.entries(ny)) if (r.test(t)) return hC[n](t);
  return {
    h: 0,
    s: 0,
    v: 0,
    a: 1
  };
}
const pc = g.createContext(null);
function Df({ position: e, ...t }) {
  return /* @__PURE__ */ l.jsx(oe, {
    __vars: {
      "--thumb-y-offset": `${e.y * 100}%`,
      "--thumb-x-offset": `${e.x * 100}%`
    },
    ...t
  });
}
Df.displayName = "@mantine/core/ColorPickerThumb";
var hc = {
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
const _s = we((e) => {
  const t = ce("ColorSlider", null, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, onChange: c, onChangeEnd: d, maxValue: f, round: p, size: m = "md", focusable: h = !0, value: v, overlays: w, thumbColor: x = "transparent", onScrubStart: b, onScrubEnd: S, __staticSelector: j = "ColorPicker", attributes: C, ref: E, ...I } = t, A = _e({
    name: j,
    classes: hc,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: C,
    rootSelector: "slider"
  }), P = g.use(pc)?.getStyles || A, $ = Ao(), [T, B] = g.useState({
    y: 0,
    x: v / f
  }), z = g.useRef(T), _ = (N) => p ? Math.round(N * f) : N * f, { ref: O } = Wg(({ x: N, y: R }) => {
    z.current = {
      x: N,
      y: R
    }, c?.(_(N));
  }, {
    onScrubEnd: () => {
      const { x: N } = z.current;
      d?.(_(N)), S?.();
    },
    onScrubStart: b
  });
  gs(() => {
    B({
      y: 0,
      x: v / f
    });
  }, [v]);
  const q = (N, R) => {
    N.preventDefault();
    const D = qg(R);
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
  }, M = w.map((N, R) => /* @__PURE__ */ g.createElement("div", {
    ...P("sliderOverlay"),
    style: N,
    key: R
  }));
  return /* @__PURE__ */ l.jsxs(oe, {
    ...I,
    ref: pt(O, E),
    ...P("slider"),
    size: m,
    role: "slider",
    "aria-valuenow": v,
    "aria-valuemax": f,
    "aria-valuemin": 0,
    tabIndex: h ? 0 : -1,
    onKeyDown: F,
    "data-focus-ring": $.focusRing,
    __vars: { "--cp-thumb-size": `var(--cp-thumb-size-${m})` },
    children: [M, /* @__PURE__ */ l.jsx(Df, {
      position: T,
      ...P("thumb", { style: {
        top: tt(1),
        background: x
      } })
    })]
  });
});
_s.displayName = "@mantine/core/ColorSlider";
_s.classes = hc;
const mC = { __staticSelector: "AlphaSlider" }, zf = we((e) => {
  const { value: t, onChange: n, onChangeEnd: r, color: o, ...s } = ce("AlphaSlider", mC, e);
  return /* @__PURE__ */ l.jsx(_s, {
    ...s,
    value: t,
    onChange: (a) => n?.(yn(a, 2)),
    onChangeEnd: (a) => r?.(yn(a, 2)),
    maxValue: 1,
    round: !1,
    "data-alpha": !0,
    overlays: [
      {
        backgroundImage: "linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",
        backgroundSize: `${tt(8)} ${tt(8)}`,
        backgroundPosition: `0 0, 0 ${tt(4)}, ${tt(4)} ${tt(-4)}, ${tt(-4)} 0`
      },
      { backgroundImage: `linear-gradient(90deg, transparent, ${o})` },
      { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${tt(1)} inset, rgb(0, 0, 0, .15) 0 0 ${tt(4)} inset` }
    ]
  });
});
zf.displayName = "@mantine/core/AlphaSlider";
zf.classes = _s.classes;
function ry({ h: e, s: t, v: n, a: r }) {
  const o = e / 360 * 6, s = t / 100, a = n / 100, i = Math.floor(o), c = a * (1 - s), d = a * (1 - (o - i) * s), f = a * (1 - (1 - o + i) * s), p = i % 6;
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
    a: yn(r, 2)
  };
}
function bh(e, t) {
  const { r: n, g: r, b: o, a: s } = ry(e);
  return t ? `rgba(${n}, ${r}, ${o}, ${yn(s, 2)})` : `rgb(${n}, ${r}, ${o})`;
}
function wh({ h: e, s: t, v: n, a: r }, o) {
  const s = (200 - t) * n / 100, a = {
    h: Math.round(e),
    s: Math.round(s > 0 && s < 200 ? t * n / 100 / (s <= 100 ? s : 200 - s) * 100 : 0),
    l: Math.round(s / 2)
  };
  return o ? `hsla(${a.h}, ${a.s}%, ${a.l}%, ${yn(r, 2)})` : `hsl(${a.h}, ${a.s}%, ${a.l}%)`;
}
function Hi(e) {
  const t = e.toString(16);
  return t.length < 2 ? `0${t}` : t;
}
function oy(e) {
  const { r: t, g: n, b: r } = ry(e);
  return `#${Hi(t)}${Hi(n)}${Hi(r)}`;
}
function gC(e) {
  const t = Math.round(e.a * 255);
  return `${oy(e)}${Hi(t)}`;
}
const cd = {
  hex: oy,
  hexa: (e) => gC(e),
  rgb: (e) => bh(e, !1),
  rgba: (e) => bh(e, !0),
  hsl: (e) => wh(e, !1),
  hsla: (e) => wh(e, !0)
};
function Rn(e, t) {
  return t ? e in cd ? cd[e](t) : cd.hex(t) : "#000000";
}
const vC = { __staticSelector: "HueSlider" }, Ff = we((e) => {
  const { value: t, onChange: n, onChangeEnd: r, color: o, ...s } = ce("HueSlider", vC, e);
  return /* @__PURE__ */ l.jsx(_s, {
    ...s,
    value: t,
    onChange: n,
    onChangeEnd: r,
    maxValue: 360,
    thumbColor: `hsl(${t}, 100%, 50%)`,
    round: !0,
    "data-hue": !0,
    overlays: [{ backgroundImage: "linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))" }, { boxShadow: `rgba(0, 0, 0, .1) 0 0 0 ${tt(1)} inset, rgb(0, 0, 0, .15) 0 0 ${tt(4)} inset` }]
  });
});
Ff.displayName = "@mantine/core/HueSlider";
Ff.classes = _s.classes;
function sy({ className: e, onChange: t, onChangeEnd: n, value: r, saturationLabel: o, focusable: s = !0, size: a, color: i, onScrubStart: c, onScrubEnd: d, ...f }) {
  const { getStyles: p } = g.use(pc), [m, h] = g.useState({
    x: r.s / 100,
    y: 1 - r.v / 100
  }), v = g.useRef(m), { ref: w } = Wg(({ x: S, y: j }) => {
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
      x: r.s / 100,
      y: 1 - r.v / 100
    });
  }, [r.s, r.v]);
  const x = (S, j) => {
    S.preventDefault();
    const C = qg(j);
    t({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    }), n({
      s: Math.round(C.x * 100),
      v: Math.round((1 - C.y) * 100)
    });
  }, b = (S) => {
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
  return /* @__PURE__ */ l.jsxs(oe, {
    ...p("saturation"),
    ref: w,
    ...f,
    role: "slider",
    "aria-label": o,
    "aria-valuenow": m.x,
    "aria-valuetext": Rn("rgba", r),
    tabIndex: s ? 0 : -1,
    onKeyDown: b,
    children: [
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundColor: `hsl(${r.h}, 100%, 50%)` } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(90deg, #fff, transparent)" } }) }),
      /* @__PURE__ */ l.jsx("div", { ...p("saturationOverlay", { style: { backgroundImage: "linear-gradient(0deg, #000, transparent)" } }) }),
      /* @__PURE__ */ l.jsx(Df, {
        position: m,
        ...p("thumb", { style: { backgroundColor: i } })
      })
    ]
  });
}
sy.displayName = "@mantine/core/Saturation";
function ay({ className: e, datatype: t, setValue: n, onChangeEnd: r, size: o, focusable: s, data: a, swatchesPerRow: i, value: c, ...d }) {
  const f = g.use(pc), p = a.map((m, h) => /* @__PURE__ */ g.createElement(Lo, {
    ...f.getStyles("swatch"),
    unstyled: f.unstyled,
    component: "button",
    type: "button",
    color: m,
    key: h,
    radius: "sm",
    onClick: () => {
      n(m), r?.(m);
    },
    "aria-label": m,
    tabIndex: s ? 0 : -1,
    "data-swatch": !0
  }, c === m && /* @__PURE__ */ l.jsx(ag, {
    size: "35%",
    color: lS(m) < 0.5 ? "white" : "black"
  })));
  return /* @__PURE__ */ l.jsx(oe, {
    ...f.getStyles("swatches"),
    ...d,
    children: p
  });
}
ay.displayName = "@mantine/core/Swatches";
const yC = {
  swatchesPerRow: 7,
  withPicker: !0,
  focusable: !0,
  size: "md",
  __staticSelector: "ColorPicker"
}, iy = qe((e, { size: t, swatchesPerRow: n }) => ({ wrapper: {
  "--cp-preview-size": We(t, "cp-preview-size"),
  "--cp-width": We(t, "cp-width"),
  "--cp-body-spacing": cn(t),
  "--cp-swatch-size": `${100 / n}%`,
  "--cp-thumb-size": We(t, "cp-thumb-size"),
  "--cp-saturation-height": We(t, "cp-saturation-height")
} })), mc = we((e) => {
  const t = ce("ColorPicker", yC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, format: c = "hex", value: d, defaultValue: f, onChange: p, onChangeEnd: m, withPicker: h, size: v, saturationLabel: w, hueLabel: x, alphaLabel: b, focusable: S, swatches: j, swatchesPerRow: C, fullWidth: E, onColorSwatchClick: I, __staticSelector: A, mod: P, attributes: $, name: T, hiddenInputProps: B, ...z } = t, _ = _e({
    name: A,
    props: t,
    classes: hc,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: $,
    rootSelector: "wrapper",
    vars: i,
    varsResolver: iy
  }), O = g.useRef(c || "hex"), q = g.useRef(""), F = g.useRef(-1), M = g.useRef(!1), N = c === "hexa" || c === "rgba" || c === "hsla", [R, D, H] = $t({
    value: d,
    defaultValue: f,
    finalValue: "#FFFFFF",
    onChange: p
  }), [L, V] = g.useState(co(R)), W = () => {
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
      return q.current = Rn(O.current, Le), Le;
    }), D(q.current);
  };
  return gs(() => {
    typeof d == "string" && ia(d) && !M.current && V(co(d));
  }, [d]), gs(() => {
    O.current = c || "hex", D(Rn(O.current, L));
  }, [c]), /* @__PURE__ */ l.jsx(pc, {
    value: {
      getStyles: _,
      unstyled: a
    },
    children: /* @__PURE__ */ l.jsxs(oe, {
      ..._("wrapper"),
      size: v,
      mod: [{ "full-width": E }, P],
      ...z,
      children: [
        T && /* @__PURE__ */ l.jsx("input", {
          type: "hidden",
          name: T,
          value: R,
          ...B
        }),
        h && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(sy, {
          value: L,
          onChange: ee,
          onChangeEnd: ({ s: ue, v: pe }) => m?.(Rn(O.current, {
            ...L,
            s: ue,
            v: pe
          })),
          color: R,
          size: v,
          focusable: S,
          saturationLabel: w,
          onScrubStart: W,
          onScrubEnd: Q
        }), /* @__PURE__ */ l.jsxs("div", {
          ..._("body"),
          children: [/* @__PURE__ */ l.jsxs("div", {
            ..._("sliders"),
            children: [/* @__PURE__ */ l.jsx(Ff, {
              value: L.h,
              onChange: (ue) => ee({ h: ue }),
              onChangeEnd: (ue) => m?.(Rn(O.current, {
                ...L,
                h: ue
              })),
              size: v,
              focusable: S,
              "aria-label": x,
              onScrubStart: W,
              onScrubEnd: Q
            }), N && /* @__PURE__ */ l.jsx(zf, {
              value: L.a,
              onChange: (ue) => ee({ a: ue }),
              onChangeEnd: (ue) => {
                m?.(Rn(O.current, {
                  ...L,
                  a: ue
                }));
              },
              size: v,
              color: Rn("hex", L),
              focusable: S,
              "aria-label": b,
              onScrubStart: W,
              onScrubEnd: Q
            })]
          }), N && /* @__PURE__ */ l.jsx(Lo, {
            color: R,
            radius: "sm",
            size: "var(--cp-preview-size)",
            ..._("preview")
          })]
        })] }),
        Array.isArray(j) && /* @__PURE__ */ l.jsx(ay, {
          data: j,
          swatchesPerRow: C,
          focusable: S,
          setValue: D,
          value: R,
          onChangeEnd: (ue) => {
            const pe = Rn(c, co(ue));
            I?.(pe), m?.(pe), H || V(co(ue));
          }
        })
      ]
    })
  });
});
mc.classes = hc;
mc.varsResolver = iy;
mc.displayName = "@mantine/core/ColorPicker";
function bC({ style: e, ...t }) {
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
var xh = {
  eyeDropperIcon: "m_b077c2bc",
  eyeDropperButton: "m_66a028b5",
  colorPreview: "m_c5ccdcab",
  dropdown: "m_5ece2cd7"
};
const jh = {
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
}, ly = qe((e, { size: t }) => ({
  eyeDropperIcon: { "--ci-eye-dropper-icon-size": We(t, "ci-eye-dropper-icon-size") },
  eyeDropperButton: { "--ci-button-size": We(t, "ci-button-size") },
  colorPreview: { "--ci-preview-size": We(t, "ci-preview-size") }
})), Ja = we((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "ColorInput"
  ], jh, e), { classNames: n, styles: r, unstyled: o, disallowInput: s, fixOnBlur: a, popoverProps: i, withPreview: c, withEyeDropper: d, eyeDropperIcon: f, closeOnColorSwatchClick: p, eyeDropperButtonProps: m, value: h, defaultValue: v, onChange: w, onChangeEnd: x, onClick: b, onFocus: S, onBlur: j, inputProps: C, format: E = "hex", wrapperProps: I, readOnly: A, withPicker: P, swatches: $, disabled: T, leftSection: B, rightSection: z, swatchesPerRow: _, fullWidth: O, ...q } = dS("ColorInput", jh, e), F = _e({
    name: "ColorInput",
    props: t,
    classes: xh,
    classNames: n,
    styles: r,
    unstyled: o,
    rootSelector: "wrapper",
    vars: t.vars,
    varsResolver: ly
  }), { resolvedClassNames: M, resolvedStyles: N } = oc({
    classNames: n,
    styles: r,
    props: t
  }), [R, D] = g.useState(!1), [H, L] = g.useState(""), [V, W] = $t({
    value: h,
    defaultValue: v,
    finalValue: "",
    onChange: w
  }), { supported: Q, open: ee } = CS(), ue = /* @__PURE__ */ l.jsx(Dn, {
    ...m,
    ...F("eyeDropperButton", {
      className: m?.className,
      style: m?.style
    }),
    variant: "subtle",
    color: "gray",
    unstyled: o,
    onClick: () => ee().then((X) => {
      if (X?.sRGBHex) {
        const ae = Rn(E, co(X.sRGBHex));
        W(ae), x?.(ae);
      }
    }).catch(() => {
    }),
    children: f || /* @__PURE__ */ l.jsx(bC, { ...F("eyeDropperIcon") })
  }), pe = (X) => {
    S?.(X), D(!0);
  }, Le = (X) => {
    a && W(H), j?.(X), D(!1);
  }, se = (X) => {
    b?.(X), D(!0);
  };
  return g.useEffect(() => {
    (ia(V) || V.trim() === "") && L(V);
  }, [V]), gs(() => {
    ia(V) && W(Rn(E, co(V)));
  }, [E]), /* @__PURE__ */ l.jsx(wn.Wrapper, {
    ...I,
    classNames: M,
    styles: N,
    __staticSelector: "ColorInput",
    children: /* @__PURE__ */ l.jsxs(dn, {
      __staticSelector: "ColorInput",
      position: "bottom-start",
      offset: 5,
      opened: R,
      width: O ? "target" : void 0,
      ...i,
      classNames: M,
      styles: N,
      unstyled: o,
      withRoles: !1,
      disabled: A || P === !1 && (!Array.isArray($) || $.length === 0),
      children: [/* @__PURE__ */ l.jsx(dn.Target, { children: /* @__PURE__ */ l.jsx(wn, {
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
          W(ae), ia(ae) && x?.(Rn(E, co(ae)));
        },
        leftSection: B || (c ? /* @__PURE__ */ l.jsx(Lo, {
          color: ia(V) ? V : "#fff",
          size: "var(--ci-preview-size)",
          ...F("colorPreview")
        }) : null),
        readOnly: s || A,
        pointer: s,
        unstyled: o,
        rightSection: z || (d && !T && !A && Q ? ue : null)
      }) }), /* @__PURE__ */ l.jsx(dn.Dropdown, {
        onMouseDown: (X) => X.preventDefault(),
        className: xh.dropdown,
        children: /* @__PURE__ */ l.jsx(mc, {
          __staticSelector: "ColorInput",
          value: V,
          onChange: W,
          onChangeEnd: x,
          format: E,
          swatches: $,
          swatchesPerRow: _,
          withPicker: P,
          size: C.size,
          focusable: !1,
          unstyled: o,
          styles: N,
          classNames: M,
          onColorSwatchClick: () => p && D(!1),
          attributes: I.attributes,
          fullWidth: O
        })
      })]
    })
  });
});
Ja.classes = mn.classes;
Ja.varsResolver = ly;
Ja.displayName = "@mantine/core/ColorInput";
var cy = {
  root: "m_3eebeb36",
  label: "m_9e365f20"
};
const wC = { orientation: "horizontal" }, dy = qe((e, { color: t, variant: n, size: r }) => ({ root: {
  "--divider-color": t ? Et(t, e) : void 0,
  "--divider-border-style": n,
  "--divider-size": We(r, "divider-size")
} })), gc = we((e) => {
  const t = ce("Divider", wC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, color: c, orientation: d, label: f, labelPosition: p, mod: m, attributes: h, ...v } = t, w = _e({
    name: "Divider",
    classes: cy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: dy
  });
  return /* @__PURE__ */ l.jsx(oe, {
    mod: [{
      orientation: d,
      withLabel: !!f
    }, m],
    role: "separator",
    ...w("root"),
    ...v,
    children: f && /* @__PURE__ */ l.jsx(oe, {
      component: "span",
      mod: { position: p },
      ...w("label"),
      children: f
    })
  });
});
gc.classes = cy;
gc.varsResolver = dy;
gc.displayName = "@mantine/core/Divider";
const uy = to((e) => {
  const { onChange: t, children: n, multiple: r, accept: o, name: s, form: a, resetRef: i, disabled: c, capture: d, inputProps: f, ref: p, ...m } = ce("FileButton", null, e), h = g.useRef(null), v = () => {
    !c && h.current?.click();
  }, w = (b) => {
    if (b.currentTarget.files === null) return t(r ? [] : null);
    t(r ? Array.from(b.currentTarget.files) : b.currentTarget.files[0] || null);
  };
  return ig(i, () => {
    h.current && (h.current.value = "");
  }), /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx("input", {
    style: { display: "none" },
    type: "file",
    accept: o,
    multiple: r,
    onChange: w,
    ref: pt(p, h),
    name: s,
    form: a,
    capture: d,
    ...f
  }), n({
    onClick: v,
    ...m
  })] });
});
uy.displayName = "@mantine/core/FileButton";
const xC = ({ value: e }) => /* @__PURE__ */ l.jsx("div", {
  style: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  children: Array.isArray(e) ? e.map((t) => t.name).join(", ") : e?.name
}), jC = {
  valueComponent: xC,
  size: "sm"
}, vc = to((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "FileInput"
  ], jC, e), { unstyled: n, vars: r, onChange: o, value: s, defaultValue: a, multiple: i, accept: c, name: d, form: f, valueComponent: p, clearable: m, clearSectionMode: h, clearButtonProps: v, readOnly: w, capture: x, fileInputProps: b, rightSection: S, size: j, placeholder: C, component: E, resetRef: I, classNames: A, styles: P, attributes: $, ...T } = t, B = g.useRef(null), { resolvedClassNames: z, resolvedStyles: _ } = oc({
    classNames: A,
    styles: P,
    props: t
  }), [O, q] = $t({
    value: s,
    defaultValue: a,
    onChange: o,
    finalValue: i ? [] : null
  }), F = Array.isArray(O) ? O.length !== 0 : O !== null, M = /* @__PURE__ */ l.jsx(nc, {
    ...v,
    variant: "subtle",
    onClick: () => q(i ? [] : null),
    size: j,
    unstyled: n
  }), N = m && F && !w;
  return g.useEffect(() => {
    (Array.isArray(O) && O.length === 0 || O === null) && B.current?.();
  }, [O]), /* @__PURE__ */ l.jsx(uy, {
    onChange: q,
    multiple: i,
    accept: c,
    name: d,
    form: f,
    resetRef: pt(B, I),
    disabled: w,
    capture: x,
    inputProps: b,
    children: (R) => /* @__PURE__ */ l.jsx(mn, {
      component: E || "button",
      rightSection: S,
      __clearSection: M,
      __clearable: N,
      __clearSectionMode: h,
      ...R,
      ...T,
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
vc.classes = mn.classes;
vc.displayName = "@mantine/core/FileInput";
const SC = [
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
], Sh = {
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
function kh(e) {
  Object.keys(Sh).forEach((t) => {
    e.style.setProperty(t, Sh[t], "important");
  });
}
function kC(e) {
  const t = window.getComputedStyle(e);
  if (t === null) return null;
  const n = {};
  for (const r of SC) n[r] = t[r];
  return n.boxSizing === "" ? null : {
    sizingStyle: n,
    paddingSize: parseFloat(n.paddingBottom) + parseFloat(n.paddingTop),
    borderSize: parseFloat(n.borderBottomWidth) + parseFloat(n.borderTopWidth)
  };
}
let jt = null;
function CC(e, t, n = 1, r = 1 / 0) {
  jt || (jt = document.createElement("textarea"), jt.setAttribute("tabindex", "-1"), jt.setAttribute("aria-hidden", "true"), jt.setAttribute("aria-label", "autosize measurement"), kh(jt)), jt.parentNode === null && document.body.appendChild(jt);
  const { paddingSize: o, borderSize: s, sizingStyle: a } = e, { boxSizing: i } = a;
  Object.keys(a).forEach((m) => {
    jt.style[m] = a[m];
  }), kh(jt), jt.value = t;
  let c = i === "border-box" ? jt.scrollHeight + s : jt.scrollHeight - o;
  jt.value = t, c = i === "border-box" ? jt.scrollHeight + s : jt.scrollHeight - o, jt.value = "x";
  const d = jt.scrollHeight - o;
  let f = d * n;
  i === "border-box" && (f = f + o + s), c = Math.max(f, c);
  let p = d * r;
  return i === "border-box" && (p = p + o + s), c = Math.min(p, c), [c, d];
}
function EC({ maxRows: e, minRows: t, onChange: n, ref: r, ...o }) {
  const s = o.value !== void 0, a = g.useRef(null), i = pt(a, r), c = g.useRef(0), d = g.useRef(0), f = () => {
    const h = a.current;
    if (!h) return;
    const v = kC(h);
    if (!v) return;
    const [w] = CC(v, h.value || h.placeholder || "x", t, e);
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
    ...o,
    onChange: m,
    ref: i
  });
}
const xo = we((e) => {
  const { autosize: t, maxRows: n, minRows: r, __staticSelector: o, resize: s, bottomSection: a, bottomSectionProps: i, ...c } = ce([
    "Input",
    "InputWrapper",
    "Textarea"
  ], null, e), d = t && Ug() !== "test", f = d ? {
    maxRows: n,
    minRows: r
  } : {};
  return /* @__PURE__ */ l.jsx(mn, {
    component: d ? EC : "textarea",
    ...c,
    __staticSelector: o || "Textarea",
    __bottomSection: a,
    __bottomSectionProps: i,
    multiline: !0,
    "data-no-overflow": t && n === void 0 || void 0,
    __vars: { "--input-resize": s },
    ...f
  });
});
xo.classes = mn.classes;
xo.displayName = "@mantine/core/Textarea";
const [NC, Bs] = Pr("Modal component was not found in tree");
var Tr = {
  root: "m_9df02822",
  content: "m_54c44539",
  inner: "m_1f958f16",
  header: "m_d0e2b9cd"
};
const yc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalBody", null, e), i = Bs();
  return /* @__PURE__ */ l.jsx(vv, {
    ...i.getStyles("body", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
yc.classes = Tr;
yc.displayName = "@mantine/core/ModalBody";
const bc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalCloseButton", null, e), i = Bs();
  return /* @__PURE__ */ l.jsx(yv, {
    ...i.getStyles("close", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
bc.classes = Tr;
bc.displayName = "@mantine/core/ModalCloseButton";
const wc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, children: a, __hidden: i, ...c } = ce("ModalContent", null, e), d = Bs(), f = d.scrollAreaComponent || $k;
  return /* @__PURE__ */ l.jsx(bv, {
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
    children: /* @__PURE__ */ l.jsx(f, {
      style: { maxHeight: d.fullScreen ? "100dvh" : `calc(100dvh - (${tt(d.yOffset)} * 2))` },
      children: a
    })
  });
});
wc.classes = Tr;
wc.displayName = "@mantine/core/ModalContent";
const xc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalHeader", null, e), i = Bs();
  return /* @__PURE__ */ l.jsx(wv, {
    ...i.getStyles("header", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
xc.classes = Tr;
xc.displayName = "@mantine/core/ModalHeader";
const jc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalOverlay", null, e), i = Bs();
  return /* @__PURE__ */ l.jsx(xv, {
    ...i.getStyles("overlay", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
jc.classes = Tr;
jc.displayName = "@mantine/core/ModalOverlay";
const PC = {
  __staticSelector: "Modal",
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: To("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  yOffset: "5dvh"
}, fy = qe((e, { radius: t, size: n, yOffset: r, xOffset: o }) => ({ root: {
  "--modal-radius": t === void 0 ? void 0 : Gt(t),
  "--modal-size": We(n, "modal-size"),
  "--modal-y-offset": tt(r),
  "--modal-x-offset": tt(o)
} })), Za = we((e) => {
  const t = ce("ModalRoot", PC, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, yOffset: c, scrollAreaComponent: d, radius: f, fullScreen: p, centered: m, xOffset: h, __staticSelector: v, attributes: w, ...x } = t, b = _e({
    name: v,
    classes: Tr,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: fy
  });
  return /* @__PURE__ */ l.jsx(NC, {
    value: {
      yOffset: c,
      scrollAreaComponent: d,
      getStyles: b,
      fullScreen: p
    },
    children: /* @__PURE__ */ l.jsx(gv, {
      ...b("root"),
      "data-full-screen": p || void 0,
      "data-centered": m || void 0,
      "data-offset-scrollbars": d === sr.Autosize || void 0,
      unstyled: a,
      ...x
    })
  });
});
Za.classes = Tr;
Za.varsResolver = fy;
Za.displayName = "@mantine/core/ModalRoot";
const py = g.createContext(null);
function hy({ children: e }) {
  const [t, n] = g.useState([]), [r, o] = g.useState(To("modal")), [s] = g.useState(() => /* @__PURE__ */ new WeakSet());
  return /* @__PURE__ */ l.jsx(py, {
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
hy.displayName = "@mantine/core/ModalStack";
const Sc = we((e) => {
  const { classNames: t, className: n, style: r, styles: o, vars: s, ...a } = ce("ModalTitle", null, e), i = Bs();
  return /* @__PURE__ */ l.jsx(jv, {
    ...i.getStyles("title", {
      classNames: t,
      style: r,
      styles: o,
      className: n
    }),
    ...a
  });
});
Sc.classes = Tr;
Sc.displayName = "@mantine/core/ModalTitle";
const RC = {
  closeOnClickOutside: !0,
  withinPortal: !0,
  lockScroll: !0,
  trapFocus: !0,
  returnFocus: !0,
  closeOnEscape: !0,
  keepMounted: !1,
  zIndex: To("modal"),
  transitionProps: {
    duration: 200,
    transition: "fade-down"
  },
  withOverlay: !0,
  withCloseButton: !0
}, ht = we((e) => {
  const { title: t, withOverlay: n, overlayProps: r, withCloseButton: o, closeButtonProps: s, children: a, radius: i, opened: c, stackId: d, zIndex: f, ...p } = ce("Modal", RC, e), m = g.use(py), h = !!t || o, v = m && d ? {
    closeOnEscape: m.currentId === d,
    trapFocus: m.currentId === d,
    zIndex: m.getZIndex(d),
    __handledEscapeEvents: m.handledEscapeEvents
  } : {}, w = n === !1 ? !1 : d && m ? m.currentId === d : c;
  return g.useEffect(() => {
    m && d && (c ? m.addModal(d, f || To("modal")) : m.removeModal(d));
  }, [
    c,
    d,
    f
  ]), /* @__PURE__ */ l.jsxs(Za, {
    radius: i,
    opened: c,
    zIndex: m && d ? m.getZIndex(d) : f,
    ...p,
    ...v,
    children: [n && /* @__PURE__ */ l.jsx(jc, {
      visible: w,
      transitionProps: m && d ? { duration: 0 } : void 0,
      ...r
    }), /* @__PURE__ */ l.jsxs(wc, {
      radius: i,
      __hidden: m && d && c ? d !== m.currentId : !1,
      children: [h && /* @__PURE__ */ l.jsxs(xc, { children: [t && /* @__PURE__ */ l.jsx(Sc, { children: t }), o && /* @__PURE__ */ l.jsx(bc, { ...s })] }), /* @__PURE__ */ l.jsx(yc, { children: a })]
    })]
  });
});
ht.classes = Tr;
ht.displayName = "@mantine/core/Modal";
ht.Root = Za;
ht.Overlay = jc;
ht.Content = wc;
ht.Body = yc;
ht.Header = xc;
ht.Title = Sc;
ht.CloseButton = bc;
ht.Stack = hy;
function TC(e, t) {
  const n = t.trim().toLowerCase();
  if (n === "") return;
  const r = Object.values(e).filter((o) => !o.disabled && o.label.trim().toLowerCase() === n);
  return r.length === 1 ? r[0] : void 0;
}
function IC(e) {
  return "group" in e;
}
function _f({ data: e }) {
  if (IC(e)) {
    const o = e.items.map((s) => /* @__PURE__ */ l.jsx(_f, { data: s }, s.value));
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
_f.displayName = "@mantine/core/NativeSelectOption";
const MC = {
  size: "sm",
  rightSectionPointerEvents: "none"
}, Jr = we((e) => {
  const { data: t, children: n, size: r, error: o, rightSection: s, unstyled: a, ...i } = ce([
    "Input",
    "InputWrapper",
    "NativeSelect"
  ], MC, e), c = Iv(t).map((d, f) => /* @__PURE__ */ l.jsx(_f, { data: d }, f));
  return /* @__PURE__ */ l.jsx(mn, {
    component: "select",
    ...i,
    __staticSelector: "NativeSelect",
    size: r,
    pointer: !0,
    error: o,
    unstyled: a,
    rightSection: s || /* @__PURE__ */ l.jsx(Xa, {
      size: r,
      error: o,
      unstyled: a
    }),
    children: n || c
  });
});
Jr.classes = mn.classes;
Jr.displayName = "@mantine/core/NativeSelect";
function my(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++)
      t.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
  return n;
}
var ys;
(function(e) {
  e.event = "event", e.props = "prop";
})(ys || (ys = {}));
function Or() {
}
function AC(e) {
  var t, n = void 0;
  return function() {
    for (var r = [], o = arguments.length; o--; ) r[o] = arguments[o];
    return t && r.length === t.length && r.every(function(s, a) {
      return s === t[a];
    }) || (t = r, n = e.apply(void 0, r)), n;
  };
}
function xa(e) {
  return !!(e || "").match(/\d/);
}
function Fr(e) {
  return e == null;
}
function LC(e) {
  return typeof e == "number" && isNaN(e);
}
function gy(e) {
  return Fr(e) || LC(e) || typeof e == "number" && !isFinite(e);
}
function vy(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function $C(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function OC(e, t, n) {
  var r = $C(n), o = e.search(/[1-9]/);
  return o = o === -1 ? e.length : o, e.substring(0, o) + e.substring(o, e.length).replace(r, "$1" + t);
}
function Ch(e) {
  var t = g.useRef(e);
  t.current = e;
  var n = g.useRef(function() {
    for (var r = [], o = arguments.length; o--; ) r[o] = arguments[o];
    return t.current.apply(t, r);
  });
  return n.current;
}
function Bf(e, t) {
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
function DC(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), r = n[0].replace(/^0+/, "") || "0", o = n[1] || "";
  return (t ? "-" : "") + r + (o ? "." + o : "");
}
function yy(e, t, n) {
  for (var r = "", o = n ? "0" : "", s = 0; s <= t - 1; s++)
    r += e[s] || o;
  return r;
}
function Eh(e, t) {
  return Array(t + 1).join(e);
}
function by(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var r = t.split(/[eE]/g), o = r[0], s = r[1];
  if (s = Number(s), !s)
    return n + o;
  o = o.replace(".", "");
  var a = 1 + s, i = o.length;
  return a < 0 ? o = "0." + Eh("0", Math.abs(a)) + o : a >= i ? o = o + Eh("0", a - i) : o = (o.substring(0, a) || "0") + "." + o.substring(a), n + o;
}
function Nh(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var r = (e.indexOf(".") !== -1 || n) && t, o = Bf(e), s = o.beforeDecimal, a = o.afterDecimal, i = o.hasNegation, c = parseFloat("0." + (a || "0")), d = a.length <= t ? "0." + a : c.toFixed(t), f = d.split("."), p = s;
  s && Number(f[0]) && (p = s.split("").reverse().reduce(function(w, x, b) {
    return w.length > b ? (Number(w[0]) + Number(x)).toString() + w.substring(1, w.length) : x + w;
  }, f[0]));
  var m = yy(f[1] || "", t, n), h = i ? "-" : "", v = r ? "." : "";
  return "" + h + p + v + m;
}
function io(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var wy = AC(function(e, t) {
  for (var n = 0, r = 0, o = e.length, s = t.length; e[n] === t[n] && n < o; )
    n++;
  for (; e[o - 1 - r] === t[s - 1 - r] && s - r > n && o - r > n; )
    r++;
  return {
    from: { start: n, end: o - r },
    to: { start: n, end: s - r }
  };
}), zC = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function FC(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function dd(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function _C() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function BC(e) {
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
function VC(e) {
  var t = e.currentValue, n = e.formattedValue, r = e.currentValueIndex, o = e.formattedValueIndex;
  return t[r] === n[o];
}
function HC(e, t, n, r, o, s, a) {
  a === void 0 && (a = VC);
  var i = o.findIndex(function(C) {
    return C;
  }), c = e.slice(0, i);
  !t && !n.startsWith(c) && (t = c, n = c + n, r = r + c.length);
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
  for (var b = r; b < d && (m[b] === -1 || !s(n[b])); )
    b++;
  var S = b === d || m[b] === -1 ? f : m[b];
  for (b = r - 1; b > 0 && m[b] === -1; )
    b--;
  var j = b === -1 || m[b] === -1 ? 0 : m[b] + 1;
  return j > S ? S : r - j < S - r ? j : S;
}
function Ph(e, t, n, r) {
  var o = e.length;
  if (t = FC(t, 0, o), r === "left") {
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
function qC(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, r = t.length; n < r; n++)
    t[n] = !!(xa(e[n]) || xa(e[n - 1]));
  return t;
}
function xy(e, t, n, r, o, s) {
  s === void 0 && (s = Or);
  var a = Ch(function(v, w) {
    var x, b;
    return gy(v) ? (b = "", x = "") : typeof v == "number" || w ? (b = typeof v == "number" ? by(v) : v, x = r(b)) : (b = o(v, void 0), x = r(b)), { formattedValue: x, numAsString: b };
  }), i = g.useState(function() {
    return a(Fr(e) ? t : e, n);
  }), c = i[0], d = i[1], f = Ch(function(v, w) {
    v.formattedValue !== c.formattedValue && d({
      formattedValue: v.formattedValue,
      numAsString: v.value
    }), s(v, w);
  }), p = e, m = n;
  Fr(e) && (p = c.numAsString, m = !0);
  var h = a(p, m);
  return g.useMemo(function() {
    d(h);
  }, [h.formattedValue]), g.useEffect(function() {
    if (!Fr(t) && Fr(e) && c.formattedValue !== "") {
      var v = parseFloat(c.numAsString);
      f({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(v) ? void 0 : v
      }, { event: void 0, source: ys.props });
    }
  }, []), [c, f];
}
function WC(e) {
  return e.replace(/[^0-9]/g, "");
}
function UC(e) {
  return e;
}
function KC(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var r = e.customInput, o = e.renderText, s = e.getInputRef, a = e.format;
  a === void 0 && (a = UC);
  var i = e.removeFormatting;
  i === void 0 && (i = WC);
  var c = e.defaultValue, d = e.valueIsNumericString, f = e.onValueChange, p = e.isAllowed, m = e.onChange;
  m === void 0 && (m = Or);
  var h = e.onKeyDown;
  h === void 0 && (h = Or);
  var v = e.onMouseUp;
  v === void 0 && (v = Or);
  var w = e.onFocus;
  w === void 0 && (w = Or);
  var x = e.onBlur;
  x === void 0 && (x = Or);
  var b = e.value, S = e.getCaretBoundary;
  S === void 0 && (S = qC);
  var j = e.isValidInputCharacter;
  j === void 0 && (j = xa);
  var C = e.isCharacterSame, E = my(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), I = xy(b, c, !!d, a, i, f), A = I[0], P = A.formattedValue, $ = A.numAsString, T = I[1], B = g.useRef(), z = g.useRef({ formattedValue: P, numAsString: $ }), _ = function(K, J) {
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
  var R = a, D = function(K, J) {
    var fe = parseFloat(J);
    return {
      formattedValue: K,
      value: J,
      floatValue: isNaN(fe) ? void 0 : fe
    };
  }, H = function(K, J, fe) {
    K.selectionStart === 0 && K.selectionEnd === K.value.length || (io(K, J), N.current.setCaretTimeout = setTimeout(function() {
      K.value === fe && K.selectionStart !== J && io(K, J);
    }, 0));
  }, L = function(K, J, fe) {
    return Ph(K, J, S(K), fe);
  }, V = function(K, J, fe) {
    var Ie = S(J), Oe = HC(J, P, K, fe, Ie, j, C);
    return Oe = Ph(J, Oe, Ie), Oe;
  }, W = function(K) {
    var J = K.formattedValue;
    J === void 0 && (J = "");
    var fe = K.input, Ie = K.source, Oe = K.event, ge = K.numAsString, xe;
    if (fe) {
      var Ke = K.inputValue || fe.value, Ve = dd(fe);
      fe.value = J, xe = V(Ke, J, Ve), xe !== void 0 && H(fe, xe, J);
    }
    J !== P && _(D(J, ge), { event: Oe, source: Ie });
  };
  g.useEffect(function() {
    var K = z.current, J = K.formattedValue, fe = K.numAsString;
    (P !== J || $ !== fe) && _(D(P, $), {
      event: void 0,
      source: ys.props
    });
  }, [P, $]);
  var Q = M.current ? dd(M.current) : void 0, ee = typeof window < "u" ? g.useLayoutEffect : g.useEffect;
  ee(function() {
    var K = M.current;
    if (P !== z.current.formattedValue && K) {
      var J = V(z.current.formattedValue, P, Q);
      K.value = P, H(K, J, P);
    }
  }, [P]);
  var ue = function(K, J, fe) {
    var Ie = J.target, Oe = B.current ? zC(B.current, Ie.selectionEnd) : wy(P, K), ge = Object.assign(Object.assign({}, Oe), { lastValue: P }), xe = i(K, ge), Ke = R(xe);
    if (xe = i(Ke, void 0), p && !p(D(Ke, xe))) {
      var Ve = J.target, ie = dd(Ve), zt = V(K, P, ie);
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
    var J = K.target, fe = J.value, Ie = ue(fe, K, ys.event);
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
    M.current = J, N.current.focusTimeout = setTimeout(function() {
      var Ie = J.selectionStart, Oe = J.selectionEnd, ge = J.value;
      ge === void 0 && (ge = "");
      var xe = L(ge, Ie);
      xe !== Ie && !(Ie === 0 && Oe === ge.length) && H(J, xe, ge), w(Object.assign(Object.assign({}, K), { currentTarget: fe }));
    }, 0);
  }, he = function(K) {
    M.current = null, clearTimeout(N.current.focusTimeout), clearTimeout(N.current.setCaretTimeout), x(K);
  }, Ce = q && _C() ? "numeric" : void 0, ne = Object.assign({ inputMode: Ce }, E, {
    type: t,
    value: P,
    onChange: Le,
    onKeyDown: se,
    onMouseUp: X,
    onFocus: ae,
    onBlur: he
  });
  if (n === "text")
    return o ? Qo.createElement(Qo.Fragment, null, o(P, E) || null) : Qo.createElement("span", Object.assign({}, E, { ref: s }), P);
  if (r) {
    var Y = r;
    return Qo.createElement(Y, Object.assign({}, ne, { ref: s }));
  }
  return Qo.createElement("input", Object.assign({}, ne, { ref: s }));
}
function Rh(e, t) {
  var n = t.decimalScale, r = t.fixedDecimalScale, o = t.prefix;
  o === void 0 && (o = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var a = t.allowNegative, i = t.thousandsGroupStyle;
  if (i === void 0 && (i = "thousand"), e === "" || e === "-")
    return e;
  var c = kc(t), d = c.thousandSeparator, f = c.decimalSeparator, p = n !== 0 && e.indexOf(".") !== -1 || n && r, m = Bf(e, a), h = m.beforeDecimal, v = m.afterDecimal, w = m.addNegation;
  return n !== void 0 && (v = yy(v, n, !!r)), d && (h = OC(h, d, i)), o && (h = o + h), s && (v = v + s), w && (h = "-" + h), e = h + (p && f || "") + v, e;
}
function kc(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, r = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), r || (r = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: r
  };
}
function GC(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), r = new RegExp("(-)(.)*(-)"), o = n.test(e), s = r.test(e);
  return e = e.replace(/-/g, ""), o && !s && t && (e = "-" + e), e;
}
function YC(e, t) {
  return new RegExp("(^-)|[0-9]|" + vy(e), "g");
}
function XC(e, t, n) {
  return e === "" ? !0 : !t?.match(/\d/) && !n?.match(/\d/) && typeof e == "string" && !isNaN(Number(e));
}
function JC(e, t, n) {
  var r;
  t === void 0 && (t = BC(e));
  var o = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var a = n.suffix;
  a === void 0 && (a = "");
  var i = n.decimalScale, c = t.from, d = t.to, f = d.start, p = d.end, m = kc(n), h = m.allowedDecimalSeparators, v = m.decimalSeparator, w = e[p] === v;
  if (xa(e) && (e === s || e === a) && t.lastValue === "")
    return e;
  if (p - f === 1 && h.indexOf(e[f]) !== -1) {
    var x = i === 0 ? "" : v;
    e = e.substring(0, f) + x + e.substring(f + 1, e.length);
  }
  var b = function(M, N, R) {
    var D = !1, H = !1;
    s.startsWith("-") ? D = !1 : M.startsWith("--") ? (D = !1, H = !0) : a.startsWith("-") && M.length === a.length ? D = !1 : M[0] === "-" && (D = !0);
    var L = D ? 1 : 0;
    return H && (L = 2), L && (M = M.substring(L), N -= L, R -= L), { value: M, start: N, end: R, hasNegation: D };
  }, S = b(e, f, p), j = S.hasNegation;
  r = S, e = r.value, f = r.start, p = r.end;
  var C = b(t.lastValue, c.start, c.end), E = C.start, I = C.end, A = C.value, P = e.substring(f, p);
  e.length && A.length && (E > A.length - a.length || I < s.length) && !(P && a.startsWith(P)) && (e = A);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : f < s.length && ($ = f), e = e.substring($), p -= $;
  var T = e.length, B = e.length - a.length;
  e.endsWith(a) ? T = B : (p > B || p > e.length - a.length) && (T = p), e = e.substring(0, T), e = GC(j ? "-" + e : e, o), e = (e.match(YC(v)) || []).join("");
  var z = e.indexOf(v);
  e = e.replace(new RegExp(vy(v), "g"), function(M, N) {
    return N === z ? "." : "";
  });
  var _ = Bf(e, o), O = _.beforeDecimal, q = _.afterDecimal, F = _.addNegation;
  return d.end - d.start < c.end - c.start && O === "" && w && !parseFloat(q) && (e = F ? "-" : ""), e;
}
function ZC(e, t) {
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
function QC(e) {
  var t = kc(e), n = t.thousandSeparator, r = t.decimalSeparator, o = e.prefix;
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
function eE(e) {
  e = QC(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, r = e.allowLeadingZeros, o = e.onKeyDown;
  o === void 0 && (o = Or);
  var s = e.onBlur;
  s === void 0 && (s = Or);
  var a = e.thousandSeparator, i = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var f = e.defaultValue, p = e.value, m = e.valueIsNumericString, h = e.onValueChange, v = my(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), w = kc(e), x = w.decimalSeparator, b = w.allowedDecimalSeparators, S = function(F) {
    return Rh(F, e);
  }, j = function(F, M) {
    return JC(F, M, e);
  }, C = Fr(p) ? f : p, E = m ?? XC(C, d, t);
  Fr(p) ? Fr(f) || (E = E || typeof f == "number") : E = E || typeof p == "number";
  var I = function(F) {
    return gy(F) ? F : (typeof F == "number" && (F = by(F)), E && typeof i == "number" ? Nh(F, i, !!c) : F);
  }, A = xy(I(p), I(f), !!E, S, j, h), P = A[0], $ = P.numAsString, T = P.formattedValue, B = A[1], z = function(F) {
    var M = F.target, N = F.key, R = M.selectionStart, D = M.selectionEnd, H = M.value;
    if (H === void 0 && (H = ""), (N === "Backspace" || N === "Delete") && D < d.length && H !== "-") {
      F.preventDefault();
      return;
    }
    if (R !== D) {
      o(F);
      return;
    }
    N === "Backspace" && H[0] === "-" && R === d.length + 1 && n && io(M, 1), i && c && (N === "Backspace" && H[R - 1] === x ? (io(M, R - 1), F.preventDefault()) : N === "Delete" && H[R] === x && F.preventDefault()), b?.includes(N) && H[R] === x && io(M, R + 1);
    var L = a === !0 ? "," : a;
    N === "Backspace" && H[R - 1] === L && io(M, R - 1), N === "Delete" && H[R] === L && io(M, R + 1), o(F);
  }, _ = function(F) {
    var M = $;
    if (M.match(/\d/g) || (M = ""), r || (M = DC(M)), c && i && (M = Nh(M, i, c)), M !== $) {
      var N = Rh(M, e);
      B({
        formattedValue: N,
        value: M,
        floatValue: parseFloat(M)
      }, {
        event: F,
        source: ys.event
      });
    }
    s(F);
  }, O = function(F) {
    return F === x ? !0 : xa(F);
  }, q = function(F) {
    var M = F.currentValue, N = F.lastValue, R = F.formattedValue, D = F.currentValueIndex, H = F.formattedValueIndex, L = M[D], V = R[H], W = wy(N, M), Q = W.to, ee = function(ue) {
      return j(ue).indexOf(".") + d.length;
    };
    return p === 0 && c && i && M[Q.start] === x && ee(M) < D && ee(R) > H ? !1 : D >= Q.start && D < Q.end && b && b.includes(L) && V === x ? !0 : L === V;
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
      return ZC(F, e);
    },
    onKeyDown: z,
    onBlur: _
  });
}
function tE(e) {
  var t = eE(e);
  return Qo.createElement(KC, Object.assign({}, t));
}
function Th(e, t) {
  return /\d/.test(e) || e === t;
}
function nE(e, t, n, r) {
  let o = 0;
  for (let s = 0; s < t && s < e.length; s += 1) Th(e[s], r) && (o += 1);
  if (o === 0) return Math.min(t, n.length);
  for (let s = 0; s < n.length; s += 1) if (Th(n[s], r) && (o -= 1, o === 0))
    return s + 1;
  return n.length;
}
function rE(e, t) {
  let n = 0;
  for (; t + n < e.length && /\d/.test(e[t + n]); ) n += 1;
  return n;
}
function oE(e, { decimalSeparator: t, thousandSeparator: n, allowedDecimalSeparators: r, thousandsGroupStyle: o }) {
  const s = new Set([...r, t].filter((h) => h.length === 1)), a = e.split(""), i = a.reduce((h, v, w) => (s.has(v) && h.push(w), h), []);
  if (i.length === 0) return e;
  const c = i[i.length - 1], d = a[c], f = i.filter((h) => a[h] === d).length, p = o === "wan" ? 4 : 3;
  let m = -1;
  return f === 1 && (d === t ? m = c : d === n ? m = rE(e, c + 1) === p ? -1 : c : m = c), a.map((h, v) => v === m ? t : s.has(h) && h !== n ? "" : h).join("");
}
function Ih({ direction: e, style: t, ...n }) {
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
var Qd = {
  root: "m_e2f5cd4e",
  controls: "m_95e17d22",
  control: "m_80b4b171"
};
const sE = /^(0\.0*|-0(\.0*)?)$/, Mh = /^-?0\d+(\.\d+)?\.?$/, aE = /\.\d*0$/, jy = /^-?\d+\.$/;
function eu(e) {
  return typeof e == "string" && e !== "" && !Number.isNaN(Number(e));
}
function ud(e) {
  return typeof e == "bigint";
}
function fd(e) {
  return typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : e === "" || eu(e) && Number(e) < Number.MAX_SAFE_INTEGER;
}
function Sy(e, t) {
  return e === "" || e === "-" || !t && e.startsWith("-") ? !1 : /^-?\d+$/.test(e);
}
function pd(e, t) {
  return typeof e == "bigint" ? !0 : e === "" || Sy(e, t);
}
function la(e) {
  if (!/^-?\d+$/.test(e)) return null;
  try {
    return BigInt(e);
  } catch {
    return null;
  }
}
function xi(e) {
  if (typeof e == "bigint") return e;
  if (typeof e == "number" && Number.isFinite(e) && Number.isInteger(e)) return BigInt(e);
}
function qi(e, t, n) {
  return t !== void 0 && e < t ? t : n !== void 0 && e > n ? n : e;
}
function iE(e) {
  return e.toString().replace(".", "").length;
}
function lE(e, t) {
  return (typeof e == "number" ? e < Number.MAX_SAFE_INTEGER : !Number.isNaN(Number(e))) && !Number.isNaN(e) && iE(t) < 14 && t !== "";
}
function cE(e, t, n) {
  return e === void 0 ? !0 : (t === void 0 || e >= t) && (n === void 0 || e <= n);
}
const hd = {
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
}, ky = qe((e, { size: t }) => ({ controls: { "--ni-chevron-size": We(t, "ni-chevron-size") } }));
function Ah(e, t) {
  return t ? `${e}.` : e;
}
function dE(e, t) {
  const n = jy.test(e), r = t.trim ? e.replace(/^0+(?=\d)/, "") : e, o = parseFloat(r);
  if (Number.isNaN(o)) return r;
  if (!t.clamp) return t.trim ? Ah(o, n) : e;
  const s = o > Number.MAX_SAFE_INTEGER && t.max !== void 0 ? t.max : Hr(o, t.min, t.max);
  return !t.trim && s === o ? e : Ah(s, n);
}
function uE(e, t) {
  if (e === "" || e === "-") return e;
  const n = la(e);
  return n === null ? e : t.clampBehavior === "blur" ? qi(n, t.min, t.max) : n;
}
const bs = to((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "NumberInput"
  ], hd, e), { className: n, classNames: r, styles: o, unstyled: s, vars: a, onChange: i, onValueChange: c, value: d, defaultValue: f, max: p, min: m, step: h, hideControls: v, rightSection: w, isAllowed: x, clampBehavior: b, onBlur: S, allowDecimal: j, decimalScale: C, onKeyDown: E, onKeyDownCapture: I, handlersRef: A, startValue: P, disabled: $, rightSectionPointerEvents: T, allowNegative: B, readOnly: z, size: _, rightSectionWidth: O, stepHoldInterval: q, stepHoldDelay: F, allowLeadingZeros: M, withKeyboardEvents: N, trimLeadingZeroesOnBlur: R, allowedDecimalSeparators: D, selectAllOnFocus: H, onMinReached: L, onMaxReached: V, onFocus: W, attributes: Q, ref: ee, ...ue } = t, pe = B ?? !0, Le = M ?? !0, se = _e({
    name: "NumberInput",
    classes: Qd,
    props: t,
    classNames: r,
    styles: o,
    unstyled: s,
    attributes: Q,
    vars: a,
    varsResolver: ky
  }), { resolvedClassNames: X, resolvedStyles: ae } = oc({
    classNames: r,
    styles: o,
    props: t
  }), he = g.useRef(ud(d) || ud(f) ? "bigint" : "number");
  ud(d) ? he.current = "bigint" : typeof d == "number" && (he.current = "number");
  const Ce = he.current === "bigint", [ne, Y] = $t({
    value: d,
    defaultValue: f,
    finalValue: "",
    onChange: i
  }), K = F !== void 0 && q !== void 0, J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(0), Oe = typeof m == "number" ? m : void 0, ge = typeof p == "number" ? p : void 0, xe = typeof h == "number" ? h : hd.step, Ke = typeof P == "number" ? P : hd.startValue, Ve = xi(m), ie = xi(p), zt = xi(h) ?? BigInt(1), Pe = xi(P) ?? BigInt(0), It = (re) => !Sy(re, pe) || Le && Mh.test(re) ? re : la(re) ?? re, Un = (re) => {
    const ye = Number(re);
    return Number.isSafeInteger(ye) ? ye : void 0;
  }, Nt = (re, ye) => {
    ye.source === "event" && Y(Ce ? It(re.value) : lE(re.floatValue, re.value) && !sE.test(re.value) && !(Le && Mh.test(re.value)) && !aE.test(re.value) && !jy.test(re.value) ? re.floatValue : re.value), c?.(re, ye);
  }, vn = (re) => {
    const ye = String(re).match(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/);
    return ye ? Math.max(0, (ye[1] ? ye[1].length : 0) - (ye[2] ? +ye[2] : 0)) : 0;
  }, Re = (re) => {
    J.current && typeof re < "u" && J.current.setSelectionRange(re, re);
  }, Ye = g.useRef(Bd);
  Ye.current = () => {
    if (Ce) {
      if (!pd(ne, pe)) return;
      let ot;
      const st = ne;
      if (typeof st == "bigint") {
        const Pt = st + zt;
        ie !== void 0 && Pt > ie && V?.(), ot = ie !== void 0 && Pt > ie ? ie : Pt;
      } else if (typeof st == "string" && st !== "") {
        const Pt = la(st);
        if (Pt === null) return;
        const Nn = Pt + zt;
        ie !== void 0 && Nn > ie && V?.(), ot = ie !== void 0 && Nn > ie ? ie : Nn;
      } else ot = qi(Pe, Ve, ie);
      const gt = ot.toString();
      Y(ot), c?.({
        floatValue: Un(ot),
        formattedValue: gt,
        value: gt
      }, { source: "increment" }), setTimeout(() => Re(J.current?.value.length), 0);
      return;
    }
    if (!fd(ne)) return;
    let re;
    const ye = vn(ne), Je = vn(xe), ar = Math.max(ye, Je), wt = 10 ** ar;
    if (!eu(ne) && (typeof ne != "number" || Number.isNaN(ne))) re = Hr(Ke, Oe, ge);
    else if (ge !== void 0) {
      const ot = (Math.round(Number(ne) * wt) + Math.round(xe * wt)) / wt;
      ot > ge && V?.(), re = ot <= ge ? ot : ge;
    } else re = (Math.round(Number(ne) * wt) + Math.round(xe * wt)) / wt;
    const mt = re.toFixed(ar);
    Y(parseFloat(mt)), c?.({
      floatValue: parseFloat(mt),
      formattedValue: mt,
      value: mt
    }, { source: "increment" }), setTimeout(() => Re(J.current?.value.length), 0);
  };
  const nn = g.useRef(Bd);
  nn.current = () => {
    if (Ce) {
      if (!pd(ne, pe)) return;
      let st;
      const gt = Ve !== void 0 ? Ve : pe ? void 0 : BigInt(0), Pt = ne;
      if (typeof Pt == "bigint") {
        const Ar = Pt - zt;
        gt !== void 0 && Ar < gt && L?.(), st = gt !== void 0 && Ar < gt ? gt : Ar;
      } else if (typeof Pt == "string" && Pt !== "") {
        const Ar = la(Pt);
        if (Ar === null) return;
        const Xs = Ar - zt;
        gt !== void 0 && Xs < gt && L?.(), st = gt !== void 0 && Xs < gt ? gt : Xs;
      } else st = qi(Pe, gt, ie);
      const Nn = st.toString();
      Y(st), c?.({
        floatValue: Un(st),
        formattedValue: Nn,
        value: Nn
      }, { source: "decrement" }), setTimeout(() => Re(J.current?.value.length), 0);
      return;
    }
    if (!fd(ne)) return;
    let re;
    const ye = Oe !== void 0 ? Oe : pe ? Number.MIN_SAFE_INTEGER : 0, Je = vn(ne), ar = vn(xe), wt = Math.max(Je, ar), mt = 10 ** wt;
    if (!eu(ne) && typeof ne != "number" || Number.isNaN(ne)) re = Hr(Ke, ye, ge);
    else {
      const st = (Math.round(Number(ne) * mt) - Math.round(xe * mt)) / mt;
      ye !== void 0 && st < ye && L?.(), re = ye !== void 0 && st < ye ? ye : st;
    }
    const ot = re.toFixed(wt);
    Y(parseFloat(ot)), c?.({
      floatValue: parseFloat(ot),
      formattedValue: ot,
      value: ot
    }, { source: "decrement" }), setTimeout(() => Re(J.current?.value.length), 0);
  };
  const yt = (re) => {
    const ye = re.clipboardData.getData("text"), Je = ue.decimalSeparator || ".", ar = ue.thousandSeparator === !0 ? "," : ue.thousandSeparator === !1 ? void 0 : ue.thousandSeparator, wt = oE(ye, {
      decimalSeparator: Je,
      thousandSeparator: ar,
      allowedDecimalSeparators: D || [".", ","],
      thousandsGroupStyle: ue.thousandsGroupStyle
    });
    if (wt !== ye) {
      re.preventDefault();
      const mt = J.current;
      if (mt) {
        const ot = mt.selectionStart ?? 0, st = mt.selectionEnd ?? 0, gt = mt.value, Pt = gt.substring(0, ot) + wt + gt.substring(st);
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set?.call(mt, Pt), mt.dispatchEvent(new Event("change", { bubbles: !0 }));
        const Nn = ot + wt.length;
        setTimeout(() => Re(nE(Pt, Nn, mt.value, Je)), 0);
      }
    }
    ue.onPaste?.(re);
  }, rn = (re) => {
    E?.(re), !(z || !N) && (re.key === "ArrowUp" && (re.preventDefault(), Ye.current?.()), re.key === "ArrowDown" && (re.preventDefault(), nn.current?.()));
  }, oo = (re) => {
    if (I?.(re), re.key === "Backspace") {
      const ye = J.current;
      ye && ye.selectionStart === 0 && ye.selectionStart === ye.selectionEnd && (re.preventDefault(), window.setTimeout(() => Re(0), 0));
    }
  }, so = (re) => {
    H && window.setTimeout(() => J.current?.select(), 0), W?.(re);
  }, Vo = (re) => {
    let ye = ne;
    Ce ? (b === "blur" && typeof ye == "bigint" && (ye = qi(ye, Ve, ie)), R && typeof ye == "string" && (ye = uE(ye, {
      min: Ve,
      max: ie,
      clampBehavior: b
    }))) : typeof ye == "number" ? b === "blur" && (ye = Hr(ye, Oe, ge)) : typeof ye == "string" && (ye = dE(ye, {
      min: Oe,
      max: ge,
      trim: !!R && vn(ye) < 15,
      clamp: b === "blur"
    })), ne !== ye && Y(ye), S?.(re);
  };
  ig(A, {
    increment: Ye.current,
    decrement: nn.current
  });
  const Mr = (re) => {
    re ? Ye.current?.() : nn.current?.(), Ie.current += 1;
  }, Xe = (re) => {
    if (Mr(re), K) {
      const ye = typeof q == "number" ? q : q(Ie.current);
      fe.current = window.setTimeout(() => Xe(re), ye);
    }
  }, bt = (re, ye) => {
    re.preventDefault(), J.current?.focus(), Mr(ye), K && (fe.current = window.setTimeout(() => Xe(ye), F));
  }, Yt = () => {
    fe.current && window.clearTimeout(fe.current), fe.current = null, Ie.current = 0;
  }, Ho = /* @__PURE__ */ l.jsxs("div", {
    ...se("controls"),
    children: [/* @__PURE__ */ l.jsx(er, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && ge !== void 0 && ne >= ge || typeof ne == "bigint" && ie !== void 0 && ne >= ie,
      mod: { direction: "up" },
      onMouseDown: (re) => re.preventDefault(),
      onPointerDown: (re) => {
        bt(re, !0);
      },
      onPointerUp: Yt,
      onPointerLeave: Yt,
      children: /* @__PURE__ */ l.jsx(Ih, { direction: "up" })
    }), /* @__PURE__ */ l.jsx(er, {
      ...se("control"),
      tabIndex: -1,
      "aria-hidden": !0,
      disabled: $ || typeof ne == "number" && Oe !== void 0 && ne <= Oe || typeof ne == "bigint" && Ve !== void 0 && ne <= Ve,
      mod: { direction: "down" },
      onMouseDown: (re) => re.preventDefault(),
      onPointerDown: (re) => {
        bt(re, !1);
      },
      onPointerUp: Yt,
      onPointerLeave: Yt,
      children: /* @__PURE__ */ l.jsx(Ih, { direction: "down" })
    })]
  });
  return /* @__PURE__ */ l.jsx(mn, {
    component: tE,
    allowNegative: B,
    className: jr(Qd.root, n),
    size: _,
    ...ue,
    inputMode: Ce ? "numeric" : "decimal",
    readOnly: z,
    disabled: $,
    value: typeof ne == "bigint" ? ne.toString() : ne,
    getInputRef: pt(ee, J),
    onValueChange: Nt,
    rightSection: v || z || !(Ce ? pd(ne, pe) : fd(ne)) ? w : w || Ho,
    classNames: X,
    styles: ae,
    unstyled: s,
    __staticSelector: "NumberInput",
    decimalScale: Ce ? 0 : j ? C : 0,
    onPaste: yt,
    onFocus: so,
    onKeyDown: rn,
    onKeyDownCapture: oo,
    rightSectionPointerEvents: T ?? ($ ? "none" : void 0),
    rightSectionWidth: O ?? `var(--ni-right-section-width-${_ || "sm"})`,
    allowLeadingZeros: M,
    allowedDecimalSeparators: D,
    onBlur: Vo,
    attributes: Q,
    isAllowed: (re) => {
      if (!(!x || x(re))) return !1;
      if (b !== "strict") return !0;
      if (!Ce) return cE(re.floatValue, Oe, ge);
      if (re.value === "" || re.value === "-") return !0;
      const ye = la(re.value);
      return ye === null ? !0 : (Ve === void 0 || ye >= Ve) && (ie === void 0 || ye <= ie);
    }
  });
});
bs.classes = {
  ...mn.classes,
  ...Qd
};
bs.varsResolver = ky;
bs.displayName = "@mantine/core/NumberInput";
const Vf = g.createContext(null), Hf = to(((e) => {
  const { value: t, defaultValue: n, onChange: r, size: o, wrapperProps: s, children: a, name: i, readOnly: c, disabled: d, ...f } = ce("RadioGroup", null, e), p = kn(i), [m, h] = $t({
    value: t,
    defaultValue: n,
    finalValue: "",
    onChange: r
  }), v = (w) => !c && h(typeof w == "string" ? w : w.currentTarget.value);
  return /* @__PURE__ */ l.jsx(Vf, {
    value: {
      value: m,
      onChange: v,
      size: o,
      name: p,
      disabled: d
    },
    children: /* @__PURE__ */ l.jsx(wn.Wrapper, {
      size: o,
      ...s,
      ...f,
      labelElement: "div",
      __staticSelector: "RadioGroup",
      children: /* @__PURE__ */ l.jsx(_v, {
        role: "radiogroup",
        children: a
      })
    })
  });
}));
Hf.classes = wn.Wrapper.classes;
Hf.displayName = "@mantine/core/RadioGroup";
var Cy = { card: "m_9dc8ae12" };
const Ey = g.createContext(null), fE = { withBorder: !0 }, Ny = qe((e, { radius: t }) => ({ card: { "--card-radius": Gt(t) } })), Cc = we((e) => {
  const t = ce("RadioCard", fE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, checked: c, mod: d, withBorder: f, value: p, onClick: m, name: h, onKeyDown: v, attributes: w, ...x } = t, b = _e({
    name: "RadioCard",
    classes: Cy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i,
    varsResolver: Ny,
    rootSelector: "card"
  }), { dir: S } = Yl(), j = g.use(Vf), C = typeof c == "boolean" ? c : j?.value === p || !1, E = h || j?.name, I = (A) => {
    if (v?.(A), !!E && [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight"
    ].includes(A.nativeEvent.code)) {
      A.preventDefault();
      const P = Array.from(document.querySelectorAll(`[role="radio"][name="${E}"]`)), $ = P.findIndex((z) => z === A.target), T = $ + 1 >= P.length ? 0 : $ + 1, B = $ - 1 < 0 ? P.length - 1 : $ - 1;
      A.nativeEvent.code === "ArrowDown" && (P[T].focus(), P[T].click()), A.nativeEvent.code === "ArrowUp" && (P[B].focus(), P[B].click()), A.nativeEvent.code === "ArrowLeft" && (P[S === "ltr" ? B : T].focus(), P[S === "ltr" ? B : T].click()), A.nativeEvent.code === "ArrowRight" && (P[S === "ltr" ? T : B].focus(), P[S === "ltr" ? T : B].click());
    }
  };
  return /* @__PURE__ */ l.jsx(Ey, {
    value: { checked: C },
    children: /* @__PURE__ */ l.jsx(er, {
      mod: [{
        "with-border": f,
        checked: C
      }, d],
      ...b("card"),
      ...x,
      role: "radio",
      "aria-checked": C,
      name: E,
      onClick: (A) => {
        m?.(A), j?.onChange(p || "");
      },
      onKeyDown: I
    })
  });
});
Cc.displayName = "@mantine/core/RadioCard";
Cc.classes = Cy;
Cc.varsResolver = Ny;
var Py = {
  indicator: "m_717d7ff6",
  icon: "m_3e4da632",
  "indicator--outline": "m_2980836c"
};
const pE = { icon: lg }, Ry = qe((e, { radius: t, color: n, size: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = rc({
    color: n || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { indicator: {
    "--radio-size": We(r, "radio-size"),
    "--radio-radius": t === void 0 ? void 0 : Gt(t),
    "--radio-color": s === "outline" ? c : Et(n, e),
    "--radio-icon-size": typeof r == "number" ? `calc(${We(r, "radio-size")} * 0.4)` : We(r, "radio-icon-size"),
    "--radio-icon-color": o ? Et(o, e) : Ka(a, e) ? Fs({
      color: n,
      theme: e,
      autoContrast: a
    }) : void 0
  } };
}), Ec = we((e) => {
  const t = ce("RadioIndicator", pE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, icon: c, radius: d, color: f, iconColor: p, autoContrast: m, checked: h, mod: v, variant: w, disabled: x, attributes: b, ...S } = t, j = _e({
    name: "RadioIndicator",
    classes: Py,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: b,
    vars: i,
    varsResolver: Ry,
    rootSelector: "indicator"
  }), C = g.use(Ey), E = typeof h == "boolean" ? h : C?.checked || !1;
  return /* @__PURE__ */ l.jsx(oe, {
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
Ec.displayName = "@mantine/core/RadioIndicator";
Ec.classes = Py;
Ec.varsResolver = Ry;
var Ty = {
  root: "m_f3f1af94",
  inner: "m_89c4f5e4",
  icon: "m_f3ed6b2b",
  radio: "m_8a3dbb89",
  "radio--outline": "m_1bfe9d39"
};
const hE = {
  labelPosition: "right",
  withErrorStyles: !0
}, Iy = qe((e, { size: t, radius: n, color: r, iconColor: o, variant: s, autoContrast: a }) => {
  const i = rc({
    color: r || e.primaryColor,
    theme: e
  }), c = i.isThemeColor && i.shade === void 0 ? `var(--mantine-color-${i.color}-outline)` : i.color;
  return { root: {
    "--radio-size": We(t, "radio-size"),
    "--radio-radius": n === void 0 ? void 0 : Gt(n),
    "--radio-color": s === "outline" ? c : Et(r, e),
    "--radio-icon-color": o ? Et(o, e) : Ka(a, e) ? Fs({
      color: r,
      theme: e,
      autoContrast: a
    }) : void 0,
    "--radio-icon-size": We(t, "radio-icon-size")
  } };
}), an = we((e) => {
  const t = ce("Radio", hE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, id: c, size: d, label: f, labelPosition: p, description: m, error: h, radius: v, color: w, variant: x, disabled: b, wrapperProps: S, icon: j = lg, rootRef: C, iconColor: E, onChange: I, mod: A, attributes: P, withErrorStyles: $, checked: T, ...B } = t, z = _e({
    name: "Radio",
    classes: Ty,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: P,
    vars: i,
    varsResolver: Iy
  }), _ = g.use(Vf), O = _?.size ?? d, q = t.size ? d : O, { styleProps: F, rest: M } = Bg(B), N = kn(c), R = [
    m ? `${N}-description` : void 0,
    h && typeof h != "boolean" ? `${N}-error` : void 0,
    M["aria-describedby"]
  ].filter(Boolean).join(" ") || void 0, D = _ ? _.value === M.value : void 0, H = {
    checked: D ?? T,
    name: M.name ?? _?.name,
    onChange: (L) => {
      _?.onChange(L), I?.(L);
    },
    disabled: _?.disabled ?? b
  };
  return /* @__PURE__ */ l.jsx(Of, {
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
    attributes: P,
    ...F,
    ...S,
    children: /* @__PURE__ */ l.jsxs(oe, {
      ...z("inner"),
      mod: { "label-position": p },
      children: [/* @__PURE__ */ l.jsx(oe, {
        ...z("radio", {
          focusable: !0,
          variant: x
        }),
        ...M,
        ...H,
        component: "input",
        mod: {
          error: !!h,
          "with-error-styles": $
        },
        id: N,
        type: "radio",
        "aria-describedby": R
      }), /* @__PURE__ */ l.jsx(j, {
        ...z("icon"),
        "aria-hidden": !0
      })]
    })
  });
});
an.classes = Ty;
an.varsResolver = Iy;
an.displayName = "@mantine/core/Radio";
an.Group = Hf;
an.Card = Cc;
an.Indicator = Ec;
function mE({ offset: e, position: t, defaultOpened: n }) {
  const [r, o] = g.useState(n), s = g.useRef(null), { x: a, y: i, elements: c, refs: d, update: f, placement: p } = cg({
    placement: t,
    middleware: [dg({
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
      const x = i0(d.floating.current);
      return x.forEach((b) => {
        b.addEventListener("scroll", f);
      }), () => {
        w.removeEventListener("mousemove", v), x.forEach((b) => {
          b.removeEventListener("scroll", f);
        });
      };
    }
  }, [
    c.reference,
    d.floating.current,
    f,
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
var Nc = {
  tooltip: "m_1b3c8819",
  arrow: "m_f898399f"
};
const gE = {
  refProp: "ref",
  withinPortal: !0,
  offset: 10,
  position: "right",
  zIndex: To("popover")
}, My = qe((e, { radius: t, color: n }) => ({ tooltip: {
  "--tooltip-radius": t === void 0 ? void 0 : Gt(t),
  "--tooltip-bg": n ? Et(n, e) : void 0,
  "--tooltip-color": n ? "var(--mantine-color-white)" : void 0
} })), Pc = we((e) => {
  const t = ce("TooltipFloating", gE, e), { children: n, refProp: r, withinPortal: o, style: s, className: a, classNames: i, styles: c, unstyled: d, radius: f, color: p, label: m, offset: h, position: v, multiline: w, zIndex: x, disabled: b, defaultOpened: S, variant: j, vars: C, portalProps: E, attributes: I, ref: A, ...P } = t, $ = Ao(), T = _e({
    name: "TooltipFloating",
    props: t,
    classes: Nc,
    className: a,
    style: s,
    classNames: i,
    styles: c,
    unstyled: d,
    attributes: I,
    rootSelector: "tooltip",
    vars: C,
    varsResolver: My
  }), { handleMouseMove: B, x: z, y: _, opened: O, boundaryRef: q, floating: F, setOpened: M } = mE({
    offset: h,
    position: v,
    defaultOpened: S
  }), N = Xl(n);
  if (!N) throw new Error("[@mantine/core] Tooltip.Floating component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const R = pt(q, Qu(N), A), D = N.props, H = (V) => {
    D.onMouseEnter?.(V), B(V), M(!0);
  }, L = (V) => {
    D.onMouseLeave?.(V), M(!1);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(il, {
    ...E,
    withinPortal: o,
    children: /* @__PURE__ */ l.jsx(oe, {
      ...P,
      ...T("tooltip", { style: {
        ...bl(s, $),
        zIndex: x,
        display: !b && O ? "block" : "none",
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
    [r]: R,
    onMouseEnter: H,
    onMouseLeave: L
  })] });
});
Pc.classes = Nc;
Pc.varsResolver = My;
Pc.displayName = "@mantine/core/TooltipFloating";
const Ay = g.createContext({ withinGroup: !1 }), vE = {
  openDelay: 0,
  closeDelay: 0
};
function qf(e) {
  const { openDelay: t, closeDelay: n, children: r } = ce("TooltipGroup", vE, e);
  return /* @__PURE__ */ l.jsx(Ay, {
    value: { withinGroup: !0 },
    children: /* @__PURE__ */ l.jsx(l0, {
      delay: {
        open: t,
        close: n
      },
      children: r
    })
  });
}
qf.displayName = "@mantine/core/TooltipGroup";
qf.extend = (e) => e;
function yE(e) {
  if (e === void 0) return {
    shift: !0,
    flip: !0
  };
  const t = { ...e };
  return e.shift === void 0 && (t.shift = !0), e.flip === void 0 && (t.flip = !0), t;
}
function bE(e) {
  const t = yE(e.middlewares), n = [g0(e.offset)];
  return t.shift && n.push(dg(typeof t.shift == "boolean" ? { padding: 8 } : {
    padding: 8,
    ...t.shift
  })), t.flip && n.push(typeof t.flip == "boolean" ? Wp() : Wp(t.flip)), n.push(v0({
    element: e.arrowRef,
    padding: e.arrowOffset
  })), t.inline ? n.push(typeof t.inline == "boolean" ? rd() : rd(t.inline)) : e.inline && n.push(rd()), n;
}
function wE(e) {
  const [t, n] = g.useState(e.defaultOpened), r = typeof e.opened == "boolean" ? e.opened : t, o = g.use(Ay).withinGroup, s = kn(), a = g.useCallback((E) => {
    n(E), E && x(s);
  }, [s]), { x: i, y: c, context: d, refs: f, placement: p, middlewareData: { arrow: { x: m, y: h } = {} } } = cg({
    strategy: e.strategy,
    placement: e.position,
    open: r,
    onOpenChange: a,
    middleware: bE(e),
    whileElementsMounted: y0
  }), { delay: v, currentId: w, setCurrentId: x } = c0(d, { id: s }), { getReferenceProps: b, getFloatingProps: S } = d0([
    u0(d, {
      enabled: e.events?.hover,
      delay: o ? v : {
        open: e.openDelay,
        close: e.closeDelay
      },
      mouseOnly: !e.events?.touch,
      handleClose: e.interactive ? f0() : null
    }),
    p0(d, {
      enabled: e.events?.focus,
      visibleOnly: !0
    }),
    h0(d, { role: "tooltip" }),
    m0(d, { enabled: typeof e.opened > "u" })
  ]), j = g.useRef(p);
  tc(() => {
    j.current !== p && (j.current = p, e.onPositionChange?.(p));
  }, [p]);
  const C = r && w && w !== s;
  return {
    x: i,
    y: c,
    arrowX: m,
    arrowY: h,
    reference: f.setReference,
    floating: f.setFloating,
    getFloatingProps: S,
    getReferenceProps: b,
    isGroupPhase: C,
    opened: r,
    placement: p
  };
}
const xE = {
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
  zIndex: To("popover"),
  middlewares: {
    flip: !0,
    shift: !0,
    inline: !1
  }
}, Ly = qe((e, { radius: t, color: n, variant: r, autoContrast: o }) => {
  const s = e.variantColorResolver({
    theme: e,
    color: n || e.primaryColor,
    autoContrast: o,
    variant: r || "filled"
  });
  return { tooltip: {
    "--tooltip-radius": t === void 0 ? void 0 : Gt(t),
    "--tooltip-bg": n ? s.background : void 0,
    "--tooltip-color": n ? s.color : void 0
  } };
}), $o = we((e) => {
  const t = ce("Tooltip", xE, e), { children: n, position: r, refProp: o, label: s, openDelay: a, closeDelay: i, onPositionChange: c, opened: d, defaultOpened: f, withinPortal: p, radius: m, color: h, classNames: v, styles: w, unstyled: x, style: b, className: S, withArrow: j, arrowSize: C, arrowOffset: E, arrowRadius: I, arrowPosition: A, offset: P, transitionProps: $, multiline: T, events: B, interactive: z, zIndex: _, disabled: O, onClick: q, onMouseEnter: F, onMouseLeave: M, inline: N, variant: R, keepMounted: D, vars: H, portalProps: L, mod: V, floatingStrategy: W, middlewares: Q, autoContrast: ee, attributes: ue, target: pe, ref: Le, ...se } = t, { dir: X } = Yl(), ae = g.useRef(null), he = wE({
    position: b0(X, r),
    closeDelay: i,
    openDelay: a,
    onPositionChange: c,
    opened: d,
    defaultOpened: f,
    events: B,
    interactive: z,
    arrowRef: ae,
    arrowOffset: E,
    offset: typeof P == "number" ? P + (j ? C / 2 : 0) : P,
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
    classes: Nc,
    className: S,
    style: b,
    classNames: v,
    styles: w,
    unstyled: x,
    attributes: ue,
    rootSelector: "tooltip",
    vars: H,
    varsResolver: Ly
  }), ne = Xl(n);
  if (!pe && !ne) throw new Error("[@mantine/core] Tooltip component children should be an element or a component that accepts ref, fragments, strings, numbers and other primitive values are not supported");
  const Y = Ce("tooltip"), K = z && !O && !!he.opened, J = A === "merge" && j ? w0({
    position: he.placement,
    dir: X
  }) : void 0;
  if (pe) {
    const ge = dh($, {
      duration: 100,
      transition: "fade"
    });
    return /* @__PURE__ */ l.jsx(l.Fragment, { children: /* @__PURE__ */ l.jsx(il, {
      ...L,
      withinPortal: p,
      children: /* @__PURE__ */ l.jsx(hl, {
        ...ge,
        keepMounted: D,
        mounted: !O && !!he.opened,
        duration: he.isGroupPhase ? 10 : ge.duration,
        children: (xe) => /* @__PURE__ */ l.jsxs(oe, {
          ...se,
          "data-fixed": W === "fixed" || void 0,
          variant: R,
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
          children: [s, /* @__PURE__ */ l.jsx(Up, {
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
  const fe = ne.props, Ie = pt(he.reference, Qu(ne), Le), Oe = dh($, {
    duration: 100,
    transition: "fade"
  });
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(il, {
    ...L,
    withinPortal: p,
    children: /* @__PURE__ */ l.jsx(hl, {
      ...Oe,
      keepMounted: D,
      mounted: !O && !!he.opened,
      duration: he.isGroupPhase ? 10 : Oe.duration,
      children: (ge) => /* @__PURE__ */ l.jsxs(oe, {
        ...se,
        "data-fixed": W === "fixed" || void 0,
        variant: R,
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
        children: [s, /* @__PURE__ */ l.jsx(Up, {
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
    className: jr(S, fe.className),
    [o]: Ie
  }))] });
});
$o.classes = Nc;
$o.varsResolver = Ly;
$o.displayName = "@mantine/core/Tooltip";
$o.Floating = Pc;
$o.Group = qf;
var $y = {
  root: "m_cf365364",
  indicator: "m_9e182ccd",
  label: "m_1738fcb2",
  input: "m_1714d588",
  control: "m_69686b9b",
  innerLabel: "m_78882f40"
};
const jE = { withItemsBorders: !0 }, Oy = qe((e, { radius: t, color: n, transitionDuration: r, size: o, transitionTimingFunction: s }) => ({ root: {
  "--sc-radius": t === void 0 ? void 0 : Gt(t),
  "--sc-color": n ? Et(n, e) : void 0,
  "--sc-shadow": n ? void 0 : "var(--mantine-shadow-xs)",
  "--sc-transition-duration": r === void 0 ? void 0 : `${r}ms`,
  "--sc-transition-timing-function": s,
  "--sc-padding": We(o, "sc-padding"),
  "--sc-font-size": ml(o)
} })), Zr = to((e) => {
  const t = ce("SegmentedControl", jE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, data: c, value: d, defaultValue: f, onChange: p, size: m, name: h, disabled: v, readOnly: w, fullWidth: x, orientation: b, radius: S, color: j, transitionDuration: C, transitionTimingFunction: E, variant: I, autoContrast: A, withItemsBorders: P, mod: $, attributes: T, ref: B, ...z } = t, _ = _e({
    name: "SegmentedControl",
    props: t,
    classes: $y,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    vars: i,
    varsResolver: Oy
  }), O = Ao(), q = c.map((se) => AS(se) ? {
    label: `${se}`,
    value: se
  } : se), F = PS(), [M, N] = g.useState(sh()), [R, D] = g.useState(null), [H, L] = g.useState({}), V = (se, X) => {
    se === null || H[X] === se || (H[X] = se, L({ ...H }));
  }, [W, Q] = $t({
    value: d,
    defaultValue: f,
    finalValue: Array.isArray(c) ? q.find((se) => !se.disabled)?.value ?? c[0]?.value ?? null : null,
    onChange: p
  }), ee = kn(h), ue = q.map((se) => `${se.value}`), pe = q.map((se) => /* @__PURE__ */ g.createElement(oe, {
    ..._("control"),
    mod: {
      active: W === se.value,
      orientation: b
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
  }), /* @__PURE__ */ g.createElement(oe, {
    component: "label",
    ..._("label"),
    mod: {
      active: W === se.value && !(v || se.disabled),
      disabled: v || se.disabled,
      "read-only": w
    },
    htmlFor: `${ee}-${se.value}`,
    ref: (X) => V(X, `${se.value}`),
    __vars: { "--sc-label-color": j !== void 0 ? Fs({
      color: j,
      theme: O,
      autoContrast: A
    }) : void 0 },
    key: `${se.value}-label`
  }, /* @__PURE__ */ l.jsx("span", {
    ..._("innerLabel"),
    children: se.label
  })))), Le = pt(B, D);
  return ih(() => {
    N(sh());
  }, [c.length]), ih(() => {
    L((se) => {
      const X = {};
      return ue.forEach((ae) => {
        ae in se && (X[ae] = se[ae]);
      }), Object.keys(X).length === Object.keys(se).length ? se : X;
    });
  }, [ue]), c.length === 0 ? null : /* @__PURE__ */ l.jsxs(oe, {
    ..._("root"),
    variant: I,
    size: m,
    ref: Le,
    mod: [{
      "full-width": x,
      orientation: b,
      initialized: F,
      "with-items-borders": P
    }, $],
    ...z,
    role: "radiogroup",
    "data-disabled": v,
    children: [typeof W < "u" && /* @__PURE__ */ l.jsx(cc, {
      target: H[`${W}`],
      parent: R,
      component: "span",
      transitionDuration: "var(--sc-transition-duration)",
      ..._("indicator")
    }, M), pe]
  });
});
Zr.classes = $y;
Zr.varsResolver = Oy;
Zr.displayName = "@mantine/core/SegmentedControl";
const SE = {
  size: "sm",
  withCheckIcon: !0,
  allowDeselect: !0,
  checkIconPosition: "left",
  openOnFocus: !0
}, us = to((e) => {
  const t = ce([
    "Input",
    "InputWrapper",
    "Select"
  ], SE, e), { classNames: n, styles: r, unstyled: o, vars: s, dropdownOpened: a, defaultDropdownOpened: i, onDropdownClose: c, onDropdownOpen: d, onFocus: f, onBlur: p, onClick: m, onChange: h, data: v, value: w, defaultValue: x, selectFirstOptionOnChange: b, selectFirstOptionOnDropdownOpen: S, onOptionSubmit: j, comboboxProps: C, readOnly: E, disabled: I, filter: A, limit: P, withScrollArea: $, maxDropdownHeight: T, floatingHeight: B, size: z, searchable: _, rightSection: O, checkIconPosition: q, withCheckIcon: F, withAlignedLabels: M, nothingFoundMessage: N, name: R, form: D, searchValue: H, defaultSearchValue: L, onSearchChange: V, allowDeselect: W, error: Q, rightSectionPointerEvents: ee, id: ue, clearable: pe, clearSectionMode: Le, clearButtonProps: se, hiddenInputProps: X, renderOption: ae, onClear: he, autoComplete: Ce, scrollAreaProps: ne, __defaultRightSection: Y, __clearSection: K, __clearable: J, chevronColor: fe, autoSelectOnBlur: Ie, openOnFocus: Oe, attributes: ge, ...xe } = t, Ke = g.useMemo(() => Iv(v), [v]), Ve = g.useRef({}), ie = g.useMemo(() => Mv(Ke), [Ke]), zt = kn(ue), [Pe, It, Un] = $t({
    value: w,
    defaultValue: x,
    finalValue: null,
    onChange: h
  }), Nt = Pe != null ? `${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`] : void 0, vn = kS(Nt), [Re, Ye, nn] = $t({
    value: H,
    defaultValue: L,
    finalValue: Nt ? Nt.label : "",
    onChange: V
  }), yt = Af({
    opened: a,
    defaultOpened: i,
    onDropdownOpen: () => {
      d?.(), S ? yt.selectFirstOption() : yt.updateSelectedOptionIndex("active", { scrollIntoView: !0 });
    },
    onDropdownClose: () => {
      c?.(), setTimeout(yt.resetSelectedOption, 0);
    }
  }), rn = (Xe) => {
    Ye(Xe), yt.resetSelectedOption();
  }, { resolvedClassNames: oo, resolvedStyles: so } = oc({
    props: t,
    styles: r,
    classNames: n
  });
  g.useEffect(() => {
    b && yt.selectFirstOption();
  }, [b, Re]), g.useEffect(() => {
    w === null && rn(""), w != null && Nt && (vn?.value !== Nt.value || vn?.label !== Nt.label) && rn(Nt.label);
  }, [w, Nt]), g.useEffect(() => {
    !Un && !nn && rn(Pe != null ? `${Pe}` in ie ? ie[`${Pe}`]?.label : Ve.current[`${Pe}`]?.label || "" : "");
  }, [ie, Pe]), g.useEffect(() => {
    Pe && `${Pe}` in ie && (Ve.current[`${Pe}`] = ie[`${Pe}`]);
  }, [ie, Pe]);
  const Vo = /* @__PURE__ */ l.jsx($e.ClearButton, {
    ...se,
    onClear: () => {
      It(null, null), rn(""), he?.();
    }
  }), Mr = pe && Pe != null && !I && !E;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsxs($e, {
    store: yt,
    __staticSelector: "Select",
    classNames: oo,
    styles: so,
    unstyled: o,
    readOnly: E,
    size: z,
    attributes: ge,
    floatingHeight: B,
    keepMounted: Ie,
    onOptionSubmit: (Xe) => {
      j?.(Xe);
      const bt = W && `${ie[Xe].value}` == `${Pe}` ? null : ie[Xe], Yt = bt ? bt.value : null;
      Yt !== Pe && It(Yt, bt), !Un && rn(Yt != null && bt?.label || ""), yt.closeDropdown();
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
          unstyled: o,
          color: fe
        }),
        __clearSection: Vo,
        __clearable: Mr,
        __clearSectionMode: Le,
        rightSection: O,
        rightSectionPointerEvents: ee || "none",
        ...xe,
        size: z,
        __staticSelector: "Select",
        disabled: I,
        readOnly: E || !_,
        value: Re,
        onChange: (Xe) => {
          if (iC(Xe)) {
            if (!E) {
              const bt = TC(ie, Xe.currentTarget.value);
              bt && `${bt.value}` != `${Pe}` && (It(bt.value, bt), !Un && rn(bt.label));
            }
            return;
          }
          rn(Xe.currentTarget.value), yt.openDropdown(), b && yt.selectFirstOption();
        },
        onFocus: (Xe) => {
          Oe && _ && yt.openDropdown(), f?.(Xe);
        },
        onBlur: (Xe) => {
          Ie && yt.clickSelectedOption(), yt.closeDropdown();
          const bt = Pe != null && (`${Pe}` in ie ? ie[`${Pe}`] : Ve.current[`${Pe}`]);
          rn(bt && bt.label || ""), p?.(Xe);
        },
        onClick: (Xe) => {
          _ ? yt.openDropdown() : yt.toggleDropdown(), m?.(Xe);
        },
        classNames: oo,
        styles: so,
        unstyled: o,
        pointer: !_,
        error: Q,
        attributes: ge
      })
    }), /* @__PURE__ */ l.jsx(aC, {
      data: Ke,
      hidden: E || I,
      filter: A,
      search: Re,
      limit: P,
      hiddenWhenEmpty: !N,
      withScrollArea: $,
      maxDropdownHeight: T,
      filterOptions: !!_ && Nt?.label !== Re,
      value: Pe,
      checkIconPosition: q,
      withCheckIcon: F,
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
    name: R,
    form: D,
    disabled: I,
    ...X
  })] });
});
us.classes = {
  ...mn.classes,
  ...$e.classes
};
us.displayName = "@mantine/core/Select";
function Dy(e) {
  if (e !== void 0)
    return typeof e == "number" ? tt(e) : e;
}
function kE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r, autoRows: o, selector: s }) {
  const a = Ao(), i = t === void 0 ? e : t, c = r !== void 0, d = gf({
    "--sg-spacing-x": cn(cs(e)),
    "--sg-spacing-y": cn(cs(i)),
    "--sg-auto-rows": o,
    ...c ? { "--sg-min-col-width": Dy(r) } : { "--sg-cols": cs(n)?.toString() }
  }), f = Fi(a.breakpoints).reduce((m, h) => (m[h] || (m[h] = {}), typeof e == "object" && e[h] !== void 0 && (m[h]["--sg-spacing-x"] = cn(e[h])), typeof i == "object" && i[h] !== void 0 && (m[h]["--sg-spacing-y"] = cn(i[h])), !c && typeof n == "object" && n[h] !== void 0 && (m[h]["--sg-cols"] = n[h]), m), {}), p = mS(Fi(f), a.breakpoints).filter((m) => Fi(f[m.value]).length > 0).map((m) => ({
    query: `(min-width: ${a.breakpoints[m.value]})`,
    styles: f[m.value]
  }));
  return /* @__PURE__ */ l.jsx(mf, {
    styles: d,
    media: p,
    selector: s
  });
}
function md(e) {
  return typeof e == "object" && e !== null ? Fi(e) : [];
}
function CE(e) {
  return e.sort((t, n) => pl(t) - pl(n));
}
function EE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r }) {
  return CE(Array.from(/* @__PURE__ */ new Set([
    ...md(e),
    ...md(t),
    ...r !== void 0 ? [] : md(n)
  ])));
}
function NE({ spacing: e, verticalSpacing: t, cols: n, minColWidth: r, autoRows: o, selector: s }) {
  const a = t === void 0 ? e : t, i = r !== void 0, c = gf({
    "--sg-spacing-x": cn(cs(e)),
    "--sg-spacing-y": cn(cs(a)),
    "--sg-auto-rows": o,
    ...i ? { "--sg-min-col-width": Dy(r) } : { "--sg-cols": cs(n)?.toString() }
  }), d = EE({
    spacing: e,
    verticalSpacing: t,
    cols: n,
    minColWidth: r
  }), f = d.reduce((m, h) => (m[h] || (m[h] = {}), typeof e == "object" && e[h] !== void 0 && (m[h]["--sg-spacing-x"] = cn(e[h])), typeof a == "object" && a[h] !== void 0 && (m[h]["--sg-spacing-y"] = cn(a[h])), !i && typeof n == "object" && n[h] !== void 0 && (m[h]["--sg-cols"] = n[h]), m), {}), p = d.map((m) => ({
    query: `simple-grid (min-width: ${m})`,
    styles: f[m]
  }));
  return /* @__PURE__ */ l.jsx(mf, {
    styles: c,
    container: p,
    selector: s
  });
}
var zy = {
  container: "m_925c2d2c",
  root: "m_2415a157"
};
const PE = {
  cols: 1,
  spacing: "md",
  type: "media"
}, gr = we((e) => {
  const t = ce("SimpleGrid", PE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, cols: c, verticalSpacing: d, spacing: f, type: p, minColWidth: m, autoFlow: h, autoRows: v, attributes: w, ...x } = t, b = _e({
    name: "SimpleGrid",
    classes: zy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: w,
    vars: i
  }), S = _g(), j = m !== void 0 ? h || "auto-fill" : void 0;
  return p === "container" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(NE, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx("div", {
    ...b("container"),
    children: /* @__PURE__ */ l.jsx(oe, {
      ...b("root", { className: S }),
      ...x,
      "data-auto-cols": j
    })
  })] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [/* @__PURE__ */ l.jsx(kE, {
    ...t,
    selector: `.${S}`
  }), /* @__PURE__ */ l.jsx(oe, {
    ...b("root", { className: S }),
    ...x,
    "data-auto-cols": j
  })] });
});
gr.classes = zy;
gr.displayName = "@mantine/core/SimpleGrid";
const [RE, TE] = Pr("Table component was not found in the tree");
var Qa = {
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
function IE(e, t) {
  if (!t) return;
  const n = {};
  return t.columnBorder && e.withColumnBorders && (n["data-with-column-border"] = !0), t.rowBorder && e.withRowBorders && (n["data-with-row-border"] = !0), t.striped && e.striped && (n["data-striped"] = e.striped), t.highlightOnHover && e.highlightOnHover && (n["data-hover"] = !0), t.captionSide && e.captionSide && (n["data-side"] = e.captionSide), t.stickyHeader && e.stickyHeader && (n["data-sticky"] = !0), n;
}
function Oo(e, t) {
  const n = `Table${e.charAt(0).toUpperCase()}${e.slice(1)}`, r = we((o) => {
    const s = ce(n, {}, o), { classNames: a, className: i, style: c, styles: d, ...f } = s, p = TE();
    return /* @__PURE__ */ l.jsx(oe, {
      component: e,
      ...IE(p, t),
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
  return r.displayName = `@mantine/core/${n}`, r.classes = Qa, r;
}
const tu = Oo("th", { columnBorder: !0 }), Fy = Oo("td", { columnBorder: !0 }), Wi = Oo("tr", {
  rowBorder: !0,
  striped: !0,
  highlightOnHover: !0
}), _y = Oo("thead", { stickyHeader: !0 }), By = Oo("tbody"), Vy = Oo("tfoot"), Hy = Oo("caption", { captionSide: !0 }), ME = { type: "scrollarea" }, qy = qe((e, { minWidth: t, maxHeight: n, type: r }) => ({ scrollContainer: {
  "--table-min-width": tt(t),
  "--table-max-height": tt(n),
  "--table-overflow": r === "native" ? "auto" : void 0
} })), Rc = we((e) => {
  const t = ce("TableScrollContainer", ME, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, children: c, minWidth: d, maxHeight: f, type: p, scrollAreaProps: m, attributes: h, ...v } = t, w = _e({
    name: "TableScrollContainer",
    classes: Qa,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: h,
    vars: i,
    varsResolver: qy,
    rootSelector: "scrollContainer"
  });
  return /* @__PURE__ */ l.jsx(oe, {
    component: p === "scrollarea" ? sr : "div",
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
Rc.classes = Qa;
Rc.varsResolver = qy;
Rc.displayName = "@mantine/core/TableScrollContainer";
function Wf({ data: e }) {
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    e.caption && /* @__PURE__ */ l.jsx(Hy, { children: e.caption }),
    e.head && /* @__PURE__ */ l.jsx(_y, { children: /* @__PURE__ */ l.jsx(Wi, { children: e.head.map((t, n) => /* @__PURE__ */ l.jsx(tu, { children: t }, n)) }) }),
    e.body && /* @__PURE__ */ l.jsx(By, { children: e.body.map((t, n) => /* @__PURE__ */ l.jsx(Wi, { children: t.map((r, o) => /* @__PURE__ */ l.jsx(Fy, { children: r }, o)) }, n)) }),
    e.foot && /* @__PURE__ */ l.jsx(Vy, { children: /* @__PURE__ */ l.jsx(Wi, { children: e.foot.map((t, n) => /* @__PURE__ */ l.jsx(tu, { children: t }, n)) }) })
  ] });
}
Wf.displayName = "@mantine/core/TableDataRenderer";
const AE = {
  withRowBorders: !0,
  verticalSpacing: 7
}, Wy = qe((e, { layout: t, captionSide: n, horizontalSpacing: r, verticalSpacing: o, borderColor: s, stripedColor: a, highlightOnHoverColor: i, striped: c, highlightOnHover: d, stickyHeaderOffset: f, stickyHeader: p }) => ({ table: {
  "--table-layout": t,
  "--table-caption-side": n,
  "--table-horizontal-spacing": cn(r),
  "--table-vertical-spacing": cn(o),
  "--table-border-color": s ? Et(s, e) : void 0,
  "--table-striped-color": c && a ? Et(a, e) : void 0,
  "--table-highlight-on-hover-color": d && i ? Et(i, e) : void 0,
  "--table-sticky-header-offset": p ? tt(f) : void 0
} })), At = we((e) => {
  const t = ce("Table", AE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, horizontalSpacing: c, verticalSpacing: d, captionSide: f, stripedColor: p, highlightOnHoverColor: m, striped: h, highlightOnHover: v, withColumnBorders: w, withRowBorders: x, withTableBorder: b, borderColor: S, layout: j, data: C, children: E, stickyHeader: I, stickyHeaderOffset: A, mod: P, tabularNums: $, attributes: T, ...B } = t, z = _e({
    name: "Table",
    props: t,
    className: r,
    style: o,
    classes: Qa,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: T,
    rootSelector: "table",
    vars: i,
    varsResolver: Wy,
    stable: !0
  }), _ = h === !0 ? "odd" : h || void 0, O = f || "bottom", q = g.useMemo(() => ({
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
  return /* @__PURE__ */ l.jsx(RE, {
    value: q,
    children: /* @__PURE__ */ l.jsx(oe, {
      component: "table",
      mod: [{
        withTableBorder: b,
        tabularNums: $
      }, P],
      ...z("table"),
      ...B,
      children: E || !!C && /* @__PURE__ */ l.jsx(Wf, { data: C })
    })
  });
});
At.classes = Qa;
At.varsResolver = Wy;
At.displayName = "@mantine/core/Table";
At.Td = Fy;
At.Th = tu;
At.Tr = Wi;
At.Thead = _y;
At.Tbody = By;
At.Tfoot = Vy;
At.Caption = Hy;
At.ScrollContainer = Rc;
At.DataRenderer = Wf;
const [LE, Uf] = Pr("Tabs component was not found in the tree");
var ei = {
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
const Kf = we((e) => {
  const t = ce("TabsList", null, e), { children: n, className: r, grow: o, justify: s, classNames: a, styles: i, style: c, mod: d, ...f } = t, p = Uf();
  return /* @__PURE__ */ l.jsx(oe, {
    ...p.getStyles("list", {
      className: r,
      style: c,
      classNames: a,
      styles: i,
      props: t,
      variant: p.variant
    }),
    role: "tablist",
    variant: p.variant,
    mod: [{
      grow: o,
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
Kf.classes = ei;
Kf.displayName = "@mantine/core/TabsList";
const Gf = we((e) => {
  const t = ce("TabsPanel", null, e), { children: n, className: r, value: o, classNames: s, styles: a, style: i, mod: c, keepMounted: d, ...f } = t, p = Fg(), m = Uf();
  g.useEffect(() => (m.setMountedPanel(o, !0), () => {
    m.setMountedPanel(o, !1);
  }), [o]);
  const h = m.value === o, v = m.keepMounted || d, w = m.keepMountedMode !== "display-none", x = v && w && p !== "test" ? /* @__PURE__ */ l.jsx(g.Activity, {
    mode: h ? "visible" : "hidden",
    children: n
  }) : v || h ? n : null;
  return /* @__PURE__ */ l.jsx(oe, {
    ...m.getStyles("panel", {
      className: r,
      classNames: s,
      styles: a,
      style: [i, h ? void 0 : { display: "none" }],
      props: t
    }),
    mod: [{ orientation: m.orientation }, c],
    role: "tabpanel",
    id: m.getPanelId(o),
    "aria-labelledby": m.getTabId(o),
    ...f,
    children: x
  });
});
Gf.classes = ei;
Gf.displayName = "@mantine/core/TabsPanel";
const Yf = we((e) => {
  const t = ce("TabsTab", null, e), { className: n, children: r, rightSection: o, leftSection: s, value: a, onClick: i, onKeyDown: c, disabled: d, color: f, style: p, classNames: m, styles: h, vars: v, mod: w, tabIndex: x, ...b } = t, S = Ao(), { dir: j } = Yl(), C = Uf(), E = a === C.value, I = (P) => {
    C.onChange(C.allowTabDeactivation && a === C.value ? null : a), i?.(P);
  }, A = {
    classNames: m,
    styles: h,
    props: t
  };
  return /* @__PURE__ */ l.jsxs(er, {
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
    onClick: I,
    __vars: { "--tabs-color": f ? Et(f, S) : void 0 },
    onKeyDown: rg({
      siblingSelector: '[role="tab"]',
      parentSelector: '[role="tablist"]',
      activateOnFocus: C.activateTabWithKeyboard,
      loop: C.loop,
      orientation: C.orientation || "horizontal",
      dir: j,
      onKeyDown: c
    }),
    ...b,
    children: [
      s && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabSection", A),
        "data-position": "left",
        children: s
      }),
      r && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabLabel", A),
        children: r
      }),
      o && /* @__PURE__ */ l.jsx("span", {
        ...C.getStyles("tabSection", A),
        "data-position": "right",
        children: o
      })
    ]
  });
});
Yf.classes = ei;
Yf.displayName = "@mantine/core/TabsTab";
const Lh = "Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value", $E = {
  keepMounted: !0,
  keepMountedMode: "activity",
  orientation: "horizontal",
  loop: !0,
  activateTabWithKeyboard: !0,
  variant: "default",
  placement: "left"
}, Uy = qe((e, { radius: t, color: n, autoContrast: r }) => ({ root: {
  "--tabs-radius": Gt(t),
  "--tabs-color": Et(n, e),
  "--tabs-text-color": Ka(r, e) ? Fs({
    color: n,
    theme: e,
    autoContrast: r
  }) : void 0
} })), Mt = we((e) => {
  const t = ce("Tabs", $E, e), { defaultValue: n, value: r, onChange: o, orientation: s, children: a, loop: i, id: c, activateTabWithKeyboard: d, allowTabDeactivation: f, variant: p, color: m, radius: h, inverted: v, placement: w, keepMounted: x, keepMountedMode: b, classNames: S, styles: j, unstyled: C, className: E, style: I, vars: A, autoContrast: P, mod: $, attributes: T, ...B } = t, z = kn(c), _ = g.useRef(/* @__PURE__ */ new Set()), O = bS(), q = g.useCallback((R, D) => {
    const H = _.current;
    D && !H.has(R) ? (H.add(R), O()) : !D && H.has(R) && (H.delete(R), O());
  }, []), [F, M] = $t({
    value: r,
    defaultValue: n,
    finalValue: null,
    onChange: o
  }), N = _e({
    name: "Tabs",
    props: t,
    classes: ei,
    className: E,
    style: I,
    classNames: S,
    styles: j,
    unstyled: C,
    attributes: T,
    vars: A,
    varsResolver: Uy
  });
  return /* @__PURE__ */ l.jsx(LE, {
    value: {
      placement: w,
      value: F,
      orientation: s,
      id: z,
      loop: i,
      activateTabWithKeyboard: d,
      getTabId: vl(`${z}-tab`, Lh),
      getPanelId: vl(`${z}-panel`, Lh),
      onChange: M,
      allowTabDeactivation: f,
      variant: p,
      color: m,
      radius: h,
      inverted: v,
      keepMounted: x,
      keepMountedMode: b,
      unstyled: C,
      getStyles: N,
      mountedPanels: _,
      setMountedPanel: q
    },
    children: /* @__PURE__ */ l.jsx(oe, {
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
Mt.classes = ei;
Mt.varsResolver = Uy;
Mt.displayName = "@mantine/core/Tabs";
Mt.Tab = Yf;
Mt.Panel = Gf;
Mt.List = Kf;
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
function ja(e, t) {
  for (const n of t) {
    if (n.value === e) return n;
    if (Array.isArray(n.children)) {
      const r = ja(e, n.children);
      if (r) return r;
    }
  }
  return null;
}
function wl(e, t, n = []) {
  const r = ja(e, t);
  return r ? !Array.isArray(r.children) || r.children.length === 0 ? [r.value] : (r.children.forEach((o) => {
    Array.isArray(o.children) && o.children.length > 0 ? wl(o.value, t, n) : n.push(o.value);
  }), n) : n;
}
function Ky(e) {
  return e.reduce((t, n) => (Array.isArray(n.children) && n.children.length > 0 ? t.push(...Ky(n.children)) : t.push(n.value), t), []);
}
function Tc(e, t, n = []) {
  const r = [];
  for (const o of e) if (Array.isArray(o.children) && o.children.length > 0) {
    const s = Tc(o.children, t, n);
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
function OE(e, t, n) {
  return n.length === 0 ? !1 : n.includes(e) ? !0 : Tc(t, n).result.some((r) => r.value === e && r.checked);
}
const DE = Kg(OE);
function zE(e, t, n) {
  return n.length === 0 ? !1 : Tc(t, n).result.some((r) => r.value === e && r.indeterminate);
}
const FE = Kg(zE);
function Gy(e, t, n, r = {}) {
  return t.forEach((o) => {
    r[o.value] = o.value in e ? e[o.value] : o.value === n, Array.isArray(o.children) && Gy(e, o.children, n, r);
  }), r;
}
function _E(e, t, n) {
  if (n) return e;
  const r = [];
  return e.forEach((o) => r.push(...wl(o, t))), Array.from(new Set(r));
}
function Yy(e) {
  const t = [];
  for (const n of e)
    t.push(n.value), Array.isArray(n.children) && n.children.length > 0 && t.push(...Yy(n.children));
  return t;
}
function Xy({ initialSelectedState: e = [], expandedState: t, initialCheckedState: n = [], checkedState: r, initialExpandedState: o = {}, selectedState: s, multiple: a = !1, onNodeCollapse: i, onNodeExpand: c, onCheckedStateChange: d, onSelectedStateChange: f, onExpandedStateChange: p, onLoadChildren: m, checkStrictly: h = !1 } = {}) {
  const [v, w] = g.useState([]), [x, b] = $t({
    value: t,
    defaultValue: o,
    finalValue: {},
    onChange: p
  }), [S, j] = $t({
    value: s,
    defaultValue: e,
    finalValue: [],
    onChange: f
  }), [C, E] = $t({
    value: r,
    defaultValue: n,
    finalValue: [],
    onChange: d
  }), [I, A] = g.useState(null), P = g.useRef(/* @__PURE__ */ new Set()), $ = g.useRef(/* @__PURE__ */ new Set()), [T, B] = g.useState([]), [z, _] = g.useState({}), O = g.useCallback((Y) => {
    b(Gy(x, Y, S)), E(_E(C, Y, h)), w(Y);
  }, [
    S,
    C,
    x,
    h
  ]), q = g.useCallback(async (Y) => {
    if (m && !(P.current.has(Y) || $.current.has(Y))) {
      P.current.add(Y), B(Array.from(P.current)), _((K) => {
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
        P.current.delete(Y), B(Array.from(P.current));
      }
    }
  }, [m]), F = g.useCallback((Y) => {
    if (!m) return;
    const K = ja(Y, v);
    K && K.hasChildren && !Array.isArray(K.children) && q(Y);
  }, [
    m,
    v,
    q
  ]), M = g.useCallback((Y) => {
    const K = {
      ...x,
      [Y]: !x[Y]
    };
    K[Y] ? c?.(Y) : i?.(Y), K[Y] && F(Y), b(K);
  }, [
    i,
    c,
    x,
    F
  ]), N = g.useCallback((Y) => {
    x[Y] !== !1 && i?.(Y), b({
      ...x,
      [Y]: !1
    });
  }, [i, x]), R = g.useCallback((Y) => {
    x[Y] !== !0 && c?.(Y), F(Y), b({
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
    }), b(Y);
  }, [x, F]), H = g.useCallback(() => {
    const Y = { ...x };
    Object.keys(Y).forEach((K) => {
      Y[K] = !1;
    }), b(Y);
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
    if (h)
      C.includes(Y) || E([...C, Y]);
    else {
      const K = wl(Y, v);
      E(Array.from(/* @__PURE__ */ new Set([...C, ...K])));
    }
  }, [
    v,
    C,
    h
  ]), ue = g.useCallback((Y) => {
    if (h) E(C.filter((K) => K !== Y));
    else {
      const K = wl(Y, v);
      E(C.filter((J) => !K.includes(J)));
    }
  }, [
    v,
    C,
    h
  ]), pe = g.useCallback(() => {
    E(h ? Yy(v) : Ky(v));
  }, [v, h]), Le = g.useCallback(() => {
    E([]);
  }, []), se = g.useCallback(() => h ? C.map((Y) => {
    const K = ja(Y, v);
    return {
      checked: !0,
      indeterminate: !1,
      value: Y,
      hasChildren: K ? Array.isArray(K.children) && K.children.length > 0 || !!K.hasChildren : !1
    };
  }) : Tc(v, C).result, [
    h,
    C,
    v
  ]), X = g.useCallback((Y) => h ? C.includes(Y) : DE(Y, v, C), [
    h,
    C,
    v
  ]), ae = g.useCallback((Y) => h ? !1 : FE(Y, v, C), [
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
    anchorNode: I,
    initialize: O,
    toggleExpanded: M,
    collapse: N,
    expand: R,
    expandAllNodes: D,
    collapseAllNodes: H,
    setExpandedState: b,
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
    I,
    O,
    M,
    N,
    R,
    D,
    H,
    b,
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
function BE(e, t, n) {
  const r = ja(t, e);
  if (!r || !r.children) return !1;
  function o(s) {
    for (const a of s)
      if (a.value === n || a.children && o(a.children)) return !0;
    return !1;
  }
  return o(r.children);
}
function VE(e, t, n, r) {
  const o = t.getBoundingClientRect(), s = e.clientY - o.top, a = o.height;
  return n ? r ? s < a * 0.5 ? "before" : "inside" : s < a * 0.25 ? "before" : s > a * 0.75 ? "after" : "inside" : s < a * 0.5 ? "before" : "after";
}
const HE = {
  elementProps: {},
  dragHandleProps: void 0
};
function qE({ nodeValue: e, hasChildren: t, isExpanded: n, data: r, onDragDrop: o, dragStateRef: s, allowDrop: a, withDragHandle: i }) {
  const [c, d] = g.useState(!1);
  return g.useEffect(() => {
    if (!i || !c) return;
    const w = () => d(!1);
    return window.addEventListener("mouseup", w), () => window.removeEventListener("mouseup", w);
  }, [i, c]), o ? {
    elementProps: {
      draggable: i ? c : !0,
      onDragStart: (w) => {
        if (i && !c) return;
        w.stopPropagation(), w.dataTransfer.effectAllowed = "move", w.dataTransfer.setData("text/plain", e), s.current.draggedValue = e;
        const x = w.currentTarget, b = x.closest("[role=treeitem]");
        b && b.setAttribute("data-dragging", "true"), requestAnimationFrame(() => {
          x.setAttribute("data-dragging", "true");
        });
      },
      onDragOver: (w) => {
        const x = s.current.draggedValue;
        if (!x || x === e || BE(r, x, e)) return;
        const b = w.currentTarget, S = VE(w, b, t, n);
        if (a && !a({
          draggedNode: x,
          targetNode: e,
          position: S
        })) {
          const C = s.current.currentDropTarget;
          C && C !== b && C.removeAttribute("data-drag-over"), b.removeAttribute("data-drag-over"), s.current.currentDropTarget = null;
          return;
        }
        w.preventDefault(), w.stopPropagation(), w.dataTransfer.dropEffect = "move";
        const j = s.current.currentDropTarget;
        j && j !== b && j.removeAttribute("data-drag-over"), b.setAttribute("data-drag-over", S), s.current.currentDropTarget = b;
      },
      onDragLeave: (w) => {
        const x = w.currentTarget, b = w.relatedTarget;
        b && x.contains(b) || (x.removeAttribute("data-drag-over"), s.current.currentDropTarget === x && (s.current.currentDropTarget = null));
      },
      onDrop: (w) => {
        w.preventDefault(), w.stopPropagation();
        const x = w.currentTarget, b = x.getAttribute("data-drag-over");
        x.removeAttribute("data-drag-over");
        const S = s.current.draggedValue;
        if (S && b && S !== e) {
          const j = {
            draggedNode: S,
            targetNode: e,
            position: b
          };
          (!a || a(j)) && o(j);
        }
        s.current.draggedValue = null, s.current.currentDropTarget = null;
      },
      onDragEnd: (w) => {
        const x = w.currentTarget;
        x.removeAttribute("data-dragging");
        const b = x.closest("[role=treeitem]");
        b && b.removeAttribute("data-dragging");
        const S = s.current.currentDropTarget;
        S && S.removeAttribute("data-drag-over"), s.current.draggedValue = null, s.current.currentDropTarget = null, i && d(!1);
      }
    },
    dragHandleProps: i ? { onMouseDown: () => d(!0) } : void 0
  } : HE;
}
function $h(e, t, n) {
  if (!e || !t) return [];
  const r = n.indexOf(e), o = n.indexOf(t), s = Math.min(r, o), a = Math.max(r, o);
  return n.slice(s, a + 1);
}
function WE(e, t) {
  for (let n = e; n && n !== t; ) {
    if (n.style.display === "none") return !1;
    n = n.parentElement;
  }
  return !0;
}
function Xf({ node: e, getStyles: t, rootIndex: n, controller: r, expandOnClick: o, selectOnClick: s, isSubtree: a, level: i = 1, renderNode: c, flatValues: d, allowRangeSelection: f, expandOnSpace: p, checkOnSpace: m, keepMounted: h, onDragDrop: v, allowDrop: w, withDragHandle: x, dragStateRef: b, data: S }) {
  const j = g.useRef(null), C = Array.isArray(e.children) && e.children.length > 0, E = !!e.hasChildren && !C, I = C || E, A = r.isNodeLoading(e.value), P = r.getNodeLoadError(e.value), $ = r.expandedState[e.value] || !1, T = (e.children || []).map((N) => /* @__PURE__ */ l.jsx(Xf, {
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
    allowRangeSelection: f,
    expandOnSpace: p,
    checkOnSpace: m,
    keepMounted: h,
    onDragDrop: v,
    allowDrop: w,
    withDragHandle: x,
    dragStateRef: b,
    data: S
  }, N.value)), { elementProps: B, dragHandleProps: z } = qE({
    nodeValue: e.value,
    hasChildren: I,
    isExpanded: $,
    data: S,
    onDragDrop: v,
    dragStateRef: b,
    allowDrop: w,
    withDragHandle: x
  }), _ = (N) => {
    if (N.nativeEvent.code === "ArrowRight")
      if (N.stopPropagation(), N.preventDefault(), $) {
        const R = N.currentTarget.querySelector("[role=treeitem]");
        R?.setAttribute("data-focus-ring", "true"), R?.focus();
      } else r.expand(e.value);
    if (N.nativeEvent.code === "ArrowLeft") {
      if (N.stopPropagation(), N.preventDefault(), $ && I) r.collapse(e.value);
      else if (a) {
        const R = Kp(N.currentTarget, "[role=treeitem]");
        R?.setAttribute("data-focus-ring", "true"), R?.focus();
      }
    }
    if (N.nativeEvent.code === "ArrowDown" || N.nativeEvent.code === "ArrowUp") {
      const R = Kp(N.currentTarget, "[data-tree-root]");
      if (!R) return;
      N.stopPropagation(), N.preventDefault();
      const D = Array.from(R.querySelectorAll("[role=treeitem]")).filter((W) => WE(W, R)), H = D.indexOf(N.currentTarget);
      if (H === -1) return;
      const L = N.nativeEvent.code === "ArrowDown" ? H + 1 : H - 1, V = D[L];
      if (V?.setAttribute("data-focus-ring", "true"), V?.focus(), N.shiftKey) {
        const W = D[L];
        W && r.setSelectedState($h(r.anchorNode, W.dataset.value, d));
      }
    }
    N.nativeEvent.code === "Space" && (p && (N.stopPropagation(), N.preventDefault(), r.toggleExpanded(e.value)), m && (N.stopPropagation(), N.preventDefault(), r.isNodeChecked(e.value) ? r.uncheckNode(e.value) : r.checkNode(e.value)));
  }, O = (N) => {
    N.stopPropagation(), f && N.shiftKey && r.anchorNode ? (r.setSelectedState($h(r.anchorNode, e.value, d)), j.current?.focus()) : (o && r.toggleExpanded(e.value), s && r.select(e.value), j.current?.focus());
  }, q = r.selectedState.includes(e.value), F = {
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
        tree: r,
        expanded: $,
        hasChildren: I,
        isLoading: A,
        loadError: P,
        elementProps: F,
        dragHandleProps: z
      }) : /* @__PURE__ */ l.jsx("div", {
        ...F,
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
            children: /* @__PURE__ */ l.jsx(Vg, {
              size: 16,
              style: { marginInlineStart: 4 }
            })
          })
        })
      }),
      h && T.length > 0 ? /* @__PURE__ */ l.jsx(g.Activity, {
        mode: $ ? "visible" : "hidden",
        children: /* @__PURE__ */ l.jsx(oe, {
          component: "ul",
          role: "group",
          ...t("subtree"),
          "data-level": i,
          children: T
        })
      }) : $ && T.length > 0 && /* @__PURE__ */ l.jsx(oe, {
        component: "ul",
        role: "group",
        ...t("subtree"),
        "data-level": i,
        children: T
      })
    ]
  });
}
Xf.displayName = "@mantine/core/TreeNode";
var Jy = {
  root: "m_f698e191",
  subtree: "m_75f3ecf",
  node: "m_f6970eb1",
  label: "m_dc283425",
  flatLine: "m_c03b303c",
  flatLineClosing: "m_bf7448d9"
};
function Zy(e) {
  return e.reduce((t, n) => (t.push(n.value), n.children && t.push(...Zy(n.children)), t), []);
}
const UE = {
  expandOnClick: !0,
  allowRangeSelection: !0,
  expandOnSpace: !0
}, Qy = qe((e, { levelOffset: t }) => ({ root: { "--level-offset": cn(t) } })), Ic = we((e) => {
  const t = ce("Tree", UE, e), { classNames: n, className: r, style: o, styles: s, unstyled: a, vars: i, data: c, expandOnClick: d, tree: f, renderNode: p, selectOnClick: m, clearSelectionOnOutsideClick: h, allowRangeSelection: v, expandOnSpace: w, levelOffset: x, checkOnSpace: b, keepMounted: S, onDragDrop: j, allowDrop: C, withDragHandle: E, withLines: I, attributes: A, ref: P, ...$ } = t, T = Xy(), B = f || T, z = g.useRef({
    draggedValue: null,
    currentDropTarget: null
  }), _ = _e({
    name: "Tree",
    classes: Jy,
    props: t,
    className: r,
    style: o,
    classNames: n,
    styles: s,
    unstyled: a,
    attributes: A,
    vars: i,
    varsResolver: Qy
  }), O = x0(() => h && B.clearSelected()), q = pt(P, O), F = g.useMemo(() => Zy(c), [c]);
  g.useEffect(() => {
    B.initialize(c);
  }, [c]);
  const M = c.map((N, R) => /* @__PURE__ */ l.jsx(Xf, {
    node: N,
    getStyles: _,
    rootIndex: R,
    expandOnClick: d,
    selectOnClick: m,
    controller: B,
    renderNode: p,
    flatValues: F,
    allowRangeSelection: v,
    expandOnSpace: w,
    checkOnSpace: b,
    keepMounted: S,
    onDragDrop: j,
    allowDrop: C,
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
    "data-with-lines": I || void 0,
    children: M
  });
});
Ic.displayName = "@mantine/core/Tree";
Ic.classes = Jy;
Ic.varsResolver = Qy;
function KE(e) {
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
function eb(e, t) {
  const { created: n = [], changed: r = [], removed: o = [] } = e ?? {}, s = (c) => t ? t.has(c) : !o.includes(c), a = n.find(s) ?? r.find(s), i = a ?? o[0] ?? n[0] ?? r[0];
  return { layerId: i, layerName: i && t?.get(i), canFocus: !!a };
}
function tb(e, t, n) {
  const { project: r, documentId: o, transaction: s, version: a, actor: i, source: c, recordedAt: d, operation: f } = e, p = KE(f);
  return {
    project: r,
    documentId: o,
    transaction: s,
    version: a,
    actor: i,
    source: c,
    recordedAt: d,
    operation: f,
    kind: p,
    ...eb(e, n),
    canUndo: t && i.kind === "agent" && (p === "applied" || p === "batchApplied")
  };
}
function GE(e, t) {
  return [t, ...e.filter(
    (n) => n.transaction !== t.transaction || n.documentId !== t.documentId || n.project !== t.project
  ).slice(0, 49)];
}
function YE(e, t, n) {
  const r = e.slice().reverse();
  if (t === n) return r;
  const o = [];
  for (const s of n) {
    if (t.includes(s) || r.some((a) => a.project === s.project && a.documentId === s.documentId && a.transaction === s.transaction)) break;
    o.push(s);
  }
  return o.concat(r).slice(0, 50);
}
function XE(e, t, n) {
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  return e.map((a) => {
    const i = tb(a, !r.has(a.project), n?.(a));
    i.projectName = t.get(a.project), r.add(a.project);
    const c = o.get(a.project) ?? /* @__PURE__ */ new Set();
    if (i.layerId && c.has(i.layerId) && (i.canFocus = !1), (a.operation === "undo" || a.operation === "redo") && s.add(a.project), !s.has(a.project)) for (const d of a.removed) c.add(d);
    return o.set(a.project, c), i;
  });
}
function JE(e, t, n, r, o) {
  const s = e.filter((d) => d.project === t && d.documentId === n), a = new Map(s.map((d) => [d.transaction, d])), i = r?.sequence ?? 0, c = s.filter((d) => d.sequence > i).map((d, f) => tb(d, f === 0, o));
  if (r)
    for (let d = r.entries.length - 1; d >= 0 && c.length < 50; d--) {
      const f = r.entries[d], { transaction: p, position: m, actor: h, kind: v, recordedAt: w, operation: x, outcome: b } = f, S = a.get(p), j = c.length === 0;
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
        ...eb(b ?? S, o),
        canUndo: j && r.sequence === void 0 ? void 0 : j && h.kind === "agent" && (v === "applied" || v === "batchApplied")
      });
    }
  return c;
}
function ZE(e) {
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
    const f = t;
    f.onopen = () => {
      f === t && (window.clearTimeout(o), o = window.setTimeout(i, 3e3));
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
    a = !0, window.clearTimeout(n), window.clearTimeout(o), window.clearInterval(r), t?.close(), t = null;
  };
}
function Oh(e) {
  return !e.includes("'") && !/[\r\n]/.test(e) ? `'${e}'` : JSON.stringify(e);
}
function nb(e) {
  const t = ["mcp", "--workspace", e.workspace], n = JSON.stringify(
    { mcpServers: { assemblash: { command: e.executable, args: t } } },
    null,
    2
  ), r = [
    "[mcp_servers.assemblash]",
    `command = ${Oh(e.executable)}`,
    `args = [${t.map(Oh).join(", ")}]`
  ].join(`
`);
  return [
    { id: "json", title: u("agents.jsonTitle"), hint: u("agents.jsonHint"), text: n },
    { id: "codex", title: u("agents.codexTitle"), hint: u("agents.codexHint"), text: r },
    { id: "url", title: u("agents.urlTitle"), hint: u("agents.urlHint"), text: e.mcpUrl }
  ];
}
async function rb(e) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(e);
    return;
  }
  const t = document.createElement("textarea");
  t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.append(t), t.select();
  const n = document.execCommand("copy");
  if (t.remove(), !n) throw new Error(u("agents.copyRefused"));
}
function QE({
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
  const i = n === null ? [] : nb(n);
  return /* @__PURE__ */ l.jsxs(
    ht,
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
        /* @__PURE__ */ l.jsx(zn, { align: "center", justify: "between", gap: "3", mb: "md", children: /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsx(G, { component: "p", size: "xs", fw: 600, mb: 4, style: { letterSpacing: "0.08em" }, children: u("agents.protocol") }),
          /* @__PURE__ */ l.jsx(ah, { order: 2, size: "h2", m: 0, children: u("agents.dialogTitle") })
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
          /* @__PURE__ */ l.jsxs(zn, { align: "center", justify: "between", gap: "md", my: "sm", children: [
            /* @__PURE__ */ l.jsx(ah, { order: 3, size: "h4", m: 0, children: c.title }),
            /* @__PURE__ */ l.jsxs(
              te,
              {
                size: "xs",
                variant: "light",
                className: "agent-copy",
                onClick: () => {
                  rb(c.text).then(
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
        /* @__PURE__ */ l.jsx(zn, { justify: "flex-end", gap: "md", mt: "lg", children: /* @__PURE__ */ l.jsx(te, { id: "agents-done", onClick: () => s(!1), children: u("common.done") }) })
      ]
    }
  );
}
function e1(e) {
  const t = document.createElement("div");
  t.dataset.island = "agents", document.body.append(t);
  const n = { current: null };
  Be("agents", t, /* @__PURE__ */ l.jsx(QE, { host: e, controller: n }));
  async function r() {
    try {
      const s = await ll();
      n.current?.(s);
    } catch (s) {
      const a = s instanceof ke ? s.message : String(s);
      e.say(u("agents.openError", { error: a }), "error");
      return;
    }
  }
  async function o() {
    try {
      const a = nb(await ll()).find((i) => i.id === "json");
      await rb(a.text), e.say(u("agents.copied", { title: u("home.mcpConfig") }));
    } catch (s) {
      e.say(u("agents.copyError", { error: String(s) }), "error");
    }
  }
  return { open: r, copyConfig: o };
}
const ob = [
  { id: "png", label: "PNG", detail: "export.pngDetail", icon: "ph-image" },
  { id: "svg", label: "SVG", detail: "export.svgDetail", icon: "ph-file-svg" },
  { id: "pdf", label: "PDF", detail: "export.pdfDetail", icon: "ph-file-pdf" },
  { id: "jpeg", label: "JPEG", detail: "export.jpegDetail", icon: "ph-file-jpg" },
  { id: "webp", label: "WebP", detail: "export.webpDetail", icon: "ph-file-image" }
];
function sb(e) {
  return e === "jpeg" ? "jpg" : e;
}
const Dh = "original", ji = 90, Ui = "raster", Ki = "canvas", zh = 25.4 / 72, Si = 0.1, t1 = [
  { id: "raster", label: "export.pdfModeRaster", detail: "export.pdfModeRasterDetail", icon: "ph-image" },
  { id: "vector", label: "export.pdfModeVector", detail: "export.pdfModeVectorDetail", icon: "ph-bezier-curve" }
], n1 = [
  { id: "canvas", label: "export.pageSizeCanvas", icon: "ph-frame-corners" },
  { id: "a4", label: "export.pageSizeA4", icon: "ph-file" },
  { id: "a3", label: "export.pageSizeA3", icon: "ph-files" },
  { id: "letter", label: "export.pageSizeLetter", icon: "ph-file-text" }
], r1 = {
  a4: [210, 297],
  a3: [297, 420],
  letter: [215.9, 279.4]
};
function gd(e, t) {
  const n = e.canvas.width, r = e.canvas.height, o = n > r;
  if (t === "canvas") {
    const w = n * zh, x = r * zh;
    return {
      pageSize: t,
      pageWidthMm: w,
      pageHeightMm: x,
      artworkWidthMm: w,
      artworkHeightMm: x,
      padXMm: 0,
      padYMm: 0,
      hasPadding: !1,
      landscape: o
    };
  }
  const [s, a] = r1[t], i = o ? a : s, c = o ? s : a;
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
  const d = Math.min(i / n, c / r), f = n * d, p = r * d, m = Math.max(0, (i - f) / 2), h = Math.max(0, (c - p) / 2), v = m >= Si || h >= Si;
  return {
    pageSize: t,
    pageWidthMm: i,
    pageHeightMm: c,
    artworkWidthMm: f,
    artworkHeightMm: p,
    padXMm: v && m >= Si ? m : 0,
    padYMm: v && h >= Si ? h : 0,
    hasPadding: v,
    landscape: o
  };
}
function o1(e) {
  return Math.round(e * 10) / 10;
}
const s1 = /^page\s+(\d+)(?:,\s*layer\s+([^:]+))?:\s*rasterized effect\s*\((.+)\)$/;
function a1(e) {
  if (!e || e.length === 0) return [];
  const t = [];
  for (const n of e) {
    if (n.code !== "pdfVectorFallback") continue;
    const r = s1.exec(n.message.trim()), o = r ? Number(r[1]) : null, s = r?.[2]?.trim() || null, a = n.layerId ?? s, i = r?.[3]?.trim() || null, c = n.project ?? null;
    t.push({ page: o, layerId: a, project: c, reason: i, message: n.message });
  }
  return t;
}
function Fh(e) {
  const t = e.canvas.bleed;
  return t ? [t.top, t.right, t.bottom, t.left].some((n) => typeof n == "number" && n > 0) : !1;
}
function i1(e, t) {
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
        pdfMode: e.pdfMode ?? Ui,
        pageSize: e.pageSize ?? Ki
      };
      return e.pageSet && (n.pages = e.pageSet), n;
    }
  }
}
function l1(e, t, n, r, o = !1, s = null) {
  if (e === "svg" && !o)
    return {
      url: j0(t, Te(n), s),
      filename: `${r}.svg`
    };
  const a = sb(e);
  return { url: cl(t, r, a), filename: `${r}.${a}` };
}
const vd = [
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
], c1 = 60;
function _h(e) {
  return !e || e.pages.length === 0 ? null : {
    named: S0(e),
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
function d1(e, t) {
  return e.length === t.length && e.every((n, r) => n.id === t[r].id);
}
function u1(e, t) {
  const n = (a, i) => ({ ok: !1, problem: { kind: a, value: i } });
  if (e.trim() === "") return n("empty", "");
  const r = [];
  for (const a of e.split(",")) {
    const i = a.indexOf("-"), c = i < 0 ? [a, a] : [a.slice(0, i), a.slice(i + 1)], [d, f] = c.map((p) => /^[0-9]+$/.test(p.trim()) ? Number(p.trim()) : 0);
    if (d < 1 || f < 1) return n("notANumber", a.trim());
    if (d > f) return n("reversed", a.trim());
    r.push([d, f]);
  }
  const o = r.find(([, a]) => a > t);
  if (o) return n("outOfRange", String(o[1]));
  const s = /* @__PURE__ */ new Set();
  for (const [a, i] of r)
    for (let c = a; c <= i; c += 1) s.add(c);
  return { ok: !0, numbers: [...s].sort((a, i) => a - i) };
}
function ki(e) {
  const t = [...new Set(e)].sort((r, o) => r - o), n = [];
  for (let r = 0; r < t.length; r += 1) {
    const o = t[r];
    for (; t[r + 1] === t[r] + 1; ) r += 1;
    const s = t[r];
    n.push(o === s ? `${o}` : `${o}-${s}`);
  }
  return n.join(",");
}
function Bh(e, t) {
  return e.filter((n) => t.has(n.id)).map((n) => n.number);
}
function f1(e, t, n) {
  return e === "auto" ? t ? "all" : "this" : e === "set" ? t && n ? "set" : t ? "all" : "this" : e;
}
function p1(e, t, n, r) {
  return t === "all" ? [...e] : t === "selected" ? e.filter((o) => r.has(o.id)) : e.filter((o) => o.id === n);
}
function h1(e, t) {
  return new Set(e.filter((n) => t.has(n.id)).map((n) => n.id));
}
function Vh(e, t, n, r, o) {
  return n && e === "quiet" && !d1(n, o) || n && e === "refusal" && t === "all" && o.some((a) => !n.some((i) => i.id === a.id)) ? "ask" : { current: o.some((a) => a.id === r.current) ? r.current : null, selected: h1(o, r.selected) };
}
function m1(e, t) {
  return t?.where === "this" ? { choice: { current: t.current, selected: t.selected }, reason: "person" } : { choice: { current: e, selected: t?.selected ?? /* @__PURE__ */ new Set() }, reason: "opening" };
}
function Hh(e, t) {
  return e.length === t.length && e.every((n, r) => n === t[r]);
}
function qh(e, t) {
  return t === null || e.length === 0 ? 1 : t / Math.max(...e.map((n) => Math.max(n.width, n.height)));
}
function Ci(e, t) {
  return {
    width: Math.max(1, Math.round(e.width * t)),
    height: Math.max(1, Math.round(e.height * t))
  };
}
function g1(e) {
  return e.some((t) => t.width !== e[0].width || t.height !== e[0].height);
}
function ab(e, t) {
  const n = String(t.at(-1)?.number ?? 0).length;
  return e.slice(0, c1 - 1 - n);
}
function v1(e, t, n) {
  const r = String(t.at(-1)?.number ?? 0).length, o = ab(e, t);
  return t.map((s) => `${o}-${String(s.number).padStart(r, "0")}.${n}`);
}
function y1(e, t, n) {
  const r = e.pages.map((o) => o.id);
  return e.named ? {
    pageIds: t.map((o) => o.id),
    expectedPages: r,
    ...!n && t.length > 1 ? { separateFiles: !0 } : {}
  } : { expectedPages: r };
}
const b1 = 144;
function ib(e, t) {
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
function w1({ text: e, retry: t }) {
  return /* @__PURE__ */ l.jsx(Ya, { id: "export-pages-error", color: "red", role: "alert", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: e }),
    /* @__PURE__ */ l.jsx(te, { type: "button", size: "compact-sm", variant: "default", onClick: t, children: u("export.pagesRetry") })
  ] }) });
}
function x1(e) {
  const { pages: t, scope: n, selected: r } = e;
  return /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pages") }),
    /* @__PURE__ */ l.jsx(je, { id: "export-pages", role: "radiogroup", "aria-label": u("export.pages"), grow: !0, gap: "xs", onKeyDown: e.onKeyDown, children: e.options.map((o) => /* @__PURE__ */ l.jsx(
      Zt,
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
          nt,
          {
            id: "export-range",
            label: u("export.range"),
            placeholder: `1-${t.length}`,
            value: e.range,
            error: e.problem ? ib(e.problem, t.length) : null,
            autoComplete: "off",
            onChange: (o) => e.onRange(o.currentTarget.value),
            style: { flex: "1 1 14rem" }
          }
        ),
        /* @__PURE__ */ l.jsx(G, { id: "export-selected-count", size: "sm", "aria-live": "polite", "data-count": r.size, children: Fe("export.selectedCount", r.size, { total: le(t.length) }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { id: "export-page-list", role: "group", "aria-label": u("export.pagesSelected"), className: "export-page-list", children: t.map((o) => {
        const s = u("pages.pageName", { index: le(o.number) }), a = Math.min(1, b1 / Math.max(o.width, o.height));
        return /* @__PURE__ */ l.jsxs("label", { className: "export-page", "data-page-id": o.id, "data-checked": r.has(o.id), children: [
          /* @__PURE__ */ l.jsx("span", { className: "export-page-image", children: /* @__PURE__ */ l.jsx("img", { loading: "lazy", decoding: "async", alt: "", src: bo(e.project, o.version, a, { pageId: o.id, encode: "fast" }) }) }),
          /* @__PURE__ */ l.jsx(
            Hn,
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
const j1 = {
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
function nu(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function cr(e, t = "?") {
  return typeof e == "string" && e.length > 0 ? e : t;
}
function Wh(e) {
  return typeof e == "number" ? le(e) : "?";
}
const S1 = /* @__PURE__ */ new Set([
  "unsupportedTextRuns",
  "textFontDataUnavailable",
  "invalidTextFontData",
  "incompatibleTextCluster",
  "invalidTextSpacing",
  "invalidTextGeometry",
  "textLayoutFailed",
  "textFilterBounds"
]);
function k1(e) {
  const t = nu(e.details);
  if (e.code === "missingFont") {
    const r = typeof t.weight == "number" ? ` ${t.weight}` : "", o = t.style === "italic" ? ` ${u("runs.italic")}` : "";
    return { text: u("review.missingFont", { font: `${cr(t.family)}${r}${o}` }), engine: null };
  }
  if (e.code === "missingTextGlyph") return { text: u("review.missingGlyph"), engine: e.message };
  if (S1.has(e.code)) return { text: u("review.textFails"), engine: e.message };
  if (e.code === "assetChanged") return { text: u("review.pictureFails"), engine: e.message };
  const n = Mc(e);
  return n ? { text: n, engine: null } : { text: u("review.pageFails"), engine: e.message };
}
function Mc(e) {
  const t = j1[e.code];
  if (t) return u(t);
  const n = nu(e.details);
  switch (e.code) {
    case "pageSetNotFound":
      return u("refusals.pageSetNotFound", { set: cr(n.name) });
    case "pageSetMalformed":
      return u("refusals.pageSetMalformed", { set: cr(n.set) });
    case "pageSetMemberMissing": {
      const o = (Array.isArray(n.missing) ? n.missing : []).map((s) => cr(nu(s).name)).join(", ");
      return u("refusals.pageSetMemberMissing", { set: cr(n.set), names: o || "?" });
    }
    case "pageSetLoop": {
      const r = Array.isArray(n.chain) ? n.chain.map((o) => cr(o)) : [];
      return u("refusals.pageSetLoop", { set: r[0] ?? "?", chain: r.join(" → ") || "?" });
    }
    case "pageSetDuplicatePage": {
      const r = (o) => typeof o == "number" ? String(o + 1) : "?";
      return u("refusals.pageSetDuplicatePage", {
        set: cr(n.set),
        project: cr(n.project),
        first: r(n.first),
        second: r(n.second)
      });
    }
    case "projectNameNotFree":
      return u(
        n.reason === "unfinishedCopy" ? "refusals.projectNameUnfinishedCopy" : n.reason === "claimed" ? "refusals.projectNameClaimed" : "refusals.projectNameLeftovers",
        { project: cr(n.id) }
      );
    case "exportPageLimitExceeded":
    case "pdfPageLimitExceeded":
      return u("refusals.exportPageLimit", { count: Wh(n.pages), limit: Wh(n.limit) });
    case "exportPixelLimitExceeded":
    case "pdfPixelLimitExceeded":
      return u("refusals.exportPixelLimit");
    default:
      return null;
  }
}
function C1(e, t, n) {
  const { quality: r, pageSize: o, ...s } = n;
  return JSON.stringify([e, t, s]);
}
function yd(e, t, n) {
  return e.pages.every((r) => {
    if (r.project !== t) return !0;
    const o = n?.pages.find((s) => s.id === r.pageId);
    return !o || o.revision === null || o.revision === r.revision;
  });
}
function E1(e, t) {
  return e.page ? e.page.project !== t ? "other" : e.layerId ? "layer" : e.code === "marginsLeaveNoSafeArea" ? "canvas" : "page" : null;
}
function bd(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Yn(e) {
  const t = typeof e == "string" && e !== "" ? Number(e) : typeof e == "number" ? e : NaN;
  return Number.isFinite(t) ? le(t) : "?";
}
function N1(e) {
  const t = Number(e);
  return Yn(Number.isFinite(t) ? Math.ceil(Number(t.toFixed(3))) : e);
}
function ru(e) {
  return typeof e == "string" && e !== "" ? u("review.layer", { name: e }) : u("review.layerWithoutName");
}
const Uh = {
  top: "review.top",
  right: "review.right",
  bottom: "review.bottom",
  left: "review.left"
}, P1 = {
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
function wd(e, t) {
  return (Array.isArray(e) ? e : []).map((r) => {
    const o = t[String(r)];
    return o ? u(o) : String(r);
  }).join(", ") || "?";
}
function R1(e, t, n, r) {
  const o = bd(r), s = ru(t), a = (i) => ({ text: i, engine: null });
  switch (e) {
    case "contentOutsideMargins":
      return a(u("review.contentOutsideMargins", { layer: s, sides: wd(o.sides, Uh) }));
    case "contentInsideBleed":
      return a(u("review.contentInsideBleed", { layer: s, sides: wd(o.sides, Uh) }));
    case "marginsLeaveNoSafeArea": {
      const i = (c, d) => c === void 0 ? [] : [u(d, {
        margins: Yn(bd(c).margins),
        canvas: Yn(bd(c).canvas)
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
      return a(u("review.wordBrokenMidWord", { layer: s, width: Yn(o.width) }));
    case "textOverflowsBox":
      return a(u("review.textOverflowsBox", {
        layer: s,
        needed: N1(o.needed),
        height: Yn(o.height)
      }));
    case "textCoveredByLayer":
      return a(u("review.textCoveredByLayer", {
        layer: s,
        above: ru(o.coveredByName),
        percent: Yn(o.percent)
      }));
    case "assetBelowTargetResolution":
      return a(u("review.assetBelowTargetResolution", {
        layer: s,
        source: `${Yn(o.sourceWidth)} × ${Yn(o.sourceHeight)}`,
        output: `${Yn(o.outputWidth)} × ${Yn(o.outputHeight)}`
      }));
    case "pdfVectorFallback":
      return a(u("review.pdfVectorFallback", { layer: s, effects: wd(o.effects, P1) }));
    case "cannotMeasureText":
      return { text: u("review.cannotMeasureText", { layer: s }), engine: n };
    default:
      return a(n);
  }
}
function T1(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = (s) => {
    const a = JSON.stringify([s.page?.project, s.page?.pageId, s.code, s.layerId]), i = n.get(a) ?? 0;
    n.set(a, i + 1), t.push({ key: `${a}${i}`, ...s });
  }, o = (s, a, i, c) => r({
    code: s.code,
    refused: !0,
    page: a,
    layerId: s.layerId ?? null,
    engine: c,
    text: s.layerId ? u("review.refusedLayer", { layer: ru(s.layerName), text: i }) : i
  });
  if (e.refusal) {
    const s = Mc(e.refusal);
    o(e.refusal, null, s ?? e.refusal.message, null);
  }
  for (const s of e.pages) {
    if (s.refusal) {
      const { text: a, engine: i } = k1(s.refusal);
      o(s.refusal, s, a, i);
    }
    for (const a of s.warnings)
      r({
        code: a.code,
        refused: !1,
        page: s,
        layerId: a.layerId ?? null,
        ...R1(a.code, a.layerName, a.message, a.details)
      });
  }
  return t;
}
const I1 = 500, M1 = 3e3, A1 = {
  now: () => performance.now(),
  start: (e, t) => setTimeout(e, t),
  stop: (e) => clearTimeout(e)
};
class lb {
  constructor(t, n = A1) {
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
  hint(t = I1) {
    const n = this.clock.now();
    this.due !== null && this.firstHint === null || (this.firstHint ??= n, this.due = Math.max(this.notBefore, Math.min(n + t, this.firstHint + M1)), this.plan());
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
function L1(e) {
  const t = g.useRef(e);
  t.current = e;
  const [n, r] = g.useState(!1), [o, s] = g.useState(!1), [a, i] = g.useState(null), [c, d] = g.useState(null), [f, p] = g.useState(0), m = g.useRef(0), [h, v] = g.useState(0), w = g.useRef(0), x = g.useRef(null), b = g.useRef(null), S = g.useRef(!1), j = g.useRef(!1), C = g.useRef(null);
  C.current ??= new lb(async () => {
    const B = w.current, z = () => B !== w.current;
    s(!0);
    try {
      await t.current.settled();
      const _ = t.current.request;
      if (z() || !_) return;
      x.current = _.key;
      const O = m.current;
      try {
        if (b.current = await Gp(), z()) return;
        const q = await ug(_.project, _.scale, _.options);
        if (z()) return;
        if (S.current = !1, j.current = !1, q === null) {
          i(null), d(u("export.reviewUnavailable"));
          return;
        }
        d(null), i({ answer: q, key: _.key, doubts: O, at: /* @__PURE__ */ new Date() });
        const F = t.current;
        F.project && !yd(q, F.project, F.list) && F.readList();
      } catch (q) {
        if (z()) return;
        if (j.current = !(q instanceof ke), q instanceof ke && (q.code === "pageListChanged" || q.code === "noSuchPage")) {
          S.current = !0, t.current.readList();
          return;
        }
        q instanceof ke && i(null), d(q instanceof Ba ? u("export.reviewNoConnection") : t.current.explain(q));
      }
    } finally {
      z() || s(!1);
    }
  });
  const E = C.current, I = (B) => {
    m.current += 1, p(m.current), E.hint(B);
  }, { request: A, project: P, list: $ } = e, T = A?.key ?? null;
  return g.useEffect(() => {
    !n || T === null || T === x.current || (x.current = T, E.now());
  }, [n, T, E]), g.useEffect(() => {
    !n || T === null || !P || E.active || (S.current ? (S.current = !1, E.hint()) : a && a.key === T && !yd(a.answer, P, $) && E.hint(0));
  }, [n, T, P, $, a, E]), g.useEffect(() => () => {
    w.current += 1, E.cancel();
  }, [E]), {
    on: n,
    checking: o,
    held: a,
    failure: c,
    asks: h,
    current: a !== null && c === null && a.key === T && a.doubts === f && P !== null && yd(a.answer, P, $),
    press() {
      o || T === null || (x.current = T, v(h + 1), r(!0), E.now());
    },
    reset(B) {
      w.current += 1, x.current = null, S.current = !1, j.current = !1, b.current = null, E.cancel(), B && v(h + 1), r(B), s(!1), i(null), d(null);
    },
    changed(B, z) {
      if (!n) return;
      (t.current.request?.options.pages !== void 0 && (B === null || a === null || a.answer.pages.some((q) => q.project === B)) || z && B === t.current.project) && I();
    },
    async recheckFonts() {
      if (n && j.current) return I(0);
      const B = b.current, z = w.current;
      if (!n || B === null) return;
      const _ = await Gp().catch(() => null);
      z === w.current && b.current === B && _ !== B && I(0);
    },
    unread() {
      n && I();
    }
  };
}
const Kh = 200;
function $1({ review: e, project: t, set: n, missing: r, onShow: o }) {
  const [s, a] = g.useState(Kh), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), f = g.useRef(0), p = g.useRef(null), m = g.useRef(null), h = g.useRef(null), v = e.held ? T1(e.held.answer) : [], w = v.slice(0, s);
  g.useEffect(() => {
    if (m.current !== null) {
      const I = [...c.current?.querySelectorAll("[data-review-row]") ?? []].find((A) => A.dataset.reviewRow === m.current);
      m.current = null, (I?.querySelector("button") ?? I)?.focus();
      return;
    }
    !p.current || p.current.isConnected || (p.current = null, (!document.activeElement || document.activeElement === document.body) && i.current?.focus());
  });
  const x = !e.checking && (e.held !== null || e.failure !== null);
  g.useEffect(() => {
    f.current !== e.asks && (x && (f.current = e.asks), d.current?.scrollIntoView({ block: "nearest" }));
  }, [e.asks, x]);
  const b = e.held?.answer.pages.length ?? 0, S = e.held ? v.length === 0 ? Fe("export.reviewNone", b) : Fe("export.reviewCount", v.length) : "", j = e.checking ? u("export.reviewChecking") : r ? e.held ? u("export.reviewOldBecause", { reason: r }) : r : e.held && !e.current ? u("export.reviewOld") : e.held && n ? u("export.reviewAt", { time: uS(e.held.at) }) : "", C = [];
  for (const I of w) {
    const A = I.page ? `${I.page.project}
${I.page.pageId}` : "";
    if (C.at(-1)?.key !== A) {
      const P = I.page && le(I.page.number);
      C.push({
        key: A,
        heading: !I.page || !P ? u("export.reviewAllPages") : n ? u("export.reviewPageOf", { page: P, project: I.page.project }) : u("pages.pageName", { index: P }),
        rows: []
      });
    }
    C.at(-1).rows.push(I);
  }
  function E(I) {
    const A = E1(I, t);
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
          P.key === "Enter" && (P.preventDefault(), P.repeat || (h.current = I.key));
        },
        onKeyUp: (P) => {
          P.key !== "Enter" || h.current !== I.key || (h.current = null, o(I));
        },
        children: u(A === "layer" ? "export.reviewShowLayer" : A === "canvas" ? "export.reviewCanvas" : "export.reviewShowPage")
      }
    );
  }
  return /* @__PURE__ */ l.jsx(
    Zt,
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
            onFocus: (I) => {
              p.current = I.target;
            },
            onBlur: (I) => {
              I.relatedTarget && (p.current = null);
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
                        A.refused ? /* @__PURE__ */ l.jsx(fc, { size: "xs", color: "red", variant: "light", children: u("export.reviewRefused") }) : null,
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
                m.current = v[s]?.key ?? null, a(s + Kh);
              }, children: u("export.reviewMore", { count: le(v.length - w.length) }) }) : null
            ]
          }
        ) : null
      ] })
    }
  );
}
const O1 = 4294967295, D1 = 65535, z1 = 33, ou = 30, su = 46, F1 = Uint32Array.from({ length: 256 }, (e, t) => {
  let n = t;
  for (let r = 0; r < 8; r += 1) n = n & 1 ? n >>> 1 ^ 3988292384 : n >>> 1;
  return n >>> 0;
});
function _1(e) {
  let t = 4294967295;
  for (let n = 0; n < e.length; n += 1)
    t = F1[(t ^ e[n]) & 255] ^ t >>> 8;
  return (t ^ 4294967295) >>> 0;
}
function B1(e) {
  return e.reduce(
    (t, n) => t + ou + su + 2 * n.name.length + n.data.size,
    22
  );
}
async function V1(e) {
  if (B1(e) > O1 || e.length > D1)
    throw new RangeError("the files are too large for one ZIP");
  const t = [], n = [];
  let r = 0, o = 0;
  for (const a of e) {
    const i = new TextEncoder().encode(a.name), c = _1(new Uint8Array(await a.data.arrayBuffer())), d = (m, h) => {
      m.setUint16(h, 20, !0), m.setUint16(h + 8, z1, !0), m.setUint32(h + 10, c, !0), m.setUint32(h + 14, a.data.size, !0), m.setUint32(h + 18, a.data.size, !0), m.setUint16(h + 22, i.length, !0);
    }, f = new DataView(new ArrayBuffer(ou));
    f.setUint32(0, 67324752, !0), d(f, 4), t.push(f.buffer, i, a.data);
    const p = new DataView(new ArrayBuffer(su));
    p.setUint32(0, 33639248, !0), p.setUint16(4, 20, !0), d(p, 6), p.setUint32(42, r, !0), n.push(p.buffer, i), r += ou + i.length + a.data.size, o += su + i.length;
  }
  const s = new DataView(new ArrayBuffer(22));
  return s.setUint32(0, 101010256, !0), s.setUint16(8, e.length, !0), s.setUint16(10, e.length, !0), s.setUint32(12, o, !0), s.setUint32(16, r, !0), new Blob([...t, ...n, s.buffer], { type: "application/zip" });
}
const H1 = 0.5;
function Zs(e, t = !1) {
  return {
    textAlign: "left",
    cursor: t ? "not-allowed" : "pointer",
    // A disabled choice must look disabled, not only act disabled (1.17.0).
    // The same factor applies in both themes: it dims the label and the box.
    opacity: t ? H1 : 1,
    ...e ? {
      backgroundColor: "var(--color-accent-soft)",
      color: "var(--color-ink)",
      borderColor: "var(--color-accent)",
      boxShadow: "inset 3px 0 var(--color-accent)"
    } : {}
  };
}
function q1(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Ei(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "assemblash-export";
}
function W1(e) {
  return e < 1024 ? u("export.bytes", { count: le(e) }) : e < 1024 * 1024 ? `${le(Math.round(e / 102.4) / 10)} KB` : `${le(Math.round(e / (1024 * 1024) * 10) / 10)} MB`;
}
function Qs(e) {
  return ob.find((t) => t.id === e)?.label ?? e.toUpperCase();
}
function xd(e) {
  return e instanceof ke ? Mc(e) ?? `${e.message} (${e.code})` : u("errors.unexpected", { message: String(e) });
}
function Jt(e) {
  return le(o1(e));
}
function U1(e) {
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
function ea(e) {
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
const Gh = 3;
function K1({ layout: e, page: t, note: n }) {
  const i = e.pageWidthMm > 0 && e.pageHeightMm > 0 ? Math.min(44 / e.pageWidthMm, 36 / e.pageHeightMm) : 1, c = Math.max(4, e.pageWidthMm * i), d = Math.max(4, e.pageHeightMm * i), f = (52 - c) / 2, p = (44 - d) / 2, m = Math.max(2, e.artworkWidthMm * i), h = Math.max(2, e.artworkHeightMm * i), v = (52 - m) / 2, w = (44 - h) / 2, x = e.pageSize === "canvas" ? u("export.pagePreviewCanvasSize", {
    width: Jt(e.pageWidthMm),
    height: Jt(e.pageHeightMm),
    ptWidth: le(t.width),
    ptHeight: le(t.height)
  }) : u("export.pagePreviewSize", {
    width: Jt(e.pageWidthMm),
    height: Jt(e.pageHeightMm)
  }), b = e.hasPadding ? e.padYMm > 0 ? u("export.pagePreviewPadVertical", {
    width: Jt(e.artworkWidthMm),
    height: Jt(e.artworkHeightMm),
    pad: Jt(e.padYMm)
  }) : u("export.pagePreviewPadHorizontal", {
    width: Jt(e.artworkWidthMm),
    height: Jt(e.artworkHeightMm),
    pad: Jt(e.padXMm)
  }) : u("export.pagePreviewExact");
  return /* @__PURE__ */ l.jsx(Zt, { id: "export-page-preview", "data-has-padding": e.hasPadding ? "true" : "false", withBorder: !0, p: "xs", style: {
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
      /* @__PURE__ */ l.jsx(G, { id: "export-page-padding", size: "xs", children: b }),
      n ? /* @__PURE__ */ l.jsx(G, { id: "export-page-mixed", size: "xs", children: n }) : null
    ] })
  ] }) });
}
function G1({ host: e, controller: t }) {
  const [n, r] = g.useState("png"), [o, s] = g.useState(Dh), [a, i] = g.useState(ji), [c, d] = g.useState(!1), [f, p] = g.useState("auto"), [m, h] = g.useState({ status: "loading" }), [v, w] = g.useState(null), [x, b] = g.useState(/* @__PURE__ */ new Set()), [S, j] = g.useState(""), [C, E] = g.useState(null), [I, A] = g.useState(Ui), [P, $] = g.useState(Ki), [T, B] = g.useState("assemblash-export"), [z, _] = g.useState(null), [O, q] = g.useState([]), [F, M] = g.useState(0), [N, R] = g.useState(null), [D, H] = g.useState(!1), [L, V] = g.useState(!1), [W, Q] = g.useState(null), [ee, ue] = g.useState(null), [pe, Le] = g.useState(null);
  Ae();
  const se = g.useRef(null), X = g.useRef(0), ae = g.useRef(null), he = g.useRef(0), [Ce, ne] = g.useState(!1), [Y, K] = g.useState(!1), J = g.useRef(null), fe = g.useRef(null), Ie = g.useRef(ee), Oe = g.useRef(null);
  Oe.current ??= new lb(() => st.current());
  const ge = e.document(), xe = n === "pdf", Ke = n === "svg" || xe && I === "vector", Ve = vd.find((U) => U.id === o) ?? vd[0], ie = m.status === "ready" ? m.list : null, zt = ie !== null && ie.pages.length > 1, Pe = f1(f, xe, ee !== null), It = Pe === "set" && ee !== null;
  ie && (fe.current = ie), Ie.current = ee;
  const Un = zt || ie !== null && (f === "selected" || f === "all"), Nt = ie !== null && v === null, vn = Nt && Pe === "this", Re = It || !ie ? null : vn ? [] : p1(ie.pages, Pe === "set" ? "all" : Pe, v, x), Ye = Re?.[0] ?? (ge ? { width: ge.canvas.width, height: ge.canvas.height } : null), nn = Ye ? { canvas: { width: Ye.width, height: Ye.height } } : null, yt = Re !== null && g1(Re), rn = Re ? Re.some((U) => U.bleed) || !zt && ge !== null && Fh(ge) : ge !== null && Fh(ge), oo = !xe && Re !== null && Re.length > 1, so = xe && nn ? gd(nn, P) : null, Vo = (U) => ie?.pages.find((Se) => Se.id === U)?.number, Mr = Vo(v), Xe = Vo(ge?.id), bt = Pe === "this" && Mr && Xe && Mr !== Xe ? u("export.pagesNotOnScreen", { page: le(Mr), shown: le(Xe) }) : null, Yt = Un && Pe === "selected" ? C ?? (x.size === 0 ? { kind: "empty", value: "" } : null) : null, Ho = m.status !== "ready" || Yt !== null || Re !== null && Re.length === 0 || It && ee.projects === null;
  function re(U) {
    const Se = Re?.length ? Re : Ye ? [Ye] : [];
    return Ke ? 1 : qh(Se, U);
  }
  function ye() {
    se.current && URL.revokeObjectURL(se.current), se.current = null, Le(null), R(null), _(null), q([]), M(0);
  }
  function Je() {
    X.current += 1, H(!1), ye();
  }
  async function ar(U) {
    return U === void 0 ? null : fg(U).then((Se) => Se.pages.map((Me) => Me.project), () => []);
  }
  async function wt(U, Se, Me) {
    he.current += 1;
    const Ge = he.current, Ft = fe.current, xt = Ie.current;
    h({ status: "loading", again: Me !== "opening" }), ne(!1);
    try {
      const [at, Xt] = await Promise.all([Vd(U), ar(xt?.set)]);
      if (Ge !== he.current) return;
      const _t = _h(at), Kn = Vh(Me, Pe, Ft?.pages ?? null, Se, _t?.pages ?? []);
      if (Kn === "ask" || Me === "refusal" && It && xt?.projects && Xt && !Hh(xt.projects, Xt)) {
        h({ status: "ready", list: Ft }), ne(!0);
        return;
      }
      w(Kn.current), b(Kn.selected), j(ki(Bh(_t?.pages ?? [], Kn.selected))), E(null), xt && Xt && ue({ ...xt, projects: Xt, count: Xt.length || xt.count }), h({ status: "ready", list: _t });
    } catch (at) {
      Ge === he.current && h({ status: "failed", text: xd(at), next: Me === "opening" ? "person" : Me });
    }
  }
  const mt = g.useRef(async () => {
  }), ot = g.useRef(() => {
  }), st = g.useRef(async () => {
  });
  st.current = async () => {
    const U = ae.current, Se = he.current;
    if (U === null) return;
    const Me = Ie.current, [Ge, Ft] = await Promise.all([Vd(U).then(_h, () => null), ar(Me?.set)]), xt = fe.current;
    if (Se !== he.current || !xt) return;
    if (!Ge) {
      ot.current();
      return;
    }
    const at = Vh("quiet", Pe, xt.pages, { current: v, selected: x }, Ge.pages) !== "ask" && !(It && Me?.projects && Ft && !Hh(Me.projects, Ft));
    at && h({ status: "ready", list: Ge }), ne(!at), at && await mt.current();
  };
  function gt() {
    W && (Je(), wt(W, { current: v, selected: x }, "person"), window.document.getElementById("export-confirm")?.focus());
  }
  function Pt(U) {
    U !== Pe && (Je(), p(U), U === "selected" && ie && x.size === 0 && v && Nn(/* @__PURE__ */ new Set([v])));
  }
  function Nn(U) {
    b(U), j(ie ? ki(Bh(ie.pages, U)) : ""), E(null);
  }
  function Ar(U, Se) {
    Je();
    const Me = new Set(x);
    Se ? Me.add(U) : Me.delete(U), Nn(Me);
  }
  function Xs(U) {
    if (Je(), j(U), !ie) return;
    const Se = u1(U, ie.pages.length);
    E(Se.ok ? null : Se.problem), Se.ok ? b(new Set(Se.numbers.map((Me) => ie.pages[Me - 1].id))) : Se.problem.kind === "empty" && b(/* @__PURE__ */ new Set());
  }
  function Xx() {
    if (!Ye || !nn) return u("export.noProject");
    if (m.status === "loading") return u("export.pagesLoading");
    if (m.status === "failed") return "";
    if (It && ee)
      return I === "vector" ? u("export.pageSetVectorSummary", { count: le(ee.count), set: ee.set }) : u("export.pageSetSummary", { count: le(ee.count), set: ee.set });
    if (vn) return u("export.pageRemoved");
    if (Yt || Re && Re.length === 0) return u("export.noPages");
    if (oo && Re) {
      const _t = v1(Ei(T), Re, sb(n)), Kn = _t.length > Gh ? `${_t.slice(0, Gh - 1).join(", ")} … ${_t.at(-1)}` : _t.join(", ");
      return `${Fe("export.batchSummary", _t.length, { format: Qs(n), pages: ki(Re.map((td) => td.number)) })} ${Kn}`;
    }
    const U = Ci(Ye, re(Ve.longEdge)), Se = `${le(U.width)} × ${le(U.height)}`;
    if (n === "svg") return `${Se} · ${u("export.svgSummary")}`;
    if (!xe) return `${Se} · ${u("export.imageSummary", { format: Qs(n) })}`;
    const Me = gd(nn, P), Ge = Jt(Me.pageWidthMm), Ft = Jt(Me.pageHeightMm), xt = I === "vector" ? u("export.vectorPdfSummary", { width: Ge, height: Ft }) : u("export.rasterPdfSummary", { pixels: Se, width: Ge, height: Ft }), at = Re ?? null;
    return at ? `${zt ? Fe("export.pdfPagesNumbered", at.length, { pages: ki(at.map((_t) => _t.number)) }) : Fe("export.pdfPages", at.length)} · ${xt}` : xt;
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
      J.current = null, B(Ge?.name ?? Ei(Se.name ?? Me)), r(Ge?.format ?? "png"), s(Ge?.resolution ?? Dh), i(Ge?.quality ?? ji), d(Ge?.print ?? !1), p(Ge?.scope ?? "auto"), A(Ge?.pdfMode ?? Ui), $(Ge?.pageSize ?? Ki), Q(Me);
      const Ft = e.pageSet();
      fe.current = null, Ie.current = Ft && { ...Ft, projects: null }, ue(Ie.current);
      const { choice: xt, reason: at } = m1(Se.id, Ge);
      w(xt.current), b(xt.selected), ae.current = Me, Oe.current.cancel(), on.reset(Ge !== null), K(!1), V(!0), wt(Me, xt, at);
    };
    return t.open = U, window.addEventListener("assemblash:export-open", U), () => {
      window.removeEventListener("assemblash:export-open", U), delete t.open, se.current && URL.revokeObjectURL(se.current);
    };
  }, [t, e]);
  function _p(U) {
    U !== n && (Je(), r(U), U === "pdf" && s("original"));
  }
  function Bp(U) {
    const Se = Ei(T), Me = {
      ...i1({
        format: n,
        quality: a,
        pageSet: It && ee ? ee.set : null,
        pdfMode: I,
        pageSize: P
      }),
      ...It && ee?.projects ? { expectedPages: [...ee.projects] } : {},
      ...xe && c && rn ? { print: !0 } : {},
      ...ie && Re ? y1(ie, Re, xe) : {}
    };
    return n === "svg" && (Me.format = "svg"), {
      scale: re(Ve.longEdge),
      name: oo && Re ? ab(Se, Re) : Se,
      options: Me
    };
  }
  async function Jx(U) {
    if (U.preventDefault(), D || Ho || !U.currentTarget.reportValidity()) return;
    const Se = e.document();
    if (!W || !Se || !Ye) return;
    if (e.project() !== W) {
      qo();
      return;
    }
    const { scale: Me, name: Ge, options: Ft } = Bp(), xt = Ci(Ye, Me), at = Qs(n);
    B(Ei(T));
    const Xt = n === "svg" && !ie?.named, _t = Re?.[0]?.id ?? eo(W), Kn = l1(n, W, Se, Ge, !Xt, _t);
    Je();
    const td = X.current, Wo = () => td !== X.current;
    H(!0), await e.guard(u("export.openButton"), async () => {
      if (!Wo())
        try {
          const Ze = Xt ? { path: "", ...xt, bytes: 0 } : await k0(W, Ge, Me, Ft), ao = Ze.files && Ze.files.length > 1 ? Ze.files : null, gi = ao ? ao.length : xe && Ze.pages !== void 0 ? Ze.pages : null;
          if (gi !== null ? e.say(Fe("export.exportedCount", gi, { format: at })) : Xt || e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: at })), Wo()) return;
          let vi, Hp = Kn.filename;
          if (ao) {
            const Pn = [];
            for (const Js of ao) {
              const yi = Js.path.slice(Js.path.lastIndexOf("/") + 1), qp = yi.lastIndexOf(".");
              if (Pn.push({ name: yi, data: await dl(cl(W, yi.slice(0, qp), yi.slice(qp + 1)), Js) }), Wo()) return;
            }
            vi = await V1(Pn), Hp = `${Ge}.zip`;
          } else
            vi = Xt ? await Jl(Kn.url) : await dl(Kn.url, Ze);
          const { expectedPages: XI, ...t0 } = Ft, n0 = Xt ? await ug(W, Me, _t ? { ...t0, pageIds: [_t] } : Ft).then((Pn) => Pn?.pages.flatMap((Js) => Js.warnings) ?? [], () => []) : Ze.warnings ?? [];
          if (Wo()) return;
          se.current = URL.createObjectURL(vi), Le({ url: se.current, filename: Hp }), q(a1(Ze.warnings).map((Pn) => (
            // Only a page set has pages of more than one project.
            It || Pn.project !== W ? Pn : { ...Pn, project: null }
          ))), M(n0.filter((Pn) => Pn.code !== "pdfVectorFallback" && Pn.code !== "lockReclaimed").length);
          const nd = W1(Xt || ao ? vi.size : Ze.bytes);
          R(ao ? Fe("export.readyFiles", ao.length, { format: at, size: nd }) : gi !== null ? Fe("export.readyCount", gi, { format: at, size: nd }) : `${le(Ze.width)} × ${le(Ze.height)} ${u("export.ready", { format: at, size: nd })}`), Xt && e.say(u("export.exported", { width: le(Ze.width), height: le(Ze.height), format: at }));
        } catch (Ze) {
          throw Wo() || (_({ code: Ze instanceof ke ? Ze.code : "unexpected", text: xd(Ze) }), Ze instanceof ke && (Ze.code === "pageListChanged" || Ze.code === "noSuchPage") && await wt(W, { current: v, selected: x }, "refusal")), Ze;
        }
    }), Wo() || H(!1);
  }
  const Vp = It && ee ? ee.count : Re?.length ?? 1, Zx = D ? Vp > 1 ? u("export.renderingPages", { count: le(Vp) }) : u("export.renderingSize", (() => {
    const U = Ye ? Ci(Ye, re(Ve.longEdge)) : { width: 0, height: 0 };
    return { width: le(U.width), height: le(U.height) };
  })()) : N ?? Xx(), Qc = Un && ie ? [
    { id: "this", icon: "ph-file", label: Nt ? u("export.pagesCurrentRemoved") : u("export.pagesCurrent", { page: le(ie.pages.find((U) => U.id === v)?.number ?? 1) }) },
    { id: "selected", icon: "ph-check-square", label: u("export.pagesSelected") },
    { id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }
  ] : [
    { id: "this", icon: "ph-file", label: u(Nt ? "export.pagesCurrentRemoved" : "export.pagesThis") },
    ...Nt && ie ? [{ id: "all", icon: "ph-files", label: Fe("export.pagesAll", ie.pages.length) }] : []
  ];
  xe && ee && Qc.push({ id: "set", icon: "ph-stack", label: u("export.pagesSet", { count: le(ee.count), set: ee.set }) });
  const mi = L && W && ge && !Ho && !Ce ? Bp() : null, ed = mi && W ? { project: W, ...mi, key: C1(W, mi.scale, mi.options) } : null, Qx = Ce ? u("export.pagesChanged") : vn ? u("export.pageRemoved") : Yt && ie ? ib(Yt, ie.pages.length) : Re?.length === 0 ? u("export.noPages") : null, on = L1({
    request: ed,
    project: W,
    list: ie,
    settled: e.settled,
    explain: xd,
    readList: () => Oe.current.now()
  });
  mt.current = on.recheckFonts, ot.current = on.unread;
  const qo = () => {
    he.current += 1, ae.current = null, J.current = null, Oe.current.cancel(), on.reset(!1), V(!1), Je();
  };
  t.close = (U) => {
    J.current && (U === void 0 || U === J.current.project) && (J.current = null), ae.current !== null && (U === void 0 || U === ae.current) && qo();
  }, t.changed = (U, Se = !1) => {
    ae.current !== null && ((U === null || U === ae.current) && Oe.current.hint(), on.changed(U, Se));
  };
  function e0(U) {
    if (!W || !U.page || U.page.project !== W || ae.current === null) return;
    const Se = { project: W, format: n, resolution: o, quality: a, print: c, scope: f, where: Pe, current: v, selected: x, pdfMode: I, pageSize: P, name: T };
    K(!0), qo(), J.current = Se, e.show({
      project: W,
      pageId: U.page.pageId,
      layerId: U.layerId,
      canvas: U.code === "marginsLeaveNoSafeArea"
    });
  }
  return /* @__PURE__ */ l.jsx(ht, { id: "export-dialog", "data-state": L ? "open" : "closed", opened: L, onClose: qo, title: null, withCloseButton: !1, returnFocus: !Y, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, children: /* @__PURE__ */ l.jsx("div", { className: "export-mantine-root", children: /* @__PURE__ */ l.jsx("form", { id: "export-form", onSubmit: (U) => {
    Jx(U);
  }, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("export.eyebrow") }),
        /* @__PURE__ */ l.jsx(G, { component: "h2", fw: 700, size: "lg", children: u("export.title") })
      ] }),
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "subtle", "aria-label": u("common.close"), onClick: qo, children: "×" })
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
              _p(U), s(Se), i(ji), d(!1), f === "set" && p("auto"), A(Ui), $(Ki), Je();
            },
            children: [
              Qs(U),
              " · ",
              Me
            ]
          },
          U + Se
        ))
      ] }),
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.format") }),
      /* @__PURE__ */ l.jsx(gr, { id: "export-formats", role: "radiogroup", "aria-label": u("export.format"), cols: { base: 2, xs: 3, md: 5 }, spacing: "xs", onKeyDown: ea, children: ob.map((U) => /* @__PURE__ */ l.jsx(Zt, { component: "button", type: "button", "data-format": U.id, role: "radio", "aria-checked": n === U.id, withBorder: !0, p: "xs", style: Zs(n === U.id), onClick: () => _p(U.id), children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
        /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx("b", { children: U.label })
        ] }),
        /* @__PURE__ */ l.jsx(G, { size: "xs", children: u(U.detail) })
      ] }) }, U.id)) })
    ] }),
    L && m.status === "failed" && W ? /* @__PURE__ */ l.jsx(w1, { text: m.text, retry: () => {
      Je(), wt(W, { current: v, selected: x }, m.next);
    } }) : null,
    L && W && Qc.length > 1 ? /* @__PURE__ */ l.jsx(
      x1,
      {
        project: W,
        pages: ie?.pages ?? [],
        options: Qc,
        scope: Un || Nt || Pe === "set" ? Pe : "this",
        selected: x,
        range: S,
        problem: Yt,
        note: bt,
        choiceStyle: Zs,
        onKeyDown: ea,
        onScope: Pt,
        onToggle: Ar,
        onRange: Xs
      }
    ) : null,
    L && Ce ? /* @__PURE__ */ l.jsx(Zt, { id: "export-pages-changed", role: "alert", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", gap: "sm", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("export.pagesChanged") }),
      /* @__PURE__ */ l.jsx(te, { id: "export-pages-show", type: "button", size: "compact-sm", variant: "default", disabled: D, onClick: gt, children: u("export.pagesShowNew") })
    ] }) }) : null,
    n === "pdf" ? /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.pdfMode") }),
      /* @__PURE__ */ l.jsx(gr, { id: "export-pdf-mode", role: "radiogroup", "aria-label": u("export.pdfMode"), cols: 2, spacing: "xs", onKeyDown: ea, children: t1.map((U) => /* @__PURE__ */ l.jsx(Zt, { component: "button", type: "button", "data-pdf-mode": U.id, role: "radio", "aria-checked": I === U.id, withBorder: !0, p: "xs", style: Zs(I === U.id), onClick: () => {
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
      /* @__PURE__ */ l.jsx(gr, { id: "export-page-size", role: "radiogroup", "aria-label": u("export.pageSize"), cols: { base: 2, xs: 4 }, spacing: "xs", onKeyDown: ea, children: n1.map((U) => {
        const Se = nn ? gd(nn, U.id) : null;
        return /* @__PURE__ */ l.jsx(Zt, { component: "button", type: "button", "data-page-size": U.id, role: "radio", "aria-checked": P === U.id, withBorder: !0, p: "xs", style: Zs(P === U.id), onClick: () => {
          Je(), $(U.id);
        }, children: /* @__PURE__ */ l.jsxs(me, { gap: 4, children: [
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
            /* @__PURE__ */ l.jsx("i", { className: `ph ${U.icon}`, "aria-hidden": "true" }),
            /* @__PURE__ */ l.jsx("b", { children: u(U.label) })
          ] }),
          /* @__PURE__ */ l.jsx(G, { size: "xs", children: Se ? u("export.pageSizeMm", { width: Jt(Se.pageWidthMm), height: Jt(Se.pageHeightMm) }) : "" })
        ] }) }, U.id);
      }) }),
      so && Ye ? /* @__PURE__ */ l.jsx(
        K1,
        {
          layout: so,
          page: Ye,
          note: yt && Re ? u("export.pagesMixed", { page: le(Re[0].number) }) : null
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ l.jsxs(me, { id: "export-resolution-row", "aria-disabled": Ke, gap: "xs", children: [
      /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("export.resolution") }),
      /* @__PURE__ */ l.jsx(je, { id: "export-options", role: "radiogroup", "aria-label": u("export.resolution"), "aria-disabled": Ke, grow: !0, onKeyDown: ea, children: vd.map((U) => {
        const Se = Ye ? Ci(Ye, qh(Re?.length ? Re : [Ye], U.longEdge)) : null;
        return /* @__PURE__ */ l.jsx(Zt, { component: "button", type: "button", "data-resolution": U.id, disabled: Ke, role: "radio", "aria-checked": o === U.id && !Ke, withBorder: !0, p: "xs", style: Zs(o === U.id && !Ke, Ke), onClick: () => {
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
    n === "jpeg" ? /* @__PURE__ */ l.jsx(bs, { id: "export-quality", label: u("export.quality"), description: u("export.qualityHint"), value: a, min: 1, max: 100, step: 1, clampBehavior: "strict", allowDecimal: !1, required: !0, onChange: (U) => {
      Je(), i(typeof U == "number" ? U : Number(U) || ji);
    } }) : null,
    n === "pdf" && rn ? /* @__PURE__ */ l.jsx(Hn, { id: "export-print", label: u("export.print"), description: u("export.printHint"), checked: c, onChange: (U) => {
      Je(), d(U.currentTarget.checked);
    } }) : null,
    /* @__PURE__ */ l.jsx(nt, { id: "export-name", label: u("export.fileName"), value: T, onChange: (U) => {
      Je(), B(U.currentTarget.value);
    }, pattern: "[A-Za-z0-9_-]+", maxLength: 60, required: !0 }),
    O.length > 0 && !on.current ? /* @__PURE__ */ l.jsx(Zt, { id: "export-warnings", role: "status", "aria-label": u("export.warningsLabel"), withBorder: !0, p: "sm", style: {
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
          children: U1(U)
        },
        `${U.page ?? ""}-${U.project ?? ""}-${U.layerId ?? ""}-${Se}`
      )) })
    ] }) }) : null,
    F > 0 && !on.current ? /* @__PURE__ */ l.jsx(G, { id: "export-other-warnings", size: "sm", children: Fe("export.otherWarnings", F) }) : null,
    on.on && W ? /* @__PURE__ */ l.jsx($1, { review: on, project: W, set: It, missing: Qx, onShow: e0 }) : null,
    z ? /* @__PURE__ */ l.jsx(G, { id: "export-error", role: "alert", c: "red", fw: 500, "data-error-code": z.code, children: z.text }) : null,
    /* @__PURE__ */ l.jsxs("div", { className: "export-footer", children: [
      /* @__PURE__ */ l.jsx(G, { id: "export-summary", "aria-live": "polite", size: "sm", fw: 500, children: Zx }),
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
            "aria-disabled": ed === null || on.checking,
            "data-disabled": ed === null && m.status !== "loading" || void 0,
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
        /* @__PURE__ */ l.jsx(te, { id: "export-cancel", type: "button", variant: "default", onClick: qo, children: u("common.cancel") }),
        /* @__PURE__ */ l.jsxs(
          te,
          {
            id: "export-confirm",
            type: "submit",
            "aria-busy": D,
            "aria-disabled": D || Ho,
            disabled: Ho && !(m.status === "loading" && m.again),
            value: "default",
            children: [
              /* @__PURE__ */ l.jsx("i", { className: `ph ${D ? "ph-circle-notch" : "ph-export"}`, "aria-hidden": "true" }),
              " ",
              D ? u("export.rendering") : u("export.confirm", { format: Qs(n) })
            ]
          }
        )
      ] })
    ] })
  ] }) }) }) });
}
function Y1(e) {
  const t = q1("export-dialog-mount"), n = {};
  return Be("export", t, /* @__PURE__ */ l.jsx(G1, { host: e, controller: n })), {
    open: () => {
      n.open ? n.open() : queueMicrotask(() => n.open?.());
    },
    close: (r) => n.close?.(r),
    changed: (r, o) => n.changed?.(r, o)
  };
}
function Yh(e, t, n) {
  const r = n * Math.PI / 180, o = Math.sin(r), s = Math.cos(r);
  return { x: e * s - t * o, y: e * o + t * s };
}
function Jf(e) {
  const t = e.rotation * Math.PI / 180, n = Math.abs(Math.sin(t)), r = Math.abs(Math.cos(t)), o = e.width * r + e.height * n, s = e.width * n + e.height * r, a = e.x + e.width / 2, i = e.y + e.height / 2;
  return {
    x: a - o / 2,
    y: i - s / 2,
    width: o,
    height: s
  };
}
function Ac(e) {
  if (e.length === 0) return { x: 0, y: 0, width: 0, height: 0 };
  const t = e.map(Jf), n = Math.min(...t.map((a) => a.x)), r = Math.min(...t.map((a) => a.y)), o = Math.max(...t.map((a) => a.x + a.width)), s = Math.max(...t.map((a) => a.y + a.height));
  return { x: n, y: r, width: o - n, height: s - r };
}
function X1(e, t) {
  const n = e.width ?? 0, r = e.height ?? 0;
  if (!(n > 0) || !(r > 0)) return { width: 300, height: 200 };
  const o = Math.min(t.width / n, t.height / r, 1);
  return {
    width: Math.max(1, Math.round(n * o)),
    height: Math.max(1, Math.round(r * o))
  };
}
function cb(e, t, n, r = !1) {
  const o = n.width / (r ? t.width : Math.max(1, t.width)), s = n.height / (r ? t.height : Math.max(1, t.height)), a = n.x + (e.x + e.width / 2 - t.x) * o, i = n.y + (e.y + e.height / 2 - t.y) * s, c = r ? e.width * o : Math.max(1, e.width * o), d = r ? e.height * s : Math.max(1, e.height * s);
  return {
    x: a - c / 2,
    y: i - d / 2,
    width: c,
    height: d
  };
}
function jd(e) {
  const t = new DataView(new ArrayBuffer(8));
  return t.setFloat64(0, e), t.setBigUint64(0, t.getBigUint64(0) + 1n), t.getFloat64(0);
}
function J1(e, t, n, r, o, s, a = [e]) {
  if (![e.x, e.y, e.width, e.height, t, r, o].every(Number.isFinite)) return null;
  const i = n.includes("e") ? 1 : n.includes("w") ? -1 : 0, c = n.includes("s") ? 1 : n.includes("n") ? -1 : 0, d = Yh(r, o, -t), f = i * d.x * (s.centre ? 2 : 1), p = c * d.y * (s.centre ? 2 : 1);
  if (f === 0 && p === 0) return { ...e };
  if (!(e.width > 0 && e.height > 0) || a.length === 0 || a.some((P) => !Number.isFinite(P.width) || !Number.isFinite(P.height) || P.width <= 0 || P.height <= 0)) return null;
  const m = 1 + f / e.width, h = 1 + p / e.height;
  if (![m, h].every(Number.isFinite)) return null;
  const v = Math.max(...a.map((P) => Math.min(1, P.width) / P.width)), w = Math.max(...a.map((P) => Math.min(1, P.height) / P.height));
  let x, b;
  if (s.ratio) {
    const P = i && c ? Math.abs(m - 1) >= Math.abs(h - 1) ? m : h : i ? m : h;
    x = b = Math.max(P, v, w);
  } else
    x = i ? Math.max(m, v) : 1, b = c ? Math.max(h, w) : 1;
  for (let P = 0; P < 4; P += 1) {
    const $ = a.some((B) => B.width * x < Math.min(1, B.width)), T = a.some((B) => B.height * b < Math.min(1, B.height));
    if (!$ && !T) break;
    s.ratio ? x = b = jd(x) : ($ && (x = jd(x)), T && (b = jd(b)));
  }
  if (x === 1 && b === 1) return { ...e };
  const S = e.width * x, j = e.height * b, C = Yh(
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
  return a.some((P) => {
    const $ = P.width * I, T = P.height * A;
    return !Number.isFinite($) || !Number.isFinite(T) || $ < Math.min(1, P.width) || T < Math.min(1, P.height);
  }) ? null : E;
}
function Z1(e, t) {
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
function Q1(e, t, n) {
  const r = (e.transform.rotation ?? 0) * Math.PI / 180, o = Math.cos(r), s = Math.sin(r), a = e.transform.flipHorizontal ? -1 : 1, i = e.transform.flipVertical ? -1 : 1, c = (n.width - t.width) / 2, d = (n.height - t.height) / 2, f = n.x - t.x, p = n.y - t.y;
  if (e.type === "text" || e.type === "group") {
    const C = o * a * c - s * i * d, E = s * a * c + o * i * d, I = e.type === "group" && (a < 0 || i < 0), A = [1, 0, 0, 1, f + (I ? 0 : c) - C, p + (I ? 0 : d) - E];
    return A.every(Number.isFinite) ? A : null;
  }
  const m = n.width / t.width, h = n.height / t.height, v = o * o * m + s * s * h, w = o * s * (m - h), x = s * s * m + o * o * h, b = t.x + t.width / 2, S = t.y + t.height / 2, j = [v, w, w, x, n.x + n.width / 2 - v * b - w * S, n.y + n.height / 2 - w * b - x * S];
  return j.every(Number.isFinite) ? j : null;
}
class db {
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
function eN(e, t, n, r) {
  let o = null;
  const s = (a) => a === e || a === t || a instanceof Element && a.matches(".page-name");
  return e.addEventListener("pointerdown", (a) => {
    if (o) {
      o();
      return;
    }
    if (!s(a.target) || a.button !== 0 || !a.isPrimary || !n()) return;
    a.preventDefault();
    const i = a.target === t, c = t.getBoundingClientRect(), d = { x: a.clientX, y: a.clientY }, f = new AbortController(), p = { signal: f.signal };
    let m;
    const h = () => {
      f.abort(), m?.remove(), o = null;
    };
    o = h;
    const v = (x) => Math.hypot(x.clientX - d.x, x.clientY - d.y) > 3, w = (x) => {
      const b = Math.min(c.right, Math.max(c.left, x.clientX)), S = Math.min(c.bottom, Math.max(c.top, x.clientY));
      return {
        left: Math.min(d.x, b),
        top: Math.min(d.y, S),
        right: Math.max(d.x, b),
        bottom: Math.max(d.y, S)
      };
    };
    window.addEventListener("pointermove", (x) => {
      if (x.pointerId !== a.pointerId || !m && !v(x)) return;
      if (!i || !n()) return h();
      m || (m = document.createElement("div"), m.className = "selection-marquee", t.append(m));
      const b = w(x);
      m.style.left = `${100 * (b.left - c.left) / c.width}%`, m.style.top = `${100 * (b.top - c.top) / c.height}%`, m.style.width = `${100 * (b.right - b.left) / c.width}%`, m.style.height = `${100 * (b.bottom - b.top) / c.height}%`;
    }, p), window.addEventListener("pointerup", (x) => {
      if (x.pointerId !== a.pointerId || (h(), x.button !== 0 || !n())) return;
      if (!m && !v(x)) {
        s(document.elementFromPoint(x.clientX, x.clientY)) && r([], !1);
        return;
      }
      if (!i) return;
      const b = w(x), S = [...t.querySelectorAll(".layer-hitbox")].filter((j) => {
        const C = j.getBoundingClientRect();
        return C.right >= b.left && C.left <= b.right && C.bottom >= b.top && C.top <= b.bottom;
      }).map((j) => j.dataset.id).filter((j) => !!j);
      r(S, a.shiftKey);
    }, p), window.addEventListener("pointercancel", h, p), window.addEventListener("blur", h, p), window.addEventListener("wheel", h, { ...p, capture: !0, passive: !0 }), window.addEventListener("pointerdown", h, { ...p, capture: !0 });
  }), () => o?.();
}
const Sd = ["context.duplicate", "context.lock", "context.unlock", "context.bringForward", "context.sendBackward", "context.delete"];
function tN({ commands: e, protectedLayer: t, presses: n }) {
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
        return /* @__PURE__ */ l.jsx($o, { label: s, openDelay: 350, withArrow: !0, children: /* @__PURE__ */ l.jsx(
          Dn,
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
function nN(e, t, n, r) {
  let o = 0;
  const s = () => {
    o = 0, e.style.pointerEvents = "";
    const c = t.querySelector(".handle-box")?.getBoundingClientRect(), d = e.firstElementChild;
    if (!c || !d) {
      e.hidden = !0;
      return;
    }
    e.hidden = !1;
    const f = t.getBoundingClientRect(), p = n(), m = f.left + p.left, h = f.left + t.clientWidth - p.right, v = f.top + p.top, w = f.top + t.clientHeight - p.bottom, { width: x, height: b } = d.getBoundingClientRect(), S = c.top - b - 46, j = c.bottom + 14, C = S >= v ? S : j;
    if (c.right <= m || c.left >= h || c.bottom <= v || c.top >= w || x > h - m || C + b > w) {
      e.hidden = !0;
      return;
    }
    const E = Math.max(m, Math.min(h - x, (c.left + c.right - x) / 2));
    e.style.left = `${Math.round(E - f.left)}px`, e.style.top = `${Math.round(C - f.top)}px`;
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
      const f = c.filter((p) => p.kind === "item" && Sd.includes(p.key));
      f.sort((p, m) => Sd.indexOf(p.key) - Sd.indexOf(m.key)), i = Be("selection-tools", e, /* @__PURE__ */ l.jsx(tN, { commands: f, protectedLayer: d, presses: r })), a();
    }
  };
}
function rN(e, t, n) {
  const r = /* @__PURE__ */ new Map();
  let o = null;
  const s = (h) => {
    o = h, requestAnimationFrame(() => {
      o = null;
    });
  }, a = () => [...r.values()].some((h) => h.held), i = (h) => {
    const v = a();
    h(), v && !a() && n();
  }, c = (h) => i(() => r.delete(h)), d = () => i(() => {
    for (const [h, v] of r) v.up && r.delete(h);
  }), f = (h, v, w) => {
    v.up = !0, w || requestAnimationFrame(() => {
      r.get(h) === v && c(h);
    });
  }, p = (h) => h.key === " " || h.code === "Space" ? "Space" : h.key === "Enter" ? "Enter" : null, m = (h, v) => {
    r.set(h, { button: v, command: t(v), held: !0, up: !1 });
  };
  return window.addEventListener("pointerdown", (h) => {
    o = null, d(), c(h.pointerId);
  }, !0), window.addEventListener("pointerup", (h) => {
    const v = r.get(h.pointerId);
    v && (v.button.contains(document.elementFromPoint(h.clientX, h.clientY)) ? f(h.pointerId, v, h.pointerType !== "mouse") : c(h.pointerId));
  }, !0), window.addEventListener("pointercancel", (h) => c(h.pointerId), !0), window.addEventListener("pointermove", (h) => {
    h.pointerType === "mouse" && h.buttons === 0 && c(h.pointerId);
  }, !0), window.addEventListener("keydown", (h) => {
    const v = p(h);
    o = null, !h.repeat && (d(), v && c(v));
  }, !0), window.addEventListener("keyup", (h) => {
    const v = p(h);
    if (v === "Enter" && c(v), v !== "Space") return;
    const w = e(h.target), x = r.get(v);
    w ? s(v) : o = null, x && x.button === w ? f(v, x, !1) : c(v);
  }, !0), window.addEventListener("blur", () => i(() => {
    for (const h of r.values()) h.held = !1;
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
      const w = h instanceof PointerEvent && h.pointerId >= 0 ? h.pointerId : null, x = w === null && h.detail > 0 ? [...r].filter(([j, C]) => typeof j == "number" && C.button === v).at(-1)?.[0] : void 0, b = w ?? x ?? o;
      if (o = null, b === null) {
        t(v)?.run();
        return;
      }
      const S = r.get(b);
      if (S)
        try {
          S.button === v && S.command?.run();
        } finally {
          c(b);
        }
    },
    held: a,
    commands: () => [...r.values()].flatMap(({ command: h }) => h ? [h] : [])
  };
}
const oN = 0.1, sN = 8, aN = [0.125, 0.1768, 0.25, 0.3536, 0.5, 0.7071, 1], iN = 2048, lN = 4096, cN = 32;
function xl(e) {
  return Number.isFinite(e) ? Math.min(sN, Math.max(oN, e)) : 1;
}
function ub(e, t, n = iN) {
  const r = Math.max(e.width, e.height), o = aN, s = Number.isFinite(t) && t > 0 ? Math.min(1, t) : 1;
  let a = o.find((i) => i >= s - 1e-9) ?? 1;
  if (Number.isFinite(r) && r > 0 && r * a > n) {
    const i = o.filter((c) => r * c <= n);
    a = i.length > 0 ? i[i.length - 1] : Math.max(1e-4, Math.floor(n / r * 1e4) / 1e4);
  }
  return a;
}
function fb(e, t) {
  return Number.isFinite(t) && t > e * 1.001;
}
function pb(e, t, n) {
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
function hb(e, t, n, r = 0, o = lN) {
  if (![e.width, e.height, t.x, t.y, t.width, t.height, n].every(Number.isFinite) || e.width <= 0 || e.height <= 0 || t.width <= 0 || t.height <= 0 || n <= 0) return null;
  let s = Math.fround(Math.min(n, cN));
  const a = Math.min(e.width, t.x + t.width) - Math.max(0, t.x), i = Math.min(e.height, t.y + t.height) - Math.max(0, t.y);
  if (a <= 0 || i <= 0) return null;
  const c = Math.max(a, i) * s;
  if (c > o - 2 && (s = Math.fround(s * ((o - 2) / c))), !(s > 0)) return null;
  const d = (w, x, b) => {
    const S = Math.floor(b * s + 1e-9);
    if (S < 1) return null;
    const j = Math.min(S, Math.max(0, Math.floor(w * s + 1e-9))), C = Math.min(S, Math.max(0, Math.ceil((w + x) * s - 1e-9)));
    if (C <= j) return null;
    const E = Math.max(0, Math.floor((o - (C - j)) / 2)), I = Math.max(0, Math.min(Math.round(r), E));
    return { from: Math.max(0, j - I), to: Math.min(S, C + I) };
  }, f = d(t.x, t.width, e.width), p = d(t.y, t.height, e.height);
  if (!f || !p) return null;
  const m = (w, x, b) => {
    const S = w / s;
    let j = (x - w) / s;
    for (let C = 0; C < 8 && S + j > b; C += 1) j *= 1 - 2 ** -52;
    return S + j > b && (j = Math.max(0, b - S) * (1 - 2 ** -40)), { start: S, length: j };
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
function mb(e, t, n, r = 0) {
  const o = Math.max(0, t.x), s = Math.max(0, t.y), a = Math.min(n.width, t.x + t.width), i = Math.min(n.height, t.y + t.height);
  return e.x <= o + r && e.y <= s + r && e.x + e.w >= a - r && e.y + e.h >= i - r;
}
function Zf(e, t) {
  const n = e.width >= e.height, r = n ? e.width : e.height, o = Math.max(1, Math.round(r * t)), s = o / r;
  return {
    width: n ? o : e.width * s,
    height: n ? e.height * s : o,
    scale: s
  };
}
function gb(e, t, n, r) {
  const o = Number.isFinite(r) && r > 0 ? r : 1, s = (d) => Math.floor(d * o + 1e-6) / o, a = (d, f, p, m) => {
    const h = Math.max(0, f - p - m), v = Math.max(0, h - Math.max(0, Math.min(n, h / 2))), w = d + p;
    return { before: Math.max(0, s(w + v) - w), after: s(v) };
  }, i = a(e.left, e.width, t.left, t.right), c = a(e.top, e.height, t.top, t.bottom);
  return { left: i.before, right: i.after, top: c.before, bottom: c.after };
}
function dN(e, t, n, r) {
  const o = (s, a, i, c, d) => {
    const f = s + c;
    return { min: Math.min(f, s + a - d - i), max: f };
  };
  return {
    left: o(e.left, e.width, t.width, n.left + r.left, n.right + r.right),
    top: o(e.top, e.height, t.height, n.top + r.top, n.bottom + r.bottom)
  };
}
function uN(e) {
  if (typeof e != "string") return !1;
  const t = /^v?(\d+)\.(\d+)\.(\d+)(?![\d.])/.exec(e.trim());
  if (!t) return !1;
  const [n, r, o] = [Number(t[1]), Number(t[2]), Number(t[3])];
  return n !== 1 ? n > 1 : r !== 16 ? r > 16 : o >= 1;
}
function fN(e) {
  const t = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];
  if (e.length < 24 || t.some((r, o) => e[o] !== r)) return null;
  const n = (r) => (e[r] << 24 | e[r + 1] << 16 | e[r + 2] << 8 | e[r + 3]) >>> 0;
  return { width: n(16), height: n(20) };
}
function Xh(e, t) {
  return Math.abs(e.width - t.width) <= 1 && Math.abs(e.height - t.height) <= 1;
}
const pN = "Aa Bb 0123", Go = /* @__PURE__ */ new Map(), au = /* @__PURE__ */ new WeakMap(), iu = /* @__PURE__ */ new WeakSet();
function hN(e) {
  let t = Go.get(e);
  if (!t && (t = Jl(e).catch((n) => {
    throw Go.delete(e), n;
  }), Go.set(e, t), Go.size > 64)) {
    const n = Go.keys().next().value;
    n && Go.delete(n);
  }
  return t;
}
function lu(e) {
  for (const t of e.querySelectorAll("img[data-font-specimen]")) {
    const n = au.get(t);
    n && URL.revokeObjectURL(n), au.delete(t), iu.add(t), t.removeAttribute("src");
  }
}
function mN(e, t, n) {
  const r = window.document.createElement("span");
  r.className = "font-specimen";
  const o = window.document.createElement("img");
  o.className = "font-specimen-image", o.dataset.fontSpecimen = "", o.alt = "", o.setAttribute("aria-hidden", "true");
  const s = window.document.createElement("span");
  s.className = "font-specimen-status", s.hidden = !0, r.append(o, s), e.append(r), hN(t).then((a) => {
    if (!o.isConnected || iu.has(o)) return;
    const i = URL.createObjectURL(a);
    au.set(o, i), o.src = i, s.hidden = !0;
  }).catch(() => {
    !o.isConnected || iu.has(o) || (s.textContent = u(n), s.hidden = !1);
  });
}
function gN(e) {
  return e.find((t) => t.weight === 400 && t.style === "normal") ?? e.find((t) => t.style === "normal") ?? e[0] ?? null;
}
function vb(e, t, n = pN) {
  mN(e, Hd(t, n), "fonts.previewUnavailable");
}
function yb(e, t) {
  return t.filter((n) => n.family === e).sort((n, r) => n.weight - r.weight);
}
let vN = 0;
function yN({ host: e, value: t, disabled: n, label: r, onCommit: o }) {
  const s = g.useMemo(() => ({ initialFamily: t, initialDisabled: n }), []);
  return g.useEffect(() => {
    s.setFamily?.(t), s.setDisabled?.(n);
  }, [s, t, n]), s.label = r, /* @__PURE__ */ l.jsx("span", { className: "font-selector", children: /* @__PURE__ */ l.jsx(bb, { host: e, actions: s, onCommit: o }) });
}
let bN = 0;
function wN(e, t) {
  const n = e.trim().toLowerCase();
  return n ? t.families.find((r) => r.toLowerCase() === n) ?? null : null;
}
function xN({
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
      return t && vb(i, t), () => lu(i);
  }, [t]), /* @__PURE__ */ l.jsx("li", { ref: a, id: o, "data-family": e, className: n ? "active" : void 0, "aria-selected": r, onMouseDown: s, children: /* @__PURE__ */ l.jsxs($e.Option, { value: e, active: n, selected: r, children: [
    /* @__PURE__ */ l.jsx("span", { className: "font-selector-family", children: e }),
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", className: "font-selector-faces", children: t ? `${t.style === "italic" ? u("fonts.styleItalic") : u("fonts.styleNormal")} ${le(t.weight)}` : u("fonts.facesUnknown") }),
    !t && /* @__PURE__ */ l.jsx("span", { className: "font-specimen-status", children: u("fonts.previewUnavailable") })
  ] }) });
}
function bb({
  host: e,
  onCommit: t,
  actions: n
}) {
  Ae();
  const [r, o] = g.useState(n.initialFamily), [s, a] = g.useState(!1), [i, c] = g.useState(n.initialDisabled), [d, f] = g.useState(-1), p = g.useRef(null), m = g.useRef(""), h = g.useMemo(() => `font-selector-options-${++bN}`, []), v = Af({
    loop: !0,
    onDropdownClose: () => f(-1)
  }), w = e.store(), x = r.trim().toLowerCase(), b = x ? w.families.filter((P) => P.toLowerCase().includes(x)) : w.families, S = g.useCallback(() => {
    v.closeDropdown(), f(-1);
  }, [v]), j = g.useCallback((P) => {
    m.current = P, o(P), a(!1), S(), p.current?.blur(), t(P);
  }, [S, t]), C = g.useCallback(() => {
    S();
    const P = p.current?.value.trim() ?? "";
    if (!P || P.toLowerCase() === m.current.toLowerCase()) return;
    const $ = wN(P, e.store());
    if (!$) {
      a(!0);
      return;
    }
    m.current = $, o($), a(!1), t($);
  }, [S, e, t]), E = g.useCallback(() => {
    o(p.current?.value ?? ""), a(!1), f(-1), v.openDropdown();
  }, [v]), I = g.useCallback((P) => {
    p.current = P, P && (P.onfocus = () => bn.flushSync(() => E()), P.onblur = C, P.oninput = () => {
      bn.flushSync(() => {
        o(P.value), a(!1), f(-1), v.openDropdown();
      });
    }, P.onkeydown = ($) => bn.flushSync(() => A($)));
  }, [n, C, E, A]);
  n.setFamily = (P) => {
    m.current = P, o(P), a(!1);
  }, n.setDisabled = (P) => {
    c(P), P && S();
  };
  function A(P) {
    if (P.key === "ArrowDown" || P.key === "ArrowUp") {
      P.preventDefault(), v.dropdownOpened || v.openDropdown(), b.length && f(($) => {
        const T = P.key === "ArrowDown" ? 1 : -1;
        return ($ + T + b.length) % b.length;
      });
      return;
    }
    if (P.key === "Enter" && v.dropdownOpened && d >= 0) {
      const $ = b[d];
      $ && (P.preventDefault(), j($));
      return;
    }
    P.key === "Escape" && v.dropdownOpened && (P.preventDefault(), P.stopPropagation(), S());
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
              ref: I,
              value: r,
              autoComplete: "off",
              disabled: i,
              role: "combobox",
              "aria-autocomplete": "list",
              "aria-label": n.label ?? u("editor.fontFamily"),
              "aria-expanded": v.dropdownOpened,
              "aria-controls": h,
              "aria-activedescendant": d >= 0 ? `${h}-${d}` : void 0,
              onChange: (P) => {
                o(P.currentTarget.value), a(!1), f(-1), v.openDropdown();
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
                  b.map((P, $) => {
                    const T = yb(P, w.faces);
                    return /* @__PURE__ */ l.jsx(
                      xN,
                      {
                        id: `${h}-${$}`,
                        family: P,
                        face: gN(T),
                        active: $ === d,
                        selected: $ === d,
                        onMouseDown: (B) => {
                          B.preventDefault(), j(P);
                        }
                      },
                      P
                    );
                  }),
                  b.length === 0 && /* @__PURE__ */ l.jsx($e.Empty, { className: "font-selector-none", children: /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", "data-i18n": "fonts.noFamilyMatches", children: u("fonts.noFamilyMatches") }) })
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
function jN(e, t) {
  const n = window.document.createElement("span");
  n.className = "font-selector";
  const r = {
    initialFamily: "",
    initialDisabled: !1
  }, o = Be(
    `font-selector-${++vN}`,
    n,
    /* @__PURE__ */ l.jsx(bb, { host: e, onCommit: t, actions: r })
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
const Jh = "Aa Bb 0123";
function ta(e) {
  if (e.length <= 1) return e[0] ?? "";
  const t = Yr();
  return new Intl.ListFormat(t === "pseudo" ? "en" : t, {
    style: "long",
    type: "conjunction"
  }).format(e);
}
function Zh(e) {
  const t = e / 1048576;
  return t >= 10 ? `${le(Math.round(t))} MB` : `${le(Math.max(0.1, Math.round(t * 10) / 10))} MB`;
}
const Yo = /* @__PURE__ */ new Map();
function SN(e) {
  let t = Yo.get(e);
  if (!t && (t = Jl(e).catch((n) => {
    throw Yo.delete(e), n;
  }), Yo.set(e, t), Yo.size > 64)) {
    const n = Yo.keys().next().value;
    n && Yo.delete(n);
  }
  return t;
}
function Qh({
  url: e,
  unavailable: t,
  generation: n
}) {
  const [r, o] = g.useState(""), [s, a] = g.useState(!1);
  return g.useEffect(() => {
    let i = !0, c = "";
    return o(""), a(!1), SN(e).then((d) => {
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
function kN({ host: e, controller: t }) {
  const [n, r] = g.useState([]), [o, s] = g.useState([]), [a, i] = g.useState(Jh), [c, d] = g.useState(Jh), [f, p] = g.useState([]), [m, h] = g.useState(null), [v, w] = g.useState(null), [x, b] = g.useState(!1), [S, j] = g.useState(""), [C, E] = g.useState(!1), [I, A] = g.useState(0), [P, $] = g.useState(null), T = Ae(), [B, z] = g.useState(!1), _ = g.useRef(n), O = g.useRef(null), q = g.useRef(null), F = g.useRef(void 0);
  _.current = n;
  const M = g.useCallback((X, ae) => {
    _.current = X, r(X), s(ae), e.fontsChanged({ families: X, faces: ae });
  }, [e]), N = g.useCallback(async () => {
    const X = await C0();
    M([...X.families], [...X.faces]);
  }, [M]);
  g.useLayoutEffect(() => (t.reload = N, t.focusInstall = () => O.current?.focus(), t.hasFamilies = () => _.current.length > 0, t.setVisible = z, () => {
    window.clearTimeout(F.current), t.reload = async () => {
    }, t.focusInstall = () => {
    }, t.hasFamilies = () => !1, t.setVisible = () => {
    };
  }), [t, N]);
  const R = g.useRef(null), D = g.useCallback(() => (R.current ??= pg().then((X) => (h(X), X)).catch((X) => {
    throw R.current = null, X;
  }), R.current), []);
  g.useEffect(() => {
    D().catch(() => h(null));
  }, [D]);
  const H = g.useCallback(async () => {
    try {
      const X = await D(), ae = X.packs.default ?? [], he = X.families.filter((Ce) => ae.includes(Ce.family)).reduce((Ce, ne) => Ce + ne.bytes, 0);
      j(ae.length ? u("fonts.defaultPackDescription", { names: ta(ae), bytes: Zh(he) }) : u("fonts.noDefaultPack")), E(!1);
    } catch (X) {
      j(X instanceof ke ? u("fonts.packDescribeErrorCode", { error: X.message, code: X.code }) : u("fonts.packDescribeError")), E(!0);
    }
  }, [D]);
  g.useEffect(() => {
    n.length || H();
  }, [n.length, H, T]), g.useEffect(() => {
    if (!B || v) return;
    let X = !0;
    return E0().then((ae) => {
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
      b(!0), e.say(u("fonts.downloadingDefault"));
      try {
        const X = await Yp("default");
        await N(), await L(), e.say(u("fonts.installedFamilies", { names: ta(X.families) }));
      } finally {
        b(!1);
      }
    });
  }, [e, L, N]), W = x || m !== null && (m.packs.default ?? []).length === 0;
  if (g.useEffect(() => {
    N0({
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
        await Yp(X), await N(), await L(), e.say(u("fonts.installedNamedPack", { pack: X }));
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
          const K = await R0(Y);
          he += 1;
          const J = [...new Set(K.imported.map((fe) => fe.family))];
          Ce.push(J.length ? `${Y.name} → ${ta(J)}` : u("fonts.importedFile", { file: Y.name }));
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
      const ae = await P0(X);
      p([Fe("fonts.removedFiles", ae.removed, { family: X })]), await N(), await L(), e.say(u("fonts.removedFromStore", { family: X }));
    });
  }, pe = (X) => {
    d(X), window.clearTimeout(F.current), F.current = window.setTimeout(() => {
      const ae = X.trim();
      !ae || [...ae].some((he) => /[\u0000-\u001f\u007f]/u.test(he)) || i(ae);
    }, 180);
  }, Le = m ? ["text", "display", "mono", ...Object.keys(m.packs).filter((X) => !["default", "text", "display", "mono"].includes(X)).sort()] : [], se = n.length === 0;
  return /* @__PURE__ */ l.jsxs(me, { gap: "md", "data-testid": "font-manager", children: [
    /* @__PURE__ */ l.jsx(oe, { id: "font-empty", "data-testid": "font-empty", hidden: !se, children: /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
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
          Qh,
          {
            url: Hd(Ce, a),
            unavailable: "fonts.previewUnavailable",
            generation: I + T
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
                  /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", children: he.length ? u("fonts.namedPackDownload", { names: ta(ae), bytes: Zh(Ce) }) : u("fonts.namedPackInstalled", { names: ta(ae) }) }),
                  /* @__PURE__ */ l.jsx(je, { gap: "xs", wrap: "wrap", className: "font-pack-samples", children: ae.map((ne) => {
                    const Y = o.filter((fe) => fe.family === ne).find((fe) => fe.weight === 400 && fe.style === "normal") ?? o.find((fe) => fe.family === ne), K = v?.[ne], J = Y ? Hd(Y) : K ? `/catalogue-specimens/${K.src.replace(/^\.\//u, "")}` : null;
                    return /* @__PURE__ */ l.jsxs("span", { className: "font-pack-family", children: [
                      /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", fw: 700, className: "font-pack-family-name", children: ne }),
                      J ? /* @__PURE__ */ l.jsx(
                        Qh,
                        {
                          url: J,
                          unavailable: Y ? "fonts.previewUnavailable" : "fonts.cataloguePreviewUnavailable",
                          generation: I + T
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
function CN(e, t) {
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
  return Be("font-manager", t, /* @__PURE__ */ l.jsx(kN, { host: e, controller: n })), n;
}
const Ni = "assemblash-inline-text-v1";
function em(e, t) {
  return e.project === t.project && e.root === t.root && e.document === t.document && e.layer === t.layer;
}
class EN {
  entries = [];
  restored = /* @__PURE__ */ new WeakSet();
  latest(t) {
    return this.entries.filter((n) => em(n, t) && !n.pending).at(-1);
  }
  /** A second editor must not overwrite an earlier request that still waits. */
  start(t, n) {
    for (const o of this.entries) em(o, t) && (o.confirm = !0);
    const r = { ...t, from: n, text: n, pending: !1, confirm: !1 };
    return this.entries.push(r), r;
  }
  remove(t) {
    this.entries = this.entries.filter((n) => n !== t);
  }
  rename(t, n) {
    for (const r of this.entries) r.project === t && (r.project = n);
  }
  forget(t) {
    this.entries = this.entries.filter((n) => n.project !== t);
  }
  /** Switching tabs later must not cover an unrelated message with the same warning. */
  takeReminders(t, n) {
    return this.entries.filter((r) => r.project === t && r.root === n && this.restored.delete(r));
  }
  /** Keep only a handover across navigation. Storage may be disabled or full. */
  save(t) {
    try {
      const n = this.entries.map(({ project: r, root: o, document: s, layer: a, text: i }) => ({ project: r, root: o, document: s, layer: a, text: i }));
      return n.length ? t().setItem(Ni, JSON.stringify(n)) : t().removeItem(Ni), !0;
    } catch {
      return !this.entries.length;
    }
  }
  restore(t) {
    try {
      const n = t().getItem(Ni);
      if (!n) return;
      t().removeItem(Ni);
      const r = JSON.parse(n);
      if (!Array.isArray(r)) return;
      for (const o of r) {
        if (!o || !["project", "root", "document", "layer", "text"].every((p) => typeof o[p] == "string")) continue;
        const { project: s, root: a, document: i, layer: c, text: d } = o, f = { project: s, root: a, document: i, layer: c, text: d, from: d, pending: !1, confirm: !0 };
        this.entries.push(f), this.restored.add(f);
      }
    } catch {
    }
  }
}
class NN {
  pending = [];
  running = null;
  runningFate = { failed: !1 };
  watches = /* @__PURE__ */ new Set();
  afterRefusal = /* @__PURE__ */ new Map();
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
  /** A cancelled action adds no step. A waiting Undo still targets the previous write. */
  cancelledWrite(t) {
    this.runningFate.failed = t?.failed ?? !1;
  }
  /**
   * Watches the edits of a project from now on, also those that run or wait
   * now. A copy uses it: without a refused edit, it is not what the page showed.
   */
  watchEdits(t) {
    const n = { project: t, refused: null, stop: () => {
      this.watches.delete(n);
    } };
    return this.watches.add(n), n;
  }
  /** An acknowledged edit adds one step. Reads and cancelled actions add none. */
  wrote(t, n) {
    this.afterRefusal.get(t)?.add(n);
  }
  /** Commands joining a busy queue see the same refusal as commands already waiting. */
  historySinceRefusal(t) {
    return this.afterRefusal.get(t);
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
          for (const s of this.watches)
            s.project === t.action.edits && (s.refused ??= { error: r });
          const o = t.action.historyProject ?? t.action.edits;
          o && this.afterRefusal.set(o, /* @__PURE__ */ new Set());
          try {
            t.action.onError?.(r);
          } catch {
          }
          t.settled.resolve(), this.emitSettled(t.action.label, !1, !1, t.queuedAt, n);
        }
      }
    } finally {
      this.running = null, this.afterRefusal.clear(), this.emitActive();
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
const wb = { size: "1080x1080", width: 1080, height: 1080, label: "common.square" }, xb = { size: "1920x1080", width: 1920, height: 1080, label: "common.landscape" }, jb = { size: "2480x3508", width: 2480, height: 3508, label: "home.a4" }, Sb = { size: "1200x1800", width: 1200, height: 1800, label: "home.poster" }, PN = [
  { id: "square", label: "home.instagram", preset: wb },
  { id: "slide", label: "home.slide", preset: xb },
  { id: "a4", label: "home.a4", preset: jb },
  { id: "poster", label: "home.poster", preset: Sb },
  { id: "custom", label: "home.custom", preset: null }
], tm = [
  wb,
  xb,
  { size: "1080x1350", width: 1080, height: 1350, label: "common.portrait" },
  { size: "1080x1920", width: 1080, height: 1920, label: "common.story" },
  jb,
  Sb
];
function RN({
  host: e,
  controller: t
}) {
  const [n, r] = g.useState(!1), [o, s] = g.useState(""), [a, i] = g.useState(1080), [c, d] = g.useState(1080), [f, p] = g.useState("#ffffff"), [m, h] = g.useState("1080x1080"), [v, w] = g.useState(!1);
  Ae(), g.useEffect(() => (t.current = (b = tm[0]) => {
    s(""), i(b?.width ?? 1080), d(b?.height ?? 1080), p("#ffffff"), h(b?.size ?? ""), r(!0);
  }, () => {
    t.current = null;
  }), [t]);
  async function x(b) {
    b.preventDefault();
    const S = o.trim(), j = Number(a), C = Number(c);
    if (!(!S || !Number.isFinite(j) || !Number.isFinite(C)) && !(j <= 0 || C <= 0 || v)) {
      w(!0);
      try {
        await e.create(S, j, C, f) && r(!1);
      } finally {
        w(!1);
      }
    }
  }
  return /* @__PURE__ */ l.jsx(
    ht,
    {
      id: "new-project-dialog",
      "data-state": n ? "open" : "closed",
      opened: n,
      onClose: () => r(!1),
      title: u("dialogs.newProjectTitle"),
      centered: !0,
      size: "lg",
      children: /* @__PURE__ */ l.jsx("form", { id: "new-project-form", onSubmit: (b) => {
        x(b);
      }, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
        /* @__PURE__ */ l.jsx(
          nt,
          {
            id: "new-project-name",
            label: u("common.name"),
            placeholder: u("dialogs.projectNamePlaceholder"),
            value: o,
            onChange: (b) => s(b.currentTarget.value),
            autoComplete: "off",
            required: !0,
            "data-autofocus": !0
          }
        ),
        /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
          /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("canvas.label") }),
          /* @__PURE__ */ l.jsx(gr, { id: "canvas-presets", cols: { base: 2, sm: 3 }, children: tm.map((b) => /* @__PURE__ */ l.jsx(
            te,
            {
              type: "button",
              "data-size": b.size,
              variant: m === b.size ? "light" : "default",
              onClick: () => {
                i(b.width), d(b.height), h(b.size);
              },
              children: u(b.label)
            },
            b.size
          )) })
        ] }),
        /* @__PURE__ */ l.jsxs(je, { grow: !0, align: "start", children: [
          /* @__PURE__ */ l.jsx(
            bs,
            {
              id: "new-project-width",
              label: u("common.width"),
              value: a,
              onChange: (b) => {
                i(b), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            bs,
            {
              id: "new-project-height",
              label: u("common.height"),
              value: c,
              onChange: (b) => {
                d(b), h("");
              },
              min: 1,
              allowDecimal: !1,
              required: !0
            }
          ),
          /* @__PURE__ */ l.jsx(
            Ja,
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
          /* @__PURE__ */ l.jsx(te, { id: "new-project-cancel", type: "button", variant: "default", onClick: () => r(!1), children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "create-project-confirm", type: "submit", loading: v, children: u("dialogs.createProject") })
        ] })
      ] }) })
    }
  );
}
function TN(e) {
  const t = document.getElementById("new-project-dialog-mount");
  if (!t) throw new Error("missing element #new-project-dialog-mount");
  const n = { current: null };
  return Be("project-create", t, /* @__PURE__ */ l.jsx(RN, { host: e, controller: n })), { open: (r) => n.current?.(r) };
}
const Sa = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" }), nm = {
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
function Qf({ kind: e, operation: t }) {
  return e === "undone" ? u("activity.undone") : e === "redone" ? u("activity.redone") : e === "batchApplied" ? u("activity.batch") : t && Object.hasOwn(nm, t) ? u(nm[t]) : u("activity.changed");
}
function IN(e) {
  const t = Qf({ kind: "applied", operation: e.operation ?? null });
  return e.operation === "batch" && e.label && e.actor.detail !== kb ? `${t}: ${e.label}` : t;
}
function MN({ actor: e }) {
  if (e.kind === "human" && e.detail === kb) return u("steps.studio");
  const t = e.kind === "human" ? u("steps.person") : ep(e.kind);
  return e.detail ? `${t} (${e.detail})` : t;
}
const kb = "reference UI";
function ep(e) {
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
function AN() {
  Ae();
  const e = hg("agents");
  return e.length === 0 ? null : /* @__PURE__ */ l.jsxs("section", { className: "activity-presence", children: [
    /* @__PURE__ */ l.jsx("strong", { children: Fe("agents.connected", e.length) }),
    /* @__PURE__ */ l.jsx("ul", { children: e.map(({ name: t, tool: n }, r) => /* @__PURE__ */ l.jsxs("li", { children: [
      Sa(n ? "pulse" : "robot"),
      /* @__PURE__ */ l.jsx("bdi", { title: t, children: t || u("activity.agent") }),
      n && /* @__PURE__ */ l.jsx("bdi", { className: "activity-tool", title: n, children: n })
    ] }, r)) })
  ] });
}
function Cb(e) {
  const t = e === "pseudo" ? "en" : e;
  return {
    short: new Intl.DateTimeFormat(t, { timeStyle: "medium" }),
    full: new Intl.DateTimeFormat(t, { dateStyle: "medium", timeStyle: "medium" })
  };
}
const LN = g.memo(function({ entry: t, workspace: n, dates: r, onAction: o }) {
  Ae();
  const s = g.useId(), a = t.source === "cli" ? "cli" : t.actor.kind, i = ep(a), c = a === "human" && t.actor.detail === "reference UI" ? null : t.actor.detail, d = t.recordedAt ? new Date(t.recordedAt) : null, f = t.layerName || t.layerId, p = t.actor.kind === "agent" && (t.kind === "applied" || t.kind === "batchApplied"), m = f && u("activity.focus", { layer: f });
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
        /* @__PURE__ */ l.jsx("strong", { className: "activity-operation", children: Qf(t) }),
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
            leftSection: Sa("crosshair"),
            onClick: () => {
              o?.(), Xp().focus(t);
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
              leftSection: Sa("arrow-counter-clockwise"),
              onClick: () => {
                o?.(), Xp().undo(t);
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
function Eb({ scope: e, onAction: t }) {
  Ae();
  const n = hg(e), r = Yr(), o = g.useMemo(() => Cb(r), [r]);
  return /* @__PURE__ */ l.jsxs("div", { className: "activity-view", children: [
    /* @__PURE__ */ l.jsx(AN, {}),
    n.length === 0 ? /* @__PURE__ */ l.jsxs("p", { className: "activity-empty", children: [
      Sa("pulse"),
      u(e === "workspace" ? "activity.emptyWorkspace" : "activity.emptyProject")
    ] }) : /* @__PURE__ */ l.jsx("ol", { className: "activity-feed", "aria-label": u(e === "workspace" ? "activity.workspace" : "activity.tab"), children: n.map((s) => /* @__PURE__ */ l.jsx(
      LN,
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
function $N() {
  Ae();
  const [e, t] = g.useState(!1), n = g.useCallback(() => t(!1), []);
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx(
      te,
      {
        id: "home-activity-toggle",
        type: "button",
        variant: "default",
        leftSection: Sa("pulse"),
        "aria-haspopup": "dialog",
        "aria-expanded": e,
        onClick: () => t(!0),
        children: u("activity.tab")
      }
    ),
    /* @__PURE__ */ l.jsx(
      ht,
      {
        opened: e,
        onClose: n,
        title: u("activity.workspace"),
        closeButtonProps: { "aria-label": u("common.close") },
        size: "sm",
        centered: !0,
        children: e && /* @__PURE__ */ l.jsx("div", { id: "home-activity", children: /* @__PURE__ */ l.jsx(Eb, { scope: "workspace", onAction: n }) })
      }
    )
  ] });
}
function ON({ controller: e }) {
  const [t, n] = g.useState(null), [r, o] = g.useState(!1);
  Ae();
  const [s, a] = g.useState(""), i = g.useRef(null), c = g.useRef(null), d = g.useRef(null), f = g.useRef(null), p = g.useCallback(() => {
    o(!1), n(null), a("");
  }, []), m = g.useCallback((v) => {
    v.preventDefault();
    const w = i.current;
    if (!w?.reportValidity()) return;
    const x = w.value.trim();
    if (!x) return;
    const b = t?.submit;
    p(), b?.(x);
  }, [p, t]), h = g.useCallback((v) => {
    n(v), a(""), o(!0);
  }, []);
  return e.open = h, /* @__PURE__ */ l.jsxs(
    ht,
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
      ref: (v) => {
        v && Object.defineProperty(v, "open", {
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
              /* @__PURE__ */ l.jsxs(zn, { justify: "flex-end", gap: "sm", mt: "lg", children: [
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
function DN() {
  const e = window.document.createElement("div");
  e.dataset.island = "name-prompt", window.document.body.append(e);
  const t = {};
  Be("name-prompt", e, /* @__PURE__ */ l.jsx(ON, { controller: t }));
  const n = t.open;
  if (!n) throw new Error("Mantine name prompt failed to mount");
  return {
    request(r, o, s, a) {
      n({ titleKey: r, labelKey: o, confirmKey: s, submit: a });
    }
  };
}
let Nb = null;
const cu = /* @__PURE__ */ new Set();
function du(e) {
  Nb = e;
  for (const t of cu) t();
}
function zN(e) {
  return cu.add(e), () => {
    cu.delete(e);
  };
}
function Pb() {
  return g.useSyncExternalStore(zN, () => Nb);
}
function jl(e) {
  switch (e.fault) {
    case "duplicate":
      return u("guides.duplicate");
    case "outside":
      return u("guides.outside", { size: le(e.size) });
    case "tooMany":
      return u("guides.tooMany", { limit: le(Jp) });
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
      return u("layouts.noRoom", { count: le(e.count), limit: le(Jp) });
  }
}
const kd = (e) => u(e === "vertical" ? "guides.vertical" : "guides.horizontal");
function FN({ guide: e, outside: t, name: n, edit: r, refused: o, after: s }) {
  const a = fS(e.position), [i, c] = g.useState(a), [d, f] = g.useState(null), p = g.useRef(!1), m = (v, w) => {
    if (p.current) return;
    if (v === a) return f(null);
    const x = Hg(v);
    if (x === e.position)
      return c(a), f(null);
    const b = x === null ? u("guides.notANumber") : r({ kind: "move", guide: e, position: x });
    if (b || x === null) {
      if (w) return f(b);
      c(a), f(null), b && o(b);
      return;
    }
    p.current = !0, w && s({ ...e, position: x });
  }, h = u("guides.position", { axis: kd(e.axis) });
  return /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", align: "flex-start", className: "guide-row", "data-guide": n, "data-axis": e.axis, children: [
    /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", className: "guide-axis", children: kd(e.axis) }),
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
      Dn,
      {
        type: "button",
        size: 30,
        variant: "subtle",
        color: "gray",
        className: "guide-remove",
        title: u("guides.remove"),
        "aria-label": u("guides.removeOne", { axis: kd(e.axis), position: le(e.position) }),
        onClick: () => {
          p.current = !0;
          const v = r({ kind: "remove", guide: e });
          v ? (p.current = !1, f(v)) : s(null);
        },
        children: /* @__PURE__ */ l.jsx("i", { className: "ph ph-trash", "aria-hidden": "true" })
      }
    )
  ] });
}
function _N({ edit: e }) {
  const [t, n] = g.useState("vertical"), [r, o] = g.useState(""), [s, a] = g.useState(null);
  return /* @__PURE__ */ l.jsxs("form", { className: "guide-add", onSubmit: (i) => {
    i.preventDefault();
    const c = Hg(r), d = c === null ? u("guides.notANumber") : e({ kind: "add", axis: t, position: c });
    a(d), d || o("");
  }, children: [
    /* @__PURE__ */ l.jsx(
      Zr,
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
function BN({ edit: e, refused: t, layout: n }) {
  Ae();
  const r = Pb(), { rulers: o } = g.useSyncExternalStore(mg, Io), s = g.useRef(null), a = g.useRef(null);
  if (g.useEffect(() => {
    const m = a.current;
    if (!m || !s.current) return;
    a.current = null;
    const h = [...s.current.querySelectorAll(".guide-row")];
    (("row" in m ? h.find((x) => x.dataset.guide === m.row) : h[Math.min(m.index, h.length - 1)])?.querySelector("row" in m ? "input" : ".guide-remove") ?? s.current.querySelector("#guide-new-position"))?.focus();
  }), !r) return null;
  const { canvas: i } = r, c = Va(i), d = /* @__PURE__ */ new Map(), f = [...c].sort((m, h) => m.axis === h.axis ? m.position - h.position : m.axis === "vertical" ? -1 : 1).map((m) => {
    const h = `${m.axis}:${m.position}`, v = d.get(h) ?? 0;
    return d.set(h, v + 1), { guide: m, name: `${h}:${v}` };
  }), p = gg(i);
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
        onClick: () => Zl("rulers"),
        children: u("view.rulers")
      }
    ),
    p ? /* @__PURE__ */ l.jsx(G, { size: "xs", role: "status", children: u("guides.unreadable") }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(_N, { edit: e }, Yr()),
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
      FN,
      {
        name: h,
        guide: m,
        outside: !Ha(i, m),
        edit: e,
        refused: t,
        after: (w) => {
          a.current = w ? { row: `${w.axis}:${w.position}:0` } : { index: v };
        }
      },
      `${Yr()}:${h}`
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
  ] }, r.page);
}
function VN(e, t, n, r) {
  return Be("guide-panel", e, /* @__PURE__ */ l.jsx(BN, { edit: t, refused: n, layout: r }));
}
const rm = 1e3;
function HN(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let r = -1 / 0, o = !1, s = 0, a = null;
  const i = (p, m = !1) => {
    const h = a = { began: p };
    m || e.later(() => {
      a === h && (a = null);
    });
  }, c = (p) => r !== -1 / 0 && (o || p <= r), d = ({ timeStamp: p }) => {
    const m = e.now();
    return p > 0 && p <= m ? p : m;
  }, f = (p) => {
    let m;
    for (const h of t.values())
      h.ended !== null && p - h.ended <= rm && (!m || h.ended >= m.ended) && (m = h);
    return m;
  };
  return {
    get size() {
      return t.size + n.size;
    },
    changed(p = !1) {
      const m = ++s;
      r = e.now(), !(p && !o) && (o = !0, e.shown(() => {
        m === s && (o = !1, r = e.now());
      }));
    },
    counts(p) {
      if (p.isTrusted === !1) return !0;
      const m = d(p), h = p.pointerId ?? -1, v = p.code || p.key || "";
      switch (p.type) {
        case "pointerdown":
          a = null;
          for (const [w, x] of t)
            (x.ended === null && p.isPrimary === !0 && x.pointerType === p.pointerType || x.ended !== null && m - x.ended > rm) && t.delete(w);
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
const qN = 250, Gi = HN({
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
    }), window.setTimeout(n, qN);
  }
});
let om = !1;
function Rb() {
  if (!om) {
    om = !0;
    for (const e of ["pointerdown", "pointerup", "pointercancel", "keydown", "keyup", "click", "blur"])
      window.addEventListener(e, (t) => {
        e === "blur" && t.target !== window || Gi.counts(t) || (t.preventDefault(), t.stopImmediatePropagation());
      }, !0);
  }
}
function Tb(e, t, n = "") {
  g.useLayoutEffect(() => {
    if (e !== null)
      return Gi.changed(), () => Gi.changed(t.current);
  }, [e]), g.useLayoutEffect(() => {
    e !== null && Gi.changed(!0);
  }, [n]);
}
const Ib = () => ({ "aria-label": u("common.close"), "data-once": "" }), WN = "guides-layout", UN = { columns3: "layouts.columns3", columns12: "layouts.columns12", grid3: "layouts.grid3" }, KN = 'dialog, [role="dialog"], [role="alertdialog"]', Sl = (e) => e !== null && e.isConnected && e.closest(KN) !== null && !e.matches(":disabled");
function GN(e, t) {
  const n = () => {
    Sl(document.activeElement) || e();
  }, r = () => {
    window.setTimeout(() => {
      o && n();
    }, 0);
  };
  let o = !0;
  const s = (i) => {
    i.preventDefault(), i.stopImmediatePropagation();
  }, a = (i) => {
    o && (i.target instanceof Element && Sl(i.target) || (s(i), i.key === "Escape" ? t() : n()));
  };
  return window.addEventListener("keydown", a, !0), document.addEventListener("focusin", r, !0), document.addEventListener("focusout", r, !0), () => {
    o = !1, window.removeEventListener("keydown", a, !0), document.removeEventListener("focusin", r, !0), document.removeEventListener("focusout", r, !0);
  };
}
function YN({ canvas: e, lines: t }) {
  const { width: n, height: r } = e, o = ef(e), s = ({ axis: a, position: i }, c, d) => a === "vertical" ? /* @__PURE__ */ l.jsx("line", { className: d, x1: i, x2: i, y1: 0, y2: r }, c) : /* @__PURE__ */ l.jsx("line", { className: d, x1: 0, x2: n, y1: i, y2: i }, c);
  return /* @__PURE__ */ l.jsxs("svg", { className: "layout-preview", viewBox: `0 0 ${n} ${r}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ l.jsx("rect", { className: "layout-page", width: n, height: r }),
    o && /* @__PURE__ */ l.jsx("rect", { className: "layout-safe", x: o.left, y: o.top, width: n - o.left - o.right, height: r - o.top - o.bottom }),
    Va(e).filter((a) => Ha(e, a)).map((a, i) => s(a, i, "layout-old")),
    t.map((a, i) => s(a, i, "layout-new"))
  ] });
}
function XN({ view: e, opening: t, closing: n, waits: r, apply: o, close: s, focus: a }) {
  const { canvas: i } = e, c = g.useMemo(() => T0(i), [i]), { key: d } = c, f = ef(i), [p, m] = g.useState("columns3"), [h, v] = g.useState("page"), [w, x] = g.useState(d), [b, S] = g.useState(null), j = g.useRef(null), C = g.useRef(null);
  Tb(JSON.stringify([t, e.page, r, d]), n, `${p} ${h}`);
  const E = Va(i), I = E.filter((O) => !Ha(i, O)).length, { layout: A, result: P } = c.of(p, h), $ = gg(i), T = P instanceof tf ? jl(P) : null, B = w !== d, z = (O) => (q) => {
    O(q), x(d), S(null);
  };
  a.current = () => {
    (C.current ?? j.current?.querySelector("input[type=radio]:checked:not(:disabled)") ?? j.current?.closest("[role=dialog]"))?.focus({ preventScroll: !0 });
  }, g.useLayoutEffect(() => {
    Sl(document.activeElement) || a.current();
  });
  const _ = (O, q, F) => /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("dt", { children: q }),
    /* @__PURE__ */ l.jsx("dd", { "data-fact": O, children: F })
  ] });
  return /* @__PURE__ */ l.jsxs(me, { ref: j, gap: "md", "data-layout-key": d, onKeyDownCapture: (O) => {
    O.repeat && (O.key === "Enter" || O.key === " ") && O.preventDefault();
  }, children: [
    /* @__PURE__ */ l.jsx(an.Group, { name: "layout-name", value: p, onChange: z(m), label: u("layouts.layout"), children: /* @__PURE__ */ l.jsx(zn, { gap: "md", wrap: "wrap", mt: "xs", children: Object.keys(Zp).map((O) => /* @__PURE__ */ l.jsx(an, { value: O, label: u(UN[O]), "data-autofocus": O === p ? "" : void 0 }, O)) }) }),
    /* @__PURE__ */ l.jsx(an.Group, { name: "layout-area", value: h, onChange: z(v), label: u("layouts.area"), children: /* @__PURE__ */ l.jsxs(zn, { gap: "md", wrap: "wrap", mt: "xs", children: [
      /* @__PURE__ */ l.jsx(an, { value: "page", label: u("layouts.page") }),
      /* @__PURE__ */ l.jsx(an, { value: "safe", label: u("layouts.safe"), disabled: !f, description: f ? void 0 : u("layouts.noMargins") })
    ] }) }),
    !$ && /* @__PURE__ */ l.jsx(YN, { canvas: i, lines: A?.lines ?? [] }),
    /* @__PURE__ */ l.jsxs("dl", { className: "step-facts", children: [
      _("size", u("layouts.pageSize"), u("layouts.size", { width: le(i.width), height: le(i.height) })),
      A && _("lines", u("layouts.newLines"), le(A.lines.length)),
      A && (Zp[p].y > 1 ? _("cell", u("layouts.cell"), u("layouts.size", { width: le(A.cell.width), height: le(A.cell.height) })) : _("cell", u("layouts.column"), u("guides.readout", { position: le(A.cell.width) })))
    ] }),
    E.length > 0 && T === null && /* @__PURE__ */ l.jsx(G, { size: "sm", "data-fact": "replaces", children: [Fe("layouts.replaces", E.length), I ? Fe("layouts.outside", I) : "", u("layouts.undo")].filter(Boolean).join(" ") }),
    r && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "waits", children: u("layouts.waits") }),
    (B || b) && /* @__PURE__ */ l.jsx(G, { ref: C, size: "sm", fw: 600, role: "alert", tabIndex: -1, "data-fact": "changed", children: b ? jl(b) : u("layouts.changed") }, `alert ${d}`),
    T && /* @__PURE__ */ l.jsx(G, { size: "sm", role: "status", "data-fact": "problem", children: T }),
    /* @__PURE__ */ l.jsxs(zn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
      /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", "data-layout-cancel": !0, "data-once": !0, onClick: s, children: u("common.cancel") }),
      /* @__PURE__ */ l.jsx(te, { type: "button", "data-layout-apply": !0, "data-once": !0, disabled: T !== null, onClick: () => {
        const O = o({ kind: "layout", name: p, area: h, seen: d });
        O ? S(O) : s();
      }, children: u(E.length ? "layouts.replace" : "layouts.add") })
    ] }, `buttons ${d}`)
  ] });
}
function JN({ host: e, controller: t }) {
  Ae();
  const n = Pb(), [r, o] = g.useState(null), s = g.useRef(() => {
  });
  t.open = () => {
    const p = e.target();
    a.current = !1, p && o((m) => ({ ...p, count: (m?.count ?? 0) + 1 }));
  };
  const a = g.useRef(!1), i = () => {
    a.current = !0, o(null);
  }, c = g.useRef(!1);
  t.close = () => {
    c.current = !0, bn.flushSync(() => o(null)), c.current = !1;
  };
  const d = r && n?.page === r.page ? n : null, f = r !== null && d !== null;
  return g.useEffect(() => {
    r && !d && o(null);
  }), g.useLayoutEffect(() => {
    if (!f) return;
    const p = GN(() => s.current(), i);
    return () => {
      if (p(), Sl(document.activeElement) && !document.activeElement.closest("#layout-guides")) return;
      const m = document.getElementById(WN);
      c.current || m?.focus({ preventScroll: !0 }), (!m || document.activeElement !== m) && e.canvas.focus({ preventScroll: !0 });
    };
  }, [f]), /* @__PURE__ */ l.jsx(
    ht,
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
      closeButtonProps: Ib(),
      children: r && d && /* @__PURE__ */ l.jsx(XN, { opening: r.count, closing: a, view: d, waits: e.waits(r.target), apply: (p) => e.apply(p, r.target), close: i, focus: s }, r.count)
    }
  );
}
function ZN(e) {
  const t = window.document.createElement("div");
  t.dataset.island = "layout-guides", window.document.body.append(t);
  const n = {};
  return Rb(), Be("layout-guides", t, /* @__PURE__ */ l.jsx(JN, { host: e, controller: n })), { open: () => n.open?.(), close: () => n.close?.() };
}
function QN({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [r, o] = g.useState(!1), s = g.useRef(null), a = g.useRef(!1), i = g.useCallback(() => {
    e.closed?.(), a.current = !0, o(!1);
  }, [e]), c = g.useRef(null);
  g.useLayoutEffect(() => {
    if (r)
      return () => {
        const p = document.activeElement;
        if (!(p && p !== document.body && !p.closest("#step-question"))) {
          for (const m of [c.current, document.getElementById("canvas")])
            if (!(!(m instanceof HTMLElement) || m === document.body) && (m.focus({ preventScroll: !0 }), document.activeElement === m))
              return;
        }
      };
  }, [r]), e.show = (p, m = !1) => {
    a.current = m, p && !r && (c.current = document.activeElement), p && n(p), o(p !== null);
  }, Tb(r && t ? JSON.stringify([t.number, t.project, t.direction, t.transaction]) : null, a);
  const d = t?.direction !== "redo", f = t?.text();
  return /* @__PURE__ */ l.jsx(
    ht,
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
      closeButtonProps: Ib(),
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
            /* @__PURE__ */ l.jsxs(zn, { justify: "flex-end", gap: "sm", wrap: "wrap", children: [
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
let Mb = () => !1;
typeof window < "u" && window.addEventListener("keydown", (e) => {
  e.key !== "Escape" || e.isComposing || !Mb() || (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function eP() {
  const e = window.document.createElement("div");
  e.dataset.island = "step-question", window.document.body.append(e);
  const t = {};
  Be("step-question", e, /* @__PURE__ */ l.jsx(QN, { controller: t }));
  let n = 0, r = null;
  return t.closed = () => {
    r = null;
  }, Rb(), Mb = () => r ? (r = null, t.show?.(null, !0), !0) : !1, {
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
const Ab = "button[data-keeps-keyboard]", uu = `input, select, textarea, [contenteditable=true], [role=slider], [role=spinbutton], ${Ab}`;
function ka(e, t) {
  if (t.some((n) => n.contains(e))) return e;
  for (let n = e; n; n = n.parentElement)
    if (n.id)
      for (const r of t) {
        const o = r.querySelector(`[aria-controls="${CSS.escape(n.id)}"]`);
        if (o) return o;
      }
  return null;
}
function sm(e) {
  const t = e.getAttribute("aria-controls");
  return t ? document.getElementById(t) : null;
}
function am(e, t) {
  const n = (o) => [
    o.tagName,
    o.getAttribute("aria-label"),
    o.getAttribute("type"),
    o.getAttribute("type") === "radio" ? o.getAttribute("value") : ""
  ].join(`
`), r = n(e);
  return [...t.querySelectorAll(e.tagName)].filter((o) => n(o) === r);
}
function im(e, t) {
  const n = t.find((s) => s.contains(e));
  if (!n) return () => null;
  const { id: r } = e;
  if (e.matches(Ab)) return (s = n) => s.querySelector(`#${CSS.escape(r)}`);
  const o = am(e, n).indexOf(e);
  return (s = n) => {
    const a = r ? document.getElementById(r) : null;
    return a && s.contains(a) ? a : am(e, s)[o] ?? null;
  };
}
class tP {
  control = null;
  constructor(t) {
    const n = (r) => ka(r, t()) !== null;
    document.addEventListener("focusin", (r) => {
      const { target: o } = r;
      o instanceof HTMLElement && (this.control && !o.matches(uu) && n(o) || (this.control = o.matches(uu) && (n(o) || !o.closest("[role=dialog]")) ? o : null));
    }, !0);
    for (const r of ["pointerdown", "click"]) window.addEventListener(r, (o) => {
      o.target instanceof Node && this.control?.contains(o.target) || (this.control = null);
    }, !0);
    window.addEventListener("keydown", (r) => {
      const { control: o } = this;
      if (!o || !["Tab", "Enter", "Escape"].includes(r.key)) return;
      const s = ka(o, t()) !== o;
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
const nP = ["#properties-panel", ".page-controls", "#page-stack", "#activity-view", "#home-activity", ".project-tabs", ".status-line"];
let Fn = null, Lb = 0, fu = 0, ha = null;
const Cd = /* @__PURE__ */ new WeakMap();
function tp(e) {
  if (e.closest(".page-ghost")) return null;
  for (let t = e; t; t = t.parentElement) {
    const n = nP.find((o) => t.matches(o));
    if (n) return n;
    const r = t.id && document.querySelector(`[aria-controls="${CSS.escape(t.id)}"]`);
    if (r && !t.contains(r) && Cd.set(t, tp(r)), Cd.has(t)) return Cd.get(t) ?? null;
  }
  return null;
}
const rP = () => [...document.querySelectorAll('[role="dialog"][aria-modal="true"]')].some((e) => e.getClientRects().length > 0);
function np(e) {
  if (fu || !(e instanceof Element) || rP() && !e.closest("#home-activity button")) return;
  const t = tp(e);
  t && e.closest("button, .status-line") ? Fn = { place: t, use: ++Lb } : t !== Fn?.place && (Fn = null);
}
let pu = !1;
window.addEventListener("pointerdown", (e) => {
  pu = !0, np(e.target);
}, !0);
window.addEventListener("click", (e) => {
  const t = pu && e.detail > 0;
  pu = !1, t || np(e.target);
}, !0);
window.addEventListener("keydown", (e) => {
  ha = e.ctrlKey || e.metaKey || e.altKey && e.key !== "Tab" ? null : e.key, window.setTimeout(() => {
    ha = null;
  }, 0);
}, !0);
window.addEventListener("focusin", ({ target: e }) => {
  $b() === "tab" ? np(e) : e instanceof Element && tp(e);
}, !0);
function $b() {
  return ha === "Tab" ? "tab" : ha && /^(Arrow|Home$|End$)/.test(ha) ? "arrow" : null;
}
const oP = () => Fn !== null, sP = () => Fn?.place === ".status-line", Sr = () => Fn?.use ?? 0;
function Ob() {
  Fn = { place: ".project-tabs", use: ++Lb };
}
function Ir(e = Sr()) {
  Fn?.use === e && (Fn = null);
}
function aP() {
  Fn?.place !== ".project-tabs" && (Fn = null);
}
function Db() {
  return fu += 1, () => {
    fu -= 1;
  };
}
function Bt(e) {
  const t = Db();
  try {
    e.click();
  } finally {
    t();
  }
}
let ma = !0, hu = 0;
const Ed = /* @__PURE__ */ new WeakMap(), iP = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
window.addEventListener("pointerdown", () => {
  ma = !1, hu += 1;
}, !0);
window.addEventListener("focusin", ({ target: e }) => {
  if (!(e instanceof Element) || e.closest(iP)) return;
  const t = $b();
  t === "tab" ? ma = !0 : !t && Ed.has(e) && (ma = Ed.get(e) === hu), Ed.set(e, ma ? hu : -1);
}, !0);
function lP(e) {
  return e instanceof Element ? e.closest("#context-menu button") ? !0 : ma && e.closest("button, a[href]") !== null && !e.closest("[data-resize-handle], .rotation-handle") : !1;
}
let mu = null;
window.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || (e.repeat || (mu = e.target), !e.repeat || e.isComposing)) return;
  const t = e.target instanceof Element && e.target.closest("button, a[href]");
  e.target === mu && !(t && !t.closest('[role="dialog"][aria-modal="true"]')) || (e.preventDefault(), e.stopPropagation());
}, !0);
window.addEventListener("keyup", (e) => {
  e.key === "Enter" && (mu = null);
}, !0);
function cP(e, t, n) {
  let r = null, o = null;
  const s = (c = r) => {
    !c || r !== c || (r = null, n());
  }, a = (c, d) => {
    s();
    const f = d && t();
    d && f && (r = { by: c, control: d, value: f });
  }, i = (c, d) => {
    const f = r;
    f?.by === c && (d ? window.setTimeout(() => s(f), 400) : requestAnimationFrame(() => s(f)));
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
const dP = {
  chart: "generated.kindChart",
  table: "generated.kindTable",
  qr: "generated.kindQr"
}, zb = {
  bar: "generated.typeBar",
  column: "generated.typeColumn",
  line: "generated.typeLine",
  area: "generated.typeArea",
  pie: "generated.typePie",
  donut: "generated.typeDonut",
  scatter: "generated.typeScatter"
};
function lm(e) {
  return e === "qr" ? "data" : "csv";
}
function uP({ controller: e }) {
  Ae();
  const [t, n] = g.useState(null), [r, o] = g.useState(!1), [s, a] = g.useState("chart"), [i, c] = g.useState("csv"), [d, f] = g.useState("bar"), [p, m] = g.useState(""), [h, v] = g.useState(null), [w, x] = g.useState(""), [b, S] = g.useState(""), [j, C] = g.useState(null), [E, I] = g.useState(!1), A = g.useCallback(() => {
    o(!1), n(null), C(null), I(!1);
  }, []);
  e.open = (z) => {
    n(z), a(z.kind), c(z.mode === "replace" ? "json" : lm(z.kind)), f("bar"), m(""), v(null), x(z.spec), S(""), C(null), I(!1), o(!0);
  };
  const P = async () => {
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
      if (!b) throw new Error(u("generated.dataRequired"));
      return { spec: { kind: "qr", data: b } };
    }
    if (!h) throw new Error(u("generated.fileRequired"));
    const z = await h.text();
    return s === "chart" ? { csv: { kind: "chart", chartType: d, text: z, ...p.trim() ? { title: p.trim() } : {} } } : { csv: { kind: "table", text: z } };
  }, $ = async (z) => {
    if (z.preventDefault(), !t || E) return;
    C(null);
    let _;
    try {
      _ = await P();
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
  }, T = t?.mode === "replace", B = s === "qr" ? [{ value: "data", label: u("generated.sourceData") }, { value: "json", label: u("generated.sourceJson") }] : [{ value: "csv", label: u("generated.sourceCsv") }, { value: "json", label: u("generated.sourceJson") }];
  return /* @__PURE__ */ l.jsx(
    ht,
    {
      id: "generated-dialog",
      "data-state": r ? "open" : "closed",
      opened: r,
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
          Zr,
          {
            id: "generated-kind",
            fullWidth: !0,
            value: s,
            onChange: (z) => {
              const _ = z;
              a(_), c(lm(_)), C(null);
            },
            data: ["chart", "table", "qr"].map((z) => ({ value: z, label: u(dP[z]) }))
          }
        ),
        T ? null : /* @__PURE__ */ l.jsx(
          Zr,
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
            vc,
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
              Jr,
              {
                id: "generated-chart-type",
                label: u("generated.chartType"),
                value: d,
                onChange: (z) => f(z.currentTarget.value),
                data: vg.map((z) => ({ value: z, label: u(zb[z]) }))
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
            value: b,
            onChange: (z) => S(z.currentTarget.value),
            autoComplete: "off"
          }
        ) : null,
        i === "json" ? /* @__PURE__ */ l.jsx(
          xo,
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
        j ? /* @__PURE__ */ l.jsx(Ya, { id: "generated-error", color: "red", variant: "light", children: j }) : null,
        /* @__PURE__ */ l.jsxs(zn, { justify: "flex-end", gap: "sm", mt: "sm", children: [
          /* @__PURE__ */ l.jsx(te, { type: "button", variant: "default", onClick: A, children: u("common.cancel") }),
          /* @__PURE__ */ l.jsx(te, { id: "generated-confirm", type: "submit", loading: E, children: u(T ? "generated.replaceConfirm" : "generated.insertConfirm") })
        ] })
      ] }) })
    }
  );
}
function fP() {
  const e = window.document.createElement("div");
  e.dataset.island = "generated-dialog", window.document.body.append(e);
  const t = {};
  Be("generated-dialog", e, /* @__PURE__ */ l.jsx(uP, { controller: t }));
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
let lo, ws = { phase: "idle" };
const gu = /* @__PURE__ */ new Set();
let Yi = null;
const Jn = {
  configure(e) {
    lo = e;
  },
  subscribe(e) {
    return gu.add(e), () => {
      gu.delete(e);
    };
  },
  snapshot: () => ws,
  busy: () => ws.phase !== "idle",
  status(e) {
    Tn({ status: e });
  },
  cancel() {
    Yi?.abort();
  }
};
function Tn(e) {
  ws = { ...ws, ...e };
  for (const t of gu) t();
}
function Fb(e) {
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
async function pP() {
  if (!Jn.busy()) {
    Tn({ phase: "checking", error: void 0, note: void 0 });
    try {
      const e = await zi("check");
      lo.status(e), Tn({ phase: "idle", note: e.newer ? void 0 : "updates.current" });
    } catch (e) {
      Tn({ phase: "idle", error: Fb(e) });
    }
  }
}
function _b(e, t, n) {
  const r = t.studio?.restart;
  return !!r && e.requestId === r.requestId && t.current === (r.rolledBack ? e.current : e.target) && e.workspace === n.workspace && e.executable === n.executable && !n.tokenRequired;
}
async function hP(e) {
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
      if (_b(e, r, o)) return !0;
    } catch {
    }
  }
  return !1;
}
async function mP() {
  const e = ws.status;
  if (Jn.busy() || !e?.studio?.canInstall || !e.newer || !e.latest) return;
  if (lo.canSave && !lo.canSave()) {
    Tn({ phase: "idle", error: "updates.saveFailed", note: void 0 });
    return;
  }
  const t = [...crypto.getRandomValues(new Uint8Array(16))].map((o) => o.toString(16).padStart(2, "0")).join(""), n = new AbortController(), r = lo.failedWrites();
  Yi = n, Tn({ phase: "downloading", error: void 0, note: void 0 });
  try {
    const o = await ll(), s = { requestId: t, current: e.current, target: e.latest, workspace: o.workspace, executable: o.executable };
    if ((await zi("install", t, e.latest, n.signal)).phase !== "ready") throw new Error();
    n.signal.throwIfAborted(), Yi = null, Tn({ phase: "saving" }), await lo.save(s, r), Tn({ phase: "restarting" });
    try {
      await zi("restart", t);
    } catch (i) {
      if (i instanceof ke) throw i;
    }
    if (Tn({ phase: "reconnecting" }), await hP(s)) {
      window.location.reload();
      return;
    }
    Tn({ phase: "idle", error: "updates.reconnectFailed" });
  } catch (o) {
    await zi("cancel", t).catch(() => {
    }), lo.discard();
    const s = n.signal.aborted;
    Tn({
      phase: "idle",
      error: s ? void 0 : ws.phase === "saving" ? "updates.saveFailed" : Fb(o),
      note: s ? "updates.cancelled" : void 0
    });
  } finally {
    Yi = null;
  }
}
function gP(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
const os = { current: null }, Pi = /* @__PURE__ */ new Set();
let vu = !1;
if (typeof window < "u") {
  const e = (t) => t.code || t.key;
  window.addEventListener("keydown", (t) => {
    t.repeat || Pi.delete(e(t));
    const n = os.current?.isOpen() ?? !1;
    n && Pi.add(e(t)), vu = Pi.has(e(t)), vu && !n && t.repeat && (t.preventDefault(), t.stopImmediatePropagation());
  }, !0), window.addEventListener("keyup", (t) => {
    Pi.delete(e(t)) && !os.current?.isOpen() && t.preventDefault();
  }, !0);
}
function vP({ controller: e }) {
  const { status: t, phase: n, error: r, note: o } = g.useSyncExternalStore(Jn.subscribe, Jn.snapshot), s = t?.studio, a = n !== "idle", { colorScheme: i, setColorScheme: c } = LS(), [d, f] = g.useState(!1), [p, m] = g.useState("settings-agents");
  Ae();
  const h = g.useRef(null), v = g.useRef(null), w = g.useRef(null);
  function x(j = "settings-agents", C) {
    m(j), C && (h.current && (h.current.checked = C.follow), v.current && (v.current.value = C.language)), f(!0);
  }
  function b() {
    Jn.busy() || f(!1);
  }
  g.useLayoutEffect(() => {
    e.current = { open: x, close: b, isOpen: () => d };
  }), g.useLayoutEffect(() => {
    const j = w.current;
    if (j)
      return Object.defineProperty(j, "open", {
        configurable: !0,
        get: () => d
      }), Object.defineProperty(j, "close", {
        configurable: !0,
        value: (C) => b()
      }), () => {
        delete j.open, delete j.close;
      };
  }, [d]), g.useEffect(() => () => {
    e.current = null;
  }, [e]);
  function S(j) {
    j.preventDefault(), j.nativeEvent.submitter?.value === "cancel" && b();
  }
  return /* @__PURE__ */ l.jsx(ht, { ref: w, id: "settings-dialog", "data-state": d ? "open" : "closed", opened: d, onClose: b, title: null, withCloseButton: !1, centered: !0, size: "xl", withinPortal: !1, keepMounted: !0, keepMountedMode: "display-none", children: /* @__PURE__ */ l.jsx("form", { id: "settings-form", onSubmit: S, children: /* @__PURE__ */ l.jsxs(me, { gap: "md", children: [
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
          /* @__PURE__ */ l.jsx(Hn, { id: "setting-follow", ref: h, defaultChecked: !0, label: u("agents.followChanges") }),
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
          /* @__PURE__ */ l.jsx(Jr, { id: "setting-language", ref: v, label: /* @__PURE__ */ l.jsx("span", { "data-i18n": "settings.languageLabel", children: u("settings.languageLabel") }), defaultValue: "en", data: [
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
                Zr,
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
                  pP();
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
                  mP();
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
                onClick: Jn.cancel,
                children: u("common.cancel")
              }
            )
          ] }),
          /* @__PURE__ */ l.jsxs(je, { gap: "xs", "aria-live": "polite", hidden: !a && !r && !o, children: [
            a && /* @__PURE__ */ l.jsx(Vg, { size: "xs" }),
            /* @__PURE__ */ l.jsx(G, { id: "update-note", size: "sm", role: r ? "alert" : "status", c: r ? "red" : void 0, children: a ? u(`updates.phase.${n}`) : r ? u(r) : o ? u(o) : "" })
          ] }),
          /* @__PURE__ */ l.jsx(
            Hn,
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
function yP() {
  const e = gP("settings-dialog-mount");
  return Be("settings", e, /* @__PURE__ */ l.jsx(vP, { controller: os })), {
    open: (t, n) => os.current?.open(t, n),
    close: () => os.current?.close(),
    isOpen: () => os.current?.isOpen() ?? !1,
    ownedKey: () => vu
  };
}
const es = ["margins", "bleed"], kl = [
  "width",
  "height",
  ...es.flatMap((e) => In.map((t) => `${e}.${t}`))
], yu = () => ({ texts: {} }), Bb = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function xs(e, t) {
  if (t === "width" || t === "height") return String(e[t]);
  const [n, r] = t.split(".");
  return I0(e[n])[r];
}
function js(e, t, n) {
  return e.texts[n]?.text ?? xs(t, n);
}
function Vb(e, t) {
  if (e.bad) return !1;
  const n = e.text.trim();
  return n === t || n !== "" && t !== "" && Number(n) === Number(t);
}
function cm(e, t, n, r, o) {
  const s = xs(t, n), a = { text: r, base: e.texts[n]?.base ?? s, ...o ? { bad: o } : {} };
  Vb(a, s) ? delete e.texts[n] : e.texts[n] = a;
}
function bu(e, t, n, r) {
  const o = t.background ?? null;
  Bb(r ? null : n, o) ? delete e.background : e.background = { color: n, transparent: r, base: e.background ? e.background.base : o };
}
function Hb(e, t) {
  for (const n of kl) {
    const r = e.texts[n];
    r && Vb(r, xs(t, n)) && delete e.texts[n];
  }
  e.background && bu(e, t, e.background.color, e.background.transparent);
}
function Nd(e) {
  return !e.background && e.badColor === void 0 && Object.keys(e.texts).length === 0;
}
function Cl(e) {
  return !!(e.texts.width || e.texts.height);
}
function bP(e, t, n) {
  const r = In.map((o) => `${n}.${o}`);
  return {
    changed: r.some((o) => e.texts[o]),
    allEmpty: r.every((o) => !e.texts[o]?.bad && js(e, t, o).trim() === "")
  };
}
function wP(e, t, n) {
  const r = e.texts[n];
  if (n !== "width" && n !== "height" && !r?.bad && js(e, t, n).trim() === "") {
    const a = bP(e, t, n.split(".")[0]);
    return a.changed && !a.allEmpty ? "side" : null;
  }
  if (!r) return null;
  const o = r.text.trim(), s = Number(o);
  return n === "width" || n === "height" ? r.bad || o === "" || !Number.isFinite(s) || s <= 0 ? "dimension" : null : r.bad || !Number.isFinite(s) || s < 0 ? "inset" : null;
}
function qb(e, t) {
  return t.reduce((n, r) => {
    const { op: o, anchor: s, ...a } = rp(r, n);
    return { ...n, ...a };
  }, e);
}
function xP(e, t) {
  const n = kl.filter((r) => {
    const o = e.texts[r];
    return o && o.base !== xs(t, r);
  });
  return e.background && !Bb(e.background.base, t.background ?? null) && n.push("background"), n;
}
function Ri(e, t, n) {
  const r = In.filter((o) => !e.texts[`${n}.${o}`]?.bad).map((o) => js(e, t, `${n}.${o}`).trim());
  return r.every((o) => o === r[0]);
}
function rp(e, t) {
  const n = (s) => {
    if (!In.some((c) => e.texts[`${s}.${c}`])) return {};
    const a = Object.fromEntries(In.map((c) => [c, js(e, t, `${s}.${c}`)])), i = M0(a);
    return { [s]: i && { ...t[s], ...i } };
  }, { width: r, height: o } = e.texts;
  return {
    op: "updateCanvas",
    ...r ? { width: Number(r.text) } : {},
    ...o ? { height: Number(o.text) } : {},
    ...Cl(e) ? { anchor: e.anchor ?? "top-left" } : {},
    ...e.background ? { background: e.background.transparent ? null : e.background.color } : {},
    ...n("margins"),
    ...n("bleed")
  };
}
function jP(e, t) {
  const n = rp(e, t);
  if (!("margins" in n) && !Cl(e)) return null;
  const r = "margins" in n ? n.margins : t.margins;
  if (!r) return null;
  const o = n.width ?? t.width, s = n.height ?? t.height, a = (r.left ?? 0) + (r.right ?? 0), i = (r.top ?? 0) + (r.bottom ?? 0);
  return a >= o ? { axis: "width", total: a, size: o } : i >= s ? { axis: "height", total: i, size: s } : null;
}
function SP(e, t) {
  return structuredClone({ ...e, ...t, texts: { ...e.texts, ...t?.texts } });
}
function kP(e, t) {
  const n = e ? structuredClone(e) : yu();
  return Hb(n, t), n;
}
function dm(e) {
  const t = e && typeof e == "object" ? e.texts : null;
  return typeof t == "object" && t !== null;
}
const Ca = "assemblash-restart-v1";
function CP(e) {
  const t = JSON.stringify(e);
  if (sessionStorage.setItem(Ca, t), sessionStorage.getItem(Ca) !== t) throw new Error("could not save the view");
}
function EP() {
  const e = `${Ca}.probe`;
  try {
    sessionStorage.setItem(e, "1");
    const t = sessionStorage.getItem(e) === "1";
    return sessionStorage.removeItem(e), t;
  } catch {
    return !1;
  }
}
function Wb() {
  try {
    sessionStorage.removeItem(Ca);
  } catch {
  }
}
async function NP() {
  try {
    const e = sessionStorage.getItem(Ca);
    if (!e) return null;
    const t = JSON.parse(e);
    if (!t.identity || !Array.isArray(t.tabs) || !Array.isArray(t.runs)) return null;
    const [n, r] = await Promise.all([yg(), ll()]);
    if (!_b(t.identity, n, r)) return null;
    for (const s of t.tabs)
      if (!Array.isArray(s.selection) || !s.selection.every((a) => typeof a == "string") || typeof s.layerQuery != "string" || !["history", "properties", "activity", "layers"].includes(s.activeDock) || s.pageCanvases !== void 0 && !(Array.isArray(s.pageCanvases) && s.pageCanvases.every(Array.isArray)) || s.pan && (!Number.isFinite(s.pan.x) || !Number.isFinite(s.pan.y)) || s.zoom !== null && !Number.isFinite(s.zoom) || s.template && (!Array.isArray(s.template.batch) || !Array.isArray(s.template.values) || !s.template.values.every((a) => Array.isArray(a) && a.every((i) => typeof i == "string")))) return null;
    let o = !1;
    for (const s of t.tabs) {
      s.canvas && !dm(s.canvas) && (delete s.canvas, o = !0);
      const a = s.pageCanvases?.filter(([, i]) => dm(i));
      a && a.length !== s.pageCanvases.length && (s.pageCanvases = a, o = !0);
    }
    return { view: t, rolledBack: n.studio?.restart?.rolledBack ?? !1, canvasDropped: o };
  } catch {
    return null;
  }
}
function PP(e, t) {
  const n = new Set(t), r = e.filter((a) => !n.has(a)), o = e.findIndex((a) => n.has(a)), s = o < 0 ? r.length : e.slice(0, o).filter((a) => !n.has(a)).length;
  return [...r.slice(0, s), ...t, ...r.slice(s)];
}
const Ss = 64;
class RP {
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
    if (this.entries.length >= Ss) throw new RangeError(`at most ${Ss} tabs`);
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
function op(e) {
  const t = { projects: [], active: null };
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e.projects;
  if (!Array.isArray(n)) return t;
  const r = [];
  for (const s of n)
    if (!(typeof s != "string" || s.length === 0 || r.includes(s)) && (r.push(s), r.length === Ss))
      break;
  const o = e.active;
  return {
    projects: r,
    active: typeof o == "string" && r.includes(o) ? o : r[0] ?? null
  };
}
function TP(e, t) {
  const n = t.trim().toLocaleLowerCase();
  return e.filter((r) => !n || r.toLocaleLowerCase().includes(n));
}
function IP(e, t, n = Ss) {
  if (e.length === 0) return { kind: "empty" };
  const r = e.filter((o) => !t.includes(o));
  return t.length + r.length > n ? { kind: "tooMany", count: e.length, max: n } : { kind: "open", pages: [...e], toOpen: r, order: PP(t, e) };
}
const Pd = {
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
function MP({ host: e, controller: t, boundary: n }) {
  const [r, o] = g.useState({
    projects: [],
    query: "",
    currentProject: null,
    unreadable: []
  }), [s, a] = g.useState(""), i = g.useRef(""), [c, d] = g.useState(u("projects.searchPlaceholder")), [f, p] = g.useState(!1), [m, h] = g.useState(-1), [v, w] = g.useState(t.pageSets), x = Ae(), b = g.useRef(null), S = g.useRef(!1), j = g.useRef(void 0), C = g.useRef(r);
  C.current = r, g.useEffect(() => (t.setProjects = (M) => {
    if (C.current = M, o(M), h(-1), !M.query) {
      const N = M.currentProject ? M.projects.find((R) => R.id === M.currentProject) : void 0;
      d(N?.name ?? N?.id ?? (M.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
    }
  }, t.setCurrentProject = (M) => {
    const N = C.current, R = { ...N, currentProject: M };
    C.current = R, o(R);
    const D = M ? N.projects.find((H) => H.id === M) : void 0;
    d(D?.name ?? D?.id ?? (N.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, t.setPageSets = (M) => w(M), w(t.pageSets), t.focus = () => b.current?.focus(), t.setOpen = (M) => {
    p((N) => {
      const R = M ?? !N;
      return R && !N && (S.current = !0), R;
    }), M === !1 && h(-1);
  }, () => {
    window.clearTimeout(j.current), t.setProjects = () => {
    }, t.setCurrentProject = () => {
    }, t.setPageSets = () => {
    }, t.focus = () => {
    }, t.setOpen = () => {
    };
  }), [t]), g.useEffect(() => {
    e.openChanged?.(f), f && S.current && b.current?.focus(), S.current = !1;
  }, [f]), g.useEffect(() => {
    if (s) return;
    const M = r.currentProject ? r.projects.find((N) => N.id === r.currentProject) : void 0;
    d(M?.name ?? M?.id ?? (r.projects.length ? u("projects.searchPlaceholder") : u("projects.none")));
  }, [x]), g.useEffect(() => {
    const M = (N) => {
      (!(N.target instanceof Node) || !n.contains(N.target)) && (p(!1), h(-1));
    };
    return document.addEventListener("pointerdown", M), () => document.removeEventListener("pointerdown", M);
  }, [n]);
  function E(M) {
    p(M), M || h(-1);
  }
  function I(M) {
    const N = { ...C.current, currentProject: M.id };
    C.current = N, o(N), d(M.name ?? M.id), i.current = "", a(""), b.current && (b.current.value = ""), b.current?.blur(), E(!1), e.openProject(M.id);
  }
  function A(M) {
    i.current = M, a(M), window.clearTimeout(j.current), j.current = window.setTimeout(() => e.search(M.trim()), 150);
  }
  function P(M) {
    i.current = "", a(""), b.current && (b.current.value = ""), b.current?.blur(), E(!1), e.openPageSet(M);
  }
  const $ = TP(v, s), T = r.projects.length + $.length, B = (M) => M < r.projects.length ? `project-option-${M}` : `page-set-option-${M - r.projects.length}`;
  function z(M) {
    if (f || E(!0), T === 0) return;
    const N = M > 0 ? 0 : T - 1, R = m < 0 ? N : Math.max(0, Math.min(T - 1, m + M));
    h(R), window.requestAnimationFrame(() => {
      document.getElementById(B(R))?.scrollIntoView({ block: "nearest" });
    });
  }
  const _ = s.trim().toLocaleLowerCase(), O = r.unreadable.filter((M) => !_ || M.id.toLocaleLowerCase().includes(_)), q = r.projects.length === 0 && $.length === 0 && O.length === 0 ? r.query ? u("projects.noMatching") : u("projects.none") : "", F = f && m >= 0 && m < T ? B(m) : void 0;
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("i", { className: "ph ph-magnifying-glass", "aria-hidden": "true" }),
    /* @__PURE__ */ l.jsx(
      nt,
      {
        id: "project-search",
        "data-current-project": r.currentProject ?? "",
        ref: b,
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
          const N = b.current?.value ?? i.current;
          N !== i.current && (i.current = N, a(N));
          const R = m >= r.projects.length ? $[m - r.projects.length] : void 0;
          if (R) {
            M.preventDefault(), P(R);
            return;
          }
          const D = r.projects[m], H = N.trim().toLocaleLowerCase(), V = r.projects.find(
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
        "aria-label": u("projects.showButton"),
        "aria-controls": "project-options",
        "aria-expanded": f,
        onClick: () => {
          const M = !f;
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
        "aria-label": u("projects.optionsLabel"),
        hidden: !f,
        children: [
          f && r.projects.map((M, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `project-option-${N}`,
              className: `project-option${N === m ? " active" : ""}`,
              styles: Pd,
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
          f && O.map((M) => /* @__PURE__ */ l.jsxs(
            te,
            {
              className: "project-option project-option-unreadable",
              styles: Pd,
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
          f && $.length > 0 ? /* @__PURE__ */ l.jsx("p", { className: "project-options-heading", role: "presentation", children: u("pageSets.heading") }) : null,
          f && $.map((M, N) => /* @__PURE__ */ l.jsxs(
            te,
            {
              id: `page-set-option-${N}`,
              className: `project-option page-set-option${r.projects.length + N === m ? " active" : ""}`,
              styles: Pd,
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
          f && q ? /* @__PURE__ */ l.jsx("p", { className: "project-options-empty", children: q }) : null
        ]
      }
    )
  ] });
}
function AP(e, t) {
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
      MP,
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
function LP(e) {
  const t = window.document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function um(e) {
  return e.kind ?? "text";
}
const $P = 384;
function OP({ host: e, projectController: t }) {
  const [n, r] = g.useState([]), [o, s] = g.useState(() => /* @__PURE__ */ new Map()), [a, i] = g.useState([]), [c, d] = g.useState(""), [f, p] = g.useState([]), [m, h] = g.useState(!1), [v, w] = g.useState(!1);
  Ae();
  const [x, b] = g.useState(null), S = g.useRef([]), j = g.useRef(m);
  j.current = m;
  const C = g.useRef(null), E = g.useRef(null), I = g.useRef(null);
  function A() {
    for (const N of S.current) URL.revokeObjectURL(N);
    S.current = [];
  }
  function P() {
    const N = {};
    for (const R of n) {
      const D = o.get(R.name);
      D && (N[R.name] = D);
    }
    return N;
  }
  function $(N, R) {
    s((D) => new Map(D).set(N, R));
  }
  async function T(N, R) {
    A(), p([]);
    const D = R.previews;
    if (D && D.length === R.variants.length) {
      p(R.variants.map((L, V) => ({ variant: L, url: D[V] ?? "" })));
      return;
    }
    const H = await Promise.all(R.variants.map(async (L) => {
      const V = URL.createObjectURL(await dl(cl(N, L.name), L));
      return S.current.push(V), { variant: L, url: V };
    }));
    p(H);
  }
  async function B(N) {
    await e.guard(u("templates.downloadButton"), async (R) => {
      const D = URL.createObjectURL(await dl(cl(R, N.name), N)), H = document.createElement("a");
      H.href = D, H.download = `${N.name}.png`, H.click(), setTimeout(() => URL.revokeObjectURL(D), 1e3);
    });
  }
  async function z(N, R) {
    await e.guard(N, async (D) => {
      const H = await L0(D, R, 1, $P);
      await T(D, H), e.say(Fe("templates.renderedCount", H.variants.length, {
        what: N,
        version: le(H.templateVersion)
      }));
    });
  }
  async function _(N = null) {
    const R = e.project();
    if (s(/* @__PURE__ */ new Map()), i([]), d(""), A(), p([]), !R) {
      r([]), j.current = !1, h(!1);
      return;
    }
    const D = await A0(R), H = D.isTemplate ? D.slots : [];
    r(H), j.current = H.length > 0, h(H.length > 0);
    const L = /* @__PURE__ */ new Map();
    for (const V of H)
      um(V) === "color" && L.set(V.name, "#000000");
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
    const R = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = E.current;
    E.current = null, !(!R || !O(D)) && await e.guard(u("templates.loadValues"), async (H) => {
      if (R.name.toLowerCase().endsWith(".csv")) {
        const W = await $0(H, await R.text());
        i(W), e.say(Fe("templates.loadedVariants", W.length, { file: R.name }));
        return;
      }
      const L = JSON.parse(await R.text());
      if (!Array.isArray(L)) throw new Error(u("templates.expectedArray"));
      const V = [];
      for (const W of L) {
        const Q = W;
        if (typeof Q.name != "string") throw new Error(u("templates.missingName"));
        const ee = {};
        for (const [ue, pe] of Object.entries(Q.values ?? {})) ee[ue] = String(pe);
        V.push({ name: Q.name, values: ee });
      }
      i(V), e.say(Fe("templates.loadedVariants", V.length, { file: R.name }));
    });
  }
  async function F(N) {
    const R = N.currentTarget.files?.[0];
    N.currentTarget.value = "";
    const D = x;
    b(null);
    const H = E.current;
    E.current = null, !(!R || !D || !O(H)) && await e.guard(u("templates.importImage"), async (L) => {
      const V = await nf(L, null, R);
      $(D, V.asset.id), await e.refresh(), s((W) => new Map(W)), e.say(u("templates.importedImage", { file: R.name, slot: D }));
    });
  }
  const M = e.document()?.assets ?? [];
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
          const R = um(N), D = o.get(N.name) ?? (R === "color" ? "#000000" : "");
          return /* @__PURE__ */ l.jsxs(me, { gap: 4, "data-slot": N.name, children: [
            R === "image" ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
              /* @__PURE__ */ l.jsx(us, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: o.get(N.name) ?? "", onChange: (H) => $(N.name, H ?? ""), data: [{ value: "", label: u(M.length ? "templates.leaveAsIs" : "templates.noImages") }, ...M.map((H) => ({ value: H.id, label: H.path }))] }),
              /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "default", onClick: () => {
                b(N.name), E.current = e.project(), C.current?.click();
              }, children: u("templates.importButton") })
            ] }) : R === "color" ? /* @__PURE__ */ l.jsx(nt, { type: "color", label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }) : /* @__PURE__ */ l.jsx(nt, { label: `${N.name}${N.required ? " *" : ""}`, title: N.description ?? void 0, "data-slot": N.name, value: D, onChange: (H) => $(N.name, H.currentTarget.value) }),
            N.description && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: N.description })
          ] }, N.name);
        }) }),
        /* @__PURE__ */ l.jsx("input", { ref: C, id: "slot-image-file", type: "file", accept: "image/*,.svg", hidden: !0, onChange: (N) => {
          F(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { align: "end", wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "preview-variant", type: "button", onClick: () => {
            z(u("templates.preview"), [{ name: "preview", values: P() }]);
          }, children: u("templates.preview") }),
          /* @__PURE__ */ l.jsx(nt, { id: "variant-name", label: u("templates.variantName"), value: c, onChange: (N) => d(N.currentTarget.value) }),
          /* @__PURE__ */ l.jsx(te, { id: "add-variant", type: "button", variant: "default", onClick: () => {
            const N = c.trim();
            if (!N) {
              e.say(u("templates.variantNameRequired"), "error");
              return;
            }
            i((R) => [...R, { name: N, values: P() }]), d(""), e.say(u("templates.addedToBatch", { name: N }));
          }, children: u("templates.addToBatch") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.batch") }),
        /* @__PURE__ */ l.jsx(me, { component: "ol", id: "variant-rows", gap: "xs", m: 0, p: 0, children: a.map((N, R) => /* @__PURE__ */ l.jsx(Zt, { component: "li", withBorder: !0, p: "xs", children: /* @__PURE__ */ l.jsxs(je, { justify: "space-between", align: "flex-start", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsxs(me, { gap: 2, style: { minWidth: 0 }, children: [
            /* @__PURE__ */ l.jsx(G, { fw: 600, children: N.name }),
            /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: Object.entries(N.values).map(([D, H]) => `${D}=${H}`).join("  ") })
          ] }),
          /* @__PURE__ */ l.jsx(te, { type: "button", size: "xs", variant: "subtle", onClick: () => i((D) => D.filter((H, L) => L !== R)), children: u("templates.removeButton") })
        ] }) }, `${R}-${N.name}`)) }),
        /* @__PURE__ */ l.jsx("input", { ref: I, id: "values-file", type: "file", accept: "application/json,.json,text/csv,.csv", hidden: !0, onChange: (N) => {
          q(N);
        } }),
        /* @__PURE__ */ l.jsxs(je, { wrap: "wrap", children: [
          /* @__PURE__ */ l.jsx(te, { id: "load-values", type: "button", variant: "default", onClick: () => {
            E.current = e.project(), I.current?.click();
          }, children: u("templates.loadJson") }),
          /* @__PURE__ */ l.jsx(te, { id: "render-batch", type: "button", disabled: !a.length, onClick: () => {
            z(u("templates.renderBatch"), a);
          }, children: a.length ? Fe("templates.renderVariants", a.length) : u("templates.renderBatch") }),
          /* @__PURE__ */ l.jsx(te, { id: "clear-batch", type: "button", variant: "default", disabled: !a.length, onClick: () => i([]), children: u("templates.clear") })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
        /* @__PURE__ */ l.jsx(G, { component: "h3", fw: 600, children: u("templates.renderedVariants") }),
        /* @__PURE__ */ l.jsx("div", { id: "gallery", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(12rem, 1fr))", gap: "var(--mantine-spacing-sm)" }, children: f.map(({ variant: N, url: R }) => /* @__PURE__ */ l.jsxs(Zt, { component: "figure", withBorder: !0, p: "sm", m: 0, children: [
          /* @__PURE__ */ l.jsx("img", { src: R, alt: u("templates.variantAlt", { name: N.name }), decoding: "async", style: { display: "block", width: "100%", height: "auto" } }),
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
function DP(e) {
  const t = LP("templates-mantine-mount"), n = { current: null };
  return Be("templates", t, /* @__PURE__ */ l.jsx(OP, { host: e, projectController: n })), {
    projectChanged: async (r) => {
      await n.current?.projectChanged(r);
    },
    draft: () => n.current?.draft() ?? { values: /* @__PURE__ */ new Map(), batch: [], variantName: "" },
    setOpen: (r) => n.current?.setOpen(r),
    isVisible: () => n.current?.isVisible() ?? !1
  };
}
let Ub = () => !1;
function zP(e) {
  Ub = e;
}
function Kb() {
  return Ub();
}
function fm(e, t) {
  return !!(e?.group && t?.group && e.group.set === t.group.set);
}
const Rd = "application/x-assemblash-tab";
function FP({ images: e, id: t, revision: n }) {
  const r = g.useRef(null);
  return g.useEffect(() => {
    if (n !== null && r.current)
      return e.watch(r.current, t, `${O0(t)}?view=tab`);
  }, [e, t, n]), /* @__PURE__ */ l.jsx("span", { className: "project-tab-thumb", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx("img", { ref: r, alt: "", "data-tab-thumbnail": t, draggable: !1 }) });
}
function _P({ host: e, bind: t }) {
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
  const d = n.some((v) => v.active), f = (v) => {
    const w = n[(v + n.length) % n.length];
    w && i.current?.querySelector(`[data-tab-id="${CSS.escape(w.id)}"]`)?.focus();
  }, p = (v, w, x) => {
    const b = v.key === "ArrowLeft" ? -1 : v.key === "ArrowRight" ? 1 : 0;
    if ((b !== 0 || ["Home", "End", "Delete"].includes(v.key)) && v.stopPropagation(), b !== 0 && v.altKey && v.shiftKey) {
      v.preventDefault(), a.current = x.id, e.move(x.id, w + b);
      return;
    }
    b !== 0 ? (v.preventDefault(), f(w + b)) : v.key === "Home" || v.key === "End" ? (v.preventDefault(), f(v.key === "Home" ? 0 : n.length - 1)) : v.key === "Delete" && (v.preventDefault(), e.close(x.id));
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
        const x = v.group, b = !!x && !fm(n[w - 1], v), S = !!x && !fm(v, n[w + 1]), j = x ? u("tabs.page", { page: x.page, count: x.count, set: x.set }) : "", C = [v.name, j, v.changed ? u("tabs.changed") : ""].filter(Boolean).join(" — ");
        return /* @__PURE__ */ l.jsxs(
          "div",
          {
            className: "project-tab",
            "data-active": v.active || void 0,
            "data-changed": v.changed || void 0,
            "data-page-set": x?.set,
            "data-page-number": x?.page,
            "data-group-start": b || void 0,
            "data-group-end": S || void 0,
            "data-drop": o === w ? "before" : o === w + 1 && w === n.length - 1 ? "after" : void 0,
            draggable: !0,
            onDragStart: (E) => {
              E.dataTransfer.setData(Rd, v.id), E.dataTransfer.effectAllowed = "move";
            },
            onDragOver: (E) => {
              E.dataTransfer.types.includes(Rd) && (E.preventDefault(), E.dataTransfer.dropEffect = "move", s(h(E, w)));
            },
            onDrop: (E) => {
              const I = E.dataTransfer.getData(Rd);
              if (s(null), !I) return;
              E.preventDefault();
              const A = n.findIndex(($) => $.id === I);
              let P = h(E, w);
              A >= 0 && A < P && (P -= 1), e.move(I, P);
            },
            onDragEnd: () => s(null),
            children: [
              b && x ? /* @__PURE__ */ l.jsxs("span", { className: "project-tab-group-label", "data-group-label": x.set, title: u("tabs.groupLabel", { set: x.set }), children: [
                /* @__PURE__ */ l.jsx("i", { className: "ph ph-files", "aria-hidden": "true" }),
                x.set
              ] }) : null,
              /* @__PURE__ */ l.jsxs(
                er,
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
                    /* @__PURE__ */ l.jsx(FP, { id: v.id, revision: v.revision, images: e.images }),
                    /* @__PURE__ */ l.jsx("span", { className: "project-tab-name", children: v.name }),
                    j ? /* @__PURE__ */ l.jsx("span", { className: "sr-only", children: `, ${j}` }) : null,
                    v.changed ? /* @__PURE__ */ l.jsx("span", { className: "project-tab-marker", "data-tab-marker": v.id, role: "img", "aria-label": u("tabs.changed") }) : null
                  ]
                }
              ),
              /* @__PURE__ */ l.jsx(
                nc,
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
function BP(e, t) {
  let n = [], r = null;
  const o = (s) => {
    r = s, s(n);
  };
  return Be("project-tabs", t, /* @__PURE__ */ l.jsx(_P, { host: e, bind: o })), {
    setTabs(s) {
      n = s, r?.(s);
    }
  };
}
const VP = 3;
class HP {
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
    if (!o.moved && Math.hypot(t - this.start.x, n - this.start.y) <= VP) return;
    const s = this.stage.page(o.axis);
    if (!s) return this.cancel();
    o.moved = !0, o.pointer = { x: t, y: n }, o.position = this.stage.overRuler(o.axis, t, n) ? null : D0(o.axis === "vertical" ? t : n, s.from, s.scale, s.size), r && (this.saidRemoval = o.position === null, this.stage.draw(o));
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
const pm = 6, qP = 3, tr = 1e-6, ca = { guide: 0, margin: 1, page: 2, layer: 3 };
function Gb(e, t, n, r, o) {
  for (const s of e) {
    if (s.visible === !1 || t.has(s.id)) continue;
    const { transform: a } = s, i = a.rotation ?? 0;
    o.push(Jf({ x: a.x + n, y: a.y + r, width: a.width, height: a.height, rotation: i })), s.type === "group" && i === 0 && !a.flipHorizontal && !a.flipVertical && Gb(s.children ?? [], t, n + a.x, r + a.y, o);
  }
  return o;
}
function hm(e) {
  const t = [];
  for (const n of e.filter(({ at: r }) => Number.isFinite(r)).sort((r, o) => r.at - o.at || r.rank - o.rank)) {
    const r = t[t.length - 1];
    !r || n.at - r.at > tr ? t.push(n) : n.rank < r.rank && (t[t.length - 1] = n);
  }
  return t;
}
function mm(e, t) {
  const n = t.map(({ start: a }) => a), r = t.map(({ start: a, size: i }) => a + i), o = (a) => ({ at: a, rank: ca.layer }), s = (a) => a.filter(Number.isFinite).sort((i, c) => i - c);
  return {
    edges: hm([...e, ...n.map(o), ...r.map(o)]),
    centres: hm([...e, ...t.map(({ start: a, size: i }) => o(a + i / 2))]),
    starts: s(n),
    ends: s(r)
  };
}
function Yb({ canvas: e, layers: t, moving: n, guides: r, margins: o, view: s }) {
  const { width: a, height: i } = e, c = (b) => [0, b / 2, b].map((S) => ({ at: S, rank: ca.page })), d = c(a), f = c(i);
  if (r)
    for (const b of Va(e))
      Ha(e, b) && (b.axis === "vertical" ? d : f).push({ at: b.position, rank: ca.guide });
  const p = o ? ef(e) : null;
  if (p) {
    for (const b of [p.left, a - p.right]) d.push({ at: b, rank: ca.margin });
    for (const b of [p.top, i - p.bottom]) f.push({ at: b, rank: ca.margin });
  }
  const m = Math.max(0, s?.x ?? 0), h = Math.min(a, s ? s.x + s.width : a), v = Math.max(0, s?.y ?? 0), w = Math.min(i, s ? s.y + s.height : i), x = Gb(t, n, 0, 0, []).filter((b) => !s || b.x < h && b.x + b.width > m && b.y < w && b.y + b.height > v);
  return {
    x: mm(d, x.map((b) => ({ start: b.x, size: b.width }))),
    y: mm(f, x.map((b) => ({ start: b.y, size: b.height })))
  };
}
function El(e, t, n) {
  let r = 0, o = e.length;
  for (; r < o; ) {
    const s = r + o >> 1;
    n(e[s]) < t ? r = s + 1 : o = s;
  }
  return r;
}
const gm = (e) => e;
function Xb(e, t) {
  let n = null;
  for (const [r, { value: o, lines: s }] of e.entries()) {
    const a = El(s, o, (i) => i.at);
    for (const i of [s[a - 1], s[a]]) {
      if (!i) continue;
      const c = Math.abs(i.at - o);
      c > t || (!n || c < n.distance - tr || c <= n.distance + tr && i.rank < n.rank) && (n = { edge: r, at: i.at, distance: c, rank: i.rank });
    }
  }
  return n;
}
function wu(e, t) {
  const n = e[El(e, t - tr, (r) => r.at)];
  return n && n.at <= t + tr ? n.at : void 0;
}
function WP(e, { axis: t, at: n }) {
  const { edges: r, centres: o } = t === "vertical" ? e.x : e.y;
  return wu(r, n) !== void 0 || wu(o, n) !== void 0;
}
function vm(e, t, n, r, o) {
  const s = [0, t / 2, t], a = [r.edges, r.centres, r.edges], i = Xb(s.map((p, m) => ({ value: e + p + n, lines: a[m] })), o);
  if (i) {
    const p = i.at - (e + s[i.edge]), m = s.flatMap((h, v) => wu(a[v], e + h + p) ?? []);
    return { delta: p, at: [...new Set(m)] };
  }
  const c = e + n, d = r.ends[El(r.ends, c + o + tr, gm) - 1], f = r.starts[El(r.starts, c + t - o - tr, gm)];
  if (d !== void 0 && f !== void 0 && f - d >= t) {
    const p = d + (f - d - t) / 2;
    if (Math.abs(p - c) <= o) return { delta: p - e, at: [d, f] };
  }
  return { delta: Math.round(n) + 0, at: [] };
}
const xu = (e, t) => [
  ...e.map((n) => ({ axis: "vertical", at: n })),
  ...t.map((n) => ({ axis: "horizontal", at: n }))
];
function UP(e, t, n, r, o) {
  if (!r) return { dx: Math.round(t) + 0, dy: Math.round(n) + 0, marks: [] };
  const s = vm(e.x, e.width, t, r.x, o), a = vm(e.y, e.height, n, r.y, o);
  return { dx: s.delta, dy: a.delta, marks: xu(s.at, a.at) };
}
function KP(e, t, n, r, { ratio: o, centre: s }, a, i) {
  const c = (m, h, v, w, x) => {
    if (v === 0 || h <= 0) return null;
    const b = v > 0 ? m + h : m, S = v > 0 ? m : m + h, j = Xb((s ? [b + w, S - w] : [b + w]).map((I) => ({ value: I, lines: x.edges })), i);
    if (!j) return null;
    const C = j.edge === 0 ? j.at - b : S - j.at, E = 1 + v * C * (s ? 2 : 1) / h;
    return E * h < Math.min(1, h) ? null : { delta: C, at: j.at, distance: j.distance, factor: E };
  }, d = { x: t.includes("e") ? 1 : t.includes("w") ? -1 : 0, y: t.includes("s") ? 1 : t.includes("n") ? -1 : 0 };
  if (o && d.x && d.y && e.width > 0 && e.height > 0) {
    const m = s ? 2 : 1, h = 1 + d.x * n * m / e.width, v = 1 + d.y * r * m / e.height, w = Math.abs(h - 1) >= Math.abs(v - 1) ? h : v, x = (C, E, I) => C * (I - 1) * E / m, b = c(e.x, e.width, d.x, x(d.x, e.width, w), a.x), S = c(e.y, e.height, d.y, x(d.y, e.height, w), a.y), j = b && (!S || b.distance <= S.distance + tr) ? b : S;
    return j ? {
      dx: x(d.x, e.width, j.factor),
      dy: x(d.y, e.height, j.factor),
      marks: xu(j === b ? [j.at] : [], j === b ? [] : [j.at])
    } : { dx: n, dy: r, marks: [] };
  }
  const f = c(e.x, e.width, d.x, n, a.x), p = c(e.y, e.height, d.y, r, a.y);
  return { dx: f?.delta ?? n, dy: p?.delta ?? r, marks: xu(f ? [f.at] : [], p ? [p.at] : []) };
}
function GP(e, t) {
  return t.filter(({ axis: n, at: r }) => {
    const [o, s] = n === "vertical" ? [e.x, e.width] : [e.y, e.height];
    return Math.abs(o - r) <= tr || Math.abs(o + s - r) <= tr;
  });
}
const ju = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase();
function YP(e) {
  return e.map((t) => ({
    item: t,
    text: ju(t.label),
    extra: ju(`${t.group} ${t.keywords ?? ""}`)
  }));
}
function ym(e, t) {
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
function XP(e, t, n = 60) {
  const r = ju(t.trim()).split(/\s+/).filter(Boolean);
  if (!r.length) return e.slice(0, n).map((s) => s.item);
  const o = [];
  for (const { item: s, text: a, extra: i } of e) {
    let c = 0;
    for (const d of r)
      if (c += Math.min(ym(a, d), 4 + ym(i, d)), !Number.isFinite(c)) break;
    Number.isFinite(c) && o.push({ item: s, rank: c });
  }
  return o.sort((s, a) => s.rank - a.rank).slice(0, n).map((s) => s.item);
}
function JP(e) {
  return e === "canvas" ? u("shortcuts.canvasOnly") : e === "tabs" ? u("shortcuts.inTabs") : e === "tree" ? u("shortcuts.inTree") : e === "text" ? u("shortcuts.inText") : "";
}
function ZP() {
  return /* @__PURE__ */ l.jsxs(me, { gap: "sm", id: "shortcut-list", children: [
    bg.map(({ id: e, label: t, bindings: n }) => /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "space-between", className: "shortcut-row", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u(t) }),
      /* @__PURE__ */ l.jsx(je, { gap: 4, children: n.map(({ keys: r, scope: o }) => /* @__PURE__ */ l.jsxs("span", { className: "shortcut-binding", children: [
        JP(o),
        " ",
        /* @__PURE__ */ l.jsx(fa, { size: "sm", children: Qp(r) })
      ] }, r)) })
    ] }, e)),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.resizeHelp") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("properties.scrub") }),
    /* @__PURE__ */ l.jsxs(je, { justify: "space-between", children: [
      /* @__PURE__ */ l.jsx(G, { size: "sm", children: u("canvas.zoomLabel") }),
      /* @__PURE__ */ l.jsxs(fa, { size: "sm", children: [
        Qp("Mod"),
        " + ",
        u("shortcuts.wheel")
      ] })
    ] })
  ] });
}
function QP({ commands: e, choose: t }) {
  const [n, r] = g.useState(""), [o, s] = g.useState(0), a = g.useRef(null), i = g.useMemo(() => YP(e), [e]), c = g.useMemo(() => XP(i, n), [i, n]);
  return g.useLayoutEffect(() => {
    a.current?.children[o]?.scrollIntoView({ block: "nearest" });
  }, [o, c]), /* @__PURE__ */ l.jsxs(me, { gap: "sm", children: [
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
    /* @__PURE__ */ l.jsx("div", { id: "command-results", ref: a, role: "listbox", "aria-label": u("commands.title"), children: c.map((d, f) => /* @__PURE__ */ l.jsxs(
      er,
      {
        type: "button",
        className: "command-option",
        role: "option",
        "aria-selected": o === f,
        id: `command-option-${f}`,
        tabIndex: -1,
        "data-command-id": d.id,
        onMouseMove: () => s(f),
        onClick: () => t(d),
        children: [
          /* @__PURE__ */ l.jsx("i", { className: `ph ${d.icon}`, "aria-hidden": "true" }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "sm", truncate: !0, title: d.label, children: d.label }),
          /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", c: "dimmed", truncate: !0, children: d.group }),
          d.hint && /* @__PURE__ */ l.jsx(fa, { size: "xs", children: d.hint })
        ]
      },
      d.id
    )) }),
    !c.length && /* @__PURE__ */ l.jsx(G, { role: "status", size: "sm", c: "dimmed", children: u("commands.empty") }),
    /* @__PURE__ */ l.jsxs(je, { gap: "xs", justify: "flex-end", children: [
      /* @__PURE__ */ l.jsx(fa, { children: "↵" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("commands.choose") }),
      /* @__PURE__ */ l.jsx(fa, { children: "Esc" }),
      /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("common.close") })
    ] })
  ] });
}
function eR(e) {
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
      ht,
      {
        opened: o !== null,
        onClose: a,
        size: "lg",
        id: "command-dialog",
        transitionProps: { duration: 0 },
        title: u(o === "shortcuts" ? "shortcuts.title" : "commands.title"),
        closeButtonProps: { "aria-label": u("common.close") },
        children: o === "shortcuts" ? /* @__PURE__ */ l.jsx(ZP, {}) : o && /* @__PURE__ */ l.jsx(QP, { commands: o, choose: (i) => {
          if (i.now) {
            bn.flushSync(a), i.run();
            return;
          }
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
const qr = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ${e}`, "aria-hidden": "true" });
function Ea(e) {
  return e.name ?? (e.type === "text" ? e.text : e.type) ?? e.type;
}
function tR(e) {
  return e.type === "shape" ? { rect: "ph-square", ellipse: "ph-circle", line: "ph-line-segment", path: "ph-bezier-curve" }[rf(e) ?? ""] ?? "ph-shapes" : { text: "ph-text-t", image: "ph-image", svg: "ph-pen-nib", group: "ph-stack" }[e.type] ?? "ph-square";
}
function nR({ layer: e, offset: t, source: n }) {
  const r = g.useRef(null), o = g.useRef(n);
  o.current = n;
  const s = n && z0(e) ? F0(e, n, t) : null, [a, i] = g.useState(!1), [c, d] = g.useState(() => s ? eh(s) : null);
  return g.useEffect(() => {
    if (!r.current || typeof IntersectionObserver > "u") return;
    const f = new IntersectionObserver((p) => i(p.some((m) => m.isIntersecting)));
    return f.observe(r.current), () => f.disconnect();
  }, []), g.useEffect(() => {
    if (!s) {
      d(null);
      return;
    }
    const f = eh(s);
    if (f) {
      d(f);
      return;
    }
    if (!a) return;
    const p = n.project;
    return _0(p, s, () => {
      const m = o.current;
      return m && m.project === p ? B0(e, m, t) : null;
    }, d);
  }, [s, a]), /* @__PURE__ */ l.jsxs(oe, { ref: r, className: "layer-icon", "data-thumbnail": c ? "" : void 0, children: [
    qr(tR(e)),
    c ? /* @__PURE__ */ l.jsx("img", { className: "layer-thumb", src: c, alt: "", draggable: !1 }) : null
  ] });
}
function Ti({ name: e, label: t }) {
  return /* @__PURE__ */ l.jsx("span", { className: "layer-mark", role: "img", title: u(t), "aria-label": u(t), children: qr(e) });
}
function rR({ layer: e, finish: t }) {
  const n = g.useRef(null), r = g.useRef(!1), o = g.useRef(!1), s = (a) => {
    r.current || (r.current = !0, t(a && o.current ? n.current?.value.trim() ?? "" : null));
  };
  return g.useLayoutEffect(() => {
    n.current?.focus(), n.current?.select(), document.activeElement !== n.current && s(!1);
  }, []), /* @__PURE__ */ l.jsx(
    nt,
    {
      ref: n,
      size: "xs",
      autoFocus: !0,
      defaultValue: Ea(e),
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
function oR({ layer: e, depth: t, parent: n, offset: r, inheritedGuard: o, snapshot: s, commands: a, elementProps: i, renaming: c, startRename: d, finishRename: f, expanded: p, hasChildren: m, toggleExpanded: h }) {
  const [v, w] = g.useState(!1), [x, b] = g.useState(!1), S = g.useRef(null);
  g.useEffect(() => () => {
    S.current && clearTimeout(S.current.timer);
  }, []);
  const j = s.selectedIds.includes(e.id), C = !o && ls(e), E = o || !!ul(e), I = !o && !e.protected && !e.readOnly, A = ($, T) => {
    j || a.select(e.id, !1), a.contextMenu?.(e.id, $, T);
  }, P = () => {
    S.current && clearTimeout(S.current.timer);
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
        P();
        const T = $.clientX, B = $.clientY;
        S.current = { x: T, y: B, fired: !1, timer: setTimeout(() => {
          S.current && (S.current.fired = !0), A(T, B);
        }, 450) };
      },
      onPointerMove: ($) => {
        S.current && Math.hypot($.clientX - S.current.x, $.clientY - S.current.y) > 8 && P();
      },
      onPointerUp: P,
      onPointerCancel: P,
      onDragStart: ($) => {
        $.dataTransfer.setData("text/plain", e.id), w(!0), a.dragStarts?.(e.id);
      },
      onDragEnd: () => {
        w(!1), b(!1), a.dragEnds?.();
      },
      onDragOver: ($) => {
        $.preventDefault(), b(!0);
      },
      onDragLeave: () => b(!1),
      onDrop: ($) => {
        $.preventDefault(), b(!1);
        const T = $.dataTransfer.getData("text/plain");
        if (!T || T === e.id || !s.document) return;
        const B = De(Ne(s.document)), z = n ? B.find((q) => q.layer.id === n)?.layer : null, O = (z?.type === "group" ? z.children ?? [] : Ne(s.document)).filter((q) => q.id !== T).findIndex((q) => q.id === e.id) + 1;
        a.reorder(T, e.id, e.type === "group" ? { at: "in", parent: e.id } : n ? { at: "in", parent: n, index: O } : { at: "root", index: O });
      },
      children: /* @__PURE__ */ l.jsxs(je, { gap: 6, wrap: "nowrap", children: [
        m ? /* @__PURE__ */ l.jsx(
          Dn,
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
            children: qr(p ? "ph-caret-down" : "ph-caret-right")
          }
        ) : /* @__PURE__ */ l.jsx("span", { className: "layer-caret", "aria-hidden": "true" }),
        /* @__PURE__ */ l.jsx(nR, { layer: e, offset: r, source: s.thumbnails ?? null }),
        /* @__PURE__ */ l.jsx(oe, { style: { flex: 1, minWidth: 0 }, children: c ? /* @__PURE__ */ l.jsx(rR, { layer: e, finish: ($) => {
          f(), $ !== null && a.rename(e.id, $);
        } }) : /* @__PURE__ */ l.jsx(
          G,
          {
            component: "span",
            className: "name",
            size: "sm",
            truncate: !0,
            title: ul(e) ?? u("layers.renameHint"),
            onDoubleClick: ($) => {
              $.stopPropagation(), C && d();
            },
            children: Ea(e)
          }
        ) }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: I ? /* @__PURE__ */ l.jsx(
          Dn,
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
            children: qr(e.locked ? "ph-lock" : "ph-lock-open")
          }
        ) : e.protected ? /* @__PURE__ */ l.jsx(Ti, { name: "ph-shield-check", label: "layers.protectedMark" }) : e.readOnly ? /* @__PURE__ */ l.jsx(Ti, { name: "ph-shield", label: "layers.readOnlyMark" }) : e.locked ? /* @__PURE__ */ l.jsx(Ti, { name: "ph-lock", label: "layers.lockedMark" }) : null }),
        /* @__PURE__ */ l.jsx("span", { className: "layer-slot", children: C ? /* @__PURE__ */ l.jsx(
          Dn,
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
            children: qr(e.visible === !1 ? "ph-eye-slash" : "ph-eye")
          }
        ) : e.visible === !1 ? /* @__PURE__ */ l.jsx(Ti, { name: "ph-eye-slash", label: "layers.hiddenMark" }) : null })
      ] })
    }
  );
}
function sR({ snapshot: e, commands: t }) {
  Ae();
  const [n, r] = g.useState(null), [o, s] = g.useState({}), a = e.document ? Ne(e.document) : [], i = g.useMemo(() => {
    const h = e.query.trim().toLowerCase(), v = (b) => Ea(b).toLowerCase().includes(h) || b.type === "group" && (b.children ?? []).some(v), w = (b, S) => {
      const j = b.transform;
      return S && !j.rotation && !j.flipHorizontal && !j.flipVertical ? { x: S.x + j.x, y: S.y + j.y } : null;
    }, x = (b, S, j, C) => [...b].reverse().filter((E) => !h || v(E)).map((E) => ({
      value: E.id,
      label: Ea(E),
      layer: E,
      parent: S,
      guarded: j,
      offset: C,
      ...E.type === "group" ? { children: x(E.children ?? [], E.id, j || !ls(E), w(E, C)) } : {}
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
    if (h && !h.guarded && ls(h.layer)) {
      r(h.value);
      const v = {};
      for (let w = h.parent; w; w = c.get(w)?.parent ?? null) v[w] = !0;
      s((w) => ({ ...w, ...v }));
    }
  }
  if (n !== null) {
    let h = c.get(n);
    for (; h?.parent && (o[h.parent] ?? !0); ) h = c.get(h.parent);
    (!h || h.parent) && r(null);
  }
  const p = g.useMemo(() => Object.fromEntries([...c.keys()].map((h) => [h, o[h] ?? !0])), [c, o]), m = Xy({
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
    Ic,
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
        if (w && (h.key === "F2" && (h.preventDefault(), h.stopPropagation(), !w.guarded && ls(w.layer) && (t.renameStarts?.(w.value), r(w.value))), (h.key === "Enter" || h.key === " ") && (h.preventDefault(), h.stopPropagation(), t.select(w.value, h.shiftKey || h.ctrlKey || h.metaKey)), h.key === "F10" && h.shiftKey)) {
          h.preventDefault(), h.stopPropagation(), e.selectedIds.includes(w.value) || t.select(w.value, !1);
          const x = (v.classList.contains("layer") ? v : v.querySelector(".layer")).getBoundingClientRect();
          t.contextMenu?.(w.value, x.left + 24, x.top + 24);
        }
      },
      renderNode: ({ node: h, level: v, elementProps: w, expanded: x, hasChildren: b }) => {
        const { layer: S, parent: j, guarded: C, offset: E } = h;
        return /* @__PURE__ */ l.jsx(
          oR,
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
              t.renameStarts?.(S.id), r(S.id);
            },
            finishRename: () => r(null),
            expanded: x,
            hasChildren: b,
            toggleExpanded: () => m.toggleExpanded(S.id)
          }
        );
      }
    }
  ) : /* @__PURE__ */ l.jsx(oe, { component: "ul", id: "layers", role: "tree", "aria-label": u("layers.tab"), m: 0, p: 0, style: { listStyle: "none" }, children: /* @__PURE__ */ l.jsx(oe, { component: "li", className: `layers-empty${a.length ? " compact" : ""}`, p: "md", children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", align: "center", children: [
    /* @__PURE__ */ l.jsx(oe, { children: qr(a.length ? "ph-magnifying-glass" : "ph-stack-simple") }),
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u(a.length ? "layers.noMatching" : "layers.none") }),
    /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u(a.length ? "layers.trySearch" : "layers.emptyHint") })
  ] }) }) });
}
function aR({ snapshot: e }) {
  Ae();
  const t = [...e.history?.entries ?? []].reverse(), n = e.history?.position ?? 0, r = t.find((i) => i.position === n), o = Yr(), s = g.useMemo(() => Cb(o), [o]), a = new Map(e.document ? De(Ne(e.document)).map(({ layer: i }) => [i.id, Ea(i).slice(0, 100)]) : []);
  return /* @__PURE__ */ l.jsxs(oe, { component: "ol", id: "history", m: 0, children: [
    t.length === 0 ? /* @__PURE__ */ l.jsx(oe, { component: "li", className: "history-empty", children: /* @__PURE__ */ l.jsx(G, { size: "sm", c: "dimmed", children: u("history.empty") }) }) : null,
    t.map((i) => {
      const c = i.position > n, d = i === r, f = i.recordedAt ? new Date(i.recordedAt) : null, p = Qf({ kind: i.kind, operation: i.operation?.op }), m = i.outcome, h = [.../* @__PURE__ */ new Set([...m?.created ?? [], ...m?.changed ?? [], ...m?.removed ?? []])], v = h.length === 1 ? a.get(h[0]) : null, w = v ? `${p} · ${v}` : p, x = i.actor.detail === "reference UI" ? null : i.actor.detail, b = [ep(i.actor.kind), x].filter(Boolean).join(" · ");
      return /* @__PURE__ */ l.jsxs(
        oe,
        {
          component: "li",
          "aria-current": d ? "step" : void 0,
          className: `history-entry${c ? " undone" : ""}${d ? " current" : ""}`,
          children: [
            /* @__PURE__ */ l.jsx("span", { className: "history-position", children: i.position }),
            /* @__PURE__ */ l.jsxs("span", { className: "history-text", children: [
              /* @__PURE__ */ l.jsx(G, { component: "span", className: "history-kind", size: "sm", truncate: !0, title: w, children: p }),
              v && /* @__PURE__ */ l.jsx(G, { component: "span", size: "xs", truncate: !0, title: v, children: v }),
              /* @__PURE__ */ l.jsxs(G, { component: "span", className: "history-actor", size: "xs", truncate: !0, title: b, children: [
                b,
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
function iR({ snapshot: e, commands: t }) {
  Ae();
  const [n, r] = g.useState(e.dock ?? "properties"), [o, s] = g.useState(e.dock);
  e.dock !== o && (s(e.dock), e.dock && r(e.dock));
  const a = e.document ? De(Ne(e.document)) : [], i = a.filter((h) => e.selectedIds.includes(h.layer.id)), c = i.length > 0 && i.every((h) => {
    if (!ls(h.layer)) return !1;
    let v = h.parent;
    for (; v; ) {
      const w = a.find((x) => x.layer.id === v);
      if (!w || !ls(w.layer)) return !1;
      v = w.parent;
    }
    return !0;
  }), d = g.useRef({ editable: !1, canGroup: !1 });
  e.pressed || (d.current = { editable: c, canGroup: c && i.length > 1 });
  const { editable: f, canGroup: p } = d.current, m = (h) => {
    (h === "properties" || h === "layers" || h === "history" || h === "activity") && (r(h), t.showDock(h));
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
              disabled: bm(e.document),
              placeholder: u(bm(e.document) ? "layers.noSearch" : "layers.searchPlaceholder"),
              "aria-label": u("layers.searchPlaceholder"),
              onChange: (h) => t.setQuery(h.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsx(sR, { snapshot: e, commands: t }),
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
                    leftSection: qr("ph-stack"),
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
                    leftSection: qr("ph-trash"),
                    "data-selection-action": "context.delete",
                    onClick: (h) => t.presses.click(h.nativeEvent),
                    children: u("layers.deleteButton")
                  }
                )
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "history", id: "history-view", className: "dock-view", children: /* @__PURE__ */ l.jsx(aR, { snapshot: e }) }),
        /* @__PURE__ */ l.jsx(Mt.Panel, { value: "activity", id: "activity-view", "aria-labelledby": "activity-tab", className: "dock-view", children: n === "activity" && /* @__PURE__ */ l.jsx(Eb, { scope: "project" }) })
      ]
    }
  );
}
function bm(e) {
  return !e || Ne(e).length === 0;
}
function lR(e, t, n) {
  let r = (a) => {
  };
  function o() {
    const [a, i] = g.useState(t);
    return g.useEffect(() => (r = (c) => i({ ...c }), () => {
      r = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(iR, { snapshot: a, commands: n });
  }
  const s = Be("structure", e, /* @__PURE__ */ l.jsx(o, {}));
  return {
    setSnapshot(a, i = !1) {
      i ? bn.flushSync(() => r(a)) : r(a);
    },
    destroy: s
  };
}
function Jb(e) {
  return typeof e != "string" || !/^#[\da-f]{6}([\da-f]{2})?$/i.test(e) ? null : e.toLowerCase().replace(/^(#[\da-f]{6})ff$/, "$1");
}
function cR(e) {
  const t = /* @__PURE__ */ new Set(), n = (o) => {
    const s = Jb(o);
    s && t.add(s);
  }, r = (o) => {
    if (typeof o == "string" && n(o), o && typeof o == "object" && "stops" in o && Array.isArray(o.stops))
      for (const s of o.stops) n(s?.color);
  };
  r(e.canvas.background);
  for (const { layer: o } of De(Ne(e))) {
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
function dR(e, t) {
  const n = Jb(t);
  return n ? [n, ...e.filter((r) => r !== n)].slice(0, 8) : e;
}
let Su = [], Nl = null, Zb = null;
function Qb(e) {
  Nl !== e && (Nl = e, Zb = null);
}
function uR({ choose: e }) {
  const t = Zb ??= Nl ? cR(Nl) : [];
  return /* @__PURE__ */ l.jsx(sr.Autosize, { mah: 144, children: [["recent", Su], ["document", t]].map(([n, r]) => r.length > 0 && /* @__PURE__ */ l.jsxs(me, { gap: 4, mb: 4, "data-swatches": n, children: [
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u(n === "recent" ? "paint.recent" : "paint.document") }),
    /* @__PURE__ */ l.jsx(je, { gap: 4, role: "group", "aria-label": u(n === "recent" ? "paint.recent" : "paint.document"), children: r.map((o) => /* @__PURE__ */ l.jsx(
      Lo,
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
let ew = null;
function wm(e) {
  ew = e;
}
let tw = null;
function xm(e) {
  tw = e;
}
const dr = /* @__PURE__ */ new Map(), Xi = /* @__PURE__ */ new Set();
function fR() {
  dr.clear(), Xi.clear();
}
function pR(e, t) {
  try {
    return nw(JSON.parse(e), t);
  } catch {
    return !1;
  }
}
function hR(e, t) {
  const n = dr.get(e);
  return n?.sent && (ts(t) !== n.from || pR(n.json, t)) && dr.delete(e), dr.get(e) ?? null;
}
const jm = /^#[\da-f]{6}(?:[\da-f]{2})?$/i;
function ts(e) {
  return typeof e == "string" ? e : JSON.stringify(e, null, 2);
}
function Pl(e) {
  return Array.isArray(e) ? `[${e.map(Pl).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map(
    (t) => `${JSON.stringify(t)}:${Pl(e[t])}`
  ).join(",")}}` : JSON.stringify(e);
}
function nw(e, t) {
  if (typeof e == "string" && typeof t == "string") {
    const n = (r) => {
      const o = /^#([\da-f]{6})([\da-f]{2})?$/i.exec(r);
      return o ? `${o[1].toLowerCase()}${(o[2] ?? "ff").toLowerCase()}` : r;
    };
    return n(e) === n(t);
  }
  return Pl(e) === Pl(t);
}
function rw({ id: e, label: t, value: n, className: r, compact: o = !1, disabled: s = !1, onCommit: a, badText: i, onBadText: c, clear: d }) {
  Ae();
  const f = typeof n == "string" ? n : "#000000", [p] = g.useState(() => c ? null : hR(e, n)), [m, h] = g.useState(!p && !(Xi.has(e) && !c) && (typeof n == "string" || i !== void 0) ? "solid" : "json"), [v, w] = g.useState(i ?? f), [x, b] = g.useState(p?.json ?? ts(n)), [S, j] = g.useState(i !== void 0 || p !== null), [C, E] = g.useState(p && !p.sent && p.from !== ts(n) ? u("paint.jsonOlder") : ""), [I, A] = g.useState(o && tw === e), [P, $] = g.useState(!1), [T, B] = g.useState(ew !== `${e}-solid`), z = g.useRef(!1), _ = g.useRef(!1);
  g.useEffect(() => {
    const N = () => {
      _.current = !1;
    };
    return window.addEventListener("pointerdown", N, !0), () => window.removeEventListener("pointerdown", N, !0);
  }, []), g.useEffect(() => {
    c?.(m === "solid" && !jm.test(v.trim()) ? v : void 0);
  }, [m, v]);
  function O(N) {
    let R = N.trim();
    if (!jm.test(R)) {
      j(!0);
      return;
    }
    j(!1), typeof n == "string" && /^#[\da-f]{6}$/i.test(n) && /^#([\da-f]{6})ff$/i.test(R) && (R = R.slice(0, 7)), E(""), z.current && (z.current = !1, Su = dR(Su, R), a(R));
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
    const R = N;
    j(!1);
    const D = dr.get(e);
    D && Object.assign(D, { sent: !0, from: ts(n) }), a(R);
  }
  const F = /* @__PURE__ */ l.jsxs(me, { gap: "xs", className: "paint-input", "data-paint-editor": e, "data-unapplied-paint": S || void 0, children: [
    /* @__PURE__ */ l.jsx(
      Zr,
      {
        "aria-label": t,
        value: m,
        onChange: (N) => {
          N === "solid" && dr.delete(e), N === "json" ? Xi.add(e) : Xi.delete(e), h(N);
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
          Ja,
          {
            id: `${e}-solid`,
            classNames: r ? { input: r } : void 0,
            label: t,
            value: v,
            format: "hexa",
            fixOnBlur: !1,
            withPicker: T,
            onPointerDown: () => B(!0),
            disabled: s,
            onInput: () => {
              Kb() && (z.current = !0);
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
              Dn,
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
      P && !s && /* @__PURE__ */ l.jsx(uR, { choose: (N) => {
        z.current = !0, w(N), O(N), $(!1);
      } })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsx(
        xo,
        {
          id: `${e}-json`,
          classNames: { input: r ? `${r} paint-json` : "paint-json" },
          label: t,
          value: x,
          onChange: (N) => {
            b(N.currentTarget.value);
            const R = N.currentTarget.value, D = R !== ts(n);
            j(D), D && !c ? dr.set(e, { json: R, from: dr.get(e)?.from ?? ts(n), sent: !1 }) : dr.delete(e);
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
  if (!o) return F;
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
          Dn,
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
let mR = 0;
function ow(e, t) {
  return Be(`paint-${++mR}`, e, /* @__PURE__ */ l.jsx(rw, { ...t }));
}
let sw = 0;
function Lc(e) {
  return JSON.stringify([e.project, e.document, e.layer]);
}
function aw(e) {
  const t = e.runs.every(Cu) && e.runs.map((n) => n.text).join("") === e.text;
  return { capture: structuredClone(e), rows: e.runs.map((n) => ({ key: ++sw, raw: structuredClone(n), legacy: !t || !Cu(n) })), error: "", pending: !1 };
}
function ku(e = "") {
  return { key: ++sw, raw: { text: e } };
}
function Ji(e) {
  return !e.legacy && !!e.raw && typeof e.raw == "object" && !Array.isArray(e.raw) && typeof e.raw.text == "string";
}
function Cu(e) {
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
  return !(n != null && !gR(n));
}
function gR(e) {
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
function vR(e, t, n) {
  const r = structuredClone(e);
  return n === void 0 ? delete r[t] : r[t] = structuredClone(n), r;
}
function ns(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Td(e, t) {
  return Object.fromEntries(Object.entries(structuredClone(e)).filter(([n]) => !t.includes(n)));
}
function Sm(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (!ns(r) || typeof r.offset != "number" || !Number.isFinite(r.offset)) continue;
    const o = r.offset;
    t.has(o) && n.add(o), t.set(o, r);
  }
  for (const r of n) t.delete(r);
  return t;
}
function yR(e, t) {
  if (!ns(e) || !ns(t) || e.kind !== t.kind || !["linear", "radial"].includes(String(t.kind))) return structuredClone(t);
  const n = t.kind === "radial", r = {
    ...Td(e, n ? ["kind", "center", "radius", "stops"] : ["kind", "angle", "stops"]),
    ...structuredClone(t)
  };
  if (Array.isArray(e.stops) && Array.isArray(t.stops)) {
    const o = Sm(e.stops), s = Sm(t.stops);
    r.stops = t.stops.map((a) => {
      if (!ns(a) || typeof a.offset != "number" || !s.has(a.offset)) return structuredClone(a);
      const i = o.get(a.offset);
      return { ...i ? Td(i, ["offset", "color", "alpha"]) : {}, ...structuredClone(a) };
    });
  }
  if (n && ns(e.center)) {
    const o = Td(e.center, ["x", "y"]);
    ns(t.center) ? r.center = { ...o, ...structuredClone(t.center) } : !Object.hasOwn(t, "center") && Object.keys(o).length && (r.center = { ...o, x: 0.5, y: 0.5 });
  }
  return r;
}
function Eu(e) {
  return JSON.stringify(e.rows.map((t) => t.raw)) !== JSON.stringify(e.capture.runs);
}
function bR(e) {
  if (!Eu(e)) return null;
  const t = e.rows.map((r) => structuredClone(r.raw)), n = { op: "update", id: e.capture.layer, runs: t };
  if (t.length && e.rows.every(Ji) && t.every(Cu)) {
    const r = t.map((o) => o.text).join("");
    r !== e.capture.text && Object.assign(n, { text: r });
  }
  return n;
}
const Id = /* @__PURE__ */ new Set();
function wR(e) {
  Ae();
  const [, t] = g.useState(0);
  g.useEffect(() => {
    const b = () => t((S) => S + 1);
    return Id.add(b), b(), () => {
      Id.delete(b);
    };
  }, []);
  const n = g.useRef(null), r = Lc(e.capture), o = e.drafts.get(r), s = e.disabled || !!o?.reconcile || !!o?.pending, a = e.now(), i = !!o && (o.capture.version !== a.version || (o.capture.revision ?? a.revision) !== (a.revision ?? o.capture.revision)), c = (b, S) => {
    const j = o?.pending === b, C = !!o?.pending || !!o?.error;
    return {
      ...C ? { "data-keeps-keyboard": !0 } : {},
      ...j ? { "aria-busy": !0 } : {},
      ...o?.pending || S ? { "aria-disabled": !0, "data-disabled": !0 } : {},
      // Mantine draws the wait, but it also disables the button.
      loading: j,
      renderRoot: (E) => /* @__PURE__ */ l.jsx("button", { ...E, disabled: S && !C })
    };
  }, d = () => {
    for (const b of Id) b();
  }, f = (b, S = !1) => requestAnimationFrame(() => {
    const j = n.current ?? [...document.querySelectorAll("[data-runs-editor]")].find((E) => E.dataset.runsIdentity === r), C = document.activeElement;
    S && C && C !== document.body || j?.querySelector(b)?.focus();
  }), p = (b) => {
    e.drafts.set(r, b), d();
  }, m = () => {
    p(aw(e.capture)), f("#runs-add");
  }, h = (b, S, j) => {
    if (!o || s) return;
    const C = o.rows[b];
    Ji(C) && (C.raw = vR(C.raw, S, j), o.error = "", p(o));
  };
  async function v() {
    if (!o || e.disabled || o.pending || o.reconcile || !Eu(o)) return;
    o.pending = "apply", o.error = "", p(o);
    const b = await e.submit(o);
    o.pending = !1, b.status === "applied" ? e.drafts.delete(r) : (o.error = b.error, o.reconcile = b.status === "committed" || b.status === "unknown"), d(), f(b.status === "applied" ? "#runs-edit" : "#runs-error", !0);
  }
  async function w() {
    if (!o || o.pending) return;
    o.pending = "reload", p(o);
    const b = await e.reload();
    b ? (o.pending = !1, o.error = b, p(o), f("#runs-error", !0)) : f("textarea[data-run-text], #runs-add", !0);
  }
  function x(b, S, j, C, E) {
    const I = b[j], A = I != null, P = `run-${o.rows[S].key}-${j}`, $ = `${u("runs.row", { number: S + 1 })}: ${u(C)}`;
    return /* @__PURE__ */ l.jsxs(me, { gap: 4, style: { minWidth: 0 }, children: [
      /* @__PURE__ */ l.jsx(
        us,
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
      j === "fontFamily" ? /* @__PURE__ */ l.jsx(yN, { host: e.fonts, label: $, value: String(A ? I : E), disabled: s || !A, onCommit: (T) => h(S, j, T) }) : j === "fontStyle" ? /* @__PURE__ */ l.jsx(
        us,
        {
          id: P,
          "aria-label": $,
          size: "xs",
          value: String(A ? I : E),
          disabled: s || !A,
          data: [{ value: "normal", label: u("runs.normal") }, { value: "italic", label: u("runs.italic") }],
          onChange: (T) => h(S, j, T)
        }
      ) : /* @__PURE__ */ l.jsx(
        nt,
        {
          id: P,
          "aria-label": $,
          size: "xs",
          type: "number",
          value: String(A ? I : E),
          disabled: s || !A,
          onChange: (T) => {
            const B = T.currentTarget.value;
            h(S, j, B === "" ? "" : Number(B));
          }
        }
      )
    ] }, j);
  }
  return /* @__PURE__ */ l.jsx("div", { ref: n, className: "runs-editor", "data-runs-editor": !0, "data-runs-identity": r, onKeyDown: (b) => b.stopPropagation(), children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
    /* @__PURE__ */ l.jsx(G, { fw: 600, children: u("runs.title") }),
    /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", children: u("runs.help") }),
    o ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      i && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", role: "status", children: u("runs.conflict") }),
      /* @__PURE__ */ l.jsx(At, { "aria-label": u("runs.title"), style: { tableLayout: "fixed", width: "100%" }, children: /* @__PURE__ */ l.jsx(At.Tbody, { children: o.rows.map((b, S) => /* @__PURE__ */ l.jsx(At.Tr, { "data-run-row": b.key, children: /* @__PURE__ */ l.jsx(At.Td, { style: { padding: "8px 0" }, children: /* @__PURE__ */ l.jsxs(me, { gap: "xs", children: [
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
                disabled: s || S + j < 0 || S + j >= o.rows.length,
                onClick: () => {
                  [o.rows[S], o.rows[S + j]] = [o.rows[S + j], o.rows[S]], p(o), f(`[data-run-row="${b.key}"] textarea`);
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
                  o.rows.splice(S, 1), p(o), f(o.rows.length ? `[data-run-row="${o.rows[Math.min(S, o.rows.length - 1)].key}"] textarea` : "#runs-add");
                },
                children: u("runs.delete")
              }
            )
          ] })
        ] }),
        Ji(b) ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(
            xo,
            {
              "data-run-text": !0,
              "aria-label": `${u("runs.text")}: ${S + 1}`,
              label: u("runs.text"),
              value: b.raw.text,
              autosize: !0,
              minRows: 2,
              disabled: s,
              onChange: (j) => h(S, "text", j.currentTarget.value)
            }
          ),
          /* @__PURE__ */ l.jsxs(gr, { cols: 2, spacing: "xs", children: [
            x(b.raw, S, "fontFamily", "editor.fontFamily", e.layer.fontFamily),
            x(b.raw, S, "fontSize", "properties.fontSize", e.layer.fontSize),
            x(b.raw, S, "fontWeight", "properties.weight", e.layer.fontWeight ?? 400),
            x(b.raw, S, "fontStyle", "properties.style", e.layer.fontStyle ?? "normal"),
            x(b.raw, S, "letterSpacing", "properties.letterSpacing", e.layer.letterSpacing ?? 0)
          ] }),
          /* @__PURE__ */ l.jsx(
            us,
            {
              size: "xs",
              label: u("properties.colour"),
              "aria-label": `${u("runs.fillMode")}: ${S + 1}`,
              "data-run-fill-mode": !0,
              value: Object.hasOwn(b.raw, "color") ? b.raw.color === null ? "none" : "value" : "inherit",
              disabled: s,
              data: [{ value: "inherit", label: u("runs.inherit") }, { value: "none", label: u("runs.noFill") }, { value: "value", label: u("runs.override") }],
              onChange: (j) => h(S, "color", j === "inherit" ? void 0 : j === "none" ? null : e.layer.color ?? "#000000")
            }
          ),
          Object.hasOwn(b.raw, "color") && b.raw.color !== null && /* @__PURE__ */ l.jsx(
            rw,
            {
              id: `run-${b.key}-paint`,
              label: `${u("properties.colour")}: ${S + 1}`,
              value: b.raw.color,
              disabled: s,
              onCommit: (j) => h(S, "color", yR(o.rows[S].raw.color, j))
            },
            `${b.key}-${typeof b.raw.color}`
          )
        ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
          /* @__PURE__ */ l.jsx(G, { size: "xs", c: "orange", children: u("runs.unsupported") }),
          /* @__PURE__ */ l.jsx(xo, { "aria-label": `${u("runs.raw")}: ${S + 1}`, value: JSON.stringify(b.raw, null, 2), readOnly: !0, autosize: !0, maxRows: 6 })
        ] })
      ] }) }) }, b.key)) }) }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-add", size: "xs", variant: "light", disabled: s, onClick: () => {
          const b = ku(o.rows.length === 0 && o.capture.runs.length === 0 ? o.capture.text : "");
          o.rows.push(b), p(o), f(`[data-run-row="${b.key}"] textarea`);
        }, children: u("runs.add") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-clear", size: "xs", variant: "light", disabled: s || !o.rows.length, onClick: () => {
          o.rows = [], p(o), f("#runs-add");
        }, children: u("runs.clear") }),
        o.rows.some((b) => !Ji(b)) && /* @__PURE__ */ l.jsx(te, { id: "runs-replace", size: "xs", variant: "light", disabled: s, onClick: () => {
          const b = ku(o.capture.text);
          o.rows = [b], p(o), f(`[data-run-row="${b.key}"] textarea`);
        }, children: u("runs.replace") })
      ] }),
      o.error && /* @__PURE__ */ l.jsx(G, { id: "runs-error", role: "alert", tabIndex: -1, size: "xs", c: "red", children: o.error }),
      (o.error || i) && /* @__PURE__ */ l.jsx(te, { id: "runs-reload", size: "xs", variant: "light", ...c("reload", !1), onClick: () => {
        w();
      }, children: u("runs.reload") }),
      /* @__PURE__ */ l.jsxs(je, { gap: "xs", children: [
        /* @__PURE__ */ l.jsx(te, { id: "runs-apply", size: "xs", ...c("apply", e.disabled || !!o.reconcile || !Eu(o)), onClick: () => {
          v();
        }, children: u("runs.apply") }),
        /* @__PURE__ */ l.jsx(te, { id: "runs-cancel", size: "xs", variant: "default", disabled: !!o.pending, onClick: () => {
          e.drafts.delete(r), d(), f("#runs-edit");
        }, children: u("runs.cancel") })
      ] })
    ] }) : /* @__PURE__ */ l.jsx(te, { id: "runs-edit", size: "xs", variant: "light", disabled: e.disabled, onClick: m, children: u("runs.edit") })
  ] }) });
}
let xR = 0;
function jR(e, t) {
  return Be(`text-runs-${++xR}`, e, /* @__PURE__ */ l.jsx(wR, { ...t }));
}
function SR({ assets: e, value: t, disabled: n = !1, onChange: r, onUpload: o }) {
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
      Jr,
      {
        id: "canvas-background-image",
        label: u("canvas.backgroundImage"),
        value: i?.asset ?? "",
        data: f,
        disabled: n,
        onChange: (p) => {
          const m = p.currentTarget.value, h = m ? { asset: m, fit: i?.fit ?? "fill" } : null;
          c(h), r(h);
        }
      }
    ),
    /* @__PURE__ */ l.jsx(
      Jr,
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
          c(m), r(m);
        }
      }
    ),
    /* @__PURE__ */ l.jsxs(je, { align: "end", gap: "xs", children: [
      /* @__PURE__ */ l.jsx(
        vc,
        {
          id: "canvas-background-upload",
          label: u("canvas.backgroundImageUpload"),
          accept: "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,.svg",
          fileInputProps: { id: "canvas-background-upload-input" },
          value: s,
          onChange: (p) => {
            a(p), p && o(p);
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
let kR = 0;
function CR(e, t) {
  return Be(
    `canvas-image-${++kR}`,
    e,
    /* @__PURE__ */ l.jsx(SR, { ...t })
  );
}
const ER = [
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
function NR({ value: e, disabled: t, onChange: n }) {
  return Ae(), /* @__PURE__ */ l.jsx(
    an.Group,
    {
      id: "canvas-anchor-group",
      name: "canvas-anchor",
      value: e,
      onChange: (r) => n(r),
      children: /* @__PURE__ */ l.jsx(gr, { cols: 3, className: "canvas-size-anchor-grid", children: ER.map((r) => /* @__PURE__ */ l.jsx(
        an,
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
function PR(e, t, n, r) {
  let o = (i, c) => {
  };
  function s() {
    const [i, c] = g.useState(t), [d, f] = g.useState(n);
    return g.useEffect(() => (o = (p, m) => {
      c(p), f(m);
    }, () => {
      o = () => {
      };
    }), []), /* @__PURE__ */ l.jsx(NR, { value: i, disabled: d, onChange: r });
  }
  const a = Be("canvas-anchor-picker", e, /* @__PURE__ */ l.jsx(s, {}));
  return { setState: (i, c) => o(i, c), destroy: a };
}
function RR(e, t, n, r) {
  const o = r.altKey ? 0.1 : r.shiftKey ? 10 : 1, s = e + Math.trunc(t / 3) * (n.step ?? 1) * o;
  return Math.max(n.min ?? -1 / 0, Math.min(n.max ?? 1 / 0, Number(s.toFixed(6))));
}
function TR(e, t, n, r, o) {
  const s = n.value, a = n.valueAsNumber;
  if (!Number.isFinite(a) || n.disabled || e.button !== 0 || !e.isPrimary) return () => {
  };
  e.preventDefault();
  const i = new AbortController(), c = { signal: i.signal }, d = (m) => {
    i.signal.aborted || (i.abort(), delete t.dataset.scrubbing, t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), !m || !n.isConnected || n.disabled || n.valueAsNumber === a ? n.value = s : o(n.value));
  }, f = () => d(!1), p = (m) => {
    if (m.pointerId !== e.pointerId) return;
    const h = m.clientX - e.clientX;
    n.value = Math.abs(h) < 3 ? s : String(RR(a, h, r, m));
  };
  return t.dataset.scrubbing = "", t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", p, c), t.addEventListener("pointerup", (m) => {
    m.pointerId === e.pointerId && (p(m), d(!0));
  }, c), t.addEventListener("lostpointercapture", f, c), t.addEventListener("pointercancel", f, c), window.addEventListener("blur", f, c), window.addEventListener("keydown", (m) => {
    m.key === "Escape" && (m.preventDefault(), m.stopImmediatePropagation(), f());
  }, { ...c, capture: !0 }), f;
}
const fs = (e) => typeof e == "function" ? e() : e, km = "form, .slot-row";
function IR(e) {
  Ae();
  const t = fs(e.label), n = e.title === void 0 ? void 0 : fs(e.title), r = g.useRef(!1), o = () => {
    Kb() && (r.current = !0);
  }, s = g.useRef(null), a = g.useRef(null);
  g.useEffect(() => () => a.current?.(), []);
  const i = g.useRef(e.value), c = (h) => {
    r.current = !1, i.current = h, e.onCommit(h);
  }, d = (h) => {
    if (r.current) {
      if (e.type !== "number" || h.value !== "" || h.closest(km)) return c(h.value);
      r.current = !1, h.value = i.current;
    }
  }, f = (h) => {
    h.key !== "Escape" || !r.current || h.nativeEvent.isComposing || h.currentTarget.closest(km) || (r.current = !1, h.currentTarget.value = i.current);
  }, p = (h) => {
    r.current = !0, h.nativeEvent.type === "change" && d(h.currentTarget);
  };
  if (e.options)
    return /* @__PURE__ */ l.jsx(
      Jr,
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
        data: e.options.map((h) => ({ value: h.value, label: fs(h.label) })),
        classNames: e.className ? { input: e.className } : void 0,
        onChange: (h) => c(h.currentTarget.value)
      }
    );
  if (e.type === "textarea")
    return /* @__PURE__ */ l.jsx(
      xo,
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
        onInput: o,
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
        !s.current || !e.scrub || (a.current?.(), a.current = TR(h.nativeEvent, h.currentTarget, s.current, e.scrub, c));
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
      onInput: o,
      onChange: p,
      onBlur: (h) => d(h.currentTarget),
      onKeyDown: (h) => {
        f(h), h.key === "Enter" && (h.preventDefault(), d(h.currentTarget));
      }
    }
  );
}
function MR(e) {
  Ae();
  const t = fs(e.label), n = e.title === void 0 ? void 0 : fs(e.title), r = /* @__PURE__ */ l.jsx(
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
  return e.tooltip ? /* @__PURE__ */ l.jsx($o, { label: t, openDelay: 350, position: "bottom", withArrow: !0, children: r }) : r;
}
let sp = 0;
function AR(e) {
  Ae();
  const [t, n] = g.useState(e.checked);
  return g.useEffect(() => {
    n(e.checked);
  }, [e.checked]), /* @__PURE__ */ l.jsx(
    Hn,
    {
      id: e.id,
      label: fs(e.label),
      checked: t,
      disabled: e.disabled,
      classNames: e.className ? { input: e.className } : void 0,
      onChange: (r) => {
        n(r.currentTarget.checked), e.onChange(r.currentTarget.checked);
      }
    }
  );
}
function ga(e, t) {
  return Be(`inspector-checkbox-${++sp}`, e, /* @__PURE__ */ l.jsx(AR, { ...t }));
}
function Qt(e, t) {
  return Be(`inspector-field-${++sp}`, e, /* @__PURE__ */ l.jsx(IR, { ...t }));
}
function kt(e, t) {
  return Be(`inspector-button-${++sp}`, e, /* @__PURE__ */ l.jsx(MR, { ...t }));
}
const Cm = {
  brightness: "brightness(1.45)",
  contrast: "contrast(2)",
  saturation: "saturate(0.1)",
  blur: "blur(2px)",
  dropShadow: "drop-shadow(3px 4px 2px #172033aa)",
  hueRotate: "hue-rotate(135deg)",
  invert: "invert(1)",
  grain: "none"
};
function Em({ blend: e = "normal", effect: t }) {
  return /* @__PURE__ */ l.jsxs("div", { "aria-hidden": "true", style: {
    width: "100%",
    height: 38,
    position: "relative",
    isolation: "isolate",
    borderRadius: 4,
    background: "linear-gradient(115deg,#273760 0%,#488bc5 52%,#c9e6d7 100%)",
    filter: t && t !== "dropShadow" ? Cm[t] : void 0
  }, children: [
    /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: "10% 18%",
      borderRadius: "100% 20% 85% 20%",
      background: "linear-gradient(135deg,#ffd25c,#dc3952)",
      mixBlendMode: e,
      filter: t === "dropShadow" ? Cm.dropShadow : void 0
    } }),
    t === "grain" && /* @__PURE__ */ l.jsx("div", { style: {
      position: "absolute",
      inset: 0,
      background: "radial-gradient(#fff9 15%, transparent 36%) 0 0/3px 3px, radial-gradient(#0008 12%, transparent 35%) 0 0/5px 5px"
    } })
  ] });
}
function LR(e) {
  Ae();
  const [t, n] = g.useState(!1), r = u(e.kind === "blend" ? "blend.preview" : "effects.preview");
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
            children: r
          }
        ) }),
        /* @__PURE__ */ l.jsx(dn.Dropdown, { "aria-label": r, children: /* @__PURE__ */ l.jsxs(sr.Autosize, { mah: "min(25rem, 65dvh)", children: [
          e.kind === "effects" && /* @__PURE__ */ l.jsx(G, { size: "xs", c: "dimmed", mb: "xs", children: u("effects.sampleHint") }),
          /* @__PURE__ */ l.jsx(gr, { cols: 3, spacing: 4, children: (e.kind === "blend" ? wg : pa).map((o) => {
            const s = e.kind === "blend" ? u(`blend.${o}`) : u(`effects.${o}`);
            return /* @__PURE__ */ l.jsx(
              Zt,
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
                  e.kind === "blend" ? /* @__PURE__ */ l.jsx(Em, { blend: o }) : /* @__PURE__ */ l.jsx(Em, { effect: o }),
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
let $R = 0;
function iw(e, t) {
  const n = document.createElement("div");
  return e.append(n), Be(`appearance-${++$R}`, n, /* @__PURE__ */ l.jsx(LR, { ...t }));
}
function OR({ state: e, onClose: t }) {
  Ae(), g.useEffect(() => {
    e.open && document.querySelector("#context-menu button[role=menuitem]:not(:disabled)")?.focus();
  }, [e.open, e.items]);
  const n = g.useRef(null);
  return g.useLayoutEffect(() => {
    const r = n.current;
    r && (r.style.top = `${Math.max(8, Math.min(e.y, window.innerHeight - r.offsetHeight - 8))}px`, r.style.left = `${Math.max(8, Math.min(e.x, window.innerWidth - r.offsetWidth - 8))}px`);
  }, [e]), /* @__PURE__ */ l.jsx(
    Zt,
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
      children: /* @__PURE__ */ l.jsx(me, { gap: 4, children: e.items.map((r, o) => r.kind === "separator" ? /* @__PURE__ */ l.jsx(gc, { role: "separator" }, `separator-${o}`) : /* @__PURE__ */ l.jsx(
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
function DR(e) {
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
    }), []), /* @__PURE__ */ l.jsx(OR, { state: a, onClose: () => r({ ...n, open: !1 }) });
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
const Dr = 200, lw = "assemblash-home-v1";
function zR() {
  try {
    const e = JSON.parse(localStorage.getItem(lw) ?? "null");
    return { sort: e?.sort === "name" ? "name" : "modified", templatesOnly: e?.templatesOnly === !0 };
  } catch {
    return { sort: "modified", templatesOnly: !1 };
  }
}
function ap(e) {
  return JSON.stringify([e.projects, e.unreadable]);
}
class FR {
  state = {
    visible: !1,
    ...zR(),
    query: "",
    limit: Dr,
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
    const n = t?.projects.some((r) => qd(r) === null);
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
    if (this.scrollTop = 0, this.update({ ...t, limit: Dr }), t.sort !== void 0 || t.templatesOnly !== void 0) {
      const { sort: n, templatesOnly: r } = this.state;
      try {
        localStorage.setItem(lw, JSON.stringify({ sort: n, templatesOnly: r }));
      } catch {
      }
    }
    this.refresh();
  }
  showMore() {
    this.update({ limit: this.state.limit + Dr }), this.refresh();
  }
  /** Reuse the unfiltered workspace list for the default view. It has one
   * extra row so Show more does not require a separate count request. */
  async refresh(t, n = !1) {
    if (!this.state.visible || n && this.request) return;
    this.request?.abort();
    const r = new AbortController();
    this.request = r, n || this.update({ loading: !0, error: null });
    const { query: o, sort: s, templatesOnly: a, limit: i } = this.state, c = t && !o.trim() && s === "modified" && !a && (i === Dr || t.projects.length < Dr + 1);
    try {
      const d = c ? t : await Ql(o.trim(), i + 1, {
        sort: s,
        templatesOnly: a,
        signal: r.signal
      });
      if (r.signal.aborted) return;
      const f = ap(d), p = d.projects.length > i;
      if (f === this.key && p === this.state.more && this.state.list?.projects.length === Math.min(i, d.projects.length)) {
        (this.state.loading || this.state.error) && this.update({ loading: !1, error: null });
        return;
      }
      this.key = f;
      const m = d.projects.length > 0 ? d.projects.some((h) => qd(h) === null) : this.state.legacy;
      this.update({
        list: { projects: d.projects.slice(0, i), unreadable: d.unreadable },
        more: p,
        legacy: m,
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
class cw {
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
        const r = fl(t.source, n.signal).then((o) => {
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
const dt = (e) => /* @__PURE__ */ l.jsx("i", { className: `ph ph-${e}`, "aria-hidden": "true" });
function _R(e) {
  return e ? e.consent === null ? u("home.ask") : e.consent === "off" ? u("home.off") : e.latest ? e.newer ? u("home.newer", { version: e.latest }) : u("home.current") : u("home.unchecked") : u("home.unavailable");
}
function BR({ host: e, first: t }) {
  Ae();
  const { agents: n, update: r, fontCount: o, defaultPack: s } = V0(), a = (i) => i === null ? u("home.unavailable") : le(i);
  return /* @__PURE__ */ l.jsxs("aside", { className: "home-workspace", "aria-labelledby": "home-workspace-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-workspace-title", children: u("home.workspace") }),
    /* @__PURE__ */ l.jsxs("dl", { children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          dt("robot"),
          u("home.agents")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-agents", children: a(n) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          dt("text-aa"),
          u("home.families")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-fonts", children: a(o) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsxs("dt", { children: [
          dt("arrows-clockwise"),
          u("home.updates")
        ] }),
        /* @__PURE__ */ l.jsx("dd", { id: "home-updates", children: _R(r) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-connect", children: [
      t && /* @__PURE__ */ l.jsx("p", { children: u("home.mcpHelp") }),
      /* @__PURE__ */ l.jsx(te, { id: "home-copy", type: "button", variant: "default", leftSection: dt("copy"), onClick: e.copyConfig, children: u("home.copy") }),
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
            leftSection: dt("download-simple"),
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
function VR({ host: e }) {
  return /* @__PURE__ */ l.jsxs("section", { className: "home-start", "aria-labelledby": "home-start-title", children: [
    /* @__PURE__ */ l.jsx("h2", { id: "home-start-title", children: u("home.quickStart") }),
    /* @__PURE__ */ l.jsx("div", { className: "home-presets", children: PN.map(({ id: t, preset: n, label: r }) => /* @__PURE__ */ l.jsxs(
      er,
      {
        type: "button",
        className: "home-preset",
        "data-preset": t,
        onClick: () => e.create(n),
        children: [
          /* @__PURE__ */ l.jsx("span", { className: "home-format", "aria-hidden": "true", children: n ? /* @__PURE__ */ l.jsx("span", { style: { aspectRatio: `${n.width} / ${n.height}` } }) : dt("sliders-horizontal") }),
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
const HR = g.memo(function({ project: t, host: n, thumbnails: r, date: o, disambiguate: s }) {
  Ae();
  const { id: a, width: i, height: c, layers: d, modifiedMs: f, version: p, documentId: m } = t, h = t.name || a, v = f == null ? null : new Date(f), w = s && h !== a ? `${h} (${a})` : h, x = g.useRef(null), [b, S] = g.useState(!1), [j, C] = g.useState(!1);
  g.useEffect(() => {
    b && C(!0);
  }, [b]);
  const [E, I] = g.useState(!1), A = u("home.actions", { name: w }), P = qd(t);
  g.useLayoutEffect(() => {
    if (x.current && P) return r.watch(x.current, a, P);
  }, [r, P, a, m, p, f, i, c]);
  const $ = () => n.duplicate(a, t.name ?? null), T = () => n.export(a), B = () => n.open(a), z = () => n.remove(a, t.name ?? null), _ = /* @__PURE__ */ l.jsx(
    Dn,
    {
      type: "button",
      className: "home-menu",
      variant: "default",
      size: 30,
      title: A,
      "aria-label": A,
      "aria-haspopup": "menu",
      autoFocus: b,
      "aria-expanded": b ? void 0 : !1,
      onClick: b ? void 0 : () => S(!0),
      onKeyDown: (O) => {
        O.key === "ArrowDown" && !j && (O.preventDefault(), O.currentTarget.click());
      },
      children: dt("dots-three")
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
        /* @__PURE__ */ l.jsxs(er, { type: "button", className: "home-open", title: w, "aria-label": u("home.open", { name: w }), onClick: B, children: [
          /* @__PURE__ */ l.jsxs("span", { className: "home-preview", children: [
            dt("image-square"),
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
            v && Number.isFinite(v.valueOf()) && /* @__PURE__ */ l.jsx("time", { dateTime: v.toISOString(), children: o.format(v) })
          ] })
        ] }),
        E && /* @__PURE__ */ l.jsx("div", { className: "home-quick", children: /* @__PURE__ */ l.jsx(Dn.Group, { "aria-label": A, children: [
          ["open", "folder-open", u("projects.openLabel"), B],
          ["duplicate", "copy", u("home.duplicate"), $],
          ["export", "export", u("export.openButton"), T],
          ["delete", "trash", u("common.delete"), z]
        ].map(([O, q, F, M]) => /* @__PURE__ */ l.jsx(
          Dn,
          {
            "data-home-quick": O,
            type: "button",
            tabIndex: -1,
            title: F,
            "aria-label": F,
            variant: "default",
            size: 32,
            onClick: M,
            children: dt(q)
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
            leftSection: dt("copy"),
            children: u("home.useTemplate")
          }
        ),
        /* @__PURE__ */ l.jsx("div", { className: "home-actions", children: b ? /* @__PURE__ */ l.jsxs(ir, { position: "bottom-end", shadow: "md", opened: j, onChange: C, withinPortal: !0, returnFocus: !0, children: [
          /* @__PURE__ */ l.jsx(ir.Target, { children: _ }),
          /* @__PURE__ */ l.jsxs(ir.Dropdown, { children: [
            /* @__PURE__ */ l.jsx(ir.Item, { "data-home-action": "open", leftSection: dt("folder-open"), onClick: B, children: u("projects.openLabel") }),
            /* @__PURE__ */ l.jsx(ir.Item, { "data-home-action": "duplicate", leftSection: dt("copy"), onClick: $, children: u("home.duplicate") }),
            /* @__PURE__ */ l.jsx(ir.Item, { "data-home-action": "rename", leftSection: dt("pencil-simple"), onClick: () => n.rename(a, t.name ?? null), children: u("projects.rename") }),
            /* @__PURE__ */ l.jsx(ir.Item, { "data-home-action": "export", leftSection: dt("export"), onClick: T, children: u("export.openButton") }),
            /* @__PURE__ */ l.jsx(ir.Divider, {}),
            /* @__PURE__ */ l.jsx(ir.Item, { "data-home-action": "delete", leftSection: dt("trash"), color: "red", onClick: z, children: u("common.delete") })
          ] })
        ] }) : _ })
      ]
    }
  );
});
function qR({ model: e, host: t, thumbnails: n, root: r }) {
  Ae();
  const o = g.useSyncExternalStore(e.subscribe, e.snapshot), { visible: s, query: a, sort: i, templatesOnly: c, list: d, more: f, loading: p, error: m, legacy: h } = o, v = g.useRef(!0), w = Yr(), x = g.useMemo(() => new Intl.DateTimeFormat(
    w === "pseudo" ? "en" : w,
    { dateStyle: "medium", timeStyle: "short" }
  ), [w]), b = g.useMemo(() => {
    const E = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set();
    for (const A of d?.projects ?? []) {
      const P = A.name || A.id;
      E.has(P) && I.add(P), E.add(P);
    }
    return I;
  }, [d]);
  if (g.useLayoutEffect(() => {
    if (!s) return;
    v.current || (r.scrollTop = e.scrollTop), v.current = !1;
    const E = () => {
      e.scrollTop = r.scrollTop;
    };
    return r.addEventListener("scroll", E), () => r.removeEventListener("scroll", E);
  }, [s, e, r, a, i, c]), !s) return null;
  const S = !!a.trim() || c, j = d !== null && !d.projects.length && !d.unreadable.length && !m && (S || !p), C = j && !S;
  return /* @__PURE__ */ l.jsxs("div", { className: "home-content", "data-first-use": C || void 0, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "home-heading", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h1", { children: C ? u("home.welcome") : u("home.title") }),
        C && /* @__PURE__ */ l.jsx("p", { children: u("home.welcomeHelp") })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "home-heading-actions", children: [
        /* @__PURE__ */ l.jsx($N, {}),
        /* @__PURE__ */ l.jsx(
          te,
          {
            id: "empty-create",
            type: "button",
            className: "button button-primary",
            variant: "filled",
            leftSection: dt("plus"),
            onClick: () => t.create(null),
            children: u("editor.createProject")
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ l.jsx(VR, { host: t }),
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
              leftSection: dt("magnifying-glass"),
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
                leftSection: dt(c ? "check" : "squares-four"),
                onClick: () => e.setQuery({ templatesOnly: !c }),
                children: u("home.filter")
              }
            ),
            /* @__PURE__ */ l.jsx(
              Jr,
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
          dt(S ? "magnifying-glass" : "folder-open"),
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
          d?.unreadable.map(({ id: E, reason: I }) => /* @__PURE__ */ l.jsxs("article", { className: "home-card home-unreadable", "data-home-unreadable": E, "aria-disabled": "true", children: [
            dt("warning-circle"),
            /* @__PURE__ */ l.jsx("strong", { children: E }),
            /* @__PURE__ */ l.jsx("span", { children: u("projects.unreadable") }),
            /* @__PURE__ */ l.jsx("small", { children: I })
          ] }, E)),
          d?.projects.map((E) => /* @__PURE__ */ l.jsx(
            HR,
            {
              project: E,
              disambiguate: b.has(E.name || E.id),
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
      /* @__PURE__ */ l.jsx(BR, { host: t, first: C })
    ] })
  ] });
}
function WR(e) {
  Be("studio-home", e.root, /* @__PURE__ */ l.jsx(qR, { ...e }));
}
function Nm(e, t, n) {
  let r = -1, o = -1;
  for (const s of e) {
    if (s.y >= n) break;
    s.y + s.height <= t || (r < 0 && (r = s.index), o = s.index);
  }
  return r < 0 ? null : { first: r, last: o };
}
function UR(e, t) {
  if (!e.length) return null;
  const n = t.y, r = t.y + t.height, o = Nm(e, n, r), s = (p) => {
    const m = e[p];
    return m.x >= t.x + t.width || m.x + m.width <= t.x;
  };
  let a = o;
  if (o) {
    let { first: p, last: m } = o;
    for (; p <= m && s(p); ) p += 1;
    for (; m > p && s(m); ) m -= 1;
    a = p <= m ? { first: p, last: m } : null;
  }
  const i = e.length - 1, c = e.findIndex((p) => p.y >= r), d = o ? { first: Math.max(0, o.first - 1), last: Math.min(i, o.last + 1) } : c < 0 ? { first: i, last: i } : { first: Math.max(0, c - 1), last: c }, f = Nm(e, n - t.height, r + t.height) ?? d;
  return {
    visible: a,
    near: d,
    mounted: { first: Math.min(d.first, f.first), last: Math.max(d.last, f.last) }
  };
}
function dw(e, t, n) {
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
function KR(e) {
  const { view: t, window: n, density: r } = e, o = e.zoom * r, s = t.y + t.height / 2, a = ({ slot: f }) => Math.max(0, f.y - s, s - f.y - f.height), i = (f, p) => p !== null && f.index >= p.first && f.index <= p.last, c = [...e.pages].sort((f, p) => a(f) - a(p) || f.slot.index - p.slot.index), d = [[], [], [], []];
  for (const f of c) {
    const { slot: p, shown: m } = f, h = i(p, n.visible);
    if (!h && !i(p, n.near)) continue;
    const v = ub(f, o), w = { pageId: f.pageId, scale: v, region: null, idle: !h && !e.moving }, x = m.current && m.scale !== null;
    if (e.moving) {
      m.scale === null && d[h ? 0 : 3].push(w);
      continue;
    }
    if (!h) {
      (!x || m.scale !== v) && d[3].push(w);
      continue;
    }
    if (x || d[0].push(w), e.regions && fb(v, o)) {
      const b = dw(f, p, t), S = b && hb(f, b, o, Math.round(e.margin * r));
      b && S && !m.sharp(S, b) && d[1].push({ pageId: f.pageId, scale: S.scale, region: S, idle: !1 });
    }
    x && m.scale !== v && d[m.scale < v ? 1 : 2].push(w);
  }
  return d.flat();
}
const GR = 2;
class YR {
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
      if (t.idle ? this.running.size > 0 || !this.quiet() : this.running.size >= GR) break;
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
const Na = [500, 1e3, 2e3, 4e3, 8e3], XR = 100;
class JR {
  failures = /* @__PURE__ */ new Map();
  /** Records a failed request. Returns the time of the next try, or null for none. */
  failed(t, n, r, o) {
    const s = (this.failures.get(t)?.count ?? 0) + 1;
    this.failures.delete(t), this.failures.set(t, { page: n, count: s, at: r + (Na[s - 1] ?? 0), final: o });
    for (const a of this.failures.keys()) {
      if (this.failures.size <= XR) break;
      this.failures.delete(a);
    }
    return this.next(t);
  }
  /** When a request can be sent: 0 for one that has not failed, null for never. */
  next(t) {
    const n = this.failures.get(t);
    return n ? n.final || n.count > Na.length ? null : n.at : 0;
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
const ZR = 64 * 1024 * 1024;
class QR {
  entries = /* @__PURE__ */ new Map();
  pages = /* @__PURE__ */ new Map();
  limit;
  createUrl;
  revokeUrl;
  total = 0;
  names = 0;
  constructor(t = {}) {
    this.limit = t.limit ?? ZR, this.createUrl = t.createUrl ?? ((n) => URL.createObjectURL(n)), this.revokeUrl = t.revokeUrl ?? ((n) => URL.revokeObjectURL(n));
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
const eT = 132, tT = 96;
function Ii(e, t, n, r) {
  const o = document.createElement("button");
  o.type = "button", o.className = `page-stack-button ${e}`;
  const s = document.createElement("i");
  return s.className = `ph ${t}`, s.setAttribute("aria-hidden", "true"), o.append(s), r && o.append(r), o.addEventListener("click", (a) => {
    a.stopPropagation(), n();
  }), o;
}
function na(e, t) {
  e.title !== t && (e.title = t, e.setAttribute("aria-label", t));
}
function Mi(e, t, n, r, o) {
  e.style.left = `${t}px`, e.style.top = `${n}px`, r !== void 0 && (e.style.width = `${r}px`), o !== void 0 && (e.style.height = `${o}px`);
}
class Mn {
  constructor(t, n) {
    this.root = t, this.host = n, this.queue = new YR({
      quiet: () => !n.loading() && this.viewNow?.moving === !1,
      onIdle: () => this.drawState()
    }), this.add = Ii("page-add-below", "ph-plus", () => n.addAt(this.layoutNow?.stack.slots.length ?? 0), " ");
  }
  root;
  host;
  store = new QR();
  queue;
  mounted = /* @__PURE__ */ new Map();
  add;
  layoutNow = null;
  viewNow = null;
  retries = new JR();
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
    na(this.add, this.host.text("addTitle", 0));
    const o = this.host.text("add", 0);
    this.add.lastChild.textContent !== o && (this.add.lastChild.textContent = o);
    const s = t.stack.slots[t.stack.slots.length - 1], a = Math.max(140, s?.width ?? t.width);
    Mi(this.add, (t.width - a) / 2, t.stack.addY, a);
  }
  /**
   * States the pages that a project has now. With `listed` they are its page
   * list: each other page of the project is gone and gives its pictures back.
   */
  note(t, n, r, o) {
    const s = /* @__PURE__ */ new Set();
    for (const i of n) {
      const c = Mn.key(t, i.pageId);
      if (s.add(c), i.pageId === r && i.revision === void 0) continue;
      const d = this.store.content(c);
      this.store.note(c, i) !== d && this.retries.forget((f) => f === c);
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
    const o = UR(r, t.rect);
    if (!o) return;
    const s = document.activeElement, a = /* @__PURE__ */ new Set();
    for (const c of r) {
      const d = this.mounted.get(c.pageId);
      (c.index >= o.mounted.first && c.index <= o.mounted.last || d && s !== null && this.nodes(d).some((p) => p.contains(s))) && a.add(c.pageId);
    }
    let i = this.add.parentElement !== this.root;
    for (const c of [...this.mounted.values()])
      a.has(c.pageId) || this.unmount(c);
    for (const c of r)
      !a.has(c.pageId) || this.mounted.has(c.pageId) || (this.mount(c, n), i = !0);
    for (const c of this.mounted.values()) {
      const d = o.visible !== null && c.slot.index >= o.visible.first && c.slot.index <= o.visible.last;
      d && !c.inView && this.retries.seen(Mn.key(n.project, c.pageId)), c.inView = d;
    }
    (i || [...this.mounted.values()].some((c) => this.hasActions(c) && !c.actions.parentElement)) && this.order(), this.request(n, t, o);
  }
  /** The stored pixels of a page as it is now, or newer than its page list: the URL and the scale, or null. */
  held(t, n, r) {
    const o = Mn.key(t, n), s = this.store.best(o, r), a = this.store.content(o);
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
    return t.name === null || t.slot.width >= eT;
  }
  mount(t, n) {
    const { pageId: r } = t, o = () => this.mounted.get(r)?.slot.index ?? t.index, s = n.stack.slots.length, a = r === n.active;
    let i = null;
    s > 1 && (i = document.createElement("div"), i.className = a ? "page-name active" : "page-name");
    const c = document.createElement("div");
    c.className = "page-actions";
    const d = Ii("page-duplicate", "ph-copy", () => this.host.duplicate(r)), f = Ii("page-add-after", "ph-plus", () => this.host.addAt(o() + 1));
    c.append(d, f);
    const p = t.index < s - 1 ? Ii("page-insert", "ph-plus", () => this.host.addAt(o() + 1)) : null;
    let m = null;
    a || (m = document.createElement("button"), m.type = "button", m.className = "page-ghost", m.dataset.pageId = r, m.addEventListener("click", (v) => {
      v.stopPropagation(), this.host.show(r);
    }));
    const h = { pageId: r, name: i, actions: c, duplicate: d, addAfter: f, insert: p, ghost: m, base: null, region: null, loading: null, slot: t, inView: !1 };
    this.mounted.set(r, h), this.position(h, t);
  }
  position(t, n) {
    const r = this.layoutNow, o = n.y - 34 - (n.pageId === r.active ? r.labelRise : 0);
    t.slot = n;
    const s = n.index + 1;
    if (t.name) {
      const a = this.host.text("name", s);
      t.name.textContent !== a && (t.name.textContent = a), Mi(t.name, n.x, o);
    }
    this.hasActions(t) || t.actions.remove(), na(t.duplicate, this.host.text("duplicate", s)), na(t.addAfter, this.host.text("addAfter", s)), t.actions.style.top = `${o}px`, t.actions.style.right = `${r.width - n.x - n.width}px`, t.insert && (na(t.insert, this.host.text("insert", s)), Mi(t.insert, r.width / 2 - 12, n.y + n.height + 8)), t.ghost && (na(t.ghost, this.host.text("show", s)), Mi(t.ghost, n.x, n.y, n.width, n.height));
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
    const { project: o } = t, s = [], a = new Map(t.pages.map((f) => [f.pageId, f]));
    for (const f of this.mounted.values()) {
      const p = a.get(f.pageId);
      if (!f.ghost || !p) continue;
      const m = Mn.key(o, f.pageId);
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
          sharp: (w, x) => v(f.region) && Math.abs(f.region.scale - w.scale) <= w.scale * 1e-9 && mb(f.region.region, x, p, 0.5 / w.scale)
        }
      }), f.region && !n.moving && !dw(p, f.slot, n.rect) && this.dropRegion(f);
    }
    const i = KR({
      pages: s,
      window: r,
      view: n.rect,
      zoom: n.zoom,
      density: n.density,
      moving: n.moving,
      regions: this.host.regions(),
      margin: tT
    }), c = [], d = Date.now();
    for (const f of i) {
      const p = a.get(f.pageId), m = Mn.key(o, f.pageId), h = this.store.content(m);
      if (h === null) continue;
      const { region: v, scale: w } = f, x = [m, h, w, ...v ? [v.x, v.y, v.w, v.h] : []].join(`
`), b = this.retries.next(x);
      if (b !== null) {
        if (b > d) {
          this.lookAgain(b);
          continue;
        }
        c.push({
          key: x,
          idle: f.idle,
          run: async (S) => {
            let j;
            try {
              j = await this.host.fetch(o, p, w, v, S);
            } catch (E) {
              if (S.aborted) return;
              const I = this.retries.failed(x, m, Date.now(), this.host.refused(E));
              I !== null && this.lookAgain(I);
              return;
            }
            if (S.aborted) return;
            const C = this.store.answered(m, h, j.revision);
            j.revision !== null && C !== null && C !== this.store.content(m) && this.host.outdated(o), C !== null && (v ? await this.showRegion(f.pageId, m, C, v, j.blob, S) : this.store.put(m, C, w, j.blob) !== null && this.arrived(f.pageId, m));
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
    r?.ghost && this.viewNow && this.layoutNow && n === Mn.key(this.layoutNow.project, t) && this.showStored(r, n, this.viewNow);
  }
  /** Shows the best stored image of a page, when it is better than the one that shows. */
  showStored(t, n, r) {
    if (!this.layoutNow.pages.find((p) => p.pageId === t.pageId) || !t.ghost) return;
    const s = r.zoom * r.density, a = this.store.best(n, Math.min(1, s));
    if (!a) return;
    const i = t.base;
    if (i && (i.content === a.content ? i.scale === a.scale : this.store.rank(n, i.content) > this.store.rank(n, a.content)) || i && i.content === a.content && r.moving && i.scale > a.scale || t.loading === a.url) return;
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
  async showRegion(t, n, r, o, s, a) {
    const i = URL.createObjectURL(s), c = document.createElement("img");
    c.className = "page-region", c.alt = "", c.draggable = !1, c.src = i;
    const d = await c.decode().then(() => !0, () => !1), f = this.mounted.get(t), p = this.layoutNow?.pages.find((m) => m.pageId === t);
    if (!d || a.aborted || !f?.ghost || !p || !this.store.usable(n, r)) {
      URL.revokeObjectURL(i);
      return;
    }
    c.style.left = `${o.x / p.width * 100}%`, c.style.top = `${o.y / p.height * 100}%`, c.style.width = `${o.w / p.width * 100}%`, c.style.height = `${o.h / p.height * 100}%`, c.dataset.scale = String(o.scale), this.dropRegion(f), f.region = { image: c, content: r, scale: o.scale, region: o, url: i }, f.ghost.append(c), this.matchRegion(f);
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
const nT = {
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
}, rT = {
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
function oT({ title: e, initiallyOpen: t, bodyElement: n }) {
  Ae();
  const r = `section-${e}`, [o, s] = g.useState(() => {
    const c = aa(r);
    return c === "open" || c !== "closed" && t ? e : null;
  }), a = nT[e], i = a ? u(a) : e;
  return /* @__PURE__ */ l.jsx(
    ze,
    {
      value: o,
      onChange: (c) => {
        s(c), zs(r, c ? "open" : "closed");
      },
      keepMounted: !0,
      keepMountedMode: "display-none",
      className: "dock-accordion",
      classNames: { item: "dock-section", control: "dock-section-control", panel: "dock-section-panel", content: "dock-section-content" },
      children: /* @__PURE__ */ l.jsxs(ze.Item, { value: e, children: [
        /* @__PURE__ */ l.jsx(ze.Control, { children: /* @__PURE__ */ l.jsxs(je, { gap: "xs", wrap: "nowrap", children: [
          /* @__PURE__ */ l.jsx("span", { className: "dock-section-icon", children: /* @__PURE__ */ l.jsx("i", { className: `ph ${rT[e] ?? "ph-sliders-horizontal"}`, "aria-hidden": "true" }) }),
          /* @__PURE__ */ l.jsx(G, { component: "span", className: "dock-section-heading", children: i })
        ] }) }),
        /* @__PURE__ */ l.jsx(ze.Panel, { children: /* @__PURE__ */ l.jsx("div", { ref: (c) => {
          c && n.parentElement !== c && c.append(n);
        } }) })
      ] })
    }
  );
}
let sT = 0;
function aT(e, t, n) {
  const r = document.createElement("div");
  r.className = "dock-section-host", e.append(r);
  const o = document.createElement("div");
  o.className = "dock-section-body";
  const s = `inspector-section-${++sT}`, a = Be(
    s,
    r,
    /* @__PURE__ */ l.jsx(oT, { title: t, initiallyOpen: n, bodyElement: o })
  );
  return {
    body: o,
    destroy() {
      a(), r.remove();
    }
  };
}
const iT = Kl().catch((e) => ({ error: e })), lT = xg().catch(() => null), cT = H0();
function ip(e) {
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
let y = ip(null);
function lp(e) {
  return {
    state: ip(e),
    layerQuery: "",
    historySnapshot: null,
    activeDock: "layers",
    templateDraft: null,
    canvasDrafts: /* @__PURE__ */ new Map(),
    thumbnailRevision: 0
  };
}
const de = new RP(), rt = new NN();
zP(() => rt.writing);
const jo = /* @__PURE__ */ new Map(), vr = [];
let Nu = 0;
rt.onSettled = (e) => {
  !e.ok && !e.superseded && Nu++, vr.push({
    label: e.label,
    ok: e.ok,
    superseded: e.superseded,
    at: performance.now() - e.waitedMs,
    waitedMs: e.waitedMs,
    ranMs: e.ranMs,
    previewSettledAt: null
  }), vr.length > 50 && vr.shift(), hw();
};
function Zi(e, t) {
  X0(e, t);
}
let Pu = !1, Pa = !1, uw = 0, fw = 0;
function pw() {
  Pa = !0, fw = uw;
}
let Ai = null, $n = null;
rt.onActiveChange = (e, t) => {
  e && !Pu && (Pa = !1, t || (Ai = Wd() === "error" ? Ud() : null, $n = null)), Pu = e, !t && (e ? (!Pa && $n === null && q0("info"), Zi("ph-circle-notch", "save.working")) : $n !== null || Wd() === "error" ? Zi("ph-warning-circle", "save.needsAttention") : (Ai !== null && Ud() === Ai && ve(""), Ai = null, Zi("ph-check-circle", "save.allChangesSaved")));
};
function dT() {
  for (let e = vr.length - 1; e >= 0; e--) {
    const t = vr[e];
    if (t && t.previewSettledAt === null) {
      t.previewSettledAt = performance.now();
      break;
    }
  }
  hw();
}
const uT = new URLSearchParams(window.location.search).has("perf");
window.__assemblashPerf = vr;
function hw() {
  if (!uT) return;
  let e = document.getElementById("assemblash-perf");
  e || (e = document.createElement("div"), e.id = "assemblash-perf", e.setAttribute(
    "style",
    "position:fixed;bottom:8px;left:8px;z-index:9999;font:11px/1.5 ui-monospace,monospace;background:rgba(0,0,0,.82);color:#eee;padding:6px 9px;border-radius:6px;pointer-events:none;white-space:pre"
  ), document.body.append(e));
  const t = vr[vr.length - 1], n = t && t.previewSettledAt !== null ? `${Math.round(t.previewSettledAt - t.at)}ms` : "…";
  e.textContent = t ? `${t.label}: waited ${t.waitedMs}ms, ran ${t.ranMs ?? "–"}ms, settled ${n}
queue ${rt.size}, records ${vr.length}` : "no interactions yet";
}
const cp = "#3366cc";
function fT(e) {
  return typeof e == "string" ? e : null;
}
const mw = "#111111", gw = 2, pT = ["rect", "ellipse"];
function hT(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.shape;
    if (typeof n == "string") return n;
  }
  return null;
}
function Pm(e) {
  const t = e.clip;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t.cornerRadius;
    if (typeof n == "number") return n;
  }
  return 0;
}
function Rm(e) {
  if (e.type !== "image") return null;
  const t = e.crop;
  if (t && typeof t == "object" && !Array.isArray(t)) {
    const n = t, r = n.x, o = n.y, s = n.width, a = n.height;
    if (typeof r == "number" && typeof o == "number" && typeof s == "number" && typeof a == "number")
      return { x: r, y: o, width: s, height: a };
  }
  return null;
}
function mT(e) {
  return e.type !== "image" && e.type !== "svg" ? null : (y.document?.assets ?? []).find((t) => t.id === e.asset) ?? null;
}
let sn = null, dp = 0, Lt = null, po = [], _n = null, Ra = null;
function Z(e) {
  const t = document.getElementById(e);
  if (!t) throw new Error(`missing element #${e}`);
  return t;
}
function Tm(e) {
  const t = document.createElement("span");
  return t.dataset.i18n = e, t.textContent = u(e), t;
}
const vt = yP(), ho = eR(Z("command-palette-root"));
let ks = "", vw = null, On = null, Cs = "layers", Xo = null;
const gT = lR(Z("structure-panel"), {
  document: null,
  selectedIds: [],
  query: ks,
  history: On,
  dock: Cs
}, {
  setQuery(e) {
    ks = e, Kt();
  },
  select(e, t) {
    y.selection = t ? y.selection.includes(e) ? y.selection.filter((n) => n !== e) : [...y.selection, e] : [e], Kt(), ut(), lt(), window.matchMedia("(max-width: 720px)").matches && hp()?.type !== "text" && Wn(!1);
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
    nr("rename", [e]);
  },
  rename(e, t) {
    rr(tn.get("rename") ?? null, () => {
      be("rename layer", { op: "rename", id: e, name: t || void 0 });
    });
  },
  dragStarts() {
    const e = y.document;
    Xo = e && nr("drag", De(Ne(e)).map(({ layer: t }) => t.id));
  },
  dragEnds() {
    Xo && jn.delete(Xo), Xo = null;
  },
  reorder(e, t, n) {
    const r = Xo;
    if (Xo = null, !r) return;
    jn.delete(r);
    const o = { ...r, ids: [e, t], seen: new Map([e, t].map((p) => [p, r.seen.get(p) ?? ""])), checked: null }, s = n.at === "in" && n.parent === t, a = { op: "reorder", id: e, to: n }, i = (p) => {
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
      const m = i(p), h = s ? t : m(t)?.parent ?? null, v = h === null ? null : m(h)?.layer, w = v ? v.type === "group" ? v.children ?? [] : [] : Ne(p), x = w.filter(({ id: S }) => S !== e), b = s ? x.length : x.findIndex(({ id: S }) => S === t) + 1;
      return w[b]?.id === e ? null : s ? a : { op: "reorder", id: e, to: h === null ? { at: "root", index: b } : { at: "in", parent: h, index: b } };
    };
    rr(o, () => {
      d = y.document !== null && c(y.document), !(!xn.size && y.document && !f(y.document)) && be("reorder layer", f);
    });
  },
  presses: {
    down: (e) => Es.down(e),
    click: (e) => Es.click(e)
  },
  undo() {
    k.undo.click();
  },
  redo() {
    k.redo.click();
  },
  showDock(e) {
    ro(e);
  },
  contextMenu(e, t, n) {
    ut(), lt(), za(t, n);
  }
});
function yw() {
  return k.canvas.dataset.view !== "moving" && k.canvas.dataset.view !== "loading" && !y.drag && !Lt && !y.editingText && !k.overlay.querySelector(".selection-marquee");
}
Sj(yw);
kj(() => rt.active);
const en = DR(Z("context-menu-root")), k = {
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
}, Es = rN(
  (e) => e instanceof Element ? e.closest("[data-selection-action]") : null,
  eI,
  () => {
    Fc(), Kt();
  }
), Rl = nN(Z("selection-tools-root"), k.stageViewport, Ws, Es);
W0(
  k.statusChromeRoot,
  (e) => {
    Nw(e);
  },
  (e) => {
    jg(Cw, e), Ng(null);
  }
);
U0(Z("agents-indicator-root"));
const no = AP({
  openProject: (e) => {
    Ob(), Wl(e);
  },
  search: () => {
    He("search", async () => {
      await Jc(void 0, !0);
    }, "read");
  },
  openPageSet: (e) => {
    pn(), He("open page set", () => wI(e), "read");
  },
  openChanged: (e) => {
    const t = k.projectMenu.parentElement, n = k.projectMenu.contains(document.activeElement);
    t.toggleAttribute("data-open", e), k.projectAdd.setAttribute("aria-expanded", String(e)), !e && n && k.projectAdd.focus();
  }
}, document.querySelector(".project-combobox"));
k.projectAdd.addEventListener("click", () => no.setOpen());
k.projectMenu.addEventListener("keydown", (e) => {
  e.key !== "Escape" || !k.projectMenu.parentElement.hasAttribute("data-open") || (e.preventDefault(), e.stopPropagation(), no.setOpen(!1), k.projectAdd.focus());
});
k.projectMenu.addEventListener("focusout", (e) => {
  if (!k.projectMenu.parentElement.hasAttribute("data-open")) return;
  const t = e.relatedTarget;
  !(t instanceof Node) || k.projectMenu.contains(t) || k.projectAdd.contains(t) || no.setOpen(!1);
});
const vT = DN(), fr = eP(), bw = fP(), up = ZN({
  target() {
    if (fr.isOpen()) return null;
    const e = ct();
    return e && { target: e, page: Ow(e) };
  },
  apply: vp,
  waits(e) {
    St?.form.isConnected && St.keep();
    const t = de.active?.record.canvasDrafts.get(e.document)?.texts ?? {};
    return Object.keys(t).some((n) => !n.startsWith("bleed."));
  },
  canvas: k.canvas
});
function ti(e, t, n, r) {
  vT.request(e, t, n, r);
}
function ve(e, t = "info") {
  $n === null ? of(e, t) : K0(e, t);
}
function Ru(e) {
  $n = $n === null ? e : `${e} ${$n}`, of($n, "error");
}
const _r = { families: [], faces: [] };
let Qi = null;
const Lr = /* @__PURE__ */ new Map();
let Im = "";
async function He(e, t, n = "write", r, o) {
  await rt.enqueue({
    label: e,
    coalesceKey: null,
    background: n === "background",
    reads: n !== "write",
    edits: r,
    historyProject: o,
    run: async () => {
      const s = ct();
      try {
        await t();
      } catch (a) {
        const i = a instanceof Ba;
        throw s && Ue(s) && (i || a instanceof ke && a.code === "versionConflict") && await Tt().then(() => {
          i && (a.pageRead = !0);
        }, () => {
        }), a;
      }
    },
    onError: (s) => Ut(e, s)
  });
}
function ct() {
  return y.project && y.document ? { project: y.project, document: y.document.id } : null;
}
function Ue(e) {
  return y.project === e.project && y.document?.id === e.document;
}
function it(e) {
  const t = et.get(e.project);
  return t ? dj(t, e.document) : eo(e.project) === e.document ? e.document : null;
}
function ww(e) {
  if (y.project !== e) throw new ke("editNotSent", "edit not sent", null);
}
function yT(e) {
  if (ww(e.project), y.document && Ue(e)) return y.document;
  throw new ke("editNotSentPage", "edit not sent", null);
}
function So(e, t, n = ct(), r) {
  return n ? ii(e, Ms(n, []), t, { done: r }) : Promise.resolve(!1);
}
const bT = {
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
function Vs(e) {
  const t = Mc(e);
  if (t) return t;
  const n = bT[e.code];
  return n ? u(n) : `${e.message} (${e.code})`;
}
function xw(e) {
  return u(e.pageRead ? "errors.connectionCut" : "errors.connectionCutUnknown");
}
function Ut(e, t) {
  pw(), Zi("ph-warning-circle", "save.needsAttention"), ve(jw(t), "error");
}
class fp extends Error {
}
function jw(e) {
  return e instanceof fp ? e.message : e instanceof ke ? Vs(e) : e instanceof Ap ? u("fonts.noneInstalled") : e instanceof tf ? jl(e) : e instanceof Ba ? xw(e) : u("errors.unexpected", { message: String(e) });
}
Z("add-template-section").append(Z("templates-mantine-mount"));
const kr = DP({
  project: () => y.project,
  document: () => y.document,
  say: ve,
  guard: Do,
  refresh: () => Tt()
}), Bn = new FR(), va = new cw(k.canvasEmpty), Ns = CN({
  project: () => y.project,
  document: () => y.document,
  say: ve,
  guard: He,
  refresh: () => Tt(),
  fontsChanged: (e) => {
    J0(e.families.length);
    const t = JSON.stringify(e);
    Qi !== null && Qi !== t && (va.invalidate(), vo.invalidate()), Qi = t, _r.families = [...e.families], _r.faces = [...e.faces], lt();
  }
}, Z("fonts-mantine-mount")), wT = Ns.reload().catch(() => {
  Qi = "";
}), Zn = Y1({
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
    await rt.outcome("review", async () => {
    }, { background: !0, reads: !0 });
  },
  show: VI
}), Sw = TN({
  create: async (e, t, n, r) => {
    let o = !1;
    return await He("create", async () => {
      $p() && (await ej(e, t, n, r, e), o = !0, await Bx(e) && ve(u("projects.created", { id: e })));
    }), o;
  }
}), Tu = e1({ say: ve });
WR({
  root: k.canvasEmpty,
  model: Bn,
  thumbnails: va,
  host: {
    create: (e) => Sw.open(e),
    open: Wl,
    duplicate: Op,
    rename: Hx,
    remove: qx,
    export: (e) => {
      He("export project", async () => {
        await fi(e), de.active?.id === e && y.project === e && y.document && Zn.open();
      }, "read");
    },
    fonts: () => {
      He("fonts", () => Ro(), "read");
    },
    agents: () => {
      Tu.open();
    },
    copyConfig: () => {
      Tu.copyConfig();
    }
  }
});
k.agents.addEventListener("click", () => {
  vt.isOpen() && vt.close();
}, { capture: !0 });
const kw = "assemblash-follow-v1";
function Ta() {
  return Cg(kw) !== "off";
}
function xT(e = "settings-agents") {
  k.settingFollow.checked = Ta();
  const t = Yr(), n = t === "pseudo" ? "en" : t;
  k.settingLanguage.value = n, vt.open(e, { follow: Ta(), language: n });
}
k.settings.addEventListener("click", () => xT());
k.settingLanguage.value = Yr();
k.settingLanguage.addEventListener("change", () => {
  pS(k.settingLanguage.value);
});
cS(() => {
  Bo();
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
  e && (k.canvasImage.alt = u("canvas.previewAlt", { name: e })), y.document && (k.version.textContent = le(Te(y.document)), lf(
    `${le(Math.round(y.document.canvas.width))} × ${le(Math.round(y.document.canvas.height))}`
  ), $s());
});
k.settingFollow.addEventListener("change", () => {
  jg(kw, k.settingFollow.checked ? "on" : "off"), k.settingFollow.checked && mr(!0);
});
k.settingsFontsOpen.addEventListener("click", () => {
  vt.close(), He("fonts", () => Ro(!0), "read");
});
const Cw = "assemblash-update-banner-v1";
async function Ew() {
  let e;
  try {
    e = await yg();
  } catch {
    return;
  }
  pp(e);
}
function pp(e) {
  Jn.status(e), rj(e), k.settingUpdateCheck.checked = e.consent === "notify", oj(e.consent === null);
  const t = Cg(Cw), n = e.newer && !!e.latest && t !== e.latest;
  Ng(n && e.latest ? {
    version: e.latest,
    text: u("updates.versionAvailable", { latest: e.latest, current: e.current }),
    notesUrl: e.notesUrl ?? null
  } : null);
}
async function Nw(e) {
  try {
    const t = await Z0(e);
    pp(t), ve(t.consent === "notify" ? u("updates.checkOn") : u("updates.checkOff"));
  } catch (t) {
    Ut(u("updates.saveChoiceFailed"), t), Ew();
  }
}
k.settingUpdateCheck.addEventListener("change", () => {
  Nw(k.settingUpdateCheck.checked ? "notify" : "off");
});
k.settingsForm.addEventListener("submit", (e) => {
  e.submitter?.value === "cancel" && vt.close();
});
function Vn() {
  return Kr?.ids ?? y.selection;
}
function hp() {
  if (!y.document || Vn().length !== 1) return null;
  const e = Vn()[0];
  return De(Ne(y.document)).find(({ layer: t }) => t.id === e)?.layer ?? null;
}
function Ct() {
  if (!y.document) return [];
  const e = new Set(Vn());
  return De(Ne(y.document)).map(({ layer: t }) => t).filter((t) => e.has(t.id));
}
function Ps(e, t = !1) {
  const n = ul(e);
  if (n && (!t || e.protected || e.readOnly)) return n;
  if (!y.document) return null;
  const r = De(Ne(y.document));
  let o = r.find((s) => s.layer.id === e.id)?.parent;
  for (; o; ) {
    const s = r.find((i) => i.layer.id === o);
    if (!s) break;
    const a = ul(s.layer);
    if (a) return a;
    o = s.parent;
  }
  return null;
}
function Rt(e) {
  return Ps(e) === null;
}
function Iu() {
  if (!y.document || y.selection.length === 0) return !1;
  const e = De(Ne(y.document)), t = new Set(y.selection);
  return y.selection.every((n) => {
    const r = e.find((s) => s.layer.id === n);
    if (!r || !Rt(r.layer) || !jp(e, r.parent) || r.layer.transform.width <= 0 || r.layer.transform.height <= 0) return !1;
    let o = r.parent;
    for (; o; ) {
      if (t.has(o)) return !1;
      o = e.find((s) => s.layer.id === o)?.parent ?? null;
    }
    return !0;
  });
}
function jT(e, t) {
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
      i(), za(r.x, r.y), navigator.vibrate?.(20);
    }, 550));
  });
}
let Mm = null, Mu;
const Pw = "assemblash-pan-hint-v1";
function ST() {
  try {
    return window.sessionStorage.getItem(Pw) !== null;
  } catch {
    return !1;
  }
}
function kT() {
  window.clearTimeout(Mu), k.canvasHints.hidden = !0;
  try {
    window.sessionStorage.setItem(Pw, "panned");
  } catch {
  }
}
function CT() {
  !y.project || Mm === y.project || ST() || (Mm = y.project, k.canvasHints.hidden = !1, window.clearTimeout(Mu), Mu = window.setTimeout(() => {
    k.canvasHints.hidden = !0;
  }, 5e3));
}
let el = 0;
async function Tt(e = null, t = !1) {
  const n = y.project;
  if (!n) return;
  const r = ++el, o = await $c(n, e);
  if (r !== el || y.project !== n) return;
  const s = await (t ? Wa : ff)(n, o);
  r !== el || y.project !== n || NT(n, s);
}
const et = /* @__PURE__ */ new Map(), Ht = /* @__PURE__ */ new Map();
Cj({
  wrote(e, t) {
    Ht.get(e)?.wrote(t), rt.wrote(e, t), fr.close(e);
  },
  took: (e, t, n, r) => Ht.get(e)?.took(t, n, r),
  lostWrite: (e, t) => Ht.get(e)?.lostWrite(t),
  looksFor: (e) => Ht.get(e)?.looksFor() ?? [],
  lostStep: (e, t, n) => Ht.get(e)?.lost(t, n)
});
const Rw = new sj();
let Ia = !1;
function Li(e, t) {
  return JSON.stringify(e?.pages.map((n) => n.pageId === t ? [n.pageId] : [n.pageId, n.width, n.height, n.revision ?? n.version]) ?? null);
}
async function $c(e, t = null) {
  const n = Rw.start(e);
  let r;
  try {
    r = await Vd(e, !Ht.has(e));
  } catch (f) {
    throw n(!1), f;
  }
  const o = e === y.project ? y.document?.id ?? null : null, s = Li(et.get(e), o), a = Li(et.get(e), null);
  n(!0) && (et.set(e, r), r?.allSteps && !Ht.has(e) && Ht.set(e, new aj(r, r.allSteps)), sf(e, r?.root ?? null), r && o && Wt.note(e, r.pages, o, !0));
  const i = et.get(e) ?? null, c = t !== null && i?.pages.some((f) => f.pageId === t), d = ij(i, c ? t : eo(e) ?? af(e));
  return e === y.project && (o && Ua(e, it({ project: e, document: o })), Il(), Tl(), o && !k.canvas.hidden && !Ot && Li(i, o) !== s && $s(), Li(i, null) !== a && Zn.changed(e)), d;
}
function Hs(e, t = 0) {
  $c(e).then((n) => {
    e !== y.project || !y.document || (n !== eo(e) ? He("follow pages", () => Tt(), "background") : pi && ET(e, y.document.id));
  }).catch((n) => {
    t === 0 && Ut("pages", n);
    const r = wo(n) ? void 0 : Na[t];
    r !== void 0 && window.setTimeout(() => {
      e === y.project && Hs(e, t + 1);
    }, r);
  });
}
let Am = null;
function ET(e, t) {
  const n = et.get(e)?.pages.find((o) => o.pageId === t)?.revision, r = `${e}
${t}
${n}`;
  n === void 0 || Am === r || (Am = r, mr(!1, { project: e, documentId: t }));
}
function ya() {
  Wt.doubt(), y.project && et.get(y.project) && Hs(y.project);
}
function mp(e) {
  Zn.close(e), Wt.forget(e), et.delete(e), Ht.delete(e), fr.close(e), Rw.release(e), sf(e, null), Ua(e, null);
}
function NT(e, t) {
  y.document && y.document.id !== t.id && (RT(t.id), St?.keep(), y.drag && Da(y.drag), y.drag = null, y.selection = [], un());
  const n = it({ project: e, document: t.id });
  Ua(e, n), af(e) !== n && ec(e, n), zo(t, !0), Il();
}
const tl = /* @__PURE__ */ new Set();
function Tl() {
  if (!y.project) return;
  const e = et.get(y.project), t = document.activeElement, n = (r) => [...tl].some((o) => o.project === y.project && o.direction === r);
  if (e ? (ss(k.undo, e.canUndo || n("redo")), ss(k.redo, e.canRedo || n("undo"))) : On && (ss(k.undo, On.position !== 0), ss(k.redo, On.position < On.head)), t && (t === k.undo || t === k.redo) && t.disabled) {
    const r = k.undo.parentElement;
    r.tabIndex = -1, r.addEventListener("blur", () => r.removeAttribute("tabindex"), { once: !0 }), r.focus({ preventScroll: !0 });
  }
}
function ss(e, t) {
  e.disabled = !t, e.toggleAttribute("data-disabled", !t);
}
function PT(e, t) {
  const n = et.get(e) ?? null;
  et.set(t, n);
  const r = Ht.get(e);
  r && Ht.set(t, r), sf(t, n?.root ?? null), Ua(t, eo(e)), ec(t, af(e));
}
function Wr() {
  const e = y.project ? et.get(y.project) : null;
  return e ? e.pages.map((t) => t.pageId) : y.document ? [y.document.id] : [];
}
function ko() {
  return y.project ? eo(y.project) ?? et.get(y.project)?.root ?? y.document?.id ?? null : null;
}
function Il() {
  const e = y.project ? et.get(y.project) ?? null : null, t = y.project ? eo(y.project) : null;
  cj({
    index: Ej(e, t),
    count: e ? Math.max(e.pages.length, 1) : 1,
    busy: Ia,
    open: !!(y.project && y.document)
  });
}
function Oc() {
  const e = y.project ? et.get(y.project) : null, t = y.document;
  return e?.pages.some((n) => n.pageId === t?.id) ? e.pages : t ? [{ pageId: t.id, width: t.canvas.width, height: t.canvas.height, version: Te(t) }] : [];
}
function Tw(e) {
  if (!y.document) return { left: 0, right: 0, top: 0, bottom: 0 };
  const t = window.devicePixelRatio || 1, { extents: n } = uf(Oc(), y.document.id, e, e.scale, t), r = (o) => Math.ceil(o * t - 1e-6) / t;
  return { left: r(n.side), right: r(n.side), top: r(n.top), bottom: r(n.bottom) };
}
function Iw(e, t) {
  return { left: e.left + t.left, right: e.right + t.right, top: e.top + t.top, bottom: e.bottom + t.bottom };
}
function RT(e) {
  const t = ko();
  if (!y.document || !t || t === e || k.canvas.hidden) return;
  if (or(), li(), y.zoom === null || !y.pan || !mo) {
    y.pan = null;
    return;
  }
  const n = uf(Oc(), t, mo, mo.scale, window.devicePixelRatio || 1).slots.find((r) => r.pageId === e);
  n && (y.pan = { x: y.pan.x + n.x, y: y.pan.y + n.y });
}
const Wt = new Mn(k.pageStack, {
  fetch: (e, t, n, r, o) => Sg(
    bo(e, t.version, n, { pageId: t.pageId, encode: "fast", ...r ? { region: r } : {} }),
    o
  ),
  outdated: (e) => Hs(e),
  refused: wo,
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
    Do("show page", () => Dc(e), !1);
  },
  duplicate: (e) => {
    Ia || _w(e);
  },
  addAt: (e) => {
    Ia || Fw(e > 0 ? Wr()[e - 1] ?? null : null);
  },
  regions: () => Rs,
  loading: () => ri.pendingKey !== null || ur.pendingKey !== null
});
function Mw(e) {
  const t = y.document;
  if (!y.project || !t) {
    Wt.layout(null);
    return;
  }
  const n = Oc(), r = uf(n, t.id, e, e.scale, window.devicePixelRatio || 1), o = n === et.get(y.project)?.pages, s = Io().bleed ? (xj(t.canvas)?.top ?? 0) * e.scale : 0, a = s >= 4 && s <= 36 ? s : 0;
  Wt.layout({ project: y.project, pages: n, listed: o, active: t.id, stack: r, width: e.width, labelRise: a });
}
function qs(e = Ot !== null || Ur !== 0) {
  if (!y.document || k.canvas.hidden || !pr) return;
  const t = Ot, n = t ? t.zoom / t.from : 1, r = t ? {
    x: (t.view.left - t.left - t.x) / n,
    y: (t.view.top - t.top - t.y) / n,
    width: t.view.width / n,
    height: t.view.height / n
  } : { x: pr.left - Co.x, y: pr.top - Co.y, width: $u.width, height: $u.height };
  Aw.draw(y.document.canvas, {
    x: -r.x * n,
    y: -r.y * n,
    scale: Al * n,
    width: r.width * n,
    height: r.height * n
  }), Wt.look({ rect: r, zoom: Al * n, density: window.devicePixelRatio || 1, moving: e }), Cr.viewChanged(), y.drag?.moved && As(y.drag);
}
const Aw = new G0(Z("rulers"), Z("page-marks"));
function Lw() {
  k.workspace.classList.toggle("show-rulers", Io().rulers);
}
Lw();
mg(() => {
  Lw(), mo && Mw(mo), qs(), Ma();
});
let Au = null, uo = null;
const Br = document.createElement("div");
Br.id = "guide-readout";
Br.setAttribute("aria-hidden", "true");
Br.hidden = !0;
document.body.append(Br);
function gp(e) {
  return uo && Ue(uo.target) ? { ...e.canvas, guides: uo.list } : e.canvas;
}
function $w(e, t) {
  return document.elementsFromPoint(e, t).find((n) => n instanceof HTMLElement && n.matches(".layer-hitbox, #overlay")) ?? null;
}
const Cr = new HP({
  target: ct,
  isShown: (e) => Ue(e) && !k.canvas.hidden,
  page(e) {
    const t = k.canvas.getBoundingClientRect();
    if (!y.document || t.width === 0) return null;
    const { width: n, height: r } = y.document.canvas;
    return e === "vertical" ? { from: t.left, scale: t.width / n, size: n } : { from: t.top, scale: t.height / r, size: r };
  },
  overRuler(e, t, n) {
    if (!Io().rulers) return !1;
    const r = Z("rulers").getBoundingClientRect();
    return e === "vertical" ? t < r.left + nh : n < r.top + nh;
  },
  capture(e, t) {
    try {
      t ? k.canvas.setPointerCapture(e) : k.canvas.hasPointerCapture(e) && k.canvas.releasePointerCapture(e);
    } catch {
    }
  },
  draw(e) {
    Au = e, Ma();
  },
  commit(e, t) {
    const n = vp(e, t);
    n && Ut("edit guides", n);
  },
  click(e) {
    const t = $w(e.clientX, e.clientY);
    if (t?.matches(".layer-hitbox")) {
      const { clientX: n, clientY: r, shiftKey: o, ctrlKey: s, metaKey: a } = e;
      t.dispatchEvent(new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, clientX: n, clientY: r, shiftKey: o, ctrlKey: s, metaKey: a }));
    } else y.selection.length && !e.shiftKey && !e.ctrlKey && !e.metaKey && (y.selection = [], Kt(), lt(), ut());
  }
});
function vp(e, t) {
  if (y.document && Ue(t))
    try {
      const r = Nj(e, gp(y.document));
      uo = { target: t, list: r };
    } catch (r) {
      if (r instanceof tf) return r;
      throw r;
    }
  const n = uo;
  return (e.kind === "add" || e.kind === "layout") && !Io().guides && Zl("guides"), Ma(), be("edit guides", (r) => lj(e, r.canvas), void 0, t).finally(() => {
    uo === n && (uo = null, Ma());
  }), null;
}
function Ow({ project: e, document: t }) {
  return `${e}:${t}`;
}
function Ma() {
  k.overlay.querySelectorAll(".guide-grip").forEach((c) => c.remove());
  const e = y.document, t = ct();
  if (Br.hidden = !Au, !e || !t) return du(null);
  const n = gp(e), r = Va(n), o = Au, s = o?.guide ? r.filter((c) => JSON.stringify(c) !== JSON.stringify(o.guide)) : r;
  Aw.drawGuides(n, s, o && o.position !== null ? { axis: o.axis, position: o.position } : null), o && (Br.textContent = o.position !== null ? u("guides.readout", { position: le(o.position) }) : u(o.guide ? "guides.releaseRemoves" : "guides.releaseCancels"), Br.style.left = `${o.pointer.x + 14}px`, Br.style.top = `${o.pointer.y + 14}px`);
  const { rulers: a, guides: i } = Io();
  if (a && i) {
    const c = k.overlay.querySelector(".handle-box");
    for (const d of s.filter((f) => Ha(n, f))) {
      const f = document.createElement("div");
      f.className = `guide-grip guide-grip-${d.axis}`, f.dataset.position = String(d.position), f.style.setProperty("--at", Lg(n, d)), f.append(document.createElement("span")), f.addEventListener("pointerdown", (p) => Cr.begin(p, d.axis, d));
      for (const p of ["dblclick", "contextmenu"])
        f.addEventListener(p, (m) => {
          if (!(m instanceof MouseEvent)) return;
          m.preventDefault(), m.stopPropagation();
          const { clientX: h, clientY: v } = m;
          $w(h, v)?.dispatchEvent(new MouseEvent(p, { bubbles: !0, cancelable: !0, clientX: h, clientY: v }));
        });
      k.overlay.insertBefore(f, c);
    }
  }
  du({ page: Ow(t), canvas: n });
}
Z("rulers").addEventListener("pointerdown", (e) => {
  const t = e.target instanceof Element ? e.target.closest(".ruler") : null;
  t && Cr.begin(e, t.classList.contains("ruler-top") ? "horizontal" : "vertical", null);
});
async function Do(e, t, n = !0, r = !1) {
  const o = y.project;
  o && await He(e, async () => {
    ww(o), await t(o);
  }, n ? "write" : "read", r ? o : void 0);
}
const Aa = /* @__PURE__ */ new Set();
function Dw(e, t, n) {
  for (const r of Aa)
    r.project === e && r.pages.join() === t.join() && (r.pages = n);
}
function zw() {
  return y.project ? { project: y.project, pages: Wr() } : null;
}
let Vt = null, Ml = null;
function ni(e, t, n = zw()) {
  if (!n) return;
  if (Aa.add(n), n.project !== y.project) return Ut(e, new ke("editNotSent", "edit not sent", null));
  const r = rt.lastWrite;
  Do(e, async (o) => {
    try {
      const s = t(n.pages, o);
      if (!s) return rt.cancelledWrite(r);
      Ia = !0, Il();
      const a = n.pages, i = await Q0(o, await s.change, a);
      Dw(o, a, i.pages), await Tt(s.show(i)), ve(s.message(i));
    } finally {
      Aa.delete(n), Ia = !1, Il();
    }
  }, !0, !0);
}
function Fw(e) {
  ni("add page", (t) => ({
    change: { action: "insert", at: e === null ? 0 : t.indexOf(e) + 1 },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.added", { index: Bw(n, n.pageIds[0]) })
  }));
}
function _w(e, t) {
  ni("duplicate page", () => ({
    change: { action: "duplicate", pageId: e },
    show: (n) => n.pageIds[0] ?? null,
    message: (n) => u("pages.duplicated", { index: Bw(n, n.pageIds[0]) })
  }), t);
}
async function Dc(e) {
  if (!y.project) return;
  await Tt(e, !0);
  const n = Wr();
  ve(u("pages.shown", { index: n.indexOf(ko() ?? "") + 1, count: n.length }));
}
function Bw(e, t) {
  return t ? e.pages.indexOf(t) + 1 : 0;
}
const yr = document.createElement("input");
yr.type = "file";
yr.multiple = !0;
yr.accept = "image/png,image/jpeg,image/webp,image/gif";
yr.hidden = !0;
document.body.append(yr);
yr.addEventListener("change", () => {
  const e = [...yr.files ?? []];
  yr.value = "";
  const t = Ml ?? Vt;
  if (Ml = null, !e.length || !t) return;
  const { page: n, basis: r } = t;
  ni("add images as pages", (o, s) => ({
    change: (async () => {
      const a = [];
      for (const i of e) a.push((await nf(s, it({ project: s, document: n }), i)).asset.id);
      return { action: "insertImages", assets: a, at: o.indexOf(n) + 1 };
    })(),
    show: (a) => a.pageIds[0] ?? null,
    message: (a) => Fe("pages.imagesAdded", a.pageIds.length)
  }), r);
});
Pj({
  previous: () => $m(-1),
  next: () => $m(1),
  // These name the page that the person saw, also when the action waits.
  add: () => Fw(ko()),
  menuOpens: () => {
    Vt && (Vt !== Ml && Aa.delete(Vt.basis), Vt.content && jn.delete(Vt.content));
    const e = ko(), t = zw(), n = _o(ct());
    Vt = e && t ? { page: e, basis: t, content: n } : null, t && Aa.add(t), n && jn.add(n);
  },
  duplicate: () => {
    Vt && _w(Vt.page, Vt.basis);
  },
  addImages: () => {
    Ml = Vt, Bt(yr);
  },
  moveUp: () => Lm(-1),
  moveDown: () => Lm(1),
  remove: () => {
    Vt && TT(Vt);
  }
});
function TT({ page: e, basis: t, content: n }) {
  const r = n && { ...n, seen: new Map(n.seen) };
  r && jn.add(r), ni("remove page", (o, s) => {
    r && jn.delete(r);
    const a = o.indexOf(e), i = et.get(s);
    if (!i || a < 0) throw new ke("pageListChanged", "the page is not in the list", null);
    if (!window.confirm(u("pages.removeConfirm", { index: a + 1 }))) return null;
    const c = e === ko() ? Xj(i, e) : null, d = r && !r.broken ? r.seen.get("page") : void 0;
    if (!d) throw new ke("versionConflict", "the page is not known", null);
    return { change: (async () => (await Jj([1, 17, 7]), { action: "removeUnchanged", pageId: e, expectedRevision: d }))(), show: () => c, message: () => u("pages.removed") };
  }, t);
}
function Lm(e) {
  if (!Vt) return;
  const { page: t, basis: n } = Vt;
  ni("move page", (r) => {
    const o = r.indexOf(t), s = o + e;
    return o < 0 || s < 0 || s >= r.length ? null : { change: { action: "move", pageId: t, to: s }, show: () => t, message: () => u("pages.moved", { index: s + 1 }) };
  }, n);
}
function $m(e) {
  Do("show page", async () => {
    const t = Wr()[Wr().indexOf(ko() ?? "") + e];
    t && await Dc(t);
  }, !1);
}
function zo(e, t = !1) {
  y.document && e.id !== y.document.id && (Eo(), Vl?.());
  const n = as !== null && Te(e) === as.version && (as.revision ?? ft(e)) === ft(e), r = document.activeElement, o = La.held() !== null && r instanceof Element && r.matches("button, summary, input[type=checkbox], input[type=radio]");
  let s = Jw(e);
  if (!(s && n) && !o && y.selection.length && r instanceof HTMLElement && ka(r, $a())) {
    const m = Qe === r && zc(r);
    r.blur(), s && (s = { ...s, waits: !1, all: s.all || m });
  }
  n && tx(as.from, Dt(e)), e !== Om && (Om = e, Qn += 1, Og());
  const a = y.document;
  y.document = e, Sp(e), Cr.pageChanged(), Qb(e);
  const i = a !== e && (!a || Te(a) !== Te(e) || JSON.stringify(a) !== JSON.stringify(e));
  y.project && et.get(y.project)?.pages.find((m) => m.pageId === e.id)?.revision === void 0 && Wt.store.note(Mn.key(y.project, e.id), { version: Te(e) }, i && a?.id === e.id), de.active && i && (de.active.record.thumbnailRevision++, En()), Rg(y.project, e);
  const c = new Set(De(Ne(e)).map(({ layer: m }) => m.id));
  y.selection.every((m) => c.has(m)) || (y.selection = y.selection.filter((m) => c.has(m))), k.version.textContent = le(Te(e)), k.canvasEmpty.hidden = !0, k.canvas.hidden = !1, k.canvasControlsRoot.hidden = !1, qu && (qu = !1, Gs(!0, !1)), CT(), lf(
    `${le(Math.round(e.canvas.width))} × ${le(Math.round(e.canvas.height))}`
  ), y.slots = e.slots ?? [];
  const { drag: d } = y;
  (_n !== null || d && i) && Te(e) !== _n && (un(), d && (d.previewActive = !1, d.adoptedDelta = void 0));
  const f = `${y.project ?? ""}
${e.canvas.width}
${e.canvas.height}`, p = f !== Ou;
  Ou = f, LT(e), $s(), bp(), p ? Er() : wp(), Kt(), ut(), dx(), St?.form.isConnected && !y.selection.length && St.target.project === y.project && St.target.document === e.id ? St.follow(e) : lt(s), Vw(t);
}
function Vw(e = !1) {
  !e && y.project && et.get(y.project) && Hs(y.project), IT().catch((t) => Ut("presets", t)), ZT().catch((t) => Ut("history", t));
}
let Lu = 0;
async function IT() {
  if (!y.project) return;
  const e = ++Lu, t = await hj(y.project);
  e === Lu && (y.presets = t);
}
const MT = 110, Hw = 96, AT = 96;
let Ot = null, br = 0, Ur = 0, Al = 1, Co = { x: 0, y: 0 }, yp = null, $u = { width: 0, height: 0 }, mo = null, pr = null, Ou = null;
function An() {
  k.canvas.dataset.view = Ot !== null || Ur !== 0 ? "moving" : ri.pendingKey !== null || ur.pendingKey !== null ? "loading" : "settled";
}
function qw() {
  An(), Wt.pump();
}
const ri = new db({ onIdle: qw }), ur = new db({ onIdle: qw });
let ra = 0, Ll = null, Qn = 0, Om = null, Rs = !1, Dm = null, da = null, wr = null, go = null, nl = null;
async function Ww() {
  await Promise.all([ri.idle(), ur.idle(), Wt.idle()]);
}
function LT(e) {
  if (!y.project) return;
  const t = Mn.key(y.project, e.id);
  if (nl === t) return;
  const n = nl !== null;
  if (nl = t, !n) return;
  Ts(), $l(null), wr = null;
  const r = Wt.held(y.project, e.id, Fo());
  r && ($l(r.url), wr = { project: y.project, revision: Qn, scale: r.scale });
}
function $l(e) {
  const t = k.canvasImage.src;
  e === null ? k.canvasImage.removeAttribute("src") : k.canvasImage.src = e, t.startsWith("blob:") && t !== e && !Wt.store.owns(t) && URL.revokeObjectURL(t);
}
function bp(e = 0) {
  if (!y.project || !y.document) return;
  const t = y.project, n = Te(y.document), r = Qn, o = Fo(), s = Oc().length > 1 ? Mn.key(t, y.document.id) : null, a = s === null ? null : Wt.store.content(s);
  Ll = o, ra += 1;
  const i = ra;
  ri.request(`${t}
${n}
${o}
${ra}`, async (c) => {
    let d;
    try {
      d = await Sg(bo(t, n, o, { encode: "fast" }), c);
    } catch (v) {
      if (c.aborted || Tg(v)) return;
      e === 0 && Ut("preview", v);
      const w = wo(v) ? void 0 : Na[e];
      if (w === void 0) {
        ra === i && !wo(v) && (Ll = null);
        return;
      }
      window.setTimeout(() => {
        ra === i && y.project === t && Qn === r && bp(e + 1);
      }, w);
      return;
    }
    const f = y.document;
    if (c.aborted || y.project !== t || !f || Qn !== r)
      return;
    const { blob: p, revision: m } = d, h = s !== null && a !== null ? Wt.store.answered(s, a, m) : null;
    $l((s !== null && h !== null ? Wt.store.put(s, h, o, p) : null) ?? URL.createObjectURL(p)), wr = { project: t, revision: r, scale: o }, !y.drag && (_n === null || n >= _n) && un(), k.canvasImage.dataset.previewName = f.name ?? t, k.canvasImage.alt = u("canvas.previewAlt", { name: f.name ?? t }), go && !Kw() && Ts(), Gw(), dT();
  }), An();
}
function $T() {
  !y.document || Fo() === Ll || bp();
}
function Ws() {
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
function oi(e = Ws()) {
  if (!y.document) return 1;
  const t = Math.max(1, k.stageViewport.clientWidth - e.left - e.right), n = Math.max(1, k.stageViewport.clientHeight - e.top - e.bottom);
  return Math.min(
    t / y.document.canvas.width,
    n / y.document.canvas.height,
    1
  );
}
function si() {
  return y.zoom ?? oi();
}
function Fo() {
  if (!y.document) return 1;
  const e = Math.max(1, window.devicePixelRatio || 1);
  return ub(y.document.canvas, si() * e);
}
function Uw() {
  return Al * (window.devicePixelRatio || 1);
}
function Kw() {
  return !Rs || !y.document || k.canvas.hidden ? !1 : fb(Fo(), Uw());
}
function Ts() {
  const e = go;
  go = null, e && (e.image.remove(), URL.revokeObjectURL(e.url));
}
function Gw() {
  const e = go;
  if (!e) return;
  const t = y.document !== null && e.project === y.project && e.revision === Qn, n = wr !== null && wr.project === e.project && wr.revision === e.revision;
  e.image.hidden = !(t || n);
}
function zm() {
  Rs && (Rs = !1, console.warn("the engine does not render preview regions; the editor shows the whole-canvas preview only"), Ts());
}
function wp() {
  if (!y.project || !y.document || k.canvas.hidden || !Kw()) {
    ur.cancel();
    const f = y.document ? Fo() : 0;
    (!Rs || !y.document || k.canvas.hidden || wr !== null && wr.scale >= f) && Ts(), An();
    return;
  }
  const e = y.project, t = { width: y.document.canvas.width, height: y.document.canvas.height }, n = Te(y.document), r = Qn, o = window.devicePixelRatio || 1, s = Uw(), a = pb(t, Pp(k.canvas), No()), i = a && hb(t, a, s, Math.round(AT * o));
  if (!a || !i) {
    ur.cancel(), Ts(), An();
    return;
  }
  const c = go;
  if (c && c.project === e && c.revision === r && Math.abs(c.region.scale - i.scale) <= i.scale * 1e-9 && mb(c.region, a, t, 0.5 / i.scale)) {
    ur.cancel(), An();
    return;
  }
  const d = [e, r, i.scale, i.x, i.y, i.w, i.h].join(`
`);
  if (d === Dm) {
    ur.cancel(), An();
    return;
  }
  ur.request(d, async (f) => {
    let p;
    try {
      const b = await Jl(
        bo(e, n, i.scale, { region: i, encode: "fast" }),
        f
      ), S = fN(new Uint8Array(await b.slice(0, 24).arrayBuffer()));
      if (S && !Xh(S, i.pixels)) {
        zm();
        return;
      }
      p = URL.createObjectURL(b);
    } catch (b) {
      if (f.aborted || Tg(b)) return;
      b instanceof ke && b.code === "previewTooLarge" ? Dm = d : wo(b) ? Ut("preview", b) : OT(d, b);
      return;
    }
    const m = document.createElement("img");
    m.id = "canvas-region", m.alt = "", m.draggable = !1, m.src = p;
    const h = await m.decode().then(() => !0, () => !1), v = f.aborted || y.project !== e || !y.document || Qn !== r, w = h && Xh({ width: m.naturalWidth, height: m.naturalHeight }, i.pixels);
    if (h && !w && zm(), v || !w) {
      URL.revokeObjectURL(p);
      return;
    }
    m.style.left = `${i.x / t.width * 100}%`, m.style.top = `${i.y / t.height * 100}%`, m.style.width = `${i.w / t.width * 100}%`, m.style.height = `${i.h / t.height * 100}%`, m.dataset.version = String(n), m.dataset.scale = String(i.scale), m.dataset.region = [i.x, i.y, i.w, i.h].join(",");
    const x = go;
    go = { project: e, revision: r, region: i, url: p, image: m }, da = null, Gw(), k.canvasImage.after(m), x && (x.image.remove(), URL.revokeObjectURL(x.url));
  }), An();
}
function OT(e, t) {
  const n = { key: e, count: da?.key === e ? da.count + 1 : 1 };
  n.count === 1 && Ut("preview", t);
  const r = Na[n.count - 1];
  da = r === void 0 ? null : n, r !== void 0 && window.setTimeout(() => {
    da === n && Ur === 0 && wp();
  }, r);
}
function DT() {
  y.document && pb(y.document.canvas, Pp(k.canvas), No()) && $T(), wp();
}
function Kt(e = !1) {
  gT.setSnapshot({
    document: y.document,
    selectedIds: y.selection,
    pressed: Es.held(),
    query: ks,
    rename: vw,
    history: On,
    dock: Cs,
    thumbnails: zT()
  }, e);
}
let Fm = null, _m = null;
function zT() {
  return y.project !== Fm && (Fm = y.project, Rj(y.project)), !y.project || !y.document || (y.document !== _m && (_m = y.document, Og()), De(Ne(y.document)).length > Tj) ? null : {
    project: y.project,
    version: Te(y.document),
    canvas: { width: y.document.canvas.width, height: y.document.canvas.height }
  };
}
function xp(e, t) {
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
function jp(e, t) {
  let n = t;
  for (; n; ) {
    const r = e.find((o) => o.layer.id === n);
    if (!r || r.layer.transform.flipHorizontal || r.layer.transform.flipVertical) return null;
    n = r.parent;
  }
  return xp(e, t);
}
function ut() {
  Rl.reposition();
  for (const c of [...k.overlay.children])
    (!y.editingText || !c.matches(".inline-text-editor, .inline-text-warning")) && c.remove();
  if (Ma(), !y.document) return;
  const { width: e, height: t } = y.document.canvas, n = De(Ne(y.document)), r = n.flatMap(({ layer: c, parent: d }) => {
    const f = jp(n, d);
    return f ? [{
      layer: c,
      x: c.transform.x + f.x,
      y: c.transform.y + f.y,
      width: c.transform.width,
      height: c.transform.height
    }] : [];
  });
  for (const c of r) {
    const d = document.createElement("div");
    d.className = "layer-hitbox", d.dataset.id = c.layer.id, d.style.left = `${c.x / e * 100}%`, d.style.top = `${c.y / t * 100}%`, d.style.width = `${c.width / e * 100}%`, d.style.height = `${c.height / t * 100}%`, d.style.transformOrigin = "center", d.style.transform = `rotate(${c.layer.transform.rotation ?? 0}deg)`, d.addEventListener("pointerdown", (f) => {
      f.shiftKey || f.ctrlKey || f.metaKey ? y.selection = y.selection.includes(c.layer.id) ? y.selection.filter((p) => p !== c.layer.id) : [...y.selection, c.layer.id] : y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Kt(), lt(), ut();
    }), d.addEventListener("dblclick", (f) => {
      f.stopPropagation(), Po(c.layer.id);
    }), d.addEventListener("contextmenu", (f) => {
      f.preventDefault(), y.selection.includes(c.layer.id) || (y.selection = [c.layer.id]), Kt(), lt(), ut(), za(f.clientX, f.clientY);
    }), jT(d), k.overlay.append(d);
  }
  const o = r.filter(({ layer: c }) => y.selection.includes(c.id));
  if (o.length === 0) return;
  Cp(o.map(({ layer: c }) => c.id));
  const s = o.length === 1 ? {
    x: o[0].x,
    y: o[0].y,
    width: o[0].width,
    height: o[0].height
  } : Ac(o.map((c) => ({
    x: c.x,
    y: c.y,
    width: c.width,
    height: c.height,
    rotation: c.layer.transform.rotation ?? 0
  }))), a = document.createElement("div");
  if (a.className = "handle-box", a.style.left = `${s.x / e * 100}%`, a.style.top = `${s.y / t * 100}%`, a.style.width = `${s.width / e * 100}%`, a.style.height = `${s.height / t * 100}%`, a.style.transformOrigin = "center", o.length === 1 && (a.style.transform = `rotate(${o[0]?.layer.transform.rotation ?? 0}deg)`), a.dataset.ids = y.selection.join(","), a.addEventListener("contextmenu", (c) => {
    c.preventDefault(), c.stopPropagation(), za(c.clientX, c.clientY);
  }), o.every(({ layer: c }) => Rt(c))) {
    a.addEventListener("pointerdown", (d) => Od(d, o, "move")), a.addEventListener("dblclick", (d) => {
      d.stopPropagation();
      const f = o.length === 1 && o[0]?.layer.type === "text" ? o[0].layer : null;
      f && Po(f.id);
    }), Iu() || (a.title = u("canvas.resizeUnavailable"));
    for (const d of Iu() ? ["nw", "n", "ne", "e", "se", "s", "sw", "w"] : []) {
      const f = document.createElement("button");
      f.type = "button", f.className = `resize-handle handle-${d}`, f.dataset.handle = d, f.dataset.resizeHandle = d, f.setAttribute("aria-label", u("canvas.resizeHandle", { handle: d })), f.title = u("canvas.resizeHelp"), f.setAttribute("aria-description", f.title), f.dataset.i18nAttr = "title:canvas.resizeHelp;aria-description:canvas.resizeHelp", f.addEventListener("pointerdown", (p) => {
        p.stopPropagation(), Od(p, o, "resize", d);
      }), a.append(f);
    }
    const c = document.createElement("button");
    c.type = "button", c.className = "rotation-handle", c.setAttribute("aria-label", u("canvas.rotateSelection")), c.dataset.i18nAttr = "aria-label:canvas.rotateSelection", c.innerHTML = '<i class="ph ph-arrow-clockwise" aria-hidden="true"></i>', c.addEventListener("pointerdown", (d) => {
      d.stopPropagation(), Od(d, o, "rotate");
    }), a.append(c);
  } else
    a.classList.add("guarded"), a.title = o.map(({ layer: c }) => Ps(c)).filter(Boolean).join("; ");
  k.overlay.append(a);
}
k.canvas.addEventListener("dblclick", (e) => {
  if (e.target !== k.canvas) return;
  const { clientX: t, clientY: n } = e;
  document.elementsFromPoint(t, n).find((r) => r.matches(".handle-box, .layer-hitbox"))?.dispatchEvent(new MouseEvent("dblclick", { cancelable: !0, clientX: t, clientY: n }));
});
let St = null;
const rl = /* @__PURE__ */ new Map();
function Bm(e) {
  return qb(e.canvas, [...rl].filter(([, t]) => t === e.id).map(([t]) => t));
}
let $i = null;
const FT = {
  dimension: "canvas.invalidDimension",
  inset: "canvas.invalidInset",
  side: "canvas.emptySide"
}, Oi = {
  margins: { label: "canvas.margins", hint: "canvas.marginsHint", clear: "canvas.clearMargins" },
  bleed: { label: "canvas.bleed", hint: "canvas.bleedHint", clear: "canvas.clearBleed" }
};
function _T(e) {
  const t = ct();
  if (!y.document || !t) return;
  let n = Bm(y.document), r = y.document.assets ?? [];
  const o = de.active?.record.canvasDrafts;
  let s = kP(o?.get(t.document), n);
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
    ...es.map((R) => `<fieldset class="canvas-insets" id="canvas-${R}" aria-describedby="canvas-${R}-hint"><legend data-i18n="${Oi[R].label}"></legend><p id="canvas-${R}-hint" class="hint" data-i18n="${Oi[R].hint}"></p><div id="canvas-${R}-linked-mount"></div><div class="property-grid">${In.map((D) => `<div class="field" id="canvas-${R}-${D}-mount"></div>`).join("")}</div><div id="canvas-${R}-clear-mount"></div></fieldset>`),
    '<p id="canvas-overtaken" class="hint" role="status" hidden></p>',
    '<p id="canvas-error" class="control-error" role="alert" hidden></p>',
    '<div class="canvas-actions"><div id="canvas-reset-mount"></div><div id="canvas-apply-mount"></div></div>'
  ].join("");
  for (const R of a.querySelectorAll(".canvas-insets [data-i18n]"))
    R.textContent = u(R.dataset.i18n);
  const i = (R) => a.querySelector(`#${R}`), c = (R) => {
    let D = R();
    return Ee.push(() => D()), () => gl(() => {
      D(), D = R();
    });
  }, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  let p = null, m = null;
  const h = (R, D) => {
    R.disabled = !D, D ? R.removeAttribute("data-disabled") : R.setAttribute("data-disabled", "true");
  }, v = (R) => R === "width" ? u("canvas.widthPx") : R === "height" ? u("canvas.heightPx") : u(`canvas.side.${R.split(".")[1]}`);
  for (const R of kl) {
    const D = `canvas-${R.replace(".", "-")}`;
    Ee.push(Qt(i(`${D}-mount`), {
      id: D,
      label: () => v(R),
      value: js(s, n, R),
      type: "number",
      step: "any",
      ...R.includes(".") ? {} : { min: 0 },
      onMount(H) {
        if (d.get(R) === H) return;
        const L = H;
        d.set(R, L), f.set(L, R), O();
      },
      onCommit: () => {
      }
    }));
  }
  const w = { margins: Ri(s, n, "margins"), bleed: Ri(s, n, "bleed") }, x = {}, b = Object.fromEntries(es.map((R) => [R, c(() => ga(i(`canvas-${R}-linked-mount`), {
    id: `canvas-${R}-linked`,
    label: () => u("canvas.sidesLinked"),
    checked: w[R],
    onChange(D) {
      if (w[R] = D, !D || Ri(s, n, R)) return;
      const H = In.filter((W) => !s.texts[`${R}.${W}`]?.bad), L = [x[R], ...H].find((W) => W && H.includes(W));
      if (!L) return;
      const V = js(s, n, `${R}.${L}`);
      for (const W of In) S(`${R}.${W}`, V);
      q();
    }
  }))]));
  for (const R of es)
    Ee.push(kt(i(`canvas-${R}-clear-mount`), {
      id: `canvas-${R}-clear`,
      label: () => u(Oi[R].clear),
      variant: "subtle",
      onClick() {
        for (const D of In) S(`${R}.${D}`, "");
        q();
      }
    }));
  function S(R, D) {
    const H = d.get(R);
    H && (H.value = D), cm(s, n, R, D, !1);
  }
  let j = "#ffffff", C = !1;
  const E = () => {
    j = s.background?.color ?? n.background ?? "#ffffff", C = s.background?.transparent ?? n.background == null;
  };
  E();
  const I = c(() => ow(i("canvas-background-paint"), {
    id: "canvas-background",
    label: u("common.background"),
    value: j,
    disabled: !1,
    badText: s.badColor,
    onBadText(R) {
      R === void 0 ? delete s.badColor : s.badColor = R, O();
    },
    onCommit(R) {
      j = R, C && (C = !1, A()), bu(s, n, j, C), O();
    }
  })), A = c(() => ga(i("canvas-transparent-mount"), {
    id: "canvas-transparent",
    label: () => u("canvas.transparentBackground"),
    checked: C,
    onChange(R) {
      C = R, R && s.badColor !== void 0 && (delete s.badColor, I()), bu(s, n, j, C), O();
    }
  }));
  let P = n.backgroundImage ?? null;
  const $ = c(() => CR(i("canvas-background-image-mount"), {
    assets: r,
    value: P,
    onChange(R) {
      P = R, be(R ? "set canvas background image" : "clear canvas background image", R ? { op: "updateCanvas", backgroundImage: R } : { op: "updateCanvas", clearBackgroundImage: !0 }, void 0, t);
    },
    onUpload(R) {
      const D = P?.fit ?? "fill";
      So("upload canvas background image", async (H, L) => {
        const { asset: V, revision: W } = await Lx(H, L, R);
        return Mo(H.project, it(H), { op: "updateCanvas", backgroundImage: { asset: V.id, fit: D } }, Te(L), !1, W);
      }, t);
    }
  })), T = PR(i("canvas-size-anchor-grid"), s.anchor ?? "top-left", !0, (R) => {
    s.anchor = R, O();
  });
  Ee.push(T.destroy);
  const B = a.querySelector(".canvas-anchor-fieldset"), z = i("canvas-overtaken"), _ = i("canvas-error");
  $i?.document === t.document && (_.textContent = $i.message, _.hidden = !1), $i = null, Ee.push(kt(i("canvas-reset-mount"), {
    id: "canvas-reset",
    type: "reset",
    label: () => u("canvas.reset"),
    title: () => u("canvas.resetHint"),
    disabled: !0,
    onMount: (R) => {
      m = R, O();
    },
    onClick: () => {
    }
  })), Ee.push(kt(i("canvas-apply-mount"), {
    id: "canvas-apply",
    type: "submit",
    label: () => u("canvas.applyChanges"),
    className: "primary",
    disabled: !0,
    onMount: (R) => {
      p = R, O();
    },
    onClick: () => {
    }
  }));
  function O() {
    if (!p || !m || d.size < kl.length) return;
    for (const [H, L] of d) {
      const V = wP(s, n, H);
      L.setCustomValidity(V ? u(FT[V]) : "");
    }
    a.querySelector("input[data-paint-solid]")?.setCustomValidity(s.badColor === void 0 ? "" : u("canvas.invalidColor")), B.disabled = !Cl(s), T.setState(s.anchor ?? "top-left", !Cl(s));
    const R = xP(s, n).map((H) => {
      if (H === "background") {
        const V = n.background ?? null, W = V === null ? u("canvas.transparentBackground") : typeof V == "string" ? V : u("paint.gradient");
        return `${u("common.background")}: ${W}`;
      }
      return `${H.includes(".") ? `${u(Oi[H.split(".")[0]].label)} ` : ""}${v(H)}: ${xs(n, H) || "–"}`;
    }), D = R.length ? u("canvas.overtaken", { fields: R.join(", ") }) : "";
    z.textContent !== D && (z.textContent = D), z.hidden = !D, h(p, !Nd(s)), h(m, !Nd(s));
  }
  function q() {
    _.hidden = !0, _.textContent = "", O();
  }
  const F = (R) => {
    const D = R.target, H = D instanceof HTMLInputElement ? f.get(D) : void 0;
    if (H && D instanceof HTMLInputElement) {
      (R.type === "input" || !s.texts[H]?.bad) && cm(s, n, H, D.value, D.validity.badInput);
      const L = es.find((V) => H.startsWith(`${V}.`));
      if (L && R.type === "input" && (x[L] = H.split(".")[1]), L && w[L] && R.type === "input" && !D.validity.badInput)
        for (const V of In) `${L}.${V}` !== H && S(`${L}.${V}`, D.value);
    }
    q();
  };
  a.addEventListener("input", F), a.addEventListener("change", F), a.addEventListener("reset", (R) => {
    R.preventDefault();
    const D = s.badColor !== void 0;
    s = yu(), _.hidden = !0, D && I(), y.document?.id === t.document && N(y.document), d.get("width")?.focus();
  }), a.addEventListener("submit", (R) => {
    if (R.preventDefault(), O(), !p || p.disabled || !a.reportValidity()) return;
    const D = jP(s, n);
    if (D) {
      _.textContent = u(
        D.axis === "width" ? "canvas.noSafeWidth" : "canvas.noSafeHeight",
        { total: le(D.total), size: le(D.size) }
      ), _.hidden = !1;
      return;
    }
    const H = s, L = Object.keys(H.texts).length > 0;
    s = yu(), rl.set(H, t.document), n = qb(n, [H]), q(), M(), be("update canvas", (V) => rp(H, V.canvas), (V) => {
      rl.delete(H);
      const Q = Ue(t) && St?.target.document === t.document;
      Q && St.keep(), o?.set(t.document, SP(H, o.get(t.document))), Q && (L && V instanceof ke && wo(V) && ($i = { document: t.document, message: Vs(V) }), St = null, lt());
    }, t).finally(() => {
      rl.delete(H) && y.document?.id === t.document && St?.form.isConnected && St.target.document === t.document && St.follow(y.document);
    });
  });
  function M() {
    Nd(s) ? o?.delete(t.document) : o?.set(t.document, structuredClone(s));
  }
  function N(R) {
    const D = { color: j, transparent: C }, H = n;
    n = Bm(R), Hb(s, n);
    for (const [V, W] of d) {
      const Q = xs(n, V);
      !s.texts[V] && (W.value !== Q || W.validity.badInput) && (W.value = Q);
    }
    for (const V of es) {
      const W = Ri(s, n, V), Q = In.some((ee) => s.texts[`${V}.${ee}`]);
      W === w[V] || W && (Q || JSON.stringify(H[V]) === JSON.stringify(n[V])) || (w[V] = W, b[V]());
    }
    E(), !Ad(D.color, j) && !a.querySelector("[data-unapplied-paint]") && I(), D.transparent !== C && A();
    const L = n.backgroundImage ?? null;
    (!Ad(L, P) || !Ad(r, R.assets ?? [])) && (P = L, r = R.assets ?? [], $()), O();
  }
  St = { target: t, form: a, follow: N, keep: M }, O(), e.append(a);
}
function ps(e, t) {
  const n = aT(
    e,
    t,
    !["Clip and mirror", "Appearance", "Effects", "Presets", "Slots"].includes(t)
  );
  return Xw.push(n.destroy), n.body;
}
const Yw = [], Ee = [], Xw = [];
let Vr = 0;
function Md(e, t, n, r, o, s, a, i, c = !1) {
  Ee.push(ow(e, { id: t, label: n, value: r, disabled: o, onCommit: s, className: a, clear: i, compact: c }));
}
function Ad(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function Vm(e, t) {
  const n = jN({ store: () => _r }, (r) => {
    be("change font", { op: "update", id: e.id, fontFamily: r });
  });
  return Yw.push(n), n.setFamily(e.fontFamily), n.setDisabled(t), n;
}
let Hm = "";
function BT(e) {
  const t = e.map((n) => n.id).join(",");
  t !== Hm && e.length === 1 && e[0]?.type === "text" && (ro("properties"), window.matchMedia("(max-width: 720px)").matches && !Yc() && Wn(!0)), Hm = t;
}
let Ol = !1;
const La = cP(
  (e) => e instanceof Element && [k.inspector, k.advancedInspector].some((t) => t.contains(e)) ? e.closest("button, summary, label, input[type=checkbox], input[type=radio]") : null,
  () => {
    const e = _o(ct());
    return e && y.document ? { basis: e, doc: Dt(y.document) } : null;
  },
  () => {
    Ol && (Ol = !1, lt());
  }
);
function VT(e, t) {
  const n = La.clicking();
  if (!n || n.basis.target.project !== e.project || n.basis.target.document !== e.document) return _o(e);
  const r = { ...n.basis, seen: new Map(n.basis.seen) }, o = y.document && Ue(e) ? Qr(Dt(y.document)) : /* @__PURE__ */ new Map(), s = Qr(n.doc);
  for (const a of t) {
    const { id: i, op: c, ...d } = a, [f, p] = [s.get(i ?? ""), o.get(i ?? "")];
    if (!(!f || !p))
      for (const [m, h] of Object.entries(d))
        h !== null && typeof h == "object" && JSON.stringify(f[m]) !== JSON.stringify(p[m]) && (r.broken = !0);
  }
  return r;
}
function Qr(e) {
  return new Map(De(Ne(e)).map(({ layer: t }) => [t.id, t]));
}
let Dl = "", zl = null;
const Fl = (e = y.document) => `${y.project}
${e?.id}
${y.selection.join()}`, HT = "[data-inspector-field], [data-paint-solid]", zc = (e) => e instanceof HTMLElement && e.matches(HT) && !e.closest("form, .slot-row"), $a = () => [k.inspector, k.advancedInspector, k.positionFields], qT = new tP($a);
function Jw(e = y.document) {
  const t = document.activeElement;
  if (!(t instanceof HTMLElement) || !y.selection.length || Dl !== Fl(e)) return null;
  const n = ka(t, $a());
  if (!n || n === t && !t.matches(uu)) return null;
  const r = Qe === t || n !== t || t.closest("[data-draft]") !== null, o = t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? t : null, s = !!o?.value && document.getSelection()?.toString() === o.value, a = o && o.type !== "checkbox" && o.type !== "radio" ? o : null, i = im(n, $a()), c = n === t ? null : sm(n), d = c && im(t, [c]);
  return {
    field: t,
    home: n,
    waits: r,
    all: s,
    start: a?.selectionStart ?? null,
    end: a?.selectionEnd ?? null,
    find: () => {
      const f = i(), p = d && f ? sm(f) : null;
      return d ? p && d(p) : f;
    }
  };
}
const WT = ["text", "search", "url", "tel", "password", "textarea"];
function Zw(e, t = 20) {
  const { all: n, start: r, end: o, home: s, find: a } = e, i = a();
  if (s !== e.field && t > 0) {
    const f = document.activeElement;
    if (!i?.closest("[data-paint-popover]")?.contains(f)) {
      (!f || f === document.body || f.matches("[data-paint-trigger]")) && requestAnimationFrame(() => Zw(e, t - 1));
      return;
    }
  }
  if (!i || i.matches(":disabled") || (i.focus({ preventScroll: !0 }), !(i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement))) return;
  const { type: c } = i, d = i instanceof HTMLInputElement && c === "number";
  if (!(!d && !WT.includes(c))) {
    if (n) return i.select();
    d && (i.type = "text"), i.setSelectionRange(r ?? i.value.length, o ?? i.value.length), d && (i.type = c);
  }
}
function lt(e = Jw()) {
  zl = null;
  const t = e?.field;
  if (t && t === document.activeElement) {
    if (e.waits) {
      zl = t, Fc(), k.positionFields.contains(t) || ci(Ct());
      return;
    }
    t.addEventListener("focusout", (o) => o.stopPropagation()), t.matches("[data-paint-solid]") && wm(t.id);
  }
  const n = [];
  for (let o = t?.parentElement; o; o = o.parentElement) o.scrollHeight > o.clientHeight && n.push([o, o.scrollTop]);
  if (e && e.home !== t && xm(e.home.dataset.paintTrigger ?? null), UT(), wm(null), xm(null), !e || Dl !== Fl()) return;
  Zw(e);
  const r = () => {
    for (const [o, s] of n) o.scrollTop !== s && (o.scrollTop = s);
  };
  r(), requestAnimationFrame(r);
}
document.addEventListener("focusout", (e) => {
  e.target === zl && window.setTimeout(() => {
    zl && lt();
  }, 0);
});
function UT() {
  const e = La.held();
  if (e && Ue(e.basis.target)) {
    Ol = !0, Fc(), ci(Ct());
    return;
  }
  La.drop(), Ol = !1, gl(KT);
}
function KT() {
  Dl !== Fl() && fR(), Dl = Fl(), St?.keep(), St = null;
  for (const T of Yw.splice(0)) T.destroy();
  for (const T of Ee.splice(0)) T();
  for (const T of Xw.splice(0)) T();
  lu(k.inspector), lu(k.advancedInspector), k.inspector.replaceChildren(), k.advancedInspector.replaceChildren();
  let e = k.advancedInspector;
  const t = (T) => (e = ps(k.advancedInspector, T), e), n = Ct(), r = n.length === 1 ? n[0] ?? null : null;
  BT(n);
  const o = n.map((T) => T.id).join(",");
  if (o !== Im && (Lr.clear(), Im = o), ci(n), k.inspector.hidden = n.length === 0, Fc(), n.length === 0) {
    const T = document.createElement("p");
    if (T.className = "empty-panel-copy", T.dataset.i18n = y.document ? "editor.setCanvasHint" : "editor.openProjectHint", T.textContent = u(y.document ? "editor.setCanvasHint" : "editor.openProjectHint"), e.append(T), y.document) {
      const B = ps(k.advancedInspector, "Canvas");
      _T(B);
      const z = ct();
      z && Ee.push(VN(ps(k.advancedInspector, "Guides"), (_) => {
        const O = vp(_, z);
        return O && jl(O);
      }, (_) => ve(_, "error"), up.open));
    }
    return;
  }
  const s = n.some((T) => !Rt(T));
  let a = 0;
  const i = (T, B, z, _ = s, O = "toolbar-action", q, F = !1) => {
    const M = document.createElement("span");
    return M.className = "inspector-button-host", M.style.display = "contents", Ee.push(kt(M, {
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
    })), M;
  };
  if (r?.type === "text") {
    const T = document.createElement("label");
    T.className = "toolbar-field toolbar-font", T.append(Tm("editor.fontFamily")), T.firstElementChild?.classList.add("sr-only");
    const B = Vm(r, s);
    T.append(B.root), k.inspector.append(T);
    const z = document.createElement("span");
    z.className = "toolbar-field toolbar-number", Ee.push(Qt(z, {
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
    })), k.inspector.append(z);
    const _ = document.createElement("div");
    _.className = "toolbar-paint", Md(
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
        be(`align text ${q}`, { op: "update", id: r.id, align: q });
      }, s, "icon-button toolbar-icon", (R) => {
        const D = (r.align ?? "left") === q;
        R.dataset.textAlign = q, R.classList.toggle("selected", D), R.setAttribute("aria-pressed", String(D));
      }, !0);
      k.inspector.append(N);
    }
    const O = document.createElement("span");
    O.className = "toolbar-divider", k.inspector.append(O);
  } else {
    const T = document.createElement("span");
    T.className = "selection-label", n.length === 1 ? T.textContent = r?.type ?? u("editor.layerGeneric") : (T.dataset.i18nCount = "editor.layerCount", T.dataset.count = String(n.length), T.textContent = Fe("editor.layerCount", n.length)), k.inspector.append(T);
  }
  const c = n.map((T) => T.id);
  if (k.inspector.append(
    i("editor.centreHorizontally", "ph-align-center-horizontal", () => {
      be("centre horizontally", { op: "centerOnCanvas", ids: c, axis: "horizontal" });
    }, s, "toolbar-action toolbar-compact"),
    i("editor.centreVertically", "ph-align-center-vertical", () => {
      be("centre vertically", { op: "centerOnCanvas", ids: c, axis: "vertical" });
    }, s, "toolbar-action toolbar-compact"),
    i("position.title", "ph-bounding-box", () => Nr(), !1, "toolbar-action position-button")
  ), c.length > 1) {
    const T = i("layers.groupButton", "ph-stack", () => {
      be("group", { op: "group", ids: c });
    });
    T.toggleAttribute("data-once", !0), k.inspector.append(T);
  }
  if (k.inspector.append(i("editor.duplicate", "ph-copy", () => {
    Sn("duplicate", c.map((T) => ({ op: "duplicate", id: T })));
  })), !r) {
    const T = document.createElement("p");
    T.className = "empty-panel-copy";
    const B = n.filter((_) => _.type === "text"), z = B.length > 1 && new Set(B.map((_) => _.fontFamily)).size > 1;
    T.dataset.i18n = z ? "properties.mixedFonts" : "editor.selectionCountHint", T.textContent = z ? u("properties.mixedFonts") : u("editor.selectionCountHint", { count: n.length }), e.append(T);
    return;
  }
  const d = Ps(r);
  if (d) {
    const T = document.createElement("p");
    T.className = "guarded-note", T.textContent = d, e.append(T);
  }
  const f = (T, B, z, _ = "number", O, q, F = !1) => {
    const M = document.createElement("div");
    M.className = "field", Ee.push(Qt(M, {
      id: q ?? `field-${T.replaceAll(".", "-")}`,
      label: () => u(T),
      value: B,
      type: _,
      className: q,
      disabled: d !== null || F,
      list: O,
      scrub: T === "properties.fontSize" ? { min: 1 } : T === "properties.cornerRadius" || T === "properties.clipRadius" ? { min: 0 } : void 0,
      onCommit(N) {
        const R = z(N);
        R && be(`change ${u(T)}`, R);
      }
    })), e.append(M);
  }, p = (T, B, z, _, O, q = !1) => {
    const F = document.createElement("div");
    F.className = "field", Ee.push(Qt(F, {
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
    q.className = "field paint-field", Md(
      q,
      B,
      u(T),
      z,
      d !== null,
      (F) => {
        const M = _(F);
        M && be(`change ${u(T)}`, M);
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
  if (r.type === "text") {
    e = t("Typography");
    const T = document.createElement("span");
    T.style.display = "contents", Ee.push(kt(T, {
      id: "edit-layer-text",
      label: () => u("canvas.editText"),
      icon: "ph-pencil-simple",
      className: "wide-action edit-text-button",
      disabled: d !== null,
      onClick: () => Po(r.id)
    })), e.append(T);
    const B = _r.families.includes(r.fontFamily), z = document.createElement("div");
    z.className = "current-font-summary";
    const _ = document.createElement("strong");
    _.className = "current-font-family", _.textContent = r.fontFamily;
    const O = document.createElement("span");
    if (O.className = "current-font-face", O.textContent = `${r.fontWeight ?? 400} · ${r.fontStyle ?? "normal"} · ${r.fontSize} px`, z.append(_, O), B) {
      const L = document.createElement("span");
      L.className = "current-font-specimen";
      const V = _r.faces.find(
        (W) => W.family === r.fontFamily && W.weight === (r.fontWeight ?? 400) && W.style === (r.fontStyle ?? "normal")
      );
      if (V)
        vb(L, V);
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
          He("fonts", () => Ro(!0), "read");
        }
      })), z.append(L, V);
    }
    e.append(z);
    const q = document.createElement("label");
    q.className = "field", q.append(Tm("properties.font"));
    const F = Vm(r, d !== null);
    q.append(F.root), e.append(q), f("properties.fontSize", String(r.fontSize), (L) => ({ op: "update", id: r.id, fontSize: Number(L) })), f("properties.lineHeight", String(r.lineHeight ?? 1.2), (L) => ({ op: "update", id: r.id, lineHeight: Number(L) })), f("properties.paragraphSpacing", String(r.paragraphSpacing ?? 0), (L) => ({ op: "update", id: r.id, paragraphSpacing: Number(L) }));
    const M = yb(r.fontFamily, _r.faces);
    if (M.length) {
      const L = r.fontWeight ?? 400, V = r.fontStyle ?? "normal", W = [.../* @__PURE__ */ new Set([
        ...M.filter((Q) => Q.style === V).map((Q) => Q.weight),
        L
      ])].sort((Q, ee) => Q - ee);
      p(
        "properties.weight",
        "font-weight",
        String(L),
        W.map((Q) => ({ value: String(Q), label: String(Q) })),
        (Q) => {
          be("change Weight", { op: "update", id: r.id, fontWeight: Number(Q) });
        }
      );
    } else
      f("properties.weight", String(r.fontWeight ?? 400), (L) => ({ op: "update", id: r.id, fontWeight: Number(L) }));
    f("properties.letterSpacing", String(r.letterSpacing ?? 0), (L) => ({ op: "update", id: r.id, letterSpacing: Number(L) }));
    const N = r.fontStyle ?? "normal", R = r.fontWeight ?? 400, D = M.filter((L) => L.weight === R).map((L) => L.style === "oblique" ? "italic" : L.style), H = M.length ? [.../* @__PURE__ */ new Set([...D, N])] : [N];
    if (p(
      "properties.style",
      "font-style",
      r.fontStyle ?? "normal",
      H.map((L) => ({ value: L, label: L })),
      (L) => {
        be("change font style", { op: "update", id: r.id, fontStyle: L });
      }
    ), p(
      "properties.verticalAlign",
      "vertical-align",
      r.verticalAlign ?? "top",
      ["top", "middle", "bottom"].map((L) => ({ value: L, label: L })),
      (L) => {
        be("change vertical align", { op: "update", id: r.id, verticalAlign: L });
      }
    ), m(
      "properties.colour",
      "text-fill",
      r.color ?? "#000000",
      (L) => ({ op: "update", id: r.id, color: L })
    ), m(
      "properties.strokeColour",
      "text-stroke",
      r.stroke?.color ?? "#000000",
      (L) => $r(`change ${u("properties.strokeColour")}`, r.id, (V) => ({ stroke: { width: 1, ...Jo(V), color: L } })),
      { className: "text-stroke-none", disabled: !r.stroke, onClear: () => {
        be("clear text stroke", { op: "update", id: r.id, stroke: null });
      } }
    ), f("properties.strokeWidth", String(r.stroke?.width ?? 1), (L) => $r(`change ${u("properties.strokeWidth")}`, r.id, (V) => ({ stroke: { color: "#000000", ...Jo(V), width: Number(L) } }))), y.project && y.document) {
      const L = $d(y.project, y.document, r), V = document.createElement("div");
      e.append(V), Ee.push(jR(V, {
        capture: L,
        layer: r,
        drafts: jo,
        disabled: d !== null,
        now: () => y.document?.id === L.document ? $d(L.project, y.document, r) : L,
        fonts: { store: () => _r },
        submit: sI,
        reload: async () => {
          const W = await rt.outcome("reload runs", async () => {
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const Q = await Wa(L.project, it(L));
            if (y.project !== L.project || y.document?.id !== L.document) throw new Error(u("runs.notSent"));
            const ee = De(Ne(Q)).find((ue) => ue.layer.id === L.layer)?.layer;
            if (!ee || ee.type !== "text") throw new Error(u("runs.notSent"));
            jo.set(Lc(L), aw($d(L.project, Q, ee))), zo(Q);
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
    O.className = "field", Ee.push(Qt(O, {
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
  }, w = r.transform;
  if (v("properties.x", String(w.x), (T) => qm(r, { x: Number(T) })), v("properties.y", String(w.y), (T) => qm(r, { y: Number(T) })), v("properties.width", String(w.width), (T) => Wm(r, { width: Number(T) })), v("properties.height", String(w.height), (T) => Wm(r, { height: Number(T) })), v("properties.rotation", String(w.rotation ?? 0), (T) => ({ op: "rotate", id: r.id, degrees: Number(T) })), v("properties.opacity", String(r.opacity ?? 1), (T) => ({ op: "update", id: r.id, opacity: Number(T) })), e.append(h), (r.type === "image" || r.type === "svg") && (e = t("Media"), p(
    "properties.fit",
    "layer-fit",
    r.fit ?? "fill",
    Ij.map((T) => ({ value: T, label: T })),
    (T) => {
      be("change fit", { op: "update", id: r.id, fit: T });
    }
  ), r.type === "image")) {
    const T = Rm(r), B = mT(r), z = B?.width ?? null, _ = B?.height ?? null, O = typeof z == "number" && z > 0 && typeof _ == "number" && _ > 0, q = document.createElement("p");
    q.className = "hint";
    const F = O ? "canvas.cropAvailableHint" : "canvas.cropUnavailableHint";
    q.dataset.i18n = F, q.textContent = u(F), e.append(q);
    const M = T ?? { x: 0, y: 0, width: z ?? 0, height: _ ?? 0 }, N = (L, V, W, Q) => {
      f(L, String(W), (ee) => Q(Number(ee)), "number", void 0, V, !O);
    }, R = (L) => (V) => {
      !Number.isFinite(V) || (L === "width" || L === "height") && V <= 0 || be(`change ${u("canvas.cropX")}`, (W) => {
        const Q = Qr(W).get(r.id);
        if (Q?.type !== "image") return null;
        const ee = { ...M, ...Rm(Q) ?? {}, [L]: V };
        return ee.width > 0 && ee.height > 0 ? { op: "update", id: r.id, crop: ee } : null;
      });
    };
    N("canvas.cropX", "crop-x", M.x, R("x")), N("canvas.cropY", "crop-y", M.y, R("y")), N("canvas.cropWidth", "crop-width", M.width, R("width")), N("canvas.cropHeight", "crop-height", M.height, R("height"));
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
        be("clear crop", { op: "update", id: r.id, crop: null });
      }
    })), D.append(H), e.append(D);
  }
  const x = fj(r);
  if (x) {
    e = t("Generated");
    const T = document.createElement("p");
    if (T.className = "hint", T.dataset.i18n = "generated.inspectorHint", T.textContent = u("generated.inspectorHint"), e.append(T), x.kind === "chart") {
      const _ = typeof x.spec.type == "string" ? x.spec.type : "bar";
      p(
        "generated.chartType",
        "generated-layer-chart-type",
        _,
        vg.map((O) => ({ value: O, label: u(zb[O]) })),
        (O) => {
          O !== _ && So(
            "change chart type",
            (q, F) => oh(
              q.project,
              it(q),
              r.id,
              { chartType: O },
              Te(F),
              ft(F)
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
        const _ = ct(), O = nr("dialog", [r.id]);
        !_ || !O || bw.replace(x.kind, x.spec, (q) => "spec" in q ? $x(
          "replace generated spec",
          _,
          O,
          (F, M) => oh(
            F.project,
            it(F),
            r.id,
            { spec: q.spec },
            Te(M),
            ft(M)
          ),
          (F) => ve(u("generated.regeneratedVersion", { version: F.version }))
        ) : Promise.resolve());
      }
    })), B.append(z), e.append(B);
  }
  if (r.type === "shape") {
    e = t("Shape");
    const T = rf(r), B = r.stroke?.color ?? mw, z = r.stroke?.width ?? gw, _ = (L, V, W, Q, ee, ue) => {
      const pe = document.createElement("div");
      pe.className = "field shape-field";
      const Le = document.createElement("span");
      Le.dataset.i18n = L, Le.textContent = u(L);
      const se = document.createElement("span");
      se.className = "shape-paint", Md(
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
      r.fill ?? cp,
      !!r.fill,
      (L) => ({ op: "update", id: r.id, fill: L }),
      () => ({ op: "update", id: r.id, fill: null })
    ), _(
      "properties.stroke",
      "shape-stroke",
      B,
      !!r.stroke,
      (L) => $r(`change ${u("properties.stroke")}`, r.id, (V) => ({ stroke: { width: z, ...Jo(V), color: L } })),
      () => ({ op: "update", id: r.id, stroke: null })
    ), f(
      "properties.strokeWidth",
      String(z),
      (L) => $r(`change ${u("properties.strokeWidth")}`, r.id, (V) => ({ stroke: { color: B, ...Jo(V), width: Number(L) } })),
      "number",
      void 0,
      "shape-stroke-width"
    ), T === "rect" && f(
      "properties.cornerRadius",
      String(pj(r)),
      (L) => ({ op: "update", id: r.id, cornerRadius: Number(L) }),
      "number",
      void 0,
      "shape-corner-radius"
    );
    const O = (L, V) => {
      const W = Lr.get(V);
      if (!W) return;
      const Q = document.createElement("span");
      Q.className = `control-error ${V}-note`, Q.textContent = W, L.append(Q);
    }, q = (L) => (V) => {
      Lr.set(
        L,
        V instanceof ke ? Vs(V) : String(V)
      ), lt();
    }, F = document.createElement("div");
    F.className = "field shape-field shape-path";
    const M = r.shape, N = T === "path" && typeof M.d == "string" ? M.d : "";
    Ee.push(Qt(F, {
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
        V && (Lr.delete("path-d"), be("set path data", {
          op: "update",
          id: r.id,
          shape: { kind: "path", d: V }
        }, q("path-d")));
      }
    })), O(F, "path-d"), e.append(F);
    const R = document.createElement("div");
    R.className = "field shape-field shape-dash-row";
    const D = (r.stroke?.dashArray ?? []).join(", ");
    Ee.push(Qt(R, {
      id: "shape-dash",
      label: () => u("canvas.dashPattern"),
      type: "text",
      value: D,
      className: "shape-dash",
      placeholder: u("canvas.dashExample"),
      disabled: d !== null,
      onCommit: (L) => {
        const V = L.trim();
        Lr.delete("dash");
        const W = V ? V.split(",").map((Q) => Number(Q.trim())) : [];
        if (W.some((Q) => !Number.isFinite(Q) || Q <= 0)) {
          Lr.set("dash", u("canvas.dashPositiveError")), lt();
          return;
        }
        if (W.length > rh) {
          Lr.set("dash", u("canvas.dashMaxError", { count: rh })), lt();
          return;
        }
        $r("change dash pattern", r.id, (Q) => ({
          stroke: { color: B, width: z, ...Jo(Q), dashArray: W.length ? W : null }
        }), q("dash"));
      }
    })), O(R, "dash"), e.append(R);
    const H = (L, V, W, Q) => {
      const ee = r.stroke?.[W], ue = typeof ee == "string" ? ee : null, pe = ue && !Q.includes(ue) ? [...Q, ue] : [...Q];
      p(L, V, ue ?? Q[0] ?? "", pe.map((Le) => ({ value: Le, label: Le })), (Le) => {
        $r(`change ${u(L).toLowerCase()}`, r.id, (se) => ({
          stroke: { color: B, width: z, ...Jo(se), [W]: Le }
        }));
      });
    };
    if (H("properties.lineCap", "shape-stroke-cap", "lineCap", ["butt", "round", "square"]), H("properties.lineJoin", "shape-stroke-join", "lineJoin", ["miter", "round", "bevel"]), T === "line") {
      const L = (V, W, Q) => {
        const ee = M[Q], ue = typeof ee == "string" && ee !== "none" && !["arrow", "circle"].includes(ee) ? ["none", "arrow", "circle", ee] : ["none", "arrow", "circle"];
        p(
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
  const b = hT(r), S = [...pT];
  b && !S.includes(b) && S.push(b), p("properties.clip", "clip-shape", b ?? "none", ["none", ...S].map((T) => ({ value: T, label: T })), (T) => {
    if (T === (b ?? "none")) return;
    const B = T === "none" ? null : T === "rect" ? { shape: "rect", cornerRadius: Pm(r) } : { shape: T };
    be("change clip", { op: "update", id: r.id, clip: B });
  }), b === "rect" && f(
    "properties.clipRadius",
    String(Pm(r)),
    (T) => ({
      op: "update",
      id: r.id,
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
    O.className = "field checkbox", Ee.push(ga(O, {
      id: B,
      label: () => u(T),
      checked: _,
      disabled: d !== null,
      className: B,
      onChange: (q) => {
        be(u(T).toLowerCase(), { op: "update", id: r.id, [z]: q });
      }
    })), j.append(O);
  };
  C("properties.flipHorizontal", "flip-horizontal", "flipHorizontal", r.transform.flipHorizontal ?? !1), C("properties.flipVertical", "flip-vertical", "flipVertical", r.transform.flipVertical ?? !1), e.append(j), e = t("Appearance");
  const E = r.blendMode ?? "normal", I = (T) => {
    be("change blend mode", { op: "update", id: r.id, blendMode: T });
  };
  p(
    "properties.blendMode",
    "blend-mode",
    E,
    wg.map((T) => ({ value: T, label: () => u(`blend.${T}`) })),
    I
  ), Ee.push(iw(e, {
    kind: "blend",
    current: E,
    disabled: d !== null,
    choose: I
  })), GT(k.advancedInspector, r, d !== null), YT(k.advancedInspector, r, d !== null), XT(k.advancedInspector, r);
  const A = document.createElement("div");
  A.className = "property-flags";
  const P = document.createElement("div");
  P.className = "field checkbox", Ee.push(ga(P, {
    id: "layer-visible",
    label: () => u("properties.visible"),
    checked: r.visible ?? !0,
    disabled: d !== null,
    onChange: (T) => {
      be("show/hide", { op: "setVisible", id: r.id, visible: T });
    }
  }));
  const $ = document.createElement("div");
  $.className = "field checkbox", Ee.push(ga($, {
    id: "layer-locked",
    label: () => u("properties.locked"),
    checked: r.locked ?? !1,
    disabled: Ps(r, !0) !== null,
    onChange: (T) => {
      be(T ? "lock layer" : "unlock layer", { op: "setLocked", id: r.id, locked: T });
    }
  })), A.append(P, $), e.append(A);
}
function Ld(e) {
  const t = pa.find((n) => n === e);
  return t ? u(`effects.${t}`) : e.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase());
}
function Jo(e) {
  return "stroke" in e && e.stroke ? { ...e.stroke } : {};
}
function $r(e, t, n, r) {
  be(e, (o) => {
    const s = Qr(o).get(t);
    return s ? { op: "update", id: t, ...n(s) } : null;
  }, r);
}
function GT(e, t, n) {
  const r = t.effects ?? [], o = ps(e, "Effects"), s = (p) => {
    $r("effects", t.id, (m) => {
      const h = m.effects ?? [];
      if (h.map(({ type: v }) => v).join() !== r.map(({ type: v }) => v).join()) throw new ke("versionConflict", "edit not made", null);
      return { effects: p(h) };
    });
  };
  for (const [p, m] of r.entries()) {
    const h = document.createElement("div");
    h.className = "effect-row", h.dataset.effect = m.type;
    const v = document.createElement("span");
    v.className = "effect-name", v.textContent = Ld(m.type), pa.some((j) => j === m.type) && (v.dataset.i18n = `effects.${m.type}`), h.append(v);
    const w = bj(m);
    w.length > 1 && h.classList.add("multi");
    const x = (j) => {
      const C = document.createElement("span");
      C.className = "effect-input-host";
      const E = `effect-${t.id}-${p}-${j.name}`;
      return Ee.push(Qt(C, {
        id: E,
        label: () => `${Ld(m.type)} ${j.name === "degrees" ? u("effects.degrees") : m.type === "invert" && j.name === "amount" ? u("effects.amount") : j.name}`,
        value: String(j.value),
        type: j.kind === "color" ? "text" : "number",
        step: j.kind === "number" ? j.name === "degrees" ? "1" : "0.05" : void 0,
        disabled: n,
        onMount: (I) => {
          I.dataset.field = j.name;
        },
        onCommit: (I) => {
          const A = j.kind === "color" ? I.trim() : Number(I);
          typeof A == "number" && !Number.isFinite(A) || s((P) => P.map(($, T) => T === p ? { ...$, [j.name]: A } : $));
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
        const I = document.createElement("span");
        I.textContent = C.name, E.append(I, x(C)), j.append(E);
      }
      h.append(j);
    }
    const b = (j) => {
      s((C) => {
        const E = [...C], I = E[p], A = E[j];
        return !I || !A || (E[p] = A, E[j] = I), E;
      });
    }, S = (j, C, E, I, A) => {
      const P = document.createElement("span");
      return P.style.display = "contents", Ee.push(kt(P, {
        id: `effect-action-${t.id}-${p}-${j}`,
        className: j,
        label: C,
        title: C,
        icon: E,
        disabled: I,
        onClick: A
      })), P;
    };
    h.append(
      S("small effect-up", u("effects.moveUp", { effect: m.type }), "ph-arrow-up", n || p === 0, () => b(p - 1)),
      S("small effect-down", u("effects.moveDown", { effect: m.type }), "ph-arrow-down", n || p === r.length - 1, () => b(p + 1)),
      S("small effect-remove", u("effects.remove"), "ph-trash", n, () => s((j) => j.filter((C, E) => E !== p)))
    ), o.append(h);
  }
  const a = document.createElement("div");
  a.className = "effect-add-row";
  const i = (p) => $r("effects", t.id, (m) => ({ effects: [...m.effects ?? [], wj(p)] }));
  let c = pa[0] ?? "brightness";
  const d = document.createElement("span");
  Ee.push(Qt(d, {
    id: `effect-chooser-${t.id}`,
    label: () => u("effects.choose"),
    value: c,
    className: "effect-chooser",
    disabled: n,
    options: pa.map((p) => ({ value: p, label: () => Ld(p) })),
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
  })), a.append(d, f), o.append(a), Ee.push(iw(o, { kind: "effects", disabled: n, choose: i }));
}
function YT(e, t, n) {
  const r = ps(e, "Presets");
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
    d.style.display = "contents", Ee.push(kt(d, {
      id: `preset-apply-${++Vr}`,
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
      id: `preset-remove-${++Vr}`,
      label: () => u("common.delete"),
      className: "small",
      onClick: () => {
        be(`delete ${a.name}`, {
          op: "deletePreset",
          name: a.name
        });
      }
    })), i.append(f), r.append(i);
  }
  const o = document.createElement("div");
  o.className = "inspector-add-row";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(kt(s, {
    id: `preset-save-${++Vr}`,
    label: () => u("presets.saveStyle"),
    onClick: () => {
      const a = nr("dialog", [t.id]);
      ti("presets.saveTitle", "presets.name", "presets.saveButton", (i) => {
        rr(a, () => {
          be(`define ${i}`, {
            op: "definePreset",
            preset: { name: i, properties: Zj(t) }
          });
        });
      });
    }
  })), o.append(s), r.append(o);
}
function XT(e, t) {
  const n = ps(e, "Slots");
  for (const i of y.slots) {
    const c = document.createElement("div");
    c.className = "slot-row";
    const d = document.createElement("span");
    d.className = "effect-name", d.textContent = `${i.name}${i.required ? " *" : ""}`, d.title = i.description ?? `${i.kind ?? "text"} → ${i.layer}`, i.layer === t.id && d.classList.add("slot-on-this-layer"), c.append(d);
    const f = document.createElement("span");
    f.style.display = "contents", Ee.push(kt(f, {
      id: `slot-edit-${++Vr}`,
      label: () => u("common.edit"),
      className: "small slot-edit",
      title: () => u("slots.editHint", { name: i.name }),
      onMount(m) {
        m.dataset.slot = i.name, m.dataset.slotName = i.name;
      },
      onClick: () => JT(c, i)
    })), c.append(f);
    const p = document.createElement("span");
    p.style.display = "contents", Ee.push(kt(p, {
      id: `slot-remove-${++Vr}`,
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
  const r = document.createElement("div");
  r.className = "inspector-add-row";
  let o = t.type === "image" ? "image" : "text";
  const s = document.createElement("span");
  s.style.display = "contents", Ee.push(Qt(s, {
    id: `slot-kind-${++Vr}`,
    label: () => u("slots.kind"),
    value: o,
    className: "slot-kind-select",
    options: ["text", "image", "color"].map((i) => ({ value: i, label: i })),
    onCommit: (i) => {
      o = i;
    }
  }));
  const a = document.createElement("span");
  a.style.display = "contents", Ee.push(kt(a, {
    id: `slot-offer-${++Vr}`,
    label: () => u("slots.offer"),
    onClick: () => {
      const i = nr("dialog", [t.id]), c = o;
      ti("slots.createTitle", "slots.name", "slots.createButton", (d) => {
        rr(i, () => {
          be(`offer ${d}`, {
            op: "defineSlot",
            slot: { name: d, layer: t.id, kind: c }
          });
        });
      });
    }
  })), r.append(s, a), n.append(r);
}
function JT(e, t) {
  e.replaceChildren(), e.dataset.draft = "";
  const n = document.createElement("span"), r = document.createElement("span"), o = document.createElement("span"), s = document.createElement("span"), a = document.createElement("span");
  for (const d of [n, r, o, s, a]) d.style.display = "contents";
  e.append(n, r, o, s, a);
  const i = ++Vr;
  Ee.push(Qt(n, {
    id: `slot-edit-name-${i}`,
    label: () => u("slots.name"),
    value: t.name,
    className: "slot-edit-name",
    onCommit: () => {
    }
  })), Ee.push(Qt(r, {
    id: `slot-edit-kind-${i}`,
    label: () => u("slots.kind"),
    value: t.kind ?? "text",
    className: "slot-edit-kind",
    options: ["text", "image", "color"].map((d) => ({ value: d, label: d })),
    onCommit: () => {
    }
  })), Ee.push(Qt(o, {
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
        lt();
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
let Du = 0;
async function ZT() {
  if (!y.project) return;
  const e = ++Du, t = await mj(y.project);
  e === Du && (On = t, Bo(), Kt(), Tl());
}
function Qw(e) {
  return y.document ? Qr(y.document).get(e.id) ?? e : e;
}
function qm(e, t) {
  const { x: n, y: r } = Qw(e).transform, o = (t.x ?? n) - n, s = (t.y ?? r) - r;
  return o === 0 && s === 0 ? null : { op: "move", id: e.id, dx: o, dy: s };
}
function Wm(e, t) {
  const n = Qw(e).transform, { width: r, height: o } = { width: n.width, height: n.height, ...t };
  return r === n.width && o === n.height ? null : { op: "resize", id: e.id, width: r, height: o };
}
function QT(e) {
  if (!("id" in e) || e.op !== "update") return null;
  const t = e.id;
  if (typeof t != "string") return null;
  const n = Object.keys(e).filter((r) => r !== "op" && r !== "id" && r !== "expectedVersion").sort();
  return n.length > 0 ? `update:${t}:${n.join(",")}` : null;
}
const xn = /* @__PURE__ */ new Set(), jn = /* @__PURE__ */ new Set(), ol = /* @__PURE__ */ new WeakMap();
function Dt(e) {
  let t = ol.get(e);
  return t || (t = structuredClone(e), Eg(t, ft(e)), ol.set(e, t), ol.set(t, t)), t;
}
window.addEventListener("beforeunload", (e) => {
  (!Ln.save(Ip) || rt.writing) && e.preventDefault();
});
function Is(e, { ids: t, content: n }) {
  if (!t) return /* @__PURE__ */ new Map([["page", ft(e) ?? String(Te(e))]]);
  const r = new Map(De(Ne(e)).map((a) => [a.layer.id, a])), o = /* @__PURE__ */ new Map(), s = (a) => (o.has(a) || o.set(a, [...r.values()].filter((i) => (i.parent ?? null) === a).map((i) => i.layer.id).join()), o.get(a));
  return new Map(t.map((a) => {
    const i = [], c = r.get(a);
    n && c && i.push(c.layer, s(c.parent ?? null), e.canvas.width, e.canvas.height);
    for (let d = c; d; d = r.get(d.parent ?? "")) {
      const { id: f, transform: p, visible: m, locked: h, protected: v, readOnly: w } = d.layer;
      if (i.push([f, p, m, h, v, w]), d === c) continue;
      const { clip: x, opacity: b, blendMode: S, effects: j } = d.layer;
      i.push(n ? [x, b, S, j] : [x]);
    }
    return [a, i.length ? JSON.stringify(i) : ""];
  }));
}
function _o(e, t = null, n = !1) {
  if (!e || !y.document || !Ue(e)) return null;
  const r = Dt(y.document);
  return { target: e, ids: t, content: n, seen: Is(r, { ids: t, content: n }), broken: !1, checked: r };
}
function Us(e, t) {
  if (e.broken) return !1;
  if (e.checked === t) return !0;
  const n = Is(t, e);
  return [...e.seen].every(([r, o]) => o && n.get(r) === o) ? (e.checked = t, !0) : !1;
}
function ex() {
  return [...[...xn].map(({ basis: e }) => e), ...jn, ...Es.commands().map(({ basis: e }) => e), La.held()?.basis, y.drag?.basis, Lt?.basis].filter((e) => e != null);
}
function tx(e, t) {
  if (e.id === t.id) {
    for (const n of ex()) {
      if (n.broken || n.target.project !== y.project || n.target.document !== t.id) continue;
      const r = Is(e, n), o = Is(t, n);
      for (const s of n.seen.keys()) n.seen.get(s) === r.get(s) && n.seen.set(s, o.get(s));
      n.checked = null;
    }
    for (const { capture: n } of jo.values()) {
      if (n.project !== y.project || n.document !== t.id || n.version !== Te(e) || (n.revision ?? null) !== ft(e)) continue;
      const r = (s) => {
        const a = Qr(s).get(n.layer);
        return a?.type === "text" ? JSON.stringify([a.text, a.runs ?? []]) : null;
      }, o = r(t);
      o !== null && o === r(e) && Object.assign(n, { version: Te(t), revision: ft(t) ?? void 0 });
    }
  }
}
const tn = /* @__PURE__ */ new Map();
let Kr = null;
function nr(e, t = y.selection) {
  const n = tn.get(e);
  n && jn.delete(n), tn.delete(e);
  const r = _o(ct(), [...t], !0);
  return r && (tn.set(e, r), jn.add(r)), r;
}
function rr(e, t, n = "content") {
  if (!e) return !1;
  const r = y.document && Ue(e.target) ? Dt(y.document) : null, o = r && Is(r, e);
  if (!(r && o && (n === "page" || (n === "layers" ? [...o.values()].every(Boolean) : Us(e, r)))))
    return _l(e), Ut("command", new ke(r ? "versionConflict" : y.project === e.target.project ? "editNotSentPage" : "editNotSent", "not done", null)), !1;
  const a = Kr;
  Kr = e;
  try {
    t();
  } finally {
    Kr = a;
  }
  return !0;
}
function _l(e) {
  if (e === tn.get("dialog") || e === tn.get("rename") || !y.document || !Ue(e.target)) return;
  Object.assign(e, { seen: Is(Dt(y.document), e), broken: !1, checked: null });
  const t = tn.get("tools");
  t && t !== e && t.ids?.join() === e.ids?.join() && _l(t);
}
function Fc() {
  const e = Ct(), t = Es.held();
  t || (k.deleteLayer.disabled = e.length === 0 || e.some((s) => !Rt(s)), k.groupLayers.disabled = e.length < 2 || e.some((s) => !Rt(s)));
  const n = tn.get("tools");
  if (!e.length) {
    n && jn.delete(n), tn.delete("tools"), t || Rl.set([], !1);
    return;
  }
  const o = n && n.ids?.join() === y.selection.join() && Ue(n.target) ? n : nr("tools");
  t || Rl.set(Wc(e, o), e.some((s) => !!s.protected));
}
function eI(e) {
  const t = tn.get("tools");
  if (!t) return null;
  const n = { ...t, seen: new Map(t.seen) }, r = Wc(Ct(), n).find((o) => o.kind === "item" && o.key === e.dataset.selectionAction);
  return r?.kind === "item" && !r.disabled ? { basis: n, run: r.run } : null;
}
let as = null;
async function zu(e, t, n) {
  as = e && { from: e, version: t.version, revision: t.revision ?? null };
  try {
    await n();
  } finally {
    as = null;
  }
}
function ai(e) {
  return e.operations.some(({ op: t }) => t === "move" || t === "resize" || t === "rotate");
}
function Fu(e) {
  if (xn.delete(e), e.dropped = !0, !ai(e) || !e.basis) return;
  const t = new Map(y.document && Ue(e.target) ? De(Ne(y.document)).map(({ layer: o, parent: s }) => [o.id, s]) : []), n = (o, s) => {
    for (let a = o; a; a = t.get(a)) if (a === s) return !0;
    return !1;
  }, r = [...xn];
  for (const o of ex()) {
    if (o.broken || o.target.project !== e.target.project || o.target.document !== e.target.document) continue;
    const s = r.find((a) => a.basis === o);
    (s?.layers ?? o.ids ?? []).some((a) => e.layers.some((i) => n(a, i) || n(i, a))) && (o.broken = !0, s && Fu(s));
  }
}
function Sp(e) {
  const t = [...xn].filter((r) => r.target.project === y.project && r.target.document === e.id && ai(r));
  if (!t.length && !ol.has(e)) return !1;
  const n = new Map(De(Ne(e)).map(({ layer: r }) => [r.id, r]));
  for (const { layer: r } of De(Ne(Dt(e)))) {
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
function Ms(e, t, n = VT(e, t)) {
  const r = { target: e, operations: t, layers: tI(t), basis: n, dropped: !1, started: ++uw, selection: y.selection, opened: Kr, button: Sr() };
  return xn.add(r), y.document && Ue(e) && ai(r) && Sp(y.document) && ut(), r;
}
function tI(e) {
  return [...new Set(e.flatMap((t) => {
    const { id: n, ids: r } = t;
    return [n, ...Array.isArray(r) ? r : []].filter((o) => typeof o == "string");
  }))];
}
async function nI(e, t) {
  const n = xn.has(e) && ai(e);
  if (Fu(e), !y.document || !Ue(e.target) || (n && (un(), Sp(y.document), Kt(), ut(), y.drag && (y.drag.previewActive = !1), dx()), lt(), wo(t) && !Mg(t) && !(t instanceof ke && t.code === "versionConflict"))) return;
  let r;
  try {
    r = await nx(e.target);
  } catch {
    return;
  }
  if (t instanceof Ba) {
    t.pageRead = !0;
    for (const o of [...xn])
      o.target.project === e.target.project && o.target.document === e.target.document && o.basis && !Us(o.basis, r) && Fu(o);
  }
}
async function nx(e) {
  const t = await Wa(e.project, it(e));
  return Ue(e) && zo(t), Dt(t);
}
async function rI(e, t, n = () => !0) {
  if (e.dropped) throw new ke("editDropped", "an edit before this one was not saved", null);
  const { target: r, basis: o } = e, s = !!o?.ids;
  let a, i;
  try {
    i = Dt(yT(r));
    const c = (d) => {
      if (!o) throw new ke("editNotSentPage", "edit not sent", null);
      if (!Us(o, d) || !n(d)) throw new ke(s ? "layersChanged" : "versionConflict", "edit not made", null);
    };
    c(i);
    for (let d = 2; ; d--)
      try {
        a = await t(r, i);
        break;
      } catch (f) {
        if (!s || d === 0 || !(f instanceof ke && f.code === "versionConflict")) throw f;
        i = await nx(r), c(i);
      }
  } catch (c) {
    throw await nI(e, c), c;
  }
  if (xn.delete(e), a.created?.length && Ue(r) && oI(e) && (y.selection = rx = a.created, Ir(e.button)), !a.document) await zu(i, a, () => Tt());
  else if (Ue(r)) {
    const { document: c } = a;
    await zu(i, a, async () => zo(c));
  }
  return a;
}
let rx = null;
function oI(e) {
  if (en.isOpen() || qa() || ho.isOpen() || y.editingText) return !1;
  if (y.selection === rx) return !0;
  const t = new Set(De(y.document ? Ne(y.document) : []).map(({ layer: n }) => n.id));
  return y.selection.join() === e.selection.filter((n) => t.has(n)).join();
}
async function ii(e, t, n, { key: r = null, needs: o, done: s, onRefusal: a, silent: i = !1 } = {}) {
  let c = !1;
  return await rt.enqueue({
    label: e,
    coalesceKey: r,
    edits: t.target.project,
    run: async () => {
      const d = await rI(t, n, o);
      c = !0, (s || !Pa || t.started > fw) && (Pa = !1, s ? s(d) : ve(u("status.editDone", { version: d.version })));
    },
    onError: (d) => {
      !(t.dropped && d instanceof ke && d.code === "editDropped") && !i && Ut(e, d), t.opened && _l(t.opened);
      const p = tn.get("tools");
      p && t.layers.some((m) => p.ids?.includes(m)) && _l(p), a?.(d);
    },
    onSuperseded: () => {
      xn.delete(t);
    }
  }), c;
}
function $d(e, t, n) {
  return { project: e, document: t.id, layer: n.id, version: Te(t), revision: ft(Dt(t)) ?? void 0, text: n.text, runs: n.runs ?? [] };
}
async function sI(e) {
  const t = bR(e);
  if (!t) return { status: "applied" };
  let n = !1;
  const r = await rt.outcome("apply runs", async () => {
    const o = e.capture;
    if (y.project !== o.project || y.document?.id !== o.document) throw new Error(u("runs.notSent"));
    const s = De(Ne(y.document)).find((d) => d.layer.id === o.layer)?.layer;
    if (!s || Ps(s)) throw new Error(u("runs.notSent"));
    const a = Dt(y.document), i = await Mo(o.project, it(o), t, o.version, !1, o.revision ?? null);
    n = !0;
    const c = i.document ?? await Wa(o.project, it(o));
    if (y.project !== o.project || y.document?.id !== o.document) throw new Error(u("runs.notSent"));
    jo.delete(Lc(o)), tx(a, c), zo(c), ve(u("status.editDone", { version: i.version }));
  }, { edits: e.capture.project });
  return r.status === "applied" ? { status: "applied" } : (Ut("apply runs", r.error), { status: n ? "committed" : r.error instanceof ke && !Mg(r.error) ? "refused" : "unknown", error: n ? u("runs.committed") : r.error instanceof ke ? Vs(r.error) : `${u("runs.failed")} ${String(r.error)}` });
}
function aI(e, t) {
  if (t.op === "rename") return (Qr(e).get(t.id)?.name ?? "") === (t.name ?? "");
  if (t.op !== "update" && t.op !== "rotate") return !1;
  const n = Qr(e).get(t.id);
  return n ? t.op === "rotate" ? (n.transform.rotation ?? 0) === t.degrees : Object.entries(t).every(([r, o]) => r === "op" || (r === "fill" || r === "color" ? nw(n[r], o) : JSON.stringify(n[r]) === JSON.stringify(o))) : !1;
}
async function be(e, t, n, r = ct(), o) {
  if (!r) return;
  const s = typeof t == "function";
  await ii(
    e,
    Ms(r, s ? [] : [t], o),
    async (a, i) => {
      const c = s ? t(i) : t;
      return !c || aI(i, c) ? { version: Te(i), revision: ft(i) ?? void 0 } : Mo(a.project, it(a), c, Te(i), !1, ft(i));
    },
    { key: s || o ? null : QT(t), onRefusal: n }
  );
}
async function iI(e, t) {
  await Sn(e, t);
}
async function Sn(e, t, n = ct(), r, o) {
  !n || t.length === 0 || await ii(
    e,
    Ms(n, t, r),
    (s, a) => Dg(s.project, it(s), e, t, Te(a), ft(a)),
    { needs: o }
  );
}
function ox(e) {
  const t = Ac(e.map(({ layer: r, x: o, y: s, width: a, height: i }) => ({ x: o, y: s, width: a, height: i, rotation: r.transform.rotation ?? 0 }))), n = e.length === 1 ? e[0] : null;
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
function Od(e, t, n, r) {
  if (e.button !== 0 || (e.preventDefault(), !y.document || k.canvas.getBoundingClientRect().width === 0) || y.drag && y.drag.pointerId !== e.pointerId || n === "resize" && !Iu()) return;
  Eo();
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
    version: Te(y.document),
    basis: _o(ct(), t.map(({ layer: a }) => a.id)),
    generation: ++dp,
    shift: e.shiftKey,
    alt: e.altKey,
    epoch: 0,
    moved: !1,
    pointer: { x: e.clientX, y: e.clientY },
    start: { left: s.left, top: s.top, scale: Ep() },
    free: e.ctrlKey || e.metaKey,
    marks: [],
    turn: 0,
    ...ox(t),
    preserveSelectionScale: n === "resize" && t.length === 1 && t[0]?.layer.type === "text"
  }, !lI(y.drag)) {
    _n !== null && un(), _u(y.drag);
    const a = sn;
    !y.drag.previewActive && a && a.pending.then(() => {
      y.drag && sn === a && _u(y.drag);
    });
  }
  try {
    o.setPointerCapture?.(e.pointerId);
  } catch {
    e.isTrusted && pn();
  }
}
function lI(e) {
  return e.mode !== "move" || !y.document || Ra === null || _n !== Te(y.document) ? !1 : (e.adoptedDelta = Ra, e.previewActive = !0, Vc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0), !0);
}
function kp(e) {
  return !y.project || !y.document ? null : `${y.project}:${Qn}:${[...e].sort().join(",")}`;
}
function sx() {
  const e = sn;
  if (sn = null, !!e) {
    e.baseUrl && !po.includes(e.baseUrl) && URL.revokeObjectURL(e.baseUrl), e.selectionUrl && !po.includes(e.selectionUrl) && URL.revokeObjectURL(e.selectionUrl);
    for (const t of e.items ?? []) po.includes(t.url) || URL.revokeObjectURL(t.url);
  }
}
async function Cp(e) {
  const t = kp(e);
  if (!t || !y.project || !y.document) return;
  if (sn?.key === t) return sn.pending;
  sx();
  const n = y.project, r = Te(y.document), o = Fo(), s = {
    key: t,
    pending: Promise.resolve()
  };
  return sn = s, s.pending = Promise.all([
    fl(bo(n, r, o, { exclude: e, encode: "fast" })),
    fl(bo(n, r, o, { only: e, encode: "fast" }))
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
function _u(e) {
  if (e.mode === "resize") {
    Bl(e);
    return;
  }
  const t = sn;
  if (e.previewActive || t?.key !== kp(e.ids) || !t.baseUrl || !t.selectionUrl) return;
  const n = document.createElement("img");
  n.id = "drag-preview-base", n.className = "drag-preview-image", n.alt = "", n.src = t.baseUrl;
  const r = document.createElement("img");
  r.id = "drag-preview-selection", r.className = "drag-preview-image drag-preview-selection", r.alt = "", r.src = t.selectionUrl, k.overlay.before(n, r), k.canvasImage.classList.add("drag-preview-hidden"), po = [t.baseUrl, t.selectionUrl], e.previewActive = !0, Vc(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
}
function un() {
  document.getElementById("drag-preview-base")?.remove(), document.getElementById("drag-preview-selection")?.remove(), document.querySelectorAll("[data-resize-preview-item]").forEach((e) => e.remove()), k.canvasImage.classList.remove("drag-preview-hidden");
  for (const e of po) URL.revokeObjectURL(e);
  po = [], _n = null, Ra = null, sx();
}
function Oa(e) {
  return e.handle?.length === 2 && e.origins.length === 1 && e.origins[0]?.layer.type === "image" ? !e.shift : e.shift;
}
function _c(e) {
  return !e.cancelled && e.generation === dp && Ue(e) && y.document !== null && e.basis !== null && Us(e.basis, Dt(y.document));
}
function Da(e) {
  e.capture.hasPointerCapture?.(e.pointerId) && e.capture.releasePointerCapture(e.pointerId);
}
function Eo() {
  const e = y.drag?.mode === "resize" ? y.drag : Lt;
  e && (e.cancelled = !0, dp += 1, y.drag === e && (y.drag = null), Lt = null, Da(e), un(), delete k.canvas.dataset.resizePreview, ut());
}
function pn() {
  const e = y.drag;
  if (!e || e.mode === "resize") return Eo();
  e.cancelled = !0, y.drag = null, Da(e), e.adoptedDelta ? Vc(e, 0, 0) : un(), ut();
}
function ax(e, t, n) {
  const r = J1(
    e.bounds,
    e.origins.length === 1 ? e.origins[0].rotation : 0,
    e.handle ?? "se",
    t,
    n,
    { ratio: Oa(e), centre: e.alt },
    e.origins
  ), o = e.measurement;
  return r && o?.height !== void 0 && o.width === r.width && o.epoch === e.epoch && !Oa(e) && (r.y += (r.height - o.height) / 2, r.height = o.height), r && Object.values(r).every(Number.isFinite) ? r : null;
}
function ix(e, t) {
  return e.origins.map((n) => ({ origin: n, next: e.origins.length === 1 ? t : cb(
    { x: n.absoluteX, y: n.absoluteY, width: n.width, height: n.height },
    e.bounds,
    t,
    !0
  ) }));
}
function cI(e, t) {
  const n = e.origins[0];
  if (e.origins.length !== 1 || n?.layer.type !== "text" || Oa(e) || e.handle !== "e" && e.handle !== "w" || t.width === e.bounds.width || e.measurement?.width === t.width && e.measurement.epoch === e.epoch) return;
  const r = { width: t.width, epoch: e.epoch, pending: Promise.resolve(), height: void 0 };
  e.measurement = r, r.pending = $g(e.project, n.id, t.width).then((o) => {
    if (!_c(e) || e.measurement !== r || e.epoch !== r.epoch || Oa(e)) return;
    const s = Math.max(1, Math.ceil(o.height));
    Number.isFinite(s) && (r.height = s, y.drag === e && Bc(e));
  }).catch(() => {
  });
}
function ua(e) {
  (e.previewActive || _n !== null || document.querySelector(".drag-preview-image")) && un(), e.previewActive = !1, k.canvas.dataset.resizePreview = "handles-only";
}
function Bl(e) {
  if (!y.document || e.cancelled || !_c(e)) return;
  const t = e.next, n = Z1(y.document, e.ids), r = t ? ix(e, t) : [], o = r.some(({ origin: f, next: p }) => [
    { x: f.absoluteX, y: f.absoluteY, width: f.width, height: f.height },
    p
  ].some((m) => {
    const h = Jf({ ...m, rotation: f.rotation });
    return h.x < 0 || h.y < 0 || h.x + h.width > y.document.canvas.width || h.y + h.height > y.document.canvas.height;
  })), s = k.canvasImage.getBoundingClientRect(), a = s.width === y.document.canvas.width && s.height === y.document.canvas.height, i = [...xn].some((f) => Ue(f.target) && ai(f));
  if (!t || !n || o || !a || i) {
    ua(e);
    return;
  }
  const c = sn;
  if (!c || c.key !== kp(e.ids) || !c.baseUrl) {
    ua(e), Cp(e.ids).then(() => {
      y.drag === e && Bl(e);
    });
    return;
  }
  if (!c.items) {
    ua(e), c.itemsPending ??= (async () => {
      const f = [];
      try {
        for (const p of n) f.push({ id: p.id, url: await fl(bo(e.project, e.version, Fo(), { only: [p.id], encode: "fast" })) });
        if (sn !== c) {
          for (const p of f) URL.revokeObjectURL(p.url);
          return;
        }
        c.items = f, y.drag === e && Bl(e);
      } catch {
        for (const p of f) URL.revokeObjectURL(p.url);
      }
    })();
    return;
  }
  const d = c.items.map((f) => {
    const p = r.find(({ origin: m }) => m.id === f.id);
    return Q1(
      p.origin.layer,
      { x: p.origin.absoluteX, y: p.origin.absoluteY, width: p.origin.width, height: p.origin.height },
      p.next
    );
  });
  if (d.some((f) => !f)) {
    ua(e);
    return;
  }
  if (!e.previewActive) {
    const f = document.createElement("img");
    f.id = "drag-preview-base", f.className = "drag-preview-image", f.alt = "", f.src = c.baseUrl, f.style.objectFit = "contain", k.overlay.before(f);
    for (const p of c.items) {
      const m = document.createElement("img");
      m.className = "drag-preview-image drag-preview-selection", m.dataset.resizePreviewItem = p.id, m.alt = "", m.src = p.url, m.style.objectFit = "contain", k.overlay.before(m);
    }
    k.canvasImage.classList.add("drag-preview-hidden"), po = [c.baseUrl, ...c.items.map((p) => p.url)], e.previewActive = !0;
  }
  for (let f = 0; f < c.items.length; f += 1) {
    const p = document.querySelector(`[data-resize-preview-item="${CSS.escape(c.items[f].id)}"]`), m = d[f];
    p.style.transformOrigin = "0 0", p.style.transform = `matrix(${m[0]},${m[1]},${m[2]},${m[3]},${m[4] * s.width / y.document.canvas.width},${m[5] * s.height / y.document.canvas.height})`;
  }
  k.canvas.dataset.resizePreview = "items";
}
function Bc(e) {
  if (!_c(e)) {
    Np(e);
    return;
  }
  const t = ax(e, e.lastDelta?.x ?? 0, e.lastDelta?.y ?? 0);
  if (e.invalid = t === null, e.next = t ?? void 0, !t) {
    ua(e);
    return;
  }
  cI(e, t);
  const n = k.overlay.querySelector(".handle-box");
  n && y.document && (n.style.left = `${t.x / y.document.canvas.width * 100}%`, n.style.top = `${t.y / y.document.canvas.height * 100}%`, n.style.width = `${t.width / y.document.canvas.width * 100}%`, n.style.height = `${t.height / y.document.canvas.height * 100}%`), Bl(e);
}
function Vc(e, t, n) {
  if (e.mode === "resize") {
    Bc(e);
    return;
  }
  if (!y.document || !e.previewActive) return;
  const r = document.getElementById("drag-preview-selection");
  if (!r) return;
  const o = y.document.canvas;
  r.style.transformOrigin = "0 0", e.mode === "move" ? r.style.transform = `translate(${((e.adoptedDelta?.x ?? 0) + t) / o.width * 100}%, ${((e.adoptedDelta?.y ?? 0) + n) / o.height * 100}%)` : (r.style.transformOrigin = `${(e.bounds.x + e.bounds.width / 2) / o.width * 100}% ${(e.bounds.y + e.bounds.height / 2) / o.height * 100}%`, r.style.transform = `rotate(${e.turn}deg)`);
}
function Ep() {
  const e = k.canvas.getBoundingClientRect();
  return y.document && e.width !== 0 ? y.document.canvas.width / e.width : 1;
}
function lx(e) {
  const t = y.drag;
  if (!t) return !1;
  const n = e.type === "keydown";
  if (e.key === "Escape")
    return n && (e.preventDefault(), pn()), !0;
  if (e.key === "Control" || e.key === "Meta") {
    const r = n || e.ctrlKey || e.metaKey;
    return r !== t.free && (t.free = r, As(t)), !0;
  }
  return e.key !== "Shift" && e.key !== "Alt" ? !1 : (cx(t, e.key === "Shift" ? n : e.shiftKey, e.key === "Alt" ? n : e.altKey), As(t), !0);
}
function cx(e, t, n) {
  e.shift === t && e.alt === n || (e.shift = t, e.alt = n, e.epoch += 1, e.measurement = void 0);
}
function dI() {
  const e = No(), t = Ws(), n = k.canvas.getBoundingClientRect(), r = Ep(), o = Math.floor((e.left + t.left - n.left) * r), s = Math.floor((e.top + t.top - n.top) * r);
  return {
    x: o,
    y: s,
    width: Math.ceil((e.left + e.width - t.right - n.left) * r) - o,
    height: Math.ceil((e.top + e.height - t.bottom - n.top) * r) - s
  };
}
function Um(e) {
  const { snap: t, guides: n, margins: r } = Io();
  if (!y.document || e.free || !t || e.mode === "resize" && e.origins.some(({ rotation: i }) => i % 360 !== 0)) return null;
  const o = gp(y.document), s = dI(), a = `${Qn}:${n}:${r}:${Object.values(s).join()}:${o === y.document.canvas ? "" : JSON.stringify(o.guides)}`;
  return e.snap?.key !== a && (e.snap = { key: a, lines: Yb({ canvas: o, layers: Ne(y.document), moving: new Set(e.ids), guides: n, margins: r, view: s }) }), e.snap.lines;
}
function Km({ marks: e, ids: t }) {
  return (n) => {
    if (!e.length) return !0;
    const r = Yb({ canvas: n.canvas, layers: Ne(n), moving: new Set(t), guides: !0, margins: !0 });
    return e.every((o) => WP(r, o));
  };
}
function uI(e) {
  if (!y.document || !Ue(e)) return !1;
  const t = De(Ne(y.document)), n = e.ids.flatMap((r) => {
    const o = t.find(({ layer: f }) => f.id === r), s = o ? jp(t, o.parent) : null;
    if (!o || !s || !Rt(o.layer)) return [];
    const { x: a, y: i, width: c, height: d } = o.layer.transform;
    return [{ layer: o.layer, x: a + s.x, y: i + s.y, width: c, height: d }];
  });
  return n.length !== e.ids.length ? !1 : (Object.assign(e, ox(n)), !0);
}
function Np(e) {
  const t = e.cancelled || e.basis?.broken || !Ue(e);
  y.drag ? pn() : Eo(), !t && (pw(), ve(u("status.layersChanged"), "error"));
}
function dx() {
  const e = y.drag ?? Lt;
  if (!(!e || !y.document)) {
    if (!e.basis || !Us(e.basis, Dt(y.document)) || !uI(e)) {
      Np(e);
      return;
    }
    if (e.version = Te(y.document), e.snap = void 0, y.drag !== e) return Bc(e);
    !e.previewActive && e.mode !== "resize" && Cp(e.ids).then(() => {
      y.drag === e && _u(e);
    }), e.moved && As(e);
  }
}
let oa = { key: "", nodes: [] };
function ux(e) {
  if (!y.document) return;
  const { canvas: t } = y.document, n = e.map(({ axis: r, at: o }) => `${r}${o}`).join();
  if (!(n === oa.key && oa.nodes.every((r) => r.isConnected))) {
    for (const r of oa.nodes) r.remove();
    oa = { key: n, nodes: e.map(({ axis: r, at: o }) => {
      const s = document.createElement("div");
      return s.className = `smart-guide ${r}`, s.dataset.position = String(o), s.dataset.paper = jj(t.background) ? "dark" : "light", s.style[r === "vertical" ? "left" : "top"] = Lg(t, { axis: r, position: o }), s;
    }) }, k.overlay.append(...oa.nodes);
  }
}
function As(e, t) {
  if (!y.document || (t && (e.pointer = { x: t.clientX, y: t.clientY }, e.free = t.ctrlKey || t.metaKey, e.mode === "resize" && cx(e, t.shiftKey, t.altKey)), !e.moved && Math.hypot(e.pointer.x - e.startX, e.pointer.y - e.startY) <= qP)) return;
  const n = k.canvas.getBoundingClientRect();
  if (n.width === 0) return;
  e.moved = !0;
  const r = Ep(), { start: o } = e, s = (d, f, p, m) => r === o.scale ? (d - f - (p - m)) * r : (d - p) * r - (f - m) * o.scale;
  let a = s(e.pointer.x, e.startX, n.left, o.left), i = s(e.pointer.y, e.startY, n.top, o.top);
  if (e.marks = [], e.mode === "move")
    ({ dx: a, dy: i, marks: e.marks } = UP(e.box, a, i, Um(e), pm * r));
  else if (e.mode === "resize") {
    const d = Um(e);
    d && ({ dx: a, dy: i, marks: e.marks } = KP(e.box, e.handle ?? "se", a, i, { ratio: Oa(e), centre: e.alt }, d, pm * r));
  } else {
    const d = { x: e.bounds.x + e.bounds.width / 2, y: e.bounds.y + e.bounds.height / 2 }, f = { x: (e.startX - o.left) * o.scale - d.x, y: (e.startY - o.top) * o.scale - d.y };
    e.turn = (Math.atan2(f.y + i, f.x + a) - Math.atan2(f.y, f.x)) * 180 / Math.PI;
  }
  if (e.lastDelta = { x: a, y: i }, Vc(e, a, i), e.mode === "resize") {
    if (y.drag !== e) return;
    e.marks = e.next ? GP(e.next, e.marks) : [];
  }
  ux(e.marks);
  const c = k.overlay.querySelector(".handle-box");
  c && (e.mode === "move" ? (c.style.left = `${(e.bounds.x + a) / y.document.canvas.width * 100}%`, c.style.top = `${(e.bounds.y + i) / y.document.canvas.height * 100}%`) : e.mode === "rotate" && (c.style.transform = `rotate(${(e.origins.length === 1 ? e.origins[0].rotation : 0) + e.turn}deg)`));
}
function fx(e) {
  if (!y.document || e.length < 2) return [...e];
  const t = new Map(De(Ne(y.document)).map(({ layer: n, parent: r }) => [n.id, r]));
  return e.filter((n) => {
    for (let r = t.get(n); r; r = t.get(r)) if (e.includes(r)) return !1;
    return !0;
  });
}
window.addEventListener("pointermove", (e) => {
  y.drag && e.pointerId === y.drag.pointerId && As(y.drag, e);
});
window.addEventListener("pointerup", async (e) => {
  const t = y.drag;
  if (!t || e.pointerId !== t.pointerId || (As(t, e), y.drag !== t)) return;
  if (ux([]), t.mode === "resize") {
    if (t.lastDelta ??= { x: 0, y: 0 }, Bc(t), y.drag = null, Lt = t, Da(t), await t.measurement?.pending, Lt !== t) return;
    if (!_c(t)) {
      Np(t);
      return;
    }
    if (t.invalid) {
      Eo();
      return;
    }
    const s = ax(t, t.lastDelta.x, t.lastDelta.y);
    if (!s) {
      Eo();
      return;
    }
    if (s.x === t.bounds.x && s.y === t.bounds.y && s.width === t.bounds.width && s.height === t.bounds.height) {
      Lt = null, un(), ut();
      return;
    }
    const a = [];
    for (const { origin: i, next: c } of ix(t, s)) {
      const d = c.x - i.absoluteX, f = c.y - i.absoluteY;
      (d !== 0 || f !== 0) && a.push({ op: "move", id: i.id, dx: d, dy: f }), (c.width !== i.width || c.height !== i.height) && a.push({ op: "resize", id: i.id, width: c.width, height: c.height });
    }
    if (Lt = null, !a.length) {
      un(), ut();
      return;
    }
    _n = t.previewActive ? t.version + 1 : null, Ra = null, await Sn("resize selection", a, t, t.basis, Km(t)), delete k.canvas.dataset.resizePreview;
    return;
  }
  y.drag = null, Da(t);
  const { x: n, y: r } = t.lastDelta ?? { x: 0, y: 0 }, o = t.mode === "move" ? n === 0 && r === 0 ? [] : fx(t.ids).map((s) => ({ op: "move", id: s, dx: n, dy: r })) : t.turn ? t.origins.map((s) => ({ op: "rotate", id: s.id, degrees: Math.round((s.rotation + t.turn) * 10) / 10 })) : [];
  if (!o.length) {
    _n === null && un();
    return;
  }
  _n = Te(y.document) + 1, Ra = t.mode === "move" ? { x: (t.adoptedDelta?.x ?? 0) + n, y: (t.adoptedDelta?.y ?? 0) + r } : null, Sn(t.mode === "move" ? "move selection" : "rotate selection", o, t, t.basis, Km(t));
});
window.addEventListener("pointercancel", (e) => {
  y.drag?.pointerId === e.pointerId && pn();
});
window.addEventListener("lostpointercapture", (e) => {
  y.drag?.pointerId === e.pointerId && pn();
}, !0);
window.addEventListener("blur", pn);
function Ls() {
  if (!y.document) return [];
  const e = De(Ne(y.document));
  return e.flatMap(({ layer: t, parent: n }) => {
    if (!Vn().includes(t.id)) return [];
    const r = xp(e, n);
    return r ? [{
      layer: t,
      x: t.transform.x + r.x,
      y: t.transform.y + r.y,
      width: t.transform.width,
      height: t.transform.height
    }] : [];
  });
}
function Gm(e = Ls()) {
  if (e.length === 0) return null;
  if (e.length === 1) {
    const t = e[0];
    return { x: t.x, y: t.y, width: t.width, height: t.height };
  }
  return Ac(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function px(e = Ls()) {
  return e.length === 0 ? null : Ac(e.map((t) => ({
    x: t.x,
    y: t.y,
    width: t.width,
    height: t.height,
    rotation: t.layer.transform.rotation ?? 0
  })));
}
function Pp(e) {
  const t = e.getBoundingClientRect();
  return { left: t.left, top: t.top, width: t.width, height: t.height };
}
function No() {
  const e = k.stageViewport.getBoundingClientRect();
  return {
    left: e.left + k.stageViewport.clientLeft,
    top: e.top + k.stageViewport.clientTop,
    width: k.stageViewport.clientWidth,
    height: k.stageViewport.clientHeight
  };
}
function fI() {
  const e = No();
  return { x: e.left + e.width / 2, y: e.top + e.height / 2 };
}
function hx() {
  if (!y.document) return;
  Rl.reposition(), k.stageViewport.classList.add("has-canvas"), k.stageViewport.classList.toggle("at-fit", y.zoom === null), k.stage.classList.add("has-canvas");
  const e = Ws(), t = Zf(y.document.canvas, y.zoom ?? oi(e)), n = No();
  $u = { width: n.width, height: n.height };
  const r = gb(n, e, Hw, window.devicePixelRatio || 1), o = Iw(r, Tw(t));
  yp = { insets: e, margins: o, pasteboard: r }, Al = t.scale, mo = t, Co = { x: e.left + o.left, y: e.top + o.top }, k.canvas.style.width = `${t.width}px`, k.canvas.style.height = `${t.height}px`, k.canvas.style.margin = `${o.top}px ${o.right}px ${o.bottom}px ${o.left}px`, k.canvas.style.setProperty("--canvas-scale", String(t.scale)), k.stage.style.width = `${e.left + o.left + t.width + o.right + e.right}px`, k.stage.style.height = `${e.top + o.top + t.height + o.bottom + e.bottom}px`, Mw(t);
}
function pI() {
  k.stageViewport.classList.remove("has-canvas", "at-fit"), k.stage.classList.remove("has-canvas"), k.stage.style.width = "", k.stage.style.height = "", k.canvas.style.margin = "";
}
let Dd = null;
function hI() {
  const e = window.devicePixelRatio || 1;
  if (Dd?.density !== e) {
    const t = document.createElement("div");
    t.className = "stage-scroll-probe", t.style.cssText = "position:absolute;top:0;left:0;width:100px;height:100px;overflow:scroll;visibility:hidden;contain:strict", document.body.append(t), Dd = { density: e, x: t.offsetWidth - t.clientWidth, y: t.offsetHeight - t.clientHeight }, t.remove();
  }
  return Dd;
}
function mI() {
  if (!y.document) return { x: 0, y: 0 };
  const e = Ws(), t = Zf(y.document.canvas, y.zoom ?? oi(e));
  return {
    x: e.left + (k.stageViewport.clientWidth - e.left - e.right - t.width) / 2,
    y: e.top + (k.stageViewport.clientHeight - e.top - e.bottom - t.height) / 2
  };
}
function Rp(e) {
  const t = window.devicePixelRatio || 1, n = (r) => Math.round(r * t) / t;
  k.stageViewport.scrollLeft = n(Co.x - e.x), k.stageViewport.scrollTop = n(Co.y - e.y), pr = { left: k.stageViewport.scrollLeft, top: k.stageViewport.scrollTop }, qs(!0);
}
function li() {
  if (!y.document || !pr) return !1;
  const e = k.stageViewport.scrollLeft, t = k.stageViewport.scrollTop;
  return Math.abs(e - pr.left) < 0.75 && Math.abs(t - pr.top) < 0.75 ? !1 : (pr = { left: e, top: t }, y.pan = { x: Co.x - e, y: Co.y - t }, !0);
}
function Tp(e) {
  const t = e === null ? u("canvas.zoomFit") : `${le(Math.round(e * 100))}%`;
  k.zoomValue.textContent !== t && (k.zoomValue.textContent = t);
}
function $s() {
  y.document && (or(), li(), hx(), Rp(y.pan ?? mI()), Tp(y.zoom), k.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(oi() * 100)) }) : u("canvas.zoomResetFit"), qs());
}
function Hc() {
  !y.document || k.canvas.hidden || (y.zoom === null && (y.pan = null), $s(), Er());
}
function mx() {
  br !== 0 && window.cancelAnimationFrame(br), br = 0, Ot = null, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), window.clearTimeout(Ur), Ur = 0, ri.clearWaiting(), ur.clearWaiting(), Ou = null, pr = null, yp = null, mo = null, Wt.layout(null), An();
}
function Er() {
  window.clearTimeout(Ur), Ur = window.setTimeout(() => {
    Ur = 0, or(), DT(), qs(), An();
  }, MT), An();
}
function qc() {
  if (!y.document || k.canvas.hidden) return null;
  const e = Ot;
  if (e) {
    if (e.stale) {
      const r = k.canvas.getBoundingClientRect();
      e.left = r.left - e.painted.x, e.top = r.top - e.painted.y, e.view = No(), e.stale = !1;
    }
    return e;
  }
  const t = Pp(k.canvas);
  if (t.width <= 0 || t.height <= 0) return null;
  const n = si();
  return Ot = {
    left: t.left,
    top: t.top,
    width: t.width,
    height: t.height,
    view: No(),
    from: n,
    zoom: n,
    x: 0,
    y: 0,
    painted: { x: 0, y: 0 },
    zoomed: !1,
    stale: !1
  }, k.canvas.classList.add("camera-moving"), Ot;
}
function gx(e) {
  const t = yp;
  if (!t || !y.document) return;
  const n = e.zoomed ? Zf(y.document.canvas, e.zoom) : { width: e.width, height: e.height };
  let r = e.view, o = t.margins;
  if (e.zoomed && y.zoom === null) {
    const i = hI();
    r = { ...r, width: Math.max(1, r.width - i.x), height: Math.max(1, r.height - i.y) }, o = gb(r, t.insets, Hw, window.devicePixelRatio || 1);
  } else e.zoomed && (o = t.pasteboard);
  e.zoomed && "scale" in n && (o = Iw(o, Tw(n)));
  const s = dN(r, n, t.insets, o), a = (i, c) => Math.min(c.max, Math.max(c.min, i));
  e.x = a(e.left + e.x, s.left) - e.left, e.y = a(e.top + e.y, s.top) - e.top;
}
function vx() {
  br === 0 && (br = window.requestAnimationFrame(() => {
    br = 0, gI();
  }));
}
function gI() {
  const e = Ot;
  e && (k.canvas.style.transform = `translate3d(${e.x}px, ${e.y}px, 0) scale(${e.zoom / e.from})`, e.painted = { x: e.x, y: e.y }, e.zoomed && Tp(e.zoom), qs(!0));
}
function vI(e, t, n) {
  const r = qc();
  r && (yx(r, r.zoom * e, t, n), vx(), Er());
}
function yx(e, t, n, r) {
  const o = xl(t), s = o / e.zoom;
  s !== 1 && (e.x = n - e.left - (n - e.left - e.x) * s, e.y = r - e.top - (r - e.top - e.y) * s, e.zoom = o, e.zoomed = !0), gx(e);
}
function yI(e, t) {
  const n = qc();
  if (!n) {
    k.stageViewport.scrollLeft -= e, k.stageViewport.scrollTop -= t;
    return;
  }
  (e !== 0 || t !== 0) && kT(), n.x += e, n.y += t, gx(n), vx(), Er();
}
function or() {
  const e = Ot;
  e && (e.stale && qc(), Ot = null, br !== 0 && window.cancelAnimationFrame(br), br = 0, k.canvas.style.transform = "", k.canvas.classList.remove("camera-moving"), y.document && (e.zoomed && (y.zoom = e.zoom), y.pan = {
    x: e.left + e.x - e.view.left,
    y: e.top + e.y - e.view.top
  }, hx(), Rp(y.pan), Tp(y.zoom), k.zoomValue.title = y.zoom === null ? u("canvas.zoomFitPercent", { percent: le(Math.round(oi() * 100)) }) : u("canvas.zoomResetFit"), An()));
}
function Ks(e, t = fI()) {
  if (!y.document) return;
  if (or(), e === null) {
    y.zoom = null, y.pan = null, $s(), Er();
    return;
  }
  const n = qc();
  n ? (yx(n, e, t.x, t.y), n.zoomed = !0, n.zoom = xl(n.zoom), or()) : (y.zoom = xl(e), $s()), Er();
}
function Bu(e) {
  if (!y.document) return null;
  const t = De(Ne(y.document)), n = t.find(({ layer: o }) => o.id === e);
  if (n?.layer.type !== "text" || !Rt(n.layer)) return null;
  const r = xp(t, n.parent);
  return r && { layer: n.layer, offset: r };
}
function Po(e, t = Sr()) {
  const n = ct(), r = Bu(e), o = _o(n);
  if (!y.document || !n || !r || !o) return;
  const { layer: s, offset: a } = r;
  k.overlay.querySelector(".inline-text-editor")?.remove();
  const i = { ...n, root: et.get(n.project)?.root ?? n.document, layer: s.id }, c = Ln.latest(i), d = c !== void 0 && (c.confirm || c.from !== s.text), f = document.createElement("textarea");
  f.className = "inline-text-editor", f.value = c?.text ?? s.text, f.setAttribute("aria-label", u("canvas.editText")), f.dataset.i18nAttr = "aria-label:canvas.editText", f.style.left = `${(s.transform.x + a.x) / y.document.canvas.width * 100}%`, f.style.top = `${(s.transform.y + a.y) / y.document.canvas.height * 100}%`, f.style.width = `${s.transform.width / y.document.canvas.width * 100}%`, f.style.height = `${s.transform.height / y.document.canvas.height * 100}%`, f.style.transformOrigin = "center", f.style.transform = `rotate(${s.transform.rotation ?? 0}deg)`, f.style.fontFamily = s.fontFamily, f.style.fontSize = `max(12px, calc(${s.fontSize}px * var(--canvas-scale, 1)))`, f.style.lineHeight = String(s.lineHeight ?? 1.2), f.style.textAlign = s.align ?? "left", f.style.color = fT(s.color) ?? "#000000", k.overlay.append(f);
  const p = document.createElement("p");
  if (d) {
    p.id = "text-draft-warning", p.className = "inline-text-warning", p.setAttribute("role", "alert");
    const x = c.confirm ? "status.textRecovered" : "status.textDraftOld";
    p.dataset.i18n = x, p.textContent = u(x), p.style.left = f.style.left, p.style.top = f.style.top, f.setAttribute("aria-describedby", p.id), k.overlay.append(p);
  }
  const m = y;
  m.editingText = { id: s.id, original: s.text }, jn.add(o), Ir(t), f.focus(), f.select();
  let h = !1, v = c;
  f.addEventListener("input", () => {
    v ??= Ln.start(i, s.text), v.text = f.value;
  });
  const w = (x) => {
    if (h) return;
    h = !0;
    const b = f.value;
    if (f.remove(), p.remove(), m.editingText = null, Vl = null, jn.delete(o), !v) return ut();
    const S = v;
    if (S.text = b, x === "discard")
      return Ln.remove(S), ut();
    if (x === "leave" && d) {
      b === s.text ? Ln.remove(S) : ve(u("status.textKept"), "error"), ut();
      return;
    }
    S.pending = !0;
    const j = Sr();
    be("edit text", { op: "update", id: s.id, text: b }, (C) => {
      const E = y.document && Ue(n) ? y.document : null, I = E && De(Ne(E)).find((P) => P.layer.id === s.id)?.layer;
      if (I?.type === "text" && I.text === b) return;
      if (S.pending = !1, E && !I) {
        S.confirm = !0, Ru(u("status.textLayerGone", { text: b }));
        return;
      }
      const A = C instanceof ke && C.code === "noSuchPage";
      if (y.project === n.project && (A || !E || !Bu(s.id))) {
        Ru(u("status.textUnavailable", { text: b }));
        return;
      }
      I?.type === "text" && !y.drag && !Lt && !y.editingText && !rt.size && Po(I.id, j), y.editingText?.id !== s.id ? ve(u("status.textKept"), "error") : C instanceof ke && C.code === "versionConflict" && ve(u("status.textKeptOpen"), "error");
    }, n, o).then(() => {
      S.pending && Ln.remove(S);
    });
  };
  Vl = () => w("leave"), f.addEventListener("keydown", (x) => {
    x.key === "Escape" ? (x.preventDefault(), w("discard")) : x.key === "Enter" && (x.ctrlKey || x.metaKey) && (x.preventDefault(), w("save"));
  }), f.addEventListener("blur", () => w("leave"));
}
let Vl = null;
const Ln = new EN(), Ip = () => window.sessionStorage;
Ln.restore(Ip);
window.addEventListener("pagehide", () => Ln.save(Ip));
function bx() {
  if (!y.project || !y.document) return;
  const e = et.get(y.project)?.root ?? y.document.id;
  for (const t of Ln.takeReminders(y.project, e))
    Ru(u("status.textUnavailable", { text: t.text }));
}
function ci(e) {
  let t = qa() ? tn.get("popover") : void 0;
  const n = y.document;
  if (t && !(n && Ue(t.target) && De(Ne(n)).some(({ layer: o }) => t.ids.includes(o.id))) && (zg(!1), t = void 0), !t) return gl(() => Ym(e, null));
  const r = Kr;
  Kr = t;
  try {
    gl(() => Ym(Ct(), t));
  } finally {
    Kr = r;
  }
}
function Ym(e, t) {
  for (const s of zd) s();
  zd = [];
  const n = Ls(), r = Gm(n);
  if (!r || e.length === 0) return;
  const o = [
    ["X", r.x, "x"],
    ["Y", r.y, "y"],
    ["W", r.width, "width"],
    ["H", r.height, "height"],
    ["°", e.length === 1 ? e[0]?.transform.rotation ?? 0 : 0, "rotation"]
  ];
  for (const [s, a, i] of o) {
    const c = Qt(k.positionFields, {
      id: `position-${i}`,
      label: s,
      type: "number",
      scrub: i === "width" || i === "height" ? { min: 1 } : {},
      value: String(Math.round(a * 10) / 10),
      className: "position-field-input",
      disabled: e.some((f) => !Rt(f)) || i === "rotation" && e.length > 1,
      onCommit: (f) => {
        const p = Number(f);
        Number.isFinite(p) && !rr(t, () => d(p)) && lt();
      }
    }), d = (f) => {
      const p = Ls(), m = Gm(p), h = Ct();
      if (!m) return;
      const v = i === "rotation" ? h[0]?.transform.rotation ?? 0 : m[i];
      if (Math.round(v * 10) / 10 !== f)
        if (i === "x" || i === "y") {
          const w = i === "x" ? f - m.x : 0, x = i === "y" ? f - m.y : 0;
          Sn("position selection", h.map((b) => ({ op: "move", id: b.id, dx: w, dy: x })));
        } else if (i === "rotation" && h[0])
          be("rotate layer", { op: "rotate", id: h[0].id, degrees: f });
        else {
          if (i === "width" && h.length === 1 && h[0]?.type === "text") {
            const { id: b, transform: { height: S } } = h[0], j = Math.max(1, f);
            So("resize text box", async (C, E) => {
              const I = await $g(C.project, b, f).then((A) => Math.max(1, Math.ceil(A.height)), () => S);
              return Dg(
                C.project,
                it(C),
                "resize text box",
                [{ op: "resize", id: b, width: j, height: I }],
                Te(E),
                ft(E)
              );
            });
            return;
          }
          const w = {
            ...m,
            width: i === "width" ? Math.max(1, f) : m.width,
            height: i === "height" ? Math.max(1, f) : m.height
          }, x = [];
          for (const b of p) {
            const S = p.length === 1 ? {
              x: b.x,
              y: b.y,
              width: i === "width" ? w.width : b.width,
              height: i === "height" ? w.height : b.height
            } : cb(b, m, w), j = S.x - b.x, C = S.y - b.y;
            (j || C) && x.push({ op: "move", id: b.layer.id, dx: j, dy: C }), x.push({
              op: "resize",
              id: b.layer.id,
              width: S.width,
              height: S.height
            });
          }
          Sn("resize selection", x);
        }
    };
    zd.push(c);
  }
}
let zd = [];
function Nr(e) {
  const t = e ?? !qa();
  if (zg(t), !t) return;
  nr("popover"), ci(Ct());
  const r = k.inspector.querySelector(".position-button")?.getBoundingClientRect(), o = k.inspector.getBoundingClientRect().left + 8, s = k.structure.getBoundingClientRect().left, a = (r?.right ?? o + 320) - 320;
  k.positionPopover.style.left = `${Math.max(o, Math.min(s - 332, a))}px`, k.positionPopover.style.top = `${Math.min(window.innerHeight - 520, (r?.bottom ?? 100) + 8)}px`, k.positionPopover.querySelector("[data-canvas-anchor]")?.focus();
}
const wx = "assemblash-layer-clipboard-v1";
function Hl() {
  if (!y.project || !y.document || Vn().length === 0) return !1;
  const e = De(Ne(y.document)), t = new Set(Vn()), n = e.filter(({ layer: r, parent: o }) => t.has(r.id) && (!o || !t.has(o))).map(({ layer: r }) => structuredClone(r));
  return sessionStorage.setItem(wx, JSON.stringify({ project: y.project, layers: n })), ve(Fe("editor.copiedLayers", n.length)), n.length > 0;
}
function xx() {
  if (!y.project) return null;
  try {
    const e = JSON.parse(sessionStorage.getItem(wx) ?? "null");
    return e?.project === y.project && Array.isArray(e.layers) ? e.layers : null;
  } catch {
    return null;
  }
}
function jx() {
  const e = xx();
  if (!e || !y.project) {
    ve(u("editor.nothingToPaste"), "error");
    return;
  }
  Sn("paste layers", [{
    op: "insertLayerTree",
    sourceProject: y.project,
    layers: e,
    position: { at: "root" },
    offsetX: 20,
    offsetY: 20
  }]);
}
function ql(e = "delete selection") {
  const t = Ct();
  t.length === 0 || t.some((n) => !Rt(n)) || Sn(e, t.map((n) => ({ op: "delete", id: n.id })));
}
function Di(e) {
  const t = Vn()[0];
  if (!y.document || !t || Vn().length !== 1) return;
  const n = (r) => {
    const o = De(Ne(r)), s = o.find(({ layer: p }) => p.id === t);
    if (!s || !Rt(s.layer)) return null;
    const a = s.parent ? o.find(({ layer: p }) => p.id === s.parent)?.layer : null, i = a?.type === "group" ? a.children ?? [] : Ne(r), c = i.findIndex((p) => p.id === t), d = i.length - 1, f = { front: d, forward: Math.min(d, c + 1), backward: Math.max(0, c - 1), back: 0 }[e];
    return f === c ? null : { op: "reorder", id: t, to: s.parent ? { at: "in", parent: s.parent, index: f } : { at: "root", index: f } };
  };
  !xn.size && !n(y.document) || be(`send ${e}`, n);
}
function za(e, t) {
  Ir(), en.open(Wc(Ct(), nr("menu")), e, t);
}
function Wc(e, t) {
  const n = e.length > 0 && e.every(Rt), r = e.length === 1 ? e[0] : null, o = [], s = (d, f, p, m = !1, h) => {
    o.push({ kind: "item", key: d, icon: f, disabled: m, run: () => {
      rr(t, p, h);
    } });
  }, a = (d, f, p) => {
    o.push({ kind: "item", key: d, icon: "ph-pencil-simple", disabled: p, run: () => {
      rr(t, f, "layers"), document.activeElement?.matches(".layer-rename, .inline-text-editor") || Ob();
    } });
  }, i = () => {
    o.push({ kind: "separator" });
  };
  r?.type === "text" && (a("context.editText", () => Po(r.id), !Bu(r.id)), i()), s("context.cut", "ph-scissors", () => {
    Hl() && ql("cut layers");
  }, !n), s("context.copy", "ph-copy", () => {
    Hl();
  }, e.length === 0, "layers"), s("context.paste", "ph-clipboard-text", jx, !xx(), "page"), s("context.duplicate", "ph-copy-simple", () => {
    Sn("duplicate", e.map((d) => ({ op: "duplicate", id: d.id })));
  }, !n), s("context.delete", "ph-trash", () => ql(), !n), i(), s("context.bringFront", "ph-arrow-line-up", () => Di("front"), !r || !n), s("context.bringForward", "ph-arrow-up", () => Di("forward"), !r || !n), s("context.sendBackward", "ph-arrow-down", () => Di("backward"), !r || !n), s("context.sendBack", "ph-arrow-line-down", () => Di("back"), !r || !n), i(), s("context.group", "ph-stack", () => {
    be("group", { op: "group", ids: e.map((d) => d.id) });
  }, e.length < 2 || !n), s("context.ungroup", "ph-stack-minus", () => {
    r && be("ungroup", { op: "ungroup", id: r.id });
  }, r?.type !== "group" || !n);
  const c = e.length > 0 && e.every((d) => d.locked);
  return s(c ? "context.unlock" : "context.lock", c ? "ph-lock-open" : "ph-lock", () => {
    const d = e.filter((f) => !!f.locked === c).map((f) => ({ op: "setLocked", id: f.id, locked: !c }));
    r && d[0] ? be(c ? "unlock layer" : "lock layer", d[0]) : d.length && Sn(c ? "unlock layers" : "lock layers", d);
  }, !e.length || e.some((d) => Ps(d, !0) !== null)), s(r?.visible === !1 ? "context.show" : "context.hide", r?.visible === !1 ? "ph-eye" : "ph-eye-slash", () => {
    r && be(r.visible === !1 ? "show layer" : "hide layer", { op: "setVisible", id: r.id, visible: r.visible === !1 });
  }, !r || !n), a("context.rename", () => {
    r && MI(r.id);
  }, !r || !n), i(), s("context.alignLeft", "ph-align-left-simple", () => Zo("left"), !n), s("context.alignHorizontalCenters", "ph-align-center-horizontal", () => Zo("centerHorizontal"), !n), s("context.alignRight", "ph-align-right-simple", () => Zo("right"), !n), s("context.alignTop", "ph-align-top-simple", () => Zo("top"), !n), s("context.alignVerticalMiddles", "ph-align-center-vertical", () => Zo("centerVertical"), !n), s("context.alignBottom", "ph-align-bottom-simple", () => Zo("bottom"), !n), s("context.distributeHorizontally", "ph-columns", () => {
    be("distribute horizontally", { op: "distribute", ids: e.map((d) => d.id), axis: "horizontal" });
  }, !n || e.length < 3), s("context.distributeVertically", "ph-rows", () => {
    be("distribute vertically", { op: "distribute", ids: e.map((d) => d.id), axis: "vertical" });
  }, !n || e.length < 3), o;
}
function Zo(e) {
  if (!y.document) return;
  const t = Ct(), n = t.map((a) => a.id);
  if (t.length !== 1) {
    be("align selection", { op: "align", ids: n, edge: e });
    return;
  }
  const r = px(Ls());
  if (!r) return;
  let o = 0, s = 0;
  e === "left" && (o = -r.x), e === "centerHorizontal" && (o = y.document.canvas.width / 2 - (r.x + r.width / 2)), e === "right" && (o = y.document.canvas.width - (r.x + r.width)), e === "top" && (s = -r.y), e === "centerVertical" && (s = y.document.canvas.height / 2 - (r.y + r.height / 2)), e === "bottom" && (s = y.document.canvas.height - (r.y + r.height)), (o !== 0 || s !== 0) && be("align layer to canvas", { op: "move", id: t[0].id, dx: o, dy: s });
}
function Wl(e) {
  pn(), He("open", () => fi(e), "read");
}
const di = /* @__PURE__ */ new Map();
let Sx = [];
function Uc(e) {
  return e.record.state.document?.name ?? di.get(e.id) ?? e.id;
}
const kx = Z("project-tabs-root"), vo = new cw(kx, () => !rt.active && yw()), bI = BP({
  images: vo,
  activate: (e) => {
    de.active?.id !== e && (pn(), He("switch tab", () => fi(e), "read"));
  },
  close: (e) => {
    pn(), He("close tab", () => xI(e));
  },
  move: (e, t) => {
    de.move(e, t) && (En(), xr());
  }
}, kx);
function En() {
  bI.setTabs(de.all.map((e) => ({
    id: e.id,
    name: Uc(e),
    active: e === de.active,
    changed: e.changed,
    group: e.group,
    revision: e.record.state.document ? e.record.thumbnailRevision : null
  }))), k.home.setAttribute("aria-pressed", String(de.active === null));
}
async function wI(e) {
  const n = (await fg(e)).pages.map((s) => s.project), r = IP(n, de.all.map((s) => s.id));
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
    for (const s of r.toOpen) o.push([s, await ff(s, eo(s))]);
  } catch (s) {
    for (const [a] of o) await Ag(a).catch(() => !1);
    throw s;
  }
  ui();
  for (const [s, a] of o) {
    const { entry: i } = de.open(s, () => lp(s));
    i.record.state.document = a, i.record.thumbnailRevision++;
  }
  de.arrange(r.order), de.setGroup(e, r.pages), await Os(de.find(r.pages[0])), xr(), ve(u("pageSets.opened", { set: e, count: r.pages.length }));
}
let Vu = Promise.resolve();
function Cx(e) {
  e.layerQuery = ks, e.historySnapshot = On, e.activeDock = Cs, e.addSection = k.addPanel.classList.contains("collapsed") ? null : _a, e.templateDraft = kr.draft(), e.templateOpen = e.addSection === "add-template-section" && k.openTemplates.hidden, St?.keep();
}
Jn.configure({
  status: pp,
  discard: Wb,
  canSave: EP,
  failedWrites: () => Nu,
  async save(e, t) {
    const n = await rt.outcome("save tabs", async () => {
      if (Nu !== t || y.drag || Lt || y.editingText || document.querySelector("[data-scrubbing], [data-unapplied-paint]") || [...jo.values()].some((s) => s.pending))
        throw new Error("unfinished edit");
      or(), li(), de.active && Cx(de.active.record);
      const r = Ex();
      await Vu, await Ig(r);
      const o = op(await xg());
      if (o.active !== r.active || JSON.stringify(o.projects) !== JSON.stringify(r.projects))
        throw new Error("the workspace did not confirm the open tabs");
      CP({
        identity: e,
        active: r.active,
        home: !de.active,
        runs: [...jo.values()],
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
function Ex() {
  const e = de.serialize();
  return e.active === null && fn !== null && de.has(fn) && (e.active = fn), e;
}
function xr() {
  const e = Ex();
  Vu = Vu.then(() => Ig(e)).catch((t) => {
    console.error("could not save the open tabs", t);
  });
}
function ui() {
  Zn.close(), zI(), Vl?.();
  const e = de.active;
  if (!e) return;
  const t = e.record;
  pn(), Cr.cancel(), or(), li(), mx(), Cx(t), y.drag = null, en.close(), Nr(!1), un(), Nx(), el++, Lu++, Du++, Lr.clear();
}
function Nx() {
  $l(null), nl = null, delete k.canvasImage.dataset.previewName, Ll = null, wr = null, Ts();
}
function yo(e) {
  e?.id !== y.project && (fr.close(), $n !== null && ($n = null, of(""))), de.activate(e?.id ?? null), e && (cf(e.id), Bn.snapshot().visible && (Bn.hide(), _a === "add-fonts-section" && qn()), k.canvasEmpty.hidden = !0), fn = null;
  const t = e?.record;
  if (y = t?.state ?? ip(null), du(null), Qb(y.document), Rg(y.project, y.document), ks = t?.layerQuery ?? "", On = t?.historySnapshot ?? null, Cs = t?.activeDock ?? "layers", t && !Xm) {
    Xm = !0;
    const n = aa("view");
    if ((n === "history" || n === "activity" || n === "properties") && (Cs = n), !hn()) {
      const r = aa("drawer");
      r === "closed" ? t.addSection = null : r && Fa.some(([o]) => o === r) && (t.addSection = r);
    }
    k.structure.classList.toggle("dock-closed", aa("dock") === "closed"), k.dockToggle.setAttribute("aria-expanded", String(Gc())), qu = aa("panels") === "hidden";
  }
  if (Bo(), no.setCurrentProject(e?.id ?? null), t && t.addSection !== void 0) {
    if (t.addSection === null) qn();
    else if (t.addSection !== _a || k.addPanel.classList.contains("collapsed")) {
      const n = Fa.find(([r]) => r === t.addSection);
      n && Ys(n[0], n[2]);
    }
  }
  En();
}
async function fi(e) {
  const t = de.active, n = fn;
  if (e && !de.has(e) && !$p()) return;
  if (t && t.id === e) {
    y.selection = [], un(), await Hu();
    return;
  }
  if (ui(), e === null) {
    yo(null), ms(), xr();
    return;
  }
  const r = de.find(e);
  if (r) {
    await Os(r), xr();
    return;
  }
  const { entry: o } = de.open(e, () => lp(e));
  try {
    yo(o), await Hu();
  } catch (s) {
    throw de.close(o.id), yo(null), fn = n, t && de.has(t.id) ? await Os(t).catch(() => ms()) : ms(), s;
  }
  En(), xr();
}
async function Os(e) {
  yo(e);
  const t = e.record;
  if (!y.document) {
    await Hu(t.templateDraft);
    return;
  }
  try {
    await Tt();
  } catch (n) {
    throw zo(y.document), n;
  }
  await kr.projectChanged(t.templateDraft), t.addSection === "add-template-section" && Xc(t.templateOpen), Kc(), En(), ve(u("projects.opened", { name: Uc(e) })), bx();
}
async function xI(e) {
  const t = de.find(e);
  if (!t) return;
  const n = Uc(t), r = de.active === t;
  r && ui();
  const { next: o } = de.close(e);
  fn === e && (fn = de.all[0]?.id ?? null), vo.forget(e), En();
  const s = df(e);
  r && await Ww(), await s, mp(e), await Ag(e), r && (o ? await Os(o) : (yo(null), ms())), xr(), ve(u("tabs.closed", { name: n }));
}
async function jI(e) {
  const t = de.find(e);
  if (!t) return;
  const n = de.active === t;
  n && ui();
  const { next: r } = de.close(e);
  fn === e && (fn = de.all[0]?.id ?? null), vo.forget(e), df(e), mp(e), ec(e, null), n && (r ? await Os(r) : (yo(null), ms())), En(), xr();
}
async function SI(e, t, n) {
  const r = n ? { projects: n.tabs.map((s) => s.id), active: n.active } : op(t);
  for (const s of r.projects)
    if (!(de.has(s) || e && e.size <= Dr && !e.has(s)))
      try {
        const a = await ff(s, await $c(s));
        Ua(s, it({ project: s, document: a.id }));
        const { entry: i } = de.open(s, () => lp(s));
        i.record.state.document = a;
        const c = n?.tabs.find((d) => d.id === s && d.document === a.id);
        if (c && n) {
          i.changed = c.changed, i.group = c.group, i.record.state.selection = c.selection, i.record.state.pan = c.pan, i.record.state.zoom = c.zoom === null ? null : xl(c.zoom), i.record.layerQuery = c.layerQuery, i.record.activeDock = c.activeDock, i.record.addSection = c.addSection, i.record.templateOpen = c.templateOpen, i.record.canvasDrafts = new Map(c.pageCanvases ?? []), c.canvas && i.record.canvasDrafts.set(a.id, c.canvas), c.template && (i.record.templateDraft = { ...c.template, values: new Map(c.template.values) });
          for (const d of n.runs)
            d.capture?.project !== s || d.capture.document !== a.id || !Array.isArray(d.rows) || (d.rows = d.rows.map((f) => ({ ...f, key: ku().key })), jo.set(Lc(d.capture), d));
        }
      } catch (a) {
        console.error(`could not restore the tab of ${s}`, a);
      }
  if (de.size === 0) return;
  const o = de.find(r.active) ?? de.all[0];
  try {
    await Os(o);
  } catch (s) {
    Ut("open", s);
  }
  En(), xr();
}
function Kc() {
  k.renameProject.disabled = !y.project, k.duplicateProject.disabled = !y.project, k.deleteProject.disabled = !y.project, k.reload.disabled = !y.project;
}
async function Hu(e = null) {
  try {
    await Tt();
  } catch (t) {
    const n = t instanceof ke ? t.details : null, r = n && typeof n.pid == "number" ? n.pid : null;
    if (!(t instanceof ke) || t.code !== "projectLocked" || r === null || !y.project)
      throw t;
    const o = di.get(y.project) ?? y.project;
    if (!window.confirm(u("projects.recoverLockConfirm", { pid: r, tab: o }))) throw t;
    await gj(y.project, r), await Tt(), ve(u("projects.recovered"));
  }
  if (await kr.projectChanged(e), Kc(), En(), ve(u("projects.opened", { name: y.document?.name ?? y.project ?? "" })), bx(), y.project)
    try {
      const t = await vj(y.project);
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
    await Tt(), ve(u("projects.refreshed"));
  }, "read");
});
k.newProject.addEventListener("click", () => {
  no.setOpen(!1), Sw.open();
});
let fn = null;
async function Px() {
  const e = de.active;
  e && (ui(), yo(null), fn = e.id, ms());
}
function Mp() {
  if (!de.active) {
    k.canvasEmpty.scrollTop = 0;
    return;
  }
  pn(), He("home", Px, "read");
}
k.home.addEventListener("click", Mp);
Z("home-logo").addEventListener("click", Mp);
k.agents.addEventListener("click", () => {
  Tu.open();
});
const Fa = [
  ["add-text-section", "toolbar.textButton", k.addText],
  ["add-shape-section", "toolbar.elementsButton", k.addShape],
  ["add-upload-section", "toolbar.uploadsButton", k.addImage],
  ["add-template-section", "toolbar.templatesButton", k.templatesToggle],
  ["add-fonts-section", "toolbar.fontsButton", k.addFonts]
];
function Rx(e) {
  for (const t of [k.selectTool, k.addText, k.addShape, k.addImage, k.templatesToggle, k.addFonts]) {
    const n = t === e;
    t.classList.toggle("active", n), t.setAttribute("aria-pressed", String(n));
  }
}
let _a = "add-text-section", Xm = !1, qu = !1;
function hn() {
  return window.matchMedia("(max-width: 900px)").matches;
}
function Gc() {
  return hn() ? k.structure.classList.contains("mobile-open") : !k.structure.classList.contains("dock-closed");
}
function Wn(e) {
  e && Gs(!1, !1), hn() ? k.structure.classList.toggle("mobile-open", e) : (k.structure.classList.toggle("dock-closed", !e), y.project && zs("dock", e ? "open" : "closed")), k.dockToggle.setAttribute("aria-expanded", String(Gc()));
}
function Yc() {
  return k.workspace.classList.contains("panels-hidden");
}
function Wu() {
  Ir(), Gs(!Yc());
}
function Gs(e, t = !0) {
  if (e === Yc() || e && k.canvas.hidden) return;
  const n = document.activeElement, r = k.templatesPanel, o = n instanceof HTMLElement && [k.addPanel, k.structure, k.inspector, document.getElementById("selection-tools-root"), k.selectTool.closest(".toolrail"), k.positionPopover, r].some((s) => s?.contains(n));
  k.workspace.classList.toggle("panels-hidden", e), y.project && zs("panels", e ? "hidden" : "shown"), tj(e), e && (Nr(!1), r.classList.contains("open") && (kr.setOpen(!1), k.openTemplates.hidden = !1), o && (k.canvas.hidden ? k.panelsToggle.getClientRects().length > 0 ? k.panelsToggle : k.home : k.canvas).focus()), t && ve(e ? u("panels.hiddenStatus", { keys: kg("panels.toggle") }) : u("panels.shownStatus"));
}
let ba = null;
function Ys(e = "add-text-section", t = k.addText) {
  Gs(!1, !1), _a = e, y.project && !hn() && zs("drawer", e), Ns.setVisible(e === "add-fonts-section");
  const n = document.activeElement;
  n instanceof HTMLButtonElement && !k.addPanel.contains(n) ? ba = n : (k.addPanel.classList.contains("collapsed") || !ba) && (ba = t), k.addPanel.classList.remove("collapsed"), hn() && Wn(!1);
  const r = Fa.find(([o]) => o === e)?.[1] ?? "toolbar.textButton";
  k.addPanelTitle.dataset.i18n = r, k.addPanelTitle.textContent = u(r);
  for (const [o] of Fa) {
    const s = document.getElementById(o);
    s && (s.hidden = o !== e);
  }
  Xc(e === "add-template-section"), k.addPanel.scrollTop = 0, Rx(t);
}
function Xc(e = !0) {
  const t = e && kr.isVisible();
  kr.setOpen(t), k.openTemplates.hidden = t;
}
function qn() {
  y.project && !hn() && zs("drawer", "closed"), Ns.setVisible(!1), k.addPanel.classList.add("collapsed"), Rx(k.selectTool);
}
function kI() {
  const e = ba;
  qn(), ba = null, e && e.isConnected && e.getClientRects().length > 0 ? e.focus() : k.canvas.hidden || k.canvas.focus();
}
k.addPanelClose.addEventListener("click", qn);
k.addText.addEventListener("click", () => Ys("add-text-section", k.addText));
k.addShape.addEventListener("click", () => Ys("add-shape-section", k.addShape));
k.addImage.addEventListener("click", () => Ys("add-upload-section", k.addImage));
k.templatesToggle.addEventListener("click", () => Ys("add-template-section", k.templatesToggle));
k.addFonts.addEventListener("click", () => {
  He("fonts", () => Ro(), "read");
});
async function Ro(e = !1) {
  Ys("add-fonts-section", k.addFonts), await Ns.reload(), e && Ns.focusInstall();
}
async function CI(e) {
  try {
    return ((await pg()).packs.mono ?? []).find((n) => e.includes(n));
  } catch {
    return;
  }
}
class Ap extends Error {
}
async function EI(e) {
  const t = ct();
  if (!t) return;
  const n = Sr();
  await ii(`add ${e}`, Ms(t, []), (r, o) => NI(e, r, o), {
    done: ({ created: r }) => {
      const o = { plain: "text.plain", heading: "text.heading", subheading: "text.subheading", body: "text.body", caption: "text.caption" }[e];
      ve(u("editor.addedText", { preset: u(o) }));
      const [s] = r ?? [];
      s && y.selection.join() === s && Po(s, n);
    },
    // Text needs a font, and this is a browser: sending somebody to a command
    // line for the one thing the page just refused to do is the defect, not
    // the fix. The panel that installs fonts opens instead, on the button,
    // where the full explanation of the install is written.
    onRefusal: (r) => {
      r instanceof Ap && Ro(!0).catch((o) => Ut("fonts", o));
    }
  });
}
async function NI(e, t, n) {
  const r = await Mj(), o = (e === "caption" ? await CI(r) : void 0) ?? r[0];
  if (!o) throw new Ap();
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
  return Mo(
    t.project,
    it(t),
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
    Te(n),
    !1,
    ft(n)
  );
}
async function PI(e, t, n) {
  const r = {
    rect: { width: 320, height: 240 },
    ellipse: { width: 320, height: 240 },
    line: { width: 400, height: 24 }
  }[e], o = {
    x: Math.round((n.canvas.width - r.width) / 2),
    y: Math.round((n.canvas.height - r.height) / 2),
    width: r.width,
    height: r.height
  }, s = e === "line" ? { stroke: { color: mw, width: gw } } : { fill: cp }, a = e === "rect" ? { kind: "rect", cornerRadius: 0 } : { kind: e };
  return Mo(
    t.project,
    it(t),
    {
      op: "create",
      position: { at: "root" },
      transform: o,
      type: "shape",
      shape: a,
      ...s
    },
    Te(n),
    !1,
    ft(n)
  );
}
async function RI(e, t, n) {
  const s = {
    x: Math.round((n.canvas.width - 320) / 2),
    y: Math.round((n.canvas.height - 240) / 2),
    width: 320,
    height: 240
  };
  return Mo(
    t.project,
    it(t),
    {
      op: "create",
      position: { at: "root" },
      transform: s,
      type: "shape",
      shape: { kind: "path", d: e },
      fill: cp
    },
    Te(n),
    !1,
    ft(n)
  );
}
k.addPanel.addEventListener("click", (e) => {
  const t = e.target, r = t.closest("[data-text-preset]")?.dataset.textPreset, o = ct();
  r && EI(r);
  const s = t.closest("[data-shape]")?.dataset.shape;
  if (s === "rect" || s === "ellipse" || s === "line") {
    const a = { rect: "shapes.rectangle", ellipse: "shapes.ellipse", line: "shapes.line" }[s];
    So(
      `add ${s}`,
      (i, c) => PI(s, i, c),
      o,
      () => ve(u("editor.addedShape", { kind: u(a) }))
    );
  }
  s === "path" && o && ti("editor.addPathTitle", "editor.pathDataLabel", "editor.addPathButton", (a) => {
    So("add path", (i, c) => RI(a, i, c), o, () => ve(u("editor.addedPath")));
  });
});
k.undo.addEventListener("click", () => Tx("undo"));
k.redo.addEventListener("click", () => Tx("redo"));
let Jm = !1;
window.addEventListener("click", (e) => {
  const t = e.target instanceof Element && e.target.closest("[data-once]") !== null;
  e.detail <= 1 ? Jm = t : (t || Jm) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0);
function Tx(e) {
  if (fr.isOpen() || !y.project) return;
  const t = rt.lastWrite, n = fr.count(), r = [...tl].filter((a) => a.project === y.project).at(-1), o = r && r.direction !== e ? r : null, s = { project: y.project, direction: e, done: !1 };
  tl.add(s), Tl(), Do(e, async (a) => {
    if (t?.failed || fr.count() !== n) return;
    const i = rt.historySinceRefusal(a);
    if (i) {
      const c = Ht.get(a)?.next(e);
      if (!c || !("take" in c) || !i.has(c.take)) return;
    } else if (o && !o.done) return;
    await TI(a, e), s.done = fr.count() === n;
  }, !0, !0).finally(() => {
    tl.delete(s), Tl();
  });
}
async function TI(e, t) {
  const n = Ht.get(e);
  for (let r = 0; r < 2; r++) {
    const o = n?.next(t);
    if (o && "take" in o)
      try {
        return await Mx(e, t, o.take);
      } catch (a) {
        if (!Ix(a)) throw a;
      }
    const s = await Uu(e);
    if (!n?.find(s)) return Ku(e, t, s);
  }
  Ku(e, t, await Uu(e));
}
function Ix(e) {
  return e instanceof ke && e.code === "historyStepChanged";
}
async function Uu(e) {
  const t = await Aj(e);
  if (!t || t.undoStep === void 0) throw new ke("editorTooOld", "no steps", null);
  return t;
}
function Ku(e, t, n, r = !1) {
  if (y.project !== e) return;
  const o = t === "undo" ? n.undoStep : n.redoStep;
  if (!o) {
    Ht.get(e)?.none(t), ve(u(t === "undo" ? "steps.nothingToUndo" : "steps.nothingToRedo"));
    return;
  }
  const s = n.pages.findIndex((a) => a.pageId === o.pageId);
  up.close(), fr.ask({
    direction: t,
    project: e,
    changed: r,
    transaction: o.transaction,
    text: () => ({
      change: IN(o),
      page: o.pageId === void 0 ? u("steps.pageList") : s < 0 ? u("steps.otherPage") : u("pages.pageName", { index: s + 1 }),
      by: Ht.get(e)?.isOwn(o.transaction) ? u("activity.you") : MN(o)
    }),
    confirm: () => {
      Do(t, async (a) => {
        if (a === e)
          try {
            await Mx(e, t, o.transaction);
          } catch (i) {
            if (!Ix(i)) throw i;
            Ku(e, t, await Uu(e), !0);
          }
      }, !0, !0);
    }
  }), He("follow", () => Tt(), "background");
}
async function Mx(e, t, n) {
  const r = Wr(), o = ko(), s = y.document && Dt(y.document), a = await Lj(e, t, n);
  if (await $c(e), y.project !== e) return;
  const i = et.get(e)?.root, c = i && o ? $j(i, r, Wr(), o, a.pageId ?? null) : null;
  if (c?.list) {
    Dw(e, r, Wr()), await Tt(c.page), ve(u(t === "undo" ? "status.undoPagesDone" : "status.redoPagesDone"));
    return;
  }
  if (ve(u(t === "undo" ? "status.undoDone" : "status.redoDone", { version: a.version })), c && c.page !== o) await Dc(c.page);
  else {
    const d = s && a.version === Te(s) + (t === "undo" ? -1 : 1);
    await zu(d ? s : null, a, () => Tt());
  }
}
k.exportButton.addEventListener("click", () => Zn.open());
Oj((e, t) => Gu(
  e,
  e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg") ? "svg" : "image",
  void 0,
  t || void 0
), ct);
Dj(II);
function II(e) {
  So(
    "add asset",
    (t, n) => Ax(t, n, e, ft(n)),
    void 0,
    (t) => ve(u("uploads.addedVersion", { name: Qj(e), version: t.version }))
  );
}
function Ax(e, t, n, r, o = n.mediaType === "image/svg+xml", s) {
  const { width: a, height: i } = X1(n, t.canvas), c = {
    x: Math.round(s?.x ?? (t.canvas.width - a) / 2),
    y: Math.round(s?.y ?? (t.canvas.height - i) / 2),
    width: a,
    height: i
  };
  return Mo(e.project, it(e), {
    op: "create",
    position: { at: "root" },
    transform: c,
    asset: n.id,
    ...o ? { type: "svg" } : { type: "image", fit: "contain" }
  }, Te(t), !1, r);
}
async function Lx(e, t, n) {
  const { asset: r, version: o, previousRevision: s, revision: a } = await nf(e.project, it(e), n);
  if (!s || !a) throw new ke("editorTooOld", "no revision", null);
  if (o !== Te(t) || s !== ft(t)) throw new ke("versionConflict", "edit not made", null);
  return { asset: r, revision: a };
}
function $x(e, t, n, r, o) {
  return new Promise((s, a) => {
    const i = () => !!(n && y.document && Ue(t) && !Us(n, Dt(y.document)));
    let c = n ? null : Ms(t, []);
    if (n && !rr(n, () => {
      c = Ms(t, []);
    })) return a(new Error(u(i() ? "status.dialogOld" : y.project === t.project ? "status.editNotSentPage" : "status.editNotSent")));
    ii(e, c, r, {
      done: o,
      silent: !0,
      onRefusal: (d) => a(new Error(i() ? u("status.dialogOld") : d instanceof ke ? d.code === "malformedRequest" ? d.message : Vs(d) : d instanceof Ba ? xw(d) : String(d)))
    }).then((d) => {
      d && s();
    });
  });
}
Z("open-generated").addEventListener("click", () => {
  const e = ct();
  if (!e) {
    ve(u("generated.needsProject"), "error");
    return;
  }
  bw.insert((t) => $x("insert generated layer", e, null, async (n, r) => {
    const o = await zj(n.project, it(n), t, Te(r), ft(r));
    return { ...o, created: [o.layer] };
  }, (n) => ve(u("generated.addedVersion", { version: n.version }))));
});
function Gu(e, t, n, r = ct()) {
  e && So(t === "svg" ? "add vector" : "add image", async (o, s) => {
    k.uploadFeedback.textContent = u("uploads.uploading", { name: e.name });
    const { asset: a, revision: i } = await Lx(o, s, e);
    return Ax(o, s, a, i, a.mediaType === "image/svg+xml" || t === "svg", n);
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
    Gu(t, t.type === "image/svg+xml" ? "svg" : "image");
    return;
  }
  const r = {
    x: (e.clientX - n.left) / n.width * y.document.canvas.width - 150,
    y: (e.clientY - n.top) / n.height * y.document.canvas.height - 100
  };
  Gu(t, t.type === "image/svg+xml" ? "svg" : "image", r);
});
function MI(e) {
  const t = Sr();
  hn() && qn(), Wn(!0), document.querySelector(`#layers .layer[data-id="${CSS.escape(e)}"]`) || (ks = ""), nr("rename", [e]), vw = { id: e }, ro("layers", !0), document.activeElement?.matches(".layer-rename") && Ir(t);
}
function ro(e, t = !1) {
  Cs = e, y.project && zs("view", e), Kt(t);
}
k.historyShortcut.addEventListener("click", () => ro("history"));
k.dockToggle.addEventListener("click", () => {
  const e = !Gc();
  Wn(e), e && (hn() && qn(), k.layersTab.focus());
});
k.selectTool.addEventListener("click", () => {
  y.document && (qn(), kr.setOpen(!1), hn() && Wn(!1), k.canvas.focus());
});
k.positionClose.addEventListener("click", () => Nr(!1));
k.positionPopover.addEventListener("click", (e) => {
  const t = tn.get("popover");
  !t || !e.target.closest("[data-canvas-anchor], [data-layout]") || rr(t, () => AI(e)) || ci(Ct());
});
function AI(e) {
  const t = e.target.closest(
    "[data-canvas-anchor], [data-layout]"
  ), n = t?.dataset.canvasAnchor;
  if (n && !t.disabled && Vn().length > 0 && y.document) {
    const a = Ls(), i = px(a);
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
    const f = [], p = d.horizontal === "left" ? 0 : d.horizontal === "right" ? y.document.canvas.width - i.width : (y.document.canvas.width - i.width) / 2, m = d.vertical === "top" ? 0 : d.vertical === "bottom" ? y.document.canvas.height - i.height : (y.document.canvas.height - i.height) / 2;
    for (const h of Ct())
      f.push({ op: "move", id: h.id, dx: p - i.x, dy: m - i.y });
    Nr(!1), iI(`place layer ${t.title.toLowerCase()}`, f);
    return;
  }
  const r = t?.dataset.layout;
  if (!r || t.disabled || Vn().length === 0) return;
  const o = [...Vn()];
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
  s && (Nr(!1), be("arrange layers", s));
}
document.addEventListener("pointerdown", (e) => {
  const t = e.target;
  qa() && !k.positionPopover.contains(t) && !k.inspector.contains(t) && Nr(!1), en.isOpen() && !k.contextMenu.contains(t) && en.close();
});
k.openTemplates.addEventListener("click", () => {
  if (!kr.isVisible()) {
    ve(u("editor.noSlotsHint")), qn(), ro("properties"), Wn(!0);
    return;
  }
  Xc(!0), k.templatesPanel.scrollIntoView({ block: "nearest" });
});
k.templatesClose.addEventListener("click", () => Xc(!1));
k.zoomOut.addEventListener("click", () => Ks(si() / 1.2));
k.zoomIn.addEventListener("click", () => Ks(si() * 1.2));
k.zoomValue.addEventListener("click", () => Ks(null));
k.zoom100.addEventListener("click", () => Ks(1));
k.zoomFit.addEventListener("click", () => Ks(null));
k.panelsToggle.addEventListener("click", Wu);
k.editCanvas.addEventListener("click", () => {
  en.close(), y.selection = [], Kt(), ut(), lt(), ro("properties"), Gs(!1, !1), Wn(!0);
});
function Ox(e) {
  if (!(e.ctrlKey || e.metaKey) || (e.preventDefault(), y.drag || Cr.active || k.overlay.querySelector(".selection-marquee"))) return;
  const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * k.stageViewport.clientHeight : e.deltaY, n = Math.exp(-t * Math.log(1.1) / 100);
  vI(n, e.clientX, e.clientY);
}
k.stageViewport.addEventListener("wheel", Ox, { passive: !1 });
Z("rulers").addEventListener("wheel", (e) => {
  if (e.ctrlKey || e.metaKey) Ox(e);
  else {
    const t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? k.stageViewport.clientHeight : 1, [n, r] = e.shiftKey && e.deltaX === 0 ? [e.deltaY, 0] : [e.deltaX, e.deltaY];
    k.stageViewport.scrollBy(n * t, r * t);
  }
}, { passive: !1 });
k.stageViewport.addEventListener("scroll", () => {
  !y.document || k.canvas.hidden || !li() || (Ot && (Ot.stale = !0), Er(), Ot || qs(!0));
}, { passive: !0 });
function Dx() {
  k.structure.classList.remove("mobile-open"), hn() && (Ns.setVisible(!1), k.addPanel.classList.add("collapsed")), k.dockToggle.setAttribute("aria-expanded", String(Gc()));
}
const LI = new MutationObserver(Hc);
for (const e of [k.workspace, k.addPanel, k.structure])
  LI.observe(e, { attributes: !0, attributeFilter: ["class"] });
const Fd = k.statusChromeRoot.querySelector(".notice-stack");
Fd && new ResizeObserver(() => {
  const e = Fd.offsetHeight;
  k.workspace.style.setProperty("--notice-height", `${e}px`), k.workspace.toggleAttribute("data-notice", e > 0), Hc();
}).observe(Fd);
window.addEventListener("resize", () => {
  Hc(), Dx();
});
const $I = new ResizeObserver(Hc);
$I.observe(k.stageViewport);
Dx();
let Ds = !1, is = null, Lp = !1, zx = !1, hs = null;
window.addEventListener("keydown", (e) => {
  ["Shift", "Control", "Alt", "Meta"].includes(e.key) || (Lp = !0);
}, { capture: !0 });
window.addEventListener("pointerdown", () => {
  Lp = !1;
}, { capture: !0 });
window.addEventListener("focusin", () => {
  zx = Lp;
}, { capture: !0 });
k.stageViewport.addEventListener("pointermove", (e) => {
  e.pointerType !== "touch" && (hs = { x: e.clientX, y: e.clientY });
}, { passive: !0 });
k.stageViewport.addEventListener("pointerleave", () => {
  hs = null;
});
k.canvas.addEventListener("blur", () => {
  delete k.canvas.dataset.pointerFocus;
});
function OI() {
  if (!hs) return !1;
  const e = document.elementFromPoint(hs.x, hs.y);
  return e !== null && k.stageViewport.contains(e);
}
function DI(e) {
  e.pointerType !== "touch" && (hs = { x: e.clientX, y: e.clientY }), !(!y.document || k.canvas.hidden) && (Ul(e.target) || (k.canvas.dataset.pointerFocus = "", document.activeElement !== k.canvas && k.canvas.focus({ preventScroll: !0 })));
}
window.addEventListener("keyup", (e) => {
  lx(e) || e.code === "Space" && (Ds && e.preventDefault(), Ds = !1, k.stageViewport.classList.remove("pan-ready"));
});
window.addEventListener("blur", () => {
  Ds = !1, k.stageViewport.classList.remove("pan-ready"), is?.();
});
k.stageViewport.addEventListener("pointerdown", (e) => {
  if (DI(e), e.button !== 1 && !(Ds && e.button === 0)) {
    or();
    return;
  }
  e.preventDefault(), e.stopPropagation(), is?.(), Ir();
  let t = { x: e.clientX, y: e.clientY };
  k.stageViewport.classList.add("panning");
  const n = (s) => {
    s.pointerId === e.pointerId && (yI(s.clientX - t.x, s.clientY - t.y), t = { x: s.clientX, y: s.clientY });
  }, r = () => {
    window.removeEventListener("pointermove", n), window.removeEventListener("pointerup", o), window.removeEventListener("pointercancel", o), window.removeEventListener("blur", r), k.stageViewport.classList.remove("panning"), is === r && (is = null), Ot && (or(), Er());
  }, o = (s) => {
    if (s.pointerId !== e.pointerId || (r(), e.button !== 0 || s.type !== "pointerup")) return;
    const a = (c) => {
      c.preventDefault(), c.stopPropagation();
    }, i = Db();
    window.addEventListener("click", a, { capture: !0, once: !0 }), window.setTimeout(() => {
      window.removeEventListener("click", a, { capture: !0 }), i();
    }, 0);
  };
  is = r, window.addEventListener("pointermove", n), window.addEventListener("pointerup", o), window.addEventListener("pointercancel", o), window.addEventListener("blur", r, { once: !0 });
}, { capture: !0 });
const zI = eN(
  k.stage,
  k.overlay,
  () => !!(y.document && !y.drag && !Lt && !Cr.active && !y.editingText && !Ds && !is && !en.isOpen() && !qa()),
  (e, t) => {
    !e.length && !y.selection.length || (y.selection = t ? [.../* @__PURE__ */ new Set([...y.selection, ...e])] : e, Kt(), lt(), ut());
  }
), FI = 'button, a[href], summary, [role="button"], [role="link"], [role="menuitem"], [role="option"], [role="tab"], [role="treeitem"]', Fx = 'dialog, [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]';
function _I() {
  return document.activeElement && document.activeElement !== document.body ? !1 : [...document.querySelectorAll('[role="dialog"][aria-modal="true"], #project-menu')].some((e) => e.getClientRects().length > 0);
}
function BI(e) {
  if (!y.document || k.canvas.hidden || y.editingText || vt.isOpen() || en.isOpen()) return !1;
  const t = e instanceof Element ? e : null;
  return !t || t === document.body || t === document.documentElement ? !0 : Ul(t) || t.closest(Fx) ? !1 : t === k.canvas || !zx && OI() ? !0 : k.stageViewport.contains(t) && !t.closest(FI);
}
function Ul(e) {
  const t = e;
  return t ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable : !1;
}
function _x() {
  if (y.drag || Lt || y.editingText || vt.isOpen() || ho.isOpen()) return;
  const e = [], t = (a, i, c, d = "commands.actions", f, p) => {
    const m = bg.find((h) => h.label === a);
    e.push({
      id: a,
      label: u(a),
      group: u(d),
      icon: i,
      run: c,
      keywords: f,
      now: p,
      hint: m ? kg(m.id) : void 0
    });
  };
  t("projects.newButton", "ph-plus", () => Bt(k.newProject)), t("settings.openButton", "ph-gear-six", () => Bt(k.settings)), t("shortcuts.title", "ph-keyboard", ho.shortcuts), t("agents.dialogTitle", "ph-plugs-connected", () => Bt(k.agents)), t("fonts.openTools", "ph-text-aa", () => {
    He("fonts", () => Ro(), "read");
  });
  const n = y.document;
  if (n) {
    t("home.button", "ph-house", Mp), t("export.openButton", "ph-export", () => Bt(k.exportButton)), t("projects.reloadButton", "ph-arrows-clockwise", () => Bt(k.reload)), k.undo.disabled || t("history.undo", "ph-arrow-counter-clockwise", () => Bt(k.undo)), k.redo.disabled || t("history.redo", "ph-arrow-clockwise", () => Bt(k.redo)), t("shortcuts.panelsToggle", "ph-sidebar", () => Bt(k.panelsToggle));
    const a = `guide ${u("guides.section")}`;
    t("editor.canvasSizeBackground", "ph-frame-corners", () => Bt(k.editCanvas), void 0, a), t("guides.add", "ph-line-segments", () => {
      Bt(k.editCanvas);
      const i = document.querySelector("#guide-new-position");
      i?.focus(), i?.scrollIntoView({ block: "center" });
    }, void 0, a), t("layouts.open", "ph-columns", up.open, void 0, `${a} grid columns layout ${u("layouts.words")}`);
    for (const { name: i, label: c, icon: d } of Fj)
      t(c, d, () => Zl(i), "view.menu", i === "guides" ? a : void 0);
    for (const [i, c] of [
      ["properties", "properties.tab"],
      ["layers", "layers.tab"],
      ["history", "history.tab"],
      ["activity", "activity.tab"]
    ])
      t(c, "ph-sidebar-simple", () => {
        hn() && qn(), Wn(!0), ro(i);
      });
    for (const [, i, c] of Fa)
      c !== k.addFonts && t(i, "ph-plus", () => Bt(c));
    for (const i of Wc(Ct(), nr("palette"))) {
      if (i.kind !== "item" || i.disabled) continue;
      const c = i.key === "context.rename" || i.key === "context.editText";
      t(i.key, i.icon, i.run, "editor.selectionTools", void 0, c);
    }
    t("canvas.zoomFitButton", "ph-corners-out", () => Bt(k.zoomFit), "canvas.zoomLabel");
    for (const i of [25, 50, 100, 200, 400, 800])
      e.push({
        id: `zoom-${i}`,
        group: u("canvas.zoomLabel"),
        label: `${i}%`,
        icon: "ph-magnifying-glass",
        run: () => Ks(i / 100)
      });
  }
  for (const a of de.all)
    e.push({
      id: `tab-${a.id}`,
      group: u("commands.open"),
      label: Uc(a),
      icon: "ph-tabs",
      keywords: a.id,
      run: () => {
        a !== de.active && Wl(a.id);
      }
    });
  for (const a of Sx) {
    const i = a.name || a.id;
    de.has(a.id) || e.push({
      id: `project-${a.id}`,
      group: u("projects.recentLabel"),
      label: i,
      keywords: a.id,
      icon: "ph-folder-open",
      run: () => Wl(a.id)
    }), a.isTemplate && e.push({
      id: `template-${a.id}`,
      group: u("home.useTemplate"),
      label: i,
      keywords: a.id,
      icon: "ph-copy",
      run: () => Op(a.id, i)
    });
  }
  if (n)
    for (const [a, { layer: i }] of De(Ne(n)).entries())
      e.push({
        id: `layer-${i.id}`,
        group: u("layers.tab"),
        icon: "ph-stack",
        label: Ux(i, a),
        keywords: i.type === "text" ? i.text.slice(0, 160) : i.type,
        run: () => {
          y.document?.id === n.id && zp(i.id);
        }
      });
  const r = hp(), o = r?.type === "text" && Rt(r), s = tn.get("palette") ?? null;
  for (const a of _r.families)
    e.push({
      id: `font-${a}`,
      group: u(o ? "commands.font" : "commands.browseFont"),
      label: a,
      icon: "ph-text-aa",
      run: () => {
        o ? r.fontFamily !== a && rr(s, () => {
          be("change font", { op: "update", id: r.id, fontFamily: a });
        }) : He("fonts", async () => {
          await Ro();
          const i = document.querySelector(`#font-list [data-family="${CSS.escape(a)}"]`);
          i && (i.tabIndex = -1, i.focus());
        }, "read");
      }
    });
  en.close(), Nr(!1), ho.open(e);
}
Z("command-palette").addEventListener("click", _x);
window.addEventListener("keydown", (e) => {
  if (ho.isOpen() || Jn.busy() || e.isComposing || e.defaultPrevented || vt.ownedKey()) return;
  if (Cr.active) {
    e.preventDefault(), e.key === "Escape" && Cr.cancel();
    return;
  }
  if (y.drag) {
    lx(e) || e.preventDefault();
    return;
  }
  if (e.key !== "Escape" && _I()) return;
  const t = (m) => th(m, e).length > 0, n = e.target instanceof Element && e.target.closest(Fx);
  if (!n && !vt.isOpen() && !y.editingText && !y.drag && !Lt && (t("commands") || t("shortcuts") && !Ul(e.target))) {
    e.preventDefault(), t("commands") ? _x() : ho.shortcuts();
    return;
  }
  if (!y.project && e.key !== "Escape" || n && !vt.isOpen() && !en.isOpen()) return;
  if (e.key === "Escape" && Lt) {
    e.preventDefault(), Eo();
    return;
  }
  const r = th("panels.toggle", e);
  if (r.includes("global")) {
    e.preventDefault(), Wu();
    return;
  }
  const s = e.target instanceof HTMLElement && e.target.matches("select, input[type=checkbox], input[type=radio]") && ka(e.target, $a()) !== null && !e.target.closest("form, .slot-row") || zc(e.target) && e.target !== Qe, a = (t("undo") || t("redo")) && e.target instanceof Element && (s || e.target.matches("[data-untouched]"));
  if (e.key === "Escape" && s && k.structure.contains(e.target) && !k.canvas.hidden) {
    e.preventDefault(), Ir(), k.canvas.focus({ preventScroll: !0 });
    return;
  }
  if (Ul(e.target) && !a) return;
  if (e.target === k.undo.parentElement && (e.key === "Enter" || t("delete"))) {
    e.preventDefault();
    return;
  }
  if (qT.isGone() && e.key !== "Escape" && !t("undo") && !t("redo")) return;
  if (r.includes("canvas") && e.target === k.canvas && !k.canvas.hidden && !y.editingText && !vt.isOpen() && !en.isOpen() && !k.templatesPanel.classList.contains("open") && !(document.activeElement instanceof Element && document.activeElement.closest("[data-resize-handle], .rotation-handle"))) {
    e.preventDefault(), Wu();
    return;
  }
  if (e.target instanceof Element && e.target.closest("button[data-text-align]") && (e.key === "Enter" || e.code === "Space")) return;
  if (e.code === "Space") {
    if (!BI(e.target)) return;
    Ds = !0, k.stageViewport.classList.add("pan-ready"), e.preventDefault();
    return;
  }
  if (t("rulers")) {
    if (k.canvas.hidden) return;
    e.preventDefault(), Zl("rulers");
    return;
  }
  if (t("undo") || t("redo")) {
    e.preventDefault(), Bt(e.shiftKey ? k.redo : k.undo);
    return;
  }
  if (t("copy")) {
    e.preventDefault(), Hl();
    return;
  }
  if (t("cut")) {
    e.preventDefault(), Ct().every(Rt) && Hl() && ql("cut layers");
    return;
  }
  if (t("paste")) {
    e.preventDefault(), jx();
    return;
  }
  if (t("duplicate")) {
    e.preventDefault();
    const m = Ct();
    m.length && m.every(Rt) && Sn("duplicate", m.map((h) => ({ op: "duplicate", id: h.id })));
    return;
  }
  if (t("group") || t("ungroup")) {
    e.preventDefault();
    const m = Ct();
    if (e.shiftKey) {
      const h = m.length === 1 && m[0]?.type === "group" ? m[0] : null;
      h && be("ungroup", { op: "ungroup", id: h.id });
    } else m.length > 1 && m.every(Rt) && be("group", { op: "group", ids: m.map((h) => h.id) });
    return;
  }
  if (t("context")) {
    e.preventDefault();
    const m = k.canvas.getBoundingClientRect();
    za(m.left + m.width / 2, m.top + m.height / 2);
    return;
  }
  if (e.key === "Escape") {
    if (en.isOpen()) {
      en.close(), k.canvas.focus();
      return;
    }
    if (vt.isOpen()) {
      vt.close();
      return;
    }
    if (!k.addPanel.classList.contains("collapsed") && !Yc()) {
      e.preventDefault(), kI();
      return;
    }
    y.selection = [], en.close(), Nr(!1), Kt(), ut(), lt();
    return;
  }
  const i = hp(), c = Ct();
  if (e.key === "Enter" && lP(e.target)) return;
  if (t("edit") && i?.type === "text" && Rt(i)) {
    e.preventDefault(), e.key === "Enter" && sP() || Po(i.id);
    return;
  }
  if (c.length === 0 || c.some((m) => !Rt(m))) return;
  if (t("delete")) {
    if (e.preventDefault(), oP()) return;
    ql();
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
    const m = fx(c.map((v) => v.id)), h = ct();
    aP(), Sn("nudge selection", m.map((v) => ({ op: "move", id: v, dx: p[0], dy: p[1] })), h, _o(h, m));
  }
});
function ms() {
  pn(), Gs(!1, !1), lf(null), k.canvas.hidden = !0, k.canvasControlsRoot.hidden = !0, k.canvasHints.hidden = !0, mx(), pI(), Nx(), _a === "add-fonts-section" && qn(), kr.setOpen(!1), k.canvasEmpty.hidden = !1, Bn.show(), Kc(), ss(k.undo, !1), ss(k.redo, !1), k.version.textContent = "–", Kt(), ut(), lt();
}
function $p() {
  return de.size < Ss ? !0 : (ve(u("home.tabLimit", { max: Ss }), "error"), !1);
}
async function Bx(e) {
  try {
    return await Jc(e), !0;
  } catch (t) {
    const n = t instanceof ke ? Vs(t) : String(t);
    return ve(u("home.createdClosed", { id: e, error: n }), "error"), Bn.refresh(), !1;
  }
}
async function Vx(e, t) {
  try {
    await Promise.all([va.pause(e), vo.pause(e), df(e), Ww()]);
    const n = await t();
    return va.forget(e), vo.forget(e), Bn.forget(e), di.delete(e), n;
  } catch (n) {
    throw cf(e), va.resume(e), vo.resume(e), n;
  }
}
function Hx(e, t) {
  ti("projects.renameTitle", "common.name", "projects.rename", (n) => {
    He("rename project", async () => {
      const r = await Vx(e, () => _j(e, n));
      Ln.rename(e, r.project), ve(u("projects.renamed", { oldName: t ?? e, newName: n }));
      const o = de.find(e);
      o && de.rename(e, r.project) && (o.record.state.project = r.project, PT(e, r.project), mp(e), ec(e, null), fn === e && (fn = r.project), cf(r.project), xr()), await Jc(), o && de.active === o && (no.setCurrentProject(r.project), await Tt()), En();
    });
  });
}
let _d = null;
function Op(e, t) {
  _d?.stop();
  const n = _d = rt.watchEdits(e);
  ti("projects.duplicateTitle", "common.name", "projects.duplicate", (r) => {
    _d = null, He("copy project", async () => {
      if (n.refused) throw new fp(u("projects.notDuplicated", { reason: jw(n.refused.error) }));
      if (!$p()) return;
      const o = await Bj(e, r);
      await Bx(o.id) && ve(u("projects.duplicated", { name: t ?? e, newName: o.id }));
    }, "write", void 0, e).finally(n.stop);
  });
}
function qx(e, t) {
  const n = t && t !== e ? `${t} (${e})` : e, r = u("projects.deleteConfirm", { name: n });
  window.confirm(r) && He("delete project", async () => {
    await Vx(e, () => Vj(e)), Ln.forget(e), await jI(e), ve(u("projects.deleted", { name: n })), await Jc();
  });
}
k.renameProject.addEventListener("click", () => {
  const e = y.project;
  e && (vt.isOpen() && vt.close(), Hx(e, y.document?.name ?? null));
});
k.duplicateProject.addEventListener("click", () => {
  const e = y.project;
  e && (vt.isOpen() && vt.close(), Op(e, y.document?.name ?? null));
});
k.deleteProject.addEventListener("click", () => {
  const e = y.project;
  e && (vt.isOpen() && vt.close(), qx(e, y.document?.name ?? null));
});
function Kl(e = Dr + 1) {
  return Ql("", e, { sort: "modified" });
}
async function Wx() {
  try {
    no.setPageSets(await yj());
  } catch (e) {
    console.error("could not read the page sets", e);
  }
}
async function Jc(e, t = !1) {
  e && (k.search.value = "");
  const n = k.search.value.trim(), r = await (n ? Ql(n) : Kl());
  Dp(r.projects, n, r.unreadable), t || (Wx(), e ? await fi(e) : await Bn.refresh(n ? void 0 : r));
}
function Dp(e, t, n = []) {
  Kx = ap({ projects: [...e], unreadable: [...n] }), t || (Sx = e);
  for (const r of e) r.name && di.set(r.id, r.name);
  no.setProjects(e, t, y.project, n);
}
let Gl = [], hr = [], pi = !1, sl = 0, al = !1;
function Ux(e, t) {
  if (e.name) return e.name;
  const n = rf(e), r = n === "rect" ? "shapes.rectangle" : n === "ellipse" ? "shapes.ellipse" : n === "path" ? "shapes.path" : n === "line" ? "shapes.line" : e.type === "text" ? "toolbar.textButton" : "editor.layerGeneric";
  return `${u(r)} ${le(t + 1)}`;
}
function Zm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [n, { layer: r }] of De(Ne(e)).entries())
    t.set(r.id, Ux(r, n));
  return t;
}
function Bo() {
  const e = y.document, t = /* @__PURE__ */ new Map();
  function n(r) {
    const o = de.find(r.project)?.record.state.document;
    if (!(!o || o.id !== r.documentId))
      return t.has(o) || t.set(o, Zm(o)), t.get(o);
  }
  uj({
    agents: Gl,
    polling: pi,
    workspace: XE(hr, di, e ? void 0 : n),
    project: e && y.project ? JE(hr, y.project, e.id, On, Zm(e)) : []
  });
}
function Yu(e) {
  Gl = e, Kd(e.length);
}
async function Qm(e) {
  return y.project !== e.project && await fi(e.project), y.project !== e.project ? !1 : !y.document || y.document.id !== e.documentId ? (ve(u("activity.layerMissing"), "error"), !1) : !0;
}
function zp(e, t = Sr()) {
  const n = y.document && Pg(y.document, e);
  if (!n) {
    ve(u("activity.layerMissing"), "error");
    return;
  }
  y.selection = [e], Ir(t), ut(), lt(), Kt(), hn() && Wn(!1), or();
  const r = si(), o = Ws();
  y.pan = {
    x: (k.stageViewport.clientWidth + o.left - o.right) / 2 - (n.x + n.width / 2) * r,
    y: (k.stageViewport.clientHeight + o.top - o.bottom) / 2 - (n.y + n.height / 2) * r
  }, Rp(y.pan), Er(), k.canvas.focus({ preventScroll: !0 });
}
function VI(e) {
  const t = Sr();
  Do("show page", async (n) => {
    if (await Dc(e.pageId), n !== e.project || y.project !== e.project || y.document?.id !== e.pageId || e.layerId !== null && !Pg(y.document, e.layerId)) {
      ve(u("activity.layerMissing"), "error");
      return;
    }
    if (Ir(t), e.layerId !== null) zp(e.layerId, t);
    else if (e.canvas) {
      Bt(k.editCanvas);
      const r = () => document.querySelector("#canvas-margins-top");
      for (let o = 0; o < 60 && !r()?.getClientRects().length; o += 1)
        await new Promise((s) => requestAnimationFrame(s));
      r()?.focus(), r()?.scrollIntoView({ block: "center" });
    } else k.canvas.focus({ preventScroll: !0 });
    ve(u("export.reviewReturn"));
  }, !1);
}
Y0({
  open() {
    if (!y.project) {
      Wj();
      return;
    }
    hn() && qn(), Wn(!0), ro("activity"), document.getElementById("activity-tab")?.focus();
  },
  focus(e) {
    const t = Sr();
    He("focus layer", async () => {
      !e.canFocus || !e.layerId || !await Qm(e) || zp(e.layerId, t);
    }, "read");
  },
  undo(e) {
    He("undo agent step", async () => {
      if (e.canUndo) {
        if (!await Qm(e)) {
          const { message: t, kind: n } = $n === null ? { message: Ud(), kind: Wd() } : Hj();
          throw new fp(n === "error" ? t : u("activity.layerMissing"));
        }
        try {
          const t = await qj(e.project, e.transaction, e.version);
          ve(u("status.undoDone", { version: t.version }));
        } catch (t) {
          throw t instanceof ke && (t.code === "agentStepChanged" || t.code === "versionConflict") ? (await Tt(), Fp(), new ke("agentStepChanged", "step not undone", null)) : t;
        }
        await Tt();
      }
    }, "write", e.project);
  }
});
async function Fp() {
  const e = ++sl, t = hr, n = Gl;
  try {
    const r = await Uj();
    if (e !== sl || r.type !== "snapshot") return;
    n === Gl && Yu(r.agents);
    const o = hr;
    hr = YE(r.activity, t, o);
    for (const { id: s, record: a } of de.all) {
      const i = hr.find((c) => c.project === s && c.documentId === a.state.document?.id);
      i && !o.some((c) => c.transaction === i.transaction && c.project === s) && mr(!1, { project: s, documentId: i.documentId, edit: i });
    }
    Bo();
  } catch {
    e === sl && pi && Gx();
  }
}
function HI(e) {
  switch (e.type) {
    case "agents":
      Yu(e.agents), Yj(e.agents);
      return;
    case "snapshot":
      sl++, Yu(e.agents), hr = e.activity.slice().reverse(), mr(al), al && (ya(), Zn.changed(null)), al = !0;
      break;
    case "project": {
      const t = e.activity;
      hr = GE(hr, t), Zn.changed(t.project);
      const n = y.project === t.project && Gr();
      if (mr(!1, { project: t.project, documentId: t.documentId, edit: t }), t.project === y.project && y.document && t.documentId !== y.document.id && ya(), n) return;
      break;
    }
    case "assets":
      mr(!1, e), Zn.changed(e.project, !0);
      break;
    case "workspace":
      ya(), Zn.changed(null), Fp(), mr(!0);
      return;
  }
  Bo();
}
let Kx = "", eg = !0;
async function Gx() {
  if (eg)
    try {
      const { count: e } = await Kj();
      (!al || pi) && Kd(e);
    } catch (e) {
      e instanceof ke && e.code.startsWith("http4") && (eg = !1, Kd(null));
    }
}
let Qe = null;
function qI(e) {
  return e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable;
}
document.addEventListener("input", (e) => {
  e.target === k.search || e.target instanceof Node && k.canvasEmpty.contains(e.target) || qI(e.target) && (Qe = e.target);
}, !0);
document.addEventListener("change", (e) => {
  e.target === Qe && !(zc(Qe) && Qe.matches("textarea, input:not([type=checkbox], [type=radio], [type=range])")) && (Qe = null);
}, !0);
document.addEventListener("focusout", (e) => {
  e.target === Qe && (Qe = null);
}, !0);
window.addEventListener("keydown", (e) => {
  e.key !== "Enter" || e.isComposing || e.target !== Qe || !zc(Qe) || Qe instanceof HTMLTextAreaElement && !(e.ctrlKey || e.metaKey) || (Qe = null);
}, !0);
function WI() {
  return Qe !== document.activeElement && (Qe = null), document.activeElement?.closest("[data-draft]") ? !0 : Qe instanceof HTMLInputElement && Qe.type === "number" && St?.form.contains(Qe) || Qe instanceof Element && Qe.closest("#guides-panel") ? !1 : Qe !== null;
}
function Yx() {
  return document.visibilityState === "visible" && !Jn.busy() && !ho.isOpen() && !document.querySelector("[data-scrubbing]") && !y.drag && !Lt && !Ot && !y.editingText && !WI() && Ta() && !document.body.classList.contains("stopped");
}
function Gr() {
  return !Pu && Yx();
}
const ln = /* @__PURE__ */ new Map();
let hi = !1, Xu = 0, Ju, Zu = !1, sa = 0;
function mr(e, t) {
  if (Ta()) {
    if (e)
      for (const { id: n, record: r } of de.all) {
        const o = r.state.document;
        o && !ln.has(n) && ln.set(n, { project: n, documentId: o.id });
      }
    t && de.has(t.project) && ln.set(t.project, t), (!t || t.project !== y.project) && (hi = !0, Xu++), Zc();
  }
}
function Zc(e = 0) {
  Zu || document.visibilityState !== "visible" || !Ta() || !hi && !ln.size || (window.clearTimeout(Ju), !e && Gr() ? GI() : Ju = window.setTimeout(() => Zc(), e || 100));
}
document.addEventListener("visibilitychange", () => {
  !y.project && document.visibilityState === "visible" ? mr(!1) : Zc(), y.project && document.visibilityState === "visible" && ya();
});
async function UI(e) {
  const { project: t, documentId: n, edit: r } = e, o = de.find(t), s = o?.record.state.document;
  if (!o || !s || n !== s.id) return;
  const a = o === de.active, i = a ? On : o.record.historySnapshot;
  if (r && r.transaction === i?.entries.at(-1)?.transaction && r.version === Te(s)) return;
  const c = await rt.outcome(a ? "follow" : "follow tab", async () => {
    const d = await Wa(t, it({ project: t, document: n }));
    if (de.find(t) !== o || d.id !== n) return;
    if (!Yx() || rt.size) {
      ln.get(t) === e && ln.set(t, { ...e });
      return;
    }
    const f = Te(s) === Te(d) && JSON.stringify(s) === JSON.stringify(d);
    if (f) for (const p of [s, Dt(s)]) Eg(p, ft(d));
    if (o === de.active)
      f ? Vw() : zo(d), r?.actor.kind === "agent" && r.version === Te(d) && nj([...r.created, ...r.changed], r.actor.detail ?? null, f ? s : d);
    else {
      if (f) return;
      const p = o.record;
      p.state.document = d, p.thumbnailRevision++;
      const m = new Set(De(Ne(d)).map(({ layer: h }) => h.id));
      p.state.selection = p.state.selection.filter((h) => m.has(h)), p.historySnapshot = null, de.markChanged(t), y.project || Bo(), En();
    }
  }, { background: !0 });
  if (c.status === "refused") {
    const d = c.error;
    if (d instanceof ke && d.code === "noSuchProject") {
      hi = !0;
      return;
    }
    if (d instanceof ke && d.code === "noSuchPage") {
      o === de.active && Hs(t);
      return;
    }
    throw d;
  }
}
async function KI() {
  const e = Xu, t = k.search.value.trim(), n = await Kl();
  if (!Gr()) return;
  if (Bn.refresh(n, !0), !k.projectMenu.parentElement.hasAttribute("data-open")) {
    const s = t ? await Ql(t) : n;
    if (!Gr() || t !== k.search.value.trim()) return;
    ap(s) !== Kx && Dp(s.projects, t, s.unreadable);
  }
  let r = n.projects, o = Dr + 1;
  for (; r.length === o && de.all.some((s) => !r.some((a) => a.id === s.id)); )
    if (o *= 2, r = (await Kl(o)).projects, !Gr()) return;
  for (const { id: s, record: a } of de.all) {
    const i = a.state.document, c = r.find((d) => d.id === s);
    i && c && c.documentId === i.id && c.version !== Te(i) && !ln.has(s) && ln.set(s, { project: s, documentId: i.id });
  }
  e === Xu && (hi = !1);
}
async function GI() {
  Zu = !0;
  try {
    const e = y.project && ln.get(y.project), t = [...ln.values()];
    e && t.sort((n, r) => +(r === e) - +(n === e));
    for (const n of t) {
      if (!Gr()) break;
      ln.get(n.project) === n && (await UI(n), ln.get(n.project) === n && Gr() && ln.delete(n.project));
    }
    hi && Gr() && await KI(), sa = 0;
  } catch {
    sa = Math.min(5e3, sa ? sa * 2 : 300);
  } finally {
    Zu = !1, Zc(sa);
  }
}
const YI = ZE({
  receive: HI,
  polling(e) {
    pi = e, Bo(), ya(), Zn.changed(null);
  },
  poll() {
    document.visibilityState === "visible" && (Fp(), mr(!1), y.project && et.get(y.project) && Hs(y.project));
  }
});
k.shutdown.addEventListener("click", () => {
  window.confirm(u("projects.stopConfirm")) && He("stop", async () => {
    await Gj(), YI(), window.clearTimeout(Ju), k.shutdown.disabled = !0, document.body.classList.add("stopped"), ve(u("app.stopped"));
  });
});
He("start", async () => {
  const [e, t] = await Promise.all([cT, lT]), n = op(t).projects.length === 0 ? requestAnimationFrame(() => Bn.showLoading()) : null, r = await iT;
  n !== null && cancelAnimationFrame(n), k.shutdown.hidden = !e.canShutdown, Rs = uN(e.version), Z("setting-version").textContent = e.version, Z("setting-executable").textContent = e.executable ?? "—";
  const o = Wx();
  Gx(), Ew();
  const s = "error" in r ? null : r;
  s && Dp(s.projects, "", s.unreadable);
  const a = await NP();
  if (await SI(s ? new Set(s.projects.map((i) => i.id)) : null, t, a?.view), a?.view.home && de.active && await Px(), de.active || (En(), Kc(), "error" in r ? Bn.showError(r.error) : Bn.show(r)), await Promise.all([o, wT]), a) {
    const i = a.canvasDropped ? ` ${u("updates.canvasDropped")}` : "";
    a.view.tabs.some((c) => de.find(c.id)?.record.state.document?.id !== c.document) ? ve(`${u("updates.partial")}${i}`, "error") : (Wb(), ve(
      `${u(a.rolledBack ? "updates.restored" : "updates.completed", { version: e.version })}${i}`,
      a.rolledBack ? "error" : "info"
    ));
  } else ve(u("status.ready", { version: e.version }));
}, "read");
